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
    <div class="actions"><button class="button primary" type="submit">${p?'Guardar cambios':'Crear perfil'}</button><span class="me-status" id="me-status" role="status"></span></div>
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
/* ---------- Mi espacio · Mis resultados ---------- */
const CLAVE_HIST='sueleando:historial:v1', CLAVE_ESTADOS='sueleando:plan-estados:v1';
const mpGet=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch(e){return fallback}};
const mpSave=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));return true}catch(e){return false}};
const mpId=v=>typeof v==='string'&&/^[a-z0-9-]{1,100}$/.test(v);
function mpHoy(){const p=new Intl.DateTimeFormat('es-ES',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());return ['year','month','day'].map(k=>p.find(x=>x.type===k).value).join('-')}
function mpFechaOk(v){return typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&!isNaN(Date.parse(v))&&new Date(v+'T00:00:00Z').toISOString().slice(0,10)===v}
const mpFecha=v=>mpFechaOk(v)?new Intl.DateTimeFormat('es-ES',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(v+'T00:00:00Z')).replace(/\./g,''):'Fecha por confirmar';
const mpKm=d=>new Intl.NumberFormat('es-ES',{maximumFractionDigits:2}).format(d)+' km';
function mpDist(d){return d===21.1?21.0975:d===42.2?42.195:d}
function mpTiempo(s){const h=Math.floor(s/3600),m=Math.floor(s%3600/60),ss=s%60;return (h?h+':':'')+String(m).padStart(2,'0')+':'+String(ss).padStart(2,'0')}
function mpParseTime(s){s=String(s).trim();if(!/^\d{1,3}:\d{2}(:\d{2})?$/.test(s))return null;const p=s.split(':').map(Number);if(p.slice(1).some(n=>n>=60))return null;const t=p.length===3?p[0]*3600+p[1]*60+p[2]:p[0]*60+p[1];return t>0&&t<360000?t:null}
function mpValidResult(r){return r&&mpId(r.id)&&typeof r.nombre==='string'&&r.nombre.trim()&&r.nombre.length<=100&&typeof r.ciudad==='string'&&r.ciudad.length<=100&&mpFechaOk(r.fecha)&&r.fecha<=mpHoy()&&typeof r.distancia==='number'&&r.distancia>=.1&&r.distancia<=500&&Number.isInteger(r.segundos)&&r.segundos>0&&r.segundos<360000}
function mpSanitizeHistory(list){if(!Array.isArray(list))return [];const seen=new Set();return list.filter(r=>mpValidResult(r)&&!seen.has(r.id)&&seen.add(r.id)).slice(0,1000).map(r=>({id:r.id,nombre:r.nombre,ciudad:r.ciudad,fecha:r.fecha,distancia:mpDist(r.distancia),segundos:r.segundos,...(mpId(r.carreraId)?{carreraId:r.carreraId}:{})}))}
const mpHistory=()=>mpSanitizeHistory(mpGet(CLAVE_HIST,[])).sort((a,b)=>String(b.fecha||'').localeCompare(String(a.fecha||''))||a.nombre.localeCompare(b.nombre,'es'));
function mpSanitizeStates(o){return Object.fromEntries(Object.entries(o&&typeof o==='object'&&!Array.isArray(o)?o:{}).filter(([id,val])=>mpId(id)&&['inscrito','interesa'].includes(val)))}
const mpStates=()=>mpSanitizeStates(mpGet(CLAVE_ESTADOS,{}));
const mpCalendar=()=>{try{return Array.isArray(calendario.carreras)?calendario.carreras:[]}catch(e){return[]}};
function mpPlan(){const lookup=new Map(mpCalendar().map(r=>[r.id,r])),states=mpStates(),today=mpHoy();return [...new Set(leerPlan().filter(mpId))].map(id=>{const r=lookup.get(id);return {...r,id,nombre:r?.nombre||'Carrera del calendario (no disponible)',status:states[id]||'interesa',known:!!r,past:!!r&&(mpFechaOk(r.fecha)?r.fecha<today:!!r.mes_aprox&&r.mes_aprox<today.slice(0,7))}}).sort((a,b)=>(a.fecha||a.mes_aprox||'9999').localeCompare(b.fecha||b.mes_aprox||'9999'))}
const mpUpcoming=()=>mpPlan().filter(r=>r.known&&!r.past);
const mpBest=(list,d)=>list.filter(r=>Math.abs(mpDist(r.distancia)-d)<.005).sort((a,b)=>a.segundos-b.segundos)[0];
const mpDistances=[5,10,21.0975,42.195];
const mpDistLabel=d=>d===21.0975?'21,1 km':d===42.195?'42,2 km':mpKm(d);
const mpIcons={resumen:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',datos:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',zapatillas:'<path d="M3 8c2 2 4 2 6 0l3 4c2 2 5 2 8 3 1 .5 1 3 1 3H3z"/>',favoritos:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z"/>',historial:'<path d="M8 3h8v8a4 4 0 0 1-8 0zM8 5H3v2a4 4 0 0 0 5 4m8-6h5v2a4 4 0 0 1-5 4M12 15v5M7 21h10"/>',ajustes:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',carga:'<path d="M3 19V5m0 14h18M7 15l4-5 4 2 6-7"/>',muelle:'<path d="M2 12h4l3-7 5 14 3-7h5"/>',sesiones:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 2v4m6-4v4M9 11h6m-6 4h6"/>',entrenos:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4m8-4v4M4 11h16m-11 5 2 2 4-4"/>',arrow:'<path d="m10 6 6 6-6 6"/>',plus:'<path d="M12 5v14M5 12h14"/>'};
const mpIcon=k=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(mpIcons[k]||mpIcons.arrow)+'</svg>';
const mpTabs=[['resumen','Resumen'],['datos','Mis datos'],['zapatillas','Zapatillas'],['entrenos','Entrenos'],['favoritos','Favoritos'],['historial','Historial'],['ajustes','Ajustes']];
const mpHref=k=>k==='resumen'?'#mi-espacio':'#mi-espacio/'+k;
const mpPage=p=>['datos','zapatillas','entrenos','favoritos','historial','ajustes','plan'].includes(p)?p:'resumen';
function mpSidebar(p,tab){const name=(p?.nombre||'Mi perfil').trim()||'Mi perfil';return '<aside class="mp-sidebar"><div class="mp-profile"><span class="mp-avatar">'+esc(name.slice(0,1).toUpperCase())+'</span><div><strong>'+esc(name)+'</strong><small>'+(p?.rol==='entrenador'?'Entrenador':'Corredor')+' · Perfil local</small></div></div><nav aria-label="Mi espacio">'+mpTabs.map(([k,label])=>'<a href="'+mpHref(k)+'" '+(k===tab?'aria-current="page"':'')+'>'+mpIcon(k)+'<span>'+label+'</span></a>').join('')+'</nav><div class="mp-local">Datos de este dispositivo</div></aside>'}
const mpLink=(k,label)=>'<a class="mp-link" href="'+mpHref(k)+'">'+label+mpIcon('arrow')+'</a>';
const mpHead=(title,extra='')=>'<div class="mp-card-head"><h2>'+title+'</h2>'+extra+'</div>';
const mpCard=(title,body,extra='',cls='')=>'<section class="mp-card '+cls+'">'+mpHead(title,extra)+body+'</section>';
const mpEmpty=(t,action='')=>'<div class="mp-empty">'+t+(action?'<div>'+action+'</div>':'')+'</div>';
function mpStats(p){p=p||perfilVacio();const f=Favoritos.leer(),stats=p.rol==='entrenador'?[['Club',p.club||'—',''],['TrainingPeaks',p.usaTP?'Sí':'No',''],['Zapatillas',f.zapatillas.length,''],['Marcas',f.marcas.length,'']]:[['FC máx.',p.fcMax||'—','ppm'],['FC umbral',p.fcUmbral||'—','ppm'],['Ritmo umbral',p.ritmoUmbral||'—','min/km'],['Forma (CTL)',p.ctl||'—','']];return mpCard('Datos de entrenamiento','<div class="mp-stats" aria-label="Datos de entrenamiento">'+stats.map(([l,v,u],i)=>'<div><span class="mp-row-icon">'+mpIcon(['muelle','muelle','historial','carga'][i])+'</span><div><span>'+l+'</span><strong>'+esc(v)+(u&&v!=='—'?' <small>'+u+'</small>':'')+'</strong></div></div>').join('')+'</div>',mpLink('datos','Ver datos'),'mp-stat-card')}
function mpRaceRow(r,full=false){const day=mpFechaOk(r.fecha)?Number(r.fecha.slice(8)):'—',month=mpFechaOk(r.fecha)?new Intl.DateTimeFormat('es-ES',{month:'short',timeZone:'UTC'}).format(new Date(r.fecha+'T00:00:00Z')).replace('.',''):r.mes_aprox&&/^\d{4}-\d{2}$/.test(r.mes_aprox)?r.mes_aprox.slice(5)+'/ '+r.mes_aprox.slice(0,4):'Pend.';const d=Array.isArray(r.distancias_km)?r.distancias_km.map(mpKm).join(' / '):'';return '<div class="mp-race"><span class="mp-date"><strong>'+day+'</strong><small>'+esc(month)+'</small></span><div class="mp-copy"><strong>'+esc(r.nombre)+'</strong><small>'+[r.ciudad,d,r.fecha_confirmada?mpFecha(r.fecha):r.fecha?'Fecha pendiente de confirmar: '+mpFecha(r.fecha):'Fecha por confirmar'].filter(Boolean).map(esc).join(' · ')+'</small></div>'+(r.past&&r.status!=='inscrito'?'':'<span class="mp-status '+(r.status==='inscrito'?'is-reg':'is-wish')+'">'+(r.status==='inscrito'?'Inscrito':'Por inscribirse')+'</span>')+(full?'<div class="mp-race-actions">'+(r.known?(r.past?'<button class="mp-btn" type="button" data-mp-register="'+esc(r.id)+'">Registrar tiempo</button>':'<button class="mp-btn" type="button" data-mp-plan-status="'+esc(r.id)+'">'+(r.status==='inscrito'?'Cambiar estado':'Marcar inscrito')+'</button>'):'')+'<button class="mp-btn mp-quiet" type="button" data-mp-plan-remove="'+esc(r.id)+'">Quitar</button></div>':'')+'</div>'}
function mpPlanPreview(up){return mpCard('Mi plan','<div class="mp-card-body">'+(up.length?up.slice(0,3).map(r=>mpRaceRow(r)).join(''):mpEmpty('Todavía no tienes próximas carreras guardadas.','<a class="mp-btn" href="#calendario">Explorar calendario</a>'))+'</div><div class="mp-foot"><span>'+up.length+(up.length===1?' próxima · ':' próximas · ')+(n=>n+(n===1?' inscrita':' inscritas'))(up.filter(r=>r.status==='inscrito').length)+'</span><a class="mp-link" href="#calendario">Calendario'+mpIcon('arrow')+'</a></div>',mpLink('plan','Ver mi plan'),'mp-plan')}
function mpBests(hist,full=false){return '<div class="mp-bests">'+mpDistances.slice(0,full?4:3).map(d=>'<div><span>'+mpDistLabel(d)+'</span><strong>'+(mpBest(hist,d)?mpTiempo(mpBest(hist,d).segundos):'—')+'</strong></div>').join('')+'</div>'}
function mpResult(r,hist,full=false){const best=mpDistances.some(d=>mpBest(hist,d)?.id===r.id);return '<div class="mp-result"><span class="mp-row-icon">'+mpIcon('historial')+'</span><div class="mp-copy"><strong>'+esc(r.nombre)+'</strong><small>'+esc([mpFecha(r.fecha),r.ciudad,mpDistLabel(r.distancia)].filter(Boolean).join(' · '))+'</small></div>'+(best?'<span class="mp-pb" title="Marca personal">MP</span>':'')+'<div class="mp-time"><strong>'+mpTiempo(r.segundos)+'</strong><small>'+mpTiempo(Math.round(r.segundos/r.distancia)).replace(/^0/,'')+' /km</small></div>'+(full?'<div class="mp-race-actions"><button type="button" class="mp-btn" data-mp-edit="'+esc(r.id)+'">Editar</button><button type="button" class="mp-btn mp-quiet" data-mp-delete="'+esc(r.id)+'">Eliminar</button></div>':'')+'</div>'}
function mpHistPreview(hist){return mpCard('Historial',mpBests(hist)+'<div class="mp-card-body">'+(hist.length?hist.slice(0,3).map(r=>mpResult(r,hist)).join(''):mpEmpty('Aún no has registrado resultados.'))+'</div><div class="mp-foot"><span>'+hist.length+(hist.length===1?' carrera completada':' carreras completadas')+'</span><button class="mp-link" type="button" data-mp-add>'+mpIcon('plus')+'Registrar tiempo</button></div>',mpLink('historial','Ver historial'),'mp-history')}
function mpTools(){return mpCard('Herramientas','<div class="mp-card-body">'+HERRAMIENTAS.map(h=>'<div class="mp-tool"><span class="mp-row-icon '+(h.estado==='Disponible'?'mp-live-icon':'')+'">'+mpIcon(h.id)+'</span><div class="mp-copy"><strong>'+esc(h.nombre)+'</strong><small>'+esc(h.precio+' · '+h.estado)+'</small></div>'+(h.estado==='Disponible'?'<a class="mp-btn mp-primary" href="#mi-espacio/carga">Abrir'+mpIcon('arrow')+'</a>':'<span class="mp-soon" aria-hidden="true"></span>')+'</div>').join('')+'</div>','','mp-tools')}
function mpFavPreview(){const f=Favoritos.leer(),lookup=new Map(catalogo().map(z=>[z.id,z]));return mpCard('Favoritos','<div class="mp-card-body">'+(f.zapatillas.length?f.zapatillas.slice(-3).reverse().map(x=>{const z=lookup.get(x.id);return '<div class="mp-tool"><span class="mp-row-icon">'+mpIcon('favoritos')+'</span><div class="mp-copy"><strong>'+(z?'<a href="'+esc(window.fichaUrl?window.fichaUrl(z.id):'#ficha/'+z.id)+'">'+esc(z.brand+' '+z.name)+'</a>':esc(x.id))+'</strong><small>Guardada · '+esc(mpFecha(x.fecha))+'</small></div></div>'}).join(''):mpEmpty('Ninguna zapatilla guardada.','<a class="mp-link" href="#modelos">Ver modelos'+mpIcon('arrow')+'</a>'))+(n=>n?'<p class="mp-aviso"><a href="#mi-espacio/favoritos">'+(n===1?'1 zapatilla nueva':n+' zapatillas nuevas')+' de tus marcas</a></p>':'')(novedadesMarcas().nuevas.length)+(f.marcas.length?'<div class="mp-brands">'+f.marcas.map(m=>'<span>'+esc(m)+'</span>').join('')+'</div>':'')+'</div>',mpLink('favoritos','Ver todos'),'mp-favorite')}
let mpFilter='all';
function mpHistoryPage(hist){const list=hist.filter(r=>mpFilter==='all'||mpFilter==='other'&&!mpDistances.some(d=>Math.abs(r.distancia-d)<.005)||mpFilter!=='other'&&Math.abs(r.distancia-Number(mpFilter))<.005);return mpBests(hist,true)+mpCard('Carreras completadas','<div class="mp-history-actions"><label>Distancia <select data-mp-filter><option value="all">Todas</option>'+mpDistances.map(d=>'<option value="'+d+'" '+(mpFilter===String(d)?'selected':'')+'>'+mpDistLabel(d)+'</option>').join('')+'<option value="other" '+(mpFilter==='other'?'selected':'')+'>Otras distancias</option></select></label><button class="mp-btn mp-primary" type="button" data-mp-add>'+mpIcon('plus')+'Registrar tiempo</button></div><div class="mp-card-body">'+(list.length?list.map(r=>mpResult(r,hist,true)).join(''):mpEmpty(hist.length?'No hay resultados para esta distancia.':'Registra tu primera carrera y su tiempo de llegada.'))+'</div>')}
function mpPlanPage(){const all=mpPlan(),up=all.filter(r=>r.known&&!r.past),past=all.filter(r=>r.past||!r.known);return mpCard('Próximas carreras','<div class="mp-card-body">'+(up.length?up.map(r=>mpRaceRow(r,true)).join(''):mpEmpty('No tienes próximas carreras guardadas.'))+'</div><div class="mp-foot"><span>El estado de inscripción lo indicas tú.</span><a class="mp-link" href="#calendario">Calendario'+mpIcon('arrow')+'</a></div>','<a class="mp-btn mp-primary" href="#calendario">'+mpIcon('plus')+'Añadir carrera</a>')+(past.length?mpCard('Carreras pasadas o no disponibles','<div class="mp-card-body">'+past.map(r=>mpRaceRow(r,true)).join('')+'</div>'):'')}
/* Lo que mi-espacio-zapatillas.js necesita de este archivo. */
const mzAyuda={esc,tarjeta:mpCard,icono:mpIcon,fecha:mpFecha,hoy:mpHoy,catalogo,perfil:()=>Almacen.leer()};
function dashboard(param){const tab=mpPage(param),p=Almacen.leer(),hist=mpHistory(),up=mpUpcoming();let body=tab==='resumen'?MisEntrenos.aviso(mzAyuda)+mpStats(p)+'<div class="mp-columns"><div class="mp-main-col">'+mpPlanPreview(up)+mpHistPreview(hist)+'</div><aside class="mp-side-col" aria-label="Herramientas y favoritos">'+MisZapatillas.resumen(mzAyuda)+mpTools()+mpFavPreview()+'</aside></div>':tab==='datos'?formPerfil(p):tab==='zapatillas'?MisZapatillas.html(mzAyuda):tab==='entrenos'?MisEntrenos.html(mzAyuda):tab==='favoritos'?favoritas():tab==='plan'?mpPlanPage():tab==='historial'?mpHistoryPage(hist):copia()+mpCard('Privacidad','<div class="mp-card-body"><p>Tu perfil, zapatillas, entrenos, favoritos, plan y resultados se guardan en este navegador. No se envían a Sueleando.</p><button class="mp-btn mp-danger" type="button" data-mp-clear>Borrar mis datos de este dispositivo</button></div>');return '<div class="wrap me me-dashboard">'+mpSidebar(p,tab)+'<div class="mp-content"><header class="mp-title"><div><h1>'+({'resumen':'Resumen','plan':'Mi plan',...Object.fromEntries(mpTabs.filter(t=>t[0]!=='resumen')),'zapatillas':'Mis zapatillas'}[tab])+'</h1><p>'+(tab==='historial'?'Tus carreras y mejores marcas.':tab==='zapatillas'?'Todos tus pares, por uso, con sus km.':tab==='entrenos'?'Elige el par de cada sesión y confirma lo que has corrido.':tab==='plan'?'Gestiona las carreras de tu calendario.':'')+'</p></div>'+(tab==='zapatillas'?MisZapatillas.boton(mzAyuda):tab==='plan'?mpLink('resumen','Volver al resumen'):tab==='resumen'?mpLink('datos',p?'Editar perfil':'Crear perfil'):'')+'</header><p class="mp-notice" role="status" aria-live="polite"></p>'+body+'</div><dialog class="mp-dialog" aria-labelledby="mp-dialog-title"></dialog></div>'}
function mpResultForm(root,r={},race=null){const dlg=root.querySelector('.mp-dialog'),name=r.nombre||race?.nombre||'',city=r.ciudad||race?.ciudad||'',date=r.fecha||race?.fecha||'',distance=r.distancia??(race?.distancias_km?.length===1?race.distancias_km[0]:'');dlg.innerHTML='<h2 id="mp-dialog-title">'+(r.id?'Editar resultado':'Registrar resultado')+'</h2><form data-mp-form data-id="'+esc(r.id||'')+'" data-race="'+esc(r.carreraId||race?.id||'')+'"><label>Carrera<input name="nombre" required maxlength="100" value="'+esc(name)+'"></label><label>Ciudad<input name="ciudad" maxlength="100" value="'+esc(city)+'"></label><div class="mp-pair"><label>Fecha<input name="fecha" type="date" required max="'+mpHoy()+'" value="'+esc(date)+'"></label><label>Distancia (km)<input name="distancia" type="number" step="any" min="0.1" max="500" required value="'+esc(distance)+'"></label></div><label>Tiempo de llegada<input name="tiempo" required placeholder="43:54 o 1:39:56" value="'+esc(r.segundos?mpTiempo(r.segundos):'')+'"><small>Minutos:segundos u horas:minutos:segundos</small></label><p class="mp-form-error" role="alert"></p><div class="mp-dialog-actions"><button class="mp-btn" type="button" data-mp-close>Cancelar</button><button class="mp-btn mp-primary" type="submit">Guardar resultado</button></div></form>';dlg.showModal()}
function mpRefresh(param,message='',focusSelector=''){const old=document.querySelector('#contenido .me-dashboard');if(!old)return;const wrap=document.createElement('div');wrap.innerHTML=dashboard(param);const next=wrap.firstElementChild;old.replaceWith(next);mpMount(next,param);if(message)next.querySelector('.mp-notice').textContent=message;const focus=next.querySelector(focusSelector||'.mp-title h1');if(focus){if(!focusSelector)focus.tabIndex=-1;focus.focus({preventScroll:true})}}
function mpMount(root,param){const note=message=>{root.querySelector('.mp-notice').textContent=message};const refresh=(message,focus)=>mpRefresh(param,message,focus);const failure='No se han podido guardar los cambios en este navegador.';
  montarResumen(root);montarFavoritas(root);montarCopia(root);
  if(mpPage(param)==='zapatillas')MisZapatillas.montar(root,mzAyuda,refresh);
  if(mpPage(param)==='entrenos')MisEntrenos.montar(root,mzAyuda,refresh);
  root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
    if('mpAdd' in d){mpResultForm(root);return}
    if('mpClose' in d){root.querySelector('.mp-dialog').close();return}
    if(d.mpEdit){const r=mpHistory().find(x=>x.id===d.mpEdit);if(r)mpResultForm(root,r);return}
    if(d.mpRegister){const race=mpPlan().find(x=>x.id===d.mpRegister);if(race)mpResultForm(root,{},race);return}
    if(d.mpDelete){if(confirm('¿Eliminar este resultado de tu historial?')){if(!mpSave(CLAVE_HIST,mpHistory().filter(r=>r.id!==d.mpDelete)))note(failure);else refresh('Resultado eliminado.','[data-mp-add]')}return}
    if(d.mpPlanStatus){const s=mpStates();s[d.mpPlanStatus]=s[d.mpPlanStatus]==='inscrito'?'interesa':'inscrito';if(mpSave(CLAVE_ESTADOS,s))refresh('Estado de inscripción actualizado.');else note(failure);return}
    if(d.mpPlanRemove){if(!confirm('¿Quitar esta carrera de Mi plan?'))return;const ids=leerPlan().filter(id=>id!==d.mpPlanRemove);if(!mpSave(CLAVE_PLAN,ids)){note(failure);return}window.dispatchEvent(new Event('sueleando:plan-actualizado'));const s=mpStates();delete s[d.mpPlanRemove];mpSave(CLAVE_ESTADOS,s);refresh('Carrera quitada de Mi plan.');return}
    if('mpClear' in d){if(!confirm('¿Borrar tu perfil, tus zapatillas con sus km, entrenos, favoritos, plan y todos tus resultados de este dispositivo? Descarga una copia primero si quieres conservarlos.'))return;try{[CLAVE,CLAVE_FAV,CLAVE_PLAN,CLAVE_HIST,CLAVE_ESTADOS,MisZapatillas.CLAVE,MisZapatillas.CLAVE_COPIA,MisEntrenos.CLAVE,'sueleando-modelo-destacado'].forEach(k=>localStorage.removeItem(k));window.dispatchEvent(new Event('sueleando:plan-actualizado'));actualizarBoton();refresh('Datos borrados de este dispositivo.')}catch(e){note('No se han podido borrar todos los datos.')}return}
  });
  root.addEventListener('change',e=>{if(e.target.hasAttribute('data-mp-filter')){mpFilter=e.target.value;refresh('', '[data-mp-filter]')}});
  root.addEventListener('submit',e=>{const f=e.target;if(!f.hasAttribute('data-mp-form'))return;e.preventDefault();const d=new FormData(f),r={id:f.dataset.id||'resultado-'+(globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)),nombre:String(d.get('nombre')).trim(),ciudad:String(d.get('ciudad')).trim(),fecha:String(d.get('fecha')),distancia:mpDist(Number(d.get('distancia'))),segundos:mpParseTime(d.get('tiempo')),...(mpId(f.dataset.race)?{carreraId:f.dataset.race}:{})};const err=f.querySelector('.mp-form-error');if(!mpValidResult(r)){err.textContent='Revisa la fecha, la distancia y el tiempo de llegada.';return}const hist=mpHistory();const i=hist.findIndex(x=>x.id===r.id);if(i>=0)hist[i]=r;else if(hist.length>=1000){err.textContent='Has alcanzado el límite de 1000 resultados.';return}else hist.push(r);if(!mpSave(CLAVE_HIST,hist)){err.textContent=failure;return}root.querySelector('.mp-dialog').close();mpFilter='all';refresh('Resultado guardado.',mpPage(param)==='historial'||mpPage(param)==='resumen'?'[data-mp-add]':'')});
}

