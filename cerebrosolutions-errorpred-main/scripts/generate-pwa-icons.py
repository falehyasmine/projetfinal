from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

BASE_DIR = Path(r"c:\\Users\\daoua\\Desktop\\systeme_andon\\Webplatform\\cerebrosolutions-errorpred-main")
PUBLIC_DIR = BASE_DIR / "public"


def load_font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    font_paths = [
        r"C:\\Windows\\Fonts\\segoeuib.ttf",
        r"C:\\Windows\\Fonts\\seguisb.ttf",
        r"C:\\Windows\\Fonts\\arialbd.ttf",
        r"C:\\Windows\\Fonts\\arial.ttf",
    ]
    for path in font_paths:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def create_icon(size: int, out_path: Path) -> None:
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    top = (34, 197, 94)
    bottom = (22, 163, 74)
    for y in range(size):
        t = y / (size - 1)
        r = int(top[0] * (1 - t) + bottom[0] * t)
        g = int(top[1] * (1 - t) + bottom[1] * t)
        b = int(top[2] * (1 - t) + bottom[2] * t)
        draw.line([(0, y), (size, y)], fill=(r, g, b, 255))

    text = "SF"
    target_w = size * 0.72
    target_h = size * 0.52
    font_size = int(size * 0.65)

    while font_size > 10:
        font = load_font(font_size)
        bbox = draw.textbbox((0, 0), text, font=font)
        width = bbox[2] - bbox[0]
        height = bbox[3] - bbox[1]
        if width <= target_w and height <= target_h:
            break
        font_size -= 2

    x = (size - width) / 2 - bbox[0]
    y = (size - height) / 2 - bbox[1]

    shadow_offset = max(1, size // 64)
    shadow_color = (12, 92, 45, 120)
    draw.text((x + shadow_offset, y + shadow_offset), text, font=font, fill=shadow_color)
    draw.text((x, y), text, font=font, fill=(255, 255, 255, 255))

    img.save(out_path, format="PNG")


def main() -> None:
    outputs = {
        "icon-512x512.png": 512,
        "icon-192x192.png": 192,
        "apple-icon.png": 180,
        "icon-light-32x32.png": 32,
        "icon-dark-32x32.png": 32,
    }

    for name, size in outputs.items():
        create_icon(size, PUBLIC_DIR / name)

    print("Generated icons:", ", ".join(outputs.keys()))


if __name__ == "__main__":
    main()
