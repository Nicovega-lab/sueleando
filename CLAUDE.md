# Reglas de la casa de Sueleando

Este archivo lo leen todos los agentes de IA que trabajan en la web: Claude Code, los subagentes de `.claude/agents/` y las tareas programadas. Si una regla cambia, se cambia aquí y en ningún otro sitio.

## Qué es Sueleando

Es una web estática (HTML, CSS y JavaScript, sin compilar) que se publica en GitHub Pages desde `main`. Explica las zapatillas de running con el criterio de un kinesiólogo y se apoya en una biblioteca técnica. Está pensada para el corredor popular de España y Latinoamérica. Se escribe en español, con un tono cercano y divulgativo y con energía deportiva.

El README explica qué contiene cada archivo.

### Modo reservado (Nico, 13-12-2026)

Hasta que Nico tenga la afiliación, la web pública solo lleva diagramas, programas de Aprende de Running, Calendario y Comunidad. Las fichas, las novedades, la biblioteca de modelos, las espumas y las fotos de producto se trabajan en el repositorio privado `sueleando-privado` y no se suben a este repositorio público. En la Comunidad se puede hablar de zapatillas, sin fotos de marca, sin enlaces de compra y sin atribuirles beneficios para la salud.

## Lo que nunca se hace

- Publicar sin que Nico dé el visto bueno. Todo cambio entra como pull request y Nico decide si se fusiona.
- Escribir a marcas, tiendas, plataformas de afiliados o cualquier otra persona en nombre de Nico, ni registrarse en ningún sitio, ni gastar dinero.
- Copiar el texto de reseñas de RunRepeat, Solereview, RoadTrailRun u otras webs. Solo se toman datos sueltos, citando la fuente de cada dato, y el análisis se redacta desde cero.
- Poner precios de cualquier fuente.
- Recomendar calzado según la pronación.
- Diagnosticar, proponer protocolos de tratamiento o presentar el contenido como si sustituyera a una consulta médica. El aviso de salud debe estar siempre visible donde corresponda.
- Subir fotos de zapatillas sin una licencia comprobada (ver «Imágenes»).

## Datos y fuentes

- Lo que se presenta como verificado son datos medidos por terceros, con su fuente enlazada, y kilómetros de vida útil estimados con el método de la biblioteca de espumas (rango de la familia de espuma × factor de suela, para un corredor de 60 a 80 kg). Nunca se presentan pruebas propias que no existen.
- Si dos fuentes no coinciden, se muestra el rango y quién da cada dato.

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
- No se hacen rankings ni sellos de «la mejor». Los listados se ordenan por criterios neutros (fecha, marca, peso).
- El título profesional de Nico va en «Quién soy», junto a la declaración de que cobra comisiones de afiliado. No se usa como reclamo en las páginas que tienen bloque de compra, ni dentro de ese bloque, mientras el colegio no diga otra cosa.
- En la publicidad profesional, Nico se identifica como «Fisioterapeuta» con su número de colegiado (art. 76 del código), y solo cuando esté colegiado.

## Imágenes

- Se pueden usar fotos propias de Nico, sus imágenes generadas con IA (en capas, sin texto dentro) y fotos con permiso escrito de la marca o con licencia libre comprobada y atribuida (por ejemplo, de Wikimedia Commons).
- No se pueden alojar fotos de Amazon ni de Awin. Los kits de prensa sirven para uso editorial; para usarlos junto a enlaces de afiliado hace falta permiso escrito.
- Las licencias de cada recurso se guardan en `media/`.
- No se debe etiquetar como EVA una espuma que parezca esponjosa: la EVA real es de célula cerrada y su corte es liso.

## Forma de trabajar

- Hay que hacer cambios pequeños, con una pull request por tema, explicada en lenguaje llano porque Nico no es programador.
- Antes de proponer un cambio visual, hay que comprobar cómo se ve en móvil y en escritorio.
- Nico también edita en local con GitHub Desktop. Antes de que edite, hay que recordarle que haga Fetch/Pull. Si después de fusionar no ve los cambios, suele ser la caché de Pages: que espere unos 10 minutos y pulse Ctrl+F5.
- Nico tiene unas 2 horas al día para Sueleando, y de ese tiempo también salen los vídeos y la moderación de la comunidad. Para revisar lo que propongan los agentes hay un tope de unas 7 horas a la semana. Cada agente tiene que entregar poco, claro y ya priorizado, y decir cuánto tiempo calcula que llevará revisarlo.
