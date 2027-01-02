"""Makes the light versions of every photo, so they load fast on slow connections.
Run this after adding a photo:  python3 tools/photos.py   (needs: pip install pillow)
The .jpg files stay as the originals. The site uses the .webp files, and falls back to the .jpg if one is missing."""
import base64, io, json
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parent.parent / "images"
blur = {}


def save(im, out, width, quality):
    out.parent.mkdir(exist_ok=True)
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(out, "WEBP", quality=quality, method=6)


def tiny(im):
    b = io.BytesIO()
    im.resize((16, max(1, round(im.height * 16 / im.width))), Image.LANCZOS).save(b, "WEBP", quality=40, method=6)
    return "data:image/webp;base64," + base64.b64encode(b.getvalue()).decode()


for f in sorted((root / "modeling").glob("*.jpg")):
    im = Image.open(f).convert("RGB")
    save(im, f.with_suffix(".webp"), 1080, 76)
    save(im, f.parent / "s" / (f.stem + ".webp"), 640, 72)
    blur["modeling/" + f.stem] = tiny(im)
for f in sorted((root / "events").glob("*.jpg")):
    im = Image.open(f).convert("RGB")
    save(im, f.with_suffix(".webp"), 640, 74)
    blur["events/" + f.stem] = tiny(im)
for f in sorted((root / "events" / "all").glob("*.jpg")):
    im = Image.open(f).convert("RGB")
    save(im, f.with_suffix(".webp"), 1200, 72)
    save(im, f.parent / "s" / (f.stem + ".webp"), 200, 60)

(root.parent / "blur.js").write_text("/* tiny blurred versions, shown while the real photos load. Made by tools/photos.py */\nwindow.BLUR=" + json.dumps(blur, separators=(",", ":")) + ";\n")
