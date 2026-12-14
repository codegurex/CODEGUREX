# CodeGurex 2.0 — Plan de migración

- **Fecha:** 2026-12-14
- **Documentos base:** [`CODEGUREX_2_AUDIT.md`](CODEGUREX_2_AUDIT.md) · [`CODEGUREX_2_ARCHITECTURE.md`](CODEGUREX_2_ARCHITECTURE.md)

---

## 1. Decisiones

El dueño delegó las decisiones de esta fase ("tienes todo el control y permisos"). Se aplicó la opción recomendada en cada caso. Todas se pueden cambiar antes del merge.

| # | Decisión | Opción aplicada | Alternativa |
|---|---|---|---|
| D1 | Voz | Primera persona del singular | Mantener "nosotros" |
| D2 | URLs | `/es/` y `/en/` con *slugs* en inglés, como pide la directiva. Las URLs antiguas siguen respondiendo con páginas de redirección (`meta refresh` + `canonical`) y el CSV para crear 301 en Cloudflare queda listo | Mantener el español en la raíz y evitar la migración |
| D3 | Licencias y versiones | El catálogo muestra "Sin licencia declarada" y "Sin versión publicada". **No se eligió una licencia por el dueño**: es una decisión legal suya | El dueño añade `LICENSE` (recomendado: MIT) y publica la v0.1.0 en cada repositorio; el sitio se actualiza cambiando dos campos |
| D4 | Servicios de seguridad | Los 4 que pide la directiva, con **alcance acotado y limitaciones explícitas**. Ninguno se presenta como un pentest certificado | Retirar "seguridad de aplicaciones con IA" hasta tener un caso |
| D5 | Paleta | Tema oscuro con los tokens de la directiva; se conservan Archivo, JetBrains Mono y el símbolo hexagonal | Tema claro actual |
| D6 | Sentinel | Pasa a Labs como "Blue Sentinel": herramienta privada sin la hoja de ruta de producto | Ficha en Projects |
| D7 | Formulario | Sin backend (WhatsApp / `mailto`) | Worker de Cloudflare + Turnstile + servicio de correo |
| D8 | Analítica | GA4 solo con consentimiento (sin cambios) | Cambiar a Cloudflare Web Analytics y quitar GA4 |
| D9 | Inglés | Redactado con cuidado y **marcado para revisión humana** | — |
| D10 | Página de Manta | Se integra en Engineering (sección "Manta y Ecuador") con redirección | Mantenerla como página propia |
| D11 | Repos excluidos | Siguen fuera: MediDocs demo, setdj, codegurex-path, DeLight, tahor-clean | — |
| D12 | Despliegue | **PR sin merge.** El dueño aprueba el merge, que es lo que publica | Merge automático |

---

## 2. Mapa de URLs (301)

Las URLs antiguas apuntan **directamente** a la final, sin cadenas. Este mapa es la fuente de `docs/cloudflare-redirects.csv` y de `dist/_redirects`, que el build genera a partir de `LEGACY_MAP` en `src/content/site.mjs`.

| Antigua (ES) | Nueva |
|---|---|
| `/` | `/es/` |
| `/soluciones/`, `/servicios/` | `/es/services/` |
| `/servicios/seguridad-aplicaciones/` | `/es/services/application-security/` |
| `/servicios/seguridad-apis/` | `/es/services/api-security/` |
| `/servicios/seguridad-nube/` | `/es/services/infrastructure-security/` |
| `/servicios/seguridad-ia/` | `/es/services/ai-application-security/` |
| `/servicios/desarrollo-web/` | `/es/services/websites/` |
| `/servicios/aplicaciones-web/`, `/servicios/saas/` | `/es/services/web-applications/` |
| `/servicios/sistemas-de-gestion/` | `/es/services/custom-systems/` |
| `/servicios/apis-integraciones/` | `/es/services/apis-integrations/` |
| `/servicios/ia-automatizacion/` | `/es/services/automation/` |
| `/trabajo/` | `/es/projects/` |
| `/trabajo/{caso}/` | `/es/projects/{slug}/` |
| `/trabajo/laboratorio-seguridad/` | `/es/open-source/` |
| `/productos/` | `/es/projects/` |
| `/productos/sentinel/` | `/es/labs/` |
| `/tecnologia/`, `/desarrollo-de-software-manta/` | `/es/engineering/` |
| `/nosotros/` | `/es/about/` |
| `/contacto/` | `/es/contact/` |
| `/privacidad/` | `/es/privacy/` |
| `/blog/` | `/es/research/` |
| `/blog/{slug}/` | `/es/research/{slug}/` |
| 14 `*.html` antiguos | Su URL final |

En inglés: `/en/solutions/` → `/en/services/`, `/en/work/*` → `/en/projects/*`, `/en/products/` → `/en/projects/`, `/en/products/sentinel/` → `/en/labs/`, `/en/technology/` y `/en/software-development-ecuador/` → `/en/engineering/`, `/en/blog/*` → `/en/research/*`, y los servicios renombrados (`ai-security`, `cloud-security`, `web-development`, `saas-development`, `business-systems`, `ai-automation`).

