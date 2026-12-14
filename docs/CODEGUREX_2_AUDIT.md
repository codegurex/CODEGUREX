# CodeGurex 2.0 — Auditoría del repositorio (Fase 1)

- **Fecha:** 2026-12-14
- **Alcance:** repositorio `gurexdev/codegurex` (rama de trabajo igual a `main`, commit `80cbb2e`), sitio en producción `https://codegurex.com`, repositorios públicos de `github.com/gurexdev`, CV publicado en el repositorio del portafolio personal.
- **Regla de esta fase:** no se modificó ningún archivo de la aplicación. Solo se crearon estos tres documentos en `docs/`.
- **Documentos relacionados:** [`CODEGUREX_2_ARCHITECTURE.md`](CODEGUREX_2_ARCHITECTURE.md) · [`CODEGUREX_2_MIGRATION_PLAN.md`](CODEGUREX_2_MIGRATION_PLAN.md)

---

## 1. Resumen

El sitio actual es técnicamente sólido: sin dependencias de ejecución, CSP estricta sin código en línea, bilingüe con `hreflang` recíproco, validación automática y pruebas de navegador. **El problema no es la ingeniería, es el posicionamiento.** Hoy CodeGurex se presenta como *empresa* de desarrollo de software con área de seguridad ("CEO & Founder", "Empresa", "nosotros", `ProfessionalService` en los datos estructurados). La directiva 2.0 pide lo contrario: una **práctica técnica personal y laboratorio de código abierto**, con la **ciberseguridad como especialidad principal** y el desarrollo de software como servicio secundario.

Por eso la mayor parte del trabajo es **contenido, arquitectura de información y sistema visual**, no cambiar de tecnología.

Hallazgos que condicionan el plan:

1. **El catálogo Open Source hoy no tiene material suficiente para "parecer" un catálogo.** Hay 3 herramientas de seguridad públicas (scripts de Python de un solo archivo, con propósito educativo declarado en su README). **Ningún repositorio público tiene licencia ni publicaciones (releases) ni etiquetas de versión.** No se puede mostrar licencia, versión ni descarga sin inventarlas.
2. **La evidencia de ciberseguridad es real pero modesta:** herramientas educativas, un analizador defensivo privado (Blue Sentinel), seguridad aplicada en proyectos propios (RLS, CSP, cabeceras) y artículos. El CV declara **formación autodidacta**; la página actual lista cursos y preparación (CompTIA Security+, eJPT, etc.) correctamente marcados como "no obtenidas". No hay evidencia de evaluaciones de seguridad hechas para clientes.
3. **Las URLs en español viven en la raíz (`/`), no en `/es/`,** y GitHub Pages no puede emitir redirecciones 301. Cambiar a `/es/` exige resolver las redirecciones fuera de GitHub Pages (ver decisión D2).
4. **El CV declara inglés básico.** La versión en inglés no debe publicarse como contenido final sin revisión de una persona con dominio del idioma (ver D9).

---

## 2. Visión general del repositorio

| Elemento | Hallazgo |
|---|---|
| Tipo | Generador estático propio, **Node.js ≥ 20, ESM, sin dependencias** (`package.json` no tiene `dependencies` ni `devDependencies`) |
| Framework | Ninguno. Plantillas como funciones JS que devuelven HTML (`src/templates/*.mjs`) |
| Build | `node build.mjs` → `dist/` (70 páginas + 14 redirecciones legacy + `sitemap.xml`, `robots.txt`, `llms.txt`, `_headers`, manifest, clave IndexNow) |
| Validación | `validate.mjs`: enlaces y fragmentos, `hreflang` recíproco, CSP (sin `style=`, sin `on*=`, sin scripts en línea), JSON-LD válido, longitud de títulos (30–60) y descripciones (110–165), un `<h1>`, `alt` en imágenes, anclas genéricas prohibidas, párrafos ≤ 60 palabras, H2 repetidos, `og:image:alt`, directivas de `robots` |
| Pruebas | `scripts/qa.mjs` (Playwright, 1440 px y 390 px): desbordamiento horizontal, errores de consola, imágenes rotas, pruebas de comportamiento |
| Despliegue | GitHub Actions (`.github/workflows/pages.yml`): en cada *push* a `main` → build → validate → GitHub Pages → IndexNow. **Todo merge a `main` despliega a producción.** |
| Dominio / borde | `codegurex.com` con proxy de Cloudflare (CSP y cabeceras de seguridad añadidas por reglas de Cloudflare; robots.txt gestionado por Cloudflare) |
| Tamaño | 66 archivos versionados; ~7 500 líneas (CSS 2 465, contenido 1 768, plantillas 2 397, scripts 516); imágenes 728 KB (22 WebP); fuentes 148 KB |

