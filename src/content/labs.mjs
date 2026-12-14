import { L } from "./site.mjs";

// Labs: experiments and internal tools whose code is private or not ready to publish.
// Only what can be stated without exposing private code is published here.
export const LABS = [
  {
    id: "blue-sentinel",
    name: "Blue Sentinel",
    status: "private",
    kind: L("Analizador defensivo de registros de autenticación", "Defensive authentication-log analyser"),
    summary: L(
      "Procesa registros de autenticación, detecta patrones de fuerza bruta y genera evidencia estructurada en JSON.",
      "Processes authentication logs, detects brute-force patterns and produces structured JSON evidence.",
    ),
    learned: L(
      "Convertir registros crudos en evidencia que otra persona u otra herramienta pueda revisar.",
      "Turning raw logs into evidence that another person or tool can review.",
    ),
    facts: [
      [L("Lenguaje", "Language"), "Python"],
      [L("Pruebas", "Tests"), L("Pruebas unitarias", "Unit tests")],
      [L("Código", "Code"), L("Privado; no publicado todavía", "Private; not published yet")],
    ],
  },
];

// What I am studying. Nothing here is presented as obtained.
export const LEARNING = ["CompTIA Security+", "eJPT (INE Security)", "Cisco Networking Academy", "TryHackMe"];
