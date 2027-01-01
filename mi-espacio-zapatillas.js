/* Mi espacio · Mis zapatillas: los pares que tiene el lector, con sus kilómetros.
   Un par no es un modelo: se pueden tener dos pares iguales, así que cada uno lleva su propio id.
   Es una lista distinta de «Favoritos», que guarda modelos que interesan.
   Los km de un par = los que traía al darlo de alta (kmInicio) + las sumas que apunta el lector.
   El rango de vida útil es siempre orientativo y sale de la ficha o de la familia de la espuma. */
(function(){
'use strict';
const CLAVE='sueleando:zapatillas:v1', CLAVE_COPIA='sueleando:copia-fecha:v1';
const USOS=['Diario','Ritmo','Competición','Trail'];
const USO_POR_ESTILO=['Diario','Diario','Diario','Ritmo','Competición','Trail'];   /* mismo orden que segmentNames */
/* Rangos de partida de la biblioteca de espumas (scripts/espumas-km.json, aprobada por Nico el 07-12-2026). */
const FAMILIAS={
  eva:['EVA o EVA modificada',600,900],
  'eva-sc':['EVA supercrítica',500,800],
  etpu:['TPU en perlas (eTPU)',800,1100],
  atpu:['TPU alifático (A-TPU)',500,800],
  tpee:['TPEE',500,800],
  peba:['PEBA',400,600],
  'peba-eva':['Mezcla de PEBA y EVA',500,750]
};
const MAX_PARES=100, MAX_SUMAS=2000;
const fechaOk=v=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&!isNaN(Date.parse(v))&&new Date(v+'T00:00:00Z').toISOString().slice(0,10)===v;
const idOk=v=>typeof v==='string'&&/^[a-z0-9-]{1,100}$/.test(v);
const r1=n=>Math.round(n*100)/100;
const txt=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
const nuevoId=p=>p+'-'+(globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2));
const numero=v=>{const s=String(v??'').trim().replace(',','.');return /^\d+(\.\d+)?$/.test(s)?r1(Number(s)):null};
const kmTxt=n=>new Intl.NumberFormat('es-ES',{maximumFractionDigits:1,useGrouping:true}).format(n);

/* Solo entra lo que esta página sabe leer: sirve para lo guardado y para las copias de seguridad. */
function sanear(d){
  const vistos=new Set(), lista=d&&Array.isArray(d.pares)?d.pares:[];
  const pares=lista.filter(p=>p&&idOk(p.id)&&txt(p.nombre,80)&&!vistos.has(p.id)&&vistos.add(p.id)).slice(0,MAX_PARES).map(p=>{
    const ids=new Set();
    return {id:p.id,modelo:idOk(p.modelo)?p.modelo:'',nombre:txt(p.nombre,80),apodo:txt(p.apodo,30),
      uso:USOS.includes(p.uso)?p.uso:'Diario',espuma:Object.hasOwn(FAMILIAS,p.espuma)?p.espuma:'',
      kmInicio:typeof p.kmInicio==='number'&&p.kmInicio>=0&&p.kmInicio<=5000?r1(p.kmInicio):0,
      alta:fechaOk(p.alta)?p.alta:'',retirada:fechaOk(p.retirada)?p.retirada:'',
      sumas:(Array.isArray(p.sumas)?p.sumas:[]).filter(s=>s&&idOk(s.id)&&fechaOk(s.fecha)&&typeof s.km==='number'&&s.km>0&&s.km<=500&&!ids.has(s.id)&&ids.add(s.id)).slice(0,MAX_SUMAS).map(s=>({id:s.id,fecha:s.fecha,km:r1(s.km)}))};
  });
  return {pares,completas:!!(d&&d.completas===true)};
}
const leer=()=>{try{return sanear(JSON.parse(localStorage.getItem(CLAVE)))}catch(e){return sanear(null)}};
const guardar=d=>{try{localStorage.setItem(CLAVE,JSON.stringify(d));return true}catch(e){return false}};
const kmDe=p=>r1(p.kmInicio+p.sumas.reduce((t,s)=>t+s.km,0));
const activos=d=>d.pares.filter(p=>!p.retirada);

/* ---------- rango orientativo ---------- */
function rangoFamilia(valor){
  const v=String(valor||'');
  if(/TPE \+ EVA/.test(v))return FAMILIAS.eva.slice(1);
  const partes=v.split(' + ').map(x=>/eTPU|perlas/i.test(x)?FAMILIAS.etpu:/A-TPU|alifático/i.test(x)?FAMILIAS.atpu:/TPEE/.test(x)?FAMILIAS.tpee:/PEBA/.test(x)?FAMILIAS.peba:/EVA supercrítica/i.test(x)?FAMILIAS['eva-sc']:/EVA/.test(x)?FAMILIAS.eva:null);
  return partes.length&&partes.every(Boolean)?media(partes.map(x=>x.slice(1))):null;
}
const media=l=>[0,1].map(i=>Math.round(l.reduce((t,x)=>t+x[i],0)/l.length/50)*50);
/* Las versiones anteriores no llevan km en su ficha: se usa el rango de la familia de su espuma.
   Si la espuma ha cambiado de familia entre modelos y los rangos no coinciden, no se adivina. */
function rangoModelo(z){
  if(!z)return null;
  if(Array.isArray(z.km))return {km:z.km.slice(0,2),de:'ficha'};
  if(/DNA Loft(?! v3)/.test(z.foam||''))return null;   /* la familia de la biblioteca es la de la v3; las anteriores tenían otra mezcla */
  let espumas=[];try{espumas=foamsIn(z.foam)}catch(e){}
  if(!espumas.length){const km=/^(EVA|PEBA|TPEE|eTPU)\b/.test(z.foam||'')?rangoFamilia(z.foam.split(' + ')[0]):null;return km&&{km,de:'familia'}}
  const rangos=espumas.slice(0,2).map(f=>{const r=[...new Set(foamFamilies(f).map(x=>{const k=rangoFamilia(x.value);return k?k.join('-'):'?'}))];return r.length===1&&r[0]!=='?'?r[0].split('-').map(Number):null});
  return rangos.every(Boolean)?{km:media(rangos),de:'familia'}:null;
}
function rangoPar(p,porId){
  return rangoModelo(porId.get(p.modelo))||(p.espuma?{km:FAMILIAS[p.espuma].slice(1),de:'familia'}:null);
}

/* ---------- vistas ---------- */
const mapa=h=>new Map(h.catalogo().map(z=>[z.id,z]));
function barra(p,r){
  const km=kmDe(p),[a,b]=r.km,max=Math.max(b*1.15,km*1.04),pc=n=>(n/max*100).toFixed(1)+'%';
  const estado=km<a?'Por debajo del rango':km<=b?'Dentro del rango':'Por encima del rango';
  return '<div class="mz-bar" aria-hidden="true"><i class="mz-rango" style="left:'+pc(a)+';width:'+pc(b-a)+'"></i><i class="mz-km" style="width:'+pc(km)+'"></i></div><p class="mz-txt"><b>'+estado+'</b> orientativo de su espuma: <span>'+a+'–'+b+' km</span></p>';
}
function filaPar(p,porId,h){
  const z=porId.get(p.modelo),r=rangoPar(p,porId),nombre=h.esc(p.nombre),etiqueta=h.esc(p.nombre+(p.apodo?' ('+p.apodo+')':''));
  return '<div class="mz-par" data-par="'+h.esc(p.id)+'"><div class="mz-top"><div class="mp-copy"><strong>'+(z?'<a href="'+h.esc(window.fichaUrl?window.fichaUrl(z.id):'#ficha/'+z.id)+'">'+nombre+'</a>':nombre)+(p.apodo?' <span class="mz-apodo">'+h.esc(p.apodo)+'</span>':'')+'</strong></div><div class="mz-total"><strong>'+kmTxt(kmDe(p))+'</strong> km</div></div>'
    +(r?barra(p,r):'<p class="mz-txt">Sin rango orientativo: falta saber su espuma. Contamos solo los km.</p>')
    +'<div class="mz-acc">'+(p.retirada?'<span class="mz-ret">Retirada el '+h.esc(h.fecha(p.retirada))+'</span><button class="mp-btn" type="button" data-mz-volver aria-label="Volver a usar '+etiqueta+'">Volver a usar</button>':'<button class="mp-btn" type="button" data-mz-sumar aria-label="Sumar km a '+etiqueta+'">'+h.icono('plus')+'Sumar km</button>')
    +'<button class="mp-btn mp-quiet" type="button" data-mz-editar aria-label="Editar '+etiqueta+'">Editar</button>'+(p.retirada?'':'<button class="mp-btn mp-quiet" type="button" data-mz-retirar aria-label="Retirar '+etiqueta+'">Retirar</button>')+'</div></div>';
}
function recordatorio(h){
  let f=null;try{f=localStorage.getItem(CLAVE_COPIA)}catch(e){}
  const dias=fechaOk(f)?Math.round((Date.parse(h.hoy())-Date.parse(f))/864e5):null;
  return '<p class="mz-nota'+(dias===null||dias>30?' mz-ojo':'')+'"><b>Tus pares solo están en este navegador.</b> Se pierden si borras sus datos, y Safari puede borrarlos si pasas 7 días sin entrar en la web. '+(dias===null?'Todavía no has descargado una copia.':'Última copia: '+h.esc(h.fecha(f))+'.')+' <a href="#mi-espacio/ajustes">Descargar copia</a></p>';
}
const boton=h=>'<button class="mp-btn mp-primary" type="button" data-mz-nuevo>'+h.icono('plus')+'Añadir par</button>';
function html(h){
  const d=leer(),porId=mapa(h),vivos=activos(d),retiradas=d.pares.filter(p=>p.retirada),peso=Number(String(h.perfil()?.peso||'').replace(',','.'));
  if(!d.pares.length)return h.tarjeta('Añade tu primer par','<div class="mp-card-body"><p>Carga todas las zapatillas con las que corres, también las que ya tienen kilómetros. Así cada par lleva su cuenta y la puedes comparar con el rango orientativo de su espuma.</p><div class="mz-vacio">'+boton(h)+'</div></div>');
  const grupos=USOS.map(u=>[u,vivos.filter(p=>p.uso===u)]).filter(g=>g[1].length).map(([u,l])=>h.tarjeta(u,'<div class="mp-card-body">'+l.map(p=>filaPar(p,porId,h)).join('')+'</div>','<span class="mz-n">'+l.length+(l.length===1?' par':' pares')+'</span>'));
  return (d.completas?'':'<div class="mz-aviso"><p><b>¿Están todos tus pares?</b> Si falta uno, sus km se quedan sin contar o se suman a otro.</p><button class="mp-btn" type="button" data-mz-completas>Ya están todos</button></div>')
    +(grupos.length?'<div class="mz-grupos">'+grupos.join('')+'</div>':'')
    +(retiradas.length?'<details class="mp-card mz-retiradas"><summary>Retiradas ('+retiradas.length+')</summary><div class="mp-card-body">'+retiradas.map(p=>filaPar(p,porId,h)).join('')+'</div></details>':'')
    +'<p class="mz-nota">El rango es una estimación para un corredor de 60 a 80 kg en asfalto. No es una medición de tu par ni una fecha de cambio.'+(peso&&(peso<60||peso>80)?' El peso de «Mis datos» queda fuera de ese margen, así que en tu caso orienta menos.':'')+' <a href="#espumas/metodo">Cómo lo calculamos</a></p>'+recordatorio(h);
}
/* Tarjeta del Resumen. Sin pares cargados, es el aviso para cargarlos. */
function resumen(h){
  const d=leer(),l=activos(d).map(p=>[p,kmDe(p)]).sort((a,b)=>b[1]-a[1]),enlace='<a class="mp-link" href="#mi-espacio/zapatillas">'+(l.length?'Ver todas':'Añadir')+h.icono('arrow')+'</a>';
  return h.tarjeta('Mis zapatillas','<div class="mp-card-body">'+(l.length?l.slice(0,3).map(([p,km])=>'<div class="mp-tool"><div class="mp-copy"><strong>'+h.esc(p.nombre)+'</strong><small>'+h.esc([p.uso,p.apodo].filter(Boolean).join(' · '))+'</small></div><div class="mz-total"><strong>'+kmTxt(km)+'</strong> km</div></div>').join(''):'<div class="mp-empty">Carga todos tus pares para llevar la cuenta de sus km.</div>')+'</div>',enlace,'mp-favorite');
}

/* ---------- formularios ---------- */
const campo=(t,c,ayuda='')=>'<label>'+t+c+(ayuda?'<small>'+ayuda+'</small>':'')+'</label>';
const pie=t=>'<p class="mp-form-error" role="alert"></p><div class="mp-dialog-actions"><button class="mp-btn" type="button" data-mp-close>Cancelar</button><button class="mp-btn mp-primary" type="submit">'+t+'</button></div>';
function formPar(dlg,h,p){
  const cat=h.catalogo(),nombreDe=z=>z.brand+' '+z.name,norm=s=>s.trim().toLowerCase().replace(/\s+/g,' '),porNombre=new Map(cat.map(z=>[norm(nombreDe(z)),z]));
  const lista=[...new Set(cat.map(nombreDe))].sort((a,b)=>a.localeCompare(b,'es'));
  dlg.innerHTML='<h2 id="mp-dialog-title">'+(p?'Editar par':'Añadir un par')+'</h2><form data-mz-form novalidate>'
    +campo('Modelo','<input name="nombre" maxlength="80" list="mz-modelos" autocomplete="off" placeholder="Marca y modelo" value="'+h.esc(p?p.nombre:'')+'">')+'<datalist id="mz-modelos">'+lista.map(n=>'<option value="'+h.esc(n)+'">').join('')+'</datalist><small data-mz-info role="status"></small>'
    +'<div data-mz-espuma>'+campo('Espuma','<select name="espuma"><option value="">No lo sé</option>'+Object.entries(FAMILIAS).map(([k,f])=>'<option value="'+k+'"'+(p&&p.espuma===k?' selected':'')+'>'+f[0]+'</option>').join('')+'</select>','Si la sabes, te mostramos su rango orientativo.')+'</div>'
    +campo('Para qué lo usas','<select name="uso">'+USOS.map(u=>'<option'+(p&&p.uso===u?' selected':'')+'>'+u+'</option>').join('')+'</select>')
    +'<div class="mp-pair">'+campo(p?'Km antes de apuntarlo aquí':'Km que ya lleva','<input name="km" inputmode="decimal" maxlength="7" value="'+(p?String(p.kmInicio).replace('.',','):'0')+'">')+campo('Apodo (opcional)','<input name="apodo" maxlength="30" autocomplete="off" placeholder="las azules" value="'+h.esc(p?p.apodo:'')+'">')+'</div><small>El apodo distingue dos pares del mismo modelo.</small>'
    +pie(p?'Guardar cambios':'Añadir par')+(p?'<button class="mp-btn mp-danger" type="button" data-mz-borrar>Borrar este par y sus km</button>':'')+'</form>';
  const f=dlg.querySelector('form'),info=f.querySelector('[data-mz-info]'),esp=f.querySelector('[data-mz-espuma]');let usoTocado=!!p;
  const mirar=()=>{const z=porNombre.get(norm(f.nombre.value)),r=rangoModelo(z);
    info.textContent=!f.nombre.value.trim()?'':z?(r?'Rango orientativo de su espuma: '+r.km.join('–')+' km'+(r.de==='familia'?' (general de la familia).':'.'):'Está en Sueleando, pero sin rango para su espuma.'):'No tiene ficha en Sueleando. Puedes añadirlo igual.';
    esp.hidden=!!r;if(z&&!usoTocado)f.uso.value=USO_POR_ESTILO[z.segment]||'Diario'};
  f.nombre.addEventListener('input',mirar);f.uso.addEventListener('change',()=>{usoTocado=true});mirar();
  dlg.dataset.par=p?p.id:'';dlg._modelo=()=>{const z=porNombre.get(norm(f.nombre.value));return z?{modelo:z.id,nombre:nombreDe(z),rango:!!rangoModelo(z)}:{modelo:'',nombre:f.nombre.value.trim().replace(/\s+/g,' '),rango:false}};
  if(!dlg.open)dlg.showModal();
}
function formKm(dlg,h,p,mensaje=''){
  const ult=p.sumas.map((s,i)=>[s,i]).sort((a,b)=>b[0].fecha.localeCompare(a[0].fecha)||b[1]-a[1]).slice(0,5).map(x=>x[0]);
  dlg.innerHTML='<h2 id="mp-dialog-title">Sumar km</h2><p class="mz-quien">'+h.esc(p.nombre+(p.apodo?' · '+p.apodo:''))+' · '+kmTxt(kmDe(p))+' km</p><form data-mz-km novalidate><div class="mp-pair">'+campo('Km','<input name="km" inputmode="decimal" maxlength="6" placeholder="8,5">')+campo('Fecha','<input name="fecha" type="date" max="'+h.hoy()+'" value="'+h.hoy()+'">')+'</div>'+pie('Sumar')+'</form>'
    +(ult.length?'<h3 class="mz-ult">Últimos apuntes</h3><ul class="mz-lista">'+ult.map(s=>'<li><span>'+h.esc(h.fecha(s.fecha))+' · <b>'+kmTxt(s.km)+' km</b></span><button class="mp-btn mp-quiet" type="button" data-mz-quitar="'+h.esc(s.id)+'" aria-label="Quitar '+kmTxt(s.km)+' km del '+h.esc(h.fecha(s.fecha))+'">Quitar</button></li>').join('')+'</ul>':'')+'<p class="mz-txt" role="status">'+mensaje+'</p>';
  dlg.dataset.par=p.id;if(!dlg.open)dlg.showModal();
}
function montar(root,h,refrescar){
  const dlg=root.querySelector('.mp-dialog'),FALLO='No se han podido guardar los cambios en este navegador.';
  /* Se lee justo antes de escribir, por si hay otra pestaña abierta. */
  const cambiar=(id,fn)=>{const d=leer(),p=d.pares.find(x=>x.id===id);if(!p)return false;fn(p,d);return guardar(d)};
  const buscar=id=>leer().pares.find(p=>p.id===id);
  const fin=(ok,msg,foco)=>{if(ok){if(dlg.open)dlg.close();refrescar(msg,foco)}else{const e=dlg.open&&dlg.querySelector('.mp-form-error');if(e)e.textContent=FALLO;else root.querySelector('.mp-notice').textContent=FALLO}};
  let tocado=false;
  dlg.addEventListener('close',()=>{if(tocado){tocado=false;if(root.isConnected)refrescar('Apunte quitado.')}});
  root.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;const k=b.dataset,id=b.closest('[data-par]')?.dataset.par;
    if('mzNuevo' in k)formPar(dlg,h,null);
    else if('mzCompletas' in k){const d=leer();d.completas=true;fin(guardar(d),'Lista completa. Si compras otro par, añádelo aquí.')}
    else if('mzSumar' in k){const p=buscar(id);if(p)formKm(dlg,h,p)}
    else if('mzEditar' in k){const p=buscar(id);if(p)formPar(dlg,h,p)}
    else if('mzRetirar' in k)fin(cambiar(id,p=>{p.retirada=h.hoy()}),'Par retirado. Sus km se conservan en «Retiradas».');
    else if('mzVolver' in k)fin(cambiar(id,p=>{p.retirada=''}),'El par vuelve a tu lista.');
    else if('mzBorrar' in k){if(!confirm('¿Borrar este par y todos sus km? No se puede deshacer. Si ya no lo usas, puedes retirarlo y conservar sus km.'))return;const d=leer();d.pares=d.pares.filter(p=>p.id!==id);fin(guardar(d),'Par borrado.')}
    else if(k.mzQuitar){if(cambiar(id,p=>{p.sumas=p.sumas.filter(s=>s.id!==k.mzQuitar)})){tocado=true;formKm(dlg,h,buscar(id),'Apunte quitado.');dlg.querySelector('input').focus()}else fin(false)}
  });
  root.addEventListener('submit',e=>{
    const f=e.target,esPar=f.hasAttribute('data-mz-form');if(!esPar&&!f.hasAttribute('data-mz-km'))return;e.preventDefault();
    const err=f.querySelector('.mp-form-error'),id=dlg.dataset.par,km=numero(f.km.value),mal=(t,c)=>{err.textContent=t;c.focus()};
    if(!esPar){
      if(km===null||km<=0||km>500)return mal('Escribe los km con un número entre 0,1 y 500.',f.km);
      if(!fechaOk(f.fecha.value)||f.fecha.value>h.hoy())return mal('Revisa la fecha: no puede ser futura.',f.fecha);
      if(buscar(id)?.sumas.length>=MAX_SUMAS)return mal('Este par ha llegado al máximo de apuntes.',f.km);
      tocado=false;return fin(cambiar(id,p=>{p.sumas.push({id:nuevoId('km'),fecha:f.fecha.value,km})}),kmTxt(km)+' km sumados.','[data-par="'+CSS.escape(id)+'"] [data-mz-sumar]');
    }
    const m=dlg._modelo();
    if(!m.nombre)return mal('Escribe la marca y el modelo.',f.nombre);
    if(km===null||km>5000)return mal('Escribe los km con un número entre 0 y 5000.',f.km);
    const datos={modelo:m.modelo,nombre:m.nombre,apodo:f.apodo.value.trim(),uso:f.uso.value,espuma:m.rango?'':f.espuma.value,kmInicio:km};
    if(id)return fin(cambiar(id,p=>Object.assign(p,datos)),'Cambios guardados.','[data-par="'+CSS.escape(id)+'"] [data-mz-editar]');
    const d=leer();if(d.pares.length>=MAX_PARES)return mal('Has llegado al máximo de '+MAX_PARES+' pares.',f.nombre);
    d.pares.push({id:nuevoId('par'),...datos,alta:h.hoy(),retirada:'',sumas:[]});fin(guardar(d),'Par añadido.','[data-mz-nuevo]');
  });
}
window.MisZapatillas={CLAVE,CLAVE_COPIA,MAX_SUMAS,util:{fechaOk,idOk,numero,nuevoId,kmTxt},leer,guardar,sanear,html,resumen,montar,boton,kmDe,rangoModelo};
})();
