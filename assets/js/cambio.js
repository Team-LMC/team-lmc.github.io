/* Enlace por carta, compartir con imagen e intercambios */
(()=>{const all=M.concat(G),q=new URLSearchParams(location.search),base=location.origin+location.pathname.replace(/index\.html$/,""),el=id=>document.getElementById(id);
const leer=k=>{const i=String(k).lastIndexOf("-"),m=all.find(x=>x[0]===k.slice(0,i)),r=+k.slice(i+1);return m&&R[r]?[m,r]:null};
const carta=k=>{const[m,r]=leer(k);return`<div class="card r${r}" style="width:min(200px,40vw)">${face(m,r)}</div>`};
const nom=k=>{const[m,r]=leer(k);return`${m[1]} (${R[r]})`};
const dlg=html=>{const d=el("dlg");d.className="menu";d.innerHTML=html+'<div><button data-x>Cerrar</button></div>';d.querySelector("[data-x]").onclick=()=>d.close();if(!d.open)d.showModal();return d};
const boton=(d,t,f)=>{const b=document.createElement("button");b.className="main";b.textContent=t;b.onclick=async()=>{b.disabled=true;try{await f()}catch(e){b.disabled=false;alert(e.code==="permission-denied"?"Publica las reglas nuevas de Firebase.":e.message)}};d.lastElementChild.prepend(b)};
/* compartir: WhatsApp, X y Discord, con el nombre de quien comparte */
const yo=()=>((uid&&db&&db.auth.currentUser.displayName)||off||"Un coleccionista").slice(0,30),e=encodeURIComponent;
const redes=(d,texto,url)=>{const c=d.querySelector(".redes"),nota=d.querySelector(".nota");[["WhatsApp","wa"],["X","x"],["Discord","dc"]].forEach(([n,k])=>{const b=document.createElement("button");b.className=k;b.textContent=n;b.onclick=()=>{if(k==="wa")return open(`https://wa.me/?text=${e(texto+" "+url)}`,"_blank","noopener");if(k==="x")return open(`https://twitter.com/intent/tweet?text=${e(texto)}&url=${e(url)}`,"_blank","noopener");
navigator.clipboard.writeText(texto+" "+url).then(()=>nota.textContent="Mensaje copiado. Pégalo en Discord.").catch(()=>nota.textContent=texto+" "+url)};c.append(b)})};
shareSheet=(m,r)=>{const k=m[0]+"-"+r,d=dlg(`<h2>Compartir carta</h2><div class="centrado">${carta(k)}</div><p>Se envía como <b></b></p><div class="redes"></div><p class="nota" role="status"></p>`);d.querySelector("p b").textContent=yo();
redes(d,`${yo()} te comparte la carta ${R[r]} de ${m[1]}`,`${base}c/${k}.html?de=${e(yo())}`);boton(d,"Volver a la carta",()=>show(m,r))};
/* mover cartas dentro de una transacción */
const suma=(c,k,n)=>{const[m,r]=leer(k),o=c[m[0]]=c[m[0]]||{},v=(o[r]||0)+n;if(v<0)throw Error("Ya no tienes la carta "+nom(k));if(v)o[r]=v;else delete o[r];if(!Object.keys(o).length)delete c[m[0]]};
async function mover(id,st,menos,mas,nueva){const f=db.fs,of=f.doc(db.db,"lmc_cambio",id),al=f.doc(db.db,"lmc_album",uid);let c;
await f.runTransaction(db.db,async tx=>{const o=nueva||(await tx.get(of)).data(),a=await tx.get(al);if(!a.exists())throw Error("Primero abre un sobre.");c=a.data().c;const[x,y]=[menos&&o[menos],mas&&o[mas]];if(x)suma(c,x,-1);if(y)suma(c,y,1);
const t=f.serverTimestamp();if(nueva)tx.set(of,{...o,t});else tx.update(of,{st,mov:uid,t,...(st==="aceptado"?{para:uid}:{})});tx.update(al,{c,cambio:id,t})});own=c;draw();status();publish().catch(()=>{})}
function ofrecer(m,r){const k=m[0]+"-"+r;let qm=all.find(x=>x!==m)[0],qr=r;
const d=dlg(`<h2>Intercambiar</h2><div class="trato"><figure><figcaption>Das</figcaption>${carta(k)}</figure><b>⇄</b><figure><figcaption>Pides</figcaption><div id="pre"></div></figure></div><h3>Elige la carta que quieres</h3><input id="busca" placeholder="Buscar por nombre" aria-label="Buscar por nombre"><div id="rar" class="vers"></div><div id="lista"></div>`);
const pinta=()=>{el("pre").innerHTML=carta(qm+"-"+qr);[...el("lista").children].forEach(b=>b.setAttribute("aria-pressed",b.dataset.id===qm));[...el("rar").children].forEach((b,i)=>b.setAttribute("aria-pressed",i===qr))};
all.forEach(x=>{const b=document.createElement("button");b.dataset.id=x[0];b.innerHTML=`<img src="../assets/avatars/${x[3]}.png" alt=""><span>${x[1]}</span>${own[x[0]]?"":"<i>Te falta</i>"}`;b.onclick=()=>{qm=x[0];pinta()};el("lista").append(b)});
R.forEach((x,i)=>{const b=document.createElement("button");b.textContent=x;b.style.setProperty("--c",COL[i]);b.onclick=()=>{qr=i;pinta()};el("rar").append(b)});
el("busca").oninput=()=>[...el("lista").children].forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(el("busca").value.toLowerCase()));pinta();
boton(d,"Crear enlace de cambio",async()=>{const id=db.fs.doc(db.fs.collection(db.db,"lmc_cambio")).id;await mover(id,"abierto","da",null,{de:uid,dn:yo(),da:k,pide:qm+"-"+qr,st:"abierto",para:"",mov:uid});ver(id)})}
async function ver(id){const s=await db.fs.getDoc(db.fs.doc(db.db,"lmc_cambio",id));if(!s.exists())return dlg("<h2>Ese cambio no existe</h2>");const o=s.data(),mio=o.de===uid,abierto=o.st==="abierto";if(!leer(o.da)||!leer(o.pide))return;
const d=dlg(`<h2>${abierto?"Intercambio":"Cambio "+o.st}</h2><p></p><div class="trato"><figure><figcaption>${mio?"Das":"Recibes"}</figcaption>${carta(o.da)}</figure><b>⇄</b><figure><figcaption>${mio?"Pides":"Entregas"}</figcaption>${carta(o.pide)}</figure></div><div class="redes"></div><p class="nota" role="status"></p>`);d.querySelector("p").textContent=`${o.dn} da ${nom(o.da)} y pide ${nom(o.pide)}.`;
if(!abierto)return;if(mio){redes(d,`${o.dn} te propone un cambio: da ${nom(o.da)} por ${nom(o.pide)}`,`${base}?cambio=${id}`);boton(d,"Cancelar cambio",async()=>{await mover(id,"cancelado",null,"da");d.close()})}else boton(d,"Aceptar cambio",async()=>{await mover(id,"aceptado","pide","da");d.close();say("Cambio hecho.")})}
const caja=document.createElement("div");caja.className="vers";el("album").before(caja);
/* al entrar: cobrar lo aceptado y listar lo abierto */
async function revisar(){const f=db.fs,s=await f.getDocs(f.query(f.collection(db.db,"lmc_cambio"),f.where("de","==",uid)));caja.textContent="";for(const x of s.docs){const o=x.data();if(o.st==="aceptado")await mover(x.id,"cerrado",null,"pide");if(o.st==="abierto"){const b=document.createElement("button");b.textContent="Cambio abierto: "+nom(o.da);b.onclick=()=>ver(x.id);caja.append(b)}}}
const sh=show;show=(m,r)=>{el("dlg").className="";sh(m,r);if(r<0||!uid||!own[m[0]]?.[r])return;const b=document.createElement("button");b.textContent="Intercambiar";b.onclick=()=>ofrecer(m,r);el("dlg").lastElementChild.prepend(b)};
let hecho=false;const sy=sync;sync=o=>sy(o).then(()=>{if(hecho)return;hecho=true;revisar().catch(()=>{});if(q.get("cambio"))return ver(q.get("cambio"))});
const k=q.get("carta");if(k&&leer(k)){const[m,r]=leer(k),de=(q.get("de")||"").slice(0,30),d=dlg(`<h2></h2><div class="centrado">${carta(k)}</div><h3>${m[1]}</h3><p><b style="color:${COL[r]}">${R[r]}</b> · ${m[7]||m[2]}</p><p>${m[4]}</p>${m[5]?`<p><a class="btn" href="${m[5]}" target="_blank" rel="noopener">${m[6]}</a></p>`:""}`);d.querySelector("h2").textContent=de?`${de} te compartió esta carta`:"Te compartieron esta carta";boton(d,"Abrir mis sobres",()=>d.close())}
if(q.get("cambio"))LMCFB.need().then(sync).catch(()=>{})})();
