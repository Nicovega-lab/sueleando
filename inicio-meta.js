/* Sueleando · Inicio: Meta en el horizonte
   Utiliza los datos y las rutas del sitio, sin copias del catálogo ni del calendario. */
(() => {
  'use strict';
  const MEDIA = 'media/inicio-meta/';
  const segments = ['Diario','Máxima amortiguación','Estabilidad','Ritmo','Competición','Trail'];
  const goals = [
    {tab:'Elegir zapatillas', title:'ENCUENTRA TU CALZADO', desc:'Explora los modelos por marca, uso y sensaciones. Con criterio del kinesiólogo.', image:'closet', alt:'Estantería de zapatillas de running', route:'modelos', action:'Ver modelos'},
    {tab:'Preparar una carrera', title:'PREPARA TU PRÓXIMA CARRERA', desc:'Encuentra pruebas de ruta en España y descubre las características del calzado para tu distancia.', image:'track', alt:'Corredores populares entrenando en una pista', route:'calendario', action:'Ver calendario'},
    {tab:'Entender cómo corro', title:'CONOCE TU ZANCADA', desc:'Descubre las fases de la carrera, la pisada y la función de cada parte de una zapatilla.', image:'biomech', alt:'Ilustración de biomecánica de la carrera', route:'aprende', action:'Aprende de Running'}
  ];
  const esc = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const arrow = '<span class="sm-arrow" aria-hidden="true">↗</span>';
  const searchIcon = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10.5" cy="10.5" r="5.9"/><path d="m15 15 5 5"/></svg>';
  const link = (label,route,cls='sm-link') => `<a class="${cls}" href="#${route}">${label} ${arrow}</a>`;
  const image = (name,alt='',priority=false) => `<img src="${MEDIA+name}.webp" alt="${esc(alt)}" decoding="async" ${priority?'fetchpriority="high"':'loading="lazy"'}>`;
  const date = iso => new Date(iso+'T12:00:00Z');
  const monthFormat = new Intl.DateTimeFormat('es-ES',{month:'long',timeZone:'UTC'});
  const shortFormat = new Intl.DateTimeFormat('es-ES',{day:'numeric',month:'short',timeZone:'UTC'});
  const numberFormat = new Intl.NumberFormat('es-ES');
  const norm = s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const distance = r=>(r.distancias_km||[]).filter(n=>Number.isFinite(n)).map(n=>numberFormat.format(n)).join(' / ')+' km';
  const allowedURL = value => { try { const u=new URL(value);return u.protocol==='https:'||u.protocol==='http:'?u.href:''; } catch(e){return '';} };
  const idLink = id => '#ficha/'+encodeURIComponent(String(id));
  let context=null, goal=0, selectedRace=null;
  let previousFocus=null;

  function confirmedRaces() {
    const today=context.today instanceof Date?context.today.toISOString().slice(0,10):new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
    return (context.races||[]).filter(r=>r.fecha && /^\d{4}-\d{2}-\d{2}$/.test(r.fecha) && r.fecha>=today && r.fecha_confirmada!==false)
      .sort((a,b)=>a.fecha.localeCompare(b.fecha));
  }
  function upcoming() {
    // Muestra un máximo de tres fechas diferentes, sin repetir una fecha en la portada.
    const list=confirmedRaces();
    const distinct=[...new Map([...list].reverse().map(r=>[r.fecha,r])).values()].sort((a,b)=>a.fecha.localeCompare(b.fecha));
    return distinct.slice(0,3);
  }
  function racePanel(){
    const races=upcoming(), current=races.find(r=>r.id===selectedRace)||races[0];
    if(current)selectedRace=current.id;
    const sameDay=current?confirmedRaces().filter(r=>r.fecha===current.fecha).length-1:0;
    const official=current&&allowedURL(current.web_oficial||current.inscripcion_url);
    return `<section class="sm-race-card" aria-labelledby="sm-races-title">
      <div class="sm-race-head"><h2 id="sm-races-title">PRÓXIMAS CARRERAS</h2>${link('Calendario','calendario')}</div>
      ${current?`<div class="sm-race-info" aria-live="polite">
        <time class="sm-race-date" datetime="${esc(current.fecha)}"><b>${date(current.fecha).getUTCDate()}</b><span>${monthFormat.format(date(current.fecha))}<small>${date(current.fecha).getUTCFullYear()}</small></span></time>
        <div class="sm-race-copy"><h3>${esc(current.nombre)}</h3><p>${esc(current.ciudad)} · ${esc(distance(current))}</p>${official?`<a class="sm-official" href="${esc(official)}" target="_blank" rel="noopener noreferrer">Web oficial ${arrow}</a>`:''}${sameDay>0?`<a class="sm-same-day" href="#calendario">+${sameDay} más ese día<span class="sr-only">, ver en el Calendario</span></a>`:''}</div>
      </div>
      <div class="sm-race-options" role="group" aria-label="Selecciona una carrera">
        ${races.map(r=>`<button type="button" data-sm-race="${esc(r.id)}" aria-pressed="${r.id===selectedRace}" aria-label="${esc(shortFormat.format(date(r.fecha))+' · '+r.nombre)}"><time datetime="${esc(r.fecha)}">${esc(shortFormat.format(date(r.fecha)).replace('.',''))}</time><span>${esc(r.ciudad)}</span><span aria-hidden="true">→</span></button>`).join('')}
      </div>`:`<div class="sm-empty-races"><h3>Tu próxima meta está por llegar.</h3><p>Consulta las pruebas disponibles y las fechas pendientes de confirmar.</p>${link('Ver calendario','calendario','sm-btn')}</div>`}
    </section>`;
  }
  function feature(){
    const g=goals[goal];
    return `<div class="sm-goal-visual">${image(g.image,g.alt)}</div><div class="sm-goal-copy"><h3>${g.title}</h3><p>${g.desc}</p><div class="sm-goal-actions">${link(g.action,g.route)}${goal===0?`<button type="button" class="sm-link" data-sm-find>${searchIcon} Buscar zapatilla</button>`:''}</div></div>`;
  }
  function discover(){
    return `<div class="sm-discover-tiles">
      <a class="sm-discover-card" href="#novedades"><span class="sm-tile-visual sm-layered">${image('news-bg')}${image('news-fg')}</span><div><h2>NOVEDADES</h2><p>Fichas y noticias.</p></div>${arrow}</a>
      <a class="sm-discover-card" href="#comunidad"><span class="sm-tile-visual">${image('coast')}</span><div><h2>COMUNIDAD</h2><p>Comparte tu experiencia.</p></div>${arrow}</a>
    </div>`;
  }
  function weekly(){
    const shoes=context.weekly||[];
    return `<section class="sm-weekly" aria-labelledby="sm-weekly-title">
      <div class="sm-section-head sm-section-split"><h2 id="sm-weekly-title">NOVEDADES DE LA SEMANA</h2>${link('Ver informe','novedades')}</div>
      <p class="sm-edition">${esc(context.edition||'')}</p>
      ${shoes.length?`<div class="sm-weekly-grid">${shoes.map(s=>`<a class="sm-weekly-card" href="${idLink(s.id)}"><span>${esc(s.brand)} · ${esc(segments[s.segment]||'Running')}</span><h3>${esc(s.name)}</h3><p>${esc(s.desc||'')}</p><b>Ver ficha ${arrow}</b></a>`).join('')}</div>`:'<p>Consulta las fichas disponibles en Novedades.</p>'}
    </section>`;
  }
  function dialog(){
    return `<dialog class="sm-finder" id="sm-finder" aria-labelledby="sm-finder-title"><div class="sm-dialog-head"><h2 id="sm-finder-title">BUSCA TU ZAPATILLA</h2><button class="sm-icon-btn" type="button" data-sm-close aria-label="Cerrar buscador">×</button></div><label for="sm-search">Modelo, marca, espuma o estilo</label><input id="sm-search" type="search" placeholder="Ej. Pegasus, Bondi, ASICS" autocomplete="off"><p id="sm-find-count" role="status"></p><div id="sm-find-results"></div><a class="sm-link sm-library-link" href="#modelos">Biblioteca completa ${arrow}</a></dialog>`;
  }
  function render(data){
    context=data;
    return `<div class="sm-home" id="sm-home">
      <section class="sm-hero">
        <div class="sm-hero-visual">${image('track','Corredores populares entrenando al aire libre',true)}
          <div class="sm-hero-body"><p class="sm-eyebrow">RUNNING CON CRITERIO</p><h1>TU PRÓXIMO<br><em>RETO.</em></h1>
            <p class="sm-lead">Cada carrera empieza con una decisión. Encuentra la tuya y descubre cómo prepararla.</p>${link('Explorar carreras','calendario','sm-btn')}
          </div>
        </div><div class="sm-hero-calendar" data-sm-calendar>${racePanel()}</div>
      </section>
      <div class="sm-lower">
        <section class="sm-route-area" aria-labelledby="sm-goal-title"><div class="sm-section-head"><h2 id="sm-goal-title">¿QUÉ TE MUEVE HOY?</h2></div>
          <div class="sm-goal-controls" role="group" aria-label="Elige tu objetivo">${goals.map((g,i)=>`<button type="button" data-sm-goal="${i}" aria-pressed="${goal===i}"><span>${g.tab}</span><span class="sm-choice-arrow" aria-hidden="true">→</span></button>`).join('')}</div>
          <div class="sm-feature" data-sm-feature aria-live="polite">${feature()}</div>
        </section>
        <section class="sm-discover-area" aria-labelledby="sm-discover-title"><div class="sm-section-head"><h2 id="sm-discover-title">EXPLORA SUELEANDO</h2></div>${discover()}</section>
      </div>
      <div class="sm-more">
        ${data.news||''}
        ${weekly()}
        ${data.community||''}
        ${data.education||''}
        <div class="sm-bottom-grid"><a class="sm-foam-link" href="#espumas"><div><h2>BIBLIOTECA DE ESPUMAS</h2><p>Materiales, tacto y vida útil orientativa.</p></div>${arrow}</a>${data.newsletter||''}</div>
      </div>
      ${dialog()}
    </div>`;
  }
  function finderResults(){
    const input=document.querySelector('#sm-search'), result=document.querySelector('#sm-find-results'), count=document.querySelector('#sm-find-count');
    if(!input||!result||!count||!context)return;
    const words=norm(input.value).trim().split(/\s+/).filter(Boolean);
    const matches=(context.models||[]).filter(s=>words.every(w=>norm([s.brand,s.name,s.family,s.foam,...(s.styles||[s.segment]).map(i=>segments[i])].join(' ')).includes(w)));
    count.textContent=words.length?matches.length+' '+(matches.length===1?'resultado':'resultados'):'Algunos modelos del catálogo';
    result.innerHTML=matches.slice(0,words.length?20:8).map(s=>`<a href="${idLink(s.id)}"><strong>${esc(s.brand+' '+s.name)}</strong><small>${esc(s.year)} · ${esc(segments[s.segment]||'Running')}</small>${arrow}</a>`).join('')||'<p>No hay resultados. Prueba otra marca o modelo.</p>';
    if(words.length&&matches.length>20)result.insertAdjacentHTML('beforeend','<p>Afina la búsqueda para ver más coincidencias.</p>');
  }
  document.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(!button||!document.querySelector('#sm-finder'))return;
    if(button.hasAttribute('data-sm-find')){
      const modal=document.querySelector('#sm-finder');if(!modal||modal.open)return;
      previousFocus=button;document.querySelector('#sm-search').value='';finderResults();modal.showModal();document.querySelector('#sm-search').focus();
    }else if(button.hasAttribute('data-sm-close')){
      document.querySelector('#sm-finder')?.close();
    }else if(button.dataset.smGoal!==undefined){
      const choice=Number(button.dataset.smGoal);if(!goals[choice])return;goal=choice;
      document.querySelectorAll('[data-sm-goal]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.smGoal)===goal)));
      document.querySelector('[data-sm-feature]').innerHTML=feature();
    }else if(button.dataset.smRace!==undefined){
      selectedRace=button.dataset.smRace;const panel=document.querySelector('[data-sm-calendar]');panel.innerHTML=racePanel();
      [...panel.querySelectorAll('[data-sm-race]')].find(b=>b.dataset.smRace===selectedRace)?.focus({preventScroll:true});
    }
  });
  document.addEventListener('input',event=>{if(event.target.id==='sm-search')finderResults();});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&document.querySelector('#sm-finder')?.open){event.preventDefault();document.querySelector('#sm-finder').close();}});
  document.addEventListener('close',event=>{if(event.target.id==='sm-finder'&&previousFocus?.isConnected){previousFocus.focus({preventScroll:true});previousFocus=null;}},true);
  // Al elegir una ficha se navega con el enrutador existente.
  document.addEventListener('click',event=>{if(event.target.closest('#sm-finder a'))document.querySelector('#sm-finder')?.close();});
  window.SueleandoInicio=Object.freeze({render,finder(models){context={models};return dialog();}});
})();
