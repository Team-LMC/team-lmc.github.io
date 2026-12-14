/* Team LMC · Solicitud de ingreso
 * - Obliga a iniciar sesión (Google o correo verificado) para enviar.
 * - Guarda la solicitud en Firestore: colección "solicitudes", documento = uid.
 *   Campos: uid, email, alias, nom, con, why, sig (PNG base64), ver, t (serverTimestamp)
 *   Coincide con las reglas de firestore.rules.
 * - Reemplaza por completo el envío por FormSubmit.
 */

// Opcional: si este archivo no detecta solo la configuración de assets/js/config.js,
// pega aquí los datos de Firebase (Configuración del proyecto → Tus apps → Web).
const FIREBASE_CONFIG_MANUAL = {
  apiKey: 'AIzaSyD0dU5N5CcXB4yTwj97-lxQpESfF6hLmW4',
  authDomain: 'teamlmc.firebaseapp.com',
  projectId: 'teamlmc',
  appId: '1:512536436439:web:4e37273b6f78c2bf2e9a92'
};

const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
const CONTRATO_VERSION = '20/10/2026';
const $ = (id) => document.getElementById(id);

/* ───────── Configuración de Firebase ───────── */
function pareceConfig(o) {
  try { return !!(o && typeof o === 'object' && o.apiKey && o.projectId); } catch (e) { return false; }
}
function buscarConfig() {
  if (pareceConfig(FIREBASE_CONFIG_MANUAL)) return FIREBASE_CONFIG_MANUAL;
  const nombres = ['LMC_FIREBASE', 'LMC_FB', 'FIREBASE_CONFIG', 'firebaseConfig', 'FB_CONFIG', 'LMC_CONFIG', 'LMC_CFG', 'LMCFG', 'CONFIG', 'CFG', 'LMC'];
  const revisar = (v) => {
    if (pareceConfig(v)) return v;
    if (v && typeof v === 'object') {
      for (const k of ['firebase', 'fb', 'firebaseConfig', 'config']) if (pareceConfig(v[k])) return v[k];
    }
    return null;
  };
  for (const n of nombres) {
    try {
      const v = new Function('return typeof ' + n + '!=="undefined"?' + n + ':undefined')();
      const r = revisar(v);
      if (r) return r;
    } catch (e) { /* sigue */ }
  }
  try {
    for (const k of Object.getOwnPropertyNames(window)) {
      let v;
      try { v = window[k]; } catch (e) { continue; }
      const r = revisar(v);
      if (r) return r;
    }
  } catch (e) { /* sin config */ }
  return null;
}

/* ───────── Firebase (carga perezosa) ───────── */
let fb = null;
async function iniciarFirebase() {
  if (fb) return fb;
  const cfg = buscarConfig();
  if (!cfg) throw new Error('no-config');
  const conf = Object.assign({}, cfg);
  if (!conf.authDomain) conf.authDomain = conf.projectId + '.firebaseapp.com';
  const [appM, authM, fsM] = await Promise.all([
    import(SDK + 'firebase-app.js'),
    import(SDK + 'firebase-auth.js'),
    import(SDK + 'firebase-firestore.js')
  ]);
  const K = window.LMCAuthKit;
  const app = appM.getApps().length ? appM.getApp() : appM.initializeApp(K ? K.config(conf) : conf);
  const auth = K ? K.initAuth(authM, app) : authM.getAuth(app);
  const db = fsM.getFirestore(app);
  fb = { app, auth, db, authM, fsM };
  return fb;
}

