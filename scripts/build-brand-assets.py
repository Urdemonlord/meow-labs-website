#!/usr/bin/env python3
"""Bangun aset sistem logo Meow Labs di public/brand/.

Sumber bentuk: public/brand/meowlabs-mark-ink.png (mark resmi, siluet
satu warna dengan alpha bersih). Mark TIDAK digambar ulang: alpha-nya
di-trace jadi satu path vektor (vtracer, mode bw spline), lalu path
yang sama dipakai semua varian. Wordmark "meowlabs" Archivo 600
tracking -0.02em, diubah jadi outline (fontTools) supaya SVG mandiri
tanpa dependensi font. Proporsi mark : gap : ukuran huruf mengikuti
components/brand-logo.tsx (gap 0.3125x, huruf 0.72x ukuran mark).

Warna dari kit (DESIGN.md): ink #16130F, paper #F7F7F2.
Mono #000000 untuk cetak satu warna / stempel.

Dependensi (bukan dependensi situs, hanya alat bangun aset):
  pip install vtracer cairosvg fonttools pillow
Font Archivo variabel: $ARCHIVO_TTF atau ~/.fonts/archivo/Archivo-Variable.ttf

Jalankan dari root repo: python3 scripts/build-brand-assets.py
"""

import io
import os
import re
import sys
from pathlib import Path

from PIL import Image
import cairosvg
import vtracer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parent.parent
BRAND = ROOT / "public" / "brand"
SRC_MARK = BRAND / "meowlabs-mark-ink.png"

INK = "#16130F"
PAPER = "#F7F7F2"
MONO = "#000000"
MARK = 512  # kotak mark, sama dengan PNG sumber
GAP = MARK * 0.3125
FONT_SIZE = MARK * 0.72
TRACKING_EM = -0.02
WORD = "meowlabs"


def trace_mark_path() -> str:
    """Trace alpha mark sumber jadi path SVG di koordinat 512."""
    alpha = Image.open(SRC_MARK).convert("RGBA").getchannel("A")
    big = alpha.resize((MARK * 4, MARK * 4), Image.LANCZOS)
    canvas = Image.new("RGB", big.size, (255, 255, 255))
    canvas.paste(
        Image.new("RGB", big.size, (0, 0, 0)),
        mask=big.point(lambda v: 255 if v >= 128 else 0),
    )
    tmp_png = Path("/tmp/meowlabs-mark-binary.png")
    tmp_svg = Path("/tmp/meowlabs-mark-traced.svg")
    canvas.save(tmp_png)
    vtracer.convert_file(str(tmp_png), str(tmp_svg), vtracer.Config.bw())
    d = re.search(r'<path d="([^"]+)"', tmp_svg.read_text()).group(1)
    # Semua angka di path adalah koordinat/panjang: skala 2048 -> 512.
    return re.sub(
        r"-?(?:\d+\.\d+|\.\d+|\d+)",
        lambda m: f"{float(m.group()) / 4:.2f}".rstrip("0").rstrip("."),
        d,
    )


def wordmark_path() -> tuple[str, float, float]:
    """Outline wordmark Archivo 600. Kembali (path, lebar, x-height px)."""
    font_path = os.environ.get(
        "ARCHIVO_TTF",
        str(Path.home() / ".fonts/archivo/Archivo-Variable.ttf"),
    )
    font = TTFont(font_path)
    instantiateVariableFont(font, {"wght": 600, "wdth": 100}, inplace=True)
    upm = font["head"].unitsPerEm
    scale = FONT_SIZE / upm
    cmap = font.getBestCmap()
    glyphs = font.getGlyphSet()
    hmtx = font["hmtx"]
    parts, x = [], 0.0
    for ch in WORD:
        name = cmap[ord(ch)]
        pen = SVGPathPen(glyphs)
        glyphs[name].draw(pen)
        parts.append(
            f'<path transform="translate({x:.2f} 0) scale({scale:.5f} {-scale:.5f})" d="{pen.getCommands()}"/>'
        )
        x += hmtx[name][0] * scale + TRACKING_EM * FONT_SIZE
    width = x - TRACKING_EM * FONT_SIZE
    x_height = font["OS/2"].sxHeight * scale
    return "".join(parts), width, x_height


def svg(width: float, height: float, title: str, body: str) -> str:
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width:.0f} {height:.0f}" '
        f'width="{width:.0f}" height="{height:.0f}" role="img" aria-label="{title}">'
        f"<title>{title}</title>{body}</svg>\n"
    )


def write_variant(name: str, svg_text: str, png_width: int, png_suffix: str = "") -> None:
    (BRAND / f"{name}.svg").write_text(svg_text)
    png = cairosvg.svg2png(bytestring=svg_text.encode(), output_width=png_width)
    (BRAND / f"{name}{png_suffix}.png").write_bytes(png)
    print(f"{name}.svg {len(svg_text)} byte, {name}{png_suffix}.png {len(png)} byte")


def main() -> int:
    mark_d = trace_mark_path()
    word_paths, word_width, x_height = wordmark_path()
    baseline = MARK / 2 + x_height / 2
    logo_width = MARK + GAP + word_width

    variants = [
        ("ink", INK, "ink di atas latar terang"),
        ("paper", PAPER, "paper di atas latar gelap"),
        ("mono", MONO, "mono satu warna untuk cetak"),
    ]
    for suffix, fill, desc in variants:
        icon = svg(
            MARK, MARK, f"Meow Labs mark {desc}",
            f'<path fill="{fill}" d="{mark_d}"/>',
        )
        # Suffix -1024: meowlabs-mark-ink.png adalah sumber trace, jangan ditimpa.
        write_variant(f"meowlabs-mark-{suffix}", icon, 1024, png_suffix="-1024")
        logo = svg(
            logo_width, MARK, f"Meow Labs logo {desc}",
            f'<g fill="{fill}"><path d="{mark_d}"/>'
            f'<g transform="translate({MARK + GAP:.0f} {baseline:.1f})">{word_paths}</g></g>',
        )
        write_variant(f"meowlabs-logo-{suffix}", logo, 2048)

    # Bukti kesetiaan trace lawan alpha sumber pada 512px.
    ref = Image.open(SRC_MARK).convert("RGBA").getchannel("A")
    rendered = Image.open(io.BytesIO(cairosvg.svg2png(
        url=str(BRAND / "meowlabs-mark-ink.svg"),
        output_width=MARK, output_height=MARK,
    ))).convert("RGBA").getchannel("A")
    a = [v >= 128 for v in ref.getdata()]
    b = [v >= 128 for v in rendered.getdata()]
    inter = sum(1 for x, y in zip(a, b) if x and y)
    union = sum(1 for x, y in zip(a, b) if x or y)
    print(f"IoU trace lawan alpha sumber: {inter / union:.4f}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
