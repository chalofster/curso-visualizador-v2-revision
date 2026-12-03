const CONTENIDO = {
  id: "cl.ine.censo.visualizador-v2.M1",
  titulo: "Curso Visualizador Geográfico Censo 2024 · M1: ¿Cómo veo un indicador en mi comuna?",
  aprobacion: 60,
  modulos: [
    {id: "B", titulo: "Bienvenida", color: "var(--ine-blue)"},
    {id: "M1", titulo: "¿Cómo veo un indicador en mi comuna?", color: "var(--accent-category)"}
  ],
  pantallas: [

{ modulo: 0, tipo: "contenido", titulo: "Bienvenida",
  html: "<div class='portada'>" +
    "<div class='logos'>" +
    "<img src='assets/logos/logo-ine-original-recorte.png' alt='Instituto Nacional de Estadísticas, Chile'>" +
    "<img src='assets/logos/logo-censo-color-transparente.png' alt='Censo 2024, Población y Vivienda Chile'>" +
    "</div>" +
    "<p class='bajada'>Curso de uso e interpretación del Visualizador Geográfico Censo 2024</p>" +
    "</div>" +
    "<p>Este curso prepara para usar el Visualizador Geográfico Censo 2024 y, sobre todo, para <strong>leer bien lo que muestra</strong>. Más que un manual de uso, el curso busca entregar criterios para interpretar mapas temáticos.</p>" +
    "<p>Se organiza en <strong>cinco preguntas</strong>, una por módulo. Cada módulo es corto: un video del recorrido, un ejercicio práctico sobre el visualizador real, un caso con datos del censo y un ejercicio evaluado.</p>" +
    "<div class='tabla-wrap'><table class='tabla'>" +
    "<thead><tr><th scope='col'>Módulo</th><th scope='col'>Pregunta</th></tr></thead><tbody>" +
    "<tr><td><strong>1</strong></td><td><strong>¿Cómo veo un indicador en mi comuna?</strong> · este módulo</td></tr>" +
    "<tr><td>2</td><td>¿Cómo armo mi ficha territorial?</td></tr>" +
    "<tr><td>3</td><td>¿Cómo comparo dos indicadores?</td></tr>" +
    "<tr><td>4</td><td>¿Cómo selecciono, mido o delimito un área?</td></tr>" +
    "<tr><td>5</td><td>¿Cómo descargo los datos y el mapa?</td></tr>" +
    "</tbody></table></div>" +
    "<div class='tarjeta'><h3>Al terminar este módulo podrá</h3><ul>" +
    "<li>Representar un indicador en su comuna en el orden temática, indicador, territorio y nivel, y explicar qué cambia con el nivel geográfico.</li>" +
    "<li>Reconocer las decisiones que cambian un mapa sin tocar el dato y explicar por qué los cortes dependen del nivel activo.</li>" +
    "<li>Distinguir cuándo usar «% Relativo» y cuándo «# Absoluto», sobre todo cuando el total es pequeño.</li>" +
    "</ul><p class='detalle'>Duración aproximada: 25 a 30 minutos.</p></div>" +
    "<p>Este primer módulo aborda la idea central del curso: <strong>un mismo dato puede representarse en mapas distintos</strong>.</p>" +
    "<div class='zigzag'></div>" },

{ modulo: 0, tipo: "contenido", titulo: "El Visualizador Geográfico Censo 2024",
  html: "<p>El <strong>Visualizador Geográfico Censo 2024</strong> es la herramienta pública del Instituto Nacional de Estadísticas (INE) para consultar los resultados del censo sobre el territorio. Incluye dos funciones principales: la <strong>ficha territorial</strong> y el <strong>mapa comparado</strong>.</p>" +
    "<figure class='captura'><div class='marco'>" +
    "<img src='assets/capturas/v2_vista_general.png' alt='Vista general del visualizador con Quilpué seleccionada: a la izquierda, el panel para elegir qué mirar; al centro, el mapa por comunas del porcentaje de personas de 15 años o más que no saben leer o escribir, con su leyenda y, abajo a la izquierda, el botón Simbología; a la derecha, el panel de detalles de Quilpué, con el botón Crear ficha territorial al pie'>" +
    "<span class='rot' style='left:1.5%;top:75%'>1 · Qué mirar</span>" +
    "<span class='rot' style='left:36%;top:13%'>2 · El mapa</span>" +
    "<span class='rot' style='right:1.5%;top:62%'>3 · Los detalles</span>" +
    "</div><figcaption><span class='paso-num'>1</span> A la izquierda se elige qué mirar. <span class='paso-num'>2</span> Al centro, el mapa. <span class='paso-num'>3</span> A la derecha, los detalles del territorio seleccionado; al pie, «Crear ficha territorial» abre su ficha.</figcaption></figure>" +
    "<div class='tarjeta'><h3>Tres buscadores, tres funciones</h3><ul><li><strong>«Buscar por nombre o código…»</strong>, arriba del panel izquierdo: encuentra comunas y otros territorios, y deja fijo el nivel geográfico por un momento (aparece «Fijado por tu búsqueda», con una × para soltarlo).</li><li><strong>«Buscar comuna...»</strong>, bajo la región: encuentra la comuna para marcarla en la lista.</li><li><strong>La lupa</strong>, junto al menú de temáticas: busca indicadores, no territorios.</li></ul></div>" +
    "<div class='destacado'><p><strong>Para compartir:</strong> en el mapa no hay un botón para compartir la vista. Está en la ficha territorial, como «Compartir vista», y copia un enlace a la ficha con su configuración.</p></div>" +
    "<p>Las definiciones oficiales, las notas técnicas y los manuales del Censo 2024 están en la <a href='https://censo2024.ine.gob.cl/resultados/' target='_blank' rel='noopener' style='color:var(--c-azul)'>página de resultados del censo</a> (se abre en otra pestaña). El curso cita la página exacta de cada documento donde usa un concepto.</p>" },

{ modulo: 0, tipo: "contenido", titulo: "Cómo se practica en este curso",
  html: "<p>Cada módulo sigue los mismos cuatro pasos:</p>" +
    "<ol class='flujo'>" +
    "<li><span class='paso-num'>1</span><strong>Mirar</strong>El video del recorrido, con un ejemplo real.</li>" +
    "<li class='fuera'><span class='paso-num'>2</span><span class='etiqueta'>En otra pestaña</span><strong>Practicar</strong>Un ejercicio práctico sobre el visualizador en vivo.</li>" +
    "<li><span class='paso-num'>3</span><strong>Contrastar y leer</strong>De vuelta en el curso, se comprueba el resultado y se lee un caso con datos del censo.</li>" +
    "<li><span class='paso-num'>4</span><strong>Demostrar</strong>Se responde el ejercicio evaluado, que es la evaluación del módulo.</li>" +
    "</ol>" +
    "<p>El ejercicio evaluado se aprueba con 60 %. Se puede repetir, y se conserva el mejor resultado.</p>" +
    "<p>En cada módulo se trabaja sobre el visualizador real, con datos del censo. Ábralo <strong>en otra pestaña</strong> y déjelo abierto: se usará en unos minutos.</p>" +
    "<p><a class='enlace-externo' href='https://visualizador.ine.gob.cl/' target='_blank' rel='noopener'>Abrir el visualizador en una pestaña nueva</a></p>" +
    "<p>Ante dudas sobre la herramienta, se recomienda volver al video del módulo: muestra el camino completo sobre la pantalla real. Además, cada ejercicio práctico incluye una ayuda desplegable con las dificultades más frecuentes.</p>" },

{ modulo: 1, tipo: "contenido", titulo: "El recorrido, en video",
  html: "<p>Recorrido completo, con Quilpué como ejemplo. Observe el orden: primero <strong>qué</strong> mirar (temática e indicador), luego <strong>dónde</strong> y, por último, <strong>a qué escala</strong>. En el visualizador, ese orden se sigue siempre.</p>" +
    "<div class='video-wrap'><video controls preload='none' playsinline poster='assets/video/E-R1-video.jpg'><source src='assets/video/E-R1-video.mp4' type='video/mp4'><track kind='subtitles' srclang='es' label='Español' default src='assets/video/E-R1-video.vtt'></video><div class='video-titulo'>El recorrido, en video · 1:09</div></div>",
  video: "assets/video/E-R1-video.mp4",
  duracion: "1:09" },

{ modulo: 1, tipo: "contenido", titulo: "Ejercicio práctico: su comuna en el mapa",
  html: "<p>A continuación, realice el ejercicio en el visualizador en vivo. Una pista para el primer paso: los datos se ordenan en tres dimensiones (<strong>Población, Hogares y Viviendas</strong>), que se abren en 35 temáticas. La primera pregunta es qué se cuenta: personas, hogares o viviendas.</p>" +
    "<div class='mision'><div class='m-cab'>Ejercicio práctico · sobre el visualizador en vivo</div><div class='m-cuerpo'>" +
    "<ol>" +
    "<li>Abra el visualizador con el enlace de abajo. La primera vez pide aceptar las condiciones de uso: marque la casilla «He leído y acepto las condiciones de uso» y presione <strong>«Aceptar»</strong>.</li>" +
    "<li>Elija la temática <strong>Edad</strong>, en la dimensión Población, y el indicador <strong>Personas de 60 años o más</strong>.</li>" +
    "<li>Seleccione su región y marque su comuna en la lista.</li>" +
    "<li>Observe el control del nivel geográfico: ¿qué nivel eligió el modo automático?</li>" +
    "<li>Cambie el nivel a <strong>«Zonas - Localidades»</strong> y acerque el mapa a la ciudad.</li>" +
    "</ol>" +
    "<details class='ayuda'><summary>¿No aparece la comuna?</summary><div class='ayuda-cuerpo'><ul>" +
    "<li><strong>Primero, la región.</strong> La lista de comunas muestra solo las de la región marcada. Si la comuna no aparece, revise que la región sea la correcta.</li>" +
    "<li><strong>Use el campo «Buscar comuna...».</strong> La lupa junto al menú de temáticas es otro buscador: busca indicadores, no comunas. El buscador superior («Buscar por nombre o código…») también encuentra la comuna, pero deja fijo el nivel geográfico. Para este ejercicio, use la lista de regiones y comunas.</li>" +
    "<li><strong>No basta con escribir el nombre:</strong> cuando la comuna aparezca en la lista, hay que marcar su casilla.</li>" +
    "<li><strong>Puede verlo en el video</strong> de la pantalla anterior: entre el 0:26 y el 0:39 se eligen la región y la comuna.</li>" +
    "</ul></div></details>" +
    "<details class='ayuda'><summary>Al elegir «Zonas - Localidades»</summary><div class='ayuda-cuerpo'><ul>" +
    "<li>Si el nivel elegido todavía no se dibuja, el mapa lo avisa: «Información disponible desde zoom 12».</li>" +
    "<li>Bajo el nivel aparece <strong>«Filtrar por Tipo de Área»</strong> (Todo, Zona o Localidad), para dejar en el mapa un solo tipo de área; en «Centros Urbanos - Aldeas» y en «Manzanas - Entidades» trae sus propias opciones.</li>" +
    "</ul></div></details>" +
    "<p><a class='enlace-externo' href='https://visualizador.ine.gob.cl/' target='_blank' rel='noopener'>Ir al visualizador</a></p>" +
    "<label for='m1-respuesta'><strong>Anote dos cosas</strong></label>" +
    "<textarea id='m1-respuesta' rows='3' style='width:100%;font:inherit;padding:10px;border:2px solid var(--c-borde);border-radius:8px;margin-top:6px' placeholder='El nivel que eligió el automático y cuántos colores se ven dentro de la comuna con Zonas - Localidades'></textarea>" +
    "<div class='valor-esperado'><strong>Contraste su respuesta con la pantalla siguiente.</strong> Lo que se escriba aquí no se envía ni se corrige.</div>" +
    "</div></div>" +
    "<details class='ayuda'><summary>Conceptos de esta pantalla: definiciones oficiales</summary><div class='ayuda-cuerpo'><p>Definiciones oficiales del INE. Cada enlace abre el documento (PDF) en otra pestaña, en la página citada.</p><p><strong>Vivienda particular:</strong> «toda construcción estructuralmente separada e independiente ubicada dentro de un sitio, la cual se encuentra destinada, total o parcialmente, para el alojamiento de personas y hogares». <a href='https://censo2024.ine.gob.cl/wp-content/uploads/2025/03/Glosario_CPV2024-1.pdf#page=1' target='_blank' rel='noopener' style='color:var(--c-azul)'>Glosario de conceptos generales, p. 1</a></p><p><strong>Hogar:</strong> «una o más personas, que residen en una misma vivienda o parte de ella y se benefician de un mismo presupuesto para alimentación. Las personas que conforman un hogar pueden tener vínculos familiares o no». <a href='https://censo2024.ine.gob.cl/wp-content/uploads/2025/03/Glosario_CPV2024-1.pdf#page=1' target='_blank' rel='noopener' style='color:var(--c-azul)'>Glosario de conceptos generales, p. 1</a></p></div></details>" },

{ modulo: 1, tipo: "contenido", titulo: "Cómo se resuelve",
  html: "<p>Al marcar la comuna, el mapa se acerca a ella y el modo automático cambia de nivel por sí mismo. Si quedó en <strong>«Centros Urbanos - Aldeas»</strong>, cada ciudad o aldea es una sola unidad con un solo valor: por eso la comuna se veía de uno o de muy pocos colores. Si la comuna es muy extensa, pudo quedar en «Comunas»: una sola unidad, un solo color. Con «Zonas - Localidades» aparecieron las diferencias dentro de ella. <strong>El indicador no cambió, lo que cambió fue el nivel geográfico.</strong></p>" +
    "<h2>Cómo decide el automático</h2>" +
    "<p>En «Automático (según zoom)» el mapa elige el nivel <strong>según el acercamiento y la superficie visible</strong>: en la vista nacional muestra regiones, al acercarse muestra comunas y con un acercamiento mayor muestra centros urbanos y aldeas. <strong>Ahí se detiene</strong>: zonas y manzanas se eligen a mano. El control del nivel muestra la letra <strong>«A»</strong> y un candado abierto si el nivel es automático, y la letra <strong>«M»</strong> y un candado cerrado si se eligió a mano. Un nivel elegido a mano queda fijo hasta volver a «Automático (según zoom)». Solo «Zonas - Localidades» y «Manzanas - Entidades» vuelven al modo automático por sí mismos: si el mapa se aleja bajo el zoom 12, siempre que antes se haya llegado a él.</p>" +
    "<div class='escala' role='group' aria-label='Hasta dónde llega el nivel automático'><div class='escala-cuerpo'>" +
    "<div class='escala-grupo auto'><p class='escala-cab'>Los elige el automático <span class='nivel-letra'>A</span></p><ol>" +
    "<li>Regiones<small>Vista amplia</small></li>" +
    "<li>Comunas<small>Acercamiento intermedio</small></li>" +
    "<li>Centros Urbanos - Aldeas<small>Acercamiento mayor</small></li>" +
    "</ol></div>" +
    "<div class='escala-tope'>Aquí se detiene</div>" +
    "<div class='escala-grupo mano'><p class='escala-cab'>Solo a mano <span class='nivel-letra'>M</span></p><ol>" +
    "<li>Zonas - Localidades<small>Se elige en el control del nivel</small></li>" +
    "<li>Manzanas - Entidades<small>Se elige en el control del nivel</small></li>" +
    "</ol></div>" +
    "</div><p class='escala-eje'><span>Más territorio a la vista</span><span>Más cerca</span></p></div>" +
    "<div class='tabla-wrap'><table class='tabla'>" +
    "<thead><tr><th scope='col'>Nivel</th><th scope='col'>La pregunta que responde</th></tr></thead><tbody>" +
    "<tr><td><strong>Regiones</strong></td><td>¿Cómo se distribuye en el país?</td></tr>" +
    "<tr><td><strong>Comunas</strong></td><td>¿Cómo se compara mi comuna con las demás?</td></tr>" +
    "<tr><td><strong>Centros Urbanos - Aldeas</strong></td><td>¿Qué pasa en las ciudades y pueblos, y no en todo el territorio comunal?</td></tr>" +
    "<tr><td><strong>Zonas - Localidades</strong></td><td>¿Cómo se distribuye dentro de la comuna?</td></tr>" +
    "<tr><td><strong>Manzanas - Entidades</strong></td><td>¿Dónde exactamente, a escala de barrio?</td></tr>" +
    "</tbody></table></div>" +
    "<h2>La comuna frente a la región y el país</h2>" +
    "<p>Con el nivel en «Comunas», al hacer clic en la comuna sobre el mapa, el panel de la derecha muestra bajo su valor el recuadro <strong>«Contexto geo.»</strong>: el mismo indicador en los territorios que la contienen. Para las personas de 60 años o más:</p>" +
    "<div class='tabla-wrap'><table class='tabla'>" +
    "<thead><tr><th scope='col'>Territorio</th><th scope='col'>Personas de 60 años o más</th></tr></thead><tbody>" +
    "<tr><td>Quilpué</td><td>24,1 % (39.250)</td></tr>" +
    "<tr><td>Región de Valparaíso</td><td>22,9 % (433.342)</td></tr>" +
    "<tr><td>País</td><td>19,8 % (3.665.028)</td></tr>" +
    "</tbody></table></div>" +
    "<p>Y en el nivel «Regiones», sin nada seleccionado, el panel muestra el <strong>valor nacional</strong> de todos los indicadores de la temática. Es la primera referencia para saber si un valor es alto o bajo.</p>" +
    "<details class='ayuda'><summary>Conceptos de esta pantalla: definiciones oficiales</summary><div class='ayuda-cuerpo'><p>Definiciones oficiales del INE. Cada enlace abre el documento (PDF) en otra pestaña, en la página citada.</p><p><strong>Entidad urbana:</strong> «un asentamiento humano con continuidad y concentración de construcciones en un amanzanamiento regular con población mayor a 2.000 habitantes, o entre 1.001 y 2.000 habitantes donde menos del 50% de la población que declara haber trabajado se dedica a actividades primarias». <a href='https://censo2024.ine.gob.cl/wp-content/uploads/2025/12/manual_uso_microdatos_censo2024.pdf#page=20' target='_blank' rel='noopener' style='color:var(--c-azul)'>Manual de uso de microdatos, p. 20</a></p><p><strong>Aldea:</strong> «el área rural concentrada o “aldea”, también subdividida en manzanas». Tiene entre 301 y 2.000 habitantes, con «amanzanamiento, concentración, continuidad de construcciones». <a href='https://storage.googleapis.com/bktdescargascenso2024/Datos_agregados/N5_Nota%20Tecnica_indeterminacion_geografica_CPV2024.pdf#page=1' target='_blank' rel='noopener' style='color:var(--c-azul)'>Nota técnica 5, p. 1</a> · <a href='https://storage.googleapis.com/bktdescargascenso2024/Datos_agregados/Manual_uso_cartografia_CPV2024.pdf#page=6' target='_blank' rel='noopener' style='color:var(--c-azul)'>Manual de uso de cartografía, p. 6</a></p><p><strong>Entidad rural:</strong> «un asentamiento humano con población menor o igual a 1.000 habitantes, o entre 1.001 y 2.000 habitantes donde más del 50% de la población que declara haber trabajado se dedica a actividades primarias». <a href='https://censo2024.ine.gob.cl/wp-content/uploads/2025/12/manual_uso_microdatos_censo2024.pdf#page=20' target='_blank' rel='noopener' style='color:var(--c-azul)'>Manual de uso de microdatos, p. 20</a></p><p><strong>Zona censal y localidad:</strong> en el área urbana, «Entidad urbana → Zona Censal → Manzana»; en la rural, «Localidad → Entidad rural → Manzana aldea (solo en categoría Aldea)». Las traza el INE «con objetivos operativos, por lo que no revisten un carácter legal». <a href='https://storage.googleapis.com/bktdescargascenso2024/Datos_agregados/Manual_uso_cartografia_CPV2024.pdf#page=6' target='_blank' rel='noopener' style='color:var(--c-azul)'>Manual de uso de cartografía, p. 6</a></p><p><strong>Manzana:</strong> «la unidad geográfica básica con fines estadísticos que conforman zonas censales en áreas urbanas y aldeas en el ámbito rural, contiene un grupo de viviendas contiguas o separadas, edificios, establecimientos y/o predios, delimitados por rasgos geográficos, culturales y naturales». <a href='https://censo2024.ine.gob.cl/wp-content/uploads/2025/12/manual_uso_microdatos_censo2024.pdf#page=20' target='_blank' rel='noopener' style='color:var(--c-azul)'>Manual de uso de microdatos, p. 20</a></p></div></details>" },

{ modulo: 1, tipo: "contenido", titulo: "Mostrar solo una parte del mapa",
  html: "<p>El visualizador permite dejar a la vista solo una parte del mapa de dos maneras: filtrando un distrito o una zona, u ocultando un tramo de la leyenda.</p>" +
    "<h2>Un solo distrito o una sola zona</h2>" +
    "<p>En «Zonas - Localidades» y «Manzanas - Entidades», al hacer clic en una zona o una manzana, el panel de la derecha muestra su distrito y su zona censal, cada uno con un botón: <strong>«Filtrar distrito»</strong> y <strong>«Filtrar zona»</strong>. Al presionar uno, el mapa muestra solo ese distrito o esa zona, y sobre el mapa aparece el aviso «Filtro: …» con el botón <strong>«Quitar filtro»</strong>. En una entidad rural solo aparece «Filtrar distrito».</p>" +
    "<figure class='captura'><div class='marco' style='max-width:290px'>" +
    "<img src='assets/capturas/v2_m1_filtrar_panel.png' alt='Parte superior del panel derecho con la zona 3 de Quilpué seleccionada: distrito 8 con el botón Filtrar distrito y zona censal 3 con el botón Filtrar zona; debajo, Urbano Quilpué y Comuna Quilpué'>" +
    "</div><figcaption><span class='paso-num'>1</span> Con una zona seleccionada, el panel ofrece filtrar su distrito o su zona.</figcaption></figure>" +
    "<figure class='captura'><div class='marco' style='max-width:760px'>" +
    "<img src='assets/capturas/v2_m1_filtrar_mapa.png' alt='Mapa de Quilpué por zonas con solo las zonas del distrito 8 coloreadas; arriba, el aviso Filtro: Distrito 8 · Quilpué con el botón Quitar filtro; abajo, la leyenda del analfabetismo con sus cortes en 0,5, 0,9, 1,2 y 1,9 por ciento'>" +
    "<span class='rot' style='left:56%;top:1.5%'>2 · El aviso y «Quitar filtro»</span>" +
    "<span class='rot' style='left:42%;top:84%'>3 · Los mismos cortes</span>" +
    "</div><figcaption><span class='paso-num'>2</span> El distrito 8, solo, con el aviso del filtro. <span class='paso-num'>3</span> La leyenda conserva los cortes que tenía antes de filtrar: 0,5 · 0,9 · 1,2 · 1,9 %.</figcaption></figure>" +
    "<div class='advertencia'><p><strong>Este filtro no recalcula los colores.</strong> Al filtrar una región, el visualizador recalcula los cortes; al filtrar un distrito o una zona, no: «La clasificación de la leyenda no cambia», advierte su propia ayuda. Cada zona conserva el color que tenía antes. El filtro sigue activo aunque cambie el indicador o la temática; lo quitan «Quitar filtro», el cambio de nivel y el botón de la casa («Vista Nacional (Inicio)»).</p></div>" +
    "<div class='tarjeta'><h3>Un tramo a la vez</h3><p>Los tramos de la leyenda se pueden ocultar: un clic en un tramo deja de dibujar en el mapa los territorios que caen en él, y otro clic los vuelve a mostrar. Sirve para ver dónde están, por ejemplo, solo los del tramo más alto. El tramo oculto queda rayado en la leyenda y los cortes no cambian. Al cambiar el indicador, «Ver:», la paleta o el nivel, vuelven todos. Lo oculto tampoco entra en la tabla de datos ni en el CSV. No está disponible en los indicadores de densidad ni en el «Mapa comparado».</p></div>" +
    "<figure class='captura'><div class='marco' style='max-width:700px'>" +
    "<img src='assets/capturas/v2_m1_tramo_oculto.png' alt='Mapa de Quilpué por zonas del porcentaje de personas de 15 años o más que no saben leer o escribir; el tramo más alto de la leyenda, de 1,9 a 20 por ciento, aparece rayado y sus zonas no se dibujan; bajo la barra, el texto Seleccione un tramo para ocultar o mostrar su categoría en el mapa'>" +
    "<span class='rot' style='right:1%;top:83%'>El tramo oculto, rayado</span>" +
    "</div><figcaption>Zonas de Quilpué con el tramo más alto oculto. Al pie de la leyenda, la propia app lo indica: «Seleccione un tramo para ocultar o mostrar su categoría en el mapa».</figcaption></figure>" },

{ modulo: 1, tipo: "contenido", titulo: "Un mismo dato, distintas formas de representarlo",
  html: "<p>Estos dos mapas muestran el mismo indicador (personas de 60 años o más), en el mismo territorio y con los mismos cortes. Tienen los mismos valores, pero con la paleta de la derecha Alto del Carmen se ve como un caso crítico.</p>" +
    "<div class='dos-columnas'>" +
    "<figure class='captura'><div class='marco'>" +
    "<img src='assets/capturas/v2_paleta_fria.png' alt='Mapa comunal del porcentaje de personas de 60 años o más en Atacama y Coquimbo, con paleta de amarillo a azul oscuro'>" +
    "</div><figcaption>Paleta YlGnBu: de amarillo a azul, pasando por verde.</figcaption></figure>" +
    "<figure class='captura'><div class='marco'>" +
    "<img src='assets/capturas/v2_paleta_calida.png' alt='El mismo mapa comunal y los mismos cortes, con paleta de amarillo a rojo intenso'>" +
    "</div><figcaption>Paleta YlOrRd: de amarillo a rojo, pasando por naranjo. Mismos cortes: 19 %, 21,3 %, 23,2 % y 25,1 %. Máximo: 36,2 %.</figcaption></figure>" +
    "</div>" +
    "<p>Un mapa temático <strong>no es una fotografía del territorio</strong>: se construye con decisiones. Seis de ellas cambian lo que se ve sin tocar el dato.</p>" +
    "<div class='tabla-wrap'><table class='tabla'>" +
    "<thead><tr><th scope='col'>Qué cambian</th><th scope='col'>Decisión</th></tr></thead><tbody>" +
    "<tr><td rowspan='3'><strong>Los cortes, y con ellos el tramo de cada territorio</strong></td><td>«% Relativo» o «# Absoluto», en el control «Ver:»</td></tr>" +
    "<tr><td>El método de clasificación, que cambia junto con «Ver:»</td></tr>" +
    "<tr><td>El nivel geográfico</td></tr>" +
    "<tr><td><strong>Solo el color de cada tramo</strong></td><td>La paleta</td></tr>" +
    "<tr><td rowspan='2'><strong>Cómo se ve ese color</strong></td><td>La transparencia</td></tr>" +
    "<tr><td>El mapa base</td></tr>" +
    "</tbody></table></div>" +
    "<div class='destacado'><p>Por eso, antes de leer un color, se recomienda leer la <strong>leyenda</strong>: el nombre del indicador, los cortes bajo la barra y, al pie, el método de clasificación. Ahí están escritas las decisiones.</p></div>" +
    "<p>Para saber qué representa cada línea del mapa (límites regionales, comunales, urbanos, zonas o localidades), use el botón <strong>«Simbología»</strong>, abajo a la izquierda. La lista muestra solo los límites dibujados en la vista, así que cambia al acercar o alejar el mapa.</p>" },

{ modulo: 1, tipo: "contenido", titulo: "El caso de Atacama: el nivel decide los cortes",
  html: "<p>Los cinco tramos de color se calculan con <strong>todos los territorios del nivel activo</strong>. Si cambia el nivel, cambia el universo que se clasifica, y con él los cortes. Estas dos imágenes tienen el mismo encuadre, el mismo indicador y la misma paleta; solo cambió el nivel.</p>" +
    "<div class='dos-columnas'>" +
    "<figure class='captura'><div class='marco'>" +
    "<img src='assets/capturas/v2_nivel_regiones.png' alt='Mapa por regiones: Atacama aparece como un solo bloque verde claro y Coquimbo como un solo bloque turquesa'>" +
    "</div><figcaption>Nivel «Regiones». Cortes: 18,2 · 19,2 · 20,8 · 21,5 %; máximo 23,3 %.</figcaption></figure>" +
    "<figure class='captura'><div class='marco'>" +
    "<img src='assets/capturas/v2_nivel_comunas.png' alt='El mismo encuadre por comunas: el territorio de Atacama se abre en comunas que van del amarillo pálido al azul oscuro'>" +
    "</div><figcaption>Nivel «Comunas». Cortes: 19 · 21,3 · 23,2 · 25,1 %; máximo 36,2 %.</figcaption></figure>" +
    "</div>" +
    "<div class='tabla-wrap'><table class='tabla'>" +
    "<thead><tr><th scope='col'>Nivel</th><th scope='col'>Territorio</th><th scope='col'>60 años o más</th><th scope='col'>Clase</th></tr></thead><tbody>" +
    "<tr><td>Regiones</td><td>Región de Atacama</td><td>18,3 %</td><td>2.ª de cinco</td></tr>" +
    "<tr><td>Comunas</td><td>Copiapó</td><td>16,3 %</td><td>1.ª, la más baja</td></tr>" +
    "<tr><td>Comunas</td><td>Alto del Carmen</td><td>28,2 %</td><td>5.ª, la más alta</td></tr>" +
    "</tbody></table></div>" +
    "<p>Casi <strong>doce puntos</strong> separan a dos comunas de una región que el mapa por regiones pinta de un solo tono. Y el 18,3 % regional no describe a ninguna de las dos.</p>" +
    "<h2>El color indica la posición de cada territorio, no cuánta diferencia hay entre ellos</h2>" +
    "<p>En el mapa por regiones, la clase más clara reúne a Tarapacá (14,0 %) y a Arica y Parinacota (17,8 %), con 3,8 puntos entre ellas. Magallanes (20,6 %) y Biobío (20,8 %), en cambio, quedan en clases distintas por 0,2 puntos. Las cinco franjas de la leyenda miden lo mismo en pantalla: la distancia real la dicen sus números.</p>" +
    "<div class='advertencia'><p><strong>El modo automático cambia de nivel por sí mismo.</strong> Al acercar el mapa, pasa de regiones a comunas y de ahí a centros urbanos, y cada cambio recalcula los cortes. Antes de comparar o exportar un mapa, revise qué nivel indica el control y qué cortes tiene la leyenda.</p></div>" +
    "<p><em>Cifras en vista nacional, con el nivel fijado y sin filtrar un territorio. Si se filtra una región, el visualizador recalcula los cortes.</em></p>" },

{ modulo: 1, tipo: "contenido", titulo: "Porcentaje o cantidad",
  html: "<p>El control «Ver:» de la leyenda tiene dos posiciones que responden preguntas distintas. <strong>«% Relativo»</strong> dice qué proporción representa el indicador sobre su total; <strong>«# Absoluto»</strong>, cuántos casos son. Ninguna es la correcta en general. Dos comunas de Atacama, con el mismo indicador:</p>" +
    "<figure class='barras-par'><div class='bp-paneles'>" +
    "<div class='bp-panel'><p class='bp-titulo'>«% Relativo»<span>Qué proporción de su población tiene 60 años o más</span></p>" +
    "<div class='bp-fila'><span class='bp-etq'>Alto del Carmen</span><span class='bp-pista'><span class='bp-barra bp-a' style='width:66%'></span><span class='bp-valor'>28,2 %</span></span></div>" +
    "<div class='bp-fila'><span class='bp-etq'>Copiapó</span><span class='bp-pista'><span class='bp-barra bp-c' style='width:38.1%'></span><span class='bp-valor'>16,3 %</span></span></div>" +
    "</div>" +
    "<div class='bp-panel'><p class='bp-titulo'>«# Absoluto»<span>Cuántas personas de 60 años o más viven ahí</span></p>" +
    "<div class='bp-fila'><span class='bp-etq'>Alto del Carmen</span><span class='bp-pista'><span class='bp-barra bp-a' style='width:3.24%'></span><span class='bp-valor'>1.349</span></span></div>" +
    "<div class='bp-fila'><span class='bp-etq'>Copiapó</span><span class='bp-pista'><span class='bp-barra bp-c' style='width:66%'></span><span class='bp-valor'>27.495</span></span></div>" +
    "</div></div>" +
    "<figcaption>Las mismas dos comunas y el mismo indicador. Cada panel tiene su propia escala: un porcentaje y una cantidad no se miden con la misma regla.</figcaption></figure>" +
    "<div class='tabla-wrap'><table class='tabla'>" +
    "<thead><tr><th scope='col'>Comuna</th><th scope='col'>«% Relativo»</th><th scope='col'>«# Absoluto»</th></tr></thead><tbody>" +
    "<tr><td>Alto del Carmen</td><td>28,2 % · la clase más alta</td><td>1.349 personas · la clase más baja</td></tr>" +
    "<tr><td>Copiapó</td><td>16,3 % · la clase más baja</td><td>27.495 personas · la 3.ª clase</td></tr>" +
    "</tbody></table></div>" +
    "<p>Alto del Carmen tiene la población más envejecida de la región; Copiapó, muchas más personas mayores. Los dos mapas son ciertos: responden preguntas distintas.</p>" +
    "<p>Al cambiar «Ver:» cambia también el método de clasificación (cuantiles en porcentaje; brechas naturales de Jenks en cantidad), y la línea al pie de la leyenda lo declara.</p>" +
    "<details class='ayuda'><summary>¿No aparece el control «Ver:»?</summary><div class='ayuda-cuerpo'><ul>" +
    "<li>«Ver:» aparece solo en los indicadores que tienen versión en porcentaje: en «Personas», por ejemplo, no está.</li>" +
    "<li>Tampoco se ve con la tabla abierta ni con la leyenda plegada: en los dos casos vuelve al presionar «Leyenda», bajo el mapa.</li>" +
    "<li>En una ventana angosta, con el panel izquierdo cerrado, queda fuera de la pantalla: abra el panel.</li>" +
    "<li>En el panel derecho, la cifra en cantidad se marca «N° Absoluto».</li>" +
    "</ul></div></details>" +
    "<h2>Cuando el total es pequeño</h2>" +
    "<p>Una manzana de Quilpué tiene 77 personas: ahí, <strong>una sola persona mueve el porcentaje en 1,3 puntos</strong>. En la comuna completa, con 162.559 personas, la misma persona lo mueve en 0,0006. A nivel de manzana, se recomienda revisar también «# Absoluto» antes de sacar conclusiones.</p>" +
    "<div class='destacado'><p><strong>Antes de afirmar algo con un mapa</strong>, conviene responder tres preguntas en la leyenda: ¿qué indicador es?, ¿porcentaje o cantidad?, ¿dónde caen los cortes? Y un gris no siempre es un cero: la casilla gris de la leyenda marca «0 o sin datos» (se lee al posar el cursor sobre ella, y un clic la oculta del mapa, como a cualquier tramo). El curso vuelve sobre esto más adelante.</p></div>" +
    "<div class='tarjeta'><h3>Lo que queda de este módulo</h3><ul>" +
    "<li>El mapa se arma en orden: temática e indicador, después territorio y al final nivel.</li>" +
    "<li>El nivel y el control «Ver:» recalculan los cortes; la paleta, la transparencia y el mapa base, no.</li>" +
    "<li>Antes de afirmar algo, tres preguntas en la leyenda: qué indicador es, porcentaje o cantidad, dónde caen los cortes.</li>" +
    "</ul></div>" },

{ modulo: 1, tipo: "emparejar", titulo: "Práctica: ¿dónde lo busco?",
  instruccion: "Práctica sin nota. Cada pregunta se responde con un indicador que vive en una dimensión y una temática del visualizador. Indique dónde lo buscaría.",
  pares: [
    { izq: "¿Cuántas viviendas de mi comuna se abastecen con camión aljibe?", der: "Viviendas · Fuente de agua para uso doméstico" },
    { izq: "¿Qué porcentaje de la población es inmigrante internacional?", der: "Población · Inmigración internacional" },
    { izq: "¿Cuántos hogares tienen acceso a internet?", der: "Hogares · Acceso a internet" },
    { izq: "¿Cuál es el promedio de escolaridad de las personas adultas?", der: "Población · Años de escolaridad" },
    { izq: "¿Cuántas viviendas están hacinadas?", der: "Viviendas · Espacio y ocupación de la vivienda" },
    { izq: "¿Con qué se calefaccionan los hogares de esta zona?", der: "Hogares · Energía o combustible para calefaccionar" },
    { izq: "¿Cuántas personas de 60 años o más viven en este territorio?", der: "Población · Edad" }
  ],
  cierre: "Se observa un patrón: si la pregunta cuenta <strong>personas</strong>, la dimensión es Población; si cuenta <strong>hogares</strong>, Hogares; si cuenta <strong>viviendas</strong>, Viviendas. Una pregunta mal encuadrada lleva a la temática equivocada, y a un porcentaje calculado sobre otro total." },

{ modulo: 1, tipo: "examen", titulo: "Ejercicio evaluado: ¿qué cambió en el mapa?",
  html: "<p>Diez situaciones. En las ocho primeras, alguien tocó algo y el mapa se ve distinto, aunque el dato es el mismo. Mire la <strong>leyenda</strong> y decida qué cambió: si se recalcularon sus cortes, si cambiaron solo sus colores o si no cambió ninguno de los dos. Las dos últimas son sobre porcentaje y cantidad. Este ejercicio es la evaluación del módulo.</p>" +
    "<p><strong>Elija una alternativa en cada situación:</strong></p>",
  preguntas: [
    { t: "Cambié la paleta a «Viridis (daltonismo)» para proyectar el mapa",
      opciones: [
        { t: "Se recalcularon los cortes de la leyenda" },
        { t: "Cambiaron los colores, pero no los cortes", ok: true },
        { t: "No cambiaron ni los cortes ni los colores de la leyenda" } ] },
    { t: "Moví el control «Transparencia» hasta ver las calles del fondo",
      opciones: [
        { t: "Se recalcularon los cortes de la leyenda" },
        { t: "Cambiaron los colores, pero no los cortes" },
        { t: "No cambiaron ni los cortes ni los colores de la leyenda", ok: true } ] },
    { t: "Pasé el control «Ver:» de «% Relativo» a «# Absoluto»",
      opciones: [
        { t: "Se recalcularon los cortes de la leyenda", ok: true },
        { t: "Cambiaron los colores, pero no los cortes" },
        { t: "No cambiaron ni los cortes ni los colores de la leyenda" } ] },
    { t: "Me acerqué y el nivel pasó solo de «Regiones» a «Comunas»",
      opciones: [
        { t: "Se recalcularon los cortes de la leyenda", ok: true },
        { t: "Cambiaron los colores, pero no los cortes" },
        { t: "No cambiaron ni los cortes ni los colores de la leyenda" } ] },
    { t: "Con una zona seleccionada, presioné «Filtrar distrito» y el mapa quedó solo con ese distrito",
      opciones: [
        { t: "Se recalcularon los cortes de la leyenda" },
        { t: "Cambiaron los colores, pero no los cortes" },
        { t: "No cambiaron ni los cortes ni los colores de la leyenda", ok: true } ] },
    { t: "Marqué una región en la lista de regiones y el mapa quedó filtrado en ella",
      opciones: [
        { t: "Se recalcularon los cortes de la leyenda", ok: true },
        { t: "Cambiaron los colores, pero no los cortes" },
        { t: "No cambiaron ni los cortes ni los colores de la leyenda" } ] },
    { t: "Cambié el mapa base de «Claro» a «Satélite Esri»",
      opciones: [
        { t: "Se recalcularon los cortes de la leyenda" },
        { t: "Cambiaron los colores, pero no los cortes" },
        { t: "No cambiaron ni los cortes ni los colores de la leyenda", ok: true } ] },
    { t: "Elegí «Zonas - Localidades» en el control del nivel",
      opciones: [
        { t: "Se recalcularon los cortes de la leyenda", ok: true },
        { t: "Cambiaron los colores, pero no los cortes" },
        { t: "No cambiaron ni los cortes ni los colores de la leyenda" } ] },
    { t: "Se necesita saber en qué comunas viven más personas de 60 años o más, para dimensionar cuántas habría que atender. ¿Qué posición del control «Ver:» responde esa pregunta?",
      opciones: [
        { t: "«% Relativo», que dice qué comunas tienen la población más envejecida" },
        { t: "«# Absoluto», que dice cuántas personas son en cada comuna", ok: true },
        { t: "Cualquiera de las dos posiciones: ordenan igual a las comunas" } ] },
    { t: "En el mapa por manzanas, una manzana con pocas personas aparece en el tramo más alto del porcentaje. Antes de sacar una conclusión, ¿qué se recomienda?",
      opciones: [
        { t: "Cambiar la paleta, para ver si la manzana sigue destacando" },
        { t: "Revisar también «# Absoluto»: con un total pequeño, una sola persona mueve mucho el porcentaje", ok: true },
        { t: "Nada más: el porcentaje ya corrige por el tamaño de la manzana" } ] }
  ] }
  ]
};
