# Sueleando

Sitio estático sobre zapatillas para correr y biomecánica de la carrera. Usa HTML, CSS y JavaScript, con las fuentes, imágenes y datos de demostración incluidos.

## Archivos principales

| Archivo | Contenido |
| --- | --- |
| `index.html` | Página de inicio y estructura de navegación. |
| `app.js` | Pantallas de Inicio, Novedades, Modelos, Espumas y Aprende de Running. |
| `inicio-meta.js`, `inicio-meta.css` | Portada «Meta en el horizonte» (28-12-2026): cabecera de Inicio, próximas carreras, buscador y accesos a Modelos y Espumas (recortada el 30-12-2026, rediseño, paso 3). Usa los datos de `data.js` y `carreras.js`. Sus imágenes están en `media/inicio-meta/`. Si se quita, `app.js` vuelve a mostrar el Inicio anterior. |
| `secciones-meta.js`, `secciones-meta.css` | Diseño de Novedades (01-01-2027: noticias, zapatilla destacada y tarjetas de modelos) y del Calendario (28-12-2026: agenda mensual y lista de carreras). Los recuadros «En detalle» de Novedades muestran las versiones nuevas de las zapatillas guardadas en Mi espacio (`newVersions` en `app.js`), una por recuadro; las de semanas anteriores van en una línea debajo. Usa los datos y filtros de `app.js`. Si se quita, `app.js` vuelve a mostrar las pantallas anteriores. |
| `tema-meta.css` | Lleva los colores y formas de «Meta en el horizonte» al resto de pantallas y da estilo a la biblioteca de Modelos (rediseño, paso 2, 29-12-2026). Se carga la última. |
| `cabecera.js` | Cabecera y pie comunes de los programas de Aprende (`biomecanica.html`, `pronacion.html`, `lesiones.html`, `zonas-fc.html`, `masa-muelle.html`, `atlas-zapatilla.html`). Si cambia el menú o el pie de `index.html`, se cambia también aquí. |
| `aprende-tema.css` | Colores y letra de «Meta en el horizonte» en esos programas. No toca los colores de los esquemas. |
| `zapatillas/` | Una página con dirección propia para cada ficha (`zapatillas/<id>/`) y la lista de todas (`zapatillas/`), para que Google las encuentre. Las crea `scripts/generar-paginas.mjs`: no se editan a mano. |
| `fichas-paginas.js`, `sitemap.xml` | Lista de fichas con página propia y mapa del sitio para Google. Los crea el mismo programa. |
| `scripts/generar-paginas.mjs` | Crea o actualiza lo anterior (`node scripts/generar-paginas.mjs`). |
| `data.js` | Fichas de zapatillas, versiones, espumas y enlaces a fuentes. |
| `espumas.js` | Catálogo de espumas: nombre, marca y cómo se reconoce cada una en las fichas. Cada espuma tiene su ficha (`#espumas/<id>`), calculada con los datos de las zapatillas que la llevan. |
| `fotos.js` | Vacío desde el 13-12-2026: las fotos de producto se retiraron por no tener permiso escrito. Las fichas enseñan la ilustración de su segmento. |
| `comunidad.js` | Comunidad (esqueleto): lista de vídeos, pregunta de la semana, newsletter y comentarios de ejemplo. Para publicar un vídeo, pon su identificador de YouTube en `youtube` y cambia `estado` a `publicado`. |
| `comunidad.css` | Diseño de la Comunidad, la newsletter, los avisos y el perfil. |
| `mi-espacio.js` | Mi espacio (`#mi-espacio`): panel con menú propio (Resumen, Mis datos, Zapatillas, Entrenos, Favoritos, Historial y Ajustes) y «Mi plan» (`#mi-espacio/plan`), que usa las carreras guardadas en el Calendario; el estado «Inscrito» lo marca el usuario. El Historial guarda los tiempos que registra el usuario y calcula ritmo y mejores marcas. Sin servidor, el perfil se guarda solo en el navegador (objeto `Almacen`, que se cambiará por la API cuando haya cuentas). Incluye la calculadora de carga (`#mi-espacio/carga`), que también lee el CSV «Workout Summary» de TrainingPeaks, y las marcas y zapatillas favoritas (objeto `Favoritos`, con el botón «Guardar» de cada ficha). La lista solo se ordena por fecha o por marca. En Favoritos, un aviso (`avisoMarcas`) enumera las zapatillas de las marcas elegidas que trae la última actualización de Novedades. Incluye la copia de seguridad: descarga y carga un archivo .json con el perfil, los pares de «Mis zapatillas», los entrenos, las favoritas, «Mi plan» y el historial, validado campo a campo (también lee las copias antiguas, sin historial, sin pares o sin entrenos). |
| `mi-espacio-zapatillas.js` | «Mis zapatillas» (`#mi-espacio/zapatillas`): los pares que tiene el lector, agrupados por uso (Diario, Ritmo, Competición y Trail), con sus km. Cada par lleva su propio id, así que puede haber dos iguales. Los km son los que traía más los que apunta el lector, y se comparan con el rango orientativo de la ficha o, en versiones anteriores y modelos sin ficha, con el de la familia de la espuma (los mismos rangos que `scripts/espumas-km.json`). Se guarda solo en el navegador. |
| `mi-espacio-entrenos.js` | «Entrenos» (`#mi-espacio/entrenos`): semana tipo que se repite, par habitual por tipo de sesión y confirmación de lo corrido. Al confirmar, los km se apuntan en el par (`sumas` de «Mis zapatillas», con id `ses-…`); una sesión está hecha solo si ese apunte existe. Las sesiones pasadas sin confirmar de los últimos 14 días salen en un aviso. Se guarda solo en el navegador. |
| `mi-espacio.css` | Diseño de Mi espacio, del botón de la cabecera y del botón «Guardar» de las fichas. |
| `novedades-secciones.js` | Noticias (espuma nueva, cambio de versión, récord, normativa, historia y estudio): calendario de semanas A y B y las noticias, cada una con sus datos y fuentes. |
| `newsletter.js` | Arma cada edición de la newsletter con los datos de la web, por «dorsales»: 01 fichas de la semana, 02 sección rotativa (A o B), 03 próximas carreras, 04 Historia o Estudio (el estudio aislado y enlazado a Salud) y 05 pregunta de la Comunidad. Lo usan la página `#newsletter` y el script del correo. |
| `scripts/newsletter-email.mjs` | Genera el correo de la semana en `newsletter/plantilla-email.html` (`node scripts/newsletter-email.mjs`, o con la fecha de un lunes). Lo que va entre «INICIO GHOST» y «FIN GHOST» se pega en una tarjeta HTML de Ghost. |
| `podios.js` | Podios (1.º a 3.º) de las World Marathon Majors de 2024 a 2026, con la zapatilla de cada atleta y su fuente. Alimenta la página `#podios` y el apartado «Victorias en las World Marathon Majors» de las fichas. Solo suman victorias los modelos a la venta que tienen ficha; los prototipos no. |
| `carreras.js` | Calendario de carreras: fecha, ciudad, distancias y enlace a la inscripción oficial. |
| `scripts/revisar-carreras.mjs` | Revisión semanal del calendario (la lanza GitHub Actions cada lunes). |
| `style.css`, `daylight.css` | Diseño de la web. |
| `biomecanica.html` | Programa de biomecánica. Incluye la animación, los cálculos, las siete pestañas y las fuentes. |
| `pronacion.html` | Programa de pronación y supinación: plataforma de presiones, momentos en la articulación subtalar y músculos. |
| `biomecanica.css`, `biomecanica-ui.js` | Estilos y navegación por teclado del programa. |
| `media/` | Ilustraciones, diagramas, fuentes y sus licencias. |

