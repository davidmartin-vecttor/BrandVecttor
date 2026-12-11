# NovaVia Mobility Brand Center

Sitio web estático con la guía de marca de NovaVia Mobility: el punto de consulta para todo lo relacionado con la marca (logotipo, isotipo, color, tipografía, presentaciones y descargas).

Reutiliza la estructura del Brand Center de Vecttor (raíz del repositorio), pero el contenido, los colores, el logo y la tipografía son solo de NovaVia.

## Fuentes

Solo se usan fuentes oficiales. Si algo no coincide, mandan los documentos de Drive.

| Fuente | Qué aporta |
|---|---|
| Drive › NovaVia › Assets Marca › **Pauta** (PDF) | Descripción, lema, logotipo, isotipo, paleta y tipografía |
| Catálogo de design assets (design-assets.cabify.builders, NovaVia) | Fuente única de los logos: archivos y nomenclatura (Primary, Secondary, Tertiary, Inverted) |
| Google Slides «Template NovaVia Mobility» | Plantilla de presentaciones |
| Drive › NovaVia › Web › «Landing NovaVia Mobility» | Posicionamiento y pilares (borrador con comentarios abiertos) |
| Drive › NovaVia › Newsletter › «202604 - Presentación NovaVia» | Mensajes del lanzamiento a partners |
| Drive › NovaVia › GefApp › «Briefing – Cambio de nombre…» | Criterios de tono (escritos para un naming, no como guía de voz) |
| Skill `presentaciones-novavia` | Escritura del nombre, color en gráficos (GEF B50, Venta P50, semáforo), tamaños en diapositivas |

Cada bloque del sitio lleva una etiqueta: **Pauta** (oficial), **Skill**, **Borrador** (textos sin validar) o **Pendiente** (sin fuente oficial).

## Estructura

| Página | Contenido |
|---|---|
| `index.html` | Bienvenida, qué es NovaVia, estado de la guía y fuentes |
| `marca.html` | Quiénes somos, lema, posicionamiento, pilares, público, misión. Propósito, visión y valores: pendientes |
| `voz.html` | Escritura del nombre, mensajes en uso, criterios de tono, cifras. Guía de voz: pendiente |
| `logo.html` | Nomenclatura del catálogo, logotipo horizontal y vertical, isotipo, avatar y favicon, reglas de uso. Área de respeto y usos incorrectos: pendientes |
| `color.html` | Primarios, alternativos y complementarios (clic para copiar HEX), contraste, color en gráficos |
| `tipografia.html` | Geist, pesos recomendados, tamaños en presentaciones |
| `imagen.html` | Fotografía, ilustración, iconos y elementos gráficos: pendientes |
| `aplicaciones.html` | Plantilla de Slides, skill de Claude, otras piezas |
| `recursos.html` | Enlaces al catálogo por versión (SVG y PNG 1x/2x/3x), Pauta en PDF, Geist |

```
assets/
  css/site.css      estilos y tokens de marca (modo claro y oscuro)
  js/site.js        menú lateral, barra superior, tema, paginador, pie y copiar al portapapeles
  logo/             TEMPORAL: logotipo horizontal y vertical, hasta tener sus URLs del catálogo
  fonts/            Geist Variable (licencia SIL OFL, ver Geist-OFL.txt)
  downloads/        Pauta (.pdf)
```

## Ver el sitio en local

No necesita build. Abre `novavia/index.html` en el navegador o levanta un servidor estático:

```bash
cd novavia && python3 -m http.server 8000
```

## Cómo editarlo

- **Añadir una página:** copia una página existente, cambia el contenido de `<div class="content">` y añádela al array `PAGES` de `assets/js/site.js`. El campo `status` (`ok`, `draft`, `todo`) pinta el estado en el menú.
- **Colores:** los tokens están en `:root` de `assets/css/site.css`. Los fondos y líneas de interfaz se mezclan a partir de la paleta; no añadas colores fuera de la Pauta.
- **Logos:** la web no aloja logos propios: los sirve y enlaza desde el catálogo de design assets (`NV_CATALOG` en `assets/js/site.js`). Para mostrar uno, usa `<img data-nv="iso_primary">`. Cuando el catálogo publique las URLs del logotipo horizontal y vertical, añádelas en `site.js` y borra `assets/logo/`.
- **Contenido pendiente:** cuando exista la fuente oficial, sustituye el bloque `.pending` correspondiente y cambia la etiqueta.
