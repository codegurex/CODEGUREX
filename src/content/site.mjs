// Global configuration, routes and shared copy. Every user-facing string is { es, en }.
// Voice: first person singular. CodeGurex is an independent practice, not a company.
export const L = (es, en) => ({ es, en });

export const SITE = {
  origin: "https://codegurex.com",
  name: "CodeGurex",
  person: "José Alejandro Gutiérrez Guerrero",
  personShort: "José Gutiérrez",
  email: "gurex-gurex@outlook.com",
  phone: "+593963223403",
  phoneDisplay: "+593 96 322 3403",
  whatsapp: "https://wa.me/593963223403",
  github: "https://github.com/gurexdev",
  linkedin: "https://www.linkedin.com/in/gurexdev/",
  facebook: "https://www.facebook.com/CodeGurex/",
  instagram: "https://www.instagram.com/codegurex.co/",
  analyticsId: "G-3NH66XEY32",
  updated: "2026-12-14",
};

export const LANGS = ["es", "en"];
export const LOCALE = { es: "es_LA", en: "en_US" };

const both = (slug) => L(`/es/${slug}`, `/en/${slug}`);
export const ROUTES = {
  home: L("/es/", "/en/"),
  cybersecurity: both("cybersecurity/"),
  services: both("services/"),
  openSource: both("open-source/"),
  projects: both("projects/"),
  research: both("research/"),
  labs: both("labs/"),
  engineering: both("engineering/"),
  about: both("about/"),
  contact: both("contact/"),
  privacy: both("privacy/"),
};

export const NAV = [
  ["cybersecurity", L("Ciberseguridad", "Cybersecurity")],
  ["openSource", L("Open Source", "Open Source")],
  ["projects", L("Proyectos", "Projects")],
  ["research", L("Artículos", "Articles")],
  ["engineering", L("Desarrollo", "Development")],
  ["about", L("Sobre mí", "About")],
];

export const UI = {
  skip: L("Saltar al contenido", "Skip to content"),
  menu: L("Menú", "Menu"),
  menuOpen: L("Abrir menú", "Open menu"),
  menuClose: L("Cerrar menú", "Close menu"),
  mainNav: L("Navegación principal", "Main navigation"),
  langLabel: L("Read this page in English", "Leer esta página en español"),
  langShort: L("EN", "ES"),
  contact: L("Contacto", "Contact"),
  home: L("Inicio", "Home"),
  breadcrumb: L("Ruta de navegación", "Breadcrumb"),
  tagline: "Full-Stack Developer & Cybersecurity",
  role: "Full-Stack Developer & Cybersecurity",
  // Home headline: two lines, the second in grey.
  headline: L(["Desarrollo full-stack", "y ciberseguridad."], ["Full-stack development", "and cybersecurity."]),
  footerAbout: L(
    "José Alejandro Gutiérrez Guerrero, Full-Stack Developer & Cybersecurity. Desarrollo de aplicaciones web y SaaS, pruebas de seguridad de aplicaciones y APIs, y herramientas open source.",
    "José Alejandro Gutiérrez Guerrero, Full-Stack Developer & Cybersecurity. Web and SaaS application development, application and API security testing, and open-source tools.",
  ),
  footerNote: L(
    "Todo lo publicado aquí se puede verificar. El estado de cada proyecto y herramienta se indica de forma explícita, y lo que no existe todavía no aparece como si existiera.",
    "Everything published here can be verified. The status of every project and tool is stated explicitly, and nothing that does not exist yet is shown as if it did.",
  ),
  location: L("Trabajo remoto · Disponible para proyectos en cualquier país", "Remote · Available for projects worldwide"),
  privacyPrefs: L("Preferencias de privacidad", "Privacy preferences"),
  privacy: L("Privacidad", "Privacy"),
  security: L("Seguridad", "Security"),
  engineering: L("Ingeniería", "Engineering"),
  lab: L("Laboratorio", "Lab"),
  verified: L("Verificado", "Verified"),
  authorized: L(
    "Solo trabajo sobre sistemas propios del cliente y con autorización escrita. Sin autorización no hay prueba.",
    "I only test systems the client owns, with written authorization. No authorization, no testing.",
  ),
};

// Status vocabulary. Every status is shown as text, never as colour alone.
export const STATUS = {
  production: L("En producción", "In production"),
  published: L("Publicado", "Published"),
  demo: L("Demo pública", "Public demo"),
  development: L("En desarrollo", "In development"),
  internal: L("Uso interno", "Internal use"),
  experimental: L("Experimental", "Experimental"),
  alpha: L("Alfa", "Alpha"),
  beta: L("Beta", "Beta"),
  stable: L("Estable", "Stable"),
  archived: L("Archivado", "Archived"),
  private: L("Privado", "Private"),
};
export const STATUS_TONE = {
  production: "ok",
  published: "ok",
  demo: "ok",
  stable: "ok",
  development: "warn",
  internal: "warn",
  experimental: "warn",
  alpha: "warn",
  beta: "warn",
  private: "plan",
  archived: "plan",
};

// Project categories (Projects section) — only categories with entries are shown.
export const PROJECT_CATEGORIES = {
  security: L("Ciberseguridad", "Cybersecurity"),
  web: L("Desarrollo web", "Web Development"),
  saas: L("SaaS y aplicaciones", "SaaS & Applications"),
  automation: L("Automatización", "Automation"),
  internal: L("Herramientas internas", "Internal Tools"),
};