### Estructura

```
build.mjs                 generador
validate.mjs              validación estática
scripts/qa.mjs            pruebas de navegador (Playwright)
scripts/og.mjs            genera og-es.png / og-en.png
scripts/indexnow.mjs      notificación a buscadores
src/content/              datos bilingües { es, en }
  site.mjs                SITE, ROUTES, NAV, UI, STATUS, LEGACY
  services.mjs            3 líneas + 10 servicios + proceso
  work.mjs                9 casos + 1 solo en índice (AlertManta)
  seo.mjs, seo-helpers.mjs títulos, H1, FAQ por página
  articles.mjs            4 artículos + página local de Manta
src/templates/            base, home, services, work, company (tecnología, productos, Sentinel, empresa), blog, contact, drawing (SVG)
src/assets/               site.css, site.js, analytics.js, fuentes, img/work/*.webp, og-*.png
docs/                     AUDIT, DESIGN_SYSTEM, SECURITY, TESTING, DEPLOYMENT, SEO-PLAN, LAUNCH-KIT, cloudflare-redirects.csv
```

### Estado verificado hoy

- `node build.mjs` → 70 páginas, 14 redirecciones. ✔
- `node validate.mjs` → 71 páginas y 14 auxiliares sin errores. ✔
- `scripts/qa.mjs` → 71 páginas × 2 tamaños de pantalla, sin desbordamiento, errores de consola ni imágenes rotas. ✔
- Auditorías anteriores registradas en `docs/TESTING.md`: Lighthouse 100 en las cuatro categorías en local, 0 incidencias de axe-core.

---

## 3. Arquitectura actual

### Rutas (35 páginas × 2 idiomas)

| Español (raíz) | Inglés | Plantilla |
|---|---|---|
| `/` | `/en/` | `home.mjs` |
| `/soluciones/` | `/en/solutions/` | `services.mjs` |
| `/servicios/` + 10 detalles | `/en/services/` + 10 detalles | `services.mjs` |
| `/trabajo/` + 9 casos | `/en/work/` + 9 casos | `work.mjs` |
| `/productos/` | `/en/products/` | `company.mjs` |
| `/productos/sentinel/` | `/en/products/sentinel/` | `company.mjs` |
| `/tecnologia/` | `/en/technology/` | `company.mjs` |
| `/nosotros/` | `/en/about/` | `company.mjs` |
| `/contacto/` | `/en/contact/` | `contact.mjs` |
| `/privacidad/` | `/en/privacy/` | `contact.mjs` |
| `/blog/` + 4 artículos | `/en/blog/` + 4 artículos | `blog.mjs` |
| `/desarrollo-de-software-manta/` | `/en/software-development-ecuador/` | `blog.mjs` |
| `/404.html` | — | `contact.mjs` |

Servicios actuales: `desarrollo-web`, `aplicaciones-web`, `saas`, `sistemas-de-gestion`, `apis-integraciones`, `ia-automatizacion`, `seguridad-aplicaciones`, `seguridad-apis`, `seguridad-ia`, `seguridad-nube`.

Casos actuales: `brisel-catalogo-mayorista`, `consultorio-adulam`, `prez`, `crm-comercial`, `barbus`, `costflow`, `psicoquiz`, `codegurex-com`, `laboratorio-seguridad` (+ AlertManta solo en el índice).

Redirecciones legacy (14 archivos `.html` antiguos): se sirven como páginas con `meta refresh` + `canonical`. **En producción responden 200, no 301** (comprobado hoy con `nosotros.html`).

