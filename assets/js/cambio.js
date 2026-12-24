/* Enlace por carta, compartir con imagen e intercambios */
(()=>{const all=M.concat(G),q=new URLSearchParams(location.search),base=location.origin+location.pathname.replace(/index\.html$/,""),el=id=>document.getElementById(id);
const leer=k=>{const i=String(k).lastIndexOf("-"),m=all.find(x=>x[0]===k.slice(0,i)),r=+k.slice(i+1);return m&&R[r]?[m,r]:null};
const carta=k=>{const[m,r]=leer(k);return`<div class="card r${r}" style="width:min(200px,40vw)">${face(m,r)}</div>`};
const nom=k=>{const[m,r]=leer(k);return`${m[1]} (${R[r]})`};
const dlg=html=>{const d=el("dlg");d.className="";d.innerHTML=html+'<div><button data-x>Cerrar</button></div>';d.querySelector("[data-x]").onclick=()=>d.close();if(!d.open)d.showModal();return d};
const boton=(d,t,f)=>{const b=document.createElement("button");b.className="main";b.textContent=t;b.onclick=async()=>{b.disabled=true;try{await f()}catch(e){b.disabled=false;alert(e.code==="permission-denied"?"Publica las reglas nuevas de Firebase.":e.message)}};d.lastElementChild.prepend(b)};
/* compartir: imagen adjunta y enlace propio de la carta */
const s0=shareSheet;shareSheet=(m,r)=>{s0(m,r);const d=el("dlg"),url=`${base}c/${m[0]}-${r}.html`,text=`Mira mi carta ${R[r]} de ${m[1]}`,e=encodeURIComponent;
const listo=cardImage(m,r);let file;listo.then(f=>file=f).catch(()=>{});
const links={wa:`https://wa.me/?text=${e(text+" "+url)}`,x:`https://twitter.com/intent/tweet?text=${e(text)}&url=${e(url)}`,fb:`https://www.facebook.com/sharer/sharer.php?u=${e(url)}`};
d.querySelectorAll("[data-s]").forEach(b=>{const k=b.dataset.s;if(links[k])b.onclick=()=>window.open(links[k],"_blank","noopener");if(k==="cp")b.onclick=()=>navigator.clipboard.writeText(url).then(()=>el("shm").textContent="Enlace copiado.").catch(()=>el("shm").textContent=url)});
if(navigator.canShare){const b=document.createElement("button");b.textContent="Enviar imagen y enlace";b.onclick=()=>file&&navigator.share({files:[file],text:text+" "+url}).catch(()=>{});d.querySelector(".sh").prepend(b)}};
/* mover cartas dentro de una transacción */
const suma=(c,k,n)=>{const[m,r]=leer(k),o=c[m[0]]=c[m[0]]||{},v=(o[r]||0)+n;if(v<0)throw Error("Ya no tienes la carta "+nom(k));if(v)o[r]=v;else delete o[r];if(!Object.keys(o).length)delete c[m[0]]};
async function mover(id,st,menos,mas,nueva){const f=db.fs,of=f.doc(db.db,"lmc_cambio",id),al=f.doc(db.db,"lmc_album",uid);let c;
await f.runTransaction(db.db,async tx=>{const o=nueva||(await tx.get(of)).data(),a=await tx.get(al);if(!a.exists())throw Error("Primero abre un sobre.");c=a.data().c;const[x,y]=[menos&&o[menos],mas&&o[mas]];if(x)suma(c,x,-1);if(y)suma(c,y,1);
const t=f.serverTimestamp();if(nueva)tx.set(of,{...o,t});else tx.update(of,{st,mov:uid,t,...(st==="aceptado"?{para:uid}:{})});tx.update(al,{c,cambio:id,t})});own=c;draw();status();publish().catch(()=>{})}
function ofrecer(m,r){const d=dlg(`<h2>Intercambiar</h2><p>Ofreces ${nom(m[0]+"-"+r)}. ¿Qué carta quieres a cambio?</p><select id="qm" style="width:100%;padding:10px;margin-bottom:8px;background:#12040a;color:#fff">${all.map(x=>`<option value="${x[0]}">${x[1]}</option>`).join("")}</select><select id="qr" style="width:100%;padding:10px;margin-bottom:14px;background:#12040a;color:#fff">${R.map((x,i)=>`<option value="${i}">${x}</option>`).join("")}</select>`);
boton(d,"Crear enlace de cambio",async()=>{const id=db.fs.doc(db.fs.collection(db.db,"lmc_cambio")).id,u=db.auth.currentUser;await mover(id,"abierto","da",null,{de:uid,dn:(u.displayName||"Jugador").slice(0,30),da:m[0]+"-"+r,pide:el("qm").value+"-"+el("qr").value,st:"abierto",para:"",mov:uid});ver(id)})}
async function ver(id){const s=await db.fs.getDoc(db.fs.doc(db.db,"lmc_cambio",id));if(!s.exists())return dlg("<h2>Ese cambio no existe</h2>");const o=s.data(),mio=o.de===uid;if(!leer(o.da)||!leer(o.pide))return;
const d=dlg(`<h2>${o.st==="abierto"?"Intercambio":"Cambio "+o.st}</h2><p></p><div style="display:flex;gap:12px;justify-content:center;align-items:center">${carta(o.da)}<b>⇄</b>${carta(o.pide)}</div>`);d.querySelector("p").textContent=`${o.dn} da ${nom(o.da)} y pide ${nom(o.pide)}.`;
if(o.st!=="abierto")return;if(mio){boton(d,"Copiar enlace",()=>navigator.clipboard.writeText(`${base}?cambio=${id}`));boton(d,"Cancelar cambio",async()=>{await mover(id,"cancelado",null,"da");d.close()})}else boton(d,"Aceptar cambio",async()=>{await mover(id,"aceptado","pide","da");d.close();say("Cambio hecho.")})}
const caja=document.createElement("div");caja.className="vers";el("album").before(caja);
/* al entrar: cobrar lo aceptado y listar lo abierto */
async function revisar(){const f=db.fs,s=await f.getDocs(f.query(f.collection(db.db,"lmc_cambio"),f.where("de","==",uid)));caja.textContent="";for(const x of s.docs){const o=x.data();if(o.st==="aceptado")await mover(x.id,"cerrado",null,"pide");if(o.st==="abierto"){const b=document.createElement("button");b.textContent="Cambio abierto: "+nom(o.da);b.onclick=()=>ver(x.id);caja.append(b)}}}
const sh=show;show=(m,r)=>{sh(m,r);if(r<0||!uid||!own[m[0]]?.[r])return;const b=document.createElement("button");b.textContent="Intercambiar";b.onclick=()=>ofrecer(m,r);el("dlg").lastElementChild.prepend(b)};
let hecho=false;const sy=sync;sync=o=>sy(o).then(()=>{if(hecho)return;hecho=true;revisar().catch(()=>{});if(q.get("cambio"))return ver(q.get("cambio"))});
const k=q.get("carta");if(k&&leer(k))dlg(`<div style="display:flex;justify-content:center;margin-bottom:14px">${carta(k)}</div><p>${leer(k)[0][4]}</p>`);
if(q.get("cambio"))LMCFB.need().then(sync).catch(()=>{})})();
