let q={},f='Todas',n=0,para='';try{q=JSON.parse(localStorage.getItem('fs-pedido'))||{}}catch(e){}
const h=location.hash.slice(1);if(P.some(p=>p.i===h)){q[h]=(q[h]||0)+1;n=1;history.replaceState(null,'',location.pathname)}
const lista=()=>P.flatMap(p=>Array(q[p.i]||0).fill(p));
const hoy=new Date().toLocaleDateString('en-CA',{timeZone:'America/Lima'});$('#dia').min=hoy;$('#dia').value=hoy;
function horas(){const ini=$('#loc').value,o=[];for(let m=1080;m<=1350;m+=30){const t=`${m/60|0}:${m%60?'30':'00'}`;if(t>=ini)o.push(`<option>${(m/60|0)-12}:${m%60?'30':'00'} p. m.</option>`)}$('#hora').innerHTML=o.join('')}
const IDEA={'Para mí':'Con 3 donas ya armas tu primera caja.','Para compartir':'Una caja de 6 surtida nunca falla.','Para regalar':'Prueba con premium; luego podrás dejar una dedicatoria.','Para un evento':'Suma todas las que quieras; armamos las cajas por ti.'};
function grid(){tabs(f);$('#grid').innerHTML=P.filter(p=>f==='Todas'||p.c===f).map(p=>ficha(p,`<div class="cant"><button data-m="${p.i}" aria-label="Quitar ${p.n}">−</button><b id="q-${p.i}">${q[p.i]||0}</b><button data-a="${p.i}" aria-label="Agregar ${p.n}">+</button></div>`)).join('')}
function cajas(l){const c=[];for(let k=0;k<l.length;k+=6){const g=l.slice(k,k+6);c.push({g,t:g.length>3?6:3})}return c}
function pinta(){const l=lista(),cs=cajas(l),dia=$('#dia').value;
P.forEach(p=>{const e=$('#q-'+p.i);if(e)e.textContent=q[p.i]||0});
const total=S(l.reduce((t,p)=>t+pr(p),0));
$('#cuenta').textContent=`${l.length} ${l.length===1?'dona':'donas'} · ${total}`;
$('#cajas').innerHTML=cs.map((c,k)=>`<div class="caja"><b>Caja ${k+1}, de ${c.t}</b><div>${Array.from({length:c.t},(_,j)=>c.g[j]?`<img src="img/${c.g[j].i}.webp" alt="${c.g[j].n}">`:'<i></i>').join('')}</div></div>`).join('');
const u=cs[cs.length-1],libre=u?u.t-u.g.length:0;$('#ayuda').textContent=libre?`En tu última caja caben ${libre} más.`:'Tus cajas quedaron completas.';
const falta=n>=1&&l.length<3?`Te faltan ${3-l.length} para el mínimo de 3.`:n>=3&&(!dia||dia<hoy||new Date(dia+'T12:00').getDay()===0||!$('#hora').value)?'Elige un día de lunes a sábado, de hoy en adelante.':n>=4&&!$('#nom').value.trim()?'Escribe tu nombre para continuar.':'';
$('#falta').textContent=falta;$('#sig').disabled=!!falta;$('#env').disabled=!!falta;
$('#res').textContent=`Hola Donuts FS 🍩, quiero pedir:\n${cs.map((c,k)=>`Caja ${k+1} (de ${c.t}): ${[...new Set(c.g)].map(p=>`${c.g.filter(x=>x===p).length} ${p.n}`).join(', ')}`).join('\n')}\nTotal: ${total}\nRecojo: ${$('#loc').selectedOptions[0].text}, ${dia.split('-').reverse().join('/')} a las ${$('#hora').value}\nNombre: ${$('#nom').value}${para?'\nOcasión: '+para:''}\nNota: ${$('#nota').value||'-'}`;
try{localStorage.setItem('fs-pedido',JSON.stringify(q))}catch(e){}}
function ir(k){n=k;document.querySelectorAll('.paso').forEach(e=>e.hidden=+e.dataset.n!==n);
$('#ruta').innerHTML=['Inicio','Sabores','Cajas','Recojo','Datos','Enviar'].map((t,i)=>`<span class="${i<=n?'on':''}"><i>${i<n?'✓':i+1}</i>${t}</span>`).join('');$('#ruta').style.setProperty('--av',n*18.4+'%');
$('#atras').style.visibility=n?'visible':'hidden';$('#sig').style.display=n?'':'none';$('#sig').textContent=n===2?'Eso es todo':n===5?'Enviar por WhatsApp':'Continuar';$('#idea').textContent=(IDEA[para]||'Mínimo 3, sin máximo.')+' Usa + y −.';pinta();scrollTo({top:0})}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const{a,m,c,go}=b.dataset;
if(a)q[a]=(q[a]||0)+1;if(m&&q[m])q[m]--;if(c){f=c;grid()}
if(b.id==='azar')for(let k=0;k<3;k++){const p=P[Math.random()*P.length|0];q[p.i]=(q[p.i]||0)+1}
if(b.id==='vaciar')q={};if(b.dataset.lista)b.dataset.lista.split(',').forEach(i=>q[i]=(q[i]||0)+1);if(b.id==='otra')q={...ultimo};if(b.id==='env'){const u=wa($('#res').textContent),w=window.open(u,'_blank');try{localStorage.setItem('fs-ultimo',JSON.stringify(q))}catch(e){}q={};try{localStorage.removeItem('fs-pedido')}catch(e){}
if(!w){location.href=u;ir(0);return}
document.querySelector('main').innerHTML=`<section style="text-align:center"><div class="w"><img src="img/logo.png" alt="" style="width:170px;margin:auto"><h2>¡Gracias! Ya casi vuela</h2><p>Envía el mensaje en WhatsApp para confirmar tu pedido. Te llevamos al inicio.</p><div class="mas"><a class="btn l" href="${u}" target="_blank" rel="noopener">Abrir WhatsApp otra vez</a> <a class="btn" href="index.html">Ir al inicio</a></div></div></section>`;$('.barra').remove();setTimeout(()=>location.replace('index.html'),6000);return}
if(b.dataset.para){para=b.dataset.para;return ir(1)}
if(go)return ir(+go);if(b.id==='sig'){if(n===5)return $('#env').click();return ir(n+1)}if(b.id==='atras')return ir(n-1);pinta()});
document.addEventListener('input',e=>{if(e.target.id==='loc')horas();pinta()});
let ultimo;try{ultimo=JSON.parse(localStorage.getItem('fs-ultimo'))}catch(e){}if(ultimo)$('#otra').hidden=false;
horas();grid();ir(n);
