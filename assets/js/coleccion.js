/* Mis cartas: galería, versiones por rareza, inclinación y chispas */
(()=>{const all=M.concat(G),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;let filter=-1;
$("album").insertAdjacentHTML("afterend",'<div class="filt" id="filt"></div><div id="mine"></div>');
function gallery(){const list=[];all.forEach(m=>Object.keys(own[m[0]]||{}).forEach(r=>list.push([m,+r,own[m[0]][r]])));list.sort((a,b)=>b[1]-a[1]);
$("filt").innerHTML=[-1,4,3,2,1,0].map(r=>`<button data-r="${r}" aria-pressed="${r===filter}" style="--c:${r<0?"#e3283d":COL[r]}">${r<0?"Mis cartas":R[r]} (${list.filter(x=>r<0||x[1]===r).length})</button>`).join("");
$("filt").querySelectorAll("button").forEach(b=>b.onclick=()=>{filter=+b.dataset.r;gallery()});
const v=list.filter(x=>filter<0||x[1]===filter),box=$("mine");box.innerHTML=v.length?"":"<p>Aún no tienes cartas aquí. Abre un sobre.</p>";
v.forEach(([m,r,n],i)=>{const b=document.createElement("button");b.className=`card r${r}`;b.style.setProperty("--i",Math.min(i,12));b.setAttribute("aria-label",`Ver ${m[1]}, ${R[r]}`);b.innerHTML=face(m,r,`<b>${R[r]} · ×${n}</b>`);b.onclick=()=>show(m,r);box.append(b)})}
const baseDraw=draw;draw=function(){baseDraw();gallery();$("album").querySelectorAll(".dots").forEach((d,i)=>[...d.children].forEach((s,r)=>{if(own[all[i][0]]?.[r])s.onclick=()=>show(all[i],r)}))};
const baseShow=show;show=function(m,r){baseShow(m,r);if(r<0)return;const dl=$("dlg"),card=dl.querySelector(".card"),have=Object.keys(own[m[0]]||{}).map(Number);
if(have.length>1){const v=document.createElement("div");v.className="vers";have.forEach(x=>{const b=document.createElement("button");b.textContent=R[x];b.style.setProperty("--c",COL[x]);b.setAttribute("aria-pressed",x===r);b.onclick=()=>show(m,x);v.append(b)});dl.prepend(v)}
tilt(card)};
function tilt(c){if(calm||!c)return;c.classList.add("tilt");c.onpointermove=e=>{const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
c.style.setProperty("--ry",(x-.5)*24+"deg");c.style.setProperty("--rx",(.5-y)*24+"deg");c.style.setProperty("--mx",x*100+"%");c.style.setProperty("--my",y*100+"%")};
c.onpointerleave=c.onpointerup=()=>{c.style.setProperty("--rx","0deg");c.style.setProperty("--ry","0deg")}}
new MutationObserver(ms=>ms.forEach(({target:t})=>{const r=+(t.className.match(/\br([234])\b/)||[])[1];if(calm||!r||!t.classList.contains("flip"))return;
const b=t.getBoundingClientRect();for(let i=0;i<r*9;i++){const p=document.createElement("i"),a=Math.random()*6.28,d=90+Math.random()*120;p.className="chispa";p.style.cssText=`left:${b.x+b.width/2}px;top:${b.y+b.height/2}px;background:${r===4?`hsl(${i*37},100%,65%)`:COL[r]}`;document.body.append(p);
p.animate([{translate:"0 0",opacity:1},{translate:`${Math.cos(a)*d}px ${Math.sin(a)*d}px`,opacity:0,rotate:"220deg"}],{duration:900,easing:"ease-out"}).onfinish=()=>p.remove()}})).observe($("stage"),{subtree:true,attributeFilter:["class"]});
$("count").onclick=()=>$("filt").scrollIntoView({behavior:"smooth"});
/* Imagen para compartir con diseño según rareza */
cardImage=(m,r)=>new Promise((ok,no)=>{const img=new Image();img.onerror=no;img.onload=()=>{const c=document.createElement("canvas");c.width=1080;c.height=1350;const g=c.getContext("2d");
const grad=cols=>{const l=g.createLinearGradient(140,90,940,1210);cols.forEach((k,i)=>l.addColorStop(i/(cols.length-1),k));return l};
const frame=grad([["#aaa","#666"],["#9fd0ff","#1763c9","#3b9cff"],["#e4bfff","#6d1fb8","#b45cff"],["#fff0b0","#b97f00","#ffd65c","#8a5c00"],["#ff4a56","#ffc233","#5cffb0","#3b9cff","#b45cff"]][r]);
g.fillStyle="#08030a";g.fillRect(0,0,1080,1350);g.shadowColor=COL[r];g.shadowBlur=r*30;g.fillStyle=frame;g.fillRect(140,90,800,1120);g.shadowBlur=0;g.fillStyle="#12040a";g.fillRect(160,110,760,1080);
const s=Math.min(img.width,img.height);g.drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,160,110,760,760);
g.save();g.beginPath();g.rect(160,110,760,1080);g.clip();
if(r===1){g.strokeStyle="#3b9cff44";g.lineWidth=8;for(let x=-960;x<960;x+=60){g.beginPath();g.moveTo(160+x,1190);g.lineTo(1240+x,110);g.stroke()}}
if(r===2||r===4){g.fillStyle="#fff";for(let i=0;i<70;i++){g.globalAlpha=.3+(i%5)/8;g.fillRect(160+(i*197)%760,110+(i*331)%1080,5,5)}}
if(r===3){g.strokeStyle="#ffc233";g.lineWidth=6;g.strokeRect(180,130,720,1040)}
if(r===4){g.globalAlpha=.3;g.globalCompositeOperation="color-dodge";g.fillStyle=frame;g.fillRect(160,110,760,1080)}
g.restore();g.textAlign="center";g.fillStyle="#fff";g.font="800 88px 'Baloo 2',sans-serif";g.fillText(m[1],540,975,700);
g.fillStyle=COL[r];g.font="700 52px Nunito,sans-serif";g.fillText(R[r],540,1055);g.fillStyle="#fffa";g.font="36px Nunito,sans-serif";g.fillText(G.includes(m)?(m[7]||"Miembro no oficial"):"Team LMC",540,1125);g.fillText("Álbum de creadores de Team LMC",540,1290);
c.toBlob(b=>b?ok(new File([b],`carta-${m[0]}-${r}.png`,{type:"image/png"})):no(),"image/png")};img.src=`../assets/avatars/${m[3]}.png`});
draw()})();
