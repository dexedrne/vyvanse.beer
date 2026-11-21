"""The KH mods' card art, cut from the paintings.

Every picture on the KH mods tab is a still-life painting: objects on a ledge, an empty place. None is a
game image, and nothing is drawn onto them here: each output is one crop of one painting, resized with
LANCZOS and saved as lossy WebP. The two Roxas May Cry paintings carry their own painted title lettering;
their cartridge labels are cut from below it, so every label is textless like the rest of the shelf.

  key art         public/img/art/<slug>.webp     1600 x 840
  phone backdrop  public/img/<slug>-phone.webp   800 x 760
  cartridge label public/img/thumb/<slug>.webp   480 x 320 (the cart shows a centred 4:3 crop of it)

A crop is the largest box of the wanted shape that fits the painting (or the band of it named by
`rows`), placed by a pair of numbers: 0 is hard against the left or top edge, 1 the right or bottom.
The two Roxas May Cry paintings are 1200 x 675, so their key art is enlarged by a third.

usage: python3 -I scripts/khmods-art.py <paintings folder> [out_dir, default public/img]
The folder holds <name>.png, in it or in its ref/ subfolder. Requires Pillow.
"""
import sys
from pathlib import Path
from PIL import Image

src, out = Path(sys.argv[1]), Path(sys.argv[2] if len(sys.argv) > 2 else 'public/img')

KEY, PHONE, LABEL = (1600, 840), (800, 760), (480, 320)
KEY_BYTES = 200_000  # the key art is the first thing a card loads

# slug: painting, then for each picture where its crop sits (x, y), and for the label an optional
# (top, bottom) band of the painting to stay inside
ART = {
    'roxas-may-cry': dict(painting='roxas-may-cry', key=(0.5, 0.5), phone=(0.5, 0.5), label=(0.69, 1.0), rows=(0.52, 1.0)),
    'xion-always-cries': dict(painting='xion-always-cries', key=(0.5, 0.5), phone=(0.55, 0.5), label=(0.9, 1.0), rows=(0.52, 1.0)),
    'nmc-fixed': dict(painting='late', key=(0.5, 0.3), phone=(1.0, 0.5), label=(1.0, 0.4), rows=(0.0, 0.92)),
    'nmc-recomp': dict(painting='postgame', key=(0.5, 0.5), phone=(0.75, 0.5), label=(0.9, 0.5)),
    'kh2fm-save-converter': dict(painting='ending', key=(0.5, 1.0), phone=(0.92, 0.5), label=(1.0, 0.5)),
    'kh2-progress-flag-compiler': dict(painting='settings', key=(0.5, 0.5), phone=(0.18, 0.5), label=(0.0, 0.5)),
    'days-iphone': dict(painting='days', key=(0.5, 0.7), phone=(0.29, 0.5), label=(0.5, 0.5)),
}


def painting(name):
    for folder in (src, src / 'ref'):
        if (folder / f'{name}.png').is_file():
            return Image.open(folder / f'{name}.png').convert('RGB')
    sys.exit(f'no painting {name}.png in {src} or {src / "ref"}')


def cut(im, size, at, rows=(0.0, 1.0)):
    # cover crop: the largest box of the wanted shape inside the band, then one LANCZOS resize
    w, h = im.size
    top, bottom = round(h * rows[0]), round(h * rows[1])
    shape = size[0] / size[1]
    bw = min(w, round((bottom - top) * shape))
    bh = min(bottom - top, round(bw / shape))
    x = round((w - bw) * at[0])
    y = top + round((bottom - top - bh) * at[1])
    return im.crop((x, y, x + bw, y + bh)).resize(size, Image.LANCZOS)


def save(im, path, quality, limit=None):
    # lossy WebP; with a limit, the quality steps down until the file is under it
    path.parent.mkdir(parents=True, exist_ok=True)
    while True:
        im.save(path, 'WEBP', quality=quality, method=6)
        if not limit or path.stat().st_size <= limit or quality <= 60:
            return quality
        quality -= 2


for slug, a in ART.items():
    im = painting(a['painting'])
    made = [
        (out / 'art' / f'{slug}.webp', cut(im, KEY, a['key']), 88, KEY_BYTES),
        (out / f'{slug}-phone.webp', cut(im, PHONE, a['phone']), 84, None),
        (out / 'thumb' / f'{slug}.webp', cut(im, LABEL, a['label'], a.get('rows', (0.0, 1.0))), 86, None),
    ]
    for path, picture, quality, limit in made:
        q = save(picture, path, quality, limit)
        print(path, Image.open(path).size, path.stat().st_size, f'q{q}', f'from {a["painting"]}.png {im.size}')
