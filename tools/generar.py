# Genera la vista previa (1200x630) y la página de cada carta en cartas/c/. Ejecutar desde la raíz al añadir miembros.
import functools,http.server,threading,os,html
from playwright.sync_api import sync_playwright
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory='.');H.func.log_message=lambda *a:None
s=http.server.ThreadingHTTPServer(('127.0.0.1',8766),H);threading.Thread(target=s.serve_forever,daemon=True).start()
os.makedirs('cartas/c',exist_ok=True);B='https://team-lmc.github.io/cartas/'
with sync_playwright() as p:
    pg=p.chromium.launch().new_page(viewport={'width':1200,'height':630})
    pg.route('https://**',lambda r:r.continue_() if 'fonts.g' in r.request.url else r.abort())
    pg.goto('http://127.0.0.1:8766/cartas/');pg.wait_for_timeout(1200)
    if os.environ.get('FONTS'):pg.add_style_tag(path=os.environ['FONTS'])
    pg.add_style_tag(content='*{animation:none!important;transition:none!important}#og{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;gap:70px;padding:0 90px;color:#fff}#og h1{font-size:74px;overflow-wrap:anywhere}#og .card{flex:none}')
    for i,n,rs in pg.evaluate("M.concat(G).map(m=>[m[0],m[1],R])"):
        for r,nom in enumerate(rs):
            pg.evaluate("""async([i,r])=>{const m=M.concat(G).find(m=>m[0]===i);document.getElementById('og')?.remove();const d=document.createElement('div');d.id='og';d.style.background=`radial-gradient(circle at 25% 50%,${COL[r]}55,transparent 60%),#0c0206`;
d.innerHTML=`<div class="card r${r}" style="width:225px;zoom:1.55">${face(m,r)}</div><div><h1>${m[1]}</h1><p style="font-size:44px;font-weight:800;color:${COL[r]}">${R[r]}</p><p style="font-size:30px">${m[7]||(M.includes(m)?'Team LMC':'Miembro no oficial')}</p><p style="font-size:26px;opacity:.7;margin-top:40px">Álbum de creadores de Team LMC</p></div>`;document.body.append(d);await Promise.all([...d.querySelectorAll('img')].map(x=>x.decode().catch(()=>{})));await document.fonts.ready}""",[i,r])
            pg.screenshot(path=f'cartas/c/{i}-{r}.jpg',type='jpeg',quality=82)
            t=html.escape(f'Carta {nom} de {n}')
            open(f'cartas/c/{i}-{r}.html','w').write(f'<!doctype html><meta charset="utf-8"><title>{t}</title><meta name="robots" content="noindex"><meta property="og:title" content="{t}"><meta property="og:description" content="Te compartieron una carta del álbum de Team LMC"><meta property="og:image" content="{B}c/{i}-{r}.jpg?v=2"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><script>location.replace("../?carta={i}-{r}"+location.search.replace("?","&"))</script><a href="../?carta={i}-{r}">Ver la carta</a>')