### CSS y sistema visual

- Una hoja `site.css` (2 465 líneas, minificada en build) con tokens en `:root`: `--ink #0a1120`, `--paper #f4f5f7`, `--blue #2350f5`, `--peri #93a6ff`, estados `--live / --dev / --plan`, escala tipográfica fluida (`clamp`), `--max 1360px`.
- Tipografía autoalojada: **Archivo** (variable, eje de anchura) + **JetBrains Mono** (metadatos y etiquetas). Licencias OFL incluidas.
- Concepto visual "hoja de ingeniería": rótulos de plano, bloques de título, dibujo axonométrico SVG en la portada, secciones claras con bandas oscuras.
- Movimiento mínimo; `prefers-reduced-motion` respetado.
- `docs/DESIGN_SYSTEM.md` documenta el sistema.

### JavaScript

- `site.js` (250 líneas): menú móvil, filtros del portafolio, formulario de contacto (WhatsApp/`mailto`, campo trampa, detección de credenciales pegadas), consentimiento.
- `analytics.js`: Google Analytics 4 con Consent Mode v2 (denegado por defecto).

### Internacionalización

Cada texto es `{ es, en }`. Rutas por idioma en `ROUTES` y en los datos de cada servicio, caso y artículo. Selector de idioma por página con su equivalente. `x-default` apunta al inglés.

### SEO

Título, descripción, `canonical`, `hreflang` (es, en, x-default), Open Graph y Twitter con texto alternativo de la imagen, `robots` con `max-image-preview:large`, `sitemap.xml` con alternativas por idioma y `lastmod` por página, migas de pan, `llms.txt`, IndexNow tras cada despliegue.

Datos estructurados: `ProfessionalService` (`/#organization`, con `founder`), `WebSite`, `Service`, `BreadcrumbList`, `CreativeWork`, `Blog`, `BlogPosting`, `AboutPage`, `Person` (`/#founder`), `ContactPage`, `WebPage`.

### Formularios y APIs

- No hay backend, API ni base de datos. El formulario de contacto arma un mensaje y lo abre en WhatsApp o en el cliente de correo. Tiene validación, etiquetas accesibles, campo trampa y aviso si el usuario pega algo parecido a una contraseña.
- No hay integración con la API de GitHub; los enlaces a repositorios están escritos a mano en `work.mjs`.

### Cloudflare (comprobado en producción hoy)

| Elemento | Estado |
|---|---|
| Cabeceras | HSTS, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` y CSP enviadas por Cloudflare |
| CSP de la cabecera | **No coincide con la CSP del `<meta>`**: no permite `static.cloudflareinsights.com` y `connect-src` no incluye `'self'` |
| robots.txt | **Sigue con el contenido gestionado por Cloudflare**: bloquea GPTBot, ClaudeBot, Google-Extended y unos 30 rastreadores de IA |
| Web Analytics | Sin activar |
| URLs antiguas `.html` | Responden 200 (redirección `meta refresh`), no 301 |
| `/es/` | 404 (la ruta aún no existe) |

---

## 4. Evaluación del diseño actual

**Funciona:**
- Identidad reconocible y nada genérica: rótulos de plano, tipografía con carácter, dibujo técnico propio, sin degradados, sin *glassmorphism*, sin contadores falsos ni testimonios.
- Jerarquía por tipografía y retícula; buen contraste; accesible (axe 0).
- Capturas reales de proyectos.

**No encaja con la directiva 2.0:**
- **Voz de empresa** ("nosotros", "Empresa", "CEO & Founder", "nuestro equipo de ingeniería") cuando la directiva pide una práctica personal sin equipo ficticio.
- **Paleta clara** (`--paper`) como base; la directiva propone una base oscura (`#0B1020`). Los tonos `--ink #0a1120` y `--blue #2350f5` ya están muy cerca de los propuestos, así que el cambio es de equilibrio, no de identidad.
- **La seguridad aparece como un área más** junto a seis servicios de desarrollo; la portada abre con desarrollo de software.
- **Componente "índice" repetido** en casi todas las listas (servicios, productos, casos relacionados, artículos): con el tiempo se lee como la misma tarjeta una y otra vez.
- **El dibujo axonométrico de la portada** representa "construir sistemas"; para una práctica centrada en seguridad conviene un motivo propio de seguridad o de documentación, sin caer en imágenes de "hacker".