## Probar en tu ordenador

Descomprime el ZIP y abre `index.html` en el navegador. También puedes abrir `biomecanica.html` directamente.

## Subir a GitHub Pages

1. Crea un repositorio, por ejemplo `sueleando`.
2. En **Add file → Upload files**, sube los archivos descomprimidos con la carpeta `media/` y confirma el commit en `main`. El archivo `index.html` debe quedar en la raíz.
3. En **Settings → Pages**, elige **Deploy from a branch**, selecciona **main** y **/(root)** y guarda.
4. Abre la dirección que aparece en **Settings → Pages**. El programa de biomecánica está en **Aprende de Running → Abrir el programa**.

Consulta la [guía de GitHub Pages](https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). En un repositorio público, cualquiera puede consultar tanto el código como el contenido del programa.

El informe semanal conserva la edición de muestra del prototipo. Las fichas enlazan con las fuentes de sus mediciones.

## Fichas solo informativas (desde el 13-12-2026)

Hasta tener la afiliación, las fichas se publican sin fotos de producto y sin el bloque «Dónde comprar». Las fichas, las filas de Novedades y Modelos y las tarjetas de Inicio tampoco llevan ilustraciones: solo título y texto. Una foto solo vuelve a salir si tiene fecha de permiso escrito en `fotos.js`. Para volver a enseñar ese bloque, cambia `compraActiva` a `true` al principio de `app.js` (solo cuando el colegio lo confirme). Las fotos retiradas siguen en el historial de este repositorio público.

