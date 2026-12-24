/* Cartas: versiones por rareza, inclinación y chispas */
(()=>{const all=M.concat(G),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const baseDraw=draw;draw=function(){baseDraw();$("album").querySelectorAll(".dots").forEach((d,i)=>[...d.children].forEach((s,r)=>{const n=own[all[i][0]]?.[r];s.textContent=n||"";if(n)s.onclick=()=>show(all[i],r)}))};
const baseShow=show;show=function(m,r){baseShow(m,r);if(r<0)return;const dl=$("dlg"),card=dl.querySelector(".card"),have=Object.keys(own[m[0]]||{}).map(Number);
if(have.length>1){const v=document.createElement("div");v.className="vers";have.forEach(x=>{const b=document.createElement("button");b.textContent=R[x];b.style.setProperty("--c",COL[x]);b.setAttribute("aria-pressed",x===r);b.onclick=()=>show(m,x);v.append(b)});dl.prepend(v)}
ficha(dl,m,r,card);tilt(card)};
function ficha(dl,m,r,card){const o=own[m[0]]||{},ps=[...dl.querySelectorAll(":scope>p")],el=(t,c,x)=>{const n=document.createElement(t);n.className=c;n.textContent=x;return n};
dl.classList.add("ficha");dl.style.setProperty("--c",COL[r]);
const info=el("div","fi","");info.append(el("span","fi-r",R[r]),el("h2","fi-n",m[1]),el("p","fi-rol",G.includes(m)?(m[7]||"Miembro no oficial, gente cercana al team"):m[2]),el("p","fi-bio",m[4]));
const cont=el("div","fi-c","");R.forEach((x,i)=>{const b=el("button","fi-k"+(o[i]?"":" no"),"");b.type="button";b.disabled=!o[i];b.style.setProperty("--c",COL[i]);b.setAttribute("aria-pressed",i===r);b.setAttribute("aria-label",`${x}: ${o[i]||0}`);b.append(el("strong","",o[i]||0),el("small","",x));b.onclick=()=>show(m,i);cont.append(b)});
ps.forEach(x=>x.remove());dl.querySelector(":scope>.vers")?.remove();card.after(info,cont)}
function tilt(c){if(calm||!c)return;c.classList.add("tilt");c.onpointermove=e=>{const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
c.style.setProperty("--ry",(x-.5)*24+"deg");c.style.setProperty("--rx",(.5-y)*24+"deg");c.style.setProperty("--mx",x*100+"%");c.style.setProperty("--my",y*100+"%")};
c.onpointerleave=c.onpointerup=()=>{c.style.setProperty("--rx","0deg");c.style.setProperty("--ry","0deg")}}
new MutationObserver(ms=>ms.forEach(({target:t})=>{const r=+(t.className.match(/\br([2-6])\b/)||[])[1];if(calm||!r||!t.classList.contains("flip"))return;
const b=t.getBoundingClientRect();for(let i=0;i<r*9;i++){const p=document.createElement("i"),a=Math.random()*6.28,d=90+Math.random()*120;p.className="chispa";p.style.cssText=`left:${b.x+b.width/2}px;top:${b.y+b.height/2}px;background:${r>=4?`hsl(${i*37},100%,65%)`:COL[r]}`;document.body.append(p);
p.animate([{translate:"0 0",opacity:1},{translate:`${Math.cos(a)*d}px ${Math.sin(a)*d}px`,opacity:0,rotate:"220deg"}],{duration:900,easing:"ease-out"}).onfinish=()=>p.remove()}})).observe($("stage"),{subtree:true,attributeFilter:["class"]});
/* Imagen para compartir con diseño según rareza */
cardImage=(m,r)=>new Promise((ok,no)=>{const img=new Image();img.onerror=no;img.onload=()=>{const c=document.createElement("canvas");c.width=1080;c.height=1500;const g=c.getContext("2d");
const grad=cols=>{const l=g.createLinearGradient(140,90,940,1370);cols.forEach((k,i)=>l.addColorStop(i/(cols.length-1),k));return l};
const frame=grad([["#aaa","#666"],["#9fd0ff","#1763c9","#3b9cff"],["#e4bfff","#6d1fb8","#b45cff"],["#fff0b0","#b97f00","#ffd65c","#8a5c00"],["#ff4a56","#ffc233","#5cffb0","#3b9cff","#b45cff"],["#fff","#7df9ff","#c9b6ff","#fff","#4ad8ff"],["#ffd65c","#1a1204","#fff0b0","#1a1204","#ffd65c"]][r]);
g.fillStyle="#08030a";g.fillRect(0,0,1080,1500);g.shadowColor=COL[r];g.shadowBlur=r*30;g.fillStyle=frame;const P=(x,y,w,h)=>{const p=new Path2D();p.addPath(new Path2D("M0 12C0 6 6 3 11 5L46 13Q50 15 54 12L88 1C94-1 100 3 100 9V124C100 145 82 160 58 160H8C3 160 0 157 0 152Z"),new DOMMatrix([w/100,0,0,h/160,x,y]));return p};g.fill(P(140,90,800,1280));g.shadowBlur=0;g.save();g.clip(P(160,110,760,1240));g.fillStyle="#12040a";g.fillRect(160,110,760,1240);
const sh=Math.min(img.height,img.width*900/760),sw=sh*760/900;g.drawImage(img,(img.width-sw)/2,(img.height-sh)/2,sw,sh,160,110,760,900);
g.save();g.beginPath();g.rect(160,110,760,1240);g.clip();
if(r===1){g.strokeStyle="#3b9cff44";g.lineWidth=8;for(let x=-960;x<960;x+=60){g.beginPath();g.moveTo(160+x,1190);g.lineTo(1240+x,110);g.stroke()}}
if(r===2||r>=4){g.fillStyle="#fff";for(let i=0;i<70;i++){g.globalAlpha=.3+(i%5)/8;g.fillRect(160+(i*197)%760,110+(i*331)%1240,5,5)}}
if(r===3){g.strokeStyle="#ffc233";g.lineWidth=6;g.stroke(P(180,130,720,1200))}
if(r>=4){g.globalAlpha=.3;g.globalCompositeOperation="color-dodge";g.fillStyle=frame;g.fillRect(160,110,760,1240)}
g.restore();g.restore();g.textAlign="center";g.fillStyle="#fff";g.font="800 88px 'Baloo 2',sans-serif";g.fillText(m[1],540,1125,700);
g.fillStyle=COL[r];g.font="700 52px Nunito,sans-serif";g.fillText(R[r],540,1205);g.fillStyle="#fffa";g.font="36px Nunito,sans-serif";g.fillText(G.includes(m)?(m[7]||"Miembro no oficial"):"Team LMC",540,1275);g.fillText("Álbum de creadores de Team LMC",540,1450);
c.toBlob(b=>b?ok(new File([b],`carta-${m[0]}-${r}.png`,{type:"image/png"})):no(),"image/png")};img.src=`../assets/avatars/${m[3]}.png`});
draw()})();
