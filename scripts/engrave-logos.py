"""Engraving masks for the client marks — the gold marks of the home strip.

Each client logo in public/logos is the client's OWN file and is never
redrawn. This script derives, from that file, a mask the page fills with the
site's gold: public/logos/engraved/<name>.png, a white image whose ALPHA says
how much gold each pixel takes.

  - the silhouette comes from the file's own transparency, or — for a logo
    saved on a solid ground — from each pixel's distance to that ground;
  - inside the mark, a logo with real tonal range keeps it as relief (dark
    areas read as grooves, light areas as polished metal); a flat one-tone
    mark is a plain silhouette, like a foil stamp.

It also writes src/lib/engraved.json (name → [width, height, optical scale])
so the page can reserve each mark's box and give every mark the same visual
weight, and a contact sheet to eyeball every mark in gold on navy before
anything ships.

usage: python -I scripts/engrave-logos.py [sheetOut.jpg]
SVG logos must first be rasterised to PNG (see RASTER below).
"""
import json
import os
import sys

import numpy as np
from PIL import Image, ImageDraw

Image.MAX_IMAGE_PIXELS = None
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'public', 'logos')
OUT = os.path.join(SRC, 'engraved')
MANIFEST = os.path.join(ROOT, 'src', 'lib', 'engraved.json')
# PNG renders of the SVG logos (decoshop, the-911), made by .verify/rasterize-svg.mjs.
RASTER = os.environ.get('ENGRAVE_RASTER', os.path.join(ROOT, '.verify', 'logo-raster'))
BOX = (520, 260)  # the mask's largest size, twice its largest display size
LOW = 0.34  # how much gold the deepest groove of a tonal mark keeps

# Per-logo corrections, each with its reason. Keys: file name without extension.
#   flat: True      → plain silhouette even though the file has tonal range
#   invert: True    → light areas become grooves (a mark drawn light-on-dark)
#   ground: (r,g,b) → the solid ground to remove when the corners do not show it
#   t: (lo, hi)     → distance-to-ground thresholds for the silhouette
OVERRIDES = {
    # One-colour marks whose file carries grey anti-aliasing or a second ink:
    # struck as a plain silhouette, the way a foil stamp would take them.
    'id-skillz': {'flat': True},
    'matos-de-boxe': {'flat': True},
    'mon-boum': {'flat': True},
    'un-rire-pour-un-enfant': {'flat': True},
    # Navy letters on a near-black tile: the two are close, the thresholds must be too.
    'prise-mma': {'flat': True, 't': (0.03, 0.10)},
    # Saved as a JPEG-like tile on orange: wider thresholds drop the halo specks.
    'noble-art-portesien': {'flat': True, 't': (0.16, 0.42)},
    # Dark figure, lighter accents: the figure is the raised metal.
    'temps-dance': {'invert': True},
    'combat-boxe': {'invert': True},
}


def smooth(x, lo, hi):
    t = np.clip((x - lo) / max(hi - lo, 1e-6), 0, 1)
    return t * t * (3 - 2 * t)