/* ───────── Estilos y diálogo de inicio de sesión ───────── */
function inyectarUI() {
  if ($('lmcLogin')) return;
  const st = document.createElement('style');
  st.textContent = `
#lmcLogin{border:1px solid rgba(255,255,255,.14);border-radius:18px;padding:0;max-width:420px;width:calc(100% - 28px);background:#150a0b;color:#f3eceb;box-shadow:0 24px 70px rgba(0,0,0,.6)}
#lmcLogin::backdrop{background:rgba(0,0,0,.68);backdrop-filter:blur(3px)}
#lmcLogin .lg-b{padding:22px 22px 20px;display:flex;flex-direction:column;gap:12px}
#lmcLogin .lg-h{display:flex;align-items:center;justify-content:space-between;gap:10px}
#lmcLogin h2{margin:0;font-size:1.25rem}
#lmcLogin .lg-x{background:none;border:0;color:inherit;font-size:1.7rem;line-height:1;cursor:pointer;opacity:.7}
#lmcLogin .lg-x:hover{opacity:1}
#lmcLogin p{margin:0;font-size:.95rem;opacity:.85;line-height:1.45}
#lmcLogin input{width:100%;box-sizing:border-box;padding:12px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.06);color:inherit;font:inherit}
#lmcLogin input:focus{outline:2px solid #e02b2b;outline-offset:1px}
#lmcLogin .lg-btn{display:flex;align-items:center;justify-content:center;gap:9px;padding:12px 16px;border-radius:12px;border:0;font:inherit;font-weight:700;cursor:pointer;background:#e02b2b;color:#fff}
#lmcLogin .lg-btn.g{background:#fff;color:#1b1b1b}
#lmcLogin .lg-btn.o{background:transparent;color:inherit;border:1px solid rgba(255,255,255,.28)}
#lmcLogin .lg-btn:disabled{opacity:.55;cursor:wait}
#lmcLogin .lg-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
#lmcLogin .lg-or{text-align:center;font-size:.8rem;opacity:.6}
#lmcLogin .lg-l{background:none;border:0;color:inherit;opacity:.75;text-decoration:underline;cursor:pointer;font:inherit;font-size:.85rem;padding:0;align-self:flex-start}
#lmcLogin .lg-m{min-height:1.2em;font-size:.88rem;color:#ff8a8a}
#lmcLogin .lg-m.ok{color:#8ee6a5}
#lmcLogin[hidden-panel] .lg-main{display:none}
.fb-who{font-size:.82rem;opacity:.7;margin:12px 0 0}.fb-who[hidden]{display:none}
.fb-who .lg-out{background:none;border:0;color:inherit;text-decoration:underline;cursor:pointer;font:inherit;padding:0}
`;
  document.head.appendChild(st);

  const d = document.createElement('dialog');
  d.id = 'lmcLogin';
  d.setAttribute('aria-labelledby', 'lgT');
  d.innerHTML = `
<div class="lg-b">
  <div class="lg-h"><h2 id="lgT">Inicia sesión para enviar</h2><button type="button" class="lg-x" id="lgX" aria-label="Cerrar">&times;</button></div>
  <div class="lg-main" style="display:flex;flex-direction:column;gap:12px">
    <p>Tu solicitud se guarda en tu cuenta para que solo puedas enviar una y podamos contactarte.</p>
    <button type="button" class="lg-btn g" id="lgG"><i class="fa-brands fa-google"></i>Continuar con Google</button>
    <div class="lg-or">— o con correo y contraseña —</div>
    <input type="email" id="lgE" placeholder="Correo" autocomplete="email">
    <input type="password" id="lgP" placeholder="Contraseña (mínimo 6 caracteres)" autocomplete="current-password">
    <div class="lg-row"><button type="button" class="lg-btn" id="lgIn">Entrar</button><button type="button" class="lg-btn o" id="lgUp">Crear cuenta</button></div>
    <button type="button" class="lg-l" id="lgFg">¿Olvidaste tu contraseña?</button>
  </div>
  <div class="lg-ver" id="lgV" style="display:none;flex-direction:column;gap:12px">
    <p id="lgVt"></p>
    <button type="button" class="lg-btn" id="lgVok">Ya verifiqué mi correo</button>
    <button type="button" class="lg-btn o" id="lgVre">Reenviar correo</button>
    <button type="button" class="lg-l" id="lgVout">Usar otra cuenta</button>
  </div>
  <p class="lg-m" id="lgM" role="alert"></p>
</div>`;
  document.body.appendChild(d);
}

