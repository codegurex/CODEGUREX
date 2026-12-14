import { L } from "./site.mjs";

// Titles (30–60 characters) and descriptions (110–165 characters) for the static pages.
// Detail pages (services, tools, projects, articles) build theirs from their own data.
export const PAGE_SEO = {
  home: {
    title: L("CodeGurex — Ciberseguridad, ingeniería y open source", "CodeGurex — Cybersecurity, engineering and open source"),
    description: L(
      "Práctica técnica independiente de José Gutiérrez en Manta, Ecuador: seguridad de aplicaciones y APIs, herramientas de código abierto e ingeniería de software.",
      "Independent technology practice of José Gutiérrez in Manta, Ecuador: application and API security, open-source tools and software engineering.",
    ),
  },
  cybersecurity: {
    title: L("Ciberseguridad de aplicaciones y APIs | CodeGurex", "Application and API security | CodeGurex"),
    description: L(
      "Revisiones de seguridad autorizadas para aplicaciones web, APIs, infraestructura web y funciones con IA, con alcance escrito, evidencia y límites claros.",
      "Authorized security reviews for web applications, APIs, web infrastructure and AI features, with a written scope, evidence and clear limitations.",
    ),
    h1: L("Seguridad para aplicaciones web, APIs e infraestructura", "Security for web applications, APIs and infrastructure"),
  },
  services: {
    title: L("Servicios de seguridad e ingeniería | CodeGurex", "Security and engineering services | CodeGurex"),
    description: L(
      "Servicios de seguridad de aplicaciones, APIs, infraestructura e IA, y servicios de ingeniería de software: alcance, método, entregables y limitaciones.",
      "Application, API, infrastructure and AI security services, plus software engineering services: scope, method, deliverables and limitations for each.",
    ),
    h1: L("Servicios", "Services"),
  },
  openSource: {
    title: L("Herramientas de seguridad open source | CodeGurex", "Open-source security tools | CodeGurex"),
    description: L(
      "Catálogo de herramientas de seguridad y redes de código abierto, verificado contra GitHub: estado, lenguaje, licencia, versión e instalación de cada una.",
      "Catalog of open-source security and networking tools, verified against GitHub: status, language, license, version and installation for each one.",
    ),
    h1: L("Herramientas de código abierto", "Open-source tools"),
  },
  projects: {
    title: L("Proyectos de software y seguridad | CodeGurex", "Software and security projects | CodeGurex"),
    description: L(
      "Proyectos reales de software, SaaS y seguridad con su estado verificable: qué problema resuelven, cómo están construidos y qué evidencia los respalda.",
      "Real software, SaaS and security projects with a verifiable status: the problem each one solves, how it is built and the evidence behind it.",
    ),
    h1: L("Proyectos", "Projects"),
  },
  research: {
    title: L("Investigación en seguridad y software | CodeGurex", "Security and software research | CodeGurex"),
    description: L(
      "Artículos técnicos sobre seguridad de aplicaciones, Row Level Security, pentesting web y desarrollo de software, escritos desde proyectos reales.",
      "Technical articles on application security, Row Level Security, web pentesting and software development, written from real projects.",
    ),
    h1: L("Investigación", "Research"),
  },
  labs: {
    title: L("Laboratorio y experimentos de seguridad | CodeGurex", "Security lab and experiments | CodeGurex"),
    description: L(
      "Experimentos y herramientas internas de seguridad defensiva que todavía no son públicas, y lo que estoy estudiando. Sin promesas de producto ni fechas.",
      "Defensive security experiments and internal tools that are not public yet, and what I am studying. No product promises and no dates.",
    ),
    h1: L("Laboratorio", "Labs"),
  },
  engineering: {
    title: L("Ingeniería de software segura | CodeGurex", "Secure software engineering | CodeGurex"),
    description: L(
      "Sitios web, aplicaciones SaaS y sistemas a medida con autorización en la base de datos, pruebas automatizadas y despliegue verificable. Desde Manta, Ecuador.",
      "Websites, SaaS applications and custom systems with database-level authorization, automated tests and verifiable deployment. From Manta, Ecuador.",
    ),
    h1: L("Ingeniería de software", "Software engineering"),
  },
  about: {
    title: L("Sobre José Gutiérrez, fundador de CodeGurex", "About José Gutiérrez, founder of CodeGurex"),
    description: L(
      "Soy José Alejandro Gutiérrez Guerrero, desarrollador de software autodidacta en Manta, Ecuador, enfocado en seguridad de aplicaciones y código abierto.",
      "I am José Alejandro Gutiérrez Guerrero, a self-taught software developer in Manta, Ecuador, focused on application security and open source.",
    ),
    h1: L("Sobre mí", "About me"),
  },
  contact: {
    title: L("Contacto para seguridad o desarrollo | CodeGurex", "Contact for security or development | CodeGurex"),
    description: L(
      "Solicita una revisión de seguridad autorizada o un proyecto de software. El formulario prepara el mensaje en tu dispositivo y no almacena lo que escribes.",
      "Request an authorized security review or a software project. The form prepares the message on your device and does not store what you type.",
    ),
    h1: L("Contacto", "Contact"),
  },
  privacy: {
    title: L("Política de privacidad de codegurex.com", "Privacy policy for codegurex.com"),
    description: L(
      "Qué datos puede recibir codegurex.com, para qué se usan, qué proveedores intervienen, cuánto tiempo se conservan y cómo ejercer tus derechos.",
      "What data codegurex.com may receive, what it is used for, which providers are involved, how long it is kept and how to exercise your rights.",
    ),
    h1: L("Política de privacidad", "Privacy policy"),
  },
};

