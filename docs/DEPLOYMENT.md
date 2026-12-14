# CodeGurex.com — Despliegue

## Arquitectura

```
src/content/*.mjs   contenido ES/EN (servicios, casos, rutas, textos)
src/templates/*.mjs plantillas (base, home, security, opensource, projects, research, about, contact, refs)
src/assets/         CSS, JS, fuentes, imágenes, OG
build.mjs           genera dist/  (sin dependencias)
validate.mjs        valida dist/
scripts/qa.mjs      QA en navegador (Playwright)
scripts/og.mjs      regenera las imágenes Open Graph
```

## Flujo

1. Push a `main` → GitHub Actions (`.github/workflows/pages.yml`): `node build.mjs` → `node validate.mjs` → publica `dist/` en GitHub Pages.
2. Si la validación falla, **no se despliega**.
3. Las ramas de trabajo (como `claude/*`) no despliegan.

## Antes de fusionar a `main`

- [ ] Revisar el sitio en local: `node build.mjs && npx http-server dist` (o cualquier servidor estático).
- [ ] Revisar las acciones del propietario en `docs/CODEGUREX_2_MIGRATION_PLAN.md §6`.
- [ ] Confirmar que Cloudflare aplica las cabeceras de `dist/_headers`.

## Rollback

El sitio anterior queda íntegro en el historial:

- Último commit del sitio 1.x en `main`: **`80cbb2e`** (antes de CodeGurex 2.0).
- Reversión rápida: `git revert <commit de fusión>` en `main` y push; Actions vuelve a publicar la versión anterior.
- Alternativa: ejecutar el workflow manualmente (`workflow_dispatch`) desde un branch creado en `80cbb2e`.

## URLs anteriores

La raíz `/` no es una redirección del mapa: `rootPage()` carga `/assets/root.js`, que envía a `/es/` los navegadores en español y a `/en/` (el `x-default`) al resto; sin JavaScript, un `meta refresh` dentro de `<noscript>` lleva a `/en/`.

Todas las demás URLs anteriores (`/servicios/*`, `/trabajo/*`, `/trabajo/*`, `/blog/*`, `/en/work/*`, las 14 `.html` del primer sitio, etc.) están en `LEGACY_MAP` (`src/content/site.mjs`). El build genera para cada una:

- una página con `canonical` y `meta refresh` hacia la URL nueva (GitHub Pages no puede emitir 301);
- una línea en `dist/_redirects`;
- una fila en `docs/cloudflare-redirects.csv`, para importar en **Cloudflare → Reglas → Bulk Redirects** y obtener 301 reales en el borde.

El build falla si una URL antigua coincide con una página real o apunta a una página que no existe.

## Añadir contenido

- **Nuevo proyecto:** añadir un objeto a `WORK` en `src/content/work.mjs` (ambos idiomas), su slug y categoría en `PROJECT_META`, su título en `WORK_SEO` (`src/content/seo.mjs`) y sus capturas en `src/assets/img/work/<id>-900.webp` y `-1600.webp`.
- **Nueva herramienta:** ver README.
- **Nuevo servicio:** añadir a `SERVICES` en `src/content/services.mjs`.
- El sitemap, la navegación del pie, los filtros y el hreflang se generan solos.