// Tool categories (Open Source catalog) — only categories with entries are shown.
export const TOOL_CATEGORIES = {
  security: L("Herramientas de seguridad", "Security Tools"),
  networking: L("Redes", "Networking"),
  cli: L("CLI y utilidades", "CLI & Utilities"),
  devtools: L("Herramientas de desarrollo", "Developer Tools"),
  automation: L("Automatización", "Automation"),
};

// Old URL → new URL. Every entry points straight at the final URL (no chains).
// Used to generate redirect pages, dist/_redirects and docs/cloudflare-redirects.csv.
export const LEGACY_MAP = {
  "/soluciones/": "/es/services/",
  "/servicios/": "/es/services/",
  "/servicios/seguridad-aplicaciones/": "/es/services/application-security/",
  "/servicios/seguridad-apis/": "/es/services/api-security/",
  "/servicios/seguridad-nube/": "/es/services/infrastructure-security/",
  "/servicios/seguridad-ia/": "/es/services/ai-application-security/",
  "/servicios/desarrollo-web/": "/es/services/websites/",
  "/servicios/aplicaciones-web/": "/es/services/web-applications/",
  "/servicios/saas/": "/es/services/web-applications/",
  "/servicios/sistemas-de-gestion/": "/es/services/custom-systems/",
  "/servicios/apis-integraciones/": "/es/services/apis-integrations/",
  "/servicios/ia-automatizacion/": "/es/services/automation/",
  "/trabajo/": "/es/projects/",
  "/trabajo/prez/": "/es/projects/prez/",
  "/trabajo/barbus/": "/es/projects/barbus/",
  "/trabajo/crm-comercial/": "/es/projects/sales-crm/",
  "/trabajo/brisel-catalogo-mayorista/": "/es/projects/brisel-wholesale-catalog/",
  "/trabajo/costflow/": "/es/projects/costflow/",
  "/trabajo/consultorio-adulam/": "/es/projects/adulam-medical-practice/",
  "/trabajo/psicoquiz/": "/es/projects/psicoquiz/",
  "/trabajo/codegurex-com/": "/es/projects/codegurex-com/",
  "/trabajo/laboratorio-seguridad/": "/es/open-source/",
  "/productos/": "/es/projects/",
  "/productos/sentinel/": "/es/labs/",
  "/tecnologia/": "/es/engineering/",
  "/desarrollo-de-software-manta/": "/es/engineering/",
  "/nosotros/": "/es/about/",
  "/contacto/": "/es/contact/",
  "/privacidad/": "/es/privacy/",
  "/blog/": "/es/research/",
  "/blog/como-elegir-empresa-desarrollo-software-ecuador/": "/es/research/como-elegir-desarrollador-software/",
  "/blog/que-es-un-pentest-web/": "/es/research/que-es-un-pentest-web/",
  "/blog/row-level-security-supabase-saas/": "/es/research/row-level-security-supabase-saas/",
  "/blog/checklist-seguridad-pagina-web/": "/es/research/checklist-seguridad-pagina-web/",
  "/en/solutions/": "/en/services/",
  "/en/services/web-development/": "/en/services/websites/",
  "/en/services/saas-development/": "/en/services/web-applications/",
  "/en/services/business-systems/": "/en/services/custom-systems/",
  "/en/services/ai-automation/": "/en/services/automation/",
  "/en/services/ai-security/": "/en/services/ai-application-security/",
  "/en/services/cloud-security/": "/en/services/infrastructure-security/",
  "/en/work/": "/en/projects/",
  "/en/work/prez/": "/en/projects/prez/",
  "/en/work/barbus/": "/en/projects/barbus/",
  "/en/work/sales-crm/": "/en/projects/sales-crm/",
  "/en/work/brisel-wholesale-catalog/": "/en/projects/brisel-wholesale-catalog/",
  "/en/work/costflow/": "/en/projects/costflow/",
  "/en/work/adulam-medical-practice/": "/en/projects/adulam-medical-practice/",
  "/en/work/psicoquiz/": "/en/projects/psicoquiz/",
  "/en/work/codegurex-com/": "/en/projects/codegurex-com/",
  "/en/work/security-lab/": "/en/open-source/",
  "/en/products/": "/en/projects/",
  "/en/products/sentinel/": "/en/labs/",
  "/en/technology/": "/en/engineering/",
  "/en/software-development-ecuador/": "/en/engineering/",
  "/en/blog/": "/en/research/",
  "/en/blog/how-to-choose-a-software-development-company/": "/en/research/how-to-choose-a-software-developer/",
  "/en/blog/what-is-a-web-pentest/": "/en/research/what-is-a-web-pentest/",
  "/en/blog/supabase-row-level-security-saas/": "/en/research/supabase-row-level-security-saas/",
  "/en/blog/website-security-checklist/": "/en/research/website-security-checklist/",
  // URLs from the first version of the site.
  "/auditoria-web.html": "/es/services/websites/",
  "/seo-tecnico.html": "/es/services/websites/",
  "/rendimiento-web.html": "/es/services/websites/",
  "/seguridad-web.html": "/es/services/application-security/",
  "/seguridad-aplicaciones-ia.html": "/es/services/ai-application-security/",
  "/seguridad-agentes-ia.html": "/es/services/ai-application-security/",
  "/seguridad-apis.html": "/es/services/api-security/",
  "/hardening-infraestructura-nube.html": "/es/services/infrastructure-security/",
  "/codegurex-sentinel.html": "/es/labs/",
  "/caso-codegurex.html": "/es/projects/codegurex-com/",
  "/nosotros.html": "/es/about/",
  "/fundador.html": "/es/about/",
  "/contacto.html": "/es/contact/",
  "/privacidad.html": "/es/privacy/",
};
