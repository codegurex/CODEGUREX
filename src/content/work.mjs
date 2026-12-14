import { L } from "./site.mjs";

// Case studies. Only verifiable facts. Each `evidence` entry states its source.
// `basis` explains what kind of evidence backs the case, shown on the page.
export const WORK = [
  {
    id: "prez",
    slug: L("prez", "prez"),
    name: "PREZ",
    kind: L("Plataforma de rendimiento deportivo y salud", "Sports performance and health platform"),
    sector: L("Deporte y salud · Artes marciales y deportes de combate", "Sport & health · Martial arts and combat sports"),
    status: "development",
    year: "2026",
    disciplines: ["engineering", "saas", "security"],
    featured: true,
    summary: L(
      "Entrenamiento, nutrición deportiva, seguimiento del progreso y acceso a profesionales en una sola plataforma, con seguridad diseñada desde la base de datos.",
      "Training, sports nutrition, progress tracking and access to professionals in one platform, with security designed from the database up.",
    ),
    context: L(
      "PREZ nace para atletas de artes marciales y deportes de combate, empezando por el mercado de Manta, Ecuador. La plataforma reúne en un solo lugar lo que hoy está disperso: planes de entrenamiento, nutrición, progreso y consultas con profesionales.",
      "PREZ is built for martial-arts and combat-sports athletes, starting in Manta, Ecuador. It brings together what is usually scattered: training plans, nutrition, progress and consultations with professionals.",
    ),
    challenge: L(
      "La plataforma maneja datos de salud y progreso personal, perfiles de profesionales y, más adelante, pagos recurrentes. Un error de autorización no sería un detalle visual: expondría datos sensibles de otra persona.",
      "The platform handles health and personal-progress data, professional profiles and, later, recurring payments. An authorization mistake would not be a cosmetic bug — it would expose someone else's sensitive data.",
    ),
    solution: L(
      "Un monolito modular sobre Next.js 16 desplegado en Cloudflare Workers, con Supabase como capa de identidad y datos. La autorización vive en el servidor y en la base de datos mediante Row Level Security; nunca solo en la interfaz. Cada fase se cierra únicamente con evidencia: pruebas automatizadas, capturas o verificación documentada.",
      "A modular monolith on Next.js 16 deployed to Cloudflare Workers, with Supabase as the identity and data layer. Authorization lives on the server and in the database through Row Level Security — never in the UI alone. Each phase closes only with evidence: automated tests, screenshots or documented verification.",
    ),
    architecture: [
      [L("Borde", "Edge"), ["Cloudflare DNS / HTTPS", "WAF · rate limiting", "Turnstile"]],
      [L("Aplicación", "Application"), ["Next.js 16 · App Router", "Server Actions", "OpenNext → Workers"]],
      [L("Identidad", "Identity"), ["Supabase Auth", L("Verificación de correo", "Email verification"), "MFA TOTP"]],
      [L("Datos", "Data"), ["Postgres + RLS", L("11 migraciones SQL", "11 SQL migrations"), "Storage"]],
    ],
    features: [
      L("Registro con verificación de correo, recuperación y cierre de sesión", "Sign-up with email verification, recovery and sign-out"),
      L("Onboarding: deporte, objetivo, nivel, disponibilidad y alimentación", "Onboarding: sport, goal, level, availability and diet"),
      L("Área del miembro: entrenamiento, nutrición, progreso y consultas", "Member area: training, nutrition, progress and consultations"),
      L("Panel administrativo con MFA obligatorio para el personal", "Admin panel with mandatory MFA for staff"),
      L("Gestión de profesionales, recetas, entrenamientos y sorteos", "Management of professionals, recipes, workouts and raffles"),
      L("Consentimientos registrados con versión y fecha", "Consents recorded with version and date"),
      L("Aplicación instalable (PWA) con página sin conexión", "Installable app (PWA) with an offline page"),
    ],
    stack: [
      ["Next.js 16 · React 19", L("Server Components y Server Actions; sin API pública innecesaria", "Server Components and Server Actions; no unnecessary public API")],
      ["TypeScript", L("Modo estricto en todo el código", "Strict mode across the codebase")],
      ["Supabase", L("Auth, Postgres, RLS y Storage", "Auth, Postgres, RLS and Storage")],
      ["Zod", L("Validación de toda entrada en el servidor", "Validation of every server input")],
      ["Cloudflare Workers", L("Ejecución en el borde mediante OpenNext", "Edge runtime via OpenNext")],
      ["Vitest · Playwright · axe", L("Pruebas unitarias, E2E, responsive y accesibilidad", "Unit, E2E, responsive and accessibility tests")],
      ["pgTAP", L("Pruebas SQL de aislamiento entre usuarios", "SQL tests for isolation between users")],
      ["GitHub Actions · gitleaks", L("CI con detección de secretos", "CI with secret scanning")],
    ],
    contribution: L(
      "Auditoría inicial, arquitectura, modelo de datos, políticas RLS, autenticación y MFA, interfaz, pruebas, documentación de seguridad y modelo de amenazas.",
      "Initial audit, architecture, data model, RLS policies, authentication and MFA, interface, tests, security documentation and threat model.",
    ),
    results: [
      L("Un usuario no puede leer, insertar, editar ni borrar datos de otro: verificado con pruebas pgTAP.", "A user cannot read, insert, update or delete another user's data — verified with pgTAP tests."),
      L("Las respuestas de login y recuperación no revelan si un correo existe.", "Login and recovery responses do not reveal whether an email exists."),
      L("Sin violaciones serias de accesibilidad (axe) en 412, 768 y 1440 px.", "No serious accessibility violations (axe) at 412, 768 and 1440 px."),
      L("Worker comprimido documentado en 1.173 KiB.", "Compressed Worker documented at 1,173 KiB."),
    ],
    pending: L(
      "Pendiente: pagos recurrentes (fase 3), Turnstile y rate limiting antes de abrir staging.",
      "Pending: recurring payments (phase 3), Turnstile and rate limiting before opening staging.",
    ),
    basis: L("Código fuente revisado y ejecutado en local (repositorio privado)", "Source code reviewed and run locally (private repository)"),
    evidence: [
      [L("Repositorio privado", "Private repository"), L("10 módulos, 11 migraciones, 193 archivos TypeScript", "10 modules, 11 migrations, 193 TypeScript files")],
      [L("Documentación", "Documentation"), L("Arquitectura, seguridad, modelo de amenazas, pruebas, roadmap", "Architecture, security, threat model, testing, roadmap")],
    ],
    spotlight: true,
    images: [
      ["prez-home", L("Portada de PREZ con la vista previa de la app del atleta (versión en desarrollo, datos de ejemplo)", "PREZ homepage with the athlete app preview (in-development build, sample data)")],
      ["prez-plan", L("Sección de membresía de PREZ: plan mensual y precio con código de gimnasio (versión en desarrollo)", "PREZ membership section: monthly plan and gym-code price (in-development build)")],
    ],
  },
  {
    id: "barbus",
    slug: L("barbus", "barbus"),
    name: "BARBUS",
    kind: L("SaaS de gestión para barberías", "Management SaaS for barbershops"),
    sector: L("Servicios · Barberías", "Services · Barbershops"),
    status: "production",
    year: "2026",
    disciplines: ["engineering", "saas"],
    featured: true,
    summary: L(
      "Agenda, ingresos, gastos, inventario, reportes, empleados y cuentas por cobrar para barberías, con datos aislados por negocio.",
      "Scheduling, income, expenses, inventory, reports, staff and receivables for barbershops, with data isolated per business.",
    ),
    context: L(
      "Las barberías pequeñas suelen llevar su operación en cuadernos y chats: no saben con precisión cuánto venden, cuánto gastan ni cuánto ganan al cierre del mes.",
      "Small barbershops usually run on notebooks and chat threads: they rarely know precisely how much they sell, spend or earn at month-end.",
    ),
    challenge: L(
      "Ofrecer un producto por suscripción para muchas barberías a la vez, donde cada una vea únicamente su información, con soporte para varias sucursales y uso desde el teléfono.",
      "Offer a subscription product to many barbershops at once, where each one sees only its own information, with multi-branch support and phone-first use.",
    ),
    solution: L(
      "Una plataforma SaaS con autenticación, roles para dueños y empleados, y aislamiento de datos por barbería. Se instala como aplicación (PWA) y ofrece una demo pública para probarla antes de contratar.",
      "A SaaS platform with authentication, owner and staff roles, and data isolation per barbershop. It installs as an app (PWA) and offers a public demo to try before subscribing.",
    ),
    architecture: [
      [L("Cliente", "Client"), ["PWA", L("Escritorio y móvil", "Desktop and mobile")]],
      [L("Aplicación", "Application"), ["Next.js · React", L("Roles y empleados", "Roles and staff")]],
      [L("Datos", "Data"), ["Supabase Auth", "Postgres", L("Aislamiento por barbería", "Per-shop isolation")]],
    ],
    features: [
      L("Agenda y citas del día", "Scheduling and daily appointments"),
      L("Ingresos, gastos y margen", "Income, expenses and margin"),
      L("Inventario y equipos", "Inventory and equipment"),
      L("Empleados y cuentas por cobrar", "Staff and receivables"),
      L("Reportes", "Reports"),
      L("Multi-sucursal", "Multi-branch"),
    ],
    stack: [
      ["Next.js · React", L("Aplicación y landing comercial", "Application and marketing site")],
      ["Supabase", L("Autenticación y base de datos", "Authentication and database")],
      ["Tailwind CSS", L("Sistema de interfaz", "Interface system")],
      ["PWA", L("Instalación en el teléfono", "Phone installation")],
    ],
    contribution: L("Producto completo: diseño, desarrollo, despliegue y operación.", "Full product: design, development, deployment and operation."),
    results: [
      L("Producto publicado con demo pública y plan por suscripción (USD 20/mes, según su landing).", "Published product with a public demo and a subscription plan (USD 20/month, per its landing page)."),
    ],
    basis: L("Documentación del propietario y captura real; código no revisado en esta auditoría", "Owner documentation and a real screenshot; source code not reviewed in this audit"),
    evidence: [[L("Sitio", "Site"), "barbus.vercel.app"]],
    link: "https://barbus.vercel.app",
    images: [["barbus", L("Página principal de BARBUS con el resumen del panel de ingresos", "BARBUS homepage with the income dashboard summary")]],
  },
  {
    id: "crm",
    slug: L("crm-comercial", "sales-crm"),
    name: L("CRM comercial", "Sales CRM"),
    kind: L("Sistema interno de ventas", "Internal sales system"),
    sector: L("Industria · Fabricante de productos de limpieza", "Manufacturing · Cleaning-products maker"),
    status: "demo",
    year: "2026",
    disciplines: ["engineering", "web"],
    featured: true,
    summary: L(
      "KPIs, metas, proyección de cierre, ranking de vendedores y productos, alertas comerciales e importación de Excel en una aplicación instalable.",
      "KPIs, targets, month-end projection, rep and product rankings, sales alerts and Excel import in an installable app.",
    ),
    context: L(
      "El equipo comercial de un fabricante ecuatoriano de productos de limpieza gestionaba ventas y pedidos en hojas de cálculo, sin una vista común de metas ni de clientes que dejaban de comprar.",
      "The sales team of an Ecuadorian cleaning-products manufacturer managed sales and orders in spreadsheets, with no shared view of targets or of customers who had stopped buying.",
    ),
    challenge: L(
      "Convertir datos comerciales dispersos en decisiones: quién vende, qué cae, a quién llamar y si el mes cerrará por encima de la meta.",
      "Turn scattered sales data into decisions: who is selling, what is declining, whom to call and whether the month will close above target.",
    ),
    solution: L(
      "Un CRM a medida con filtros por fecha, estado, vendedor y producto; tarjetas de KPI con comparación contra el período anterior; proyección a fin de mes; alertas de clientes en riesgo y productos en caída; e importación y exportación de Excel. La demo pública funciona íntegramente en el navegador con datos sintéticos.",
      "A tailored CRM with filters by date, status, rep and product; KPI cards compared with the previous period; month-end projection; alerts for at-risk customers and declining products; and Excel import and export. The public demo runs entirely in the browser with synthetic data.",
    ),
    architecture: [
      [L("Interfaz", "Interface"), ["PWA", L("Filtros y KPIs", "Filters and KPIs")]],
      [L("Lógica", "Logic"), [L("Analítica comercial", "Sales analytics"), L("Importador Excel", "Excel importer")]],
      [L("Datos", "Data"), [L("Supabase (producción)", "Supabase (production)"), L("Datos sintéticos (demo)", "Synthetic data (demo)")]],
    ],
    features: [
      L("Ventas, pedidos, conversión y ticket promedio con variación", "Sales, orders, conversion and average ticket with change"),
      L("Proyección del mes contra la meta", "Month projection against target"),
      L("Alertas de clientes VIP en riesgo y productos en caída", "Alerts for at-risk VIP customers and declining products"),
      L("Ranking de vendedores, productos y clientes", "Rankings of reps, products and customers"),
      L("Importación y exportación de Excel", "Excel import and export"),
    ],
    stack: [
      [L("Arquitectura modular", "Modular architecture"), L("10 módulos (autenticación, analítica, gráficos, importación, detalle) en ~2.750 líneas", "10 modules (auth, analytics, charts, import, detail views) in ~2,750 lines")],
      ["Chart.js · SheetJS", L("Tendencias de 12 meses, sparklines e importación y exportación de Excel en el navegador", "12-month trends, sparklines and in-browser Excel import and export")],
      [L("Gráficos", "Charts"), L("Tendencias de 12 meses y sparklines", "12-month trends and sparklines")],
      ["Supabase", L("Autenticación y datos en la versión de producción", "Authentication and data in the production version")],
      ["PWA", L("Uso desde el móvil del vendedor", "Use from the rep's phone")],
    ],
    contribution: L("Análisis del proceso comercial, diseño y desarrollo completo.", "Sales-process analysis, design and full development."),
    results: [
      L("Demo pública con datos ficticios, sin exponer información del cliente.", "Public demo with fictional data, exposing no client information."),
    ],
    basis: L("Código fuente de la demo revisado", "Demo source code reviewed"),
    evidence: [[L("Código", "Code"), "github.com/gurexdev/CRM-DEMO"]],
    link: "https://github.com/gurexdev/CRM-DEMO",
    images: [["crm", L("Panel del CRM con KPIs, alertas y proyección del mes (datos sintéticos)", "CRM dashboard with KPIs, alerts and month projection (synthetic data)")]],
  },
  {
    id: "brisel",
    slug: L("brisel-catalogo-mayorista", "brisel-wholesale-catalog"),
    name: "BRISEL",
    kind: L("Catálogo mayorista con pedido por WhatsApp", "Wholesale catalog with WhatsApp ordering"),
    sector: L("Moda · Ropa femenina al por mayor · Ecuador", "Fashion · Women's wholesale clothing · Ecuador"),
    status: "published",
    year: "2026",
    disciplines: ["web", "engineering"],
    featured: true,
    spotlight: true,
    summary: L(
      "Catálogo web mayorista de ropa femenina: precio por docena automático, pedido por color y talla, y el pedido completo enviado ordenado a WhatsApp.",
      "Wholesale women's clothing catalog: automatic dozen pricing, ordering by colour and size, and the full order sent neatly to WhatsApp.",
    ),
    context: L(
      "BRISEL es una marca ecuatoriana que vende ropa femenina al por mayor a tiendas y revendedoras de todo el país. Sus compradoras piden muchas prendas a la vez, en varios colores y tallas, y coordinan el pago y el envío por WhatsApp.",
      "BRISEL is an Ecuadorian brand selling women's clothing wholesale to shops and resellers across the country. Its buyers order many garments at once, in several colours and sizes, and arrange payment and shipping over WhatsApp.",
    ),
    challenge: L(
      "Armar un pedido mayorista por mensajes sueltos es lento y propenso a errores: qué modelo, qué color, cuántas por talla y a qué precio. Además, las reglas del negocio —pedido mínimo, precio por docena del mismo modelo, precio de venta sugerido— tenían que entenderse sin explicación, desde el celular y sin depender de un servidor ni de una base de datos.",
      "Building a wholesale order through loose messages is slow and error-prone: which model, which colour, how many per size and at what price. The business rules — minimum order, dozen price for the same model, suggested retail price — also had to be clear without explanation, on a phone, and without a server or database.",
    ),
    solution: L(
      "Una aplicación web ligera en Preact y TypeScript que funciona como un catálogo con carrito mayorista. Cada ficha muestra el precio mayorista, el precio por docena que se activa solo al llegar a 12 unidades del mismo modelo, el PVP sugerido y el margen estimado. La compradora elige color y cantidades por talla —o una \u201ccurva\u201d completa en un toque— y, al terminar, el pedido se envía a WhatsApp con un número de pedido, las prendas agrupadas y el total. El sitio completo va empaquetado dentro de un Worker de Cloudflare: no necesita servidor ni base de datos.",
      "A lightweight web app in Preact and TypeScript that works as a catalog with a wholesale cart. Each product sheet shows the wholesale price, the dozen price that switches on automatically at 12 units of the same model, the suggested retail price and the estimated margin. Buyers pick colours and quantities per size — or a full size \u201ccurve\u201d in one tap — and the finished order goes to WhatsApp with an order number, grouped items and the total. The whole site is packaged inside a Cloudflare Worker: no server and no database.",
    ),
    architecture: [
      [L("Interfaz", "Interface"), ["Preact · TypeScript", "Vite", L("Sistema visual propio", "Custom visual system")]],
      [L("Reglas de venta", "Sales rules"), [L("Precio docena automático", "Automatic dozen price"), L("Pedido mínimo", "Minimum order"), L("PVP y margen", "Retail price and margin")]],
      [L("Pedido", "Order"), [L("Color × talla", "Colour × size"), L("Guardado en el navegador", "Saved in the browser"), "WhatsApp"]],
      [L("Entrega", "Delivery"), ["Cloudflare Workers", L("Assets embebidos", "Embedded assets"), "ETag"]],
    ],
    features: [
      L("Filtros por categoría, búsqueda sin tildes y orden por precio o novedades", "Category filters, accent-insensitive search and sorting by price or newest"),
      L("Precio por docena que se activa solo desde 12 unidades del mismo modelo", "Dozen price that switches on automatically from 12 units of the same model"),
      L("Pedido por color y talla, con botón de \u201ccurva\u201d para sumar una de cada talla", "Ordering by colour and size, with a \u201ccurve\u201d button that adds one of each size"),
      L("Pedido mínimo con barra de progreso", "Minimum order with a progress bar"),
      L("El pedido y los datos de la compradora se conservan si cierra la página", "The order and buyer details persist if the page is closed"),
      L("Enlace propio para compartir cada prenda y botón \u201catrás\u201d del celular que cierra la ficha", "A shareable link for every garment, and the phone's back button closes the sheet"),
      L("Dibujos técnicos de cada prenda que cambian de color mientras no hay fotos", "Technical drawings of each garment that change colour until photos are added"),
    ],
    stack: [
      ["Preact · TypeScript", L("Interfaz rápida con muy poco JavaScript (≈11 KB comprimido)", "Fast interface with very little JavaScript (≈11 KB compressed)")],
      ["Vite", L("Compilación y optimización", "Build and optimization")],
      ["Cloudflare Workers", L("Publicación sin servidor, con caché por ETag y cabeceras de seguridad", "Serverless hosting with ETag caching and security headers")],
      ["WhatsApp", L("Canal donde ya compran las clientas mayoristas", "The channel wholesale buyers already use")],
      [L("Fuentes recortadas", "Subset fonts"), L("Tipografías reducidas a los caracteres del español", "Typefaces trimmed to the characters Spanish needs")],
    ],
    contribution: L("Sistema visual a partir de la marca existente, desarrollo completo, reglas de precios mayoristas y publicación.", "Visual system built from the existing brand, full development, wholesale pricing rules and publishing."),
    results: [
      L("Lighthouse móvil 100 / 100 / 100 / 100 (rendimiento, accesibilidad, buenas prácticas y SEO), medido en el sitio publicado el 15/11/2026.", "Lighthouse mobile 100 / 100 / 100 / 100 (performance, accessibility, best practices and SEO), measured on the live site on 2026-11-15."),
      L("0 problemas de accesibilidad (axe, WCAG 2 A/AA) en el catálogo publicado.", "0 accessibility issues (axe, WCAG 2 A/AA) on the live catalog."),
      L("Catálogo de 24 modelos en 8 categorías, listo para cargar el inventario real.", "A 24-model catalog in 8 categories, ready for the real inventory."),
    ],
    pending: L(
      "Los productos, precios y colores publicados son de ejemplo: falta cargar el catálogo real con fotografías y conectar un dominio propio.",
      "The published products, prices and colours are placeholders: the real catalog with photography and a custom domain are still pending.",
    ),
    basis: L("Código fuente revisado y sitio publicado verificado", "Source code reviewed and live site verified"),
    evidence: [
      [L("Sitio publicado", "Live site"), "brisel.jossdevvv.workers.dev"],
      [L("Repositorio", "Repository"), L("Privado · Preact · Cloudflare Workers", "Private · Preact · Cloudflare Workers")],
    ],
    link: "https://brisel.jossdevvv.workers.dev/",
    images: [
      ["brisel-home", L("Portada del catálogo mayorista BRISEL", "BRISEL wholesale catalog homepage")],
      ["brisel-ficha", L("Ficha de producto con precio mayorista, precio por docena, PVP sugerido y pedido por talla (productos de ejemplo)", "Product sheet with wholesale, dozen and suggested retail prices and per-size ordering (placeholder products)")],
    ],
  },
  {
    id: "costflow",
    slug: L("costflow", "costflow"),
    name: "CostFlow",
    kind: L("SaaS para pequeños negocios", "SaaS for small businesses"),
    sector: L("Comercio · Tiendas, restaurantes, distribuidoras", "Retail · Shops, restaurants, distributors"),
    status: "published",
    year: "2026",
    disciplines: ["engineering", "saas"],
    featured: false,
    summary: L(
      "Compras, ventas, fiados e inventario en un solo lugar, con utilidad y margen automáticos y datos separados por negocio.",
      "Purchases, sales, store credit and inventory in one place, with automatic profit and margin and data separated per business.",
    ),
    context: L(
      "Tiendas, panaderías y minimarkets registran su operación en cuadernos, Excel y mensajes. El fiado —crédito informal a clientes— casi nunca queda bien controlado.",
      "Shops, bakeries and minimarkets record their operations in notebooks, Excel and messages. Store credit — informal tabs for customers — is rarely tracked well.",
    ),
    challenge: L(
      "Una herramienta simple para usuarios no técnicos, que calcule la utilidad sin trabajo extra y mantenga aislada la información de cada negocio.",
      "A simple tool for non-technical users that calculates profit with no extra work and keeps each business's information isolated.",
    ),
    solution: L(
      "Un SaaS multi-tenant con panel de ventas, compras, fiados y utilidad, y comparación de los últimos seis meses.",
      "A multi-tenant SaaS with a dashboard for sales, purchases, credit and profit, plus a six-month comparison.",
    ),
    architecture: [
      [L("Aplicación", "Application"), ["Next.js", L("Panel y registros", "Dashboard and records")]],
      [L("Datos", "Data"), ["Supabase", "PostgreSQL", "Multi-tenant"]],
    ],
    features: [
      L("Ventas y compras", "Sales and purchases"),
      L("Fiados por cliente", "Customer credit tabs"),
      L("Inventario", "Inventory"),
      L("Utilidad, margen y alertas", "Profit, margin and alerts"),
    ],
    stack: [
      ["Next.js", L("Aplicación", "Application")],
      ["Supabase · PostgreSQL", L("Autenticación y datos aislados por negocio", "Authentication and per-business isolated data")],
    ],
    contribution: L("Producto completo.", "Full product."),
    results: [L("Producto publicado con suscripción mensual.", "Published product with a monthly subscription.")],
    basis: L("Documentación del propietario y captura real; código no revisado en esta auditoría", "Owner documentation and a real screenshot; source code not reviewed in this audit"),
    evidence: [[L("Sitio", "Site"), "costflow-five.vercel.app"]],
    link: "https://costflow-five.vercel.app",
    images: [["costflow", L("Página principal de CostFlow con el panel de ventas, utilidad, compras y fiados", "CostFlow homepage with the sales, profit, purchases and credit dashboard")]],
  },
  {
    id: "adulam",
    slug: L("consultorio-adulam", "adulam-medical-practice"),
    name: L("Consultorio Médico Familiar ADULAM", "ADULAM Family Medical Practice"),
    kind: L("Sitio web de salud · medicina familiar 24 horas", "Healthcare website · 24-hour family medicine"),
    sector: L("Salud · Medicina familiar · Manta", "Healthcare · Family medicine · Manta"),
    status: "production",
    year: "2026",
    disciplines: ["web"],
    featured: false,
    summary: L(
      "Nuevo sitio de un consultorio médico con atención 24 horas: servicios con WhatsApp listo, cómo llegar, consejos de salud con fuente oficial. Funciona sin JavaScript.",
      "New website for a 24-hour medical practice: services with ready-made WhatsApp messages, directions and health tips with official sources. Works without JavaScript.",
    ),
    context: L(
      "ADULAM es un consultorio de medicina general y atención familiar en Manta, Ecuador, con el que trabajo desde 2022. Atiende de día en el consultorio y de noche con aviso previo, y sus pacientes llegan sobre todo por WhatsApp e Instagram. Este sitio reemplaza a la primera versión que desarrollé para el consultorio.",
      "ADULAM is a general and family-medicine practice in Manta, Ecuador, which I have worked with since 2022. It sees patients at the practice during the day and at night by prior contact, and most patients arrive through WhatsApp and Instagram. This site replaces the first version I built for the practice.",
    ),
    challenge: L(
      "Explicar con claridad algo poco común —atención 24 horas con reglas distintas de día y de noche—, guiar a pacientes hasta una dirección difícil de encontrar y publicar contenido de salud responsable, sin inventar datos ni recoger información clínica por canales inadecuados.",
      "Explain something unusual — 24-hour care with different rules by day and by night — guide patients to a hard-to-find address, and publish responsible health content, without inventing data or collecting clinical information through the wrong channels.",
    ),
    solution: L(
      "Un sitio estático en Astro, con muy poco JavaScript y sin frameworks de interfaz. Cada servicio abre WhatsApp con el mensaje preparado. Una sección de llegada combina ruta escrita, mapa y el reel \u201cCómo llegar\u201d del consultorio, recomprimido de 21 MB a 4,3 MB. Los consejos de salud nacen de sus publicaciones de Instagram, citan siempre una fuente oficial (OMS, OPS o MSP) y llevan sello de revisión del equipo médico. Donde faltaba un dato, el sitio no lo inventa: lo deja fuera y queda registrado como pendiente.",
      "A static site in Astro, with very little JavaScript and no UI framework. Every service opens WhatsApp with a prepared message. A directions section combines written route, map and the practice's \u201cHow to get here\u201d reel, recompressed from 21 MB to 4.3 MB. Health tips come from the practice's Instagram posts, always cite an official source (WHO, PAHO or Ecuador's Ministry of Health) and carry a medical-team review seal. Where data was missing, the site does not invent it: it leaves it out and logs it as pending.",
    ),
    architecture: [
      [L("Contenido", "Content"), [L("Datos del consultorio en un solo archivo", "Practice data in a single file"), L("Consejos en Markdown", "Tips in Markdown")]],
      [L("Build", "Build"), ["Astro", L("Imágenes optimizadas (sharp)", "Optimized images (sharp)"), "Sitemap"]],
      [L("Entrega", "Delivery"), ["Cloudflare Pages", L("Cabeceras de seguridad", "Security headers"), "HTTPS"]],
      [L("Contacto", "Contact"), ["WhatsApp", L("Teléfono", "Phone"), "Google Maps"]],
    ],
    features: [
      L("Once servicios en cuatro áreas, cada uno con su mensaje de WhatsApp", "Eleven services in four areas, each with its own WhatsApp message"),
      L("Atención 24 horas explicada por franja: de día y de noche", "24-hour care explained by time of day: day and night"),
      L("Cómo llegar: ruta, mapa y video comprimido", "Directions: route, map and compressed video"),
      L("Cinco consejos de salud con fuente oficial y revisión médica", "Five health tips with official sources and medical review"),
      L("Preguntas frecuentes, política de privacidad y aviso médico", "FAQs, privacy policy and medical disclaimer"),
      L("Funciona completo sin JavaScript", "Fully functional without JavaScript"),
    ],
    stack: [
      ["Astro", L("Sitio estático con contenido tipado", "Static site with typed content")],
      ["CSS con tokens", L("Sistema visual propio, sin framework", "Custom visual system, no framework")],
      ["JSON-LD", L("MedicalClinic, FAQPage y MedicalWebPage", "MedicalClinic, FAQPage and MedicalWebPage")],
      ["Cloudflare Pages", L("Publicación y cabeceras de seguridad", "Hosting and security headers")],
      ["Playwright · axe · Lighthouse", L("QA automatizada de accesibilidad, enlaces y rendimiento", "Automated accessibility, link and performance QA")],
      ["ffmpeg", L("Compresión del reel para la web", "Reel compression for the web")],
    ],
    contribution: L(
      "Estrategia de contenido, diseño, desarrollo, SEO local, accesibilidad, publicación y mantenimiento. Relación con el consultorio desde 2022, que incluye también un sistema de documentos médicos.",
      "Content strategy, design, development, local SEO, accessibility, publishing and maintenance. A relationship with the practice since 2022 that also includes a medical-documents system.",
    ),
    results: [
      L("0 problemas de accesibilidad (axe, WCAG 2 A/AA) en inicio, privacidad y aviso médico, a 390 y 1440 px — verificado en el sitio publicado el 10/11/2026.", "0 accessibility issues (axe, WCAG 2 A/AA) on home, privacy and medical-disclaimer pages at 390 and 1440 px — verified on the live site on 2026-11-10."),
      L("Cabeceras HSTS, nosniff, Referrer-Policy, Permissions-Policy y X-Frame-Options activas en la respuesta pública.", "HSTS, nosniff, Referrer-Policy, Permissions-Policy and X-Frame-Options headers active on the public response."),
      L("Lighthouse móvil 99 / 100 / 100 / 100 (rendimiento, accesibilidad, buenas prácticas, SEO), según el informe de calidad del repositorio.", "Lighthouse mobile 99 / 100 / 100 / 100 (performance, accessibility, best practices, SEO), per the repository's quality report."),
      L("Reel de 21 MB a 4,3 MB para que cargue en datos móviles.", "Reel reduced from 21 MB to 4.3 MB so it loads on mobile data."),
    ],
    pending: L(
      "Pendiente del consultorio: dominio propio, foto del servicio de Papanicolaou y confirmación de licencia de algunas fotos.",
      "Pending from the practice: custom domain, a photo for the Pap-test service and licence confirmation for some photos.",
    ),
    basis: L("Código fuente revisado y sitio publicado verificado", "Source code reviewed and live site verified"),
    evidence: [
      [L("Sitio publicado", "Live site"), "adulam-bnm.pages.dev"],
      [L("Repositorio", "Repository"), L("Privado · Astro · Cloudflare Pages", "Private · Astro · Cloudflare Pages")],
    ],
    link: "https://adulam-bnm.pages.dev/",
    images: [
      ["adulam-home", L("Inicio del sitio de ADULAM: medicina familiar en Manta, de día y de noche", "ADULAM homepage: family medicine in Manta, day and night")],
      ["adulam-consejos", L("Sección de consejos de salud con fuente oficial y formato mito o verdad", "Health-tips section with official sources and a myth-or-fact format")],
    ],
  },
  {
    id: "psicoquiz",
    slug: L("psicoquiz", "psicoquiz"),
    name: "PsicoQuiz",
    kind: L("Aplicación educativa", "Educational application"),
    sector: L("Educación · Psicopatología", "Education · Psychopathology"),
    status: "published",
    year: "2026",
    disciplines: ["web", "engineering"],
    featured: false,
    summary: L(
      "Seis modos de estudio —quiz, flashcards, examen, contrarreloj, ranking y administración— para aprender psicopatología.",
      "Six study modes — quiz, flashcards, exam, time attack, leaderboard and admin — for psychology students learning psychopathology.",
    ),
    context: L(
      "Estudiantes de psicopatología necesitaban repasar semiología psiquiátrica de forma activa, no solo leyendo apuntes.",
      "Psychopathology students needed to review psychiatric semiology actively rather than just rereading notes.",
    ),
    challenge: L("Una aplicación ligera, sin servidor, que funcione en cualquier navegador y permita ampliar el banco de preguntas sin programar.", "A lightweight, serverless app that works in any browser and lets the question bank grow without coding."),
    solution: L(
      "Una aplicación en JavaScript sin framework con 59 preguntas en nueve áreas, puntuación con rachas y combos, ranking guardado en el navegador y un panel de administración con generador de preguntas a partir de texto.",
      "A framework-free JavaScript app with 59 questions across nine areas, scoring with streaks and combos, a leaderboard stored in the browser and an admin panel that generates questions from plain text.",
    ),
    architecture: [
      [L("Interfaz", "Interface"), [L("Sin framework", "Framework-free"), L("6 modos", "6 modes")]],
      [L("Lógica", "Logic"), [L("Motor de puntuación", "Scoring engine"), L("Rachas, combos y temporizadores", "Streaks, combos and timers")]],
      [L("Persistencia", "Storage"), ["localStorage", L("Sin servidor", "Serverless")]],
    ],
    features: [
      L("Quiz con pistas y explicación inmediata", "Quiz with hints and instant explanations"),
      L("Examen de 20 preguntas con temporizador", "20-question timed exam"),
      L("Contrarreloj de 60 segundos con multiplicador", "60-second time attack with multiplier"),
      L("Generador de preguntas desde texto", "Question generator from plain text"),
    ],
    stack: [
      [L("Motor de juego propio", "Custom game engine"), L("Puntuación con rachas y multiplicadores, temporizadores y generador de preguntas a partir de texto (~800 líneas)", "Scoring with streaks and multipliers, timers and a text-to-question generator (~800 lines)")],
      ["localStorage", L("Ranking y progreso sin servidor", "Leaderboard and progress without a server")],
    ],
    contribution: L("Concepto, diseño y desarrollo.", "Concept, design and development."),
    results: [L("Aplicación publicada.", "Published application.")],
    basis: L("Código fuente revisado y captura real", "Source code reviewed and real screenshot"),
    evidence: [[L("Código", "Code"), "github.com/gurexdev/PsicoQuiz"]],
    link: "https://github.com/gurexdev/PsicoQuiz",
    images: [["psicoquiz", L("Menú principal de PsicoQuiz con los seis modos de estudio", "PsicoQuiz main menu with the six study modes")]],
  },
  {
    id: "codegurex-com",
    slug: L("codegurex-com", "codegurex-com"),
    name: "CodeGurex.com",
    kind: L("Sitio propio, rendimiento y entrega segura", "Own website, performance and secure delivery"),
    sector: L("Tecnología · Proyecto propio", "Technology · In-house"),
    status: "production",
    year: "2026",
    disciplines: ["web", "security"],
    featured: false,
    summary: L(
      "Mi propio sitio: rendimiento medido, entrega con políticas de seguridad y un sistema bilingüe generado sin dependencias.",
      "My own website: measured performance, delivery with security policies and a bilingual system generated with zero dependencies.",
    ),
    context: L(
      "La web debía representar una práctica independiente de ingeniería y seguridad sin exagerar capacidades y sin presentar el futuro como si ya existiera.",
      "The site had to represent an independent engineering and security practice without overstating capabilities or presenting the future as if it already existed.",
    ),
    challenge: L(
      "Imágenes pesadas, contenido centrado en una sola división y capacidades sin estado explícito.",
      "Heavy images, content focused on a single division and capabilities without an explicit status.",
    ),
    solution: L(
      "Optimización de imágenes, política de seguridad de contenido, datos estructurados y una arquitectura bilingüe con estados explícitos para cada proyecto y producto. El sitio se genera con un script de Node sin dependencias y se valida automáticamente antes de cada despliegue.",
      "Image optimization, a content security policy, structured data and a bilingual architecture with explicit statuses for every project and product. The site is generated by a dependency-free Node script and validated automatically before each deployment.",
    ),
    architecture: [
      [L("Fuente", "Source"), [L("Contenido ES/EN en datos", "ES/EN content as data"), L("Plantillas", "Templates")]],
      [L("Build", "Build"), ["Node.js", L("Validación", "Validation")]],
      [L("Entrega", "Delivery"), ["GitHub Actions", "GitHub Pages", "CSP"]],
    ],
    features: [
      L("Rutas por idioma con hreflang", "Per-language routes with hreflang"),
      L("Analítica solo con consentimiento", "Analytics only with consent"),
      L("Formulario sin almacenamiento de datos", "Form with no data storage"),
      L("Redirecciones para URLs anteriores", "Redirects for previous URLs"),
      L("Catálogo open source verificado contra GitHub", "Open-source catalog verified against GitHub"),
    ],
    stack: [
      [L("Generador estático (Node.js ESM)", "Static generator (Node.js ESM)"), L("Contenido bilingüe como datos y plantillas; cero dependencias en ejecución", "Bilingual content as data and templates; zero runtime dependencies")],
      [L("Validador propio", "Custom validator"), L("Bloquea el despliegue ante enlaces rotos, hreflang no recíproco, metadatos fuera de rango o código que viole la CSP", "Blocks deployment on broken links, non-reciprocal hreflang, out-of-range metadata or code that breaks the CSP")],
      ["GitHub Actions", L("Validación y despliegue continuo", "Validation and continuous deployment")],
    ],
    contribution: L("Estrategia, diseño, contenido, desarrollo y seguridad.", "Strategy, design, content, development and security."),
    results: [
      L("Peso de imágenes: de 10,33 MB a 0,92 MB (−91,1 %) en los 10 recursos revisados.", "Image weight: from 10.33 MB to 0.92 MB (−91.1%) across the 10 assets reviewed."),
      L("Capturas servidas en WebP con dimensiones controladas.", "Screenshots served as WebP with fixed dimensions."),
    ],
    basis: L("Repositorio público e historial de commits", "Public repository and commit history"),
    evidence: [[L("Código", "Code"), "github.com/gurexdev/codegurex"]],
    link: "https://github.com/gurexdev/codegurex",
    images: [["codegurex-home", L("Portada de codegurex.com 2.0: «Desarrollo tecnología. Investigo seguridad. Construyo herramientas.»", "codegurex.com 2.0 homepage: “I build technology. I research security. I create tools.”")]],
  },
];

