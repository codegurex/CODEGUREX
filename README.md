<div align="center">

# CodeGurex

### Cybersecurity. Engineering. Open Source.

**Desarrollo tecnología. Investigo seguridad. Construyo herramientas.**

[codegurex.com](https://codegurex.com/) · [gurex-gurex@outlook.com](mailto:gurex-gurex@outlook.com)

</div>

---

CodeGurex es la práctica técnica independiente y el laboratorio de código abierto de **José Alejandro Gutiérrez Guerrero**, con trabajo 100 % remoto. No es una agencia ni una empresa con equipo.

| Orden | Área | Qué incluye |
|---|---|---|
| 1 | **Ciberseguridad** (especialización principal) | Revisiones autorizadas de aplicaciones web, APIs, infraestructura web y funciones con IA |
| 2 | **Open Source y laboratorio** | Herramientas propias publicadas en GitHub y experimentos defensivos |
| 3 | **Ingeniería de software** (servicio comercial) | Sitios web, aplicaciones y SaaS, sistemas a medida, APIs e integraciones, automatización |

## Este repositorio

Sitio bilingüe (`/es/` y `/en/`) generado como HTML estático, sin dependencias de ejecución.

```bash
node build.mjs        # genera dist/ (+ redirecciones y docs/cloudflare-redirects.csv)
node validate.mjs     # SEO, hreflang, enlaces, CSP, identidad, secretos, accesibilidad básica
NODE_PATH=/ruta/a/node_modules node scripts/qa.mjs   # QA en navegador (Playwright)
node scripts/og.mjs   # regenera las imágenes Open Graph (Playwright)
```

### Dónde está cada cosa

| Ruta | Contenido |
|---|---|
| `src/content/site.mjs` | Datos globales, rutas, navegación, estados y mapa de URLs antiguas (`LEGACY_MAP`) |
| `src/content/services.mjs` | 9 servicios con problema, alcance, método, entregables, limitaciones y requisitos |
| `src/content/opensource.mjs` | Catálogo open source (verificado contra GitHub; valores desconocidos = `null`) |
| `src/content/work.mjs` | Proyectos con estado, evidencia y capturas |
| `src/content/articles.mjs` | Artículos de investigación |
| `src/content/labs.mjs` | Experimentos privados y lo que estoy estudiando |
| `src/content/engineering.mjs` | Métricas y tecnología contadas en los repositorios |
| `src/content/seo.mjs` | Títulos y descripciones |
| `src/templates/*.mjs` | Plantillas (funciones que devuelven HTML) |
| `src/assets/` | CSS, JS (mejora progresiva), fuentes, imágenes |

### Añadir una herramienta open source

1. Publica el repositorio en `github.com/gurexdev` (idealmente con `LICENSE` y un GitHub Release).
2. Añade una entrada a `TOOLS` en `src/content/opensource.mjs`. Deja `version`, `release` y `license` en `null` hasta que existan en GitHub.
3. `node build.mjs && node validate.mjs`.

## Documentación

| Documento | Contenido |
|---|---|
| [docs/CODEGUREX_2_AUDIT.md](docs/CODEGUREX_2_AUDIT.md) | Auditoría previa a CodeGurex 2.0 |
| [docs/CODEGUREX_2_ARCHITECTURE.md](docs/CODEGUREX_2_ARCHITECTURE.md) | Arquitectura de información, modelo de contenido y sistema visual |
| [docs/CODEGUREX_2_MIGRATION_PLAN.md](docs/CODEGUREX_2_MIGRATION_PLAN.md) | Decisiones, mapa de URLs, riesgos, rollback y acciones del propietario |
| [docs/cloudflare-redirects.csv](docs/cloudflare-redirects.csv) | Redirecciones 301 para Cloudflare Bulk Redirects (generado) |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Despliegue y rollback |
| [docs/SECURITY.md](docs/SECURITY.md) | Seguridad del sitio |

## Principio editorial

Todo lo publicado es verificable. Cada proyecto y herramienta indica su estado y la evidencia que lo respalda. No se publican clientes, métricas, certificaciones, versiones, licencias ni capacidades que no se puedan demostrar. Los servicios de seguridad requieren autorización escrita del propietario del sistema.
