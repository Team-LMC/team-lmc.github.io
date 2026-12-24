/* Guía de primera vez, animación legendaria y reverso con el team */
(()=>{const seen=k=>{try{return localStorage.getItem(k)}catch(e){return null}},mark=k=>{try{localStorage.setItem(k,"1")}catch(e){}};
const box=$("guest"),watch=()=>{const d=document.querySelector('dialog.fbd[aria-label="Iniciar sesión"]');if(d&&!d.contains(box)){d.append(box);$("gplay").addEventListener("click",()=>{if($("gname").value.trim().length>=2){d.close();$("prof").click()}})}};
new MutationObserver(watch).observe(document.body,{childList:true});watch();
const guide=()=>{const p=$("stage").querySelector(".pack");if(p&&!seen("lmc-tuto"))p.classList.add("nuevo")};
new MutationObserver(guide).observe($("stage"),{childList:true});guide();
new MutationObserver(ms=>ms.forEach(({target:t,type})=>{if(type==="childList"){if(t===$("stage")&&t.querySelector(".card.back")&&!seen("lmc-tuto")){say("Toca cada carta para voltearla. Vuelve a tocarla y pulsa «Dar la vuelta» para ver su team.");mark("lmc-tuto")}return}
const r=(t.className.match(/\br([3-6])\b/)||[])[1];if(!r||!t.classList.contains("flip")||t.dataset.wow)return;t.dataset.wow=1;
const d=document.createElement("dialog");d.className="wow";d.style.setProperty("--c",COL[r]);d.innerHTML=`<b>¡${R[r]}!</b>`;d.onclick=()=>d.close();d.onclose=()=>d.remove();document.body.append(d);d.showModal();setTimeout(()=>d.open&&d.close(),2200)})).observe($("stage"),{subtree:true,childList:true,attributes:true,attributeFilter:["class"]});
const LOGOS={"Team LMC":LOGO,"El Sindicato":"../assets/teams/sindicato.png","La Corporación":"../assets/teams/corporacion.png","P.A.C.T.O a Muerte":"../assets/avatars/guests/pacto.png"};
const base=show;show=function(m,r){base(m,r);if(r<0)return;const dl=$("dlg"),card=dl.querySelector(".card");if(!card)return;
const team=M.includes(m)?"Team LMC":m[7]||"Desconocido",btn=document.createElement("button");btn.textContent="Dar la vuelta";let front=null;
btn.onclick=()=>{const face=card.firstElementChild;if(front){face.replaceWith(front);front=null}else{front=face;const b=document.createElement("div");b.className="reverso";const logo=LOGOS[team]?`<img src="${LOGOS[team]}" alt="" onerror="this.remove()">`:"";b.innerHTML=`${logo&&m[8]?`<a class="rv-team" href="${m[8]}" target="_blank" rel="noopener" aria-label="Abrir la página de ${team}">${logo}</a>`:logo}<span>Team</span><h3>${team}</h3>`;face.replaceWith(b)}card.classList.remove("flip");void card.offsetWidth;card.classList.add("flip")};
card.after(btn)}})();