## Dirección propia de cada ficha (desde el 30-12-2026)

Cada ficha vive en `zapatillas/<id>/`, por ejemplo `zapatillas/nike-pegasus-42/`. Las direcciones antiguas (`#ficha/<id>`) siguen funcionando: llevan a la nueva.

- Después de cambiar fichas, espumas, podios, `app.js` o `index.html`, ejecuta `node scripts/generar-paginas.mjs` y sube el resultado en la misma pull request. Con `--comprobar` solo avisa si falta hacerlo.
- Si se olvida, la web no se rompe: el lector ve siempre los datos actuales y una ficha nueva se abre con la dirección antigua. Solo se queda atrasado el texto que lee Google.
- Al abrir `index.html` como archivo en el ordenador se usan las direcciones antiguas.
- Al comprar el dominio, cambia `WEB` en ese programa y la línea `canonical` de `index.html`, y vuelve a ejecutarlo. Después, da de alta `sitemap.xml` en Google Search Console.

## Inicio y buscador

La portada (`#inicio`) muestra las tres próximas fechas con carrera (una por día, con un «+N más ese día» que lleva al Calendario si hay más), los accesos a Modelos y Espumas, las noticias de la semana, tres fichas nuevas (por orden alfabético de marca), Aprende de Running y la newsletter cuando esté activa. La lupa de la cabecera y el botón **Buscar zapatilla** abren un buscador por modelo, marca, espuma o estilo, y cada resultado lleva a su ficha.

El menú **Modelos** es desplegable: reúne la biblioteca, las marcas y las espumas agrupadas por familia de material.

## Calendario de carreras

La sección **Calendario** (`#calendario`) lee `carreras.js`, enseña una agenda mensual y agrupa las carreras por meses (hora de Madrid) y oculta sola las que ya se han celebrado. El botón **Inscripción** siempre lleva a la web del organizador.

Cada lunes, GitHub Actions ejecuta `scripts/revisar-carreras.mjs` y abre un aviso (pestaña **Issues**) con:

- las carreras de las dos semanas siguientes, para confirmar fecha y enlace;
- las inscripciones que cierran pronto;
- las fechas o enlaces pendientes;
- los enlaces que no responden;
- las carreras ya celebradas que se pueden quitar.

La automatización no cambia la web: las correcciones se hacen a mano en `carreras.js`. También se puede lanzar en **Actions → Revisión semanal del calendario de carreras → Run workflow**.

## Fuentes de las fichas

Cada ficha toma datos técnicos sueltos, nunca textos: mediciones de laboratorio de RunRepeat, datos anunciados por la marca y, cuando existe, el peso y el drop que lista Solereview. Si las fuentes no coinciden, la ficha enseña el rango y quién da cada dato ("Contraste de fuentes"). El análisis está escrito desde cero. Los kilómetros salen del método de la biblioteca de espumas: rango de la familia de espuma × factor de suela.

## Fichas automáticas y estilos

