/* El sobre del álbum: sigue el puntero y estalla al abrirse */
(()=>{if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
const s=document.getElementById("stage");
s.addEventListener("pointermove",e=>{const p=s.querySelector(".lmc-sobre:not(.tear)");if(!p||e.pointerType!=="mouse")return;const r=p.getBoundingClientRect(),x=(e.clientX-r.x)/r.width-.5,y=(e.clientY-r.y)/r.height-.5,c=v=>Math.max(-.6,Math.min(.6,v));p.style.setProperty("--ry",c(x)*22+"deg");p.style.setProperty("--rx",c(y)*-16+"deg")});
s.addEventListener("pointerleave",()=>{const p=s.querySelector(".lmc-sobre");if(p){p.style.setProperty("--rx","0deg");p.style.setProperty("--ry","0deg")}});
new MutationObserver(()=>{const p=s.querySelector(".lmc-sobre.tear:not([data-fiesta])");if(!p)return;p.dataset.fiesta=1;const r=p.getBoundingClientRect();lmcFiesta(r.x+r.width/2,r.y+r.height*.22,34)}).observe(s,{subtree:true,attributeFilter:["class"]});
})();
