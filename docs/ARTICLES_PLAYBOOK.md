# Artículos: guía editorial y de publicación

Esta guía la sigue la tarea programada que publica un artículo cada **martes y jueves**. También sirve para quien escriba un artículo a mano.

## Objetivo

Atraer programadores y clientes potenciales desde buscadores con guías prácticas que resuelvan un problema concreto de nuestro nicho:

- Next.js, React y TypeScript.
- Supabase, PostgreSQL y Row Level Security.
- Seguridad de aplicaciones y APIs (OWASP).
- Seguridad de aplicaciones con IA o LLM.
- DevOps y CI/CD: GitHub Actions, Cloudflare, Vercel.

No escribimos temas genéricos con mucha competencia ("qué es JavaScript"). Buscamos intenciones de búsqueda largas y específicas: "cómo proteger Server Actions en Next.js", "políticas de Supabase Storage por usuario".

## Elegir el tema

1. **Actualidad (prioridad si existe).** Revisa las novedades de los últimos 7 días en fuentes oficiales:
   - GitHub Security Advisories de `next`, `react`, `@supabase/*` y otros paquetes del stack.
   - Blog y releases de Next.js, changelog de Supabase, OWASP y la NVD.

   Escribe un artículo de actualidad solo si la novedad cumple las tres condiciones:
   - afecta a nuestro stack;
   - tiene un impacto práctico claro (una vulnerabilidad que exige actualizar, un cambio que rompe código, una función nueva importante);
   - se puede verificar en la fuente oficial.

   Formato: qué pasó, a quién afecta, cómo comprobar si te afecta y cómo corregirlo.
2. **Si no hay actualidad**, toma el primer tema sin marcar de `docs/ARTICLES_BACKLOG.md`.
3. No repitas un tema que ya exista en `src/content/articles.mjs`. Cuando quede poco en la lista, añade temas nuevos del mismo nicho al final.

## Reglas de contenido (obligatorias)

- **Nada inventado.** Ni estadísticas, ni clientes, ni resultados, ni precios, ni citas, ni versiones o números de CVE. Todo dato verificable debe venir de la documentación oficial y aparecer en el bloque `sources`.
- **Código probado.** Todo fragmento de código se ejecuta o compila antes de publicarlo: TypeScript con `tsc`, SQL contra un PostgreSQL local cuando sea posible. Si algo no se puede probar, no se incluye.
- **Seguridad ofensiva solo defensiva.** Explica cómo detectar y corregir. Nada de exploits listos para usar contra terceros. Recuerda que solo se prueban sistemas propios o con autorización por escrito.
- **Voz:** primera persona del singular, la de José. Puede mencionar proyectos reales (PREZ, BARBUS, CRM, CostFlow) solo si es cierto lo que se dice de ellos. Nunca "nuestro equipo" ni "nuestra empresa".
- **Tono profesional y directo.** Evita las frases de relleno típicas de la IA:
  - "en el mundo actual", "en la era digital", "sin lugar a dudas";
  - "es crucial", "juega un papel fundamental", "adentrémonos", "en conclusión".
- **Sin datos personales.** Nada de ubicación física, teléfonos ni el correo privado. El correo público es el de `SITE.email`.

## Formato SEO

Cada artículo es un objeto en `ARTICLES` (`src/content/articles.mjs`), bilingüe con `L(es, en)`. El inglés no es una traducción literal: usa los términos que busca un programador angloparlante.

| Campo | Regla |
|---|---|
| `id` | kebab-case en inglés, único |
| `slug` | ES y EN, kebab-case, con la palabra clave principal, sin fechas |
| `title` | 30–60 caracteres con la palabra clave al principio. Si tiene ≤47, se le añade " \| CodeGurex" |
| `h1` | Más largo y descriptivo que `title`; incluye la palabra clave |
| `description` | 110–165 caracteres: qué aprende el lector y con qué tecnología |
| `published` / `updated` | `YYYY-MM-DD`, la fecha del día de publicación |
| `topic` | Reutiliza uno existente si encaja (`Ciberseguridad`, `SaaS y bases de datos`, `Desarrollo de software`…) |
| `related` | 2–4 referencias: `["service", id]`, `["project", id]`, `["tool", slug]`, `["research", id]` |
| `body` | Bloques: `p`, `h2`, `ul`, `ol`, `code`, `note`, `sources` (el último) |

**Estructura del cuerpo:**

1. Introducción de 1–2 párrafos con el problema y a quién afecta.
2. Entre 4 y 7 secciones `h2`. Con 3 o más se genera solo el índice "En este artículo". Los encabezados son frases que la gente busca ("Cómo probar las políticas", no "Pruebas").
3. Al menos un bloque `code` con un ejemplo completo y probado.
4. Una sección de errores comunes o de checklist.
5. Un cierre práctico (qué hacer ahora). No usar "Conclusión" como título.
6. El bloque `sources` con 2–5 enlaces a documentación oficial.

**Límites que comprueba `validate.mjs`:**

- Párrafos de **60 palabras como máximo**.
- Títulos y descripciones únicos en toda la web.
- Ningún `h2` repetido en la misma página.

**Extensión:** 900–1.600 palabras por idioma.

**Enlazado interno:** `related` debe apuntar al servicio de CodeGurex que resuelve el problema del artículo. Cuando un artículo nuevo trate el mismo tema que uno anterior, añade el nuevo en el `related` del anterior.

## Procedimiento de publicación

1. Parte de `main` actualizado y crea una rama `claude/article-YYYY-MM-DD`.
2. Escribe el artículo y actualiza `docs/ARTICLES_BACKLOG.md` (marca el tema con la fecha).
3. Comprueba que todo pasa:
   ```bash
   node build.mjs && node validate.mjs
   ```
   ```bash
   NODE_PATH=/opt/node-tools/node_modules node scripts/qa.mjs
   ```
4. Haz commit y push de la rama, abre un PR contra `main` y fusiónalo con squash.

   El dueño autorizó la publicación automática **solo si el build, el validador y el QA pasan**. Si algo falla y no se puede corregir, deja el PR abierto sin fusionar y avisa al dueño.
5. Espera a que termine el workflow "Deploy CodeGurex website" y comprueba que la URL del artículo, en español y en inglés, devuelve 200 en `https://codegurex.com`.
6. Informa al dueño: título, URLs y palabra clave principal.
