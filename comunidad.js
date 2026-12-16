// Contenido de muestra de la Comunidad, la newsletter y las páginas legales.
// Es un esqueleto de diseño: los vídeos aún no existen y los comentarios son ejemplos.
// Cuando un vídeo esté en YouTube, pon su identificador en "youtube" (lo que va tras "v=" en el enlace).
const comunidad = {
  estado: 'Vídeos pendientes de grabar · alta y comentarios sin conectar',
  newsletter: {
    nombre: 'La Suela del Lunes',
    envio: 'Cada lunes a las 14:00 (España) · 10:00 Buenos Aires · 7:00 Ciudad de México',
    // Orden de cada edición (lo arma newsletter.js con los datos de la web; aquí solo se describe).
    bloques: [
      ['01 · Fichas de la semana', 'Las zapatillas de la última actualización, con su espuma y su vida útil orientativa. Sin ranking.'],
      ['02 · Esta semana en Novedades', 'Semana A: espuma nueva y cambio de versión. Semana B: récord con zapatilla y normativa.'],
      ['03 · Próximas carreras', 'Tres carreras de España con su enlace oficial de inscripción.'],
      ['04 · Historia o Estudio científico', 'Cada dos semanas. El estudio va aislado y se lee en Salud, sin zapatillas ni tiendas.'],
      ['05 · Pregunta de la Comunidad', 'El tema que abrimos para comentar.']
    ]
  },
  // Lo que sale en la portada cada semana: cambia los "slug" por los de la lista de posts.
  // Pon ejemplo: false cuando el contenido ya sea real.
  semana: {publicacion: 'kilometros-por-espuma', video: 'espumas-eva-tpu-peba', ejemplo: true},
  pregunta: {
    texto: '¿Cuántos kilómetros llevan tus zapatillas de diario y qué notas que ha cambiado?',
    post: 'espumas-eva-tpu-peba'
  },
  // Lista de vídeos en el orden propuesto. "estado": guion | grabado | publicado.
  posts: [
    {slug:'que-es-sueleando', n:1, seccion:'Presentación', titulo:'Qué es Sueleando y por qué un kinesiólogo habla de zapatillas', resumen:'Cómo se construye cada ficha, qué datos son de terceros, cuáles estimamos y por qué no elegimos zapatilla por ti.', enlaces:[['Metodología','#espumas/metodo'],['Biblioteca de modelos','#modelos']], minutos:6, estado:'guion', youtube:''},
    {slug:'partes-de-la-zapatilla', n:2, seccion:'Partes de la zapatilla', titulo:'Las 6 partes que importan: suela, mediasuela, drop, horma, contrafuerte y corte', resumen:'Un recorrido por la zapatilla de fuera adentro, con lo que cada pieza cambia al correr.', enlaces:[['Partes de la zapatilla','#aprende']], minutos:9, estado:'guion', youtube:''},
    {slug:'espumas-eva-tpu-peba', n:3, seccion:'Espumas', titulo:'EVA, TPU y PEBA explicadas sin marketing', resumen:'Qué es cada familia de espuma, cómo se siente y por qué no todas duran lo mismo.', enlaces:[['Biblioteca de espumas','#espumas'],['Ficha de la Pegasus 42','#ficha/nike-pegasus-42']], minutos:8, estado:'guion', youtube:'', destacado:true},
    {slug:'kilometros-por-espuma', n:4, seccion:'Espumas y kilómetros', titulo:'Cuántos kilómetros dura tu zapatilla según su espuma', resumen:'El método de Sueleando: rango de la familia de espuma por el grosor de la suela.', enlaces:[['Biblioteca de espumas','#espumas']], minutos:7, estado:'guion', youtube:''},
    {slug:'drop-y-amortiguacion', n:5, seccion:'Partes de la zapatilla', titulo:'Drop y amortiguación: qué cambia en tu pisada', resumen:'Qué mide el drop, qué no te dice y cómo leerlo junto a la altura de la mediasuela.', enlaces:[['Programa de biomecánica','biomecanica.html']], minutos:8, estado:'guion', youtube:''},
    {slug:'pronacion-mito', n:6, seccion:'Mitos', titulo:'Por qué en Sueleando no clasificamos zapatillas por tu pronación', resumen:'Lo que dice la investigación y qué conviene mirar en su lugar.', enlaces:[['Programa de pronación','pronacion.html']], minutos:9, estado:'guion', youtube:''},
    {slug:'saga-por-dentro', n:7, seccion:'Historial de modelos', titulo:'Una saga por dentro: qué cambió de versión en versión', resumen:'La línea de tiempo de una familia, desde su versión original hasta hoy.', enlaces:[['Biblioteca de modelos','#modelos']], minutos:10, estado:'guion', youtube:''},
    {slug:'como-leer-una-ficha', n:8, seccion:'Novedades', titulo:'Cómo leer una ficha de Sueleando', resumen:'Laboratorio, materiales, contraste de fuentes y vida útil: qué significa cada bloque.', enlaces:[['Novedades','#novedades']], minutos:7, estado:'guion', youtube:''},
    {slug:'novedad-de-la-semana', n:9, seccion:'Novedades', titulo:'La novedad de la semana, analizada', resumen:'Formato fijo de cada lunes: la zapatilla nueva, sus características y con qué necesidades encaja.', enlaces:[['Novedades','#novedades']], minutos:8, estado:'guion', youtube:''},
    {slug:'zapatilla-para-tu-carrera', n:10, seccion:'Calendario', titulo:'10K, media o maratón: qué características mirar para tu próxima carrera', resumen:'Peso, rigidez, espuma y vida útil según la distancia y tu ritmo.', enlaces:[['Calendario de carreras','#calendario']], minutos:9, estado:'guion', youtube:''}
  ],
  // Guion de ejemplo del post destacado, para ver cómo queda un post completo.
  cuerpo: {
    'espumas-eva-tpu-peba': [
      ['Tres familias, tres sensaciones', 'La EVA es la espuma clásica: estable, barata y algo más firme con el uso. El TPU expandido rebota más y aguanta mejor el paso de los kilómetros, a cambio de pesar más. El PEBA es la más ligera y la que más energía devuelve, y también la que antes pierde ese rebote.'],
      ['Qué cambia en la duración', 'Cada familia tiene un rango orientativo de kilómetros. En las fichas lo combinamos con el grosor de la suela: más goma, más vida útil.'],
      ['Qué mirar en la ficha', 'Busca la espuma en el bloque Materiales y la vida útil en su barra. Si la marca no nombra el compuesto, la ficha lo indica en vez de inventarlo.']
    ]
  },
  comentarios: [
    {autor:'Laura · Valencia', texto:'Llevo 600 km con unas de PEBA y noto el antepié más plano. ¿Es normal?', hace:'hace 2 h', respuesta:{texto:'Encaja con lo que se espera de esa espuma: en PEBA el rebote baja antes que en EVA o TPU. Mira la vida útil orientativa de su ficha y compara con tus sensaciones en tu salida de siempre.', hace:'hace 1 h'}},
    {autor:'Martín · Córdoba (AR)', texto:'¿El TPU de una marca es igual que el de otra?', hace:'hace 5 h'}
  ]
};
