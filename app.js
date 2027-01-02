(() => {
const main = document.querySelector('main');
const nav = document.querySelector('#nav');
const menu = document.querySelector('.menu');
const learnTitle = 'Aprende de Running';
const routes = {'mi-espacio':'Mi espacio',inicio:'Inicio',novedades:'Novedades',ficha:'Ficha de zapatilla',modelos:'Biblioteca de modelos',fichas:'Todas las fichas de zapatillas',espumas:'Biblioteca de espumas',aprende:learnTitle,calendario:'Calendario de carreras',podios:'Podios de maratón',comunidad:'Comunidad',post:'Vídeo',pieza:'Noticias',salud:'Salud',newsletter:'Newsletter','legal':'Avisos y normas','quien-soy':'Quién soy',diseno:'Sistema de diseño'};
const views = [['Inicio','inicio'],['Novedades','novedades'],['Ficha','ficha/nike-pegasus-42'],['Modelos','modelos'],['Espumas','espumas'],[learnTitle,'aprende'],['Calendario','calendario'],['Comunidad','comunidad'],['Vídeo','post/espumas-eva-tpu-peba'],['Newsletter','newsletter']];
// Bloques «Dónde comprar» apagados (Nico, 13-12-2026): no hay afiliación ni respuesta del colegio.
// Las fichas son solo informativas. Para volver a enseñarlos, cambia false por true.
const compraActiva = false;
// Alta en la newsletter apagada (Nico, 29-12-2026): los formularios pedían el email, pero no están
// conectados a ninguna plataforma. Al conectarlos, cambia false por true y vuelven todos.
const newsletterActiva = false;
if(!newsletterActiva) document.querySelector('.footer-links a[href="#newsletter"]')?.remove();
const number = new Intl.NumberFormat('es-ES');
const segmentImages = ['diario','amortiguacion','estabilidad','ritmo','competicion','trail'];
const imageCaption = 'Ilustración de Sueleando · Representa el segmento.';
const state = {segment:'all',brand:'all',region:'all',dist:'all',month:'all',plan:false};
const fmt = (n,unit) => n == null ? '—' : number.format(n) + (unit === '%' ? ' %' : ' ' + unit);
const modelLink = s => '#modelos/' + s.id;
// Estilos: una zapatilla puede tener varios. El primero (segment) es el principal.
const stylesOf = s => s.styles&&s.styles.length?s.styles:[s.segment];
const styleLabel = s => stylesOf(s).map(i=>segmentNames[i]).join(' · ');
const brandDrop = s => s.spec&&s.spec.drop!=null?s.spec.drop:(s.lab?s.lab[2]:null);
const measuredDiffers = s => s.lab&&brandDrop(s)!=null&&s.lab[1]!=null&&Math.abs(s.lab[1]-brandDrop(s))>2;
const dropText = s => brandDrop(s)==null?'—':fmt(brandDrop(s),'mm')+(measuredDiffers(s)?` <small>(medido ${fmt(s.lab[1],'mm')})</small>`:'');
const brands = [...new Set(shoes.map(s => s.brand))].sort((a,b) => a.localeCompare(b,'es'));
const brandId = brand => 'marca-' + brand.toLowerCase().replace(/\s+/g,'-');
const brandLink = brand => '#modelos/' + brandId(brand);
// Cada ficha tiene su propia página (zapatillas/<id>/), creada con scripts/generar-paginas.mjs para que Google la encuentre.
// Si una ficha todavía no tiene página, o la web se abre como archivo en el ordenador, se usa la dirección antigua (#ficha/<id>).
const paginas = typeof paginasFicha!=='undefined'&&location.protocol!=='file:'?new Set(paginasFicha):new Set();
const fichaUrl = id => paginas.has(id)?`zapatillas/${id}/`:'#ficha/'+id;
window.fichaUrl = fichaUrl;
const detailLink = s => fichaUrl(s.id);
const detailAnchor = (s,part) => detailLink(s)+(paginas.has(s.id)?'#':'/')+part;
// Página con dirección propia: su ruta va escrita en <html data-ruta="ficha/...">.
const rutaPropia = document.documentElement.dataset.ruta||'';
const outbound = (url,label,rel='noopener noreferrer') => `<a href="${url}" target="_blank" rel="${rel}">${label}</a>`;
const pageHeading = (label,title,desc) => `<header class="wrap page-head"><p class="kicker">${label}</p><h1>${title}</h1><p class="lead">${desc}</p></header>`;
const chip = (label,css='') => `<span class="chip ${css}">${label}</span>`;
const estimate = '<span class="tag estimate">Estimación orientativa</span>';
const dateFormatter = new Intl.DateTimeFormat('es-ES',{dateStyle:'long',timeZone:'UTC'});
// Novedades = solo las fichas de la última actualización del generador (Nico, 16-12-2026).
// Las de semanas anteriores dejan Novedades y siguen en Modelos, por marca y por estilo.
// Ficha de avance (fichas-avance.js): datos anunciados, sin mediciones de laboratorio todavía.
const currentOf = family => shoes.find(x=>x.family===family&&!x.avance)||shoes.find(x=>x.family===family);
const previousOf = s => [...older,...shoes].find(x=>x.id===s.prev);
const lastUpdate = shoes.reduce((d,s)=>s.auto&&s.auto>d?s.auto:d,'');
const isLatest = s => !!lastUpdate && s.auto===lastUpdate;
const issue = lastUpdate
  ? {name:'Actualización del '+dateFormatter.format(new Date(lastUpdate)), ids:shoes.filter(isLatest).map(s=>s.id)}
  : {name:'Edición de muestra', ids:shoes.map(s=>s.id)};
const issueBrands = brands.filter(b=>shoes.some(s=>s.brand===b&&issue.ids.includes(s.id)));
function madridToday(){
  const local = new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const part = key => Number(local.find(x=>x.type===key).value);
  return new Date(Date.UTC(part('year'),part('month')-1,part('day')));
}
function madridMonday(){
  const local = new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const part = key => Number(local.find(x=>x.type===key).value);
  const day = new Date(Date.UTC(part('year'),part('month')-1,part('day')));
  day.setUTCDate(day.getUTCDate()-(day.getUTCDay()+6)%7);
  return dateFormatter.format(day);
}
const issueLabel = () => `<p class="edition"><b>${issue.name}</b> · ${lastUpdate?'Zapatillas añadidas en la última actualización. Las anteriores están en Modelos.':`Semana del lunes ${madridMonday()}. Modelos de archivo para probar el informe. La edición editorial se publica los lunes.`}</p>`;
function segmentVisual(s,{badge=false,caption=false}={}){
  const segment=segmentNames[s.segment];
  return `<div class="card-media segment-media" data-segment-image="${segmentImages[s.segment]}"><img src="media/segmentos/${segmentImages[s.segment]}.webp" alt="Ilustración de una zapatilla del segmento ${segment.toLowerCase()}" loading="lazy">${badge?chip(segment):''}${caption?'':'<span class="image-label">Imagen ilustrativa</span>'}</div>`;
}
const segmentGroups = [
  'Para sumar kilómetros',
  'Para rodajes con más amortiguación',
  'Para buscar una base más estable',
  'Para entrenar a ritmo vivo',
  'Para el día de la carrera',
  'Para correr por senderos'
];
function newsRow(s){
  const segment=segmentNames[s.segment];
  return `<article><a class="news-row text-only" href="${detailLink(s)}">
    <div><p class="news-row-meta">${s.brand} · ${styleLabel(s)}</p><h3>${s.name}</h3><p class="news-row-desc">${s.desc}</p></div>
    <span class="news-row-action" aria-hidden="true">Ver ficha</span><span class="sr-only">Estilo ${segment}</span>
  </a></article>`;
}
function icon(key){
  const paths={models:'M3 19h18M5 15h3V9H5zm5 0h3V5h-3zm5 0h4V8h-4z',foams:'m3 9 9-5 9 5-9 5zm0 4 9 5 9-5m-18 4 9 5 9-5',learn:'M3 5h6c2 0 3 2 3 3v12c0-2-2-3-4-3H3zm18 0h-6c-2 0-3 2-3 3v12c0-2 2-3 4-3h5z'};
  return `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[key]}"/></svg>`;
}
function compactHeading(label,title,desc){
  return `<header class="compact-heading"><p class="kicker">${label}</p><h1>${title}</h1><p class="compact-intro">${desc}</p></header>`;
}
// Imagen fija de cada sección (fondo + primer plano, en media/secciones/). Siempre la misma por sección.
const sectionImages = {
  novedades: 'Periódico «Sueleando News!» con una zapatilla de running en portada, sobre una mesa celeste'
};
function sectionHero(key,label,title,desc){
  const alt=sectionImages[key];
  if(!alt) return compactHeading(label,title,desc);
  const src=(layer)=>`srcset="media/secciones/${key}-${layer}-800.webp 800w, media/secciones/${key}-${layer}-1280.webp 1280w" sizes="(min-width:1100px) 1060px, 100vw" src="media/secciones/${key}-${layer}-1280.webp"`;
  return `<div class="section-hero section-hero-${key}"><div class="section-hero-media"><img class="section-hero-bg" ${src('fondo')} alt="${alt}" width="1280" height="720"><img class="section-hero-fg" ${src('primer-plano')} alt="" width="1280" height="720"></div>${compactHeading(label,title,desc)}</div>`;
}
// Versiones nuevas de las zapatillas que el lector tiene guardadas: [{s: la nueva, de: la guardada}].
// Solo la última de cada familia, y nunca una que ya esté guardada.
function newVersions(){
  const saved=new Set((window.MiEspacio?.Favoritos?.leer().zapatillas||[]).map(z=>z.id));
  if(!saved.size) return [];
  const all=[...shoes,...older];
  // De la más reciente a la más antigua. «prev» enlaza también las familias que cambian de nombre.
  const earlier=(s,seen=new Set([s]))=>{
    const versions=familyVersions(s), before=versions.slice(0,Math.max(0,versions.indexOf(s))).reverse(), prev=s.prev&&all.find(x=>x.id===s.prev);
    return (prev?[prev,...before]:before).flatMap(x=>{if(seen.has(x))return [];seen.add(x);return [x,...earlier(x,seen)];});
  };
  const found=shoes.filter(s=>!saved.has(s.id)).map(s=>({s,old:earlier(s)})).map(x=>({...x,de:x.old.find(o=>saved.has(o.id))})).filter(x=>x.de);
  return found.filter(x=>!found.some(y=>y.old.includes(x.s))).map(({s,de})=>({s,de}));
}
function news(){
  // Novedades · presentación nueva, con los datos y filtros originales.
  if(window.SueleandoSecciones){
    return window.SueleandoSecciones.news({
      state, segmentNames, segmentGroups, issueBrands, brandDrop, styleLabel, stylesOf, detailLink,
      edition: lastUpdate ? issue.name : 'Edición de muestra · modelos de archivo',
      newVersions, issueIds:new Set(issue.ids),
      noticias:weeklyNews(), finder:window.SueleandoInicio?.finder(allShoes())||''
    });
  }
  return `<div class="wrap compact-page">
    ${sectionHero('novedades','Informe semanal','Novedades',lastUpdate?`<b>${issue.name}</b> · Las zapatillas anteriores están en <a href="#modelos">Modelos</a>`:`<b>${issue.name}</b> · Lunes ${madridMonday()} · Modelos de archivo`)}
    ${weeklySections()}
    <section aria-labelledby="fichas-semana-title">
      <h2 class="weekly-title" id="fichas-semana-title">Fichas de la semana</h2>
      <div class="news-toolbar">
        <div class="segment-tabs" role="group" aria-label="Filtrar por estilo">
          ${[['all','Todos'],...segmentNames.map((x,i)=>[i,x])].map(([value,label])=>`<button type="button" data-segment="${value}" aria-pressed="${String(value)===state.segment}">${label}</button>`).join('')}
        </div>
        <div class="news-brand-filter"><label for="brand-filter" class="sr-only">Marca</label>
        <select id="brand-filter"><option value="all">Todas las marcas</option>${issueBrands.map(b=>`<option value="${b}" ${state.brand===b?'selected':''}>${b}</option>`).join('')}</select>
        <button id="reset-filter" type="button" hidden>Restablecer</button></div>
      </div>
      <div class="news-meta"><p id="result-count" aria-live="polite"></p></div>
      <div id="results"></div>
    </section>
  </div>`;
}
function showResults(){
  const selected=shoes.filter(s=>issue.ids.includes(s.id)&&(state.segment==='all'||stylesOf(s).includes(Number(state.segment)))&&(state.brand==='all'||s.brand===state.brand));
  if(window.SueleandoSecciones&&main.querySelector('.sm2-news')) return window.SueleandoSecciones.updateNews(selected);
  document.querySelector('#result-count').textContent=selected.length===1?'1 zapatilla':selected.length+' zapatillas';
  const reset=document.querySelector('#reset-filter');
  if(reset.contains(document.activeElement)&&state.segment==='all'&&state.brand==='all') document.querySelector('[data-segment="all"]').focus();
  reset.hidden=state.segment==='all'&&state.brand==='all';
  const groups=segmentGroups.map((label,segment)=>{
    // Sin filtro, cada zapatilla sale una vez, en su estilo principal. Con filtro, salen todas las de ese estilo.
    const entries=state.segment==='all'?selected.filter(s=>s.segment===segment):String(segment)===state.segment?selected:[];
    return entries.length?`<section class="news-group"><h2>${label}</h2><div class="news-list">${entries.map(newsRow).join('')}</div></section>`:'';
  });
  document.querySelector('#results').innerHTML=selected.length?groups.join(''):'<p class="empty">No hay zapatillas con esa combinación. Prueba otro estilo o marca.</p>';
}
function km(k,includeMethod=true){
  const [lo,hi,s0,s1]=k;
  return `<div class="km-top">${estimate}</div><p class="km-value">${lo}–${hi} km</p><div class="km-chart" role="img" aria-label="Vida útil orientativa de ${lo} a ${hi} kilómetros. Ventana ilustrativa de rebote óptimo de ${s0} a ${s1} kilómetros."><div class="track"><span class="life" style="left:0;width:100%"></span><span class="spring" style="left:${s0/hi*100}%;width:${(s1-s0)/hi*100}%"></span></div><div class="range-keys" aria-hidden="true"><span>Intervalo orientativo · ${lo}–${hi} km</span><span>Rebote óptimo · ${s0}–${s1} km</span></div></div><p class="small">Es una estimación, no una medición: rango de la familia de espuma ajustado por el grosor de la suela, para un corredor de 60 a 80 kg.</p>${includeMethod?'<a class="text-link small" href="#espumas/metodo">Cómo estimamos los kilómetros</a>':''}`;
}
function compare(a,b,{highlightLatest=false}={}){
  const lab=(s,index,unit)=>fmt(s.lab?.[index],unit);
  const fields=[['Año',s=>s.year],['Espuma',s=>s.foam],['Placa o varillas',s=>s.plate],['Peso medido',s=>lab(s,0,'g')],['Drop (marca)',s=>dropText(s)],['Altura med. talón / antepié',s=>s.lab?lab(s,3,'mm')+' / '+lab(s,4,'mm'):'—']];
  return `<div class="table-scroll"><table${highlightLatest?' class="version-table"':''}><caption class="sr-only">Comparación de ${a.name} y ${b.name}</caption><thead><tr><th scope="col">Característica</th><th scope="col">${a.name}</th><th scope="col">${b.name}</th></tr></thead><tbody>${fields.map(([name,value])=>`<tr><th scope="row">${name}</th><td>${value(a)}</td><td>${value(b)}</td></tr>`).join('')}</tbody></table></div>`;
}
function keyFacts(s){
  const [weight,measuredDrop,,heel,forefoot]=s.lab||[];
  const spec=s.spec||{};
  const announcedDrop=brandDrop(s);
  const height=(h,f)=>h!=null&&f!=null?number.format(h)+' / '+fmt(f,'mm'):null;
  const measuredHeight=height(heel,forefoot);
  const announcedHeight=height(spec.heel,spec.fore);
  // Cada dato guarda qué da cada fuente; solo se muestra junto, en «Fuentes», al final de la ficha (Nico, 16-12-2026).
  const field=(label,measured,announced,thirdSource,announcedBy='Marca')=>{
    const value=measured||announced||thirdSource||'—';
    const bySource=[
      measured&&'laboratorio de RunRepeat '+measured,
      announced&&(announcedBy==='Marca'?'marca':announcedBy)+' '+announced,
      thirdSource&&'Solereview '+thirdSource
    ].filter(Boolean);
    return [label,value,bySource];
  };
  const measure=(value,unit)=>value!=null?fmt(value,unit):null;
  const fields=[
    field('Peso',measure(weight,'g'),measure(spec.w,'g'),measure(s.sr?.w,'g')),
    field('Drop',measure(measuredDrop,'mm'),measure(announcedDrop,'mm'),null,s.src?.label.split(' · ')[0]||'Marca'),
    field('Altura · talón / antepié',measuredHeight,announcedHeight),
    ['Espuma',s.foam,null,foamsIn(s.foam).map(f=>`<a href="${foamLink(f)}">Ficha de ${f.name}</a>`).join(' · ')],
    ['Placa o varillas',s.plate]
  ];
  return fields;
}
// Todas las fuentes de una ficha, juntas al final (Nico, 16-12-2026): nada de columna ni origen junto a cada dato.
function shoeSources(s,previous){
  const refs=[
    s.official&&`${outbound(s.official,s.brand+' España · ficha oficial')} · construcción y drop anunciado.`,
    s.lab&&`${outbound(labBase+s.id,'RunRepeat · '+s.name)} · ${[['mediciones de laboratorio'],typeof materials!=='undefined'&&materials[s.id]?['descripción de materiales']:[],s.spec?['datos anunciados por la marca']:[]].flat().join(', ').replace(/, ([^,]*)$/,' y $1')}.`,
    s.src&&`${outbound(s.src.url,s.src.label)} · datos de esta versión.`,
    ...(s.more||[]).map(([u,l,use])=>`${outbound(u,l)} · ${use}.`),
    s.runnea&&`${outbound(s.runnea,'Runnea · '+s.brand+' '+s.name)} · peso y drop que indica, y su clasificación por uso, superficie, ritmo y distancia (ayuda a asignar los estilos).`,
    s.sr&&`${outbound(solereviewList,'Solereview · lista de análisis')} · peso y drop de su análisis.`,
    guideOf(s)&&`${outbound(labBase+s.id,'RunRepeat · tabla de laboratorio')} · medias de las zapatillas de diario, de ritmo y de competición, consultadas el 2 de enero de 2027.`,
    previous&&previous.lab&&`${outbound(labBase+previous.id,'RunRepeat · '+previous.name)} · datos de la edición anterior.`,
    ...podiumWins(s.id).map(p=>`${p.src.map(([u,l])=>outbound(u,l)).join(' · ')} · victoria en ${p.c} ${p.a}.`)
  ].filter(Boolean);
  const split=keyFacts(s).filter(([,,by])=>by&&by.length>1).map(([label,,by])=>`<li><b>${label}:</b> ${by.join(' · ')}.</li>`);
  return `<section class="panel shoe-sources" id="fuentes"><h2>Fuentes</h2><ol class="refs">${refs.map(x=>`<li>${x}</li>`).join('')}</ol>
    ${split.length?`<h3>Qué da cada fuente</h3><ul class="refs">${split.join('')}</ul>`:''}
    ${s.contrast?`<h3>Contraste de fuentes</h3><p>${s.contrast}</p>`:''}
    <p class="small">El nombre de la espuma y de la placa es el que da la marca. El texto de la ficha es análisis de Sueleando.</p></section>`;
}
function shoeHeading(s){
  const family=currentOf(s.family)||s;
  return `<div class="ficha-topbar"><div class="breadcrumbs"><a href="#modelos">Modelos</a> / <a href="${brandLink(s.brand)}">${s.brand}</a> / <a href="${modelLink(family)}">${s.family}</a> / ${s.year}</div>${modelSwitcher(s)}</div>
    <header class="shoe-heading${shoePhoto(s)?'':' no-photo'}"><div><p class="eyebrow">${s.brand} · ${styleLabel(s)} · ${s.surface}</p>
    <h1>${s.name}</h1><p class="lead">${s.desc}</p>${s.avance?`<p class="small auto-note"><b>Ficha de avance</b> · Actualización del ${dateFormatter.format(new Date(s.auto))}. Datos anunciados por la marca, recogidos en las fuentes del final. Todavía no hay mediciones de laboratorio. ${s.avance}</p>`:s.auto?`<p class="small auto-note">Ficha automática de la actualización del ${dateFormatter.format(new Date(s.auto))}, con datos sueltos de RunRepeat${s.runnea?' y Runnea':''}. El texto sale de las cifras: no copia reseñas.</p>`:''}</div>
    ${shoePhoto(s)}</header>`;
}
function shoePhoto(s){
  const p=typeof shoePhotos!=='undefined'&&shoePhotos[s.id];
  // Sin foto con permiso, la ficha no lleva imagen (Nico, 13-12-2026: fichas solo con título y texto).
  if(!p||!p.publicar||!p.permisoEscrito) return '';
  const dir=`media/fichas/${s.id}/`, alt=n=>`${s.brand} ${s.name}, foto ${n} de ${p.fotos.length}`;
  const [w,h]=p.fotos[0];
  const thumbs=p.fotos.length>1?`<div class="photo-thumbs">${p.fotos.map((_,i)=>`<button type="button" data-photo="${i+1}" aria-label="Ver foto ${i+1} de ${p.fotos.length}" aria-current="${!i}"><img src="${dir}${i+1}-480.webp" alt="" width="96" height="64" loading="lazy" decoding="async"></button>`).join('')}</div>`:'';
  return `<figure class="detail-photo shoe-photo" data-photo-dir="${dir}" data-photo-name="${s.brand} ${s.name}" data-photo-total="${p.fotos.length}">
      <div class="shoe-photo-main"><img src="${dir}1-1200.webp" srcset="${dir}1-480.webp 480w, ${dir}1-1200.webp 1200w" sizes="(min-width: 800px) 45vw, 100vw" alt="${alt(1)}" width="${w}" height="${h}" decoding="async"></div>
      ${thumbs}<figcaption>Imagen: ${p.marca} · ${outbound(p.comunicado,p.origen[0].toLowerCase()+p.origen.slice(1))}.</figcaption></figure>`;
}
// Incluye la versión anunciada (avance) junto a la actual, si las dos están en la biblioteca.
const familyVersions = current => [...older,...shoes].filter(x=>x.family===current.family).sort((a,b)=>a.year-b.year||(parseFloat((a.name.match(/[\d.]+(?!.*\d)/)||[0])[0])-parseFloat((b.name.match(/[\d.]+(?!.*\d)/)||[0])[0])));
function versionChange(a,b){
  const out=[], signed=(d,unit,more,less)=>`${number.format(Math.abs(Math.round(d*10)/10))} ${unit} ${d>0?more:less}`;
  const norm=t=>String(t).replace(/\s*\([^)]*\)/g,'').toLowerCase().trim();
  if(norm(a.foam)!==norm(b.foam)) out.push(`espuma: ${a.foam} → ${b.foam}`);
  if(norm(a.plate)!==norm(b.plate)) out.push(`placa: ${a.plate} → ${b.plate}`);
  if(a.lab&&b.lab){
    const [w1,,d1,h1,f1,,r1]=a.lab,[w2,,d2,h2,f2,,r2]=b.lab;
    if(w1!=null&&w2!=null&&Math.abs(w2-w1)>=3) out.push('peso medido: '+signed(w2-w1,'g','más','menos'));
    if(h1!=null&&h2!=null&&Math.abs(h2-h1)>=1) out.push('talón: '+signed(h2-h1,'mm','más alto','más bajo'));
    if(f1!=null&&f2!=null&&Math.abs(f2-f1)>=1) out.push('antepié: '+signed(f2-f1,'mm','más alto','más bajo'));
    if(d1!=null&&d2!=null&&d1!==d2) out.push(`drop anunciado: ${fmt(d1,'mm')} → ${fmt(d2,'mm')}`);
    if(r1!=null&&r2!=null&&Math.abs(r2-r1)>=2) out.push(`retorno de energía: ${fmt(r1,'%')} → ${fmt(r2,'%')}`);
  }
  // Una versión anunciada se compara por los datos de la marca, nunca con mediciones de la otra.
  else if(b.avance&&a.spec&&b.spec){
    for(const [k,label,unit] of [['w','peso anunciado','g'],['heel','talón anunciado','mm'],['fore','antepié anunciado','mm'],['drop','drop anunciado','mm']])
      if(a.spec[k]!=null&&b.spec[k]!=null&&a.spec[k]!==b.spec[k]) out.push(`${label}: ${fmt(a.spec[k],unit)} → ${fmt(b.spec[k],unit)}`);
  }
  if(!out.length) return a.lab&&b.lab?`Frente a la ${a.name}, sin cambios grandes en las mediciones.`:`Frente a la ${a.name}: no hay mediciones de las dos versiones para compararlas.`;
  return `Frente a la ${a.name}: ${out.join('; ')}.`;
}
function materialsSection(s){
  const m=typeof materials!=='undefined'&&materials[s.id];
  if(!m) return '';
  const L=m.lab, n=v=>number.format(v);
  const vs=(k,unit)=>L[k]?`${fmt(L[k][0],unit)} <small>(media ${fmt(L[k][1],unit)})</small>`:'—';
  const cmp=(k,lowGood,txtLow,txtHigh,txtMid,tol)=>{if(!L[k])return '';const [v,a]=L[k];return v<a-tol?txtLow:v>a+tol?txtHigh:txtMid;};
  // Mediasuela
  const soft=cmp('soft',true,'Más blanda que la media.','Más firme que la media.','Dureza cercana a la media.',3);
  const mid=`<p>Espuma principal: <strong>${s.foam}</strong>, de la familia ${m.fam.join(' + ')}. ${soft} Con este material, la biblioteca de espumas estima una vida útil de ${n(s.km[0])}–${n(s.km[1])} km.${m.note?' '+m.note+'.':''}</p>`;
  const midRows=[['Material',m.fam.join(' + ')],['Blandura (más bajo = más blanda)',vs('soft','AC')],['Placa o varillas',s.plate]];
  // Suela
  const wear=L.wear?(L.wear[0]<=L.wear[1]*0.8?'Se desgastó poco en la prueba de abrasión, buena señal de duración.':L.wear[0]>=L.wear[1]*1.3?'Se desgastó más que la media en la prueba de abrasión: cuenta con una vida más corta de la suela.':'Desgaste parecido a la media en la prueba de abrasión.'):'';
  const grip=cmp('grip',false,'Agarre del antepié por debajo de la media en el ensayo.','Agarre del antepié por encima de la media en el ensayo.','Agarre del antepié en la media del ensayo.',0.1);
  const thin=s.segment===5?'':L.sole&&L.sole[0]<2.5?' La goma es fina (menos de 2,5 mm), por eso el método de kilómetros le aplica un factor de 0,9.':L.sole&&L.sole[0]>=3?' La goma es gruesa, uno de los motivos de su vida útil estimada.':'';
  const sole=`<p>${m.comp.startsWith('No identificado')?'Las fuentes consultadas no nombran el compuesto de goma.':'Compuesto: <strong>'+m.comp+'</strong>.'}${m.cov?' '+m.cov+'.':''} ${wear} ${grip}${thin}</p>`;
  const soleRows=[['Compuesto',m.comp],['Grosor de la goma',vs('sole','mm')],['Desgaste en la prueba de abrasión',vs('wear','mm')],['Agarre del antepié (coeficiente)',L.grip?`${n(L.grip[0])} <small>(media ${n(L.grip[1])})</small>`:'—'],...(L.hard?[['Dureza de la goma',vs('hard','HC')]]:[])];
  // Corte
  const gus={'Both sides (semi)':'semifijada a los dos lados','Both sides (full)':'cosida a los dos lados','Sock like':'tipo calcetín','None':'suelta, sin fuelle'}[m.lab.gusset]||'—';
  const br=L.br?(L.br[0]>L.br[1]+8?'Muy transpirable en el ensayo.':L.br[0]<L.br[1]-8?'Más cálida que la media: tenlo en cuenta en verano.':'Transpirabilidad en la media.'):L.brold?(L.brold[0]>=4?'Muy transpirable en el ensayo.':L.brold[0]<=2?'Más cálida que la media: tenlo en cuenta en verano.':'Transpirabilidad en la media.'):'';
  const toe=L.toe?(L.toe[0]<=1?' La puntera resistió poco a la abrasión: si tus uñas suelen romper la malla, será lo primero en ceder.':L.toe[0]>=4?' La puntera resistió muy bien la abrasión.':''):'';
  const counter=L.counter?(L.counter[0]>=4?' El contrafuerte es rígido: sujeta el talón, pero si tienes sensible la inserción del Aquiles, comprueba que no te roce.':L.counter[0]<=2?' El contrafuerte es flexible: el talón queda más libre y menos sujeto.':''):'';
  const insole=m.lab.removable?` La plantilla (${fmt(L.insole?L.insole[0]:null,'mm')}) se puede sacar: si usas plantillas a medida, comprueba que caben sin apretar el empeine.`:' La plantilla no se puede sacar, así que es difícil usar plantillas a medida.';
  const upper=`<p>${m.up?'Tipo de corte: <strong>'+m.up+'</strong>.':'Las fuentes consultadas no detallan el tipo de malla.'} ${br}${toe}${counter}${insole}</p>`;
  const upRows=[['Tipo',m.up||'No detallado'],['Transpirabilidad',L.br?vs('br','BR'):L.brold?`${n(L.brold[0])}/5 <small>(media ${n(L.brold[1])})</small>`:'—'],['Resistencia de la puntera',L.toe?`${n(L.toe[0])}/5 <small>(media ${n(L.toe[1])})</small>`:'—'],['Resistencia del acolchado del talón',L.heel?`${n(L.heel[0])}/5 <small>(media ${n(L.heel[1])})</small>`:'—'],['Rigidez del contrafuerte',L.counter?`${n(L.counter[0])}/5 <small>(media ${n(L.counter[1])})</small>`:'—'],['Lengüeta',`${gus}${L.tongue?', '+fmt(L.tongue[0],'mm')+' de acolchado':''}`],['Plantilla',`${L.insole?fmt(L.insole[0],'mm'):'—'} · ${m.lab.removable?'extraíble':'fija'}${m.tech?' · '+m.tech:''}`]];
  const block=(title,rows,text)=>`<div class="material-layer"><h3>${title}</h3>${text}<div class="table-scroll"><table><tbody>${rows.map(([a,b])=>`<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</tbody></table></div></div>`;
  return foldable(s,'materiales','Materiales',`<p class="small">La media es la de las zapatillas ${m.avg||(s.segment===5?'de trail':'de asfalto')} medidas en el laboratorio. El texto es análisis de Sueleando.</p>
    ${block('Mediasuela',midRows,mid)}${block('Suela',soleRows,sole)}${block('Corte y malla',upRows,upper)}
    ${foamsIn(s.foam).map(f=>`<a class="text-link small" href="${foamLink(f)}">Ver la ficha de ${f.name}</a>`).join(' · ')||'<a class="text-link small" href="#espumas">Ver la biblioteca de espumas</a>'}`);
}
function cutawayFigure(){
  return `<figure class="detail-photo cutaway-figure"><img src="media/zapatilla-en-corte.webp" alt="Vista lateral de una zapatilla cortada a lo largo, con el pie dentro y la plantilla, la mediasuela y la suela a la vista" width="1200" height="800" loading="lazy"><figcaption>Ilustración de Sueleando · Corte longitudinal de una zapatilla genérica.</figcaption></figure>`;
}
// ── Ficha v2 (diseño de Nico, 17-12-2026): resumen en 10 segundos, medidas, partes por color e hitos. Sin dibujos.
// Todo sale de data.js; si falta un dato, el hueco no se muestra. Las fuentes siguen juntas al final.
const mmText = v => v==null?'—':number.format(Math.round(v*10)/10)+' mm';
const signedText = (d,unit) => (d>0?'+':d<0?'−':'±')+number.format(Math.abs(Math.round(d*10)/10))+' '+unit;
function modelSwitcher(s){
  const opts=brands.map(b=>`<optgroup label="${b}">${shoes.filter(x=>x.brand===b).map(x=>`<option value="${x.id}"${x.id===s.id?' selected':''}>${x.name}</option>`).join('')}</optgroup>`).join('');
  const current=shoes.includes(s)?'':`<option value="${s.id}" selected>${s.name} (versión anterior)</option>`;
  return `<label class="model-switcher"><span>Cambiar de modelo</span><select data-model-switch>${current}${opts}</select></label>`;
}
function softBadge(s){
  const m=typeof materials!=='undefined'&&materials[s.id];
  const soft=m&&m.lab&&m.lab.soft;
  if(!soft) return '';
  const [v,a]=soft;
  return v<a-3?'Tacto: más blanda que la media':v>a+3?'Tacto: más firme que la media':'Tacto: dureza en la media';
}
function summaryCard(color,icon,title,sub,body,badge){
  return `<article class="summary-card ${color}"><div><div class="sc-header"><span class="sc-icon" aria-hidden="true">${icon}</span><div><h2 class="sc-title">${title}</h2><p class="sc-sub">${sub}</p></div></div>${body}</div>${badge?`<span class="sc-badge">${badge}</span>`:''}</article>`;
}
function fichaSummary(s,previous){
  const w=previous&&previous.lab&&s.lab&&s.lab[0]!=null&&previous.lab[0]!=null?s.lab[0]-previous.lab[0]:null;
  return `<section class="summary-grid" id="encaje" aria-label="Resumen en 10 segundos">
    ${summaryCard('orange','🎯','¿Para quién es?','Encaja con',`<p class="sc-body">${s.yes}</p><p class="sc-body sc-not"><b>Mejor otra si:</b> ${s.no}</p>`,`Uso: ${styleLabel(s)} · ${s.surface}`)}
    ${summaryCard('blue','👣','¿Cómo se siente?','Tacto y respuesta',`<p class="sc-body">${s.feel}</p>`,softBadge(s))}
    ${summaryCard('green','⚖',previous?`¿Qué cambia frente a la ${previous.name}?`:'¿Qué cambia?','Evolución y peso',`<p class="sc-body">${s.change}</p>`,w!=null&&Math.abs(w)>=1?`Peso medido: ${signedText(w,'g')}`:'')}
  </section>`;
}
function fichaGeometry(s,previous){
  // Sin laboratorio, se comparan datos de la marca con datos de la marca.
  const ps=previous&&previous.spec;
  const L=s.lab||[], P=s.lab?previous&&previous.lab:ps&&[ps.w,null,ps.drop,ps.heel,ps.fore];
  const heel=L[3]??s.spec?.heel, fore=L[4]??s.spec?.fore, drop=brandDrop(s), weight=L[0]??s.spec?.w;
  const pd=previous?brandDrop(previous):null;
  const boxes=[
    ['Altura talón',heel,P?P[3]:null,'mm'],['Altura antepié',fore,P?P[4]:null,'mm'],
    ['Drop anunciado',drop,pd,'mm'],[s.lab?'Peso medido':'Peso anunciado',weight,P?P[0]:null,'g']
  ].filter(([,v])=>v!=null);
  // Las fuentes no coinciden en el peso anunciado: se muestra el rango, sin compararlo con la versión anterior.
  if(s.spec?.wRange) boxes.push(['Peso anunciado',s.spec.wRange,null,'g']);
  if(!boxes.length) return '';
  return `<section class="panel" id="geometria"><h2 class="panel-title">Medidas y geometría</h2>
    <div class="metrics-grid">${boxes.map(([l,v,p,u])=>`<div class="metric-box"><p class="metric-label">${l}</p><p class="metric-value">${Array.isArray(v)?v.join('–'):number.format(v)} ${u}</p>${p!=null?`<p class="metric-diff">${signedText(v-p,u)} frente a la ${previous.name} (${number.format(p)} ${u})</p>`:''}</div>`).join('')}</div>
    <p class="small geo-note">${s.lab?'Alturas y peso medidos en una muestra; drop anunciado por la marca.':'Datos anunciados: esta versión no tiene mediciones de laboratorio.'}</p>
  </section>`;
}
function fichaParts(s){
  const m=typeof materials!=='undefined'&&materials[s.id], L=m&&m.lab||{};
  const none='Las fuentes consultadas no lo detallan.';
  const foamLinks=foamsIn(s.foam).map(f=>`<a class="text-link" href="${foamLink(f)}">Ficha de ${f.name}</a>`).join(' · ');
  const noPlate=/^sin placa/i.test(s.plate||'');
  const br=L.br?(L.br[0]>L.br[1]+8?'Transpirabilidad alta':L.br[0]<L.br[1]-8?'Transpirabilidad baja':'Transpirabilidad media'):'';
  const wear=L.wear?(L.wear[0]<=L.wear[1]*0.8?'Desgaste bajo en el ensayo':L.wear[0]>=L.wear[1]*1.3?'Desgaste alto en el ensayo':'Desgaste medio en el ensayo'):'';
  const comp=m&&m.comp&&!m.comp.startsWith('No identificado')?m.comp:null;
  const parts=[
    ['upper','Corte (upper)',br,m&&m.up?m.up+'.':s.parts?.upper||none],
    ['midsole','Mediasuela (espuma)',softBadge(s).replace('Tacto: ',''),`${s.foam}${m&&m.fam?`, de la familia ${m.fam.join(' + ')}`:s.avance&&foamsIn(s.foam)[0]?`, de la familia ${foamGroup(foamsIn(s.foam)[0])}`:''}.${m&&m.note?` ${m.note}.`:''}${foamLinks?' '+foamLinks:''}`],
    ['plate','Placa o varillas',s.plate?(noPlate?'Sin placa':'Con placa o varillas'):'',s.plate?s.plate+'.':none],
    ['outsole','Suela',wear,m?`${comp?comp+'.':'Las fuentes consultadas no nombran el compuesto de goma.'}${m.cov?' '+m.cov+'.':''}`:s.parts?.outsole||none],
    ...(m&&m.lab?[['insole','Plantilla',m.lab.removable?'Extraíble':'Fija',`${L.insole?`${fmt(L.insole[0],'mm')} de grosor. `:''}${m.lab.removable?'Se puede sacar.':'No se puede sacar.'}${m.tech?' '+m.tech+'.':''}`]]:[])
  ];
  return `<section class="panel" id="partes"><h2 class="panel-title">Descripción por partes</h2>
    <div class="parts-grid">${parts.map(([k,n,tag,d])=>`<article class="part-card ${k}"><div class="part-top"><h3 class="part-name">${n}</h3>${tag?`<span class="part-tag">${tag}</span>`:''}</div><p class="part-desc">${d}</p></article>`).join('')}</div>
  </section>`;
}
function fichaTimeline(s){
  const family=currentOf(s.family)||s;
  const vs=familyVersions(family), i=vs.indexOf(s), before=i>0?vs[i-1]:null, next=vs[i+1];
  const o=typeof origins!=='undefined'&&origins[s.family];
  const meta=x=>[x.lab&&x.lab[0]!=null?number.format(x.lab[0])+' g':x.avance&&x.spec?(x.spec.wRange?x.spec.wRange.join('–'):number.format(x.spec.w))+' g (marca)':null,brandDrop(x)!=null?'Drop '+mmText(brandDrop(x)):null,x.foam].filter(Boolean);
  const steps=[];
  if(o&&o.name&&vs[0]&&(o.year==null||o.year<vs[0].year)) steps.push({year:`${o.year?o.year+' · ':''}La original: ${o.name}`,meta:[o.specs,o.foam].filter(Boolean),desc:o.goal||o.note||''});
  if(before) steps.push({year:`${before.year} · ${before.name}`,meta:meta(before),desc:i>1?versionChange(vs[i-2],before):'La versión más antigua de la biblioteca.',href:detailLink(before)});
  steps.push({year:`${s.year} · ${s.name}${s.avance?' (avance)':next&&!next.avance?'':' (actual)'}`,meta:meta(s),desc:before?versionChange(before,s):(steps.length?'La versión más antigua medida de la biblioteca.':'Primera versión de esta familia en la biblioteca.'),current:true});
  if(next) steps.push({year:`${next.year} · ${next.name}${next.avance?' (avance)':''}`,meta:meta(next),desc:versionChange(s,next),href:detailLink(next)});
  const shown=steps.slice(-3);
  return `<section class="panel timeline-panel" id="version"><h2 class="panel-title">Evolución por hitos</h2>
    <div class="timeline-row">${shown.map((st,k)=>`${k?'<div class="t-arrow" aria-hidden="true">→</div>':''}<article class="t-card${st.current?' current':''}"><h3 class="t-year">${st.href?`<a href="${st.href}">${st.year}</a>`:st.year}</h3>${st.meta.length?`<div class="t-meta">${st.meta.map(x=>`<span>${x}</span>`).join('')}</div>`:''}${st.desc?`<p class="t-desc">${st.desc}</p>`:''}</article>`).join('')}</div>
    <div class="lab-footer"><a class="lab-btn" href="${modelLink(family)}">Ver la línea de tiempo completa</a><a class="lab-btn" href="${detailAnchor(s,'fuentes')}">Ver los datos de laboratorio y las fuentes</a></div>
  </section>`;
}
// ── Guía (Nico, 02-01-2027): momentos, datos traducidos, prueba en tienda y tablas plegadas. Solo en las fichas que están en `guides` (data.js).
const guideOf = s => typeof guides!=='undefined'&&guides[s.id];
// clave, nombre, qué es, valor, unidad, margen que cuenta como «en la media», etiqueta por debajo, etiqueta por encima
const guideData = [
  ['drop','Drop','Cuánto más alto queda el talón que los dedos.',s=>s.lab[1],'mm',1.5,'Más bajo que la media','Más alto que la media'],
  ['stack','Altura: talón / dedos','Lo que hay entre tu pie y el suelo, contando la suela.',s=>s.lab[4],'mm',2,'Menos que la media bajo los dedos','Más que la media bajo los dedos'],
  ['weight','Peso','Lo que pesa una zapatilla, en talla de hombre.',s=>s.lab[0],'g',10,'Más ligera que la media','Más pesada que la media'],
  ['soft','Blandura de la espuma','Cuánto cede la espuma al apretarla. Cuanto más bajo el número, más blanda.',s=>s.extra[0],'AC',3,'Más blanda que la media','Más firme que la media'],
  ['shock','Amortiguación del talón','Cuánto impacto absorbe el talón en una máquina de ensayo.',s=>s.lab[5],'SA',5,'Menos que la media','Más que la media'],
  ['back','Rebote','Qué parte de la energía devuelve la parte delantera al aplastarla.',s=>s.lab[6],'%',3,'Menos que la media','Más que la media'],
  ['toe','Anchura de la puntera','El espacio a lo ancho para los dedos.',s=>s.extra[1],'mm',1.5,'Más estrecha que la media','Más ancha que la media'],
  ['flex','Rigidez al doblarla','La fuerza que hace falta para doblarla por delante.',s=>s.extra[2],'N',2,'Más flexible que la media','Más rígida que la media']
];
function foldable(s,id,title,body){
  return guideOf(s)?`<section class="panel" id="${id}"><details class="ficha-fold"><summary><h2>${title}</h2><span class="fold-hint">Ver las tablas</span></summary>${body}</details></section>`:`<section class="panel" id="${id}"><h2>${title}</h2>${body}</section>`;
}
function guideMoments(g){
  return `<section class="panel" id="momento"><h2 class="panel-title">¿Para qué momento?</h2>
    <div class="moments-grid">${g.moments.map(([name,level,tag,text])=>`<article class="moment-card level-${level}"><h3 class="part-name">${name}</h3><p class="moment-tag">${tag}</p><p class="part-desc">${text}</p></article>`).join('')}</div></section>`;
}
function guideNumbers(s,g){
  const avg=labAverages[g.avg], n=v=>number.format(v);
  const cards=guideData.filter(([k])=>g.feel[k]).map(([k,name,what,get,unit,tol,low,high])=>{
    const v=get(s), a=avg[k==='stack'?'fore':k], tag=v<a-tol?low:v>a+tol?high:'En la media';
    // El drop que se destaca es el de la marca; el medido va al lado si difiere en más de 2 mm (Nico, 09-12-2026).
    const value=k==='drop'?dropText(s):k==='stack'?`${n(s.lab[3])} / ${fmt(v,unit)}`:fmt(v,unit);
    const mean=k==='stack'?`${n(avg.heel)} / ${fmt(a,unit)}`:fmt(a,unit);
    return `<article class="metric-box data-card"><div class="part-top"><h3 class="part-name">${name}</h3><span class="part-tag">${tag}</span></div><p class="metric-value">${value}</p><p class="data-what">${what} Media: ${mean}.</p><p class="part-desc"><b>Al correr:</b> ${g.feel[k]}</p></article>`;
  }).join('');
  return `<section class="panel" id="datos"><h2 class="panel-title">Los datos, traducidos</h2><div class="data-grid">${cards}</div>
    <p class="small geo-note">Medido en una sola muestra; el drop destacado es el que anuncia la marca. «Media» es la de las zapatillas ${g.avg}. Que un dato sea alto o bajo no lo hace mejor ni peor.</p></section>`;
}
function guideTryOn(g){
  return `<section class="panel criterion" id="criterio"><p class="kicker">Análisis de Sueleando</p><h2>Pruébala así</h2><ol class="try-list">${g.tryOn.map(([a,b])=>`<li><b>${a}.</b> ${b}</li>`).join('')}</ol></section>`;
}
function detail(s){
  const previous=previousOf(s);
  const isCurrent=shoes.includes(s);
  if(!isCurrent){
    const family=currentOf(s.family);
    return `<article class="wrap shoe-page ficha-v2">
      ${shoeHeading(s)}
      ${fichaGeometry(s,null)}${fichaParts(s)}
      ${fichaTimeline(s)}
      ${victoriesSection(s)}
      ${shoeSources(s,null)}
      <a class="text-link" href="${detailLink(family)}">Ver análisis de ${family.name}</a>
    </article>`;
  }
  const lab=s.lab;
  const alternatives=shoes.filter(x=>x.id!==s.id&&(x.segment===5)===(s.segment===5)).sort((a,b)=>Math.abs(a.segment-s.segment)-Math.abs(b.segment-s.segment)).slice(0,2);
  if(!alternatives.length) alternatives.push(shoes[0]);
  const materialDetails=materialsSection(s), guide=guideOf(s);
  return `<article class="wrap shoe-page ficha-v2">
    ${shoeHeading(s)}
    ${fichaSummary(s,previous)}
    ${guide?guideMoments(guide)+guideNumbers(s,guide):fichaGeometry(s,previous)}${fichaParts(s)}
    ${fichaTimeline(s)}
    <nav class="shoe-jump" aria-label="Más de esta ficha">
      <a href="${detailAnchor(s,'criterio')}">Qué probar</a><a href="${detailAnchor(s,'duracion')}">Vida útil</a>
      <a href="${detailAnchor(s,'sensaciones')}">Ajuste</a>${materialDetails?`<a href="${detailAnchor(s,'materiales')}">Materiales</a>`:''}
      <a href="${detailAnchor(s,'laboratorio')}">Laboratorio</a><a href="${detailAnchor(s,'fuentes')}">Fuentes</a>
    </nav>
    <div class="shoe-analysis">
      <div class="shoe-pair">
        ${guide?guideTryOn(guide):`<section class="panel criterion" id="criterio"><p class="kicker">Análisis de Sueleando</p><h2>Lo que conviene probar</h2><p>${s.criterion}</p></section>`}
        <section class="panel" id="duracion"><h2>Vida útil orientativa</h2>${s.km?km(s.km):'<p>Sin estimación: las fuentes consultadas no identifican la espuma.</p>'}</section>
      </div>
      ${victoriesSection(s)}
      <section class="panel" id="sensaciones"><h2>Ajuste, a favor y a tener en cuenta</h2><h3>Ajuste y empeine</h3><p>${s.fit}</p><div class="pros"><div><h3>A favor</h3><ul>${s.pros.map(x=>`<li>${x}</li>`).join('')}</ul></div><div><h3>A tener en cuenta</h3><ul>${s.cons.map(x=>`<li>${x}</li>`).join('')}</ul></div></div></section>
      ${materialDetails}
      ${foldable(s,'laboratorio','Datos de laboratorio',`${!lab?'<p>Todavía no hay mediciones de laboratorio de esta zapatilla. Las añadiremos cuando se publiquen.</p>':`<p>Mediciones de laboratorio sobre una muestra. El retorno describe el ensayo mecánico de la zapatilla completa.</p>
      <div class="table-scroll"><table><caption class="sr-only">Mediciones de laboratorio</caption><thead><tr><th scope="col">Medición</th><th scope="col">Resultado</th></tr></thead><tbody>
      ${[['Absorción de impacto · talón',fmt(lab[5],'SA')],['Retorno de energía · antepié',fmt(lab[6],'%')],['Drop anunciado por la marca',fmt(brandDrop(s),'mm')],...(measuredDiffers(s)?[['Drop medido en la muestra',fmt(lab[1],'mm')]]:[]),['Peso medido',fmt(lab[0],'g')],['Altura medida · talón / antepié',mmText(lab[3])+' / '+mmText(lab[4])],...(s.extra?[['Blandura de la mediasuela (más bajo = más blanda)',fmt(s.extra[0],'AC')],['Ancho de la puntera',fmt(s.extra[1],'mm')],['Rigidez al doblarla',fmt(s.extra[2],'N')],['Rigidez a la torsión',fmt(s.extra[3],'Nm')],['Grosor de la suela',fmt(s.extra[4],'mm')]]:[])].map(([label,value])=>`<tr><th scope="row">${label}</th><td>${value}</td></tr>`).join('')}
      </tbody></table></div>`}`)}
      <div class="shoe-pair">
        <section class="panel"><h2>Alternativas</h2><ul class="refs">${alternatives.map(x=>`<li><a href="${detailLink(x)}">${x.brand} ${x.name}</a> · ${segmentNames[x.segment]}</li>`).join('')}</ul></section>
        ${publishedPosts.length?`<section class="panel"><h2>¿Dudas con esta zapatilla?</h2><p>Pregunta en la Comunidad: Nico responde en público.</p><a class="text-link" href="#comunidad">Ir a la Comunidad</a></section>`:''}
      </div>
      ${shoeSources(s,previous)}
      ${compraActiva?`<section class="panel buy"><span class="tag">Enlaces de afiliado · por activar</span><h2>Dónde comprar</h2><p>Los enlaces afiliados podrán generar una comisión para Sueleando. En esta maqueta, el enlace lleva a la web oficial de la marca y no genera comisión.</p><div class="actions"><a class="button" href="${s.official||s.store}" target="_blank" rel="noopener noreferrer">Ver en ${s.brand}</a></div></section>`:''}
    </div>
  </article>`;
}
// Biblioteca de modelos (rediseño, paso 2): buscador, filtro por estilo y por marca. El orden siempre es por marca, sin rankings.
const modelFilter = {q:'',style:'all'};
const modelFamilies = brand => shoes.filter(s=>(!brand||s.brand===brand)&&s===currentOf(s.family));
const familyText = s => plain([s.brand,s.family,...familyVersions(s).flatMap(v=>[v.name,v.foam])].join(' '));
function modelMatches(brand){
  const words=plain(modelFilter.q).trim().split(/\s+/).filter(Boolean);
  return modelFamilies(brand).filter(s=>(modelFilter.style==='all'||stylesOf(s).includes(Number(modelFilter.style)))&&(!words.length||words.every(w=>familyText(s).includes(w))));
}
function modelCard(s){
  const vs=familyVersions(s);
  return `<li><a class="model-card" href="${modelLink(s)}"><span class="model-card-style">${styleLabel(s)}</span><h3>${s.family}</h3><p>${vs.length>1?`${vs[0].year}–${vs.at(-1).year} · ${vs.length} versiones`:`${s.year} · 1 versión`}</p></a></li>`;
}
function modelResults(brand){
  const found=modelMatches(brand);
  const groups=brands.filter(b=>found.some(s=>s.brand===b));
  return `<p class="model-count" role="status">${found.length} ${found.length===1?'modelo':'modelos'}</p>${groups.map(b=>`<section class="model-group"><h2>${brand?b:`<a href="${brandLink(b)}">${b}</a>`}</h2><ul class="model-grid">${found.filter(s=>s.brand===b).map(modelCard).join('')}</ul></section>`).join('')||'<p class="empty">No hay modelos con esa combinación. Prueba otra palabra, otro estilo u otra marca.</p>'}`;
}
function modelLibrary(brand){
  const used=new Set(modelFamilies(brand).flatMap(stylesOf));
  if(modelFilter.style!=='all'&&!used.has(Number(modelFilter.style))) modelFilter.style='all';
  // Una búsqueda anterior nunca deja vacía la página de una marca al llegar desde el menú.
  if(!modelMatches(brand).length){modelFilter.q='';modelFilter.style='all';}
  const styleButton=(value,label)=>`<button type="button" data-model-style="${value}" aria-pressed="${modelFilter.style===String(value)}">${label}</button>`;
  return `<div class="wrap compact-page models-page" data-brand="${brand||''}">
    <header class="models-hero"><p class="kicker">Biblioteca técnica</p><h1>${brand||'Modelos'}</h1><p>${brand?`Busca un modelo de ${brand} y compara sus versiones.`:`${shoes.length+older.length} fichas de ${brands.length} marcas. Busca la tuya y compara sus versiones.`}</p>
      <label class="sr-only" for="model-q">Buscar por marca, modelo o espuma</label><input id="model-q" class="input" type="search" autocomplete="off" placeholder="Marca, modelo o espuma" value="${escapeHtml(modelFilter.q)}"></header>
    <div class="model-tools"><div class="model-styles" role="group" aria-label="Filtrar por estilo">${styleButton('all','Todos')}${segmentNames.map((n,i)=>used.has(i)?styleButton(i,n):'').join('')}</div>
      <label class="sr-only" for="model-brand">Marca</label><select id="model-brand"><option value="#modelos">Todas las marcas</option>${brands.map(b=>`<option value="${brandLink(b)}"${b===brand?' selected':''}>${b}</option>`).join('')}</select></div>
    <div id="model-results">${modelResults(brand)}</div>
  </div>`;
}
// Lista completa de fichas, por marca y nombre (zapatillas/). Google llega desde aquí a cada una.
function allSheets(){
  const list=allShoes();
  return `<div class="wrap compact-page all-sheets"><p class="breadcrumbs"><a href="#modelos">Modelos</a> / Todas las fichas</p>
    ${compactHeading('Biblioteca técnica','Todas las fichas',`${list.length} fichas de ${brands.length} marcas, por orden alfabético.`)}
    ${brands.map(b=>`<section><h2>${b}</h2><ul>${list.filter(s=>s.brand===b).sort((x,y)=>x.name.localeCompare(y.name,'es',{numeric:true})).map(s=>`<li><a href="${detailLink(s)}">${s.name}</a> <span>${s.year}</span></li>`).join('')}</ul></section>`).join('')}</div>`;
}
function refreshModels(){
  const page=document.querySelector('.models-page');
  if(!page) return;
  page.querySelectorAll('[data-model-style]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.modelStyle===modelFilter.style)));
  page.querySelector('#model-results').innerHTML=modelResults(page.dataset.brand||undefined);
}
document.addEventListener('input',event=>{if(event.target.id==='model-q'){modelFilter.q=event.target.value;refreshModels();}});
document.addEventListener('change',event=>{if(event.target.id==='model-brand') location.hash=event.target.value;});
document.addEventListener('click',event=>{const b=event.target.closest('[data-model-style]');if(b){modelFilter.style=b.dataset.modelStyle;refreshModels();}});
function originSection(current){
  const o=typeof origins!=='undefined'&&origins[current.family];
  if(!o) return '';
  const miss='<span class="small">Sin dato en las fuentes consultadas</span>';
  const rows=[['Modelo',o.name],['Año',o.year],['Espuma y mediasuela',o.foam],['Suela',o.sole],['Corte (upper)',o.upper],['Datos publicados',o.specs]];
  return `<section class="flat-section" id="original"><h2>La versión original</h2>
    ${o.goal?`<p>${o.goal}</p>`:''}${o.note?`<p class="small">${o.note}</p>`:''}
    ${o.name?`<div class="table-scroll"><table><tbody>${rows.map(([a,b])=>`<tr><th scope="row">${a}</th><td>${b??miss}</td></tr>`).join('')}</tbody></table></div>`:''}
    ${o.src.length?`<p class="small">Fuentes: ${o.src.map(([u,l])=>outbound(u,l)).join(' · ')}. Datos de historia de la marca, no de laboratorio.</p>`:''}
  </section>`;
}
function models(param){
  const current=shoes.find(x=>x.id===param);
  if(!current){
    const brand=brands.find(value=>brandId(value)===param);
    return modelLibrary(brand);
  }
  const previous=previousOf(current);
  return `<div class="wrap compact-page">
    <div class="breadcrumbs"><a href="#modelos">Modelos</a> / <a href="${brandLink(current.brand)}">${current.brand}</a></div>
    ${compactHeading(styleLabel(current),current.family,current.desc)}
    <div class="shoe-grid family-detail">
      <section class="flat-section shoe-versions"><h2>Versiones cara a cara</h2><p>${current.change}</p>
        ${previous?compare(previous,current,{highlightLatest:true}):''}
        ${previous&&!previous.lab?'<p class="small">El guion indica que el dato de la versión anterior no está en la biblioteca.</p>':''}
        <a class="text-link small" href="${detailAnchor(current,'fuentes')}">Ver fuentes de la comparación</a>
      </section>
      ${originSection(current)}
      <section class="flat-section"><h2>Línea de tiempo</h2>
        <p class="small">Cambios calculados con las mediciones de RunRepeat de cada versión (una muestra por modelo). Solo se muestran las versiones que RunRepeat ha medido en laboratorio${familyVersions(current).some(s=>s.avance)?' y la versión anunciada, con datos de la marca':''}.</p>
        <ol class="timeline family-versions">${familyVersions(current).map((s,i,all)=>`<li><time datetime="${s.year}">${s.year}</time><h3>${s.name}</h3><p>${s.desc}</p>${i?`<p class="small">${versionChange(all[i-1],s)}</p>`:''}<a class="text-link small" href="${detailLink(s)}">Ver ${s.name}</a></li>`).join('')}</ol>
      </section>
    </div>
  </div>`;
}
// ——— Espumas: cada espuma tiene su ficha (Nico, 16-12-2026). Los datos salen de las fichas de zapatillas (espumas.js). ———
const foamLink = f => '#espumas/' + f.id;
const foamById = id => foamCatalog.find(f=>f.id===id);
// Grupos del menú y de la biblioteca, por familia de material (orden neutro: del material más clásico al más reciente).
// Clasificaciones del menú y de la biblioteca (orden neutro: del material más clásico al más reciente).
// Cada una tiene su página (#espumas/familia-<id>) con sus espumas y un resumen de cada una (Nico, 16-12-2026).
const foamMenuGroups = [
  ['eva','EVA',g=>/^EVA (clásica|modificada|\(probable)/.test(g)||/^TPE \+ EVA/.test(g),'Espumas de etilvinilacetato (EVA), la base clásica de la mediasuela, y sus versiones modificadas o mezcladas con otros elastómeros.'],
  ['eva-supercritica','EVA supercrítica',g=>g==='EVA supercrítica','EVA espumada con un gas en estado supercrítico: celdas más finas y menos peso que la EVA clásica.'],
  // Nico, 16-12-2026: TPU alifático y TPEE tienen ficha de material propia (materialSheets), separada de eTPU y PEBA.
  ['tpu-alifatico','TPU alifático (A-TPU)',g=>/A-TPU|alifático/.test(g),'Poliuretano termoplástico alifático, la familia más reciente de espumas de alto retorno.'],
  ['etpu','TPU expandido (eTPU)',g=>/TPU/.test(g),'Poliuretano termoplástico en perlas expandidas, unidas por vapor y presión.'],
  ['tpee','TPEE',g=>/TPEE/.test(g),'Elastómero termoplástico de poliéster, solo o mezclado con EVA.'],
  ['peba','PEBA',g=>/PEBA/.test(g),'Poliéter-bloque-amida (Pebax es la marca más conocida), solo o mezclado con EVA.'],
  ['sin-clasificar','Sin clasificar',g=>true,'Espumas cuyas fichas todavía no indican la familia de material.']
];
// Ficha de cada material (Nico, 16-12-2026): existe antes de clasificar ninguna zapatilla en él.
// Datos generales de la familia con su fuente. La vida útil es el rango de la biblioteca de espumas (scripts/espumas-km.json).
const materialSheets = {
  'tpu-alifatico':{
    quimico:'Poliuretano termoplástico alifático (A-TPU)',
    que:'Es un TPU hecho con isocianatos alifáticos en lugar de aromáticos. En las zapatillas se usa espumado, a menudo con gas supercrítico, como espuma principal de la mediasuela.',
    datos:[
      ['Retorno de energía','Alto','RunRepeat · tabla de familias'],
      ['Durabilidad','Alta','RunRepeat · tabla de familias'],
      ['Coste','Alto','RunRepeat · tabla de familias'],
      ['Con frío','La FF Leap de la Metaspeed Ray perdió un 2 % de blandura tras 20 minutos en el congelador, la menor de las cuatro espumas premium del ensayo','RunRepeat · laboratorio'],
      ['Otras propiedades','Mantiene mejor su comportamiento a lo largo de un maratón y resiste mejor la luz ultravioleta','RunRepeat (sobre la Nitro Elite)'],
      ['Vida útil de la familia','500–800 km','Biblioteca de espumas de Sueleando · se ajusta con la suela de cada modelo']
    ],
    contexto:'Según RunRepeat, desde 2023 varias marcas han pasado de PEBA a A-TPU en sus espumas de gama alta: PUMA (Nitro Elite), ASICS (FF Turbo² y FF Leap), Saucony (incrediLUX), adidas (Dreamstrike Pro y parte de Lightstrike Pro) y New Balance (Infinion A-TPU). Skechers también la usa en la Hyper Burst Pro.',
    fuentes:[['https://runrepeat.com/guides/running-shoe-foams-guide','RunRepeat · Guía de espumas de running']]
  },
  tpee:{
    quimico:'Elastómero termoplástico de poliéster (TPEE)',
    que:'Es un elastómero de la familia de los poliésteres, distinto de las poliamidas (PEBA) y de los acetatos (EVA). En las zapatillas se usa espumado, solo o mezclado con EVA.',
    datos:[
      ['Retorno de energía','Alto','RunRepeat · tabla de familias'],
      ['Durabilidad','Alta','RunRepeat · tabla de familias'],
      ['Coste','Medio','RunRepeat · tabla de familias'],
      ['Con frío','La Lightstrike Pro de la Adizero Takumi Sen 11 perdió un 5 % de blandura tras 20 minutos en el congelador','RunRepeat · laboratorio'],
      ['Rodaje','En la Lightstrike Pro, RunRepeat observa que necesita 2 o 3 salidas de rodaje y que su mejor retorno está entre los 50 y los 250 km','RunRepeat (sobre Lightstrike Pro)'],
      ['Vida útil de la familia','500–800 km','Biblioteca de espumas de Sueleando · se ajusta con la suela de cada modelo']
    ],
    contexto:'Según RunRepeat, usan TPEE la Lightstrike Pro de adidas (en parte de sus modelos), la Infinion de entrenamiento de New Balance (mezclada con EVA), la incrediRUN de Saucony y algunas versiones de NITRO de PUMA.',
    fuentes:[['https://runrepeat.com/guides/running-shoe-foams-guide','RunRepeat · Guía de espumas de running']]
  }
};
function materialSheet(id){
  const m=materialSheets[id];
  if(!m) return '';
  return `<section class="flat-section material-sheet" aria-labelledby="material-title"><h2 id="material-title">Ficha del material</h2>
    <p><b>${m.quimico}.</b> ${m.que}</p>
    <div class="table-scroll"><table><caption class="sr-only">Datos del material</caption><thead><tr><th scope="col">Dato</th><th scope="col">Valor</th></tr></thead><tbody>${m.datos.map(([a,b])=>`<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</tbody></table></div>
    <p>${m.contexto}</p>
    <p class="small">Datos generales de la familia; cada espuma comercial puede variar. La vida útil es una estimación orientativa de la biblioteca de espumas de Sueleando, no una medición.</p>
    <h3>Fuentes</h3><ul class="refs">${m.fuentes.map(([u,l])=>`<li>${outbound(u,l)}.</li>`).join('')}<li>Biblioteca de espumas de Sueleando · vida útil de la familia.</li></ul>
    <h3>De dónde sale cada dato</h3><ul class="refs">${m.datos.map(([a,,c])=>`<li><b>${a}:</b> ${c}.</li>`).join('')}</ul>
  </section>`;
}
const groupLink = id => '#espumas/familia-' + id;
const groupByParam = param => param&&param.startsWith('familia-')?foamsByGroup().find(g=>g.id===param.slice(8)):null;
function foamsByGroup(){
  const used=new Set();
  return foamMenuGroups.map(([id,label,test,desc])=>{
    const items=foamCatalog.filter(f=>!used.has(f)&&test(foamGroup(f))).sort((a,b)=>a.name.localeCompare(b.name,'es'));
    items.forEach(f=>used.add(f));
    return {id,label,desc,items};
  }).filter(g=>g.items.length);
}
const rangeText = (values,unit) => {
  const v=values.filter(x=>x!=null);
  if(!v.length) return null;
  const lo=Math.min(...v), hi=Math.max(...v);
  return lo===hi?fmt(lo,unit):`${number.format(lo)}–${fmt(hi,unit)}`;
};
const soloFoam = (s,f) => foamsIn(s.foam).length===1&&foamsIn(s.foam)[0]===f;
function foamFacts(f){
  const all=foamShoes(f), current=all.filter(s=>shoes.includes(s)), previous=all.filter(s=>!shoes.includes(s));
  const solo=all.filter(s=>soloFoam(s,f));
  const base=solo.filter(s=>s.lab&&s.lab[6]!=null).length?solo:all;
  const fams=foamFamilies(f), famValues=[...new Set(fams.map(x=>x.value))];
  const famText=famValues.length>1?famValues.map(v=>`${v} <small>(${fams.filter(x=>x.value===v&&x.shoe).map(x=>x.shoe.name).join(', ')})</small>`).join('<br>'):famValues[0]||null;
  const kmShoes=current.filter(s=>s.km);
  return {all,current,previous,solo,base,famValues,famText,
    ret:rangeText(base.map(s=>s.lab&&s.lab[6]),'%'),
    soft:rangeText(base.map(s=>s.extra&&s.extra[0]),'AC'),
    kmLo:kmShoes.length?Math.min(...kmShoes.map(s=>s.km[0])):null,
    kmHi:kmShoes.length?Math.max(...kmShoes.map(s=>s.km[1])):null,
    mixed:base!==solo||!solo.length};
}
function foamPage(){
  return `<div class="wrap compact-page foam-page">
    <div class="breadcrumbs"><a href="#modelos">Modelos</a> / Espumas</div>
    ${compactHeading('Biblioteca técnica','Espumas','Cada espuma tiene su ficha, con los datos de las zapatillas que la llevan.')}
    <p class="catalog-meta">${foamCatalog.length} espumas. Ordenadas por familia de material y, dentro de cada una, por orden alfabético. El retorno se mide en la zapatilla completa.</p>
    ${foamsByGroup().map(({id,label,items})=>`<section class="news-group"><h2><a href="${groupLink(id)}">${label}</a></h2><div class="news-list">${items.map(f=>{
      const k=foamFacts(f);
      return `<article><a class="news-row text-only" href="${foamLink(f)}"><div><p class="news-row-meta">${f.brand} · ${k.famValues.join(' / ')||'Familia sin dato en las fichas'}</p><h3>${f.name}</h3><p class="news-row-desc">${k.all.length===1?'1 zapatilla':k.all.length+' zapatillas'} en la biblioteca${k.ret?` · retorno ${k.ret}${k.mixed?' (en mezcla)':''}`:''}</p></div><span class="news-row-action" aria-hidden="true">Ver ficha</span></a></article>`;
    }).join('')}</div></section>`).join('')}
    <section class="flat-section prose" id="metodo-espuma"><h2>Cómo leemos el rebote</h2><p>El laboratorio comprime el conjunto y mide la energía que devuelve. La geometría, los insertos y la suela también intervienen, así que este dato describe el modelo ensayado.</p><a href="#espumas/metodo">Ver el método de vida útil</a></section>
  <section class="flat-section prose method-section" id="metodo"><p class="kicker">Metodología</p><h2>Cómo estimamos la vida útil</h2><p>Ninguna marca publica cuántos kilómetros dura cada espuma. Por eso los kilómetros de las fichas son estimaciones, no mediciones propias.</p>
  <ol><li><b>Partimos de la espuma.</b> Cada familia de material tiene un rango de partida. Si la zapatilla lleva dos espumas principales, usamos la media de los dos rangos.</li><li><b>Ajustamos por la suela.</b> Con 3 mm de goma o más, el rango sube un 10 %. Con menos de 2,5 mm, baja un 10 %.</li><li><b>Redondeamos a 50 km.</b> El resultado vale como orientación para un corredor de 60 a 80 kg en asfalto. Con más peso o en terreno con piedra, lo normal es que dure menos.</li></ol>
  <div class="table-scroll"><table><caption class="sr-only">Rango de partida por familia de espuma</caption><thead><tr><th scope="col">Familia de espuma</th><th scope="col">Rango de partida</th></tr></thead><tbody>${[['EVA y EVA modificada','600–900 km'],['EVA supercrítica','500–800 km'],['TPU alifático (A-TPU)','500–800 km'],['TPU en perlas (eTPU)','800–1100 km'],['TPEE','500–800 km'],['PEBA','400–600 km']].map(([a,b])=>`<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</tbody></table></div>
  <p>El ajuste por suela y la franja de «rebote óptimo» son una convención de Sueleando para ordenar la estimación. No salen de un ensayo. Revisa tu par cuando notes cambios de tracción, ajuste o confort.</p></section>
  </div>`;
}
function foamSummary(f){
  const k=foamFacts(f), names=k.current.slice(0,3).map(s=>s.name);
  const where=k.current.length?`Está en ${k.current.length===1?'1 zapatilla actual':k.current.length+' zapatillas actuales'} de la biblioteca (${names.join(', ')}${k.current.length>3?'…':''})`:k.previous.length?`Solo aparece en ${k.previous.length===1?'1 versión anterior':k.previous.length+' versiones anteriores'} de la biblioteca`:'Todavía no hay zapatillas con esta espuma en la biblioteca';
  const ret=k.ret?` Retorno medido: ${k.ret}${k.mixed?', en mezcla con otra espuma':''}.`:'';
  const note=famSources[f.id]&&famSources[f.id].note?' Su clasificación tiene una aclaración en la ficha.':'';
  return `Espuma de ${f.brand}${k.famValues.length?`, familia ${k.famValues.join(' o ')}`:''}. ${where}.${ret}${note}`;
}
function foamFamilyPage(g){
  return `<div class="wrap compact-page foam-page">
    <div class="breadcrumbs"><a href="#modelos">Modelos</a> / <a href="#espumas">Espumas</a> / ${g.label}</div>
    ${compactHeading('Clasificación de espumas',g.label,g.desc)}
    ${materialSheet(g.id)}
    <p class="catalog-meta">${g.items.length===1?'1 espuma':g.items.length+' espumas'}, por orden alfabético. Los resúmenes salen de las fichas de zapatillas.</p>
    <h2 class="sr-only">Espumas de la clasificación ${g.label}</h2>
    <div class="news-list">${g.items.map(f=>`<article><a class="news-row text-only" href="${foamLink(f)}"><div><p class="news-row-meta">${f.brand}</p><h3>${f.name}</h3><p class="news-row-desc">${foamSummary(f)}</p></div><span class="news-row-action" aria-hidden="true">Ver ficha</span></a></article>`).join('')}</div>
    <nav class="shoe-jump foam-groups-nav" aria-label="Otras clasificaciones">${foamsByGroup().filter(x=>x.id!==g.id).map(x=>`<a href="${groupLink(x.id)}">${x.label}</a>`).join('')}<a href="#espumas">Todas las espumas</a></nav>
  </div>`;
}
function foamDetail(f){
  const k=foamFacts(f), first=k.all[0];
  const feel=foams.find(x=>x.name===f.name);
  const usesText=s=>soloFoam(s,f)?'Sola':'Combinada: '+s.foam;
  const lead=`${f.name} es una espuma de ${f.brand}. ${k.all.length?`En la biblioteca de Sueleando aparece en ${k.all.length===1?'1 zapatilla':k.all.length+' zapatillas'}${first?`, desde la ${first.name} (${first.year})`:''}.`:'Todavía no hay ninguna zapatilla con esta espuma en la biblioteca.'}${k.famValues.length?` ${famSources[f.id]&&famSources[f.id].fam&&!foamFamilies(f).some(x=>x.shoe)?` Según ${famSources[f.id].by||'RunRepeat'}, es de la familia ${k.famValues.join(' o ')}.`:` Según la sección «Materiales» de las fichas, es de la familia ${k.famValues.join(' o ')}.`}`:' Las fichas todavía no indican su familia de material.'}`;
  const facts=[
    ['Marca',f.brand],
    ['Familia de material',k.famText||'Sin dato en las fichas'],
    ['Primera zapatilla en la biblioteca',first?`<a href="${detailLink(first)}">${first.name}</a> · ${first.year}`:'—'],
    ['Zapatillas que la llevan',`${k.current.length} actual${k.current.length===1?'':'es'} · ${k.previous.length} anterior${k.previous.length===1?'':'es'}`],
    ['Retorno de energía · antepié',k.ret?k.ret+`<small>${k.mixed?'Medido en zapatillas que la combinan con otra espuma':'Medido en las zapatillas que solo llevan esta espuma'}</small>`:'—'],
    ['Blandura de la mediasuela',k.soft?k.soft+'<small>Más bajo = más blanda</small>':'—'],
    ['Vida útil en las fichas',k.kmLo!=null?`${number.format(k.kmLo)}–${number.format(k.kmHi)} km<small>Estimación orientativa · cambia con la suela de cada modelo</small>`:'—']
  ];
  const row=s=>`<tr><th scope="row"><a href="${detailLink(s)}">${s.brand} ${s.name}</a></th><td>${s.year}</td><td>${usesText(s)}</td><td>${fmt(s.lab&&s.lab[6],'%')}</td><td>${fmt(s.extra&&s.extra[0],'AC')}</td><td>${s.km?`${number.format(s.km[0])}–${number.format(s.km[1])} km`:'—'}</td></tr>`;
  const table=(list,caption)=>`<div class="table-scroll"><table><caption class="sr-only">${caption}</caption><thead><tr><th scope="col">Zapatilla</th><th scope="col">Año</th><th scope="col">Cómo la lleva</th><th scope="col">Retorno</th><th scope="col">Blandura</th><th scope="col">Vida útil</th></tr></thead><tbody>${list.map(row).join('')}</tbody></table></div>`;
  const labShoes=k.all.filter(s=>s.lab);
  return `<article class="wrap shoe-page foam-detail">
    <div class="breadcrumbs"><a href="#modelos">Modelos</a> / <a href="#espumas">Espumas</a> / ${f.name}</div>
    <header class="shoe-heading no-photo"><div><p class="kicker">Ficha de espuma · ${f.brand}</p><h1>${f.name}</h1><p class="lead">${lead}</p>${famSources[f.id]&&famSources[f.id].note?`<p class="foam-note"><b>Aclaración.</b> ${famSources[f.id].note}</p>`:''}
      <p class="small auto-note">${k.all.length?'Ficha generada con los datos de las fichas de zapatillas de Sueleando. Si una ficha cambia, esta cambia con ella.':'Ficha preparada antes de que llegue su primera zapatilla. Las mediciones aparecerán cuando entre en la biblioteca.'}</p></div></header>
    <section class="shoe-specs" id="datos" aria-labelledby="foam-specs-title"><h2 id="foam-specs-title">Datos clave</h2>
      <dl>${facts.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>
    <nav class="shoe-jump" aria-label="Secciones de la ficha"><a href="${foamLink(f)}/zapatillas">Zapatillas</a>${k.previous.length?`<a href="${foamLink(f)}/historial">Historial</a>`:''}<a href="${foamLink(f)}/vida-util">Vida útil</a><a href="${foamLink(f)}/fuentes">Fuentes</a></nav>
    <div class="shoe-analysis">
      ${feel?`<section class="panel" id="tacto"><h2>Cómo se nota</h2><p>${feel.feel}</p><p class="small">Retorno en esa muestra: ${feel.spring}</p></section>`:''}
      <section class="panel" id="zapatillas"><h2>Zapatillas actuales con ${f.name}</h2>
        ${k.current.length?table(k.current,'Zapatillas actuales con '+f.name):`<p>Ninguna zapatilla actual de la biblioteca la lleva.${k.previous.length?' Mira el historial.':''}</p>`}
        <p class="small">«Sola» = es la única espuma de la mediasuela. Cuando va combinada, el retorno y la blandura son del conjunto, no de esta espuma.</p></section>
      ${k.previous.length?`<section class="flat-section" id="historial"><h2>Historial</h2><p class="small">Versiones anteriores de la biblioteca que llevaban ${f.name}.</p>
        <ol class="timeline family-versions">${k.previous.map(s=>`<li><time datetime="${s.year}">${s.year}</time><h3>${s.brand} ${s.name}</h3><p>${s.foam}</p><a class="text-link small" href="${detailLink(s)}">Ver ${s.name}</a></li>`).join('')}</ol></section>`:''}
      <section class="panel" id="vida-util"><h2>Vida útil orientativa</h2>${k.kmLo!=null?`<p class="km-value">${number.format(k.kmLo)}–${number.format(k.kmHi)} km</p><p>Es el rango que dan las fichas de las zapatillas actuales con ${f.name}. Cada ficha parte del rango de la familia de su espuma principal y lo ajusta según el grosor de la suela, por eso cambia de un modelo a otro.</p>`:'<p>Ninguna zapatilla actual con esta espuma tiene estimación de kilómetros.</p>'}<a class="text-link small" href="#espumas/metodo">Cómo estimamos los kilómetros</a></section>
      <section class="panel" id="fuentes"><h2>Fuentes</h2><p class="small">${k.all.length?`Esta ficha no tiene datos propios: todo sale de las fichas de zapatillas enlazadas arriba${famSources[f.id]?', salvo la fuente de la familia de material':''}.`:'Todavía no hay zapatillas con esta espuma en la biblioteca. La familia de material y lo que se sabe de ella salen de estas fuentes.'}</p>
        ${famSources[f.id]?`<ul class="refs">${famSources[f.id].src.map(([u,l])=>`<li>${outbound(u,l)}.</li>`).join('')}</ul>`:''}
        ${labShoes.length?`<ol class="refs">${labShoes.map(s=>`<li>${outbound(labBase+s.id,'RunRepeat · '+s.brand+' '+s.name)} · mediciones de laboratorio.</li>`).join('')}</ol>`:''}</section>
    </div>
  </article>`;
}
function learn(){
  return `<div class="wrap compact-page learn-page">
    ${compactHeading('Guía de running',learnTitle,'Programas interactivos de biomecánica y las partes de una zapatilla.')}
    <nav class="learn-tiles" aria-label="Programas de Aprende de Running">
      <a class="learn-tile" id="programa" href="biomecanica.html" style="--tile-pos:62% 50%"><img src="media/aprende/biomecanica.webp" alt="" loading="lazy" width="1400" height="601"><span class="learn-tile-text"><span class="learn-tile-tag">Programa interactivo</span><span class="learn-tile-title">Biomecánica de la carrera</span><span class="learn-tile-desc">Fases de la zancada, fuerzas, momentos y carga de los tendones.</span><span class="learn-tile-cta" aria-hidden="true">Abrir →</span></span></a>
      <a class="learn-tile" id="programa-pronacion" href="pronacion.html" style="--tile-pos:65% 50%"><img src="media/aprende/pronacion.webp" alt="" loading="lazy" width="1400" height="601"><span class="learn-tile-text"><span class="learn-tile-tag">Programa interactivo</span><span class="learn-tile-title">Pronación y supinación del pie</span><span class="learn-tile-desc">Presiones, centro de presiones y músculos en cada instante del apoyo.</span><span class="learn-tile-cta" aria-hidden="true">Abrir →</span></span></a>
      <a class="learn-tile" id="lesiones" href="lesiones.html" style="--tile-pos:68% 50%"><img src="media/aprende/lesiones.webp" alt="" loading="lazy" width="1400" height="601"><span class="learn-tile-text"><span class="learn-tile-tag">Guía interactiva</span><span class="learn-tile-title">Molestias según tu pisada</span><span class="learn-tile-desc">Retropié, antepié, hiperpronador y pie cavo: dónde suele doler.</span><span class="learn-tile-cta" aria-hidden="true">Abrir →</span></span></a>
      <a class="learn-tile" id="zonas-fc" href="zonas-fc.html" style="--tile-pos:72% 50%"><img src="media/aprende/zonas-fc.webp" alt="" loading="lazy" width="1400" height="601"><span class="learn-tile-text"><span class="learn-tile-tag">Guía visual</span><span class="learn-tile-title">Zonas de frecuencia cardíaca</span><span class="learn-tile-desc">Las 5 zonas del reloj y las 3 fases del cuerpo, explicadas para quien empieza.</span><span class="learn-tile-cta" aria-hidden="true">Abrir →</span></span></a>
      <a class="learn-tile" id="masa-muelle" href="masa-muelle.html" style="--tile-pos:85% 50%"><img src="media/aprende/masa-muelle.webp" alt="" loading="lazy" width="1835" height="857"><span class="learn-tile-text"><span class="learn-tile-tag">Animación</span><span class="learn-tile-title">El muelle de la carrera</span><span class="learn-tile-desc">Stiffness (rigidez) y modelo masa-muelle a cámara lenta: qué cambia con la cadencia, la velocidad, la fatiga, la pisada y la superficie.</span><span class="learn-tile-cta" aria-hidden="true">Ver el muelle →</span></span></a>
      <a class="learn-tile" id="atlas-zapatilla" href="atlas-zapatilla.html" style="--tile-pos:80% 50%"><img src="media/aprende/partes-zapatilla.webp" alt="" loading="lazy" width="1835" height="857"><span class="learn-tile-text"><span class="learn-tile-tag">Atlas ilustrado</span><span class="learn-tile-title">Partes de la zapatilla</span><span class="learn-tile-desc">Cada parte de la zapatilla, sus variedades y qué dice la evidencia.</span><span class="learn-tile-cta" aria-hidden="true">Abrir el atlas →</span></span></a>
    </nav>
  <section class="flat-section prose learn-faq" id="preguntas"><h2>Preguntas clave</h2>
  <details class="accordion" open><summary>¿Qué significa pronar?</summary><p>Es parte del movimiento habitual de muchos pies durante el apoyo. En un estudio de corredores principiantes con zapatillas neutras, la pronación moderada no se asoció a mayor riesgo de lesión.</p><p>${outbound('https://pubmed.ncbi.nlm.nih.gov/23766439/','Nielsen et al. · British Journal of Sports Medicine')}</p></details>
  <details class="accordion"><summary>¿Debería cambiar cómo apoyo el pie?</summary><p>El apoyo puede variar con la velocidad, el terreno y la fatiga. Al comparar dos zapatillas, fíjate en cómo te sientes en tu salida habitual.</p></details>
  <details class="accordion"><summary>¿Qué me dice el drop?</summary><p>Es la diferencia de altura entre el talón y el antepié. Mira también la flexión, la curvatura y cómo te queda el calzado.</p></details>
  <details class="accordion"><summary>¿Cómo pruebo el confort?</summary><p>Usa tu calcetín habitual, comprueba el espacio de los dedos con el pie en carga y, si puedes, trota a tu ritmo cómodo. Revisa si aparecen roces o presión en el empeine.</p></details></section>
</div>`;
}
function design(){
  return `${pageHeading('Guía visual','Sistema de diseño','Paleta, tipografía y componentes de Sueleando. Revisa las seis pantallas en sus dos formatos.')}`
  + `<section class="wrap grid"><article class="panel"><h2>Color</h2><div class="swatches">${[['Fondo','#FAF9F5'],['Superficie','#FFFFFF'],['Cielo','#DDEDF1'],['Texto','#202B30'],['Acción','#FF6A3D'],['Criterio','#0E5E5B']].map(([label,hex])=>`<div class="swatch"><span style="background:${hex}"></span><strong>${label}<br>${hex}</strong></div>`).join('')}</div></article>
  <article class="panel"><h2>Tipografía</h2><div class="wordmark-sample">Bricolage Grotesque</div><p>700–800 para titulares y cifras destacadas.</p><strong>Inter</strong><p>400–750 para lectura, filtros y datos. Base de 16 px.</p></article></section>
  <section class="wrap section"><div class="section-head"><div><h2>Componentes</h2><p>Filas por uso, tablas de versiones y bloques editoriales.</p></div></div><div class="news-list">${newsRow(shoes[0])}</div><div class="grid triple design-components">
  <article class="panel"><h3>Kilómetros y estimación</h3>${km(shoes[0].km)}</article>
  <article class="panel"><h3>Filtros y acciones</h3><div class="sample-row">${chip('Diario','sample-selected')}${chip('Trail')}</div><div class="sample-row"><a href="#modelos" class="button primary">Explorar marcas</a><a href="#novedades" class="button">Ver novedades</a></div></article>
  <article class="panel"><h3>Línea de versiones</h3><ol class="timeline"><li><time>2023</time><h4>Pegasus 40</h4></li><li><time>2024</time><h4>Pegasus 41</h4></li></ol></article>
  <article class="panel"><h3>Tabla comparativa</h3><table><thead><tr><th scope="col">Drop</th><th scope="col">Pegasus 40</th><th scope="col">Pegasus 41</th></tr></thead><tbody><tr><th scope="row">Medido</th><td>9,7 mm</td><td>11,4 mm</td></tr><tr><th scope="row">Anunciado</th><td>10 mm</td><td>10 mm</td></tr></tbody></table></article>
  <article class="panel buy"><span class="tag">Aviso de afiliado</span><h3>Dónde comprar</h3><p>Bloque comercial con su propio aviso y separado de la ficha técnica.</p></article>
  </div></section>
  <section class="wrap section"><div class="section-head"><div><h2>Pantallas en móvil y escritorio</h2><p>Escoge una pantalla y un formato. Las vistas tienen navegación y desplazamiento propios.</p></div></div><div class="device-tools"><div class="chips" aria-label="Pantalla">${views.map(([label,route],i)=>`<button type="button" class="chip" data-view="${route}" aria-pressed="${i===0}">${label}</button>`).join('')}</div>
  <div class="chips" aria-label="Tamaño de pantalla"><button type="button" class="chip" data-size="390" aria-pressed="true">Móvil · 390 px</button><button type="button" class="chip" data-size="1280" aria-pressed="false">Escritorio · 1280 px</button></div></div>
  <div class="device-shell" id="device-shell"><iframe id="device-view" width="390" height="760" title="Sueleando en móvil · Inicio" src="?vista=1#inicio" loading="lazy"></iframe></div></section>`;
}
const races = (typeof calendario!=='undefined'&&calendario.carreras)||[];
const regions = [...new Set(races.map(r=>r.comunidad))].sort((a,b)=>a.localeCompare(b,'es'));
const raceDate = iso => {const [y,m,d]=iso.split('-').map(Number);return new Date(Date.UTC(y,m-1,d));};
const shortDate = new Intl.DateTimeFormat('es-ES',{day:'numeric',month:'short',timeZone:'UTC'});
const monthName = new Intl.DateTimeFormat('es-ES',{month:'long',year:'numeric',timeZone:'UTC'});
const weekStart = d => {const x=new Date(d);x.setUTCDate(x.getUTCDate()-(x.getUTCDay()+6)%7);return x;};
const distLabel = k => k>=42?'Maratón':k>=21?'Media maratón':number.format(k)+' km';
const distGroups = [['all','Todas'],['10','Hasta 10 km'],['21','Media maratón'],['42','Maratón']];
const escapeHtml = v => String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Mi plan: carreras marcadas por el corredor. Solo se guardan en su navegador (localStorage), nunca se envían.
const planKey = 'sueleando-plan';
const plan = new Set((()=>{try{return JSON.parse(localStorage.getItem(planKey))||[];}catch(e){return [];}})());
function savePlan(){try{localStorage.setItem(planKey,JSON.stringify([...plan]));}catch(e){}}
// Sincroniza el conjunto en memoria cuando Mi espacio quita carreras o borra los datos.
window.addEventListener('sueleando:plan-actualizado',()=>{
  try{
    const ids=JSON.parse(localStorage.getItem(planKey))||[];
    if(!Array.isArray(ids))return;
    plan.clear();ids.forEach(id=>plan.add(id));
  }catch(e){}
});

const raceMonth = r => (r.fecha||r.mes_aprox||'').slice(0,7);
const monthChip = ym => {const m=new Intl.DateTimeFormat('es-ES',{month:'short',year:'numeric',timeZone:'UTC'}).format(raceDate(ym+'-01')).replace('.','');return m[0].toUpperCase()+m.slice(1);};
const upcomingRaces = () => {const today=madridToday();return races.filter(r=>!r.fecha||raceDate(r.fecha)>=today);};
function raceMatches(r){
  if(state.plan&&!plan.has(r.id)) return false;
  if(state.region!=='all'&&r.comunidad!==state.region) return false;
  if(state.month!=='all'&&raceMonth(r)!==state.month) return false;
  if(state.dist==='all') return true;
  return r.distancias_km.some(k=>state.dist==='10'?k<=10:state.dist==='21'?k>=21&&k<42:k>=42);
}
function calendar(){
  // Calendario · la agenda mensual reutiliza Mi plan y los filtros del sitio.
  if(window.SueleandoSecciones){
    return window.SueleandoSecciones.calendar({
      state,plan,upcomingRaces,regions,distGroups,raceMonth,madridToday,raceDate,distLabel,shortDate,dateFormatter,
      updated:calendario?.actualizado||'', refresh:showRaces,
      finder:window.SueleandoInicio?.finder(allShoes())||''
    });
  }
  const updated = calendario?.actualizado ? dateFormatter.format(raceDate(calendario.actualizado)) : '';
  const next = upcomingRaces();
  const months = [...new Set(next.map(raceMonth).filter(Boolean))].sort();
  if(state.month!=='all'&&!months.includes(state.month)) state.month='all';
  const n = next.length, nRegions = new Set(next.map(r=>r.comunidad)).size;
  return `<section class="wrap cal-hero" aria-labelledby="cal-title"><p class="cal-eyebrow">Calendario de carreras · España</p><h1 id="cal-title">Carreras de la semana</h1>
    <p>Las grandes carreras de ruta de España y una selección de San Silvestres, semana a semana, con el enlace directo a la inscripción del organizador.</p>
    <ul class="cal-stats"><li>${n===1?'1 carrera próxima':n+' carreras próximas'}</li><li>${nRegions===1?'1 comunidad':nRegions+' comunidades'}</li>${calendario?.actualizado?`<li>Fechas comprobadas el ${shortDate.format(raceDate(calendario.actualizado)).replace('.','')}</li>`:''}</ul></section>`
    + `<section class="wrap cal-tools" aria-label="Filtros del calendario"><div class="cal-filters">
    <fieldset><legend>Distancia</legend><div class="chips">${distGroups.map(([value,label])=>`<button type="button" class="chip" data-dist="${value}" aria-pressed="${value===state.dist}">${label}</button>`).join('')}</div></fieldset>
    <fieldset><legend>Mes</legend><div class="chips"><button type="button" class="chip" data-month="all" aria-pressed="${state.month==='all'}">Todos</button>${months.map(m=>`<button type="button" class="chip" data-month="${m}" aria-pressed="${state.month===m}">${monthChip(m)}</button>`).join('')}</div></fieldset>
    <label class="cal-region"><span class="input-label">Comunidad</span><select id="race-region"><option value="all">Toda España</option>${regions.map(r=>`<option value="${escapeHtml(r)}" ${state.region===r?'selected':''}>${escapeHtml(r)}</option>`).join('')}</select></label>
    <fieldset><legend>Tu temporada</legend><div class="chips"><button type="button" class="chip" data-plan-only aria-pressed="${state.plan}">Solo mi plan (<span id="plan-count">${plan.size}</span>)</button></div></fieldset></div>
    <p class="cal-note">Confirma siempre la fecha en la web oficial antes de inscribirte. «Mi plan» se guarda solo en este navegador.</p></section>
    <section class="wrap cal-list" aria-label="Carreras"><p id="race-count" class="statline" aria-live="polite"></p><div id="race-results"></div></section>`;
}
function raceCard(r){
  const today = madridToday();
  const d = r.fecha ? raceDate(r.fecha) : null;
  const [day,month] = d ? shortDate.format(d).split(' ') : ['¿?',monthName.format(raceDate(r.mes_aprox+'-01')).split(' ')[0].slice(0,3)];
  let closes = '';
  if(r.cierre_inscripcion){
    const c = raceDate(r.cierre_inscripcion), days = Math.round((c-today)/864e5);
    closes = days<0 ? '<span class="tag">Plazo de inscripción cerrado</span>' : `<span class="tag${days<=14?' alert':''}">Inscripción hasta el ${shortDate.format(c)}</span>`;
  }
  const pending = r.fecha_confirmada ? '' : '<span class="tag estimate">Fecha por confirmar</span>';
  const link = r.inscripcion_url ? `<a class="button primary" href="${escapeHtml(r.inscripcion_url)}" target="_blank" rel="noopener${r.afiliado?' sponsored':''}">Inscripción oficial<span class="sr-only"> en ${escapeHtml(r.nombre)} (web del organizador, se abre en otra pestaña)</span> ↗</a>` : '<span class="button race-soon">Enlace pronto</span>';
  const saved = plan.has(r.id);
  return `<article class="race"><div class="race-date" aria-hidden="true"><b>${day}</b><span>${month.replace('.','')}</span><small>${escapeHtml(r.ciudad)}</small></div><div class="race-body"><h3>${escapeHtml(r.nombre)}</h3><p class="race-meta">${d?`<span class="sr-only">${dateFormatter.format(d)} · </span>`:''}${escapeHtml(r.ciudad)} · ${escapeHtml(r.comunidad)}${r.hora?' · '+escapeHtml(r.hora)+' h':''}</p><div class="race-tags">${r.distancias_km.map(k=>`<span class="tag">${distLabel(k)}</span>`).join('')}${pending}${closes}</div>${r.nota?`<p class="small">${escapeHtml(r.nota)}</p>`:''}</div><div class="race-actions">${link}<button type="button" class="race-save" data-plan-race="${escapeHtml(r.id)}" aria-pressed="${saved}">${saved?'✓ En mi plan':'+ Añadir a mi plan'}<span class="sr-only">: ${escapeHtml(r.nombre)}</span></button></div></article>`;
}
function showRaces(){
  const today = madridToday(), thisWeek = weekStart(today).getTime();
  const upcoming = upcomingRaces().filter(raceMatches)
    .sort((a,b)=>(a.fecha||a.mes_aprox+'-99').localeCompare(b.fecha||b.mes_aprox+'-99'));
  if(window.SueleandoSecciones&&main.querySelector('.sm2-calendar')) return window.SueleandoSecciones.updateRaces(upcoming);
  const groups = new Map();
  upcoming.forEach(r=>{const key=r.fecha?'s'+weekStart(raceDate(r.fecha)).getTime():'m'+r.mes_aprox;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(r);});
  document.querySelector('#race-count').textContent = upcoming.length===1?'1 carrera':upcoming.length+' carreras';
  const count = document.querySelector('#plan-count'); if(count) count.textContent = plan.size;
  const empty = state.plan&&!plan.size ? 'Aún no has añadido carreras a tu plan. Pulsa «+ Añadir a mi plan» en las que te interesen.' : 'No hay carreras con esa combinación. Prueba otra distancia, mes o comunidad.';
  document.querySelector('#race-results').innerHTML = upcoming.length ? [...groups].map(([key,list])=>{
    let title,sub,current=false;
    if(key[0]==='m'){const m=monthName.format(raceDate(key.slice(1)+'-01'));title=m[0].toUpperCase()+m.slice(1);sub='Día por confirmar';}
    else{const start=new Date(Number(key.slice(1))),end=new Date(start);end.setUTCDate(end.getUTCDate()+6);current=start.getTime()===thisWeek;title=current?'Esta semana':'Semana del '+shortDate.format(start);sub=`Del ${shortDate.format(start)} al ${shortDate.format(end)} de ${end.getUTCFullYear()}`;}
    return `<section class="race-week${current?' current':''}"><h2>${title} <small>${sub}</small></h2>${list.map(raceCard).join('')}</section>`;
  }).join('') : `<p class="empty">${empty}</p>`;
}
const allShoes = () => [...shoes,...older];
const plain = v => String(v??'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const finder = {q:''};
let featuredRace = 0;
function frontTile(shoe){
  const href=detailLink(shoe);
  const title=`<span class="front-tile-label">${shoe.brand} · ${segmentNames[shoe.segment]}</span><strong>${shoe.name}</strong>`;
  return `<a class="front-tile text-only" href="${href}">${title}<span class="front-tile-desc">${shoe.desc}</span></a>`;
}
const frontLessons=[
  ['biomecanica.html','media/aprende/biomecanica.webp','Programa interactivo','Biomecánica de la carrera','Fases, fuerzas y músculos de la zancada','62% 50%'],
  ['pronacion.html','media/aprende/pronacion.webp','Programa interactivo','Pronación y supinación','Presiones y articulación subtalar','65% 50%'],
  ['lesiones.html','media/aprende/lesiones.webp','Guía interactiva','Molestias según tu pisada','Dónde suele doler en cada perfil','68% 50%'],
  ['atlas-zapatilla.html','media/aprende/partes-zapatilla.webp','Atlas ilustrado','Partes de la zapatilla','Suela, mediasuela, drop, horma y más','80% 50%']
];
function frontEducation(){
  return `<section class="front-shelf front-education" aria-labelledby="front-learn-title">
    <div class="front-section-head"><h2 id="front-learn-title">Aprende de Running</h2><a class="text-link" href="#aprende">Ver todas las clases</a></div>
    <div class="lesson-mosaic">${frontLessons.map(([href,img,kicker,title,sub,pos])=>`<a class="lesson-tile" href="${href}"><img src="${img}" alt="" style="object-position:${pos}" loading="lazy" decoding="async"><span class="lesson-text"><small>${kicker}</small><strong>${title}</strong><span>${sub}</span></span></a>`).join('')}</div></section>`;
}
// Imágenes de «Explora Sueleando» (960x540, media/inicio/). Con capas = fondo + primer plano con efecto; sin capas = una sola imagen.
const frontMoments=[
  ['dorsal-preparado','#calendario','Calendario','Prepara tu próxima carrera','Camiseta con dorsal, imperdibles, gafas de sol y una zapatilla de running sobre piedra clara',true],
  ['novedades-periodico','#novedades','Novedades','Lo nuevo de la semana','Periódico «Sueleando News!» con una zapatilla de running en portada, sobre una mesa celeste',true],
  ['empieza-con-criterio','#aprende','Aprende de Running','Empieza con criterio','Corredor de espaldas en una pista de atletismo terracota, entre la bruma del amanecer',false],
  ['armario-zapatillas','#modelos','Modelos','Elige tu calzado','Armario de madera con estantes llenos de zapatillas de running de muchos colores, mochilas de hidratación y gorras',false],
  ['cuantos-km','#espumas','Espumas','¿Cuántos km le quedan?','Primer plano de una zapatilla de running con mediasuela blanca a mitad de zancada, en una plaza al atardecer',false]
];
function frontMomentMedia(slug,alt,layered){
  const img=(cls,file,text)=>`<img class="${cls}" src="media/inicio/${file}.webp" alt="${text}" width="960" height="540" loading="lazy" decoding="async">`;
  return layered?img('moment-bg',`${slug}-fondo`,alt)+img('moment-fg',`${slug}-primer-plano`,''):img('moment-bg',slug,alt);
}
function frontExplore(){
  return `<section class="front-shelf front-moments" aria-labelledby="front-moments-title">
    <div class="front-section-head"><h2 id="front-moments-title">Explora Sueleando</h2></div>
    <div class="moments-slider"><button type="button" class="slide-arrow prev" data-slide="-1" aria-label="Ver tarjetas anteriores" aria-controls="front-moments-tiles" hidden><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
    <div class="front-moments-tiles" id="front-moments-tiles">${frontMoments.map(([slug,href,label,title,alt,layered])=>`<a class="front-moment" href="${href}"><span class="moment-media">${frontMomentMedia(slug,alt,layered)}</span><span class="front-tile-label">${label}</span><strong>${title}</strong></a>`).join('')}</div>
    <button type="button" class="slide-arrow next" data-slide="1" aria-label="Ver más tarjetas" aria-controls="front-moments-tiles"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>
  </section>`;
}
function frontUpcoming(){
  const today=madridToday();
  return races.filter(race=>race.fecha&&raceDate(race.fecha)>=today).sort((a,b)=>a.fecha.localeCompare(b.fecha)).slice(0,3);
}
const weekdays=['L','M','X','J','V','S','D'];
const monthTitle=new Intl.DateTimeFormat('es-ES',{month:'long',year:'numeric',timeZone:'UTC'});
const dayMonth=new Intl.DateTimeFormat('es-ES',{month:'short',timeZone:'UTC'});
function monthGrid(active,today){
  const d=raceDate(active.fecha), y=d.getUTCFullYear(), m=d.getUTCMonth();
  const first=new Date(Date.UTC(y,m,1)), days=new Date(Date.UTC(y,m+1,0)).getUTCDate();
  const offset=(first.getUTCDay()+6)%7;
  const raceDays=new Map(races.filter(r=>r.fecha&&raceDate(r.fecha).getUTCFullYear()===y&&raceDate(r.fecha).getUTCMonth()===m).map(r=>[raceDate(r.fecha).getUTCDate(),r]));
  const cells=Array.from({length:offset},()=>'<span></span>');
  for(let n=1;n<=days;n++){
    const r=raceDays.get(n), cls=[r?'has-race':'', r&&r.fecha===active.fecha?'is-active':'', (today.getUTCFullYear()===y&&today.getUTCMonth()===m&&today.getUTCDate()===n)?'is-today':''].filter(Boolean).join(' ');
    cells.push(`<span${cls?` class="${cls}"`:''}${r?` title="${escapeHtml(r.nombre)}"`:''}>${n}</span>`);
  }
  return `<div class="race-cal-month" aria-hidden="true"><p class="race-cal-month-name">${(t=>t[0].toUpperCase()+t.slice(1))(monthTitle.format(first))}</p><div class="race-cal-grid">${weekdays.map(w=>`<b>${w}</b>`).join('')}${cells.join('')}</div></div>`;
}
function raceHighlight(){
  const upcoming=frontUpcoming();
  const activeIndex=featuredRace < upcoming.length ? featuredRace : 0;
  const item=upcoming[activeIndex];
  const today=madridToday();
  const inscription=item&&item.inscripcion_url?`<a class="text-link" href="${escapeHtml(item.inscripcion_url)}" target="_blank" rel="noopener${item.afiliado?' sponsored':''}">Inscripción ↗<span class="sr-only"> en ${escapeHtml(item.nombre)}, web oficial, se abre en otra pestaña</span></a>`:'';
  return `<section class="race-cal" aria-labelledby="race-cal-title">
    <div class="race-cal-rings" aria-hidden="true">${'<i></i>'.repeat(8)}</div>
    <div class="race-cal-photo"><img src="media/carrera-atardecer.webp" alt="Corredores populares en una carrera junto al mar al atardecer" width="1440" height="960">
      <div class="race-cal-caption"><p class="front-eyebrow">Calendario de carreras · ${activeIndex===0?'Próxima carrera':'Carrera seleccionada'}</p>
      <h2 id="race-cal-title">${item?escapeHtml(item.nombre):'Próximas carreras'}</h2>
      <p>${item?`<time datetime="${item.fecha}">${dateFormatter.format(raceDate(item.fecha))}</time> · ${escapeHtml(item.ciudad)} · ${item.distancias_km.map(distLabel).join(' / ')}`:'Consulta las próximas pruebas de ruta en España.'}</p></div></div>
    ${item?`<div class="race-cal-body">${monthGrid(item,today)}
      <div class="race-cal-next"><h3>Próximas 3 carreras</h3><ol class="race-cal-list" aria-label="Elige carrera">${upcoming.map((race,i)=>{const d=raceDate(race.fecha);return `<li><button type="button" data-preview-race="${i}" aria-pressed="${activeIndex===i}"><span class="race-cal-date" aria-hidden="true"><b>${d.getUTCDate()}</b><small>${dayMonth.format(d).replace('.','')}</small></span><span><strong>${escapeHtml(race.nombre)}</strong><small><span class="sr-only">${dateFormatter.format(d)} · </span>${escapeHtml(race.ciudad)} · ${race.distancias_km.map(distLabel).join(' / ')}</small></span></button></li>`;}).join('')}</ol>
      <div class="race-cal-actions"><a class="button primary" href="#calendario">Ver calendario completo</a>${inscription}</div></div></div>`:`<div class="race-cal-body"><a class="button primary" href="#calendario">Ver calendario completo</a></div>`}
  </section>`;
}
function homeFeed(){
  return `<h1 class="sr-only">Sueleando · Zapatillas de running, al detalle</h1>
    ${frontExplore()}
    <div id="front-race-highlight">${raceHighlight()}</div>
    <section class="front-shelf"><div class="front-section-head"><h2>Novedades de la semana</h2><a class="text-link" href="#novedades">Ver informe</a></div>
    <p class="small">${lastUpdate?issue.name:'Edición de muestra · modelos de archivo'}</p><div class="front-shelf-tiles">${shoes.filter(s=>issue.ids.includes(s.id)).slice(0,6).map(shoe=>frontTile(shoe)).join('')}</div></section>
    ${homeNews()}
    ${frontCommunity()}
    ${frontEducation()}`;
}
function finderPanel(){
  const names=allShoes().map(s=>`<option value="${s.brand} ${s.name}"></option>`).join('');
  return `<aside class="finder" aria-label="Buscador de zapatillas">
    <button class="finder-toggle" type="button" aria-expanded="false" aria-controls="finder-form"><span>Buscar zapatilla</span><span aria-hidden="true">⌕</span></button>
    <form id="finder-form" class="finder-form" role="search">
      <h2>Busca tu zapatilla</h2>
      <label for="finder-q" class="input-label">Modelo o marca</label>
      <input id="finder-q" class="input" type="search" list="finder-names" placeholder="Ej.: Pegasus, Bondi, ASICS" autocomplete="off" value="${escapeHtml(finder.q)}">
      <datalist id="finder-names">${names}</datalist>
      <button class="button primary" type="submit">Ver análisis</button>
      <nav class="finder-brands" aria-labelledby="finder-brands-title"><p id="finder-brands-title" class="input-label">O entra por marca</p>
        <ul>${brands.map(b=>`<li><a href="${brandLink(b)}">${b}</a></li>`).join('')}</ul></nav>
      <p class="small finder-note">${shoes.length} modelos analizados y ${older.length} versiones anteriores.</p>
    </form>
  </aside>`;
}
function frontNewsletter(){
  if(!newsletterActiva) return '';
  const n=C.newsletter;
  return `<section class="side-nl" aria-labelledby="side-nl-title">
    <button class="side-toggle nl-toggle" type="button" aria-expanded="false" aria-controls="side-nl-body"><span>Newsletter</span><span aria-hidden="true">✉</span></button>
    <div class="side-nl-body" id="side-nl-body"><p class="kicker">Newsletter gratuita · cada lunes</p><h2 id="side-nl-title">${n.nombre||'Newsletter'}</h2>
    <p class="small">La novedad de la semana, el vídeo, tu pregunta respondida y las próximas carreras.</p>
    <form class="nl-form" novalidate><label for="side-nl-email" class="input-label">Tu email</label><input id="side-nl-email" class="input" type="email" autocomplete="email" placeholder="nombre@correo.com" required>
    <label class="nl-consent"><input type="checkbox" required><span>Acepto recibir la newsletter, que incluye enlaces de afiliado, y la <a href="#legal/privacidad">política de privacidad</a>. Tengo 14 años o más.</span></label>
    <button class="button primary" type="submit">Apuntarme gratis</button>
    <p class="small nl-legal">Responsable: Sueleando. Finalidad: enviarte la newsletter. Base legal: tu consentimiento. Baja en cada email.</p>
    <p class="nl-status small" role="status"></p></form></div></section>`;
}
function home(){
  // Inicio · Meta en el horizonte. El resto de rutas conserva su código original.
  if(window.SueleandoInicio && typeof window.SueleandoInicio.render==='function'){
    const weekly=shoes.filter(s=>issue.ids.includes(s.id)).sort((a,b)=>a.brand.localeCompare(b.brand,'es')||a.name.localeCompare(b.name,'es'));
    return window.SueleandoInicio.render({
      races, today:madridToday(), models:allShoes(),
      // Tres fichas por orden alfabético de marca; el resto, en Novedades.
      weekly:weekly.slice(0,3), weeklyTotal:weekly.length,
      edition:lastUpdate?issue.name:'Edición de muestra · modelos de archivo',
      news:homeNews(), education:frontEducation(), newsletter:frontNewsletter()
    });
  }
  return `<div class="wrap front2"><aside class="front2-side" aria-label="Buscador y newsletter">${finderPanel()}${frontNewsletter()}</aside><div class="front2-main home-main" id="home-main" tabindex="-1">${homeFeed()}</div></div>`;
}
function finderResults(){
  const q=plain(finder.q).trim();
  const words=q.split(/\s+/).filter(Boolean);
  const found=allShoes().filter(s=>{const text=plain([s.brand,s.name,s.family,s.foam,...stylesOf(s).map(i=>segmentNames[i])].join(' '));return words.every(w=>text.includes(w));})
    .sort((a,b)=>b.year-a.year);
  const title=q?`Resultados para «${escapeHtml(finder.q.trim())}»`:'Todas las zapatillas analizadas';
  const body=found.length
    ?`<p class="statline">${found.length===1?'1 zapatilla':found.length+' zapatillas'}</p><div class="news-list">${found.map(newsRow).join('')}</div>`
    :`<div class="empty"><h3>Todavía no hemos analizado «${escapeHtml(finder.q.trim())}»</h3><p>La biblioteca crece cada semana. Mientras tanto, estas son las zapatillas analizadas:</p><ul class="refs">${shoes.map(s=>`<li><a href="${detailLink(s)}">${s.brand} ${s.name}</a> · ${segmentNames[s.segment]}</li>`).join('')}</ul></div>`;
  return `<section class="home-block finder-results" aria-labelledby="finder-title"><div class="section-head"><div><p class="kicker">Buscador</p><h2 id="finder-title">${title}</h2></div><button type="button" class="text-link finder-clear" id="finder-clear">Volver a novedades</button></div>${body}</section>`;
}
function runFinder(){
  const form=document.querySelector('#finder-form');
  finder.q=form.querySelector('#finder-q').value;
  const target=document.querySelector('#home-main');
  target.innerHTML=finderResults();
  return target;
}
// ——— Comunidad, newsletter y páginas legales (esqueleto de diseño) ———
const C = typeof comunidad!=='undefined'?comunidad:{posts:[],cuerpo:{},comentarios:[],newsletter:{bloques:[]},pregunta:{}};
const postLink = p => '#post/'+p.slug;
// Los vídeos salen solos cuando su «estado» en comunidad.js es «publicado» (Nico, 29-12-2026: sin huecos a medias).
// Mientras no haya ninguno, la Comunidad enseña solo el archivo de noticias, sin pregunta ni normas de participación.
const publishedPosts = C.posts.filter(p=>p.estado==='publicado');
const stateLabel = {guion:'Guion',grabado:'Grabado',publicado:'Publicado'};
const draftNote = () => `<p class="draft-note"><b>Vista previa.</b> El alta todavía no está abierta.</p>`;
const healthNotice = (compact=false) => `<aside class="health-note${compact?' compact':''}" aria-label="Aviso de salud"><strong>Aviso de salud</strong><p>El contenido de Sueleando es divulgativo. No sustituye la consulta con un médico ni con otro profesional sanitario, no ofrece protocolos de tratamiento y nada de lo que se informa o conversa aquí debe tomarse como diagnóstico.${compact?'':' Si tienes dolor o una lesión, consulta con un profesional que pueda valorarte en persona.'} <a href="#legal/aviso-salud">Leer el aviso completo</a></p></aside>`;
function videoThumb(p,small=false){
  return `<div class="video-thumb${small?' small':''}" aria-hidden="${small}"><span class="video-play" aria-hidden="true">▶</span><span class="video-label">Vídeo ${p.n} · ${p.minutos} min</span></div>`;
}
function videoBox(p){
  if(p.youtube) return `<div class="video-frame" data-youtube="${escapeHtml(p.youtube)}"><button type="button" class="video-consent" data-load-video="${escapeHtml(p.youtube)}"><span class="video-play" aria-hidden="true">▶</span><span><strong>Ver el vídeo</strong><small>Se cargará desde YouTube, que usa cookies propias.</small></span></button></div>`;
  return `<div class="video-frame">${videoThumb(p)}<p class="video-pending">Vídeo pendiente de grabar. Aquí irá el vídeo de YouTube incrustado en modo de privacidad mejorada.</p></div>`;
}
function postCard(p){
  return `<article class="post-card"><a href="${postLink(p)}">${videoThumb(p,true)}<div><p class="post-meta">${p.seccion} · <span class="post-state">${stateLabel[p.estado]||p.estado}</span></p><h3>${p.titulo}</h3><p>${p.resumen}</p></div></a></article>`;
}
function newsletterBox(id='nl'){
  if(!newsletterActiva) return '';
  const n=C.newsletter;
  return `<section class="nl-box" aria-labelledby="${id}-title"><div><p class="kicker">Newsletter gratuita</p><h2 id="${id}-title">${n.nombre}</h2><p>Las fichas nuevas, la sección de la semana, las próximas carreras y la pregunta de la Comunidad. ${n.envio}.</p></div>
  <form class="nl-form" novalidate><label for="${id}-email" class="input-label">Tu email</label><div class="nl-row"><input id="${id}-email" class="input" type="email" autocomplete="email" placeholder="nombre@correo.com" required><button class="button primary" type="submit">Apuntarme gratis</button></div>
  <label class="nl-consent"><input type="checkbox" required><span>Acepto recibir la newsletter, que incluye enlaces de afiliado, y la <a href="#legal/privacidad">política de privacidad</a>. Tengo 14 años o más.</span></label>
  <p class="small nl-legal">Responsable: Sueleando. Finalidad: enviarte la newsletter y permitirte comentar. Base legal: tu consentimiento. Te puedes dar de baja en cada email.</p>
  <p class="nl-status small" role="status"></p></form></section>`;
}
function commentsSection(p){
  const sample=p.destacado?C.comentarios:[];
  return `<section class="comments" id="comentarios" aria-labelledby="comentarios-title"><h2 id="comentarios-title">Preguntas y comentarios <span class="count">${sample.length}</span></h2>
  ${newsletterActiva?`<div class="comment-gate"><p><b>Solo para suscriptores.</b> Escribe tu email y te mandamos un enlace para comentar, sin contraseña.</p><form class="nl-form gate-form" novalidate><label for="gate-email" class="sr-only">Tu email</label><div class="nl-row"><input id="gate-email" class="input" type="email" placeholder="nombre@correo.com"><button class="button" type="submit">Entrar para comentar</button></div><p class="nl-status small" role="status"></p></form><p class="small">Antes de preguntar, lee las <a href="#legal/normas">normas de la Comunidad</a>. No respondemos consultas clínicas personales.</p></div>`:'<p class="small">Los comentarios todavía no están abiertos.</p>'}
  ${sample.length?`<p class="small sample-label">Comentarios de ejemplo para ver el diseño.</p><ol class="comment-list">${sample.map(c=>`<li class="comment"><p class="comment-head"><b>${escapeHtml(c.autor)}</b> · ${c.hace}</p><p>${escapeHtml(c.texto)}</p>${c.respuesta?`<div class="comment reply"><p class="comment-head"><b>Nico</b> <span class="author-badge">Kinesiólogo · Sueleando</span> · ${c.respuesta.hace}</p><p>${escapeHtml(c.respuesta.texto)}</p></div>`:''}</li>`).join('')}</ol>`:'<p class="small">Todavía no hay comentarios. Se abrirán cuando se publique el vídeo.</p>'}</section>`;
}
function community(){
  if(!publishedPosts.length) return `<div class="wrap compact-page community-page">
    <header class="compact-heading arc-heading"><div><h1>Comunidad</h1><p class="compact-intro">El archivo editorial de Sueleando.</p></div><a class="text-link" href="#novedades">Ver novedades</a></header>
    ${newsArchive()}
  </div>`;
  const featured=publishedPosts.find(p=>p.slug===C.pregunta.post)||publishedPosts[0];
  return `<div class="wrap compact-page community-page">
    ${compactHeading('Comunidad','Vídeos y preguntas','Un vídeo cada semana sobre lo que explica la biblioteca y un espacio para preguntar. Aquí no recomendamos zapatillas: explicamos sus características y con qué necesidades encajan.')}
    <section class="week-question" aria-labelledby="pregunta-title"><p class="kicker">Pregunta de la semana</p><h2 id="pregunta-title">${C.pregunta.texto||''}</h2><a class="button primary" href="${featured?postLink(featured)+'/comentarios':'#comunidad'}">Responder en la Comunidad</a></section>
    ${newsArchive()}
    <section class="flat-section" aria-labelledby="videos-title"><div class="front-section-head"><h2 id="videos-title">Vídeos</h2></div><div class="post-grid">${publishedPosts.map(postCard).join('')}</div></section>
    ${newsletterBox('nl-com')}
    <section class="flat-section community-rules"><h2>Cómo funciona</h2><ol>${newsletterActiva?'<li><b>Te apuntas gratis</b> con tu email. No hace falta contraseña.</li>':''}<li><b>Comentas y preguntas</b> en cada vídeo. Nico responde en público tres veces al día.</li><li><b>Las mejores preguntas</b> se contestan en la newsletter del lunes o en un vídeo.</li></ol><p><a href="#legal/normas">Normas de la Comunidad</a> · <a href="#legal/aviso-salud">Aviso de salud</a> · <a href="#legal/afiliados">Cómo nos financiamos</a></p></section>
  </div>`;
}
function post(slug){
  const i=publishedPosts.findIndex(p=>p.slug===slug);
  const p=publishedPosts[i];
  if(!p) return pageHeading('Comunidad','Vídeo no encontrado','Puede que todavía no esté publicado.')+'<div class="wrap"><a class="button primary" href="#comunidad">Ir a la Comunidad</a></div>';
  const body=C.cuerpo[p.slug];
  const prev=publishedPosts[i-1], next=publishedPosts[i+1];
  const fichas=p.enlaces.filter(([,h])=>h.startsWith('#ficha/'));
  return `<article class="wrap compact-page post-page">
    <p class="breadcrumbs"><a href="#comunidad">Comunidad</a> / ${p.seccion}</p>
    <header class="compact-heading"><p class="kicker">${p.seccion}</p><h1>${p.titulo}</h1><p class="post-byline">Vídeo ${p.n} · ${p.minutos} min · Por Nico, kinesiólogo · <span class="post-state">${stateLabel[p.estado]||p.estado}</span></p></header>
    ${videoBox(p)}
    <div class="post-layout"><div class="post-body prose">
      <p class="lead">${p.resumen}</p>
      ${body?body.map(([h,t])=>`<h2>${h}</h2><p>${t}</p>`).join(''):`<p class="placeholder-text">Aquí irá el resumen escrito del vídeo, de 300 a 500 palabras, con los puntos clave y enlaces a la biblioteca.</p>`}
      ${healthNotice()}
      ${commentsSection(p)}
    </div>
    <aside class="post-aside" aria-label="Relacionado">
      <section class="panel"><h2>En la biblioteca</h2><ul class="refs">${p.enlaces.map(([l,h])=>`<li><a href="${h}">${l}</a></li>`).join('')}</ul></section>
      ${compraActiva&&fichas.length?`<section class="panel buy"><span class="tag">Enlaces de afiliado · por activar</span><h2>Dónde comprar</h2><p>Si compras desde estos enlaces, Sueleando puede recibir una comisión sin que pagues más. No cambia lo que contamos de la zapatilla.</p><div class="actions">${fichas.map(([l,h])=>`<a class="button" href="${h}">${l.replace('Ficha de la ','')}</a>`).join('')}</div></section>`:''}
      ${newsletterActiva?`<section class="panel"><h2>Cada lunes en tu email</h2><p>${C.newsletter.nombre}: novedad, vídeo y tu pregunta respondida.</p><a class="text-link" href="#newsletter">Apuntarme gratis</a></section>`:''}
    </aside></div>
    <nav class="post-nav" aria-label="Más vídeos">${prev?`<a href="${postLink(prev)}"><small>Anterior</small>${prev.titulo}</a>`:'<span></span>'}${next?`<a href="${postLink(next)}"><small>Siguiente</small>${next.titulo}</a>`:''}</nav>
  </article>`;
}
// ——— Newsletter: vista previa de la próxima edición (Nico, 16-12-2026) ———
// Esquema por «dorsales» con línea de pista. Los datos los arma edicionNewsletter() en newsletter.js.
// Sin imágenes ni enlaces de compra (fichas solo informativas). El estudio va aislado y enlaza a Salud.
const nlDay = new Intl.DateTimeFormat('es-ES',{weekday:'long',day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
const nlRaceDay = new Intl.DateTimeFormat('es-ES',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'});
const nlCap = t => t.charAt(0).toUpperCase()+t.slice(1);
const nlDraft = p => p.borrador?' <span class="tag sample-tag">Borrador</span>':'';
const nlHead = (n,title,id,extra='') => `<h3 class="nl-dorsal-head" id="${id}"><span class="nl-dorsal" aria-hidden="true"><small>Dorsal</small>${n}</span><span>${title}${extra}</span></h3>`;
const nlFoot = '<svg viewBox="0 0 24 40" aria-hidden="true"><ellipse cx="12" cy="25" rx="7" ry="11"/><circle cx="6" cy="9" r="2.4"/><circle cx="10.5" cy="6" r="2.4"/><circle cx="15" cy="6.3" r="2.2"/><circle cx="18.6" cy="9" r="1.9"/></svg>';
function nlSeparator(kind){
  if(kind==='huella') return `<div class="nl-sep nl-sep-huella" aria-hidden="true"><span></span>${[0,1,2,3].map(i=>`<i class="${i%2?'r':'l'}">${nlFoot}</i>`).join('')}<span></span></div>`;
  if(kind==='perfil') return '<div class="nl-sep nl-sep-perfil" aria-hidden="true"><svg viewBox="0 0 600 34" preserveAspectRatio="none"><polyline points="0,30 70,30 110,22 150,26 200,10 235,18 270,6 320,24 360,20 410,28 460,14 500,22 540,30 600,30"/></svg><b>Perfil técnico</b></div>';
  return '<div class="nl-sep nl-sep-pista" aria-hidden="true"><span></span><span></span><span></span></div>';
}
function nlCard(f){
  return `<article class="nl-card"><p class="nl-card-meta">${f.marca} · ${f.estilo}</p><h4>${f.nombre}</h4><dl><div><dt>Espuma</dt><dd>${f.espuma}</dd></div><div><dt>Vida útil orientativa</dt><dd>${f.km?`${number.format(f.km[0])}–${number.format(f.km[1])} km`:'Sin estimación'}</dd></div></dl><a class="nl-btn" href="${f.enlace}">Ver ficha<span class="sr-only"> de ${f.marca} ${f.nombre}</span></a></article>`;
}
function newsletterIssue(ed){
  const updated=ed.fichasFecha?dateFormatter.format(raceDate(ed.fichasFecha)):'';
  const study=ed.quincenal&&ed.quincenal.salud;
  return `<section class="nl-issue" aria-labelledby="nl-issue-title">
    <div class="nl-issue-intro"><h2 id="nl-issue-title">Así será la próxima edición</h2><p class="small">Vista previa con los datos reales de la web para el envío del ${longDay.format(raceDate(ed.lunes))}. El correo lleva el mismo orden de bloques, adaptado a los programas de email.</p></div>
    <article class="nl-paper" aria-label="Vista previa de ${ed.nombre}">
      <div class="nl-track" aria-hidden="true"><span></span><span></span><span></span></div>
      <header class="nl-head"><div><p class="nl-logo">SUELE<span>ANDO</span></p><p class="nl-claim">${ed.nombre} · Calzado de running y biomecánica</p></div><p class="nl-date"><span aria-hidden="true">⏱</span> ${nlCap(nlDay.format(raceDate(ed.lunes)))}</p></header>
      <ol class="nl-lanes" aria-hidden="true">${[1,2,3,4,5].map(i=>`<li>${i}</li>`).join('')}</ol>
      <section class="nl-block" aria-labelledby="nl-d1">${nlHead('01','Fichas de la semana','nl-d1')}
        ${ed.fichas.length?`<p class="nl-note">${ed.fichas.length===1?'Una ficha nueva':ed.fichas.length+' fichas nuevas'} en la biblioteca${updated?' (actualización del '+updated+')':''}. Por marca, sin ranking.</p><div class="nl-cards">${ed.fichas.map(nlCard).join('')}</div>`:'<p class="nl-note">Esta semana no hay fichas nuevas.</p>'}
      </section>
      ${nlSeparator('huella')}
      <section class="nl-block" aria-labelledby="nl-d2">${nlHead('02','Noticias de la semana','nl-d2',`<small class="nl-sub">Semana ${ed.tanda} · ${ed.tandaNombre}</small>`)}
        ${ed.rotativo.length?ed.rotativo.map(p=>`<article class="nl-piece"><p class="nl-kicker">${p.tipo}${nlDraft(p)}</p><h4><a href="${p.enlace}">${p.titulo}</a></h4><p>${p.entradilla}</p><a class="nl-link" href="${p.enlace}">Leer la noticia</a></article>`).join(''):'<p class="nl-note">Las noticias de esta semana todavía no están preparadas.</p>'}
      </section>
      ${nlSeparator('perfil')}
      <section class="nl-block" aria-labelledby="nl-d3">${nlHead('03','Próximas carreras (España)','nl-d3')}
        ${ed.carreras.length?`<ul class="nl-races">${ed.carreras.map(r=>`<li><div><b>${escapeHtml(r.nombre)}</b> <span>(${escapeHtml(r.ciudad)})</span><small>${nlCap(nlRaceDay.format(raceDate(r.fecha)))} · ${r.distancias.map(distLabel).join(' y ')}</small></div>${r.inscripcion?`<a href="${escapeHtml(r.inscripcion)}" target="_blank" rel="noopener${r.afiliado?' sponsored':''}">Inscripción<span class="sr-only"> en ${escapeHtml(r.nombre)} (web oficial)</span> ↗</a>`:'<span class="nl-soon">Enlace pronto</span>'}</li>`).join('')}</ul><a class="nl-link" href="#calendario">Todo el calendario</a>`:'<p class="nl-note">No hay carreras con fecha confirmada en las próximas semanas.</p>'}
      </section>
      ${nlSeparator('pista')}
      ${ed.quincenal?`<section class="nl-block${study?' nl-health':''}" aria-labelledby="nl-d4">${nlHead('04',study?'Salud · Estudio científico':ed.quincenal.tipo,'nl-d4')}
        <article class="nl-piece"><p class="nl-kicker">${study?'Divulgación general · sin zapatillas ni tiendas':'Cada dos semanas'}${nlDraft(ed.quincenal)}</p><h4><a href="${ed.quincenal.enlace}">${ed.quincenal.titulo}</a></h4><p>${study?'Lo contamos en una página de Salud aparte, sin fichas de zapatillas ni enlaces de compra.':ed.quincenal.entradilla}</p><a class="nl-link" href="${ed.quincenal.enlace}">${study?'Leer en Salud':'Leer la historia'}</a></article>
        ${study?'<p class="nl-health-note">Contenido divulgativo. No sustituye la consulta con un profesional sanitario.</p>':''}
      </section>`:''}
      <section class="nl-block nl-question" aria-labelledby="nl-d5">${nlHead('05','Pregunta de la Comunidad','nl-d5')}
        <p class="nl-quote">«${escapeHtml(ed.pregunta)}»</p><a class="nl-btn dark" href="#comunidad">Responder en la Comunidad</a>
      </section>
      <footer class="nl-foot"><p><b>Contenido informativo. No sustituye la consulta con un profesional sanitario.</b></p><p>Recibes este correo cada lunes porque te apuntaste a ${ed.nombre}. Sueleando no recomienda zapatillas: describe sus datos y con qué usos encajan.</p><p><span class="nl-unsub">Darse de baja</span> · <a href="#legal/privacidad">Privacidad</a></p></footer>
    </article>
  </section>`;
}
function newsletterPage(){
  const n=C.newsletter;
  const ed=typeof edicionNewsletter==='function'?edicionNewsletter(proximoLunesNewsletter()):null;
  return `<div class="wrap compact-page newsletter-page">
    ${compactHeading('Newsletter',n.nombre,newsletterActiva?`Gratis. ${n.envio}.`:'Todavía no está abierta. Esta es una vista previa de cómo será cada edición.')}
    ${draftNote()}
    ${newsletterBox('nl-page')}
    ${ed?newsletterIssue(ed):''}
    ${healthNotice(true)}
  </div>`;
}
// Texto de privacidad para cuando haya alta por email. Antes de abrirla (Nico, 29-12-2026): rellenar los huecos entre
// corchetes, revisarlo con un abogado y cambiar false por true a la vez que se activa la newsletter.
const privacidadConAlta = false;
function legal(){
  const espacio='<li><b>Mi espacio:</b> el perfil, tus zapatillas con sus kilómetros, tus entrenos, tus marcas y zapatillas favoritas, las carreras de tu plan, tus resultados, la zapatilla que destacas en Novedades y los datos de las calculadoras (por ejemplo, tu frecuencia cardíaca o tu peso) se guardan solo en tu navegador. No llegan a Sueleando ni a nadie, y los borras en Mi espacio, en «Ajustes», con el botón «Borrar mis datos de este dispositivo». Los archivos que abres en las calculadoras se leen en tu navegador y no se suben.</li>';
  const owner='<span class="placeholder-text">[nombre y apellidos o razón social] · [email de contacto]</span>';
  return `<div class="wrap compact-page legal-page prose">
    ${compactHeading('Información legal','Avisos y normas','Qué es Sueleando, qué datos guarda y cómo se financia.')}
    <nav class="shoe-jump" aria-label="Apartados"><a href="#legal/aviso-salud">Aviso de salud</a><a href="#legal/afiliados">Cómo nos financiamos</a><a href="#legal/normas">Normas de la Comunidad</a><a href="#legal/privacidad">Privacidad</a><a href="#legal/cookies">Cookies</a></nav>
    <section class="flat-section" id="aviso-salud"><h2>Aviso de salud</h2><p>El contenido de Sueleando, incluidos los vídeos, los posts, la newsletter y las respuestas a comentarios, es divulgativo. No sustituye la consulta con un médico ni con otro profesional sanitario. No se ofrecen protocolos de tratamiento, y nada de lo que se informa o conversa aquí debe tomarse como diagnóstico.</p><p>Si tienes dolor o una lesión, consulta con un profesional que pueda valorarte en persona. A las preguntas sobre casos concretos respondemos con información general y te recomendamos acudir a consulta.</p></section>
    <section class="flat-section" id="afiliados"><h2>Cómo nos financiamos</h2><p>Sueleando no recomienda zapatillas. Describe sus características, con datos de terceros citados y estimaciones con método visible, y explica con qué necesidades encaja cada una.</p><p>${compraActiva?'Algunos enlaces de la web y de la newsletter son de afiliado: si':'Ahora mismo la web no tiene enlaces de afiliado ni cobra comisiones. Si los activamos, funcionarán así: si'} compras desde ellos, la tienda nos paga una comisión y tú pagas lo mismo. Esos enlaces van siempre en un bloque aparte, marcado como «Enlaces de afiliado». La comisión no cambia el análisis ni el orden en que aparecen las zapatillas.</p></section>
    <section class="flat-section" id="normas"><h2>Normas de la Comunidad</h2><ol><li>Pregunta y comenta con respeto. Se borran los insultos, el spam y la publicidad.</li><li>No compartas datos de salud que te identifiquen. Si los incluyes, podemos editar o borrar el comentario.</li><li>Las respuestas son información general, no un diagnóstico ni un tratamiento.</li><li>Las respuestas de Nico llevan la etiqueta «Kinesiólogo · Sueleando».</li><li>Moderamos tres veces al día. Un comentario puede tardar unas horas en recibir respuesta.</li></ol></section>
    <section class="flat-section" id="privacidad"><h2>Privacidad</h2>${privacidadConAlta?`<p>Responsable: ${owner}.</p><ul><li><b>Qué datos:</b> tu email y, si comentas, el nombre que elijas y tus comentarios.</li><li><b>Para qué:</b> enviarte la newsletter, que incluye enlaces de afiliado, y permitirte comentar.</li><li><b>Base legal:</b> tu consentimiento, que puedes retirar en cualquier momento.</li><li><b>Quién los trata:</b> el proveedor de la newsletter y la Comunidad, como encargado del tratamiento. <span class="placeholder-text">[Nombre del proveedor y país donde guarda los datos.]</span></li><li><b>Cuánto tiempo:</b> hasta que te des de baja.</li><li><b>Tus derechos:</b> acceso, rectificación, supresión, oposición, limitación y portabilidad, escribiendo al email de contacto. También puedes reclamar ante la Agencia Española de Protección de Datos.</li>${espacio}<li><b>Edad mínima:</b> 14 años.</li></ul>`:`<p>Sueleando no te pide datos personales ni los guarda: no hay cuentas, y la newsletter y los comentarios todavía no están abiertos. Cuando se abran, esta página explicará antes qué datos se piden y quién los trata.</p><ul>${espacio}<li><b>Alojamiento:</b> la web está en GitHub Pages. GitHub registra la dirección IP de las visitas por seguridad, según ${outbound('https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages','su documentación')}.</li></ul>`}</section>
    <section class="flat-section" id="cookies"><h2>Cookies</h2><p>La web no usa cookies propias de seguimiento. Los vídeos de YouTube solo se cargan cuando pulsas para verlos, y entonces YouTube puede usar sus propias cookies.</p></section>
  </div>`;
}
// «Quién soy» (Nico, 02-01-2027). Al rellenar número y colegio, salen solos en la página.
const colegiado = {numero:'',colegio:''};
function profile(){
  const registro=colegiado.numero?`Fisioterapeuta colegiado n.º ${colegiado.numero}${colegiado.colegio?` · ${colegiado.colegio}`:''}`:'Fisioterapeuta colegiado en España';
  return `<div class="wrap compact-page profile-page">
    <div class="profile-intro">
      <img class="profile-photo" src="media/perfil/nico-retrato-960.webp" srcset="media/perfil/nico-retrato-480.webp 480w, media/perfil/nico-retrato-960.webp 960w" sizes="(min-width:800px) 360px, 240px" width="960" height="960" alt="Nico, con sudadera gris, sonríe a la cámara">
      <div class="profile-text">
        ${compactHeading('Quién soy','Soy Nico','Fisioterapeuta. Llevo 6 años trabajando con corredores.')}
        <p>Muchos corredores creen que la mejor zapatilla es la más cara, la más popular o la que llevan los atletas de élite. Yo no lo creo.</p>
        <p>La tuya es la que va con tu forma de correr (tu ritmo, tus distancias y el terreno que pisas) y con la que te sientes cómodo. Y casi nunca es una sola: no le pides lo mismo a un rodaje tranquilo que a unas series o a una carrera.</p>
        <p>Sueleando nace para eso. Aquí te explico cómo está hecha cada zapatilla y qué cambia al correr con ella. Cuando algo no se sabe, también lo digo.</p>
        <p class="profile-close">Yo te ayudo a entenderla. La eliges tú.</p>
      </div>
    </div>
    <section class="flat-section"><h2>Formación y experiencia</h2><ul class="profile-list">
      <li><b>Licenciado en Kinesiología y Fisiatría</b><span>Universidad de Buenos Aires</span></li>
      <li><b>Formación especializada en Podología Deportiva</b><span>World Academy of Podiatric Science (WAPS)</span></li>
      <li><b>${registro}</b><span>6 años de trabajo con corredores</span></li>
    </ul></section>
    <section class="flat-section"><h2>Cómo se financia Sueleando</h2><p>${compraActiva?'Algunos enlaces de la web son de afiliado: si compras desde ellos, cobro una comisión y tú pagas lo mismo. La comisión no cambia el análisis ni el orden de las zapatillas.':'Ahora mismo no cobro comisiones ni hay enlaces de afiliado en la web. Si algún día los activo, lo diré aquí.'} <a href="#legal/afiliados">Cómo nos financiamos</a></p></section>
    ${healthNotice(true)}
  </div>`;
}
function frontCommunity(){
  const week=C.semana||{};
  const video=publishedPosts.find(p=>p.slug===week.video)||publishedPosts.find(p=>p.destacado)||publishedPosts[0];
  const article=publishedPosts.find(p=>p.slug===week.publicacion)||publishedPosts.find(p=>p!==video);
  const question=C.pregunta||{};
  if(!video) return '';
  const sample=week.ejemplo!==false?'<span class="tag sample-tag">Ejemplo</span>':'';
  return `<section class="front-shelf front-community" aria-labelledby="front-com-title"><div class="front-section-head"><h2 id="front-com-title">Comunidad</h2><a class="text-link" href="#comunidad">Ir a la Comunidad</a></div>
    <div class="community-week">
      ${article?`<a class="cw-card cw-post" href="${postLink(article)}"><small>Publicación de la semana ${sample}</small><strong>${article.titulo}</strong><span>${article.resumen}</span></a>`:''}
      <a class="cw-card cw-video" href="${postLink(video)}">${videoThumb(video,true)}<small>Vídeo de la semana ${sample}</small><strong>${video.titulo}</strong></a>
      <div class="cw-card cw-question"><small>Pregunta de la semana ${sample}</small><strong>«${question.texto||''}»</strong><a class="text-link" href="${postLink(publishedPosts.find(p=>p.slug===question.post)||video)}/comentarios">Responder en la Comunidad</a></div>
    </div></section>`;
}
// ——— Noticias (Nico, 28-12-2026; antes, «secciones rotativas de Novedades») ———
// Todo lo nuevo que no es una ficha de zapatilla. Las de la semana salen en Inicio y en Novedades;
// al publicarse las siguientes, quedan en Comunidad → Archivo de Noticias.
// Datos en novedades-secciones.js. Lunes: fichas + tanda A (espuma, versión) o B (récord, normativa).
// Jueves: Historia (semanas A) o Estudio científico (semanas B, en página de Salud).
const NS = typeof novedadesSecciones!=='undefined'?novedadesSecciones:{piezas:[],tipos:{}};
const isoDay = d => d.toISOString().slice(0,10);
const mondayOf = iso => isoDay(weekStart(raceDate(iso)));
const thisMonday = () => isoDay(weekStart(madridToday()));
const typeOrder = Object.keys(NS.tipos);
const visiblePieces = () => NS.piezas.filter(p=>NS.tipos[p.tipo]&&(NS.mostrarBorradores||!p.borrador)).sort((a,b)=>b.fecha.localeCompare(a.fecha)||typeOrder.indexOf(a.tipo)-typeOrder.indexOf(b.tipo));
const isHealth = p => !!NS.tipos[p.tipo].salud;
const pieceLink = p => (isHealth(p)?'#salud/':'#pieza/')+p.id;
const tandaOf = monday => {const weeks=Math.round((raceDate(monday)-raceDate(NS.semanaA))/864e5/7);return ((weeks%2)+2)%2===0?'A':'B';};
const longDay = new Intl.DateTimeFormat('es-ES',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'});
const pieceTags = p => (p.borrador?'<span class="tag sample-tag">Borrador</span>':'')+(p.fecha>isoDay(madridToday())?`<span class="tag sample-tag">Sale el ${longDay.format(raceDate(p.fecha))}</span>`:'');
const healthTeaser='Divulgación de salud. Se abre en una página aparte, sin fichas de zapatillas ni enlaces de compra.';
function pieceCard(p){
  const t=NS.tipos[p.tipo];
  // El estudio no se resume en Inicio ni en Novedades: sus resultados solo se cuentan en la página de Salud.
  const desc=isHealth(p)?healthTeaser:p.entradilla;
  return `<article class="piece-card${isHealth(p)?' piece-health':''}"><a href="${pieceLink(p)}"><p class="piece-meta"><span class="piece-type">${t.nombre}</span>${pieceTags(p)}</p><h3>${p.titulo}</h3><p>${desc}</p><span class="piece-action" aria-hidden="true">${isHealth(p)?'Leer en Salud':'Leer'}</span></a></article>`;
}
function rotationPlan(){
  const start=raceDate(thisMonday()), types=Object.values(NS.tipos);
  const names=(tanda,dia)=>types.filter(t=>t.tanda===tanda&&t.dia===dia);
  const rows=[0,1,2,3].map(i=>{
    const d=new Date(start);d.setUTCDate(d.getUTCDate()+7*i);
    const tanda=tandaOf(isoDay(d));
    const thursday=names(tanda,'jueves')[0];
    return `<li${i===0?' class="current"':''}><b>${i===0?'Esta semana':'Semana del '+shortDate.format(d)}</b><span>Lunes: fichas nuevas, ${names(tanda,'lunes').map(t=>t.nombre.toLowerCase()).join(' y ')}</span>${thursday?`<span>Jueves: ${thursday.nombre.toLowerCase()}${thursday.salud?' (en Salud)':''}</span>`:''}</li>`;
  }).join('');
  return `<details class="rotation"><summary>Cómo se organiza Novedades</summary><p class="small">Cada semana hay fichas y noticias nuevas. Primero van las carreras más importantes; después, pistas, corredores, marcas, modelos, entrenamiento y ciencia. Además, hay secciones que se turnan, como ves abajo. Las noticias de la semana también salen en Inicio y, cuando llegan las siguientes, quedan en el <a href="#comunidad/archivo">archivo de la Comunidad</a>.</p><ol class="rotation-list">${rows}</ol></details>`;
}
const oldestFirst = (a,b) => a.fecha.localeCompare(b.fecha)||typeOrder.indexOf(a.tipo)-typeOrder.indexOf(b.tipo);
const newsOrder = (a,b) => (NS.tipos[b.tipo].prioridad?1:0)-(NS.tipos[a.tipo].prioridad?1:0)||oldestFirst(a,b);
// Noticias en curso, con las de carreras primero (Nico, 28-12-2026): las ya publicadas de la última semana que tuvo alguna. Si esta semana aún no hay,
// siguen las anteriores para que Inicio no quede vacío. Las de fecha futura nunca salen aquí.
function currentNews(){
  const past=visiblePieces().filter(p=>p.fecha<=isoDay(madridToday()));
  const week=past.length?mondayOf(past[0].fecha):'';
  return {items:past.filter(p=>mondayOf(p.fecha)===week).sort(newsOrder), title:week===thisMonday()?'Noticias de la semana':'Últimas noticias'};
}
function homeNews(){
  const {items,title}=currentNews();
  if(!items.length) return '';
  return `<section class="front-shelf home-news" aria-labelledby="home-news-title">
    <div class="front-section-head"><h2 id="home-news-title">${title}</h2><a class="text-link" href="#comunidad/archivo">Noticias anteriores</a></div>
    <div class="piece-grid">${items.map(pieceCard).join('')}</div></section>`;
}
// Noticias para el diseño de Novedades (secciones-meta.js): las de la semana, las que están en preparación y el calendario.
function weeklyNews(){
  const today=isoDay(madridToday()), {items,title}=currentNews();
  const card=p=>({tipo:p.tipo,tema:NS.tipos[p.tipo].nombre,salud:isHealth(p),fecha:p.fecha,titulo:p.titulo,href:pieceLink(p),etiquetas:pieceTags(p),
    // El estudio no se resume aquí: sus resultados solo se cuentan en la página de Salud.
    texto:isHealth(p)?healthTeaser:p.entradilla});
  return {title, items:items.map(card), rotation:rotationPlan(), upcoming:NS.mostrarBorradores?visiblePieces().filter(p=>p.fecha>today).sort(oldestFirst).map(card):[]};
}
function weeklySections(){
  const pieces=visiblePieces(), today=isoDay(madridToday());
  if(!pieces.length) return '';
  const {items:current,title}=currentNews();
  const upcoming=NS.mostrarBorradores?pieces.filter(p=>p.fecha>today).sort(oldestFirst):[];
  return `<section class="weekly-sections" aria-labelledby="ws-title">
    <div class="front-section-head"><h2 id="ws-title">${title}</h2><a class="text-link" href="#comunidad/archivo">Noticias anteriores</a></div>
    ${current.length?`<div class="piece-grid">${current.map(pieceCard).join('')}</div>`:'<p class="empty">Todavía no hay noticias publicadas.</p>'}
    ${upcoming.length?`<h3 class="weekly-sub">En preparación <span class="tag sample-tag">Solo borradores</span></h3><div class="piece-grid">${upcoming.map(pieceCard).join('')}</div>`:''}
    ${rotationPlan()}
  </section>`;
}
function pieceComments(p){
  return `<section class="comments" id="comentarios" aria-labelledby="comentarios-title"><h2 id="comentarios-title">Conversación</h2>
  ${p.pregunta?`<p class="piece-question"><b>Para abrir el hilo:</b> ${p.pregunta}</p>`:''}
  <div class="comment-gate"><p><b>Los comentarios se abrirán con la Comunidad.</b> Cada noticia tendrá su propio hilo, que seguirá abierto cuando pase al archivo.</p><p class="small">Antes de preguntar, lee las <a href="#legal/normas">normas de la Comunidad</a>. No respondemos consultas clínicas personales.</p></div></section>`;
}
// Noticias relacionadas (Nico, 29-12-2026): las que cada noticia enlaza en «enlaces» con #pieza/<id> o #salud/<id>.
// Solo salen las que ya están publicadas, para no llevar a un borrador ni a una página vacía. Un estudio solo enlaza a otros estudios.
const isPieceLink = h => /^#(pieza|salud)\//.test(h);
function relatedNews(p){
  const ids=(p.enlaces||[]).map(([,h])=>h).filter(isPieceLink).map(h=>h.split('/')[1]), today=isoDay(madridToday());
  const items=visiblePieces().filter(x=>ids.includes(x.id)&&x!==p&&!x.borrador&&x.fecha<=today&&(!isHealth(p)||isHealth(x)));
  if(!items.length) return '';
  return `<section class="related-news" aria-labelledby="related-title"><h2 id="related-title">Noticias relacionadas</h2><ul class="archive-list">${items.map(x=>`<li><a href="${pieceLink(x)}"><span class="piece-meta"><span class="piece-type">${NS.tipos[x.tipo].nombre}</span> · ${shortDate.format(raceDate(x.fecha))}</span><strong>${x.titulo}</strong></a></li>`).join('')}</ul></section>`;
}
function piecePage(id,health){
  const p=visiblePieces().find(x=>x.id===id&&isHealth(x)===health);
  if(!p) return pageHeading(health?'Salud':'Noticias','Noticia no encontrada','Puede que todavía sea un borrador o que haya cambiado de dirección.')+'<div class="wrap"><a class="button primary" href="#comunidad/archivo">Ver el archivo</a></div>';
  const t=NS.tipos[p.tipo];
  const pair=p.comparar&&p.comparar.map(x=>allShoes().find(s=>s.id===x));
  const versions=pair&&pair.every(Boolean)?`<h2>Las dos versiones, cara a cara</h2><p>${versionChange(pair[0],pair[1])}</p>${compare(pair[0],pair[1],{highlightLatest:true})}<p class="small">Mediciones de laboratorio de RunRepeat, las mismas que usan las fichas.</p>`:'';
  const data=p.datos?`<div class="table-scroll"><table class="piece-data"><caption class="sr-only">Datos de la noticia</caption><thead><tr><th scope="col">Dato</th><th scope="col">Valor</th></tr></thead><tbody>${p.datos.map(([a,b])=>`<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</tbody></table></div>`:'';
  // Páginas de salud: sin fichas ni tiendas, y ningún modelo presentado como solución (CLAUDE.md).
  const links=health?[]:(p.enlaces||[]).filter(([,h])=>!isPieceLink(h));
  return `<article class="wrap compact-page post-page piece-page">
    <p class="breadcrumbs"><a href="${health?'#aprende':'#comunidad/archivo'}">${health?'Salud':'Noticias'}</a> / ${t.nombre}</p>
    <header class="compact-heading"><p class="kicker">${health?'Salud · ':''}${t.nombre}</p><h1>${p.titulo}</h1><p class="post-byline">${longDay.format(raceDate(p.fecha))} · Sueleando ${pieceTags(p)}</p></header>
    ${health?healthNotice():''}
    <div class="post-layout"><div class="post-body prose">
      <p class="lead">${p.entradilla}</p>
      ${data}
      ${(p.cuerpo||[]).map(([h,x])=>`<h2>${h}</h2><p>${x}</p>`).join('')}
      ${versions}
      ${relatedNews(p)}
      <h2>Fuentes</h2><ul class="refs">${(p.fuentes||[]).map(([u,l])=>`<li>${outbound(u,l)}</li>`).join('')}</ul>
      ${p.datos?`<p><b>De dónde sale cada dato</b></p><ul class="refs">${p.datos.map(([a,,c])=>`<li><b>${a}:</b> ${c}.</li>`).join('')}</ul>`:''}
      <p class="small">Texto propio de Sueleando. De cada fuente solo tomamos datos sueltos, y todas están en esta lista.</p>
      ${pieceComments(p)}
    </div>
    <aside class="post-aside" aria-label="Relacionado">
      ${links.length?`<section class="panel"><h2>En la biblioteca</h2><ul class="refs">${links.map(([l,h])=>`<li><a href="${h}">${l}</a></li>`).join('')}</ul></section>`:''}
      ${health?'<section class="panel"><h2>Sobre esta página</h2><p>Es divulgación general sobre un estudio. No enlaza a fichas ni a tiendas, y no presenta ninguna zapatilla como solución.</p></section>':''}
      <section class="panel"><h2>Se queda en la Comunidad</h2><p>Cuando salgan las siguientes noticias, esta quedará en el archivo.</p><a class="text-link" href="#comunidad/archivo">Ver el archivo</a></section>
    </aside></div>
  </article>`;
}
const piece = id => piecePage(id,false);
const healthPiece = id => piecePage(id,true);
// ——— Archivo de Noticias en Comunidad (diseño de Nico, 01-01-2027) ———
// Lista por fecha con resumen o solo titulares, buscador y filtros por tema y por mes. Temas y dibujos: «tipos» en novedades-secciones.js.
const archiveFilter={q:'',tema:'',mes:'',titulares:false};
const archiveMonth=m=>{const t=monthName.format(raceDate(m+'-01'));return t[0].toUpperCase()+t.slice(1);};
const archivePieces=()=>{const today=isoDay(madridToday());return visiblePieces().filter(p=>p.fecha<=today);};
const pieceTopic=p=>NS.tipos[p.tipo].grupo||NS.tipos[p.tipo].nombre;
// El estudio se busca solo por su título y su tema: sus resultados se cuentan en la página de Salud.
const pieceText=p=>plain([p.titulo,NS.tipos[p.tipo].nombre,pieceTopic(p),...(isHealth(p)?[]:[p.entradilla,...(p.cuerpo||[]).flat()])].join(' ').replace(/<[^>]*>/g,' '));
function archiveRow(p,current){
  const t=NS.tipos[p.tipo];
  const art=t.dibujo?`<span class="arc-art"><img src="media/archivo/${t.dibujo}.webp" alt="" loading="lazy" decoding="async"></span>`:'';
  return `<li><a class="arc-story" href="${pieceLink(p)}"><span class="arc-text"><span class="piece-meta"><span class="piece-type">${t.nombre}</span>${current.includes(p)?'<span class="archive-now">Ahora en Inicio</span>':''}${p.borrador?'<span class="tag sample-tag">Borrador</span>':''}</span><strong>${p.titulo}</strong><span class="arc-summary">${isHealth(p)?healthTeaser:p.entradilla}</span></span>${art}</a></li>`;
}
function archiveResults(){
  const f=archiveFilter, words=plain(f.q).split(/\s+/).filter(Boolean), current=currentNews().items;
  const items=archivePieces().filter(p=>(!f.tema||pieceTopic(p)===f.tema)&&(!f.mes||p.fecha.startsWith(f.mes))&&words.every(w=>pieceText(p).includes(w)));
  const html=items.length?[...new Set(items.map(p=>p.fecha.slice(0,7)))].map((m,i)=>{
    const ofMonth=items.filter(p=>p.fecha.startsWith(m));
    return `<section class="arc-month"><div class="arc-month-head"><h3>${archiveMonth(m)}</h3>${i?'':'<span>Más recientes primero</span>'}</div>${[...new Set(ofMonth.map(p=>p.fecha))].map(d=>{
      const [day,mon]=shortDate.format(raceDate(d)).split(' ');
      return `<div class="arc-day"><time datetime="${d}"><b>${day}</b> <span>${mon.replace('.','')}</span></time><ul>${ofMonth.filter(p=>p.fecha===d).map(p=>archiveRow(p,current)).join('')}</ul></div>`;
    }).join('')}</section>`;
  }).join(''):archivePieces().length?'<div class="empty"><p>No hay noticias con esa búsqueda.</p><button type="button" class="button" data-arc-reset>Ver todas</button></div>':'<p class="empty">Aquí se guardarán las noticias cuando salgan.</p>';
  return {html,count:items.length===1?'1 noticia':items.length+' noticias'};
}
function newsArchive(){
  const all=archivePieces(), f=archiveFilter, {html,count}=archiveResults();
  const topics=[...new Set([...Object.values(NS.tipos).map(t=>t.grupo||t.nombre)])].filter(g=>all.some(p=>pieceTopic(p)===g));
  const months=[...new Set(all.map(p=>p.fecha.slice(0,7)))];
  const option=(kind,value,label,n)=>`<button type="button" data-arc-${kind}="${value}" aria-pressed="${f[kind]===value}"><span>${label}</span><span class="arc-n">${n}</span></button>`;
  const view=(value,label)=>`<button type="button" data-arc-view="${value}" aria-pressed="${f.titulares===(value==='titulares')}">${label}</button>`;
  return `<section class="news-archive" id="archivo" aria-labelledby="archivo-title">
    <div class="arc-bar"><div class="arc-title"><h2 id="archivo-title">Archivo de Noticias</h2><span id="arc-count" role="status">${count}</span></div>
      <div class="arc-tools"><label class="sr-only" for="arc-q">Buscar en el archivo</label><input id="arc-q" class="input" type="search" autocomplete="off" placeholder="Buscar noticias" value="${escapeHtml(f.q)}">
      <div class="arc-view" role="group" aria-label="Formato de la lista">${view('resumen','Resumen')}${view('titulares','Titulares')}</div></div></div>
    <div class="arc-layout"><aside class="arc-side" aria-label="Filtros del archivo">
      <section class="arc-box"><h3>Explorar por tema</h3><div class="arc-options">${option('tema','','Todos',all.length)}${topics.map(g=>option('tema',g,g,all.filter(p=>pieceTopic(p)===g).length)).join('')}</div></section>
      <section class="arc-box${months.length<2?' arc-one':''}"><h3>Archivo por mes</h3><div class="arc-options">${months.length>1?option('mes','','Todos los meses',all.length)+months.map(m=>option('mes',m,archiveMonth(m).replace(' de ',' '),all.filter(p=>p.fecha.startsWith(m)).length)).join(''):months.map(m=>`<p class="arc-only"><span>${archiveMonth(m).replace(' de ',' ')}</span><span class="arc-n">${all.length}</span></p>`).join('')}</div></section>
      <a class="arc-latest" href="#novedades"><span>Consulta la edición actual</span><strong>Novedades</strong></a></aside>
      <div id="arc-list" class="arc-list${f.titulares?' arc-compact':''}">${html}</div></div>
    <p class="arc-foot">Los iconos son imágenes propias que indican el tema: no muestran el modelo ni el atleta de la noticia.</p></section>`;
}
function refreshArchive(){
  const root=document.querySelector('.news-archive');
  if(!root) return;
  const f=archiveFilter, {html,count}=archiveResults();
  root.querySelectorAll('[data-arc-tema]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.arcTema===f.tema)));
  root.querySelectorAll('[data-arc-mes]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.arcMes===f.mes)));
  root.querySelectorAll('[data-arc-view]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.arcView==='titulares')===f.titulares)));
  root.querySelector('#arc-count').textContent=count;
  const list=root.querySelector('#arc-list');
  list.classList.toggle('arc-compact',f.titulares);
  list.innerHTML=html;
}
document.addEventListener('input',event=>{if(event.target.id==='arc-q'){archiveFilter.q=event.target.value;refreshArchive();}});
document.addEventListener('click',event=>{
  const b=event.target.closest('.news-archive button');
  if(!b) return;
  const f=archiveFilter, d=b.dataset;
  if('arcTema' in d) f.tema=d.arcTema;
  else if('arcMes' in d) f.mes=f.mes===d.arcMes?'':d.arcMes;
  else if('arcView' in d) f.titulares=d.arcView==='titulares';
  else if('arcReset' in d){Object.assign(f,{q:'',tema:'',mes:''});const q=document.querySelector('#arc-q');q.value='';q.focus();}
  refreshArchive();
});
// ——— Podios de las World Marathon Majors (Nico, 16-12-2026) ———
// Datos en podios.js. Solo informativo: no ordena ni destaca zapatillas por victorias.
const podiumRaces=['Tokio','Boston','Londres','Sídney','Berlín','Chicago','Nueva York'];
const podiumBrands=[['adidas','adidas'],['Nike','Nike'],['ASICS','ASICS'],['On','On'],['Under Armour','Under Armour'],['PUMA','PUMA'],['HOKA','HOKA'],['Brooks','Brooks'],['Xtep','Xtep'],['Anta','Anta']];
const podiumBrand=z=>(podiumBrands.find(([k])=>z.toLowerCase().startsWith(k.toLowerCase()))||['','Otra'])[1];
const brandClass=b=>'pb-'+b.toLowerCase().replace(/[^a-z]+/g,'-');
const podiumDisclaimer='<p class="podium-note"><b>Solo informativo.</b> Sueleando no fomenta el uso de ninguna zapatilla. Los atletas de élite corren con la marca que los patrocina y a menudo con prototipos, así que una victoria habla del atleta y de su contrato, no de lo que la zapatilla hará por ti.</p>';
const podiumWins=id=>(typeof podios==='undefined'?[]:podios).filter(p=>p.p===1&&p.ficha===id);
const podiumSexLabel=x=>x==='H'?'hombres':'mujeres';
function podiumShoe(p){
  const target=p.ficha&&[...shoes,...older].find(x=>x.id===p.ficha);
  const label=escapeHtml(p.proto?p.z.replace(/\s*\(prototipo\)/i,''):p.z);
  const name=target?`<a class="text-link" href="${detailLink(target)}">${label}</a>`:label;
  return `<span class="podium-shoe"><span class="brand-dot ${brandClass(podiumBrand(p.z))}" aria-hidden="true"></span>${name}${p.proto?' <span class="tag estimate">Prototipo</span>':''}</span>`;
}
function podiumSources(p){
  return `<span class="podium-src">${p.src.map(([u,l])=>outbound(u,l)).join(' · ')}${p.nota?` · ${escapeHtml(p.nota)}`:''}</span>`;
}
function victoriesSection(s){
  const wins=podiumWins(s.id);
  if(!wins.length) return '';
  const family=[...shoes,...older].filter(x=>x.family===s.family&&x.id!==s.id).map(x=>[x,podiumWins(x.id).length]).filter(([,n])=>n);
  return `<section class="panel podium-wins" id="victorias"><h2>Victorias en las World Marathon Majors</h2>
    <p class="podium-count"><b>${wins.length}</b> ${wins.length===1?'victoria':'victorias'} con esta zapatilla entre 2024 y 2026</p>
    <ul class="refs">${wins.map(p=>`<li>${p.c} ${p.a}, ${podiumSexLabel(p.s)}: ${escapeHtml(p.atleta)}${p.t?` (${p.t})`:''}${p.nota?`. ${escapeHtml(p.nota)}`:''}.</li>`).join('')}</ul>
    ${family.length?`<p class="small">Otras versiones de la misma familia: ${family.map(([x,n])=>`<a class="text-link" href="${detailLink(x)}">${x.name}</a> (${n})`).join(' · ')}.</p>`:''}
    <p class="small">Solo cuentan las victorias con este modelo exacto y a la venta; los prototipos no suman. <a class="text-link" href="#podios">Ver todos los podios</a></p>
    ${podiumDisclaimer}</section>`;
}
function podiumShare(year){
  const rows=podios.filter(p=>p.a===year), total=rows.length;
  const counts=podiumBrands.map(([,b])=>[b,rows.filter(p=>podiumBrand(p.z)===b).length]).filter(([,n])=>n);
  return `<div class="podium-share"><p class="small"><b>${year}</b> · reparto de los ${total} puestos de podio por marca</p>
    <div class="share-bar" aria-hidden="true">${counts.map(([b,n])=>`<span class="${brandClass(b)}" style="width:${(n/total*100).toFixed(2)}%" title="${b}: ${n}"></span>`).join('')}</div>
    <ul class="share-keys">${counts.map(([b,n])=>`<li><span class="brand-dot ${brandClass(b)}" aria-hidden="true"></span>${b} ${n}</li>`).join('')}</ul></div>`;
}
function podiosPage(param){
  const sex=param==='mujeres'?'M':'H';
  const years=[...new Set(podios.map(p=>p.a))].sort((a,b)=>b-a);
  const tabs=`<nav class="segment-tabs" aria-label="Categoría"><a href="#podios" ${sex==='H'?'aria-current="page"':''}>Hombres</a><a href="#podios/mujeres" ${sex==='M'?'aria-current="page"':''}>Mujeres</a></nav>`;
  const yearBlock=y=>{
    const races=podiumRaces.filter(c=>podios.some(p=>p.a===y&&p.c===c&&p.s===sex));
    return `<section class="podium-year" id="anio-${y}"><h2>${y}</h2>
      <div class="table-scroll"><table class="podium-table"><caption class="sr-only">Podio de ${podiumSexLabel(sex)} en las Majors de ${y}</caption>
      <thead><tr><th scope="col">Carrera</th><th scope="col">1.º</th><th scope="col">2.º</th><th scope="col">3.º</th></tr></thead><tbody>
      ${races.map(c=>`<tr><th scope="row">${c}</th>${[1,2,3].map(n=>{const p=podios.find(x=>x.a===y&&x.c===c&&x.s===sex&&x.p===n);return `<td data-place="${n}.º">${p?`<span class="podium-athlete">${escapeHtml(p.atleta)}${p.t?` <small>${p.t}</small>`:''}</span>${podiumShoe(p)}${podiumSources(p)}`:'<span class="small">Sin dato verificado</span>'}</td>`;}).join('')}</tr>`).join('')}
      </tbody></table></div></section>`;
  };
  return `${pageHeading('Historia','Podios de las grandes maratones','Los tres primeros de cada World Marathon Major de 2024 a 2026 y la zapatilla con la que llegaron a la meta, cada dato con su fuente.')}
  <div class="wrap podiums">
    <p class="edition"><b>Tokio, Boston, Londres, Berlín, Chicago y Nueva York</b>, y Sídney desde 2025, cuando pasó a ser Major. Ordenado por fecha. Si pulsas un modelo, abres su ficha; los prototipos no tienen ficha.</p>
    ${tabs}
    <section class="panel podium-shares" aria-label="Reparto por marca">${years.map(podiumShare).join('')}<p class="small">Cuenta hombres y mujeres. El reparto refleja sobre todo qué marca patrocina a cada atleta.</p></section>
    ${years.map(yearBlock).join('')}
    ${podiumDisclaimer}
  </div>`;
}
const screens = {'mi-espacio':p=>window.MiEspacio?MiEspacio.html(p):'',inicio:home,novedades:news,modelos:models,fichas:allSheets,espumas:foamPage,aprende:learn,calendario:calendar,podios:podiosPage,comunidad:community,post,pieza:piece,salud:healthPiece,newsletter:newsletterPage,legal,'quien-soy':profile,diseno:design};
const embedded = new URLSearchParams(location.search).has('vista');
if(embedded) document.body.classList.add('embedded');
const fondos=new Set(['inicio','novedades','calendario','modelos','fichas','comunidad','mi-espacio','aprende','espumas']);
function render(focus=false){
  if(location.hash==='#contenido'){main.focus();return;}
  const [requested,param,anchor] = rutaPropia?[...rutaPropia.split('/').concat('').slice(0,2),location.hash.slice(1)]:(location.hash.slice(1)||'inicio').split('/');
  // Las direcciones antiguas (#ficha/...) llevan a la página propia de la ficha.
  if(!rutaPropia&&!embedded&&requested==='ficha'&&paginas.has(param)){location.replace(fichaUrl(param)+(anchor?'#'+anchor:''));return;}
  if(requested==='aprende'&&param==='metodo'){location.replace('#espumas/metodo');return;}
  const page=Object.hasOwn(routes,requested)?requested:'inicio';
  if(embedded && page==='diseno'){location.replace('#inicio');return;}
  const priorPage=main.dataset.page;
  const priorParam=main.dataset.param;
  const foamParam=page==='espumas'&&foamById(param);
  const groupParam=page==='espumas'&&groupByParam(param);
  const scrollParam=page==='aprende'||page==='legal'||page==='comunidad'||(page==='espumas'&&!foamParam&&!groupParam);
  const changed=priorPage!==page || (!scrollParam&&priorParam!==(param||'')) || (page==='espumas'&&!foamParam&&!groupParam&&(foamById(priorParam)||groupByParam(priorParam)));
  if(changed){
    const shoe=[...shoes,...older].find(s=>s.id===param);
    main.innerHTML=foamParam?foamDetail(foamParam):groupParam?foamFamilyPage(groupParam):page==='ficha'?(shoe?detail(shoe):pageHeading('Biblioteca','Ficha no encontrada','Puedes explorar los modelos disponibles en la biblioteca de Sueleando.')+'<div class="wrap"><a class="button primary" href="#modelos">Ver biblioteca</a></div>'):screens[page](param);
    // El buscador de la cabecera funciona en todas las pantallas.
    if(!main.querySelector('#sm-finder')&&window.SueleandoInicio?.finder) main.insertAdjacentHTML('beforeend',SueleandoInicio.finder(allShoes()));
    main.dataset.page=page;
    main.dataset.param=param||'';
    // Ilustración de fondo de la sección (tema-meta.css). En las familias y fichas de espuma no sale: las burbujas del dibujo no son las de ningún material.
    if(fondos.has(page)&&!foamParam&&!groupParam) document.documentElement.dataset.fondo=page; else delete document.documentElement.dataset.fondo;
    document.title=page==='inicio'?'Sueleando · Zapatillas de running, al detalle':(foamParam?foamParam.name+' · Ficha de espuma':groupParam?'Espumas · '+groupParam.label:page==='ficha'&&shoe?`${shoe.brand} ${shoe.name}: peso, drop y espuma`:page==='post'&&publishedPosts.find(p=>p.slug===param)?publishedPosts.find(p=>p.slug===param).titulo:(page==='pieza'||page==='salud')&&NS.piezas.find(p=>p.id===param)?NS.piezas.find(p=>p.id===param).titulo:routes[page])+' · Sueleando';
    if(page==='novedades') showResults();
    if(page==='calendario') showRaces();
    if(page==='mi-espacio'&&window.MiEspacio) MiEspacio.montar(main,param||'');
    if(page==='ficha'&&shoe&&window.MiEspacio&&MiEspacio.montarFicha) MiEspacio.montarFicha(main,shoe.id);
  }
  if(page==='inicio') updateArrows();
  if(page==='modelos'||page==='fichas'||page==='espumas'||page==='ficha') dropBtn.setAttribute('aria-current','page');
  else dropBtn.removeAttribute('aria-current');
  nav.querySelectorAll(':scope > a').forEach(a=>{
    const active=a.hash==='#'+(['post','pieza'].includes(page)?'comunidad':page);
    if(active) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  const destination=scrollParam?param:anchor;
  if(destination && /^[a-z-]+$/.test(destination)){
    const section=document.getElementById(destination);
    if(section){
      const fold=section.querySelector(':scope > .ficha-fold');
      if(fold) fold.open=true;
      section.setAttribute('tabindex','-1');
      if(focus)section.focus({preventScroll:true});
      section.scrollIntoView();
    }
  }else if(changed||focus){
    if(focus) main.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:'instant'});
  }
}
// ——— Menú desplegable «Modelos»: marcas y espumas en columnas (Nico, 16-12-2026) ———
const dropBtn=document.querySelector('.nav-drop-btn');
const mega=document.querySelector('#nav-modelos');
function megaMenu(){
  const col=(title,links,extra='')=>`<div class="mega-col"><p class="mega-title">${title}</p><ul>${links.map(([href,label])=>`<li><a href="${href}">${label}</a></li>`).join('')}</ul>${extra}</div>`;
  return `<div class="wrap mega-inner">
    ${col('Biblioteca',[['#modelos','Todos los modelos'],[paginas.size?'zapatillas/':'#fichas','Todas las fichas'],['#podios','Podios de las Majors'],['#espumas/metodo','Cómo estimamos los km']])}
    ${col('Marcas',brands.map(b=>[brandLink(b),b]))}
    ${col('Espumas',[...foamsByGroup().map(g=>[groupLink(g.id),`${g.label} <small>${g.items.length}</small>`]),['#espumas','Todas las espumas']])}
  </div>`;
}
mega.innerHTML=megaMenu();
function setMega(open){
  dropBtn.setAttribute('aria-expanded',String(open));
  mega.hidden=!open;
}
dropBtn.addEventListener('click',()=>setMega(mega.hidden));
document.addEventListener('click',event=>{if(!mega.hidden&&!event.target.closest('.nav-drop')) setMega(false);});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!mega.hidden){setMega(false);dropBtn.focus();}});
function closeMenu(){
  setMega(false);
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
}
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
nav.addEventListener('click',event=>{if(event.target.closest('a')) closeMenu();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
window.addEventListener('hashchange',()=>{closeMenu();render(true);});
main.addEventListener('change',event=>{
  if(event.target.matches('[data-model-switch]')){location.href=fichaUrl(event.target.value);return;}
  if(event.target.id==='brand-filter'){state.brand=event.target.value;showResults();}
  if(event.target.id==='race-region'){state.region=event.target.value;showRaces();}
});
// Flechas de «Explora Sueleando»: deslizan una tarjeta cada vez (Nico, 16-12-2026: sin barra de desplazamiento).
function updateArrows(){
  const track=document.querySelector('#front-moments-tiles');
  if(!track) return;
  const max=track.scrollWidth-track.clientWidth-2;
  document.querySelector('.slide-arrow.prev').hidden=track.scrollLeft<=2;
  document.querySelector('.slide-arrow.next').hidden=track.scrollLeft>=max;
}
main.addEventListener('scroll',event=>{if(event.target.id==='front-moments-tiles') updateArrows();},true);
window.addEventListener('resize',updateArrows);
main.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(!button)return;
  if(button.dataset.slide){
    const track=document.querySelector('#front-moments-tiles');
    const card=track.querySelector('.front-moment');
    const step=card.getBoundingClientRect().width+parseFloat(getComputedStyle(track).columnGap||0);
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({left:Number(button.dataset.slide)*step,behavior:reduce?'auto':'smooth'});
    return;
  }
  if(button.dataset.photo){
    const fig=button.closest('.shoe-photo'), n=button.dataset.photo, dir=fig.dataset.photoDir, img=fig.querySelector('.shoe-photo-main img');
    img.removeAttribute('width');img.removeAttribute('height');
    img.srcset=`${dir}${n}-480.webp 480w, ${dir}${n}-1200.webp 1200w`;img.src=`${dir}${n}-1200.webp`;
    img.alt=`${fig.dataset.photoName}, foto ${n} de ${fig.dataset.photoTotal}`;
    fig.querySelectorAll('[data-photo]').forEach(b=>b.setAttribute('aria-current',String(b===button)));
    return;
  }
  if(button.dataset.loadVideo){
    const id=encodeURIComponent(button.dataset.loadVideo);
    button.parentElement.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1" title="Vídeo de Sueleando" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    return;
  }
  if(button.hasAttribute('data-preview-race')){
    featuredRace=Number(button.dataset.previewRace);
    document.querySelector('#front-race-highlight').innerHTML=raceHighlight();
    main.querySelector(`[data-preview-race="${featuredRace}"]`).focus({preventScroll:true});
    return;
  }
  if(button.classList.contains('nl-toggle')){
    const open=button.closest('.side-nl').classList.toggle('open');
    button.setAttribute('aria-expanded',String(open));
    if(open) document.querySelector('#side-nl-email').focus();
    return;
  }
  if(button.classList.contains('finder-toggle')){
    const open=document.querySelector('.finder').classList.toggle('open');
    button.setAttribute('aria-expanded',String(open));
    if(open) document.querySelector('#finder-q').focus();
    return;
  }
  if(button.id==='finder-clear'){
    finder.q='';document.querySelector('#finder-q').value='';
    const target=document.querySelector('#home-main');target.innerHTML=homeFeed();target.focus({preventScroll:true});
    return;
  }
  if(button.dataset.segment!==undefined||button.id==='reset-filter'){
    state.segment=button.dataset.segment||'all';
    if(button.id==='reset-filter'){state.brand='all';document.querySelector('#brand-filter').value='all';}
    main.querySelectorAll('[data-segment]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.segment===state.segment)));
    showResults();
  }
  if(button.dataset.month!==undefined){
    state.month=button.dataset.month;
    main.querySelectorAll('[data-month]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.month===state.month)));
    showRaces();
  }
  if(button.hasAttribute('data-plan-only')){
    state.plan=!state.plan;button.setAttribute('aria-pressed',String(state.plan));showRaces();
  }
  if(button.dataset.planRace){
    const id=button.dataset.planRace;plan.has(id)?plan.delete(id):plan.add(id);savePlan();
    showRaces();main.querySelector(`[data-plan-race="${CSS.escape(id)}"]`)?.focus();
  }
  if(button.dataset.dist!==undefined){
    state.dist=button.dataset.dist;
    main.querySelectorAll('[data-dist]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.dist===state.dist)));
    showRaces();
  }
  if(button.dataset.view || button.dataset.size){
    const type=button.dataset.view?'view':'size';
    main.querySelectorAll('[data-'+type+']').forEach(x=>x.setAttribute('aria-pressed',String(x===button)));
    const width=main.querySelector('[data-size][aria-pressed=true]').dataset.size;
    const active=main.querySelector('[data-view][aria-pressed=true]');
    const frame=document.querySelector('#device-view');
    frame.width=width;
    frame.title='Sueleando · '+active.textContent+' · '+(width==='390'?'Móvil':'Escritorio');
    if(type==='view') frame.src='?vista=1#'+active.dataset.view;
  }
});
main.addEventListener('submit',event=>{
  if(event.target.classList.contains('nl-form')){
    event.preventDefault();
    event.target.querySelector('.nl-status').textContent='Esqueleto de diseño: el alta todavía no está conectada. Se conectará con la plataforma de newsletter.';
    return;
  }
  if(event.target.id!=='finder-form')return;
  event.preventDefault();
  runFinder().focus({preventScroll:true});
  closeFinder();
  document.querySelector('#home-main').scrollIntoView({block:'start'});
});
main.addEventListener('input',event=>{
  if(event.target.id==='finder-q'&&event.target.value.trim().length>=2) runFinder();
});
function closeFinder(){
  const toggle=document.querySelector('.finder-toggle');
  if(toggle){toggle.setAttribute('aria-expanded','false');document.querySelector('.finder').classList.remove('open');}
}
render();
})();
