# Lista de temas para artículos

Se publican por orden, salvo que haya una novedad de actualidad (ver `ARTICLES_PLAYBOOK.md`). Al publicar un tema, márcalo con `[x]`, la fecha y el `id` del artículo. Añade temas nuevos al final.

Palabra clave principal entre paréntesis (ES / EN).

## Next.js y React
- [ ] Cómo proteger las Server Actions de Next.js: autenticación, autorización y validación con Zod (server actions seguridad / secure next.js server actions)
- [ ] Cabeceras de seguridad y Content Security Policy en Next.js sin romper la web (csp next.js / next.js content security policy)
- [ ] Autenticación en el middleware de Next.js: qué protege y qué no (middleware next.js autenticación / next.js middleware auth)
- [ ] Variables de entorno en Next.js: qué llega al navegador y cómo evitar filtrar secretos (variables de entorno next.js / next.js environment variables security)

## Supabase y PostgreSQL
- [ ] Supabase Storage: políticas para que cada usuario solo vea sus archivos (supabase storage políticas / supabase storage policies)
- [ ] Cómo probar políticas de Row Level Security con pgTAP (probar rls supabase / test supabase rls policies pgtap)
- [ ] Roles y permisos en un SaaS con Supabase: owner, admin y member (roles supabase / supabase role based access control)
- [ ] service_role en Supabase: cuándo usarla y por qué nunca en el frontend (supabase service role key / supabase service_role security)
- [ ] Funciones SECURITY DEFINER en PostgreSQL: riesgos y cómo escribirlas bien (security definer postgresql / postgres security definer functions)

## Seguridad de APIs (OWASP API Top 10)
- [ ] BOLA/IDOR en APIs: cómo detectarlo y corregirlo (vulnerabilidad idor / bola idor api)
- [ ] Rate limiting en una API con Next.js o Supabase Edge Functions (rate limiting api / rate limiting next.js api)
- [ ] Validación de entrada en APIs con Zod: errores comunes (validación api zod / api input validation zod)
- [ ] Mass assignment: cuando el cliente puede cambiar campos que no debería (mass assignment api / mass assignment vulnerability)
- [ ] JWT: errores comunes al validar tokens en una API (validar jwt / jwt validation mistakes)

## Seguridad de aplicaciones con IA
- [ ] Prompt injection en aplicaciones con LLM: ejemplos y defensas (prompt injection / prompt injection defense)
- [ ] OWASP Top 10 para aplicaciones LLM explicado con ejemplos (owasp llm top 10)
- [ ] Cómo evitar que un chatbot filtre datos de otros usuarios (chatbot fuga de datos / llm data leakage rag)

## DevOps y CI/CD
- [ ] Secretos en GitHub Actions: errores comunes y cómo evitarlos (secretos github actions / github actions secrets security)
- [ ] Dependabot y npm audit: cómo gestionar vulnerabilidades en dependencias (npm audit / manage npm vulnerabilities)
- [ ] Tests end-to-end con Playwright para flujos de login (playwright login test / playwright authentication testing)
- [ ] Desplegar un sitio estático con GitHub Pages y Cloudflare: HTTPS, caché y redirecciones (github pages cloudflare)

## Seguridad web general
- [ ] Cookies seguras: HttpOnly, Secure y SameSite explicados (cookies seguras / secure cookie flags)
- [ ] CORS explicado: por qué tu API da error y cómo configurarlo bien (cors error / cors explained)
- [ ] Subida de archivos segura en una aplicación web (subida de archivos segura / secure file upload)
- [ ] Cómo guardar contraseñas correctamente: bcrypt y Argon2 (hash contraseñas / password hashing argon2)
