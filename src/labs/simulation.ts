/** Mô phỏng các phân phối thường gặp bằng PRNG có hạt giống để lặp lại được. */

export type DistributionId = "binomial" | "poisson" | "normal" | "uniform" | "exponential";

export const DISTRIBUTIONS: { id: DistributionId; vi: string; en: string }[] = [
  { id: "binomial", vi: "Nhị thức", en: "Binomial" },
  { id: "poisson", vi: "Poisson", en: "Poisson" },
  { id: "normal", vi: "Chuẩn", en: "Normal" },
  { id: "uniform", vi: "Đều", en: "Uniform" },
  { id: "exponential", vi: "Mũ", en: "Exponential" },
];

export type Params = { n: number; p: number; lambda: number; mu: number; sigma: number; a: number; b: number; rate: number };

export const DEFAULT_PARAMS: Params = {
  n: 10, p: 0.5, lambda: 4, mu: 0, sigma: 1, a: 0, b: 10, rate: 1,
};

/** Mulberry32: nhỏ, nhanh, đầu ra có thể lặp lại từ cùng một hạt giống. */
export function rng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let x = state;
    x = Math.imul(x ^ (x >>> 15), x | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return (((x ^ (x >>> 14)) >>> 0) + 0.5) / 4294967296;
  };
}

/** Phân phối chuẩn bằng Box-Muller, không dùng Math.random. */
function normalSample(next: () => number): number {
  const u = 1 - next();
  const v = next();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function discreteSampler(next: () => number, cumulative: number[]): () => number {
  const last = cumulative.length - 1;
  for (let k = 1; k <= last; k += 1) {
    cumulative[k] = cumulative[k]! + cumulative[k - 1]!;
  }
  const total = cumulative[last]!;

  return () => {
    const target = next() * total;
    let low = 0;
    let high = last;
    while (low < high) {
      const middle = Math.floor((low + high) / 2);
      if (target < cumulative[middle]!) high = middle;
      else low = middle + 1;
    }
    return low;
  };
}

function binomialSampler(next: () => number, n: number, p: number): () => number {
  if (p === 0 || n === 0) return () => 0;
  if (p === 1) return () => n;

  // Use relative probabilities from the mode to avoid underflow near k = 0.
  const mode = Math.floor((n + 1) * p);
  const q = 1 - p;
  const weights = Array<number>(n + 1);
  weights[mode] = 1;
  for (let k = mode; k > 0; k -= 1) {
    weights[k - 1] = weights[k]! * (k * q) / ((n - k + 1) * p);
  }
  for (let k = mode; k < n; k += 1) {
    weights[k + 1] = weights[k]! * ((n - k) * p) / ((k + 1) * q);
  }
  return discreteSampler(next, weights);
}

function poissonSampler(next: () => number, lambda: number): () => number {
  if (lambda === 0) return () => 0;
  // P(k + 1) / P(k) = λ / (k + 1). Starting at the mode avoids exp(-λ).
  const mode = Math.floor(lambda);
  const weights = Array<number>(mode + 1);
  weights[mode] = 1;
  for (let k = mode; k > 0; k -= 1) {
    weights[k - 1] = weights[k]! * (k / lambda);
  }
  let weight = lambda / (mode + 1);
  while (weight > Number.EPSILON) {
    weights.push(weight);
    weight *= lambda / weights.length;
  }
  return discreteSampler(next, weights);
}

function sampler(id: DistributionId, params: Params, next: () => number): () => number {
  switch (id) {
    case "binomial": return binomialSampler(next, params.n, params.p);
    case "poisson": return poissonSampler(next, params.lambda);
    case "normal": return () => params.mu + params.sigma * normalSample(next);
    case "uniform": return () => params.a + next() * (params.b - params.a);
    case "exponential": return () => -Math.log1p(-next()) / params.rate;
  }
}

/** Một mẫu duy nhất; `draw` là nguồn số ngẫu nhiên dùng chung để câu trả lời lặp lại được. */
export function sample(id: DistributionId, params: Params, draw: () => number): number {
  return sampler(id, params, draw)();
}

/** The lab validates the parameters, count, and seed before calling this function. */
export function simulate(id: DistributionId, params: Params, count: number, seed: number): number[] {
  const draw = sampler(id, params, rng(seed));
  return Array.from({ length: count }, () => draw());
}

export function moments(values: readonly number[]) {
  const origin = values[0];
  if (origin === undefined) return { n: 0, mean: NaN, variance: NaN };

  // Work with offsets so a large common baseline cannot hide small deviations.
  const n = values.length;
  const center = values.reduce((sum, value) => sum + (value - origin), 0) / n;
  const variance = values.reduce((sum, value) => sum + ((value - origin) - center) ** 2, 0) / n;
  return { n, mean: origin + center, variance };
}

/** Kỳ vọng và phương sai lý thuyết để đối chiếu với mô phỏng. */
export function theory(id: DistributionId, params: Params): { mean: number; variance: number } {
  switch (id) {
    case "binomial": return { mean: params.n * params.p, variance: params.n * params.p * (1 - params.p) };
    case "poisson": return { mean: params.lambda, variance: params.lambda };
    case "normal": return { mean: params.mu, variance: params.sigma ** 2 };
    case "uniform": return {
      mean: (params.a + params.b) / 2,
      variance: (params.b - params.a) ** 2 / 12,
    };
    case "exponential": return {
      mean: 1 / params.rate,
      variance: 1 / params.rate ** 2,
    };
  }
}
