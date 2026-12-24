/* Sobre LMC (arte compartido) y estallidos de estrellitas */
(()=>{const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
window.lmcArte=()=>`<span class="sb-brillo" aria-hidden="true"></span><span class="sb-chispas" aria-hidden="true"><i>✦</i><i>✦</i><i>★</i><i>✦</i><i>♥</i></span><span class="sb-medalla"><img src="../assets/mascota-lmc.webp?v=2" alt=""></span><h3 class="sb-nombre"><em>Sobre</em>LMC</h3>`;
window.lmcFiesta=(x,y,n=22)=>{if(calm)return;const host=document.querySelector("dialog[open]:not(.wow)")||document.body,col=["#ff2d45","#ffffff","#b3132b","#ff8a94","#4a0a14"];
for(let i=0;i<n;i++){const p=document.createElement("i"),a=i/n*6.283+Math.random()*.5,d=60+Math.random()*130,forma=i%3;p.className="fiesta";p.setAttribute("aria-hidden","true");p.textContent=forma===0?"★":forma===1?"✦":"";
p.style.cssText=`left:${x}px;top:${y}px;color:${col[i%col.length]};${forma===2?`width:9px;height:14px;border-radius:3px;background:${col[i%col.length]}`:`font-size:${14+Math.random()*16}px`}`;host.append(p);
p.animate([{translate:"-50% -50%",scale:.3,opacity:1},{translate:`${Math.cos(a)*d}px ${Math.sin(a)*d-40}px`,scale:1.1,rotate:"200deg",opacity:1,offset:.6},{translate:`${Math.cos(a)*d*1.15}px ${Math.sin(a)*d+60}px`,scale:.7,rotate:"320deg",opacity:0}],{duration:900+Math.random()*350,easing:"cubic-bezier(.2,.7,.4,1)"}).onfinish=()=>p.remove()}};
})();
