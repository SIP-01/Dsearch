# Android launcher icon assets

Dsearch uses the known-good PWA image at `public/brand/pwa-icon.png` as the single source of truth for Android launcher artwork.

Run `python3 scripts/prepare-android-icons.py` after Capacitor generates the Android project. The script replaces Capacitor placeholder icons with:
- Legacy launcher and round icons at mdpi, hdpi, xhdpi, xxhdpi and xxxhdpi.
- Adaptive foreground PNG layers at the corresponding 108dp density sizes.
- Adaptive icon XML, the shared midnight background and the Android 13 monochrome layer.

The application manifest must reference `@mipmap/ic_launcher` and `@mipmap/ic_launcher_round`. CI checks those references and verifies that the generated PNG resources are present at their expected sizes.
