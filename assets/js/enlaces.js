/* Convierte menciones de LMC Studios, Team LMC y sus miembros en enlaces */
(()=>{const eq=n=>"/equipo/"+n+"/";
const L=[["(?:Team )?LMC Studios(?: ?™)?","https://lmcstudios.art/"],["Team LMC(?: ?™)?","https://team-lmc.github.io/"],
["Zansumi",eq("zansumi")],["TheAndreusPR",eq("theandreuspr")],["zFRIXZ",eq("zfrixz")],["Spritii",eq("spritii")],["Tronx(?:_346)?",eq("tronx346")],["Oshawott(?:0m)?",eq("oshawott0m")]];
/* sin letras, números, @, puntos ni barras pegados: así no toca usuarios, correos ni direcciones */
const re=new RegExp("(?<![\\p{L}\\p{N}_@./-])(?:"+L.map(x=>"("+x[0]+")").join("|")+")(?![\\p{L}\\p{N}_@/-]|\\.[\\p{L}\\p{N}])","giu");
const NO="a,button,script,style,textarea,select,option,input,label,summary,nav,h1,svg,code,table,.card,.lmc-no-enlace,[contenteditable]";
function texto(t){const p=t.parentElement;if(!p||document.documentElement.lang==="en"||p.closest(NO))return;const s=t.nodeValue,f=document.createDocumentFragment();let i=0,hay=false;
for(const m of s.matchAll(re)){const url=L[m.slice(1).findIndex(Boolean)][1];if(url===location.pathname)continue;
const a=document.createElement("a");a.href=url;a.textContent=m[0];a.className="lmc-enlace";if(url[0]!=="/"&&!url.includes(location.host)){a.target="_blank";a.rel="noopener"}
f.append(s.slice(i,m.index),a);i=m.index+m[0].length;hay=true}
if(hay){f.append(s.slice(i));t.replaceWith(f)}}
function recorre(n){if(n.nodeType===3)return texto(n);if(n.nodeType!==1||n.closest(NO))return;const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT),a=[];while(w.nextNode())a.push(w.currentNode);a.forEach(texto)}
const e=document.createElement("style");e.textContent=".lmc-enlace{color:inherit;text-decoration:underline;text-underline-offset:3px;margin:0!important}.lmc-enlace:hover{color:#ff4a56}";document.head.append(e);
recorre(document.body);
/* al traducir se quitan los enlaces para que el texto quede entero; al volver a español se ponen */
document.addEventListener("lmcidioma",()=>{if(document.documentElement.lang==="en")document.querySelectorAll("a.lmc-enlace").forEach(a=>{const p=a.parentNode;a.replaceWith(a.textContent);p.normalize()});else setTimeout(()=>recorre(document.body))});
new MutationObserver(c=>c.forEach(r=>{if(r.type==="characterData"){if(r.target.isConnected)texto(r.target)}else r.addedNodes.forEach(n=>{if(n.isConnected)recorre(n)})})).observe(document.body,{childList:true,subtree:true,characterData:true})})();