/* ---------- favoritas ---------- */
const AVISO_NEUTRAL='<p class="me-note me-neutral"><b>Sueleando no recomienda zapatillas.</b> Esta lista es solo tuya: la haces tú y la ordenas tú, por fecha o por marca. Sueleando no destaca ni ordena modelos por ningún otro criterio, tampoco por ventas ni comisiones.</p>';
/* Aviso de las marcas elegidas: qué fichas suyas trae la última actualización de Novedades. Orden neutro: marca y nombre. */
function novedadesMarcas(){
  const marcas=Favoritos.leer().marcas;let lista=[];try{lista=shoes}catch(e){}
  const fecha=lista.reduce((d,z)=>z.auto&&z.auto>d?z.auto:d,'');
  return{marcas,fecha,nuevas:fecha?lista.filter(z=>z.auto===fecha&&marcas.includes(z.brand)).sort((a,b)=>a.brand.localeCompare(b.brand,'es')||a.name.localeCompare(b.name,'es')):[]};
}
function avisoMarcas(){
  const {marcas,fecha,nuevas}=novedadesMarcas();
  if(!marcas.length||!fecha)return '';
  if(!nuevas.length)return `<p class="me-help">Nada nuevo de tus marcas en la actualización del ${mpFecha(fecha)}.</p>`;
  return `<div class="me-aviso"><p><b>${nuevas.length===1?'1 zapatilla nueva':nuevas.length+' zapatillas nuevas'} de tus marcas</b> · ${mpFecha(fecha)}</p><ul>${nuevas.map(z=>`<li><a href="${esc(window.fichaUrl?window.fichaUrl(z.id):'#ficha/'+z.id)}"><span class="me-fav-brand">${esc(z.brand)}</span> ${esc(z.name)}</a></li>`).join('')}</ul></div>`;
}
function favoritas(orden){
  const f=Favoritos.leer(),cat=catalogo(),porId=new Map(cat.map(z=>[z.id,z]));
  const marcas=[...new Set(cat.map(z=>z.brand).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'es'));
  const lista=f.zapatillas.map(x=>({...x,z:porId.get(x.id)})).filter(x=>x.z);
  orden=orden||'fecha';
  lista.sort(orden==='marca'?(a,b)=>a.z.brand.localeCompare(b.z.brand,'es')||a.z.name.localeCompare(b.z.name,'es'):(a,b)=>String(b.fecha||'').localeCompare(String(a.fecha||'')));
  const fechaTxt=d=>mpFecha(d);
  return `<section class="panel me-favs" aria-labelledby="me-favs-t" data-orden="${orden}"><h2 id="me-favs-t">Tus marcas y zapatillas favoritas</h2>${AVISO_NEUTRAL}
  <fieldset class="me-marcas"><legend class="input-label">Tus marcas</legend><p class="me-help">Pulsa las marcas que te interesan y aquí verás las zapatillas suyas que trae la última actualización de Novedades. Se guardan en este dispositivo.</p>
  <div class="chips">${marcas.map(m=>`<button type="button" class="chip" data-marca="${esc(m)}" aria-pressed="${f.marcas.includes(m)}">${esc(m)}</button>`).join('')}</div></fieldset>
  <div id="me-aviso-marcas" role="status">${avisoMarcas()}</div>
  <h3 class="me-favs-sub">Zapatillas guardadas <span class="me-count">(${lista.length})</span></h3>
  <p class="me-help">Si la actualización de la semana trae una versión nueva de una zapatilla guardada, la verás en <a href="#novedades">Novedades</a>, en «En detalle».</p>
  ${lista.length?`<div class="chips me-orden" role="group" aria-label="Ordenar"><button type="button" class="chip" data-orden="fecha" aria-pressed="${orden==='fecha'}">Por fecha</button><button type="button" class="chip" data-orden="marca" aria-pressed="${orden==='marca'}">Por marca</button></div>
  <ul class="me-favlist">${lista.map(x=>`<li><a href="${window.fichaUrl?window.fichaUrl(x.z.id):'#ficha/'+esc(x.z.id)}"><span class="me-fav-brand">${esc(x.z.brand)}</span> ${esc(x.z.name)}</a><span class="me-fav-date">Guardada el ${fechaTxt(x.fecha)}</span><button type="button" class="button me-fav-del" data-quitar="${esc(x.z.id)}" aria-label="Quitar ${esc(x.z.brand+' '+x.z.name)} de tus favoritas">Quitar</button></li>`).join('')}</ul>`
  :`<p class="me-empty">Todavía no has guardado ninguna. Abre cualquier ficha de la <a href="#modelos">biblioteca de modelos</a> y pulsa <b>☆ Guardar</b>.</p>`}
  </section>`;
}
function montarFavoritas(root){
  const sec=root.querySelector('.me-favs');if(!sec)return;
  sec.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.marca){const f=Favoritos.leer(),m=b.dataset.marca,i=f.marcas.indexOf(m);if(i>=0)f.marcas.splice(i,1);else f.marcas.push(m);Favoritos.guardar(f);b.setAttribute('aria-pressed',i<0);sec.querySelector('#me-aviso-marcas').innerHTML=avisoMarcas();return}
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
const mpCopiaHecha=f=>{try{localStorage.setItem(MisZapatillas.CLAVE_COPIA,f)}catch(e){}};
function crearCopia(){return{app:'sueleando',tipo:'mi-espacio',version:4,fecha:mpHoy(),datos:{perfil:Almacen.leer(),favoritos:Favoritos.leer(),plan:leerPlan(),historial:mpHistory(),estados:mpStates(),zapatillas:MisZapatillas.leer(),entrenos:MisEntrenos.leer()}}}
function validarCopia(o){
  if(!o||o.app!=='sueleando'||o.tipo!=='mi-espacio'||![1,2,3,4].includes(o.version)||!o.datos||typeof o.datos!=='object')return null;
  const txt=(v,n=80)=>typeof v==='string'||typeof v==='number'?String(v).slice(0,n):'';
  const fechaOk=v=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v);
  const idOk=v=>typeof v==='string'&&/^[a-z0-9-]{1,80}$/.test(v);
  const d=o.datos;let perfil=null;if(o.version>=2&&(!Array.isArray(d.historial)||!d.estados||typeof d.estados!=='object'||Array.isArray(d.estados)))return null;if(o.version>=3&&(!d.zapatillas||!Array.isArray(d.zapatillas.pares)))return null;if(o.version>=4&&(!d.entrenos||!Array.isArray(d.entrenos.tipo)))return null;
  if(d.perfil&&typeof d.perfil==='object'){perfil=perfilVacio();CAMPOS_PERFIL.forEach(k=>{if(k in d.perfil)perfil[k]=txt(d.perfil[k])});perfil.rol=perfil.rol==='entrenador'?'entrenador':'corredor';perfil.usaTP=d.perfil.usaTP===true;if(!fechaOk(perfil.creado))perfil.creado=new Date().toISOString().slice(0,10)}
  const fz=d.favoritos&&Array.isArray(d.favoritos.zapatillas)?d.favoritos.zapatillas:[];
  const favoritos={zapatillas:fz.filter(z=>z&&idOk(z.id)).map(z=>({id:z.id,fecha:fechaOk(z.fecha)?z.fecha:fechaOk(o.fecha)?o.fecha:''})).slice(0,200),
    marcas:(d.favoritos&&Array.isArray(d.favoritos.marcas)?d.favoritos.marcas:[]).filter(m=>typeof m==='string'&&m.length<=40).slice(0,60)};
  const plan=(Array.isArray(d.plan)?d.plan:[]).filter(idOk).slice(0,200);
  return{fecha:fechaOk(o.fecha)?o.fecha:'',perfil,favoritos,plan,version:o.version,historial:o.version>=2?mpSanitizeHistory(d.historial):mpHistory(),estados:Object.fromEntries(Object.entries(o.version>=2?mpSanitizeStates(d.estados):mpStates()).filter(([id])=>plan.includes(id))),pares:o.version>=3?MisZapatillas.sanear(d.zapatillas):MisZapatillas.leer(),entrenos:o.version>=4?MisEntrenos.sanear(d.entrenos):MisEntrenos.leer()};
}
function resumenCopia(c){
  const p=c.perfil,n=x=>x===1?'':'s';
  return `${p?`Perfil de <b>${esc(p.nombre||'sin nombre')}</b> (${p.rol==='entrenador'?'perfil de entrenador':'perfil de corredor'})`:'Sin perfil'} · ${c.favoritos.zapatillas.length} zapatilla${n(c.favoritos.zapatillas.length)} favorita${n(c.favoritos.zapatillas.length)} · ${c.favoritos.marcas.length} marca${n(c.favoritos.marcas.length)} · ${c.plan.length} carrera${n(c.plan.length)} en «Mi plan»${c.fecha?` · copia del ${c.fecha.split('-').reverse().join('-')}`:''} · ${c.historial.length} resultado${n(c.historial.length)}${c.version===1?' (se conserva el historial local; copia antigua)':''} · ${c.pares.pares.length} ${c.pares.pares.length===1?'par':'pares'} en «Mis zapatillas»${c.version<3?' (se conservan los de este navegador; copia antigua)':''}${c.version>=4?` · ${c.entrenos.tipo.length} ${c.entrenos.tipo.length===1?'sesión':'sesiones'} en tu semana tipo`:''}`;
}
function copia(){
  return `<section class="panel me-copia" aria-labelledby="me-copia-t"><h2 id="me-copia-t">Copia de seguridad</h2>
  <p>Tus datos solo están en este navegador. Si borras el historial o cambias de móvil, se pierden. Descarga una copia y guárdala; después puedes cargarla aquí o en otro dispositivo.</p>
  <p class="me-help">La copia incluye tu perfil, tus zapatillas con sus km, tus entrenos, tus marcas y zapatillas favoritas, las carreras de «Mi plan» del Calendario con su estado y tu historial de resultados. Es un archivo de texto (.json) que no se envía a ningún sitio.</p>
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
    mpCopiaHecha(c.fecha);
    estado.textContent='Copia descargada. Guárdala en un sitio seguro.';
  });
  sec.querySelector('#me-copia-archivo').addEventListener('change',e=>{
    const f=e.target.files&&e.target.files[0];e.target.value='';previa.hidden=true;if(!f)return;
    if(f.size>3000000){estado.textContent='Ese archivo es demasiado grande para ser una copia de Mi espacio.';return}
    const r=new FileReader();
    r.onload=()=>{let c=null;try{c=validarCopia(JSON.parse(r.result))}catch(err){}
      if(!c){estado.textContent='Ese archivo no es una copia de Mi espacio de Sueleando.';return}
      estado.textContent='';previa.hidden=false;
      previa.innerHTML=`<p class="me-note"><b>Esta copia contiene:</b> ${resumenCopia(c)}.</p><p>Si la cargas, <b>reemplazará</b> lo que tienes ahora en este navegador.</p><div class="me-copia-acciones"><button type="button" class="button primary" id="me-copia-ok">Reemplazar mis datos por esta copia</button><button type="button" class="button" id="me-copia-no">Cancelar</button></div>`;
      previa.querySelector('#me-copia-no').addEventListener('click',()=>{previa.hidden=true;previa.innerHTML='';estado.textContent='No se ha cambiado nada.'});
      previa.querySelector('#me-copia-ok').addEventListener('click',()=>{
        try{const entries=[[CLAVE,c.perfil],[CLAVE_FAV,c.favoritos],[CLAVE_PLAN,c.plan],[CLAVE_HIST,c.historial],[CLAVE_ESTADOS,c.estados],[MisZapatillas.CLAVE,c.pares],[MisEntrenos.CLAVE,c.entrenos]];const prior=entries.map(([key])=>[key,localStorage.getItem(key)]);try{entries.forEach(([key,value])=>value===null?localStorage.removeItem(key):localStorage.setItem(key,JSON.stringify(value)))}catch(e){prior.forEach(([key,value])=>{try{value===null?localStorage.removeItem(key):localStorage.setItem(key,value)}catch(err){}});throw e}}catch(err){estado.textContent='Este navegador no deja guardar datos (quizá estás en modo privado).';return}
        if(c.version>=3&&c.fecha)mpCopiaHecha(c.fecha);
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
    <figure class="me-chart"><figcaption class="me-chart-t"><b>Forma y cansancio</b> <span>en puntos de carga: cuanto más alto, más entrenamiento acumulado</span></figcaption>
    <svg id="me-svg" viewBox="0 0 720 260" role="img" aria-label="Forma y cansancio día a día"></svg></figure>
    <figure class="me-chart"><figcaption class="me-chart-t"><b>Frescura</b> <span>en % de tu forma: por debajo de 0 llegas cargado; por encima, descansado</span></figcaption>
    <svg id="me-svg2" viewBox="0 0 720 200" role="img" aria-label="Frescura en porcentaje de la forma, día a día"></svg></figure>
    <label class="me-dia-sel"><span class="input-label">Elige un día para ver sus datos</span><input type="range" id="me-dia-sel" min="0" max="0" value="0"></label>
    <p class="me-dia" id="me-dia" aria-live="polite"></p>
    <p class="me-help">Las franjas de frescura son orientativas, una referencia práctica y no un estándar. Describen la carga; no dicen nada sobre lesiones ni sobre tu salud. Entre paréntesis van las siglas que usa TrainingPeaks: forma (CTL), cansancio (ATL) y frescura (TSB).</p>
    <details class="accordion"><summary>Cómo se calcula</summary>
      <p>La carga de una sesión es horas × intensidad² × 100. La intensidad sale de la zona: va de 0,55 en zona 1 a 1,05 en zona 5, así que una hora en zona 2 suma unos ${tssHora(2)} puntos y una hora en zona 4, unos ${tssHora(4)}.</p>
      <p>La forma física es una media de la carga diaria que pesa más lo reciente, con una constante de 42 días; la fatiga, la misma media con 7 días. La frescura de hoy es la forma física de ayer menos la fatiga de ayer. Es el mismo modelo que usa TrainingPeaks, pero nuestras cargas por zona son aproximadas: los valores no coincidirán exactamente con los suyos.</p>
      <p>Frescura negativa significa que estás cargando más de lo que tu cuerpo tiene asimilado; positiva, que llegas descansado. Para competir se suele buscar una frescura ligeramente positiva.</p>
      <p>El gráfico de frescura la muestra en porcentaje de tu forma (frescura ÷ forma). Así, «−20 %» quiere decir que tu cansancio supera a tu forma en una quinta parte, tengas mucha o poca forma. Si la forma es casi 0, el porcentaje no se calcula.</p>
    </details>
  </section></div>`;
}

