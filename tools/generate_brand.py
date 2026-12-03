"""Generate square avatars that match the personal PF mark."""

from pathlib import Path
from PIL import Image, ImageDraw


ROOT = Path(__file__).resolve().parents[1]
BRAND = ROOT / 'public' / 'brand'
SIZE = 1080
AA = 3
BG = '#080d14'
FG = '#edf5f5'
ACCENT = '#8ef1d4'


def draw_avatar(transparent: bool) -> None:
    image = Image.new('RGBA', (SIZE * AA, SIZE * AA), (0, 0, 0, 0) if transparent else BG)
    draw = ImageDraw.Draw(image)
    scale = SIZE * AA / 100

    def pt(x, y):
        return (round(x * scale), round(y * scale))

    def line(points, color=FG, width=6.5):
        draw.line([pt(x, y) for x, y in points], fill=color, width=round(width * scale), joint='curve')

    # The mark is enlarged from its 100-unit SVG layout, retaining generous padding.
    line([(20, 75), (20, 25), (42, 25)])
    curve = []
    for step in range(31):
        t = step / 30
        # Two quadratic curves describe the outside of the P bowl.
        if t <= .5:
            u = t * 2
            x = (1-u)**2 * 42 + 2*(1-u)*u * 63 + u*u * 63
            y = (1-u)**2 * 25 + 2*(1-u)*u * 25 + u*u * 42
        else:
            u = (t-.5) * 2
            x = (1-u)**2 * 63 + 2*(1-u)*u * 63 + u*u * 42
            y = (1-u)**2 * 42 + 2*(1-u)*u * 59 + u*u * 59
        curve.append((x, y))
    line(curve)
    line([(42, 59), (20, 59)])
    line([(69, 75), (69, 25), (84, 25)])
    line([(69, 50), (82, 50)])
    draw.rectangle((pt(80, 71), pt(87, 78)), fill=ACCENT)

    image.resize((SIZE, SIZE), Image.Resampling.LANCZOS).save(
        BRAND / ('avatar-transparent.png' if transparent else 'avatar.png'),
        optimize=True,
    )


if __name__ == '__main__':
    draw_avatar(False)
    draw_avatar(True)
