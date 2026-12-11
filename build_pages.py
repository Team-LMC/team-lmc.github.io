import json, re, pathlib, html, shutil

root = pathlib.Path(__file__).parent
src = (root / 'index.html').read_text(encoding='utf-8')
app = (root / 'assets' / 'js' / 'app.js').read_text(encoding='utf-8')
decode = json.JSONDecoder().raw_decode
DD = decode(app[app.index('const DD=') + 9:])[0]
MB = decode(app[app.index('const MB=') + 9:])[0]
SITE = 'https://team-lmc-oficial.github.io'
OG_OK = {'inicio', 'equipo', 'contenido', 'patrocinadores', 'unirse', 'lineamientos', 'firma', 'aviso-legal', 'privacidad', 'cookies'}
e = lambda v: html.escape(v, quote=True)


def render(title, desc, url, ogn, alt):
    h = src
    og = SITE + '/assets/og/%s.png?v=3' % (ogn if ogn in OG_OK else 'inicio')
    subs = [
        (r'(<meta property="og:image" content=").*?(">)', r'\g<1>%s\g<2>' % og),
        (r'(<meta property="og:image:secure_url" content=").*?(">)', r'\g<1>%s\g<2>' % og),
        (r'(<meta name="twitter:image" content=").*?(">)', r'\g<1>%s\g<2>' % og),
        (r'(<meta property="og:image:alt" content=").*?(">)', r'\g<1>%s\g<2>' % e(alt)),
        (r'(<meta name="twitter:image:alt" content=").*?(">)', r'\g<1>%s\g<2>' % e(alt)),
        (r'<title>.*?</title>', '<title>%s</title>' % e(title)),
        (r'(<meta name="description" content=").*?(">)', r'\g<1>%s\g<2>' % e(desc)),
        (r'(<link rel="canonical" href=").*?(">)', r'\g<1>%s\g<2>' % url),
        (r'(<meta property="og:url" content=").*?(">)', r'\g<1>%s\g<2>' % url),
        (r'(<meta property="og:title" content=").*?(">)', r'\g<1>%s\g<2>' % e(title)),
        (r'(<meta property="og:description" content=").*?(">)', r'\g<1>%s\g<2>' % e(desc)),
        (r'(<meta name="twitter:title" content=").*?(">)', r'\g<1>%s\g<2>' % e(title)),
        (r'(<meta name="twitter:description" content=").*?(">)', r'\g<1>%s\g<2>' % e(desc)),
    ]
    for pat, rep in subs:
        h, k = re.subn(pat, lambda m, rep=rep: m.expand(rep), h, count=1, flags=re.S)
        assert k == 1, pat
    return h


def page(n):
    d = DD[n]
    url = SITE + ('/' if n == 'inicio' else '/%s/' % n)
    return render(d['t'], d['d'], url, n, 'Team LMC · ' + (d['n'].title() if n != 'inicio' else 'Semi esports'))


def write(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding='utf-8')


for n in DD:
    if n != 'inicio':
        write(root / n / 'index.html', page(n))

for k, m in MB.items():
    write(root / 'equipo' / k / 'index.html',
          render(m['n'] + ' | Team LMC ™', m['s'], '%s/equipo/%s/' % (SITE, k), 'equipo', 'Team LMC · ' + m['n']))

eq = root / 'equipo'
for d in eq.iterdir():
    if d.is_dir() and d.name not in MB:
        shutil.rmtree(d)
        print('borrada carpeta vieja:', d.name)

h404 = page('inicio').replace('<base href="/">', '<base href="/">\n<meta name="robots" content="noindex">')
(root / '404.html').write_text(h404, encoding='utf-8')
print('listo:', ', '.join(n for n in DD if n != 'inicio'), '| integrantes:', ', '.join(MB), '+ 404.html')