---

## 5. Inventario de contenido

### 5.1 Proyectos y casos (`work.mjs`)

| Caso | Estado declarado | Evidencia | Repositorio | Destino propuesto |
|---|---|---|---|---|
| BRISEL — catálogo mayorista | Publicado | Código revisado, sitio verificado | Privado | Projects · Web Development |
| Consultorio Médico ADULAM | En producción | Código revisado, sitio verificado | Privado | Projects · Web Development |
| PREZ | En desarrollo | Código revisado y ejecutado en local | Privado | Projects · SaaS & Applications (+ seguridad aplicada) |
| CRM comercial | Demo pública | Código de la demo revisado | Público (`CRM-DEMO`) | Projects · SaaS & Applications |
| BARBUS | En producción | Documentación del dueño y captura; **código no revisado** | Privado | Projects · SaaS & Applications (marcar "no auditado") |
| CostFlow | Publicado | Documentación del dueño y captura; **código no revisado** | Privado | Projects · SaaS & Applications (marcar "no auditado") |
| PsicoQuiz | Publicado | Código revisado | Público | Projects · Web Development |
| CodeGurex.com | En producción | Repositorio público | Público | Projects · Cybersecurity / Web (caso de seguridad aplicada: CSP, cabeceras, validación) |
| Laboratorio de seguridad | Publicado | Código revisado | Públicos (3) | **Pasa al catálogo Open Source** |
| AlertManta (solo índice) | Publicado | Documentación del dueño | Privado | Projects, solo si el dueño aporta material |

### 5.2 Repositorios públicos de `github.com/gurexdev` (comprobado hoy)

| Repositorio | Contenido | Lenguaje | Licencia | Releases / tags | Último commit | Uso propuesto |
|---|---|---|---|---|---|---|
| `Gestor-Contrase-as` | Gestor de contraseñas CLI (Fernet + PBKDF2 480 000 iter.) | Python, 1 archivo | **Ninguna** | **Ninguno** | 2026-05-21 | Open Source · Security Tools |
| `Detector-Phishing` | Detector heurístico de phishing para URL y correo | Python, 1 archivo | **Ninguna** | **Ninguno** | 2026-05-22 | Open Source · Security Tools |
| `Esc-ner-Puertos` | Escáner de puertos TCP educativo | Python, 1 archivo | **Ninguna** | **Ninguno** | 2026-05-21 | Open Source · Networking |
| `codegurex` | Este sitio | JavaScript | **Ninguna** | **Ninguno** | 2026-11-26 | Projects (y posible Developer Tools: generador + validador) |
| `codegurex-finance` | App financiera interna (Next.js 16, Prisma 7, Supabase) | TypeScript | **Ninguna** | **Ninguno** | 2026-05-26 | Projects · Internal Tools |
| `CRM-DEMO` | Demo del CRM con datos sintéticos | JavaScript | **Ninguna** | **Ninguno** | 2026-05-20 | Projects (ya está) |
| `PsicoQuiz` | App educativa | JavaScript | **Ninguna** | **Ninguno** | 2026-05-17 | Projects (ya está) |
| `-linux-practice` | Solo un README, 1 commit | — | — | — | 2026-09-05 | **No publicar** hasta que tenga contenido |
| `gurexdev` | README del perfil | — | — | — | 2026-11-08 | Fuente de datos para About |
| `MediDocs-Pro---DEMO-interactiva`, `setdj`, `codegurex-path`, `DeLight` | — | — | — | — | — | **Excluidos por decisión anterior del dueño** |

Privados relevantes: `codegurex-sentinel` (Blue Sentinel), `GuerreroServer`, `Spidy-Manager`, `GurexReach`, `KOPLI`, `Jorex-Void`, `linstyle`. **No se revisaron**; ninguno se publica sin decisión explícita del dueño.

