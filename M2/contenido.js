const CONTENIDO = {
  id: "cl.ine.censo.visualizador-v2.M2",
  titulo: "Curso Visualizador Geográfico Censo 2024 · M2: ¿Cómo armo mi ficha territorial?",
  aprobacion: 60,
  modulos: [
    {id: "B", titulo: "Presentación del módulo", color: "var(--ine-blue)"},
    {id: "M2", titulo: "¿Cómo armo mi ficha territorial?", color: "var(--accent-category)"}
  ],
  pantallas: [

{ modulo: 0, tipo: "contenido", titulo: "Presentación del módulo",
  html: "<p>La <strong>ficha territorial</strong> es el perfil completo de un territorio: sus cifras principales, cada una junto a la del territorio que lo contiene y, en comunas y regiones, la del país. Se abre desde el mapa con <strong>«Crear ficha territorial»</strong>, en una pestaña aparte, y sirve para los nueve niveles, del país a la manzana.</p>" +
    "<figure class='captura'><div class='marco'>" +
    "<img src='assets/capturas/v2_m2_ficha_partes.png' alt='Parte superior de la ficha territorial de Quilpué: arriba, el territorio puesto y el botón Agregar territorio; la barra con nivel geográfico, Cómo utilizar la ficha, Exportar PDF y compartir; a la izquierda, la biblioteca de indicadores; al centro, el resumen en palabras, la barra de secciones y el comienzo del Resumen, con la × que lo cierra y sus primeras cuatro cifras, cada una con su región y su país'>" +
    "<span class='rot' style='right:8%;top:1.5%'>1 · «Agregar territorio»</span>" +
    "<span class='rot' style='right:17.5%;top:10%'>2 · «Cómo utilizar la ficha»</span>" +
    "<span class='rot' style='right:1%;top:16.5%'>3 · PDF y compartir</span>" +
    "<span class='rot' style='left:1%;top:52%'>4 · La biblioteca</span>" +
    "<span class='rot' style='left:66%;top:23.5%'>5 · El resumen en palabras</span>" +
    "<span class='rot' style='right:69.5%;top:89%'>6 · Región y país</span>" +
    "</div><figcaption><span class='paso-num'>1</span> Hasta tres territorios del mismo nivel. <span class='paso-num'>2</span> La ayuda de la propia ficha. <span class='paso-num'>3</span> La ficha se exporta o se comparte. <span class='paso-num'>4</span> Los 199 indicadores, para agregar a la ficha. <span class='paso-num'>5</span> Cuatro frases. <span class='paso-num'>6</span> Cada cifra, con su región y su país.</figcaption></figure>" +
    "<p>Debajo siguen cuatro secciones (Resumen, Población, Hogares, y Vivienda y servicios), con <strong>16 indicadores predefinidos, iguales en los nueve niveles</strong>, y al final los indicadores que se agreguen desde la biblioteca.</p>" +
    "<p>Cada sección, y cada gráfico de Población, tiene una <strong>×</strong> para cerrarla y dejar en la ficha solo lo que sirve a la pregunta. Lo cerrado tampoco sale al exportar el PDF. Para recuperarlo, arriba de las secciones aparece el botón <strong>«Restablecer indicadores predefinidos»</strong>.</p>" +
    "<p>Una ficha se arma para responder una pregunta, y antes de usarla hay que saber tres cosas.</p>" +
    "<div class='tarjeta'><h3>Al terminar este módulo podrá</h3><ul><li>Identificar <strong>contra qué se compara cada cifra</strong> de la ficha, según su nivel.</li><li>Decidir <strong>qué cifras se pueden sumar</strong> entre dos fichas.</li><li>Distinguir <strong>qué significa cuando falta un dato</strong>: «0», «*» o «-».</li></ul><p class='detalle'>Duración aproximada: 25 a 30 minutos.</p></div>" },

{ modulo: 1, tipo: "contenido", titulo: "El recorrido, en video",
  html: "<p>La ficha de Quilpué, de principio a fin: el resumen, las cifras con su región y su país, la biblioteca y la comparación con Viña del Mar. La ficha tiene una <strong>base fija</strong> a la que se pueden agregar otros indicadores.</p>" +
    "<div class='video-wrap'><video controls preload='none' playsinline poster='assets/video/E-R2-video.jpg'><source src='assets/video/E-R2-video.mp4' type='video/mp4'><track kind='subtitles' srclang='es' label='Español' default src='assets/video/E-R2-video.vtt'></video><div class='video-titulo'>El recorrido, en video · 1:03</div></div>",
  video: "assets/video/E-R2-video.mp4",
  duracion: "1:03" },

{ modulo: 1, tipo: "contenido", titulo: "Ejercicio práctico: armar la ficha de su comuna",
  html: "<p>En este ejercicio se arma la ficha de la comuna y se compara con una comuna vecina.</p>" +
    "<div class='mision'><div class='m-cab'>Ejercicio práctico · sobre el visualizador en vivo</div><div class='m-cuerpo'>" +
    "<ol>" +
    "<li>Abra el visualizador con el enlace de abajo y acepte las condiciones de uso. En el mapa, elija la temática <strong>Edad</strong> y el indicador <strong>«Personas de 60 años o más»</strong>.</li>" +
    "<li>Marque su región y su comuna, fije el nivel en <strong>«Comunas»</strong> y <strong>haga clic en su comuna sobre el mapa</strong>.</li>" +
    "<li>Al final del panel derecho, presione <strong>«Crear ficha territorial»</strong>: la ficha se abre en otra pestaña. La primera vez aparece una ventana de ayuda, que se cierra con «Cerrar»; después se vuelve a abrir con «Cómo utilizar la ficha».</li>" +
    "<li>En el Resumen, elija tres cifras y compare cada una con las líneas de la región y del país que tiene debajo. ¿La comuna está sobre o bajo?</li>" +
    "<li>En la sección <strong>Hogares</strong>, observe la tarjeta «Hogares unipersonales»: la cifra grande es un porcentaje de los hogares, y debajo está cuántos hogares son.</li>" +
    "<li>En la biblioteca de la izquierda, agregue una temática completa de su interés.</li>" +
    "<li>Con el botón <strong>«Agregar territorio»</strong>, arriba a la derecha, marque una comuna vecina y presione <strong>«Agregar»</strong>.</li>" +
    "<li>Observe las «Personas» y el «Promedio de edad» de las dos comunas. ¿Cuál de las dos cifras se podría sumar para tener el total de ambas?</li>" +
    "</ol>" +
    "<details class='ayuda'><summary>¿Algo no aparece como se esperaba?</summary><div class='ayuda-cuerpo'><ul>" +
    "<li><strong>Se abrió la ficha del País:</strong> marcar la comuna en la lista no basta. Haga clic en ella sobre el mapa y vuelva a crear la ficha.</li>" +
    "<li><strong>Se abrió la ficha de la ciudad, no la de la comuna:</strong> el nivel estaba en automático, que con una comuna marcada pasa a «Centros Urbanos - Aldeas». Fije «Comunas» y vuelva a hacer clic en el mapa.</li>" +
    "<li><strong>«Nivel geográfico» está gris:</strong> el primer territorio fija el nivel. Para cambiarlo hay que quitar todos los territorios con su ×.</li>" +
    "<li><strong>No aparece cómo volver al mapa:</strong> la ficha no tiene ese enlace. El mapa sigue abierto en la pestaña anterior.</li>" +
    "<li><strong>«Agregar territorio» no responde:</strong> ya hay tres territorios, el tope. Quite uno con su × para agregar otro.</li>" +
    "<li><strong>Falta una sección o un gráfico:</strong> se cerró con su ×. Arriba de las secciones, «Restablecer indicadores predefinidos» los vuelve a mostrar.</li>" +
    "<li><strong>Un indicador agregado se ve en tabla y se esperaba en tarjeta, o al revés:</strong> cada uno trae «Vista de este indicador», con «Tarjeta» y «Tabla». Casi todas las temáticas completas agregan «Barras» y algunas, también «Donut».</li>" +
    "</ul></div></details>" +
    "<p><a class='enlace-externo' href='https://visualizador.ine.gob.cl/' target='_blank' rel='noopener'>Ir al visualizador</a></p>" +
    "<label for='m2-respuesta'><strong>Anote sus respuestas</strong></label>" +
    "<textarea id='m2-respuesta' rows='3' style='width:100%;font:inherit;padding:10px;border:2px solid var(--c-borde);border-radius:8px;margin-top:6px' placeholder='Tres cifras de la comuna frente a la región y el país, y cuál se puede sumar'></textarea>" +
    "<div class='valor-esperado'><strong>Contraste sus respuestas con la pantalla siguiente.</strong> Lo que se escriba aquí no se envía ni se corrige.</div>" +
    "</div></div>" +
    "<p><strong>Así se ven los pasos 3, 4 y 7:</strong></p>" +
    "<div class='tres-columnas' style='align-items:start'>" +
    "<figure class='captura'><div class='marco'><img src='assets/capturas/v2_m2_paso_crear_ficha.png' alt='Panel derecho del mapa con Quilpué seleccionada: su código 5801, su nombre y sus cifras; una franja marca el tramo vacío del panel que se omitió y, debajo, al pie, el botón Crear ficha territorial'>" +
    "<span class='rot' style='right:4%;top:87.5%'>El botón</span></div>" +
    "<figcaption><span class='paso-num'>3</span> Con la comuna seleccionada en el mapa, el botón está al pie del panel. La imagen se salta la parte vacía del panel.</figcaption></figure>" +
    "<figure class='captura'><div class='marco'><img src='assets/capturas/v2_m2_paso_referencias.png' alt='Dos tarjetas del Resumen de Quilpué: Personas, 162.559, con Región Valparaíso 1.896.053 y País 18.480.432 debajo; Hogares, 59.451, con Región Valparaíso 701.072 y País 6.596.527'></div>" +
    "<figcaption><span class='paso-num'>4</span> Bajo cada cifra, la de la región y la del país.</figcaption></figure>" +
    "<figure class='captura'><div class='marco'><img src='assets/capturas/v2_m2_paso_comparable.png' alt='Ventana Agregar territorio abierta desde la ficha de Quilpué: nivel geográfico Comuna, región Valparaíso, buscador por nombre y la lista de comunas con casillas, con Viña del Mar marcada; al pie, 1 seleccionado (máximo 2), Cancelar y Agregar'></div>" +
    "<figcaption><span class='paso-num'>7</span> La ventana parte en la región de la comuna; se puede cambiar o buscar por nombre. Marque la comuna y presione «Agregar».</figcaption></figure>" +
    "</div>" },

{ modulo: 1, tipo: "contenido", titulo: "Cómo se resuelve",
  html: "<p>Con un solo territorio, cada cifra trae debajo la de su <strong>territorio superior</strong> y, en comunas y regiones, la del <strong>país</strong>. En Quilpué, por ejemplo:</p>" +
    "<div class='tabla-wrap'><table class='tabla'>" +
    "<thead><tr><th scope='col'>Cifra</th><th scope='col'>Quilpué</th><th scope='col'>Región de Valparaíso</th><th scope='col'>País</th></tr></thead>" +
    "<tbody>" +
    "<tr><td>Promedio de edad</td><td>40,5 años</td><td>39,5 años</td><td>38,1 años</td></tr>" +
    "<tr><td>Personas</td><td>162.559</td><td>1.896.053</td><td>18.480.432</td></tr>" +
    "</tbody></table></div>" +
    "<p>Contra qué se compara depende del nivel. Al bajar, el país deja de aparecer y la referencia pasa a ser el territorio que contiene al de la ficha:</p>" +
    "<div class='tabla-wrap'><table class='tabla'>" +
    "<thead><tr><th scope='col'>Nivel de la ficha</th><th scope='col'>Cada cifra se compara con…</th></tr></thead>" +
    "<tbody>" +
    "<tr><td>País</td><td>Nada: es el nivel más alto</td></tr>" +
    "<tr><td>Región</td><td>El país</td></tr>" +
    "<tr><td>Comuna</td><td>Su región y el país</td></tr>" +
    "<tr><td>Área urbana, aldea o localidad</td><td>Su comuna y su región</td></tr>" +
    "<tr><td>Zona</td><td>Su área urbana y su comuna</td></tr>" +
    "<tr><td>Manzana</td><td>Su zona, su área urbana o aldea, y su comuna</td></tr>" +
    "<tr><td>Entidad rural</td><td>Su localidad y su comuna</td></tr>" +
    "</tbody></table></div>" +
    "<p>Y la pregunta final: las <strong>«Personas»</strong> de dos comunas sí se suman, porque son conteos de territorios que no se tocan. El <strong>«Promedio de edad»</strong>, no: el promedio de las dos juntas depende de cuántas personas tiene cada una. Al comparar, la ficha pasa a una tabla: una columna por territorio y, al lado, el país y la región cuando es la misma para todos (si son de regiones distintas, la región de cada uno aparece bajo su valor). No agrega una fila de totales: la suma, si corresponde, hay que hacerla aparte.</p>" +
    "<div class='destacado'><p>Con la densidad ocurre lo mismo, y es aún más evidente: Quilpué tiene 303,3 habitantes por kilómetro cuadrado y Viña del Mar 2.778,9. Sumarlas da un número que no describe a ninguna de las dos ni a ambas juntas.</p></div>" +
    "<details class='ayuda'><summary>Conceptos de esta pantalla: definiciones oficiales</summary><div class='ayuda-cuerpo'><p>Definiciones oficiales del INE. Cada enlace abre el documento (PDF) en otra pestaña, en la página citada.</p><p><strong>Entidad urbana:</strong> «un asentamiento humano con continuidad y concentración de construcciones en un amanzanamiento regular con población mayor a 2.000 habitantes, o entre 1.001 y 2.000 habitantes donde menos del 50% de la población que declara haber trabajado se dedica a actividades primarias». <a href='https://censo2024.ine.gob.cl/wp-content/uploads/2025/12/manual_uso_microdatos_censo2024.pdf#page=20' target='_blank' rel='noopener' style='color:var(--c-azul)'>Manual de uso de microdatos, p. 20</a></p><p><strong>Aldea:</strong> «el área rural concentrada o “aldea”, también subdividida en manzanas». Tiene entre 301 y 2.000 habitantes, con «amanzanamiento, concentración, continuidad de construcciones». <a href='https://storage.googleapis.com/bktdescargascenso2024/Datos_agregados/N5_Nota%20Tecnica_indeterminacion_geografica_CPV2024.pdf#page=1' target='_blank' rel='noopener' style='color:var(--c-azul)'>Nota técnica 5, p. 1</a> · <a href='https://storage.googleapis.com/bktdescargascenso2024/Datos_agregados/Manual_uso_cartografia_CPV2024.pdf#page=6' target='_blank' rel='noopener' style='color:var(--c-azul)'>Manual de uso de cartografía, p. 6</a></p><p><strong>Entidad rural:</strong> «un asentamiento humano con población menor o igual a 1.000 habitantes, o entre 1.001 y 2.000 habitantes donde más del 50% de la población que declara haber trabajado se dedica a actividades primarias». <a href='https://censo2024.ine.gob.cl/wp-content/uploads/2025/12/manual_uso_microdatos_censo2024.pdf#page=20' target='_blank' rel='noopener' style='color:var(--c-azul)'>Manual de uso de microdatos, p. 20</a></p><p><strong>Zona censal y localidad:</strong> en el área urbana, «Entidad urbana → Zona Censal → Manzana»; en la rural, «Localidad → Entidad rural → Manzana aldea (solo en categoría Aldea)». Las traza el INE «con objetivos operativos, por lo que no revisten un carácter legal». <a href='https://storage.googleapis.com/bktdescargascenso2024/Datos_agregados/Manual_uso_cartografia_CPV2024.pdf#page=6' target='_blank' rel='noopener' style='color:var(--c-azul)'>Manual de uso de cartografía, p. 6</a></p><p><strong>Manzana:</strong> «la unidad geográfica básica con fines estadísticos que conforman zonas censales en áreas urbanas y aldeas en el ámbito rural, contiene un grupo de viviendas contiguas o separadas, edificios, establecimientos y/o predios, delimitados por rasgos geográficos, culturales y naturales». <a href='https://censo2024.ine.gob.cl/wp-content/uploads/2025/12/manual_uso_microdatos_censo2024.pdf#page=20' target='_blank' rel='noopener' style='color:var(--c-azul)'>Manual de uso de microdatos, p. 20</a></p></div></details>" },

{ modulo: 1, tipo: "contenido", titulo: "Lo que se suma y lo que no",
  html: "<p>Antes de sumar cifras de dos fichas, tres preguntas. Si las respuestas son «se cuenta», «el conteo» y «sí», la suma vale:</p>" +
    "<ol class='flujo'>" +
    "<li><span class='paso-num'>1</span><strong>¿Se cuenta o se calcula?</strong>Personas, hogares y viviendas se cuentan. Un promedio, una razón o una densidad se calculan: no se suman.</li>" +
    "<li><span class='paso-num'>2</span><strong>¿Es el conteo o su porcentaje?</strong>El conteo se suma; su porcentaje, no: 20,5 % más 26,7 % no es el de las dos comunas juntas.</li>" +
    "<li><span class='paso-num'>3</span><strong>¿Mismo nivel y no se tocan?</strong>Dos comunas, o dos manzanas. No una comuna con su región: la comuna ya está contada dentro.</li>" +
    "<li class='fuera'><span class='etiqueta'>Resultado</span><strong>Se suma</strong>Y el resultado es el total de los dos territorios juntos.</li>" +
    "</ol>" +
    "<p>Los 16 indicadores predefinidos de la ficha, según la primera pregunta:</p>" +
    "<div class='tabla-wrap'><table class='tabla'>" +
    "<thead><tr><th scope='col'>Sección</th><th scope='col'>Se cuentan: se suman</th><th scope='col'>Se calculan: no se suman</th></tr></thead>" +
    "<tbody>" +
    "<tr><td>Resumen</td><td>Personas · Hogares · Viviendas particulares</td><td>Promedio de personas por hogar · Promedio de edad · Razón hombre - mujer · Densidad poblacional</td></tr>" +
    "<tr><td>Hogares</td><td>Hogares unipersonales · Hogares con jefatura de hogar femenina · Hogares solo de personas de 60 años o más</td><td>Ninguna</td></tr>" +
    "<tr><td>Vivienda y servicios</td><td>Viviendas particulares ocupadas · Déficit habitacional cuantitativo · Viviendas hacinadas · Red pública (agua) · WC dentro de la vivienda, conectado al alcantarillado · Acceso a internet (hogares)</td><td>Ninguna</td></tr>" +
    "<tr><td><strong>Total</strong></td><td><strong>12</strong></td><td><strong>4</strong></td></tr>" +
    "</tbody></table></div>" +
    "<div class='advertencia'><p><strong>La ficha no advierte este error.</strong> No dice qué cifras se suman, y una planilla suma promedios y porcentajes igual que conteos: el resultado se ve como cualquier otro número. En las tarjetas de Hogares y de Vivienda, además, la cifra grande es el porcentaje: para sumar, use el número que va debajo.</p></div>" +
    "<details class='ayuda'><summary>Conceptos de esta pantalla: definiciones oficiales</summary><div class='ayuda-cuerpo'><p>Definiciones oficiales del INE. Cada enlace abre el documento (PDF) en otra pestaña, en la página citada.</p><p><strong>Hogar:</strong> «una o más personas, que residen en una misma vivienda o parte de ella y se benefician de un mismo presupuesto para alimentación. Las personas que conforman un hogar pueden tener vínculos familiares o no». <a href='https://censo2024.ine.gob.cl/wp-content/uploads/2025/03/Glosario_CPV2024-1.pdf#page=1' target='_blank' rel='noopener' style='color:var(--c-azul)'>Glosario de conceptos generales, p. 1</a></p><p><strong>Vivienda particular ocupada:</strong> «aquellas viviendas particulares en las que viven personas de manera habitual y fueron contabilizadas durante el proceso de recolección oficial de datos. Al momento de la visita puede que estas personas se hayan encontrado o no presentes». <a href='https://censo2024.ine.gob.cl/wp-content/uploads/2025/03/Glosario_CPV2024-1.pdf#page=2' target='_blank' rel='noopener' style='color:var(--c-azul)'>Glosario de conceptos generales, p. 2</a></p><p><strong>Hogares con jefatura de hogar femenina:</strong> «Porcentaje de hogares en que su jefatura de hogar es de sexo mujer». <a href='https://censo2024.ine.gob.cl/wp-content/uploads/2025/12/manual_uso_microdatos_censo2024.pdf#page=81' target='_blank' rel='noopener' style='color:var(--c-azul)'>Manual de uso de microdatos, p. 81</a></p></div></details>" },

{ modulo: 1, tipo: "contenido", titulo: "Cada porcentaje tiene su total",
  html: "<p>Un porcentaje dice cuántos de un total, y en la ficha cada indicador tiene el suyo: el de las <strong>personas</strong>, el de los <strong>hogares</strong> o el de las <strong>viviendas</strong>. Las tarjetas de Hogares y de Vivienda lo anotan bajo el nombre («% de hogares», «% de viviendas»), y 12 de los 16 indicadores predefinidos traen un botón «i» con su definición; en las demás conviene revisar sobre qué total se calculan. Tres cifras de Quilpué, cada una sobre su total:</p>" +
    "<figure class='barras-par'><div class='bp-paneles'>" +
    "<div class='bp-panel'><p class='bp-titulo'>Sobre las personas<span>162.559 personas en Quilpué = toda la barra</span></p>" +
    "<div class='bp-fila'><span class='bp-etq'>60 años o más</span><span class='bp-pista' style='background:var(--c-fondo);border:1px solid var(--c-borde);border-left:2px solid var(--c-texto-suave);border-radius:0 4px 4px 0'><span class='bp-barra bp-a' style='width:24.1%'></span><span class='bp-valor'>24,1 %</span></span></div>" +
    "</div>" +
    "<div class='bp-panel'><p class='bp-titulo'>Sobre los hogares<span>59.451 hogares en Quilpué = toda la barra</span></p>" +
    "<div class='bp-fila'><span class='bp-etq'>Solo de 60 años o más</span><span class='bp-pista' style='background:var(--c-fondo);border:1px solid var(--c-borde);border-left:2px solid var(--c-texto-suave);border-radius:0 4px 4px 0'><span class='bp-barra bp-c' style='width:20%'></span><span class='bp-valor'>20,0 %</span></span></div>" +
    "<div class='bp-fila'><span class='bp-etq'>Unipersonales</span><span class='bp-pista' style='background:var(--c-fondo);border:1px solid var(--c-borde);border-left:2px solid var(--c-texto-suave);border-radius:0 4px 4px 0'><span class='bp-barra bp-c' style='width:20.5%'></span><span class='bp-valor'>20,5 %</span></span></div>" +
    "</div></div>" +
    "<figcaption>Cada barra completa es el total de su panel: las personas en uno, los hogares en el otro.</figcaption></figure>" +
    "<p>El 24,1 % y el 20,0 % <strong>no se pueden comparar</strong>: uno cuenta personas y el otro hogares. En cambio, el 20,0 % y el 20,5 % sí comparten total: los dos son porcentajes de los hogares.</p>" +
    "<div class='destacado'><p>A veces el total es un grupo más acotado. En la temática «Asistencia», cada indicador se calcula sobre su tramo de edad: la asistencia de 6 a 13 años, sobre las personas de 6 a 13. Y hay una excepción en la ficha: el <strong>déficit habitacional</strong> se expresa como «% de viviendas», porque se habla de viviendas con déficit, pero se calcula sobre los hogares. Las viviendas hacinadas, en cambio, sí son un porcentaje de las viviendas. <strong>Antes de comparar dos porcentajes, revise de qué total son.</strong> Si no es el mismo, compare cada uno con su región o su país, no entre ellos.</p></div>" +
    "<details class='ayuda'><summary>Conceptos de esta pantalla: definiciones oficiales</summary><div class='ayuda-cuerpo'><p>Definiciones oficiales del INE. Cada enlace abre el documento (PDF) en otra pestaña, en la página citada.</p><p><strong>Viviendas hacinadas:</strong> el hacinamiento es «la relación entre el total de personas que reside en una vivienda y el total de dormitorios que hay en esta y que son de uso exclusivo para dormir». Una vivienda está hacinada con «2,5 o más personas por dormitorio», o si no tiene dormitorios y residen «dos o más personas». Se calcula sobre las viviendas particulares ocupadas con moradores presentes. <a href='https://censo2024.ine.gob.cl/wp-content/uploads/2025/12/manual_uso_microdatos_censo2024.pdf#page=102' target='_blank' rel='noopener' style='color:var(--c-azul)'>Manual de uso de microdatos, p. 102</a></p></div></details>" },

{ modulo: 1, tipo: "contenido", titulo: "Cuando falta el dato",
  html: "<p>No todo lo que se ve vacío o en cero significa lo mismo. Una manzana de Quilpué con 384 personas lo muestra en la misma ficha:</p>" +
    "<figure class='captura'><div class='marco'>" +
    "<img src='assets/capturas/v2_m2_manzana_tres_estados.png' alt='Tres tarjetas bajo el título Indicadores agregados, en la ficha de la manzana 5801011001018 de Quilpué: Personas de 60 años o más, 120 y 31,3 %; Inmigrantes internacionales, un asterisco en la cifra y en el porcentaje; Afrodescendientes, 0 y 0,0 %. Bajo cada una, las cifras de su zona, de su área urbana y de la comuna. Al pie, la nota: asterisco, valor no disponible por control de divulgación; guion, no aplica o sin datos censales'>" +
    "<span class='rot' style='left:33%;top:26%'>1 · Un valor</span>" +
    "<span class='rot' style='left:82%;top:26%'>2 · «*»</span>" +
    "<span class='rot' style='left:33%;top:66%'>3 · Un cero</span>" +
    "<span class='rot' style='left:46%;top:89%'>4 · La nota al pie</span>" +
    "</div><figcaption><span class='paso-num'>1</span> 120 personas de 60 años o más: el 31,3 % de la manzana. <span class='paso-num'>2</span> Inmigrantes internacionales: «*», un dato protegido. <span class='paso-num'>3</span> Afrodescendientes: 0, es decir, 0,0 %. <span class='paso-num'>4</span> Al pie de la ficha, la nota que explica «*» y «-».</figcaption></figure>" +
    "<div class='tabla-wrap'><table class='tabla'>" +
    "<thead><tr><th scope='col'>Lo que se ve</th><th scope='col'>Qué significa</th><th scope='col'>Qué no significa</th></tr></thead>" +
    "<tbody>" +
    "<tr><td>«0»</td><td>Se contó y no hay casos</td><td>Que falte el dato</td></tr>" +
    "<tr><td>«*»</td><td>El dato existe, pero no se publica a ese nivel por <strong>secreto estadístico</strong>: «Valor no disponible por control de divulgación»</td><td>Que el valor sea cero</td></tr>" +
    "<tr><td>«-»</td><td>«No aplica o sin datos censales»: por ejemplo, un promedio en una manzana sin personas censadas</td><td>Que se haya ocultado algo</td></tr>" +
    "<tr><td>«Sin casos»</td><td>En un gráfico de la ficha: «todos los valores son 0»</td><td>Que falte el dato</td></tr>" +
    "</tbody></table></div>" +
    "<h2>Por qué se protege un dato</h2>" +
    "<ol class='flujo'>" +
    "<li><span class='paso-num'>1</span><strong>Pocos casos</strong>En una manzana, muy pocas personas tienen cierta característica.</li>" +
    "<li><span class='paso-num'>2</span><strong>Se las podría identificar</strong>Con la cifra y el lugar, alguien podría saber quiénes son.</li>" +
    "<li><span class='paso-num'>3</span><strong>La cifra no se publica</strong>En el mapa, el panel dice que no está disponible «por razones de control de divulgación». En la ficha y en la tabla de una comparación se ve «*».</li>" +
    "<li class='fuera'><span class='paso-num'>4</span><span class='etiqueta'>Qué hacer</span><strong>Buscarla más arriba</strong>En la zona, el área urbana o la comuna, donde sí se publica.</li>" +
    "</ol>" +
    "<p>El secreto estadístico es una <strong>obligación legal</strong> del INE (Ley N° 17.374; Ley N° 19.628, sobre protección de la vida privada). Su huella se ve en los datos de las personas (origen, nacionalidad, pueblo, lengua, religión): en las 2.013 manzanas de Quilpué, esas características nunca aparecen con 1, 2 o 3 personas. La ficha no dice cuál es la regla; ese patrón es lo que se observa.</p>" +
    "<div class='advertencia'><p><strong>Un «*» tratado como cero deja el total por debajo del real</strong>, y no se sabe cuánto.</p></div>" +
    "<div class='destacado'><p><strong>Un caso a tener en cuenta:</strong> en las manzanas sin base censal, los 16 indicadores predefinidos de la ficha muestran «-». Esa manzana no tiene personas censadas: el «-» no es un cero ni un dato protegido. En Quilpué son 268 de 2.013.</p></div>" +
    "<div class='tarjeta'><h3>Lo que queda de este módulo</h3><ul><li>Contra qué se compara cada cifra depende del nivel de la ficha.</li><li>Se suman los conteos de territorios del mismo nivel que no se tocan; los promedios y los porcentajes, no.</li><li>«0», «*» y «-» son tres cosas distintas: no hay casos, un dato protegido, o no aplica o sin datos censales.</li></ul></div>" +
    "<details class='ayuda'><summary>Conceptos de esta pantalla: definiciones oficiales</summary><div class='ayuda-cuerpo'><p>Definiciones oficiales del INE. Cada enlace abre el documento (PDF) en otra pestaña, en la página citada.</p><p><strong>Inmigración internacional:</strong> «el movimiento de personas que llegan a residir habitualmente al país desde el extranjero». El censo la identifica con la pregunta 25: «Cuando nació, ¿en qué comuna o país vivía su madre?». <a href='https://censo2024.ine.gob.cl/wp-content/uploads/2025/04/Glosario_fecundidad_migracion_CPV2024.pdf#page=2' target='_blank' rel='noopener' style='color:var(--c-azul)'>Glosario de fecundidad y migración, p. 2</a></p></div></details>" },

{ modulo: 1, tipo: "vf", titulo: "Práctica: ¿sobre qué total?",
  html: "<p>Práctica sin nota. Seis afirmaciones sobre las cifras de la ficha territorial. Decida si cada una es verdadera o falsa: al responder, aparece la explicación. Después viene el ejercicio evaluado.</p>",
  items: [
    { t: "En la ficha de Quilpué, «Hogares solo de personas de 60 años o más» (20,0 %) y «Hogares unipersonales» (20,5 %) se pueden comparar entre sí.", v: true,
      retro: "Los dos son porcentajes de los hogares: comparten el total, los 59.451 hogares de Quilpué. Dos porcentajes se comparan entre sí solo cuando son del mismo total." },
    { t: "En la ficha de una manzana, «0» en «Afrodescendientes» y «*» en «Inmigrantes internacionales» quieren decir lo mismo: que no hay casos.", v: false,
      retro: "«0» es un conteo: se contó y no hay casos. «*» es un dato que existe, pero no se publica a ese nivel por secreto estadístico; se busca más arriba, en la zona, el área urbana o la comuna." },
    { t: "En las tarjetas de Hogares y de Vivienda, la cifra grande es un porcentaje: para sumar dos comunas, se usa el número que va debajo.", v: true,
      retro: "El porcentaje no se suma. El conteo, que va debajo, sí: entre territorios del mismo nivel que no se tocan." },
    { t: "En la ficha de una zona, cada cifra trae debajo la de su región y la del país.", v: false,
      retro: "Al bajar de nivel, la referencia pasa a ser el territorio que contiene al de la ficha: una zona se compara con su área urbana y su comuna. El país aparece en las fichas de regiones y comunas." },
    { t: "En una manzana sin base censal, «-» en «Promedio de edad» quiere decir que el promedio es de cero años.", v: false,
      retro: "«-» significa «No aplica o sin datos censales»: esa manzana no tiene personas censadas, así que no hay promedio que calcular. No es un cero ni un dato protegido." },
    { t: "En la temática «Asistencia», la asistencia de 6 a 13 años se calcula sobre las personas de 6 a 13 años, no sobre toda la población.", v: true,
      retro: "Cada indicador de «Asistencia» tiene como total su propio tramo de edad. Antes de comparar dos porcentajes, se revisa de qué total son; si no es el mismo, se compara cada uno con su región o su país.<br><br><strong>En las seis:</strong> un porcentaje se compara solo con otro del mismo total; el conteo se suma y su porcentaje no; y «0», «*» y «-» son tres cosas distintas. El ejercicio evaluado aplica estas reglas a sumas concretas." }
  ] },

{ modulo: 1, tipo: "examen", titulo: "Ejercicio evaluado: ¿se puede sumar?",
  html: "<p>Diez preguntas. En las nueve primeras, alguien quiere sumar cifras de fichas territoriales: clasifique cada suma como <strong>se puede sumar</strong>, <strong>no se suma</strong> o <strong>el total queda incompleto</strong>. La tercera categoría es la que requiere más atención: la suma se puede hacer, pero falta un dato que no es cero. La última pregunta es sobre el total de cada porcentaje. Este ejercicio es la evaluación del módulo.</p>",
  preguntas: [
    { t: "Las «Personas» de dos comunas vecinas, para tener la población de ambas",
      opciones: [
        { t: "Se puede sumar", ok: true },
        { t: "No se suma" },
        { t: "El total queda incompleto" } ] },
    { t: "El «Promedio de edad» de dos comunas",
      opciones: [
        { t: "Se puede sumar" },
        { t: "No se suma", ok: true },
        { t: "El total queda incompleto" } ] },
    { t: "Los «Inmigrantes internacionales» de cinco manzanas, dos de ellas con «*»",
      opciones: [
        { t: "Se puede sumar" },
        { t: "No se suma" },
        { t: "El total queda incompleto", ok: true } ] },
    { t: "La «Densidad poblacional» de Quilpué y la de Viña del Mar",
      opciones: [
        { t: "Se puede sumar" },
        { t: "No se suma", ok: true },
        { t: "El total queda incompleto" } ] },
    { t: "Los «Hogares con jefatura de hogar femenina» de tres comunas",
      opciones: [
        { t: "Se puede sumar", ok: true },
        { t: "No se suma" },
        { t: "El total queda incompleto" } ] },
    { t: "Las «Personas» de Quilpué y las de la Región de Valparaíso",
      opciones: [
        { t: "Se puede sumar" },
        { t: "No se suma", ok: true },
        { t: "El total queda incompleto" } ] },
    { t: "Las personas de un pueblo originario de diez manzanas, tres de ellas con «*»",
      opciones: [
        { t: "Se puede sumar" },
        { t: "No se suma" },
        { t: "El total queda incompleto", ok: true } ] },
    { t: "Las «Viviendas hacinadas» de cuatro manzanas, todas con valor",
      opciones: [
        { t: "Se puede sumar", ok: true },
        { t: "No se suma" },
        { t: "El total queda incompleto" } ] },
    { t: "El porcentaje de hogares unipersonales de dos comunas",
      opciones: [
        { t: "Se puede sumar" },
        { t: "No se suma", ok: true },
        { t: "El total queda incompleto" } ] },
    { t: "En la ficha de Quilpué, el 24,1 % de las personas tiene 60 años o más y el 20,5 % de los hogares es unipersonal. Alguien escribe: «la proporción de personas mayores es más alta que la de hogares unipersonales». ¿Qué corresponde?",
      opciones: [
        { t: "Es correcto: 24,1 % es más que 20,5 %" },
        { t: "Es correcto, porque las dos cifras son de la misma comuna" },
        { t: "No corresponde: uno es un porcentaje de las personas y el otro, de los hogares", ok: true } ] }
  ] }
  ]
};
