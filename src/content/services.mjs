import { L } from "./site.mjs";

// Two tracks. Security is the main specialization; engineering is the secondary service.
export const TRACKS = {
  security: {
    name: L("Ciberseguridad", "Cybersecurity"),
    summary: L(
      "Pruebas de seguridad autorizadas para aplicaciones web, APIs e infraestructura cloud, basadas en OWASP ASVS y WSTG, con hallazgos reproducibles y un plan de remediación priorizado.",
      "Authorized security testing for web applications, APIs and cloud infrastructure, based on OWASP ASVS and WSTG, with reproducible findings and a prioritized remediation plan.",
    ),
  },
  engineering: {
    name: L("Ingeniería de software", "Software engineering"),
    summary: L(
      "Desarrollo full-stack de aplicaciones web, plataformas SaaS y APIs con Next.js, TypeScript, Supabase y PostgreSQL: autorización a nivel de base de datos, pruebas automatizadas y CI/CD.",
      "Full-stack development of web applications, SaaS platforms and APIs with Next.js, TypeScript, Supabase and PostgreSQL: database-level authorization, automated testing and CI/CD.",
    ),
  },
};

// How each track works. Rendered on every service page of the track.
export const METHOD = {
  security: [
    [L("Autorización", "Authorization"), L("Acordamos por escrito qué sistemas, entornos, fechas y cuentas entran en la revisión. Sin ese documento no empiezo.", "We agree in writing which systems, environments, dates and accounts are in scope. Without that document I do not start.")],
    [L("Reconocimiento", "Reconnaissance"), L("Mapeo la superficie autorizada: rutas, roles, flujos de datos e integraciones.", "I map the authorized surface: routes, roles, data flows and integrations.")],
    [L("Pruebas", "Testing"), L("Pruebas manuales guiadas por guías públicas de OWASP, apoyadas por herramientas cuando aportan.", "Manual testing guided by public OWASP guides, supported by tools where they help.")],
    [L("Verificación", "Verification"), L("Cada hallazgo se reproduce y se documenta con evidencia. Lo que no se puede reproducir no entra en el informe.", "Every finding is reproduced and documented with evidence. What cannot be reproduced does not go in the report.")],
    [L("Informe", "Report"), L("Hallazgos ordenados por impacto y esfuerzo, explicados para quien decide y para quien corrige.", "Findings ranked by impact and effort, written for the person who decides and the person who fixes.")],
    [L("Revalidación", "Retest"), L("Si está en el alcance, compruebo las correcciones y actualizo el informe.", "If it is in scope, I check the fixes and update the report.")],
  ],
  engineering: [
    [L("Descubrimiento", "Discovery"), L("Entiendo el negocio, los usuarios y los datos, y fijo criterios de aceptación.", "I learn the business, its users and its data, and set acceptance criteria.")],
    [L("Propuesta", "Proposal"), L("Alcance, fases, entregables y precio por escrito antes de escribir código.", "Scope, phases, deliverables and price in writing before any code.")],
    [L("Construcción", "Build"), L("Entregas por fases en un entorno de vista previa que puedes revisar.", "Phased delivery in a preview environment you can review.")],
    [L("Verificación", "Verification"), L("Pruebas automatizadas, accesibilidad y una revisión de seguridad antes de publicar.", "Automated tests, accessibility and a security review before release.")],
    [L("Entrega", "Handover"), L("Despliegue, documentación y código en un repositorio a nombre del cliente.", "Deployment, documentation and code in a repository owned by the client.")],
  ],
};