Cada zapatilla puede tener varios estilos (Diario, Máxima amortiguación, Estabilidad, Ritmo, Competición, Trail). El primero es el principal. En Novedades, el filtro de estilo muestra todas las zapatillas que tienen ese estilo, y sin filtro cada una sale una sola vez, ordenada por su estilo principal y su marca. La tarjeta enseña `corto`, un resumen de una línea; si la ficha no lo tiene, sale `desc`. La zapatilla que el lector destaca se guarda solo en su navegador y no cambia el orden. Con doble clic (o doble toque) en una tarjeta se abre su ficha.

`scripts/generar-fichas.mjs` crea fichas nuevas a partir del nombre de RunRepeat del modelo (el final de su dirección):

```
node scripts/generar-fichas.mjs hoka-mach-x-3 brooks-ghost-max-4
```

- De RunRepeat toma solo las cifras del laboratorio, con la media de su categoría, y los datos que anuncia la marca.
- De Runnea toma solo las etiquetas de su ficha técnica: peso, drop, superficie, uso, ritmo, distancias y amortiguación.
- No toma nunca textos de reseñas, notas, fotos, precios, enlaces de compra, la etiqueta de pisada ni las lesiones que RunRepeat asocia a un modelo.
- Los textos se escriben desde cero comparando cada cifra con la media. Los kilómetros salen de la biblioteca de espumas (`scripts/espumas-km.json`).
- Estilos: Trail si el terreno es trail o montaña; Estabilidad si la marca la diseña así (nunca por pisada); Competición si RunRepeat la clasifica así o Runnea la marca solo de competición; Ritmo si el ritmo es tempo o por debajo de 4:30 min/km; Máxima amortiguación si Runnea dice «Tope» o el talón mide 40 mm o más (salvo competición y trail); Diario si es para entrenar a ritmo cómodo.
- El resultado va a `fichas-auto.js`. Esas fichas llevan un aviso de que son automáticas y su criterio sale como «sin revisar por el kinesiólogo». Para revisar una a mano, pásala a `data.js` y bórrala de `fichas-auto.js`.
- Novedades y la franja de Inicio enseñan solo las fichas de la última actualización (la fecha más reciente de `fichas-auto.js`). Las anteriores siguen en Modelos, por marca y por estilo.
- `node scripts/generar-fichas.mjs --clasificar` propone estilos y la ficha de Runnea para las fichas de `data.js` en `scripts/estilos-propuestos.json`, sin tocar los textos.

- `FECHA=2026-12-21 node scripts/generar-fichas.mjs ...` agrupa las fichas nuevas en la actualización de esa fecha.

### Fichas de avance (desde el 27-12-2026)

`fichas-avance.js` guarda las zapatillas ya presentadas que RunRepeat todavía no ha medido. Llevan solo datos anunciados y un aviso de «Ficha de avance». Si son el relevo de un modelo de la biblioteca, conviven con él: la versión actual conserva su ficha con mediciones. Las comparaciones entre las dos usan siempre datos de la marca, sin mezclarlos con el laboratorio. Cuando RunRepeat la mida, se genera su ficha con el script y se borra de `fichas-avance.js`.

## Comunidad, newsletter y avisos (esqueleto)

Pantallas de diseño para preparar el paso a la plataforma de newsletter y comunidad. Todavía no guardan nada. Mientras la newsletter no esté conectada, el alta, su enlace del pie y la entrada para comentar están ocultos: para volver a enseñarlos, cambia `newsletterActiva` a `true` al principio de `app.js`.

- `#comunidad`: mientras no haya vídeos con `estado: 'publicado'` en `comunidad.js`, solo enseña el archivo de noticias. Al publicar el primero, vuelven solos la pregunta de la semana y los vídeos publicados. Inicio no repite ese bloque.
- `#post/<vídeo>`: plantilla de post con vídeo, resumen, enlaces a la biblioteca, bloque de afiliados, aviso de salud y comentarios solo para suscriptores. `#post/espumas-eva-tpu-peba` es el ejemplo completo.
- `#newsletter`: alta y estructura de cada edición de «La Suela del Lunes».
- `#legal/...`: aviso de salud, cómo nos financiamos (afiliados), normas de la Comunidad, privacidad y cookies. Es un borrador para revisar con un abogado. La privacidad describe la web sin alta; al abrir la newsletter, rellena los huecos y cambia `privacidadConAlta` a `true` en `app.js`.
- `#quien-soy`: presentación de Nico (`profile()` en `app.js`, foto en `media/perfil/`). El número de colegiado y el colegio se rellenan en `colegiado`, en `app.js`; mientras estén vacíos, pone «Fisioterapeuta colegiado en España».

