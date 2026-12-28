"""Generates the website artwork: the home page cover and the side margins.

Usage: python3 scripts/generate_art.py
The drawing shows the hills of the south of Minas Gerais, with rows of coffee
plants as dotted contour lines.
"""
import math
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "resources"
AMBER = "#f2c14e"
HILLS = ("#17414c", "#1b4f5b", "#1f5e6b", "#143a44")


def ridge(x, base, height, phase):
    """Height of a hill at x: two slow waves, so the line never repeats."""
    return base - height * (0.6 * math.sin(x / 210 + phase) + 0.4 * math.sin(x / 97 + 2 * phase))


def cover():
    width, height = 1920, 1080
    p = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" width="{width}" '
         f'height="{height}" preserveAspectRatio="xMidYMid slice"><defs>'
         '<linearGradient id="fade" x1="0" y1="0" x2="1" y2="0"><stop offset="0.42" stop-color="#fff" stop-opacity="0"/>'
         '<stop offset="0.72" stop-color="#fff"/></linearGradient>'
         f'<mask id="m"><rect width="{width}" height="{height}" fill="url(#fade)"/></mask></defs>'
         f'<rect width="{width}" height="{height}" fill="#0f2b33"/>'
         '<g mask="url(#m)">'
         f'<circle cx="1640" cy="92" r="34" fill="{AMBER}"/>']
    for i, color in enumerate(HILLS):
        base, tall, phase = 135 + 55 * i, 46 - 6 * i, 1.3 * i + 0.4
        line = " ".join(f"L{x} {ridge(x, base, tall, phase):.0f}" for x in range(760, width + 20, 20))
        p.append(f'<path d="M740 {height} {line} V{height} Z" fill="{color}"/>')
        for row in (16, 32):  # rows of coffee plants, parallel to the ridge
            p.append("".join(
                f'<circle cx="{x}" cy="{ridge(x, base, tall, phase) + row:.0f}" r="2.6" '
                f'fill="{AMBER}" fill-opacity="{0.55 - 0.1 * i:.2f}"/>'
                for x in range(780 + row, width, 26)))
    p.append("</g></svg>")
    return "\n".join(p) + "\n"


def margin(mirror, dark):
    """Vertical dotted contour lines; they fade towards the text and tile vertically."""
    w, h = 420, 1400
    a, b = ("1", "0") if mirror else ("0", "1")
    color = AMBER if dark else "#0f5c6b"
    p = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">'
         f'<defs><linearGradient id="f" x1="{a}" y1="0" x2="{b}" y2="0"><stop offset="0" stop-color="#fff"/>'
         '<stop offset="0.7" stop-color="#fff" stop-opacity="0"/></linearGradient>'
         f'<mask id="m"><rect width="{w}" height="{h}" fill="url(#f)"/></mask></defs>'
         f'<g mask="url(#m)" fill="{color}" opacity="{0.35 if dark else 0.3}">']
    for lane in range(7):
        for y in range(0, h, 28):
            t = 2 * math.pi * y / h  # whole periods, so the top meets the bottom
            x = 24 + 36 * lane + 20 * math.sin(2 * t + lane * 0.35) + 8 * math.sin(5 * t)
            p.append(f'<circle cx="{w - x if mirror else x:.1f}" cy="{y}" r="2.4"/>')
    p.append("</g></svg>")
    return "\n".join(p) + "\n"


if __name__ == "__main__":
    (OUT / "cover" / "cover-hills.svg").write_text(cover())
    for dark, suffix in ((True, "dark"), (False, "light")):
        (OUT / "background" / f"margin-left-{suffix}.svg").write_text(margin(False, dark))
        (OUT / "background" / f"margin-right-{suffix}.svg").write_text(margin(True, dark))
