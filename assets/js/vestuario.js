/* Team LMC · vestuario
   Los integrantes salen de las tarjetas de la página Equipo (#t-equipo .mc). app.js arma la fila #hmList con ellas.
   Aquí solo se añade: el casillero vacío, el ajuste de nombres largos, las flechas, el abanico de cartas y el color de cada camiseta. */
(function () {
  'use strict';
  var fila = document.getElementById('hmList');
  var tarjetas = [].slice.call(document.querySelectorAll('#t-equipo .mc'));
  var COLORES = ['roja', 'negra', 'blanca'];
  var suave = matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth';

  tarjetas.forEach(function (t, i) { t.classList.add('cas', COLORES[i % 3]); });

  /* Nombre: si no cabe en la espalda, se achica */
  function ajustar() {
    document.querySelectorAll('.cas .nom').forEach(function (n) {
      n.style.fontSize = '';
      var ancho = n.closest('.cas').clientWidth;
      if (!ancho) return;
      var k = ancho * .47 / n.offsetWidth;
      if (k < 1) n.style.fontSize = k.toFixed(3) + 'em';
    });
  }
  function envolver(el) {
    if (!el || el.querySelector('.nom')) return;
    var s = document.createElement('span');
    s.className = 'nom';
    while (el.firstChild) s.appendChild(el.firstChild);
    el.appendChild(s);
  }
  tarjetas.forEach(function (t) { envolver(t.querySelector('h3')); });

  if (fila) {
    [].forEach.call(fila.children, function (c, i) { c.classList.add('cas', COLORES[i % 3]); envolver(c.querySelector('b')); });
    fila.insertAdjacentHTML('beforeend', '<a class="cas vacio" href="/unirse/"><strong>Forma parte de Team LMC</strong><em>Cómo unirte</em></a>');

    var cabeza = document.querySelector('.hm-head');
    var flechas = document.createElement('div');
    flechas.className = 'hm-fl';
    flechas.innerHTML = '<button type="button" aria-label="Ver anteriores"><i class="fa-solid fa-arrow-left"></i></button><button type="button" aria-label="Ver más"><i class="fa-solid fa-arrow-right"></i></button>';
    cabeza.appendChild(flechas);
    var b = flechas.children;
    var estado = function () {
      flechas.hidden = fila.scrollWidth <= fila.clientWidth + 4;
      b[0].disabled = fila.scrollLeft < 4;
      b[1].disabled = fila.scrollLeft + fila.clientWidth >= fila.scrollWidth - 4;
    };
    var mover = function (d) { fila.scrollBy({ left: d * fila.clientWidth * .7, behavior: suave }); };
    b[0].onclick = function () { mover(-1); };
    b[1].onclick = function () { mover(1); };
    fila.addEventListener('scroll', estado, { passive: true });
    addEventListener('resize', estado);
    estado();
  }

  /* Abanico del álbum: una carta por integrante, hasta seis */
  var abanico = document.querySelector('.alb-fan');
  if (abanico && tarjetas.length) {
    abanico.querySelectorAll('img:not(.sobre)').forEach(function (i) { i.remove(); });
    var seis = tarjetas.slice(0, 6);
    seis.forEach(function (t, i) {
      var c = document.createElement('span');
      c.className = 'carta';
      c.style.setProperty('--i', (i - (seis.length - 1) / 2).toFixed(1));
      var im = document.createElement('img'), n = document.createElement('b');
      im.src = t.querySelector('img').getAttribute('src'); im.alt = ''; im.loading = 'lazy';
      n.textContent = t.querySelector('h3').textContent;
      c.appendChild(im); c.appendChild(n);
      abanico.insertBefore(c, abanico.firstChild);
    });
  }

  /* El número de integrantes se cuenta solo */
  var total = document.querySelector('.stats [data-n]');
  if (total && tarjetas.length) total.dataset.n = tarjetas.length;

  /* Integrante del mes: su camiseta, con el mismo color que en la fila */
  var mes = document.querySelector('.motm-av'), quien = document.querySelector('.motm-tx h2');
  if (mes && quien) {
    var nombre = quien.textContent.trim();
    var k = tarjetas.findIndex(function (t) { return t.querySelector('h3').textContent.trim() === nombre; });
    mes.classList.add('cas', COLORES[Math.max(0, k) % 3]);
    mes.insertAdjacentHTML('beforeend', '<b aria-hidden="true"><span class="nom"></span></b>');
    mes.querySelector('.nom').textContent = nombre;
  }

  /* El reproductor empieza recogido para no tapar los casilleros */
  var mp = document.getElementById('mp');
  if (mp) mp.classList.add('min');

  /* Perfil: la misma camiseta que en la portada */
  function perfil() {
    var p = document.querySelector('#t-miembro .pf-card');
    if (!p) return;
    var clave = location.pathname.replace(/\/+$/, '').split('/').pop();
    var i = tarjetas.findIndex(function (t) { return t.dataset.k === clave; });
    p.classList.add('cas', COLORES[Math.max(0, i) % 3]);
    envolver(p.querySelector('h2'));
  }
  addEventListener('tabshow', function (e) { if (e.detail === 'miembro') perfil(); ajustar(); });
  perfil();
  addEventListener('resize', ajustar);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajustar);
  addEventListener('load', ajustar);
  ajustar();
})();
