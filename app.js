const CLAVE="antro-v1",m=document.getElementById("m");
let P={};try{P=JSON.parse(localStorage.getItem(CLAVE))||{}}catch(e){}
const guarda=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(P))}catch(e){alert("Este navegador no permite guardar el avance.")}};
const ACT={def:"📘 Definiciones",rel:"🔗 Relacionar concepto y significado",caso:"🕵️ Determina el caso",vf:"⚡ Minijuego: verdadero o falso",rec:"🧠 Minijuego: di la definición",rep:"📝 Preguntas de repaso"};
const est=id=>{const e=P[id]||(P[id]={});e.a=e.a||{};e.intentos=e.intentos||[];return e};
const mejor=(id,k)=>est(id).a[k]||0;
const hechas=id=>Object.keys(ACT).filter(k=>mejor(id,k)>=70).length;
const aprobado=id=>hechas(id)==Object.keys(ACT).length;
const TIPO={m:"Van de la mano",c:"Se parecen, no son iguales",o:"Opuestos",n:"No confundir"};
const pct=()=>Math.round(100*T.reduce((n,x)=>n+hechas(x.id),0)/(T.length*Object.keys(ACT).length));
const rel=r=>`<div class="k"><b>${r[1]} ↔ ${r[3]}</b><br><span class="tag">${TIPO[r[4]]}</span><br><b>Similitud:</b> ${r[5]}<br><b>Diferencia:</b> ${r[6]}<br>${[...new Set([r[0],r[2]])].map(i=>`<a href="#t/${i}">Ver ${T.find(x=>x.id==i).t}</a>`).join(" · ")}</div>`;
function inicio(){m.innerHTML=`<h1>Antropología Cultural</h1><progress max="100" value="${pct()}"></progress><small>${pct()} % de avance</small>`+[1,2].map(p=>`<h2>${p==1?"Primer":"Segundo"} parcial</h2>`+T.filter(x=>x.p==p).map(x=>`<button class="k" onclick="location.hash='t/${x.id}'">${aprobado(x.id)?"✅":hechas(x.id)||est(x.id).leido?"📖":"○"} ${x.t}<br><small>${hechas(x.id)} de 6 actividades aprobadas</small></button>`).join("")).join("")}
function tema(x){m.innerHTML=`<h1>${x.t}</h1><small>${x.pg}</small>`+(x.e.length?`<h2>Exponentes y autores</h2><div class="k">${x.e.join("<br>")}</div>`:"")+x.s.map(s=>`<details class="k"><summary><b>${s[0]}</b></summary><ul>${s[1].map(v=>`<li>${v}</li>`).join("")}</ul>${s[2]?`<p class="nota">${s[2]}</p>`:""}</details>`).join("")+`<h2>Vínculos, similitudes y diferencias</h2>`+(R.filter(r=>r[0]==x.id||r[2]==x.id).map(rel).join("")||`<p class="mu">Sin vínculos directos.</p>`)+`<button class="k" id="l">${est(x.id).leido?"✔ Leído":"Marcar como leído"}</button><h2>Pruebas y minijuegos</h2><p class="mu">Aprueba cada una con 70 % para completar el bloque.</p>`+Object.entries(ACT).map(([k,n])=>`<button class="k" onclick="location.hash='j/${x.id}/${k}'">${mejor(x.id,k)>=70?"✅":"○"} ${n}<br><small>Mejor: ${mejor(x.id,k)} %</small></button>`).join("");
document.getElementById("l").onclick=e=>{est(x.id).leido=true;guarda();e.target.textContent="✔ Leído"}}
const mezcla=a=>a.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1]);
function fin(x,k,ok,total){const n=Math.floor(100*ok/total),e=est(x.id);e.a[k]=Math.max(e.a[k]||0,n);e.intentos.push([new Date().toLocaleString("es-MX"),n,ACT[k]]);guarda();
m.innerHTML=`<h1>${n} %</h1><p>${ok} de ${total}. ${n>=70?"¡Aprobado!":"Repasa e inténtalo otra vez (mínimo 70 %)."}</p><button class="k" id="r">Repetir</button><a class="k" href="#t/${x.id}">Volver al bloque</a>`;document.getElementById("r").onclick=()=>jugar(x,k)}
function boton(txt,f,donde=m){const b=document.createElement("button");b.className="k";b.innerHTML=txt;b.onclick=f;donde.append(b);return b}
const cab=(x,k,i,n)=>`<a href="#t/${x.id}">← ${x.t}</a><p class="mu">${ACT[k]} · ${i}/${n}</p>`;
// preguntas de opción: [enunciado, opciones, correcta]
function opciones(x,k,qs){let i=0,ok=0;(function paso(){if(i==qs.length)return fin(x,k,ok,qs.length);
const[p,o,c]=qs[i];m.innerHTML=cab(x,k,i+1,qs.length)+`<h2>${p}</h2>`;
const bs=mezcla(o.map((t,j)=>j)).map(j=>{const b=boton(o[j],()=>{bs.forEach(z=>{z.disabled=true;if(z.j==c)z.classList.add("ok")});if(j==c)ok++;else b.classList.add("mal");boton("<b>Siguiente</b>",()=>{i++;paso()})});b.j=j;return b})})()}
// opciones: la correcta más hasta 3 distractores del mismo bloque (o de otros)
function con(correcta,extra){const base=B_[extra].concat(mezcla(Object.values(B).flatMap(v=>v.c.map(p=>p[0]))));const o=[correcta];for(const t of base){if(o.length==4)break;if(!o.includes(t))o.push(t)}return o}
let B_={};
function relacionar(x){const todo=mezcla(B[x.id].c),grupos=[];for(let i=0;i<todo.length;i+=4)grupos.push(todo.slice(i,i+4));
if(grupos.length>1&&grupos.at(-1).length<2)grupos.at(-1).unshift(grupos.at(-2).pop());
let g=0,ok=0;(function paso(){if(g==grupos.length)return fin(x,"rel",ok,todo.length);
const gr=grupos[g];let sel=null,quedan=gr.length;const fallo=new Set();
m.innerHTML=cab(x,"rel",g+1,grupos.length)+`<p>Toca un concepto y después su significado.</p><div class="dos"><div></div><div></div></div>`;
const[iz,de]=m.querySelector(".dos").children;
mezcla(gr).forEach(par=>{const b=boton(par[0],()=>{iz.querySelectorAll(".sel").forEach(z=>z.classList.remove("sel"));b.classList.add("sel");sel={par,b}},iz)});
mezcla(gr).forEach(par=>{const b=boton(par[1],()=>{if(!sel)return;if(sel.par===par){if(!fallo.has(par))ok++;for(const z of[b,sel.b]){z.disabled=true;z.classList.remove("mal","sel");z.classList.add("ok")}sel=null;if(--quedan==0)boton("<b>Siguiente</b>",()=>{g++;paso()})}else{fallo.add(sel.par);b.classList.add("mal");setTimeout(()=>b.classList.remove("mal"),600)}},de)})})()}
function recordar(x){const qs=mezcla(B[x.id].c);let i=0,ok=0;(function paso(){if(i==qs.length)return fin(x,"rec",ok,qs.length);
m.innerHTML=cab(x,"rec",i+1,qs.length)+`<h2>${qs[i][0]}</h2><p>Di la definición en voz alta y luego compárala. Califícate con honestidad.</p>`;
const v=boton("<b>Ver definición</b>",()=>{v.remove();const d=document.createElement("div");d.className="k";d.textContent=qs[i][1];m.append(d);boton("✅ La sabía",()=>{ok++;i++;paso()});boton("❌ Todavía no",()=>{i++;paso()})})})()}
function jugar(x,k){const c=B[x.id].c,nombres=mezcla(c.map(p=>p[0]));B_={n:nombres};
if(k=="def")return opciones(x,k,mezcla(c).map(([t,d])=>[`¿Qué concepto es?<br>«${d}»`,con(t,"n"),0]));
if(k=="caso")return opciones(x,k,mezcla(B[x.id].k).map(([caso,r])=>{B_={n:mezcla(c.map(p=>p[0]))};return[caso,con(r,"n"),0]}));
if(k=="vf"){const falsos=mezcla(c.map((p,i)=>i%2==0));return opciones(x,k,mezcla(c).map(([t,d],i)=>{const v=!falsos[i],otro=mezcla(c.filter(p=>p[0]!=t))[0][1];return[`<b>${t}</b>: ${v?d:otro}`,["Verdadero","Falso"],v?0:1]}))}
if(k=="rel")return relacionar(x);
if(k=="rec")return recordar(x);
opciones(x,k,mezcla(x.q))}
function comparar(f){m.innerHTML=`<h1>Comparar</h1><p class="mu">Comparaciones elaboradas como apoyo de estudio a partir del contenido.</p>`+["",..."mcon"].map(k=>`<a class="tag" href="#rel/${k}">${k?TIPO[k]:"Todos"}</a> `).join("")+R.filter(r=>!f||r[4]==f).map(rel).join("")}
function avance(){m.innerHTML=`<h1>Mi avance</h1><p>${pct()} % de avance. Se guarda solo en este teléfono.</p>`+T.map(x=>{const e=est(x.id);return`<div class="k"><b>${x.t}</b><br><small>${hechas(x.id)}/6 aprobadas · Intentos: ${e.intentos.length}${e.intentos.slice().reverse().map(a=>`<br>${a[0]} — ${a[2]||"Prueba"}: ${a[1]} %`).join("")}</small></div>`}).join("")+`<button class="k" id="b">Borrar avance</button>`;document.getElementById("b").onclick=()=>{if(confirm("¿Borrar todo el avance?")){P={};guarda();avance()}}}
function ruta(){const[a,b]=location.hash.slice(1).split("/"),x=T.find(t=>t.id==b);if(a=="t"&&x)tema(x);else if(a=="j"&&x&&ACT[location.hash.split("/")[2]])jugar(x,location.hash.split("/")[2]);else if(a=="rel")comparar(b);else if(a=="av")avance();else inicio();scrollTo(0,0)}
onhashchange=ruta;ruta();
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
