const CONTENIDO = {
  id: "cl.ine.censo.visualizador-v2.M4",
  titulo: "Curso Visualizador Geográfico Censo 2024 · M4: ¿Cómo selecciono, mido o delimito un área?",
  aprobacion: 60,
  modulos: [
    {id: "B", titulo: "Presentación del módulo", color: "var(--ine-blue)"},
    {id: "M4", titulo: "¿Cómo selecciono, mido o delimito un área?", color: "var(--accent-category)"}
  ],
  pantallas: [

{ modulo: 0, tipo: "contenido", titulo: "¿Qué necesita hacer sobre el mapa?",
  html: "<p>Medir, juntar territorios, mirar alrededor de un punto: cada herramienta del visualizador responde a una pregunta distinta:</p>" +
    "<div class='dos-columnas'>" +
    "<div class='tarjeta'><h3>¿Cuánto mide?</h3><p><span class='badge badge-1'>Medir distancia y área</span></p><p>La distancia entre dos puntos. Con tres o más, el perímetro y el área.</p></div>" +
    "<div class='tarjeta'><h3>¿Cuántos son, si junto varios territorios?</h3><p><span class='badge badge-2'>Selección múltiple</span></p><p>La suma de sus cantidades, aunque no estén juntos o sean de comunas distintas.</p></div>" +
    "</div>" +
    "<div class='dos-columnas'>" +
    "<div class='tarjeta'><h3>¿Qué hay alrededor de un punto?</h3><p><span class='badge badge-3'>Buffer (radio)</span></p><p>Los territorios completos que toca un círculo del radio elegido.</p></div>" +
    "<div class='tarjeta'><h3>¿Qué hay dentro de un área que ya tengo?</h3><p><span class='badge'>Desde archivo</span></p><p>Los territorios que toca un área propia, cargada desde un archivo GeoJSON, KML o Shapefile (en .zip). Si el archivo trae puntos, se seleccionan los territorios donde se ubica cada punto.</p></div>" +
    "</div>" +
    "<figure class='captura'><div class='marco' style='max-width:400px'>" +
    "<img src='assets/capturas/v2_m4_menu_herramientas.png' alt='Barra de herramientas de la izquierda con la llave inglesa activa y su menú «Herramientas»: Medir distancia y área y Selección múltiple, desplegada en Punteo individual, Mano alzada, Rectángulo, Buffer (radio), Polígono, Desde archivo y Limpiar selección'>" +
    "</div><figcaption>Todas están en la llave inglesa de la barra izquierda, «Herramientas de análisis». «Selección múltiple» despliega sus seis formas.</figcaption></figure>" +
    "<p>Este módulo enseña a usarlas y, sobre todo, <strong>qué se puede afirmar con el número que entregan</strong>. Y una cosa que el mapa no muestra: los territorios demasiado pequeños para publicarse por separado.</p>" +
    "<div class='tarjeta'><h3>Al terminar este módulo podrá</h3><ul>" +
    "<li>Elegir la herramienta de análisis que responde cada pregunta y leer lo que suma el panel de una selección.</li>" +
    "<li>Distinguir una referencia, útil para estimar y comparar, de una medida oficial.</li>" +
    "<li>Explicar la indeterminación geográfica y distinguirla de una manzana sin datos censales.</li>" +
    "</ul><p class='detalle'>Duración aproximada: 25 a 30 minutos.</p></div>" },

{ modulo: 1, tipo: "contenido", titulo: "El recorrido, en video",
  html: "<p>Recorrido completo de las herramientas de análisis, sobre la Región Metropolitana: el menú de la llave inglesa, la selección con su suma y la medición de una distancia y de un área. Observe el clic y el doble clic de la medición: es el paso donde más se cometen errores.</p>" +
    "<div class='video-wrap'><video controls preload='none' playsinline poster='assets/video/E-R4-video.jpg'><source src='assets/video/E-R4-video.mp4' type='video/mp4'><track kind='subtitles' srclang='es' label='Español' default src='assets/video/E-R4-video.vtt'></video><div class='video-titulo'>El recorrido, en video · 1:08</div></div>",
  video: "assets/video/E-R4-video.mp4",
  duracion: "1:08" },

{ modulo: 1, tipo: "contenido", titulo: "Ejercicio práctico: dos manzanas, dos comunas",
  html: "<p>A continuación, realice el ejercicio sobre su comuna: juntar dos manzanas que no son de la misma comuna y leer qué hace el panel con ellas.</p>" +
    "<div class='mision'><div class='m-cab'>Ejercicio práctico · sobre el visualizador en vivo</div><div class='m-cuerpo'>" +
    "<ol>" +
    "<li>Abra el visualizador con el enlace de abajo y acepte las condiciones de uso. Elija la temática <strong>Edad</strong> y el indicador <strong>«Personas de 60 años o más»</strong>. Marque <strong>solo su región</strong>, sin comuna, y fije el nivel <strong>«Manzanas - Entidades»</strong>.</li>" +
    "<li>Acerque el mapa al límite entre su comuna y una vecina.</li>" +
    "<li>Abra la llave inglesa: <strong>«Selección múltiple»</strong>, <strong>«Punteo individual»</strong>. Haga clic en una manzana de su comuna y en otra de la vecina. Lea la cifra del panel derecho y lo que dice debajo.</li>" +
    "<li>El indicador se muestra en <strong>«% Relativo»</strong>. Cambie a <strong>«# Absoluto»</strong> y luego vuelva a «% Relativo». ¿Cambió la cifra del panel?</li>" +
    "<li>Cambie el indicador a <strong>«Promedio de edad»</strong>. ¿Qué dice el panel?</li>" +
    "<li>Por último, en la llave, <strong>«Medir distancia y área»</strong>: clic en una de las manzanas y doble clic en la otra. Anote la distancia.</li>" +
    "</ol>" +
    "<details class='ayuda'><summary>¿Algo no aparece como se esperaba?</summary><div class='ayuda-cuerpo'><ul>" +
    "<li><strong>No se puede seleccionar la manzana de la comuna vecina:</strong> hay una comuna marcada, y entonces solo se dibujan sus manzanas. Desmárquela y deje solo la región.</li>" +
    "<li><strong>No se ve «Selección múltiple» ni «Medir distancia y área»:</strong> están en la llave inglesa. El menú se cierra con el primer clic en el mapa; la herramienta sigue activa.</li>" +
    "<li><strong>Al pasar el cursor aparece un cuadro con el número de manzana (por ejemplo, Manzana 43), su zona, distrito y área urbana:</strong> en manzanas de aldea, distrito y aldea; en entidades rurales no aparece. Identifica la manzana, pero ese número es el de la manzana dentro de su zona, no su código. El código de 13 dígitos, Manzent, está en el panel de la derecha y en el CSV.</li>" +
    "<li><strong>No aparece «# Absoluto»:</strong> está en la leyenda, y con la tabla abierta la leyenda se oculta. Presione «Leyenda», bajo el mapa.</li>" +
    "<li><strong>La selección desapareció:</strong> se borra al cambiar de nivel. Fije el nivel antes de seleccionar.</li>" +
    "<li><strong>La distancia salió el doble y el área en cero:</strong> se hizo clic y además doble clic en el último punto. Basta el doble clic.</li>" +
    "<li><strong>Para medir de nuevo:</strong> en el panel «Medición de distancia y área», «Limpiar medición». Ahí mismo se eligen las unidades: Auto, Kilómetros o Metros.</li>" +
    "</ul></div></details>" +
    "<p><a class='enlace-externo' href='https://visualizador.ine.gob.cl/' target='_blank' rel='noopener'>Ir al visualizador</a></p>" +
    "<label for='m4-respuesta'><strong>Anote sus resultados</strong></label>" +
    "<textarea id='m4-respuesta' rows='3' style='width:100%;font:inherit;padding:10px;border:2px solid var(--c-borde);border-radius:8px;margin-top:6px' placeholder='La cifra del panel y lo que dice debajo; si cambió en # Absoluto; lo que dijo con el promedio; la distancia'></textarea>" +
    "<div class='valor-esperado'><strong>Contraste sus resultados con la pantalla siguiente.</strong> Lo que se escriba aquí no se envía ni se corrige.</div>" +
    "</div></div>" +
    "<details class='ayuda'><summary>Conceptos de esta pantalla: definiciones oficiales</summary><div class='ayuda-cuerpo'><p>Definiciones oficiales del INE. Cada enlace abre el documento (PDF) en otra pestaña, en la página citada.</p><p><strong>Manzana:</strong> «la unidad geográfica básica con fines estadísticos que conforman zonas censales en áreas urbanas y aldeas en el ámbito rural, contiene un grupo de viviendas contiguas o separadas, edificios, establecimientos y/o predios, delimitados por rasgos geográficos, culturales y naturales». <a href='https://censo2024.ine.gob.cl/wp-content/uploads/2025/12/manual_uso_microdatos_censo2024.pdf#page=20' target='_blank' rel='noopener' style='color:var(--c-azul)'>Manual de uso de microdatos, p. 20</a></p><p><strong>Entidad rural:</strong> «un asentamiento humano con población menor o igual a 1.000 habitantes, o entre 1.001 y 2.000 habitantes donde más del 50% de la población que declara haber trabajado se dedica a actividades primarias». <a href='https://censo2024.ine.gob.cl/wp-content/uploads/2025/12/manual_uso_microdatos_censo2024.pdf#page=20' target='_blank' rel='noopener' style='color:var(--c-azul)'>Manual de uso de microdatos, p. 20</a></p></div></details>" },

{ modulo: 1, tipo: "contenido", titulo: "Cómo se resuelve",
  html: "<p>Así se ve con una manzana de Quilpué y otra de Villa Alemana, una a cada lado del límite comunal:</p>" +
    "<figure class='captura'><div class='marco'>" +
    "<img src='assets/capturas/v2_m4_dos_manzanas.png' alt='Mapa de manzanas en el límite entre Quilpué y Villa Alemana, con dos manzanas vecinas seleccionadas a cada lado de la línea negra del límite comunal; a la derecha, el panel dice 2 elementos seleccionados, Quilpué, Villa Alemana, y 90 personas de 60 años o más, agregado de 2 elementos'>" +
    "<span class='rot' style='left:23%;top:30%'>1 · Una manzana de cada comuna</span>" +
    "<span class='rot' style='left:17%;top:80%'>2 · El límite comunal</span>" +
    "<span class='rot' style='left:53%;top:42%'>3 · El panel suma: 90</span>" +
    "</div><figcaption><span class='paso-num'>1</span> 39 personas de 60 años o más en la de Quilpué y 51 en la de Villa Alemana. <span class='paso-num'>2</span> La línea negra. <span class='paso-num'>3</span> «Σ Agregado de 2 elementos». Abajo, fuera de la imagen, se abre sola la «Tabla de datos · Selección actual», con un registro por manzana.</figcaption></figure>" +
    "<div class='comparacion'>" +
    "<div class='col'><h4>En «% Relativo» y en «# Absoluto»</h4><p class='cifra'>90</p><p class='detalle'>La misma cifra en los dos modos: el panel suma <strong>cantidades</strong>, nunca porcentajes. El porcentaje de las dos juntas no es la suma de sus porcentajes. En el caso de las densidades, el panel calcula la densidad del conjunto a partir del total y la superficie de lo seleccionado.</p></div>" +
    "<div class='col'><h4>Con «Promedio de edad»</h4><p class='cifra'>No suma</p><p class='detalle'>El panel dice que ese indicador no se agrega entre territorios. Es la regla del módulo 2, aplicada por la propia herramienta.</p></div>" +
    "</div>" +
    "<p><strong>Si una manzana no tiene el dato</strong>, el panel suma las que sí lo tienen y lo dice: «Σ Suma de 1 de 2 elementos (1 sin dato)». Con «Personas de 60 años o más» no apareció ninguna en Quilpué ni en Villa Alemana; con «Inmigrantes internacionales», sí.</p>" +
    "<p>La distancia medida depende de los puntos elegidos: no hay un valor correcto. Si va a un informe, hay que presentarla como lo que es: <strong>«distancia aproximada, medida sobre el Visualizador Geográfico Censo 2024»</strong>.</p>" +
    "<div class='destacado'><p><strong>Error frecuente con el doble clic:</strong> si se hace clic en el punto de llegada y después doble clic en el mismo punto, el panel cuenta el tramo de ida y vuelta. En una prueba, 61,41 km se volvieron 122,83 km, con «Área 0 m²».</p></div>" },

{ modulo: 1, tipo: "contenido", titulo: "Una referencia, no una medida oficial",
  html: "<p>Lo que entregan estas herramientas es <strong>una referencia</strong>, no una medida oficial:</p>" +
    "<div class='comparacion'>" +
    "<div class='col ok'><h4>Para esto sirve</h4><ul class='lista-limpia'>" +
    "<li>Dimensionar un sector antes de salir a terreno</li>" +
    "<li>Estimar cuánta población hay cerca de un servicio</li>" +
    "<li>Comparar dos áreas entre sí</li>" +
    "<li>Mostrar un orden de magnitud, diciendo de dónde salió</li>" +
    "</ul></div>" +
    "<div class='col no'><h4>Para esto no sirve</h4><ul class='lista-limpia'>" +
    "<li>Respaldar un deslinde</li>" +
    "<li>Acreditar una superficie ante un tercero</li>" +
    "<li>Sustentar un acto administrativo</li>" +
    "<li>Todo lo que deba resistir una impugnación</li>" +
    "</ul></div>" +
    "</div>" +
    "<h2>El buffer no recorta</h2>" +
    "<figure class='captura'><div class='marco'>" +
    "<img src='assets/capturas/v2_m4_buffer_comunas.png' alt='Mapa de la Región de Valparaíso por comunas, con Valparaíso, Concón, Viña del Mar, Quilpué, Limache y Villa Alemana contorneadas en rosado como seleccionadas; sin círculo dibujado; el panel derecho dice 6 elementos seleccionados y suma 236.208 personas de 60 años o más, agregado de 6 elementos; abajo, la tabla de la selección dice 6 registros'>" +
    "<span class='rot' style='left:3%;top:66%'>1 · Seis comunas enteras</span>" +
    "<span class='rot' style='right:22%;top:15%'>2 · El panel suma las seis: 236.208</span>" +
    "<span class='rot' style='left:56%;top:71%'>3 · La tabla: 6 registros</span>" +
    "</div><figcaption>Un radio de 8.000 metros desde un punto de la ciudad de Quilpué. <span class='paso-num'>1</span> El círculo no queda dibujado: lo que queda son las comunas que tocó, completas. <span class='paso-num'>2</span> El panel suma las seis. <span class='paso-num'>3</span> La tabla, que se abre sola, las enumera. Desde otro punto, el número de comunas cambia.</figcaption></figure>" +
    "<p>Lo seleccionado son esos territorios enteros, no la población que vive dentro del círculo.</p>" +
    "<div class='advertencia'><p><strong>El visualizador no advierte nada de esto.</strong> Si se usa la cifra, hay que indicar de dónde viene: «aproximado, medido sobre el visualizador» o «comunas que tocan un radio de ocho kilómetros».</p></div>" },

{ modulo: 1, tipo: "contenido", titulo: "Lo que el mapa no muestra",
  html: "<p>Las unidades con <strong>una a tres viviendas ocupadas con morador presente</strong> no se publican por separado: se agrupan con una unidad cercana, y sus datos pasan a la unidad resultante. El INE llama a esto <strong>indeterminación geográfica</strong>.</p>" +
    "<div class='comparacion'>" +
    "<div class='col'><h4>Antes del resguardo</h4><p class='detalle'><strong>Manzana A</strong>: 2 viviendas ocupadas<br><strong>Manzana B</strong>: 40 viviendas ocupadas</p></div>" +
    "<div class='col'><h4>Lo que publica el visualizador</h4><p class='detalle'><strong>Una sola unidad</strong>: el dibujo de A y de B, con un solo registro de 42 viviendas ocupadas. A no se puede seleccionar por separado.</p></div>" +
    "</div>" +
    "<p class='detalle'>Ejemplo con cifras inventadas. La regla viene del manual de cartografía del Censo 2024.</p>" +
    "<p>Este resguardo se puede reconocer de dos formas: <strong>en el mapa</strong>, porque el polígono de una unidad agrupada abarca más de un sector separado (aunque no todo polígono así es una unidad agrupada), y <strong>en los datos</strong>, porque no hay unidades con una a tres viviendas ocupadas: en las 2.013 manzanas de Quilpué, ninguna tiene una, dos o tres.</p>" +
    "<div class='dos-columnas' style='align-items:start'>" +
    "<div class='tarjeta'><h3>No es lo mismo que una manzana vacía</h3><p>Una manzana donde no se censó a nadie <strong>sí aparece</strong>, y el panel lo dice: «Sin datos censales». En Quilpué son 268 de 2.013.</p></div>" +
    "<figure class='captura'><div class='marco' style='max-width:290px'>" +
    "<img src='assets/capturas/v2_m4_panel_sin_datos_censales.png' alt='Panel derecho de la manzana 5801011001003 de Quilpué: sus códigos, con el distrito y la zona censal y los botones «Filtrar distrito» y «Filtrar zona»; en lugar de una cifra, «Sin datos censales»; el contexto geográfico, del país a la zona; y siete indicadores en S/D'>" +
    "</div><figcaption>Una manzana de Quilpué sin población censada.</figcaption></figure>" +
    "</div>" +
    "<div class='advertencia'><p>Si una unidad pequeña no aparece, <strong>no es un error</strong>: fue agrupada, y sus datos están en la unidad con que se agrupó. Si el análisis necesita el detalle original, el visualizador no es la fuente: hay que pedirlo por los canales del INE, con el resguardo correspondiente.</p></div>" +
    "<p class='detalle'>En el mapa aparecen también localidades y entidades llamadas «Indeterminada», con datos: son entidades rurales agrupadas por este mismo resguardo. En las manzanas urbanas, en cambio, no existe una marca que identifique la agrupación, y es a propósito: la recodificación busca «minimizar los saltos en las secuencias numéricas que podrían evidenciar la ubicación de datos indeterminados» (<a href='https://storage.googleapis.com/bktdescargascenso2024/Datos_agregados/N5_Nota%20Tecnica_indeterminacion_geografica_CPV2024.pdf#page=8' target='_blank' rel='noopener' style='color:var(--c-azul)'>Nota técnica 5, p. 8</a>). Si se usa una unidad «Indeterminada», hay que declararlo.</p>" +
    "<details class='ayuda'><summary>Conceptos de esta pantalla: definiciones oficiales</summary><div class='ayuda-cuerpo'><p>Definiciones oficiales del INE. Cada enlace abre el documento (PDF) en otra pestaña, en la página citada.</p><p><strong>Indeterminación geográfica:</strong> «la agrupación de datos espaciales, comenzando por las unidades territoriales de menor tamaño (entidades de población rural, manzanas urbanas o manzanas de aldea) y avanzando hacia niveles superiores de la división geográfica censal, con el fin de resguardar la confidencialidad de los datos en aquellas unidades con riesgo de identificación». <a href='https://storage.googleapis.com/bktdescargascenso2024/Datos_agregados/Manual_uso_cartografia_CPV2024.pdf#page=8' target='_blank' rel='noopener' style='color:var(--c-azul)'>Manual de uso de cartografía, p. 8</a></p><p><strong>Vivienda particular ocupada:</strong> «aquellas viviendas particulares en las que viven personas de manera habitual y fueron contabilizadas durante el proceso de recolección oficial de datos». <a href='https://censo2024.ine.gob.cl/wp-content/uploads/2025/03/Glosario_CPV2024-1.pdf#page=2' target='_blank' rel='noopener' style='color:var(--c-azul)'>Glosario de conceptos generales, p. 2</a></p><p><strong>Población censada:</strong> «el total de personas contabilizadas y caracterizadas socio-demográficamente en el proceso de recolección censal». <a href='https://censo2024.ine.gob.cl/wp-content/uploads/2025/03/Glosario_CPV2024-1.pdf#page=2' target='_blank' rel='noopener' style='color:var(--c-azul)'>Glosario de conceptos generales, p. 2</a></p><p><strong>No confundir con la anonimización de los microdatos:</strong> es otro resguardo, para otra base: aplica «Recodificación global» y «Supresión parcial de variables», y «se suprime la información para categorías con menos de 50 casos a nivel de comuna». <a href='https://censo2024.ine.gob.cl/wp-content/uploads/2025/12/manual_uso_microdatos_censo2024.pdf#page=46' target='_blank' rel='noopener' style='color:var(--c-azul)'>Manual de uso de microdatos, p. 46</a></p></div></details>" },

{ modulo: 1, tipo: "contenido", titulo: "Por qué una manzana aparece unida a otra",
  html: "<p>Lo mismo de la pantalla anterior, en movimiento, más dos cosas que ahí no están: con qué criterios se elige la unidad con que se agrupa y qué ley obliga a hacerlo. Si no puede reproducir el video, esto es lo que dice:</p>" +
    "<ul>" +
    "<li>Las manzanas y entidades con una a tres viviendas ocupadas con morador presente no se publican por separado: se agrupan con una unidad cercana.</li>" +
    "<li>Se agrupan con la manzana o entidad más cercana, la de menos viviendas ocupadas y, en primer lugar, dentro del mismo nivel geográfico.</li>" +
    "<li>El resultado es un polígono multiparte: varias manzanas, un solo código y una sola fila.</li>" +
    "<li>Lo exige la ley: la Ley N° 17.374, del Secreto Estadístico, y la Ley N° 19.628, sobre protección de la vida privada, obligan al INE a que ninguna información publicada permita identificar a personas ni a hogares.</li>" +
    "<li>Antes de afirmar algo sobre «esa manzana», conviene revisar si es una unidad agrupada.</li>" +
    "</ul>" +
    "<div class='tarjeta'><h3>Lo que queda de este módulo</h3><ul>" +
    "<li>El panel de una selección suma cantidades, nunca porcentajes ni promedios.</li>" +
    "<li>Lo medido o seleccionado es una referencia: hay que declarar de dónde salió.</li>" +
    "<li>Una unidad pequeña que no aparece fue agrupada con otra: no es un error.</li>" +
    "</ul></div>" +
    "<details class='ayuda'><summary>Conceptos de esta pantalla: definiciones oficiales</summary><div class='ayuda-cuerpo'><p>Definiciones oficiales del INE. Cada enlace abre el documento (PDF) en otra pestaña, en la página citada.</p><p><strong>Polígono multiparte:</strong> «Esta técnica, propia de los Sistemas de Información Geográfica (SIG), permite agrupar múltiples elementos (manzanas y entidades) en un único registro tabular». <a href='https://storage.googleapis.com/bktdescargascenso2024/Datos_agregados/Manual_uso_cartografia_CPV2024.pdf#page=9' target='_blank' rel='noopener' style='color:var(--c-azul)'>Manual de uso de cartografía, p. 9</a></p></div></details>" +
    "<div class='video-wrap'><video controls preload='none' playsinline poster='assets/video/V-indeterminacion-video.jpg'><source src='assets/video/V-indeterminacion-video.mp4' type='video/mp4'><track kind='subtitles' srclang='es' label='Español' default src='assets/video/V-indeterminacion-video.vtt'></video><div class='video-titulo'>Por qué una manzana aparece unida a otra · 2:24</div></div>",
  video: "assets/video/V-indeterminacion-video.mp4",
  duracion: "2:24" },

{ modulo: 1, tipo: "clasificar", titulo: "Práctica: ¿para qué sirve este dato?",
  html: "<p>Práctica sin nota. Seis usos posibles de lo que entregan el mapa y sus herramientas. Clasifique cada uno en uno de tres grupos:</p>" +
    "<ul>" +
    "<li><strong>Sirve como referencia:</strong> el número orienta, siempre que se diga de dónde salió.</li>" +
    "<li><strong>Exige una medida oficial:</strong> el uso necesita una medición con validez ante terceros.</li>" +
    "<li><strong>El visualizador no es la fuente:</strong> el dato que se busca no se publica en el visualizador, por resguardo de la confidencialidad, y se pide por los canales del INE.</li>" +
    "</ul>",
  instruccion: "Clasifique cada uso:",
  categorias: [
    { id: "ref", nombre: "Sirve como referencia" },
    { id: "oficial", nombre: "Exige una medida oficial" },
    { id: "fuente", nombre: "El visualizador no es la fuente" }
  ],
  fichas: [
    { t: "Estimar cuántas personas de 60 años o más viven cerca de un consultorio", cat: "ref" },
    { t: "Comparar el tamaño de dos sectores antes de salir a terreno", cat: "ref" },
    { t: "Respaldar el deslinde entre dos predios", cat: "oficial" },
    { t: "Sustentar un acto administrativo con la superficie de un sector", cat: "oficial" },
    { t: "Conocer los datos propios de una manzana con dos viviendas ocupadas, publicada unida a otra", cat: "fuente" },
    { t: "Obtener por separado los datos de cada entidad rural agrupada en una «Indeterminada»", cat: "fuente" }
  ],
  cierre: "La selección y la medición orientan: sirven para estimar y comparar, diciendo de dónde salió la cifra («aproximado, medido sobre el visualizador»). Un deslinde o un acto administrativo necesitan una medida con validez ante terceros, que el visualizador no entrega. Y una unidad con una a tres viviendas ocupadas con morador presente no se publica por separado: se agrupa con la más cercana, la de menos viviendas ocupadas, en primer lugar dentro del mismo nivel geográfico, y sus datos van en la unidad resultante. Ese detalle original no está en el visualizador: se pide por los canales del INE, con el resguardo correspondiente." },

{ modulo: 1, tipo: "examen", titulo: "Ejercicio evaluado: seleccionar, medir y agrupar",
  html: "<p>Cinco preguntas sobre lo que vio en el módulo. Elija una alternativa en cada una.</p>" +
    "<p>Este ejercicio es la evaluación del módulo: se aprueba con tres respuestas correctas.</p>",
  preguntas: [
    { t: "¿Con qué herramienta se mide una distancia o un área en el mapa?",
      opciones: [
        { t: "«Medición de distancia y área»", ok: true },
        { t: "«Selección múltiple»" },
        { t: "«Crear ficha territorial»" } ] },
    { t: "Con tres comunas seleccionadas, el panel suma sus «Personas de 60 años o más». Si se cambia el indicador a «Promedio de edad», ¿qué muestra el panel?",
      opciones: [
        { t: "La suma de los tres promedios" },
        { t: "Un aviso: ese indicador no se agrega entre territorios", ok: true },
        { t: "El promedio más alto de los tres" } ] },
    { t: "¿Para cuál de estos usos sirve una superficie medida en el visualizador?",
      opciones: [
        { t: "Acreditar la superficie de un terreno ante una notaría" },
        { t: "Fundamentar un reclamo que deba resistir una impugnación" },
        { t: "Mostrar un orden de magnitud en un informe, diciendo de dónde salió", ok: true } ] },
    { t: "El panel de una manzana de Quilpué dice «Sin datos censales». ¿Qué significa?",
      opciones: [
        { t: "Que se agrupó con otra manzana por la indeterminación geográfica" },
        { t: "Que el mapa no terminó de cargar" },
        { t: "Que en esa manzana no se censó a nadie, aunque aparece en el mapa", ok: true } ] },
    { t: "¿Por qué una manzana con una a tres viviendas ocupadas con morador presente se agrupa con otra unidad?",
      opciones: [
        { t: "Para que no se pueda identificar a quienes viven ahí: lo exige la ley del secreto estadístico", ok: true },
        { t: "Para que el mapa cargue más rápido" },
        { t: "Porque sus datos tienen errores" } ] }
  ] }
  ]
};
