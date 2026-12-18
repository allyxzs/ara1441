import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { PAGE } from "../src/pagina.ts";
import { makeServer } from "../src/servidor.ts";

function keys(lang: string): Set<string> {
  const block = PAGE.split(lang + ":{")[1].split("\n}")[0];
  return new Set([...block.matchAll(/"([a-z0-9]+)":/g)].map((m) => m[1]));
}
test("trilingual dictionaries share keys", () => {
  const en = keys("en"), pt = keys("pt"), es = keys("es");
  assert.ok(en.size >= 18, String(en.size));
  assert.deepEqual([...pt].sort(), [...en].sort());
  assert.deepEqual([...es].sort(), [...en].sort());
  for (const s of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "ara1441-lang", "localStorage"]) {
    assert.ok(PAGE.includes(s), s);
  }
});
test("readmes exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) assert.ok(existsSync(f), f);
  const en = readFileSync("README.md", "utf-8");
  assert.ok(en.includes("README.pt-BR.md") && en.includes("README.es.md"));
});
test("health, demo and distance API", async () => {
  const srv = makeServer();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const port = (srv.address() as any).port;
  try {
    const health = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json();
    assert.deepEqual(health, { ok: true, agente: "ara1441", porta: 14410 });
    const demo = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json();
    assert.equal(demo.rungs.length, 4);
    const d = await (await fetch(`http://127.0.0.1:${port}/api/distance`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ method: "parallax", parallax_mas: 50 }),
    })).json();
    assert.equal(d.parsecs, 20);
  } finally {
    srv.close();
  }
});
