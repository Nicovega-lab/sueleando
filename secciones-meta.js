/* Sueleando · Novedades y Calendario · Meta en el horizonte
   Conecta con app.js y su catálogo, fechas, filtros y plan local existentes. */
(() => {
 'use strict';
 const MEDIA='media/inicio-meta/';
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const arrow='<span class="sm-arrow" aria-hidden="true">↗</span>';
 const number=new Intl.NumberFormat('es-ES',{maximumFractionDigits:2});
 const fmt=(n,unit)=>n!=null&&Number.isFinite(Number(n))?number.format(Number(n))+' '+unit:'—';
 const el=s=>document.querySelector(s);
 const photo=(name,alt='',priority=false)=>`<img src="${MEDIA+name}.webp" alt="${esc(alt)}" decoding="async" ${priority?'fetchpriority="high"':'loading="lazy"'}>`;
 const link=(name,hash)=>`<a class="sm2-text-link" href="#${hash}">${name} ${arrow}</a>`;
 const scrollButton=(name,id)=>`<button class="sm-btn" type="button" data-sm2-scroll="${id}">${name} <span aria-hidden="true">↓</span></button>`;
 const chip=(key,value,label,selected)=>`<button class="sm2-filter-chip" type="button" data-${key}="${esc(value)}" aria-pressed="${selected}">${esc(label)}</button>`;
 let newsCtx=null, calCtx=null, calendarMonth='', selectedDay=null;

 // ——— Novedades · portada completa (diseño de Nico, 01-01-2027) ———
 const CLAVE_DESTACADO='sueleando-modelo-destacado';
 const styleClass=['daily','max','stability','tempo','race','trail'];
 const shortStyle=i=>i===1?'Amortiguación':newsCtx.segmentNames[i];
 const svg=(path,cls='')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
 const starIcon=svg('m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z','sm2-star'), checkIcon=svg('m5 12 4 4L19 6');
 const day=iso=>new Date(iso+'T12:00:00Z');
 const newsDate=opts=>new Intl.DateTimeFormat('es-ES',{...opts,timeZone:'UTC'});
 // versions: id → zapatilla guardada a la que sustituye. swapped: la que el lector pulsa cuando hay versiones nuevas suyas.
 let picked=null, swapped=null, shown=[], versions=new Map();
 try{picked=localStorage.getItem(CLAVE_DESTACADO);}catch(e){}
 // «Publicadas del 21 al 24 de diciembre de 2026»
 function publishedRange(items){
   const dates=items.map(p=>p.fecha).sort(), from=dates[0], to=dates.at(-1), full=newsDate({day:'numeric',month:'long',year:'numeric'});
   if(!from)return '';
   if(from===to)return 'Publicadas el '+full.format(day(to));
   const start=from.slice(0,7)===to.slice(0,7)?newsDate({day:'numeric'}):from.slice(0,4)===to.slice(0,4)?newsDate({day:'numeric',month:'long'}):full;
   return 'Publicadas del '+start.format(day(from))+' al '+full.format(day(to));
 }
 const topicClass=p=>p.salud?'health':['carrera','record'].includes(p.tipo)?'record':['historia','pista','corredor'].includes(p.tipo)?'history':'rules';
 const newsCard=p=>`<article class="sm2-article sm2-topic-${topicClass(p)}"><a href="${esc(p.href)}">
     <div class="sm2-article-meta"><span class="sm2-tag">${esc(p.tema)}</span>${p.etiquetas}<time datetime="${esc(p.fecha)}">${newsDate({day:'numeric',month:'short'}).format(day(p.fecha))}</time></div>
     <h3>${esc(p.titulo)}</h3><p>${esc(p.texto)}</p><span class="sm2-read" aria-hidden="true">${p.salud?'Leer en Salud':'Leer noticia'} ${arrow}</span></a></article>`;
 // Peso medido si lo hay; si no, el que anuncia la marca (o el rango, si las fuentes no coinciden).
 function shoeData(s){
   const measured=s.lab?.[0]!=null, range=!measured&&s.spec?.w==null&&Array.isArray(s.spec?.wRange)?s.spec.wRange:null;
   return {measured,weight:range?range.map(v=>number.format(v)).join('–')+' g':fmt(measured?s.lab[0]:s.spec?.w,'g'),drop:fmt(newsCtx.brandDrop(s),'mm'),foam:s.foam||'—'};
 }
 const styleTag=(s,full)=>`<span class="sm2-tag">${esc(full?newsCtx.segmentNames[s.segment]:shortStyle(s.segment))}</span>`;
 function feature(s){
   const d=shoeData(s), others=newsCtx.stylesOf(s).filter(i=>i!==s.segment).map(i=>newsCtx.segmentNames[i]).join(' · ');
   return `<article class="sm2-feature" id="detalle-${esc(s.id)}" tabindex="-1" aria-labelledby="detalle-${esc(s.id)}-t"><div class="sm2-track" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
     <div><p class="sm2-feature-kicker">${s.id===(versions.size?swapped:picked)?starIcon+' Tu modelo destacado':'En detalle'}</p>
       ${versions.has(s.id)?`<p class="sm2-feature-why">Versión nueva de ${esc(versions.get(s.id).name)}, que tienes guardada</p>`:''}
       <p class="sm2-shoe-meta"><span>${esc(s.brand)} · ${esc(s.year)}</span>${styleTag(s,true)}${others?`<span>· ${esc(others)}</span>`:''}</p>
       <h3 id="detalle-${esc(s.id)}-t">${esc(s.name)}</h3><p class="sm2-feature-use">${esc(newsCtx.segmentGroups[s.segment])}</p>
       <p class="sm2-feature-label">${s.prev?'Qué cambia':'Cómo es'}</p><p class="sm2-feature-desc">${esc(s.desc)}</p></div>
     <div><dl><div><dt>${d.measured?'Peso medido':'Peso anunciado'}</dt><dd>${esc(d.weight)}</dd></div><div><dt>Drop anunciado</dt><dd>${esc(d.drop)}</dd></div><div class="sm2-foam"><dt>Espuma</dt><dd>${esc(d.foam)}</dd></div></dl>
       <a class="sm2-feature-link" href="${esc(newsCtx.detailLink(s))}">Ver ficha completa ${svg('M6 18 18 6M8 6h10v10')}</a></div></article>`;
 }
 function shoeCard(s,active){
   const d=shoeData(s);
   return `<article class="sm2-shoe sm2-style-${styleClass[s.segment]}${active?' is-active':''}"><p class="sm2-shoe-meta"><span>${esc(s.brand)} · ${esc(s.year)}</span>${styleTag(s)}</p>
     <h4>${esc(s.name)}</h4><p class="sm2-shoe-summary">${esc(s.corto||s.desc)}</p>
     <dl><div><dt><span aria-hidden="true">${d.measured?'Peso med.':'Peso an.'}</span><span class="sr-only">${d.measured?'Peso medido':'Peso anunciado'}</span></dt><dd>${esc(d.weight)}</dd></div><div><dt><span aria-hidden="true">Drop an.</span><span class="sr-only">Drop anunciado</span></dt><dd>${esc(d.drop)}</dd></div><div class="sm2-foam"><dt>Espuma</dt><dd>${esc(d.foam)}</dd></div></dl>
     <button type="button" data-sm2-model="${esc(s.id)}" aria-pressed="${active}" aria-label="Destacar ${esc(s.brand+' '+s.name)}"><span>${active?checkIcon:starIcon}</span></button></article>`;
 }
 function dataNote(rows){
   const measured=rows.filter(s=>shoeData(s).measured), announced=rows.filter(s=>!shoeData(s).measured), names=list=>list.map(s=>s.name).join(', ');
   const weight=!measured.length?'Peso anunciado por la marca':!announced.length?'Peso medido en laboratorio':measured.length<=announced.length?`Peso anunciado, excepto ${names(measured)} (medido)`:`Peso medido, excepto ${names(announced)} (anunciado)`;
   return weight+'. Drop anunciado en todos los modelos.';
 }
 function news(data){
   newsCtx=data;swapped=null;
   const {state,segmentNames,issueBrands,edition,noticias}=data;
   if(state.brand!=='all'&&!issueBrands.includes(state.brand))state.brand='all';
   return `<div class="sm2-page sm2-news">
     <section class="sm2-section-hero sm2-news-hero">
       <div class="sm2-section-hero-copy"><p class="sm2-eyebrow">INFORME SEMANAL · CADA LUNES</p><h1>NOVEDADES <em>EN RUNNING.</em></h1><p class="sm2-lead">Lanzamientos, tecnología y actualidad del corredor.</p><div class="sm2-hero-actions">${scrollButton('Explorar fichas','fichas-semana')}${noticias.items.length?scrollButton('Leer noticias','ultimas-noticias'):''}</div></div>
     </section>
     <section class="sm2-list-section" id="ultimas-noticias" aria-labelledby="ultimas-noticias-t">
       <div class="sm2-list-heading"><div><h2 id="ultimas-noticias-t">${esc(noticias.title.toUpperCase())}</h2><p>${publishedRange(noticias.items)}</p></div>${link('Archivo de noticias','comunidad/archivo')}</div>
       ${noticias.items.length?`<div class="sm2-articles">${noticias.items.map(newsCard).join('')}</div>`:'<p class="sm2-empty-state">Todavía no hay noticias publicadas.</p>'}
       ${noticias.upcoming.length?`<h3 class="sm2-month-heading sm2-upcoming">EN PREPARACIÓN · SOLO BORRADORES</h3><div class="sm2-articles">${noticias.upcoming.map(newsCard).join('')}</div>`:''}
       ${noticias.rotation}
     </section>
     <section class="sm2-list-section sm2-divided" id="fichas-semana" aria-labelledby="fichas-semana-title">
       <div class="sm2-list-heading"><div><h2 id="fichas-semana-title">FICHAS DE LA SEMANA</h2><p>${esc(edition)} · Las fichas anteriores están en Modelos.</p></div>${link('Biblioteca de modelos','modelos')}</div>
       <div class="sm2-filter-bar sm2-news-filters" role="group" aria-label="Filtros de novedades">
         <div class="sm2-chip-group sm2-news-chips" role="group" aria-label="Estilo">${[['all','Todos'],...segmentNames.map((x,i)=>[i,x])].map(([value,label])=>chip('segment',value,label,state.segment===String(value))).join('')}</div>
         <label class="sm2-select-wrap"><span class="sr-only">Marca</span><select id="brand-filter"><option value="all">Todas las marcas</option>${issueBrands.map(b=>`<option value="${esc(b)}" ${state.brand===b?'selected':''}>${esc(b)}</option>`).join('')}</select></label>
         <p id="result-count" aria-live="polite"></p>
       </div>
       <div class="sm2-personal-line"><span>Tu selección no cambia el orden del informe.</span><button class="sm2-text-link" id="reset-filter" type="button" hidden>Restablecer filtros</button>${link('Mis marcas y favoritos','mi-espacio/favoritos')}</div>
       <div id="results"></div>
     </section>
     <section class="sm2-list-section sm2-divided" aria-labelledby="sm2-more-heading"><div class="sm2-list-heading"><h2 id="sm2-more-heading">MÁS ALLÁ DE LA NOVEDAD</h2></div>
       <a class="sm2-foam-link" href="#espumas">${photo('foam')}<span><strong>Espumas y materiales</strong><span>Entiende de qué está hecha tu zapatilla.</span></span><span class="sm2-foam-cta"><span>Explorar biblioteca</span> ${arrow}</span></a>
     </section>${data.finder||''}
   </div>`;
 }
 function updateNews(selected){
   const {state}=newsCtx;
   const reset=el('#reset-filter');
   if(reset.contains(document.activeElement)&&state.segment==='all'&&state.brand==='all')el('[data-segment="all"]').focus();
   reset.hidden=state.segment==='all'&&state.brand==='all';
   el('#result-count').innerHTML=`<b>${selected.length}</b> ${selected.length===1?'zapatilla':'zapatillas'}`;
   // Orden neutro: estilo principal, marca y nombre. La zapatilla destacada no se mueve de su sitio.
   shown=[...selected].sort((a,b)=>a.segment-b.segment||a.brand.localeCompare(b.brand,'es')||a.name.localeCompare(b.name,'es'));
   versions=new Map(newsCtx.newVersions().map(({s,de})=>[s.id,de]));
   paintModels();
 }
 // Qué va en los recuadros verdes (Nico, 01-01-2027): las versiones nuevas de las zapatillas guardadas, una por recuadro.
 // Si no hay ninguna, uno solo con la que eligió el lector o la primera. Al pulsar otra tarjeta, ocupa el último recuadro.
 function featured(){
   const mine=shown.filter(s=>versions.has(s.id));
   if(!mine.length)return [shown.find(s=>s.id===(swapped||picked))||shown[0]];
   const other=shown.find(s=>s.id===swapped);
   return other&&!mine.includes(other)?[...mine.slice(0,-1),other]:mine;
 }
 // Las versiones nuevas que salieron en semanas anteriores van en una línea, no en un recuadro.
 function earlierVersions(){
   const list=newsCtx.newVersions().filter(({s})=>!newsCtx.issueIds.has(s.id));
   return list.length?`<p class="sm2-earlier"><b>También tienen versión nueva, de otras semanas:</b> ${list.map(({s,de})=>`<a href="${esc(newsCtx.detailLink(s))}">${esc(s.brand+' '+s.name)}</a> (guardaste ${esc(de.name)})`).join(' · ')}</p>`:'';
 }
 function paintModels(){
   if(!shown.length){el('#results').innerHTML='<p class="sm2-empty-state">No hay zapatillas con esa combinación. Prueba otro estilo o marca.</p>'+earlierVersions();return;}
   const top=featured(), several=top.length>1, rest=several?shown.filter(s=>!top.includes(s)):shown;
   const chooser=rest.length?`<section class="sm2-chooser" aria-labelledby="sm2-chooser-t"><div class="sm2-chooser-head"><h3 id="sm2-chooser-t">${several?'Más modelos nuevos':'Nuevos modelos'}</h3><p>Pulsa uno para destacarlo; con doble clic se abre su ficha</p></div><div class="sm2-shoes${several&&rest.length%3===0?' sm2-by3':''}">${rest.map(s=>shoeCard(s,top.includes(s))).join('')}</div></section>`:'';
   el('#results').innerHTML=(several?`<div class="sm2-features${top.length%2?' sm2-by3':''}">${top.map(feature).join('')}</div>${chooser}`:`<div class="sm2-hybrid${shown.length>6?' sm2-many':''}">${feature(top[0])}${chooser}</div>`)+`<p class="sm2-data-note">${esc(dataNote(shown))}</p>`+earlierVersions();
 }
 // Doble clic o doble toque en una tarjeta: abre su ficha (Nico, 01-01-2027). Se mide aquí porque el primer
 // clic vuelve a pintar las tarjetas y el «dblclick» del navegador no es fiable en pantallas táctiles.
 // Con varios recuadros la tarjeta pulsada cambia de sitio: por eso vale también el segundo clic en el mismo punto.
 let lastClick={id:null,time:0,x:0,y:0}, scrollTimer=0;
 function secondClick(event,id){
   if(!event.detail||!lastClick.id||event.timeStamp-lastClick.time>=500)return false;
   if(id!==lastClick.id&&Math.hypot(event.clientX-lastClick.x,event.clientY-lastClick.y)>12)return false;
   const shoe=shown.find(s=>s.id===lastClick.id);lastClick.id=null;
   if(!shoe)return false;
   clearTimeout(scrollTimer);event.preventDefault();location.assign(newsCtx.detailLink(shoe));
   return true;
 }
 function pickModel(id,event){
   lastClick={id:event.detail?id:null,time:event.timeStamp,x:event.clientX,y:event.clientY};
   swapped=id;
   // Solo se recuerda para otra visita cuando no hay versiones nuevas que enseñar en su lugar.
   if(!shown.some(s=>versions.has(s.id))){picked=id;try{localStorage.setItem(CLAVE_DESTACADO,id);}catch(e){}}
   paintModels();
   const box='detalle-'+id, card=el(`[data-sm2-model="${CSS.escape(id)}"]`);
   (card||document.getElementById(box))?.focus({preventScroll:true});
   // Si el recuadro queda fuera de la vista se lleva allí, tras esperar por si llega el segundo toque que abre la ficha.
   const small=matchMedia('(max-width:870px)').matches;
   clearTimeout(scrollTimer);
   if(small||!card)scrollTimer=setTimeout(()=>{const b=document.getElementById(box);if(!b||!small&&b.getBoundingClientRect().top>=70)return;b.focus({preventScroll:true});scrollTo(box);},500);
 }
 function changeMonth(ym,delta){
   const [y,m]=ym.split('-').map(Number);return new Date(Date.UTC(y,m-1+delta,1)).toISOString().slice(0,7);
 }
 const monthFormat=new Intl.DateTimeFormat('es-ES',{month:'long',year:'numeric',timeZone:'UTC'});
 const shortMonthFormat=new Intl.DateTimeFormat('es-ES',{month:'short',timeZone:'UTC'});
 function monthTitle(ym){const t=monthFormat.format(new Date(ym+'-01T12:00:00Z'));return t[0].toUpperCase()+t.slice(1);}
 const validMonth=m=>/^\d{4}-(0[1-9]|1[0-2])$/.test(m);
 function bounds(){
   const current=calCtx.madridToday().toISOString().slice(0,7);
   const valid=calCtx.upcomingRaces().map(calCtx.raceMonth).filter(validMonth).sort();
   return [valid[0]&&valid[0]<current?valid[0]:current,valid.at(-1)&&valid.at(-1)>current?valid.at(-1):current];
 }
 function months(){const [start,end]=bounds();const out=[];for(let ym=start;ym<=end;ym=changeMonth(ym,1))out.push(ym);return out;}
 function miniCalendar(){
   const ym=calendarMonth,[year,m]=ym.split('-').map(Number), first=new Date(Date.UTC(year,m-1,1));
   const offset=(first.getUTCDay()+6)%7,days=new Date(Date.UTC(year,m,0)).getUTCDate();
   const counts=new Map();
   const all=calCtx.upcomingRaces();
   all.filter(r=>r.fecha?.startsWith(ym)).forEach(r=>counts.set(r.fecha,(counts.get(r.fecha)||0)+1));
   const grid=Array(offset).fill('<span class="sm2-blank" aria-hidden="true"></span>');
   for(let day=1;day<=days;day++){
     const date=ym+'-'+String(day).padStart(2,'0'),n=counts.get(date);
     grid.push(n?`<button class="sm2-event-day" type="button" data-sm2-day="${date}" aria-pressed="${selectedDay===date}" aria-label="${esc(calCtx.dateFormatter.format(calCtx.raceDate(date)))}, ${n} ${n===1?'carrera':'carreras'}">${day}<i aria-hidden="true"></i></button>`:`<span>${day}</span>`);
   }
   const [start,end]=bounds(),inMonth=all.filter(r=>calCtx.raceMonth(r)===ym).length;
   return `<div class="sm2-mini-head"><h2>AGENDA</h2><span class="sm2-month-nav"><button type="button" data-sm2-shift="-1" aria-label="Mes anterior" ${ym<=start?'disabled':''}>‹</button><b aria-live="polite">${esc(monthTitle(ym))}</b><button type="button" data-sm2-shift="1" aria-label="Mes siguiente" ${ym>=end?'disabled':''}>›</button></span></div>
   <div class="sm2-mini-grid" aria-label="Calendario de ${esc(monthTitle(ym))}">${['L','M','X','J','V','S','D'].map(d=>`<span class="sm2-weekday">${d}</span>`).join('')}${grid.join('')}</div>
   <div class="sm2-mini-bottom"><span><i></i> Días con carrera</span><button type="button" data-sm2-view-month class="sm2-text-link">${inMonth} ${inMonth===1?'carrera':'carreras'} en el mes ↓</button></div>`;
 }
 function calendar(data){
   calCtx=data;const {state,plan,regions,distGroups}=data;
   const available=months();
   if(state.month!=='all'&&!available.includes(state.month))state.month='all';
   if(!available.includes(calendarMonth))calendarMonth=available[0];
   if(state.month!=='all')calendarMonth=state.month;
   if(state.month==='all'||!selectedDay?.startsWith(calendarMonth))selectedDay=null;
   const updated=data.updated?data.dateFormatter.format(data.raceDate(data.updated)):'';
   return `<div class="sm2-page sm2-calendar">
     <section class="sm2-section-hero sm2-cal-hero">
       <div class="sm2-cal-hero-visual">${photo('marathon','Grupo de corredores populares en una carrera al aire libre',true)}<div class="sm2-section-hero-copy"><p class="sm2-eyebrow">CALENDARIO DE CARRERAS · ESPAÑA</p><h1>TU PRÓXIMA<br><em>META.</em></h1><p class="sm2-lead">Encuentra tu próxima carrera, elige la distancia y organiza tu temporada.</p>${scrollButton('Explorar carreras','agenda-carreras')}</div></div>
       <div class="sm2-cal-hero-panel"><section class="sm2-mini-calendar" aria-label="Calendario mensual interactivo" data-sm2-mini>${miniCalendar()}</section></div>
     </section>
     <section class="sm2-list-section" id="agenda-carreras" aria-labelledby="sm2-cal-heading">
       <div class="sm2-list-heading"><div><h2 id="sm2-cal-heading">PRÓXIMAS CARRERAS</h2><p>Consulta las fechas y accede al organizador oficial.</p></div><button class="sm2-plan-toggle" type="button" data-plan-only aria-pressed="${state.plan}"><span aria-hidden="true">☆</span> Mi plan <b id="plan-count">${plan.size}</b></button></div>
       <div class="sm2-filter-bar sm2-calendar-filters" aria-label="Filtros de carreras">
         <div class="sm2-chip-group" role="group" aria-label="Distancia">${distGroups.map(([v,l])=>chip('dist',v,l,state.dist===v)).join('')}</div>
         <label class="sm2-select-wrap"><span class="sr-only">Mes</span><select id="sm2-race-month"><option value="all">Todos los meses</option>${available.map(m=>`<option value="${m}" ${state.month===m?'selected':''}>${esc(monthTitle(m))}</option>`).join('')}</select></label>
         <label class="sm2-select-wrap"><span class="sr-only">Comunidad autónoma</span><select id="race-region"><option value="all">Toda España</option>${regions.map(r=>`<option value="${esc(r)}" ${state.region===r?'selected':''}>${esc(r)}</option>`).join('')}</select></label>
       </div>
       <div class="sm2-result-meta"><p id="race-count" aria-live="polite"></p><button type="button" class="sm2-text-link" data-sm2-reset-races hidden>Restablecer filtros</button></div>
       <div class="sm2-calendar-note">${updated?'Fechas comprobadas el '+esc(updated)+'. ':''}Confirma la fecha con el organizador antes de inscribirte. Mi plan se guarda solo en este navegador.</div>
       <div id="race-results" class="sm2-race-results"></div>
     </section>${data.finder||''}
   </div>`;
 }
 function safeUrl(value){try{const u=new URL(value);return ['http:','https:'].includes(u.protocol)?u.href:'';}catch(e){return '';}}
 function raceRow(r){
   const {plan,madridToday,raceDate,distLabel,shortDate,dateFormatter}=calCtx;
   const d=r.fecha?raceDate(r.fecha):null,m=r.mes_aprox&&validMonth(r.mes_aprox)?raceDate(r.mes_aprox+'-01'):null;
   const day=d?d.getUTCDate():'—', month=(d||m)?shortMonthFormat.format(d||m).replace('.','').toUpperCase():'';
   const saved=plan.has(r.id),official=safeUrl(r.inscripcion_url)||safeUrl(r.web_oficial);
   const closed=r.cierre_inscripcion&&raceDate(r.cierre_inscripcion)<madridToday();
   const registration=r.cierre_inscripcion?(closed?'Plazo de inscripción cerrado':'Inscripción hasta '+shortDate.format(raceDate(r.cierre_inscripcion))):'';
   // Aviso de color cuando quedan 14 días o menos para que cierre la inscripción.
   const closingSoon=r.cierre_inscripcion&&!closed&&Math.round((raceDate(r.cierre_inscripcion)-madridToday())/864e5)<=14;
   const lbl=r.inscripcion_url&&safeUrl(r.inscripcion_url)?'Inscripción oficial':'Web oficial';
   return `<article class="sm2-calendar-row">
      <div class="sm2-calendar-date" aria-hidden="true"><b>${day}</b><span>${esc(month)}</span></div>
      <div class="sm2-calendar-body"><div class="sm2-row-kicker">${d?`<span class="sr-only">${esc(dateFormatter.format(d))} · </span>`:''}${esc(r.ciudad)} <span>·</span> ${esc(r.comunidad)}${r.hora?' · '+esc(r.hora)+'\u00a0h':''}</div>
      <h3>${esc(r.nombre)}</h3><div class="sm2-race-tags">${(r.distancias_km||[]).map(k=>`<span class="sm2-distance-tag">${esc(distLabel(k))}</span>`).join('')}${!r.fecha_confirmada?'<span class="sm2-pending-tag">Fecha por confirmar</span>':''}${registration?`<span class="sm2-closing-tag${closingSoon?' sm2-closing-soon':''}">${esc(registration)}</span>`:''}</div>${r.nota?`<p class="sm2-race-note">${esc(r.nota)}</p>`:''}</div>
      <div class="sm2-calendar-actions">${official?`<a class="sm2-row-action" href="${esc(official)}" target="_blank" rel="noopener noreferrer${r.afiliado?' sponsored':''}" aria-label="${esc(lbl+' de '+r.nombre)}">${lbl} ${arrow}${r.afiliado?' · Afiliado':''}</a>`:'<span class="sm2-closing-tag">Enlace pronto</span>'}<button type="button" data-plan-race="${esc(r.id)}" aria-pressed="${saved}" class="sm2-save-race" aria-label="${saved?'Quitar de mi plan':'Añadir a mi plan'}: ${esc(r.nombre)}">${saved?'✓ En mi plan':'+ Mi plan'}</button></div>
   </article>`;
 }
 function updateRaces(upcoming){
   const {state,plan,raceMonth,dateFormatter,raceDate}=calCtx;
   if(state.month!=='all')calendarMonth=state.month;
   if(state.month==='all'||!selectedDay?.startsWith(calendarMonth))selectedDay=null;
   const matches=selectedDay?upcoming.filter(r=>r.fecha===selectedDay):upcoming;
   document.querySelectorAll('.sm2-calendar [data-dist]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.dist===state.dist)));
   el('#sm2-race-month').value=state.month;el('#race-region').value=state.region;
   el('.sm2-plan-toggle').setAttribute('aria-pressed',String(state.plan));el('#plan-count').textContent=plan.size;
   el('[data-sm2-reset-races]').hidden=!(state.dist!=='all'||state.month!=='all'||state.region!=='all'||state.plan||selectedDay);
   el('#race-count').textContent=(matches.length===1?'1 carrera':matches.length+' carreras')+(selectedDay?' · '+dateFormatter.format(raceDate(selectedDay)):'');
   el('[data-sm2-mini]').innerHTML=miniCalendar();
   const groups=new Map();
   matches.forEach(r=>{const key=raceMonth(r);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(r);});
   const result=el('#race-results'), active=document.activeElement?.dataset.planRace;
   result.innerHTML=matches.length?[...groups].map(([ym,rows])=>`<section class="sm2-race-month-group"><h3 class="sm2-month-heading">${validMonth(ym)?esc(monthTitle(ym).toUpperCase()):'FECHA PENDIENTE'}</h3><div class="sm2-rows">${rows.map(raceRow).join('')}</div></section>`).join(''):`<p class="sm2-empty-state">${state.plan&&!plan.size?'Aún no has añadido carreras a tu plan.':'No hay carreras con esa combinación de filtros.'}</p>`;
   if(active&&!result.querySelector(`[data-plan-race="${CSS.escape(active)}"]`))el('.sm2-plan-toggle').focus({preventScroll:true});
 }
 function scrollTo(id){
   const target=document.getElementById(id);if(!target)return;
   target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
 }
 document.addEventListener('click',event=>{
   const b=event.target.closest('button');
   if(event.target.closest('.sm2-news')&&secondClick(event,b?.dataset.sm2Model))return;
   if(!b||!b.closest('.sm2-page'))return;
   if(b.dataset.sm2Scroll){scrollTo(b.dataset.sm2Scroll);return;}
   if(b.dataset.sm2Model){pickModel(b.dataset.sm2Model,event);return;}
   if(!calCtx||!b.closest('.sm2-calendar'))return;
   const {state,refresh}=calCtx;
   if(b.dataset.sm2Shift!==undefined){
     const n=changeMonth(calendarMonth,Number(b.dataset.sm2Shift)),[start,end]=bounds();
     if(n<start||n>end)return;
     calendarMonth=n;state.month=n;selectedDay=null;refresh();
     const same=el(`[data-sm2-shift="${b.dataset.sm2Shift}"]`);(same&&!same.disabled?same:el(`[data-sm2-shift="${-Number(b.dataset.sm2Shift)}"]`))?.focus({preventScroll:true});
   }else if(b.dataset.sm2Day!==undefined){
     const date=b.dataset.sm2Day;selectedDay=selectedDay===date?null:date;state.month=calendarMonth;refresh();
     el(`[data-sm2-day="${date}"]`)?.focus({preventScroll:true});
   }else if(b.hasAttribute('data-sm2-view-month')){
     selectedDay=null;state.month=calendarMonth;refresh();el('[data-sm2-view-month]').focus({preventScroll:true});scrollTo('agenda-carreras');
   }else if(b.hasAttribute('data-sm2-reset-races')){
     selectedDay=null;state.dist='all';state.region='all';state.month='all';state.plan=false;
     calendarMonth=calCtx.madridToday().toISOString().slice(0,7);refresh();el('[data-dist="all"]').focus();
   }
 });
 document.addEventListener('change',event=>{
   if(event.target.id==='sm2-race-month'&&el('.sm2-calendar')){
     const {state,refresh}=calCtx;state.month=event.target.value;selectedDay=null;
     if(state.month!=='all')calendarMonth=state.month;refresh();
   }
 });
 window.SueleandoSecciones=Object.freeze({news,updateNews,calendar,updateRaces});
})();
