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
// Textos propios: de cada fuente solo se toman datos sueltos, y cada dato lleva su fuente.
const novedadesSecciones = {
  mostrarBorradores: true,
  // Lunes de una semana A. Las semanas se alternan desde aquí: A, B, A, B...
  semanaA: '2026-12-14',
  // Los tipos sin tanda ni día pueden salir cualquier semana. «prioridad» los pone los primeros.
  tipos: {
    carrera:   {nombre:'Carreras', prioridad:true},
    espuma:    {nombre:'Espuma nueva',         tanda:'A', dia:'lunes'},
    version:   {nombre:'Cambio de versión',    tanda:'A', dia:'lunes'},
    record:    {nombre:'Récord con zapatilla', tanda:'B', dia:'lunes'},
    normativa: {nombre:'Normativa',            tanda:'B', dia:'lunes'},
    historia:  {nombre:'Historia',             tanda:'A', dia:'jueves'},
    estudio:   {nombre:'Estudio científico',   tanda:'B', dia:'jueves', salud:true},
    pista:     {nombre:'Pistas'},
    corredor:  {nombre:'Corredores'},
    marca:     {nombre:'Marcas'},
    modelo:    {nombre:'Modelos'},
    entreno:   {nombre:'Entrenamiento'}
  },
  piezas: [
    {
      id:'infinion-cambia-de-material', tipo:'espuma', fecha:'2026-12-14', borrador:true,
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
      id:'pegasus-41-a-42', tipo:'version', fecha:'2026-12-14', borrador:true,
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
      id:'historia-pegasus', tipo:'historia', fecha:'2026-12-17', borrador:true,
      titulo:'Pegasus: de un nombre sacado de un bol en 1982 a la versión 42',
      entradilla:'La zapatilla de diario más popular de Nike, según la propia marca, nació en cuatro meses, con un nombre elegido entre papelitos y un objetivo claro: costar la mitad que su rival.',
      cuerpo:[
        ['Un proyecto de cuatro meses','A principios de los 80, un equipo de Nike en Exeter (New Hampshire), dentro de un proyecto que dirigía Mark Parker, preparó una zapatilla de entrenamiento llamada provisionalmente Air Wedge Trainer. Bill Peterson diseñó la suela y Bruce Kilgore también participó. Según Nike, la terminaron en unos cuatro meses.'],
        ['Aire solo en el talón','La idea era llevar la cámara de aire a una zapatilla de diario sin disparar el coste. En vez de una cámara de toda la planta, como la de la Tailwind, usaron una unidad de aire más pequeña en el talón, envuelta en poliuretano, sobre espuma EVA y una suela waffle.'],
        ['El nombre, de un bol','Los empleados propusieron nombres en papelitos y varios escribieron «Pegasus», entre ellos el propio Parker. Encajaba con otros nombres mitológicos de la marca, como Odyssey o Valkyrie. Nike aclara que la explicación del caballo alado que vuela no es el origen real.'],
        ['Un arranque a lo grande','Se estrenó con pocas unidades en el maratón de Nueva York de 1982 y llegó a las tiendas a principios de 1983. Nike vendió más de 35.000 pares hasta diciembre de 1982 y unos 2,5 millones hasta 1985.'],
        ['Lo que muestra la biblioteca','En Sueleando seguimos la saga desde la 36 (2019), que llevaba una cámara Zoom Air de longitud completa. La 37 pasó a espuma React, la 39 añadió una segunda unidad en el talón y la 41 estrenó ReactX. La 42 recupera la cámara de punta a talón: cuarenta años después, el aire sigue siendo el hilo de la familia.']
      ],
      enlaces:[['Línea de tiempo de la Pegasus','#modelos/nike-pegasus-42'],['La versión original, en la ficha','#ficha/nike-pegasus-42/original']],
      fuentes:[
        ['https://about.nike.com/en/magazine/how-nike-created-the-pegasus-running-shoe','Nike · Cómo nació la Pegasus'],
        ['https://www.solereview.com/nike-air-zoom-pegasus-36-review/','Solereview · Pegasus 36']
      ],
      pregunta:'¿Cuál fue tu primera Pegasus? ¿Qué versión recuerdas mejor?'
    },
    {
      id:'sawe-sub-2-londres', tipo:'record', fecha:'2026-12-21', borrador:true,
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
      id:'reglas-calzado-abril-2026', tipo:'normativa', fecha:'2026-12-21', borrador:true,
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
      id:'alternar-zapatillas-estudio', tipo:'estudio', fecha:'2026-12-24', borrador:true,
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
    },
    {
      id:'san-silvestre-vallecana-2026', tipo:'carrera', fecha:'2026-12-28', borrador:true,
      titulo:'San Silvestre Vallecana 2026: las mujeres de élite tendrán su propia salida',
      entradilla:'El 31 de diciembre, las atletas de élite saldrán a las 19:55, un minuto antes que el resto de la carrera Internacional. Marta García busca su tercera victoria seguida y Klara Lukan llega con el récord de Europa de 10 km.',
      datos:[
        ['Fecha','Jueves, 31 de diciembre de 2026','El Debate'],
        ['Distancia','10 km, de Concha Espina a Vallecas','El Debate'],
        ['Salida de la élite femenina','19:55','EFE · Corricolari'],
        ['Salida de los hombres y del resto de mujeres','19:56','Corricolari · El Debate'],
        ['Salidas de la Popular','Por oleadas, de 16:50 a 18:20','El Debate'],
        ['Ganadores de 2025','Marta García, 31:11 · Geoffrey Kamworor, 27:40–27:41 según la fuente','Wikipedia y Madrid es Noticia dan 27:40 para Kamworor; Planeta Runners, 27:41. García: 31:11 en las tres'],
        ['Récord femenino de la prueba','29:54 · Brigid Kosgei, 2018','Wikipedia'],
        ['Récord masculino de la prueba','26:32 · Berihu Aregawi, 2024','Wikipedia · Carreras de Montaña']
      ],
      cuerpo:[
        ['Qué cambia este año','Es la primera vez que la élite femenina sale por separado. La organización quiere dar más visibilidad a las mujeres que luchan por los primeros puestos y que el público pueda seguir su carrera durante los 10 km. La salida separada es solo para la élite: las demás corredoras de la Internacional salen a las 19:56.'],
        ['Los nombres','Marta García ganó en 2024 y en 2025. Enfrente tendrá a la eslovena Klara Lukan, que en abril corrió en Laredo el primer 10 km de una europea por debajo de 30 minutos (29:50 o 29:51, según la fuente). También está anunciada Laura Luengo, récord de España de medio maratón con 1:08:28. Azucena Díaz se despide de la élite en esta carrera.'],
        ['Dos carreras en una tarde','La Popular reúne a unas 40.000 personas y termina junto al estadio de Vallecas. La Internacional pide una marca previa (menos de 39 minutos los hombres y menos de 45 las mujeres), tiene unos 2.000 participantes y acaba dentro del campo.'],
        ['De dónde viene','La primera edición fue el 27 de diciembre de 1964, con 57 atletas y unos 2,7 km. Las mujeres pudieron correrla desde 1981. Esta será la 62.ª Internacional.'],
        ['Qué falta por saber','No hemos encontrado una lista confirmada de favoritos en la carrera masculina. Los horarios son los anunciados: si corres, compruébalos en la web de la organización.']
      ],
      enlaces:[['Calendario de carreras','#calendario'],['La carrera que la inspiró: São Silvestre','#pieza/historia-sao-silvestre']],
      fuentes:[
        ['https://www.infobae.com/america/agencias/2026/12/28/la-eslovena-klara-lukan-desafiara-el-reinado-de-marta-garcia-en-la-san-silvestre-vallecana/','EFE en Infobae · Lukan y García en la Vallecana (28-12-2026)'],
        ['https://corricolari.eu/la-nationale-nederlanden-san-silvestre-vallecana-presenta-las-principales-novedades-de-su-edicion-2026/','Corricolari · Novedades de la edición 2026'],
        ['https://www.eldebate.com/espana/madrid/20261216/todo-debes-saber-sobre-san-silvestre-vallecana-2026-horario-recorrido-e-inscripciones_491825.html','El Debate · Horarios y recorrido (16-12-2026)'],
        ['https://www.madridesnoticia.es/2026/12/san-silvestre-vallecana-2026-2/','Madrid es Noticia · Historia y marcas mínimas'],
        ['https://worldathletics.org/news/report/lukan-european-record-mehary-laredo-10km','World Athletics · Lukan en Laredo: 29:50 (18-4-2026)'],
        ['https://www.birmingham26.com/news/four-european-records-ratified-in-may-2026','Birmingham 2026 · Récord ratificado: 29:51'],
        ['https://planetarunners.es/san-silvestre-vallecana/','Planeta Runners · Resultados de 2025'],
        ['https://en.wikipedia.org/wiki/San_Silvestre_Vallecana','Wikipedia · San Silvestre Vallecana'],
        ['https://carrerasdemontana.com/2024/12/31/san-silvestre-vallecana-2024-internacional-resultados-mayayo/','Carreras de Montaña · Resultados de 2024']
      ],
      pregunta:'¿Corres alguna San Silvestre este año? ¿Vas a por marca o a disfrutar del ambiente?'
    },
    {
      id:'kwizera-2026', tipo:'corredor', fecha:'2026-12-28', borrador:true,
      titulo:'Rodrigue Kwizera: el año del 26:01 que no es récord y del 58:03 que sí lo es',
      entradilla:'Nacido en Burundi y español desde mayo, Kwizera corrió en 2026 el 10 km más rápido que se conoce y batió el récord de España de medio maratón. Solo una de las dos marcas cuenta como récord, y la razón está en el recorrido.',
      datos:[
        ['10 km','26:01 · Madrid Vintage Run, 31 de mayo de 2026 (sin validez como récord)','World Athletics · Castellón Plaza'],
        ['Récord del mundo de 10 km','Kwizera corrió 30 segundos más rápido, pero la marca de Yomif Kejelcha sigue vigente','World Athletics'],
        ['Medio maratón','58:03 · Valencia, 25 de octubre de 2026 (récord de España)','World Athletics · Herqles'],
        ['Récord de España anterior','59:39 · Carlos Mayo, Valencia, 2023','Herqles · Valencia Noticias'],
        ['Europeo de cross','Plata, con el mismo tiempo que el ganador: 22:42 en 8 km','LetsRun']
      ],
      cuerpo:[
        ['Quién es','Nació en 1999 y vive en España desde 2019. Entrena en Castellón con Lluís Torlà y corre para el Playas de Castellón. En 2023 dejó de representar a Burundi y en mayo de 2026 recibió la nacionalidad española.'],
        ['Por qué 26:01 no es récord','Para que una marca en ruta cuente como récord, el recorrido no puede bajar más de un metro por kilómetro de media: 10 metros en un 10 km. El de Madrid, de Tetuán a Usera, bajaba más de 160. Además, la salida y la meta no pueden estar demasiado lejos entre sí. El tiempo es real, pero no se puede comparar con el de un circuito llano.'],
        ['Por qué 58:03 sí lo es, pero solo en España','En Valencia le quitó 1:36 al récord nacional. También corrió más rápido que el récord de Europa de ese momento, el 58:06 de Andreas Almgren, pero no contó: World Athletics todavía no había autorizado su cambio de país. La autorización se anunció el 30 de noviembre.'],
        ['El estreno con España','Fue el 13 de diciembre, en el Europeo de cross de Belgrado. Atacó en la última vuelta y el francés Yann Schrub lo alcanzó casi en la línea. Los jueces necesitaron la foto de llegada para decidir el oro. España fue plata por equipos.'],
        ['Para tu próxima carrera','Si comparas tus tiempos en dos carreras de la misma distancia, mira antes el desnivel. Una mejora en un recorrido que baja mucho no dice lo mismo que en uno llano.']
      ],
      enlaces:[['Calendario de carreras','#calendario'],['El récord de Sawe en maratón','#pieza/sawe-sub-2-londres']],
      fuentes:[
        ['https://www.worldathletics.org/en/news/series/2026-review-road-running','World Athletics · Resumen de 2026 en ruta (23-12-2026)'],
        ['https://castellonplaza.com/castellonplaza/deportes4966/el-fondista-del-playas-de-castellon-kwizera-firma-la-mejor-marca-de-la-historia-en-10k-pero-sin-record','Castellón Plaza · El 26:01 de Madrid (31-5-2026)'],
        ['https://snaprace.app/blog/en/kwizera-2601-madrid-vintage-run-10k-not-world-record/','SnapRace · Por qué no es récord del mundo (2-6-2026)'],
        ['https://herqles.com/2026/10/25/kwizera-record-espana-medio-maraton-valencia/','Herqles · Récord de España en Valencia (25-10-2026)'],
        ['https://valencianoticias.com/valencia-hace-historia-en-el-medio-maraton-2026-rodrigue-kwizera-y-laura-luengo-baten-los-dos-records-de-espana/','Valencia Noticias · Medio Maratón de Valencia 2026'],
        ['https://www.infobae.com/espana/agencias/2026/11/30/kwizera-obtiene-la-autorizacion-de-world-athletics-para-competir-con-espana/','Agencias en Infobae · Autorización para competir con España (30-11-2026)'],
        ['https://www.letsrun.com/news/2026/12/2026-european-cross-country-championships-results-nadia-battocletti-wins-third-straight-title-yann-schrub-edges-rodrigue-kwizera-in-photo-finish/','LetsRun · Europeo de cross 2026'],
        ['https://en.wikipedia.org/wiki/Rodrigue_Kwizera','Wikipedia · Rodrigue Kwizera']
      ],
      pregunta:'¿Tu mejor marca es en un recorrido llano o en uno que baja? ¿La cuentas igual?'
    },
    {
      id:'historia-sao-silvestre', tipo:'historia', fecha:'2026-12-31', borrador:true,
      titulo:'São Silvestre: la carrera de 1925 que inspiró la San Silvestre Vallecana',
      entradilla:'Un periodista brasileño vio en Francia una carrera nocturna con antorchas y quiso algo parecido para São Paulo. La primera edición la terminaron 37 corredores. Hoy se corre la número 101.',
      datos:[
        ['Primera edición','31 de diciembre de 1925 · 60 inscritos, 48 en la salida y 37 clasificados','Web oficial · Wikipedia (fecha)'],
        ['Primer ganador','Alfredo Gomes, 23:10 en 6,2 km','Web oficial'],
        ['Primera carrera femenina','1975 · Christa Vahlensieck','Web oficial · Wikipedia'],
        ['Distancia actual','15 km, la oficial desde 1991','Web oficial · Wikipedia'],
        ['Récord masculino','42:59 · Kibiwott Kandie, 2019','Web oficial · Wikipedia'],
        ['Récord femenino','48:35 · Jemima Sumgong, 2016','Web oficial · Wikipedia'],
        ['Edición de 2026','Élite femenina a las 7:40 y masculina a las 8:05, hora de São Paulo (11:40 y 12:05 en la España peninsular)','Trendou · Jornal de Barueri; la hora de España la calculamos nosotros']
      ],
      cuerpo:[
        ['Una idea con antorchas','Cásper Líbero, periodista y dueño de un periódico, se fijó en una carrera francesa de 1924 que se corría de noche con antorchas. Llevó la idea a São Paulo y la puso en el último día del año, el de San Silvestre. De ahí viene el nombre.'],
        ['De carrera local a cita mundial','Hasta 1945 no se abrió a corredores extranjeros, y al principio solo a invitados de Sudamérica. En 1947 se abrió a todo el mundo. Ese año ganó el uruguayo Oscar Moreira. Emil Zátopek se la llevó en 1953.'],
        ['Las mujeres, medio siglo después','La carrera femenina llegó en 1975, Año Internacional de la Mujer. Se inscribieron 17 corredoras, salieron 14 y terminaron 12. En los 80, la portuguesa Rosa Mota ganó seis veces seguidas, de 1981 a 1986.'],
        ['De la noche a la mañana','Hasta 1988 se salía hacia las once de la noche. En 1989 pasó a la tarde y ahora se corre por la mañana. La distancia también cambió mucho: hubo ediciones de 5,5 km y de más de 13, hasta que en 1991 se fijó en 15 km.'],
        ['El hilo con Vallecas','La San Silvestre Vallecana nació en 1964 inspirada en la de São Paulo. Desde 1925, la brasileña solo ha faltado a su cita en 2020, por la pandemia. Por eso la edición de 2026 es la 101 y no la 102.']
      ],
      enlaces:[['San Silvestre Vallecana 2026','#pieza/san-silvestre-vallecana-2026'],['Calendario de carreras','#calendario']],
      fuentes:[
        ['https://www.saosilvestre.com.br/historia/','São Silvestre · Historia (web oficial)'],
        ['https://en.wikipedia.org/wiki/Saint_Silvester_Road_Race','Wikipedia · Saint Silvester Road Race'],
        ['https://jornaldebarueri.com.br/esportes/sao-silvestre-2026-101-edicao-horarios-largada-percurso-inscricoes','Jornal de Barueri · Edición 101'],
        ['https://trendou.com.br/esportes/sao-silvestre-2026-horarios-largada-kit-percurso-tempo-limite/','Trendou · Horarios de salida de 2026'],
        ['https://en.wikipedia.org/wiki/San_Silvestre_Vallecana','Wikipedia · San Silvestre Vallecana']
      ],
      pregunta:'¿Cuál es la carrera de fin de año de tu ciudad? ¿Desde cuándo se corre?'
    }
  ]
};