/* ───────── Inicio de sesión ───────── */
let esperando = null; // { resolve, reject }
function msgLogin(t, ok) {
  const m = $('lgM');
  if (!m) return;
  m.textContent = t || '';
  m.classList.toggle('ok', !!ok);
}
function errAuth(e) {
  const c = (e && e.code) || '';
  const mapa = {
    'auth/invalid-email': 'El correo no es válido.',
    'auth/missing-password': 'Escribe tu contraseña.',
    'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
    'auth/email-already-in-use': 'Ese correo ya tiene cuenta. Pulsa “Entrar”.',
    'auth/invalid-credential': 'Correo o contraseña incorrectos.',
    'auth/wrong-password': 'Correo o contraseña incorrectos.',
    'auth/user-not-found': 'No existe una cuenta con ese correo. Pulsa “Crear cuenta”.',
    'auth/too-many-requests': 'Demasiados intentos. Espera un momento e inténtalo de nuevo.',
    'auth/network-request-failed': 'Sin conexión. Revisa tu internet.',
    'auth/popup-blocked': 'Tu navegador bloqueó la ventana de Google. Permite ventanas emergentes e inténtalo otra vez.',
    'auth/popup-closed-by-user': 'Cerraste la ventana de Google antes de terminar.',
    'auth/cancelled-popup-request': 'Se canceló el inicio de sesión. Inténtalo otra vez.',
    'auth/unauthorized-domain': 'Este dominio no está autorizado en Firebase (Authentication → Configuración → Dominios autorizados).',
    'auth/operation-not-allowed': 'Ese método de acceso no está activado en Firebase (Authentication → Método de acceso).'
  };
  return mapa[c] || ('No se pudo iniciar sesión (' + (c || (e && e.message) || 'error') + ').');
}

function mostrarVerificacion(user) {
  $('lgV').style.display = 'flex';
  document.querySelector('#lmcLogin .lg-main').style.display = 'none';
  $('lgT').textContent = 'Verifica tu correo';
  $('lgVt').textContent = 'Te enviamos un enlace de verificación a ' + user.email + '. Ábrelo (revisa también spam) y vuelve aquí para continuar.';
}
function mostrarForm() {
  $('lgV').style.display = 'none';
  document.querySelector('#lmcLogin .lg-main').style.display = 'flex';
  $('lgT').textContent = 'Inicia sesión para enviar';
}
function cerrarLogin(ok, user) {
  const d = $('lmcLogin');
  if (d.open) d.close();
  const p = esperando;
  esperando = null;
  if (!p) return;
  if (ok) p.resolve(user); else p.reject(new Error('cancelado'));
}

