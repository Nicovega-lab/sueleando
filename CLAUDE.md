# Reglas de la casa de Sueleando

Este archivo lo leen todos los agentes de IA que trabajan en la web: Claude Code, los subagentes de `.claude/agents/` y las tareas programadas. Si una regla cambia, se cambia aquí y en ningún otro sitio.

## Qué es Sueleando

Es una web estática (HTML, CSS y JavaScript, sin compilar) que se publica en GitHub Pages desde `main`. Explica las zapatillas de running con el criterio de un kinesiólogo y se apoya en una biblioteca técnica. Está pensada para el corredor popular de España y Latinoamérica. Se escribe en español, con un tono cercano y divulgativo y con energía deportiva.

El README explica qué contiene cada archivo.

### Fichas solo informativas (Nico, 13-12-2026)

Hasta que Nico tenga la afiliación, las fichas, las novedades, la biblioteca y las espumas siguen públicas, pero sin fotos de producto, sin enlaces de compra y sin el bloque «Dónde comprar» (`compraActiva = false` en `app.js`). Tampoco llevan imágenes de ningún tipo, ni ilustraciones de segmento: solo título y texto.

Excepción (diseño de Nico, 01-01-2027): el archivo de noticias de Comunidad lleva junto a cada noticia un icono propio de Nico, según el tema (02-01-2027), con el aviso de que no muestran el modelo ni el atleta de la noticia.

## Lo que nunca se hace

- Publicar sin que Nico dé el visto bueno. Todo cambio entra como pull request y Nico decide si se fusiona.
- Escribir a marcas, tiendas, plataformas de afiliados o cualquier otra persona en nombre de Nico, ni registrarse en ningún sitio, ni gastar dinero.
- Copiar el texto de reseñas de RunRepeat, Solereview, RoadTrailRun u otras webs. Solo se toman datos sueltos, citando la fuente de cada dato, y el análisis se redacta desde cero.
- Poner precios copiados de webs de reseñas, comparadores o tiendas sin acuerdo. Los precios y ofertas solo se muestran desde los catálogos (feeds) de programas de afiliados aceptados, actualizados de forma automática, y solo cuando el colegio dé el visto bueno a los afiliados (decisión de Nico, 13-12-2026).
- Recomendar calzado según la pronación.
- Diagnosticar, proponer protocolos de tratamiento o presentar el contenido como si sustituyera a una consulta médica. El aviso de salud debe estar siempre visible donde corresponda.
- Subir fotos de zapatillas sin una licencia comprobada (ver «Imágenes»).

## Datos y fuentes

- Lo que se presenta como verificado son datos medidos por terceros, con su fuente enlazada, y kilómetros de vida útil estimados con el método de la biblioteca de espumas (rango de la familia de espuma × factor de suela, para un corredor de 60 a 80 kg). Nunca se presentan pruebas propias que no existen.
- Si dos fuentes no coinciden, se muestra el rango y quién da cada dato, en la sección «Fuentes» del final.
- En todas las fichas (zapatillas, espumas, materiales) y en las Noticias, las fuentes van todas juntas al final. Nada de columna «Fuente» ni origen escrito junto a cada dato (decisión de Nico, 16-12-2026).

## Afiliados

- Solo se usan enlaces de afiliado. Las fichas son neutrales y el bloque «Dónde comprar» va aparte y etiquetado.
- Nunca se ordena ni se destaca un modelo por la comisión que paga.
- No se activa ningún programa de afiliados mientras el colegio profesional de Nico no confirme que puede usarlos.
- El bloque de compra empieza con la palabra «Publicidad» (por ejemplo, «Publicidad · Enlaces de afiliado»), y sus enlaces llevan `rel="sponsored"`. «Ad», «Colab» o una mención escondida no bastan.
- Todas las tiendas se muestran con el mismo formato. Los precios solo salen del catálogo del programa de afiliados, con la tienda y la fecha de actualización. No se anuncia un descuento («-30 %») si el catálogo no da el precio más bajo de los 30 días anteriores.
- En la newsletter y en las descripciones de vídeo con enlaces de afiliado o zapatillas cedidas, la mención «Publicidad» va al principio. Las zapatillas cedidas por una marca se declaran en la ficha.

## Salud y publicidad

Sueleando separa tres capas: el análisis técnico (fichas, espumas, historial), la divulgación de salud (biomecánica, lesiones, pronación) y la zona comercial (bloque «Dónde comprar» y newsletter). Lo pide el Código de Deontología de la Fisioterapia Española (arts. 78 y 81), además del RD 1907/1996 y el art. 44 de la Ley 44/2003.

