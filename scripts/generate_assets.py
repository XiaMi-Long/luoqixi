from __future__ import annotations

import math
import random
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "src" / "assets" / "generated"


def lerp(a: int, b: int, t: float) -> int:
    """Interpolate a color channel.

    Args:
        a: Start channel value.
        b: End channel value.
        t: Interpolation progress.

    Returns:
        The interpolated channel value.

    @changeLog
    - Created
    """
    return int(a + (b - a) * t)


def gradient(size: tuple[int, int], top: tuple[int, int, int], bottom: tuple[int, int, int]) -> Image.Image:
    """Create a vertical RGB gradient.

    Args:
        size: Output image width and height.
        top: Top RGB color.
        bottom: Bottom RGB color.

    Returns:
        A Pillow image with a vertical gradient.

    @changeLog
    - Created
    """
    width, height = size
    image = Image.new("RGB", size)
    draw = ImageDraw.Draw(image)

    for y in range(height):
        t = y / max(1, height - 1)
        color = tuple(lerp(top[i], bottom[i], t) for i in range(3))
        draw.line([(0, y), (width, y)], fill=color)

    return image.convert("RGBA")


def add_stars(draw: ImageDraw.ImageDraw, width: int, height: int, count: int, seed: int) -> None:
    """Scatter small stars across a canvas.

    Args:
        draw: Pillow drawing context.
        width: Canvas width.
        height: Canvas height.
        count: Number of stars.
        seed: Random seed for deterministic output.

    Returns:
        None.

    @changeLog
    - Created
    """
    rng = random.Random(seed)

    for _ in range(count):
        x = rng.randint(0, width)
        y = rng.randint(0, height)
        radius = rng.choice([1, 1, 1, 2])
        alpha = rng.randint(70, 210)
        draw.ellipse((x - radius, y - radius, x + radius, y + radius), fill=(190, 230, 255, alpha))


