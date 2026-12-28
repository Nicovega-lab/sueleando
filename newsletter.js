// Arma cada edición de la newsletter (La Suela del Lunes) con los datos que ya tiene la web.
// La usan la página #newsletter (vista previa) y scripts/newsletter-email.mjs (correo para Ghost).
// No hay que tocar nada aquí cada semana: las fichas salen de data.js y fichas-auto.js,
// las secciones de novedades-secciones.js, las carreras de carreras.js y la pregunta de comunidad.js.
//
// Orden fijo de los bloques («dorsales»):
//   01 Fichas de la semana · 02 Sección rotativa (semana A o B) · 03 Próximas carreras
//   04 Historia o Estudio científico (el estudio va aislado y enlaza a Salud) · 05 Pregunta de la Comunidad
// El estudio nunca va pegado a las fichas: lo separan la sección rotativa y el calendario.
function edicionNewsletter(lunes){
  const NS = typeof novedadesSecciones!=='undefined'?novedadesSecciones:{piezas:[],tipos:{}};
  const cal = (typeof calendario!=='undefined'&&calendario.carreras)||[];
  const com = typeof comunidad!=='undefined'?comunidad:{pregunta:{},newsletter:{}};
  const day = iso => {const [y,m,d]=iso.split('-').map(Number);return new Date(Date.UTC(y,m-1,d));};
  const iso = d => d.toISOString().slice(0,10);
  const mondayOf = s => {const d=day(s);d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);return iso(d);};
  const tanda = NS.semanaA?(((Math.round((day(lunes)-day(NS.semanaA))/864e5/7)%2)+2)%2===0?'A':'B'):'A';
  const visible = NS.piezas.filter(p=>NS.tipos[p.tipo]&&(NS.mostrarBorradores||!p.borrador));
  const order = Object.keys(NS.tipos);
  const piece = p => ({id:p.id, tipo:NS.tipos[p.tipo].nombre, salud:!!NS.tipos[p.tipo].salud, titulo:p.titulo, entradilla:p.entradilla, fecha:p.fecha, borrador:!!p.borrador, enlace:(NS.tipos[p.tipo].salud?'#salud/':'#pieza/')+p.id});
  // 01 · Las fichas de la última actualización del generador, por marca (orden neutro).
  const last = shoes.reduce((d,s)=>s.auto&&s.auto>d?s.auto:d,'');
  const fichas = shoes.filter(s=>last&&s.auto===last).sort((a,b)=>a.brand.localeCompare(b.brand,'es')||a.name.localeCompare(b.name,'es'))
    .map(s=>({id:s.id, marca:s.brand, nombre:s.name, estilo:segmentNames[s.segment], espuma:s.foam, km:s.km||null, enlace:'#ficha/'+s.id}));
  // 02 · Las noticias de esa semana, salvo las de jueves; primero las de carreras (tanda A: espuma nueva y cambio de versión; tanda B: récord y normativa).
  const rotativo = visible.filter(p=>NS.tipos[p.tipo].dia!=='jueves'&&mondayOf(p.fecha)===lunes).sort((a,b)=>(NS.tipos[b.tipo].prioridad?1:0)-(NS.tipos[a.tipo].prioridad?1:0)||order.indexOf(a.tipo)-order.indexOf(b.tipo)).map(piece);
  // 03 · Las tres próximas carreras con fecha confirmada desde el lunes del envío.
  const carreras = cal.filter(r=>r.fecha&&r.fecha>=lunes).sort((a,b)=>a.fecha.localeCompare(b.fecha)).slice(0,3)
    .map(r=>({nombre:r.nombre, ciudad:r.ciudad, comunidad:r.comunidad, fecha:r.fecha, distancias:r.distancias_km, inscripcion:r.inscripcion_url||r.web_oficial||null, afiliado:!!r.afiliado}));
  // 04 · La última pieza de jueves ya publicada antes del envío (Historia o Estudio científico).
  const jueves = visible.filter(p=>NS.tipos[p.tipo].dia==='jueves'&&p.fecha<lunes).sort((a,b)=>b.fecha.localeCompare(a.fecha))[0];
  return {
    lunes, tanda, nombre:(com.newsletter&&com.newsletter.nombre)||'Newsletter',
    tandaNombre: tanda==='A'?'Espuma nueva y cambio de versión':'Récord con zapatilla y normativa',
    fichas, fichasFecha:last, rotativo, carreras, quincenal:jueves?piece(jueves):null,
    pregunta:(com.pregunta&&com.pregunta.texto)||''
  };
}
// El lunes del próximo envío, en hora de Madrid (si hoy es lunes, hoy).
function proximoLunesNewsletter(){
  const t=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Madrid'}).format(new Date());
  const d=new Date(t+'T00:00:00Z');
  d.setUTCDate(d.getUTCDate()+(8-d.getUTCDay())%7);
  return d.toISOString().slice(0,10);
}
