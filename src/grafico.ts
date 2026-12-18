import { demo } from "./escada.ts";

/** Deterministic SVG: ladder rungs on a log distance axis. */
export function graficoSvg(): string {
  const rows = demo().rungs;
  const labels = ["Parallax", "Cepheids", "Type Ia SN", "Hubble flow"];
  let bars = "";
  rows.forEach((r, i) => {
    const y = 400 - i * 84;
    const wdt = 120 + Math.log10(r.parsecs) * 62;
    bars += `<rect x="90" y="${y}" width="${wdt.toFixed(1)}" height="52" rx="14" fill="#93c5fd" opacity="${(0.45 + i * 0.16).toFixed(2)}"/>`;
    bars += `<text x="110" y="${y + 34}" fill="#0b1020" font-size="19" font-family="monospace" font-weight="bold">${labels[i]}</text>`;
    bars += `<text x="${(105 + wdt).toFixed(1)}" y="${y + 34}" fill="#bfdbfe" font-size="17" font-family="monospace">${r.megaparsecs >= 0.01 ? r.megaparsecs.toFixed(2) + " Mpc" : r.parsecs.toFixed(1) + " pc"}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 520"><rect width="900" height="520" fill="#0b1020"/>` +
    `<text x="90" y="52" fill="#93c5fd" font-size="26" font-family="monospace">Cosmic Distance Ladder — climbing the rungs (log)</text>` +
    bars + `</svg>\n`;
}
