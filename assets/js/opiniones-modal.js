(function () {
  var auth = document.getElementById('opAuth'), form = document.getElementById('opForm'), list = document.getElementById('opList');
  if (!auth || !form || !list) return;
  var home = list.parentNode;
  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'btn op-open'; btn.textContent = 'Deja tu opinión';
  var dlg = document.createElement('dialog');
  dlg.className = 'op-dlg'; dlg.setAttribute('aria-label', 'Deja tu opinión');
  dlg.innerHTML = '<button type="button" class="op-x" aria-label="Cerrar">×</button><p class="op-aviso">Debes iniciar sesión para dejar tu opinión.</p>';
  dlg.insertAdjacentHTML('beforeend', '<p class="op-tip">Te recomendamos entrar con Google: son menos pasos y menos complicaciones.</p>');
  dlg.append(form, auth);
  dlg.insertAdjacentHTML('beforeend', '<div class="op-inv"><a class="btn ghost" href="/cartas/">Jugar como invitado (anónimo)</a><p>Como invitado puedes jugar con las cartas; para opinar o aplicar necesitas una cuenta verificada.</p></div>');
  home.parentNode.append(btn, dlg);
  var side = home.querySelector('.op-side'); if (side) side.remove();
  function estado() { dlg.classList.toggle('dentro', !!form.querySelector('textarea') || form.textContent.trim() !== ''); }
  new MutationObserver(estado).observe(form, { childList: true, subtree: true, characterData: true });
  estado();
  btn.onclick = function () { dlg.showModal(); };
  dlg.querySelector('.op-inv a').addEventListener('click', function () { dlg.close(); });
  dlg.querySelector('.op-x').onclick = function () { dlg.close(); };
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
})();
