// Calendario de carreras de Sueleando.
// Para actualizarlo: añade o corrige carreras en la lista y cambia "actualizado".
// Cada carrera enlaza siempre a la web del organizador. Si una fecha no está publicada,
// deja "fecha": null, pon el mes en "mes_aprox" ("2027-11") y "fecha_confirmada": false.
// Si algún día hay enlace de afiliado, pon "afiliado": true y el botón se marcará como patrocinado.
const calendario = {
 "version": "0.1",
 "actualizado": "2026-12-09",
 "alcance": "Carreras de ruta top de España (maratones, medias y 10K grandes) y San Silvestres populares.",
 "metodo": "Fecha y web comprobadas una a una el día indicado; el enlace siempre apunta al organizador. Las fechas sin confirmar se marcan.",
 "carreras": [
  {
   "id": "medio-maraton-sevilla-2026",
   "nombre": "Medio Maratón de Sevilla",
   "ciudad": "Sevilla",
   "provincia": "Sevilla",
   "comunidad": "Andalucía",
   "fecha": "2026-12-13",
   "mes_aprox": null,
   "hora": "09:00",
   "fecha_confirmada": true,
   "distancias_km": [
    21.1
   ],
   "web_oficial": "https://www.mediomaratondesevilla.es/",
   "inscripcion_url": "https://www.mediomaratondesevilla.es/",
   "cierre_inscripcion": null,
   "afiliado": null,
   "nota": "Aplazado del 29 de noviembre por las elecciones.",
   "verificado_el": "2026-12-09"
  },
  {
   "id": "san-silvestre-vallecana-2026",
   "nombre": "San Silvestre Vallecana",
   "ciudad": "Madrid",
   "provincia": "Madrid",
   "comunidad": "Comunidad de Madrid",
   "fecha": "2026-12-31",
   "mes_aprox": null,
   "hora": null,
   "fecha_confirmada": true,
   "distancias_km": [
    10
   ],
   "web_oficial": "https://www.sansilvestrevallecana.com/",
   "inscripcion_url": "https://www.sansilvestrevallecana.com/",
   "cierre_inscripcion": null,
   "afiliado": null,
   "nota": null,
   "verificado_el": "2026-12-09"
  },
  {
   "id": "san-silvestre-getafe-2026",
   "nombre": "San Silvestre de Getafe",
   "ciudad": "Getafe",
   "provincia": "Madrid",
   "comunidad": "Comunidad de Madrid",
   "fecha": "2026-12-31",
   "mes_aprox": null,
   "hora": "11:00",
   "fecha_confirmada": true,
   "distancias_km": [
    10
   ],
   "web_oficial": "https://www.sansilvestregetafe.com/",
   "inscripcion_url": "https://www.deporticket.com/web-evento/12770-xliv-san-silvestre-de-getafe",
   "cierre_inscripcion": "2026-12-30",
   "afiliado": null,
   "nota": "Cierra antes si se agotan los dorsales. El día de la carrera no se entregan dorsales.",
   "verificado_el": "2026-12-27"
  },
  {
   "id": "san-silvestre-vigo-2026",
   "nombre": "San Silvestre de Vigo",
   "ciudad": "Vigo",
   "provincia": "Pontevedra",
   "comunidad": "Galicia",
   "fecha": "2026-12-31",
   "mes_aprox": null,
   "hora": "12:00",
   "fecha_confirmada": true,
   "distancias_km": [
    4.5
   ],
   "web_oficial": "https://www.carreirasgalegas.com/events/san-silvestre-vigo-2026/AmkK7Em4",
   "inscripcion_url": "https://www.carreirasgalegas.com/events/san-silvestre-vigo-2026/AmkK7Em4",
   "cierre_inscripcion": "2026-12-28",
   "afiliado": null,
   "nota": "Gratuita y no competitiva. No hay inscripción el día de la carrera.",
   "verificado_el": "2026-12-27"
  },
  {
   "id": "san-silvestre-pamplona-2026",
   "nombre": "San Silvestre de Pamplona",
   "ciudad": "Pamplona",
   "provincia": "Navarra",
   "comunidad": "Comunidad Foral de Navarra",
   "fecha": "2026-12-31",
   "mes_aprox": null,
   "hora": "16:45",
   "fecha_confirmada": true,
   "distancias_km": [
    5
   ],
   "web_oficial": "https://web.rockthesport.com/es/event/-san-silvestre-pamplona-iruna-2026",
   "inscripcion_url": "https://web.rockthesport.com/es/event/-san-silvestre-pamplona-iruna-2026",
   "cierre_inscripcion": "2026-12-30",
   "afiliado": null,
   "nota": "La inscripción cierra a las 14:00 del día 30.",
   "verificado_el": "2026-12-27"
  },
  {
   "id": "san-silvestre-logrono-2026",
   "nombre": "San Silvestre de Logroño",
   "ciudad": "Logroño",
   "provincia": "La Rioja",
   "comunidad": "La Rioja",
   "fecha": "2026-12-31",
   "mes_aprox": null,
   "hora": "17:00",
   "fecha_confirmada": true,
   "distancias_km": [
    9,
    4.5
   ],
   "web_oficial": "https://www.logronodeporte.es/actividades/fechas-de-inscripciones/15-actividades/210-san-silvestre-2026",
   "inscripcion_url": "https://www.logronodeporte.es/actividades/fechas-de-inscripciones/15-actividades/210-san-silvestre-2026",
   "cierre_inscripcion": "2026-12-31",
   "afiliado": null,
   "nota": "Los 9 km salen a las 17:00 y los 4,5 km a las 18:30. El plazo online ya cerró: queda la inscripción presencial en el C.D.M. Lobete, del 28 al 31 (el 31, de 10:00 a 14:00).",
   "verificado_el": "2026-12-27"
  },
  {
   "id": "san-silvestre-crevillent-2026",
   "nombre": "San Silvestre Internacional Crevillentina",
   "ciudad": "Crevillent",
   "provincia": "Alicante",
   "comunidad": "Comunitat Valenciana",
   "fecha": "2026-12-31",
   "mes_aprox": null,
   "hora": "17:30",
   "fecha_confirmada": true,
   "distancias_km": [
    10
   ],
   "web_oficial": "https://www.chiplevante.com/es/prueba/san-silvestre-internacional-crevillentina-1004-2026",
   "inscripcion_url": "https://inscripciones.chiplevante.com/es/evento/san-silvestre-internacional-crevillentina-2026",
   "cierre_inscripcion": "2026-12-30",
   "afiliado": null,
   "nota": null,
   "verificado_el": "2026-12-27"
  },
  {
   "id": "san-silvestre-palencia-2026",
   "nombre": "San Silvestre Palentina",
   "ciudad": "Palencia",
   "provincia": "Palencia",
   "comunidad": "Castilla y León",
   "fecha": "2026-12-31",
   "mes_aprox": null,
   "hora": "18:00",
   "fecha_confirmada": true,
   "distancias_km": [
    5
   ],
   "web_oficial": "https://sansilvestrepalentina.com/inicio/",
   "inscripcion_url": "https://sansilvestrepalentina.com/inicio/inscripciones/",
   "cierre_inscripcion": "2026-12-31",
   "afiliado": null,
   "nota": "Gratuita, distancia aproximada. El plazo online ya cerró: queda la inscripción presencial, los días 28 y 29 con chip, y el 30 por la tarde y el 31 por la mañana sin chip ni clasificación.",
   "verificado_el": "2026-12-27"
  },
  {
   "id": "san-silvestre-santander-2026",
   "nombre": "San Silvestre de Santander",
   "ciudad": "Santander",
   "provincia": "Cantabria",
   "comunidad": "Cantabria",
   "fecha": "2026-12-31",
   "mes_aprox": null,
   "hora": null,
   "fecha_confirmada": true,
   "distancias_km": [
    5
   ],
   "web_oficial": "https://www.gedsports.com/race/san-silvestre-santander-2026",
   "inscripcion_url": "https://www.gedsports.com/race/san-silvestre-santander-2026",
   "cierre_inscripcion": null,
   "afiliado": null,
   "nota": "Hora por confirmar: la página de inscripción indica las 17:00 y la prensa local, las 18:00 para la carrera popular.",
   "verificado_el": "2026-12-27"
  },
  {
   "id": "10k-valencia-2027",
   "nombre": "10K Valencia Ibercaja",
   "ciudad": "Valencia",
   "provincia": "Valencia",
   "comunidad": "Comunitat Valenciana",
   "fecha": "2027-01-10",
   "mes_aprox": null,
   "hora": null,
   "fecha_confirmada": true,
   "distancias_km": [
    10,
    5
   ],
   "web_oficial": "https://10kvalencia.com/",
   "inscripcion_url": "https://10kvalencia.com/",
   "cierre_inscripcion": "2027-01-03",
   "afiliado": null,
   "nota": "Cierra antes si se agotan los dorsales.",
   "verificado_el": "2026-12-09"
  },
  {
   "id": "granollers-2027",
   "nombre": "Mitja Marató de Granollers",
   "ciudad": "Granollers",
   "provincia": "Barcelona",
   "comunidad": "Cataluña",
   "fecha": "2027-01-24",
   "mes_aprox": null,
   "hora": null,
   "fecha_confirmada": true,
   "distancias_km": [
    21.1
   ],
   "web_oficial": "https://lamitja.cat",
   "inscripcion_url": "https://lamitja.cat",
   "cierre_inscripcion": null,
   "afiliado": null,
   "nota": null,
   "verificado_el": "2026-12-09"
  },
  {
   "id": "santa-pola-2027",
   "nombre": "Media Maratón Internacional de Santa Pola",
   "ciudad": "Santa Pola",
   "provincia": "Alicante",
   "comunidad": "Comunitat Valenciana",
   "fecha": "2027-01-24",
   "mes_aprox": null,
   "hora": "10:30",
   "fecha_confirmada": true,
   "distancias_km": [
    21.1,
    10
   ],
   "web_oficial": "https://mitjasantapola.com/",
   "inscripcion_url": "https://mitjasantapola.com/",
   "cierre_inscripcion": null,
   "afiliado": null,
   "nota": "El 10K se corre el sábado 23 a las 17:00.",
   "verificado_el": "2026-12-09"
  },
  {
   "id": "mitja-barcelona-2027",
   "nombre": "Mitja Marató de Barcelona",
   "ciudad": "Barcelona",
   "provincia": "Barcelona",
   "comunidad": "Cataluña",
   "fecha": "2027-02-14",
   "mes_aprox": null,
   "hora": null,
   "fecha_confirmada": true,
   "distancias_km": [
    21.1
   ],
   "web_oficial": null,
   "inscripcion_url": null,
   "cierre_inscripcion": null,
   "afiliado": null,
   "nota": "Falta confirmar la web oficial de inscripción.",
   "verificado_el": "2026-12-09"
  },
  {
   "id": "marato-castello-2027",
   "nombre": "Marató bp Castelló",
   "ciudad": "Castellón de la Plana",
   "provincia": "Castellón",
   "comunidad": "Comunitat Valenciana",
   "fecha": "2027-02-14",
   "mes_aprox": null,
   "hora": null,
   "fecha_confirmada": false,
   "distancias_km": [
    42.2
   ],
   "web_oficial": "https://www.maratonbpcastellon.com",
   "inscripcion_url": "https://www.maratonbpcastellon.com",
   "cierre_inscripcion": null,
   "afiliado": null,
   "nota": "Fecha vista en una sola fuente secundaria: revisar en la web oficial.",
   "verificado_el": "2026-12-09"
  },
  {
   "id": "maraton-sevilla-2027",
   "nombre": "Zurich Maratón de Sevilla",
   "ciudad": "Sevilla",
   "provincia": "Sevilla",
   "comunidad": "Andalucía",
   "fecha": "2027-02-21",
   "mes_aprox": null,
   "hora": null,
   "fecha_confirmada": true,
   "distancias_km": [
    42.2
   ],
   "web_oficial": "https://www.zurichmaratonsevilla.es/",
   "inscripcion_url": "https://www.zurichmaratonsevilla.es/",
   "cierre_inscripcion": null,
   "afiliado": null,
   "nota": null,
   "verificado_el": "2026-12-09"
  },
  {
   "id": "media-malaga-2027",
   "nombre": "Media Maratón de Málaga",
   "ciudad": "Málaga",
   "provincia": "Málaga",
   "comunidad": "Andalucía",
   "fecha": "2027-03-07",
   "mes_aprox": null,
   "hora": null,
   "fecha_confirmada": true,
   "distancias_km": [
    21.1
   ],
   "web_oficial": "https://www.mediamaratonmalaga.com/",
   "inscripcion_url": "https://www.mediamaratonmalaga.com/",
   "cierre_inscripcion": null,
   "afiliado": null,
   "nota": null,
   "verificado_el": "2026-12-09"
  },
  {
   "id": "marato-barcelona-2027",
   "nombre": "Zurich Marató de Barcelona",
   "ciudad": "Barcelona",
   "provincia": "Barcelona",
   "comunidad": "Cataluña",
   "fecha": "2027-03-14",
   "mes_aprox": null,
   "hora": "08:30",
   "fecha_confirmada": true,
   "distancias_km": [
    42.2
   ],
   "web_oficial": "https://www.zurichmaratobarcelona.es/",
   "inscripcion_url": "https://www.zurichmaratobarcelona.es/",
   "cierre_inscripcion": "2027-03-07",
   "afiliado": null,
   "nota": "Límite de 37.000 dorsales.",
   "verificado_el": "2026-12-09"
  },
  {
   "id": "medio-maraton-madrid-2027",
   "nombre": "Medio Maratón de Madrid",
   "ciudad": "Madrid",
   "provincia": "Madrid",
   "comunidad": "Comunidad de Madrid",
   "fecha": "2027-04-04",
   "mes_aprox": null,
   "hora": null,
   "fecha_confirmada": true,
   "distancias_km": [
    21.1
   ],
   "web_oficial": "https://www.mediomaratonmadrid.es/",
   "inscripcion_url": "https://www.mediomaratonmadrid.es/",
   "cierre_inscripcion": null,
   "afiliado": null,
   "nota": null,
   "verificado_el": "2026-12-09"
  },
  {
   "id": "media-donosti-2027",
   "nombre": "Media Maratón de San Sebastián",
   "ciudad": "San Sebastián",
   "provincia": "Gipuzkoa",
   "comunidad": "País Vasco",
   "fecha": "2027-04-04",
   "mes_aprox": null,
   "hora": null,
   "fecha_confirmada": true,
   "distancias_km": [
    21.1
   ],
   "web_oficial": "https://www.mediadonosti.com/",
   "inscripcion_url": "https://www.mediadonosti.com/",
   "cierre_inscripcion": null,
   "afiliado": null,
   "nota": null,
   "verificado_el": "2026-12-09"
  },
  {
   "id": "media-elche-2027",
   "nombre": "Media Maratón de Elche",
   "ciudad": "Elche",
   "provincia": "Alicante",
   "comunidad": "Comunitat Valenciana",
   "fecha": "2027-04-11",
   "mes_aprox": null,
   "hora": null,
   "fecha_confirmada": true,
   "distancias_km": [
    21.1
   ],
   "web_oficial": "https://mediaelche.es/",
   "inscripcion_url": "https://mediaelche.es/",
   "cierre_inscripcion": null,
   "afiliado": null,
   "nota": null,
   "verificado_el": "2026-12-09"
  },
  {
   "id": "maraton-zaragoza-2027",
   "nombre": "Maratón de Zaragoza",
   "ciudad": "Zaragoza",
   "provincia": "Zaragoza",
   "comunidad": "Aragón",
   "fecha": "2027-04-18",
   "mes_aprox": null,
   "hora": null,
   "fecha_confirmada": true,
   "distancias_km": [
    42.2,
    10
   ],
   "web_oficial": "https://www.zaragozamaraton.com/",
   "inscripcion_url": "https://www.zaragozamaraton.com/",
   "cierre_inscripcion": null,
   "afiliado": null,
   "nota": null,
   "verificado_el": "2026-12-09"
  },
  {
   "id": "maraton-madrid-2027",
   "nombre": "Zurich Rock 'n' Roll Madrid",
   "ciudad": "Madrid",
   "provincia": "Madrid",
   "comunidad": "Comunidad de Madrid",
   "fecha": "2027-04-25",
   "mes_aprox": null,
   "hora": null,
   "fecha_confirmada": true,
   "distancias_km": [
    42.2,
    21.1
   ],
   "web_oficial": "https://rocknrollmadridrun.com/",
   "inscripcion_url": "https://rocknrollmadridrun.com/",
   "cierre_inscripcion": null,
   "afiliado": null,
   "nota": null,
   "verificado_el": "2026-12-09"
  },
  {
   "id": "bilbao-night-2027",
   "nombre": "Bilbao Night Running Fest",
   "ciudad": "Bilbao",
   "provincia": "Bizkaia",
   "comunidad": "País Vasco",
   "fecha": "2027-10-16",
   "mes_aprox": null,
   "hora": "19:00",
   "fecha_confirmada": true,
   "distancias_km": [
    21.1,
    10
   ],
   "web_oficial": "https://www.bilbaonightrun.com/",
   "inscripcion_url": "https://www.bilbaonightrun.com/",
   "cierre_inscripcion": null,
   "afiliado": null,
   "nota": null,
   "verificado_el": "2026-12-09"
  },
  {
   "id": "medio-maraton-valencia-2027",
   "nombre": "Medio Maratón de Valencia",
   "ciudad": "Valencia",
   "provincia": "Valencia",
   "comunidad": "Comunitat Valenciana",
   "fecha": "2027-10-24",
   "mes_aprox": null,
   "hora": null,
   "fecha_confirmada": true,
   "distancias_km": [
    21.1
   ],
   "web_oficial": "https://www.valenciaciudaddelrunning.com/",
   "inscripcion_url": "https://www.valenciaciudaddelrunning.com/",
   "cierre_inscripcion": null,
   "afiliado": null,
   "nota": null,
   "verificado_el": "2026-12-09"
  },
  {
   "id": "behobia-2027",
   "nombre": "Behobia-San Sebastián",
   "ciudad": "Irún → San Sebastián",
   "provincia": "Gipuzkoa",
   "comunidad": "País Vasco",
   "fecha": null,
   "mes_aprox": "2027-11",
   "hora": null,
   "fecha_confirmada": false,
   "distancias_km": [
    20
   ],
   "web_oficial": "https://www.behobia-sansebastian.com/",
   "inscripcion_url": "https://www.behobia-sansebastian.com/",
   "cierre_inscripcion": null,
   "afiliado": null,
   "nota": "En 2026 fue el 8 de noviembre; fecha de 2027 sin publicar.",
   "verificado_el": "2026-12-09"
  },
  {
   "id": "maraton-malaga-2027",
   "nombre": "Maratón de Málaga",
   "ciudad": "Málaga",
   "provincia": "Málaga",
   "comunidad": "Andalucía",
   "fecha": null,
   "mes_aprox": "2027-11",
   "hora": null,
   "fecha_confirmada": false,
   "distancias_km": [
    42.2,
    21.1
   ],
   "web_oficial": "https://www.generalimaratonmalaga.com/",
   "inscripcion_url": "https://www.generalimaratonmalaga.com/",
   "cierre_inscripcion": null,
   "afiliado": null,
   "nota": "Fecha exacta de 2027 sin publicar.",
   "verificado_el": "2026-12-09"
  },
  {
   "id": "maraton-donosti-2027",
   "nombre": "Zurich Maratón de San Sebastián",
   "ciudad": "San Sebastián",
   "provincia": "Gipuzkoa",
   "comunidad": "País Vasco",
   "fecha": null,
   "mes_aprox": "2027-11",
   "hora": null,
   "fecha_confirmada": false,
   "distancias_km": [
    42.2
   ],
   "web_oficial": "https://zurichmaratonsansebastian.com/",
   "inscripcion_url": "https://zurichmaratonsansebastian.com/",
   "cierre_inscripcion": null,
   "afiliado": null,
   "nota": "Fecha exacta de 2027 sin publicar (finales de noviembre).",
   "verificado_el": "2026-12-09"
  },
  {
   "id": "maraton-valencia-2027",
   "nombre": "Maratón Valencia Trinidad Alfonso",
   "ciudad": "Valencia",
   "provincia": "Valencia",
   "comunidad": "Comunitat Valenciana",
   "fecha": "2027-12-05",
   "mes_aprox": null,
   "hora": null,
   "fecha_confirmada": true,
   "distancias_km": [
    42.2
   ],
   "web_oficial": "https://www.valenciaciudaddelrunning.com/",
   "inscripcion_url": "https://www.valenciaciudaddelrunning.com/",
   "cierre_inscripcion": null,
   "afiliado": null,
   "nota": null,
   "verificado_el": "2026-12-09"
  }
 ]
};
