"""Makes the web copies of the pictures.
   python redesign/src/prepare-images.py <folder with the originals> [name ...]
Names starting with "site-" are the photos of people from the original website, shown small.
Writes assets/img/<name>-<width>.webp and records the sizes in assets/img/sizes.json."""
import json, sys
from pathlib import Path
from PIL import Image, ImageFilter
WIDE = {'prisma-remote': 1.12}  # share of the picture's height to keep across, for the wider objects
src, only = Path(sys.argv[1]), set(sys.argv[2:])
out = Path(__file__).resolve().parent.parent / 'assets' / 'img'; out.mkdir(parents=True, exist_ok=True)
index = out / 'sizes.json'; sizes = json.loads(index.read_text()) if index.exists() else {}
for f in sorted(src.glob('*.jp*g')):
    if only and f.stem not in only: continue
    im = Image.open(f).convert('RGB')
    if f.stem.startswith('prisma-') and f.stem != 'prisma-hero':  # one object on a plain ground: make it 4:5 by growing the ground above and below
        w = round(im.height * WIDE.get(f.stem, 1)); left = (im.width - w) // 2; im = im.crop((left, 0, left + w, im.height))
        gap = (round(w * 1.25) - im.height) // 2; tall = Image.new('RGB', (w, im.height + gap * 2)); tall.paste(im, (0, gap))
        for strip, y in ((im.crop((0, 0, w, 24)), 0), (im.crop((0, im.height - 24, w, im.height)), gap + im.height)):
            tall.paste(strip.resize((w, 1), Image.BOX).filter(ImageFilter.GaussianBlur(60)).resize((w, gap)), (0, y))
        im = tall
    widths = [w for w in ((600, 1182, 1600) if f.stem.startswith('site-') else (900, 1600, 2560) if im.width > im.height else (700, 1300)) if w <= im.width]
    for w in widths:
        im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(out / f'{f.stem}-{w}.webp', quality=82, method=5)
    sizes[f.stem] = {'w': im.width, 'h': im.height, 'widths': widths}
    print(f.stem, im.size, [round((out / f'{f.stem}-{w}.webp').stat().st_size / 1024) for w in widths], 'KB')
index.write_text(json.dumps(sizes, indent=1))
