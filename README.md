# Vecttor Brand Center

Sitio web estático con la guía de marca de Vecttor: el punto de consulta para todo lo relacionado con la marca (logo, color, tipografía, retícula de bloques, fotografía, ilustración, voz y tono, formatos y descargas).

La fuente de verdad es el Figma **«Vecttor - Brand Guidelines»** y las guías visuales de Marketing.

## Estructura

| Página | Contenido |
|---|---|
| `index.html` | Bienvenida y accesos a todas las secciones |
| `marca.html` | Quiénes somos, concepto (bloques urbanos y crecimiento), valores, propósito (pendiente) |
| `voz.html` | Voz, así sí / así no, patrón «Lo bueno, lo mejor», guía de estilo, copy de redes |
| `logo.html` | Wordmark, versiones de color, área de respeto, posición y usos incorrectos |
| `color.html` | Primarios, secundarios, tonalidades, texto sobre color, combinaciones y color en datos (clic para copiar HEX) |
| `tipografia.html` | Söhne Breit y Syne, pesos, jerarquía y reglas |
| `reticula.html` | Elemento gráfico, área de pruebas interactiva y composiciones para redes |
| `fotografia.html` | Principios, prioridad de fuentes y banco de fotos con filtros y descarga |
| `ilustracion.html` | Cuándo usarla, escenas e iconos |
| `aplicaciones.html` | Redes, tamaños de referencia, banners, presentaciones y skills de Claude |
| `recursos.html` | Descargas: logos (SVG/PNG/ZIP), fuente Syne, plantilla de presentación, imágenes |

```
assets/
  css/site.css      estilos y tokens de marca (modo claro y oscuro)
  js/site.js        navegación lateral, tema, copiar al portapapeles, retícula animada
  logo/             favicon (los logos se descargan del catálogo: https://design-assets.cabify.builders/#logos/vecttor)
  fonts/            Syne Variable, solo para que la web se vea (la descarga es en Google Fonts)
  img/photos/       fotos de marca
  img/illustrations/ ilustraciones oficiales
  downloads/        plantilla de presentación (.pptx)
```

## Ver el sitio en local

No necesita build. Abre `index.html` en el navegador o levanta un servidor estático:

```bash
python3 -m http.server 8000
```

## Publicarlo

Al ser HTML estático, se puede publicar en GitHub Pages, Netlify, Vercel o cualquier hosting de ficheros estáticos sin configuración adicional.

## Cómo editarlo

- **Añadir una página:** copia una página existente, cambia el contenido de `<div class="content">` y añádela al array `PAGES` de `assets/js/site.js` (menú lateral y paginador).
- **Colores y tipografía:** todos los tokens están en `:root` de `assets/css/site.css`. No añadas colores fuera de la paleta.
- **Fotos:** añade el archivo en `assets/img/photos/` y una entrada en el array `PHOTOS` de `fotografia.html`.

## Pendiente

- Propósito, promesa y posicionamiento de marca (`marca.html#proposito`).
- Enlaces a las plantillas de redes y de documento (`recursos.html#plantillas`).
- Contacto del equipo de Marketing (pie de página en `assets/js/site.js`).
