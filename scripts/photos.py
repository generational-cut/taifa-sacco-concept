#!/usr/bin/env python3
"""Download, crop and self-host the site's photos, and write their credits.

    python3 -I scripts/photos.py            # fetch anything missing, rewrite credits
    python3 -I scripts/photos.py --force    # re-fetch everything

Writes public/photos/<id>-<width>.webp (each under 150 KB) and src/data/photo-credits.ts.
Only Wikimedia Commons files under CC BY, CC BY-SA, CC0 or public domain are accepted;
anything else stops the script. Photos of people come from Pexels or Unsplash (needs an
API key; not wired up yet). Edit the MANIFEST below, not the generated files.
"""
from __future__ import annotations

import html
import io
import json
import re
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'photos'
CREDITS = ROOT / 'src' / 'data' / 'photo-credits.ts'
UA = 'TaifaConceptSite/0.1 (self-hosted photo credits build)'
MAX_BYTES = 150_000
ALLOWED = re.compile(r'^(CC BY(-SA)? [0-9.]+|CC0( 1\.0)?|Public domain)$', re.I)

# id, Commons file, alt text, used for, widths, crop (aspect w/h or None to keep), focus (x, y) 0..1,
# keep (optional box of the source to use, as fractions l, t, r, b), note on what we changed.
MANIFEST = [
    dict(id='mount-kenya', file='Mount Kenya.jpg', widths=[960, 1536], aspect=None,
         author='Håkon Dahlmo',  # file page: "Picture taken by Håkon Dahlmo"; no machine-readable author
         alt='The rocky peaks of Mount Kenya glowing gold at sunrise above the clouds', used='Home hero'),
    dict(id='nyeri-countryside', file='Nyeri, Kenya - 51936394609.jpg', widths=[800, 1200], aspect=None,
         alt='Farmland near Nyeri with Mount Kenya on the horizon', used='Home mosaic, About hero'),
    dict(id='tea-karatina', file='Tea picking in karatina nyeri county.jpg', widths=[640, 960], aspect=None,
         keep=(0, 0.58, 1, 1), alt='Tea bushes in Karatina, Nyeri County', used='Home mosaic',
         note='cropped to the tea leaves, no people'),
    dict(id='produce-stall', file='Fruits and Vegetable for Sale.jpg', widths=[800, 1200], aspect=None,
         alt='Fruit and vegetables stacked for sale at a Kenyan market stall', used='Home mosaic'),
    dict(id='bishop-gatimu-sign', file='Bishop Gatimu Girls - signage.jpg', widths=[640, 960], aspect=None,
         alt='The gate and sign of Bishop Gatimu Ngandu Girls High School, Nyeri', used='Home mosaic'),
    # Product cards (16:10)
    dict(id='product-holiday', file='Diani beach.JPG', widths=[480, 800], aspect=16 / 10, focus=(0.6, 0.6),
         alt='White sand and turquoise sea at Diani Beach on the Kenyan coast', used='Holiday account card'),
    dict(id='product-fixed-deposit', file="Tea Plantation in Murang'a County.jpg", widths=[480, 800], aspect=16 / 10,
         focus=(0.5, 0.42), alt="Rows of tea bushes under tall trees in Murang'a County, next to Nyeri",
         used='Fixed Deposit account card'),
    dict(id='product-institution', file='Bishop Gatimu Girls in Nyeri County.jpg', widths=[480, 800], aspect=16 / 10,
         focus=(0.42, 0.5), alt='The entrance of a girls\u2019 high school in Nyeri County', used='Institution/Company account card'),
]


def api(params: dict) -> dict:
    url = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({'format': 'json', **params})
    for attempt in range(5):
        try:
            return json.load(urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=40))
        except urllib.error.HTTPError as e:
            if e.code != 429:
                raise
            time.sleep(15 * (attempt + 1))
    raise SystemExit('Commons kept answering 429; try again later.')


def get(url: str) -> bytes:
    for attempt in range(5):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=60).read()
        except urllib.error.HTTPError as e:
            if e.code != 429:
                raise
            time.sleep(15 * (attempt + 1))
    raise SystemExit(f'Could not download {url}')


def text(meta: dict, key: str) -> str:
    raw = meta.get(key, {}).get('value', '')
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', raw))).strip()


