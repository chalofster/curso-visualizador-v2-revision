const CONTENIDO = {
  id: "cl.ine.censo.visualizador-v2.M5",
  titulo: "Curso Visualizador Geográfico Censo 2024 · M5: ¿Cómo descargo los datos y el mapa?",
  aprobacion: 60,
  modulos: [
    {id: "B", titulo: "Presentación del módulo", color: "var(--ine-blue)"},
    {id: "M5", titulo: "¿Cómo descargo los datos y el mapa?", color: "var(--accent-category)"}
  ],
  pantallas: [

{ modulo: 0, tipo: "contenido", titulo: "Dos lugares, tres salidas",
  html: "<p>La información del visualizador se puede descargar de <strong>tres formas</strong>. Todas salen de <strong>dos lugares</strong> de la pantalla del mapa:</p>" +
    "<figure class='captura'><div class='marco'>" +
    "<img src='assets/capturas/v2_m5_dos_lugares.png' alt='Pantalla del mapa con la región de Valparaíso por comunas y la tabla de datos abierta abajo. A la izquierda, en la barra de herramientas, el botón de la cámara; bajo el mapa, el botón Tabla; en la barra de la tabla, el botón CSV y una flecha'>" +
    "<span class='rot' style='left:19.5%;top:14%'>1 · La cámara: la imagen</span>" +
    "<span class='rot' style='left:61.5%;top:66%'>2 · «Tabla»: la tabla de datos</span>" +
    "<span class='rot' style='right:1.5%;top:71.5%'>3 · Las descargas</span>" +
    "</div><figcaption><span class='paso-num'>1</span> La cámara, en la barra de la izquierda. <span class='paso-num'>2</span> El botón «Tabla», bajo el mapa, abre la tabla de datos. <span class='paso-num'>3</span> Dentro de la tabla, el botón «CSV» y la flecha «▾».</figcaption></figure>" +
    "<div class='dos-columnas'>" +
    "<div class='tarjeta'><h3>La tabla de datos</h3><ul class='lista-limpia'>" +
    "<li><strong>La tabla</strong>, para consultar los valores sin salir del visualizador</li>" +
    "<li><strong>CSV</strong>, un archivo de texto con los datos separados por punto y coma, para trabajarlos en una planilla</li>" +
    "</ul></div>" +
    "<div class='tarjeta'><h3>La cámara</h3><ul class='lista-limpia'>" +
    "<li><strong>La imagen</strong>, un archivo PNG, para pegar el mapa en un informe o una presentación</li>" +
    "</ul></div>" +
    "</div>" +
    "<div class='tarjeta'><h3>Al terminar este módulo podrá</h3><ul>" +
    "<li>Consultar la tabla de datos y descargar el CSV y la imagen del mapa</li>" +
    "<li>Comprobar que el archivo trae los territorios buscados y abrirlo bien en una planilla</li>" +
    "<li>Citar los datos con una nota al pie completa: fuente, universo y decisiones</li>" +
    "</ul><p class='detalle'>Duración aproximada: 25 a 30 minutos.</p></div>" +
    "<p>Las dos pantallas siguientes presentan cada lugar con calma. Después, el curso solo las nombra.</p>" +
    "<div class='destacado'><p><strong>Las tres tienen algo en común:</strong> traen lo que está en pantalla en el momento del clic, o solo lo seleccionado, si hay una selección. Esta idea se trabaja en todo el módulo.</p></div>" },

{ modulo: 0, tipo: "contenido", titulo: "La tabla de datos y sus descargas",
  html: "<p>La <strong>tabla de datos</strong> es la tabla de atributos del mapa: <strong>una fila por cada territorio</strong> que está en pantalla y <strong>una columna por cada indicador</strong> de la temática elegida, en cantidad y en porcentaje. Se abre con el botón «Tabla», bajo el mapa, y se cierra con la ×.</p>" +
    "<figure class='captura'><div class='marco'>" +
    "<img src='assets/capturas/v2_m5_tabla_descargas.png' alt='Extremo derecho de la barra de título de la tabla de datos: «36 registros», los botones A− y A+, el botón CSV, una flecha y la ×; debajo, las primeras filas con los valores de las comunas de Valparaíso'>" +
    "<span class='rot' style='left:50%;top:38%'>1 · Cuántas filas trae</span>" +
    "<span class='rot' style='right:8%;top:38%'>2 · «CSV»</span>" +
    "<span class='rot' style='right:1%;top:62%'>3 · «▾»: el menú</span>" +
    "</div><figcaption><span class='paso-num'>1</span> La barra de título dice cuántos registros trae. <span class='paso-num'>2</span> «CSV» descarga la tabla como archivo. <span class='paso-num'>3</span> La flecha abre el menú «Descargar CSV».</figcaption></figure>" +
    "<div class='tres-columnas'>" +
    "<div class='tarjeta'><span class='badge badge-1'>CSV</span><h3>La tabla, como archivo</h3><p>Trae las mismas filas y todas las columnas de la temática. Se abre en una planilla: el ejercicio práctico de este módulo lo hace paso a paso.</p></div>" +
    "<div class='tarjeta'><span class='badge badge-2'>▾ Descargar CSV</span><h3>Más temáticas</h3><p>La flecha junto al CSV muestra la temática activa. Con «Agregar temáticas» se marcan otras, o todas, y se descargan en el mismo archivo.</p></div>" +
    "<div class='tarjeta'><span class='badge badge-3'>500 filas</span><h3>En pantalla, hasta 500</h3><p>La tabla en pantalla muestra hasta 500 filas y lo dice donde cuenta los registros, en la barra de título («Mostrando 500 de…»). El CSV las trae todas.</p></div>" +
    "</div>" +
    "<div class='dos-columnas' style='align-items:start'>" +
    "<figure class='captura'><div class='marco' style='max-width:310px'>" +
    "<img src='assets/capturas/v2_m5_opciones_descarga.png' alt='Menú «Descargar CSV», abierto desde la flecha de la tabla: «Temática activa: Edad», el botón Agregar temáticas y el botón Descargar'>" +
    "</div><figcaption><span class='paso-num'>1</span> Al abrir la flecha: la temática activa y «Agregar temáticas».</figcaption></figure>" +
    "<figure class='captura'><div class='marco' style='max-width:310px'>" +
    "<img src='assets/capturas/v2_m5_opciones_agregar.png' alt='El mismo menú después de presionar Agregar temáticas: bajo «Seleccionar temáticas», la lista de temáticas con casillas y Edad marcada; abajo, Seleccionar todas y Descargar'>" +
    "</div><figcaption><span class='paso-num'>2</span> Con «Agregar temáticas»: las 35, cada una con su casilla, y «Seleccionar todas».</figcaption></figure>" +
    "</div>" +
    "<p>El CSV trae los valores, en cantidad y en porcentaje, pero no el dibujo de los territorios.</p>" +
    "<div class='destacado'><p><strong>¿Necesita el dibujo de los territorios para trabajar en un sistema de información geográfica (SIG), como QGIS o ArcGIS?</strong> El visualizador no lo descarga. El INE lo publica aparte, como <strong>base cartográfica censal</strong>: diez capas, de las regiones a las manzanas, en formato Geodatabase (.gdb), GeoPackage (.gpkg) o GeoParquet (.parquet). Las capas de zonas, manzanas, entidades, localidades y aldeas traen ya unidas las 189 variables del censo, así que no hace falta cruzarlas con el CSV. <a href='https://storage.googleapis.com/bktdescargascenso2024/Datos_agregados/Manual_uso_cartografia_CPV2024.pdf#page=22' target='_blank' rel='noopener' style='color:var(--c-azul)'>Manual de uso de la cartografía censal, p. 22</a> y <a href='https://storage.googleapis.com/bktdescargascenso2024/Datos_agregados/Manual_uso_cartografia_CPV2024.pdf#page=17' target='_blank' rel='noopener' style='color:var(--c-azul)'>p. 17</a></p></div>" },

{ modulo: 0, tipo: "contenido", titulo: "La imagen",
  html: "<p>La <strong>cámara</strong>, en la barra de la izquierda, exporta el mapa como <strong>imagen PNG</strong>, lista para pegar en un informe o una presentación. Al presionarla, ofrece dos caminos:</p>" +
    "<figure class='captura'><div class='marco' style='max-width:410px'>" +
    "<img src='assets/capturas/v2_m5_menu_camara.png' alt='Barra de herramientas de la izquierda con la cámara activa y su menú «Exportar mapa como PNG», con dos opciones: Exportar vista actual y Seleccionar elementos a exportar'>" +
    "</div><figcaption>El menú de la cámara, «Exportar mapa como PNG».</figcaption></figure>" +
    "<div class='comparacion'>" +
    "<div class='col'><h4>«Exportar vista actual»</h4><p class='detalle'>El mapa tal como se ve, con todos los territorios que están en pantalla.</p></div>" +
    "<div class='col'><h4>«Seleccionar elementos a exportar»</h4><p class='detalle'>Se eligen los territorios que saldrán con color: con un rectángulo, a mano alzada o uno por uno con «Punteo». La selección se suma, un contador dice cuántos van y «Exportar» genera la imagen.</p></div>" +
    "</div>" +
    "<figure class='captura'><div class='marco'>" +
    "<img src='assets/capturas/v2_m5_seleccion_banner.png' alt='Barra «Seleccione los elementos a exportar:» sobre un mapa de manzanas de Quilpué, con tres botones para elegir, el contador «11 elementos seleccionados» y el botón Exportar; las manzanas elegidas llevan un borde punteado'>" +
    "<span class='rot' style='left:40%;top:16%'>1 · Cómo elegir</span>" +
    "<span class='rot' style='left:54%;top:27%'>2 · Cuántos van</span>" +
    "<span class='rot' style='right:9%;top:16%'>3 · «Exportar»</span>" +
    "</div><figcaption><span class='paso-num'>1</span> Rectángulo, mano alzada o «Punteo», uno por uno. <span class='paso-num'>2</span> El contador suma lo que se va eligiendo. <span class='paso-num'>3</span> «Exportar» genera la imagen. Lo elegido queda con borde punteado.</figcaption></figure>" +
    "<p>Cualquiera de los dos sale con una <strong>viñeta institucional</strong>: logos, título, fuente, fecha, leyenda, simbología de límites (un recuadro «Límites» sobre el mapa, abajo a la izquierda), norte y escala. Qué dice y qué calla esa viñeta se ve más adelante, en «Lo que la imagen no dice».</p>" },

{ modulo: 1, tipo: "contenido", titulo: "El recorrido, en video",
  html: "<p>Recorrido completo por las salidas de la pantalla del mapa: la tabla, la imagen (completa o solo una parte) y el CSV, con la Región Metropolitana y el nivel fijado en «Comunas».</p>" +
    "<div class='video-wrap'><video controls preload='none' playsinline poster='assets/video/E-R5-video.jpg'><source src='assets/video/E-R5-video.mp4' type='video/mp4'><track kind='subtitles' srclang='es' label='Español' default src='assets/video/E-R5-video.vtt'></video><div class='video-titulo'>El recorrido, en video · 1:13</div></div>",
  video: "assets/video/E-R5-video.mp4",
  duracion: "1:13" },

{ modulo: 1, tipo: "contenido", titulo: "Ejercicio práctico: descargar, abrir y citar",
  html: "<p>Última salida al visualizador del curso. En este ejercicio se descargan los datos de las comunas de la región, se abren en una planilla y se escribe la nota al pie con que se citarían en un informe.</p>" +
    "<div class='mision'><div class='m-cab'>Ejercicio práctico · sobre el visualizador en vivo</div><div class='m-cuerpo'>" +
    "<ol>" +
    "<li>Abra el visualizador con el enlace de abajo. La primera vez pide aceptar las condiciones de uso: marque la casilla «He leído y acepto las condiciones de uso» y presione <strong>«Aceptar»</strong>.</li>" +
    "<li>Elija la temática <strong>Edad</strong> y el indicador <strong>«Personas de 60 años o más»</strong>.</li>" +
    "<li>Marque <strong>su región</strong> y fije el nivel <strong>«Comunas»</strong>.</li>" +
    "<li>Abra <strong>«Tabla»</strong> y anote cuántos registros dice su barra de título.</li>" +
    "<li>Descargue con <strong>«CSV»</strong> y ábralo en una planilla, como muestra el esquema de abajo. Cuente las filas de datos, sin el encabezado ni las dos líneas del final: ¿son todas las comunas de su región?</li>" +
    "<li>Exporte la imagen con la cámara, <strong>«Exportar vista actual»</strong>, y lea la viñeta.</li>" +
    "<li>Escriba la nota al pie con que citaría el CSV.</li>" +
    "</ol>" +
    "</div></div>" +
    "<p><strong>Del CSV a una planilla, en cuatro pasos:</strong></p>" +
    "<ol class='flujo'>" +
    "<li><span class='paso-num'>1</span><strong>Doble clic</strong>Con la configuración de Chile, el archivo se abre con una columna por dato.</li>" +
    "<li class='fuera'><span class='paso-num'>2</span><span class='etiqueta'>Solo si falla</span><strong>¿Todo en una columna?</strong>En una planilla en blanco, pestaña «Datos», la opción para importar desde texto o CSV (su nombre cambia según la versión de Excel). Elija el archivo; como delimitador, el punto y coma, y como origen del archivo, UTF-8. Después, cargue los datos.</li>" +
    "<li><span class='paso-num'>3</span><strong>Contar las filas</strong>Sin el encabezado ni las dos líneas del final: una en blanco y la nota de los símbolos «*» y «-». Compararlas con los registros de la tabla y con las comunas de la región.</li>" +
    "<li><span class='paso-num'>4</span><strong>Guardarlo como libro</strong>Si se va a trabajar, conviene guardarlo en formato de Excel: el CSV no conserva formatos.</li>" +
    "</ol>" +
    "<details class='ayuda'><summary>¿Algo no aparece como se esperaba?</summary><div class='ayuda-cuerpo'><ul>" +
    "<li><strong>No se ve el botón «CSV»:</strong> está dentro de la tabla. Abra «Tabla» primero.</li>" +
    "<li><strong>El archivo trae menos comunas que la región:</strong> trae las que estaban en pantalla. Aleje el mapa hasta ver la región completa y descárguelo de nuevo. En una prueba con Valparaíso, Isla de Pascua y Juan Fernández quedaron fuera de la vista de la región: el archivo trajo 36 de 38.</li>" +
    "<li><strong>El número de registros no cambia al mover el mapa:</strong> muévalo un poco más; la tabla se pone al día.</li>" +
    "<li><strong>Al contar salen dos filas de más:</strong> el archivo termina con una línea en blanco y la nota «* Valor no disponible por control de divulgación. - No aplica o sin datos censales.» No son territorios.</li>" +
    "<li><strong>El archivo trae solo las columnas con los nombres y códigos del territorio:</strong> no había temática elegida. Elíjala antes de descargar.</li>" +
    "</ul></div></details>" +
    "<p><a class='enlace-externo' href='https://visualizador.ine.gob.cl/' target='_blank' rel='noopener'>Ir al visualizador</a></p>" +
    "<label for='m5-respuesta'><strong>Su nota al pie</strong></label>" +
    "<textarea id='m5-respuesta' rows='4' style='width:100%;font:inherit;padding:10px;border:2px solid var(--c-borde);border-radius:8px;margin-top:6px' placeholder='Fuente, territorios, indicador, y si son porcentajes o cantidades'></textarea>" +
    "<div class='valor-esperado'><strong>Contraste su nota con la pantalla siguiente.</strong> Lo que se escriba aquí no se envía ni se corrige.</div>" },

{ modulo: 1, tipo: "contenido", titulo: "Cómo se resuelve",
  html: "<p>Lo primero era <strong>contar las filas</strong>. El CSV trae las comunas que estaban en pantalla, no todas las de la región marcada, y no lo advierte. Con Valparaíso:</p>" +
    "<figure class='barras-par'><div class='bp-paneles'>" +
    "<div class='bp-panel'><p class='bp-titulo'>La región entera en pantalla<span>Como la deja el visualizador al marcarla</span></p>" +
    "<div class='bp-fila'><span class='bp-etq'>La región</span><span class='bp-pista'><span class='bp-barra bp-c' style='width:66%'></span><span class='bp-valor'>38</span></span></div>" +
    "<div class='bp-fila'><span class='bp-etq'>El CSV</span><span class='bp-pista'><span class='bp-barra bp-a' style='width:62.5%'></span><span class='bp-valor'>36</span></span></div>" +
    "</div>" +
    "<div class='bp-panel'><p class='bp-titulo'>Acercado a Quilpué<span>Con la misma región marcada</span></p>" +
    "<div class='bp-fila'><span class='bp-etq'>La región</span><span class='bp-pista'><span class='bp-barra bp-c' style='width:66%'></span><span class='bp-valor'>38</span></span></div>" +
    "<div class='bp-fila'><span class='bp-etq'>El CSV</span><span class='bp-pista'><span class='bp-barra bp-a' style='width:19.1%'></span><span class='bp-valor'>11</span></span></div>" +
    "</div></div>" +
    "<figcaption>Comunas de la Región de Valparaíso y filas de datos del CSV (sin el encabezado ni las dos líneas de la nota final), en la misma escala. En la vista de la región faltan Isla de Pascua y Juan Fernández, que quedan fuera de la pantalla. Con otra pantalla o con otro acercamiento cambian los números, no el mecanismo.</figcaption></figure>" +
    "<div class='comparacion'>" +
    "<div class='col'><h4>Lo que pone la imagen</h4><ul class='lista-limpia'>" +
    "<li>«Fuente: INE · Censo de Población y Vivienda 2024»</li>" +
    "<li>El nivel y el indicador: «Comunas · Personas de 60 años o más»</li>" +
    "<li>Leyenda, simbología de límites, norte, escala y sistema de referencia</li>" +
    "</ul></div>" +
    "<div class='col'><h4>Lo que solo pone quien la usa</h4><ul class='lista-limpia'>" +
    "<li>Qué territorio se filtró y cuántos trae el archivo</li>" +
    "<li>Si son porcentajes o cantidades</li>" +
    "<li>Que el dato es del Censo 2024, aunque la imagen traiga la fecha de hoy</li>" +
    "</ul></div>" +
    "</div>" +
    "<p><strong>Una nota al pie completa tiene tres partes:</strong></p>" +
    "<div class='destacado'><p><span class='badge badge-1'>1 · Fuente</span> Fuente: INE, Censo de Población y Vivienda 2024, consultado en el Visualizador Geográfico Censo 2024 el 13 de octubre de 2026.</p>" +
    "<p><span class='badge badge-2'>2 · Universo</span> Comunas de la Región de Valparaíso: 36 de 38; no incluye Isla de Pascua ni Juan Fernández.</p>" +
    "<p><span class='badge badge-3'>3 · Decisiones</span> Personas de 60 años o más, como porcentaje de la población de cada comuna.</p></div>" },

{ modulo: 1, tipo: "contenido", titulo: "Lo que la imagen no dice",
  html: "<p>La viñeta de la imagen trae fuente, fecha, leyenda, simbología de límites, norte y escala. Lo que no trae es <strong>cómo se armó el mapa</strong>. La misma imagen, exportada en los dos modos:</p>" +
    "<div class='dos-columnas'>" +
    "<figure class='captura'><div class='marco'>" +
    "<img src='assets/capturas/v2_m5_vineta_relativo.png' alt='Viñeta de la imagen exportada en porcentaje: título «Regiones · Personas de 60 años o más», leyenda que termina en 23,3 % y tabla encabezada por Ñuble, 23,3 %'>" +
    "<span class='rot' style='left:55%;top:11%'>1 · El título</span>" +
    "<span class='rot' style='left:42%;top:23.5%'>2 · Leyenda en %</span>" +
    "<span class='rot' style='left:40%;top:42.5%'>3 · Ñuble primero</span>" +
    "</div><figcaption>«% Relativo».</figcaption></figure>" +
    "<figure class='captura'><div class='marco'>" +
    "<img src='assets/capturas/v2_m5_vineta_absoluto.png' alt='Viñeta de la imagen exportada en cantidad: el mismo título, leyenda que termina en 1.392.757 y tabla encabezada por Metropolitana de Santiago, 1.392.757'>" +
    "<span class='rot' style='left:55%;top:11%'>1 · El mismo título</span>" +
    "<span class='rot' style='left:42%;top:23.5%'>2 · Leyenda en personas</span>" +
    "<span class='rot' style='left:40%;top:42.5%'>3 · Santiago primero</span>" +
    "</div><figcaption>«# Absoluto».</figcaption></figure>" +
    "</div>" +
    "<p>Cambian los colores, la leyenda y el orden de la tabla. <strong>El título y el nombre del archivo no cambian</strong>: en las dos imágenes, el título dice «Regiones · Personas de 60 años o más» y el archivo se llama «CPV24_RCL_Regiones_edad_60_mas.png».</p>" +
    "<div class='advertencia'><p><strong>Quien reciba la imagen solo puede deducir el modo por el formato de los números.</strong> Hay que escribirlo en el texto que la acompaña: «en porcentaje de la población de cada región» o «en número de personas».</p></div>" +
    "<h2>Si se exporta solo una parte</h2>" +
    "<figure class='captura'><div class='marco'>" +
    "<img src='assets/capturas/v2_m5_png_seleccion.png' alt='Imagen exportada con «Seleccionar elementos a exportar»: el mapa se encuadra en un grupo de manzanas del centro de Quilpué, las únicas con color; a la izquierda, la viñeta con una tabla de esas manzanas'>" +
    "</div><figcaption>Con «Seleccionar elementos a exportar», la imagen se encuadra en lo elegido y su tabla lo enumera, una manzana por fila. El título no dice que es una selección.</figcaption></figure>" +
    "<div class='comparacion'>" +
    "<div class='col ok'><h4>La viñeta dice</h4><ul class='lista-limpia'>" +
    "<li>El nivel y el indicador</li>" +
    "<li>La fuente: INE, Censo 2024</li>" +
    "<li>La fecha de exportación</li>" +
    "</ul></div>" +
    "<div class='col no'><h4>La viñeta calla</h4><ul class='lista-limpia'>" +
    "<li>Qué territorio se filtró</li>" +
    "<li>Si es porcentaje o cantidad</li>" +
    "<li>Que es una selección, y no la vista completa</li>" +
    "</ul></div>" +
    "</div>" },

{ modulo: 1, tipo: "contenido", titulo: "Se descarga solo lo que está en pantalla",
  html: "<p>Las salidas leen el mapa en el momento del clic: traen <strong>los territorios que están en pantalla</strong>, no los marcados en el filtro. El filtro nombra unidades de la <strong>división político-administrativa (DPA)</strong>: una región, sus comunas. La salida trae solo las que se ven. Cinco casos; con otra pantalla o con otro acercamiento cambian los números, no el mecanismo.</p>" +
    "<div class='grafico'>" +
    "<p class='g-titulo'>Frente a la DPA: lo marcado y lo que trajo</p>" +
    "<div class='g-fila' style='flex-wrap:wrap;gap:4px 10px;margin:14px 0'>" +
    "<span style='flex:1 1 100%;font-size:13.5px'><strong>CSV · Valparaíso, como la deja el visualizador</strong></span>" +
    "<span class='g-barra-wrap' style='display:flex;overflow:hidden'><span class='g-barra' style='width:94.7%;background:var(--c-azul)'>36</span></span>" +
    "<span class='g-eti' style='width:8em;text-align:left'>de 38 comunas</span>" +
    "<span style='flex:1 1 100%;font-size:12.5px;color:var(--c-texto-suave)'>Faltaron 2: Isla de Pascua y Juan Fernández, fuera de la pantalla</span>" +
    "</div>" +
    "<div class='g-fila' style='flex-wrap:wrap;gap:4px 10px;margin:14px 0'>" +
    "<span style='flex:1 1 100%;font-size:13.5px'><strong>CSV · Valparaíso, acercado a Quilpué</strong></span>" +
    "<span class='g-barra-wrap' style='display:flex;overflow:hidden'><span class='g-barra' style='width:28.9%;background:var(--c-azul)'>11</span></span>" +
    "<span class='g-eti' style='width:8em;text-align:left'>de 38 comunas</span>" +
    "<span style='flex:1 1 100%;font-size:12.5px;color:var(--c-texto-suave)'>Faltaron 27: las que quedaron fuera del acercamiento</span>" +
    "</div>" +
    "<div class='g-fila' style='flex-wrap:wrap;gap:4px 10px;margin:14px 0'>" +
    "<span style='flex:1 1 100%;font-size:13.5px'><strong>Imagen · comunas de todo el país</strong></span>" +
    "<span class='g-barra-wrap' style='display:flex;overflow:hidden'><span class='g-barra' style='width:17.4%;background:var(--c-azul)'>60</span></span>" +
    "<span class='g-eti' style='width:8em;text-align:left'>de 345 comunas</span>" +
    "<span style='flex:1 1 100%;font-size:12.5px;color:var(--c-texto-suave)'>Faltaron 285, todas con menor porcentaje de personas de 60 años o más: la tabla de la imagen trae solo las de mayor valor</span>" +
    "</div>" +
    "<p class='g-titulo' style='margin-top:22px'>Frente a la pantalla: lo que se veía y lo que trajo</p>" +
    "<div class='g-fila' style='flex-wrap:wrap;gap:4px 10px;margin:14px 0'>" +
    "<span style='flex:1 1 100%;font-size:13.5px'><strong>CSV · manzanas de Quilpué, de cerca</strong></span>" +
    "<span class='g-barra-wrap' style='display:flex;overflow:hidden'><span class='g-barra' style='width:87%;background:var(--c-azul)'>87</span></span>" +
    "<span class='g-eti' style='width:8em;text-align:left'>de 100 manzanas</span>" +
    "<span style='flex:1 1 100%;font-size:12.5px;color:var(--c-texto-suave)'>Faltaron 13: las que quedaban bajo el panel de la izquierda</span>" +
    "</div>" +
    "<div class='g-fila' style='flex-wrap:wrap;gap:4px 10px;margin:14px 0'>" +
    "<span style='flex:1 1 100%;font-size:13.5px'><strong>Tabla en pantalla · manzanas de Quilpué, más de lejos</strong></span>" +
    "<span class='g-barra-wrap' style='display:flex;overflow:hidden'><span class='g-barra' style='width:38.7%;background:var(--c-azul)'>500</span></span>" +
    "<span class='g-eti' style='width:8em;text-align:left'>de 1.291 manzanas</span>" +
    "<span style='flex:1 1 100%;font-size:12.5px;color:var(--c-texto-suave)'>La tabla dice «Mostrando 500 de 1291 registros». El CSV, en cambio, trae las 1.291</span>" +
    "</div>" +
    "<p class='g-nota'>Cada barra completa es lo marcado o lo que se veía; la parte azul, lo que trajo la salida; la parte clara, lo que faltó.</p>" +
    "</div>" +
    "<div class='advertencia'><p><strong>La tabla de la imagen no es un ranking del país.</strong> Trae las comunas de mayor valor que caben, agrupadas por región, y lo dice al pie: «Se muestran los 60 de mayor valor, de 345 elementos visibles». Si se recorta la imagen o se copia la tabla, esa nota se pierde: hay que escribirla aparte.</p></div>" +
    "<div class='destacado'><p><strong>Antes de usar un archivo, cuente sus filas de datos</strong> (sin el encabezado ni la nota final) y compárelas con los territorios buscados. Si faltan, aleje el mapa hasta tenerlos todos en pantalla y descárguelo de nuevo.</p></div>" +
    "<details class='ayuda'><summary>Un caso más: una selección se llama igual que la región</summary><div class='ayuda-cuerpo'><p>Si se seleccionan tres comunas y se descarga, el archivo trae solo esas tres filas, pero se llama como el de toda la región: «CPV24_R05_Comunas_edad.csv». El nombre no lo dice; la nota al pie sí.</p></div></details>" +
    "<p><strong>Lo oculto tampoco se descarga.</strong> Si en la leyenda se ocultó un tramo, o si se filtró un distrito o una zona, esos territorios no entran en la tabla ni en el CSV. En las zonas de Quilpué, ocultar el tramo más alto baja la tabla de 56 a 46 registros. Antes de descargar, revise que la leyenda no tenga tramos rayados y que sobre el mapa no esté el aviso «Filtro: …».</p>" +
    "<div class='destacado'><p><strong>Para copiar y completar:</strong></p>" +
    "<p>Fuente: INE, Censo de Población y Vivienda 2024, consultado en el Visualizador Geográfico Censo 2024 el [fecha]. [Nivel y territorios: cuántos y cuáles]. [Indicador], en [porcentaje de… / número de…].</p></div>" },

{ modulo: 1, tipo: "contenido", titulo: "Del CSV a la planilla",
  html: "<p>Abierto en la planilla, el CSV es la tabla de datos con otro formato. Antes de trabajar con él, revise tres cosas.</p>" +
    "<h2>1 · Que cada dato quede en su columna</h2>" +
    "<div class='comparacion'>" +
    "<div class='col ok'><h4>Bien abierto</h4><div class='tabla-wrap'><table class='tabla'>" +
    "<thead><tr><th scope='col'>Región</th><th scope='col'>Cód.Reg.</th><th scope='col'>…</th><th scope='col'>% Personas de 60 años o más</th></tr></thead>" +
    "<tbody><tr><td>Arica y Parinacota</td><td>15</td><td>…</td><td>17,8</td></tr></tbody></table></div>" +
    "<p class='detalle'>Una columna por dato; entre el código y el porcentaje van el promedio de edad y los otros tramos. El porcentaje viene sin el signo %: está en el nombre de la columna.</p></div>" +
    "<div class='col no'><h4>Todo en una columna</h4><p class='detalle'>Arica y Parinacota;15;36,4;15757;6,4;28473;11,6;…</p>" +
    "<p class='detalle'>La planilla no reconoció el punto y coma. Impórtelo desde la pestaña «Datos», como en el paso 2 del ejercicio práctico.</p></div>" +
    "</div>" +
    "<h2>2 · Que los códigos se lean enteros</h2>" +
    "<div class='comparacion'>" +
    "<div class='col no'><h4>Lo que se ve</h4><p class='cifra'>5,8011E+12</p><p class='detalle'>La columna «Manzent», en un CSV de manzanas</p></div>" +
    "<div class='col ok'><h4>Lo que es</h4><p class='cifra'>5801121001008</p><p class='detalle'>El código de 13 dígitos de la manzana</p></div>" +
    "</div>" +
    "<p>El valor está completo; solo se muestra abreviado. Seleccione cada columna, abra «Formato de celdas...» con el botón derecho y elija «Número», con 0 decimales.</p>" +
    "<details class='ayuda'><summary>Otro código que se abrevia: «ID_Entidad»</summary><div class='ayuda-cuerpo'><p>Lo mismo pasa con «ID_Entidad», el código de 12 dígitos de la entidad, que se ve «5,801E+11». Se corrige igual, con el formato «Número».</p></div></details>" +
    "<h2>3 · Que «-» y «*» no se lean como cero</h2>" +
    "<div class='tabla-wrap'><table class='tabla'>" +
    "<thead><tr><th scope='col'>Manzent</th><th scope='col'>Promedio de edad</th><th scope='col'>Personas de 60 años o más</th><th scope='col'>% Personas de 60 años o más</th></tr></thead>" +
    "<tbody><tr><td>5801101003038</td><td>-</td><td>-</td><td>-</td></tr></tbody></table></div>" +
    "<p>Es una manzana de Quilpué sin datos censales: sus 15 columnas de indicadores dicen «-». Cuando el dato está protegido, la celda dice «*». La última línea del archivo explica los dos: «* Valor no disponible por control de divulgación. - No aplica o sin datos censales.» <strong>Ninguno de los dos es un cero</strong>: no hay que reemplazarlos por cero al sumar ni al promediar y, si los hay, conviene decirlo en la nota.</p>" +
    "<div class='advertencia'><p><strong>Filas «Indeterminada».</strong> En algunas comunas aparece una entidad o localidad llamada «Indeterminada»: son entidades rurales que se agruparon para resguardar la confidencialidad. En las manzanas urbanas, en cambio, no existe una marca que identifique la agrupación, y es a propósito: que esa fila no aparezca no prueba que no haya unidades agrupadas. La fila «Indeterminada» viaja como cualquier otra. Antes de sumar o comparar manzanas, búsquela y declare si la incluyó.</p></div>" +
    "<div class='tarjeta'><h3>Lo que queda de este módulo</h3><ul>" +
    "<li>Las salidas traen lo que está en pantalla o seleccionado.</li>" +
    "<li>«-» y «*» no son cero.</li>" +
    "<li>La nota al pie lleva fuente, universo y decisiones.</li>" +
    "</ul></div>" +
    "<h2>Cinco preguntas, cinco hábitos</h2>" +
    "<div class='tabla-wrap'><table class='tabla'>" +
    "<thead><tr><th scope='col'>Pregunta</th><th scope='col'>Hábito</th></tr></thead><tbody>" +
    "<tr><td>¿Cómo veo un indicador en mi comuna?</td><td>Leer la leyenda antes que el color</td></tr>" +
    "<tr><td>¿Cómo armo mi ficha territorial?</td><td>Ver si la cifra se cuenta o se calcula</td></tr>" +
    "<tr><td>¿Cómo comparo dos indicadores?</td><td>Declarar nivel y filtro; coincidir no es causar</td></tr>" +
    "<tr><td>¿Cómo selecciono, mido o delimito un área?</td><td>Presentar lo medido como referencia</td></tr>" +
    "<tr><td>¿Cómo descargo los datos y el mapa?</td><td>Contar filas y citar fuente, universo y decisiones</td></tr>" +
    "</tbody></table></div>" +
    "<details class='ayuda'><summary>Conceptos de esta pantalla: definiciones oficiales</summary><div class='ayuda-cuerpo'><p>Definiciones oficiales del INE. Cada enlace abre el documento (PDF) en otra pestaña, en la página citada.</p><p><strong>Manzana:</strong> «la unidad geográfica básica con fines estadísticos que conforman zonas censales en áreas urbanas y aldeas en el ámbito rural, contiene un grupo de viviendas contiguas o separadas, edificios, establecimientos y/o predios, delimitados por rasgos geográficos, culturales y naturales». <a href='https://censo2024.ine.gob.cl/wp-content/uploads/2025/12/manual_uso_microdatos_censo2024.pdf#page=20' target='_blank' rel='noopener' style='color:var(--c-azul)'>Manual de uso de microdatos, p. 20</a></p><p><strong>Entidad rural:</strong> «un asentamiento humano con población menor o igual a 1.000 habitantes, o entre 1.001 y 2.000 habitantes donde más del 50% de la población que declara haber trabajado se dedica a actividades primarias». <a href='https://censo2024.ine.gob.cl/wp-content/uploads/2025/12/manual_uso_microdatos_censo2024.pdf#page=20' target='_blank' rel='noopener' style='color:var(--c-azul)'>Manual de uso de microdatos, p. 20</a></p><p><strong>«Indeterminada»:</strong> cuando una entidad rural se agrupa por este resguardo, su categoría pasa a «Indeterminada» y su nombre a «INDETERMINADA»; si la agrupación junta entidades de localidades distintas, se crea una localidad indeterminada. <a href='https://storage.googleapis.com/bktdescargascenso2024/Datos_agregados/N5_Nota%20Tecnica_indeterminacion_geografica_CPV2024.pdf#page=6' target='_blank' rel='noopener' style='color:var(--c-azul)'>Nota técnica 5, p. 6</a> y <a href='https://storage.googleapis.com/bktdescargascenso2024/Datos_agregados/N5_Nota%20Tecnica_indeterminacion_geografica_CPV2024.pdf#page=8' target='_blank' rel='noopener' style='color:var(--c-azul)'>p. 8</a></p></div></details>" },

{ modulo: 1, tipo: "vf", titulo: "Práctica: antes de usar el archivo",
  html: "<p>Práctica sin nota. Seis afirmaciones sobre lo que traen las salidas del visualizador y cómo se citan. Decida si cada una es verdadera o falsa: al responder, aparece la explicación. Después viene el ejercicio evaluado.</p>",
  items: [
    { t: "Esta nota al pie está completa: «Fuente: INE, Censo de Población y Vivienda 2024, consultado en el Visualizador Geográfico Censo 2024 el 13 de octubre de 2026. Personas de 60 años o más, como porcentaje de la población de cada comuna.»", v: false,
      retro: "Tiene la fuente y las decisiones, pero le falta el universo: qué territorios trae el archivo y cuántos. Por ejemplo: «Comunas de la Región de Valparaíso: 36 de 38; no incluye Isla de Pascua ni Juan Fernández»." },
    { t: "Esta nota al pie está completa: «Fuente: INE, Censo de Población y Vivienda 2024, consultado en el Visualizador Geográfico Censo 2024 el 13 de octubre de 2026. Comunas de la Región de Valparaíso: 36 de 38; no incluye Isla de Pascua ni Juan Fernández. Personas de 60 años o más, en número de personas.»", v: true,
      retro: "Tiene las tres partes: fuente, universo y decisiones. Dice, además, que son cantidades, algo que ni la imagen ni el nombre del archivo dicen." },
    { t: "Una imagen exportada con «Seleccionar elementos a exportar» dice en su título que es una selección.", v: false,
      retro: "El título dice el nivel y el indicador, no que es una selección. La imagen se encuadra en lo elegido y su tabla lo enumera, pero que es una selección lo tiene que escribir quien la use." },
    { t: "Si la tabla en pantalla dice «Mostrando 500 de 1291 registros», el CSV trae igual los 1.291.", v: true,
      retro: "La tabla en pantalla muestra hasta 500 filas y lo avisa en su barra de título. El CSV trae todas las del mapa en pantalla." },
    { t: "En el CSV, «-» y «*» no se reemplazan por cero al sumar ni al promediar.", v: true,
      retro: "«-» es «No aplica o sin datos censales» y «*», «Valor no disponible por control de divulgación». Ninguno de los dos es un cero; si los hay, conviene decirlo en la nota." },
    { t: "Si en un CSV de manzanas urbanas no aparece ninguna fila «Indeterminada», no hay unidades agrupadas.", v: false,
      retro: "En las manzanas urbanas no existe una marca que identifique la agrupación, y es a propósito. Que no haya una fila «Indeterminada» no prueba que no haya unidades agrupadas.<br><br><strong>En las seis:</strong> un archivo o una imagen traen datos, pero no cómo se produjeron. Contar las filas, leer cada símbolo como lo que es y escribir en la nota la fuente, el universo y las decisiones permite que otra persona pueda verificar los datos." }
  ] },

{ modulo: 1, tipo: "examen", titulo: "Ejercicio evaluado: lo que se encuentra al abrir el archivo",
  html: "<p>Ocho cosas que se pueden encontrar al descargar datos del visualizador y abrirlos. Para cada una, elija lo que significa o lo que hay que hacer. Este ejercicio es la evaluación del módulo.</p>",
  preguntas: [
    { t: "La región tiene 38 comunas y el CSV trae 36 filas de datos",
      opciones: [
        { t: "Importarlo desde la pestaña «Datos», con el punto y coma como delimitador" },
        { t: "Trae lo que estaba en pantalla: alejarse y descargarlo de nuevo, o decirlo en la nota", ok: true },
        { t: "Es un dato protegido: no contarlo como cero y decirlo en la nota" },
        { t: "Escribir en el texto si son porcentajes o personas" } ] },
    { t: "Todo quedó en la primera columna, separado por punto y coma",
      opciones: [
        { t: "Darle a la columna el formato «Número», con 0 decimales" },
        { t: "Es un porcentaje: el signo está en el nombre de la columna" },
        { t: "Presionar «Agregar temáticas», marcarlas y descargar" },
        { t: "Importarlo desde la pestaña «Datos», con el punto y coma como delimitador", ok: true } ] },
    { t: "El código de manzana se ve «5,8011E+12»",
      opciones: [
        { t: "Darle a la columna el formato «Número», con 0 decimales", ok: true },
        { t: "Es un dato protegido: no contarlo como cero y decirlo en la nota" },
        { t: "Escribir en el texto si son porcentajes o personas" },
        { t: "Trae lo que estaba en pantalla: alejarse y descargarlo de nuevo, o decirlo en la nota" } ] },
    { t: "En algunas celdas aparece «*» en vez de un número",
      opciones: [
        { t: "Es un porcentaje: el signo está en el nombre de la columna" },
        { t: "Presionar «Agregar temáticas», marcarlas y descargar" },
        { t: "Es un dato protegido: no contarlo como cero y decirlo en la nota", ok: true },
        { t: "Importarlo desde la pestaña «Datos», con el punto y coma como delimitador" } ] },
    { t: "La columna «% Personas de 60 años o más» dice 17,8, sin el signo",
      opciones: [
        { t: "Escribir en el texto si son porcentajes o personas" },
        { t: "Trae lo que estaba en pantalla: alejarse y descargarlo de nuevo, o decirlo en la nota" },
        { t: "Darle a la columna el formato «Número», con 0 decimales" },
        { t: "Es un porcentaje: el signo está en el nombre de la columna", ok: true } ] },
    { t: "El mapa exportado en «% Relativo» y en «# Absoluto» tiene el mismo título",
      opciones: [
        { t: "Presionar «Agregar temáticas», marcarlas y descargar" },
        { t: "Escribir en el texto si son porcentajes o personas", ok: true },
        { t: "Importarlo desde la pestaña «Datos», con el punto y coma como delimitador" },
        { t: "Es un dato protegido: no contarlo como cero y decirlo en la nota" } ] },
    { t: "Se necesitan dos temáticas en el mismo archivo y la flecha del CSV solo muestra la temática activa",
      opciones: [
        { t: "Trae lo que estaba en pantalla: alejarse y descargarlo de nuevo, o decirlo en la nota" },
        { t: "Darle a la columna el formato «Número», con 0 decimales" },
        { t: "Presionar «Agregar temáticas», marcarlas y descargar", ok: true },
        { t: "Es un porcentaje: el signo está en el nombre de la columna" } ] },
    { t: "El CSV de las zonas de una comuna trae menos filas que zonas tiene la comuna, y en la leyenda hay un tramo rayado",
      opciones: [
        { t: "Lo oculto no se descarga: mostrar el tramo y descargarlo de nuevo, o decirlo en la nota", ok: true },
        { t: "Trae lo que estaba en pantalla: alejarse y descargarlo de nuevo, o decirlo en la nota" },
        { t: "Es un dato protegido: no contarlo como cero y decirlo en la nota" },
        { t: "Presionar «Agregar temáticas», marcarlas y descargar" } ] }
  ] }
  ]
};