function cablearLogin() {
  const d = $('lmcLogin');
  if (d.dataset.ok) return;
  d.dataset.ok = '1';
  const bloquear = (v) => d.querySelectorAll('button,input').forEach((e) => { if (e.id !== 'lgX') e.disabled = v; });

  $('lgX').addEventListener('click', () => cerrarLogin(false));
  d.addEventListener('cancel', (e) => { e.preventDefault(); cerrarLogin(false); });
  d.addEventListener('click', (e) => { if (e.target === d) cerrarLogin(false); });

  const tras = async (user) => {
    if (user.emailVerified) { cerrarLogin(true, user); return; }
    try { await (window.LMCAuthKit ? window.LMCAuthKit.verify(fb.authM, user) : fb.authM.sendEmailVerification(user)); } catch (e) { /* puede estar limitado */ }
    mostrarVerificacion(user);
    msgLogin('Correo de verificación enviado.', true);
  };

  $('lgG').addEventListener('click', async () => {
    msgLogin('');
    bloquear(true);
    try {
      const K = window.LMCAuthKit;
      const r = K ? await K.google(fb.authM, fb.auth) : await fb.authM.signInWithPopup(fb.auth, new fb.authM.GoogleAuthProvider());
      await tras(r.user);
    } catch (e) {
      const K = window.LMCAuthKit;
      let g = K ? K.googleMsg(e) : null;
      if (g === null) g = errAuth(e);
      if (g) msgLogin(g);
    }
    bloquear(false);
  });

  const correo = () => $('lgE').value.trim();
  const clave = () => $('lgP').value;

  $('lgIn').addEventListener('click', async () => {
    msgLogin('');
    if (!correo() || !clave()) { msgLogin('Escribe tu correo y tu contraseña.'); return; }
    bloquear(true);
    try {
      const r = await fb.authM.signInWithEmailAndPassword(fb.auth, correo(), clave());
      if (!r.user.emailVerified) { mostrarVerificacion(r.user); msgLogin('Tu correo aún no está verificado. Pulsa “Reenviar correo” si no lo encuentras.'); }
      else cerrarLogin(true, r.user);
    } catch (e) { msgLogin(errAuth(e)); }
    bloquear(false);
  });

  $('lgUp').addEventListener('click', async () => {
    msgLogin('');
    if (!correo() || !clave()) { msgLogin('Escribe un correo y una contraseña para crear tu cuenta.'); return; }
    bloquear(true);
    try {
      const r = await fb.authM.createUserWithEmailAndPassword(fb.auth, correo(), clave());
      await tras(r.user);
    } catch (e) { msgLogin(errAuth(e)); }
    bloquear(false);
  });

  $('lgFg').addEventListener('click', async () => {
    msgLogin('');
    if (!correo()) { msgLogin('Escribe tu correo arriba y vuelve a pulsar aquí.'); return; }
    try {
      await fb.authM.sendPasswordResetEmail(fb.auth, correo());
      msgLogin('Te enviamos un enlace para restablecer tu contraseña.', true);
    } catch (e) { msgLogin(errAuth(e)); }
  });

  $('lgVok').addEventListener('click', async () => {
    msgLogin('');
    const u = fb.auth.currentUser;
    if (!u) { mostrarForm(); return; }
    bloquear(true);
    try {
      await u.reload();
      if (u.emailVerified) {
        await u.getIdToken(true); // actualiza el token para que Firestore vea email_verified = true
        cerrarLogin(true, u);
      } else msgLogin('Aún no aparece como verificado. Abre el enlace del correo y vuelve a intentarlo.');
    } catch (e) { msgLogin(errAuth(e)); }
    bloquear(false);
  });

  $('lgVre').addEventListener('click', async () => {
    msgLogin('');
    const u = fb.auth.currentUser;
    if (!u) return;
    try { await (window.LMCAuthKit ? window.LMCAuthKit.verify(fb.authM, u) : fb.authM.sendEmailVerification(u)); msgLogin('Correo reenviado.', true); }
    catch (e) { msgLogin(errAuth(e)); }
  });

  $('lgVout').addEventListener('click', async () => {
    try { await fb.authM.signOut(fb.auth); } catch (e) { /* nada */ }
    mostrarForm();
    msgLogin('');
  });

  d.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.target.id === 'lgE' || e.target.id === 'lgP')) { e.preventDefault(); $('lgIn').click(); }
  });
}

function asegurarSesion() {
  const u = fb.auth.currentUser;
  if (u && u.emailVerified) return Promise.resolve(u);
  inyectarUI();
  cablearLogin();
  return new Promise((resolve, reject) => {
    esperando = { resolve, reject };
    const d = $('lmcLogin');
    msgLogin((!u && window.LMCAuthKit) ? window.LMCAuthKit.warning() : '');
    if (u && !u.emailVerified) mostrarVerificacion(u); else mostrarForm();
    if (!d.open) d.showModal();
  });
}

