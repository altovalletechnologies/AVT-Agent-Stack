#!/usr/bin/env node
// CLI determinista mínima del Alto Valle Agent Stack v0.
// Extrae lo mecánico a código, como pide la norma v7:
// "extract out the deterministic parts and turn that into code" [F10 · 21:20]
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const requeridos = [
  "README.md",
  "00-norma/origen.md",
  "01-preflight/preflight.md",
  "02-entorno/feature-map.md",
  "03-verificacion/oracle.md",
  "04-agentes/roles.md",
  "05-evidencia/plantilla-evidencia.md",
  "06-metricas/metricas.md",
  "07-skills/recall.md",
];
const patronSecreto = /(sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----)/;

let fallas = 0;
let pendientes = 0;

for (const rel of requeridos) {
  if (!existsSync(join(raiz, rel))) {
    console.error(`FALTA  ${rel}`);
    fallas++;
  }
}

function recorrer(dir) {
  for (const nombre of readdirSync(dir)) {
    const ruta = join(dir, nombre);
    if (statSync(ruta).isDirectory()) recorrer(ruta);
    else if (/\.(md|mjs|json)$/.test(nombre) && nombre !== "verificar.mjs") {
      const texto = readFileSync(ruta, "utf8");
      if (patronSecreto.test(texto)) {
        console.error(`SECRETO SOSPECHOSO en ${ruta.replace(raiz + "/", "")}`);
        fallas++;
      }
      const n = (texto.match(/PENDIENTE/g) || []).length;
      if (n > 0) {
        console.log(`PENDIENTES ${n} en ${ruta.replace(raiz + "/", "")}`);
        pendientes += n;
      }
    }
  }
}
recorrer(raiz);

console.log(`\nArchivos requeridos: ${requeridos.length} · fallas: ${fallas} · pendientes por completar: ${pendientes}`);
console.log(fallas === 0 ? "PASA (estructura sana; los pendientes son trabajo del Sr. Bagli y su equipo)" : "NO PASA");
process.exit(fallas === 0 ? 0 : 1);
