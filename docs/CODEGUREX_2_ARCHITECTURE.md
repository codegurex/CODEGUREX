# CodeGurex 2.0 — Arquitectura

- **Fecha:** 2026-12-14
- **Base:** [`CODEGUREX_2_AUDIT.md`](CODEGUREX_2_AUDIT.md)
- **Principio:** se conserva el generador estático sin dependencias, la CSP estricta y el validador. Cambian la identidad, la arquitectura de información, el sistema visual y el modelo de contenido.

---

## 1. Identidad

| | |
|---|---|
| Marca | **CODEGUREX** |
| Qué es | Práctica técnica independiente y laboratorio de código abierto de José Alejandro Gutiérrez Guerrero (trabajo remoto) |
| Lema | *Cybersecurity. Engineering. Open Source.* |
| Concepto | ES: *Desarrollo tecnología. Investigo seguridad. Construyo herramientas.* · EN: *I build technology. I research security. I create tools.* |
| Voz | **Primera persona del singular.** Nada de "nosotros", "nuestro equipo", "empresa" ni "CEO". |
| Dimensiones | 1. Ciberseguridad (especialidad) · 2. Open Source y Labs · 3. Ingeniería de software (servicio secundario) |

---

## 2. Mapa del sitio

Todas las rutas existen en los dos idiomas con el mismo *slug* (en inglés), salvo los artículos de Research, que conservan su *slug* por idioma por valor de búsqueda.

```
/es/  /en/                               Home
/{lang}/cybersecurity/                   Hub de seguridad (4 áreas, método, ética y autorización)
/{lang}/services/                        Índice: seguridad primero, ingeniería después
/{lang}/services/{slug}/                 9 servicios
    application-security · api-security · infrastructure-security · ai-application-security
    websites · web-applications · custom-systems · apis-integrations · automation
/{lang}/open-source/                     Catálogo con búsqueda y filtros
/{lang}/open-source/{slug}/              Ficha de herramienta
    password-manager · phishing-detector · port-scanner
/{lang}/projects/                        Trabajo seleccionado con filtros por categoría
/{lang}/projects/{slug}/                 Caso
/{lang}/research/                        Publicaciones técnicas
/{lang}/research/{slug-por-idioma}/      Artículo
/{lang}/labs/                            Laboratorios documentados (sin páginas delgadas)
/{lang}/engineering/                     Ingeniería: cómo construyo, métricas reales y tecnología
/{lang}/about/                           Perfil profesional
/{lang}/contact/                         Contacto
/{lang}/privacy/                         Privacidad
/404.html
/                                        Redirección a /es/ (301 en el borde; meta refresh como respaldo)
```

Navegación principal (6): **Cybersecurity · Open Source · Projects · Research · Engineering · About**, más el botón **Contacto** y el selector de idioma. Services y Labs se alcanzan desde Cybersecurity, Engineering, la portada y el pie.

---

## 3. Modelo de contenido

Todo sigue en `src/content/*.mjs` como objetos `{ es, en }`, que es lo que ya funciona y lo que el validador entiende. No se introduce Markdown ni CMS.

| Archivo | Contenido |
|---|---|
| `site.mjs` | `SITE`, `ROUTES`, `NAV`, textos de interfaz, vocabulario de estados, mapa de redirecciones |
| `services.mjs` | 9 servicios. Campos: `id`, `track` (`security` \| `engineering`), `slug`, `name`, `short`, `problem`, `scope[]`, `method[]`, `deliverables[]`, `limits[]`, `requirements[]`, `evidence[]`, `faq[]` |
| `opensource.mjs` | Fichas de herramienta (esquema en §4) |
| `work.mjs` | Casos de proyecto: se conservan los campos actuales y se añaden `category` y `slug` único |
| `articles.mjs` | Artículos de Research con `topic` (`security` \| `engineering`) |
| `labs.mjs` | Entradas de laboratorio: objetivo, entorno, procedimiento, resultado, límites éticos |
| `seo.mjs` | Títulos, H1 y descripciones por página |

### Vocabulario de estado

| Ámbito | Valores |
|---|---|
| Herramientas | `experimental` · `alpha` · `beta` · `stable` · `archived` |
| Proyectos | `production` · `published` · `demo` · `development` · `internal` |
| Disponibilidad del código | `public` · `private` |