// evidence: [kind, id] where kind is "project", "tool" or "research".
export const SERVICES = [
  {
    id: "application-security",
    track: "security",
    slug: "application-security",
    name: L("Pruebas de seguridad de aplicaciones web", "Web application security testing"),
    short: L(
      "Revisión autorizada de autenticación, sesiones, control de acceso, manejo de datos y configuración de una aplicación web.",
      "Authorized review of a web application's authentication, sessions, access control, data handling and configuration.",
    ),
    problem: L(
      "Una aplicación puede funcionar perfectamente y aun así permitir que un usuario lea los datos de otro, que una sesión no expire o que una cabecera ausente deje abierta una clase entera de ataques.",
      "An application can work perfectly and still let one user read another user's data, keep sessions alive forever or miss a header that leaves a whole class of attacks open.",
    ),
    scope: [
      L("Registro, inicio de sesión, recuperación de cuenta y sesiones", "Sign-up, login, account recovery and sessions"),
      L("Control de acceso por rol y por objeto (IDOR, escalamiento de privilegios)", "Role- and object-level access control (IDOR, privilege escalation)"),
      L("Manejo de entradas y salidas: XSS, inyección, subida de archivos", "Input and output handling: XSS, injection, file uploads"),
      L("Cabeceras de seguridad, TLS, cookies y CSP", "Security headers, TLS, cookies and CSP"),
      L("Dependencias vulnerables y secretos expuestos en el cliente", "Vulnerable dependencies and secrets exposed to the client"),
    ],
    deliverables: [
      L("Informe con cada hallazgo: evidencia, severidad, impacto y corrección", "Report with every finding: evidence, severity, impact and fix"),
      L("Resumen ejecutivo en lenguaje claro", "Plain-language executive summary"),
      L("Plan de corrección priorizado", "Prioritized remediation plan"),
      L("Revalidación de las correcciones, si se acuerda", "Retest of the fixes, when agreed"),
    ],
    limits: [
      L("No es un pentest certificado ni una auditoría de cumplimiento (PCI DSS, ISO 27001).", "It is not a certified penetration test or a compliance audit (PCI DSS, ISO 27001)."),
      L("La revisión se limita al alcance y al tiempo acordados: reduce el riesgo, no garantiza que no existan vulnerabilidades.", "The review is limited to the agreed scope and time: it reduces risk, it does not guarantee the absence of vulnerabilities."),
      L("No incluye ingeniería social, denegación de servicio ni pruebas físicas.", "It does not include social engineering, denial of service or physical testing."),
    ],
    requirements: [
      L("Autorización escrita del propietario del sistema", "Written authorization from the system owner"),
      L("Un entorno de pruebas o, en producción, una ventana acordada", "A staging environment or, in production, an agreed window"),
      L("Una cuenta de prueba por cada rol", "One test account per role"),
      L("Una persona técnica de contacto durante la revisión", "A technical contact during the review"),
    ],
    references: ["OWASP Top 10", "OWASP ASVS", "OWASP WSTG"],
    evidence: [["project", "codegurex-com"], ["project", "prez"], ["research", "website-security-checklist"], ["research", "what-is-pentest"]],
    faq: [
      [L("¿En qué se diferencia de un escaneo automático?", "How is this different from an automated scan?"), L("Un escáner encuentra configuraciones conocidas. Los fallos de autorización y de lógica de negocio solo aparecen probando la aplicación como lo haría un usuario con intenciones distintas.", "A scanner finds known misconfigurations. Authorization and business-logic flaws only show up by using the application the way a user with different intentions would.")],
      [L("¿Puedo pedir la revisión de un sistema que no es mío?", "Can I request a review of a system I do not own?"), L("No. Solo reviso sistemas cuyo propietario lo autoriza por escrito.", "No. I only review systems whose owner authorizes it in writing.")],
    ],
  },
  {
    id: "api-security",
    track: "security",
    slug: "api-security",
    name: L("Pruebas de seguridad de APIs", "API security testing"),
    short: L(
      "Identidad, autorización por objeto, exposición de datos y abuso de lógica en APIs REST y backends como Supabase.",
      "Identity, object-level authorization, data exposure and logic abuse in REST APIs and backends such as Supabase.",
    ),
    problem: L(
      "Las APIs son la puerta trasera de casi todo producto moderno. Los fallos más comunes no son exóticos: falta de autorización por objeto, respuestas con más datos de los necesarios y ausencia de límites.",
      "APIs are the back door of almost every modern product. The most common failures are not exotic: missing object-level authorization, responses with more data than needed and no limits at all.",
    ),
    scope: [
      L("Inventario de endpoints, métodos y roles", "Inventory of endpoints, methods and roles"),
      L("Autorización por objeto y por función", "Object- and function-level authorization"),
      L("Exposición excesiva de datos en las respuestas", "Excessive data exposure in responses"),
      L("Límites, cuotas y abuso de la lógica de negocio", "Limits, quotas and business-logic abuse"),
      L("Políticas Row Level Security cuando el backend es PostgreSQL o Supabase", "Row Level Security policies when the backend is PostgreSQL or Supabase"),
    ],
    deliverables: [
      L("Inventario de la superficie de la API", "API surface inventory"),
      L("Hallazgos reproducibles con peticiones de ejemplo", "Reproducible findings with sample requests"),
      L("Plan de corrección y pruebas de regresión sugeridas", "Remediation plan and suggested regression tests"),
    ],
    limits: [
      L("Solo APIs incluidas en el alcance. Las APIs de terceros quedan fuera salvo autorización de su propietario.", "Only APIs in scope. Third-party APIs are excluded unless their owner authorizes it."),
      L("No incluye pruebas de carga ni de denegación de servicio.", "It does not include load or denial-of-service testing."),
      L("No es una auditoría de cumplimiento.", "It is not a compliance audit."),
    ],
    requirements: [
      L("Autorización escrita del propietario de la API", "Written authorization from the API owner"),
      L("Documentación (OpenAPI, colección de Postman) si existe", "Documentation (OpenAPI, Postman collection) if it exists"),
      L("Credenciales de prueba por cada rol, entregadas por un canal seguro", "Test credentials for each role, shared over a secure channel"),
    ],
    references: ["OWASP API Security Top 10", "OWASP ASVS"],
    evidence: [["project", "prez"], ["research", "supabase-rls"]],
    faq: [
      [L("¿Revisas backends de Supabase?", "Do you review Supabase backends?"), L("Sí. Reviso las políticas RLS, las funciones con privilegios elevados y qué puede hacer la clave pública desde el navegador.", "Yes. I review RLS policies, functions with elevated privileges and what the public key can do from the browser.")],
    ],
  },
  {
    id: "infrastructure-security",
    track: "security",
    slug: "infrastructure-security",
    name: L("Seguridad de infraestructura web y cloud", "Web and cloud infrastructure security"),
    short: L(
      "Servidores Linux, configuración del borde (Cloudflare), TLS, servicios expuestos, secretos y respaldos de sitios y aplicaciones web.",
      "Linux servers, edge configuration (Cloudflare), TLS, exposed services, secrets and backups for websites and web applications.",
    ),
    problem: L(
      "La mayoría de incidentes no nacen de ataques sofisticados, sino de configuraciones por defecto, secretos en un repositorio y servicios expuestos que nadie recordaba.",
      "Most incidents do not come from sophisticated attacks but from default settings, secrets in a repository and exposed services nobody remembered.",
    ),
    scope: [
      L("Endurecimiento de servidores Linux: SSH, usuarios, firewall y actualizaciones", "Linux server hardening: SSH, users, firewall and updates"),
      L("Puertos y servicios expuestos a Internet", "Ports and services exposed to the Internet"),
      L("TLS, DNS y configuración del borde: WAF, límites y cabeceras", "TLS, DNS and edge configuration: WAF, limits and headers"),
      L("Secretos y permisos en el repositorio y en CI/CD", "Secrets and permissions in the repository and CI/CD"),
      L("Copias de seguridad y prueba de recuperación", "Backups and a recovery test"),
    ],
    deliverables: [
      L("Línea base de configuración segura", "Secure configuration baseline"),
      L("Lista de correcciones por prioridad", "Prioritized fix list"),
      L("Procedimiento de respaldo y recuperación documentado", "Documented backup and recovery procedure"),
    ],
    limits: [
      L("Pensado para la infraestructura de sitios y aplicaciones web pequeñas y medianas.", "Designed for the infrastructure of small and medium websites and web applications."),
      L("No incluye redes corporativas, Active Directory ni entornos multinube complejos.", "It does not cover corporate networks, Active Directory or complex multi-cloud environments."),
      L("No incluye monitoreo continuo ni respuesta a incidentes 24/7.", "It does not include continuous monitoring or 24/7 incident response."),
    ],
    requirements: [
      L("Autorización escrita del propietario de la infraestructura", "Written authorization from the infrastructure owner"),
      L("Acceso de solo lectura cuando sea posible", "Read-only access where possible"),
      L("Lista de dominios, servidores y servicios incluidos", "List of domains, servers and services in scope"),
    ],
    references: ["CIS Benchmarks (Linux)", "OWASP Secure Headers", "Mozilla TLS guidelines"],
    evidence: [["project", "codegurex-com"], ["project", "prez"], ["tool", "port-scanner"]],
    faq: [
      [L("¿Trabajas con Cloudflare, Vercel y Supabase?", "Do you work with Cloudflare, Vercel and Supabase?"), L("Sí: son las plataformas que uso en mis propios proyectos, y su configuración entra en la revisión.", "Yes: they are the platforms I use in my own projects, and their configuration is part of the review.")],
    ],
  },
  {
    id: "ai-application-security",
    track: "security",
    slug: "ai-application-security",
    name: L("Seguridad de aplicaciones con IA y LLM", "AI and LLM application security"),
    short: L(
      "Revisión de las funciones con modelos de lenguaje dentro de una aplicación: prompts, contexto, herramientas, permisos y salidas.",
      "Review of the language-model features inside an application: prompts, context, tools, permissions and outputs.",
    ),
    problem: L(
      "Una función con IA ya no solo responde: consulta datos, llama APIs y ejecuta acciones. Una instrucción manipulada dentro de un documento o un correo puede convertirse en una fuga de datos o en una acción no autorizada.",
      "An AI feature no longer just answers: it queries data, calls APIs and takes actions. A manipulated instruction inside a document or an email can become a data leak or an unauthorized action.",
    ),
    scope: [
      L("Inyección de instrucciones directa e indirecta", "Direct and indirect prompt injection"),
      L("Datos sensibles en el contexto y en las respuestas", "Sensitive data in the context and in responses"),
      L("Permisos de herramientas y agentes; confirmación humana", "Tool and agent permissions; human confirmation"),
      L("Fuentes de documentos (RAG) manipulables", "Manipulable document sources (RAG)"),
      L("Salidas que el navegador interpreta: HTML, enlaces, Markdown", "Outputs the browser interprets: HTML, links, Markdown"),
    ],
    deliverables: [
      L("Mapa de la cadena modelo → datos → herramientas", "Map of the model → data → tools chain"),
      L("Hallazgos con los mensajes que los reproducen", "Findings with the messages that reproduce them"),
      L("Controles recomendados y plan de corrección", "Recommended controls and remediation plan"),
    ],
    limits: [
      L("Servicio reciente: todavía no tengo un caso de IA en producción publicado.", "A newer service: I do not yet have a published AI production case."),
      L("Revisa la integración dentro de tu aplicación, no el modelo del proveedor.", "It reviews the integration inside your application, not the provider's model."),
      L("No evalúa sesgos ni la calidad de las respuestas.", "It does not assess bias or answer quality."),
    ],
    requirements: [
      L("Autorización escrita del propietario de la aplicación", "Written authorization from the application owner"),
      L("Acceso a un entorno de pruebas con la función activa", "Access to a test environment with the feature enabled"),
      L("Descripción de las herramientas y datos a los que accede el modelo", "A description of the tools and data the model can reach"),
    ],
    references: ["OWASP Top 10 for LLM Applications", "OWASP GenAI Security Project"],
    evidence: [],
    faq: [
      [L("¿Pruebas el modelo de OpenAI, Anthropic o Google?", "Do you test the OpenAI, Anthropic or Google model?"), L("No. Reviso cómo tu aplicación usa el modelo: qué le das, qué puede hacer y qué haces con lo que responde.", "No. I review how your application uses the model: what you give it, what it can do and what you do with its answers.")],
    ],
  },
  {
    id: "websites",
    track: "engineering",
    slug: "websites",
    name: L("Desarrollo de sitios web", "Website development"),
    short: L(
      "Sitios corporativos y de negocio rápidos, accesibles, bilingües si hace falta y con cabeceras de seguridad desde el primer día.",
      "Fast, accessible business websites, bilingual when needed, with security headers from day one.",
    ),
    problem: L(
      "Un sitio lento o confuso pierde clientes antes de que lean la primera línea, y uno mal configurado se convierte en el punto de entrada más fácil de la empresa.",
      "A slow or confusing website loses customers before they read the first line, and a badly configured one becomes the easiest way into the business.",
    ),
    scope: [
      L("Estructura de contenido y SEO técnico", "Content structure and technical SEO"),
      L("Diseño responsive y accesible (WCAG 2.2 AA)", "Responsive, accessible design (WCAG 2.2 AA)"),
      L("Rendimiento medido con Lighthouse en móvil", "Performance measured with mobile Lighthouse"),
      L("CSP, HTTPS y cabeceras de seguridad", "CSP, HTTPS and security headers"),
    ],
    deliverables: [
      L("Sitio publicado y repositorio a tu nombre", "Live website and a repository in your name"),
      L("Informe de Lighthouse y accesibilidad", "Lighthouse and accessibility report"),
      L("Guía para editar el contenido", "Guide to editing the content"),
    ],
    limits: [
      L("No vendo plantillas ni constructores visuales.", "I do not sell templates or visual builders."),
      L("La redacción del contenido es del cliente; ayudo a estructurarla.", "The client writes the content; I help structure it."),
    ],
    requirements: [L("Contenido, fotos y datos del negocio", "Content, photos and business details"), L("Acceso al dominio", "Access to the domain")],
    references: ["Astro", "Preact", "Cloudflare", "WCAG 2.2"],
    evidence: [["project", "brisel"], ["project", "adulam"], ["project", "codegurex-com"]],
    faq: [],
  },
  {
    id: "web-applications",
    track: "engineering",
    slug: "web-applications",
    name: L("Desarrollo de aplicaciones web y SaaS", "Web application and SaaS development"),
    short: L(
      "Aplicaciones con cuentas de usuario, paneles y productos por suscripción donde cada cliente ve solo sus datos.",
      "Applications with user accounts, dashboards and subscription products where each customer sees only their own data.",
    ),
    problem: L(
      "Cuando varios clientes comparten una plataforma, un solo error de autorización expone los datos de todos. El aislamiento tiene que estar en la base de datos, no solo en la interfaz.",
      "When many customers share a platform, a single authorization bug exposes everyone's data. Isolation has to live in the database, not only in the interface.",
    ),
    scope: [
      L("Modelo de datos y permisos con Row Level Security", "Data model and permissions with Row Level Security"),
      L("Autenticación, recuperación y MFA", "Authentication, recovery and MFA"),
      L("Paneles, reportes y aplicación instalable (PWA)", "Dashboards, reports and an installable app (PWA)"),
      L("Pruebas automatizadas y CI", "Automated tests and CI"),
    ],
    deliverables: [
      L("Aplicación desplegada y repositorio a tu nombre", "Deployed application and a repository in your name"),
      L("Documentación de arquitectura y de seguridad", "Architecture and security documentation"),
      L("Pruebas que verifican el aislamiento entre clientes", "Tests that verify isolation between customers"),
    ],
    limits: [L("Trabajo por fases cerradas; cada fase termina con evidencia, no con una fecha.", "I work in closed phases; each phase ends with evidence, not with a date.")],
    requirements: [L("Una persona del negocio que decida sobre el alcance", "A business owner who decides on scope")],
    references: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Playwright"],
    evidence: [["project", "prez"], ["project", "barbus"], ["project", "costflow"], ["project", "crm"]],
    faq: [],
  },
  {
    id: "custom-systems",
    track: "engineering",
    slug: "custom-systems",
    name: L("Desarrollo de software a medida", "Custom software development"),
    short: L(
      "CRM, inventario, caja, documentos y reportes adaptados a cómo trabaja tu negocio, en lugar de hojas de cálculo y chats.",
      "CRM, inventory, cash, documents and reports shaped around how your business works, instead of spreadsheets and chats.",
    ),
    problem: L(
      "Cuando la operación vive en hojas de cálculo y conversaciones, la información se pierde, se duplica y nadie sabe cuál es la versión correcta.",
      "When operations live in spreadsheets and conversations, information gets lost and duplicated, and nobody knows which version is right.",
    ),
    scope: [
      L("Levantamiento del proceso actual", "Mapping of the current process"),
      L("Roles y permisos por usuario", "Per-user roles and permissions"),
      L("Importación y exportación de Excel", "Excel import and export"),
      L("Reportes y documentos en PDF", "Reports and PDF documents"),
    ],
    deliverables: [L("Sistema en uso con datos reales migrados", "System in use with real data migrated"), L("Capacitación y manual de uso", "Training and a user manual")],
    limits: [L("No reemplazo sistemas contables o tributarios oficiales.", "I do not replace official accounting or tax systems.")],
    requirements: [L("Ejemplos reales de los datos y del proceso actual", "Real examples of the data and the current process")],
    references: ["TypeScript", "PostgreSQL", "Prisma", "SheetJS"],
    evidence: [["project", "crm"], ["project", "barbus"], ["project", "costflow"]],
    faq: [],
  },
  {
    id: "apis-integrations",
    track: "engineering",
    slug: "apis-integrations",
    name: L("Desarrollo de APIs e integraciones", "API development and integrations"),
    short: L(
      "Conexión entre tu software y servicios externos —mensajería, pagos, datos— con validación y permisos mínimos.",
      "Connections between your software and external services —messaging, payments, data— with validation and least privilege.",
    ),
    problem: L(
      "Cada integración abre una puerta nueva. Sin validación de datos ni manejo de errores, una respuesta inesperada de un tercero rompe la operación o expone información.",
      "Every integration opens a new door. Without data validation or error handling, an unexpected response from a third party breaks operations or exposes information.",
    ),
    scope: [
      L("Contratos de datos validados en el servidor", "Data contracts validated on the server"),
      L("Webhooks con verificación de firma", "Webhooks with signature verification"),
      L("Credenciales con permisos mínimos y fuera del código", "Least-privilege credentials kept out of the code"),
    ],
    deliverables: [L("Integración en producción con registros", "Production integration with logging"), L("Documentación de la API", "API documentation")],
    limits: [L("Depende de lo que permita la API del tercero.", "It depends on what the third-party API allows.")],
    requirements: [L("Acceso a la cuenta del servicio externo", "Access to the external service account")],
    references: ["REST", "Zod", "Webhooks", "Supabase"],
    evidence: [["project", "prez"], ["project", "brisel"], ["project", "crm"]],
    faq: [],
  },
  {
    id: "automation",
    track: "engineering",
    slug: "automation",
    name: L("Automatización de procesos", "Business process automation"),
    short: L(
      "Tareas repetitivas convertidas en procesos automáticos, empezando por un piloto pequeño y medible.",
      "Repetitive tasks turned into automatic processes, starting with a small, measurable pilot.",
    ),
    problem: L(
      "Copiar datos entre sistemas, generar los mismos documentos y enviar los mismos avisos consume horas y produce errores que nadie revisa.",
      "Copying data between systems, producing the same documents and sending the same notices eats hours and produces errors nobody checks.",
    ),
    scope: [
      L("Diagnóstico del proceso y del riesgo de los datos", "Process and data-risk assessment"),
      L("Scripts y tareas programadas", "Scripts and scheduled jobs"),
      L("Integración de modelos de IA solo cuando aportan", "AI model integration only where it adds value"),
    ],
    deliverables: [L("Piloto en uso con métricas acordadas", "Pilot in use with agreed metrics"), L("Registro de cada ejecución", "A log of every run")],
    limits: [L("Empiezo por un piloto; no automatizo procesos que no están definidos.", "I start with a pilot; I do not automate processes that are not defined.")],
    requirements: [L("Una persona que conozca el proceso actual", "Someone who knows the current process")],
    references: ["Python", "Node.js", "GitHub Actions", "Cron"],
    evidence: [["project", "codegurex-com"]],
    faq: [],
  },
];

export const serviceById = (id) => SERVICES.find((s) => s.id === id);