def crop(im: Image.Image, spec: dict) -> Image.Image:
    if 'keep' in spec:
        l, t, r, b = spec['keep']
        im = im.crop((round(l * im.width), round(t * im.height), round(r * im.width), round(b * im.height)))
    aspect = spec.get('aspect')
    if not aspect:
        return im
    fx, fy = spec.get('focus', (0.5, 0.5))
    if im.width / im.height > aspect:  # too wide: trim the sides
        w = round(im.height * aspect)
        x = min(max(0, round(fx * im.width - w / 2)), im.width - w)
        return im.crop((x, 0, x + w, im.height))
    h = round(im.width / aspect)
    y = min(max(0, round(fy * im.height - h / 2)), im.height - h)
    return im.crop((0, y, im.width, y + h))


def save_webp(im: Image.Image, path: Path) -> int:
    for q in (82, 76, 70, 64, 58, 52, 46):
        buf = io.BytesIO()
        im.save(buf, 'WEBP', quality=q, method=6)
        if buf.tell() <= MAX_BYTES:
            path.write_bytes(buf.getvalue())
            return buf.tell()
    raise SystemExit(f'{path.name} stays over {MAX_BYTES} bytes; use a smaller width')


def main() -> None:
    force = '--force' in sys.argv
    OUT.mkdir(parents=True, exist_ok=True)
    credits = []
    for spec in MANIFEST:
        title = 'File:' + spec['file']
        page = next(iter(api({'action': 'query', 'titles': title, 'prop': 'imageinfo',
                              'iiprop': 'url|size|extmetadata', 'iiurlwidth': 2400})['query']['pages'].values()))
        if 'imageinfo' not in page:
            raise SystemExit(f'Not on Commons: {title}')
        info = page['imageinfo'][0]
        meta = info.get('extmetadata', {})
        licence = text(meta, 'LicenseShortName')
        if not ALLOWED.match(licence):
            raise SystemExit(f'{title}: licence "{licence}" is not CC BY, CC BY-SA, CC0 or public domain')
        author = spec.get('author') or text(meta, 'Artist') or 'Unknown'
        author = re.sub(r'\s*This file was uploaded.*$', '', author).strip()
        targets = [OUT / f"{spec['id']}-{w}.webp" for w in spec['widths']]
        sizes = []
        if force or not all(t.exists() for t in targets):
            time.sleep(3)
            src = Image.open(io.BytesIO(get(info.get('thumburl') or info['url']))).convert('RGB')
            art = crop(src, spec)
            for w, t in zip(spec['widths'], targets):
                w = min(w, art.width)
                im = art.resize((w, round(art.height * w / art.width)), Image.LANCZOS)
                sizes.append((t.name, im.size, save_webp(im, t)))
        else:
            for t in targets:
                with Image.open(t) as im:
                    sizes.append((t.name, im.size, t.stat().st_size))
        for name, (w, h), n in sizes:
            print(f'{name:36} {w}x{h}  {n / 1000:6.1f} KB')
        w, h = sizes[-1][1]
        credits.append({
            'id': spec['id'],
            'base': f"/photos/{spec['id']}",
            'widths': [s[1][0] for s in sizes],
            'width': w,
            'height': h,
            'alt': spec['alt'],
            'title': spec['file'].rsplit('.', 1)[0],
            'author': author,
            'license': licence,
            'licenseUrl': text(meta, 'LicenseUrl') or None,
            'source': info['descriptionurl'],
            'site': 'Wikimedia Commons',
            'changes': spec.get('note', 'cropped' if spec.get('aspect') else 'resized') + ', converted to WebP',
            'usedFor': spec['used'],
        })
    body = json.dumps(credits, indent=2, ensure_ascii=False)
    CREDITS.write_text(
        '// Generated by scripts/photos.py - edit its MANIFEST, not this file.\n'
        'export type PhotoCredit = {\n'
        '  id: string\n  base: string\n  widths: number[]\n  width: number\n  height: number\n  alt: string\n'
        '  title: string\n  author: string\n  license: string\n  licenseUrl: string | null\n  source: string\n'
        '  site: string\n  changes: string\n  usedFor: string\n}\n\n'
        f'export const photoCredits: PhotoCredit[] = {body};\n'
    )
    print(f'wrote {CREDITS.relative_to(ROOT)} ({len(credits)} photos)')


if __name__ == '__main__':
    main()
