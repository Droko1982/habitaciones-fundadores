"""Genera las imágenes del sitio (WebP responsivos, íconos e imagen para redes).

Uso:  python -I scripts/images.py [carpeta-con-originales-de-wikimedia]

- Fotos propias:   fotos/habitaciones/habitacion<N>_<k>.jpg  ->  assets/img/room<N>-<i>-<ancho>.webp
- Íconos y og.jpg: ver scripts/brand-assets.mjs (emblema vectorial)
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

# Íconos (favicon, app) y og.jpg salen del emblema vectorial: node scripts/brand-assets.mjs

DATA.mkdir(parents=True, exist_ok=True)
credits_path.write_text(json.dumps(credits, ensure_ascii=False, indent=1), encoding="utf-8")
json.dumps(rooms)
print("credits.json:", len(credits), "entradas")
