const CONTENIDO = {
  id: "cl.ine.censo.visualizador-v2.M3",
  titulo: "Curso Visualizador Geográfico Censo 2024 · M3: ¿Cómo comparo dos indicadores?",
  aprobacion: 60,
  modulos: [
    {id: "B", titulo: "Presentación del módulo", color: "var(--ine-blue)"},
    {id: "M3", titulo: "¿Cómo comparo dos indicadores?", color: "var(--accent-category)"}
  ],
  pantallas: [

{ modulo: 0, tipo: "contenido", titulo: "Presentación del módulo",
  html: "<p>En el módulo 1 se leyó <strong>un indicador</strong>: el color de cada territorio indica su posición frente a los demás. El <strong>«Mapa comparado»</strong> aplica esa misma lectura a <strong>dos indicadores a la vez</strong>, sobre el mismo territorio. Cada uno se divide en tres tramos (bajo, medio y alto), y del cruce salen nueve casillas, cada una con su color. El color de un territorio dice en qué casilla cayó.</p>" +
    "<div class='matriz3-wrap' style='max-width:600px;margin:18px auto;padding:14px 12px 10px;border:2px solid var(--c-azul);border-radius:12px;background:var(--c-blanco)'><table class='matriz3' style='border-spacing:3px'>" +
    "<caption>En la diagonal, los dos indicadores suben juntos: es el patrón. En las esquinas Alto / Bajo (arriba a la izquierda) y Bajo / Alto (abajo a la derecha), uno es alto y el otro bajo: son los territorios que no siguen el patrón, y suelen ser los más interesantes.</caption>" +
    "<thead><tr><td class='m3-vacio'></td><th colspan='3' scope='colgroup' class='m3-eje'>Indicador del eje horizontal</th></tr>" +
    "<tr><th scope='col' class='m3-eje'>Indicador del eje vertical</th><th scope='col'>Bajo</th><th scope='col'>Medio</th><th scope='col'>Alto</th></tr></thead>" +
    "<tbody>" +
    "<tr><th scope='row'>Alto</th><td class='discordante'><strong>Alto / Bajo</strong><small>No sigue el patrón</small></td><td></td><td class='sigue'><strong>Alto / Alto</strong><small>Los dos altos</small></td></tr>" +
    "<tr><th scope='row'>Medio</th><td></td><td class='sigue'></td><td></td></tr>" +
    "<tr><th scope='row'>Bajo</th><td class='sigue'><strong>Bajo / Bajo</strong><small>Los dos bajos</small></td><td></td><td class='discordante'><strong>Bajo / Alto</strong><small>No sigue el patrón</small></td></tr>" +
    "</tbody></table></div>" +
    "<p><strong>Cómo se lee una casilla:</strong></p>" +
    "<ol>" +
    "<li>Busque la <strong>fila</strong>: dónde cae el territorio en el indicador del eje vertical.</li>" +
    "<li>Busque la <strong>columna</strong>: dónde cae en el indicador del eje horizontal.</li>" +
    "<li>La casilla donde se cruzan es su color en el mapa. Su nombre lleva primero la palabra del eje vertical: «Alto / Bajo» es alto en el vertical y bajo en el horizontal.</li>" +
    "</ol>" +
    "<p>Los territorios achurados no tienen datos o no tienen población, por lo que no quedan en ninguna casilla: en la leyenda, «Sin datos o sin población». La paleta se puede cambiar; una de las alternativas, «Blue / Orange (BuOr)», está pensada para personas con daltonismo.</p>" +
    "<p>No se eligen dos indicadores cualesquiera: el visualizador trae <strong>25 comparaciones ya definidas</strong>, repartidas en 20 de sus 35 temáticas; en las otras 15 no hay mapa comparado. Y al entrar en «Mapa comparado» desaparece el control «% Relativo» / «# Absoluto»: cada eje ya trae definido cómo se calcula.</p>" +
    "<div class='tarjeta'><h3>Al terminar este módulo podrá</h3><ul><li>Leer la casilla de un territorio en la matriz de nueve casillas.</li><li>Distinguir una coincidencia territorial de una relación causal.</li><li>Declarar el universo de una comparación: el nivel y el filtro con que se produjo el mapa.</li></ul><p>El «Mapa comparado» es la función que requiere más cuidado al interpretar, ya que en pocos pasos genera un mapa que puede parecer un hallazgo sin serlo. Este módulo enseña a leer ese mapa y, sobre todo, <strong>qué se puede afirmar con él y qué no</strong>.</p><p class='detalle'>Duración aproximada: 25 a 30 minutos.</p></div>" +
    "<p><em>A este tipo de mapa se le llama <strong>bivariado</strong>. Es el término técnico: en el visualizador no aparece como rótulo.</em></p>" },

{ modulo: 1, tipo: "contenido", titulo: "El recorrido, en video",
  html: "<p>Recorrido completo del mapa comparado, con el par «Analfabetismo y envejecimiento». Observe dos aspectos: los pares se eligen <strong>dentro de la temática</strong>, y la leyenda se abre sola, con los números de cada eje. El video parte con el nivel fijado en «Comunas».</p>" +
    "<div class='video-wrap'><video controls preload='none' playsinline poster='assets/video/E-R3-video.jpg'><source src='assets/video/E-R3-video.mp4' type='video/mp4'><track kind='subtitles' srclang='es' label='Español' default src='assets/video/E-R3-video.vtt'></video><div class='video-titulo'>El recorrido, en video · 1:08</div></div>",
  video: "assets/video/E-R3-video.mp4",
  duracion: "1:08" },

{ modulo: 1, tipo: "contenido", titulo: "Ejercicio práctico: su comuna en el mapa comparado",
  html: "<p>A continuación, realice el ejercicio en el visualizador en vivo: ubicar su comuna en la matriz de nueve casillas, con el mismo par del video.</p>" +
    "<div class='mision'><div class='m-cab'>Ejercicio práctico · sobre el visualizador en vivo</div><div class='m-cuerpo'>" +
    "<ol>" +
    "<li>Abra el visualizador con el enlace de abajo. La primera vez pide aceptar las condiciones de uso: marque la casilla «He leído y acepto las condiciones de uso» y presione <strong>«Aceptar»</strong>.</li>" +
    "<li>Elija la temática <strong>Asistencia</strong>, en la dimensión Población, y cambie de «Ver un indicador» a <strong>«Mapa comparado»</strong>.</li>" +
    "<li>Elija el par <strong>«Analfabetismo y envejecimiento»</strong>.</li>" +
    "<li>Acerque el mapa a su comuna con la rueda del mouse o con los botones + y −.</li>" +
    "<li>En el control del nivel, fije <strong>«Comunas»</strong>.</li>" +
    "<li>Haga clic en su comuna: el panel de la derecha muestra sus dos valores y, junto a cada uno, si es <strong>«Bajo»</strong>, <strong>«Medio»</strong> o <strong>«Alto»</strong>.</li>" +
    "<li>Con esos dos grupos, busque su casilla en la leyenda y compárela con el color de su comuna en el mapa.</li>" +
    "</ol>" +
    "<details class='ayuda'><summary>¿Algo no aparece como se esperaba?</summary><div class='ayuda-cuerpo'><ul>" +
    "<li><strong>«Esta temática no tiene comparaciones predefinidas»:</strong> la temática elegida no tiene mapa comparado; solo 20 de las 35 lo tienen. Para este ejercicio, elija Asistencia.</li>" +
    "<li><strong>El mapa tiene colores, pero no se ve la matriz de nueve casillas:</strong> falta elegir el par. La leyenda del mapa comparado aparece después de elegir el par.</li>" +
    "<li><strong>Se cerró la leyenda:</strong> se vuelve a abrir con el botón «Leyenda», abajo del mapa.</li>" +
    "<li><strong>No use la lista de regiones ni la de comunas</strong> en este ejercicio. Marcar un territorio lo filtra, y el filtro cambia los cortes de la leyenda: el caso de este módulo lo muestra.</li>" +
    "<li><strong>Otra forma de ubicar la casilla:</strong> con el nivel en zonas o manzanas, al pasar el cursor sobre una zona o una manzana aparece un cuadro con los dos valores y su grupo. En «Comunas» no aparece.</li>" +
    "<li><strong>Puede verlo en el video</strong> de la pantalla anterior: entre el 0:10 y el 0:25 se elige el par.</li>" +
    "</ul></div></details>" +
    "<p><a class='enlace-externo' href='https://visualizador.ine.gob.cl/' target='_blank' rel='noopener'>Ir al visualizador</a></p>" +
    "<label for='m3-respuesta'><strong>Anote tres cosas</strong></label>" +
    "<textarea id='m3-respuesta' rows='3' style='width:100%;font:inherit;padding:10px;border:2px solid var(--c-borde);border-radius:8px;margin-top:6px' placeholder='Los dos valores de la comuna y la casilla en que cae'></textarea>" +
    "<div class='valor-esperado'><strong>Contraste su respuesta con la pantalla siguiente.</strong> Lo que se escriba aquí no se envía ni se corrige.</div>" +
    "</div></div>" +
    "<p><strong>Una lectura guiada, con Quilpué:</strong></p>" +
    "<figure class='captura'><div class='marco'>" +
    "<img src='assets/capturas/v2_m3_lectura_quilpue.png' alt='Mapa comparado de Valparaíso y Santiago por comunas con el par Analfabetismo y envejecimiento: a la izquierda, la tarjeta del par elegida; abajo, la leyenda de nueve casillas con 0 %, 3 % y más de 5 % en el eje horizontal y 9 %, 21 % y más de 24 % en el vertical; al centro, Quilpué marcada; a la derecha, el panel con 1,0 % de personas de 15 años o más que no saben leer o escribir, Bajo, y 24,1 % de personas de 60 años o más, Alto'>" +
    "<span class='rot' style='left:15.5%;top:56.5%'>1 · El par</span>" +
    "<span class='rot' style='right:15%;top:15%'>2 · Sus dos valores y su grupo</span>" +
    "<span class='rot' style='left:38.5%;top:85%'>3 · Los números de cada eje</span>" +
    "<span class='rot' style='left:44%;top:52.5%'>4 · Quilpué y su casilla</span>" +
    "</div><figcaption><span class='paso-num'>1</span> «Analfabetismo y envejecimiento», en la temática Asistencia. <span class='paso-num'>2</span> El panel da 1,0 % de personas de 15 años o más que no saben leer o escribir, <strong>«Bajo»</strong>, y 24,1 % de personas de 60 años o más, <strong>«Alto»</strong>. <span class='paso-num'>3</span> La leyenda muestra dónde están los cortes: «3%» y «&gt; 5%» en el eje horizontal; «21%» y «&gt; 24%» en el vertical. <span class='paso-num'>4</span> Alto en el eje vertical y bajo en el horizontal: la casilla «Alto / Bajo», el mismo color que tiene Quilpué en el mapa.</figcaption></figure>" },

{ modulo: 1, tipo: "contenido", titulo: "Cómo se resuelve",
  html: "<p>Al hacer clic en la comuna, el panel de la derecha muestra sus dos valores y, junto a cada uno, en qué grupo cae: <strong>«Bajo»</strong>, <strong>«Medio»</strong> o <strong>«Alto»</strong>. Con esos dos grupos se ubica la casilla. Así se resuelve con Quilpué, en el mapa por comunas y sin filtro:</p>" +
    "<ol class='flujo'>" +
    "<li><span class='paso-num'>1</span><strong>Eje horizontal: «Bajo»</strong>1,0 % de personas de 15 años o más que no saben leer o escribir.</li>" +
    "<li><span class='paso-num'>2</span><strong>Eje vertical: «Alto»</strong>24,1 % de personas de 60 años o más.</li>" +
    "<li><span class='paso-num'>3</span><strong>La casilla</strong>Fila «Alto», columna «Bajo»: «Alto / Bajo».</li>" +
    "<li><span class='paso-num'>4</span><strong>Qué significa</strong>Muchas personas mayores y poco analfabetismo: Quilpué no sigue el patrón.</li>" +
    "</ol>" +
    "<div class='matriz3-wrap' style='max-width:600px;margin:18px auto;padding:14px 12px 10px;border:2px solid var(--c-azul);border-radius:12px;background:var(--c-blanco)'><table class='matriz3' style='border-spacing:3px'>" +
    "<caption>Quilpué cae en una de las esquinas fuera de la diagonal: alto en un indicador y bajo en el otro.</caption>" +
    "<thead><tr><td class='m3-vacio'></td><th colspan='3' scope='colgroup' class='m3-eje'>% personas de 15 años o más que no saben leer o escribir</th></tr>" +
    "<tr><th scope='col' class='m3-eje'>% personas de 60 años o más</th><th scope='col'>Bajo</th><th scope='col'>Medio</th><th scope='col'>Alto</th></tr></thead>" +
    "<tbody>" +
    "<tr><th scope='row'>Alto</th><td class='discordante'><strong>Quilpué</strong><small>Alto / Bajo</small></td><td></td><td class='sigue'></td></tr>" +
    "<tr><th scope='row'>Medio</th><td></td><td class='sigue'></td><td></td></tr>" +
    "<tr><th scope='row'>Bajo</th><td class='sigue'></td><td></td><td class='discordante'></td></tr>" +
    "</tbody></table></div>" +
    "<p>Si la comuna cayó en la diagonal, sigue el patrón: los dos indicadores van juntos. Si cayó en una de las esquinas fuera de la diagonal, como Quilpué, es de las que no lo siguen.</p>" +
    "<div class='advertencia'><p><strong>El grupo que dice el panel vale para el mapa armado:</strong> nivel «Comunas», sin filtro. Con un filtro o con otro nivel, la misma comuna puede cambiar de grupo sin que cambien sus valores. El caso de este módulo lo muestra.</p></div>" },

{ modulo: 1, tipo: "contenido", titulo: "Coincidencia no es causalidad",
  html: "<p>Que dos indicadores sean altos en las mismas comunas significa exactamente eso: que <strong>coinciden en el territorio</strong>. No significa que uno provoque al otro. Un ejemplo clásico de las clases de estadística, que popularizó Robert Matthews en la revista <em>Teaching Statistics</em> (2000): en Europa, los países con más parejas de cigüeñas tienen más nacimientos. Una cosa no explica la otra: los países más grandes tienen más de ambas.</p>" +
    "<div class='dos-columnas'>" +
    "<div class='tarjeta'><h3>Las cigüeñas</h3><div style='padding:10px 12px;border-radius:8px;font-size:13.5px;line-height:1.35;text-align:center;margin:0 auto;max-width:80%;background:var(--c-azul-claro);border:2px solid var(--c-azul)'><strong>Tercer factor</strong><br>El tamaño del país</div><div style='display:grid;grid-template-columns:1fr 1fr;gap:0 14px'><span aria-hidden='true' style='display:block;width:0;height:0;margin:4px auto;border-left:8px solid transparent;border-right:8px solid transparent;border-top:12px solid var(--c-azul)'></span><span aria-hidden='true' style='display:block;width:0;height:0;margin:4px auto;border-left:8px solid transparent;border-right:8px solid transparent;border-top:12px solid var(--c-azul)'></span><div style='padding:10px 12px;border-radius:8px;font-size:13.5px;line-height:1.35;text-align:center;background:var(--c-blanco);border:1px solid var(--c-borde)'>Más parejas de cigüeñas</div><div style='padding:10px 12px;border-radius:8px;font-size:13.5px;line-height:1.35;text-align:center;background:var(--c-blanco);border:1px solid var(--c-borde)'>Más nacimientos</div></div><p style='margin:8px 0 0;padding-top:6px;border-top:2px dashed var(--c-naranjo);text-align:center;font-size:12.5px'>Coinciden, pero ninguno causa el otro</p></div>" +
    "<div class='tarjeta'><h3>Alto del Carmen</h3><p><strong>Lo que el mapa muestra:</strong> 28,2 % de las personas tiene 60 años o más y 6,5 % de las de 15 años o más no sabe leer o escribir. Los dos, altos.</p><p style='margin-top:8px;padding-top:6px;border-top:2px dashed var(--c-naranjo)'><strong>Lo que no muestra:</strong> quiénes son las personas que no saben leer o escribir. Que sean las mayores es una explicación posible, no un dato del mapa.</p></div>" +
    "</div>" +
    "<div class='comparacion'>" +
    "<div class='col no'><h4>No se sostiene</h4><p>«En Alto del Carmen, el envejecimiento <strong>eleva</strong> el analfabetismo.»</p>" +
    "<p class='detalle'>La dirección (qué produce qué) no está en ningún dato: la puso quien escribió la frase.</p></div>" +
    "<div class='col ok'><h4>Se sostiene</h4><p>«En Alto del Carmen, el analfabetismo y el envejecimiento son altos a la vez. Una explicación posible, que no sale del mapa: <strong>las generaciones mayores tuvieron menos acceso a la escuela</strong>.»</p>" +
    "<p class='detalle'>Describe lo que el mapa muestra, y lo que agrega lo declara como lo que es: una explicación traída de fuera.</p></div>" +
    "</div>" +
    "<div class='destacado'><p><strong>Ante cualquier par que coincida, conviene preguntarse: ¿hay algo que explique los dos a la vez?</strong> Si existe, hay que nombrarlo. Y al revisar un texto, busque el verbo: produce, provoca, causa, eleva, genera, lleva a, se debe a. Si el verbo que une los dos indicadores tiene dirección, la afirmación agrega algo que el mapa no muestra.</p></div>" },

{ modulo: 1, tipo: "contenido", titulo: "Cómo se compara: el caso de Freirina",
  html: "<p>Comparar dos indicadores en el mapa son cuatro pasos, y el segundo es el que más se olvida:</p>" +
    "<ol class='flujo'>" +
    "<li><span class='paso-num'>1</span><strong>Elegir el par</strong>Dentro de la temática: 20 de las 35 traen comparaciones.</li>" +
    "<li class='fuera'><span class='paso-num'>2</span><span class='etiqueta'>Decide</span><strong>Fijar el universo</strong>El nivel, y si se filtra una región o no. De eso salen los cortes.</li>" +
    "<li><span class='paso-num'>3</span><strong>Leer cada eje</strong>Con los números de la leyenda: bajo, medio o alto.</li>" +
    "<li><span class='paso-num'>4</span><strong>Declarar el universo</strong>«Entre las comunas del país…», «entre las de Atacama…».</li>" +
    "</ol>" +
    "<h2>El caso de Freirina</h2>" +
    "<p>Freirina es una de las nueve comunas de la Región de Atacama. Aquí se mira dos veces, con el mismo par, «Analfabetismo y envejecimiento», y el nivel en «Comunas»: primero en el mapa de todo el país, sin filtro; después con la Región de Atacama marcada en la lista de regiones. Sus dos valores no cambian (3,8 % de personas de 15 años o más que no saben leer o escribir y 22,5 % de personas de 60 años o más), pero su casilla sí. La razón está en cómo se arman los tramos.</p>" +
    "<div class='destacado'><p><strong>Qué es un corte.</strong> El visualizador ordena las comunas de menor a mayor en cada indicador y las divide en tres grupos de tamaño similar: el tercio más bajo, el del medio y el más alto. El corte es el valor donde termina un tercio. Si cambia el conjunto de comunas que se reparte (con un filtro o con otro nivel), cambian los cortes.</p></div>" +
    "<p>Así quedan los cortes del eje horizontal en los dos mapas, con Freirina en su lugar:</p>" +
    "<figure style='margin:18px 0'>" +
    "<div style='margin:10px 0 18px'><p style='margin:0 0 2px;font-size:13px;font-weight:700;color:var(--c-azul)'>Entre las 345 comunas del país</p><div style='position:relative;padding:24px 0 26px'><div style='display:flex;height:28px;border-radius:6px;overflow:hidden;border:1px solid var(--c-borde);font-size:12px;font-weight:700'><span style='width:17.9%;background:var(--c-fondo);color:var(--c-texto);display:flex;align-items:center;justify-content:center;overflow:hidden;white-space:nowrap'>Bajo</span><span style='width:15.0%;background:var(--c-azul-claro);color:var(--c-texto);display:flex;align-items:center;justify-content:center;overflow:hidden;white-space:nowrap'>Medio</span><span style='flex:1;background:var(--c-azul-medio);color:var(--c-blanco);display:flex;align-items:center;justify-content:center;overflow:hidden;white-space:nowrap'>Alto</span></div><span style='position:absolute;left:17.9%;top:54px;transform:translateX(-50%);font-size:12px;color:var(--c-texto-suave);white-space:nowrap'>3%</span><span style='position:absolute;left:32.9%;top:54px;transform:translateX(-50%);font-size:12px;color:var(--c-texto-suave);white-space:nowrap'>&gt; 5%</span><span style='position:absolute;left:27.1%;top:18px;height:40px;border-left:3px solid var(--c-naranjo)'></span><span style='position:absolute;left:27.1%;top:0;transform:translateX(-50%);font-size:12px;font-weight:700;white-space:nowrap'>Freirina 3,8 %</span></div></div>" +
    "<div style='margin:10px 0 18px'><p style='margin:0 0 2px;font-size:13px;font-weight:700;color:var(--c-azul)'>Entre las 9 comunas de Atacama</p><div style='position:relative;padding:24px 0 26px'><div style='display:flex;height:28px;border-radius:6px;overflow:hidden;border:1px solid var(--c-borde);font-size:12px;font-weight:700'><span style='width:12.1%;background:var(--c-fondo);color:var(--c-texto);display:flex;align-items:center;justify-content:center;overflow:hidden;white-space:nowrap'>Bajo</span><span style='width:5.8%;background:var(--c-azul-claro);color:var(--c-texto);display:flex;align-items:center;justify-content:center;overflow:hidden;white-space:nowrap'></span><span style='flex:1;background:var(--c-azul-medio);color:var(--c-blanco);display:flex;align-items:center;justify-content:center;overflow:hidden;white-space:nowrap'>Alto</span></div><span style='position:absolute;left:12.1%;top:54px;transform:translateX(-50%);font-size:12px;color:var(--c-texto-suave);white-space:nowrap'>2%</span><span style='position:absolute;left:17.9%;top:54px;transform:translateX(-50%);font-size:12px;color:var(--c-texto-suave);white-space:nowrap'>&gt; 3%</span><span style='position:absolute;left:27.1%;top:18px;height:40px;border-left:3px solid var(--c-naranjo)'></span><span style='position:absolute;left:27.1%;top:0;transform:translateX(-50%);font-size:12px;font-weight:700;white-space:nowrap'>Freirina 3,8 %</span></div></div>" +
    "<figcaption>% personas de 15 años o más que no saben leer o escribir, en la misma escala. Freirina queda en el mismo lugar; los cortes se mueven.</figcaption></figure>" +
    "<div class='comparacion'>" +
    "<div class='col'><h4>Sin filtro · el país</h4><p class='cifra'>Medio / Medio</p><p class='detalle'>Freirina, en la casilla del centro.</p></div>" +
    "<div class='col'><h4>Con filtro Atacama</h4><p class='cifra'>Alto / Alto</p><p class='detalle'>Freirina, en la esquina alta. Con personas mayores pasa lo mismo: su 22,5 % es medio en el país y alto en Atacama.</p></div>" +
    "</div>" +
    "<div class='advertencia'><p><strong>La casilla no es algo fijo de la comuna:</strong> depende del conjunto de territorios con que se compara. Fije el nivel antes de comparar: en automático cambia solo al acercar el mapa, y con él los cortes.</p></div>" +
    "<details class='ayuda'><summary>Experiencias internacionales: cómo lo hacen otros institutos</summary><div class='ayuda-cuerpo'><p>La Oficina Nacional de Estadísticas del Reino Unido (Office for National Statistics, 2021) usó un mapa de este tipo para la mortalidad por COVID-19 de 2020, con dos tramos por eje cortados en la mediana (<a href='https://www.ons.gov.uk/peoplepopulationandcommunity/birthsdeathsandmarriages/deaths/articles/analysisofgeographicconcentrationsofcovid19mortalityovertimeenglandandwales/deathsoccurringbetween22februaryand28august2020' target='_blank' rel='noopener' style='color:var(--c-azul)'>publicación, en inglés</a>). Un tutorial de Biesecker, Zahnd, Brandt, Adams y Eberth (2020), publicado en la revista <em>Preventing Chronic Disease</em>, de Estados Unidos, usa tres tramos con el mismo número de territorios, como el visualizador, y advierte que territorios con valores parecidos pueden caer en tramos distintos (<a href='https://www.cdc.gov/pcd/issues/2020/19_0254.htm' target='_blank' rel='noopener' style='color:var(--c-azul)'>artículo, en inglés</a>).</p></div></details>" },

{ modulo: 1, tipo: "contenido", titulo: "Comparaciones que exigen más cuidado",
  html: "<p>Algunas comparaciones cruzan una <strong>característica de un grupo de población</strong> (su edad, su origen) con una <strong>condición de vida</strong>. Son legítimas y responden preguntas de política pública. Pero leídas como causa, o como si hablaran de personas, producen <strong>una afirmación discriminatoria con apariencia de dato oficial</strong>. Tres del catálogo actual, en el mapa por comunas y sin filtro:</p>" +
    "<div class='tabla-wrap'><table class='tabla'>" +
    "<thead><tr><th scope='col'>Comparación</th><th scope='col'>Lo que muestra el mapa</th><th scope='col'>Lo que el mapa no dice</th></tr></thead>" +
    "<tbody>" +
    "<tr><td>«Analfabetismo y envejecimiento»<br>Temática Asistencia</td><td>63 comunas con los dos altos</td><td>Que quienes no saben leer o escribir sean las personas mayores</td></tr>" +
    "<tr><td>«Inmigración internacional y ocupación»<br>Temática Inmigración internacional</td><td>78 comunas con los dos altos</td><td>Que las personas ocupadas sean las inmigrantes, ni que la inmigración cree o quite empleo</td></tr>" +
    "<tr><td>«Envejecimiento y acceso a internet»<br>Temática Edad</td><td>76 comunas en la casilla «Alto» de personas mayores y «Bajo» de hogares con internet</td><td>Que los hogares sin internet sean los de personas mayores. En El Quisco, 32,4 % de las personas tiene 60 años o más y 95,0 % de los hogares tiene internet: está entre las 12 comunas con los dos altos</td></tr>" +
    "</tbody></table></div>" +
    "<div class='advertencia'><p><strong>El mapa habla de comunas, no de personas.</strong> Maipú tiene 6,2 % de inmigrantes internacionales y 56,0 % de personas ocupadas: los dos altos. El mapa no dice cuántas de esas personas ocupadas llegaron de otro país. Con estas comparaciones, escriba primero la pregunta y después abra el mapa.</p></div>" +
    "<div class='destacado'><p><strong>Para contrastar: «Pozo negro y basura enterrada o quemada»</strong>, en la temática Instalaciones sanitarias. Cruza dos condiciones de las viviendas, no un grupo de población. Coincide mucho (84 comunas en la casilla alta de los dos y solo 8 en las esquinas fuera de la diagonal), y aun así leerla como causa sería un error: una explicación posible, que no sale del mapa, es que donde no llega el alcantarillado tampoco llega la recolección de basura. La diferencia está en otra parte: un error con este par no le atribuye nada a un grupo de personas.</p></div>" +
    "<h2>En síntesis: antes de afirmar algo con un mapa comparado</h2>" +
    "<ol class='flujo'>" +
    "<li><span class='paso-num'>1</span><strong>¿Qué mide cada eje?</strong>Un porcentaje de personas, de hogares o de viviendas: cada uno sobre su propio total.</li>" +
    "<li><span class='paso-num'>2</span><strong>¿Contra qué universo?</strong>El nivel y el filtro con que se produjo el mapa: de ellos salen los cortes.</li>" +
    "<li><span class='paso-num'>3</span><strong>¿Cerca de un corte?</strong>Si el valor está junto a un número de la leyenda, la casilla es frágil: hay que decirlo. Quilpué (24,1 %) supera por 0,3 puntos el corte superior, que es 23,8 % (en la leyenda aparece redondeado como «&gt; 24%»).</li>" +
    "<li><span class='paso-num'>4</span><strong>¿Qué verbo se usó?</strong>Si tiene dirección (eleva, genera, lleva a), la agregó quien escribe. Si hay un tercer factor, hay que nombrarlo.</li>" +
    "</ol>" +
    "<details class='ayuda'><summary>Conceptos de esta pantalla: definiciones oficiales</summary><div class='ayuda-cuerpo'><p>Definiciones oficiales del INE. Cada enlace abre el documento (PDF) en otra pestaña, en la página citada.</p><p><strong>Inmigración internacional:</strong> «el movimiento de personas que llegan a residir habitualmente al país desde el extranjero». El censo la identifica con la pregunta 25: «Cuando nació, ¿en qué comuna o país vivía su madre?». <a href='https://censo2024.ine.gob.cl/wp-content/uploads/2025/04/Glosario_fecundidad_migracion_CPV2024.pdf#page=2' target='_blank' rel='noopener' style='color:var(--c-azul)'>Glosario de fecundidad y migración, p. 2</a></p></div></details>" },

{ modulo: 1, tipo: "emparejar", titulo: "Práctica: ¿qué le falta a esta afirmación?",
  instruccion: "Práctica sin nota. Seis afirmaciones hechas con un mapa comparado, en el mapa por comunas. Para cada una, indique qué la hace sostenible o qué le falta. Cada diagnóstico se usa una sola vez.",
  pares: [
    { izq: "Entre las comunas del país, Quilpué está claramente en el grupo «Alto» de personas de 60 años o más", der: "Ubica en un grupo un valor que está junto a un corte, sin decirlo" },
    { izq: "Entre las 345 comunas del país, Maipú está en el grupo alto de inmigración internacional y en el alto de ocupación", der: "Se sostiene tal como está" },
    { izq: "En Maipú, las personas inmigrantes son las que tienen empleo", der: "Atribuye a las personas lo que el mapa dice de las comunas" },
    { izq: "En las comunas del país con más pozo negro, la falta de alcantarillado provoca que la basura se entierre o se queme", der: "Agrega una causa que el mapa no muestra" },
    { izq: "El Quisco está entre las comunas con los dos indicadores altos en «Envejecimiento y acceso a internet»", der: "No dice contra qué conjunto de comunas se calcularon los cortes" },
    { izq: "Una comuna en la casilla «Bajo / Alto» es de las que siguen el patrón", der: "Confunde una esquina fuera de la diagonal con el patrón" }
  ],
  cierre: "Quilpué supera el corte superior por 0,3 puntos (24,1 % frente a 23,8 %): su casilla es frágil y hay que decirlo, no afirmarla con «claramente». La primera de Maipú se sostiene: declara el universo y describe lo que el mapa muestra. La segunda habla de personas, y el mapa habla de comunas: no dice cuántas de las personas ocupadas llegaron de otro país. «Provoca» tiene dirección, y la puso quien escribe; una explicación posible, que no sale del mapa, es que donde no llega el alcantarillado tampoco llega la recolección de basura. La de El Quisco es cierta entre las comunas del país, sin filtro, pero no lo dice: con otro universo, su casilla puede cambiar. Y las esquinas «Alto / Bajo» y «Bajo / Alto» son justamente las que no siguen el patrón." },

{ modulo: 1, tipo: "examen", titulo: "Ejercicio evaluado: ¿esta afirmación se sostiene?",
  html: "<p>Diez afirmaciones hechas con un mapa comparado. Clasifique cada una: <strong>se sostiene</strong>, <strong>no se sostiene</strong> o <strong>depende del filtro o del nivel</strong>. La tercera es la que hay que aprender a ver: afirmaciones sin error de lógica a las que les falta decir contra qué universo se hicieron. Este ejercicio es la evaluación del módulo.</p>" +
    "<p><strong>Clasifique cada afirmación según lo que se puede defender:</strong></p>",
  preguntas: [
    { t: "Entre todas las comunas del país, Alto del Carmen está en la casilla alta de los dos indicadores",
      opciones: [
        { t: "Se sostiene", ok: true },
        { t: "No se sostiene" },
        { t: "Depende del filtro o del nivel" } ] },
    { t: "Freirina está en la casilla alta de los dos indicadores",
      opciones: [
        { t: "Se sostiene" },
        { t: "No se sostiene" },
        { t: "Depende del filtro o del nivel", ok: true } ] },
    { t: "En estas comunas, el envejecimiento eleva el analfabetismo",
      opciones: [
        { t: "Se sostiene" },
        { t: "No se sostiene", ok: true },
        { t: "Depende del filtro o del nivel" } ] },
    { t: "La inmigración internacional genera ocupación en estas comunas",
      opciones: [
        { t: "Se sostiene" },
        { t: "No se sostiene", ok: true },
        { t: "Depende del filtro o del nivel" } ] },
    { t: "Entre las 345 comunas del país, hay algunas con muchas personas mayores y poco analfabetismo: no todas siguen el patrón",
      opciones: [
        { t: "Se sostiene", ok: true },
        { t: "No se sostiene" },
        { t: "Depende del filtro o del nivel" } ] },
    { t: "Tierra Amarilla está en el grupo Medio de analfabetismo",
      opciones: [
        { t: "Se sostiene" },
        { t: "No se sostiene" },
        { t: "Depende del filtro o del nivel", ok: true } ] },
    { t: "Los dos indicadores coinciden; una explicación posible, que no sale del mapa, es que las generaciones mayores tuvieron menos acceso a la escuela",
      opciones: [
        { t: "Se sostiene", ok: true },
        { t: "No se sostiene" },
        { t: "Depende del filtro o del nivel" } ] },
    { t: "En estas comunas, el envejecimiento lleva a tener menos internet en el hogar",
      opciones: [
        { t: "Se sostiene" },
        { t: "No se sostiene", ok: true },
        { t: "Depende del filtro o del nivel" } ] },
    { t: "Mi comuna está en la casilla «Bajo / Bajo» del mapa comparado",
      opciones: [
        { t: "Se sostiene" },
        { t: "No se sostiene" },
        { t: "Depende del filtro o del nivel", ok: true } ] },
    { t: "Entre las 345 comunas del país, 84 están en la casilla alta de pozo negro y de basura enterrada o quemada",
      opciones: [
        { t: "Se sostiene", ok: true },
        { t: "No se sostiene" },
        { t: "Depende del filtro o del nivel" } ] }
  ] }
  ]
};
