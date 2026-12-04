# Semillero de Investigación en Matemáticas · Universidad EAFIT

Sitio y material abierto del Semillero de Matemáticas de EAFIT, que reúne las líneas de
**Matemáticas Puras** y **Biomatemáticas**.

- **Cuándo:** jueves de 3:00 a 5:00 p.m.
- **Dónde:** aula 20-520
- **Requisitos:** ninguno

## Contenido

```
index.html                       página principal
data/sitio.js                    horario, cronograma, líneas de investigación
assets/                          estilos, script y la invitación del semestre
cursos/Modelado epidemiológico/  material de las sesiones de modelado con GSUA-CSB
```

## Idiomas (español / inglés)

El sitio está en español y tiene una versión en inglés (botón 🌐 ES/EN en la barra, o `?lang=en`).

- **Textos fijos** de `index.html`: el español está en el HTML; el inglés, en `data/i18n.js`
  (cada elemento lleva `data-i18n="clave"`).
- **Contenido** de `data/sitio.js`: cada texto puede ser `"texto"` (solo español) o
  `{ es: "…", en: "…" }`. Si falta el inglés se muestra el español, así que nada se rompe.
  Con `?lang=en`, la consola lista los campos que aún no tienen inglés.
- **Presentaciones** que aceptan `?lang=en|es`: añade `idiomas: ["en", "es"]` y el sitio
  las abre en el idioma elegido.

Para verlo localmente, sirve la carpeta con cualquier servidor estático, por ejemplo
`python -m http.server`, y abre `http://localhost:8000`.

> Este repositorio se genera automáticamente desde el repositorio interno del semillero.
> Los cambios se hacen allá, no aquí.
