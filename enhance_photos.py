"""
Photo Enhancement Script for Habitaciones Fundadores
Enhances room photos by adjusting brightness, contrast, and color balance
"""

from PIL import Image, ImageEnhance, ImageFilter
import os
import shutil
from pathlib import Path

# Configuration
ROOMS_DIR = Path("static/images/rooms")
BACKUP_DIR = Path("static/images/rooms_backup")

# Enhancement settings (adjust these values as needed)
BRIGHTNESS_FACTOR = 1.25  # 1.0 = original, >1 = brighter
CONTRAST_FACTOR = 1.15    # 1.0 = original, >1 = more contrast
COLOR_FACTOR = 1.10       # 1.0 = original, >1 = more vibrant
SHARPNESS_FACTOR = 1.05   # 1.0 = original, >1 = sharper


def backup_originals():
    """Create backup of original photos"""
    if not BACKUP_DIR.exists():
        BACKUP_DIR.mkdir(parents=True)
        print(f"Created backup directory: {BACKUP_DIR}")

    for img_file in ROOMS_DIR.glob("*.jpg"):
        backup_path = BACKUP_DIR / img_file.name
        if not backup_path.exists():
            shutil.copy2(img_file, backup_path)
            print(f"Backed up: {img_file.name}")
        else:
            print(f"Backup already exists: {img_file.name}")


def enhance_image(image_path):
    """Apply enhancements to a single image"""
    try:
        # Open image
        img = Image.open(image_path)

        # Convert to RGB if necessary (handles RGBA, etc.)
        if img.mode != 'RGB':
            img = img.convert('RGB')

        # Apply brightness enhancement
        brightness_enhancer = ImageEnhance.Brightness(img)
        img = brightness_enhancer.enhance(BRIGHTNESS_FACTOR)

        # Apply contrast enhancement
        contrast_enhancer = ImageEnhance.Contrast(img)
        img = contrast_enhancer.enhance(CONTRAST_FACTOR)

        # Apply color/saturation enhancement
        color_enhancer = ImageEnhance.Color(img)
        img = color_enhancer.enhance(COLOR_FACTOR)

        # Apply slight sharpness enhancement
        sharpness_enhancer = ImageEnhance.Sharpness(img)
        img = sharpness_enhancer.enhance(SHARPNESS_FACTOR)

        # Save enhanced image (overwrite original)
        img.save(image_path, "JPEG", quality=92, optimize=True)

        return True
    except Exception as e:
        print(f"Error enhancing {image_path}: {e}")
        return False


def enhance_all_photos():
    """Enhance all room photos"""
    print("\n" + "="*50)
    print("PHOTO ENHANCEMENT SCRIPT")
    print("="*50)

    # First, backup originals
    print("\n[1/2] Backing up original photos...")
    backup_originals()

    # Then enhance photos
    print("\n[2/2] Enhancing photos...")
    print(f"Settings: Brightness={BRIGHTNESS_FACTOR}, Contrast={CONTRAST_FACTOR}, Color={COLOR_FACTOR}, Sharpness={SHARPNESS_FACTOR}")

    jpg_files = list(ROOMS_DIR.glob("*.jpg"))
    total = len(jpg_files)
    success = 0

    for i, img_file in enumerate(jpg_files, 1):
        print(f"  [{i}/{total}] Processing: {img_file.name}...", end=" ")
        if enhance_image(img_file):
            print("OK")
            success += 1
        else:
            print("FAILED")

    print("\n" + "="*50)
    print(f"COMPLETED: {success}/{total} photos enhanced successfully")
    print(f"Backups saved in: {BACKUP_DIR}")
    print("="*50)


def restore_from_backup():
    """Restore original photos from backup"""
    if not BACKUP_DIR.exists():
        print("No backup directory found!")
        return

    for backup_file in BACKUP_DIR.glob("*.jpg"):
        original_path = ROOMS_DIR / backup_file.name
        shutil.copy2(backup_file, original_path)
        print(f"Restored: {backup_file.name}")

    print("All photos restored from backup.")


if __name__ == "__main__":
    import sys

    if len(sys.argv) > 1 and sys.argv[1] == "--restore":
        restore_from_backup()
    else:
        enhance_all_photos()
