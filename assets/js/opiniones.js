(function(){
var C=window.LMC_FIREBASE||{},A=document.getElementById('opAuth'),F=document.getElementById('opForm'),L=document.getElementById('opList');
if(!A)return;
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function msg(id,m,ok){var e=document.getElementById(id||'opMsg');if(e){e.textContent=m;e.className='op-msg'+(ok?' ok':'')}}
if(!C.apiKey||!C.projectId){A.innerHTML='<h2>Opiniones</h2><p>El inicio de sesión para opinar todavía no está activado. Vuelve pronto.</p>';L.innerHTML='';return}
var U='https://www.gstatic.com/firebasejs/10.14.1/';
Promise.all([import(U+'firebase-app.js'),import(U+'firebase-auth.js'),import(U+'firebase-firestore.js')]).then(function(m){
var ap=m[0],au=m[1],fs=m[2],K=window.LMCAuthKit,app=ap.initializeApp(K?K.config(C):C),auth=K?K.initAuth(au,app):au.getAuth(app),db=fs.getFirestore(app),col=fs.collection(db,'opiniones');
var admins=(C.admins||[]).map(function(x){return String(x).toLowerCase()}),user=null,mode='in',mine=null,subs=[];
function isAdmin(){return !!(user&&user.emailVerified&&admins.indexOf((user.email||'').toLowerCase())>-1)}
function err(e){var c=e&&e.code||'';return({'auth/invalid-credential':'Correo o contraseña incorrectos.','auth/wrong-password':'Correo o contraseña incorrectos.','auth/user-not-found':'Correo o contraseña incorrectos.','auth/email-already-in-use':'Ese correo ya tiene una cuenta. Inicia sesión.','auth/weak-password':'La contraseña debe tener al menos 6 caracteres.','auth/invalid-email':'Escribe un correo válido.','auth/popup-blocked':'Tu navegador bloqueó la ventana. Permite ventanas emergentes e inténtalo de nuevo.','auth/too-many-requests':'Demasiados intentos. Espera un momento.','auth/network-request-failed':'Sin conexión. Revisa tu internet.','permission-denied':'No tienes permiso para hacer eso (¿ya enviaste una opinión?).'})[c]||'Ocurrió un error. Inténtalo de nuevo.'}
function drawAuth(){
if(!user){
A.innerHTML='<h2>Inicia sesión para opinar</h2><p>Puedes leer las opiniones sin cuenta. Para escribir una, entra con Google o con tu correo.</p><button class="btn" id="opG" type="button"><i class="fab fa-google"></i>Continuar con Google</button><p class="op-or"><span>o con correo</span></p><form id="opE" class="op-f" novalidate>'+(mode==='up'?'<input id="opN" maxlength="30" placeholder="Tu nombre o alias" autocomplete="nickname">':'')+'<input id="opM" type="email" placeholder="Correo" autocomplete="email"><input id="opP" type="password" placeholder="Contraseña (mínimo 6)" autocomplete="'+(mode==='up'?'new-password':'current-password')+'"><button class="btn ghost" type="submit">'+(mode==='up'?'Crear cuenta':'Entrar')+'</button></form><p class="op-sw"><button type="button" class="op-l" id="opSw">'+(mode==='up'?'Ya tengo cuenta':'Crear una cuenta')+'</button>'+(mode==='in'?' · <button type="button" class="op-l" id="opRs">Olvidé mi contraseña</button>':'')+'</p><p class="op-msg" id="opMsg" role="status"></p><p class="op-leg">Al continuar aceptas el <a href="/privacidad/">aviso de privacidad</a>.</p>';F.innerHTML='';return}
var nm=user.displayName||(user.email||'').split('@')[0];
A.innerHTML='<div class="op-me"><div><b>'+esc(nm)+'</b><small>'+esc(user.email||'')+'</small></div><button class="btn ghost sm" id="opOut" type="button">Salir</button></div>'+(user.emailVerified?'':'<p>Confirma tu correo para poder opinar: te enviamos un enlace de verificación.</p><div class="cta"><button class="btn sm" id="opVer" type="button">Ya lo confirmé</button><button class="btn ghost sm" id="opRe" type="button">Reenviar correo</button></div>')+'<p class="op-msg" id="opMsg" role="status"></p>';
drawForm(nm)}
function drawForm(nm){
if(!user||!user.emailVerified){F.innerHTML='';return}
nm=nm||user.displayName||(user.email||'').split('@')[0];
if(mine){F.innerHTML='<div class="op-box"><h2>Tu opinión</h2><p>'+(mine.ok?'Está publicada. ¡Gracias por opinar!':'Está en revisión; aparecerá cuando la aprobemos.')+'</p><button class="btn ghost sm" id="opDel" type="button">Borrar mi opinión</button><p class="op-msg" id="opMsg2" role="status"></p></div>';return}
F.innerHTML='<form id="opF" class="op-box op-f" novalidate><h2>Tu opinión</h2><div class="op-st" role="radiogroup" aria-label="Calificación">'+[5,4,3,2,1].map(function(n){return'<input type="radio" name="r" id="rt'+n+'" value="'+n+'"'+(n===5?' checked':'')+'><label for="rt'+n+'" title="'+n+' estrellas"><i class="fa-solid fa-star"></i></label>'}).join('')+'</div><input id="opNm" maxlength="30" value="'+esc(nm)+'" placeholder="Nombre que se mostrará" aria-label="Nombre que se mostrará"><textarea id="opT" maxlength="400" rows="5" placeholder="Cuéntanos tu experiencia con Team LMC (mínimo 20 caracteres)." aria-label="Tu opinión"></textarea><small class="hint"><span id="opC">0/400</span> · Revisamos cada opinión antes de publicarla. No se publican insultos, enlaces ni spam.</small><button class="btn" type="submit">Enviar opinión</button><p class="op-msg" id="opMsg2" role="status"></p></form>'}
function when(d){var t=d.t&&d.t.toMillis?d.t.toMillis():Date.now();return t}
function drawList(docs){
docs.sort(function(a,b){return when(b.d)-when(a.d)});
if(!docs.length){L.innerHTML='<p class="note">Todavía no hay opiniones publicadas. ¡Sé el primero!</p>';return}
L.innerHTML=docs.map(function(x){var d=x.d,r=Math.max(1,Math.min(5,d.r|0)),dt=new Date(when(d)).toLocaleDateString('es-MX',{year:'numeric',month:'short',day:'numeric'});
return'<article class="op-i"><div class="op-h"><div><b>'+esc(d.n)+'</b>'+(d.ok?'':'<span class="op-pend">Pendiente</span>')+'</div><span class="op-s" aria-label="'+r+' de 5">'+'★'.repeat(r)+'☆'.repeat(5-r)+'</span></div><p>'+esc(d.txt)+'</p><small class="hint">'+dt+'</small>'+(isAdmin()?'<div class="op-ad">'+(d.ok?'':'<button class="btn sm" data-ap="'+x.id+'" type="button">Aprobar</button>')+'<button class="btn ghost sm" data-rm="'+x.id+'" type="button">Eliminar</button></div>':'')+'</article>'}).join('')}
function listen(){subs.forEach(function(u){u()});subs=[];
var q=isAdmin()?col:fs.query(col,fs.where('ok','==',true),fs.limit(100));
subs.push(fs.onSnapshot(q,function(sn){drawList(sn.docs.map(function(d){return{id:d.id,d:d.data()}}))},function(){L.innerHTML='<p class="note">No se pudieron cargar las opiniones por ahora.</p>'}));
mine=null;
if(user&&user.emailVerified)subs.push(fs.onSnapshot(fs.query(col,fs.where('uid','==',user.uid)),function(sn){mine=sn.empty?null:sn.docs[0].data();drawForm()},function(){}))}
au.onAuthStateChanged(auth,function(u){user=u;listen();drawAuth()});
A.addEventListener('click',function(e){var t=e.target.closest('button');if(!t)return;
if(t.id==='opG'){(K?K.google(au,auth):au.signInWithPopup(auth,new au.GoogleAuthProvider())).catch(function(x){var g=K?K.googleMsg(x):null;if(g===null)g=err(x);if(g)msg('opMsg',g)})}
else if(t.id==='opSw'){mode=mode==='in'?'up':'in';drawAuth()}
else if(t.id==='opRs'){var em=(document.getElementById('opM')||{}).value;if(!em){msg('opMsg','Escribe tu correo arriba y pulsa de nuevo.');return}au.sendPasswordResetEmail(auth,em).then(function(){msg('opMsg','Te enviamos un correo para restablecer tu contraseña.',1)}).catch(function(x){msg('opMsg',err(x))})}
else if(t.id==='opOut')au.signOut(auth);
else if(t.id==='opRe')(K?K.verify(au,user):au.sendEmailVerification(user)).then(function(){msg('opMsg','Correo reenviado. Revisa también tu carpeta de spam.',1)}).catch(function(x){msg('opMsg',err(x))});
else if(t.id==='opVer')user.reload().then(function(){return user.getIdToken(true)}).then(function(){if(user.emailVerified){listen();drawAuth()}else msg('opMsg','Todavía no aparece confirmado. Abre el enlace del correo y vuelve a intentarlo.')}).catch(function(x){msg('opMsg',err(x))})});
A.addEventListener('submit',function(e){if(e.target.id!=='opE')return;e.preventDefault();
var em=document.getElementById('opM').value.trim(),pw=document.getElementById('opP').value,nmEl=document.getElementById('opN'),nm=nmEl?nmEl.value.trim():'';
if(!em||!pw){msg('opMsg','Escribe tu correo y tu contraseña.');return}
if(mode==='up'){if(nm.length<2){msg('opMsg','Escribe un nombre o alias (mínimo 2 caracteres).');return}
au.createUserWithEmailAndPassword(auth,em,pw).then(function(c){return au.updateProfile(c.user,{displayName:nm}).then(function(){return K?K.verify(au,c.user):au.sendEmailVerification(c.user)}).then(function(){user=c.user;drawAuth();msg('opMsg','Cuenta creada. Te enviamos un correo para confirmar tu dirección.',1)})}).catch(function(x){msg('opMsg',err(x))})}
else au.signInWithEmailAndPassword(auth,em,pw).catch(function(x){msg('opMsg',err(x))})});
F.addEventListener('input',function(e){if(e.target.id==='opT')document.getElementById('opC').textContent=e.target.value.length+'/400'});
F.addEventListener('click',function(e){var t=e.target.closest('#opDel');if(!t||!user)return;if(!confirm('¿Borrar tu opinión?'))return;fs.deleteDoc(fs.doc(db,'opiniones',user.uid)).catch(function(x){msg('opMsg2',err(x))})});
F.addEventListener('submit',function(e){if(e.target.id!=='opF')return;e.preventDefault();
var txt=document.getElementById('opT').value.trim(),n=document.getElementById('opNm').value.trim(),r=parseInt((F.querySelector('input[name=r]:checked')||{}).value,10)||5;
if(n.length<2){msg('opMsg2','Escribe el nombre que se mostrará.');return}
if(txt.length<20){msg('opMsg2','Tu opinión debe tener al menos 20 caracteres.');return}
if(/https?:\/\/|www\./i.test(txt)){msg('opMsg2','No se permiten enlaces en las opiniones.');return}
var btn=e.target.querySelector('button[type=submit]');btn.disabled=true;
window.LMCHist(fs.setDoc(fs.doc(db,'opiniones',user.uid),{uid:user.uid,n:n,txt:txt,r:r,t:fs.serverTimestamp(),ok:false}),txt).catch(function(x){btn.disabled=false;msg('opMsg2',err(x))})});
L.addEventListener('click',function(e){var t=e.target.closest('button');if(!t||!isAdmin())return;
if(t.dataset.ap)fs.updateDoc(fs.doc(db,'opiniones',t.dataset.ap),{ok:true});
else if(t.dataset.rm&&confirm('¿Eliminar esta opinión?'))fs.deleteDoc(fs.doc(db,'opiniones',t.dataset.rm))})
}).catch(function(){A.innerHTML='<h2>Opiniones</h2><p>No se pudo cargar el inicio de sesión. Revisa tu conexión e inténtalo de nuevo.</p>'});
})();