Los vídeos de YouTube solo se cargan cuando el lector pulsa, desde `youtube-nocookie.com`.

## Noticias (desde el 28-12-2026)

«Noticias» es todo lo nuevo que no es una ficha de zapatilla: carreras, pistas, corredores, marcas, modelos, entrenamiento, espuma nueva, cambio de versión, récord, normativa, historia y estudio. Antes se llamaban «secciones rotativas de Novedades» y siguen en `novedades-secciones.js`.

- Las de la semana salen en **Inicio** y también en Novedades, junto a las fichas.
- Cuando se publican las de otra semana, las anteriores dejan Inicio y quedan en **Comunidad → Archivo de Noticias** (`#comunidad/archivo`), sin tocar nada, con su hilo de comentarios (se conectará cuando la Comunidad tenga plataforma).
- El archivo se ordena por fecha y se puede buscar, filtrar por tema o por mes, y ver con resumen o solo con titulares. El tema y el icono de cada noticia salen solos de su tipo (`grupo` y `dibujo` en `tipos`, `novedades-secciones.js`). Hay un icono por tema en `media/archivo/`, imágenes propias de Nico (02-01-2027). Entrenamiento usa una ilustración de la web hasta tener el suyo.
- Si una semana no hay noticias nuevas, Inicio mantiene las últimas con el título «Últimas noticias».
- Una noticia con fecha futura no sale en Inicio hasta su día.

- Cada semana tiene que haber noticias nuevas. Las de carreras (`tipo:'carrera'`) van siempre primero.

Carreras, pistas, corredores, marcas, modelos y entrenamiento pueden salir cualquier semana. El resto se turna:

| Día | Semana A | Semana B |
| --- | --- | --- |
| Lunes | Fichas nuevas + Espuma nueva + Cambio de versión | Fichas nuevas + Récord con zapatilla + Normativa |
| Jueves | Historia | Estudio científico (en una página de Salud) |

- La semana A de referencia es la del lunes indicado en `semanaA`; desde ahí se alternan A, B, A, B...
- Cada noticia tiene una dirección propia: `#pieza/<id>`, o `#salud/<id>` si es un estudio. Las páginas de Salud no enlazan a fichas ni a tiendas y llevan el aviso de salud.
- En Inicio y en Novedades, el estudio solo enseña su título: sus resultados se cuentan en la página de Salud.
- **Noticias relacionadas** (Nico, 29-12-2026): al escribir una noticia nueva, se repasan las anteriores y se enlazan las que tratan del mismo corredor, carrera, récord, modelo, marca o norma, como mucho tres. Van en `enlaces` con `#pieza/<id>` (o `#salud/<id>` si es un estudio). La web las muestra antes de «Fuentes», con su título y su fecha, y solo si ya están publicadas. Si no hay ninguna relacionada de verdad, no se enlaza nada. Las noticias sobre un modelo, una marca o una espuma no enlazan a estudios de salud, y un estudio solo enlaza a otros estudios.
- Las noticias con `borrador: true` salen con la etiqueta «Borrador». Para que no se vea ninguna, cambia `mostrarBorradores` a `false`.
- Textos propios y datos sueltos con su fuente. No se ponen precios, fotos de terceros ni enlaces de compra.

## Fichas de material (desde el 16-12-2026)

Las clasificaciones de espumas «TPU alifático (A-TPU)» y «TPEE» tienen ficha de material propia (`materialSheets` en `app.js`): qué es, retorno, durabilidad, coste y vida útil de la familia, con su fuente. Existen antes de clasificar ninguna zapatilla en ellas. eTPU y PEBA van ahora en grupos separados.

Infinion tiene dos fichas: **Infinion TPEE** (1080 v15) e **Infinion A-TPU** (Rebel Run v6, en ficha de avance; la SuperComp Elite v6 no está en la biblioteca). Para que una zapatilla vaya a la segunda, su campo `foam` debe decir «Infinion A-TPU».
