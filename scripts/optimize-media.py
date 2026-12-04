#!/usr/bin/env python3
"""
Генерация 400x400 WebP-миниатюр, квадратных PWA-иконок и оптимизация шрифта для Kitch Guest Menu.
Запуск: python scripts/optimize-media.py [--force]
"""

from pathlib import Path
import math
import sys
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PHOTOS_DIR = ROOT / "assets" / "photos"
THUMBS_DIR = PHOTOS_DIR / "thumbs"
BRAND_DIR = ROOT / "assets" / "brand"
FONT_PATH = ROOT / "assets" / "fonts" / "FSRenaissanceProRg.woff"

THUMB_SIZE = 400
THUMB_QUALITY = 76
FORCE = "--force" in sys.argv


def generate_thumbnails() -> tuple[int, int, int]:
    """Создаёт 400x400 WebP-миниатюры для всех фото напитков и бутылок."""
    generated = 0
    orig_bytes = 0
    thumb_bytes = 0

    for sub in ("bottles", "drinks"):
        src_dir = PHOTOS_DIR / sub
        dst_dir = THUMBS_DIR / sub
        dst_dir.mkdir(parents=True, exist_ok=True)
        for src in sorted(src_dir.glob("*.webp")):
            dst = dst_dir / src.name
            orig_bytes += src.stat().st_size
            if FORCE or not dst.exists() or dst.stat().st_mtime < src.stat().st_mtime:
                with Image.open(src) as img:
                    resized = img.resize((THUMB_SIZE, THUMB_SIZE), Image.Resampling.LANCZOS)
                    resized.save(dst, "WEBP", quality=THUMB_QUALITY, method=6)
                generated += 1
            thumb_bytes += dst.stat().st_size

    return generated, orig_bytes, thumb_bytes


def render_pwa_icon(wordmark_alpha: Image.Image, size: int, out_path: Path) -> None:
    """Рендерит квадратную иконку Kitch (обсидиан + бордовый градиент + золотой логотип)."""
    canvas = Image.new("RGB", (size, size), (11, 5, 7))
    px = canvas.load()
    cx, cy = size * 0.5, size * 0.48
    max_r = size * 0.62

    for y in range(size):
        dy = y - cy
        for x in range(size):
            dx = x - cx
            dist = math.hypot(dx, dy) / max_r
            glow = max(0.0, 1.0 - dist) ** 2.1
            r = int(11 + glow * 54)
            g = int(5 + glow * 6)
            b = int(7 + glow * 17)
            px[x, y] = (r, g, b)

    # Логотип занимает 72% ширины — безопасно для Android maskable safe-zone (80%)
    target_w = int(size * 0.72)
    scale = target_w / wordmark_alpha.width
    target_h = max(1, int(round(wordmark_alpha.height * scale)))
    mask = wordmark_alpha.resize((target_w, target_h), Image.Resampling.LANCZOS)

    # Градиент шампань-золота (#F8DDA6 -> #E8C284 -> #CA9652)
    gold = Image.new("RGB", (target_w, target_h))
    gpx = gold.load()
    for y in range(target_h):
        ty = y / max(1, target_h - 1)
        for x in range(target_w):
            tx = x / max(1, target_w - 1)
            t = 0.5 * tx + 0.5 * ty
            r = int(248 + (202 - 248) * t)
            g = int(221 + (150 - 221) * t)
            b = int(166 + (82 - 166) * t)
            gpx[x, y] = (r, g, b)

    ox = (size - target_w) // 2
    oy = (size - target_h) // 2
    canvas.paste(gold, (ox, oy), mask)
    canvas.save(out_path, "PNG", optimize=True, compress_level=9)


def generate_pwa_icons() -> list[tuple[str, int]]:
    wordmark_path = BRAND_DIR / "kitch-wordmark.png"
    with Image.open(wordmark_path) as wm:
        rgba = wm.convert("RGBA")
        alpha = rgba.getchannel("A")

    targets = [
        ("icon-512.png", 512),
        ("icon-192.png", 192),
        ("apple-touch-icon.png", 180),
    ]
    results = []
    for filename, size in targets:
        out = BRAND_DIR / filename
        render_pwa_icon(alpha, size, out)
        results.append((filename, out.stat().st_size))
    return results


def subset_font() -> tuple[int, int]:
    """Урезает FSRenaissanceProRg.woff до ASCII + полная кириллица + барная пунктуация."""
    before = FONT_PATH.stat().st_size
    try:
        from fontTools import subset
        from fontTools.ttLib import TTFont
    except ImportError:
        return before, before

    font = TTFont(FONT_PATH)
    if len(font.getGlyphOrder()) <= 180 and not FORCE:
        return before, before

    unicodes = (
        list(range(0x0020, 0x007F))
        + list(range(0x0400, 0x0500))
        + [0x00A0, 0x00AB, 0x00BB, 0x00B7, 0x00D7, 0x2013, 0x2014, 0x2018, 0x2019, 0x2026, 0x2116, 0x2212, 0x20BD]
    )
    opts = subset.Options()
    opts.flavor = "woff"
    opts.layout_features = ["*"]
    subsetter = subset.Subsetter(opts)
    subsetter.populate(unicodes=unicodes)
    subsetter.subset(font)
    font.save(FONT_PATH)
    after = FONT_PATH.stat().st_size
    return before, after


def main() -> None:
    generated, orig_bytes, thumb_bytes = generate_thumbnails()
    print(
        f"Thumbnails ({THUMB_SIZE}px): {generated} generated | "
        f"total {thumb_bytes // 1024} KB vs {orig_bytes // 1024} KB originals "
        f"({(1 - thumb_bytes / max(1, orig_bytes)) * 100:.1f}% smaller)"
    )

    icons = generate_pwa_icons()
    for name, sz in icons:
        print(f"PWA icon {name}: {sz // 1024} KB")

    font_before, font_after = subset_font()
    print(f"Font FSRenaissanceProRg.woff: {font_before // 1024} KB -> {font_after // 1024} KB")


if __name__ == "__main__":
    main()