**Cómo se activan las 301:** en Cloudflare, *Rules → Redirect Rules → Bulk Redirects*, se importa `docs/cloudflare-redirects.csv`. Hasta entonces las páginas de redirección mantienen todo funcionando y el `canonical` indica a Google la URL nueva.

---

## 3. Fases

| Fase | Contenido | Archivos | Estado |
|---|---|---|---|
| 1 | Auditoría | `docs/CODEGUREX_2_*.md` | ✔ |
| 2 | Sistema visual y arquitectura | `site.css`, `base.mjs`, `site.mjs` | ✔ |
| 3 | Portada y navegación | `home.mjs`, `base.mjs` | ✔ |
| 4 | Ciberseguridad y servicios | `services.mjs` (contenido y plantilla) | ✔ |
| 5 | Catálogo Open Source | `opensource.mjs` (contenido y plantilla), `site.js` | ✔ |
| 6 | Projects, Research y Labs | `work.mjs`, `articles.mjs`, `labs.mjs` y sus plantillas | ✔ |
| 7 | Engineering, About y Contact | `company.mjs`, `contact.mjs` | ✔ |
| 8 | Validación ES/EN | `validate.mjs` | ✔ |
| 9 | SEO, accesibilidad, seguridad y rendimiento | `validate.mjs`, `qa.mjs`, Lighthouse, axe | ✔ |
| 10 | QA final y PR | `README.md`, `docs/*` | ✔ |

Después de cada fase: build, validación y QA. El resultado de cada una queda en la descripción del PR.

---

## 4. Riesgos y mitigación

| Riesgo | Mitigación |
|---|---|
| Pérdida de posiciones por el cambio de URLs | Páginas de redirección con `canonical` desde el primer día; 301 reales con el CSV; IndexNow notifica las URLs nuevas; sitemap solo con URLs nuevas |
| Catálogo con poco contenido | Sin categorías vacías; estados y limitaciones honestos; acción del dueño (licencias y releases) documentada |
| Especialidad de seguridad con poca evidencia comercial | Servicios acotados, limitaciones visibles, cada servicio enlaza a su evidencia real |
| Inglés no revisado | Marcado en este plan y en el PR |
| Despliegue accidental | No se hace merge; el dueño lo aprueba |

## 5. Reversión

Si algo falla tras el merge: revertir el commit del merge en `main` (GitHub → *Revert*) y el workflow vuelve a publicar la versión anterior en unos dos minutos. Las reglas de Cloudflare son independientes y se pueden desactivar.

## 6. Revisión de diseño y alcance internacional (diciembre de 2026)

Pedido del dueño tras ver el primer diseño 2.0: menos texto, nada de azul, un diseño minimalista y propio, ninguna mención a Manta o Ecuador y mejor SEO para otros países.

| Cambio | Detalle |
|---|---|
| Sistema visual | Blanco y azul de marca `#2350F5` (ver `CODEGUREX_2_ARCHITECTURE.md` §5). OG, favicon, `mark.svg`, manifiesto y la captura de codegurex.com regenerados |
| Menos texto | Portada: titular, una línea, dos botones, trabajo seleccionado con capturas, servicios como lista de nombres, herramientas, tres artículos. Servicios: alcance, entregables, limitaciones y requisitos en una sola rejilla; método solo con nombres. Proyectos: funciones, stack y capturas a la vista; contexto, arquitectura, resultados y evidencia dentro de un `<details>` (sigue indexable). Ingeniería sin pipeline ni sección local |
| Sin ubicación | Textos, `Person.address`, `areaServed` (ahora `Worldwide`), `og:locale` (`es_LA`), privacidad, contacto, `llms.txt`, OG. El número de WhatsApp ya no se muestra. AlertManta salió del índice. Capturas: ADULAM usa solo la de consejos; en PREZ y BRISEL se tapó la línea con la ubicación. `validate.mjs` falla si vuelve a aparecer |
| SEO internacional | Títulos y descripciones con las búsquedas reales ("Web Application Security Testing", "API Security Testing", "Custom Software Development"…), `SERVICE_SEO` por servicio, raíz `/` con detección de idioma y `x-default` en inglés |

## 7. Acciones del dueño

1. Aprobar el PR (= publicar).
2. Cloudflare: importar `docs/cloudflare-redirects.csv` en Bulk Redirects y desactivar el robots.txt gestionado (*AI Crawl Control*).
3. GitHub: añadir `LICENSE` a `Gestor-Contrase-as`, `Detector-Phishing` y `Esc-ner-Puertos`; renombrarlos (por ejemplo `password-manager-cli`, `phishing-detector`, `port-scanner`) y publicar una release `v0.1.0`. Después, actualizar `src/content/opensource.mjs`.
4. Pedir a una persona con inglés fluido que revise las páginas en `/en/`.
5. ~~Unificar el enlace de LinkedIn~~ Hecho: el sitio usa `https://www.linkedin.com/in/gurexdev/`.
6. "IBM" y "Google" se retiraron de la lista de formación por ser vagos; si hay cursos concretos, añadirlos en `src/content/labs.mjs` (`LEARNING`).
7. Si se renombran los repositorios, actualizar `repoName` en `src/content/opensource.mjs` (GitHub redirige los nombres antiguos, pero conviene enlazar el nuevo).
