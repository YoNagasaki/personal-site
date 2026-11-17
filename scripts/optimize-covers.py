# 压缩封面图：统一缩到 460px 宽，减小体积、加快首屏加载
# 用法：python scripts/optimize-covers.py
from pathlib import Path

from PIL import Image

MAX_WIDTH = 460
QUALITY = 82

folder = Path("public/covers")
for path in sorted(folder.glob("*.jpg")):
    image = Image.open(path).convert("RGB")
    width, height = image.size
    if width > MAX_WIDTH:
        image = image.resize((MAX_WIDTH, round(height * MAX_WIDTH / width)), Image.LANCZOS)
    image.save(path, "JPEG", quality=QUALITY, optimize=True, progressive=True)
    print(f"{path.name:32s} {image.size[0]}x{image.size[1]}  {path.stat().st_size // 1024} KB")