def engrave(path, opt):
    im = Image.open(path).convert('RGBA')
    if im.size[0] > 1400:
        im = im.resize((1400, round(im.size[1] * 1400 / im.size[0])), Image.LANCZOS)
    if max(im.size) < 400:
        # A small source (Mon Boum's own file is 120 px wide) is enlarged BEFORE
        # the silhouette is cut: thresholding a smooth enlargement gives clean
        # edges, enlarging a cut mask gives stairs.
        im = im.resize((im.size[0] * 3, im.size[1] * 3), Image.LANCZOS)
    px = np.asarray(im).astype(np.float32) / 255.0
    rgb, a = px[..., :3], px[..., 3]
    lum = rgb @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)

    if (a < 0.06).mean() > 0.04 and 'ground' not in opt:
        base, how = a.copy(), 'alpha'
    else:
        if 'ground' in opt:
            ground = np.array(opt['ground'], dtype=np.float32) / 255.0
        else:
            edge = np.concatenate([rgb[:3].reshape(-1, 3), rgb[-3:].reshape(-1, 3), rgb[:, :3].reshape(-1, 3), rgb[:, -3:].reshape(-1, 3)])
            ground = np.median(edge, axis=0)
        dist = np.abs(rgb - ground).max(axis=-1)
        lo, hi = opt.get('t', (0.07, 0.24))
        base, how = smooth(dist, lo, hi) * a, 'ground ' + str(tuple(int(round(c * 255)) for c in ground))

    ink = base > 0.5
    if ink.sum() < 50:
        raise SystemExit(f'{path}: no mark found')
    p5, p95 = np.percentile(lum[ink], [5, 95])
    spread = float(p95 - p5)
    if opt.get('flat') or spread < 0.22:
        tone, kind = np.ones_like(lum), 'silhouette'
    else:
        t = np.clip((lum - p5) / max(spread, 1e-6), 0, 1)
        if opt.get('invert'):
            t = 1 - t
        tone, kind = LOW + (1 - LOW) * t ** 0.85, 'relief'
    alpha = np.clip(base * tone, 0, 1)

    ys, xs = np.where(alpha > 0.04)
    x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    alpha = alpha[y0:y1, x0:x1]
    mask = Image.fromarray((alpha * 255).round().astype(np.uint8), 'L')
    scale = min(BOX[0] / mask.size[0], BOX[1] / mask.size[1], 1.0)
    size = (max(1, round(mask.size[0] * scale)), max(1, round(mask.size[1] * scale)))
    mask = mask.resize(size, Image.LANCZOS)
    out = Image.new('RGBA', size, (255, 255, 255, 0))
    out.putalpha(mask)
    return out, f'{how}, {kind} (tonal spread {spread:.2f})'


def main():
    sys.stdout.reconfigure(encoding='utf-8')
    os.makedirs(OUT, exist_ok=True)
    manifest, tiles = {}, []
    for f in sorted(os.listdir(SRC)):
        name, ext = os.path.splitext(f)
        if ext.lower() not in ('.png', '.svg'):
            continue
        path = os.path.join(SRC, f)
        if ext.lower() == '.svg':
            path = os.path.join(RASTER, name + '.png')
            if not os.path.exists(path):
                print(f'{name:28} SKIPPED — rasterise the SVG first ({path})')
                continue
        img, note = engrave(path, OVERRIDES.get(name, {}))
        img.save(os.path.join(OUT, name + '.png'), optimize=True)
        # Visual mass at a given height grows with aspect × coverage: the third
        # value is the height factor that evens it out (median mark = 1), so a
        # thin monogram is set taller than a solid square.
        cover = float(np.asarray(img.getchannel('A')).mean()) / 255.0
        manifest[name] = [img.size[0], img.size[1], (img.size[0] / img.size[1]) * max(cover, 0.02)]
        tiles.append((name, img))
        print(f'{name:28} {img.size[0]:3}x{img.size[1]:<3} {note}')
    masses = sorted(v[2] for v in manifest.values())
    median = masses[len(masses) // 2]
    for v in manifest.values():
        v[2] = round(float(np.clip((median / v[2]) ** 0.5, 0.74, 1.28)), 3)
    with open(MANIFEST, 'w', encoding='utf-8', newline='\n') as fh:
        json.dump(manifest, fh, indent=2)
        fh.write('\n')
    print(f'{len(manifest)} masks → public/logos/engraved, manifest → src/lib/engraved.json')

    if len(sys.argv) > 1:
        # Every mark in the site's gold on its navy, at twice display size.
        cols, tw, th = 5, 300, 190
        rows = -(-len(tiles) // cols)
        sheet = Image.new('RGB', (cols * tw, rows * th), (7, 13, 24))
        d = ImageDraw.Draw(sheet)
        grad = Image.linear_gradient('L').rotate(90, expand=True).resize((tw, th))
        gold = Image.merge('RGB', [grad.point(lambda v, a=a, b=b: int(a + (b - a) * v / 255)) for a, b in ((140, 243), (111, 220), (62, 166))])
        for i, (name, img) in enumerate(tiles):
            cx, cy = (i % cols) * tw, (i // cols) * th
            m = img.copy()
            m.thumbnail((tw - 90, th - 80), Image.LANCZOS)
            ox, oy = cx + (tw - m.size[0]) // 2, cy + (th - 30 - m.size[1]) // 2
            sheet.paste(gold.crop((0, 0, m.size[0], m.size[1])), (ox, oy), m.getchannel('A'))
            d.text((cx + 10, cy + th - 22), name, fill=(123, 134, 156))
        sheet.save(sys.argv[1], quality=90)
        print('contact sheet →', sys.argv[1])


if __name__ == '__main__':
    main()
