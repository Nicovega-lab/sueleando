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
 function newsRow(s){
   const weight=s.lab?.[0],announcedWeight=s.spec?.w;
   const weightValue=weight!=null?weight:announcedWeight;
   const range=weight==null&&announcedWeight==null&&Array.isArray(s.spec?.wRange)?s.spec.wRange:null;
   const weightLabel=weight!=null?'Peso medido':announcedWeight!=null||range?'Peso anunciado':'Peso';
   const weightText=range?range.map(v=>number.format(v)).join('–')+' g':fmt(weightValue,'g');
   const drop=newsCtx.brandDrop(s), href=esc(newsCtx.detailLink(s));
   return `<article class="sm2-news-row">
     <div class="sm2-news-main"><p class="sm2-row-kicker">${esc(s.brand)} <span>·</span> ${esc(s.year)} <span>·</span> ${esc(newsCtx.styleLabel(s))}</p><h4><a href="${href}">${esc(s.name)}</a></h4><p class="sm2-row-description">${esc(s.desc)}</p></div>
     <dl class="sm2-news-data"><div><dt>${weightLabel}</dt><dd>${esc(weightText)}</dd></div><div><dt>Drop anunciado</dt><dd>${fmt(drop,'mm')}</dd></div><div class="sm2-foam-data"><dt>Espuma</dt><dd>${esc(s.foam||'—')}</dd></div></dl>
     <a class="sm2-row-action" href="${href}" aria-label="Ver ficha de ${esc(s.brand+' '+s.name)}">Ver ficha ${arrow}</a>
   </article>`;
 }
 function news(data){
   newsCtx=data;
   const {state,segmentNames,issueBrands,edition}=data;
   if(state.brand!=='all'&&!issueBrands.includes(state.brand))state.brand='all';
   return `<div class="sm2-page sm2-news">
     <section class="sm2-section-hero sm2-news-hero">
       <div class="sm2-section-hero-copy"><p class="sm2-eyebrow">INFORME SEMANAL · CADA LUNES</p><h1>NOVEDADES<br><em>EN RUNNING.</em></h1><p class="sm2-lead">Descubre lo que cambia en las zapatillas: materiales, sensaciones y uso. Sin marketing.</p>${scrollButton('Explorar fichas','fichas-semana')}</div>
       <div class="sm2-news-hero-art" role="img" aria-label="Periódico Sueleando News con una zapatilla ilustrativa sobre una mesa metálica clara">${photo('news-bg','',true)}${photo('news-fg','',true)}</div>
     </section>
     <div class="sm2-personal">${data.personalized(newsRow)}</div>
     <section class="sm2-list-section" id="fichas-semana" aria-labelledby="fichas-semana-title">
       <div class="sm2-list-heading"><div><h2 id="fichas-semana-title">FICHAS DE LA SEMANA</h2><p>${esc(edition)} · Las fichas anteriores están en Modelos.</p></div>${link('Biblioteca de modelos','modelos')}</div>
       <div class="sm2-filter-bar sm2-news-filters" aria-label="Filtros de novedades">
         <div class="sm2-chip-group sm2-news-chips" role="group" aria-label="Estilo">${[['all','Todos'],...segmentNames.map((x,i)=>[i,x])].map(([value,label])=>chip('segment',value,label,state.segment===String(value))).join('')}</div>
         <label class="sm2-select-wrap"><span class="sr-only">Marca</span><select id="brand-filter"><option value="all">Todas las marcas</option>${issueBrands.map(b=>`<option value="${esc(b)}" ${state.brand===b?'selected':''}>${esc(b)}</option>`).join('')}</select></label>
       </div>
       <div class="sm2-result-meta"><p id="result-count" aria-live="polite"></p><button class="sm2-text-link" id="reset-filter" type="button" hidden>Restablecer filtros</button></div>
       <div id="results"></div>
     </section>
     <div class="sm2-editorial">${data.editorial||''}</div>
     <section class="sm2-list-section sm2-explore-more" aria-labelledby="sm2-more-heading"><div class="sm2-list-heading"><h2 id="sm2-more-heading">MÁS ALLÁ DE LA NOVEDAD</h2></div>
       <div class="sm2-more-grid">
         <a class="sm2-discover-card" href="#espumas"><span class="sm2-tile-visual">${photo('foam')}</span><div><h2>ESPUMAS Y MATERIALES</h2><p>Entiende de qué está hecha tu zapatilla.</p></div>${arrow}</a>
         <a class="sm2-discover-card" href="#comunidad/archivo"><span class="sm2-tile-visual sm2-layered">${photo('news-bg')}${photo('news-fg')}</span><div><h2>ARCHIVO EDITORIAL</h2><p>Vuelve a las publicaciones anteriores.</p></div>${arrow}</a>
       </div>
     </section>${data.finder||''}
   </div>`;
 }
 function updateNews(selected){
   const {state}=newsCtx;
   const reset=el('#reset-filter');
   if(reset.contains(document.activeElement)&&state.segment==='all'&&state.brand==='all')el('[data-segment="all"]').focus();
   reset.hidden=state.segment==='all'&&state.brand==='all';
   el('#result-count').textContent=selected.length===1?'1 zapatilla':selected.length+' zapatillas';
   // Agrupadas por estilo (Nico, 28-12-2026). Sin filtro, cada zapatilla sale una vez, en su estilo principal.
   const groups=newsCtx.segmentGroups.map((label,i)=>{
     const rows=state.segment==='all'?selected.filter(s=>s.segment===i):String(i)===state.segment?selected:[];
     return rows.length?`<section class="sm2-style-group"><h3 class="sm2-month-heading">${esc(label)}</h3><div class="sm2-rows">${rows.map(newsRow).join('')}</div></section>`:'';
   }).join('');
   el('#results').innerHTML=selected.length?groups:'<p class="sm2-empty-state">No hay zapatillas con esa combinación. Prueba otro estilo o marca.</p>';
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
   if(!b||!b.closest('.sm2-page'))return;
   if(b.dataset.sm2Scroll){scrollTo(b.dataset.sm2Scroll);return;}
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
