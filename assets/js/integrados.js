(function () {
  document.querySelectorAll('iframe.integrado').forEach(function (f) {
    f.addEventListener('load', function () {
      var d = f.contentDocument; if (!d || !d.body) return;
      var st = d.createElement('style');
      st.textContent = 'nav,body>header,footer,a.top,#lmc-fondo,#lmc-hilo,[class^="in-"]{display:none!important}html,body{background:transparent!important;min-height:0!important;overflow-x:hidden}';
      d.head.appendChild(st);
      d.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('a[href]');
        if (a && a.getAttribute('href').charAt(0) !== '#') a.target = '_top';
      }, true);
      function alto() { var h = d.body.scrollHeight; if (h > 100 && Math.abs(h - f.offsetHeight) > 4) f.style.height = Math.min(h, 4000) + 'px'; }
      new ResizeObserver(alto).observe(d.body); alto();
    });
    var io = new IntersectionObserver(function (v) { if (v[0].isIntersecting) { f.src = f.dataset.src; io.disconnect(); } });
    io.observe(f);
  });
})();
