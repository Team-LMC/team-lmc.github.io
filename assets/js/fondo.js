/* Team LMC · fondo vivo: cintas que siguen al cursor, hilo de avance y luz en las tarjetas */
(function () {
  var css = document.createElement('link');
  css.rel = 'stylesheet'; css.href = '/assets/css/fondo.css?v=17';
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
  // logo anterior (imagen original) desarmado, sus piezas flotan sin volver a armarse
  var viejo = new Image();
  viejo.onload = function () { if (quieto) pintar(0); };
  viejo.src = '/assets/logo/antiguo.png';
  function logoViejo(t) {
    if (!viejo.naturalWidth) return;
    var N = 12, tw = viejo.naturalWidth / N, th = viejo.naturalHeight / N, m = w < 700;
    var lado = m ? 26 : 44, franja = w * (m ? .12 : .2);
    x.save(); x.globalAlpha = .13;
    for (var i = 0; i < N * N; i += m ? 3 : 1) {
      var az = Math.sin(i * 12.9898) * 43758.5453; az -= Math.floor(az);
      var bz = Math.sin(i * 78.233) * 12543.123; bz -= Math.floor(bz);
      var px = (i % 2 ? w - az * franja : az * franja) + Math.sin(t * .0003 + i) * 16;
      var py = bz * h + Math.cos(t * .00035 + i * 2.3) * 24;
      x.save(); x.translate(px, py); x.rotate(az * 6.28 + t * .00008);
      x.drawImage(viejo, (i % N) * tw, ((i / N) | 0) * th, tw, th, -lado / 2, -lado / 2, lado, lado);
      x.restore();
    }
    x.restore();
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
    logoViejo(t);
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

/* un solo botón de cuenta en la barra: el registro está dentro de «Iniciar sesión» */
(function () {
  function limpiar() {
    document.querySelectorAll('.nav-end a, .nav-end button, header nav ~ * button').forEach(function (b) {
      if (/^(registrarse|sign up|register)$/i.test(b.textContent.trim())) b.style.display = 'none';
    });
  }
  limpiar(); new MutationObserver(limpiar).observe(document.body, { childList: true, subtree: true });
})();