def draw_magic_circle(draw: ImageDraw.ImageDraw, center: tuple[int, int], radius: int, alpha: int = 150) -> None:
    """Draw a geometric magic circle.

    Args:
        draw: Pillow drawing context.
        center: Circle center.
        radius: Outer radius.
        alpha: Stroke opacity.

    Returns:
        None.

    @changeLog
    - Created
    """
    cx, cy = center
    stroke = (132, 220, 255, alpha)
    muted = (192, 238, 255, max(40, alpha // 2))

    for scale in (1, 0.78, 0.54):
        r = int(radius * scale)
        draw.ellipse((cx - r, cy - r, cx + r, cy + r), outline=stroke, width=2)

    points = []
    for i in range(8):
        angle = math.tau * i / 8 - math.pi / 2
        points.append((cx + math.cos(angle) * radius * 0.88, cy + math.sin(angle) * radius * 0.88))

    for i, point in enumerate(points):
        draw.line((point, points[(i + 3) % len(points)]), fill=muted, width=1)

    for i in range(16):
        angle = math.tau * i / 16
        x1 = cx + math.cos(angle) * radius * 0.96
        y1 = cy + math.sin(angle) * radius * 0.96
        x2 = cx + math.cos(angle) * radius * 1.06
        y2 = cy + math.sin(angle) * radius * 1.06
        draw.line((x1, y1, x2, y2), fill=stroke, width=1)


def save_with_glow(base: Image.Image, path: Path) -> None:
    """Save a softly sharpened PNG asset.

    Args:
        base: Source image.
        path: Destination path.

    Returns:
        None.

    @changeLog
    - Created
    """
    base = base.filter(ImageFilter.UnsharpMask(radius=1, percent=105, threshold=4))
    base.save(path)


def hero_portrait() -> None:
    """Generate an original Roxy-inspired hero portrait.

    Returns:
        None.

    @changeLog
    - Created
    """
    width, height = 1100, 1400
    image = gradient((width, height), (10, 18, 36), (20, 40, 70))
    draw = ImageDraw.Draw(image, "RGBA")
    add_stars(draw, width, height, 280, 14)

    glow = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    g = ImageDraw.Draw(glow, "RGBA")
    g.ellipse((110, 90, 990, 970), fill=(36, 162, 235, 44))
    g.ellipse((250, 260, 850, 1260), fill=(66, 198, 255, 32))
    image.alpha_composite(glow.filter(ImageFilter.GaussianBlur(52)))

    draw_magic_circle(draw, (550, 520), 370, 110)

    # Hat and hair silhouette are stylized originals, not copied from official art.
    draw.polygon([(270, 330), (830, 330), (705, 185), (402, 184)], fill=(36, 43, 72, 245))
    draw.rounded_rectangle((300, 310, 800, 385), radius=38, fill=(31, 38, 66, 255), outline=(124, 219, 255, 120), width=3)
    draw.rectangle((376, 332, 724, 356), fill=(104, 210, 255, 105))

    hair = [(355, 386), (738, 388), (824, 1180), (682, 1280), (555, 1172), (420, 1288), (288, 1160)]
    draw.polygon(hair, fill=(58, 152, 211, 250))
    for offset, color in [(0, (114, 226, 255, 98)), (38, (32, 90, 150, 86)), (-42, (156, 238, 255, 80))]:
        draw.arc((292 + offset, 340, 616 + offset, 1288), start=68, end=238, fill=color, width=8)
        draw.arc((488 + offset, 340, 812 + offset, 1288), start=-58, end=112, fill=color, width=8)

    draw.ellipse((415, 420, 690, 705), fill=(239, 220, 202, 255), outline=(255, 255, 255, 55), width=3)
    draw.arc((442, 535, 507, 574), start=195, end=345, fill=(31, 74, 113, 220), width=6)
    draw.arc((598, 535, 663, 574), start=195, end=345, fill=(31, 74, 113, 220), width=6)
    draw.arc((520, 612, 595, 650), start=10, end=170, fill=(108, 75, 80, 150), width=3)

    draw.polygon([(410, 705), (690, 705), (808, 1118), (292, 1118)], fill=(34, 45, 77, 250))
    draw.polygon([(474, 704), (626, 704), (690, 1118), (408, 1118)], fill=(236, 238, 232, 235))
    draw.rectangle((438, 780, 662, 822), fill=(76, 196, 239, 96))
    draw.line((552, 705, 552, 1118), fill=(42, 70, 107, 125), width=4)

    for i in range(7):
        y = 860 + i * 44
        draw.arc((170, y - 80, 930, y + 190), start=200, end=340, fill=(120, 226, 255, 65), width=5)

    save_with_glow(image, OUT / "roxy-hero.png")


def village_scene() -> None:
    """Generate a moonlit village departure scene.

    Returns:
        None.

    @changeLog
    - Created
    """
    width, height = 1600, 950
    image = gradient((width, height), (8, 16, 34), (24, 48, 71))
    draw = ImageDraw.Draw(image, "RGBA")
    add_stars(draw, width, height // 2, 360, 22)

    draw.ellipse((1120, 80, 1350, 310), fill=(221, 241, 255, 220))
    draw.ellipse((1086, 72, 1300, 286), fill=(8, 16, 34, 220))

    for base_x in range(-100, width + 220, 260):
        draw.polygon([(base_x, 720), (base_x + 110, 560), (base_x + 220, 720)], fill=(20, 52, 64, 235))
        draw.rectangle((base_x + 28, 670, base_x + 192, 812), fill=(25, 68, 78, 235))
        draw.rectangle((base_x + 90, 716, base_x + 125, 812), fill=(14, 32, 45, 230))
        draw.rectangle((base_x + 48, 704, base_x + 82, 735), fill=(99, 217, 255, 75))

    for i in range(6):
        x = 170 + i * 230
        draw.line((x, 625, x - 60, 820), fill=(45, 95, 101, 190), width=8)
        draw.ellipse((x - 72, 585, x + 72, 690), fill=(28, 77, 82, 220))

    draw.polygon([(0, 805), (1600, 760), (1600, 950), (0, 950)], fill=(8, 24, 36, 255))

    # Lone traveler from behind.
    draw.ellipse((720, 615, 790, 692), fill=(60, 154, 220, 255))
    draw.polygon([(695, 690), (815, 690), (858, 886), (652, 886)], fill=(28, 40, 68, 255))
    draw.line((742, 685, 666, 880), fill=(83, 202, 255, 160), width=7)
    draw.line((774, 685, 842, 878), fill=(83, 202, 255, 160), width=7)
    draw.line((806, 742, 920, 620), fill=(121, 222, 255, 180), width=7)
    draw.ellipse((902, 600, 938, 636), outline=(121, 222, 255, 170), width=4)

    image.alpha_composite(Image.new("RGBA", (width, height), (0, 0, 0, 0)).filter(ImageFilter.GaussianBlur(18)))
    save_with_glow(image, OUT / "migurd-village.png")


def astrolabe_scene() -> None:
    """Generate a parchment astrolabe and spell-note background.

    Returns:
        None.

    @changeLog
    - Created
    """
    width, height = 1400, 900
    image = gradient((width, height), (32, 42, 58), (14, 24, 42))
    draw = ImageDraw.Draw(image, "RGBA")
    add_stars(draw, width, height, 190, 35)

    draw.rounded_rectangle((90, 80, 1310, 820), radius=42, fill=(221, 214, 184, 42), outline=(198, 231, 255, 70), width=2)
    draw_magic_circle(draw, (700, 450), 310, 150)

    for i in range(14):
        y = 170 + i * 42
        draw.line((180, y, 540, y + random.Random(i).randint(-12, 12)), fill=(198, 231, 255, 52), width=2)
        draw.line((860, y, 1210, y + random.Random(i + 40).randint(-12, 12)), fill=(198, 231, 255, 46), width=2)

    for i in range(9):
        x = 280 + i * 105
        draw.ellipse((x - 6, 675, x + 6, 687), fill=(125, 221, 255, 130))
        draw.line((x, 681, 700, 450), fill=(125, 221, 255, 28), width=1)

    save_with_glow(image, OUT / "astrolabe-notes.png")


def labyrinth_scene() -> None:
    """Generate a dark labyrinth scene with water-light cracks.

    Returns:
        None.

    @changeLog
    - Created
    """
    width, height = 1600, 950
    image = gradient((width, height), (4, 8, 16), (19, 31, 49))
    draw = ImageDraw.Draw(image, "RGBA")

    for i in range(18):
        x = 80 + i * 95
        shade = 25 + i % 3 * 8
        draw.polygon([(x, 0), (x + 58, 0), (x + 18, height), (x - 54, height)], fill=(shade, shade + 18, shade + 31, 120))

    rng = random.Random(42)
    for _ in range(36):
        x = rng.randint(70, width - 70)
        y = rng.randint(80, height - 120)
        length = rng.randint(70, 220)
        points = [(x, y)]
        for _ in range(rng.randint(2, 5)):
            x += rng.randint(-48, 48)
            y += rng.randint(18, 72)
            points.append((x, y))
        draw.line(points, fill=(87, 213, 255, rng.randint(46, 130)), width=rng.randint(1, 4))
        end = points[-1]
        draw.ellipse((end[0] - 2, end[1] - 2, end[0] + 2, end[1] + 2), fill=(195, 245, 255, 145))

    draw.polygon([(0, 770), (1600, 690), (1600, 950), (0, 950)], fill=(3, 7, 14, 230))
    draw.ellipse((610, 635, 995, 870), fill=(56, 170, 220, 38))
    draw.line((650, 740, 950, 718), fill=(144, 232, 255, 150), width=5)
    save_with_glow(image, OUT / "labyrinth-waterlight.png")


def water_emblem() -> None:
    """Generate a transparent water magic emblem.

    Returns:
        None.

    @changeLog
    - Created
    """
    size = 900
    image = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image, "RGBA")
    draw_magic_circle(draw, (size // 2, size // 2), 320, 190)

    for i in range(3):
        offset = i * 54
        draw.arc((250 - offset, 360 + offset, 650 + offset, 610 + offset), start=196, end=344, fill=(122, 226, 255, 170 - i * 40), width=18 - i * 4)

    draw.polygon([(450, 190), (545, 458), (450, 704), (354, 458)], fill=(102, 214, 255, 58), outline=(186, 240, 255, 145))
    save_with_glow(image, OUT / "water-emblem.png")


def main() -> None:
    """Generate all local image assets for the archive page.

    Returns:
        None.

    @changeLog
    - Created
    """
    OUT.mkdir(parents=True, exist_ok=True)
    hero_portrait()
    village_scene()
    astrolabe_scene()
    labyrinth_scene()
    water_emblem()


if __name__ == "__main__":
    main()
