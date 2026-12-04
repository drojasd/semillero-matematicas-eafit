// Contenido editable del sitio. Para agregar una sesión o una presentación,
// añade un objeto a la lista correspondiente; index.html se actualiza solo.
//
// Idiomas: cada texto puede ser "texto" (solo español) o { es: "…", en: "…" }.
// Si falta el inglés, el sitio muestra el español (ver data/i18n.js).
// En presentaciones y documentos, idiomas: ["en", "es"] indica que la página
// acepta ?lang=en|es; el enlace la abre en el idioma elegido en el sitio.

window.SEMILLERO = {
  semestre: "2026-2",
  horario: { es: "Jueves, 3:00 – 5:00 p.m.", en: "Thursdays, 3:00 – 5:00 p.m." },
  salon: "20-520",
  requisitos: { es: "Ninguno: solo ganas de aprender", en: "None: just the will to learn" },
  whatsapp: "https://chat.whatsapp.com/IOtsnojj60MFkuqQ8lJWGE",

  // Curso del semestre (e-card en assets/ecard-2026-2.webp)
  curso: {
    nivel: { es: "Nivel 1", en: "Level 1" },
    titulo: { es: "Construyendo las bases del cálculo desde la función hasta el diferencial", en: "Building the foundations of calculus from the function to the differential" },
    pregunta: { es: "¿Qué es un diferencial?", en: "What is a differential?" },
    ecard: "assets/ecard-2026-2.webp",
  },

  // Líneas de investigación activas (proyectos, distintos de las líneas formativas)
  investigacion: [
    {
      titulo: { es: "Wolbachia y dengue", en: "Wolbachia and dengue" },
      linea: "biomat",
      estado: { es: "En curso · Universo Semilleros 2026", en: "Ongoing · Universo Semilleros 2026" },
      descripcion:
        { es: "¿Funciona en Colombia la liberación de mosquitos con Wolbachia para controlar el dengue? Un modelo en tiempo discreto humano-mosquito, forzado por el clima y calibrado con catorce años de vigilancia semanal de Medellín, permite construir el escenario sin liberaciones y estimar el efecto atribuible a la intervención.", en: "Does releasing Wolbachia mosquitoes work to control dengue in Colombia? A discrete-time human–mosquito model, driven by climate and calibrated with fourteen years of weekly surveillance in Medellín, lets us build the no-release scenario and estimate the effect attributable to the intervention." },
    },
    {
      titulo: { es: "Transmisión de VIH", en: "HIV transmission" },
      linea: "biomat",
      estado: { es: "En curso", en: "Ongoing" },
      descripcion:
        { es: "¿Cuántas personas con VIH en Medellín no saben que lo tienen? Un modelo inmuno-epidemiológico en ecuaciones en diferencias, calibrado con datos locales, busca estimar la incidencia real del VIH, incluida la población no diagnosticada que no aparece en los registros oficiales.", en: "How many people with HIV in Medellín don't know they have it? An immuno-epidemiological model in difference equations, calibrated with local data, aims to estimate the true incidence of HIV, including the undiagnosed population that does not appear in official records." },
    },
    {
      titulo: { es: "Topología en espacios discretos", en: "Topology on discrete spaces" },
      linea: "puras",
      estado: { es: "En curso", en: "Ongoing" },
      descripcion:
        { es: "Análogos de la topología en el mundo discreto: los espacios moldeados dicen qué elementos son adyacentes y permiten definir cuándo una función entre ellos es continua.", en: "Analogues of topology in the discrete world: moulded spaces say which elements are adjacent and let us define when a function between them is continuous." },
      enlace: "charlas/espacios-moldeados/funcion-discreta.html",
    },
    {
      titulo: { es: "Pedagogía de las matemáticas", en: "Mathematics education" },
      linea: "ambas",
      estado: { es: "En curso", en: "Ongoing" },
      descripcion:
        { es: "Cómo se aprenden y se comunican las matemáticas: construir las ideas del cálculo desde sus fundamentos y diseñar materiales interactivos para enseñarlas.", en: "How mathematics is learned and communicated: building the ideas of calculus from their foundations and designing interactive materials to teach them." },
    },
  ],

  coordinadores: [
    { nombre: "Daniel Rojas Díaz", correo: "drojasd@eafit.edu.co" },
    { nombre: "Jacobo Ramírez Arias", correo: "jramireza4@eafit.edu.co" },
    { nombre: "Juan Pablo Peláez Montoya", correo: "jppelaezm1@eafit.edu.co" },
  ],

  // tipo: "teorica" | "practica" | "taller" | "charla" | "festivo"
  // linea: "puras" | "biomat" | "ambas"
  cronograma: [
    {
      titulo: { es: "Continuidad en moldes: espacios moldeados", en: "Continuity in moulds: moulded spaces" },
      fecha: { es: "Octubre 2026", en: "October 2026" },
      tipo: "teorica",
      linea: "puras",
      ponentes: [{ es: "Semillero de Matemáticas", en: "Mathematics Research Group" }],
    },
  ],

  // Material PRIVADO (espacios moldeados) vive en data/privado.js y no se publica.
  presentaciones: [
    {
      titulo: { es: "¿Qué es una ecuación diferencial?", en: "What is a differential equation?" },
      linea: "ambas",
      descripcion:
        { es: "La introducción del semillero, interactiva: la ecuación como operador y su kernel, el problema de valor inicial, espacio de estado y campo vectorial, existencia y unicidad, el espacio solución, autovalores, el mundo discreto y el péndulo.", en: "The Semillero's interactive introduction: the equation as an operator and its kernel, the initial value problem, state space and vector field, existence and uniqueness, the solution space, eigenvalues, the discrete world and the pendulum." },
      enlace: "cursos/introduccion-edo/presentacion.html",
    },
    {
      titulo: { es: "Función discreta · continuidad en moldes", en: "Discrete function · continuity in moulds" },
      linea: "puras",
      descripcion:
        { es: "Construye la estructura y luego ponla a prueba: un laboratorio paso a paso, con estética de Manim, para graficar una función discreta y comprobar su continuidad en moldes.", en: "Build the structure, then put it to the test: a step-by-step lab, in Manim style, to plot a discrete function and check its continuity in moulds." },
      enlace: "charlas/espacios-moldeados/funcion-discreta.html",
    },
    {
      titulo: { es: "Nivel 1: de la función a la diferencial", en: "Level 1: from the function to the differential" },
      linea: "puras",
      descripcion:
        { es: "El Nivel 1, interactivo: funciones, topología y continuidad, límite, campos, espacios vectoriales y bases, funciones lineales, el espacio dual y la diferencial como la mejor aproximación lineal.", en: "Level 1, interactive: functions, topology and continuity, limits, fields, vector spaces and bases, linear functions, the dual space and the differential as the best linear approximation." },
      enlace: "cursos/nivel-1-diferencial/presentacion.html",
    },
    {
      titulo: { es: "Filtro de Kalman: de la observabilidad al filtro extendido", en: "Kalman filter: from observability to the extended filter" },
      linea: "biomat",
      descripcion:
        { es: "Introducción corta e interactiva: observabilidad, el filtro de Kalman como predicción y corrección, y el filtro extendido identificando en tiempo real las tasas de un brote SIRS. Con el código en MATLAB y una plantilla en MATLAB y Python para aplicarlo a un modelo propio.", en: "A short, interactive introduction: observability, the Kalman filter as prediction and correction, and the extended filter identifying the rates of an SIRS outbreak in real time. With MATLAB code and a MATLAB and Python template to apply it to your own model." },
      enlace: "cursos/filtro-kalman/presentacion.html",
    },
    {
      titulo: { es: "Can Colombia get rid of dengue? · Wolbachia y dengue en Medellín", en: "Can Colombia get rid of dengue? · Wolbachia and dengue in Medellín" },
      linea: "biomat",
      descripcion:
        { es: "Proyecto en curso del semillero, en inglés y en español (botón EN/ES): un modelo en tiempo discreto de humanos y mosquitos con y sin Wolbachia, calibrado con catorce años de datos públicos de Medellín, el contrafactual sin liberaciones, la pérdida del efecto en 2024 y por qué hacen falta mediciones de campo independientes.", en: "An ongoing Semillero project, in English and Spanish (EN/ES button): a discrete-time model of humans and mosquitoes with and without Wolbachia, calibrated with fourteen years of public data from Medellín, the no-release counterfactual, the loss of the effect in 2024 and why independent field measurements are needed." },
      enlace: "charlas/wolbachia-dengue/presentacion.html",
      idiomas: ["en", "es"],
    },
  ],

  // Curso de la toolbox GSUA-CSB (las páginas viven en el sitio de la toolbox).
  cursoGSUA: {
    titulo: { es: "Curso GSUA-CSB", en: "GSUA-CSB course" },
    descripcion:
      { es: "Validación de modelos con la toolbox GSUA-CSB, en MATLAB y en Python: del modelo a la incertidumbre, la sensibilidad, la estimación de parámetros y la identificabilidad. Cada módulo está escrito dos veces, una por lenguaje, resolviendo lo mismo.", en: "Model validation with the GSUA-CSB toolbox, in MATLAB and Python: from the model to uncertainty, sensitivity, parameter estimation and identifiability. Each module is written twice, once per language, solving the same problem." },
    base: "https://drojasd.github.io/GSUA-CSB/course/",
    modulos: [
      { n: 0, titulo: { es: "Cómo se escribe un modelo", en: "How to write a model" }, tema: { es: "La firma del modelo, factores y salidas; modelos discretos y continuos listos para la toolbox", en: "The model signature, factors and outputs; discrete and continuous models ready for the toolbox" } },
      { n: 1, titulo: { es: "Introducción a modelos", en: "Introduction to models" }, tema: { es: "Modelos discretos y continuos; simulación nominal y ensamble", en: "Discrete and continuous models; nominal simulation and ensemble" } },
      { n: 2, titulo: { es: "Muestreo", en: "Sampling" }, tema: { es: "Uniforme, hipercubo latino y Sobol", en: "Uniform, Latin hypercube and Sobol" } },
      { n: 3, titulo: { es: "Incertidumbre y Monte Carlo", en: "Uncertainty and Monte Carlo" }, tema: { es: "Bandas de percentiles y filtrado Monte Carlo", en: "Percentile bands and Monte Carlo filtering" } },
      { n: 4, titulo: { es: "Análisis de sensibilidad", en: "Sensitivity analysis" }, tema: { es: "Índices de Sobol de primer orden y totales", en: "First-order and total Sobol indices" } },
      { n: 5, titulo: { es: "Estimación e identificabilidad", en: "Estimation and identifiability" }, tema: { es: "Estimación multicomienzo, bootstrap e identificabilidad práctica", en: "Multi-start estimation, bootstrap and practical identifiability" } },
    ],
    // Hands-on destacado en la pestaña del curso, con el tablero de datos.
    handson: {
      titulo: { es: "Hands-on de epidemiología con datos reales", en: "Epidemiology hands-on with real data" },
      texto: { es: "Dengue en Medellín, Cali, Bello e Itagüí (SIVIGILA y los datos de los papers) y COVID-19 en Colombia (JHU): 18 brotes, cada uno un escenario para estimar con los modelos de los papers del grupo, en MATLAB y en Python.", en: "Dengue in Medellín, Cali, Bello and Itagüí (SIVIGILA and the papers' data) and COVID-19 in Colombia (JHU): 18 outbreaks, each one a scenario to estimate with the models from the group's papers, in MATLAB and Python." },
      tablero: "cursos/Modelado epidemiológico/hands_on_epi/tablero.html",
      zip: "cursos/Modelado epidemiológico/hands_on_epi/hands_on_epi.zip",
      instrucciones: "https://github.com/drojasd/semillero-matematicas-eafit/blob/main/cursos/Modelado%20epidemiol%C3%B3gico/hands_on_epi/README.md",
      fuentes: "https://github.com/drojasd/semillero-matematicas-eafit/blob/main/cursos/Modelado%20epidemiol%C3%B3gico/hands_on_epi/datos/FUENTES.md",
    },
    // Papers de los modelos del hands-on, con el diagrama de compartimientos (assets/diagramas.js).
    papers: [
      {
        autores: "Lizarralde-Bejarano DP, Rojas-Díaz D, Arboleda-Sánchez S, Puerta-Yepes ME",
        anio: 2020,
        titulo: "Sensitivity, uncertainty and identifiability analyses to define a dengue transmission model with real data of an endemic municipality of Colombia",
        revista: "PLOS ONE 15(3): e0229668",
        doi: "10.1371/journal.pone.0229668",
        aporte: { es: "Compara modelos de dengue vector-huésped con los casos de Bello y escoge, por sensibilidad e identificabilidad, un SEI-SEIR con reclutamiento constante de mosquitos (modelo 3).", en: "Compares vector–host dengue models against the Bello cases and chooses, by sensitivity and identifiability, an SEI-SEIR with constant mosquito recruitment (model 3)." },
        diagramas: ["dengue_lizarralde"],
        modelos: ["dengue_lizarralde"],
      },
      {
        autores: "Cataño-López A, Rojas-Díaz D, Lizarralde-Bejarano DP, Puerta-Yepes ME",
        anio: 2022,
        titulo: "Discrete Models in Epidemiology: New Contagion Probability Functions Based on Real Data Behavior",
        revista: "Bulletin of Mathematical Biology 84: 127",
        doi: "10.1007/s11538-022-01076-6",
        aporte: { es: "Propone probabilidades de contagio G1, G2 y G3 con heterogeneidad ℵ para modelos discretos, y las aplica a dengue (Itagüí, con reclutamiento de Ricker) y a COVID-19 con cuarentena y detección.", en: "Proposes contagion probabilities G1, G2 and G3 with heterogeneity ℵ for discrete models, and applies them to dengue (Itagüí, with Ricker recruitment) and to COVID-19 with quarantine and detection." },
        diagramas: ["dengue_cl", "sir_cuarentena"],
        modelos: ["dengue_cl_discreto", "sir_discreto_G1", "sir_cuarentena_cl"],
      },
    ],
    // En orden: material, fuentes de datos (verificadas el 2026-10-26), papers de los modelos
    // (DOI comprobados en Crossref) y la toolbox. `grupo` sirve para agruparlos al mostrarlos.
    enlaces: [
      { grupo: { es: "Datos", en: "Data" }, texto: { es: "Portal SIVIGILA (INS)", en: "SIVIGILA portal (INS)" }, url: "https://portalsivigila.ins.gov.co/" },
      { grupo: { es: "Datos", en: "Data" }, texto: { es: "Microdatos del SIVIGILA", en: "SIVIGILA microdata" }, url: "https://portalsivigila.ins.gov.co/Paginas/Buscador.aspx" },
      { grupo: { es: "Datos", en: "Data" }, texto: { es: "Boletín Epidemiológico Semanal (INS)", en: "Weekly Epidemiological Bulletin (INS)" }, url: "https://www.ins.gov.co/buscador-eventos/Paginas/Vista-Boletin-Epidemilogico.aspx" },
      { grupo: { es: "Datos", en: "Data" }, texto: { es: "Dengue en Medellín (datos.gov.co)", en: "Dengue in Medellín (datos.gov.co)" }, url: "https://www.datos.gov.co/d/ke8u-qixu" },
      { grupo: { es: "Datos", en: "Data" }, texto: { es: "Dengue en las Américas (OPS, PLISA)", en: "Dengue in the Americas (PAHO, PLISA)" }, url: "https://www.paho.org/es/arbo-portal/dengue-datos-analisis" },
      { grupo: { es: "Datos", en: "Data" }, texto: { es: "COVID-19, JHU CSSE", en: "COVID-19, JHU CSSE" }, url: "https://github.com/CSSEGISandData/COVID-19" },
      { grupo: { es: "Datos", en: "Data" }, texto: { es: "COVID-19, Our World in Data", en: "COVID-19, Our World in Data" }, url: "https://ourworldindata.org/covid-cases" },
      { grupo: { es: "Otros papers", en: "Other papers" }, texto: { es: "Cataño-López et al. 2023 (COVID-19 en Colombia, PLOS ONE)", en: "Cataño-López et al. 2023 (COVID-19 in Colombia, PLOS ONE)" }, url: "https://doi.org/10.1371/journal.pone.0275546" },
      { grupo: { es: "Otros papers", en: "Other papers" }, texto: { es: "Kermack y McKendrick 1927 (SIR)", en: "Kermack and McKendrick 1927 (SIR)" }, url: "https://doi.org/10.1098/rspa.1927.0118" },
      { grupo: { es: "Otros papers", en: "Other papers" }, texto: { es: "Ricker 1954 (reclutamiento)", en: "Ricker 1954 (recruitment)" }, url: "https://doi.org/10.1139/f54-039" },
      { grupo: { es: "Otros papers", en: "Other papers" }, texto: { es: "Rojas-Díaz et al. 2024 (caja CSB, Comput Stat)", en: "Rojas-Díaz et al. 2024 (CSB box, Comput Stat)" }, url: "https://doi.org/10.1007/s00180-023-01362-4" },
      { grupo: "Toolbox", texto: { es: "Guía de usuario", en: "User guide" }, url: "https://drojasd.github.io/GSUA-CSB/gsua_userguide.html" },
      { grupo: "Toolbox", texto: { es: "Descargar la toolbox (.mltbx)", en: "Download the toolbox (.mltbx)" }, url: "https://github.com/drojasd/GSUA-CSB/releases/latest" },
      { grupo: "Toolbox", texto: { es: "Repositorio GSUA-CSB", en: "GSUA-CSB repository" }, url: "https://github.com/drojasd/GSUA-CSB" },
    ],
  },

  // Títulos en inglés de los retos (data/retos.js lo genera retos/calificar.py), por número de reto.
  retosEn: {
    2: "Discrete SIR with waning immunity (HandsOn SIR)",
  },

  // Las notas fuente (a mano, .tex) NUNCA se enlazan: se presentan como HTML interactivo.
  documentos: [],
};
