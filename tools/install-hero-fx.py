# Install Astra hero VFX masks: verify native transparency (never cut backgrounds), convert to webp, write manifest.
import os, json, sys
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'art', 'astra-src', 'heroes')
DST = os.path.join(ROOT, 'client', 'public', 'fx', 'astra', 'heroes')
MAN = os.path.join(ROOT, 'client', 'src', 'render', 'vfx', 'newheroes-astra.json')
man, bad = {}, []
for hero in sorted(os.listdir(SRC)):
    d = os.path.join(SRC, hero)
    if not os.path.isdir(d): continue
    for f in sorted(os.listdir(d)):
        if not f.endswith('.png'): continue
        im = Image.open(os.path.join(d, f))
        if im.mode != 'RGBA': bad.append(f'{hero}/{f}: mode {im.mode}'); continue
        w, h = im.size; a = im.getchannel('A')
        corners = [a.getpixel(p) for p in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)]]
        lo = a.getextrema()[0]
        if max(corners) > 8 or lo > 8: bad.append(f'{hero}/{f}: not transparent (corners {corners})'); continue
        s = 512 / max(w, h); im = im.resize((round(w * s), round(h * s)), Image.LANCZOS)
        os.makedirs(os.path.join(DST, hero), exist_ok=True)
        im.save(os.path.join(DST, hero, f[:-4] + '.webp'), 'WEBP', quality=90, method=6)
        man.setdefault(hero, []).append(f[:-4])
json.dump(man, open(MAN, 'w'), indent=1)
print(json.dumps(man)); print('REJECTED:', *bad, sep='\n  ')
