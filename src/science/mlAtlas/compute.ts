/**
 * Phép tính thật phía sau 16 thuật toán học máy mới.
 * Mỗi hàm thuần (không đọc DOM, không ngẫu nhiên thật) để bài, mô phỏng và kiểm thử dùng chung một nguồn số.
 */

export type Pair = [string, string];
export type Dot = { x: number; y: number; g: number };
export type Plot =
  | { kind: "points"; xMax: number; yMax: number; xLabel: Pair; yLabel: Pair; points: Dot[]; segments?: [number, number, number, number][] }
  | { kind: "bars"; yMin: number; yMax: number; yLabel: Pair; bars: { label: Pair; value: number; ghost?: number; hot?: boolean }[] }
  | { kind: "lines"; xMax: number; yMin: number; yMax: number; xLabel: Pair; yLabel: Pair; series: { name: Pair; pts: [number, number][]; dashed?: boolean }[]; dots?: Dot[]; mark?: [number, number] };
export type Metric = { label: Pair; value: number | Pair; digits?: number; unit?: Pair };
export type DemoResult = { plot: Plot; metrics: Metric[]; note: Pair };
export type Demo = { slider: { label: Pair; min: number; max: number; step: number; initial: number }; run: (value: number) => DemoResult };

const vi = (x: number, d = 2) => String(Number(x.toFixed(d))).replace("-", "−").replace(".", ",");
const en = (x: number, d = 2) => String(Number(x.toFixed(d))).replace("-", "−");
const both = (x: number, d = 2): Pair => [vi(x, d), en(x, d)];
const sum = (a: number[]) => a.reduce((s, x) => s + x, 0);
const dist = (a: [number, number], b: [number, number]) => Math.hypot(a[0] - b[0], a[1] - b[1]);

// ---------- Lasso và Elastic Net ----------
/** Với đặc trưng trực chuẩn, Lasso co hệ số bình phương nhỏ nhất z bằng ngưỡng mềm. */
export const softThreshold = (z: number, lambda: number) => Math.sign(z) * Math.max(Math.abs(z) - lambda, 0);
export const ridgeShrink = (z: number, lambda: number) => z / (1 + lambda);
export const elasticNet = (z: number, l1: number, l2: number) => softThreshold(z, l1) / (1 + l2);
const lassoFeatures: { label: Pair; z: number }[] = [
  { label: ["Quảng cáo mạng", "Online ads"], z: 3 },
  { label: ["Giá bán", "Price"], z: -1.5 },
  { label: ["Màu bao bì", "Pack colour"], z: 0.5 },
  { label: ["Video ngắn", "Short videos"], z: 2.2 },
];

// ---------- Perceptron ----------
export const perceptronData: { x: [number, number]; y: 1 | -1 }[] = [
  { x: [3, 3.5], y: 1 }, { x: [1, 1], y: -1 }, { x: [4, 2.5], y: 1 }, { x: [1.5, 2.5], y: -1 },
  { x: [3.5, 4.5], y: 1 }, { x: [2, 1], y: -1 }, { x: [4.5, 4], y: 1 }, { x: [0.5, 2], y: -1 },
];
export function perceptron(data: { x: [number, number]; y: 1 | -1 }[], epochs: number, eta = 1) {
  let w: [number, number] = [0, 0];
  let b = 0;
  let updates = 0;
  for (let e = 0; e < epochs; e++) {
    for (const { x, y } of data) {
      if (y * (w[0] * x[0] + w[1] * x[1] + b) <= 0) {
        w = [w[0] + eta * y * x[0], w[1] + eta * y * x[1]];
        b += eta * y;
        updates++;
      }
    }
  }
  const mistakes = data.filter(({ x, y }) => y * (w[0] * x[0] + w[1] * x[1] + b) <= 0).length;
  return { w, b, updates, mistakes };
}
/** Đoạn của đường thẳng w·x+b=0 nằm trong ô vuông [0,m]². */
export function clipLine(w: [number, number], b: number, m: number): [number, number, number, number] | null {
  const hits: [number, number][] = [];
  if (Math.abs(w[1]) > 1e-12) for (const x of [0, m]) { const y = -(w[0] * x + b) / w[1]; if (y >= 0 && y <= m) hits.push([x, y]); }
  if (Math.abs(w[0]) > 1e-12) for (const y of [0, m]) { const x = -(w[1] * y + b) / w[0]; if (x >= 0 && x <= m) hits.push([x, y]); }
  if (hits.length < 2) return null;
  const [p, q] = [hits[0]!, hits.reduce((far, h) => (dist(h, hits[0]!) > dist(far, hits[0]!) ? h : far), hits[0]!)];
  return dist(p, q) < 1e-9 ? null : [p[0], p[1], q[0], q[1]];
}

// ---------- AdaBoost ----------
export const adaAlpha = (eps: number) => 0.5 * Math.log((1 - eps) / eps);
/** Sau một vòng: trọng số mỗi mẫu sai và mỗi mẫu đúng khi ban đầu đều nhau (n mẫu, k mẫu sai). */
export function adaReweight(n: number, wrong: number) {
  const eps = wrong / n;
  const a = adaAlpha(eps);
  const raw = { wrong: Math.exp(a) / n, right: Math.exp(-a) / n };
  const z = wrong * raw.wrong + (n - wrong) * raw.right;
  return { eps, alpha: a, wrong: raw.wrong / z, right: raw.right / z };
}