Observaciones:
- Sin licencia, legalmente **nadie puede reutilizar** ese código: no es software libre aunque el repositorio sea público. El catálogo no puede decir "MIT" ni "open source" con propiedad hasta que haya un archivo `LICENSE`.
- Los nombres `Esc-ner-Puertos` y `Gestor-Contrase-as` son la tilde perdida al crear el repositorio. Renombrarlos (GitHub redirige el nombre antiguo) mejoraría la presentación.
- Los README usan emojis en los títulos. Es aceptable, pero choca con el tono editorial que se busca.
- Revisé `codegurex-finance` (público) en busca de secretos: no encontré archivos `.env`, cadenas de conexión ni claves en el contenido actual. **No es una auditoría completa del historial.**

### 5.3 Servicios (`services.mjs`)

10 servicios en 3 líneas (*construir*, *integrar*, *proteger*). Cuatro son de seguridad: aplicaciones, APIs, IA y nube. Cada uno tiene problema, público, entregables, capacidades, FAQ y evidencia vinculada. **Faltan los campos que pide la directiva:** alcance explícito, metodología, **limitaciones**, **requisitos** (incluida la autorización escrita) y proceso de contacto.

Riesgo de veracidad: "Seguridad en la nube" y "Seguridad de IA" no tienen hoy un caso ni una herramienta que los respalde. Ver D4.

### 5.4 Artículos (`articles.mjs`)

4 artículos bilingües, publicados el 2026-11-15: elegir empresa de software, qué es un pentest web, RLS en Supabase para SaaS y checklist de seguridad web. Tres de los cuatro son de seguridad: **material base para Research**. El de "elegir empresa de software" encaja en Engineering.

### 5.5 Perfil (About)

- Nombre: José Alejandro Gutiérrez Guerrero. Manta, Ecuador. Desarrolla desde 2022.
- **Formación declarada en el CV: autodidacta.** Idiomas: español nativo, **inglés básico**.
- Lista actual "en formación": CompTIA Security+, eJPT, IBM, Google, Cisco Networking Academy, TryHackMe. Está bien marcada como *no obtenida*, pero "IBM" y "Google" son demasiado vagos: hay que nombrar el curso exacto o quitarlos.
- **Inconsistencia:** el sitio enlaza `linkedin.com/in/codegurex` y el README del perfil enlaza `linkedin.com/in/gurexdev`.

---

## 6. Clasificación de páginas

| Página actual | Decisión | Destino | Motivo |
|---|---|---|---|
| `/` · `/en/` | **REWRITE** | `/es/` · `/en/` | Nueva identidad y nuevo orden de contenido |
| `/soluciones/` | **MERGE** → DEPRECATE | `/es/services/` | Duplica el índice de servicios |
| `/servicios/` | **REFACTOR** | `/es/services/` | Seguridad primero, desarrollo después |
| `seguridad-aplicaciones`, `seguridad-apis` | **REWRITE** | `/es/services/application-security/`, `/es/services/api-security/` | Faltan alcance, metodología, limitaciones y requisitos |
| `seguridad-nube` | **REWRITE** | `/es/services/infrastructure-security/` | La directiva pide "Infrastructure Security"; el alcance debe ajustarse a lo que se puede entregar (D4) |
| `seguridad-ia` | **REWRITE** (condicional) | `/es/services/ai-application-security/` | Solo si el dueño confirma que puede entregarlo (D4) |
| `desarrollo-web` | **REFACTOR** | `/es/services/websites/` | Servicio secundario |
| `aplicaciones-web` + `saas` | **MERGE** | `/es/services/web-applications/` | La directiva lista un solo servicio de aplicaciones web |
| `sistemas-de-gestion` | **REFACTOR** | `/es/services/custom-systems/` | — |
| `apis-integraciones` | **REFACTOR** | `/es/services/apis-integrations/` | — |
| `ia-automatizacion` | **REFACTOR** | `/es/services/automation/` | — |
| `/trabajo/` | **REFACTOR** | `/es/projects/` | Nuevas categorías y campo "contribución real" |
| 8 casos de `/trabajo/*` | **REFACTOR** | `/es/projects/[slug]/` | Se conservan; se añaden contexto, contribución y estado verificable |
| `/trabajo/laboratorio-seguridad/` | **MERGE** | `/es/open-source/` | Sus 3 herramientas pasan a ser fichas del catálogo |
| `/productos/` | **DEPRECATE** | `/es/projects/` | "Productos" implica una empresa con línea comercial |
| `/productos/sentinel/` | **REWRITE** | `/es/labs/blue-sentinel/` o `/es/projects/blue-sentinel/` | Es una herramienta privada; la "hoja de ruta de producto" sobrepromete (D6) |
| `/tecnologia/` | **MERGE** | `/es/engineering/` | Sus métricas reales (94 políticas RLS, 4 jobs de CI, 24 ADR) son el mejor argumento de ingeniería |
| `/nosotros/` | **REWRITE** | `/es/about/` | De "empresa" a perfil personal |
| `/contacto/` | **REFACTOR** | `/es/contact/` | Mensajes de error por idioma; tipos de consulta (seguridad, desarrollo, colaboración) |
| `/privacidad/` | **KEEP** (ajustes) | `/es/privacy/` | Actualizar según la decisión de analítica (D8) |
| `/blog/` | **MERGE** | `/es/research/` | La investigación sustituye al blog |
| 3 artículos de seguridad | **KEEP** (mover) | `/es/research/[slug]/` | Contenido real con valor SEO |
| Artículo "elegir empresa de software" | **REFACTOR** | `/es/research/[slug]/` o sección de Engineering | Hoy habla de "empresa"; hay que reescribirlo con voz personal |
| `/desarrollo-de-software-manta/` | **MERGE** | `/es/engineering/` (sección "Manta y Ecuador") | Conserva la señal local sin una página delgada (D10) |
| `404.html` | **KEEP** | — | Ajustar textos y enlaces |
| 14 URLs `.html` antiguas | **REFACTOR** | Directo a la URL final | Evitar cadenas de redirección |

