/* Mi espacio · Entrenos: la semana del lector, con el par que usa en cada sesión.
   - «tipo» es la semana tipo. Cada sesión suya se repite todas las semanas desde su fecha «desde».
   - «registro» guarda solo las sesiones sueltas y las que el lector ha tocado (confirmada, cambiada o no hecha).
   - Una sesión está hecha si su suma está apuntada en un par de «Mis zapatillas» (id «ses-…»). No se guarda en otro
     sitio, así que los km y el estado no pueden contradecirse: si se quita el apunte, vuelve a estar por confirmar.
   Necesita mi-espacio-zapatillas.js. */
(function(){
'use strict';
const CLAVE='sueleando:entrenos:v1', Z=window.MisZapatillas;
/* tipo de sesión: nombre, grupo del par habitual y uso de «Mis zapatillas» que sale primero en la lista */
const TIPOS={rodaje:['Rodaje suave','rodaje','Diario'],larga:['Tirada larga','rodaje','Diario'],series:['Series','series','Ritmo'],ritmo:['Ritmo','series','Ritmo'],carrera:['Carrera','carrera','Competición'],montana:['Montaña','montana','Trail']};
const GRUPOS={rodaje:['Rodaje y tirada larga','Diario'],series:['Series y ritmo','Ritmo'],carrera:['Carrera','Competición'],montana:['Montaña','Trail']};
const DIAS=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
const MAX_TIPO=14, MAX_REG=3000, DIAS_ATRAS=14;
const {fechaOk,idOk,numero,nuevoId,kmTxt}=Z.util;
const kmOk=v=>typeof v==='number'&&v>0&&v<=500;
const es=(o,k)=>typeof k==='string'&&Object.hasOwn(o,k);
const mas=(f,n)=>new Date(Date.parse(f+'T00:00:00Z')+n*864e5).toISOString().slice(0,10);
const diaDe=f=>(new Date(f+'T00:00:00Z').getUTCDay()+6)%7;
const lunes=f=>mas(f,-diaDe(f));

function sanear(d){
  const t=new Set(),r=new Set(),hab=d&&d.habitual&&typeof d.habitual==='object'?d.habitual:{};
  return {
    tipo:(d&&Array.isArray(d.tipo)?d.tipo:[]).filter(s=>s&&idOk(s.id)&&s.id.length<=60&&Number.isInteger(s.dia)&&s.dia>=0&&s.dia<7&&es(TIPOS,s.tipo)&&kmOk(s.km)&&fechaOk(s.desde)&&!t.has(s.id)&&t.add(s.id)).slice(0,MAX_TIPO).map(s=>({id:s.id,dia:s.dia,tipo:s.tipo,km:s.km,desde:s.desde})),
    habitual:Object.fromEntries(Object.keys(GRUPOS).filter(g=>idOk(hab[g])).map(g=>[g,hab[g]])),
    registro:(d&&Array.isArray(d.registro)?d.registro:[]).filter(s=>s&&idOk(s.id)&&s.id.length<=80&&fechaOk(s.fecha)&&es(TIPOS,s.tipo)&&kmOk(s.km)&&!r.has(s.id)&&r.add(s.id)).slice(0,MAX_REG).map(s=>({id:s.id,fecha:s.fecha,tipo:s.tipo,km:s.km,par:idOk(s.par)?s.par:'',saltada:s.saltada===true}))
  };
}
const leer=()=>{try{return sanear(JSON.parse(localStorage.getItem(CLAVE)))}catch(e){return sanear(null)}};
const guardar=d=>{try{localStorage.setItem(CLAVE,JSON.stringify(d));return true}catch(e){return false}};

/* Sesiones entre dos fechas: las del registro y las de la semana tipo que nadie ha tocado. */
function sesiones(d,pares,ini,fin,hoy){
  const activos=new Set(pares.filter(p=>!p.retirada).map(p=>p.id)),hechas=new Map();
  pares.forEach(p=>p.sumas.forEach(s=>{if(s.id.startsWith('ses-'))hechas.set(s.id.slice(4),p.id)}));
  const tocadas=new Set(d.registro.map(s=>s.id)),lista=d.registro.filter(s=>s.fecha>=ini&&s.fecha<=fin).map(s=>({...s}));
  for(let f=ini;f<=fin;f=mas(f,1))for(const t of d.tipo){if(t.dia!==diaDe(f)||f<t.desde)continue;const id=t.id+'-'+f.replace(/-/g,'');if(!tocadas.has(id))lista.push({id,fecha:f,tipo:t.tipo,km:t.km,par:'',saltada:false})}
  return lista.map(s=>{const par=hechas.get(s.id),h=d.habitual[TIPOS[s.tipo][1]];
    return {...s,hecha:!!par,suelta:s.id.startsWith('uni-'),par:par||(activos.has(s.par)?s.par:activos.has(h)?h:''),estado:par?'hecha':s.saltada?'saltada':s.fecha>hoy?'prevista':s.fecha===hoy?'hoy':'pendiente'}})
    .sort((a,b)=>a.fecha.localeCompare(b.fecha)||a.id.localeCompare(b.id));
}
const pendientes=(d,pares,hoy)=>sesiones(d,pares,mas(hoy,-DIAS_ATRAS),mas(hoy,-1),hoy).filter(s=>s.estado==='pendiente');
const ESTADOS={hecha:'Hecha',saltada:'No hecha',prevista:'Prevista',hoy:'Hoy',pendiente:'Por confirmar'};

/* ---------- escritura ---------- */
/* Guarda la sesión y, si está hecha, su suma en el par. Si falla lo segundo, deshace lo primero. */
function escribir(lista){
  const d=leer(),z=Z.leer(),antes=JSON.parse(JSON.stringify(d));
  for(const {s,hecha,quitar} of lista){
    const i=d.registro.findIndex(x=>x.id===s.id),r={id:s.id,fecha:s.fecha,tipo:s.tipo,km:s.km,par:s.par,saltada:!!s.saltada&&!hecha};
    if(quitar){if(i>=0)d.registro.splice(i,1)}else if(i>=0)d.registro[i]=r;else{if(d.registro.length>=MAX_REG)d.registro.shift();d.registro.push(r)}
    z.pares.forEach(p=>{p.sumas=p.sumas.filter(x=>x.id!=='ses-'+s.id)});
    if(hecha&&!quitar){const p=z.pares.find(x=>x.id===s.par);if(!p||p.sumas.length>=Z.MAX_SUMAS)return false;p.sumas.push({id:'ses-'+s.id,fecha:s.fecha,km:s.km})}
  }
  if(!guardar(d))return false;
  if(!Z.guardar(z)){guardar(antes);return false}
  return true;
}

/* ---------- vistas ---------- */
let semana=0;
const nombrePar=p=>p.nombre+(p.apodo?' · '+p.apodo:'');
/* Primero los pares del uso que corresponde; decide el lector. */
function opciones(pares,uso,sel,h){
  const vivos=pares.filter(p=>!p.retirada||p.id===sel),op=l=>l.map(p=>'<option value="'+h.esc(p.id)+'"'+(p.id===sel?' selected':'')+'>'+h.esc(nombrePar(p))+(p.retirada?' (retirada)':'')+'</option>').join('');
  const a=vivos.filter(p=>p.uso===uso),b=vivos.filter(p=>p.uso!==uso);
  return '<option value="">Elige un par</option>'+(a.length?'<optgroup label="'+uso+'">'+op(a)+'</optgroup>':'')+(b.length?'<optgroup label="Otros pares">'+op(b)+'</optgroup>':'');
}
const corta=f=>new Intl.DateTimeFormat('es-ES',{day:'numeric',month:'short',timeZone:'UTC'}).format(new Date(f+'T00:00:00Z')).replace('.','');
function fila(s,pares,h){
  const n=TIPOS[s.tipo][0],et=h.esc(n+' del '+h.fecha(s.fecha)),km=kmTxt(s.km)+' km';
  return '<div class="mt-ses mt-'+s.estado+'" data-ses="'+h.esc(s.id)+'"><span class="mp-date"><strong>'+Number(s.fecha.slice(8))+'</strong><small>'+DIAS[diaDe(s.fecha)].slice(0,3)+'</small></span><div class="mp-copy"><strong>'+n+'</strong><small>'+ESTADOS[s.estado]+' · '+km+'</small></div>'
    +'<select data-mt-par aria-label="Par para '+et+'">'+opciones(pares,TIPOS[s.tipo][2],s.par,h)+'</select><div class="mt-acc">'
    +(s.hecha?'<span class="mt-ok">✓ '+km+' sumados</span>':s.estado==='pendiente'||s.estado==='hoy'?'<button class="mp-btn mp-primary" type="button" data-mt-hecha aria-label="Hecha: '+et+', '+km+'">Hecha · '+km+'</button>':'')
    +'<button class="mp-btn mp-quiet" type="button" data-mt-cambiar aria-label="Cambiar '+et+'">Cambiar</button></div></div>';
}
function html(h){
  const pares=Z.leer().pares,d=leer(),hoy=h.hoy(),vivos=pares.filter(p=>!p.retirada);
  if(!vivos.length&&!d.registro.length)return h.tarjeta('Primero, tus zapatillas','<div class="mp-card-body"><p>Para sumar los km de cada entreno a un par, antes tienes que cargar tus zapatillas.</p><div class="mz-vacio"><a class="mp-btn mp-primary" href="#mi-espacio/zapatillas">Cargar mis zapatillas</a></div></div>');
  const ini=mas(lunes(hoy),semana*7),fin=mas(ini,6),lista=sesiones(d,pares,ini,fin,hoy),pend=pendientes(d,pares,hoy),total=lista.filter(s=>s.hecha).reduce((t,s)=>t+s.km,0);
  const nav='<div class="mt-nav"><button class="mp-btn" type="button" data-mt-ir="-1" aria-label="Semana anterior"'+(semana<=-52?' disabled':'')+'>‹</button>'+(semana?'<button class="mp-btn" type="button" data-mt-ir="0">Esta semana</button>':'')+'<button class="mp-btn" type="button" data-mt-ir="1" aria-label="Semana siguiente"'+(semana>=12?' disabled':'')+'>›</button></div>';
  return (pend.length?'<div class="mz-aviso"><p><b>'+(pend.length===1?'1 sesión por confirmar':pend.length+' sesiones por confirmar')+':</b> '+pend.slice(0,3).map(s=>corta(s.fecha)+', '+kmTxt(s.km)+' km').join(' · ')+(pend.length>3?' y '+(pend.length-3)+' más':'')+'. Los km solo se suman cuando '+(pend.length===1?'la marcas como hecha':'las marcas como hechas')+'.</p><button class="mp-btn mp-primary" type="button" data-mt-todo>'+(pend.length===1?'Confirmar':'Confirmar todo')+'</button></div>':'')
    +h.tarjeta('Semana del '+corta(ini)+' al '+corta(fin),'<div class="mp-card-body">'+(lista.length?lista.map(s=>fila(s,pares,h)).join(''):'<div class="mp-empty">'+(d.tipo.length?'No hay sesiones esta semana.':'Rellena tu semana tipo y las sesiones saldrán aquí cada semana.')+'</div>')+'</div><div class="mp-foot"><span>'+kmTxt(total)+' km hechos</span><button class="mp-link" type="button" data-mt-nueva>'+h.icono('plus')+'Añadir sesión suelta</button></div>',nav)
    +h.tarjeta('Tu semana tipo','<div class="mp-card-body"><p>'+(d.tipo.length?[...d.tipo].sort((a,b)=>a.dia-b.dia).map(s=>DIAS[s.dia]+': '+TIPOS[s.tipo][0].toLowerCase()+', '+kmTxt(s.km)+' km').join(' · '):'Apunta una sola vez los días que sueles correr. Se repiten cada semana y puedes cambiar cualquiera.')+'</p></div>','<button class="mp-btn'+(d.tipo.length?'':' mp-primary')+'" type="button" data-mt-tipo>'+(d.tipo.length?'Editar':'Rellenar')+'</button>')
    +h.tarjeta('Tu par habitual para cada sesión','<div class="mp-card-body"><div class="mt-hab">'+Object.entries(GRUPOS).map(([g,[n,uso]])=>'<label>'+n+'<select data-mt-hab="'+g+'">'+opciones(vivos,uso,d.habitual[g],h)+'</select></label>').join('')+'</div><p class="mz-txt">Lo eliges tú. Sale ya puesto en cada sesión y lo puedes cambiar en cualquiera.</p></div>');
}
/* Aviso del Resumen: solo sale si hay sesiones pasadas sin confirmar. */
function aviso(h){
  const n=pendientes(leer(),Z.leer().pares,h.hoy()).length;
  return n?'<div class="mz-aviso"><p><b>'+(n===1?'1 sesión por confirmar.':n+' sesiones por confirmar.')+'</b> Sus km todavía no se han sumado a tus zapatillas.</p><a class="mp-btn mp-primary" href="#mi-espacio/entrenos">Ver entrenos</a></div>':'';
}

/* ---------- formularios ---------- */
const campo=(t,c)=>'<label>'+t+c+'</label>';
const pie=t=>'<p class="mp-form-error" role="alert"></p><div class="mp-dialog-actions"><button class="mp-btn" type="button" data-mp-close>Cancelar</button><button class="mp-btn mp-primary" type="submit">'+t+'</button></div>';
const tipos=sel=>Object.entries(TIPOS).map(([k,t])=>'<option value="'+k+'"'+(k===sel?' selected':'')+'>'+t[0]+'</option>').join('');
const kmIn=v=>'<input name="km" inputmode="decimal" maxlength="6" placeholder="8" value="'+(v?String(v).replace('.',','):'')+'"';
function formSesion(dlg,h,s){
  const pares=Z.leer().pares;
  dlg.innerHTML='<h2 id="mp-dialog-title">'+(s?'Cambiar sesión':'Añadir sesión suelta')+'</h2><form data-mt-form novalidate>'+campo('Tipo de sesión','<select name="tipo">'+tipos(s?.tipo)+'</select>')
    +'<div class="mp-pair">'+campo('Km',kmIn(s?.km)+'>')+campo('Fecha','<input name="fecha" type="date" value="'+(s?s.fecha:h.hoy())+'">')+'</div>'+campo('Zapatillas','<select name="par">'+opciones(pares,TIPOS[s?.tipo||'rodaje'][2],s?.par||'',h)+'</select>')
    +'<label class="mt-check"><input type="checkbox" name="hecha"'+(s?.hecha?' checked':'')+'> Ya la he hecho: suma los km</label>'+pie(s?'Guardar cambios':'Añadir sesión')
    +(s?(s.suelta?'<button class="mp-btn mp-danger" type="button" data-mt-quitar>Borrar esta sesión</button>':s.saltada?'':'<button class="mp-btn" type="button" data-mt-saltar>No la hice</button>'):'')+'</form>';
  const f=dlg.querySelector('form');let tocado=!!s;
  const habitual=()=>{if(tocado)return;const d=leer(),t=TIPOS[f.tipo.value];f.par.innerHTML=opciones(pares,t[2],d.habitual[t[1]],h)};
  f.par.addEventListener('change',()=>{tocado=true});f.tipo.addEventListener('change',habitual);habitual();
  dlg._ses=s||null;dlg.showModal();
}
const filaTipo=s=>'<li data-id="'+(s?.id||'')+'"><select name="dia" aria-label="Día">'+DIAS.map((n,i)=>'<option value="'+i+'"'+(s?.dia===i?' selected':'')+'>'+n+'</option>').join('')+'</select><select name="tipo" aria-label="Tipo de sesión">'+tipos(s?.tipo)+'</select><span class="mt-km">'+kmIn(s?.km)+' aria-label="Km"> km</span><button class="mp-btn mp-quiet" type="button" data-mt-fuera aria-label="Quitar esta sesión">Quitar</button></li>';
function formTipo(dlg){
  const d=leer();
  dlg.innerHTML='<h2 id="mp-dialog-title">Tu semana tipo</h2><form data-mt-semana novalidate><ul class="mt-lista">'+(d.tipo.length?[...d.tipo].sort((a,b)=>a.dia-b.dia).map(filaTipo).join(''):filaTipo())+'</ul><button class="mp-btn" type="button" data-mt-otra>Añadir otro día</button><small>Cuenta desde hoy. Los cambios no tocan las sesiones que ya has confirmado.</small>'+pie('Guardar semana')+'</form>';
  dlg.showModal();
}
function montar(root,h,refrescar){
  const dlg=root.querySelector('.mp-dialog'),FALLO='No se han podido guardar los cambios en este navegador.',nota=t=>{root.querySelector('.mp-notice').textContent=t};
  const fin=(ok,msg,foco)=>{if(ok){if(dlg.open)dlg.close();refrescar(msg,foco)}else{const e=dlg.open&&dlg.querySelector('.mp-form-error');if(e)e.textContent=FALLO;else nota(FALLO)}};
  const buscar=id=>{const ini=mas(lunes(h.hoy()),semana*7);return sesiones(leer(),Z.leer().pares,ini,mas(ini,6),h.hoy()).find(s=>s.id===id)};
  const foco=(id,q)=>'[data-ses="'+CSS.escape(id)+'"] '+q;
  root.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;const k=b.dataset,id=b.closest('[data-ses]')?.dataset.ses;
    if(k.mtIr!==undefined){const n=Number(k.mtIr);semana=n?Math.max(-52,Math.min(12,semana+n)):0;refrescar('',n?'[data-mt-ir="'+n+'"]':'[data-mt-ir="1"]')}
    else if('mtHecha' in k){const s=buscar(id);if(!s)return;if(!s.par){nota('Elige primero el par de esa sesión.');root.querySelector(foco(id,'select')).focus();return}fin(escribir([{s,hecha:true}]),kmTxt(s.km)+' km sumados.',foco(id,'[data-mt-cambiar]'))}
    else if('mtTodo' in k){const l=pendientes(leer(),Z.leer().pares,h.hoy()),con=l.filter(s=>s.par),sin=l.length-con.length;if(!con.length){nota('Esas sesiones no tienen par. Elige uno en cada sesión o pon tu par habitual.');return}fin(escribir(con.map(s=>({s,hecha:true}))),kmTxt(con.reduce((t,s)=>t+s.km,0))+' km sumados.'+(sin?' Quedan '+sin+' sin par: elige uno para sumarlas.':''))}
    else if('mtCambiar' in k){const s=buscar(id);if(s)formSesion(dlg,h,s)}
    else if('mtNueva' in k)formSesion(dlg,h,null);
    else if('mtTipo' in k)formTipo(dlg);
    else if('mtSaltar' in k)fin(escribir([{s:{...dlg._ses,saltada:true}}]),'Sesión marcada como no hecha. No suma km.');
    else if('mtQuitar' in k)fin(escribir([{s:dlg._ses,quitar:true}]),'Sesión borrada.');
    else if('mtOtra' in k){const ul=dlg.querySelector('.mt-lista');if(ul.children.length>=MAX_TIPO){dlg.querySelector('.mp-form-error').textContent='Puedes poner hasta '+MAX_TIPO+' sesiones por semana.';return}const u=ul.lastElementChild,dia=u?Math.min(6,Number(u.querySelector('[name=dia]').value)+1):0;ul.insertAdjacentHTML('beforeend',filaTipo({dia}));ul.lastElementChild.querySelector('select').focus()}
    else if('mtFuera' in k){b.closest('li').remove();dlg.querySelector('[data-mt-otra]').focus()}
  });
  root.addEventListener('change',e=>{
    const c=e.target;
    if(c.hasAttribute('data-mt-par')){const id=c.closest('[data-ses]').dataset.ses,s=buscar(id);if(!s)return;
      if(s.hecha&&!c.value){c.value=s.par;nota('Una sesión hecha necesita un par. Si no la corriste, pulsa «Cambiar».');return}
      fin(escribir([{s:{...s,par:c.value},hecha:s.hecha}]),s.hecha?'Los '+kmTxt(s.km)+' km pasan al otro par.':'Par cambiado.',foco(id,'select'))}
    else if(c.dataset.mtHab){const d=leer();if(c.value)d.habitual[c.dataset.mtHab]=c.value;else delete d.habitual[c.dataset.mtHab];fin(guardar(d),'Par habitual guardado.','[data-mt-hab="'+c.dataset.mtHab+'"]')}
  });
  root.addEventListener('submit',e=>{
    const f=e.target;if(!f.hasAttribute('data-mt-form')&&!f.hasAttribute('data-mt-semana'))return;e.preventDefault();
    const err=f.querySelector('.mp-form-error'),mal=(t,c)=>{err.textContent=t;c?.focus()},KM='Escribe los km con un número entre 0,1 y 500.';
    if(f.hasAttribute('data-mt-semana')){
      const d=leer(),viejas=new Map(d.tipo.map(s=>[s.id,s])),nuevas=[];
      for(const li of f.querySelectorAll('li')){const c=li.querySelector('[name=km]'),km=numero(c.value);if(!kmOk(km))return mal(KM,c);const v=viejas.get(li.dataset.id);nuevas.push({id:v?v.id:nuevoId('tip'),dia:Number(li.querySelector('[name=dia]').value),tipo:li.querySelector('[name=tipo]').value,km,desde:v&&v.dia===Number(li.querySelector('[name=dia]').value)?v.desde:h.hoy()})}
      d.tipo=nuevas;return fin(guardar(d),'Semana tipo guardada.','[data-mt-tipo]');
    }
    const km=numero(f.km.value),hecha=f.hecha.checked,s=dlg._ses;
    if(!kmOk(km))return mal(KM,f.km);
    if(!fechaOk(f.fecha.value)||f.fecha.value>mas(h.hoy(),365))return mal('Revisa la fecha.',f.fecha);
    if(hecha&&f.fecha.value>h.hoy())return mal('Una sesión futura no puede estar hecha todavía.',f.fecha);
    if(hecha&&!f.par.value)return mal('Elige el par al que se suman los km.',f.par);
    const n={id:s?s.id:nuevoId('uni'),fecha:f.fecha.value,tipo:f.tipo.value,km,par:f.par.value,saltada:false};
    semana=Math.max(-52,Math.min(12,Math.round((Date.parse(lunes(n.fecha))-Date.parse(lunes(h.hoy())))/6048e5)));
    fin(escribir([{s:n,hecha}]),hecha?kmTxt(km)+' km sumados.':s?'Cambios guardados.':'Sesión añadida.',foco(n.id,'[data-mt-cambiar]'));
  });
}
window.MisEntrenos={CLAVE,leer,sanear,html,aviso,montar};
})();
