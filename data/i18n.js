// Idiomas del sitio (español por defecto, inglés opcional).
//
// Cómo funciona:
//  - El idioma sale de ?lang=en|es, si no de la elección guardada (localStorage) y si no, español.
//  - Textos fijos de index.html: el español vive en el HTML; cada elemento con data-i18n="clave"
//    toma su versión en inglés de I18N.en[clave] (se inserta como HTML, así que admite <strong>, <em>…).
//  - Contenido de data/sitio.js: cualquier campo de texto puede ser "texto" (solo español) o
//    { es: "…", en: "…" }. window.t(campo) elige el idioma; si falta el inglés, muestra el español.
//  - Los campos que no tienen inglés quedan en window.I18N_FALTANTES (ábrelo en la consola con ?lang=en).
//  - Textos de la interfaz que pinta assets/main.js: window.L("clave").
(function () {
  const CLAVE = "semillero-lang";
  const q = new URLSearchParams(location.search).get("lang");
  let lang = q === "en" || q === "es" ? q : null;
  try {
    if (lang) localStorage.setItem(CLAVE, lang);
    else lang = localStorage.getItem(CLAVE);
  } catch (e) {}
  if (lang !== "en") lang = "es";
  document.documentElement.lang = lang;

  const UI = {
    es: {
      lineas: { puras: "Puras", biomat: "Biomat", ambas: "Puras · Biomat" },
      tipos: { teorica: "Teórica", practica: "Práctica", taller: "Taller", charla: "Charla", festivo: "Festivo" },
      explorar: "Explorar",
      abrirPresentacion: "Abrir presentación",
      abrirDocumento: "Abrir documento",
      porDefinir: "Por definir",
      modulo: "Módulo",
      handsonTag: "Hands-on · MATLAB y Python",
      verTablero: "Ver el tablero de datos →",
      descargarZip: "Descargar (.zip)",
      instrucciones: "Instrucciones",
      fuentesDatos: "Fuentes de los datos",
      abrirTablero: "Abrir el tablero",
      vistaDatosAria: "Casos semanales de dengue en Medellín y Cali, 2010 a 2024",
      vistaDatosLeyenda: "dengue, casos por semana",
      enHandson: "En el hands-on:",
      leerPaper: "Leer el paper",
      reto: "Reto",
      casos: "casos",
      parametros: "parámetros",
      shaVerdad: "SHA-256 de la verdad",
      descargarKit: "Descargar el kit del reto →",
      instruccionesFlecha: "Instrucciones →",
      equipo: "Equipo",
      penalizacion: "Penalización",
      aciertos: "Aciertos",
      cobertura: "Cobertura",
      error: "Error",
      retoAbierto: "Reto abierto: aún no hay posiciones.",
      idiomasDe: { es: "ES", en: "EN", "en,es": "EN · ES", "es,en": "ES · EN" },
      cambiar: "Ver el sitio en inglés",
    },
    en: {
      lineas: { puras: "Pure", biomat: "Biomath", ambas: "Pure · Biomath" },
      tipos: { teorica: "Theory", practica: "Practice", taller: "Workshop", charla: "Talk", festivo: "Holiday" },
      explorar: "Explore",
      abrirPresentacion: "Open presentation",
      abrirDocumento: "Open document",
      porDefinir: "To be announced",
      modulo: "Module",
      handsonTag: "Hands-on · MATLAB and Python",
      verTablero: "See the data dashboard →",
      descargarZip: "Download (.zip)",
      instrucciones: "Instructions",
      fuentesDatos: "Data sources",
      abrirTablero: "Open the dashboard",
      vistaDatosAria: "Weekly dengue cases in Medellín and Cali, 2010 to 2024",
      vistaDatosLeyenda: "dengue, cases per week",
      enHandson: "In the hands-on:",
      leerPaper: "Read the paper",
      reto: "Challenge",
      casos: "cases",
      parametros: "parameters",
      shaVerdad: "SHA-256 of the ground truth",
      descargarKit: "Download the challenge kit →",
      instruccionesFlecha: "Instructions →",
      equipo: "Team",
      penalizacion: "Penalty",
      aciertos: "Hits",
      cobertura: "Coverage",
      error: "Error",
      retoAbierto: "Open challenge: no standings yet.",
      idiomasDe: { es: "Spanish only", en: "EN", "en,es": "EN · ES", "es,en": "ES · EN" },
      cambiar: "Ver el sitio en español",
    },
  };

  // Textos fijos de index.html en inglés (el español está en el propio HTML).
  const EN = {
    "meta.titulo": "Mathematics Research Group – EAFIT",
    "meta.descripcion": "EAFIT University Mathematics Research Group (Semillero): pure mathematics and biomathematics. Thursdays 3–5 p.m., room 20-520, no prerequisites.",
    "nav.inicio": "Home",
    "nav.investigacion": "Research",
    "nav.presentaciones": "Presentations",
    "nav.curso": "GSUA Course",
    "nav.retos": "Challenges",
    "inicio.eyebrow": "Research Group · EAFIT University",
    "inicio.h1": "Mathematics <em>Research Group</em>",
    "inicio.spaced": "a b o u t &nbsp; u s",
    "inicio.lead":
      "The Semillero is a meeting point for anyone who wants to understand mathematics from its foundations and see it in action. " +
      "It was born from the merger of two research groups, <strong>Pure Mathematics</strong> and <strong>Biomathematics</strong>, " +
      "and today it brings both views together: the rigour that builds the ideas and the models that bring them to life.",
    "inicio.horario": "Schedule",
    "inicio.salon": "Room",
    "inicio.requisitos": "Prerequisites",
    "inicio.invita": "Everyone is welcome!",
    "inicio.whatsapp": "WhatsApp group →",
    "linea.tag": "Track",
    "puras.h2": "Pure mathematics",
    "puras.p":
      "A rigorous yet intuitive space, designed as a companion to Calculus I. We build the foundations from set theory " +
      "to the rigorous definition of limits, derivatives and integrals, in continuous and discrete time.",
    "puras.li1": "Foundations of differential and integral calculus",
    "puras.li2": "Calculus in discrete time",
    "puras.li3": "Discrete topologies and moulded spaces",
    "puras.li4": "Graph theory",
    "puras.li5": "Problem solving and mathematical communication",
    "biomat.h2": "Biomathematics",
    "biomat.p":
      "Short, hands-on courses on modelling infectious diseases with dynamical systems in continuous and discrete time, " +
      "supported by computational tools such as MATLAB toolboxes. No advanced prerequisites are needed.",
    "biomat.li1": "Epidemiological modelling with computational tools",
    "biomat.li2": "Design and analysis of models of biological phenomena",
    "biomat.li3": "Linking mathematical theory and experimental data",
    "biomat.li4": "Ecology, epidemiology and population dynamics",
    "inv.spaced": "r e s e a r c h",
    "inv.intro": "Besides the sessions, the Semillero has active research lines.",
    "sem.ecardAlt": "Semester invitation: What is a differential? Level 1: building the foundations of calculus from the function to the differential.",
    "sem.lead":
      "We start from the notion of function and, step by step, rigorously build the ideas that lead to the differential. " +
      "Along the way we also ask what it means for a function to be <em>continuous</em> when the world is discrete. " +
      "You don't need to have attended before or to know anything in particular.",
    "sem.boton": "Join the WhatsApp group",
    "crono.titulo": "Schedule of activities",
    "crono.semestre": "Semester",
    "crono.tentativo": "The schedule is tentative and may change.",
    "filtro.aria": "Filter by track",
    "filtro.todas": "All",
    "filtro.puras": "Pure",
    "filtro.biomat": "Biomath",
    "pres.spaced": "p r e s e n t a t i o n s",
    "docs.spaced": "d o c u m e n t s",
    "curso.spaced": "g s u a - c s b &nbsp; c o u r s e",
    "curso.papers": "p a p e r s &nbsp; b e h i n d &nbsp; t h e &nbsp; m o d e l s",
    "retos.spaced": "c h a l l e n g e s",
    "retos.intro":
      "Identifiability competitions: simulated data with noise and secret parameters. Each team states which parameters can be recovered, " +
      "estimates them and gives a confidence interval. The <strong>lowest penalty</strong> wins: narrow intervals that contain the truth, " +
      "and honesty about what cannot be recovered. The SHA-256 fingerprint of each ground truth is published when the challenge launches, " +
      "so nobody can change it afterwards. " +
      '<a href="https://github.com/drojasd/semillero-matematicas-eafit/blob/main/retos/README.md" target="_blank" rel="noopener">How scoring works →</a>',
    "contacto.spaced": "c o o r d i n a t i o n",
    "contacto.intro": "For more information, contact our coordinators.",
    "footer": "Mathematics Research Group (Semillero) · EAFIT University · Medellín",
  };

  const faltantes = [];
  // Elige el idioma de un campo de sitio.js: "texto" o { es, en }.
  function t(v, donde) {
    if (v == null || typeof v !== "object" || Array.isArray(v)) {
      if (lang === "en" && typeof v === "string" && v && donde) faltantes.push(donde);
      return v;
    }
    if (lang === "en" && v.en) return v.en;
    if (lang === "en" && donde) faltantes.push(donde);
    return v.es != null ? v.es : v.en;
  }

  // Aplica el inglés a index.html (atributos: data-i18n-attr="alt:clave;aria-label:clave").
  function aplicar(raiz) {
    if (lang !== "en") return;
    (raiz || document).querySelectorAll("[data-i18n]").forEach((el) => {
      const v = EN[el.dataset.i18n];
      if (v != null) el.innerHTML = v;
    });
    (raiz || document).querySelectorAll("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((par) => {
        const [attr, clave] = par.split(":");
        if (EN[clave] != null) el.setAttribute(attr, EN[clave]);
      });
    });
    document.title = EN["meta.titulo"];
    const d = document.querySelector('meta[name="description"]');
    if (d) d.content = EN["meta.descripcion"];
  }

  function cambiar() {
    const otro = lang === "en" ? "es" : "en";
    try { localStorage.setItem(CLAVE, otro); } catch (e) {}
    const u = new URL(location.href);
    if (u.searchParams.has("lang")) {
      u.searchParams.set("lang", otro); // la URL manda: se actualiza para que no vuelva al idioma anterior
      location.href = u.href;
    } else location.reload();
  }

  window.LANG = lang;
  window.t = t;
  window.L = (clave) => UI[lang][clave] ?? UI.es[clave];
  window.I18N = { lang, en: EN, ui: UI, aplicar, cambiar };
  window.I18N_FALTANTES = faltantes;
})();