Secciones nuevas sin equivalente: **Cybersecurity** (hub), **Open Source** (catálogo + fichas), **Labs**, **Engineering** (hub).

---

## 7. Qué funciona y qué conservar

- **Generador sin dependencias, CSP estricta y validador.** No hay motivo técnico para migrar a un framework; el validador es un activo que garantiza las reglas de SEO y seguridad en cada build.
- **Pruebas Playwright y axe**, y la disciplina de no inventar (estados explícitos y campo de evidencia en cada caso).
- **Fuentes autoalojadas** (Archivo + JetBrains Mono) y la idea de "documento técnico" del sistema visual.
- **Capturas reales** de BRISEL, PREZ, ADULAM, CRM, BARBUS, CostFlow, PsicoQuiz y del propio sitio.
- **Contenido de calidad:** casos con arquitectura y stack verificados, métricas de ingeniería reales, 3 artículos de seguridad, FAQ por servicio.
- **IndexNow, sitemap con `hreflang`, `llms.txt`.**

## 8. Qué mejorar, reescribir o eliminar

| Tipo | Elementos |
|---|---|
| Mejorar | Servicios (alcance, metodología, limitaciones, requisitos); casos (contribución real, estado verificable); contacto (tipos de consulta y errores por idioma); variedad de componentes |
| Reescribir | Portada, About, Sentinel, todos los textos con voz de empresa, artículo "elegir empresa" |
| Eliminar | "CEO & Founder", "Empresa", "nuestro equipo", `ProfessionalService` como organización, página Productos, página Soluciones, "Finance" como producto, "IBM" y "Google" sin nombre de curso |
| Falta | Hub de Cybersecurity, catálogo Open Source con búsqueda y filtros, fichas de herramienta, Labs, hub de Engineering, `Person` como entidad principal, `SoftwareApplication` para herramientas, licencias en los repositorios, revisión del inglés |

---

## 9. Problemas por área

### Enlaces rotos
Ninguno dentro del sitio (lo comprueba el validador en cada build). Enlaces externos a repositorios públicos verificados hoy.

### Accesibilidad
Sin incidencias de axe en la última medición. A vigilar en el rediseño: contraste de textos secundarios sobre fondo oscuro (`#9CA3AF` sobre `#0B1020` da ≈ 7,4:1, suficiente; sobre `#111827`, ≈ 6,9:1), foco visible sobre fondo oscuro, filtros del catálogo con `aria-pressed` y anuncio de resultados.