---

## 4. Plataforma Open Source

### Esquema de una herramienta

```js
{
  slug: "port-scanner",
  name: { es: "Escáner de puertos", en: "Port scanner" },
  category: "networking",              // security | networking | cli | devtools | automation
  status: "experimental",              // ver vocabulario
  purpose: "educational",              // educational | defensive | utility
  version: null,                        // null = sin versión publicada (se muestra así)
  license: null,                        // null = sin licencia declarada (se muestra así)
  languages: ["Python"],
  repository: "https://github.com/gurexdev/Esc-ner-Puertos",
  release: null,                        // URL de GitHub Releases cuando exista
  docs: "<repositorio>#readme",
  install: ["git clone …", "python3 escaner_puertos.py …"],
  requires: ["Python 3.8+"],
  updated: "2026-05-21",                // fecha del último commit, verificada
  verified: "2026-12-14",               // cuándo se comprobaron estos datos
  authorization: true,                  // muestra el aviso de uso autorizado
}
```

### Reglas

- **GitHub es la fuente de verdad.** Las descargas apuntan a GitHub Releases; el sitio no aloja binarios.
- **Ningún dato se inventa.** `null` se muestra literalmente: "Sin versión publicada", "Sin licencia declarada".
- **Sin llamadas a la API de GitHub desde el navegador** ni tokens en el HTML. Si más adelante se automatiza, se hará en el build de GitHub Actions con `GITHUB_TOKEN`, validando cada campo (tipo, formato de URL bajo `https://github.com/gurexdev/`, fechas ISO) y dejando los datos anteriores si la API falla.
- **Nunca se ejecuta código de los repositorios** durante el build.
- **Búsqueda y filtros:** la lista completa se genera en HTML (funciona sin JavaScript). `site.js` filtra por texto y categoría con atributos `data-*`, anuncia los resultados con `aria-live` y los botones usan `aria-pressed`. Las categorías sin herramientas no se muestran.
- **Datos estructurados:** `SoftwareSourceCode` (repositorio, lenguaje, fecha) en cada ficha. `license` solo cuando exista.

---

## 5. Sistema visual

**Dirección:** editorial técnico + documentación de seguridad. La composición se apoya en la tipografía, la retícula y el texto real. Nada de decoración.

### Tokens (revisión de diciembre de 2026: blanco y azul de marca)

Historial: el primer diseño 2.0 era oscuro y azul; luego se probó "Paper & Ink" (papel cálido con acento bermellón). El dueño pidió volver al azul del logo y un aspecto de sitio oficial, sobrio, en la línea de GitHub: fondo blanco, grises neutros y un único color de marca.

| Token | Valor | Uso |
|---|---|---|
| `--paper` | `#FFFFFF` | Fondo |
| `--paper-2` | `#F6F8FA` | Avisos, botones secundarios, imágenes en carga |
| `--ink` | `#0D1117` | Titulares, bloque de cierre y pie |
| `--text` | `#1F2328` | Texto principal |
| `--muted` | `#59636E` | Texto secundario (6,1:1 sobre blanco) |
| `--line` | `#D1D9E0` | Bordes y filetes |
| `--accent` | `#2350F5` | Azul del logo: botones, enlaces, foco, marcadores (5,9:1 sobre blanco) |
| `--accent-ink` | `#1739BD` | Hover de botones y enlaces |
| `--accent-light` | `#6E8BFF` | Acento sobre fondo oscuro (6,1:1 sobre `--ink`) |
| `--ok` / `--warn` / `--err` | `#1A7F37` / `#9A6700` / `#CF222E` | Estados (siempre acompañados de texto) |

Sin sombras ni degradados. Radios pequeños y consistentes: 6 px en botones y campos, 8 px en imágenes y bloques de código, píldora en etiquetas. La cabecera incluye un enlace directo a GitHub en escritorio.

### Tipografía

- **Archivo** (variable; ancho y peso) para titulares y texto. Titulares grandes, ancho condensado y con interlineado ajustado: es lo que da carácter editorial.
- **JetBrains Mono** solo para metadatos, etiquetas, rutas, código y numeración. Nunca para párrafos.
- Escala fluida: display, h1, h2, h3, lead, body (17 px), small, mono (12–13 px).