// ---------- DBSCAN ----------
export function dbscan(points: [number, number][], eps: number, minPts: number): number[] {
  const label = points.map(() => -2); // -2 chưa xét, -1 nhiễu, >=0 cụm
  const near = (i: number) => points.map((_, j) => j).filter((j) => dist(points[i]!, points[j]!) <= eps + 1e-12);
  let c = 0;
  for (let i = 0; i < points.length; i++) {
    if (label[i] !== -2) continue;
    const n = near(i);
    if (n.length < minPts) { label[i] = -1; continue; }
    label[i] = c;
    const queue = n.filter((j) => j !== i);
    while (queue.length) {
      const j = queue.shift()!;
      if (label[j] === -1) label[j] = c;
      if (label[j] !== -2) continue;
      label[j] = c;
      const m = near(j);
      if (m.length >= minPts) queue.push(...m);
    }
    c++;
  }
  return label;
}
const dbData: [number, number][] = [
  [2, 2], [2.6, 2.3], [2.2, 3], [3, 2.8], [1.6, 2.7], [7, 7], [7.5, 7.6], [6.8, 7.9], [8, 7.2], [7.4, 6.6], [5, 5], [9, 2], [4.2, 4.1],
];

// ---------- Phân cụm phân cấp (liên kết đơn) ----------
export function singleLinkage(points: [number, number][]) {
  const edges: [number, number, number][] = [];
  for (let i = 0; i < points.length; i++) for (let j = i + 1; j < points.length; j++) edges.push([dist(points[i]!, points[j]!), i, j]);
  edges.sort((a, b) => a[0] - b[0]);
  const parent = points.map((_, i) => i);
  const find = (i: number): number => (parent[i] === i ? i : (parent[i] = find(parent[i]!)));
  const merges: [number, number, number][] = [];
  for (const [d, i, j] of edges) {
    const a = find(i), b = find(j);
    if (a !== b) { parent[a] = b; merges.push([d, i, j]); }
  }
  return merges;
}
export function cutAt(points: [number, number][], h: number) {
  const parent = points.map((_, i) => i);
  const find = (i: number): number => (parent[i] === i ? i : (parent[i] = find(parent[i]!)));
  const used = singleLinkage(points).filter(([d]) => d <= h + 1e-12);
  for (const [, i, j] of used) parent[find(i)] = find(j);
  const roots = [...new Set(points.map((_, i) => find(i)))];
  return { groups: points.map((_, i) => roots.indexOf(find(i))), used, count: roots.length };
}
const hcData: [number, number][] = [[1, 1], [1.8, 1.4], [1.2, 2.2], [4, 4], [4.6, 4.5], [4.2, 5.3], [8, 2], [8.5, 2.8], [9, 1.6]];

