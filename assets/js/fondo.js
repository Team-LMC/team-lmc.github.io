/* Team LMC · fondo vivo: cintas que siguen al cursor, hilo de avance y luz en las tarjetas */
(function () {
  var css = document.createElement('link');
  css.rel = 'stylesheet'; css.href = '/assets/css/fondo.css?v=1';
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
  function pintar(t) {
    x.clearRect(0, 0, w, h);
    sx += (mx - sx) * .06; sy += (my - sy) * .06;
    var giro = scrollY * .0015;
    for (var i = 0; i < 14; i++) {
      x.beginPath();
      for (var px = -20; px <= w + 20; px += 24) {
        var y = h * .62 + Math.sin(px * .004 + t * .00025 + i * .22 + giro) * (90 + i * 4)
          + Math.sin(px * .0017 - t * .00018 + giro) * 110 + (i - 7) * 13;
        var cerca = Math.exp(-Math.pow((px - sx) / 160, 2));
        y += (sy - y) * cerca * .35 * (Math.abs(sy - y) < 280 ? 1 : 0);
        px < 0 ? x.moveTo(px, y) : x.lineTo(px, y);
      }
      x.strokeStyle = 'rgba(' + (i % 5 ? '181,15,28' : '255,70,85') + ',' + (.13 + i * .02) + ')';
      x.lineWidth = 1; x.stroke();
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
    var t = e.target.closest && e.target.closest('.pil,.ct,.motm-card,.alb-box,.hm-list>.cas,.carta,.mc,.sp,.vp,.pf-card,.req,.org');
    if (!t) return;
    var r = t.getBoundingClientRect();
    t.classList.add('luz');
    t.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    t.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });
  medir(); avance();
  if (!quieto) cuadro = requestAnimationFrame(ciclo);
})();