- Regla marcada de Nico (13-12-2026): la web no publicita ningún beneficio para la salud, demostrado o no, de ningún calzado, ni de ninguna marca, modelo o tecnología. A ninguna zapatilla se le atribuyen efectos sobre el cuerpo: ni que prevenga o cure lesiones, ni que proteja una articulación, ni que mejore el rendimiento. Se describen datos, sensaciones y usos («tirada larga», «terreno técnico»).
- Citar estudios sobre calzado y lesiones se permite solo en las páginas de salud, como divulgación general y sin nombrar un modelo a la venta como solución.
- Las páginas de salud no llevan enlaces de compra ni presentan un modelo concreto como solución. Pueden enlazar a las fichas, nunca a una tienda.
- El criterio personal de Nico no va en las fichas: opinar sobre un modelo parecería ofrecerlo. Lo reserva para los casos concretos que le pregunten en el foro. Las fichas describen y van como «Análisis de Sueleando» (decisión de Nico, 02-01-2027).
- No se hacen rankings ni sellos de «la mejor». Los listados se ordenan por criterios neutros (fecha, marca, peso).
- El título profesional de Nico va en «Quién soy», junto a la declaración de que cobra comisiones de afiliado. No se usa como reclamo en las páginas que tienen bloque de compra, ni dentro de ese bloque, mientras el colegio no diga otra cosa.
- En la publicidad profesional, Nico se identifica como «Fisioterapeuta» con su número de colegiado (art. 76 del código), y solo cuando esté colegiado.

## Imágenes

- Se pueden usar fotos propias de Nico, sus imágenes generadas con IA (en capas, sin texto dentro) y fotos con permiso escrito de la marca o con licencia libre comprobada y atribuida (por ejemplo, de Wikimedia Commons).
- No se pueden alojar fotos de Amazon ni de Awin. Los kits de prensa sirven para uso editorial; para usarlos junto a enlaces de afiliado hace falta permiso escrito.
- Las licencias de cada recurso se guardan en `media/`.
- No se debe etiquetar como EVA una espuma que parezca esponjosa: la EVA real es de célula cerrada y su corte es liso.

## Tamaño de letra (Nico, 28-12-2026)

| Texto | Tamaño | Variable en `style.css` |
| --- | --- | --- |
| Etiquetas cortas (una o dos palabras) | 13 px | `--t-label` |
| Botones, filtros, fechas, notas y tablas | 14 px | `--t-ui` |
| Descripciones, buscador y desplegables | 16 px | `--t-text` |

- Nada por debajo de 13 px. En el móvil, estos textos nunca son más pequeños que en escritorio: no se reducen en las `@media`.
- Si un texto no cabe, se recoloca (otra fila, menos columnas); no se encoge.
- Se aplica también a los diseños que entregue Nico: si un paquete trae letra más pequeña, se adapta a esta escala al integrarlo y se le avisa.
- Los programas de Aprende (`biomecanica.html`, `pronacion.html`...) no cargan `style.css`: ahí se escriben los mismos tamaños en px.
- Los rótulos dibujados dentro de los esquemas (SVG) se encogen con el dibujo: su tamaño se calcula según el ancho real en pantalla para que tampoco bajen de 13 px. Si no caben, se parten en líneas, salen fuera con una línea guía o se numeran con la lista debajo.

## Referencia: Runnea

- runnea.com es la referencia de Sueleando en diseño y comercialización (decisión de Nico, 13-12-2026). Los agentes analizan su estrategia y la adaptan con una identidad propia.
- Nunca se copian sus textos, maquetas, colores, logotipos, código ni imágenes.
- Que Runnea muestre fotos de las marcas no significa que Sueleando pueda hacerlo. Runnea las aloja en su propio servidor y las obtiene de acuerdos con marcas y tiendas o de los catálogos (feeds) de sus programas de afiliados. Sueleando solo podrá hacer lo mismo cuando tenga un permiso escrito o un programa de afiliados cuyas condiciones permitan mostrar esas imágenes; hasta entonces se aplican las reglas de «Imágenes».
- Las partes de su modelo que chocan con estas reglas (por ejemplo, recomendaciones según la pisada) solo se adoptan si Nico cambia la regla en este archivo.

## Forma de trabajar

- Hay que hacer cambios pequeños, con una pull request por tema, explicada en lenguaje llano porque Nico no es programador.
- Si un cambio toca las fichas, las espumas, los podios, `app.js` o `index.html`, antes de abrir la pull request hay que ejecutar `node scripts/generar-paginas.mjs` y subir lo que genere. Los archivos de `zapatillas/`, `fichas-paginas.js` y `sitemap.xml` no se editan a mano.
- Antes de proponer un cambio visual, hay que comprobar cómo se ve en móvil y en escritorio.
- Nico también edita en local con GitHub Desktop. Antes de que edite, hay que recordarle que haga Fetch/Pull. Si después de fusionar no ve los cambios, suele ser la caché de Pages: que espere unos 10 minutos y pulse Ctrl+F5.
- Nico tiene unas 2 horas al día para Sueleando, y de ese tiempo también salen los vídeos y la moderación de la comunidad. Para revisar lo que propongan los agentes hay un tope de unas 7 horas a la semana. Cada agente tiene que entregar poco, claro y ya priorizado, y decir cuánto tiempo calcula que llevará revisarlo.
