#!/usr/bin/env python3
"""Install complete Android launcher icon resources from Dsearch's working PWA icon."""

from pathlib import Path
import shutil

from PIL import Image, ImageDraw, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "public" / "brand" / "pwa-icon.png"
ASSETS = ROOT / "android-icon-assets"
RES = ROOT / "android" / "app" / "src" / "main" / "res"

LEGACY_SIZES = {
    "mdpi": 48,
    "hdpi": 72,
    "xhdpi": 96,
    "xxhdpi": 144,
    "xxxhdpi": 192,
}

# Adaptive foreground layer: 108 dp square at each density.
ADAPTIVE_SIZES = {
    "mdpi": 108,
    "hdpi": 162,
    "xhdpi": 216,
    "xxhdpi": 324,
    "xxxhdpi": 432,
}


def square_icon(source: Image.Image, size: int) -> Image.Image:
    return ImageOps.fit(
        source,
        (size, size),
        method=Image.Resampling.LANCZOS,
        centering=(0.5, 0.5),
    )


def main() -> None:
    if not SOURCE.is_file():
        raise SystemExit(f"Missing Dsearch PWA icon: {SOURCE}")
    if not (ROOT / "android" / "app" / "src" / "main" / "AndroidManifest.xml").is_file():
        raise SystemExit("Android project is missing. Run Capacitor 'cap add android' first.")

    (RES / "drawable").mkdir(parents=True, exist_ok=True)
    (RES / "mipmap-anydpi-v26").mkdir(parents=True, exist_ok=True)

    for name in ("ic_launcher_background.xml", "ic_launcher_monochrome.xml"):
        shutil.copyfile(ASSETS / "drawable" / name, RES / "drawable" / name)

    for name in ("ic_launcher.xml", "ic_launcher_round.xml"):
        shutil.copyfile(ASSETS / "mipmap-anydpi-v26" / name, RES / "mipmap-anydpi-v26" / name)

    with Image.open(SOURCE) as opened:
        source = opened.convert("RGBA")
        for density, legacy_size in LEGACY_SIZES.items():
            folder = RES / f"mipmap-{density}"
            folder.mkdir(parents=True, exist_ok=True)

            # Replace Capacitor's generated placeholders with the actual PWA artwork.
            icon = square_icon(source, legacy_size)
            icon.save(folder / "ic_launcher.png", optimize=True)

            # Provide a real circular image for older round-icon launchers.
            round_icon = icon.copy()
            mask = Image.new("L", (legacy_size, legacy_size), 0)
            ImageDraw.Draw(mask).ellipse(
                (0, 0, legacy_size - 1, legacy_size - 1),
                fill=255,
            )
            round_icon.putalpha(mask)
            round_icon.save(folder / "ic_launcher_round.png", optimize=True)

        for density, adaptive_size in ADAPTIVE_SIZES.items():
            folder = RES / f"mipmap-{density}"
            folder.mkdir(parents=True, exist_ok=True)
            foreground = square_icon(source, adaptive_size)
            foreground.save(folder / "ic_launcher_foreground.png", optimize=True)

    print("Generated Dsearch launcher PNGs from public/brand/pwa-icon.png.")
    print("Legacy icons: 48 / 72 / 96 / 144 / 192 px.")
    print("Adaptive foregrounds: 108 / 162 / 216 / 324 / 432 px.")


if __name__ == "__main__":
    main()
