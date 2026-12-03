/* Motor de lecciones (plantillas/scorm-lecciones/) — 09-10-2026 (D4).
   Panel izquierdo del piloto D3 (portada con logos, avance y puntaje; lista de lecciones con ✓) y
   zona central y pie del motor de los cursos: la lección se muestra entera, como una pantalla de
   plantillas/scorm-player/, con «← Anterior · n / N · Siguiente →» al pie. El reto va primero y
   bloquea Siguiente hasta responderlo. La identidad gráfica la ponen tokens.css (del curso) y
   plantillas/scorm-player/player.css (sin modificar).
   Persistencia, puntaje y mecánicas (reto, clasificar, emparejar, tabla-lecturas, escenario,
   cierre-puntaje) vienen de salida/piloto-didactico/d/fuente/lecciones.js (md5 456d5641), que las
   trae de B y de A. Este es el único motor de lecciones que se mantiene: los pilotos A, B, D, D2 y
   D3 quedan como referencia y no se corrigen.
   Plan: pipeline/piloto-didactico/plan_piloto_d4.md. Uso: README.md de esta carpeta.
   10-10-2026 (sesión 2 de Censo, pipeline/censo2024/plan_sesion2.md): dibuja también quiz, vf,
   flashcards, ordenar y examen, copiados del motor de los cursos; si el curso trae examen, la nota es
   la suya; la lista se agrupa por módulo cuando hay más de uno.
   14-11-2026 (v2, plantillas/scorm-lecciones-v2/, copia del motor 18efd7b2): (1) reto, quiz y examen
   barajan sus alternativas solo a la vista (cada botón lleva data-idx con su índice en contenido.js);
   (2) la lista lateral sigue a la lección actual; (3) el examen dice qué preguntas fallaste.
   25-11-2026: (4) en la ventana emergente de Moodle el curso ocupa la ventana completa (ocuparVentanaMoodle). */
