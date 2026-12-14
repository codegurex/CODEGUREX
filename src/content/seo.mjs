import { L } from "./site.mjs";

// Titles (30–60 characters) and descriptions (110–165 characters) for the static pages.
// Detail pages (services, tools, projects, articles) build theirs from their own data.
export const PAGE_SEO = {
  home: {
    title: L("José Gutiérrez — Desarrollo full-stack y ciberseguridad", "José Gutiérrez — Full-Stack Developer & Cybersecurity"),
    description: L(
      "Full-Stack Developer & Cybersecurity: desarrollo de aplicaciones web y SaaS con Next.js y Supabase, pruebas de seguridad de aplicaciones y APIs basadas en OWASP.",
      "Full-Stack Developer & Cybersecurity: web and SaaS development with Next.js and Supabase, plus OWASP-based web application and API security testing.",
    ),
  },
  cybersecurity: {
    title: L("Pruebas de seguridad web y APIs (OWASP) | CodeGurex", "Web App & API Security Testing (OWASP) | CodeGurex"),
    description: L(
      "Pruebas de seguridad autorizadas para aplicaciones web, APIs REST, infraestructura cloud y aplicaciones con IA, basadas en OWASP ASVS, WSTG y API Security Top 10.",
      "Authorized security testing for web applications, REST APIs, cloud infrastructure and AI applications, based on OWASP ASVS, WSTG and the API Security Top 10.",
    ),
    h1: L("Pruebas de seguridad para aplicaciones web, APIs e infraestructura", "Security testing for web applications, APIs and infrastructure"),
  },
  services: {
    title: L("Servicios de desarrollo y ciberseguridad | CodeGurex", "Development & Cybersecurity Services | CodeGurex"),
    description: L(
      "Servicios de ciberseguridad (pruebas de seguridad web, APIs, cloud e IA) y de desarrollo full-stack (sitios, SaaS, software a medida, APIs y automatización).",
      "Cybersecurity services (web, API, cloud and AI security testing) and full-stack development services (websites, SaaS, custom software, APIs and automation).",
    ),
    h1: L("Servicios", "Services"),
  },
  openSource: {
    title: L("Herramientas de seguridad open source | CodeGurex", "Open-Source Security Tools | CodeGurex"),
    description: L(
      "Herramientas open source de ciberseguridad y redes escritas en Python: gestor de contraseñas, detector de phishing y escáner de puertos, verificadas contra GitHub.",
      "Open-source cybersecurity and networking tools written in Python: password manager, phishing detector and port scanner, verified against GitHub.",
    ),
    h1: L("Herramientas open source", "Open-source tools"),
  },
  projects: {
    title: L("Portafolio: proyectos web, SaaS y seguridad | CodeGurex", "Portfolio: Web, SaaS & Security Projects | CodeGurex"),
    description: L(
      "Portafolio de proyectos full-stack: plataformas SaaS, sitios web y aplicaciones con Next.js, Supabase y PostgreSQL, con estado, stack y evidencia de cada uno.",
      "Full-stack project portfolio: SaaS platforms, websites and applications built with Next.js, Supabase and PostgreSQL, with the status, stack and evidence of each.",
    ),
    h1: L("Proyectos", "Projects"),
  },
  research: {
    title: L("Artículos de ciberseguridad y desarrollo | CodeGurex", "Cybersecurity & Development Articles | CodeGurex"),
    description: L(
      "Artículos técnicos sobre seguridad de aplicaciones, Row Level Security en Supabase, pentesting web y desarrollo de software, escritos desde proyectos reales.",
      "Technical articles on application security, Row Level Security in Supabase, web penetration testing and software development, written from real projects.",
    ),
    h1: L("Artículos", "Articles"),
  },
  labs: {
    title: L("Laboratorio de ciberseguridad defensiva | CodeGurex", "Defensive Security Lab | CodeGurex"),
    description: L(
      "Proyectos de ciberseguridad defensiva en desarrollo, como detección de fuerza bruta en logs de autenticación, y la formación técnica en curso.",
      "Defensive cybersecurity projects in progress, such as brute-force detection in authentication logs, and ongoing technical training.",
    ),
    h1: L("Laboratorio", "Labs"),
  },
  engineering: {
    title: L("Desarrollo full-stack: Next.js y Supabase | CodeGurex", "Full-Stack Development: Next.js & Supabase | CodeGurex"),
    description: L(
      "Desarrollo full-stack de aplicaciones web y SaaS con Next.js, React, TypeScript, Supabase y PostgreSQL: Row Level Security, pruebas automatizadas y CI/CD.",
      "Full-stack web and SaaS development with Next.js, React, TypeScript, Supabase and PostgreSQL: Row Level Security, automated testing and CI/CD.",
    ),
    h1: L("Desarrollo", "Development"),
  },
  about: {
    title: L("Sobre José Gutiérrez — Full-Stack Developer & Cybersecurity", "About José Gutiérrez — Full-Stack & Cybersecurity"),
    description: L(
      "José Alejandro Gutiérrez Guerrero, Full-Stack Developer & Cybersecurity. Desarrollo de software para clientes desde 2022, seguridad de aplicaciones y open source.",
      "José Alejandro Gutiérrez Guerrero, Full-Stack Developer & Cybersecurity. Building software for clients since 2022, application security and open source.",
    ),
    h1: L("Sobre mí", "About me"),
  },
  contact: {
    title: L("Contacto: desarrollo y ciberseguridad | CodeGurex", "Contact: Development & Cybersecurity | CodeGurex"),
    description: L(
      "Solicita un proyecto de desarrollo full-stack o una evaluación de seguridad de tu aplicación web o API. El formulario prepara el mensaje en tu dispositivo.",
      "Request a full-stack development project or a security assessment of your web application or API. The form prepares the message on your device.",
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
    h1: L("CRM de ventas a medida para un fabricante", "Custom sales CRM for a manufacturer"),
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
    title: L("Página web para consultorio médico familiar | CodeGurex", "Family medical practice website | CodeGurex"),
    h1: L("Página web para el Consultorio Médico Familiar ADULAM", "Website for the ADULAM family medical practice"),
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

// Service pages: titles aimed at what people search for, in any country.
export const SERVICE_SEO = {
  "application-security": L("Pruebas de seguridad de aplicaciones web | CodeGurex", "Web Application Security Testing | CodeGurex"),
  "api-security": L("Pruebas de seguridad de APIs REST | CodeGurex", "API Security Testing (REST & Supabase) | CodeGurex"),
  "infrastructure-security": L("Seguridad de infraestructura web y cloud | CodeGurex", "Web & Cloud Infrastructure Security | CodeGurex"),
  "ai-application-security": L("Seguridad de aplicaciones con IA y LLM | CodeGurex", "LLM & AI Application Security Review | CodeGurex"),
  websites: L("Desarrollo de sitios web profesionales | CodeGurex", "Professional Website Development | CodeGurex"),
  "web-applications": L("Desarrollo de aplicaciones web y SaaS | CodeGurex", "Web App & SaaS Development | CodeGurex"),
  "custom-systems": L("Desarrollo de software a medida | CodeGurex", "Custom Software Development | CodeGurex"),
  "apis-integrations": L("Desarrollo de APIs e integraciones | CodeGurex", "API Development & Integrations | CodeGurex"),
  automation: L("Automatización de procesos de negocio | CodeGurex", "Business Process Automation | CodeGurex"),
};
