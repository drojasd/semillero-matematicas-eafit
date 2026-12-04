// Pinta el contenido de data/sitio.js en index.html.
(function () {
  const S = window.SEMILLERO;
  // En el repositorio interno, data/privado.js agrega material que no se publica.
  const P = window.SEMILLERO_PRIVADO;
  if (P) {
    S.presentaciones = S.presentaciones.concat(P.presentaciones || []);
    S.documentos = S.documentos.concat(P.documentos || []);
  }
  const $ = (sel) => document.querySelector(sel);
  const esc = (t) =>
    String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  // Idioma (data/i18n.js): t() elige el idioma de un campo de sitio.js; L() da un texto de la interfaz.
  const I = window.I18N;
  const t = window.t, L = window.L, EN = window.LANG === "en";
  I.aplicar();
  const btnIdioma = $("#idioma");
  btnIdioma.classList.add(EN ? "en" : "es");
  btnIdioma.title = L("cambiar");
  btnIdioma.setAttribute("aria-label", L("cambiar"));
  btnIdioma.addEventListener("click", I.cambiar);
  // Enlace a una presentación: si está en varios idiomas, la abre en el elegido.
  const enlaceIdioma = (p) => {
    const idiomas = p.idiomas || ["es"];
    if (!p.enlace || idiomas.length < 2 || /^https?:/.test(p.enlace)) return p.enlace;
    const [ruta, hash] = p.enlace.split("#");
    return ruta + (ruta.includes("?") ? "&" : "?") + "lang=" + window.LANG + (hash ? "#" + hash : "");
  };

  const LINEAS = L("lineas");
  const TIPOS = L("tipos");

  $("[data-horario]").textContent = t(S.horario, "horario");
  $("[data-salon]").textContent = S.salon;
  $("[data-requisitos]").textContent = t(S.requisitos, "requisitos");
  $("[data-semestre]").textContent = S.semestre;
  $("[data-semestre-text]").textContent = S.semestre;
  $("[data-semestre-spaced]").textContent = S.semestre.split("").join(" ");

  document.querySelectorAll("[data-whatsapp]").forEach((a) => (a.href = S.whatsapp));
  $("[data-ecard]").src = S.curso.ecard;
  $("[data-curso-nivel]").textContent = t(S.curso.nivel, "curso.nivel");
  $("[data-curso-pregunta]").textContent = t(S.curso.pregunta, "curso.pregunta");
  $("[data-curso-titulo]").textContent = t(S.curso.titulo, "curso.titulo");
  $("#lista-coordinadores").innerHTML = S.coordinadores
    .map((c) => `<div><strong>${esc(c.nombre)}</strong><a href="mailto:${esc(c.correo)}">${esc(c.correo)}</a></div>`)
    .join("");

  const sesiones = $("#lista-sesiones");
  sesiones.innerHTML = S.cronograma
    .map((s, i) => {
      const tt = t(s.titulo, "cronograma." + i);
      const titulo = s.enlace ? `<a href="${esc(s.enlace)}">${esc(tt)}</a>` : esc(tt);
      return `<li class="sesion" data-linea="${esc(s.linea)}">
        <span class="num">${i + 1}</span>
        <div>
          <h3>${titulo}</h3>
          <p class="fecha">${esc(t(s.fecha, "cronograma." + i + ".fecha"))}</p>
          <p class="meta"><span class="pill ${esc(s.tipo)}">${esc(TIPOS[s.tipo] || s.tipo)}</span>
            <span class="pill linea-${esc(s.linea)}">${esc(LINEAS[s.linea] || s.linea)}</span>
            ${esc((s.ponentes || [L("porDefinir")]).map((x) => t(x)).join(", "))}</p>
        </div>
      </li>`;
    })
    .join("");

  const card = (p, accion, i) => {
    const idiomas = (p.idiomas || ["es"]).join(",");
    const marca = L("idiomasDe")[idiomas] || idiomas.toUpperCase();
    return `<article class="card linea-${esc(p.linea)}">
      <p class="tag">${esc(LINEAS[p.linea] || "")}<span class="idiomas">${esc(marca)}</span></p>
      <h3>${esc(t(p.titulo, i + ".titulo"))}</h3>
      <p>${esc(t(p.descripcion, i + ".descripcion"))}</p>
      <a class="cta" href="${esc(enlaceIdioma(p))}">${accion} →</a>
    </article>`;
  };
  $("#lista-investigacion").innerHTML = S.investigacion
    .map(
      (p, i) => `<article class="card linea-${esc(p.linea)}">
      <p class="tag">${esc(t(p.estado, "investigacion." + i + ".estado"))}</p>
      <h3>${esc(t(p.titulo, "investigacion." + i + ".titulo"))}</h3>
      <p>${esc(t(p.descripcion, "investigacion." + i + ".descripcion"))}</p>
      ${p.enlace ? `<a class="cta" href="${esc(enlaceIdioma(p))}">${L("explorar")} →</a>` : ""}
    </article>`
    )
    .join("");
  $("#lista-presentaciones").innerHTML = S.presentaciones.map((p, i) => card(p, L("abrirPresentacion"), "presentaciones." + i)).join("");
  $("#lista-documentos").innerHTML = S.documentos.map((p, i) => card(p, L("abrirDocumento"), "documentos." + i)).join("");
  // Una sección sin contenido se oculta (su pestaña también, si queda vacía).
  ["presentaciones", "documentos"].forEach((id) => {
    if (!S[id].length) $("#" + id).hidden = true;
  });

  // Curso GSUA-CSB: cada módulo enlaza a su página en MATLAB y en Python.
  const K = S.cursoGSUA;
  if (K) {
    $("[data-curso-desc]").textContent = t(K.descripcion, "cursoGSUA.descripcion");
    $("#lista-curso").innerHTML = K.modulos
      .map((m) => {
        const n = String(m.n).padStart(2, "0");
        return `<article class="card linea-biomat">
      <p class="tag">${L("modulo")} ${m.n}</p>
      <h3>${esc(t(m.titulo, "modulo." + m.n + ".titulo"))}</h3>
      <p>${esc(t(m.tema, "modulo." + m.n + ".tema"))}</p>
      <p class="cta-par"><a class="cta" href="${esc(K.base)}modulo-${n}-matlab.html" target="_blank" rel="noopener">MATLAB →</a>
        <a class="cta" href="${esc(K.base)}modulo-${n}-python.html" target="_blank" rel="noopener">Python →</a></p>
    </article>`;
      })
      .join("");
    // Hands-on destacado, con el tablero de vista previa de los datos.
    const H = K.handson;
    $("#curso-handson").innerHTML = `<div>
        <p class="tag">${L("handsonTag")}</p>
        <h3>${esc(t(H.titulo, "handson.titulo"))}</h3>
        <p class="muted">${esc(t(H.texto, "handson.texto"))}</p>
        <div class="botones">
          <a class="boton" href="${esc(H.tablero)}">${L("verTablero")}</a>
          <a class="boton sec" href="${esc(H.zip)}">${L("descargarZip")}</a>
          <a class="boton sec" href="${esc(H.instrucciones)}" target="_blank" rel="noopener">${L("instrucciones")}</a>
          <a class="boton sec" href="${esc(H.fuentes)}" target="_blank" rel="noopener">${L("fuentesDatos")}</a>
        </div>
      </div>
      <a href="${esc(H.tablero)}" class="vista-datos" aria-label="${L("abrirTablero")}"></a>`;
    // Vista previa: casos semanales de dengue en Medellín y Cali (SIVIGILA), leídos de los CSV del hands-on.
    const carpeta = H.tablero.replace(/[^/]+$/, "datos/");
    Promise.all(["dengue_medellin_sivigila.csv", "dengue_cali_sivigila.csv"].map((f) =>
      fetch(carpeta + f).then((r) => (r.ok ? r.text() : Promise.reject(f)))))
      .then((txt) => {
        const ys = txt.map((t) => t.trim().split(/\r?\n/).slice(1).map((l) => +l.split(",")[3]));
        const W = 420, Hh = 190, top = Math.max(...ys.flat());
        const ruta = (y) => y.map((v, i) => `${i ? "L" : "M"}${((i / (y.length - 1)) * W).toFixed(1)},${(Hh - 22 - (v / top) * (Hh - 40)).toFixed(1)}`).join("");
        const anios = [2010, 2014, 2018, 2022].map((a) => `<text x="${((a - 2010) * 52 / (ys[0].length - 1)) * W}" y="${Hh - 4}">${a}</text>`).join("");
        $(".vista-datos").innerHTML = `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${L("vistaDatosAria")}">
          <path d="${ruta(ys[0])}" fill="none" stroke="var(--biomat)" stroke-width="1.4"/>
          <path d="${ruta(ys[1])}" fill="none" stroke="var(--puras)" stroke-width="1.4" opacity=".85"/>
          <g class="ejes">${anios}</g>
          <text x="0" y="12" style="fill:var(--biomat);font-weight:600">Medellín</text><text x="70" y="12" style="fill:var(--puras);font-weight:600">Cali</text>
          <text x="${W}" y="12" text-anchor="end">${L("vistaDatosLeyenda")}</text></svg>`;
      })
      .catch(() => {});
    // Papers de los modelos, con su diagrama de compartimientos.
    const D = window.DIAGRAMAS;
    $("#curso-papers").innerHTML = K.papers
      .map((p) => `<article class="paper">
      <p class="tag">${p.anio} · ${esc(p.revista)}</p>
      <h3>${esc(p.titulo)}</h3>
      <p class="autores">${esc(p.autores)}</p>
      <p>${esc(t(p.aporte, "paper." + p.doi + ".aporte"))}</p>
      ${D ? p.diagramas.map((d) => D.dibujar(d) + `<p class="nota">${esc(t(D.specs[d].titulo))}. ${esc(t(D.specs[d].nota || ""))}</p>`).join("") : ""}
      <p class="usa">${L("enHandson")} ${p.modelos.map((m) => `<code>${esc(m)}</code>`).join(", ")}</p>
      <p class="cta-par" style="margin-top:auto"><a class="cta" href="https://doi.org/${esc(p.doi)}" target="_blank" rel="noopener">${L("leerPaper")} (doi:${esc(p.doi)}) →</a></p>
    </article>`)
      .join("");
    // Resto de enlaces, agrupados.
    const grupos = [...new Set(K.enlaces.map((e) => t(e.grupo)))];
    $("#curso-enlaces").innerHTML = grupos
      .map((g) => `<div><h4>${esc(g)}</h4><ul>${K.enlaces
        .filter((e) => t(e.grupo) === g)
        .map((e) => `<li><a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(t(e.texto, "enlace." + e.url))}</a></li>`)
        .join("")}</ul></div>`)
      .join("");
  } else {
    $("#curso").hidden = true;
  }

  // Retos de identificabilidad (data/retos.js, generado por retos/calificar.py --sitio).
  const R = window.SEMILLERO_RETOS || [];
  // data/retos.js lo genera retos/calificar.py; los títulos en inglés van en sitio.js (retosEn).
  const RETOS_EN = S.retosEn || {};
  const num = (x, d) => Number(x).toFixed(d);
  $("#lista-retos").innerHTML = R.map((r) => {
    const filas = r.posiciones
      .map(
        (f) => `<tr${f.posicion === 1 ? ' class="primero"' : ""}>
          <td>${f.posicion}</td><td>${esc(f.equipo)}</td><td>${num(f.penalizacion, 2)}</td>
          <td>${f.aciertos}/${f.total}</td><td>${num(100 * f.cobertura, 0)} %</td>
          <td>${num(f.error_relativo, 3)}</td></tr>`
      )
      .join("");
    const tabla = r.posiciones.length
      ? `<div class="tabla"><table>
          <thead><tr><th>#</th><th>${L("equipo")}</th><th>${L("penalizacion")}</th><th>${L("aciertos")}</th>
          <th>${L("cobertura")}</th><th>${L("error")}</th></tr></thead><tbody>${filas}</tbody></table></div>`
      : `<p class="muted">${L("retoAbierto")}</p>`;
    return `<article class="reto">
      <p class="tag">${L("reto")} R${esc(r.reto)} · ${esc(r.casos)} ${L("casos")} · ${esc(r.parametros.length)} ${L("parametros")}</p>
      <h3>${esc(t(RETOS_EN[r.reto] ? { es: r.titulo, en: RETOS_EN[r.reto] } : r.titulo))}</h3>
      <p class="sello"><span>${L("shaVerdad")}</span> <code>${esc(r.sha256_verdad)}</code></p>
      ${r.kit ? `<p class="cta-par"><a class="cta" href="${esc(r.kit)}" download>${L("descargarKit")}</a>
        ${r.instrucciones ? `<a class="cta" href="${esc(r.instrucciones)}" target="_blank" rel="noopener">${L("instruccionesFlecha")}</a>` : ""}</p>` : ""}
      ${tabla}
    </article>`;
  }).join("");
  if (!R.length) {
    $("#retos").hidden = true;
  }

  document.querySelectorAll("[data-filter]").forEach((btn) =>
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach((b) => b.classList.toggle("on", b === btn));
      const f = btn.dataset.filter;
      sesiones.querySelectorAll(".sesion").forEach((li) => {
        const l = li.dataset.linea;
        li.hidden = !(f === "todas" || l === f || l === "ambas");
      });
    })
  );

  // Pestañas: el #hash elige cuál se muestra. Un #hash de una sección interna
  // (por ejemplo #cronograma o #documentos) abre su pestaña y baja hasta ella.
  const pestanas = [...document.querySelectorAll(".pestana")];
  const nombres = [...new Set(pestanas.map((p) => p.dataset.pestana))];
  nombres.forEach((n) => {
    const vacia = pestanas.filter((p) => p.dataset.pestana === n).every((p) => [...p.querySelectorAll("section")].every((x) => x.hidden));
    const a = document.querySelector(`.nav a[href="#${n}"]`);
    if (vacia && a) a.hidden = true;
  });
  function mostrar() {
    const id = decodeURIComponent(location.hash.slice(1));
    const destino = id && document.getElementById(id);
    const caja = destino && destino.closest(".pestana");
    const n = caja ? caja.dataset.pestana : nombres.includes(id) ? id : "inicio";
    pestanas.forEach((p) => (p.hidden = p.dataset.pestana !== n));
    document.querySelectorAll(".nav nav a").forEach((a) => {
      if (a.getAttribute("href") === "#" + n) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    const primera = caja && caja.querySelector("section:not([hidden])");
    if (destino && destino !== primera) destino.scrollIntoView({ behavior: "instant", block: "start" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }
  window.addEventListener("hashchange", mostrar);
  mostrar();
  if (EN && window.I18N_FALTANTES.length)
    console.info("[i18n] Campos de data/sitio.js sin inglés (se muestran en español):", window.I18N_FALTANTES);
})();
