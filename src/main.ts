import { readFileSync, writeFileSync } from "node:fs";
import { analyze, demo } from "./escada.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

const VERSION = "1.0.0";
const HEAD: Record<string, string> = {
  en: "Cosmic Distance Ladder — demo (2026-12-18)",
  pt: "Escada de Distâncias Cósmicas — demo (2026-12-18)",
  es: "Escalera de Distancias Cósmicas — demo (2026-12-18)",
};

function fmt(mpc: number, pc: number): string {
  return mpc >= 0.001 ? `${mpc.toFixed(3)} Mpc` : `${pc.toFixed(2)} pc`;
}

export function main(argv: string[]): number {
  const args = [...argv];
  let lang = "en";
  const i = args.indexOf("--lang");
  if (i >= 0) { lang = args[i + 1]; args.splice(i, 2); }
  if (!HEAD[lang]) { console.error("lang must be en|pt|es"); return 2; }
  const cmd = args[0] || "demo";
  if (cmd === "--version") { console.log(`ara1441 ${VERSION}`); return 0; }
  if (cmd === "demo") {
    console.log(HEAD[lang]);
    for (const r of demo().rungs) {
      console.log(`  ${r.label.padEnd(38)} ${fmt(r.megaparsecs, r.parsecs).padStart(12)}  (${r.rung})`);
    }
    return 0;
  }
  if (cmd === "distance") {
    if (!args[1]) { console.error("usage: distance <file.json>"); return 2; }
    const input = JSON.parse(readFileSync(args[1], "utf-8"));
    console.log(JSON.stringify(analyze(input), null, 2));
    return 0;
  }
  if (cmd === "grafico") {
    const svg = graficoSvg();
    if (args[1]) writeFileSync(args[1], svg); else process.stdout.write(svg);
    return 0;
  }
  if (cmd === "serve") { serve(); return 0; }
  console.error("usage: demo | distance <file.json> | grafico [path] | serve | --version");
  return 2;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  process.exitCode = main(process.argv.slice(2));
}
