# Sueleando

Sitio estático sobre zapatillas para correr y biomecánica de la carrera. Usa HTML, CSS y JavaScript, con las fuentes, imágenes y datos de demostración incluidos.

## Archivos principales

| Archivo | Contenido |
| --- | --- |
| `index.html` | Página de inicio y estructura de navegación. |
| `app.js` | Pantallas de Inicio, Aprende de Running, Calendario y Comunidad (y, cuando vuelvan, Novedades, Modelos y Espumas). |
| `data.js` | Vacío a propósito mientras dure el modo reservado (ver más abajo). |
| `fotos.js` | Vacío: las fotos de producto se retiraron porque no hay permiso escrito. |
| `comunidad.js` | Comunidad (esqueleto): lista de vídeos, pregunta de la semana, newsletter y comentarios de ejemplo. Para publicar un vídeo, pon su identificador de YouTube en `youtube` y cambia `estado` a `publicado`. |
| `comunidad.css` | Diseño de la Comunidad, la newsletter, los avisos y el perfil. |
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

El informe semanal conserva la edición de muestra del prototipo. Las fichas enlazan con las fuentes de sus mediciones y las ilustraciones de zapatillas representan su segmento.

## Modo reservado (desde el 13-12-2026)

Hasta tener la afiliación, la web pública solo enseña Inicio, Aprende de Running (diagramas y programas), Calendario y Comunidad. Las fichas, las novedades, la biblioteca de modelos, las espumas y las fotos de producto se guardan en el repositorio privado `sueleando-privado`.

Para volver a publicarlas, copia desde ese repositorio el `data.js` completo encima del de aquí. La web detecta que hay fichas y vuelve a enseñar los menús, el buscador y las novedades. Las fotos solo vuelven si hay permiso escrito de la marca o una licencia libre comprobada.

Lo que se subió antes sigue en el historial de este repositorio público (pestaña de commits). Ocultarlo del todo exige reescribir ese historial o hacer el repositorio privado.

## Inicio y buscador

La portada (`#inicio`) muestra un carrusel con hasta tres carreras, seguido de las novedades de la semana y de los accesos a Aprende de Running. El botón **Buscar zapatilla** abre un buscador: busca por modelo o marca entre las zapatillas analizadas de `data.js` y enseña los resultados en la misma página. La versión (hombre/mujer) y la talla no filtran: añaden avisos para probarse la zapatilla.

## Calendario de carreras

La sección **Calendario** (`#calendario`) lee `carreras.js`, agrupa las carreras por semanas (de lunes a domingo, hora de Madrid) y oculta sola las que ya se han celebrado. El botón **Inscripción** siempre lleva a la web del organizador.

Cada lunes, GitHub Actions ejecuta `scripts/revisar-carreras.mjs` y abre un aviso (pestaña **Issues**) con:

- las carreras de las dos semanas siguientes, para confirmar fecha y enlace;
- las inscripciones que cierran pronto;
- las fechas o enlaces pendientes;
- los enlaces que no responden;
- las carreras ya celebradas que se pueden quitar.

La automatización no cambia la web: las correcciones se hacen a mano en `carreras.js`. También se puede lanzar en **Actions → Revisión semanal del calendario de carreras → Run workflow**.

## Fuentes de las fichas

Cada ficha toma datos técnicos sueltos, nunca textos: mediciones de laboratorio de RunRepeat, datos anunciados por la marca y, cuando existe, el peso y el drop que lista Solereview. Si las fuentes no coinciden, la ficha enseña el rango y quién da cada dato ("Contraste de fuentes"). El análisis está escrito desde cero. Los kilómetros salen del método de la biblioteca de espumas: rango de la familia de espuma × factor de suela.

## Comunidad, newsletter y avisos (esqueleto)

Pantallas de diseño para preparar el paso a la plataforma de newsletter y comunidad. Todavía no guardan nada: el alta y los comentarios muestran un aviso de que no están conectados.

- `#comunidad`: pregunta de la semana, los 10 primeros vídeos y alta a la newsletter.
- `#post/<vídeo>`: plantilla de post con vídeo, resumen, enlaces a la biblioteca, bloque de afiliados, aviso de salud y comentarios solo para suscriptores. `#post/espumas-eva-tpu-peba` es el ejemplo completo.
- `#newsletter`: alta y estructura de cada edición de «La Suela del Lunes».
- `#legal/...`: aviso de salud, cómo nos financiamos (afiliados), normas de la Comunidad, privacidad y cookies. Es un borrador para revisar con un abogado.
- `#quien-soy`: hueco reservado para el perfil.

Los vídeos de YouTube solo se cargan cuando el lector pulsa, desde `youtube-nocookie.com`.
