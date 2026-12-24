/* Coreografía de la sección de cartas (no toca el efecto de las cartas) */
(()=>{if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
const id=i=>document.getElementById(i),muelle="cubic-bezier(.2,1.45,.35,1)";
/* el abanico se reparte desde un mazo */
const fan=[...document.querySelectorAll(".abanico img")];
fan.forEach((c,i)=>c.animate([{translate:`${fan[2].offsetLeft-c.offsetLeft}px 46px`,rotate:"0deg",scale:".85",offset:0}],{duration:750,delay:250+Math.abs(2-i)*90,easing:muelle,fill:"backwards"}));
/* el sobre se rasga: la tapa sale volando y el resto cae */
new MutationObserver(()=>{const p=id("stage").querySelector(".pack.tear:not([data-roto])");if(!p)return;p.dataset.roto=1;
const corte="0 21%,12% 18%,25% 23%,38% 17%,50% 22%,63% 18%,76% 24%,88% 19%,100% 22%",tapa=p.cloneNode(true);
tapa.style.cssText=`position:absolute;left:${p.offsetLeft}px;top:${p.offsetTop}px;margin:0;clip-path:polygon(0 0,100% 0,${corte.split(",").reverse()})`;
p.style.clipPath=`polygon(${corte},100% 100%,0 100%)`;p.after(tapa);
tapa.animate([{},{translate:"18px -26px",rotate:"7deg",offset:.25},{translate:"190px -150px",rotate:"48deg",opacity:0}],{duration:490,easing:"ease-in",fill:"forwards"});
p.animate([{},{scale:"1.07 .93",offset:.2},{scale:".96 1.05",offset:.4},{translate:"0 150px",opacity:0}],{duration:490,easing:"ease-in",fill:"forwards"})}).observe(id("stage"),{subtree:true,attributeFilter:["class"]});
/* la colección se reparte carta a carta */
document.querySelector('[data-t="p-col"]').addEventListener("click",()=>requestAnimationFrame(()=>{const cs=[...id("album").querySelectorAll(".card")];if(!cs.length)return;const o=cs[0].getBoundingClientRect();
cs.forEach((c,i)=>{const r=c.getBoundingClientRect();c.animate([{translate:`${o.x-r.x}px ${o.y-r.y}px`,rotate:`${i%2?6:-6}deg`,opacity:0},{opacity:1,offset:.2},{translate:"0 0",rotate:"0deg",opacity:getComputedStyle(c).opacity}],{duration:520,delay:Math.min(i,14)*45,easing:"cubic-bezier(.2,1.2,.35,1)",fill:"backwards"})})}))})();
