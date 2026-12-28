/* Tabla de cuentas, con perfil al tocar un jugador */
(()=>{const P=window.LMCPerfil;const list=(o,c,s)=>o.fs.getDocs(o.fs.query(o.fs.collection(o.db,c),s===PRIMERA?o.fs.orderBy("h","desc"):o.fs.where?o.fs.where("s","==",s):o.fs.orderBy("s","desc"),o.fs.limit(s===PRIMERA?100:300))).then(s=>s.docs.map(x=>x.data()));
top10=async o=>{const s=temporada(),rows=(await list(o,"lmc_top",s)).filter(d=>(d.s===s||s===PRIMERA&&d.s===undefined)&&d.d>0).sort((x,y)=>y.h-x.h||y.l-x.l||y.p-x.p).slice(0,100);
const perf=await Promise.all(rows.map((d,i)=>i<30?P.read(o,"lmc_perfil",d.uid).catch(()=>null):null));$("top").textContent="";
rows.forEach((d,i)=>{const tr=$("top").insertRow(),p=P.clean(perf[i]);[i+1,d.n,d.mu??"–",d.dm??"–",d.h,d.l,d.d,d.p].forEach(v=>tr.insertCell().textContent=v);const c=tr.cells[1],btn=document.createElement("button");btn.className="pfn";btn.style.color=p.color;btn.append(P.avatar(d.n,d.f,p.deco,30),document.createTextNode(d.n));c.replaceChildren(btn);
btn.onclick=async()=>{const m=P.modal(),full=perf[i]||await P.read(o,"lmc_perfil",d.uid).catch(()=>null);m.append(P.card(d.n,d.f,full));m.showModal()}});
$("tmsg").textContent=rows.length?"":"Nueva temporada: abre un sobre y sé el primero."};
const s0=status;status=()=>{s0();$("prof").hidden=!(uid||off)};
$("prof").onclick=()=>P.edit(!uid&&off?{name:off,done:n=>{off=n;$("gname").value=n;try{localStorage.setItem("lmc-off",JSON.stringify({name:off,c:own,day,n:used}))}catch(e){}status()}}:null);
status()})();
