import { L } from "./site.mjs";

// Engineering evidence. Every figure was counted from the repositories (2026-11-17).
export const METRICS = [
  ["94", L("políticas Row Level Security en PostgreSQL", "Row Level Security policies in PostgreSQL"), "PREZ"],
  ["37", L("funciones de base de datos con privilegios endurecidos", "database functions with hardened privileges"), "PREZ"],
  ["4", L("trabajos de CI que validan cada cambio antes de fusionarlo", "CI jobs that validate every change before merge"), "PREZ"],
  ["24", L("decisiones de arquitectura documentadas (ADR)", "documented architecture decisions (ADRs)"), "PREZ"],
  ["100", L("en las cuatro categorías de Lighthouse móvil", "across all four mobile Lighthouse categories"), "BRISEL"],
  ["0", L("problemas de accesibilidad WCAG 2 AA (axe) en producción", "WCAG 2 AA accessibility issues (axe) in production"), "BRISEL · ADULAM · CodeGurex"],
];

export const PIPELINE = [
  [L("Calidad", "Quality"), [L("Formato (Prettier)", "Formatting (Prettier)"), L("ESLint, cero avisos", "ESLint, zero warnings"), L("TypeScript estricto", "Strict TypeScript"), "Vitest", "pnpm audit"]],
  [L("Base de datos", "Database"), [L("Migraciones desde cero", "Migrations from scratch"), L("pgTAP: RLS y privilegios", "pgTAP: RLS and privileges"), L("Supabase advisors (falla con un aviso)", "Supabase advisors (fail on warning)")]],
  [L("Extremo a extremo", "End to end"), [L("Build de producción", "Production build"), L("Playwright en móvil, tablet y escritorio", "Playwright on mobile, tablet and desktop"), L("axe-core", "axe-core")]],
  [L("Identidad", "Identity"), [L("Supabase local con Auth y correo", "Local Supabase with Auth and email"), L("Registro, recuperación y MFA TOTP", "Sign-up, recovery and TOTP MFA"), L("Matriz Node.js / workerd", "Node.js / workerd matrix")]],
];

