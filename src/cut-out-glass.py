"""Lifts the glass objects off their plain studio ground, so they can sit on any light surface or over a photo.
   python redesign/src/cut-out-glass.py <folder with the originals> [name ...]
Writes assets/img/<name>-cut-<width>.webp (with transparency) and records the sizes in assets/img/sizes.json."""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
BODY = {'prisma-remote': .93}  # sits on a dark photo, where clear glass would turn murky
src, only = Path(sys.argv[1]), set(sys.argv[2:])
out = Path(__file__).resolve().parent.parent / 'assets' / 'img'
index = out / 'sizes.json'; sizes = json.loads(index.read_text())

def ground(a, inside):
    """The empty studio: every row's own left and right margins, blended across the object."""
    h, w, _ = a.shape; b = np.empty_like(a); xs = np.arange(w)
    xs0 = np.where(inside.any(0))[0]; l, r = xs0[0], xs0[-1]
    left = nd.gaussian_filter1d(a[:, max(0, l - 60):l].mean(1), 6, axis=0); right = nd.gaussian_filter1d(a[:, r:r + 60].mean(1), 6, axis=0)
    t = np.clip((xs - l) / (r - l), 0, 1)[None, :, None]
    return left[:, None] * (1 - t) + right[:, None] * t

for f in sorted(src.glob('prisma-*.jp*g')):
    if only and f.stem not in only: continue
    im = Image.open(f).convert('RGB'); im = im.resize((1700, 956), Image.LANCZOS); a = np.asarray(im).astype(float) / 255
    # the object: strong colour or strong edges, whatever the ground does behind it
    sat = a.max(2) - a.min(2); edge = nd.gaussian_gradient_magnitude(a.mean(2), 1.5)
    m = nd.binary_closing((sat > .2) | (edge > .012), iterations=6); m = nd.binary_fill_holes(m); m = nd.binary_opening(m, iterations=3); lab, n = nd.label(m)
    big = np.argsort(nd.sum(m, lab, range(1, n + 1)))[::-1][:1] + 1; m = np.isin(lab, big)
    if f.stem == 'prisma-visit':                               # its shadow touches the wheels: below the case, colour alone decides
        low = np.where(m.any(1))[0]; low = round(low[0] + (low[-1] - low[0]) * .86); m[low:] &= nd.binary_dilation(nd.binary_opening(sat > .27, iterations=2), iterations=2)[low:]
    b = ground(a, nd.binary_dilation(m, iterations=22))
    # the least cover that still gives the same picture over that ground (glass stays see-through)
    d = a - b; al = np.where(d < 0, -d / b, d / np.maximum(1 - b, .06)).max(2).clip(0, 1)
    al = np.clip((al - .035) / .965, 0, 1)
    soft = nd.gaussian_filter(nd.binary_dilation(m, iterations=2).astype(float), 1.4)
    al = al * soft                                             # only the object: the page draws its own shadow
    al = np.maximum(al, soft * BODY.get(f.stem, .16))          # a breath of body in the clearest glass
    c = np.where(al[..., None] > .02, (a - b * (1 - al[..., None])) / np.maximum(al[..., None], .02), a).clip(0, 1)
    rgba = Image.fromarray((np.dstack([c, al]) * 255).round().astype('uint8'), 'RGBA'); rgba = rgba.crop(rgba.getchannel('A').point(lambda v: 255 if v > 6 else 0).getbbox())
    name = f.stem + '-cut'; widths = [w for w in (320, 640) if w <= rgba.width]; widths += [rgba.width] if rgba.width < 640 else []
    for w in widths: rgba.resize((w, round(rgba.height * w / rgba.width)), Image.LANCZOS).save(out / f'{name}-{w}.webp', quality=84, method=5)
    sizes[name] = {'w': rgba.width, 'h': rgba.height, 'widths': widths}
    print(name, rgba.size, widths, [round((out / f'{name}-{w}.webp').stat().st_size / 1024) for w in widths], 'KB')
index.write_text(json.dumps(sizes, indent=1))