// Display order: strongest client-facing work first (visual impact and business value),
// in-house experiments last.
export const WORK_ORDER = ["brisel", "adulam", "prez", "crm", "barbus", "costflow", "psicoquiz", "codegurex-com"];
WORK.sort((a, b) => WORK_ORDER.indexOf(a.id) - WORK_ORDER.indexOf(b.id));

// Other verified-by-owner work without a full case study yet.
export const INDEX_ONLY = [
  {
    name: "AlertManta",
    kind: L("Plataforma de información local: clima, oleaje, tráfico, alertas y noticias con mapa y moderación", "Local information platform: weather, surf, traffic, alerts and news with a map and moderation"),
    stack: "Next.js · Maps",
    status: "published",
    note: L("Documentado por el propietario; caso en preparación", "Documented by the owner; case study in preparation"),
  },
];

// CodeGurex 2.0: one English slug per project (same in both languages) and a category.
const PROJECT_META = {
  prez: ["prez", "saas"],
  barbus: ["barbus", "saas"],
  crm: ["sales-crm", "saas"],
  costflow: ["costflow", "saas"],
  brisel: ["brisel-wholesale-catalog", "web"],
  adulam: ["adulam-medical-practice", "web"],
  psicoquiz: ["psicoquiz", "web"],
  "codegurex-com": ["codegurex-com", "security"],
};
for (const item of WORK) {
  const [slug, category] = PROJECT_META[item.id];
  item.slug = slug;
  item.category = category;
}

// Public, verifiable code that is not a full case study.
INDEX_ONLY.push({
  name: "CodeGurex Finance",
  kind: L("Aplicación de finanzas personales y de negocio (uso propio)", "Personal and business finance app (own use)"),
  stack: "Next.js · Supabase · Prisma",
  status: "internal",
  note: L("Repositorio público; sin despliegue público", "Public repository; no public deployment"),
  link: "https://github.com/gurexdev/codegurex-finance",
});