/* ───────── Firma → imagen liviana ───────── */
function exportarFirma(cv) {
  const w = cv.width, h = cv.height;
  if (!w || !h) return '';
  const ctx = cv.getContext('2d');
  const src = ctx.getImageData(0, 0, w, h);
  const px = src.data;
  let transp = 0;
  for (let i = 3; i < px.length; i += 4) if (px[i] < 10) transp++;
  const modoTransparente = transp / (px.length / 4) > 0.5;

  let base = cv;
  if (modoTransparente) {
    // El trazo puede ser blanco/claro sobre fondo transparente: lo pasamos a negro para verlo sobre blanco.
    const t = document.createElement('canvas');
    t.width = w; t.height = h;
    const tc = t.getContext('2d');
    const out = tc.createImageData(w, h);
    for (let i = 0; i < px.length; i += 4) { out.data[i] = 0; out.data[i + 1] = 0; out.data[i + 2] = 0; out.data[i + 3] = px[i + 3]; }
    tc.putImageData(out, 0, 0);
    base = t;
  }
  let escala = Math.min(1, 520 / w);
  for (let n = 0; n < 5; n++) {
    const W = Math.max(1, Math.round(w * escala)), H = Math.max(1, Math.round(h * escala));
    const o = document.createElement('canvas');
    o.width = W; o.height = H;
    const oc = o.getContext('2d');
    oc.fillStyle = '#fff';
    oc.fillRect(0, 0, W, H);
    oc.drawImage(base, 0, 0, W, H);
    let url = o.toDataURL('image/png');
    if (url.length > 150000) url = o.toDataURL('image/jpeg', 0.72);
    if (url.length < 190000) return url;
    escala *= 0.7;
  }
  return '';
}

/* ───────── Formulario ───────── */
let dibujado = false;
function vigilarFirma() {
  const cv = $('pad');
  if (!cv || cv.dataset.vig) return;
  cv.dataset.vig = '1';
  let abajo = false, ox = 0, oy = 0;
  cv.addEventListener('pointerdown', (e) => { abajo = true; ox = e.clientX; oy = e.clientY; });
  cv.addEventListener('pointermove', (e) => {
    if (abajo && Math.hypot(e.clientX - ox, e.clientY - oy) > 4) dibujado = true;
  });
  const fin = () => { abajo = false; };
  cv.addEventListener('pointerup', fin);
  cv.addEventListener('pointerleave', fin);
  cv.addEventListener('pointercancel', fin);
  const b = $('clr');
  if (b) b.addEventListener('click', () => { dibujado = false; });
}

function setErr(t) { const e = $('err'); if (e) e.textContent = t || ''; }
function setStat(t, ok) {
  const s = $('rstat');
  if (!s) return;
  s.textContent = t || '';
  s.style.color = ok ? '#2fbf71' : '';
}

function actualizarQuien() {
  const p = document.querySelector('[data-fbwho]');
  if (!p || !fb) return;
  const u = fb.auth.currentUser;
  if (u && u.emailVerified) {
    p.hidden = false;
    p.textContent = 'Sesión: ' + (u.email || 'tu cuenta') + ' · ';
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'lg-out';
    b.textContent = 'Cerrar sesión';
    b.addEventListener('click', () => fb.authM.signOut(fb.auth));
    p.appendChild(b);
  } else {
    p.hidden = true;
    p.textContent = '';
  }
}

function errFirestore(e) {
  const c = (e && e.code) || '';
  if (c === 'permission-denied') return 'Firebase rechazó el envío (permisos). Si eres el admin: publica firestore.rules en Firestore → Reglas y verifica que la cuenta tenga el correo verificado.';
  if (c === 'unavailable' || c === 'deadline-exceeded' || (e && e.message === 'timeout')) return 'No se pudo conectar con el servidor. Revisa tu internet e inténtalo otra vez.';
  if (c === 'resource-exhausted') return 'Se alcanzó el límite del servidor. Inténtalo más tarde.';
  return 'No se pudo enviar la solicitud (' + (c || (e && e.message) || 'error') + ').';
}