// ---------- Hỗn hợp Gauss và EM (một chiều, phương sai cố định) ----------
export const gauss = (x: number, mu: number, s = 1) => Math.exp(-((x - mu) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
export function responsibility(x: number, mu: [number, number], pi: [number, number] = [0.5, 0.5], s = 1) {
  const a = pi[0] * gauss(x, mu[0], s), b = pi[1] * gauss(x, mu[1], s);
  return a / (a + b);
}
export const gmmData = [1, 1.4, 2, 2.3, 2.8, 6, 6.6, 7, 7.5, 8.2];
export function em(data: number[], steps: number, mu0: [number, number] = [2.5, 4]) {
  let mu = mu0;
  let pi: [number, number] = [0.5, 0.5];
  const loglik = () => sum(data.map((x) => Math.log(pi[0] * gauss(x, mu[0]) + pi[1] * gauss(x, mu[1]))));
  const history = [loglik()];
  for (let k = 0; k < steps; k++) {
    const r = data.map((x) => responsibility(x, mu, pi));
    const n1 = sum(r), n2 = data.length - n1;
    mu = [sum(data.map((x, i) => r[i]! * x)) / n1, sum(data.map((x, i) => (1 - r[i]!) * x)) / n2];
    pi = [n1 / data.length, n2 / data.length];
    history.push(loglik());
  }
  return { mu, pi, history, r: data.map((x) => responsibility(x, mu, pi)) };
}

// ---------- Rừng cô lập ----------
const EULER = 0.5772156649;
/** Độ dài đường đi trung bình của một lần tìm kiếm không thành công trong cây nhị phân n điểm. */
export const cFactor = (n: number) => (n <= 1 ? 0 : n === 2 ? 1 : 2 * (Math.log(n - 1) + EULER) - (2 * (n - 1)) / n);
export const isolationScore = (pathLength: number, n: number) => 2 ** (-pathLength / cFactor(n));

// ---------- Apriori ----------
export const baskets: string[][] = [
  ["V", "B", "T"], ["V", "B"], ["B", "T"], ["V", "B", "C"], ["B"], ["V", "T"], ["V", "B", "T"], ["B", "C"], ["T"], ["V", "B"],
];
const itemName: Record<string, Pair> = { V: ["vở", "notebook"], B: ["bút", "pen"], T: ["thước", "ruler"], C: ["compa", "compass"] };
export const support = (items: string[], data = baskets) => data.filter((b) => items.every((i) => b.includes(i))).length / data.length;
export const confidence = (a: string[], c: string[], data = baskets) => support([...a, ...c], data) / support(a, data);
export const lift = (a: string[], c: string[], data = baskets) => confidence(a, c, data) / support(c, data);
export function frequent(minSupport: number) {
  const items = ["V", "B", "T", "C"];
  const sets: string[][] = [];
  for (let mask = 1; mask < 16; mask++) sets.push(items.filter((_, i) => mask & (1 << i)));
  return sets.map((s) => ({ s, sup: support(s) })).filter((x) => x.sup >= minSupport - 1e-12).sort((a, b) => b.sup - a.sup || a.s.length - b.s.length);
}

// ---------- Phân rã ma trận cho gợi ý ----------
/** Một bước SGD trên một đánh giá r với vectơ người dùng p và vectơ món q (không phạt). */
export function mfStep(p: number[], q: number[], r: number, eta: number, lambda = 0) {
  const e = r - sum(p.map((v, i) => v * q[i]!));
  return {
    e,
    p: p.map((v, i) => v + eta * (e * q[i]! - lambda * v)),
    q: q.map((v, i) => v + eta * (e * p[i]! - lambda * v)),
  };
}
export const ratings: (number | null)[][] = [[5, 4, null, 1], [4, null, 1, 1], [1, 1, 5, null], [null, 1, 4, 5]];
export function trainMf(epochs: number, eta = 0.05, lambda = 0.02) {
  let P = ratings.map((_, u) => [0.9 + 0.1 * u, 0.4 + 0.15 * (3 - u)]);
  let Q = ratings[0]!.map((_, j) => [0.8 + 0.1 * j, 0.5 + 0.1 * (3 - j)]);
  const known: [number, number, number][] = [];
  ratings.forEach((row, u) => row.forEach((r, j) => { if (r !== null) known.push([u, j, r]); }));
  const rmse = () => Math.sqrt(sum(known.map(([u, j, r]) => (r - sum(P[u]!.map((v, k) => v * Q[j]![k]!))) ** 2)) / known.length);
  const history = [rmse()];
  for (let e = 0; e < epochs; e++) {
    for (const [u, j, r] of known) {
      const s = mfStep(P[u]!, Q[j]!, r, eta, lambda);
      P = P.map((row, i) => (i === u ? s.p : row));
      Q = Q.map((row, i) => (i === j ? s.q : row));
    }
    history.push(rmse());
  }
  const predict = (u: number, j: number) => sum(P[u]!.map((v, k) => v * Q[j]![k]!));
  return { history, predict };
}

// ---------- Làm trơn hàm mũ ----------
export const salesSeries = [20, 22, 21, 23, 22, 30, 31, 29, 32, 31, 30, 33];
/** Trả về mức trơn ℓ_t; dự báo cho kỳ t+1 là ℓ_t. */
export function smooth(y: number[], alpha: number) {
  const level = [y[0]!];
  for (let t = 1; t < y.length; t++) level.push(alpha * y[t]! + (1 - alpha) * level[t - 1]!);
  const errors = y.slice(1).map((v, t) => v - level[t]!);
  return { level, mse: sum(errors.map((e) => e * e)) / errors.length, next: level[level.length - 1]! };
}

// ---------- Mô hình Markov ẩn và Viterbi ----------
export type Weather = 0 | 1; // 0 nắng, 1 mưa
export function viterbi(obs: boolean[], stay: number, emitRain = 0.9, emitSun = 0.2) {
  const emit = (s: Weather, umbrella: boolean) => (s === 1 ? (umbrella ? emitRain : 1 - emitRain) : umbrella ? emitSun : 1 - emitSun);
  const trans = (a: Weather, b: Weather) => (a === b ? stay : 1 - stay);
  let delta: [number, number] = [0.5 * emit(0, obs[0]!), 0.5 * emit(1, obs[0]!)];
  const deltas = [delta];
  const back: [Weather, Weather][] = [];
  let alpha: [number, number] = [...delta];
  const rain = [alpha[1] / (alpha[0] + alpha[1])];
  for (let t = 1; t < obs.length; t++) {
    const step = ([0, 1] as Weather[]).map((s) => {
      const from0 = delta[0] * trans(0, s), from1 = delta[1] * trans(1, s);
      return { v: Math.max(from0, from1) * emit(s, obs[t]!), arg: (from1 > from0 ? 1 : 0) as Weather };
    });
    back.push([step[0]!.arg, step[1]!.arg]);
    delta = [step[0]!.v, step[1]!.v];
    deltas.push(delta);
    const a0 = (alpha[0] * trans(0, 0) + alpha[1] * trans(1, 0)) * emit(0, obs[t]!);
    const a1 = (alpha[0] * trans(0, 1) + alpha[1] * trans(1, 1)) * emit(1, obs[t]!);
    alpha = [a0 / (a0 + a1), a1 / (a0 + a1)];
    rain.push(alpha[1]);
  }
  let last: Weather = delta[1] > delta[0] ? 1 : 0;
  const path: Weather[] = [last];
  for (let t = back.length - 1; t >= 0; t--) { last = back[t]![last]; path.unshift(last); }
  return { path, best: Math.max(...delta), deltas, rain };
}
export const umbrellaDays = [true, true, false, true, false, false];

// ---------- RNN và LSTM ----------
export function rnnForward(xs: number[], w: number, u: number, h0 = 0) {
  const hs = [h0];
  for (const x of xs) hs.push(Math.tanh(w * hs[hs.length - 1]! + u * x));
  return hs;
}

// ---------- Q-learning ----------
export const qUpdate = (q: number, alpha: number, r: number, gamma: number, maxNext: number) => q + alpha * (r + gamma * maxNext - q);
/** Hành lang ô 0..5: vào ô 0 được 2 điểm, vào ô 5 được 10 điểm, hai ô đầu cuối là đích. */
export function corridor(gamma: number, small = 2, big = 10) {
  let V = [0, 0, 0, 0, 0, 0];
  for (let k = 0; k < 200; k++) {
    V = V.map((_, s) => {
      if (s === 0 || s === 5) return 0;
      const left = (s - 1 === 0 ? small : 0) + gamma * V[s - 1]!;
      const right = (s + 1 === 5 ? big : 0) + gamma * V[s + 1]!;
      return Math.max(left, right);
    });
  }
  const left1 = small, right1 = gamma * V[2]!;
  return { V, goRight: right1 > left1 };
}

// ---------- Máy đánh bạc nhiều tay (UCB1) ----------
export const ucb = (mean: number, n: number, t: number) => mean + Math.sqrt((2 * Math.log(t)) / n);
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let r = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}
export const armRates = [0.3, 0.5, 0.6];
export function bandit(rounds: number, policy: "ucb" | "greedy", seed = 7) {
  const rand = rng(seed);
  const pulls = armRates.map(() => 0), wins = armRates.map(() => 0);
  for (let t = 1; t <= rounds; t++) {
    let arm: number;
    if (t <= armRates.length) arm = t - 1;
    else if (policy === "ucb") arm = pulls.map((n, i) => ucb(wins[i]! / n, n, t)).reduce((best, v, i, all) => (v > all[best]! ? i : best), 0);
    else arm = rand() < 0.1 ? Math.floor(rand() * armRates.length) : pulls.map((n, i) => wins[i]! / n).reduce((best, v, i, all) => (v > all[best]! ? i : best), 0);
    pulls[arm] = pulls[arm]! + 1;
    if (rand() < armRates[arm]!) wins[arm] = wins[arm]! + 1;
  }
  const best = Math.max(...armRates);
  return { pulls, regret: sum(pulls.map((n, i) => n * (best - armRates[i]!))) };
}

// ---------- Mô hình khuếch tán ----------
export function alphaBar(t: number, T = 1000, b0 = 1e-4, b1 = 0.02) {
  let a = 1;
  for (let s = 1; s <= t; s++) a *= 1 - (b0 + ((b1 - b0) * (s - 1)) / (T - 1));
  return a;
}

// ---------- PageRank ----------
export function pagerank(links: number[][], d: number, iterations = 100, start?: number[]) {
  const n = links.length;
  let r = start ?? links.map(() => 1 / n);
  for (let k = 0; k < iterations; k++) {
    r = links.map((_, i) => (1 - d) / n + d * sum(links.map((out, j) => (out.includes(i) ? r[j]! / out.length : 0))));
  }
  return r;
}
export const webGraph = [[1, 2], [2], [0], [2]]; // A→B,C; B→C; C→A; D→C

// ---------- Mô phỏng cho từng thuật toán ----------
export const demos: Record<string, Demo> = {
  lasso: {
    slider: { label: ["Hệ số phạt λ", "Penalty λ"], min: 0, max: 3.5, step: 0.1, initial: 1 },
    run: (lambda) => {
      const kept = lassoFeatures.filter((f) => softThreshold(f.z, lambda) !== 0);
      return {
        plot: { kind: "bars", yMin: -2, yMax: 3.5, yLabel: ["Hệ số", "Coefficient"], bars: lassoFeatures.map((f) => ({ label: f.label, value: softThreshold(f.z, lambda), ghost: f.z, hot: softThreshold(f.z, lambda) === 0 })) },
        metrics: [
          { label: ["Đặc trưng còn giữ", "Features kept"], value: kept.length, digits: 0 },
          { label: ["Hệ số video ngắn", "Short-video coefficient"], value: softThreshold(2.2, lambda) },
        ],
        note: kept.length === 4
          ? ["λ còn nhỏ nên cả bốn đặc trưng đều được giữ, chỉ bị co lại một chút.", "λ is small, so all four features stay, only slightly shrunk."]
          : [`Lasso đã đưa ${4 - kept.length} hệ số về đúng 0, tức là bỏ hẳn đặc trưng đó khỏi mô hình. Cột mờ là hệ số khi chưa phạt.`, `Lasso has set ${4 - kept.length} coefficient(s) exactly to 0, dropping those features. Faint bars show the unpenalised coefficients.`],
      };
    },
  },
  perceptron: {
    slider: { label: ["Số lượt duyệt dữ liệu", "Passes over the data"], min: 0, max: 8, step: 1, initial: 1 },
    run: (epochs) => {
      const r = perceptron(perceptronData, epochs);
      const seg = clipLine(r.w, r.b, 5);
      return {
        plot: { kind: "points", xMax: 5, yMax: 5, xLabel: ["Số từ “khuyến mãi”", "Count of “sale” words"], yLabel: ["Số đường link", "Links"], points: perceptronData.map(({ x, y }) => ({ x: x[0], y: x[1], g: y === 1 ? 1 : 0 })), segments: seg ? [seg] : [] },
        metrics: [
          { label: ["Số lần sửa", "Updates made"], value: r.updates, digits: 0 },
          { label: ["Điểm còn phân loại sai", "Points still wrong"], value: r.mistakes, digits: 0 },
        ],
        note: r.mistakes === 0
          ? ["Đường thẳng đã tách hết hai nhóm. Vì dữ liệu tách được bằng đường thẳng nên perceptron chắc chắn dừng sau hữu hạn lần sửa.", "The line now separates both groups. Because the data are linearly separable, the perceptron is guaranteed to stop after finitely many updates."]
          : ["Mỗi lần gặp điểm bị xếp sai, perceptron đẩy đường thẳng về phía điểm đó. Kéo thêm lượt để xem đường thẳng ổn định.", "Each misclassified point pushes the line towards it. Add passes to watch the line settle."],
      };
    },
  },
  adaboost: {
    slider: { label: ["Sai số có trọng số ε", "Weighted error ε"], min: 0.05, max: 0.6, step: 0.01, initial: 0.3 },
    run: (eps) => {
      const a = adaAlpha(eps);
      const pts: [number, number][] = [];
      for (let e = 0.02; e <= 0.6001; e += 0.01) pts.push([e, adaAlpha(e)]);
      return {
        plot: { kind: "lines", xMax: 0.6, yMin: -0.5, yMax: 1.6, xLabel: ["ε", "ε"], yLabel: ["Tiếng nói α", "Vote α"], series: [{ name: ["α = ½ ln((1−ε)/ε)", "α = ½ ln((1−ε)/ε)"], pts }], mark: [eps, a] },
        metrics: [
          { label: ["Tiếng nói α của luật yếu", "Vote α of the weak rule"], value: a, digits: 3 },
          { label: ["Mẫu sai nặng gấp mẫu đúng", "Wrong vs right weight ratio"], value: (1 - eps) / eps, digits: 2, unit: [" lần", "×"] },
        ],
        note: eps < 0.5
          ? ["Luật càng ít sai thì α càng lớn. Sau vòng này, các mẫu bị sai được tăng trọng số để luật tiếp theo chú ý vào chúng.", "Fewer errors mean a bigger α. After this round the misclassified samples gain weight, so the next rule focuses on them."]
          : ["Khi ε ≥ 0,5 luật không hơn đoán mò: α ≤ 0 nên AdaBoost bỏ luật này hoặc đảo nó.", "At ε ≥ 0.5 the rule is no better than guessing: α ≤ 0, so AdaBoost drops or flips it."],
      };
    },
  },
  dbscan: {
    slider: { label: ["Bán kính ε", "Radius ε"], min: 0.4, max: 3.6, step: 0.1, initial: 1.2 },
    run: (eps) => {
      const lab = dbscan(dbData, eps, 3);
      const clusters = new Set(lab.filter((l) => l >= 0)).size;
      const noise = lab.filter((l) => l === -1).length;
      return {
        plot: { kind: "points", xMax: 10, yMax: 10, xLabel: ["Kinh độ (km)", "East (km)"], yLabel: ["Vĩ độ (km)", "North (km)"], points: dbData.map(([x, y], i) => ({ x, y, g: lab[i]! })) },
        metrics: [
          { label: ["Số cụm", "Clusters"], value: clusters, digits: 0 },
          { label: ["Điểm nhiễu", "Noise points"], value: noise, digits: 0 },
        ],
        note: clusters <= 1 && noise === 0
          ? ["ε quá lớn nên mọi điểm dính thành một cụm. Đây là lỗi hay gặp khi chọn ε.", "ε is too large, so everything merges into one cluster, a common mistake."]
          : noise > 6
            ? ["ε quá nhỏ nên hầu hết điểm thành nhiễu (màu xám).", "ε is too small, so most points become noise (grey)."]
            : ["Mỗi điểm có ít nhất 3 điểm (kể cả nó) trong bán kính ε là điểm lõi. Cụm lan từ điểm lõi; điểm xám là nhiễu.", "A point with at least 3 points (itself included) within ε is a core point. Clusters grow from cores; grey points are noise."],
      };
    },
  },
  hierarchical: {
    slider: { label: ["Độ cao cắt h", "Cut height h"], min: 0, max: 5, step: 0.1, initial: 1.5 },
    run: (h) => {
      const c = cutAt(hcData, h);
      return {
        plot: { kind: "points", xMax: 10, yMax: 6, xLabel: ["Điểm Toán", "Maths score"], yLabel: ["Giờ tự học", "Study hours"], points: hcData.map(([x, y], i) => ({ x, y, g: c.groups[i]! })), segments: c.used.map(([, i, j]) => [hcData[i]![0], hcData[i]![1], hcData[j]![0], hcData[j]![1]] as [number, number, number, number]) },
        metrics: [
          { label: ["Số nhóm khi cắt", "Groups at this cut"], value: c.count, digits: 0 },
          { label: ["Lần gộp đã làm", "Merges done"], value: c.used.length, digits: 0 },
        ],
        note: ["Liên kết đơn gộp hai nhóm có cặp điểm gần nhau nhất trước. Đoạn nối là các lần gộp có độ cao ≤ h; kéo h để cắt cây ở nhiều mức.", "Single linkage first merges the two groups with the closest pair of points. Segments show merges at height ≤ h; move h to cut the tree at different levels."],
      };
    },
  },
  gmm: {
    slider: { label: ["Số vòng EM", "EM rounds"], min: 0, max: 8, step: 1, initial: 0 },
    run: (k) => {
      const r = em(gmmData, k);
      const curve = (i: 0 | 1) => {
        const pts: [number, number][] = [];
        for (let x = 0; x <= 10.001; x += 0.1) pts.push([x, r.pi[i] * gauss(x, r.mu[i])]);
        return pts;
      };
      return {
        plot: { kind: "lines", xMax: 10, yMin: 0, yMax: 0.32, xLabel: ["Thời gian chờ (phút)", "Wait (minutes)"], yLabel: ["Mật độ", "Density"], series: [{ name: ["Nhóm 1", "Group 1"], pts: curve(0) }, { name: ["Nhóm 2", "Group 2"], pts: curve(1), dashed: true }], dots: gmmData.map((x, i) => ({ x, y: 0.01, g: r.r[i]! >= 0.5 ? 0 : 1 })) },
        metrics: [
          { label: ["Tâm μ₁", "Mean μ₁"], value: r.mu[0], digits: 2 },
          { label: ["Tâm μ₂", "Mean μ₂"], value: r.mu[1], digits: 2 },
          { label: ["Log-hợp lý", "Log-likelihood"], value: r.history[r.history.length - 1]!, digits: 2 },
        ],
        note: ["Bước E tính mỗi điểm thuộc từng nhóm bao nhiêu phần trăm; bước M dời tâm về trung bình có trọng số. Log-hợp lý không bao giờ giảm sau một vòng.", "The E step computes how much each point belongs to each group; the M step moves each mean to the weighted average. Log-likelihood never decreases after a round."],
      };
    },
  },
  isolation: {
    slider: { label: ["Độ sâu trung bình E[h]", "Average depth E[h]"], min: 1, max: 18, step: 0.5, initial: 5 },
    run: (h) => {
      const n = 256, s = isolationScore(h, n);
      const pts: [number, number][] = [];
      for (let x = 0.5; x <= 20.001; x += 0.25) pts.push([x, isolationScore(x, n)]);
      return {
        plot: { kind: "lines", xMax: 20, yMin: 0, yMax: 1, xLabel: ["E[h]", "E[h]"], yLabel: ["Điểm bất thường s", "Anomaly score s"], series: [{ name: ["n = 256", "n = 256"], pts }], mark: [h, s] },
        metrics: [
          { label: ["c(256)", "c(256)"], value: cFactor(n), digits: 2 },
          { label: ["Điểm s", "Score s"], value: s, digits: 3 },
        ],
        note: s > 0.6
          ? ["Giao dịch bị cô lập sau rất ít lần cắt nên s gần 1: nên cho người kiểm tra.", "The transaction is isolated after very few cuts, so s is near 1: send it for review."]
          : s < 0.45
            ? ["Cần nhiều lần cắt mới tách được điểm này, nó nằm giữa đám đông: s thấp, bình thường.", "Many cuts are needed to isolate it; it sits inside the crowd: low s, normal."]
            : ["s gần 0,5 nghĩa là điểm cô lập khó như một điểm bình thường.", "s near 0.5 means the point is as hard to isolate as a typical one."],
      };
    },
  },
  apriori: {
    slider: { label: ["Độ hỗ trợ tối thiểu (%)", "Minimum support (%)"], min: 10, max: 80, step: 10, initial: 30 },
    run: (pct) => {
      const f = frequent(pct / 100);
      const pairs = f.filter((x) => x.s.length === 2);
      const rules = pairs.flatMap(({ s }) => [[s[0]!, s[1]!], [s[1]!, s[0]!]] as const).map(([a, c]) => ({ a, c, lift: lift([a], [c]) }));
      const top = rules.sort((x, y) => y.lift - x.lift)[0];
      const name = (s: string[], lang: 0 | 1) => s.map((i) => itemName[i]![lang]).join(" + ");
      return {
        plot: { kind: "bars", yMin: 0, yMax: 1, yLabel: ["Độ hỗ trợ", "Support"], bars: f.slice(0, 8).map((x) => ({ label: [name(x.s, 0), name(x.s, 1)] as Pair, value: x.sup, hot: x.s.length > 1 })) },
        metrics: [
          { label: ["Tập hàng phổ biến", "Frequent itemsets"], value: f.length, digits: 0 },
          { label: ["Lift cao nhất", "Best lift"], value: top ? top.lift : Number.NaN, digits: 2 },
        ],
        note: top
          ? [`Luật mạnh nhất: mua ${itemName[top.a]![0]} thì hay mua ${itemName[top.c]![0]} (lift ${vi(top.lift)}). Lift > 1 nghĩa là hai món đi cùng nhau nhiều hơn ngẫu nhiên.`, `Strongest rule: buying a ${itemName[top.a]![1]} goes with a ${itemName[top.c]![1]} (lift ${en(top.lift)}). Lift above 1 means the pair appears together more than chance.`]
          : ["Ngưỡng quá cao nên không còn cặp hàng nào đủ phổ biến để tạo luật.", "The threshold is too high, so no pair is frequent enough to form a rule."],
      };
    },
  },
  mf: {
    slider: { label: ["Số vòng huấn luyện", "Training epochs"], min: 0, max: 80, step: 5, initial: 20 },
    run: (epochs) => {
      const all = trainMf(80);
      const now = trainMf(epochs);
      return {
        plot: { kind: "lines", xMax: 80, yMin: 0, yMax: 2.4, xLabel: ["Vòng", "Epoch"], yLabel: ["RMSE", "RMSE"], series: [{ name: ["Sai số trên ô đã biết", "Error on known cells"], pts: all.history.map((v, i) => [i, v] as [number, number]) }], mark: [epochs, now.history[now.history.length - 1]!] },
        metrics: [
          { label: ["RMSE", "RMSE"], value: now.history[now.history.length - 1]!, digits: 3 },
          { label: ["Dự đoán bạn 1 · sách 3", "Predict reader 1 · book 3"], value: now.predict(0, 2), digits: 2, unit: [" sao", " stars"] },
          { label: ["Dự đoán bạn 4 · sách 1", "Predict reader 4 · book 1"], value: now.predict(3, 0), digits: 2, unit: [" sao", " stars"] },
        ],
        note: ["Bạn 1 thích sách 1, 2 và chê sách 4, giống gu ngược với bạn 4. Mô hình học hai “sở thích ẩn” cho mỗi người và mỗi cuốn để điền ô trống.", "Reader 1 loves books 1 and 2 and dislikes book 4, the opposite of reader 4. The model learns two hidden tastes per person and per book to fill the blanks."],
      };
    },
  },
  smoothing: {
    slider: { label: ["Hệ số làm trơn α", "Smoothing α"], min: 0.05, max: 0.95, step: 0.05, initial: 0.3 },
    run: (a) => {
      const s = smooth(salesSeries, a);
      return {
        plot: { kind: "lines", xMax: 13, yMin: 15, yMax: 36, xLabel: ["Tháng", "Month"], yLabel: ["Đơn hàng (trăm)", "Orders (hundreds)"], series: [{ name: ["Thực tế", "Actual"], pts: salesSeries.map((v, i) => [i + 1, v] as [number, number]) }, { name: ["Dự báo", "Forecast"], pts: s.level.map((v, i) => [i + 2, v] as [number, number]), dashed: true }] },
        metrics: [
          { label: ["MSE dự báo 1 bước", "One-step MSE"], value: s.mse, digits: 2 },
          { label: ["Dự báo tháng 13", "Forecast for month 13"], value: s.next, digits: 2 },
        ],
        note: a < 0.3
          ? ["α nhỏ: dự báo rất mượt nhưng chậm đuổi kịp bước nhảy ở tháng 6.", "Small α: very smooth but slow to catch the jump in month 6."]
          : ["α lớn: dự báo bám sát tháng gần nhất nhưng dao động theo cả nhiễu.", "Large α: follows the latest month closely but also chases noise."],
      };
    },
  },
  hmm: {
    slider: { label: ["Xác suất thời tiết giữ nguyên", "Chance the weather stays"], min: 0.5, max: 0.95, step: 0.05, initial: 0.7 },
    run: (stay) => {
      const v = viterbi(umbrellaDays, stay);
      const rainyDays = v.path.filter((s) => s === 1).length;
      return {
        plot: { kind: "lines", xMax: 7, yMin: 0, yMax: 1, xLabel: ["Ngày", "Day"], yLabel: ["P(mưa)", "P(rain)"], series: [{ name: ["P(mưa | quan sát đến hôm đó)", "P(rain | data so far)"], pts: v.rain.map((p, i) => [i + 1, p] as [number, number]) }], dots: v.path.map((s, i) => ({ x: i + 1, y: s === 1 ? 0.96 : 0.04, g: s })) },
        metrics: [
          { label: ["Số ngày mưa theo Viterbi", "Rainy days (Viterbi)"], value: rainyDays, digits: 0 },
          { label: ["P(mưa) ngày 3", "P(rain) day 3"], value: v.rain[2]!, digits: 3 },
        ],
        note: ["Quan sát: ô, ô, không, ô, không, không. Chấm trên cùng là ngày Viterbi đoán mưa. Thời tiết càng “lì” thì mô hình càng ngại đổi trạng thái chỉ vì một ngày.", "Observed: umbrella, umbrella, none, umbrella, none, none. Top dots are days Viterbi labels rainy. The stickier the weather, the less one day can flip the state."],
      };
    },
  },
  rnn: {
    slider: { label: ["Trọng số hồi quy w", "Recurrent weight w"], min: 0.2, max: 1.4, step: 0.05, initial: 0.5 },
    run: (w) => {
      const rnn: [number, number][] = [], lstm: [number, number][] = [];
      for (let t = 0; t <= 20; t++) { rnn.push([t, Math.min(Math.abs(w) ** t, 3)]); lstm.push([t, 0.95 ** t]); }
      return {
        plot: { kind: "lines", xMax: 20, yMin: 0, yMax: 3, xLabel: ["Số bước lùi lại", "Steps back"], yLabel: ["Cỡ gradient tối đa", "Gradient bound"], series: [{ name: ["RNN: |w|ᵗ", "RNN: |w|ᵗ"], pts: rnn }, { name: ["LSTM, cổng quên 0,95", "LSTM, forget gate 0.95"], pts: lstm, dashed: true }] },
        metrics: [
          { label: ["RNN sau 20 bước", "RNN after 20 steps"], value: Math.abs(w) ** 20, digits: 4 },
          { label: ["LSTM sau 20 bước", "LSTM after 20 steps"], value: 0.95 ** 20, digits: 4 },
        ],
        note: Math.abs(w) < 1
          ? ["|w| < 1: tín hiệu học từ bước xa teo dần về 0 (tiêu biến gradient), nên RNN thường “quên” đầu câu.", "|w| < 1: the learning signal from far steps shrinks towards 0 (vanishing gradient), so a plain RNN forgets the start of a sentence."]
          : ["|w| > 1: tín hiệu có thể phình lên rất nhanh (bùng nổ gradient); người ta cắt gradient để giữ ổn định. Đường bị chặn ở 3 để vừa khung.", "|w| > 1: the signal can blow up (exploding gradient); practitioners clip gradients. The curve is capped at 3 to fit."],
      };
    },
  },
  qlearning: {
    slider: { label: ["Hệ số chiết khấu γ", "Discount γ"], min: 0.05, max: 0.99, step: 0.01, initial: 0.5 },
    run: (g) => {
      const c = corridor(g);
      return {
        plot: { kind: "bars", yMin: 0, yMax: 10, yLabel: ["Giá trị V", "Value V"], bars: [1, 2, 3, 4].map((s) => ({ label: [`Ô ${s}`, `Cell ${s}`] as Pair, value: c.V[s]!, hot: s === 1 })) },
        metrics: [
          { label: ["Giá trị ô xuất phát", "Start value"], value: c.V[1]!, digits: 2 },
          { label: ["Ở ô 1 nên đi", "From cell 1 go"], value: c.goRight ? ["phải, lấy 10 điểm", "right, for 10"] : ["trái, lấy 2 điểm", "left, for 2"] },
        ],
        note: ["Robot ở ô 1: sang trái 1 bước được 2 điểm, sang phải 4 bước được 10 điểm. γ nhỏ thì robot “sốt ruột”, chọn phần thưởng gần. Đổi hướng khi 10γ³ vượt 2, tức γ ≈ 0,585.", "The robot starts in cell 1: one step left earns 2, four steps right earn 10. Small γ makes it impatient and it takes the near prize. It switches once 10γ³ exceeds 2, at γ ≈ 0.585."],
      };
    },
  },
  bandit: {
    slider: { label: ["Số lượt chơi", "Rounds played"], min: 30, max: 1000, step: 10, initial: 200 },
    run: (n) => {
      const u = bandit(n, "ucb"), e = bandit(n, "greedy");
      return {
        plot: { kind: "bars", yMin: 0, yMax: n, yLabel: ["Số lần chọn (UCB)", "Times chosen (UCB)"], bars: armRates.map((p, i) => ({ label: [`Mẫu ${"ABC"[i]} · ${vi(100 * p, 0)}%`, `Ad ${"ABC"[i]} · ${en(100 * p, 0)}%`] as Pair, value: u.pulls[i]!, hot: p === Math.max(...armRates) })) },
        metrics: [
          { label: ["Tổn thất UCB", "UCB regret"], value: u.regret, digits: 1, unit: [" lượt bấm", " clicks"] },
          { label: ["Tổn thất ε-tham lam", "ε-greedy regret"], value: e.regret, digits: 1, unit: [" lượt bấm", " clicks"] },
        ],
        note: ["Tổn thất là số lượt bấm kỳ vọng mất đi so với luôn chọn mẫu tốt nhất (60%). UCB thử đủ nhiều mẫu yếu rồi dồn lượt cho mẫu C.", "Regret is the expected clicks lost against always showing the best ad (60%). UCB tries weaker ads enough, then concentrates on ad C."],
      };
    },
  },
  diffusion: {
    slider: { label: ["Bước nhiễu t", "Noise step t"], min: 0, max: 1000, step: 10, initial: 200 },
    run: (t) => {
      const sig: [number, number][] = [], noi: [number, number][] = [];
      let a = 1;
      for (let s = 0; s <= 1000; s++) {
        if (s > 0) a *= 1 - (1e-4 + ((0.02 - 1e-4) * (s - 1)) / 999);
        if (s % 10 === 0) { sig.push([s, Math.sqrt(a)]); noi.push([s, Math.sqrt(1 - a)]); }
      }
      const ab = alphaBar(t);
      return {
        plot: { kind: "lines", xMax: 1000, yMin: 0, yMax: 1, xLabel: ["Bước t", "Step t"], yLabel: ["Hệ số", "Coefficient"], series: [{ name: ["Phần ảnh gốc √ᾱ", "Image part √ᾱ"], pts: sig }, { name: ["Phần nhiễu √(1−ᾱ)", "Noise part √(1−ᾱ)"], pts: noi, dashed: true }], mark: [t, Math.sqrt(ab)] },
        metrics: [
          { label: ["Phần ảnh gốc", "Image part"], value: Math.sqrt(ab), digits: 3 },
          { label: ["Phần nhiễu", "Noise part"], value: Math.sqrt(1 - ab), digits: 3 },
        ],
        note: ["Huấn luyện: thêm nhiễu theo lịch rồi dạy mạng đoán lại nhiễu đã thêm. Sinh ảnh: đi ngược từ t = 1000 (gần như toàn nhiễu) về t = 0.", "Training adds noise on a schedule and teaches a network to predict that noise. Generation walks back from t = 1000 (almost pure noise) to t = 0."],
      };
    },
  },
  pagerank: {
    slider: { label: ["Hệ số giảm chấn d", "Damping d"], min: 0, max: 0.95, step: 0.05, initial: 0.85 },
    run: (d) => {
      const r = pagerank(webGraph, d);
      const top = r.indexOf(Math.max(...r));
      return {
        plot: { kind: "bars", yMin: 0, yMax: 0.6, yLabel: ["Điểm PageRank", "PageRank score"], bars: r.map((v, i) => ({ label: [`Trang ${"ABCD"[i]}`, `Page ${"ABCD"[i]}`] as Pair, value: v, hot: i === top })) },
        metrics: [
          { label: ["Trang đứng đầu", "Top page"], value: ["ABCD"[top]!, "ABCD"[top]!] },
          { label: ["Điểm trang D", "Page D score"], value: r[3]!, digits: 3 },
        ],
        note: ["Liên kết: A→B, A→C, B→C, C→A, D→C. Trang được nhiều trang quan trọng trỏ tới thì quan trọng. d = 0 cho mọi trang bằng nhau; d lớn thì cấu trúc liên kết quyết định.", "Links: A→B, A→C, B→C, C→A, D→C. A page is important if important pages link to it. d = 0 makes all pages equal; large d lets the link structure decide."],
      };
    },
  },
};

export { both };
