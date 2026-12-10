"""Genera las imágenes del sitio (WebP responsivos, íconos e imagen para redes).

Uso:  python -I scripts/images.py [carpeta-con-originales-de-wikimedia]

- Fotos propias:   fotos/habitaciones/habitacion<N>_<k>.jpg  ->  assets/img/room<N>-<i>-<ancho>.webp
- Íconos:          fotos/logo.jpg                             ->  assets/icons/*.png
- Portada:         hero-parquevida (recorte 16:9 del original de Wikimedia, si se da la carpeta)
- Redes sociales:  assets/og.jpg (1200x630)
Escribe scripts/data/credits.json con anchos, proporción y créditos de cada imagen.
"""
import json
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "fotos"
OUT = ROOT / "assets" / "img"
ICONS = ROOT / "assets" / "icons"
DATA = ROOT / "scripts" / "data"
OUT.mkdir(parents=True, exist_ok=True)
ICONS.mkdir(parents=True, exist_ok=True)

ROOM_WIDTHS = [480, 800, 1280]
HERO_WIDTHS = [768, 1280, 1920]
# Orden de fotos por habitación: la primera es la principal (pedido del dueño: _2 primero).
ORDER = ["_2", "_main", "_1", "_3"]
OWN = {"author": "Habitaciones Fundadores", "license": "Todos los derechos reservados", "own": True}


def crop_to(im, ratio, focus_y=0.5):
    w, h = im.size
    if w / h > ratio:
        nw = round(h * ratio)
        x = (w - nw) // 2
        return im.crop((x, 0, x + nw, h))
    nh = round(w / ratio)
    y = max(0, min(h - nh, round((h - nh) * focus_y)))
    return im.crop((0, y, w, y + nh))


def save_widths(im, name, widths, quality=78):
    for w in widths:
        r = im if im.width <= w else im.resize((w, round(w * im.height / im.width)), Image.LANCZOS)
        r.save(OUT / f"{name}-{w}.webp", "WEBP", quality=quality, method=6)


credits_path = DATA / "credits.json"
credits = json.loads(credits_path.read_text(encoding="utf-8")) if credits_path.exists() else {}

# ---- Fotos de habitaciones -------------------------------------------------
rooms = {}
for n in range(1, 10):
    files = [SRC / "habitaciones" / f"habitacion{n}{s}.jpg" for s in ORDER]
    files = [f for f in files if f.exists()]
    if not files:
        continue
    rooms[n] = []
    for i, f in enumerate(files, 1):
        im = ImageOps.exif_transpose(Image.open(f)).convert("RGB")
        im = crop_to(im, 4 / 3, 0.55)
        name = f"room{n}-{i}"
        widths = [w for w in ROOM_WIDTHS if w <= im.width] or [im.width]
        save_widths(im, name, widths)
        credits[name] = {**OWN, "file": f.name, "widths": widths, "ratio": 4 / 3}
        rooms[n].append(name)
print("habitaciones:", {k: len(v) for k, v in rooms.items()})

# ---- Portada desde el original de Wikimedia (opcional) ----------------------
if len(sys.argv) > 1:
    orig = Path(sys.argv[1]) / "parquevida-4.img"
    if orig.exists():
        im = ImageOps.exif_transpose(Image.open(orig)).convert("RGB")
        im = crop_to(im, 16 / 9, 0.55)
        save_widths(im, "hero-parquevida", HERO_WIDTHS, quality=74)
        base = credits.get("place-parquevida", {})
        credits["hero-parquevida"] = {**{k: v for k, v in base.items() if k not in ("widths", "ratio")}, "widths": HERO_WIDTHS, "ratio": 16 / 9}
        print("portada: hero-parquevida")

# ---- Íconos a partir del logo ----------------------------------------------
logo_src = SRC / "logo.jpg"
if logo_src.exists():
    logo = ImageOps.exif_transpose(Image.open(logo_src)).convert("RGB")
    s = min(logo.size)
    logo = logo.crop(((logo.width - s) // 2, (logo.height - s) // 2, (logo.width + s) // 2, (logo.height + s) // 2))
    for size, fname in [(32, "icon-32.png"), (180, "apple-touch-icon.png"), (192, "icon-192.png"), (512, "icon-512.png")]:
        logo.resize((size, size), Image.LANCZOS).save(ICONS / fname, optimize=True)
    bg = logo.getpixel((8, 8))
    mask = Image.new("RGB", (512, 512), bg)
    inner = logo.resize((360, 360), Image.LANCZOS)
    mask.paste(inner, (76, 76))
    mask.save(ICONS / "icon-maskable-512.png", optimize=True)
    logo.resize((512, 512), Image.LANCZOS).save(OUT / "logo-512.webp", "WEBP", quality=85)
    print("íconos listos")

# ---- Imagen para redes sociales (1200x630) ---------------------------------
hero = OUT / "hero-parquevida-1920.webp"
base_img = hero if hero.exists() else OUT / "room4-1-1280.webp"
if base_img.exists():
    im = crop_to(Image.open(base_img).convert("RGB"), 1200 / 630, 0.5).resize((1200, 630), Image.LANCZOS)
    shade = Image.new("L", (1200, 630))
    d = ImageDraw.Draw(shade)
    for x in range(1200):
        d.line([(x, 0), (x, 630)], fill=int(235 * max(0, 1 - x / 1050)))
    dark = Image.new("RGB", (1200, 630), (22, 36, 48))
    im = Image.composite(dark, im, shade)

    def font(names, size):
        for n in names:
            try:
                return ImageFont.truetype(n, size)
            except OSError:
                continue
        return ImageFont.load_default()

    serif = ["georgiab.ttf", "Georgia Bold.ttf", "DejaVuSerif-Bold.ttf"]
    sans = ["seguisb.ttf", "segoeui.ttf", "DejaVuSans.ttf"]
    d = ImageDraw.Draw(im)
    d.text((72, 150), "HABITACIONES", font=font(sans, 30), fill=(232, 214, 180))
    d.text((70, 190), "Fundadores", font=font(serif, 96), fill=(255, 255, 255))
    d.text((74, 318), "Armenia · Quindío · Colombia", font=font(sans, 34), fill=(236, 230, 220))
    d.text((74, 372), "A 300 m del Parque de la Vida", font=font(sans, 28), fill=(200, 210, 214))
    d.text((74, 410), "Cerca de las clínicas del norte", font=font(sans, 28), fill=(200, 210, 214))
    if logo_src.exists():
        badge = Image.open(ICONS / "icon-192.png").convert("RGB").resize((120, 120), Image.LANCZOS)
        m = Image.new("L", (120, 120), 0)
        ImageDraw.Draw(m).rounded_rectangle((0, 0, 119, 119), 26, fill=255)
        im.paste(badge, (74, 480), m)
    im.save(ROOT / "assets" / "og.jpg", quality=86, optimize=True, progressive=True)
    print("og.jpg listo")

DATA.mkdir(parents=True, exist_ok=True)
credits_path.write_text(json.dumps(credits, ensure_ascii=False, indent=1), encoding="utf-8")
json.dumps(rooms)
print("credits.json:", len(credits), "entradas")