(function () {
  "use strict";

  /* 25-11-2026 (pantallazos de Gonzalo en notebook, monitor y celular). La ventana emergente de Moodle
     (mod/scorm/player.php?display=popup) pone arriba el nombre de la actividad, deja márgenes blancos y
     da al marco del curso un alto mínimo de 680 px: en pantallas bajas el pie («Siguiente») quedaba bajo
     el borde, y en el celular no había cómo llegar a él. El paquete se sirve desde el mismo dominio que
     Moodle, así que el curso pone su propio marco a ventana completa con una hoja de estilo en la página
     de Moodle (con !important, porque Moodle reescribe el alto en línea al redimensionar). Fuera de esa
     ventana (vista previa, «Ventana actual», otro dominio) no hace nada. Para quitarlo, borra este bloque. */
  (function ocuparVentanaMoodle() {
    try {
      var marco = window.frameElement, w = window.parent;
      if (!marco || w === window) return;
      if (!/\/mod\/scorm\/player\.php$/.test(w.location.pathname) ||
        !/[?&]display=popup(&|$)/.test(w.location.search)) return;
      var d = w.document;
      marco.setAttribute("data-curso-ventana-completa", "");
      if (d.getElementById("curso-ventana-completa")) return;
      var hoja = d.createElement("style");
      hoja.id = "curso-ventana-completa";
      hoja.textContent = "html, body { overflow: hidden !important; }" +
        " [data-curso-ventana-completa] { position: fixed !important; top: 0 !important; left: 0 !important;" +
        " width: 100% !important; height: 100% !important; max-width: none !important; max-height: none !important;" +
        " margin: 0 !important; border: 0 !important; z-index: 2147483647 !important; background: #fff; }";
      d.head.appendChild(hoja);
    } catch (e) { /* otro dominio o sin acceso a la página de Moodle: queda como estaba */ }
  })();

  var P = CONTENIDO.pantallas;
  var estado = { actual: 0, visitadas: [], examen: null, pts: {}, int: {}, err: {}, esc: {} };

  /* ---------- Persistencia (suspend_data, máx 4096) ---------- */
  function guardar() {
    var v = estado.visitadas.map(function (x) { return x ? "1" : "0"; }).join("");
    SCORM.guardarAvance(JSON.stringify({ p: estado.actual, v: v, e: estado.examen,
      pts: estado.pts, int: estado.int, err: estado.err, esc: estado.esc }));
  }
  function restaurar() {
    var crudo = SCORM.leerAvance();
    estado.visitadas = P.map(function () { return false; });
    if (!crudo) return;
    try {
      var d = JSON.parse(crudo);
      if (typeof d.p === "number" && d.p >= 0 && d.p < P.length) estado.actual = d.p;
      if (typeof d.v === "string") {
        for (var i = 0; i < P.length && i < d.v.length; i++) estado.visitadas[i] = d.v.charAt(i) === "1";
      }
      if (typeof d.e === "number") estado.examen = d.e;
      estado.pts = soloNumeros(d.pts);
      estado.int = soloNumeros(d.int);
      estado.err = soloNumeros(d.err);
      if (d.esc && typeof d.esc === "object" && !Array.isArray(d.esc)) {
        for (var id in d.esc) {
          if (d.esc.hasOwnProperty(id) && Array.isArray(d.esc[id]) && d.esc[id].every(function (x) {
            return typeof x === "number" && x >= 0 && x % 1 === 0;
          })) estado.esc[id] = d.esc[id];
        }
      }
    } catch (e) { /* avance corrupto: se parte de cero */ }
    sincronizarExamen();
  }

  /* ---------- Utilidades ---------- */
  function el(sel) { return document.querySelector(sel); }
  function crear(tag, clase, html) {
    var n = document.createElement(tag);
    if (clase) n.className = clase;
    if (html !== undefined) n.innerHTML = html;
    return n;
  }
  function esc(t) {
    return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function barajar(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  /* v2 (14-11-2026): en los tres cursos la correcta iba casi siempre en 2.ª posición. Las
     alternativas de reto, quiz y examen se barajan SOLO A LA VISTA: ordenVisible devuelve los
     índices originales en el orden en que se dibujan, y todo lo que se guarda o compara (estado.err,
     respuestas del examen, suspend_data) sigue usando el índice de contenido.js, así que un avance
     del motor anterior se reanuda igual. El orden se sortea una vez por clave y se recuerda mientras
     dure la visita a la pantalla (render() lo olvida al cambiar de lección). Un par Verdadero/Falso
     no se baraja. Escenarios y vf no pasan por aquí. */
  var ordenes = {}, ordenesDe = -1;
  function textoPlano(t) { return String(t).replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim(); }
  function esParVF(ops) {
    return ops.length === 2 && /^verdadero/i.test(textoPlano(ops[0].t)) && /^falso/i.test(textoPlano(ops[1].t));
  }
  function ordenVisible(clave, ops) {
    if (!ordenes[clave] || ordenes[clave].length !== ops.length) {
      var idx = ops.map(function (o, i) { return i; });
      ordenes[clave] = esParVF(ops) ? idx : barajar(idx);
    }
    return ordenes[clave];
  }
  /* Sin «modulos» en el contenido (error de autoría) el curso quedaba en blanco: se trata como sin módulo. */
  function moduloDe(pant) { return (CONTENIDO.modulos || [])[pant.modulo]; }

  /* Un avance guardado puede venir dañado o de otra versión: solo se aceptan números. */
  function soloNumeros(o) {
    var r = {};
    if (o && typeof o === "object" && !Array.isArray(o)) {
      for (var k in o) {
        if (o.hasOwnProperty(k) && typeof o[k] === "number" && isFinite(o[k])) r[k] = o[k];
      }
    }
    return r;
  }

  /* ---------- Contraste (WCAG 1.4.3 AA) ----------
     Los colores de módulo llegan desde contenido.js y cambian de curso en curso, así que un color
     de texto fijo en el CSS no puede garantizar 4.5:1 (con la paleta INE, el blanco daba 2,34:1
     sobre el verde y 2,77:1 sobre el naranjo). Se elige el color de texto que más contrasta y,
     si ninguno de los dos llega a 4.5:1, se oscurece el fondo del chip hasta que llegue. */
  var TEXTO_OSCURO = "#1a1a1a";
  function aRGB(hex) {
    var h = String(hex || "").replace("#", "");
    if (h.length === 3) h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2);
    if (h.length !== 6) return null;
    var r = [parseInt(h.substring(0, 2), 16), parseInt(h.substring(2, 4), 16), parseInt(h.substring(4, 6), 16)];
    return r.some(function (v) { return isNaN(v); }) ? null : r;
  }
  function aHex(rgb) {
    return "#" + rgb.map(function (v) {
      var s = Math.max(0, Math.min(255, Math.round(v))).toString(16);
      return s.length === 1 ? "0" + s : s;
    }).join("");
  }
  function luminancia(rgb) {
    var c = rgb.map(function (v) {
      var s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function razon(l1, l2) { return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); }
  /* Devuelve {fondo, texto} con al menos 4.5:1 entre ambos. */
  function parLegible(hexFondo) {
    var rgb = aRGB(hexFondo);
    if (!rgb) return null;
    var lOscuro = luminancia(aRGB(TEXTO_OSCURO));
    for (var i = 0; i < 20; i++) {
      var lf = luminancia(rgb);
      var cBlanco = razon(lf, 1), cOscuro = razon(lf, lOscuro);
      if (cBlanco >= 4.5 || cOscuro >= 4.5) {
        return { fondo: aHex(rgb), texto: cBlanco >= cOscuro ? "#ffffff" : TEXTO_OSCURO };
      }
      rgb = rgb.map(function (v) { return v * 0.9; }); /* zona muerta: oscurecer y reintentar */
    }
    return { fondo: aHex(rgb), texto: "#ffffff" };
  }

  /* ---------- Puntaje del piloto ----------
     Retos: 2 al primer intento, 1 al segundo, 0 después. Emparejar con «puntua»: 1 por par en la
     primera comprobación. Escenario: suma del mejor puntaje de cada nivel. Solo cuenta la primera
     vez (registrarPuntos no sobrescribe), y el total suma únicamente ids que existen en el
     contenido, acotados a su máximo: un avance ajeno no infla el puntaje. */
  function maximoDe(pant) {
    if (pant.reto) return 2;
    if (pant.tipo === "emparejar" && pant.puntua) return pant.pares.length;
    if (pant.tipo === "escenario") {
      return pant.niveles.reduce(function (s, n) {
        return s + Math.max.apply(null, n.opciones.map(function (o) { return o.pts; }));
      }, 0);
    }
    return 0;
  }
  function idPuntaje(pant) { return pant.reto ? pant.reto.id : pant.id; }
  function puntuables() {
    var r = [];
    P.forEach(function (pant, i) {
      var max = maximoDe(pant);
      if (max > 0) r.push({ i: i, id: idPuntaje(pant), max: max, titulo: pant.titulo });
    });
    return r;
  }
  function puntajeMaximo() {
    return puntuables().reduce(function (s, x) { return s + x.max; }, 0);
  }
  function puntajeTotal() {
    return puntuables().reduce(function (s, x) {
      var n = estado.pts.hasOwnProperty(x.id) ? estado.pts[x.id] : 0;
      return s + Math.max(0, Math.min(x.max, n));
    }, 0);
  }
  function registrarPuntos(id, n) {
    if (estado.pts.hasOwnProperty(id)) return false;
    estado.pts[id] = n;
    guardar();
    pintarMarcador();
    reportarSiCompleto();
    return true;
  }

  /* Módulo completado = todas las lecciones de contenido completadas; la de resultado no cuenta,
     para que quien vea su insignia y cierre la ventana no quede incompleto. En ese momento se envía
     la nota, y se vuelve a enviar si después suma puntos. Antes, nada: en el piloto D, entrar directo
     a «Tu resultado» marcaba el módulo como completado aunque tuviera 0 puntos. */
  function faltantes() {
    return P.filter(function (pant, i) { return pant.tipo !== "cierre-puntaje" && !estado.visitadas[i]; }).length;
  }
  function reportarSiCompleto() {
    if (indiceExamen() >= 0 || faltantes() > 0) return false;
    var max = puntajeMaximo();
    SCORM.reportarCompletado(max > 0 ? puntajeTotal() * 100 / max : 100);
    return true;
  }
  /* Evaluación (tipo examen). Si el curso la trae, la nota es la suya, como en el motor de los
     cursos: se envía al responderla, aprobada o reprobada, con el mejor intento. Abrir todas las
     lecciones no envía nota (en la prueba de Censo del 09-10 eso daba completed con 100), y la
     lección de la evaluación lleva ✓ solo si está aprobada. */
  function indiceExamen() {
    for (var i = 0; i < P.length; i++) if (P[i].tipo === "examen") return i;
    return -1;
  }
  function minimoExamen() {
    var i = indiceExamen();
    return (i >= 0 && P[i].minimo) || CONTENIDO.aprobacion || 60;
  }
  function examenAprobado() { return estado.examen !== null && estado.examen >= minimoExamen(); }
  function sincronizarExamen() {
    var i = indiceExamen();
    if (i >= 0) estado.visitadas[i] = examenAprobado();
  }

  /* El marcador es aria-live: se escribe solo si cambia, o un lector de pantalla lo repetiría en
     cada lección. Con evaluación dice su estado; sin ella, el puntaje; sin ninguno de los dos, se
     oculta (Censo mostraba «0 / 0 pts»). */
  function pintarMarcador() {
    var m = el("#marcador");
    if (!m) return;
    var texto = "", titulo = "";
    if (indiceExamen() >= 0) {
      titulo = "Resultado de la evaluación";
      texto = estado.examen === null ? "Evaluación pendiente"
        : examenAprobado() ? "Evaluación aprobada: " + estado.examen + "%"
        : "Evaluación: " + estado.examen + "% · mínimo " + minimoExamen() + "%";
    } else if (puntajeMaximo() > 0) {
      titulo = "Puntaje del módulo";
      texto = puntajeTotal() + " / " + puntajeMaximo() + " pts";
    }
    if (m.textContent !== texto) m.textContent = texto;
    m.hidden = !texto;
    if (titulo) m.title = titulo; else m.removeAttribute("title");
  }

  /* Un <a> sin target navega el iframe donde Moodle sirve el SCORM: la persona sale del curso
     y se pierde el reporte de avance y nota. Se abre en pestaña nueva y se avisa en el nombre
     accesible, porque visualmente solo se ve la flecha ↗ que agrega player.css. */
  function prepararEnlaces(contenedor) {
    contenedor.querySelectorAll('a[href^="http"]').forEach(function (a) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      if (!a.querySelector(".sr-solo")) {
        a.appendChild(crear("span", "sr-solo", " (se abre en una pestaña nueva)"));
      }
    });
  }

  /* Reto antes de la lectura: dos intentos; la retroalimentación («porque») aparece siempre al
     cerrar, acierte o no. Al volver a la pantalla se muestra el resultado guardado. */
  function renderReto(caja, pant) {
    var r = pant.reto;
    var act = crear("div", "actividad reto");
    act.appendChild(crear("div", "reto-etiqueta", "Reto · 2 puntos"));
    if (r.imagen) {
      var fig = crear("figure", "media reto-imagen");
      var img = crear("img");
      img.src = r.imagen.src;
      img.alt = r.imagen.alt;
      fig.appendChild(img);
      act.appendChild(fig);
    }
    var preg = crear("div", "act-instruccion", esc(r.pregunta));
    preg.id = "pregunta-" + r.id;
    act.appendChild(preg);
    var grupo = crear("div");
    grupo.setAttribute("role", "group");
    grupo.setAttribute("aria-labelledby", preg.id);
    var zonaRetro = crear("div");
    zonaRetro.setAttribute("role", "status");
    zonaRetro.tabIndex = -1;
    /* Mientras el reto no se cierre, Siguiente queda bloqueado y este aviso dice por qué (pintarPie
       lo enlaza con aria-describedby). Se quita al cerrar el reto. */
    var espera = crear("p", "reto-espera", "Responda el reto para continuar.");
    espera.id = "reto-espera";
    /* v2: botones[idx] es el botón de r.opciones[idx] (índice original), aunque se dibujen barajados. */
    var botones = [];
    function correcta() { return r.opciones.filter(function (o) { return o.ok; })[0].t; }
    function cerrar(puntos, desdeClic) {
      if (espera.parentNode) espera.parentNode.removeChild(espera);
      botones.forEach(function (b, idx) {
        b.disabled = true;
        if (r.opciones[idx].ok) b.classList.add("correcta");
      });
      var titular = puntos === 2 ? "¡Correcto al primer intento! +2."
        : puntos === 1 ? "Correcto al segundo intento. +1."
        : "La respuesta era «" + esc(correcta()) + "».";
      zonaRetro.innerHTML = "";
      zonaRetro.appendChild(crear("div", "retro " + (puntos > 0 ? "ok" : "no"),
        "<strong>" + titular + "</strong> " + r.porque));
      if (desdeClic) zonaRetro.focus();
    }
    function avisoUnIntento() {
      zonaRetro.innerHTML = "";
      zonaRetro.appendChild(crear("div", "retro no",
        "<strong>No es esa.</strong> Le queda un intento, por 1 punto."));
    }
    ordenVisible("reto", r.opciones).forEach(function (idx) {
      var op = r.opciones[idx];
      var b = crear("button", "opcion", esc(op.t));
      b.setAttribute("data-idx", idx);
      b.addEventListener("click", function () {
        if (estado.pts.hasOwnProperty(r.id)) return;
        var usados = (estado.int[r.id] || 0) + 1;
        estado.int[r.id] = usados;
        if (op.ok) { registrarPuntos(r.id, usados === 1 ? 2 : 1); cerrar(estado.pts[r.id], true); return; }
        b.classList.add("incorrecta");
        b.disabled = true;
        estado.err[r.id] = idx;
        if (usados >= 2) { registrarPuntos(r.id, 0); cerrar(0, true); return; }
        guardar();
        avisoUnIntento();
        zonaRetro.focus();
      });
      botones[idx] = b;
      grupo.appendChild(b);
    });
    act.appendChild(grupo);
    act.appendChild(zonaRetro);
    act.appendChild(espera);
    caja.appendChild(act);
    if (estado.pts.hasOwnProperty(r.id)) {
      cerrar(estado.pts[r.id], false);
    } else if ((estado.int[r.id] || 0) >= 1) {
      /* Volver a mitad del reto: se repone la alternativa errada y el aviso del intento restante. */
      var k = estado.err[r.id];
      if (typeof k === "number" && botones[k] && !r.opciones[k].ok) {
        botones[k].classList.add("incorrecta");
        botones[k].disabled = true;
      }
      avisoUnIntento();
    }
  }

  /* Cómo se opera cada actividad, visible antes de empezar. La revisión de contrapartes
     (01-10-2026) mostró que sin esto la mecánica no se descubre: tres revisoras pidieron
     «arrastrar». No se cambia a arrastre: el clic es lo que hace operable la actividad con
     teclado (hallazgo A1 del QA de accesibilidad). */
  function ayuda(act, texto) {
    act.appendChild(crear("p", "act-ayuda", texto));
  }

  function renderClasificar(caja, pant) {
    var act = crear("div", "actividad");
    act.appendChild(crear("div", "act-instruccion", pant.instruccion));
    ayuda(act, "Haga clic en una tarjeta y luego en la categoría donde corresponde. Con teclado: recorra con Tab y confirme con Enter o la barra espaciadora.");
    var fichasZona = crear("div", "clasif-fichas");
    var cats = crear("div", "clasif-cats");
    var seleccion = null;
    var pendientes = pant.fichas.length;
    /* Toda la retroalimentación era visual (color y tachado): sin esto, quien use lector de
       pantalla no sabe si acertó. */
    var aviso = crear("div", "sr-solo");
    aviso.setAttribute("role", "status");
    var cierre = crear("div");

    var zonas = {};
    pant.categorias.forEach(function (cat) {
      var c = crear("div", "cat");
      /* WCAG 2.1.1 nivel A: la categoría era un <div> con onclick, inalcanzable por teclado. */
      c.setAttribute("role", "button");
      c.setAttribute("tabindex", "0");
      c.setAttribute("aria-label", "Colocar el caso seleccionado en la categoría " + cat.nombre);
      var h = crear("h4", null, esc(cat.nombre)); h.style.color = cat.color || "var(--c-azul)";
      c.appendChild(h);
      var z = crear("div", "cat-zona");
      c.appendChild(z);
      zonas[cat.id] = z;
      function colocar() {
        if (!seleccion) {
          aviso.textContent = "Primero elija un caso de la lista y después la categoría.";
          return;
        }
        var ficha = seleccion; seleccion = null;
        var texto = ficha.textContent;
        var ok = ficha.dataset.cat === cat.id;
        var puesta = crear("span", "ficha-puesta " + (ok ? "ok" : "no"), esc(texto));
        puesta.title = ok ? "Correcto" : "Iba en la otra categoría";
        z.appendChild(puesta);
        var buenaCat = null;
        if (!ok) {
          buenaCat = pant.categorias.filter(function (x) { return x.id === ficha.dataset.cat; })[0];
          zonas[ficha.dataset.cat].appendChild(crear("span", "ficha-puesta ok", esc(texto)));
        }
        aviso.textContent = ok
          ? "Correcto: «" + texto + "» va en " + cat.nombre + "."
          : "Incorrecto: «" + texto + "» iba en " + (buenaCat ? buenaCat.nombre : "la otra categoría") + ".";
        ficha.remove();
        pendientes--;
        act.querySelectorAll(".cat").forEach(function (x) { x.classList.remove("recibe"); });
        /* El foco vivía en la ficha recién eliminada: sin esto vuelve al <body>. */
        var quedan = fichasZona.querySelectorAll(".ficha");
        if (quedan.length) {
          quedan[0].focus();
        } else {
          c.focus();
          cierre.appendChild(crear("div", "retro info", pant.cierre || "Actividad completada. Revise dónde quedó cada caso."));
        }
      }
      c.addEventListener("click", colocar);
      c.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") { e.preventDefault(); colocar(); }
      });
      cats.appendChild(c);
    });

    barajar(pant.fichas).forEach(function (f) {
      var b = crear("button", "ficha", esc(f.t));
      b.dataset.cat = f.cat;
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", function (ev) {
        ev.stopPropagation();
        act.querySelectorAll(".ficha").forEach(function (x) {
          x.classList.remove("seleccionada"); x.setAttribute("aria-pressed", "false");
        });
        b.classList.add("seleccionada");
        b.setAttribute("aria-pressed", "true");
        seleccion = b;
        act.querySelectorAll(".cat").forEach(function (x) { x.classList.add("recibe"); });
        aviso.textContent = "Eligió «" + b.textContent + "». Ahora indique la categoría.";
      });
      fichasZona.appendChild(b);
    });

    act.appendChild(fichasZona);
    act.appendChild(cats);
    act.appendChild(cierre);
    act.appendChild(aviso);
    caja.appendChild(act);
  }

  var nEmparejar = 0;
  function renderEmparejar(caja, pant) {
    var act = crear("div", "actividad");
    act.appendChild(crear("div", "act-instruccion", pant.instruccion));
    ayuda(act, "En cada fila, elija la opción que corresponde en la lista desplegable y luego presione «Comprobar».");
    if (pant.puntua) {
      ayuda(act, estado.pts.hasOwnProperty(pant.id)
        ? "Su primera comprobación ya sumó " + estado.pts[pant.id] + " de " + pant.pares.length + " puntos. Puede seguir practicando."
        : "Solo la primera comprobación con todas las filas elegidas suma puntos: 1 por cada pareja correcta.");
    }
    var opciones = barajar(pant.pares.map(function (p) { return p.der; }));
    var filas = [];
    pant.pares.forEach(function (p) {
      var fila = crear("div", "pareja");
      /* El <label> no apuntaba a nada: el lector de pantalla anunciaba el select sin su enunciado.
         El id lleva contador global porque una misma pantalla puede traer varias actividades. */
      var idSel = "emparejar-" + (++nEmparejar);
      var lab = crear("label", null, esc(p.izq));
      lab.setAttribute("for", idSel);
      fila.appendChild(lab);
      var sel = crear("select");
      sel.id = idSel;
      sel.appendChild(crear("option", null, "— elija —"));
      opciones.forEach(function (o) { var op = crear("option", null, esc(o)); op.value = o; sel.appendChild(op); });
      fila.appendChild(sel);
      filas.push({ fila: fila, sel: sel, correcto: p.der });
      act.appendChild(fila);
    });
    var comprobar = crear("button", "btn btn-primario", "Comprobar");
    var zonaRetro = crear("div");
    zonaRetro.setAttribute("role", "status");
    comprobar.addEventListener("click", function () {
      /* Con puntaje, una comprobación con filas vacías no cuenta: si contara, apretar «Comprobar»
         para tantear costaría puntos sin vuelta atrás. */
      if (pant.puntua && !estado.pts.hasOwnProperty(pant.id) &&
          filas.some(function (f) { return f.sel.selectedIndex === 0; })) {
        zonaRetro.innerHTML = "";
        zonaRetro.appendChild(crear("div", "retro no",
          "Elija una opción en todas las filas antes de comprobar: la primera comprobación completa es la que suma puntos."));
        return;
      }
      var aciertos = 0;
      filas.forEach(function (f) {
        var ok = f.sel.value === f.correcto;
        f.fila.classList.remove("ok", "no");
        f.fila.classList.add(ok ? "ok" : "no");
        if (ok) aciertos++;
      });
      zonaRetro.innerHTML = "";
      zonaRetro.appendChild(crear("div", "retro " + (aciertos === filas.length ? "ok" : "no"),
        aciertos === filas.length ? "<strong>¡Correcto!</strong> " + (pant.cierre || "")
          : "Tiene " + aciertos + " de " + filas.length + " correctas. Corrija las marcadas en rojo."));
      if (pant.puntua && registrarPuntos(pant.id, aciertos)) {
        zonaRetro.appendChild(crear("p", "act-ayuda", "Esta comprobación sumó " + aciertos + " de " +
          filas.length + " puntos. Puede seguir corrigiendo para practicar; el puntaje ya quedó registrado."));
      }
    });
    act.appendChild(comprobar);
    act.appendChild(zonaRetro);
    caja.appendChild(act);
  }

  /* Formato chileno: coma decimal. Un decimal solo si el valor es exacto a un decimal (37,5);
     si no, entero (53,33 → 53), que es como lo redacta la fuente. */
  function fmtNum(x) {
    var r1 = Math.round(x * 10) / 10;
    var v = Math.abs(x - r1) < 1e-9 ? r1 : Math.round(x);
    return String(v).replace(".", ",");
  }

  /* Una tabla, cuatro lecturas: cada botón recalcula todas las celdas desde los absolutos,
     incluidos los totales, y destaca la celda que la frase describe (borde + negrita, no solo color). */
  function renderTablaLecturas(caja, pant) {
    var d = pant.datos, nf = d.length, nc = d[0].length, i, j;
    var M = d.map(function (fila) {
      return fila.concat([fila.reduce(function (a, b) { return a + b; }, 0)]);
    });
    var totales = [];
    for (j = 0; j <= nc; j++) {
      var s = 0;
      for (i = 0; i < nf; i++) s += M[i][j];
      totales.push(s);
    }
    M.push(totales);
    function valor(modo, i, j) {
      if (modo === "abs") return fmtNum(M[i][j]);
      var base = modo === "fila" ? M[i][nc] : modo === "columna" ? M[nf][j] : M[nf][nc];
      return fmtNum(M[i][j] * 100 / base) + " %";
    }
    var act = crear("div", "actividad tabla-lecturas");
    var botonera = crear("div", "tl-botones");
    botonera.setAttribute("role", "group");
    botonera.setAttribute("aria-label", "Opciones de porcentaje");
    var tabla = crear("table", "tl-tabla");
    tabla.appendChild(crear("caption", null, esc(pant.leyenda || "")));
    var thead = crear("thead"), trh = crear("tr");
    trh.appendChild(crear("td"));
    pant.columnas.concat(["Total"]).forEach(function (c) {
      var th = crear("th", null, esc(c)); th.scope = "col"; trh.appendChild(th);
    });
    thead.appendChild(trh);
    tabla.appendChild(thead);
    var tbody = crear("tbody"), celdas = [];
    pant.filas.concat(["Total"]).forEach(function (f, i) {
      var tr = crear("tr"), th = crear("th", null, esc(f));
      th.scope = "row";
      tr.appendChild(th);
      celdas.push([]);
      for (var j = 0; j <= nc; j++) { var td = crear("td"); celdas[i].push(td); tr.appendChild(td); }
      tbody.appendChild(tr);
    });
    tabla.appendChild(tbody);
    var frase = crear("div", "tl-frase");
    frase.setAttribute("role", "status");
    var botones = [];
    function aplicar(k) {
      var lec = pant.lecturas[k];
      for (var i = 0; i <= nf; i++) {
        for (var j = 0; j <= nc; j++) {
          celdas[i][j].textContent = valor(lec.modo, i, j);
          celdas[i][j].classList.toggle("tl-foco", i === lec.celda[0] && j === lec.celda[1]);
        }
      }
      botones.forEach(function (b, x) { b.setAttribute("aria-pressed", x === k ? "true" : "false"); });
      frase.innerHTML = "<strong>" + esc(lec.etiqueta) + ":</strong> " + esc(lec.frase);
    }
    pant.lecturas.forEach(function (lec, k) {
      var b = crear("button", "btn btn-secundario tl-boton", esc(lec.etiqueta));
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", function () { aplicar(k); });
      botones.push(b);
      botonera.appendChild(b);
    });
    act.appendChild(botonera);
    act.appendChild(tabla);
    act.appendChild(frase);
    caja.appendChild(act);
    aplicar(0);
  }

  /* Escenario de decisión: niveles en secuencia, una elección por nivel, sin vuelta atrás.
     El recorrido se guarda en estado.esc[id]; si viene dañado (índices fuera de rango) se descarta
     y el escenario parte de cero. Al terminar se muestran todas las decisiones posibles. */
  function renderEscenario(caja, pant) {
    var elegidas = (estado.esc[pant.id] || []).slice();
    var valido = elegidas.length <= pant.niveles.length && elegidas.every(function (k, n) {
      return k < pant.niveles[n].opciones.length;
    });
    if (!valido) elegidas = [];
    var act = crear("div", "actividad escenario");
    var cont = crear("div");
    var final = crear("div");
    act.appendChild(cont);
    act.appendChild(final);
    caja.appendChild(act);

    function maxNivel(nivel) {
      return Math.max.apply(null, nivel.opciones.map(function (o) { return o.pts; }));
    }
    function consecuencia(nivel, op) {
      var clase = op.pts === maxNivel(nivel) ? "ok" : op.pts === 0 ? "no" : "info";
      return crear("div", "retro " + clase, "<strong>+" + op.pts + (op.pts === 1 ? " punto." : " puntos.") +
        "</strong> " + op.consecuencia);
    }
    function pintarNivel(n, interactivo) {
      var nivel = pant.niveles[n];
      var bloque = crear("div", "esc-nivel");
      var preg = crear("div", "act-instruccion",
        "Decisión " + (n + 1) + " de " + pant.niveles.length + " · " + esc(nivel.pregunta));
      preg.id = "esc-" + pant.id + "-" + n;
      preg.tabIndex = -1;
      bloque.appendChild(preg);
      var grupo = crear("div");
      grupo.setAttribute("role", "group");
      grupo.setAttribute("aria-labelledby", preg.id);
      var zona = crear("div");
      zona.setAttribute("role", "status");
      nivel.opciones.forEach(function (op, k) {
        var b = crear("button", "opcion", esc(op.t));
        if (!interactivo) {
          b.disabled = true;
          if (k === elegidas[n]) b.classList.add("elegida");
        }
        b.addEventListener("click", function () {
          if (elegidas.length !== n) return;
          elegidas.push(k);
          estado.esc[pant.id] = elegidas.slice();
          grupo.querySelectorAll(".opcion").forEach(function (x) { x.disabled = true; });
          b.classList.add("elegida");
          zona.appendChild(consecuencia(nivel, op));
          guardar();
          avanzar(true);
        });
        grupo.appendChild(b);
      });
      bloque.appendChild(grupo);
      bloque.appendChild(zona);
      if (!interactivo) zona.appendChild(consecuencia(nivel, nivel.opciones[elegidas[n]]));
      cont.appendChild(bloque);
      return preg;
    }
    function avanzar(desdeClic) {
      if (elegidas.length < pant.niveles.length) {
        var preg = pintarNivel(elegidas.length, true);
        if (desdeClic) preg.focus();
        return;
      }
      var total = elegidas.reduce(function (s, k, n) { return s + pant.niveles[n].opciones[k].pts; }, 0);
      registrarPuntos(pant.id, total);
      final.innerHTML = "";
      var cierre = crear("div", "retro info esc-cierre",
        "<strong>Sumó " + total + " de " + maximoDe(pant) + " puntos en este encargo.</strong> " + pant.cierre);
      cierre.tabIndex = -1;
      final.appendChild(cierre);
      var otras = crear("details", "esc-otras");
      otras.appendChild(crear("summary", null, "Ver las otras decisiones"));
      pant.niveles.forEach(function (nivel, n) {
        otras.appendChild(crear("p", null, "<strong>Decisión " + (n + 1) + ":</strong> " + esc(nivel.pregunta)));
        var ul = crear("ul");
        nivel.opciones.forEach(function (op) {
          ul.appendChild(crear("li", null, "<strong>" + esc(op.t) + "</strong> (+" + op.pts + "). " + op.consecuencia));
        });
        otras.appendChild(ul);
      });
      final.appendChild(otras);
      if (desdeClic) cierre.focus();
    }
    for (var n = 0; n < elegidas.length; n++) pintarNivel(n, false);
    avanzar(false);
  }

  /* Cierre: insignia según el puntaje, lecciones que faltan para completar el módulo, lista de lo
     que conviene repasar con acceso directo y reporte a la plataforma si el recorrido está completo. */
  function renderCierrePuntaje(caja, pant) {
    var total = puntajeTotal(), max = puntajeMaximo();
    var ins = pant.insignias.filter(function (x) { return total >= x.min; })[0];
    var panel = crear("div", "actividad cierre-puntaje");
    var medalla = crear("div", "insignia insignia-" + ins.clase);
    medalla.appendChild(crear("div", "insignia-nombre", esc(ins.nombre)));
    medalla.appendChild(crear("div", "insignia-texto", esc(ins.texto)));
    panel.appendChild(medalla);
    panel.appendChild(crear("div", "puntaje", total + " / " + max + " puntos"));
    var faltan = faltantes();
    if (faltan > 0) {
      panel.appendChild(crear("p", "cierre-faltan", "<strong>Para completar el módulo " +
        (faltan === 1 ? "le falta 1 lección" : "le faltan " + faltan + " lecciones") +
        ":</strong> las que no tienen ✓ en la lista de lecciones (☰). Su puntaje se enviará a la plataforma cuando las termine."));
    }
    var pendientes = puntuables().filter(function (x) {
      return !estado.pts.hasOwnProperty(x.id) || estado.pts[x.id] === 0;
    });
    if (pendientes.length) {
      panel.appendChild(crear("p", null, "<strong>Para repasar:</strong>"));
      var ul = crear("ul", "cierre-pendientes");
      pendientes.forEach(function (x) {
        var li = crear("li");
        var b = crear("button", "btn-enlace", esc(x.titulo) +
          (estado.pts.hasOwnProperty(x.id) ? " (0 puntos)" : " (sin responder)"));
        b.addEventListener("click", function () {
          irA(x.i);
          /* El botón con foco desaparece al redibujar: el foco pasa al título de la pantalla nueva. */
          var h = el("#escenario h1");
          if (h) { h.tabIndex = -1; h.focus(); }
        });
        li.appendChild(b);
        ul.appendChild(li);
      });
      panel.appendChild(ul);
    }
    /* Formato B: el panel va en su propia tarjeta, la primera del cierre (armarTarjetas). */
    caja.appendChild(panel);
    reportarSiCompleto();
  }


  /* =====================================================================
     Actividades del motor de los cursos (sesión 2 de Censo, 10-10-2026): quiz, vf, flashcards,
     ordenar y examen, copiadas de plantillas/scorm-player/player.js (d7fe6924) con el mismo
     comportamiento y el mismo marcado, así que player.css las dibuja igual que en el curso de hoy.
     No dan puntos. El examen pone la nota del curso (ver indiceExamen). Plan:
     pipeline/censo2024/plan_sesion2.md.
     ===================================================================== */
  function renderQuiz(caja, pant) {
    var act = crear("div", "actividad");
    act.appendChild(crear("div", "act-instruccion", pant.instruccion || "Seleccione una alternativa:"));
    var zonaRetro = crear("div");
    /* v2: barajadas a la vista; la correcta se busca por data-idx, no por posición en el DOM. */
    ordenVisible("quiz", pant.opciones).forEach(function (idx) {
      var op = pant.opciones[idx];
      var b = crear("button", "opcion", op.t);
      b.setAttribute("data-idx", idx);
      b.addEventListener("click", function () {
        act.querySelectorAll(".opcion").forEach(function (x) { x.disabled = true; });
        b.classList.add(op.ok ? "correcta" : "incorrecta");
        if (!op.ok) {
          act.querySelectorAll(".opcion").forEach(function (x) {
            if (pant.opciones[+x.getAttribute("data-idx")].ok) x.classList.add("correcta");
          });
        }
        zonaRetro.innerHTML = "";
        zonaRetro.appendChild(crear("div", "retro " + (op.ok ? "ok" : "no"),
          (op.ok ? "<strong>¡Correcto!</strong> " : "<strong>Revisemos:</strong> ") + (op.retro || "")));
        if (pant.revelar) zonaRetro.appendChild(crear("div", null, pant.revelar));
      });
      act.appendChild(b);
    });
    act.appendChild(zonaRetro);
    caja.appendChild(act);
  }

  function renderVF(caja, pant) {
    pant.items.forEach(function (item, n) {
      var act = crear("div", "actividad");
      act.appendChild(crear("div", "act-instruccion", (n + 1) + ". " + item.t));
      var zonaRetro = crear("div");
      ["Verdadero", "Falso"].forEach(function (etq, idx) {
        var esV = idx === 0;
        var b = crear("button", "opcion", etq);
        b.addEventListener("click", function () {
          act.querySelectorAll(".opcion").forEach(function (x) { x.disabled = true; });
          var acierta = (esV === item.v);
          b.classList.add(acierta ? "correcta" : "incorrecta");
          zonaRetro.innerHTML = "";
          zonaRetro.appendChild(crear("div", "retro " + (acierta ? "ok" : "no"),
            (acierta ? "<strong>¡Correcto!</strong> " : "<strong>La respuesta era «" + (item.v ? "Verdadero" : "Falso") + "».</strong> ") + (item.retro || "")));
        });
        act.appendChild(b);
      });
      act.appendChild(zonaRetro);
      caja.appendChild(act);
    });
  }

  function renderFlash(caja, pant) {
    var act = crear("div", "actividad");
    act.appendChild(crear("div", "act-instruccion", pant.instruccion || "Toque cada tarjeta para ver la definición oficial:"));
    var grid = crear("div", "flash-grid");
    pant.tarjetas.forEach(function (t) {
      var f = crear("div", "flash");
      f.setAttribute("role", "button"); f.setAttribute("tabindex", "0");
      var inner = crear("div", "flash-inner");
      inner.appendChild(crear("div", "flash-cara flash-frente", esc(t.frente)));
      inner.appendChild(crear("div", "flash-cara flash-dorso", esc(t.dorso)));
      f.appendChild(inner);
      function voltear() { f.classList.toggle("volteada"); }
      f.addEventListener("click", voltear);
      f.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); voltear(); } });
      grid.appendChild(f);
    });
    act.appendChild(grid);
    caja.appendChild(act);
  }

  function renderOrdenar(caja, pant) {
    var act = crear("div", "actividad");
    act.appendChild(crear("div", "act-instruccion", pant.instruccion));
    ayuda(act, "Mueva cada paso con las flechas ▲ y ▼ hasta dejarlos en orden, y luego presione «Comprobar orden». Con teclado: recorra con Tab y use Enter sobre cada flecha.");
    var lista = crear("div");
    var orden = barajar(pant.pasos.map(function (t, i) { return { t: t, pos: i }; }));
    /* evitar que salga ya ordenada */
    var yaOrdenada = orden.every(function (x, i) { return x.pos === i; });
    if (yaOrdenada && orden.length > 1) { var t0 = orden[0]; orden[0] = orden[1]; orden[1] = t0; }

    function pintar(focoIdx, dir) {
      lista.innerHTML = "";
      orden.forEach(function (item, i) {
        var fila = crear("div", "orden-item");
        fila.appendChild(crear("span", "num", (i + 1) + "."));
        fila.appendChild(crear("span", null, esc(item.t)));
        var fl = crear("span", "flechas");
        var up = crear("button", null, "▲"); up.disabled = i === 0;
        var dn = crear("button", null, "▼"); dn.disabled = i === orden.length - 1;
        /* El lector de pantalla solo leía el glifo del triángulo. */
        up.setAttribute("aria-label", "Subir un lugar: " + item.t);
        dn.setAttribute("aria-label", "Bajar un lugar: " + item.t);
        up.addEventListener("click", function () { orden.splice(i - 1, 0, orden.splice(i, 1)[0]); pintar(i - 1, "up"); });
        dn.addEventListener("click", function () { orden.splice(i + 1, 0, orden.splice(i, 1)[0]); pintar(i + 1, "dn"); });
        fl.appendChild(up); fl.appendChild(dn);
        fila.appendChild(fl);
        lista.appendChild(fila);
      });
      /* Repintar destruye el botón que tenía el foco: hay que devolvérselo al equivalente
         de la fila movida, o al otro sentido si el paso quedó en un extremo. */
      if (focoIdx === undefined) return;
      var filaFoco = lista.querySelectorAll(".orden-item")[focoIdx];
      if (!filaFoco) return;
      var btns = filaFoco.querySelectorAll(".flechas button");
      var preferido = btns[dir === "up" ? 0 : 1];
      if (preferido && !preferido.disabled) preferido.focus();
      else if (btns[dir === "up" ? 1 : 0] && !btns[dir === "up" ? 1 : 0].disabled) btns[dir === "up" ? 1 : 0].focus();
    }
    pintar();
    var comprobar = crear("button", "btn btn-primario", "Comprobar orden");
    var zonaRetro = crear("div");
    zonaRetro.setAttribute("role", "status");
    comprobar.addEventListener("click", function () {
      var todoOk = true;
      lista.querySelectorAll(".orden-item").forEach(function (fila, i) {
        var ok = orden[i].pos === i;
        fila.classList.remove("ok", "no");
        fila.classList.add(ok ? "ok" : "no");
        if (!ok) todoOk = false;
      });
      zonaRetro.innerHTML = "";
      zonaRetro.appendChild(crear("div", "retro " + (todoOk ? "ok" : "no"),
        todoOk ? "<strong>¡Correcto!</strong> " + (pant.cierre || "") : "Aún hay pasos fuera de lugar: los marcados en rojo. Reordene y vuelva a comprobar."));
    });
    act.appendChild(lista);
    act.appendChild(comprobar);
    act.appendChild(zonaRetro);
    caja.appendChild(act);
  }


  /* Como en el motor de los cursos, salvo dos cosas: todo va dentro de div.examen, y al enviar se
     actualizan el ✓ de la lección (solo aprobada) y el estado de la evaluación en la portada. */
  function renderExamen(caja, pant) {
    var minimo = minimoExamen();
    var cont = crear("div", "examen");
    if (estado.examen !== null) {
      cont.appendChild(resumenExamen(null, estado.examen, minimo));
    }
    var form = crear("div");
    var respuestas = pant.preguntas.map(function () { return null; });
    pant.preguntas.forEach(function (preg, i) {
      var bloque = crear("div", "examen-preg");
      var h = crear("h3", null, (i + 1) + ". " + preg.t);
      h.id = "examen-preg-" + i;
      bloque.appendChild(h);
      /* Patrón radiogroup: una sola parada de tabulación por pregunta y flechas dentro del grupo. */
      var grupo = crear("div");
      grupo.setAttribute("role", "radiogroup");
      grupo.setAttribute("aria-labelledby", h.id);
      /* v2: botones va en el orden visible (foco y flechas lo siguen); j es el índice original en
         preg.opciones, que es lo que se guarda en respuestas[i] y lo que se corrige. */
      var botones = [];
      ordenVisible("examen-" + i, preg.opciones).forEach(function (j, pos) {
        var op = preg.opciones[j];
        var b = crear("button", "opcion", op.t);
        b.type = "button";
        b.setAttribute("data-idx", j);
        b.setAttribute("role", "radio");
        b.setAttribute("aria-checked", "false");
        b.setAttribute("tabindex", pos === 0 ? "0" : "-1");
        b.addEventListener("click", function () {
          respuestas[i] = j;
          botones.forEach(function (x) {
            var elegida = x === b;
            x.setAttribute("aria-checked", elegida ? "true" : "false");
            x.setAttribute("tabindex", elegida ? "0" : "-1");
            if (elegida) x.classList.add("elegida"); else x.classList.remove("elegida");
          });
        });
        b.addEventListener("keydown", function (e) {
          var d = (e.key === "ArrowDown" || e.key === "ArrowRight") ? 1
            : (e.key === "ArrowUp" || e.key === "ArrowLeft") ? -1 : 0;
          if (!d) return;
          e.preventDefault();
          var n = (pos + d + botones.length) % botones.length;
          botones[n].focus();
          botones[n].click();
        });
        botones.push(b);
        grupo.appendChild(b);
      });
      bloque.appendChild(grupo);
      form.appendChild(bloque);
    });
    var enviar = crear("button", "btn btn-primario", "Enviar evaluación");
    var zona = crear("div");
    enviar.addEventListener("click", function () {
      if (respuestas.some(function (r) { return r === null; })) {
        zona.innerHTML = "";
        zona.appendChild(crear("div", "retro no", "Responda todas las preguntas antes de enviar."));
        return;
      }
      var aciertos = 0;
      pant.preguntas.forEach(function (preg, i) { if (preg.opciones[respuestas[i]].ok) aciertos++; });
      var puntaje = Math.round(aciertos * 100 / pant.preguntas.length);
      /* Se conserva y reporta el mejor resultado entre intentos */
      var mejor = Math.max(puntaje, estado.examen === null ? 0 : estado.examen);
      estado.examen = mejor;
      SCORM.reportarNota(mejor, mejor >= minimo);
      sincronizarExamen();
      guardar(); pintarIndice(); pintarMarcador();
      zona.innerHTML = "";
      var resumen = resumenExamen(puntaje, mejor, minimo);
      /* v2 (14-11-2026), cambio 3: qué preguntas fallaste en este intento. Para quitarlo, borra esta
         línea, la función preguntasFalladas y su regla en lecciones.css. */
      preguntasFalladas(resumen, pant.preguntas, respuestas);
      zona.appendChild(resumen);
      zona.scrollIntoView({ behavior: "smooth" });
    });
    form.appendChild(enviar);
    form.appendChild(zona);
    cont.appendChild(form);
    caja.appendChild(cont);
  }

  /* F10: al LMS se reporta el MEJOR resultado, no el último intento. El resumen mostraba el
     intento recién enviado, de modo que quien ya había aprobado con 72% y reintentaba con 58%
     veía "58% — necesitas 60%" mientras la plataforma lo tenía aprobado. Se muestran ambos.
     `intento` va en null cuando se vuelve a entrar a la pantalla y no hay intento nuevo. */
  function resumenExamen(intento, mejor, minimo) {
    var aprobado = mejor >= minimo;
    var r = crear("div", "resultado-examen " + (aprobado ? "aprobado" : "reprobado"));
    r.setAttribute("role", "status");
    r.appendChild(crear("div", "puntaje", mejor + "%"));
    if (intento !== null && intento !== mejor) {
      r.appendChild(crear("p", "detalle-intento",
        "En este intento obtuvo <strong>" + intento + "%</strong>. Se conserva su mejor resultado, <strong>"
        + mejor + "%</strong>, que es el que quedó registrado en la plataforma."));
    }
    r.appendChild(crear("p", null, aprobado
      ? "<strong>¡Felicitaciones, aprobó!</strong> Su resultado quedó registrado en la plataforma."
      : "Necesita " + minimo + "% para aprobar. Repase el módulo y vuelva a intentarlo: puede responder la evaluación otra vez."));
    return r;
  }

  /* ---- v2 (14-11-2026), cambio 3: preguntas falladas. Bloque acotado: se quita con esta función,
     su llamada en renderExamen y la regla .examen-falladas de lecciones.css. ----
     Lista, dentro del resumen (role=status), el número y el enunciado de cada pregunta respondida
     mal en este intento. No dice cuál era la alternativa correcta. No toca nota, umbral ni reporte. */
  function preguntasFalladas(resumen, preguntas, respuestas) {
    var malas = [];
    preguntas.forEach(function (preg, i) {
      if (!preg.opciones[respuestas[i]].ok) malas.push(i);
    });
    if (!malas.length) return;
    var caja = crear("div", "examen-falladas");
    caja.appendChild(crear("p", null, "<strong>" + (malas.length === 1
      ? "Respondió mal 1 pregunta de " + preguntas.length + ":"
      : "Respondió mal " + malas.length + " preguntas de " + preguntas.length + ":") + "</strong>"));
    var ul = crear("ul");
    malas.forEach(function (i) {
      ul.appendChild(crear("li", null, "<strong>Pregunta " + (i + 1) + ".</strong> " + preguntas[i].t));
    });
    caja.appendChild(ul);
    if (resumen.classList.contains("reprobado")) {
      caja.appendChild(crear("p", null, "Repase esos temas antes de volver a intentarlo."));
    }
    resumen.appendChild(caja);
  }
  /* ---- fin del cambio 3 ---- */


  /* =====================================================================
     Carcasa de lecciones (D4): barra lateral de D3 con portada (logos, título, avance y puntaje) y
     lista de lecciones; zona central y pie del motor de los cursos. La lección se dibuja entera,
     como una pantalla de plantillas/scorm-player/player.js: chip de módulo, título, reto, el html
     del curso tal como viene y la actividad. Una lección queda completada (estado.visitadas) al
     abrirla, como en el motor de los cursos, o, si tiene reto, al cerrarlo; el formato de
     suspend_data no cambia.
     ===================================================================== */
  var ACTIVIDADES = {
    clasificar: renderClasificar, emparejar: renderEmparejar,
    "tabla-lecturas": renderTablaLecturas, escenario: renderEscenario,
    "cierre-puntaje": renderCierrePuntaje,
    quiz: renderQuiz, vf: renderVF, flashcards: renderFlash, ordenar: renderOrdenar, examen: renderExamen
  };
  var TIPOS = {
    clasificar: "Actividad", emparejar: "Actividad", "tabla-lecturas": "Actividad",
    escenario: "Escenario", "cierre-puntaje": "Resultado",
    quiz: "Actividad", vf: "Actividad", flashcards: "Actividad", ordenar: "Actividad", examen: "Evaluación"
  };
  /* Datos mínimos de las actividades del motor de los cursos. Sin ellos, el motor de los cursos se caía
     y dejaba la pantalla en blanco; aquí se avisa «Actividad incompleta», como un tipo no disponible. */
  function lista(x, min) { return Array.isArray(x) && x.length >= (min || 1); }
  var DATOS = {
    quiz: function (p) { return lista(p.opciones, 2); },
    vf: function (p) { return lista(p.items); },
    flashcards: function (p) { return lista(p.tarjetas); },
    ordenar: function (p) { return lista(p.pasos, 2); },
    examen: function (p) {
      return lista(p.preguntas) && p.preguntas.every(function (q) { return !!q && lista(q.opciones, 2); });
    }
  };
  /* La lección entera, en el orden de la pantalla del motor de los cursos: el reto (hacer antes de
     leer), el html del curso sin partir (figuras, avisos, tablas y desplegables donde el curso los
     escribió) y la actividad. El resultado (cierre-puntaje) va antes de su texto. */
  function armarPantalla(caja, pant) {
    var act = ACTIVIDADES[pant.tipo], hay = false;
    if (pant.reto) { renderReto(caja, pant); hay = true; }
    if (act && pant.tipo === "cierre-puntaje") { act(caja, pant); hay = true; }
    if (pant.html && String(pant.html).trim()) {
      caja.appendChild(crear("div", "lectura", pant.html));
      hay = true;
    }
    if (act && pant.tipo !== "cierre-puntaje") {
      if (DATOS[pant.tipo] && !DATOS[pant.tipo](pant)) {
        caja.appendChild(crear("div", "aviso pendiente aviso-tipo",
          "<p><strong>Actividad incompleta.</strong> Esta lección trae una actividad de tipo «" + esc(pant.tipo) +
          "» sin los datos que necesita. Revise el contenido del curso.</p>"));
      } else act(caja, pant);
      hay = true;
    }
    if (!act && pant.tipo && pant.tipo !== "contenido") {
      /* Tipo de actividad que este motor no dibuja (quiz, vf, examen… del motor de los cursos): se
         avisa a la vista en vez de omitirlo en silencio, para que se note al revisar el curso. */
      caja.appendChild(crear("div", "aviso pendiente aviso-tipo",
        "<p><strong>Actividad no disponible.</strong> Esta lección trae una actividad de tipo «" + esc(pant.tipo) +
        "», que el motor de lecciones no muestra. Revise el contenido del curso.</p>"));
      hay = true;
    }
    if (!hay) {
      caja.appendChild(crear("div", "aviso pendiente aviso-tipo",
        "<p><strong>Lección sin contenido.</strong> Revise el contenido del curso.</p>"));
    }
  }

  /* Hacer antes de leer: mientras el reto no se cierre (acierto o dos intentos), Siguiente no avanza
     y la lección no queda completada. No atrapa: la lectura se ve, y Anterior y la lista siguen operables. */
  function retoAbierto(i) {
    var r = P[i].reto;
    return !!r && !estado.pts.hasOwnProperty(r.id);
  }

  /* Completada al abrirla, como en el motor de los cursos; si tiene reto, al cerrarlo. */
  function marcarSiCompleta() {
    /* La evaluación no se completa al abrirla: su ✓ lo pone aprobarla (sincronizarExamen). */
    if (P[estado.actual].tipo === "examen") return false;
    if (retoAbierto(estado.actual) || estado.visitadas[estado.actual]) return false;
    estado.visitadas[estado.actual] = true;
    reportarSiCompleto();
    return true;
  }

  /* Pie del motor de los cursos (player.js): Anterior desactivado en la primera, Siguiente en la
     última. Con el reto pendiente, Siguiente queda bloqueado con aria-disabled (no disabled) para
     que siga enfocable y lleve a la primera alternativa; el aviso del reto le da la descripción. */
  function pintarPie() {
    var ant = el("#btn-anterior"), sig = el("#btn-siguiente");
    el("#posicion").textContent = (estado.actual + 1) + " / " + P.length;
    ant.disabled = estado.actual === 0;
    sig.disabled = estado.actual === P.length - 1;
    var espera = !sig.disabled && retoAbierto(estado.actual);
    sig.setAttribute("aria-disabled", espera ? "true" : "false");
    if (espera) sig.setAttribute("aria-describedby", "reto-espera");
    else sig.removeAttribute("aria-describedby");
  }

  function tipoDe(pant) { return pant.reto ? "Reto y lectura" : TIPOS[pant.tipo] || "Lectura"; }
  /* Una pantalla sin título (error de autoría) se nombra por su número, en vez de «undefined». */
  function tituloDe(pant, i) { return pant.titulo || "Lección " + (i + 1); }

  /* Barra lateral: portada con el avance y lista de lecciones. La actual lleva aria-current y una
     franja; la completada, ✓ sobre el verde de «correcto», y lo dice también el nombre accesible.
     No solo color. El avance se escribe como en el motor («11% completado»). Con más de un módulo, la
     lista se agrupa como en el motor de los cursos: un encabezado con el punto de color cada vez que
     cambia el módulo («Sin módulo» si la lección no lo trae), y una sublista nombrada por él. */
  function pintarIndice() {
    var hechas = estado.visitadas.filter(Boolean).length;
    var pct = Math.round(hechas * 100 / P.length);
    el("#avance-relleno").style.width = pct + "%";
    el("#avance-texto").textContent = pct + "% completado";
    var ol = el("#lista-lecciones"); ol.innerHTML = "";
    var agrupar = (CONTENIDO.modulos || []).length > 1, destino = ol, grupo;
    P.forEach(function (pant, i) {
      var mod = moduloDe(pant);
      if (agrupar && (mod ? pant.modulo : "sin") !== grupo) {
        grupo = mod ? pant.modulo : "sin";
        var g = crear("li", "grupo-modulo");
        var tit = crear("p", "grupo-titulo");
        tit.id = "grupo-leccion-" + i;
        if (mod) {
          var punto = crear("span", "punto");
          punto.style.background = mod.color;
          punto.setAttribute("aria-hidden", "true");
          tit.appendChild(punto);
        }
        tit.appendChild(document.createTextNode(mod ? mod.titulo : "Sin módulo"));
        g.appendChild(tit);
        destino = crear("ol");
        destino.setAttribute("aria-labelledby", tit.id);
        g.appendChild(destino);
        ol.appendChild(g);
      }
      var hecha = !!estado.visitadas[i];
      var li = crear("li");
      var b = crear("button", "leccion" + (hecha ? " completada" : ""));
      b.setAttribute("aria-label", "Lección " + (i + 1) + " de " + P.length + ": " + tituloDe(pant, i) +
        " · " + tipoDe(pant) + " · " + (hecha ? "completada" : "pendiente"));
      b.appendChild(crear("span", "leccion-titulo", esc(tituloDe(pant, i))));
      b.appendChild(crear("span", "leccion-tipo", esc(tipoDe(pant))));
      var marca = crear("span", "leccion-marca", hecha ? "✓" : "");
      marca.setAttribute("aria-hidden", "true");
      b.appendChild(marca);
      if (i === estado.actual) b.setAttribute("aria-current", "page");
      b.addEventListener("click", function () {
        if (angosto()) cerrarIndice(false);
        irA(i, true);
      });
      li.appendChild(b);
      destino.appendChild(li);
    });
  }

  /* En celular (≤ 860 px) la barra lateral parte cerrada y se abre encima del contenido. */
  function angosto() { return !!(window.matchMedia && window.matchMedia("(max-width: 860px)").matches); }
  function abrirIndice() {
    el("#app").classList.remove("indice-cerrado");
    el("#btn-menu").setAttribute("aria-expanded", "true");
    pintarVelo();
    if (angosto()) {
      var b = el("#lista-lecciones .leccion[aria-current]");
      if (b) b.focus();
    }
  }
  function cerrarIndice(conFoco) {
    el("#app").classList.add("indice-cerrado");
    el("#btn-menu").setAttribute("aria-expanded", "false");
    pintarVelo();
    if (conFoco) el("#btn-menu").focus();
  }
  /* Con la lista abierta encima del contenido, un velo cubre el resto: tocarlo cierra la lista. */
  function pintarVelo() {
    el("#velo").hidden = !(angosto() && el("#app").classList.contains("indice-cerrado") === false);
  }

  function render() {
    var pant = P[estado.actual];
    var vista = el("#escenario"); vista.innerHTML = "";
    /* v2: el orden barajado de las alternativas dura lo que dura la visita a la lección. */
    if (ordenesDe !== estado.actual) { ordenes = {}; ordenesDe = estado.actual; }
    var caja = crear("div", "pantalla");
    /* La pantalla entra a la página antes de armarla: las actividades se dibujan ya dentro de ella,
       como en D3 (cada bloque se agregaba antes de pintarlo). */
    vista.appendChild(caja);
    /* Como en el motor de los cursos: chip de módulo (con el color de contenido.js, legible) sobre el
       título; la posición («n / N») va en el pie. Sin módulo (error de autoría) no hay chip, pero la
       lección se dibuja igual: antes, m.titulo lanzaba y el curso quedaba en blanco. */
    var m = moduloDe(pant) || {};
    if (m.titulo) {
      var chip = crear("span", "chip-modulo", esc(m.titulo));
      var legible = parLegible(m.color);
      if (legible) { chip.style.background = legible.fondo; chip.style.color = legible.texto; }
      caja.appendChild(chip);
    }
    caja.appendChild(crear("h1", null, esc(tituloDe(pant, estado.actual))));
    armarPantalla(caja, pant);
    prepararEnlaces(caja);
    marcarSiCompleta();
    guardar(); pintarIndice(); pintarMarcador(); pintarPie();
    seguirLeccionActual();
    vista.scrollTop = 0;
  }

  /* v2 (14-11-2026), cambio 2: al cambiar de lección, la lista lateral se desplaza lo justo para que
     la actual (aria-current) quede a la vista. Solo en pantalla ancha (en angosta la lista se abre
     encima y abrirIndice ya enfoca la actual) y solo si está fuera de la zona visible. Se asigna
     scrollTop a #indice-lecciones, que es el que tiene overflow-y: auto; no scrollIntoView, que
     dentro de Moodle puede desplazar la página entera. Va aquí y no en pintarIndice, que también se
     llama al enviar el examen y al hacer clic en el contenido: ahí la lista no debe saltar. */
  function seguirLeccionActual() {
    if (angosto()) return;
    var nav = el("#indice-lecciones"), b = el("#lista-lecciones .leccion[aria-current]");
    if (!nav || !b || nav.scrollHeight <= nav.clientHeight) return;
    var rn = nav.getBoundingClientRect(), rb = b.getBoundingClientRect(), margen = 12;
    if (rb.top < rn.top) nav.scrollTop -= rn.top - rb.top + margen;
    else if (rb.bottom > rn.bottom) nav.scrollTop += rb.bottom - rn.bottom + margen;
  }

  function enfocarTitulo() {
    var h = el("#escenario h1");
    if (h) { h.tabIndex = -1; h.focus(); }
  }

  /* La lección actual no redibuja: no reinicia una actividad a medias. */
  function irA(i, conFoco) {
    if (i < 0 || i >= P.length) return;
    if (i === estado.actual) { if (conFoco) enfocarTitulo(); return; }
    estado.actual = i;
    render();
    if (conFoco) enfocarTitulo();
  }

  /* Siguiente con el reto pendiente no avanza: lleva el foco a la primera alternativa disponible. */
  function irASiguiente() {
    if (retoAbierto(estado.actual)) {
      var op = el("#escenario .reto .opcion:not([disabled])");
      if (op) op.focus();
      return;
    }
    irA(estado.actual + 1, true);
  }

  /* ---------- Arranque ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    SCORM.init();
    if (SCORM.esLocal()) {
      var aviso = crear("div", "aviso-local",
        "Vista previa sin LMS: el avance se guarda solo en este navegador.");
      document.body.insertBefore(aviso, el("#app"));
    }
    var estatusPrevio = SCORM.get("cmi.core.lesson_status");
    if (estatusPrevio === "not attempted" || estatusPrevio === "") SCORM.marcarIncompleto();

    document.title = CONTENIDO.titulo;
    el("#titulo-curso").textContent = CONTENIDO.titulo;
    restaurar();
    /* Un avance que ya trae todas las lecciones de contenido (de otra versión del paquete, o porque
       Moodle perdió el estado) se reporta al abrir: si no, quedaba incompleto hasta sumar puntos. */
    if (estatusPrevio !== "completed") reportarSiCompleto();
    /* Enlace directo para QA y capturas: index.html#p3 abre la lección 4. */
    var m = /^#p(\d+)$/.exec(location.hash || "");
    if (m) {
      var idx = parseInt(m[1], 10);
      if (idx >= 0 && idx < P.length) estado.actual = idx;
    }
    if (angosto()) cerrarIndice(false);
    /* ☰ recibe el foco por dos vías: el toque (antes del clic: no debe cerrar, o el clic la reabre)
       y Tab desde la última lección (debe cerrar: en pantalla angosta la lista tapa a ☰). */
    var menuPorPuntero = false;
    el("#btn-menu").addEventListener("pointerdown", function () { menuPorPuntero = true; });
    el("#btn-menu").addEventListener("focus", function () {
      if (menuPorPuntero) { menuPorPuntero = false; return; }
      if (angosto() && !el("#app").classList.contains("indice-cerrado")) cerrarIndice(false);
    });
    el("#btn-menu").addEventListener("click", function () {
      menuPorPuntero = false;
      if (el("#app").classList.contains("indice-cerrado")) abrirIndice(); else cerrarIndice(false);
    });
    el("#btn-cerrar-indice").addEventListener("click", function () { cerrarIndice(true); });
    el("#velo").addEventListener("click", function () { cerrarIndice(true); });
    /* Si el ancho cambia a mitad de sesión (girar una tableta, zoom), la lista se adapta: al
       angostarse se cierra, y si tenía el foco lo pasa a ☰; al ensancharse se abre. */
    var eraAngosto = angosto();
    window.addEventListener("resize", function () {
      var ahora = angosto();
      if (ahora === eraAngosto) return;
      eraAngosto = ahora;
      if (ahora) cerrarIndice(el("#indice-lecciones").contains(document.activeElement));
      else abrirIndice();
    });
    /* En pantalla angosta la lista tapa el contenido: si el foco sale de ella (Tab después de la
       última lección), se cierra para que el foco no quede escondido detrás. Salvo hacia ☰: al tocarlo,
       el navegador le da el foco antes del clic, y cerrar aquí haría que el clic la volviera a abrir. */
    el("#indice-lecciones").addEventListener("focusout", function (e) {
      if (angosto() && !el("#app").classList.contains("indice-cerrado") && e.relatedTarget &&
        e.relatedTarget !== el("#btn-menu") && !el("#indice-lecciones").contains(e.relatedTarget)) cerrarIndice(false);
    });
    document.addEventListener("keydown", function (e) {
      if ((e.key === "Escape" || e.key === "Esc") && angosto() &&
        !el("#app").classList.contains("indice-cerrado")) cerrarIndice(true);
    });
    el("#btn-anterior").addEventListener("click", function () { irA(estado.actual - 1, true); });
    el("#btn-siguiente").addEventListener("click", irASiguiente);
    /* Responder el reto (un clic dentro del contenido) completa la lección y libera Siguiente. */
    el("#escenario").addEventListener("click", function () {
      if (marcarSiCompleta()) { guardar(); pintarIndice(); }
      pintarPie();
    });
    render();
  });
})();
