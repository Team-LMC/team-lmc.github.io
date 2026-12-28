/* Buscador del sitio con preguntas rápidas. Para agregar una: [pregunta, respuesta, enlace, palabras extra] */
(()=>{const D=[
["¿Cómo entro a Team LMC?","Revisa los requisitos y manda tu solicitud.","/unirse/","unirse ingresar solicitud postular"],
["¿Qué es Team LMC?","Un equipo de creadores de contenido en crecimiento que se apoyan entre sí.","/#about","quienes somos about"],
["¿Cuándo nació el team?","En septiembre de 2024, con 3 integrantes y la meta de jugar Premier de Valorant.","/#historia","historia valorant origen"],
["¿Quiénes están en el equipo?","Zansumi, TheAndreusPR, zFRIXZ, Spritii y Tronx_346.","/equipo/","miembros integrantes zansumi andreus zfrixz spritii tronx"],
["¿Quién es el más nuevo?","Tronx_346, que llegó en octubre de 2026.","/equipo/tronx346/","reciente tronx"],
["¿Cómo consigo cartas?","Tienes de 4 a 7 sobres gratis cada día en el álbum.","/cartas/","album sobres coleccion"],
["¿Cómo gano sobres extra?","Junta puntos en los minijuegos: 1 sobre por 60, 2 por 110 o 3 por 150. Máximo 6 al día.","/juegos/","puntos snake trivia stick hero minijuegos canje"],
["¿Con quién colabora el team?","Con P.A.C.T.O a Muerte en las cartas y con HERXE en el diseño web.","/cartas/","pacto herxe colaboracion"],
["¿Quién diseñó la web?","Es una colaboración Team LMC x HERXE.","https://herxe-co.github.io","herxe creditos diseño"],
["¿Quieres patrocinar al team?","Aquí está la información para marcas.","/patrocinadores/","patrocinio marca sponsor"],
["¿Qué hacen con mis datos?","Está explicado en el aviso de privacidad.","/privacidad/","privacidad cookies datos"],
["¿Cómo los contacto?","Escribe a teamlmc.business.grup@gmail.com.","mailto:teamlmc.business.grup@gmail.com","correo contacto email"]];
const norm=t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""),el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x)n.textContent=x;return n};
const css=el("style");css.textContent=`.bq-b{min-width:0;margin:0 8px;padding:9px 16px;text-align:left;border:1px solid #ffffff40;border-radius:6px;background:#ffffff12;color:#ffffffc8;font:600 .95rem Figtree,system-ui,sans-serif;cursor:text}
.bq{margin:8vh auto auto;width:min(94vw,560px);max-height:80vh;padding:16px;border:1px solid #262123;border-top:3px solid #b51624;border-radius:8px;background:#0e0b0c;color:#f1ede7;font-family:Figtree,system-ui,sans-serif}.bq::backdrop{background:#000c}
.bq input{width:100%;box-sizing:border-box;padding:12px;border:1px solid #3a3335;border-radius:6px;background:#070607;color:#fff;font:inherit}
.bq a{display:block;padding:11px 4px;border-bottom:1px solid #ffffff14;color:inherit;text-decoration:none}.bq a:hover,.bq a:focus-visible{background:#ffffff0d}.bq small{display:block;opacity:.7}`;
const b=el("button","bq-b","Buscar en Team LMC"),d=el("dialog","bq"),i=el("input"),l=el("div");b.type="button";i.type="search";i.placeholder="Busca o elige una pregunta";i.setAttribute("aria-label","Buscar en la web");d.append(i,l);
const pinta=()=>{const q=norm(i.value).split(/\s+/).filter(Boolean),r=D.filter(x=>{const t=norm(x[0]+" "+x[1]+" "+x[3]);return q.every(w=>t.includes(w))});l.replaceChildren(...r.map(([p,a,u])=>{const n=el("a",null,p);n.href=u;n.append(el("small",null,a));n.onclick=()=>d.close();return n}));if(!r.length)l.append(el("p",null,"Sin resultados. Prueba con «cartas», «unirse» o «equipo»."))};
const abre=()=>{i.value="";pinta();d.showModal();i.focus()};
b.onclick=abre;i.oninput=pinta;i.onkeydown=e=>{if(e.key==="Enter")l.querySelector("a")?.click()};d.onclick=e=>{if(e.target===d)d.close()};
addEventListener("keydown",e=>{if(e.key==="/"&&!d.open&&!e.target.closest("input,textarea,select,[contenteditable]")&&!document.querySelector("dialog[open]")){e.preventDefault();abre()}});
document.head.append(css);const h=document.querySelector("header .wrap")||document.querySelector("header");h?h.insertBefore(b,h.lastElementChild):document.body.prepend(b);document.body.append(d)})();