### Retícula y espacio

- Ancho máximo de 1 280 px, 12 columnas en escritorio y 1 en móvil, márgenes laterales de 16 px en móvil.
- Composiciones **asimétricas**: columna de metadatos estrecha (3/12) + columna de contenido (8/12), desplazada.
- Espaciado en escala de 4 px (4 · 8 · 12 · 16 · 24 · 32 · 48 · 72 · 112).
- Bordes rectos o con un radio de 2 px como máximo. Sin cápsulas, sin sombras y sin *glassmorphism*.

### Componentes

`header` y menú móvil · selector de idioma · botón (primario y de línea) · enlace con flecha · **registro** (fila de tabla editorial: código, título, descripción y metadatos; sustituye a las tarjetas repetidas) · **ficha** (lista de definiciones en monoespaciada) · indicador de estado (punto + texto) · bloque de código con barra de nombre de archivo · aviso (autorización o limitación) · migas de pan · cabecera de sección numerada (`01 — Seguridad`) · tabla · FAQ con `<details>` · formulario · pie.

### Motivo gráfico

Se sustituye el dibujo axonométrico por un **índice tipográfico** en la portada: el lema en tres líneas con su número de sección, junto a la ruta real del sitio (`codegurex.com/es/`) y la fecha de la última verificación. No hay ilustraciones ni terminales falsos.

### Movimiento

Solo transiciones de color y subrayado (150 ms). `prefers-reduced-motion` las desactiva.

---

## 6. Bilingüe

- `/es/` y `/en/` con el mismo *slug* (salvo artículos). `hreflang` recíproco es / en / x-default (x-default → inglés, por el público internacional).
- Textos de interfaz, errores del formulario, avisos y metadatos traducidos en `site.mjs`.
- Selector de idioma en cada página, que apunta a la página equivalente.
- El inglés se marca en este documento como **pendiente de revisión humana**: el CV del autor declara inglés básico.

---

## 7. SEO y datos estructurados

- Entidad principal: `Person` (`/#person`) con `jobTitle`, `knowsAbout`, `sameAs` (GitHub, LinkedIn) y `address` (trabajo remoto). **Se elimina `ProfessionalService` / `Organization`.**
- `WebSite` (`/#website`) con `publisher` → `/#person`.
- `Service` en cada servicio con `provider` → `/#person` y `areaServed`.
- `SoftwareSourceCode` en cada herramienta. `CreativeWork` en cada proyecto. `Article` en cada publicación (`author` → `/#person`).
- `BreadcrumbList` en todas las páginas internas.
- `sitemap.xml` con alternativas de idioma y `lastmod`; `robots.txt` abierto con el sitemap; `llms.txt` reescrito con la nueva identidad.
- El validador sigue exigiendo título, descripción, H1 único, `canonical`, `hreflang`, Open Graph, anclas descriptivas y párrafos cortos.

---

## 8. Seguridad

- **CSP sin cambios de política:** `default-src 'self'`, sin scripts ni estilos en línea; solo se permiten Google Tag Manager/Analytics (con consentimiento) y Cloudflare Web Analytics.
- **Formulario sin backend:** validación en el cliente, mensajes por idioma, campo trampa, aviso si se pega algo parecido a una credencial y envío por WhatsApp o `mailto`. No hay CSRF porque no hay petición al servidor.
- Enlaces externos con `rel="noopener noreferrer"`. Las descargas apuntan solo a `https://github.com/gurexdev/*`; el validador lo comprueba.
- Aviso de uso autorizado en el hub de seguridad, en los servicios de evaluación y en las herramientas ofensivas.
- **Nada de secretos en el repositorio.** El token de IndexNow es público por diseño.

---

## 9. Despliegue

Sin cambios de proceso: trabajo en una rama → PR → **el dueño aprueba el merge** → GitHub Actions construye, valida y publica. Las redirecciones 301 se configuran en Cloudflare con el CSV generado (`docs/cloudflare-redirects.csv`). El build también genera `_redirects` por si el sitio se mueve a Cloudflare Pages.
