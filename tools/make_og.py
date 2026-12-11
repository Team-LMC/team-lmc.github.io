import json, re, pathlib
import pathlib
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W, H = 1200, 630
RED = (179, 38, 45)
def font(size, weight=800, here=None):
    here = pathlib.Path(here or __file__).resolve().parent
    for p, var in ((here / 'BricolageGrotesque.ttf', True), (pathlib.Path('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'), False)):
        try:
            f = ImageFont.truetype(str(p), size)
            if var:
                vals = []
                for a in f.get_variation_axes():
                    n = a['name'].decode() if isinstance(a['name'], bytes) else a['name']
                    vals.append(weight if 'eight' in n else (min(max(size / 4, a['minimum']), a['maximum']) if 'ptical' in n else a['default']))
                f.set_variation_by_axes(vals)
            return f
        except Exception:
            continue
    return ImageFont.load_default()
def tw(d, text, f, tracking):
    return sum(d.textlength(c, font=f) for c in text) + tracking * (len(text) - 1)
def spaced(d, cx, cy, text, f, fill, tracking=0):
    x = cx - tw(d, text, f, tracking) / 2
    for c in text:
        d.text((x, cy), c, font=f, fill=fill, anchor='lm')
        x += d.textlength(c, font=f) + tracking
def fit(d, text, maxw, start, minsize, tracking, weight=800, here=None):
    s = start
    while True:
        f = font(s, weight, here)
        if tw(d, text, f, tracking) <= maxw or s <= minsize: return f, s
        s -= 4

root = pathlib.Path(__file__).resolve().parent.parent
SITE = 'team-lmc-oficial.github.io'
src = (root / 'index.html').read_text(encoding='utf-8') + (root / 'assets' / 'js' / 'app.js').read_text(encoding='utf-8')
DD = json.JSONDecoder().raw_decode(src[src.index('const DD=') + 9:])[0]
GREY = (176, 168, 170)

def base(w, h):
    im = Image.new('RGBA', (w, h), (0, 0, 0, 255))
    g = Image.new('L', (w, h), 0); ImageDraw.Draw(g).ellipse((int(w*.55), -int(h*.4), int(w*1.4), int(h*1.3)), fill=70)
    red = Image.new('RGBA', (w, h), (142, 16, 25, 255)); red.putalpha(g.filter(ImageFilter.GaussianBlur(min(w, h)//5)))
    return Image.alpha_composite(im, red)
def logo(name, maxw, maxh):
    lg = Image.open(pathlib.Path(__file__).resolve().parent / name).convert('RGBA'); lg = lg.crop(lg.getbbox())
    lg.thumbnail((maxw, maxh), Image.LANCZOS); return lg
bg = base(W, H)
lg = logo('isotipo.png', 330, 330)
LX, LY = 90, (H - lg.height) // 2
bg.alpha_composite(lg, (LX, LY))
DIV = LX + 330 + 60
CX = DIV + (W - DIV) // 2

out = root / 'assets' / 'og'
out.mkdir(parents=True, exist_ok=True)
for slug, d0 in DD.items():
    name = d0.get('n') or slug.replace('-', ' ').upper()
    im = bg.copy(); dr = ImageDraw.Draw(im)
    f, s = fit(dr, name, W - DIV - 90, 100, 46, 5)
    addr = SITE if slug == 'inicio' else f'{SITE}/{slug}/'
    fa = font(26, 500)
    while tw(dr, addr, fa, 1) > W - DIV - 70: fa = font(fa.size - 2, 500)
    items = [('rule', 3), ('gap', 34), ('txt', s), ('gap', 30), ('addr', 28)]
    total = sum(h for _, h in items); y = (H - total) // 2
    for kind, h in items:
        if kind == 'rule': dr.rectangle((CX - 28, y, CX + 28, y + 2), fill=(224, 30, 43))
        elif kind == 'txt': spaced(dr, CX, y + h // 2, name, f, (255, 255, 255), 5)
        elif kind == 'addr': spaced(dr, CX, y + h // 2, addr, fa, GREY, 1)
        y += h
    dr.rectangle((DIV, 150, DIV + 1, H - 150), fill=(224, 30, 43))
    im.convert('RGB').save(out / f'{slug}.png', optimize=True)
    print('og:', slug, '->', name)

# Banners para redes y fondo del hero (logo nuevo)
soc = root / 'assets' / 'redes'; soc.mkdir(parents=True, exist_ok=True)
for fn, (w, h, sw) in {'banner-x.png': (1500, 500, 900), 'banner-youtube.png': (2560, 1440, 1100),
                       'banner-discord.png': (960, 540, 640), 'banner-twitch.png': (1200, 480, 760)}.items():
    b = base(w, h); l = logo('horizontal.png', sw, h * 0.42)
    b.alpha_composite(l, ((w - l.width) // 2, (h - l.height) // 2)); b.convert('RGB').save(soc / fn, optimize=True); print('red:', fn)
for fn, src in {'avatar.png': 'isotipo.png'}.items():
    a = base(800, 800); l = logo(src, 540, 540); a.alpha_composite(l, ((800 - l.width) // 2, (800 - l.height) // 2)); a.convert('RGB').save(soc / fn)
import shutil; (root / 'assets' / 'avatars').mkdir(exist_ok=True); shutil.copy(soc / 'banner-x.png', root / 'assets' / 'avatars' / 'banernew.png')