### Rendimiento
Sin problemas: HTML estático, una hoja de CSS, ~250 líneas de JS, imágenes WebP, fuentes `woff2` precargadas. El único script de terceros es Google Analytics (solo con consentimiento). El catálogo con búsqueda debe resolverse con HTML ya generado y JS pequeño, sin bibliotecas.

### Seguridad

| Riesgo | Detalle | Severidad |
|---|---|---|
| CSP del borde distinta a la del `<meta>` | Dos políticas en paralelo: el navegador aplica ambas y gana la más restrictiva, así que cualquier recurso nuevo debe añadirse en los dos sitios | Media (operativa) |
| Despliegue automático en `main` | Cualquier merge publica. Se cumple "no desplegar sin aprobación" solo si el dueño es quien aprueba el merge | Media (proceso) |
| `codegurex-finance` público | Sin secretos en el contenido actual; historial no auditado. Es una app interna: conviene decidir si debe seguir pública | Baja–media |
| Herramientas ofensivas (escáner de puertos) | El README ya exige autorización escrita. El sitio debe repetir ese aviso en la ficha | Baja |
| Formulario | Sin backend, no hay CSRF ni almacenamiento. Si se añade un backend (D7), entran CSRF, limitación de envíos y Turnstile | — |
| Datos personales | El sitio publica teléfono y WhatsApp a propósito; el correo personal **no** aparece en el sitio y no debe aparecer | Informativo |

### SEO

| Problema | Impacto |
|---|---|
| Cambio a `/es/` sin 301 reales | Riesgo de perder lo poco que ya está indexado si se usa `meta refresh` en vez de 301 |
| robots.txt de Cloudflare sigue bloqueando rastreadores de IA | Menos visibilidad en asistentes de IA (no afecta a Google Search) |
| Datos estructurados de organización | La directiva prohíbe sugerir una empresa: hay que cambiar a `Person` + `WebSite` |
| Cambio de enfoque (de "desarrollo de software" a "ciberseguridad") | Los títulos actuales apuntan a búsquedas de desarrollo; la nueva estrategia apunta a búsquedas de seguridad, más competidas y con menos evidencia que mostrar |

---

## 10. Riesgos técnicos (resumen)

1. **Redirecciones:** GitHub Pages no emite 301. Pasar a `/es/` y a slugs en inglés cambia ~35 URLs en español y ~25 en inglés. Hace falta Cloudflare (reglas) o mover el alojamiento a Cloudflare Pages o Workers, que admiten `_redirects` (D2).
2. **Catálogo sin metadatos verificables:** sin licencias ni releases, el catálogo mostraría casillas vacías. Depende de acciones del dueño en GitHub (D3).
3. **Credibilidad de la especialidad:** presentar la seguridad como especialidad principal con poca evidencia comercial exige un tono preciso ("investigo y construyo herramientas", "evaluaciones con alcance limitado") para no sobreprometer (D4).
4. **Calidad del inglés** sin revisión humana nativa (D9).
5. **Doble CSP** que hay que mantener sincronizada.
6. **Integración con la API de GitHub en el build:** si se automatiza, hay que validar datos externos, fallar de forma controlada y no exponer el token (solo `GITHUB_TOKEN` de Actions, nunca en el HTML).

## 11. Orden de implementación recomendado

Detallado en [`CODEGUREX_2_MIGRATION_PLAN.md`](CODEGUREX_2_MIGRATION_PLAN.md). En resumen:

1. Acciones del dueño en GitHub: licencias, renombrar repos y, si procede, la primera release.
2. Sistema visual y componentes (Fase 2), con prototipo de portada para aprobar.
3. Nueva arquitectura de rutas y redirecciones preparada, sin publicar.
4. Contenido por secciones: Cybersecurity y servicios → Open Source → Projects, Research y Labs → Engineering, About y Contact.
5. Validación bilingüe, SEO, accesibilidad, seguridad y rendimiento.
6. Publicación en un solo paso, con 301 activas, aprobada por el dueño.