let enviando = false;
async function enviar() {
  if (enviando) return;
  setErr('');
  setStat('');

  const val = (id) => (($(id) && $(id).value) || '').trim();
  const alias = val('alias');
  const nom = val('fname');
  const con = val('fcon');
  const why = val('fwhy');
  const cv = $('pad');

  if (!alias) return setErr('Escribe tu nombre o alias.');
  if (!con) return setErr('Escribe un medio de contacto (Discord, X, otra red o correo).');
  if (why.length < 30) return setErr('Cuéntanos por qué quieres entrar (mínimo 30 caracteres).');
  if (!dibujado) return setErr('Dibuja tu firma en el recuadro.');
  if ($('ok') && !$('ok').checked) return setErr('Debes aceptar el contrato para enviar tu solicitud.');

  const btn = $('sign');
  const etiqueta = btn.innerHTML;
  enviando = true;
  btn.disabled = true;
  try {
    setStat('Conectando…');
    await iniciarFirebase();
    await fb.auth.authStateReady();
    actualizarQuien();

    let user;
    try { user = await asegurarSesion(); }
    catch (e) { setStat(''); return setErr('Necesitas iniciar sesión para enviar tu solicitud.'); }
    actualizarQuien();

    const sig = exportarFirma(cv);
    if (!sig) return setErr('No se pudo procesar la firma. Bórrala y vuelve a dibujarla.');

    setStat('Enviando solicitud…');
    const { doc, setDoc, serverTimestamp } = fb.fsM;
    const datos = {
      uid: user.uid,
      email: user.email || '',
      alias: alias.slice(0, 60),
      nom: nom.slice(0, 90),
      con: con.slice(0, 120),
      why: why.slice(0, 600),
      sig,
      ver: CONTRATO_VERSION,
      t: serverTimestamp()
    };
    const escritura = setDoc(doc(fb.db, 'solicitudes', user.uid), datos);
    const limite = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 20000));
    await Promise.race([escritura, limite]);

    setStat('✓ Solicitud enviada. El Founder la revisará y te contactará por el medio que indicaste. Si necesitas corregir algo, puedes enviarla de nuevo y se actualizará.', true);
  } catch (e) {
    if (e && e.message === 'no-config') {
      setStat('');
      setErr('Falta la configuración de Firebase en la web (assets/js/config.js o FIREBASE_CONFIG_MANUAL en assets/js/solicitud.js).');
    } else if (e && /Failed to fetch dynamically imported|import/i.test(e.message || '')) {
      setStat('');
      setErr('No se pudo cargar Firebase. Revisa tu conexión o desactiva bloqueadores de contenido.');
    } else {
      setStat('');
      setErr(errFirestore(e));
    }
  } finally {
    enviando = false;
    btn.disabled = false;
    btn.innerHTML = etiqueta;
  }
}

/* Captura el clic antes que cualquier controlador anterior (FormSubmit) y lo anula. */
document.addEventListener('click', (e) => {
  const b = e.target && e.target.closest ? e.target.closest('#sign') : null;
  if (!b || !$('alias') || !$('fcon') || !$('fwhy') || !$('pad')) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  enviar();
}, true);

function prepararBoton() {
  const b = $('sign');
  if (!b || !$('fcon')) return;
  if (!/Enviar formulario/i.test(b.textContent)) b.innerHTML = '<i class="fa-solid fa-paper-plane"></i>Enviar formulario';
  // Páginas con el flujo viejo (generar documento + enviar por correo): se oculta su panel y se libera el id #rstat duplicado.
  const r = $('rsend');
  if (r) {
    const acts = r.closest('.acts');
    const panel = acts && acts.parentElement;
    if (panel) {
      panel.querySelectorAll('#rstat').forEach((e) => { e.id = 'rstat-old'; });
      panel.style.display = 'none';
    }
  }
  let ref = b;
  if (!$('err')) { const p = document.createElement('p'); p.className = 'err'; p.id = 'err'; p.setAttribute('role', 'alert'); ref.after(p); ref = p; }
  if (!$('rstat')) { const p = document.createElement('p'); p.id = 'rstat'; p.setAttribute('role', 'status'); p.style.cssText = 'margin-top:16px;font-weight:600'; ref.after(p); }
}

function listo() {
  inyectarUI();
  prepararBoton();
  vigilarFirma();
  const f = $('fdate');
  if (f && !f.value) f.value = new Date().toLocaleDateString('es-MX', { day: '2-digit', month: '2-digit', year: 'numeric' });
  // Mantiene visible quién tiene sesión (si ya hay una guardada)
  iniciarFirebase().then(async () => {
    await fb.auth.authStateReady();
    actualizarQuien();
    fb.authM.onAuthStateChanged(fb.auth, actualizarQuien);
  }).catch(() => { /* sin config o sin red: se avisa al enviar */ });
}
if (document.readyState === 'complete') listo(); else window.addEventListener('load', listo);
