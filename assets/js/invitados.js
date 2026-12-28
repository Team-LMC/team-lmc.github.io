/* Tabla: cuentas + invitados, con perfil al tocar un jugador */
(()=>{const P=window.LMCPerfil;let guestDb,last="",timer;
/* App aparte: la sesión anónima no toca el inicio de sesión del sitio */
const guest=()=>guestDb=guestDb||(async()=>{const G="https://www.gstatic.com/firebasejs/10.14.1/",[a,au,fs]=await Promise.all(["app","auth","firestore"].map(n=>import(G+"firebase-"+n+".js")));await LMCFB.load();const app=a.getApps().find(x=>x.name==="invitado")||a.initializeApp(a.getApp().options,"invitado"),auth=au.getAuth(app);await auth.authStateReady();if(!auth.currentUser)await au.signInAnonymously(auth);return{fs,db:fs.getFirestore(app),uid:auth.currentUser.uid}})().catch(e=>{guestDb=null;throw e});
async function send(){if(uid||!off||!Object.keys(own).length)return;const p=P.local(),data={n:off.slice(0,30),...score(),...P.clean(p),f:P.okPic(p.pic)},key=JSON.stringify(data);if(key===last)return;
try{const g=await guest(),put=x=>g.fs.setDoc(g.fs.doc(g.db,"lmc_top_inv",g.uid),{uid:g.uid,...x,t:g.fs.serverTimestamp()}),{mu,dm,...viejo}=data;await put(data).catch(e=>{if(e.code!=="permission-denied")throw e;return put(viejo)});last=key;await top10(await LMCFB.load())}catch(e){say("No se pudo entrar a la tabla como invitado. Tus cartas siguen guardadas aquí.")}}
const list=(o,c)=>o.fs.getDocs(o.fs.query(o.fs.collection(o.db,c),o.fs.orderBy("h","desc"),o.fs.limit(100))).then(s=>s.docs.map(x=>x.data()));
top10=async o=>{const[a,b]=await Promise.all([list(o,"lmc_top"),list(o,"lmc_top_inv").catch(()=>[])]);const rows=a.concat(b.map(x=>({...x,inv:true}))).filter(d=>d.d>0).sort((x,y)=>y.h-x.h||y.l-x.l||y.p-x.p).slice(0,100);
const perf=await Promise.all(rows.map((d,i)=>d.inv?d:i<30?P.read(o,"lmc_perfil",d.uid).catch(()=>null):null));$("top").textContent="";
rows.forEach((d,i)=>{const tr=$("top").insertRow(),p=P.clean(perf[i]);[i+1,d.n,d.mu??"–",d.dm??"–",d.h,d.l,d.d,d.p].forEach(v=>tr.insertCell().textContent=v);const c=tr.cells[1],btn=document.createElement("button");btn.className="pfn";btn.style.color=p.color;btn.append(P.avatar(d.n,d.f,p.deco,30),document.createTextNode(d.n));if(d.inv){const s=document.createElement("small");s.textContent="invitado";btn.append(s)}c.replaceChildren(btn);
btn.onclick=async()=>{const m=P.modal(),full=d.inv?d:perf[i]||await P.read(o,"lmc_perfil",d.uid).catch(()=>null);m.append(P.card(d.n,d.f,full,d.inv));m.showModal()}});
$("tmsg").textContent=rows.length?"":"Aún no hay jugadores. Abre un sobre y sé el primero."};
const later=()=>{clearTimeout(timer);timer=setTimeout(send,800)};
const d0=draw;draw=()=>{d0();later()};
const s0=status;status=()=>{s0();$("prof").hidden=!(uid||off)};
$("prof").onclick=()=>P.edit(!uid&&off?{name:off,done:n=>{off=n;$("gname").value=n;try{localStorage.setItem("lmc-off",JSON.stringify({name:off,c:own,day,n:used}))}catch(e){}status();later()}}:null);
status();later()})();