export const meta = (key, lang) => ({ title: PAGE_SEO[key].title[lang], description: PAGE_SEO[key].description[lang] });

// Project pages: title and descriptive H1.
export const WORK_SEO = {
  prez: {
    title: L("PREZ: plataforma de entrenamiento con Next.js y Supabase", "PREZ: training platform built with Next.js & Supabase"),
    h1: L("PREZ: plataforma de entrenamiento y nutrición deportiva", "PREZ: training and sports-nutrition platform"),
  },
  barbus: {
    title: L("BARBUS: software de gestión para barberías | CodeGurex", "BARBUS: barbershop management software | CodeGurex"),
    h1: L("BARBUS: software de gestión para barberías", "BARBUS: barbershop management software"),
  },
  crm: {
    title: L("CRM de ventas a medida para un fabricante | CodeGurex", "Custom sales CRM for a manufacturer | CodeGurex"),
    h1: L("CRM de ventas a medida para un fabricante ecuatoriano", "Custom sales CRM for an Ecuadorian manufacturer"),
  },
  brisel: {
    title: L("BRISEL: catálogo mayorista con pedido por WhatsApp", "BRISEL: wholesale catalog with WhatsApp orders"),
    h1: L("BRISEL: catálogo web mayorista de ropa con pedido por WhatsApp", "BRISEL: wholesale clothing catalog with WhatsApp ordering"),
  },
  costflow: {
    title: L("CostFlow: sistema de inventario y fiados | CodeGurex", "CostFlow: inventory & store-credit SaaS | CodeGurex"),
    h1: L("CostFlow: sistema de ventas, inventario y fiados para pequeños negocios", "CostFlow: sales, inventory and store-credit system for small businesses"),
  },
  adulam: {
    title: L("Página web para consultorio médico en Manta | CodeGurex", "Medical practice website in Ecuador | CodeGurex"),
    h1: L("Página web para el Consultorio Médico Familiar ADULAM en Manta", "Website for the ADULAM family medical practice in Manta"),
  },
  psicoquiz: {
    title: L("PsicoQuiz: app web educativa de psicopatología", "PsicoQuiz: educational web app | CodeGurex"),
    h1: L("PsicoQuiz: aplicación web para estudiar psicopatología", "PsicoQuiz: a web app for studying psychopathology"),
  },
  "codegurex-com": {
    title: L("Rediseño de CodeGurex.com: velocidad y seguridad", "CodeGurex.com redesign: speed and security"),
    h1: L("CodeGurex.com: rendimiento, SEO y seguridad en un sitio estático", "CodeGurex.com: performance, SEO and security on a static site"),
  },
};
