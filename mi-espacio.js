/* Mi espacio de Sueleando: perfil y herramientas.
   Hoy no hay servidor: el perfil se guarda solo en este navegador (localStorage).
   Cuando haya servidor, basta con cambiar «Almacen» por llamadas a la API;
   el resto de la página no necesita cambios. */
(function(){
'use strict';
const CLAVE='sueleando:perfil:v1';
const Almacen={
  leer(){try{return JSON.parse(localStorage.getItem(CLAVE))||null}catch(e){return null}},
  guardar(d){try{localStorage.setItem(CLAVE,JSON.stringify(d));return true}catch(e){return false}},
  borrar(){try{localStorage.removeItem(CLAVE)}catch(e){}}
};
/* Favoritos: clave aparte para que guardar el perfil no los pise. */
const CLAVE_FAV='sueleando:favoritos:v1';
const Favoritos={
  leer(){try{const d=JSON.parse(localStorage.getItem(CLAVE_FAV));return d&&Array.isArray(d.zapatillas)?{zapatillas:d.zapatillas,marcas:Array.isArray(d.marcas)?d.marcas:[]}:{zapatillas:[],marcas:[]}}catch(e){return{zapatillas:[],marcas:[]}}},
  guardar(d){try{localStorage.setItem(CLAVE_FAV,JSON.stringify(d));return true}catch(e){return false}},
  borrar(){try{localStorage.removeItem(CLAVE_FAV)}catch(e){}},
  tiene(id){return this.leer().zapatillas.some(z=>z.id===id)},
  alternar(id){const d=this.leer(),i=d.zapatillas.findIndex(z=>z.id===id);if(i>=0)d.zapatillas.splice(i,1);else d.zapatillas.push({id,fecha:new Date().toISOString().slice(0,10)});this.guardar(d);return i<0}
};
/* Catálogo de la web (data.js y fichas-auto.js). */
const catalogo=()=>{try{return[...shoes,...older]}catch(e){return[]}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>{const n=parseFloat(String(v).replace(',','.'));return isFinite(n)?n:null};
const fmt=(n,d=0)=>n==null?'—':n.toFixed(d).replace('.',',');

/* ---------- herramientas ---------- */
const HERRAMIENTAS=[
  {id:'carga',para:'corredor',nombre:'Calculadora de carga',precio:'Gratis',estado:'Disponible',
   desc:'Planifica tus semanas y mira cómo evolucionan tu forma física, tu fatiga y tu frescura. También lee el archivo de sesiones que exportas de TrainingPeaks.'},
  {id:'muelle',para:'corredor',nombre:'Analizador del muelle',precio:'Gratis',estado:'Próximamente',
   desc:'Arrastra el archivo de una carrera tuya y calcula tu stiffness (rigidez) con el mismo método que la guía «El muelle de la carrera».'},
  {id:'sesiones',para:'entrenador',nombre:'Sesiones estructuradas para TrainingPeaks',precio:'De pago',estado:'Próximamente',
   desc:'Sesiones de Sueleando listas para importar en TrainingPeaks, que se ajustan a los umbrales de cada corredor y pasan al reloj.'}
];

/* ---------- zonas (mismas 5 zonas por % de FC máxima que la guía de frecuencia cardíaca) ---------- */
const ZONAS=[
  {z:1,n:'Zona 1 · muy suave',p:[.50,.60],IF:.55},
  {z:2,n:'Zona 2 · suave',p:[.60,.70],IF:.70},
  {z:3,n:'Zona 3 · moderada',p:[.70,.80],IF:.82},
  {z:4,n:'Zona 4 · exigente',p:[.80,.90],IF:.92},
  {z:5,n:'Zona 5 · al límite',p:[.90,1],IF:1.05}
];
const tssHora=z=>Math.round(ZONAS[z-1].IF**2*100);   /* carga por hora: duración × intensidad² */

function perfilVacio(){return{rol:'corredor',nombre:'',fcMax:'',fcUmbral:'',ritmoUmbral:'',peso:'',altura:'',ctl:'',club:'',usaTP:false,creado:new Date().toISOString().slice(0,10)}}

/* ---------- vistas ---------- */
function cabecera(){
  return `<header class="compact-heading"><p class="kicker">Mi espacio</p><h1>Tu perfil y tus herramientas</h1>
  <p class="compact-intro">Crea tu perfil de corredor o de entrenador y usa las herramientas de Sueleando. Por ahora tu perfil se guarda solo en este navegador: no llega a Sueleando ni a nadie.</p></header>`;
}
function aviso(){
  return `<p class="me-note"><b>Tus datos se quedan en este dispositivo.</b> Sueleando todavía no tiene cuentas. Si cambias de navegador o borras sus datos, el perfil desaparece. Más adelante podrás pasarlo a una cuenta para usarlo en todos tus dispositivos.</p>`;
}
function tarjetas(p){
  const rol=p?p.rol:null;
  return `<section class="me-tools" aria-labelledby="me-tools-t"><h2 id="me-tools-t">Herramientas</h2><div class="me-grid">${HERRAMIENTAS.map(h=>{
    const disp=h.estado==='Disponible',paraRol=!rol||rol===h.para||(rol==='entrenador'&&h.para==='corredor');
    return `<article class="panel me-tool${paraRol?'':' me-dim'}"><div class="me-tags"><span class="tag ${h.precio==='Gratis'?'me-free':'me-paid'}">${h.precio}</span><span class="tag${disp?'':' estimate'}">${h.estado}</span><span class="tag">Para ${h.para==='corredor'?'corredores':'entrenadores'}</span></div>
    <h3>${h.nombre}</h3><p>${h.desc}</p>${disp?`<a class="button primary" href="#mi-espacio/${h.id}">Abrir</a>`:`<span class="me-soon">${h.precio==='De pago'?'Se activará cuando haya cuentas y pagos en Sueleando.':'En preparación.'}</span>`}</article>`}).join('')}</div></section>`;
}
function formPerfil(p){
  const v=p||perfilVacio(),c=v.rol==='corredor';
  const campo=(id,label,val,extra='',ayuda='')=>`<label class="me-field"><span class="input-label">${label}</span><input class="input" id="me-${id}" name="${id}" value="${esc(val)}" ${extra}${ayuda?` aria-describedby="me-h-${id}"`:''}>${ayuda?`<span class="me-help" id="me-h-${id}">${ayuda}</span>`:''}</label>`;
  return `<section class="panel me-profile" aria-labelledby="me-prof-t"><h2 id="me-prof-t">${p?'Tu perfil':'Crea tu perfil'}</h2>
  <form id="me-form" novalidate>
    <fieldset class="me-roles"><legend class="input-label">Soy</legend>
      <div class="chips"><button type="button" class="chip" data-rol="corredor" aria-pressed="${c}">Corredor</button><button type="button" class="chip" data-rol="entrenador" aria-pressed="${!c}">Entrenador</button></div>
    </fieldset>
    <div class="me-fields">
      ${campo('nombre','Nombre o apodo (opcional)',v.nombre,'autocomplete="nickname" maxlength="40"')}
      <div class="me-runner"${c?'':' hidden'}>
        ${campo('fcMax','FC máxima (ppm)',v.fcMax,'inputmode="numeric" placeholder="por ejemplo 188"','Sirve para calcular tus 5 zonas. Usa la más alta que hayas visto en tu reloj en un esfuerzo a tope; las fórmulas por edad son solo una aproximación.')}
        ${campo('fcUmbral','FC de umbral (ppm)',v.fcUmbral,'inputmode="numeric" placeholder="opcional"','La FC media de los últimos 20 minutos de 30 minutos corriendo solo y a tope.')}
        ${campo('ritmoUmbral','Ritmo de umbral (min/km)',v.ritmoUmbral,'placeholder="por ejemplo 4:45"','El ritmo que aguantarías unos 60 minutos. Tu ritmo en una carrera de 10 km es una buena estimación.')}
        ${campo('peso','Peso (kg)',v.peso,'inputmode="decimal" placeholder="opcional"','Lo usará el Analizador del muelle.')}
        ${campo('altura','Altura (cm)',v.altura,'inputmode="numeric" placeholder="opcional"','Lo usará el Analizador del muelle para estimar la longitud de tu pierna.')}
        ${campo('ctl','Forma física actual (CTL), si la conoces',v.ctl,'inputmode="numeric" placeholder="opcional"','En TrainingPeaks es el valor «Fitness (CTL)» de tu gráfico de rendimiento. La calculadora de carga parte de aquí.')}
      </div>
      <div class="me-coach"${c?' hidden':''}>
        ${campo('club','Club o grupo (opcional)',v.club,'maxlength="60"')}
        <label class="me-check"><input type="checkbox" id="me-usaTP" ${v.usaTP?'checked':''}> Trabajo con TrainingPeaks</label><span class="me-help">Así te mostraremos primero las herramientas pensadas para TrainingPeaks.</span>
      </div>
    </div>
    <div class="actions"><button class="button primary" type="submit">${p?'Guardar cambios':'Crear perfil'}</button>${p?'<button class="button" type="button" id="me-del">Borrar mis datos de este dispositivo</button>':''}<span class="me-status" id="me-status" role="status"></span></div>
  </form>${zonasPerfil(v)}</section>`;
}
function zonasPerfil(v){
  const fc=num(v.fcMax);if(v.rol!=='corredor'||!fc)return'';
  return `<details class="accordion me-zones"><summary>Tus 5 zonas por FC máxima (${fmt(fc)} ppm)</summary><ul>${ZONAS.map(z=>`<li><b>${z.n}:</b> ${Math.round(fc*z.p[0])}–${Math.round(fc*z.p[1])} ppm</li>`).join('')}</ul>
  <p class="small">Mismo criterio que los relojes por defecto. Explicación en la <a class="text-link" href="zonas-fc.html">guía de zonas de frecuencia cardíaca</a>.</p></details>`;
}
function comoFunciona(p){
  return `<details class="accordion me-how"${p?'':' open'}><summary>Cómo funciona Mi espacio</summary><ol>
  <li><b>Crea tu perfil.</b> Elige si eres corredor o entrenador y rellena lo que sepas: todo es opcional y lo puedes cambiar cuando quieras.</li>
  <li><b>Abre una herramienta.</b> Las herramientas gratuitas usan los datos de tu perfil para no pedírtelos cada vez; las de pago se activarán cuando Sueleando tenga cuentas.</li>
  <li><b>Tus datos son tuyos.</b> Se guardan en este navegador y los borras con el botón «Borrar mis datos de este dispositivo».</li></ol></details>`;
}
function resumen(){
  const p=Almacen.leer();
  return `<div class="wrap me">${cabecera()}${aviso()}${comoFunciona(p)}<div class="me-layout">${formPerfil(p)}${tarjetas(p)}</div>${favoritas()}${copia()}</div>`;
}
/* ---------- favoritas ---------- */
const AVISO_NEUTRAL='<p class="me-note me-neutral"><b>Sueleando no recomienda zapatillas.</b> Esta lista es solo tuya: la haces tú y la ordenas tú, por fecha o por marca. Sueleando no destaca ni ordena modelos por ningún otro criterio, tampoco por ventas ni comisiones.</p>';
function favoritas(orden){
  const f=Favoritos.leer(),cat=catalogo(),porId=new Map(cat.map(z=>[z.id,z]));
  const marcas=[...new Set(cat.map(z=>z.brand))].sort((a,b)=>a.localeCompare(b,'es'));
  const lista=f.zapatillas.map(x=>({...x,z:porId.get(x.id)})).filter(x=>x.z);
  orden=orden||'fecha';
  lista.sort(orden==='marca'?(a,b)=>a.z.brand.localeCompare(b.z.brand,'es')||a.z.name.localeCompare(b.z.name,'es'):(a,b)=>b.fecha.localeCompare(a.fecha));
  const fechaTxt=d=>d.split('-').reverse().join('-');
  return `<section class="panel me-favs" aria-labelledby="me-favs-t" data-orden="${orden}"><h2 id="me-favs-t">Tus marcas y zapatillas favoritas</h2>${AVISO_NEUTRAL}
  <fieldset class="me-marcas"><legend class="input-label">Tus marcas</legend><p class="me-help">Pulsa las marcas que te interesan. Novedades te mostrará aparte lo nuevo de estas marcas.</p>
  <div class="chips">${marcas.map(m=>`<button type="button" class="chip" data-marca="${esc(m)}" aria-pressed="${f.marcas.includes(m)}">${esc(m)}</button>`).join('')}</div></fieldset>
  <h3 class="me-favs-sub">Zapatillas guardadas <span class="me-count">(${lista.length})</span></h3>
  ${lista.length?`<div class="chips me-orden" role="group" aria-label="Ordenar"><button type="button" class="chip" data-orden="fecha" aria-pressed="${orden==='fecha'}">Por fecha</button><button type="button" class="chip" data-orden="marca" aria-pressed="${orden==='marca'}">Por marca</button></div>
  <ul class="me-favlist">${lista.map(x=>`<li><a href="#ficha/${esc(x.z.id)}"><span class="me-fav-brand">${esc(x.z.brand)}</span> ${esc(x.z.name)}</a><span class="me-fav-date">Guardada el ${fechaTxt(x.fecha)}</span><button type="button" class="button me-fav-del" data-quitar="${esc(x.z.id)}" aria-label="Quitar ${esc(x.z.brand+' '+x.z.name)} de tus favoritas">Quitar</button></li>`).join('')}</ul>`
  :`<p class="me-empty">Todavía no has guardado ninguna. Abre cualquier ficha de la <a href="#modelos">biblioteca de modelos</a> y pulsa <b>☆ Guardar</b>.</p>`}
  </section>`;
}
function montarFavoritas(root){
  const sec=root.querySelector('.me-favs');if(!sec)return;
  sec.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.marca){const f=Favoritos.leer(),m=b.dataset.marca,i=f.marcas.indexOf(m);if(i>=0)f.marcas.splice(i,1);else f.marcas.push(m);Favoritos.guardar(f);b.setAttribute('aria-pressed',i<0);return}
    if(b.dataset.orden){redibujar(b.dataset.orden);return}
    if(b.dataset.quitar){Favoritos.alternar(b.dataset.quitar);redibujar(sec.dataset.orden,true)}
  });
  function redibujar(orden,foco){
    const nuevo=document.createElement('div');nuevo.innerHTML=favoritas(orden);
    const s2=nuevo.firstElementChild;sec.replaceWith(s2);montarFavoritas(root);
    if(foco){let t=s2.querySelector('.me-fav-del');if(!t){t=s2.querySelector('#me-favs-t');t.tabIndex=-1}t.focus()}
  }
}
/* ---------- copia de seguridad ----------
   Un archivo .json con el perfil, las favoritas y «Mi plan» del Calendario.
   Al cargarlo se valida campo a campo: solo entra lo que Mi espacio sabe leer. */