/* modelo de carga: CTL (42 d), ATL (7 d), TSB = CTL(ayer) − ATL(ayer) */
function serie(tssDia,ctl0){
  let ctl=ctl0||0,atl=ctl0||0;const out=[];
  tssDia.forEach((t,i)=>{const tsb=ctl-atl;ctl+=(t-ctl)/42;atl+=(t-atl)/7;out.push({d:i,tss:t,ctl,atl,tsb})});
  out.ctl0=ctl0||0;return out;
}
/* Frescura relativa: TSB ÷ CTL. Si la forma es casi 0, el % no tiene sentido. */
const pctFresc=d=>d.ctl>=5?d.tsb/d.ctl*100:null;
const FRANJAS=[{a:-999,b:-30,t:'Muy cargado',c2:'Muy carg.',c:'#f3dfe5'},{a:-30,b:-10,t:'Cargado',c2:'Cargado',c:'#f8ecef'},{a:-10,b:5,t:'Equilibrio',c2:'Equilibrio',c:'#eef3ea'},{a:5,b:25,t:'Fresco',c2:'Fresco',c:'#e7f0fa'},{a:25,b:999,t:'Muy descansado',c2:'Muy desc.',c:'#f1f1ee'}];
const franja=v=>v==null?null:FRANJAS.find(f=>v>=f.a&&v<f.b);
const signo=v=>(v>0?'+':v<0?'−':'')+fmt(Math.abs(v));
const pts=v=>`${fmt(v)} ${Math.round(Math.abs(v))===1?'punto':'puntos'}`;
let ultimoGrafico=null;
function dibujar(svg,datos,etiquetas,nombreDia){
  const svg2=document.querySelector('#me-svg2'),n=datos.length;
  if(!n){svg.innerHTML='';if(svg2)svg2.innerHTML='';ultimoGrafico=null;return}
  // El dibujo mide lo mismo que su hueco: así la letra de 13 px se ve a 13 px en cualquier pantalla.
  const ancho=Math.round(svg.clientWidth)||720,movil=ancho<500,W=ancho,L=52,R=movil?100:120,T=12,B=30;
  const x=i=>L+(W-L-R)*i/Math.max(1,n-1);
  const et2=movil?etiquetas.filter((_,k)=>k%3===0):etiquetas;
  const ticks=(H)=>et2.map(([i,t])=>`<text x="${x(i)}" y="${H-B+18}" text-anchor="middle" font-size="13" fill="#5b6870">${t}</text>`).join('');
  const H=movil?220:260;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  let mx=Math.max(10,...datos.flatMap(d=>[d.ctl,d.atl]));mx=Math.ceil(mx/10)*10;
  const y=v=>T+(H-T-B)*(mx-v)/mx,paso=10*Math.ceil(mx/50);
  let g='';for(let v=0;v<=mx;v+=paso)g+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="#e3ded6"/><text x="${L-6}" y="${y(v)+4}" text-anchor="end" font-size="13" fill="#5b6870">${v}</text>`;
  const path=(k,yy)=>datos.map((d,i)=>(i?'L':'M')+x(i).toFixed(1)+','+yy(d[k]).toFixed(1)).join('');
  const u=datos[n-1];let yc=y(u.ctl),ya=y(u.atl);if(Math.abs(yc-ya)<17){const m=(yc+ya)/2,s2=yc<=ya?-1:1;yc=m+s2*8.5;ya=m-s2*8.5}
  svg.innerHTML=`${g}${ticks(H)}<path d="${path('atl',y)}" fill="none" stroke="#d8577e" stroke-width="2"/><path d="${path('ctl',y)}" fill="none" stroke="#2f6fd6" stroke-width="3"/>
  <text x="${W-R+6}" y="${yc+4}" font-size="13" font-weight="700" fill="#2f6fd6">Forma ${fmt(u.ctl)}</text><text x="${W-R+6}" y="${ya+4}" font-size="13" font-weight="700" fill="#b23c63">Cansancio ${fmt(u.atl)}</text>
  <line class="me-cursor" x1="0" x2="0" y1="${T}" y2="${H-B}" stroke="#1d2a30" stroke-dasharray="3 3" visibility="hidden"/>`;
  if(svg2){
    const H2=movil?180:200;svg2.setAttribute('viewBox',`0 0 ${W} ${H2}`);
    const ps=datos.map(pctFresc),val=ps.filter(v=>v!=null);
    const top=Math.max(30,Math.ceil(Math.max(0,...val)/10)*10),bot=Math.min(-40,Math.floor(Math.min(0,...val)/10)*10);
    const y2=v=>T+(H2-T-B)*(top-Math.max(bot,Math.min(top,v)))/(top-bot);
    let f='';FRANJAS.forEach(b=>{const y0=y2(Math.min(top,b.b)),y1=y2(Math.max(bot,b.a));if(y1-y0>1)f+=`<rect x="${L}" y="${y0}" width="${W-L-R}" height="${y1-y0}" fill="${b.c}"/>${y1-y0>13?`<text x="${W-R+6}" y="${(y0+y1)/2+4}" font-size="13" fill="#5b6870">${movil?b.c2:b.t}</text>`:''}`});
    let gy='';for(let v=bot;v<=top;v+=10*Math.ceil((top-bot)/60))gy+=`<text x="${L-6}" y="${y2(v)+4}" text-anchor="end" font-size="13" fill="#5b6870">${v>0?'+':''}${v}%</text>`;
    let d2='',ab=false;ps.forEach((v,i)=>{if(v==null){ab=false;return}d2+=(ab?'L':'M')+x(i).toFixed(1)+','+y2(v).toFixed(1);ab=true});
    svg2.innerHTML=`${f}<line x1="${L}" x2="${W-R}" y1="${y2(0)}" y2="${y2(0)}" stroke="#8a959b"/>${gy}${ticks(H2)}<path d="${d2}" fill="none" stroke="#a87e00" stroke-width="2.5"/>
    <line class="me-cursor" x1="0" x2="0" y1="${T}" y2="${H2-B}" stroke="#1d2a30" stroke-dasharray="3 3" visibility="hidden"/>`;
  }
  ultimoGrafico={datos,nombreDia,x,W,L,R};
  const sel=document.querySelector('#me-dia-sel');if(sel){sel.max=n-1;if(+sel.value>n-1||sel.dataset.auto!=='no')sel.value=n-1;mostrarDia(+sel.value)}
}
function mostrarDia(i){
  const g=ultimoGrafico,out=document.querySelector('#me-dia');if(!g||!out)return;
  i=Math.max(0,Math.min(g.datos.length-1,i));const d=g.datos[i],base=g.datos.ctl0??g.datos[0].ctl,p=pctFresc(d),fr=franja(p);
  document.querySelectorAll('.me-cursor').forEach(l=>{l.setAttribute('x1',g.x(i));l.setAttribute('x2',g.x(i));l.setAttribute('visibility','visible')});
  const sube=base>=5?` (${signo((d.ctl/base-1)*100)} % desde el inicio)`:'';
  out.innerHTML=`<b>${g.nombreDia(i)}:</b> forma ${fmt(d.ctl)}${sube}, cansancio ${fmt(d.atl)}, frescura ${p==null?'sin calcular (tu forma aún es casi 0)':`${signo(p)} % de tu forma → <b>${fr.t.toLowerCase()}</b>`}.`;
}
function resumenStats(el,datos){
  const n=datos.length,base=datos.ctl0??datos[0].ctl,u=datos[n-1],sem=Math.max(1,n/7);
  const iMax=datos.reduce((m,d,i)=>d.atl>datos[m].atl?i:m,0),p=pctFresc(u),fr=franja(p);
  const m=(t,v,s)=>`<div class="metric"><small>${t}</small><strong>${v}</strong><span>${s}</span></div>`;
  const forma=base>=5?m('Tu forma (CTL)',`${signo((u.ctl/base-1)*100)} %`,`pasa de ${fmt(base)} a ${pts(u.ctl)}`):m('Tu forma (CTL)',pts(u.ctl),'empezabas casi de 0');
  const ritmo=base>=5?m('Cada semana',`${signo((Math.pow(u.ctl/base,1/sem)-1)*100)} %`,'de forma, de media'):m('Cada semana',`${signo((u.ctl-base)/sem)} ${Math.round(Math.abs((u.ctl-base)/sem))===1?'punto':'puntos'}`,'de forma, de media');
  el.innerHTML=forma+ritmo+m('Cansancio más alto (ATL)',pts(datos[iMax].atl),ultimoGrafico?ultimoGrafico.nombreDia(iMax):'')+
    m('Frescura el último día (TSB)',p==null?'—':`${signo(p)} %`,p==null?'tu forma aún es casi 0':`de tu forma → ${fr.t.toLowerCase()}`);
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
    dibujar($('#me-svg'),s,et,i=>`Semana ${Math.floor(i/7)+1}, ${DIAS[i%7].toLowerCase()}`);resumenStats($('#me-stats'),s);
  }
  function calcCsv(){
    if(!csvDatos){dibujar($('#me-svg'),[],[]);$('#me-stats').innerHTML='';const o=$('#me-dia');if(o)o.textContent='';return}
    const s=serie(csvDatos.tss,num($('#me-ctl0').value)||0);
    const et=[];const step=Math.max(1,Math.ceil(s.length/8));for(let i=0;i<s.length;i+=step)et.push([i,csvDatos.fechas[i].slice(8)+'-'+csvDatos.fechas[i].slice(5,7)]);
    dibujar($('#me-svg'),s,et,i=>csvDatos.fechas[i].split('-').reverse().join('-'));resumenStats($('#me-stats'),s);
  }
  const calc=()=>modo==='plan'?calcPlan():calcCsv();
  const sel=$('#me-dia-sel');
  if(sel)sel.addEventListener('input',()=>{sel.dataset.auto='no';mostrarDia(+sel.value)});
  ['#me-svg','#me-svg2'].forEach(q=>{const sv=$(q);if(!sv||!sel)return;const mover=e=>{const g=ultimoGrafico;if(!g)return;const r=sv.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*g.W;const i=Math.round((px-g.L)/(g.W-g.L-g.R)*(g.datos.length-1));if(i<0||i>g.datos.length-1)return;sel.value=i;sel.dataset.auto='no';mostrarDia(i)};sv.addEventListener('pointermove',mover);sv.addEventListener('pointerdown',mover)});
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
function render(){mpRefresh(document.querySelector('#contenido')?.dataset.param||'datos')}
function actualizarBoton(){
  const b=document.querySelector('.me-btn');if(!b)return;const p=Almacen.leer();
  b.querySelector('.me-btn-txt').textContent=p&&p.nombre?p.nombre:'Mi espacio';
  b.classList.toggle('me-on',!!p);
}
function html(param){return param==='carga'?carga():dashboard(param)}
function montar(root,param){if(param==='carga')montarCarga(root.querySelector('.me')||root);else{const d=root.querySelector('.me-dashboard');if(d)mpMount(d,param)}}
window.MiEspacio={html,montar,montarFicha,actualizarBoton,Almacen,Favoritos};
document.addEventListener('DOMContentLoaded',actualizarBoton);
})();
