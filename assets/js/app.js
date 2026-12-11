document.documentElement.classList.add('js');
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(el=>io.observe(el));
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);
const el=e.target,n=+el.dataset.n,t0=performance.now();
(function f(t){const k=RM?1:Math.min((t-t0)/1400,1);el.textContent=Math.round(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});
$$('[data-n]').forEach(el=>cio.observe(el));

const hd=$('header');
let sq=0;addEventListener('scroll',()=>{if(sq)return;sq=requestAnimationFrame(()=>{sq=0;const h=document.documentElement;hd.style.setProperty('--p',(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%')})},{passive:true});
$$('.mc').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}));

const ck=$('#ck'),KEY='lmc-cookies';
const seen=()=>{try{return localStorage.getItem(KEY)}catch(e){return null}};
if(ck){if(!seen())ck.classList.add('on');
$('#ckOk').onclick=()=>{try{localStorage.setItem(KEY,'1')}catch(e){}ck.classList.remove('on')};
$$('[data-open="ck-set"]').forEach(b=>b.onclick=()=>ck.classList.add('on'))}

const VDATE={

};
const vsort=(arr,get)=>arr.map((x,i)=>[x,i]).sort((a,b)=>{const da=VDATE[get(a[0])]||'',db=VDATE[get(b[0])]||'';
if(da&&db)return da<db?1:da>db?-1:a[1]-b[1];if(da)return-1;if(db)return 1;return a[1]-b[1]}).map(x=>x[0]);
const vg=$('#vgrid');
if(vg){
const sg=$('#sgrid'),sids=vsort(['jEBvrShQpSI','nMFB6raGp88','9hJJOw5A2Jc','P48WBJ_NKto','SjP2DJrgfmg','daWVRtmsmTc','kEF9swp9Dqw','k6MtEjmN5zo','gy-RBsES9Aw','RDp1EV1QDeQ','LMukwfKnHo4','MR9g-jdjFlo','x5poaSgVxro','rJLSwOzymhM','Qmz0Szrih2w','RV_5ZqF2KYo'],x=>x);
sids.forEach(id=>{const d=document.createElement('div');d.className='vid short rv in';
d.innerHTML='<iframe loading="lazy" title="Short de Team LMC" src="https://www.youtube-nocookie.com/embed/'+id+'" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>';sg.appendChild(d)});
const ids=vsort(['pT9YYfUp8SQ','_JusN39_3Ys','FCIssvwC7Kk','FQqg_FZPP4Q','ehaIvwu6S5o','5RAgk4ogXac','dLiJ-WuzYCE','_pyVtVpSe_I','fnF8nFIpHXc','IYc0dABhKEM'],x=>x);
let n=1;
{const d=document.createElement('div');d.className='vid rv in';d.innerHTML='<video src="assets/animacion.webm" controls muted loop playsinline preload="metadata" aria-label="Animación del logo de Team LMC" style="width:100%;height:100%;object-fit:contain;background:#000"></video>';vg.appendChild(d)}
Promise.allSettled(ids.map(id=>fetch('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent('https://www.youtube.com/watch?v='+id)).then(r=>{if(!r.ok)throw 0;n++;
const d=document.createElement('div');d.className='vid rv in';
d.innerHTML='<iframe loading="lazy" title="Video de Team LMC" src="https://www.youtube-nocookie.com/embed/'+id+'" allowfullscreen></iframe>';return d}))).then(rs=>{rs.forEach(x=>{if(x.status==='fulfilled'&&x.value)vg.appendChild(x.value)});if(!n)$('#vempty').hidden=false})}

(function(){
const vp=$('#vp');if(!vp)return;
const list=[
{id:'jEBvrShQpSI',short:1,t:'Short de un miembro de Team LMC'},
{id:'nMFB6raGp88',short:1,t:'Short de un miembro de Team LMC'},
{id:'9hJJOw5A2Jc',short:1,t:'Short de un miembro de Team LMC'},{id:'P48WBJ_NKto',short:1,t:'Short de un miembro de Team LMC'},{id:'SjP2DJrgfmg',short:1,t:'Short de un miembro de Team LMC'},{id:'daWVRtmsmTc',short:1,t:'Short de un miembro de Team LMC'},{id:'kEF9swp9Dqw',short:1,t:'Short de un miembro de Team LMC'},{id:'k6MtEjmN5zo',short:1,t:'Short de un miembro de Team LMC'},{id:'gy-RBsES9Aw',short:1,t:'Short de un miembro de Team LMC'},{id:'RDp1EV1QDeQ',short:1,t:'Short de un miembro de Team LMC'},{id:'LMukwfKnHo4',short:1,t:'Short de un miembro de Team LMC'},{id:'MR9g-jdjFlo',short:1,t:'Short de un miembro de Team LMC'},{id:'x5poaSgVxro',short:1,t:'Short de un miembro de Team LMC'},{id:'rJLSwOzymhM',short:1,t:'Short de un miembro de Team LMC'},{id:'Qmz0Szrih2w',short:1,t:'Short de un miembro de Team LMC'},{id:'RV_5ZqF2KYo',short:1,t:'Short de un miembro de Team LMC'},
{id:'team-lmc-animacion',local:'assets/animacion.webm',short:1,t:'Animación del logo de Team LMC'},{id:'pT9YYfUp8SQ'},{id:'_JusN39_3Ys'},{id:'FCIssvwC7Kk'},{id:'FQqg_FZPP4Q'},{id:'ehaIvwu6S5o'},
{id:'5RAgk4ogXac'},{id:'dLiJ-WuzYCE'},{id:'_pyVtVpSe_I'},{id:'fnF8nFIpHXc'},{id:'IYc0dABhKEM'}];
list.splice(0,list.length,...vsort(list,v=>v.id));
const tabs=$('#vpTabs'),box=$('#vpBox'),bg=$('#vpBg'),cap=$('#vpCap'),stage=$('#vpStage'),cnt=$('#vpCount'),sl=$('#vpSl'),sr=$('#vpSr');
let flt='all',playing=false;
const th=id=>'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg';
const LT='assets/isotipo_negro_contorno_blanco_2048px.png';
const thumb=v=>v.local?'<video src="'+v.local+'#t=0.5" muted playsinline preload="metadata" aria-hidden="true" style="width:100%;height:100%;object-fit:contain;background:#000"></video>':'<img loading="lazy" src="'+th(v.id)+'" alt="">';
const items=[];let cur=null,ready=false,pend=null;

const vis=()=>items.filter(v=>flt==='all'||(flt==='s'?v.short:!v.short));
function count(){const L=vis(),i=L.indexOf(cur);cnt.textContent=L.length?(i+1)+' / '+L.length:''}
function center(v){if(v&&v.b)tabs.scrollTo({left:Math.max(0,v.b.offsetLeft-tabs.clientWidth/2+v.b.offsetWidth/2),behavior:RM?'auto':'smooth'})}
function step(d){const L=vis();if(!L.length)return;let i=L.indexOf(cur);i=i<0?0:(i+d+L.length)%L.length;show(L[i],playing);center(L[i])}
function edges(){sl.disabled=tabs.scrollLeft<4;sr.disabled=tabs.scrollLeft+tabs.clientWidth>=tabs.scrollWidth-4}
function chips(){const n={v:items.filter(v=>!v.short).length,s:items.filter(v=>v.short).length};$$('.vp-filter button').forEach(b=>{if(b.dataset.f!=='all')b.disabled=!n[b.dataset.f]});$('.vp-filter').hidden=!(n.v&&n.s)}
function apply(f){flt=f;$$('.vp-filter button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f?'true':'false'));items.forEach(v=>v.b.hidden=!(f==='all'||(f==='s'?v.short:!v.short)));const L=vis();if(L.length&&L.indexOf(cur)<0)show(L[0],false);count();tabs.scrollLeft=0;edges()}
$('#vpPrev').onclick=()=>step(-1);$('#vpNext').onclick=()=>step(1);
sl.onclick=()=>tabs.scrollBy({left:-tabs.clientWidth*.75,behavior:RM?'auto':'smooth'});sr.onclick=()=>tabs.scrollBy({left:tabs.clientWidth*.75,behavior:RM?'auto':'smooth'});
tabs.addEventListener('scroll',edges,{passive:true});addEventListener('resize',edges);
$$('.vp-filter button').forEach(b=>b.onclick=()=>apply(b.dataset.f));
vp.addEventListener('keydown',e=>{if(e.target.closest('.vp-filter'))return;if(e.key==='ArrowRight'){e.preventDefault();step(1)}else if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}});
function pick(play){if(!items.length)return;const v=items[Math.floor(Math.random()*items.length)];show(v,play,true);pend=null;
if(v.b)tabs.scrollLeft=Math.max(0,v.b.offsetLeft-tabs.clientWidth/2+v.b.offsetWidth/2);edges()}
addEventListener('introclick',()=>{setTimeout(()=>{if(ready)pick(true);else pend=true},700)});
function show(v,play,mute){
cur=v;playing=!!play;stage.classList.toggle('wide',!v.short);
bg.style.backgroundImage='url('+(v.local?LT:th(v.id))+')';
cap.textContent=v.t||'Video de Team LMC';
items.forEach(x=>x.b.setAttribute('aria-selected',x===v?'true':'false'));
count();
if(play&&v.local){box.innerHTML='<video src="'+v.local+'" autoplay muted loop playsinline controls style="width:100%;height:100%;object-fit:contain;background:#000" aria-label="'+v.t+'"></video>';box.style.cursor='default';box.onclick=null}
else if(play){box.innerHTML='<iframe title="'+(v.t||'Video de Team LMC').replace(/"/g,'')+'" src="https://www.youtube-nocookie.com/embed/'+v.id+'?autoplay=1'+(mute?'&mute=1':'')+'&rel=0&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';box.style.cursor='default';box.onclick=null}
else{box.innerHTML=(v.local?thumb(v):'<img src="'+th(v.id)+'" alt="">')+'<span class="vp-play"><i class="fa-solid fa-play"></i></span>';box.style.cursor='pointer';box.onclick=()=>show(v,true)}}
function add(v){
const b=document.createElement('button');b.type='button';b.className='vp-tab'+(v.short?' sh':'')+(v.local?' loc':'');b.setAttribute('role','tab');b.setAttribute('aria-selected','false');
b.setAttribute('aria-label',v.t||'Video de Team LMC');
b.innerHTML=thumb(v)+(v.short&&!v.local?'<b>SHORT</b>':'');
v.b=b;b.onclick=()=>show(v,false);tabs.appendChild(b);items.push(v);if(items.length===1)show(v,false)}

Promise.all(list.map(v=>v.short?Promise.resolve(v):fetch('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent('https://www.youtube.com/watch?v='+v.id)).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{v.t=d.title;return v}).catch(()=>null)))
.then(r=>{r.filter(Boolean).forEach(add);if(!items.length){vp.hidden=true;return}chips();edges();ready=true;if(pend!==null)pick(pend);else if(!$('#intro'))pick(false)})

list.filter(v=>v.short&&!v.local).forEach(v=>fetch('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent('https://www.youtube.com/shorts/'+v.id)).then(r=>r.ok?r.json():0).then(d=>{if(d&&d.title){v.t=d.title;v.b&&v.b.setAttribute('aria-label',d.title);if(cur===v)cap.textContent=d.title}}).catch(()=>{}))
})();

const pad=$('#pad');
if(pad){
const c=pad.getContext('2d');let on=false,dirty=false,last;
const fit=()=>{const r=pad.getBoundingClientRect(),d=devicePixelRatio||1;pad.width=r.width*d;pad.height=r.height*d;c.setTransform(d,0,0,d,0,0);c.lineWidth=2.4;c.lineCap=c.lineJoin='round';c.strokeStyle='#fff'};
fit();
const pt=e=>{const r=pad.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
pad.addEventListener('pointerdown',e=>{on=true;pad.setPointerCapture(e.pointerId);last=pt(e)});
pad.addEventListener('pointermove',e=>{if(!on)return;const p=pt(e);c.beginPath();c.moveTo(last.x,last.y);c.lineTo(p.x,p.y);c.stroke();last=p;dirty=true});
['pointerup','pointercancel'].forEach(t=>pad.addEventListener(t,()=>on=false));
const clear=()=>{c.save();c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,pad.width,pad.height);c.restore();dirty=false};
$('#clr').onclick=clear;
addEventListener('tabshow',e=>{if(e.detail==='firma'&&!dirty)fit()});
const fecha=new Date();$('#fdate').value=fecha.toLocaleDateString('es-MX');
$('#sign').onclick=async()=>{
const alias=$('#alias').value.trim(),nom=$('#fname').value.trim(),err=$('#err');
if(!alias){err.textContent='Escribe tu nombre o alias.';return}
const con=$('#fcon').value.trim(),why=$('#fwhy').value.trim();
if(!con){err.textContent='Escribe tu Discord, @ de X, otra red social o correo para poder contactarte.';return}
if(why.length<30){err.textContent='Cuéntanos por qué quieres entrar a Team LMC (mínimo 30 caracteres).';return}
const wl=[];{let r=why;while(r.length&&wl.length<6){let c=r.slice(0,64);if(r.length>64){const i=c.lastIndexOf(' ');if(i>30)c=c.slice(0,i)}wl.push(c.trim());r=r.slice(c.length).trim()}}const DY=90+34*wl.length;
if(!dirty){err.textContent='Dibuja tu firma en el recuadro.';return}
if(!$('#ok').checked){err.textContent='Debes aceptar el acuerdo para aplicar.';return}
if(!window.__tagOk){const dg=$('#tagdlg');if(dg&&dg.showModal){dg.showModal();return}}
window.__tagOk=false;
err.textContent='';
const sig=pad.toDataURL('image/png');
let hex;try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode([alias,nom,fecha.toISOString(),sig].join('|')));hex=[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){hex=(Date.now().toString(16)+Math.random().toString(16).slice(2)).padEnd(32,'0')}
const code=hex.slice(0,16).toUpperCase().match(/.{4}/g).join('-');
try{await document.fonts.load('700 40px "Baloo 2"')}catch(e){}
const o=document.createElement('canvas');o.width=1200;o.height=820+DY;const x=o.getContext('2d');
const F=(w,s)=>w+' '+s+'px "Baloo 2","Arial Narrow",Arial,sans-serif';
x.fillStyle='#000';x.fillRect(0,0,1200,820+DY);x.fillStyle='#E01E2B';x.fillRect(0,0,1200,12);x.fillStyle='#8E1019';x.fillRect(0,808+DY,1200,12);
x.fillStyle='#fff';x.font=F('800',70);x.fillText('TEAM LMC \u2122',60,120);
x.font=F('700',34);x.fillStyle='#E01E2B';x.fillText('ACUERDO DE PARTICIPACI\u00D3N PARA INTEGRANTES OFICIALES',60,170);
x.fillStyle='#fff';x.font='26px Arial,sans-serif';
x.fillText('Solicitud de ingreso \u00B7 Versi\u00F3n del acuerdo: 20/10/2026',60,230);
x.fillText('Alias: '+alias,60,280);
x.fillText('Nombre completo: '+(nom||'No proporcionado'),60,325);
x.fillText('Fecha de aceptaci\u00F3n: '+fecha.toLocaleString('es-MX'),60,370);
x.fillText('Contacto: '+con,60,415);x.font=F('700',26);x.fillStyle='#E01E2B';x.fillText('\u00BFPor qu\u00E9 quiero entrar a Team LMC?',60,455);x.font='24px Arial,sans-serif';x.fillStyle='#fff';wl.forEach((l,i)=>x.fillText(l,60,492+i*34));
x.font=F('700',30);x.fillStyle='#E01E2B';x.fillText('FIRMA DE ACEPTACI\u00D3N DEL INTEGRANTE',60,435+DY);
const w=560,h=Math.min(200,w*pad.height/pad.width);
x.strokeStyle='#8E1019';x.strokeRect(60,455+DY,w,h);x.drawImage(pad,60,455+DY,w,h);
x.fillStyle='#fff';x.font='22px Arial,sans-serif';
x.fillText('Destinatario: Juan Zanjay Acosta Utrera (Zansumi), Founder de Team LMC',60,455+DY+h+50);
x.fillText('Contacto oficial: teamlmc.business.grup@gmail.com',60,455+DY+h+85);
x.fillStyle='#E01E2B';x.font=F('700',30);x.fillText('C\u00D3DIGO DE DOCUMENTO: '+code,60,455+DY+h+135);
$('#rimg').src=o.toDataURL('image/png');
const dl=$('#rdl');dl.href=o.toDataURL('image/png');dl.download='Acuerdo-TeamLMC-'+alias.replace(/[^\w-]+/g,'_')+'.png';
$('#rcode').textContent=code;
$('#rstat').textContent='';$('#rsend').disabled=false;
o.toBlob(b=>{window.__doc={blob:b,alias,nom,con,why,code,fecha,file:dl.download}},'image/png');
$('#res').style.display='block';$('#res').scrollIntoView({behavior:'smooth'})}}

(()=>{const dg=$('#tagdlg');if(!dg)return;
$('#tagx').onclick=$('#tagno').onclick=()=>dg.close();
$('#tagok').onclick=()=>{window.__tagOk=true;dg.close();$('#sign').click()};
dg.addEventListener('click',e=>{if(e.target===dg)dg.close()})})();

const MB={"zansumi": {"n": "Zansumi", "r": "Founder · Creador de contenido", "hi": 1, "img": "assets/avatars/zansumi.png", "p": "YouTube", "ic": "fab fa-youtube", "u": "https://www.youtube.com/@Zansumii", "s": "Creador mexicano con trayectoria en YouTube y streaming, principalmente en Minecraft.", "h": ["Creador mexicano con trayectoria en YouTube y plataformas de streaming. Su contenido se desarrolla principalmente en Minecraft, con experiencias en SkyWars, BedWars, eventos y colaboraciones, además de VALORANT y Fortnite.", "A lo largo de su trayectoria ha desarrollado distintos formatos audiovisuales y proyectos relacionados con la comunidad gaming. Entre sus publicaciones destacan <em>Guerra de Camas | BedWars</em>, <em>Sobreviví a los Blossom Games en Minecraft</em> y su serie de SkyWars."], "pub": ["Febrero de 2026 (aprox.): Squid Games con amigos.", "Mayo de 2026 (aprox.): Guerra de Camas | BedWars.", "Julio de 2026 (aprox.): ASÍ COMIENZA UN STREAM | Desde CERO.", "Julio de 2026 (aprox.): Sobreviví a los Blossom Games en Minecraft.", "Noviembre de 2026: SIGUE SIENDO DIVERTIDO SKYWARS? | Ep. 6.7."], "z": ["Como fundador de Team LMC, impulsa el desarrollo de creadores, proyectos y eventos, buscando construir oportunidades de crecimiento para sus integrantes."]}, "zfrixz": {"n": "zFRIXZ", "r": "Creador de contenido", "hi": 1, "img": "assets/avatars/zfrixz.png", "p": "YouTube", "ic": "fab fa-youtube", "u": "https://www.youtube.com/@zFRIXZ", "s": "Creador enfocado en Minecraft competitivo: BedWars, SkyWars y PvP.", "h": ["Creador enfocado en Minecraft competitivo, especialmente en modalidades como BedWars, SkyWars y PvP. Su canal reúne partidas, recopilaciones de jugadas, experiencias y colaboraciones con otros jugadores.", "Entre sus publicaciones destacan sus enfrentamientos competitivos y videos junto a Zansumi, además de contenido relacionado con servidores como Hycraft."], "pub": ["Diciembre de 2023 (aprox.): MOMENTOS RANDOM XD | Minecraft Hycraft | Duels.", "Diciembre de 2023 (aprox.): ASMR | Keyboard Switch Blue + Mouse | Hycraft Bedwars.", "Diciembre de 2025 (aprox.): VOLVI... con @Zansumii.", "Diciembre de 2025 (aprox.): VOLVI | TX PACK? | INACTIVIDAD? | JUGANDO BEDWARS Y SKYWARS."], "z": ["Fue seleccionado por su actividad dentro del contenido de Minecraft y su potencial creativo, con el objetivo de fortalecer su presencia y continuar desarrollando su trayectoria junto a Team LMC."]}, "theandreuspr": {"n": "TheAndreusPR", "r": "Co-owner · Creador de contenido", "hi": 1, "img": "assets/avatars/andreus.png", "p": "Kick", "ic": "kick", "u": "https://kick.com/theandreuspr", "s": "Creador de contenido enfocado en Minecraft y sus distintas experiencias.", "h": ["Creador de contenido enfocado en Minecraft y sus distintas experiencias. Su canal presenta publicaciones relacionadas con nuevas modalidades y exploración, destacando su primer acercamiento a Cobblemon.", "Su participación en Team LMC también está vinculada al desarrollo de iniciativas y proyectos colectivos, aportando al crecimiento y organización del equipo."], "pub": ["Octubre de 2026 (aprox.): Mi primera vez jugando Cobblemon, en minecraft."], "z": ["Fue seleccionado por su participación dentro de la creación de contenido y su potencial de desarrollo. Su incorporación busca impulsar su trayectoria y brindarle nuevas oportunidades de colaboración y crecimiento."]}, "spritii": {"n": "Spritii", "r": "Streamer · Creador de contenido", "hi": 0, "img": "assets/avatars/spritii.png", "p": "Kick", "ic": "kick", "u": "https://kick.com/Spritii", "s": "Creador de contenido de variedad gaming con presencia en Kick.", "h": ["Creador de contenido de variedad gaming con presencia en Kick. Su actividad abarca Fortnite, Minecraft y League of Legends, combinando transmisiones en directo con clips y momentos destacados.", "Su trayectoria refleja una evolución entre diferentes videojuegos y formatos de entretenimiento, manteniendo una propuesta de contenido variada."], "pub": ["Diciembre de 2024 (aprox.): Clips de Fortnite, incluyendo Im moving y 3v1.", "Diciembre de 2025 (aprox.): Clips de Minecraft, incluyendo anillos y Capo.", "Noviembre de 2026: Transmisión de League of Legends, EN VIVO EN ACCION DE GRACIAS?"], "z": ["Fue seleccionado por su actividad como streamer y su aportación al entorno de creadores, buscando impulsar su crecimiento y ampliar sus oportunidades dentro de la comunidad."]}, "oshawott0m": {"n": "Oshawott", "r": "Integrante · Apoyo creativo", "hi": 0, "img": "assets/avatars/osha.png", "p": "YouTube", "ic": "fab fa-youtube", "u": "https://www.youtube.com/@OshaX64", "s": "Integrante especial de la comunidad; aficionado a Pokémon y jugador casual.", "h": ["Oshawott forma parte de Team LMC como integrante especial de la comunidad. Aficionado a Pokémon y jugador casual, participa en las actividades del equipo y aporta ideas creativas, conversaciones y momentos de convivencia.", "Aunque no desarrolla contenido ni mantiene publicaciones en redes sociales, su amistad con los integrantes y su participación dentro del grupo lo convierten en una parte importante de la comunidad."], "z": ["Su incorporación representa el lado humano de Team LMC: un equipo que también valora la amistad, la confianza y el apoyo mutuo más allá de la creación de contenido."]}, "tronx346": {"n": "Tronx_346", "r": "Streamer · Creador de contenido", "hi": 0, "mes": 1, "img": "assets/avatars/tronx.png", "p": "Twitch", "ic": "fab fa-twitch", "u": "https://www.twitch.tv/tronx_346", "s": "Creador enfocado en Fortnite y Minecraft. Integrante del mes de noviembre de 2026.", "h": ["Creador de contenido enfocado en Fortnite y Minecraft, con publicaciones que combinan partidas, clips, humor y experiencias dentro de distintas comunidades de videojuegos.", "Su actividad también incluye referencias a proyectos de Minecraft como Zoulcraft y publicaciones relacionadas con su faceta como streamer."], "pub": ["2026: Clips de Fortnite como No aprendo de mis errores y El menos desesperado por abrir cofres.", "2026: Publicaciones de entretenimiento y momentos destacados de sus partidas.", "2026: Contenido relacionado con Minecraft y Zoulcraft."], "z": ["Se incorporó oficialmente a Team LMC el 25 de octubre de 2026. Fue seleccionado por su actividad como creador y su potencial para continuar desarrollando contenido. Su incorporación representa una oportunidad para fortalecer su presencia digital y crecer junto al equipo."]}};let MS="",curMS="";

function mIcon(m){return m.ic==='kick'?'<svg class="ico-kick" viewBox="0 0 24 24" aria-hidden="true"><path d="M1.333 0h8v5.333H12V2.667h2.667V0h8v8H20v2.667h-2.667v2.666H20V16h2.667v8h-8v-2.667H12v-2.666H9.333V24h-8Z"/></svg>':'<i class="'+m.ic+'"></i>'}
function renderMember(){const k=MS,m=MB[k],o=Object.keys(MB),i=o.indexOf(k),pv=MB[o[(i+o.length-1)%o.length]],nx=MB[o[(i+1)%o.length]],pk=o[(i+o.length-1)%o.length],nk=o[(i+1)%o.length];
$('#t-miembro').innerHTML='<section class="ph"><div class="wrap rv"><a class="crumb" href="/equipo/"><i class="fa-solid fa-arrow-left"></i> Equipo</a><h1>'+m.n+'</h1><p>'+m.r+(m.mes?' · Integrante del mes (noviembre)':'')+'</p></div></section>'
+'<section><div class="wrap pf"><aside class="pf-card rv"><span class="av big"><img src="'+m.img+'" alt="'+m.n+'"></span><h2>'+m.n+'</h2><span class="tag'+(m.hi?' hi':'')+'">'+m.r+'</span>'+(m.mes?'<span class="mes-b">★ Integrante del mes</span>':'')
+'<dl><dt>Canal principal</dt><dd>'+m.p+'</dd><dt>Equipo</dt><dd>Team LMC ™</dd></dl><a class="btn" href="'+m.u+'" target="_blank" rel="noopener">'+mIcon(m)+' Ver canal</a></aside>'
+'<article class="pf-story rv" style="--d:.12s"><h2>Su historia</h2>'+m.h.map(p=>'<p>'+p+'</p>').join('')+(m.pub?'<h3 class="pub-h">Publicaciones destacadas</h3><ul class="pub">'+m.pub.map(x=>'<li>'+x+'</li>').join('')+'</ul>':'')+(m.z||[]).map(p=>'<p>'+p+'</p>').join('')+'</article></div></section>'
+'<section class="pf-nav"><div class="wrap"><a class="next" href="/equipo/'+pk+'/"><small>Anterior</small><b>'+pv.n+'</b><i class="fa-solid fa-arrow-left"></i></a><a class="next" href="/equipo/'+nk+'/"><small>Siguiente</small><b>'+nx.n+'</b><i class="fa-solid fa-arrow-right"></i></a></div></section>'}
const TT={inicio:'Team LMC \u2122 | Semi esports, contenido y comunidad',equipo:'Equipo',contenido:'Contenido',patrocinadores:'Patrocinadores',unirse:'C\u00F3mo unirte',lineamientos:'Acuerdos y lineamientos',firma:'Solicitud de ingreso','aviso-legal':'Aviso legal',privacidad:'Aviso de privacidad',cookies:'Pol\u00EDtica de cookies'};
const LB={inicio:'Inicio',equipo:'Equipo',contenido:'Contenido',patrocinadores:'Patrocinadores',unirse:'C\u00F3mo unirte',lineamientos:'Lineamientos',firma:'Solicitud de ingreso','aviso-legal':'Aviso legal',privacidad:'Privacidad',cookies:'Cookies'};
const SITE="https://team-lmc.github.io";
const DD={"inicio": {"t": "Team LMC ™ | Semi esports, contenido y comunidad", "d": "Equipo de semi esports enfocado en la creación de contenido y comunidad. Creada por creadores de contenido, para creadores de contenido.", "n": "SEMI ESPORTS"}, "equipo": {"t": "Equipo | Team LMC ™", "d": "Conoce a los integrantes oficiales de Team LMC: las personas que construyen contenido y comunidad cada día.", "n": "EQUIPO"}, "contenido": {"t": "Contenido y videos | Team LMC ™", "d": "Videos públicos de Team LMC y sus creadores. Mira lo último del equipo.", "n": "CONTENIDO"}, "patrocinadores": {"t": "Patrocinadores | Team LMC ™", "d": "Marcas y socios oficiales que respaldan a Team LMC: LMC Studios, Risinx Tweaks y G2A.", "n": "PATROCINADORES"}, "unirse": {"t": "Cómo unirte | Team LMC ™", "d": "Entrar a Team LMC no depende de qué tan bueno seas jugando, sino de ser activo y crear contenido con nosotros. Descubre cómo unirte.", "n": "CÓMO UNIRTE"}, "lineamientos": {"t": "Acuerdos y lineamientos | Team LMC ™", "d": "Acuerdo de participación para Integrantes Oficiales de Team LMC ™: lineamientos de organización y participación oficial.", "n": "LINEAMIENTOS"}, "firma": {"t": "Solicitud de ingreso | Team LMC ™", "d": "Aplica a Team LMC: llena tu solicitud de Integrante Oficial y acepta los lineamientos del equipo.", "n": "SOLICITUD DE INGRESO"}, "aviso-legal": {"t": "Aviso legal | Team LMC ™", "d": "Aviso legal del sitio oficial de Team LMC ™.", "n": "AVISO LEGAL"}, "privacidad": {"t": "Aviso de privacidad | Team LMC ™", "d": "Aviso de privacidad del sitio oficial de Team LMC ™.", "n": "PRIVACIDAD"}, "cookies": {"t": "Política de cookies | Team LMC ™", "d": "Política de cookies de Team LMC ™: el sitio solo usa almacenamiento local para recordar tus preferencias.", "n": "COOKIES"}};
const PATH=n=>n==='inicio'?'/':n==='miembro'?'/equipo/'+MS+'/':'/'+n+'/';
function meta(n){const u=SITE+PATH(n),d=DD[n],q=(k,v,a)=>{const m=document.querySelector(k);if(m)m.setAttribute(a||'content',v)};
q('meta[name=description]',d.d);q('link[rel=canonical]',u,'href');
q('meta[property="og:url"]',u);q('meta[property="og:title"]',d.t);q('meta[property="og:description"]',d.d);
q('meta[name="twitter:title"]',d.t);q('meta[name="twitter:description"]',d.d)}
let ANCH='';function want(){const p=decodeURIComponent(location.pathname).toLowerCase().replace(/index\.html$/,'').replace(/^\/+|\/+$/g,'');const mm=/^equipo\/([\w-]+)$/.exec(p);const ah=location.hash.slice(1);if(p==='opiniones'||p==='faq')ANCH=p;else if(!p&&(ah==='opiniones'||ah==='faq'))ANCH=ah;if(mm&&MB[mm[1]]){MS=mm[1];const m=MB[MS];LB.miembro=m.n;DD.miembro={t:m.n+' | Team LMC \u2122',d:m.s,n:'EQUIPO'};return 'miembro'}
if(p in TT)return p;const h=location.hash.slice(1);if(!p&&h in TT)return h;return 'inicio'}
const CH=[['inicio','equipo','contenido','patrocinadores','unirse','lineamientos','firma','inicio'],['aviso-legal','privacidad','cookies','inicio']];
CH.forEach(c=>c.slice(0,-1).forEach((n,k)=>{if(n==='inicio'&&c!==CH[0])return;const nx=c[k+1],back=nx==='inicio';
$('#t-'+n).insertAdjacentHTML('beforeend','<section class="nextsec"><div class="wrap"><a class="next rv" href="'+PATH(nx)+'"><small>'+(back?'Volver al':'Siguiente')+'</small><b>'+LB[nx]+'</b><i class="fa-solid '+(back?'fa-rotate-left':'fa-arrow-right')+'"></i></a></div></section>')}));
const bg=$('.burger');
bg.onclick=()=>{const o=hd.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
addEventListener('keydown',e=>{if(e.key==='Escape')hd.classList.remove('open')});
let cur;
function swap(n){cur=n;curMS=MS;if(n==='miembro')renderMember();
$$('.tab').forEach(t=>t.classList.toggle('on',t.id==='t-'+n));
$$('nav .lk').forEach(a=>a.classList.toggle('on',a.getAttribute('href')===(n==='miembro'?'/equipo/':PATH(n))));
document.title=DD[n].t;meta(n);
scrollTo({top:0,behavior:'instant'});
$$('#t-'+n+' .rv').forEach(el=>{el.classList.remove('in');io.observe(el)});
hd.classList.remove('open');bg.setAttribute('aria-expanded','false');
dispatchEvent(new CustomEvent('tabshow',{detail:n}))}
const tx=$('#tx'),txl=$('#txl');let txb=false;
function route(){let n=want();if(n===cur&&(n!=='miembro'||MS===curMS))return;
const o=$('.tab.on');if(!o||RM){swap(n);return}
if(txb)return;txb=true;txl.textContent=LB[n];tx.classList.remove('off');tx.classList.add('on');
setTimeout(()=>swap(n),480);
setTimeout(()=>{tx.classList.remove('on');tx.classList.add('off')},950);
setTimeout(()=>{tx.classList.remove('off');txb=false;route()},1450)}
addEventListener('popstate',route);

{const n0=want(),u0=PATH(n0)+(ANCH?'#'+ANCH:'');if(location.pathname+location.hash!==u0)history.replaceState(null,'',u0)}
function nav(n){const u=PATH(n);if(location.pathname!==u)history.pushState(null,'',u);route()}
document.addEventListener('click',e=>{if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
const a=e.target.closest('a[href]');if(!a||a.target)return;const h=a.getAttribute('href'),m=h==='/'?'inicio':(/^\/([\w-]+)\/?$/.exec(h)||[])[1];
const mq=/^\/equipo\/([\w-]+)\/?$/.exec(h);if(mq&&MB[mq[1]]){e.preventDefault();if(location.pathname!=='/equipo/'+mq[1]+'/')history.pushState(null,'','/equipo/'+mq[1]+'/');route();return}if(!m||!(m in TT))return;e.preventDefault();nav(m)});
function toAnchor(id){const go=()=>{const el=document.getElementById(id);if(el)scrollTo({top:el.getBoundingClientRect().top+scrollY-(hd.offsetHeight||70)-8,behavior:RM?'auto':'smooth'})};if(cur!=='inicio'){nav('inicio');setTimeout(go,1700)}else go()}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="/#"]');if(!a||a.target||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const id=a.getAttribute('href').slice(2);if(!id)return;e.preventDefault();hd.classList.remove('open');bg.setAttribute('aria-expanded','false');toAnchor(id)},true);
if(ANCH)setTimeout(()=>toAnchor(ANCH),1200);
route();

(function(){const side=$('#eqSide'),cards=$$('#t-equipo .mc');if(!side)return;
function show(k){const m=MB[k];if(!m)return;side.innerHTML='<div class="eqs-in"><span class="av big"><img src="'+m.img+'" alt=""></span><h3>'+m.n+'</h3><span class="tag'+(m.hi?' hi':'')+'">'+m.r+'</span>'+(m.mes?'<span class="mes-b">★ Integrante del mes</span>':'')+'<p>'+m.s+'</p><a class="btn sm" href="/equipo/'+k+'/">Ver su historia <i class="fa-solid fa-arrow-right"></i></a></div>';cards.forEach(c=>c.classList.toggle('sel',c.dataset.k===k))}
cards.forEach(c=>['pointerenter','focus'].forEach(ev=>c.addEventListener(ev,()=>show(c.dataset.k))));show('zansumi')})();

(function(){const cards=$$('#t-equipo .mc'),list=$('#hmList');if(!list||!cards.length)return;
list.innerHTML=cards.map((c,i)=>{c.dataset.m=i;const k=c.dataset.k,im=c.querySelector('img'),nm=c.querySelector('h3').textContent,tg=c.querySelector('.tag'),hi=tg&&tg.classList.contains('hi'),rl=tg?tg.textContent:'',mes=c.querySelector('.mes-b');
return '<a class="hm-i'+(hi?' hi':'')+'" href="/equipo/'+k+'/" data-m="'+i+'" aria-label="'+nm+(rl?', '+rl:'')+'"><span class="hm-av"><img src="'+im.getAttribute('src')+'" alt="" loading="lazy">'+(mes?'<span class="hm-st" aria-hidden="true"><i class="fa-solid fa-star"></i></span>':'')+'</span><b>'+nm+'</b><small>'+rl+'</small></a>'}).join('');
let want=null,t1,t2;
list.addEventListener('click',e=>{const a=e.target.closest('.hm-i');if(a)want=+a.dataset.m});
const clear=()=>{cards.forEach(c=>c.classList.remove('hl'));$('.roster').classList.remove('hl-on')};
addEventListener('tabshow',e=>{clear();clearTimeout(t1);clearTimeout(t2);if(e.detail!=='equipo'||want===null)return;const c=cards[want];want=null;if(!c)return;
setTimeout(()=>c.scrollIntoView({block:'center',behavior:'instant'}),60);
t1=setTimeout(()=>{c.classList.add('hl');$('.roster').classList.add('hl-on')},RM?150:1050);
t2=setTimeout(clear,RM?4000:5200)});
addEventListener('pointerdown',e=>{if(!e.target.closest('.hm-i'))clear()},{passive:true})})();

const au=$('#bgm'),pb=$('#mpPlay'),mb=$('#mute'),vl=$('#vol'),mp=$('#mp');
const V0=.15;let muted=false,vol=V0,fin=0;try{muted=localStorage.getItem('lmc-muted')==='1'}catch(e){}
function fadeIn(){if(RM||muted)return;const t=vol*vol,t0=performance.now();au.volume=0;(function f(n){if(fin===2)return;const k=Math.min((n-t0)/3000,1);au.volume=t*k;if(k<1)requestAnimationFrame(f)})(t0)}
function ico(){const pl=!au.paused,off=muted||vol===0;
pb.innerHTML='<i class="fa-solid '+(pl?'fa-pause':'fa-play')+'"></i>';pb.setAttribute('aria-label',pl?'Pausar m\u00FAsica':'Reproducir m\u00FAsica');
mb.innerHTML='<i class="fa-solid '+(off?'fa-volume-xmark':vol<.5?'fa-volume-low':'fa-volume-high')+'"></i>';mb.setAttribute('aria-label',off?'Activar sonido':'Silenciar');
vl.value=off?0:Math.round(vol*100)}
function ap(){au.volume=vol*vol;au.muted=muted||vol===0;try{localStorage.setItem('lmc-vol',vol);localStorage.setItem('lmc-muted',muted?'1':'0')}catch(e){}ico()}
function go(){return au.play().then(()=>{if(!fin){fin=1;fadeIn()}ico()}).catch(()=>{})}
function once(){go().then(()=>{if(!au.paused)['pointerdown','keydown','touchstart'].forEach(t=>removeEventListener(t,once))})}
['pointerdown','keydown','touchstart'].forEach(t=>addEventListener(t,once,{passive:true}));
['pointerdown','keydown','touchstart'].forEach(t=>mp.addEventListener(t,e=>e.stopPropagation()));
pb.onclick=()=>{au.paused?go():au.pause()};
mb.onclick=()=>{fin=2;if(vol===0){vol=V0;muted=false}else muted=!muted;ap();if(au.paused)go()};
vl.oninput=()=>{fin=2;vol=vl.value/100;if(vol>0)muted=false;ap();if(au.paused)go()};
const TR=[{t:'Die For You',a:'VALORANT, Grabbitz',src:'assets/teamlmc.mp3',cv:'assets/die.png',sp:'https://open.spotify.com/intl-es/track/02d1zKTPC4F7x9bCJOxhm3?si=a2361c16ad2b41e5'},
{t:'Finale',a:'Toby Fox',src:'assets/finale.mp3',cv:'assets/finale.png',sp:'https://open.spotify.com/intl-es/track/4kNKL8kCCV3vt9U2k28Lyx?si=a8e4fb3d0b0c4c1a'},
{t:"Can't Slow Me Down",a:'VALORANT, Mirani, lIlBOI, GroovyRoom',src:'assets/cant.mp3',cv:'assets/cant.png',sp:'https://open.spotify.com/intl-es/track/3nh6Moj9U4PmjzALwwu50Y?si=e83c7dfd5bf24750'},
{t:'Face to Face',a:'Daft Punk',src:'assets/face.mp3',cv:'assets/face.png',sp:'https://open.spotify.com/intl-es/track/7v9Q0dAb9t7h8gJOkcJHay?si=4d5c653d2b5047f8'}];
let ti=0,errs=0;const cv=$('#mpCv'),sp=$('#mpSp');
function load(i,play){ti=(i+TR.length)%TR.length;const k=TR[ti];au.src=k.src;cv.src=k.cv;cv.alt='Portada de '+k.t;$('#mpT').textContent=k.t;$('#mpA').textContent=k.a;
if(k.sp){sp.href=k.sp;sp.hidden=false}else sp.hidden=true;mp.setAttribute('aria-label','Reproductor de m\u00FAsica: '+k.t);mark();if(play)go()}
$('#mpNext').onclick=()=>load(ti+1,true);$('#mpPrev').onclick=()=>load(ti-1,true);
au.addEventListener('ended',()=>load(ti+1,true));
au.addEventListener('playing',()=>{errs=0});
au.addEventListener('error',()=>{if(++errs>=TR.length)mp.hidden=true;else load(ti+1,true)});
cv.addEventListener('error',()=>{cv.style.visibility='hidden'});cv.addEventListener('load',()=>{cv.style.visibility=''});

const ls=$('#mpList'),lb=$('#mpLst');
ls.innerHTML=TR.map((k,i)=>'<button type="button" role="listitem" data-i="'+i+'"><img src="'+k.cv+'" alt=""><span><b>'+k.t+'</b><small>'+k.a+'</small></span><i class="fa-solid fa-chart-simple"></i></button>').join('')+'<small class="mp-note" role="note">Música con derechos de autor, de uso solo sonoro. Esta web no genera ingresos por reproducirla; los derechos pertenecen a sus autores.</small>';
function mark(){ls.querySelectorAll('button').forEach((b,j)=>b.classList.toggle('cur',j===ti))}
function lst(o){ls.classList.toggle('open',o);lb.classList.toggle('on',o);lb.setAttribute('aria-expanded',o)}
ls.addEventListener('click',e=>{const b=e.target.closest('button');if(b){load(+b.dataset.i,true);arm()}});
lb.addEventListener('click',()=>{lst(!ls.classList.contains('open'));arm()});
document.addEventListener('click',e=>{if(!ls.contains(e.target)&&!mp.contains(e.target))lst(false)});
mark();
let ht;function arm(){clearTimeout(ht);ht=setTimeout(()=>{if(!ls.classList.contains('open')&&!mp.matches(':hover')&&!mp.contains(document.activeElement))mp.classList.add('min');else arm()},8000)}
mp.addEventListener('click',()=>{if(mp.classList.contains('min')){mp.classList.remove('min');mp.removeAttribute('title')}arm()});
['pointermove','focusin'].forEach(t=>mp.addEventListener(t,()=>{if(!mp.classList.contains('min'))arm()}));
new MutationObserver(()=>{if(mp.classList.contains('min'))mp.title='Mostrar reproductor'}).observe(mp,{attributes:true,attributeFilter:['class']});
if($('#intro'))addEventListener('introdone',arm,{once:true});else arm();
au.addEventListener('pause',ico);au.addEventListener('play',ico);
ap();go();

(function(){const ov=$('#bnOv'),v=$('#bnVid');if(!ov||!v)return;
let closed=null;try{closed=sessionStorage.getItem('lmc-bn')}catch(e){}if(closed){ov.remove();return}
v.muted=true;v.loop=false;v.preload='auto';
const CUT=6;
const seek=()=>{try{v.currentTime=(v.duration&&v.duration>CUT+1)?CUT:0}catch(e){}};
v.addEventListener('loadedmetadata',()=>{seek();v.play().catch(()=>{})});
v.addEventListener('ended',()=>{seek();v.play().catch(()=>{})});
const start=()=>{v.src='assets/sponsor3000x1000.mp4';ov.hidden=false;requestAnimationFrame(()=>ov.classList.add('on'))};
const goSp=()=>{nav('patrocinadores')};ov.addEventListener('click',goSp);ov.addEventListener('keydown',e=>{if(e.target!==ov)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();goSp()}});
$('#bnX').onclick=e=>{e.stopPropagation();ov.classList.remove('on');v.pause();setTimeout(()=>ov.remove(),600);try{sessionStorage.setItem('lmc-bn','1')}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(!ov.isConnected)return;document.hidden?v.pause():v.play().catch(()=>{})});
if($('#intro'))addEventListener('introdone',()=>setTimeout(start,600),{once:true});else setTimeout(start,800)})();

(function(){const SEL='.btn,.mc,.sp,.soc a,.theme-btn,nav .lk,.next,.vp-tab,.mp button,.fnav a,.in-btn,.burger,summary';
addEventListener('click',e=>{if(RM)return;const t=e.target.closest&&e.target.closest(SEL);if(!t)return;
const r=t.getBoundingClientRect(),d=Math.max(r.width,r.height)*2,p=document.createElement('span');p.className='rp';
p.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left-d/2)+'px;top:'+(e.clientY-r.top-d/2)+'px';
if(getComputedStyle(t).position==='static')t.style.position='relative';t.appendChild(p);setTimeout(()=>p.remove(),700);
for(let i=0;i<8;i++){const k=document.createElement('i'),a=Math.PI*2*i/8+Math.random()*.5,L=26+Math.random()*22;k.className='spk';
k.style.cssText='left:'+e.clientX+'px;top:'+e.clientY+'px;--x:'+Math.cos(a)*L+'px;--y:'+Math.sin(a)*L+'px';document.body.appendChild(k);setTimeout(()=>k.remove(),650)}},true)})();

const rs=$('#rsend');
if(rs)rs.onclick=async()=>{const d=window.__doc,st=$('#rstat'),fr=$('#fsframe'),EM='teamlmc.business.grup@gmail.com';
const say=(c,m)=>{st.style.color=c;st.textContent=m};
if(!d||!d.blob){say('var(--redt)','Genera primero tu solicitud.');return}
rs.disabled=true;say('var(--mut)','Enviando solicitud...');
const fields={_subject:'Solicitud de ingreso Team LMC - '+d.alias,_captcha:'false',_template:'table',Alias:d.alias,'Nombre completo':d.nom||'No proporcionado','Fecha de aceptacion':d.fecha.toLocaleString('es-MX'),Contacto:d.con,'Por que quiere entrar':d.why,'Codigo de documento':d.code,'Version del acuerdo':'20/10/2026'};
const file=new File([d.blob],d.file,{type:'image/png'});
const fd=new FormData();Object.keys(fields).forEach(k=>fd.append(k,fields[k]));fd.append('attachment',file,d.file);
let res=null;

const okMsg=()=>{say('var(--w)','Solicitud enviada al correo del equipo con la imagen adjunta. C\u00F3digo de documento: '+d.code+'.')};
const mail=()=>{const a=document.createElement('a');a.href='mailto:'+EM+'?subject='+encodeURIComponent(fields._subject)+'&body='+encodeURIComponent('Alias: '+d.alias+'\nC\u00F3digo de documento: '+d.code+'\n\n(Adjunta aqu\u00ED la imagen del documento que descargaste.)');a.textContent='Abrir mi correo';a.style.cssText='display:block;margin-top:8px;text-decoration:underline;color:var(--w)';st.appendChild(a)};
const fail=(m)=>{rs.disabled=false;say('var(--redt)',m);mail()};
if(res&&(res.success===true||res.success==='true')){okMsg();return}
if(res){/activ/i.test(String(res.message||''))?fail('El servicio de env\u00EDo a\u00FAn no est\u00E1 activado para este correo. Avisa al Founder; mientras tanto, descarga el documento y m\u00E1ndalo por correo.'):fail('No se pudo enviar autom\u00E1ticamente. Descarga el documento y m\u00E1ndalo por correo a '+EM+'.');return}

const f=document.createElement('form');f.method='POST';f.enctype='multipart/form-data';f.target='fsframe';f.hidden=true;f.action='https://formsubmit.co/'+EM;
Object.keys(fields).forEach(k=>{const i=document.createElement('input');i.type='hidden';i.name=k;i.value=fields[k];f.appendChild(i)});
const fi=document.createElement('input');fi.type='file';fi.name='attachment';
try{const dt=new DataTransfer();dt.items.add(file);fi.files=dt.files}catch(e){fail('No se pudo enviar autom\u00E1ticamente. Descarga el documento y m\u00E1ndalo por correo a '+EM+'.');return}
f.appendChild(fi);document.body.appendChild(f);
let done=false;
fr.onload=()=>{if(done)return;done=true;say('var(--w)','Solicitud enviada. Si el equipo no la recibe, descarga el documento y m\u00E1ndalo por correo.');mail();f.remove()};
setTimeout(()=>{if(!done){done=true;f.remove();fail('No se pudo enviar autom\u00E1ticamente. Descarga el documento y m\u00E1ndalo por correo a '+EM+'.')}},20000);
f.submit()};

document.addEventListener('error',e=>{const i=e.target;if(i.tagName!=='IMG')return;const a=i.closest('.av');if(a&&!a.classList.contains('fb')){a.classList.add('fb');a.textContent=(i.alt||'?').charAt(0).toUpperCase()}},true);
