/* Sueleando · Inicio: tablero comparador (30-12-2026)
   Utiliza los datos y las rutas del sitio, sin copias del catálogo ni del calendario. */
(() => {
  'use strict';
  const segments = ['Diario','Máxima amortiguación','Estabilidad','Ritmo','Competición','Trail'];
  const esc = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const arrow = '<span class="sm-arrow" aria-hidden="true">↗</span>';
  const searchIcon = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10.5" cy="10.5" r="5.9"/><path d="m15 15 5 5"/></svg>';
  const date = iso => new Date(iso+'T12:00:00Z');
  const shortFormat = new Intl.DateTimeFormat('es-ES',{day:'numeric',month:'short',timeZone:'UTC'});
  const numberFormat = new Intl.NumberFormat('es-ES');
  const norm = s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const distance = r=>(r.distancias_km||[]).filter(n=>Number.isFinite(n)).map(n=>numberFormat.format(n)).join(' / ')+' km';
  const allowedURL = value => { try { const u=new URL(value);return u.protocol==='https:'||u.protocol==='http:'?u.href:''; } catch(e){return '';} };
  const idLink = id => window.fichaUrl?window.fichaUrl(String(id)):'#ficha/'+encodeURIComponent(String(id));
  let context=null;
  // Zapatillas del tablero. Se guardan mientras la página está abierta.
  const board={a:'asics-superblast-3',b:'nike-pegasus-42'};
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
  // Tres fechas próximas. Si hay más carreras el mismo día, «+N más ese día» lleva al Calendario.
  function racesList(){
    const all=confirmedRaces();
    const items=upcoming().map(r=>{
      const same=all.filter(x=>x.fecha===r.fecha).length-1, official=allowedURL(r.web_oficial||r.inscripcion_url);
      return `<li><time datetime="${esc(r.fecha)}">${esc(shortFormat.format(date(r.fecha)).replace('.',''))}</time><div>${official?`<a href="${esc(official)}" target="_blank" rel="noopener noreferrer"><strong>${esc(r.nombre)}</strong><span class="sr-only"> (web oficial)</span></a>`:`<strong>${esc(r.nombre)}</strong>`}<p>${esc(r.ciudad)} · ${esc(distance(r))}${same>0?` <a class="sm-same-day" href="#calendario">+${same} más ese día<span class="sr-only">, ver en el Calendario</span></a>`:''}</p></div></li>`;
    }).join('');
    return `<section aria-labelledby="sm-races-title"><h2 id="sm-races-title">Próximas carreras</h2>
      ${items?`<ul class="sm-rows">${items}</ul>`:'<p>Todavía no hay carreras con fecha confirmada.</p>'}
      <a class="sm-btn-quiet" href="#calendario">Ver calendario</a></section>`;
  }

  // ---------- Tablero: compara dos zapatillas con sus medidas de laboratorio ----------
  // lab = [peso, drop medido, drop anunciado, talón, antepié, absorción SA, retorno %]. Solo entran las que tienen todas.
  const measured = () => (context.models||[]).filter(s=>Array.isArray(s.lab)&&[0,1,3,4,5,6].every(i=>Number.isFinite(s.lab[i])))
    .sort((a,b)=>a.brand.localeCompare(b.brand,'es',{sensitivity:'base'})||a.name.localeCompare(b.name,'es',{numeric:true}));
  const fullName = s => s.brand+' '+s.name;
  // Perfil esquemático en milímetros: las alturas de talón y antepié van a escala; el contorno es igual para todas.
  function profile(base,heel,fore){
    const y=n=>(base-n).toFixed(1);
    return `M18 ${y(3)} C10 ${y(heel*.5)} 9 ${y(heel)} 16 ${y(heel)} L80 ${y(heel)} C130 ${y(heel)} 150 ${y(fore)} 200 ${y(fore)} C240 ${y(fore)} 262 ${y(fore+2)} 280 ${y(fore+5)} C292 ${y(fore+4)} 288 ${y(14)} 272 ${y(8)} C252 ${y(1)} 236 ${y(0)} 214 ${y(0)} L34 ${y(0)} C26 ${y(0)} 22 ${y(1)} 18 ${y(3)} Z`;
  }
  function boardPanel(){
    const list=measured();
    if(list.length<2)return '';
    const pick=(id,other)=>list.find(s=>s.id===id)||list.find(s=>s.id!==other);
    const a=pick(board.a,board.b), b=pick(board.b,a.id), mm=n=>numberFormat.format(n)+' mm';
    board.a=a.id;board.b=b.id;
    const player=(key,s)=>`<div class="sm-player sm-player-${key}"><label class="sr-only" for="sm-board-${key}">${key==='a'?'Primera':'Segunda'} zapatilla</label><select id="sm-board-${key}" data-sm-board="${key}">${list.map(x=>`<option value="${esc(x.id)}"${x.id===s.id?' selected':''}>${esc(fullName(x))}</option>`).join('')}</select><strong><span class="sr-only">Peso: </span>${numberFormat.format(s.lab[0])} g</strong></div>`;
    const sole=(key,s,base)=>`<path class="sm-sole-${key}" d="${profile(base,s.lab[3],s.lab[4])}"/><text x="16" y="${base-s.lab[3]-4}">${mm(s.lab[3])}</text><text x="190" y="${base-s.lab[4]-6}">${mm(s.lab[4])}</text>`;
    const row=(label,i)=>`<tr><td>${numberFormat.format(a.lab[i])}</td><th scope="row">${label}</th><td>${numberFormat.format(b.lab[i])}</td></tr>`;
    return `${player('a',a)}
      <svg class="sm-board-svg" viewBox="0 0 300 150" role="img" aria-label="${esc(`Altura de la suela. ${fullName(a)}: ${mm(a.lab[3])} en el talón y ${mm(a.lab[4])} en el antepié. ${fullName(b)}: ${mm(b.lab[3])} y ${mm(b.lab[4])}.`)}"><defs><pattern id="sm-squares" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#eef3e4"/><path fill="#dfe8d1" d="M0 0h10v10H0zM10 10h10v10H10z"/></pattern></defs><rect width="300" height="150" fill="url(#sm-squares)"/>${sole('a',a,68)}${sole('b',b,142)}</svg>
      ${player('b',b)}
      <table class="sm-board-data"><caption class="sr-only">Medidas de ${esc(fullName(a))} y ${esc(fullName(b))}</caption><thead class="sr-only"><tr><th scope="col">${esc(fullName(a))}</th><th scope="col">Medida</th><th scope="col">${esc(fullName(b))}</th></tr></thead><tbody>${row('Drop medido, mm',1)}${row('Absorción en el talón, SA',5)}${row('Retorno en el antepié, %',6)}</tbody></table>
      <div class="sm-board-links"><a href="${idLink(a.id)}">Ver ficha<span class="sr-only"> de ${esc(fullName(a))}</span></a><a href="${idLink(b.id)}">Ver ficha<span class="sr-only"> de ${esc(fullName(b))}</span></a></div>`;
  }

  // Fichas nuevas y noticias en una sola lista.
  function week(){
    const shoes=context.weekly||[], news=context.news||[];
    if(!shoes.length&&!news.length)return '';
    const item=(href,label,title,note)=>`<li><span>${esc(label)}</span><div><a href="${esc(href)}"><strong>${esc(title)}</strong></a>${note?`<p>${esc(note)}</p>`:''}</div></li>`;
    return `<section aria-labelledby="sm-week-title"><h2 id="sm-week-title">Lo último</h2>
      <ul class="sm-rows">${shoes.map(s=>item(idLink(s.id),s.brand,s.name,'Ficha nueva · '+(segments[s.segment]||'Running'))).join('')}${news.map(n=>item(n.href,n.type,n.title,n.note)).join('')}</ul>
      <a class="sm-btn-quiet" href="#novedades">${context.weeklyTotal>shoes.length?`Ver las ${context.weeklyTotal} fichas nuevas`:'Ver Novedades'}</a></section>`;
  }
  function dialog(){
    return `<dialog class="sm-finder" id="sm-finder" aria-labelledby="sm-finder-title"><div class="sm-dialog-head"><h2 id="sm-finder-title">BUSCA TU ZAPATILLA</h2><button class="sm-icon-btn" type="button" data-sm-close aria-label="Cerrar buscador">×</button></div><label for="sm-search">Modelo, marca, espuma o estilo</label><input id="sm-search" type="search" placeholder="Ej. Pegasus, Bondi, ASICS" autocomplete="off"><p id="sm-find-count" role="status"></p><div id="sm-find-results"></div><a class="sm-link sm-library-link" href="#modelos">Biblioteca completa ${arrow}</a></dialog>`;
  }
  function render(data){
    context=data;
    const panel=boardPanel();
    return `<div class="sm-home" id="sm-home">
      <section class="sm-start">
        ${panel?`<div class="sm-board-col"><div class="sm-board" role="group" aria-label="Tablero: compara dos zapatillas" data-sm-board-panel>${panel}</div><p class="sm-note">Alturas a escala; la forma es un esquema. Las fuentes de cada medida están al final de su ficha.</p></div>`:''}
        <div class="sm-start-copy"><h1>Entiende tus zapatillas</h1>
          <p>${(data.models||[]).length} fichas con datos y fuentes. Pon dos en el tablero y mira en qué se diferencian.</p>
          <button type="button" class="sm-cta" data-sm-find>${searchIcon} Buscar zapatilla</button></div>
      </section>
      <section class="sm-feature" aria-labelledby="sm-learn-title"><img src="media/aprende/pronacion.webp" alt="Dos pies descalzos sobre una plataforma de presiones" width="1400" height="601" loading="lazy" decoding="async">
        <div><h2 id="sm-learn-title">Mira qué hace tu pie al correr</h2><p>Programas interactivos sobre la zancada, las presiones del pie, las molestias, las zonas de pulso y las partes de la zapatilla.</p><a class="sm-btn-quiet" href="#aprende">Empezar a aprender</a></div></section>
      <div class="sm-columns">${week()}${racesList()}</div>
      ${data.newsletter?`<div class="sm-more">${data.newsletter}</div>`:''}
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
    }
  });
  document.addEventListener('change',event=>{
    const key=event.target.dataset?.smBoard;
    if(!key)return;
    const other=key==='a'?'b':'a', before=board[key];
    // Si se elige la que ya está en el otro lado, se intercambian.
    if(board[other]===event.target.value)board[other]=before;
    board[key]=event.target.value;
    document.querySelector('[data-sm-board-panel]').innerHTML=boardPanel();
    document.querySelector('#sm-board-'+key).focus({preventScroll:true});
  });
  document.addEventListener('input',event=>{if(event.target.id==='sm-search')finderResults();});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&document.querySelector('#sm-finder')?.open){event.preventDefault();document.querySelector('#sm-finder').close();}});
  document.addEventListener('close',event=>{if(event.target.id==='sm-finder'&&previousFocus?.isConnected){previousFocus.focus({preventScroll:true});previousFocus=null;}},true);
  // Al elegir una ficha se navega con el enrutador existente.
  document.addEventListener('click',event=>{if(event.target.closest('#sm-finder a'))document.querySelector('#sm-finder')?.close();});
  window.SueleandoInicio=Object.freeze({render,finder(models){context={models};return dialog();}});
})();
