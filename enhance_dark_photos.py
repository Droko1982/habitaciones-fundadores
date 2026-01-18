"""
Enhanced Photo Enhancement for Dark Photos
Specifically for habitacion1 and habitacion5 which need more brightening
"""

from PIL import Image, ImageEnhance, ImageFilter
from pathlib import Path

# Target the darker rooms specifically
ROOMS_DIR = Path("static/images/rooms")
BACKUP_DIR = Path("static/images/rooms_backup")

# Stronger enhancement for dark photos
BRIGHTNESS_FACTOR = 1.35  # More brightness
CONTRAST_FACTOR = 1.20    # More contrast
COLOR_FACTOR = 1.15       # More color vibrance
SHARPNESS_FACTOR = 1.08   # Slightly sharper

# Photos that need extra brightening
DARK_PHOTOS = [
    "habitacion1_main.jpg",
    "habitacion1_1.jpg",
    "habitacion1_2.jpg",
    "habitacion5_main.jpg",
    "habitacion5_1.jpg",
    "habitacion5_2.jpg",
    "habitacion5_3.jpg",
]


def enhance_image(image_path, brightness=1.35, contrast=1.20, color=1.15, sharpness=1.08):
    """Apply enhancements to a single image"""
    try:
        # Open from backup (original) to avoid double-enhancement
        backup_path = BACKUP_DIR / image_path.name
        if backup_path.exists():
            img = Image.open(backup_path)
        else:
            img = Image.open(image_path)

        # Convert to RGB if necessary
        if img.mode != 'RGB':
            img = img.convert('RGB')

        # Apply brightness enhancement
        brightness_enhancer = ImageEnhance.Brightness(img)
        img = brightness_enhancer.enhance(brightness)

        # Apply contrast enhancement
        contrast_enhancer = ImageEnhance.Contrast(img)
        img = contrast_enhancer.enhance(contrast)

        # Apply color/saturation enhancement
        color_enhancer = ImageEnhance.Color(img)
        img = color_enhancer.enhance(color)

        # Apply slight sharpness enhancement
        sharpness_enhancer = ImageEnhance.Sharpness(img)
        img = sharpness_enhancer.enhance(sharpness)

        # Save enhanced image
        img.save(image_path, "JPEG", quality=92, optimize=True)

        return True
    except Exception as e:
        print(f"Error enhancing {image_path}: {e}")
        return False


def enhance_dark_photos():
    """Apply stronger enhancement to dark photos"""
    print("\n" + "="*50)
    print("ENHANCING DARK PHOTOS")
    print("="*50)
    print(f"Settings: Brightness={BRIGHTNESS_FACTOR}, Contrast={CONTRAST_FACTOR}, Color={COLOR_FACTOR}")

    for filename in DARK_PHOTOS:
        img_path = ROOMS_DIR / filename
        if img_path.exists():
            print(f"  Processing: {filename}...", end=" ")
            if enhance_image(img_path, BRIGHTNESS_FACTOR, CONTRAST_FACTOR, COLOR_FACTOR, SHARPNESS_FACTOR):
                print("OK")
            else:
                print("FAILED")
        else:
            print(f"  Skipping: {filename} (not found)")

    print("\n" + "="*50)
    print("DARK PHOTOS ENHANCEMENT COMPLETED")
    print("="*50)


if __name__ == "__main__":
    enhance_dark_photos()
