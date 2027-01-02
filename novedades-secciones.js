// Noticias (Nico, 28-12-2026): todo lo nuevo que no es una ficha de zapatilla.
// Hasta el 28-12-2026 se llamaban «secciones rotativas de Novedades».
//
// Cada lunes: las fichas nuevas del generador (eso sigue en data.js y fichas-auto.js).
// Además, cada semana toca una de las dos tandas:
//   · Semana A: «Espuma nueva» y «Cambio de versión».
//   · Semana B: «Récord con zapatilla» y «Normativa».
// Cada jueves, alternando: «Historia» (semanas A) y «Estudio científico» (semanas B).
// El estudio va en una página de salud (#salud/...), sin modelos presentados como solución y sin tiendas.
//
// Las de la semana salen en Inicio y en Novedades. Cuando se publican las de otra semana, las
// anteriores quedan solas en Comunidad → Archivo de Noticias, sin tocar nada, con su hilo de comentarios (se conectará cuando exista la Comunidad).
//
// Cómo añadir una noticia: copia una de la lista, cambia el id (sin espacios ni tildes), la fecha
// (día en que sale, AAAA-MM-DD) y los textos. Mientras «borrador» sea true, sale con la etiqueta
// «Borrador». Para que no se vea ningún borrador en la web, cambia mostrarBorradores a false.
// Si trata de algo que ya salió en otra noticia, enlázala en «enlaces» con '#pieza/<id>' ('#salud/<id>' si es
// un estudio): la web la enseña en «Noticias relacionadas», con su título y su fecha, y solo si ya está publicada.
// Textos propios: de cada fuente solo se toman datos sueltos, y cada dato lleva su fuente.
const novedadesSecciones = {
  mostrarBorradores: true,
  // Lunes de una semana A. Las semanas se alternan desde aquí: A, B, A, B...
  semanaA: '2026-12-14',
  // Los tipos sin tanda ni día pueden salir cualquier semana. «prioridad» los pone los primeros.
  // «grupo»: tema del archivo de Comunidad (un tema sin noticias no sale). «dibujo»: icono de ese tema, en media/archivo/.
  // Entrenamiento usa una ilustración de la web hasta tener su propio icono.
  tipos: {
    carrera:   {nombre:'Carreras', prioridad:true, grupo:'Carreras', dibujo:'carreras'},
    espuma:    {nombre:'Espuma nueva',         tanda:'A', dia:'lunes', grupo:'Calzado', dibujo:'calzado'},
    version:   {nombre:'Cambio de versión',    tanda:'A', dia:'lunes', grupo:'Calzado', dibujo:'calzado'},
    record:    {nombre:'Récord con zapatilla', tanda:'B', dia:'lunes', grupo:'Carreras', dibujo:'carreras'},
    normativa: {nombre:'Normativa',            tanda:'B', dia:'lunes', grupo:'Normativa', dibujo:'normativa'},
    historia:  {nombre:'Historia',             tanda:'A', dia:'jueves', grupo:'Historia', dibujo:'historia'},
    estudio:   {nombre:'Estudio científico',   tanda:'B', dia:'jueves', salud:true, grupo:'Ciencia', dibujo:'ciencia'},
    pista:     {nombre:'Pistas', grupo:'Historia', dibujo:'historia'},
    corredor:  {nombre:'Corredores', grupo:'Historia', dibujo:'historia'},
    marca:     {nombre:'Marcas', grupo:'Historia', dibujo:'historia'},
    modelo:    {nombre:'Modelos', grupo:'Calzado', dibujo:'calzado'},
    entreno:   {nombre:'Entrenamiento', grupo:'Entrenamiento', dibujo:'mi-espacio'}
  },
  piezas: [
    {
      id:'infinion-cambia-de-material', tipo:'espuma', fecha:'2026-12-14', borrador:false,
      titulo:'Infinion cambia de material: la Rebel Run v6 la estrena en TPU alifático',
      entradilla:'New Balance mantiene el nombre Infinion, pero en la Rebel Run v6 las fuentes la describen como TPU alifático (A-TPU), no como el TPEE que lleva la 1080 v15. Llega en febrero de 2027.',
      datos:[
        ['Espuma','Infinion A-TPU (la segunda fórmula de Infinion)','New Balance · RunRepeat'],
        ['Familia de material','TPU alifático (A-TPU)','GearJunkie la llama ATPU; RoadTrailRun, «probablemente ATPU»'],
        ['Primera zapatilla','New Balance Rebel Run v6','GearJunkie · RoadTrailRun'],
        ['Llegada','4 de febrero de 2027','GearJunkie (RoadTrailRun: febrero de 2027)'],
        ['Peso anunciado','185–225 g: las fuentes no coinciden','RoadTrailRun: 185 g (US 9) · Runnea: 225 g (US 9,5)'],
        ['Altura talón / antepié','35 / 29 mm · drop 6 mm, como la v5','RoadTrailRun'],
        ['Vida útil orientativa','500–800 km','Rango de la familia A-TPU en la biblioteca, todavía sin factor de suela']
      ],
      cuerpo:[
        ['El mismo nombre, otra química','En la biblioteca, Infinion figura como TPEE porque así la clasifica RunRepeat en la 1080 v15. Para la Rebel Run v6, en cambio, las dos fuentes que la describen hablan de TPU alifático. RunRepeat ya la había visto en la SuperComp Elite v6. No es un caso aislado: adidas hizo lo mismo con Lightstrike Pro. Por eso en la biblioteca hay dos fichas, Infinion TPEE e Infinion A-TPU, y la Rebel Run v6 está en la segunda, dentro del TPU alifático.'],
        ['Qué cambia frente a la Rebel v5','La v5 usaba FuelCell, una mezcla de PEBA y EVA. RoadTrailRun pesó la v6 en 180 g en la talla US 8,5, frente a los 212 g que le había dado a la v5 en esa misma talla. Las alturas se mantienen, y el mediopié se estrecha de 90 a 75 mm según sus mediciones de la plataforma.'],
        ['Qué falta por saber','No hay mediciones de laboratorio de dureza ni de retorno de energía. Tampoco sabemos el grosor de la goma, así que los kilómetros solo muestran el rango de la familia. De momento tiene una ficha de avance con los datos anunciados. Cuando RunRepeat la mida, la estimación tendrá en cuenta la suela.']
      ],
      enlaces:[['Ficha del material: TPU alifático','#espumas/familia-tpu-alifatico'],['Ficha de la espuma Infinion A-TPU','#espumas/infinion-atpu'],['Ficha de avance de la Rebel Run v6','#ficha/new-balance-rebel-run-v6'],['Ficha de la Rebel v5','#ficha/new-balance-fuel-cell-rebel-v-5'],['Cómo estimamos los km','#espumas/metodo']],
      fuentes:[
        ['https://gearjunkie.com/footwear/running-footwear/15-most-exciting-2027-shoes-the-running-event','GearJunkie · 15 zapatillas de 2027 (15-12-2026)'],
        ['https://www.roadtrailrun.com/2026/12/new-balance-rebel-run-v6-multi-tester.html','RoadTrailRun · Rebel Run v6 (diciembre de 2026)'],
        ['https://www.runnea.com/zapatillas-running/new-balance/rebel-run-v6/1078335/','Runnea · Rebel Run v6']
      ],
      pregunta:'¿Te fías más de una espuma por su nombre o por su material? ¿Has notado cambios entre versiones con el mismo nombre?'
    },
    {
      id:'pegasus-41-a-42', tipo:'version', fecha:'2026-12-14', borrador:false,
      titulo:'Pegasus 41 → 42: la cámara de aire vuelve a ocupar toda la planta',
      entradilla:'Nike mantiene la espuma ReactX y cambia las dos unidades Air Zoom de la 41 por una sola cámara de longitud completa. La tabla sale de las mediciones de la biblioteca.',
      comparar:['nike-pegasus-41','nike-pegasus-42'],
      cuerpo:[
        ['Qué se mantiene','La espuma sigue siendo ReactX y el drop que anuncia la marca sigue en 10 mm. Tampoco cambia el uso: es la zapatilla de diario de Nike para sumar kilómetros en asfalto.'],
        ['Qué cambia','El cambio de fondo está en el aire: dos cápsulas separadas en la 41 y una cámara de punta a talón en la 42. Las cifras de la tabla indican cómo se nota eso en peso y alturas.'],
        ['Cómo leer la tabla','Los datos son de laboratorio (RunRepeat) para las dos versiones, así que la comparación es directa. Cada versión se midió en una sola unidad, así que conviene no dar mucho peso a diferencias de pocos gramos o de un milímetro.']
      ],
      enlaces:[['Ficha de la Pegasus 42','#ficha/nike-pegasus-42'],['Línea de tiempo de la Pegasus','#modelos/nike-pegasus-42']],
      fuentes:[
        ['https://runrepeat.com/nike-pegasus-42','RunRepeat · Pegasus 42 (laboratorio)'],
        ['https://runrepeat.com/nike-pegasus-41','RunRepeat · Pegasus 41 (laboratorio)']
      ],
      pregunta:'Si has corrido con las dos, ¿qué diferencia notaste primero?'
    },
    {
      id:'historia-pegasus', tipo:'historia', fecha:'2026-12-17', borrador:false,
      titulo:'Pegasus: de un nombre sacado de un bol en 1982 a la versión 42',
      entradilla:'La zapatilla de diario más popular de Nike, según la propia marca, nació en cuatro meses, con un nombre elegido entre papelitos y un objetivo claro: costar la mitad que su rival.',
      cuerpo:[
        ['Un proyecto de cuatro meses','A principios de los 80, un equipo de Nike en Exeter (New Hampshire), dentro de un proyecto que dirigía Mark Parker, preparó una zapatilla de entrenamiento llamada provisionalmente Air Wedge Trainer. Bill Peterson diseñó la suela y Bruce Kilgore también participó. Según Nike, la terminaron en unos cuatro meses.'],
        ['Aire solo en el talón','La idea era llevar la cámara de aire a una zapatilla de diario sin disparar el coste. En vez de una cámara de toda la planta, como la de la Tailwind, usaron una unidad de aire más pequeña en el talón, envuelta en poliuretano, sobre espuma EVA y una suela waffle.'],
        ['El nombre, de un bol','Los empleados propusieron nombres en papelitos y varios escribieron «Pegasus», entre ellos el propio Parker. Encajaba con otros nombres mitológicos de la marca, como Odyssey o Valkyrie. Nike aclara que la explicación del caballo alado que vuela no es el origen real.'],
        ['Un arranque a lo grande','Se estrenó con pocas unidades en el maratón de Nueva York de 1982 y llegó a las tiendas a principios de 1983. Nike vendió más de 35.000 pares hasta diciembre de 1982 y unos 2,5 millones hasta 1985.'],
        ['Lo que muestra la biblioteca','En Sueleando seguimos la saga desde la 36 (2019), que llevaba una cámara Zoom Air de longitud completa. La 37 pasó a espuma React, la 39 añadió una segunda unidad en el talón y la 41 estrenó ReactX. La 42 recupera la cámara de punta a talón: cuarenta años después, el aire sigue siendo el hilo de la familia.']
      ],
      enlaces:[['Línea de tiempo de la Pegasus','#modelos/nike-pegasus-42'],['La versión original, en la ficha','#ficha/nike-pegasus-42/original'],['Qué cambió de la Pegasus 41 a la 42','#pieza/pegasus-41-a-42']],
      fuentes:[
        ['https://about.nike.com/en/magazine/how-nike-created-the-pegasus-running-shoe','Nike · Cómo nació la Pegasus'],
        ['https://www.solereview.com/nike-air-zoom-pegasus-36-review/','Solereview · Pegasus 36']
      ],
      pregunta:'¿Cuál fue tu primera Pegasus? ¿Qué versión recuerdas mejor?'
    },
    {
      id:'sawe-sub-2-londres', tipo:'record', fecha:'2026-12-21', borrador:false,
      titulo:'El récord del año: Sawe baja de dos horas en maratón y qué zapatilla llevaba',
      entradilla:'Sabastian Sawe ganó el maratón de Londres en 1:59:30, el primer maratón por debajo de dos horas reconocido como récord del mundo. Él, Kejelcha y Assefa corrieron con el mismo modelo de adidas.',
      datos:[
        ['Marca','1:59:30 · récord del mundo de maratón','World Athletics (ratificado el 23-7-2026)'],
        ['Carrera','Maratón de Londres, 26 de abril de 2026','World Athletics'],
        ['Récord anterior','2:00:35 · Kelvin Kiptum, Chicago, 8-10-2023','World Athletics'],
        ['Segundo','Yomif Kejelcha, 1:59:41','Wikipedia · Maratón de Londres 2026'],
        ['Récord femenino (carrera solo de mujeres)','2:15:41 · Tigst Assefa (mejora su 2:15:50 de 2025)','World Athletics'],
        ['Zapatilla','adidas Adizero Adios Pro Evo 3','Fast Company'],
        ['Peso','Unos 97 g','Fast Company (dato de la marca)'],
        ['Mediasuela','Espuma Lightstrike Pro Evo y refuerzo de carbono Energyrim','Fast Company (dato de la marca)']
      ],
      cuerpo:[
        ['Qué pasó','Sawe rebajó en 65 segundos la marca que tenía Kelvin Kiptum desde 2023. Kejelcha también bajó de dos horas al terminar segundo. En la carrera femenina, Tigst Assefa mejoró en nueve segundos su propio récord en carrera solo de mujeres.'],
        ['La zapatilla, en datos','La Adios Pro Evo 3 es una zapatilla de competición de serie corta. Según la información que recoge Fast Company, pesa unos 97 g y usa una espuma nueva, Lightstrike Pro Evo, que según adidas pesa la mitad que la de la Evo 2. En vez de una placa convencional lleva Energyrim, un refuerzo de carbono.'],
        ['Lo que no dicen los datos','Un récord junta entrenamiento, ritmo de las liebres, recorrido y clima. Ningún dato permite separar cuánto pone la zapatilla, así que aquí solo contamos qué llevaban. Esta zapatilla todavía no tiene ficha en la biblioteca porque no tiene mediciones de laboratorio.']
      ],
      enlaces:[['Reglas de calzado en vigor','#pieza/reglas-calzado-abril-2026'],['Espuma Lightstrike Pro','#espumas/lightstrike-pro']],
      fuentes:[
        ['https://worldathletics.org/news/press-releases/ratified-world-records-sawe-ehammer-charlton-mcrae-yan-duplantis-assefa','World Athletics · Récords ratificados (23-7-2026)'],
        ['https://en.wikipedia.org/wiki/2026_London_Marathon','Wikipedia · Maratón de Londres 2026'],
        ['https://www.fastcompany.com/91532842/adidas-shoe-sneaker-london-marathon-world-record-breaking-runners-adizero-adios-pro-evo-3-sabastian-sawe-yomif-kejelcha-tigist-assefa','Fast Company · La zapatilla de los récords de Londres']
      ],
      pregunta:'¿Crees que veremos un récord femenino por debajo de 2:09 en los próximos años?'
    },
    {
      id:'reglas-calzado-abril-2026', tipo:'normativa', fecha:'2026-12-21', borrador:false,
      titulo:'Qué zapatillas se pueden usar en competición desde abril de 2026',
      entradilla:'World Athletics cambió su reglamento de calzado el 20 de abril de 2026: ahora la zapatilla tiene que estar en su lista de modelos aprobados. Los límites de altura no cambian.',
      datos:[
        ['En vigor desde','20 de abril de 2026 (seis días antes del récord de Sawe)','Athletics Illustrated'],
        ['Requisito nuevo','Estar en la lista de calzado aprobado y tener un número de modelo identificable','Athletics Illustrated'],
        ['Altura máxima en ruta','40 mm de suela','Runnea UK'],
        ['Altura máxima en pista','20 mm (zapatillas de clavos)','Runnea UK'],
        ['Placas','Una sola placa rígida, sin superponer otra','Runnea UK'],
        ['Prototipos','Permitidos si World Athletics los aprueba, salvo en Juegos Olímpicos y en las World Athletics Series','Athletics Illustrated'],
        ['Lanzamientos','Peso, disco y martillo quedan fuera del reglamento de calzado (Consejo de marzo de 2026)','Athletics Illustrated']
      ],
      cuerpo:[
        ['Qué cambia','La norma de 2020 pedía que una zapatilla llevara un tiempo a la venta antes de usarse en competición. Ahora lo que cuenta es la aprobación: el modelo tiene que estar en la lista oficial y cumplir las especificaciones técnicas.'],
        ['Qué no cambia','Los límites de altura siguen como estaban: 40 mm en ruta y 20 mm en pista. Tampoco cambia la regla de una sola placa.'],
        ['Y en tu carrera popular','Estas reglas se aplican en las competiciones que siguen el reglamento de World Athletics. Si quieres saber si tu carrera revisa el calzado, consulta su reglamento. La altura que dan las fichas de Sueleando es la medición de RunRepeat, que no es la oficial, así que no sirve para saber si una zapatilla está permitida.']
      ],
      enlaces:[['El récord de Sawe','#pieza/sawe-sub-2-londres']],
      fuentes:[
        ['https://athleticsillustrated.com/world-athletics-supershoe-rules-may-not-be-what-you-think-they-are/','Athletics Illustrated · Las reglas de las supershoes (21-7-2026)'],
        ['https://athleticsillustrated.com/world-athletics-240th-council-awards-the-next-two-world-indoor-championships-announces-rule-changes/','Athletics Illustrated · 240.º Consejo de World Athletics (20-3-2026)'],
        ['https://www.runnea.co.uk/articles/running-news/speed-cushioning-controversy-illegal-running-18898/','Runnea UK · Zapatillas ilegales en 2026']
      ],
      pregunta:'¿Tu carrera revisa el calzado? ¿Te han pedido alguna vez ver tus zapatillas?'
    },
    {
      id:'alternar-zapatillas-estudio', tipo:'estudio', fecha:'2026-12-24', borrador:false,
      titulo:'Alternar varias zapatillas y lesiones: lo que encontró un estudio con 264 corredores',
      entradilla:'Un grupo de Luxemburgo siguió durante 22 semanas a corredores populares. Quienes alternaban más de un par tuvieron menos lesiones, pero el estudio no demuestra que alternar sea la causa.',
      datos:[
        ['Estudio','Malisoux et al., Scandinavian Journal of Medicine & Science in Sports, 2015','PubMed'],
        ['Participantes','264 corredores populares durante 22 semanas','PubMed'],
        ['Lesión','Dolor en las piernas o la zona lumbar que impide correr al menos un día','PubMed'],
        ['Se lesionaron','87 corredores (uno de cada tres)','PubMed'],
        ['Más de un par a la vez','Riesgo alrededor de un 39 % menor (HR 0,61; IC 95 % 0,39–0,97)','PubMed'],
        ['Lesión previa','Riesgo 1,7 veces mayor (HR 1,72)','PubMed']
      ],
      cuerpo:[
        ['Qué se estudió','Los corredores apuntaban en una web cada sesión, los otros deportes que hacían y cualquier molestia. Con eso, los investigadores compararon quién se lesionaba y quién no, teniendo en cuenta varios factores a la vez.'],
        ['Qué encontraron','Usar más de un par en la misma temporada se asoció a menos lesiones. También hacer otros deportes. Haber tenido una lesión antes fue el factor que más aumentó el riesgo. Los autores lo interpretan como una forma de variar la carga que recibe el cuerpo.'],
        ['Cómo leerlo','Es un estudio de observación: encuentra una asociación, no prueba una causa. Quien tiene varios pares puede tener también más experiencia o entrenar de otra manera. El intervalo es amplio y su extremo superior está cerca de 1, así que el efecto real podría ser bastante menor. Y el estudio no dice qué zapatillas ni cuántas.'],
        ['Qué no es','No es una recomendación para ti ni una pauta de prevención. Si tienes dolor o una lesión, lo que toca es que te valore un profesional en persona.']
      ],
      fuentes:[
        ['https://doi.org/10.1111/sms.12154','Malisoux L. et al. (2015) · DOI 10.1111/sms.12154'],
        ['https://pubmed.ncbi.nlm.nih.gov/24286345/','PubMed · resumen del estudio']
      ],
      pregunta:'¿Usas más de un par a la vez? ¿Por qué empezaste a hacerlo?'
    }
  ]
};
