import { test } from "node:test";
import assert from "node:assert/strict";
import { parallax, cepheid, typeIa, hubble, distanceModulus, analyze, demo, rungFor } from "../src/escada.ts";
import { graficoSvg } from "../src/grafico.ts";

test("parallax 100 mas = 10 pc", () => {
  const d = parallax(100);
  assert.equal(d.parsecs, 10);
  assert.ok(Math.abs(d.lightYears - 32.6156) < 1e-6);
  assert.equal(d.rung, "parallax");
});
test("distance modulus zero point", () => {
  assert.ok(Math.abs(distanceModulus(5, 5).parsecs - 10) < 1e-9);
});
test("cepheid longer period is brighter/farther at same m", () => {
  assert.ok(cepheid(50, 24).parsecs > cepheid(10, 24).parsecs);
});
test("type Ia m=16 is about 112 Mpc", () => {
  const d = typeIa(16);
  assert.ok(d.megaparsecs > 100 && d.megaparsecs < 125, String(d.megaparsecs));
});
test("hubble 7000 km/s at H0=70 is 100 Mpc", () => {
  assert.equal(hubble(7000).megaparsecs, 100);
});
test("rungs by scale", () => {
  assert.equal(rungFor(10), "parallax");
  assert.equal(rungFor(2e9), "hubble-flow");
});
test("analyze validates", () => {
  assert.throws(() => analyze({ method: "nope" }));
  assert.throws(() => parallax(0));
});
test("demo deterministic and grafico stable", () => {
  assert.deepEqual(demo(), demo());
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("#93c5fd"));
});
