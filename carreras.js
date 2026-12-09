// Calendario de carreras de Sueleando.
// Para actualizarlo: añade o corrige carreras en la lista y cambia "actualizado".
// Cada carrera enlaza siempre a la web del organizador. Si una fecha no está publicada,
// deja "fecha": null, pon el mes en "mes_aprox" ("2027-11") y "fecha_confirmada": false.
// Si algún día hay enlace de afiliado, pon "afiliado": true y el botón se marcará como patrocinado.
const calendario = {
 "version": "0.1",
 "actualizado": "2026-12-09",
 "alcance": "Carreras de ruta top de España (maratones, medias y 10K grandes).",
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
