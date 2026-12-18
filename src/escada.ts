// Cosmic distance ladder core: parallax -> Cepheids -> Type Ia -> Hubble flow.
export const LY_PER_PC = 3.26156;
export const H0_DEFAULT = 70; // km/s/Mpc

export interface Distance {
  method: string;
  parsecs: number;
  lightYears: number;
  megaparsecs: number;
  rung: string;
  detail: Record<string, number>;
}

export function rungFor(parsecs: number): string {
  if (parsecs < 1000) return "parallax";
  if (parsecs < 50e6) return "cepheids";
  if (parsecs < 1000e6) return "type-ia-supernovae";
  return "hubble-flow";
}

function wrap(method: string, parsecs: number, detail: Record<string, number>): Distance {
  if (!Number.isFinite(parsecs) || parsecs <= 0) throw new Error("distance must be positive");
  return {
    method,
    parsecs,
    lightYears: parsecs * LY_PER_PC,
    megaparsecs: parsecs / 1e6,
    rung: rungFor(parsecs),
    detail,
  };
}

/** Trigonometric parallax: distance(pc) = 1000 / parallax(milliarcsec). */
export function parallax(parallaxMas: number): Distance {
  if (parallaxMas <= 0) throw new Error("parallax_mas must be positive");
  return wrap("parallax", 1000 / parallaxMas, { parallax_mas: parallaxMas });
}

/** Distance modulus: m - M = 5 log10(d/pc) - 5. */
export function distanceModulus(apparentMag: number, absoluteMag: number): Distance {
  const mu = apparentMag - absoluteMag;
  return wrap("distance-modulus", Math.pow(10, mu / 5 + 1), { modulus: mu });
}

/** Cepheid period-luminosity (teaching fit): M = -2.43 (log10 P - 1) - 4.05. */
export function cepheid(periodDays: number, apparentMag: number): Distance {
  if (periodDays <= 0) throw new Error("period_days must be positive");
  const M = -2.43 * (Math.log10(periodDays) - 1) - 4.05;
  const d = distanceModulus(apparentMag, M);
  return wrap("cepheid", d.parsecs, { period_days: periodDays, absolute_mag: M, modulus: apparentMag - M });
}

/** Type Ia supernova as standard candle, M ~ -19.3. */
export function typeIa(apparentMag: number, absoluteMag = -19.3): Distance {
  const d = distanceModulus(apparentMag, absoluteMag);
  return wrap("type-ia", d.parsecs, { absolute_mag: absoluteMag, modulus: apparentMag - absoluteMag });
}

/** Hubble flow: d(Mpc) = v / H0. Low-z approximation only. */
export function hubble(velocityKmS: number, h0 = H0_DEFAULT): Distance {
  if (velocityKmS <= 0 || h0 <= 0) throw new Error("velocity and H0 must be positive");
  return wrap("hubble", (velocityKmS / h0) * 1e6, { velocity_km_s: velocityKmS, h0 });
}

export interface DistanceInput {
  method: string;
  parallax_mas?: number;
  period_days?: number;
  apparent_mag?: number;
  absolute_mag?: number;
  velocity_km_s?: number;
  h0?: number;
}

export function analyze(input: DistanceInput): Distance {
  switch (input.method) {
    case "parallax": return parallax(input.parallax_mas ?? NaN);
    case "cepheid": return cepheid(input.period_days ?? NaN, input.apparent_mag ?? NaN);
    case "type-ia": return typeIa(input.apparent_mag ?? NaN, input.absolute_mag);
    case "hubble": return hubble(input.velocity_km_s ?? NaN, input.h0);
    case "distance-modulus":
      return distanceModulus(input.apparent_mag ?? NaN, input.absolute_mag ?? NaN);
    default: throw new Error(`unknown method: ${input.method}`);
  }
}

/** Fixed fictional demo climbing every rung (reference date 2026-12-18). */
export function demo() {
  return {
    reference_date: "2026-12-18",
    rungs: [
      { label: "Nearby star (parallax 100 mas)", ...parallax(100) },
      { label: "Cepheid P=30 d, m=24", ...cepheid(30, 24) },
      { label: "Type Ia supernova m=16", ...typeIa(16) },
      { label: "Galaxy receding at 70000 km/s", ...hubble(70000) },
    ],
  };
}
