import { createServer } from "node:http";
import { analyze, demo } from "./escada.ts";
import { PAGE } from "./pagina.ts";

export const PORT = 14410;

function json(res: any, code: number, value: unknown): void {
  const body = JSON.stringify(value);
  res.writeHead(code, { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(body) });
  res.end(body);
}

export function makeServer() {
  return createServer((req: any, res: any) => {
    const url = req.url || "/";
    if (req.method === "GET" && url === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(PAGE);
    } else if (req.method === "GET" && url === "/api/health") {
      json(res, 200, { ok: true, agente: "ara1441", porta: PORT });
    } else if (req.method === "GET" && url === "/api/demo") {
      json(res, 200, demo());
    } else if (req.method === "POST" && url === "/api/distance") {
      let data = "";
      req.on("data", (c: any) => { data += c; });
      req.on("end", () => {
        try {
          json(res, 200, analyze(JSON.parse(data || "{}")));
        } catch (e) {
          json(res, 400, { error: String((e as Error).message || e) });
        }
      });
    } else {
      json(res, 404, { error: "not found" });
    }
  });
}

export function serve(): void {
  makeServer().listen(PORT, "127.0.0.1", () => {
    console.log(`ARA 1441 Cosmic Distance Ladder at http://127.0.0.1:${PORT}`);
  });
}