const CLAVE_PLAN='sueleando-plan';
const CAMPOS_PERFIL=['rol','nombre','fcMax','fcUmbral','ritmoUmbral','peso','altura','ctl','club','creado'];
function leerPlan(){try{const d=JSON.parse(localStorage.getItem(CLAVE_PLAN));return Array.isArray(d)?d:[]}catch(e){return[]}}
function crearCopia(){return{app:'sueleando',tipo:'mi-espacio',version:1,fecha:new Date().toISOString().slice(0,10),datos:{perfil:Almacen.leer(),favoritos:Favoritos.leer(),plan:leerPlan()}}}
function validarCopia(o){
  if(!o||o.app!=='sueleando'||o.tipo!=='mi-espacio'||o.version!==1||!o.datos||typeof o.datos!=='object')return null;
  const txt=(v,n=80)=>typeof v==='string'||typeof v==='number'?String(v).slice(0,n):'';
  const fechaOk=v=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v);
  const idOk=v=>typeof v==='string'&&/^[a-z0-9-]{1,80}$/.test(v);
  const d=o.datos;let perfil=null;
  if(d.perfil&&typeof d.perfil==='object'){perfil=perfilVacio();CAMPOS_PERFIL.forEach(k=>{if(k in d.perfil)perfil[k]=txt(d.perfil[k])});perfil.rol=perfil.rol==='entrenador'?'entrenador':'corredor';perfil.usaTP=d.perfil.usaTP===true;if(!fechaOk(perfil.creado))perfil.creado=new Date().toISOString().slice(0,10)}
  const fz=d.favoritos&&Array.isArray(d.favoritos.zapatillas)?d.favoritos.zapatillas:[];
  const favoritos={zapatillas:fz.filter(z=>z&&idOk(z.id)).map(z=>({id:z.id,fecha:fechaOk(z.fecha)?z.fecha:o.fecha||''})).slice(0,200),
    marcas:(d.favoritos&&Array.isArray(d.favoritos.marcas)?d.favoritos.marcas:[]).filter(m=>typeof m==='string'&&m.length<=40).slice(0,60)};
  const plan=(Array.isArray(d.plan)?d.plan:[]).filter(idOk).slice(0,200);
  return{fecha:fechaOk(o.fecha)?o.fecha:'',perfil,favoritos,plan};
}
function resumenCopia(c){
  const p=c.perfil,n=x=>x===1?'':'s';
  return `${p?`Perfil de <b>${esc(p.nombre||'sin nombre')}</b> (${p.rol==='entrenador'?'perfil de entrenador':'perfil de corredor'})`:'Sin perfil'} · ${c.favoritos.zapatillas.length} zapatilla${n(c.favoritos.zapatillas.length)} guardada${n(c.favoritos.zapatillas.length)} · ${c.favoritos.marcas.length} marca${n(c.favoritos.marcas.length)} · ${c.plan.length} carrera${n(c.plan.length)} en «Mi plan»${c.fecha?` · copia del ${c.fecha.split('-').reverse().join('-')}`:''}`;
}
function copia(){
  return `<section class="panel me-copia" aria-labelledby="me-copia-t"><h2 id="me-copia-t">Copia de seguridad</h2>
  <p>Tus datos solo están en este navegador. Si borras el historial o cambias de móvil, se pierden. Descarga una copia y guárdala; después puedes cargarla aquí o en otro dispositivo.</p>
  <p class="me-help">La copia incluye tu perfil, tus marcas y zapatillas favoritas y las carreras de «Mi plan» del Calendario. Es un archivo de texto (.json) que no se envía a ningún sitio.</p>
  <div class="me-copia-acciones"><button type="button" class="button primary" id="me-copia-bajar">Descargar copia</button>
  <label class="button me-copia-cargar">Cargar una copia<input type="file" id="me-copia-archivo" accept=".json,application/json" class="sr-only"></label></div>
  <div id="me-copia-previa" hidden></div>
  <p id="me-copia-estado" class="me-status" role="status" aria-live="polite"></p></section>`;
}
function montarCopia(root){
  const sec=root.querySelector('.me-copia');if(!sec)return;
  const estado=sec.querySelector('#me-copia-estado'),previa=sec.querySelector('#me-copia-previa');
  sec.querySelector('#me-copia-bajar').addEventListener('click',()=>{
    const c=crearCopia(),nombre=(c.datos.perfil&&c.datos.perfil.nombre||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
    const url=URL.createObjectURL(new Blob([JSON.stringify(c,null,2)],{type:'application/json'}));
    const a=document.createElement('a');a.href=url;a.download=`sueleando-mi-espacio${nombre?'-'+nombre:''}-${c.fecha}.json`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
    estado.textContent='Copia descargada. Guárdala en un sitio seguro.';
  });
  sec.querySelector('#me-copia-archivo').addEventListener('change',e=>{
    const f=e.target.files&&e.target.files[0];e.target.value='';previa.hidden=true;if(!f)return;
    if(f.size>200000){estado.textContent='Ese archivo es demasiado grande para ser una copia de Mi espacio.';return}
    const r=new FileReader();
    r.onload=()=>{let c=null;try{c=validarCopia(JSON.parse(r.result))}catch(err){}
      if(!c){estado.textContent='Ese archivo no es una copia de Mi espacio de Sueleando.';return}
      estado.textContent='';previa.hidden=false;
      previa.innerHTML=`<p class="me-note"><b>Esta copia contiene:</b> ${resumenCopia(c)}.</p><p>Si la cargas, <b>reemplazará</b> lo que tienes ahora en este navegador.</p><div class="me-copia-acciones"><button type="button" class="button primary" id="me-copia-ok">Reemplazar mis datos por esta copia</button><button type="button" class="button" id="me-copia-no">Cancelar</button></div>`;
      previa.querySelector('#me-copia-no').addEventListener('click',()=>{previa.hidden=true;previa.innerHTML='';estado.textContent='No se ha cambiado nada.'});
      previa.querySelector('#me-copia-ok').addEventListener('click',()=>{
        try{if(c.perfil)Almacen.guardar(c.perfil);else Almacen.borrar();Favoritos.guardar(c.favoritos);localStorage.setItem(CLAVE_PLAN,JSON.stringify(c.plan))}catch(err){estado.textContent='Este navegador no deja guardar datos (quizá estás en modo privado).';return}
        try{sessionStorage.setItem('sueleando:copia-cargada','1')}catch(err){}
        location.reload();
      });
      previa.querySelector('#me-copia-ok').focus();
    };
    r.onerror=()=>{estado.textContent='No se ha podido leer el archivo.'};
    r.readAsText(f);
  });
  try{if(sessionStorage.getItem('sueleando:copia-cargada')){sessionStorage.removeItem('sueleando:copia-cargada');estado.textContent='Copia cargada. Tus datos ya están en este navegador.'}}catch(err){}
}
/* Bloque «De tus marcas» en Novedades: solo filtra la semana por las marcas elegidas.
   No reordena ni quita nada del informe, que sigue igual para todos. */
function bloqueNovedades(semana,fila){
  const f=Favoritos.leer(),cat=catalogo(),porId=new Map(cat.map(z=>[z.id,z]));
  const guardadas=new Set(f.zapatillas.map(z=>z.id));
  if(!f.marcas.length&&!guardadas.size)return `<aside class="me-news me-news-empty" aria-label="De tus marcas"><p><b>¿Te interesan unas marcas concretas?</b> Elígelas en <a href="#mi-espacio">Mi espacio</a> y aquí verás aparte lo nuevo de esas marcas. El informe completo seguirá igual debajo.</p></aside>`;
  const neutra=(a,b)=>a.brand.localeCompare(b.brand,'es')||a.name.localeCompare(b.name,'es');
  const deMarcas=semana.filter(z=>f.marcas.includes(z.brand)).sort(neutra);
  const nuevas=cat.filter(z=>z.prev&&guardadas.has(z.prev)&&!guardadas.has(z.id)&&shoes.includes(z)).sort(neutra);
  const marcasTxt=f.marcas.slice().sort((a,b)=>a.localeCompare(b,'es')).map(esc).join(', ');
  return `<section class="me-news panel" aria-labelledby="me-news-t">
  <p class="kicker">Mi espacio</p><h2 id="me-news-t">De tus marcas</h2>
  <p class="me-note me-neutral"><b>Sueleando no recomienda zapatillas.</b> Este bloque solo filtra las novedades de la semana por las marcas que elegiste${marcasTxt?` (${marcasTxt})`:''}. El informe completo, igual para todos, sigue debajo.</p>
  ${nuevas.length?`<ul class="me-news-versions">${nuevas.map(z=>{const a=porId.get(z.prev);return `<li>Guardaste la <b>${esc(a?a.brand+' '+a.name:z.prev)}</b> y ya hay ficha de la <a href="#ficha/${esc(z.id)}"><b>${esc(z.name)}</b></a>.</li>`}).join('')}</ul>`:''}
  ${f.marcas.length?(deMarcas.length?`<div class="news-list">${deMarcas.map(fila).join('')}</div>`:`<p class="me-empty">Esta semana no hay novedades de tus marcas.</p>`):`<p class="me-empty">Todavía no has elegido marcas. Puedes hacerlo en <a href="#mi-espacio">Mi espacio</a>.</p>`}
  <p class="me-news-edit"><a class="text-link" href="#mi-espacio">Cambiar mis marcas</a></p>
  </section>`;
}
/* Botón «Guardar» en la cabecera de cada ficha. */
function montarFicha(root,id){
  const cab=root.querySelector('.shoe-heading > div');if(!cab||!id||cab.querySelector('.me-fav'))return;
  const b=document.createElement('button');b.type='button';b.className='button me-fav';
  const pintar=()=>{const on=Favoritos.tiene(id);b.setAttribute('aria-pressed',on);b.innerHTML=on?'<span aria-hidden="true">★</span> Guardada en Mi espacio':'<span aria-hidden="true">☆</span> Guardar en Mi espacio'};
  pintar();b.addEventListener('click',()=>{Favoritos.alternar(id);pintar()});
  const h1=cab.querySelector('h1');(h1&&h1.nextSibling?cab.insertBefore(b,h1.nextSibling):cab.appendChild(b));
}

/* ---------- calculadora de carga ---------- */
const DIAS=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
const SEMANA_TIPO=[[0,0],[45,2],[50,4],[0,0],[40,2],[0,0],[75,2]];
function carga(){
  const p=Almacen.leer()||perfilVacio(),fc=num(p.fcMax);
  const zonaOpt=sel=>ZONAS.map(z=>`<option value="${z.z}"${z.z===sel?' selected':''}>Z${z.z} · ${z.n.split('· ')[1]}${fc?` (${Math.round(fc*z.p[0])}–${Math.round(fc*z.p[1])})`:''}</option>`).join('');
  return `<div class="wrap me">
  <p class="breadcrumbs"><a href="#mi-espacio">Mi espacio</a> / Calculadora de carga</p>
  <header class="compact-heading"><p class="kicker">Herramienta gratuita</p><h1>Calculadora de carga</h1>
  <p class="compact-intro">Cada sesión suma una «carga» según cuánto dura y lo intensa que es. Con esas cargas día a día salen tres curvas: <b>forma física</b> (lo que has entrenado en las últimas ~6 semanas), <b>fatiga</b> (la última semana) y <b>frescura</b> (la diferencia entre las dos).</p></header>
  <p class="me-note">Es una estimación para planificar, no un diagnóstico ni un plan médico. Si notas dolor o un cansancio que no se va, consulta con un profesional.</p>
  <details class="accordion me-how"><summary>Cómo se usa</summary><ol>
    <li><b>Rellena tu semana tipo.</b> Pon los minutos de cada sesión y la zona en la que pasas la mayor parte del tiempo. Deja en blanco los días de descanso.</li>
    <li><b>Ajusta el plan.</b> Elige cuántas semanas, cuánto subes cada semana y cada cuánto haces una semana de descarga. Si tienes tu forma física (CTL) en el perfil, la calculadora parte de ahí.</li>
    <li><b>Lee las curvas.</b> La azul (forma física) debería subir poco a poco. La rosa (fatiga) sube y baja con cada semana. La amarilla (frescura) baja cuando cargas y sube cuando descansas.</li>
    <li><b>Interpreta la frescura.</b> Si se queda mucho tiempo muy por debajo de cero, estás acumulando más carga de la que asimilas: prueba una subida menor o una descarga más frecuente.</li></ol>
    <p><b>Ejemplo:</b> la semana que aparece al abrir (rodajes en zona 2, unas series en zona 4 y un largo el domingo) suma unos 200 puntos de carga. Con un 5 % de subida y una descarga cada 4 semanas, la forma física sube de forma suave y la frescura se recupera en cada semana de descarga.</p>
  </details>
  <div class="chips me-modes" role="group" aria-label="Modo de la calculadora"><button type="button" class="chip" data-modo="plan" aria-pressed="true">Planificar semanas</button><button type="button" class="chip" data-modo="csv" aria-pressed="false">Importar de TrainingPeaks</button></div>
  <section class="panel me-calc" id="me-plan">
    <h2>Tu semana tipo</h2>
    <div class="table-scroll"><table class="me-week"><thead><tr><th>Día</th><th>Minutos</th><th>Zona principal</th><th>Carga</th></tr></thead><tbody>
    ${DIAS.map((d,i)=>`<tr><th scope="row">${d}</th><td><input class="input me-min" data-dia="${i}" inputmode="numeric" value="${SEMANA_TIPO[i][0]||''}" placeholder="descanso" aria-label="Minutos el ${d.toLowerCase()}"></td><td><select class="me-zona" data-dia="${i}" aria-label="Zona el ${d.toLowerCase()}">${zonaOpt(SEMANA_TIPO[i][1]||2)}</select></td><td class="me-tss" data-dia="${i}">—</td></tr>`).join('')}
    </tbody></table></div>
    <div class="filter-controls">
      <label><span class="input-label">Semanas</span><input class="input" id="me-sem" inputmode="numeric" value="12"></label>
      <label><span class="input-label">Subida por semana (%)</span><input class="input" id="me-sub" inputmode="numeric" value="5"></label>
      <label><span class="input-label">Semana de descarga</span><select id="me-desc"><option value="4" selected>Cada 4 semanas (−30 %)</option><option value="3">Cada 3 semanas (−30 %)</option><option value="0">Sin descarga</option></select></label>
      <label><span class="input-label">Forma física de partida (CTL)</span><input class="input" id="me-ctl0" inputmode="numeric" value="${esc(p.ctl||'')}" placeholder="0 si empiezas de cero"></label>
    </div>
  </section>
  <section class="panel me-calc" id="me-csv" hidden>
    <h2>Importar el archivo de TrainingPeaks <span class="tag estimate">Beta</span></h2>
    <ol class="me-steps"><li>En TrainingPeaks (web), pulsa tu nombre arriba a la derecha y entra en <b>Settings</b>.</li><li>Baja hasta <b>Export Data</b> y, en <b>Workout Summary</b>, elige un periodo de 12 meses como máximo.</li><li>Pulsa <b>Export</b>: se descarga un archivo CSV.</li><li>Elígelo aquí abajo.</li></ol>
    <p>El archivo se lee en tu navegador: no se sube a ningún sitio. Usamos la fecha y la carga (TSS) de cada sesión hecha; las sesiones solo planificadas no tienen TSS y no cuentan. Si eres entrenador, la exportación se hace desde la configuración de cada corredor.</p>
    <input type="file" id="me-file" accept=".csv,text/csv" class="input">
    <p class="me-status" id="me-csv-status" role="status"></p>
  </section>
  <section class="panel me-calc" aria-labelledby="me-res-t"><h2 id="me-res-t">Cómo evoluciona</h2>
    <div class="stats me-stats" id="me-stats"></div>
    <figure class="me-chart"><svg id="me-svg" viewBox="0 0 720 300" role="img" aria-label="Gráfico de forma física, fatiga y frescura día a día"></svg>
    <figcaption class="range-keys me-keys"><span class="k-ctl">Forma física (CTL)</span><span class="k-atl">Fatiga (ATL)</span><span class="k-tsb">Frescura (TSB)</span></figcaption></figure>
    <details class="accordion"><summary>Cómo se calcula</summary>
      <p>La carga de una sesión es horas × intensidad² × 100. La intensidad sale de la zona: va de 0,55 en zona 1 a 1,05 en zona 5, así que una hora en zona 2 suma unos ${tssHora(2)} puntos y una hora en zona 4, unos ${tssHora(4)}.</p>
      <p>La forma física es una media de la carga diaria que pesa más lo reciente, con una constante de 42 días; la fatiga, la misma media con 7 días. La frescura de hoy es la forma física de ayer menos la fatiga de ayer. Es el mismo modelo que usa TrainingPeaks, pero nuestras cargas por zona son aproximadas: los valores no coincidirán exactamente con los suyos.</p>
      <p>Frescura negativa significa que estás cargando más de lo que tu cuerpo tiene asimilado; positiva, que llegas descansado. Para competir se suele buscar una frescura ligeramente positiva.</p>
    </details>
  </section></div>`;
}

/* modelo de carga: CTL (42 d), ATL (7 d), TSB = CTL(ayer) − ATL(ayer) */
function serie(tssDia,ctl0){
  let ctl=ctl0||0,atl=ctl0||0;const out=[];
  tssDia.forEach((t,i)=>{const tsb=ctl-atl;ctl+=(t-ctl)/42;atl+=(t-atl)/7;out.push({d:i,tss:t,ctl,atl,tsb})});
  return out;
}
function dibujar(svg,datos,etiquetas){
  const movil=svg.getBoundingClientRect().width<500,W=movil?360:720,H=movil?240:300,L=movil?32:44,R=16,T=14,B=40,n=datos.length;if(!n){svg.innerHTML='';return}
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);   /* en móvil, lienzo más pequeño para que los números se lean */
  const vals=datos.flatMap(d=>[d.ctl,d.atl,d.tsb]);let mx=Math.max(10,...vals),mn=Math.min(0,...vals);
  mx=Math.ceil(mx/10)*10;mn=Math.floor(mn/10)*10;
  const x=i=>L+(W-L-R)*i/Math.max(1,n-1),y=v=>T+(H-T-B)*(mx-v)/(mx-mn||1);
  const path=k=>datos.map((d,i)=>(i?'L':'M')+x(i).toFixed(1)+','+y(d[k]).toFixed(1)).join('');
  let g='';for(let v=mn;v<=mx;v+=10*Math.ceil((mx-mn)/60)){g+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="${v===0?'#8a959b':'#e3ded6'}"/><text x="${L-6}" y="${y(v)+4}" text-anchor="end" font-size="11" fill="#5b6870">${v}</text>`}
  const ticks=etiquetas.map(([i,t])=>`<text x="${x(i)}" y="${H-B+18}" text-anchor="middle" font-size="11" fill="#5b6870">${t}</text>`).join('');
  svg.innerHTML=`${g}${ticks}<path d="${path('tsb')}" fill="none" stroke="#d6a200" stroke-width="2"/><path d="${path('atl')}" fill="none" stroke="#d8577e" stroke-width="2"/><path d="${path('ctl')}" fill="none" stroke="#2f6fd6" stroke-width="3"/>`;
}
function resumenStats(el,datos){
  const last=datos[datos.length-1],maxA=Math.max(...datos.map(d=>d.atl)),minT=Math.min(...datos.map(d=>d.tsb));
  const m=(t,v,s)=>`<div class="metric"><small>${t}</small><strong>${v}</strong><span>${s}</span></div>`;
  el.innerHTML=m('Forma física al final',fmt(last.ctl),'CTL')+m('Fatiga más alta',fmt(maxA),'ATL')+m('Frescura más baja',fmt(minT),'TSB')+m('Frescura el último día',fmt(last.tsb),last.tsb>=0?'llegas descansado':'llegas cargado');
}
function montarCarga(root){
  const $=s=>root.querySelector(s),$$=s=>[...root.querySelectorAll(s)];
  let modo='plan',csvDatos=null;
  function calcPlan(){
    const sem=Math.max(1,Math.min(52,Math.round(num($('#me-sem').value)||12))),sub=(num($('#me-sub').value)||0)/100,desc=+$('#me-desc').value,ctl0=num($('#me-ctl0').value)||0;
    const base=DIAS.map((_,i)=>{const mins=num($(`.me-min[data-dia="${i}"]`).value)||0,z=+$(`.me-zona[data-dia="${i}"]`).value;const t=mins/60*tssHora(z);$(`.me-tss[data-dia="${i}"]`).textContent=mins?fmt(t):'—';return t});
    const dias=[];let f=1;
    for(let w=0;w<sem;w++){const des=desc&&(w+1)%desc===0;const k=f*(des?.7:1);base.forEach(t=>dias.push(t*k));if(!des)f*=1+sub}
    const s=serie(dias,ctl0);const et=[];for(let w=0;w<=sem;w+=Math.max(1,Math.ceil(sem/12)))et.push([Math.min(w*7,s.length-1),'S'+w]);
    dibujar($('#me-svg'),s,et);resumenStats($('#me-stats'),s);
  }
  function calcCsv(){
    if(!csvDatos){$('#me-svg').innerHTML='';$('#me-stats').innerHTML='';return}
    const s=serie(csvDatos.tss,num($('#me-ctl0').value)||0);
    const et=[];const step=Math.max(1,Math.ceil(s.length/8));for(let i=0;i<s.length;i+=step)et.push([i,csvDatos.fechas[i].slice(5)]);
    dibujar($('#me-svg'),s,et);resumenStats($('#me-stats'),s);
  }
  const calc=()=>modo==='plan'?calcPlan():calcCsv();
  root.addEventListener('input',e=>{if(e.target.closest('#me-plan'))calc()});
  root.addEventListener('change',e=>{if(e.target.closest('#me-plan'))calc()});
  $$('[data-modo]').forEach(b=>b.addEventListener('click',()=>{modo=b.dataset.modo;$$('[data-modo]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#me-plan').hidden=modo!=='plan';$('#me-csv').hidden=modo!=='csv';calc()}));
  $('#me-file').addEventListener('change',e=>{
    const f=e.target.files[0];if(!f)return;const st=$('#me-csv-status');
    if(f.size>5e6){st.textContent='El archivo es demasiado grande (máximo 5 MB).';return}
    const r=new FileReader();r.onload=()=>{try{csvDatos=leerCsv(String(r.result));st.textContent=`${csvDatos.n} ${csvDatos.n===1?'sesión hecha':'sesiones hechas'} entre ${csvDatos.fechas[0]} y ${csvDatos.fechas[csvDatos.fechas.length-1]}`+(csvDatos.plan?`; ${csvDatos.plan} ${csvDatos.plan===1?'sesión planificada':'sesiones planificadas'} sin TSS, que no cuentan`:'')+'.'+(csvDatos.ifMed!=null&&csvDatos.ifMed<.6?` Ojo: la intensidad (IF) típica de tus sesiones es ${fmt(csvDatos.ifMed,2)}, muy baja incluso para rodajes suaves. Revisa tu ritmo y tu FC de umbral en TrainingPeaks: si están mal puestos, la carga sale más pequeña de lo real.`:'')}catch(err){csvDatos=null;st.textContent=err.message}calc()};r.readAsText(f);
  });
  calc();
}
/* CSV de TrainingPeaks («Workout Summary»): busca las columnas de fecha y de TSS y suma por día.
   Lector completo: admite comas y saltos de línea dentro de las descripciones entre comillas. */
function filasCsv(txt,sep){
  const filas=[];let fila=[],cur='',q=false;
  for(let i=0;i<txt.length;i++){const ch=txt[i];
    if(q){if(ch==='"'){if(txt[i+1]==='"'){cur+='"';i++}else q=false}else cur+=ch}
    else if(ch==='"')q=true;else if(ch===sep){fila.push(cur);cur=''}
    else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&txt[i+1]==='\n')i++;fila.push(cur);cur='';if(fila.some(c=>c.trim()))filas.push(fila);fila=[]}
    else cur+=ch}
  fila.push(cur);if(fila.some(c=>c.trim()))filas.push(fila);
  return filas.map(f=>f.map(c=>c.trim()));
}
function leerCsv(txt){
  txt=txt.replace(/^\uFEFF/,'');const prim=txt.split(/\r?\n/,1)[0];
  const sep=(prim.match(/;/g)||[]).length>(prim.match(/,/g)||[]).length?';':',';
  const filas=filasCsv(txt,sep);if(filas.length<2)throw new Error('El archivo está vacío.');
  const cab=filas[0].map(s=>s.toLowerCase());
  const iF=cab.findIndex(c=>/workoutday|^date$|fecha|^day$/.test(c)),iT=cab.findIndex(c=>c==='tss'||/^tss\b|training stress/.test(c)),iI=cab.indexOf('if');
  if(iF<0||iT<0)throw new Error('No encuentro las columnas de fecha y de TSS. ¿Es el archivo «Workout Summary» exportado de TrainingPeaks?');
  const porDia=new Map(),ifs=[];let n=0,plan=0;
  filas.slice(1).forEach(c=>{const f=(c[iF]||'').slice(0,10),t=num(c[iT]);if(!/^\d{4}-\d{2}-\d{2}$/.test(f))return;
    if(t==null){plan++;return}porDia.set(f,(porDia.get(f)||0)+t);n++;const v=iI>=0?num(c[iI]):null;if(v)ifs.push(v)});
  if(!n)throw new Error(plan?`El archivo solo tiene ${plan} ${plan===1?'sesión planificada':'sesiones planificadas'}, sin TSS: todavía no hay sesiones hechas que contar.`:'No hay sesiones con fecha y TSS en el archivo.');
  const fs=[...porDia.keys()].sort(),ini=new Date(fs[0]+'T12:00Z'),fin=new Date(fs[fs.length-1]+'T12:00Z');
  const fechas=[],tss=[];for(let d=new Date(ini);d<=fin;d.setUTCDate(d.getUTCDate()+1)){const k=d.toISOString().slice(0,10);fechas.push(k);tss.push(porDia.get(k)||0)}
  ifs.sort((a,b)=>a-b);const ifMed=ifs.length?ifs[Math.floor(ifs.length/2)]:null;
  return{fechas,tss,n,plan,ifMed};
}
/* ---------- perfil ---------- */
function montarResumen(root){
  const form=root.querySelector('#me-form');if(!form)return;
  let rol=(Almacen.leer()||perfilVacio()).rol;
  root.querySelectorAll('[data-rol]').forEach(b=>b.addEventListener('click',()=>{rol=b.dataset.rol;root.querySelectorAll('[data-rol]').forEach(x=>x.setAttribute('aria-pressed',x===b));root.querySelector('.me-runner').hidden=rol!=='corredor';root.querySelector('.me-coach').hidden=rol!=='entrenador'}));
  form.addEventListener('submit',e=>{
    e.preventDefault();const g=id=>(form.querySelector('#me-'+id)||{}).value||'';
    const prev=Almacen.leer()||perfilVacio();
    const p={...prev,rol,nombre:g('nombre').trim(),fcMax:g('fcMax'),fcUmbral:g('fcUmbral'),ritmoUmbral:g('ritmoUmbral'),peso:g('peso'),altura:g('altura'),ctl:g('ctl'),club:g('club').trim(),usaTP:!!form.querySelector('#me-usaTP')?.checked};
    const fc=num(p.fcMax);const st=root.querySelector('#me-status');
    if(p.fcMax&&(fc==null||fc<120||fc>230)){st.textContent='Revisa la FC máxima: debe estar entre 120 y 230 ppm.';return}
    if(p.ritmoUmbral&&!/^\d{1,2}:[0-5]\d$/.test(p.ritmoUmbral.trim())){st.textContent='Escribe el ritmo como minutos:segundos, por ejemplo 4:45.';return}
    if(!Almacen.guardar(p)){st.textContent='Este navegador no deja guardar datos (quizá estás en modo privado).';return}
    actualizarBoton();render();
    const st2=document.querySelector('#me-status');if(st2)st2.textContent='Perfil guardado en este dispositivo.';
  });
  const del=root.querySelector('#me-del');
  if(del)del.addEventListener('click',()=>{
    if(del.dataset.ok){Almacen.borrar();Favoritos.borrar();actualizarBoton();render();return}
    del.dataset.ok='1';del.textContent='Pulsa otra vez para borrar';del.classList.add('me-danger');
  });
}
function render(){const m=document.querySelector('#contenido');if(!m)return;m.innerHTML=html('');montar(m,'')}
function actualizarBoton(){
  const b=document.querySelector('.me-btn');if(!b)return;const p=Almacen.leer();
  b.querySelector('.me-btn-txt').textContent=p&&p.nombre?p.nombre:'Mi espacio';
  b.classList.toggle('me-on',!!p);
}
function html(param){return param==='carga'?carga():resumen()}
function montar(root,param){if(param==='carga')montarCarga(root);else{montarResumen(root);montarFavoritas(root);montarCopia(root)}}
window.MiEspacio={html,montar,montarFicha,bloqueNovedades,actualizarBoton,Almacen,Favoritos};
document.addEventListener('DOMContentLoaded',actualizarBoton);
})();
