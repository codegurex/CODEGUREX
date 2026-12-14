import { L } from "./site.mjs";

// Open source catalog. GitHub is the source of truth: every field below was checked
// against the public repository on `verified`. Unknown values stay null and are shown
// as such ("no release published", "no LICENSE file") — never guessed.
//
// status: experimental | alpha | beta | stable | archived
// release: null until a GitHub Release exists; then { tag, url, date }.
export const TOOLS = [
  {
    slug: "password-manager",
    name: L("Gestor de contraseñas CLI", "CLI password manager"),
    repoName: "Gestor-Contrase-as",
    category: "security",
    status: "experimental",
    purpose: "educational",
    summary: L(
      "Bóveda local de contraseñas en la terminal, cifrada con Fernet y una clave derivada con PBKDF2-HMAC-SHA256 (480.000 iteraciones).",
      "A local password vault for the terminal, encrypted with Fernet and a key derived with PBKDF2-HMAC-SHA256 (480,000 iterations).",
    ),
    problem: L(
      "Entender cómo un gestor de contraseñas protege una bóveda: derivación de clave, sal, cifrado autenticado y por qué la contraseña maestra nunca se guarda.",
      "Understand how a password manager protects a vault: key derivation, salt, authenticated encryption and why the master password is never stored.",
    ),
    features: [
      L("Contraseña maestra nunca almacenada; se verifica con un valor cifrado", "Master password never stored; verified with an encrypted value"),
      L("Sal aleatoria por bóveda y clave derivada con PBKDF2 (480.000 iteraciones)", "Random per-vault salt and a PBKDF2-derived key (480,000 iterations)"),
      L("Generador de contraseñas con el módulo secrets", "Password generator using the secrets module"),
      L("Menú interactivo: añadir, consultar, listar y eliminar entradas", "Interactive menu: add, view, list and delete entries"),
    ],
    limits: [
      L("Proyecto didáctico: no sustituye a un gestor auditado como Bitwarden o KeePassXC.", "Educational project: it does not replace an audited manager such as Bitwarden or KeePassXC."),
      L("Sin sincronización, bloqueo por inactividad, 2FA ni comprobación de filtraciones.", "No sync, inactivity lock, 2FA or breach checks."),
      L("El código no ha tenido una auditoría externa.", "The code has not had an external audit."),
    ],
    languages: ["Python"],
    requires: ["Python 3.8+", "cryptography"],
    install: `git clone https://github.com/gurexdev/Gestor-Contrase-as.git
cd Gestor-Contrase-as
python3 -m pip install cryptography
python3 gestor_contrasenas.py`,
    code: `def derivar_clave(contrasena_maestra: str, salt: bytes) -> bytes:
    kdf = PBKDF2HMAC(
        algorithm=hashes.SHA256(),
        length=32,
        salt=salt,
        iterations=ITERACIONES,  # 480_000
    )
    clave_bruta = kdf.derive(contrasena_maestra.encode("utf-8"))
    return base64.urlsafe_b64encode(clave_bruta)`,
    codeFile: "gestor_contrasenas.py",
    version: null,
    release: null,
    license: null,
    licenseNote: L("El README menciona MIT, pero el repositorio no tiene archivo LICENSE.", "The README mentions MIT, but the repository has no LICENSE file."),
    docs: "README",
    updated: "2026-05-21",
    verified: "2026-12-14",
    authorization: false,
  },
  {
    slug: "phishing-detector",
    name: L("Detector de phishing", "Phishing detector"),
    repoName: "Detector-Phishing",
    category: "security",
    status: "experimental",
    purpose: "educational",
    summary: L(
      "Herramienta de línea de comandos que analiza URLs y correos con reglas heurísticas y explica cada señal de riesgo que encuentra.",
      "A command-line tool that analyses URLs and emails with heuristic rules and explains every risk signal it finds.",
    ),
    problem: L(
      "Mostrar qué señales delatan un enlace o un correo fraudulento —homógrafos, acortadores, IP literal, dominios sospechosos, urgencia— y por qué las reglas solas no bastan.",
      "Show which signals give away a fraudulent link or email —homographs, shorteners, literal IPs, suspicious domains, urgency— and why rules alone are not enough.",
    ),
    features: [
      L("Puntuación de riesgo con la lista de señales que la justifican", "Risk score with the list of signals behind it"),
      L("Detección de homógrafos, acortadores, IP literal y TLD de riesgo", "Detection of homographs, shorteners, literal IPs and risky TLDs"),
      L("Análisis de texto de correos pegados o leídos desde archivo", "Analysis of email text pasted in or read from a file"),
      L("Solo biblioteca estándar de Python", "Python standard library only"),
    ],
    limits: [
      L("Basado en reglas: un atacante que las conozca puede esquivarlas.", "Rule-based: an attacker who knows the rules can evade them."),
      L("No descarga páginas, no sigue redirecciones y no revisa SPF, DKIM ni DMARC.", "It does not fetch pages, follow redirects or check SPF, DKIM or DMARC."),
      L("No es un filtro de correo para producción.", "It is not a production email filter."),
    ],
    languages: ["Python"],
    requires: ["Python 3.8+"],
    install: `git clone https://github.com/gurexdev/Detector-Phishing.git
cd Detector-Phishing
python3 detector_phishing.py`,
    code: null,
    version: null,
    release: null,
    license: null,
    licenseNote: L("El README menciona MIT, pero el repositorio no tiene archivo LICENSE.", "The README mentions MIT, but the repository has no LICENSE file."),
    docs: "README",
    updated: "2026-05-22",
    verified: "2026-12-14",
    authorization: false,
  },
  {
    slug: "port-scanner",
    name: L("Escáner de puertos TCP", "TCP port scanner"),
    repoName: "Esc-ner-Puertos",
    category: "networking",
    status: "experimental",
    purpose: "educational",
    summary: L(
      "Escáner de puertos TCP concurrente en Python puro, pensado para aprender cómo funciona un escaneo de conexión completa.",
      "A concurrent TCP port scanner in pure Python, built to learn how a full-connect scan works.",
    ),
    problem: L(
      "Entender qué hace realmente un escáner: abrir conexiones, medir tiempos de espera, paralelizar y reconocer servicios comunes, antes de usar herramientas profesionales como Nmap.",
      "Understand what a scanner actually does: open connections, handle timeouts, run in parallel and recognise common services, before using professional tools such as Nmap.",
    ),
    features: [
      L("Escaneo TCP de conexión completa con sockets nativos", "Full-connect TCP scanning with native sockets"),
      L("Concurrencia con ThreadPoolExecutor", "Concurrency with ThreadPoolExecutor"),
      L("Reconoce los servicios de puertos comunes", "Recognises the services behind common ports"),
      L("Sin dependencias externas", "No external dependencies"),
    ],
    limits: [
      L("Solo TCP: sin UDP, escaneo SYN, detección de versiones ni de sistema operativo.", "TCP only: no UDP, SYN scanning, version or OS detection."),
      L("Didáctico: para trabajo real, Nmap.", "Educational: for real work, use Nmap."),
    ],
    languages: ["Python"],
    requires: ["Python 3.8+"],
    install: `git clone https://github.com/gurexdev/Esc-ner-Puertos.git
cd Esc-ner-Puertos
python3 escaner_puertos.py`,
    code: null,
    version: null,
    release: null,
    license: null,
    licenseNote: L("El README menciona MIT, pero el repositorio no tiene archivo LICENSE.", "The README mentions MIT, but the repository has no LICENSE file."),
    docs: "README",
    updated: "2026-05-21",
    verified: "2026-12-14",
    // Scanning third-party hosts without permission can be illegal.
    authorization: true,
  },
];

export const PURPOSE = {
  educational: L("Educativo", "Educational"),
  production: L("Uso real", "Production use"),
};

export const repoUrl = (tool) => `https://github.com/gurexdev/${tool.repoName}`;
