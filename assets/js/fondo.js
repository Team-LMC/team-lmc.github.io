/* Team LMC · fondo vivo: cintas que siguen al cursor, hilo de avance y luz en las tarjetas */
(function () {
  var css = document.createElement('link');
  css.rel = 'stylesheet'; css.href = '/assets/css/fondo.css?v=6';
  document.head.appendChild(css);
  var quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var c = document.createElement('canvas'), x = c.getContext('2d');
  var hilo = document.createElement('div');
  c.id = 'lmc-fondo'; hilo.id = 'lmc-hilo';
  c.setAttribute('aria-hidden', 'true'); hilo.setAttribute('aria-hidden', 'true');
  document.body.prepend(c, hilo);
  var w, h, mx = -999, my = -999, sx = -999, sy = -999, cuadro = 0;
  function medir() {
    var d = Math.min(devicePixelRatio || 1, 1.5);
    w = innerWidth; h = innerHeight; c.width = w * d; c.height = h * d;
    x.setTransform(d, 0, 0, d, 0, 0);
    if (quieto) pintar(0);
  }
  // piezas del logo anterior desarmado: rombos, letras y triángulos punteados
  var tipos = ['rombo','T','E','A','M','L','M','C','tri','puntos'], piezas = [];
  for (var k = 0; k < 26; k++) piezas.push({ q: tipos[k % tipos.length], x: (k * .618 + .07) % 1, y: (k * .377 + .11) % 1,
    s: 22 + (k * 17) % 48, a: (k % 7 - 3) * .18, v: .4 + (k % 5) * .15 });
  function pintar(t) {
    x.clearRect(0, 0, w, h);
    sx += (mx - sx) * .06; sy += (my - sy) * .06;
    var n = w < 700 ? 14 : piezas.length;
    for (var i = 0; i < n; i++) {
      var p = piezas[i], s = p.s * (w < 700 ? .7 : 1);
      var px = p.x * w + Math.sin(t * .0002 * p.v + i) * 24;
      var py = ((p.y * (h + 160) - scrollY * .12 * p.v - t * .006 * p.v) % (h + 160) + h + 160) % (h + 160) - 80;
      var dx = px - sx, dy = py - sy, d = Math.hypot(dx, dy);
      if (d < 140 && d > 0) { px += dx / d * (140 - d) * .3; py += dy / d * (140 - d) * .3; }
      x.save(); x.translate(px, py); x.rotate(p.a + Math.sin(t * .0003 * p.v + i) * .25);
      x.strokeStyle = x.fillStyle = i % 4 ? 'rgba(181,15,28,.45)' : 'rgba(255,255,255,.14)';
      x.lineWidth = 2;
      if (p.q === 'rombo') { x.rotate(Math.PI / 4); x.strokeRect(-s / 2, -s / 2, s, s); }
      else if (p.q === 'tri') { x.beginPath(); x.moveTo(-s / 2, -s / 2); x.lineTo(s / 2, 0); x.lineTo(-s / 2, s / 2); x.closePath(); x.stroke(); }
      else if (p.q === 'puntos') { for (var r = 0; r < 5; r++) for (var c2 = 0; c2 <= r; c2++) x.fillRect(c2 * 9 - 20, r * 9 - 20, 3, 3); }
      else { x.font = '800 ' + s + 'px "Baloo 2",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.strokeText(p.q, 0, 0); }
      x.restore();
    }
  }
  function ciclo(t) { pintar(t); cuadro = requestAnimationFrame(ciclo); }
  function avance() {
    var max = document.documentElement.scrollHeight - innerHeight;
    hilo.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, scrollY / max) : 0) + ')';
  }
  addEventListener('resize', medir);
  addEventListener('scroll', avance, { passive: true });
  document.addEventListener('visibilitychange', function () {
    cancelAnimationFrame(cuadro);
    if (!document.hidden && !quieto) cuadro = requestAnimationFrame(ciclo);
  });
  addEventListener('pointermove', function (e) {
    mx = e.clientX; my = e.clientY;
    var t = e.target.closest && e.target.closest('.pil,.ct,.motm-card,.alb-box,.hm-list>.cas,.mc,.sp,.vp,.pf-card,.req,.org');
    if (!t) return;
    var r = t.getBoundingClientRect();
    t.classList.add('luz');
    t.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    t.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });
  medir(); avance();
  if (!quieto) cuadro = requestAnimationFrame(ciclo);
})();
