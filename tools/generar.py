# Genera la imagen y la página de cada carta (cartas/c/). Ejecutar desde la raíz al añadir miembros.
import base64,functools,http.server,threading,os,html
from playwright.sync_api import sync_playwright
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory='.');H.func.log_message=lambda *a:None
s=http.server.ThreadingHTTPServer(('127.0.0.1',8766),H);threading.Thread(target=s.serve_forever,daemon=True).start()
os.makedirs('cartas/c',exist_ok=True);B='https://team-lmc.github.io/cartas/'
with sync_playwright() as p:
    pg=p.chromium.launch().new_page();pg.route('https://**',lambda r:r.continue_() if 'fonts.g' in r.request.url else r.abort());pg.goto('http://127.0.0.1:8766/cartas/');pg.wait_for_timeout(1500)
    pg.evaluate('''Promise.all(["800 88px 'Baloo 2'","400 36px Nunito","700 52px Nunito"].map(f=>document.fonts.load(f)))''')
    for i,n,rs in pg.evaluate("M.concat(G).map(m=>[m[0],m[1],R])"):
        for r,nom in enumerate(rs):
            d=pg.evaluate("""async([i,r])=>{const f=await cardImage(M.concat(G).find(m=>m[0]===i),r),b=await createImageBitmap(f),c=document.createElement('canvas');c.width=540;c.height=750;c.getContext('2d').drawImage(b,0,0,540,750);return c.toDataURL('image/jpeg',.82)}""",[i,r])
            open(f'cartas/c/{i}-{r}.jpg','wb').write(base64.b64decode(d.split(',')[1]))
            t=html.escape(f'Carta {nom} de {n}')
            open(f'cartas/c/{i}-{r}.html','w').write(f'<!doctype html><meta charset="utf-8"><title>{t}</title><meta name="robots" content="noindex"><meta property="og:title" content="{t}"><meta property="og:description" content="Álbum de creadores de Team LMC"><meta property="og:image" content="{B}c/{i}-{r}.jpg"><meta name="twitter:card" content="summary_large_image"><script>location.replace("../?carta={i}-{r}")</script><a href="../?carta={i}-{r}">Ver la carta</a>')