export const TECH = [
  {
    code: "T1",
    name: L("Arquitectura de aplicaciones", "Application architecture"),
    why: L(
      "Elijo la arquitectura según el problema: renderizado en servidor para productos con datos privados, sitios estáticos para contenido y JavaScript mínimo cuando la velocidad en el celular decide la venta.",
      "I choose the architecture for the problem: server rendering for products with private data, static sites for content, and minimal JavaScript when phone speed decides the sale.",
    ),
    rows: [
      ["Next.js 16 · React 19", L("App Router con React Server Components y Server Actions; Cache Components y Partial Prefetching en PREZ", "App Router with React Server Components and Server Actions; Cache Components and Partial Prefetching in PREZ"), "PREZ · Finance"],
      [L("Monolito modular", "Modular monolith"), L("10 dominios de negocio (entrenamiento, nutrición, consultas, administración…) en un solo despliegue, sin microservicios innecesarios", "10 business domains (training, nutrition, consultations, admin…) in one deployment, without needless microservices"), "PREZ"],
      ["Astro", L("Sitios de contenido que funcionan completos sin JavaScript, con imágenes optimizadas en el build", "Content sites that work fully without JavaScript, with build-time image optimization"), "ADULAM"],
      ["Preact · Vite", L("Aplicaciones con estado complejo en ≈11 KB de JavaScript comprimido", "Apps with complex state in ≈11 KB of compressed JavaScript"), "BRISEL"],
      ["History API", L("Capas de interfaz sincronizadas con el botón atrás y enlaces compartibles por ficha", "UI layers synced with the back button and shareable per-item links"), "BRISEL"],
      ["PWA · Service Workers", L("Aplicaciones instalables desde el navegador; con página sin conexión en PREZ", "Browser-installable apps, with an offline page in PREZ"), "PREZ · CRM · Finance"],
      [L("Generador estático propio (Node.js ESM)", "Custom static generator (Node.js ESM)"), L("Sitio bilingüe sin dependencias en ejecución, con validación previa al despliegue", "Bilingual site with zero runtime dependencies and pre-deploy validation"), "CodeGurex.com"],
    ],
  },
  {
    code: "T2",
    name: L("Datos, identidad y multi-tenancy", "Data, identity and multi-tenancy"),
    why: L(
      "La autorización se aplica en la base de datos, no solo en la interfaz. Así un error en una pantalla no se convierte en una fuga de datos entre clientes.",
      "Authorization is enforced in the database, not only in the interface, so a bug on one screen never becomes a data leak between customers.",
    ),
    rows: [
      ["PostgreSQL · PL/pgSQL", L("Modelo relacional, triggers y funciones SECURITY DEFINER con privilegios revocados por defecto", "Relational modelling, triggers and SECURITY DEFINER functions with privileges revoked by default"), "PREZ · Finance"],
      ["Row Level Security", L("Aislamiento por usuario y por organización en cada tabla, verificado con pruebas", "Per-user and per-organization isolation on every table, verified by tests"), "PREZ · BARBUS"],
      ["Supabase Auth · Storage", L("Verificación de correo, recuperación, MFA TOTP obligatorio para el personal y archivos con políticas", "Email verification, recovery, mandatory TOTP MFA for staff and policy-guarded storage"), "PREZ"],
      [L("Migraciones SQL versionadas", "Versioned SQL migrations"), L("La base completa se reconstruye desde cero en cada ejecución de CI", "The whole database is rebuilt from scratch on every CI run"), "PREZ"],
      ["Prisma 7 · driver adapters", L("Acceso tipado a 9 modelos con transacciones y validación de propiedad en cada acción", "Typed access to 9 models with transactions and ownership checks on every action"), "Finance"],
      ["Zod", L("Contratos de datos validados en cada frontera del servidor", "Data contracts validated at every server boundary"), "PREZ"],
    ],
  },
  {
    code: "T3",
    name: L("Calidad y pruebas automatizadas", "Quality and automated testing"),
    why: L(
      "Una fase se cierra con evidencia. Las pruebas corren solas en cada cambio y bloquean la fusión si algo falla.",
      "A phase closes with evidence. Tests run automatically on every change and block the merge when something fails.",
    ),
    rows: [
      [L("TypeScript estricto", "Strict TypeScript"), L("Tipos de punta a punta, con rutas tipadas generadas", "End-to-end types, including generated typed routes"), "PREZ · BRISEL · Finance"],
      ["Playwright", L("E2E en tres tamaños de pantalla, incluidos registro, recuperación y MFA con códigos TOTP generados en la prueba", "E2E at three screen sizes, including sign-up, recovery and MFA with TOTP codes generated in the test"), "PREZ"],
      ["pgTAP", L("10 suites de pruebas SQL sobre RLS, privilegios y paneles administrativos", "10 SQL test suites covering RLS, privileges and admin panels"), "PREZ"],
      ["Vitest", L("Pruebas unitarias de esquemas, precios y reglas de negocio", "Unit tests for schemas, pricing and business rules"), "PREZ"],
      ["axe-core · Lighthouse", L("Accesibilidad WCAG 2.2 AA y rendimiento medidos por script, también sin JavaScript", "WCAG 2.2 AA accessibility and performance measured by script, including a no-JavaScript pass"), "ADULAM"],
    ],
  },
  {
    code: "T4",
    name: L("Seguridad aplicada (DevSecOps)", "Applied security (DevSecOps)"),
    why: L(
      "La seguridad empieza en el diseño: modelo las amenazas antes de programar y automatizo los controles para que no dependan de la memoria de nadie.",
      "Security starts at design time: I model threats before writing code and automate controls so they never depend on anyone's memory.",
    ),
    rows: [
      [L("Modelado de amenazas STRIDE", "STRIDE threat modelling"), L("Por activo y flujo, cruzado con OWASP Top 10 y OWASP API Security Top 10", "Per asset and flow, mapped to the OWASP Top 10 and OWASP API Security Top 10"), "PREZ"],
      [L("Cabeceras de seguridad", "Security headers"), L("Content Security Policy, HSTS, COOP, Permissions-Policy y frame-ancestors en cada respuesta", "Content Security Policy, HSTS, COOP, Permissions-Policy and frame-ancestors on every response"), "PREZ · CodeGurex.com"],
      ["gitleaks · pnpm audit", L("Detección de secretos y de dependencias vulnerables en CI", "Secret scanning and vulnerable-dependency checks in CI"), "PREZ"],
      [L("Criptografía aplicada", "Applied cryptography"), L("Cifrado autenticado Fernet y derivación PBKDF2-HMAC-SHA256 con 480.000 iteraciones", "Fernet authenticated encryption and PBKDF2-HMAC-SHA256 key derivation at 480,000 iterations"), L("Open source", "Open source")],
      ["OWASP ASVS · API Top 10 · LLM Top 10", L("Marcos de referencia para evaluar aplicaciones, APIs y sistemas con IA", "Reference frameworks for assessing applications, APIs and AI systems"), L("Servicios de seguridad", "Security services")],
    ],
  },
  {
    code: "T5",
    name: L("Infraestructura, edge y CI/CD", "Infrastructure, edge and CI/CD"),
    why: L(
      "Despliegues reproducibles en el borde de la red, sin servidores que mantener y sin secretos en el repositorio.",
      "Reproducible deployments at the network edge, with no servers to babysit and no secrets in the repository.",
    ),
    rows: [
      ["Cloudflare Workers · OpenNext", L("Next.js ejecutado en el edge; validado contra el runtime workerd en CI", "Next.js running at the edge, validated against the workerd runtime in CI"), "PREZ"],
      [L("Workers con assets embebidos", "Workers with embedded assets"), L("Sitio completo dentro de un Worker, con caché por ETag y cabeceras de seguridad", "An entire site inside a Worker, with ETag caching and security headers"), "BRISEL"],
      ["Cloudflare Pages · Vercel", L("Publicación continua de sitios y productos", "Continuous deployment of sites and products"), "ADULAM · BARBUS · CostFlow"],
      ["GitHub Actions", L("Pipelines con lockfile congelado, servicios efímeros (Supabase en Docker) y despliegue condicionado a la validación", "Pipelines with frozen lockfiles, ephemeral services (Supabase in Docker) and validation-gated deploys"), "PREZ · CodeGurex.com"],
    ],
  },
  {
    code: "T6",
    name: L("Rendimiento y SEO técnico", "Performance and technical SEO"),
    why: L(
      "Un sitio lento pierde clientes antes de que lean la primera línea. Mido Core Web Vitals y optimizo cada recurso en el build.",
      "A slow site loses customers before they read the first line. I measure Core Web Vitals and optimize every asset at build time.",
    ),
    rows: [
      ["Core Web Vitals", L("LCP, INP y CLS medidos con Lighthouse en móvil", "LCP, INP and CLS measured with mobile Lighthouse"), "BRISEL · ADULAM · CodeGurex.com"],
      ["fontTools", L("Instanciado y recorte de fuentes variables a los caracteres del español", "Instancing and subsetting variable fonts down to the characters Spanish needs"), "BRISEL"],
      ["sharp · ffmpeg", L("Imágenes WebP responsivas generadas en el build y video recomprimido de 21 MB a 4,3 MB", "Responsive WebP images generated at build time and video recompressed from 21 MB to 4.3 MB"), "ADULAM"],
      ["JSON-LD · hreflang · llms.txt", L("Datos estructurados (MedicalClinic, Person, Article), sitios bilingües y legibilidad para buscadores con IA", "Structured data (MedicalClinic, Person, Article), bilingual sites and readability for AI search"), "ADULAM · CodeGurex.com"],
    ],
  },
  {
    code: "T7",
    name: L("IA", "AI"),
    why: L(
      "Práctica en crecimiento. Integro modelos desde el servidor, con permisos mínimos, revisión humana y registros, y reviso funciones con IA con los marcos de OWASP. Aún no tengo un caso de IA en producción publicado.",
      "A growing practice. I integrate models server-side with least privilege, human review and logging, and review AI features with OWASP frameworks. I do not yet have a published AI production case.",
    ),
    rows: [
      [L("Integración de modelos", "Model integration"), L("Llamadas desde el servidor; nunca claves en el cliente", "Server-side calls; never keys in the client"), L("Automatización", "Automation")],
      [L("Seguridad de IA", "AI security"), L("Inyección de prompts, RAG, herramientas, agentes y servidores MCP", "Prompt injection, RAG, tools, agents and MCP servers"), L("Seguridad de funciones con IA", "Security of AI features")],
    ],
  },
];

