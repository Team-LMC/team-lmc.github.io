/* Animaciones al tocar: onda, sobre, cartas, pestañas, ficha y tabla */
(()=>{if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
const Q=s=>document.querySelector(s),out="cubic-bezier(.2,.8,.2,1.2)";
const fx=(cls,css,frames,ms,host=document.body)=>{const n=document.createElement("i");n.className=cls;n.style.cssText=css;host.append(n);n.animate(frames,{duration:ms,easing:"ease-out"}).onfinish=()=>n.remove()};
document.addEventListener("click",e=>{const t=e.target.closest("button,.card,.btn,summary,.dots span");if(!t||t.disabled)return;
/* dentro de un diálogo la onda se dibuja en el diálogo para verse encima */
if(e.clientX)fx("onda",`left:${e.clientX}px;top:${e.clientY}px`,[{scale:.4,opacity:1},{scale:5,opacity:0}],500,t.closest("dialog")||document.body);
if(t.matches(".card"))t.animate([{scale:1},{scale:1.08},{scale:1}],{duration:320,easing:out});
if(t.matches(".pack,#open")){const p=Q("#stage .pack");p?.animate([0,-7,7,-5,5,0].map(r=>({rotate:r+"deg"})),{duration:450})}
if(t.matches(".tabs button"))Q("#"+t.dataset.t)?.animate([{opacity:0,translate:"0 24px"},{opacity:1,translate:"0 0"}],{duration:380,easing:out})},true);
/* la ficha entra girando */
const dl=Q("#dlg");let abierta="";new MutationObserver(()=>{const c=dl.querySelector(":scope>.card");if(!c){abierta="";return}const k=c.textContent+c.className;if(k===abierta)return;abierta=k;
c.animate([{rotate:"y 90deg",scale:.8},{rotate:"y 0deg",scale:1}],{duration:480,easing:out});
dl.querySelectorAll(".fi>*,.fi-k").forEach((n,i)=>n.animate([{opacity:0,translate:"0 14px"},{opacity:1,translate:"0 0"}],{duration:300,delay:120+i*45,fill:"backwards"}))}).observe(dl,{childList:true});
/* destello de color al revelar */
new MutationObserver(ms=>ms.forEach(({target:t})=>{const r=t.classList.contains("flip")&&t.className.match(/\br([1-4])\b/)?.[1];if(r)fx("destello",`--c:${COL[r]}`,[{opacity:0},{opacity:.12*r},{opacity:0}],600)})).observe(Q("#stage"),{subtree:true,attributeFilter:["class"]});
new MutationObserver(()=>document.querySelectorAll("#top tr").forEach((r,i)=>r.animate([{opacity:0,translate:"20px 0"},{opacity:1,translate:"0 0"}],{duration:350,delay:Math.min(i,10)*50,fill:"backwards"}))).observe(Q("#top"),{childList:true})})();
