/**
 * Vòng không máy tính: tính nhẩm bằng một ý hay, đoán cỡ đáp số trước khi tính,
 * và soát xem số máy tính hiện ra có hợp lý không. Mọi đáp số qua sympy (scripts/why.test.ts).
 */
import { mulberry32, pick } from "../lib/prng.ts";

const R = String.raw;

export type Bi = { vi: string; en: string };
const b = (vi: string, en: string): Bi => ({ vi, en });

export type NoCalcLevel = "thcs" | "thpt";

/** Phân số tối giản, mẫu dương. */
export type Frac = { n: number; d: number };

export type MentalItem = {
  kind: "mental";
  topic: string;
  prompt: Bi;
  answer: Frac;
  /** Bước đoán trước: các nhãn lựa chọn và chỉ số nhãn đúng; null khi câu tự nó đã là ước lượng. */
  guess: { ask: Bi; options: Bi[]; right: number } | null;
  trick: Bi;
  /** Đẳng thức sympy cho cách nhẩm, và cho đáp số. */
  check: [string, string];
};

export type SanityItem = {
  kind: "sanity";
  topic: string;
  prompt: Bi;
  /** Số máy tính hiện ra, đã viết sẵn theo hai ngôn ngữ. */
  shown: Bi;
  shownValue: Frac;
  correct: Frac;
  plausible: boolean;
  why: Bi;
  /** Sympy kiểm đáp số đúng. */
  check: [string, string];
};

export type NoCalcItem = MentalItem | SanityItem;

function gcd(a: number, b2: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b2);
  while (y) [x, y] = [y, x % y];
  return x || 1;
}
export function frac(n: number, d = 1): Frac {
  const s = d < 0 ? -1 : 1;
  const g = gcd(n, d);
  return { n: (s * n) / g, d: (s * d) / g };
}
export const fracValue = (f: Frac): number => f.n / f.d;
const sym = (f: Frac): string => (f.d === 1 ? String(f.n) : `Rational(${f.n},${f.d})`);

/** Số viết theo kiểu Việt (cách hàng nghìn, phẩy thập phân) hoặc Anh. */
export function formatNumber(x: number, lang: "vi" | "en"): string {
  const rounded = Math.round(x * 1e6) / 1e6;
  const [int, dec] = Math.abs(rounded).toString().split(".");
  const grouped = (int ?? "0").replace(/\B(?=(\d{3})+(?!\d))/g, lang === "vi" ? " " : ",");
  const sign = rounded < 0 ? "−" : "";
  return sign + grouped + (dec ? (lang === "vi" ? "," : ".") + dec : "");
}
/** Cùng một số trong công thức: bản Việt dùng {,} và \ , bản Anh dùng dấu chấm và dấu phẩy, như các bài khác. */
function texNumber(x: number): Bi {
  const vi = formatNumber(x, "vi").replace(/ /g, R`\ `).replace(",", "{,}").replace("−", "-");
  const en = formatNumber(x, "en").replace(/,/g, "").replace("−", "-");
  return { vi, en };
}
const fracTex = (f: Frac): string => (f.d === 1 ? String(f.n) : f.n < 0 ? R`-\frac{${-f.n}}{${f.d}}` : R`\frac{${f.n}}{${f.d}}`);

/** Một số tròn có một chữ số khác 0 đứng đầu: 2 499 thành 2 000, 0,375 thành 0,4. */
function roundOne(x: number): number {
  const p = Math.floor(Math.log10(x));
  const unit = 10 ** p;
  return Number((Math.round(x / unit) * unit).toPrecision(1));
}

function sizeGuess(answer: Frac, rng: () => number): MentalItem["guess"] {
  const x = fracValue(answer);
  if (x <= 0) return signGuess(answer);
  const r = roundOne(x);
  const choices = [r, Number((r * 10).toPrecision(1)), Number((r / 10).toPrecision(1))];
  const order = [0, 1, 2].sort(() => rng() - 0.5);
  const options = order.map((i) => b(`khoảng ${formatNumber(choices[i]!, "vi")}`, `about ${formatNumber(choices[i]!, "en")}`));
  return { ask: b("Đoán nhanh: đáp số cỡ bao nhiêu?", "Quick guess: roughly how big is the answer?"), options, right: order.indexOf(0) };
}
function signGuess(answer: Frac): MentalItem["guess"] {
  const x = fracValue(answer);
  return {
    ask: b("Đoán nhanh: đáp số dương, âm hay bằng 0?", "Quick guess: is the answer positive, negative or zero?"),
    options: [b("Dương", "Positive"), b("Âm", "Negative"), b("Bằng 0", "Zero")],
    right: x > 0 ? 0 : x < 0 ? 1 : 2,
  };
}

type Rng = () => number;
const int = (rng: Rng, lo: number, hi: number): number => lo + Math.floor(rng() * (hi - lo + 1));

function mental(topic: string, prompt: Bi, answer: Frac, trick: Bi, check: [string, string], rng: Rng, guess = true): MentalItem {
  return { kind: "mental", topic, prompt, answer, guess: guess ? sizeGuess(answer, rng) : null, trick, check };
}

/** Các dạng tính nhẩm. Mỗi dạng cần một ý, không cần máy tính. */
const MENTAL: Record<string, { level: NoCalcLevel; make: (rng: Rng) => MentalItem }> = {
  nearSquare: {
    level: "thcs",
    make: (rng) => {
      const m = 10 * int(rng, 3, 9);
      const d = int(rng, 1, 3);
      const x = (m - d) * (m + d);
      return mental("nearSquare", b(R`Tính $${m - d}\cdot${m + d}$.`, R`Compute $${m - d}\cdot${m + d}$.`), frac(x),
        b(R`Hai số cách đều $${m}$: $(${m}-${d})(${m}+${d})=${m}^2-${d}^2=${m * m}-${d * d}$.`, R`Both numbers are the same distance from $${m}$: $(${m}-${d})(${m}+${d})=${m}^2-${d}^2=${m * m}-${d * d}$.`),
        [`(${m}-${d})*(${m}+${d})`, `${m}**2-${d}**2`], rng);
    },
  },
  fiveSquare: {
    level: "thcs",
    make: (rng) => {
      const k = int(rng, 1, 9);
      const n = 10 * k + 5;
      return mental("fiveSquare", b(R`Tính $${n}^2$.`, R`Compute $${n}^2$.`), frac(n * n),
        b(R`Số tận cùng bằng $5$: lấy $${k}\cdot${k + 1}=${k * (k + 1)}$ rồi viết thêm $25$, vì $(10k+5)^2=100k(k+1)+25$.`, R`A number ending in $5$: take $${k}\cdot${k + 1}=${k * (k + 1)}$ and append $25$, because $(10k+5)^2=100k(k+1)+25$.`),
        [`${n}**2`, `100*${k}*${k + 1}+25`], rng);
    },
  },
  times25: {
    level: "thcs",
    make: (rng) => {
      const n = 4 * int(rng, 3, 24);
      return mental("times25", b(R`Tính $25\cdot${n}$.`, R`Compute $25\cdot${n}$.`), frac(25 * n),
        b(R`$25=\frac{100}{4}$, nên $25\cdot${n}=\frac{${n}}{4}\cdot100=${n / 4}\cdot100$.`, R`$25=\frac{100}{4}$, so $25\cdot${n}=\frac{${n}}{4}\cdot100=${n / 4}\cdot100$.`),
        [`25*${n}`, `${n / 4}*100`], rng);
    },
  },
  percentSwap: {
    level: "thcs",
    make: (rng) => {
      const p = pick(rng, [4, 8, 12, 16, 24, 36, 48, 64]);
      const q = pick(rng, [25, 50]);
      const ans = frac(p * q, 100);
      return mental("percentSwap", b(R`Tính $${p}\%$ của $${q}$.`, R`Compute $${p}\%$ of $${q}$.`), ans,
        b(R`Đổi chỗ được: $${p}\%$ của $${q}$ bằng $${q}\%$ của $${p}$, mà $${q}\%$ là $${q === 50 ? R`\frac{1}{2}` : R`\frac{1}{4}`}$.`, R`They swap: $${p}\%$ of $${q}$ equals $${q}\%$ of $${p}$, and $${q}\%$ is $${q === 50 ? R`\frac{1}{2}` : R`\frac{1}{4}`}$.`),
        [`Rational(${p},100)*${q}`, `Rational(${q},100)*${p}`], rng);
    },
  },
  roundUp: {
    level: "thcs",
    make: (rng) => {
      const k = int(rng, 1, 5);
      const a = 1000 - k;
      const c = int(rng, 21, 89) * 10 + int(rng, 1, 9);
      return mental("roundUp", b(R`Tính $${a}+${c}$.`, R`Compute $${a}+${c}$.`), frac(a + c),
        b(R`$${a}$ thiếu $${k}$ là tròn $1000$: lấy $1000+${c}$ rồi bớt $${k}$.`, R`$${a}$ is $${k}$ short of $1000$: take $1000+${c}$ and subtract $${k}$.`),
        [`${a}+${c}`, `1000+${c}-${k}`], rng);
    },
  },
  times11: {
    level: "thcs",
    make: (rng) => {
      const n = int(rng, 12, 98);
      return mental("times11", b(R`Tính $${n}\cdot11$.`, R`Compute $${n}\cdot11$.`), frac(n * 11),
        b(R`Nhân $11$ là nhân $10$ rồi cộng thêm chính số đó: $${n * 10}+${n}$.`, R`Times $11$ is times $10$ plus the number itself: $${n * 10}+${n}$.`),
        [`${n}*11`, `${n}*10+${n}`], rng);
    },
  },
  fractionAdd: {
    level: "thcs",
    make: (rng) => {
      const [d1, d2] = pick(rng, [[2, 3], [3, 4], [4, 6], [2, 5], [3, 8], [6, 8], [4, 10]] as const);
      const n1 = int(rng, 1, d1 - 1);
      const n2 = int(rng, 1, d2 - 1);
      const ans = frac(n1 * d2 + n2 * d1, d1 * d2);
      const l = (d1 * d2) / gcd(d1, d2);
      return mental("fractionAdd", b(R`Tính $\frac{${n1}}{${d1}}+\frac{${n2}}{${d2}}$, viết dạng phân số.`, R`Compute $\frac{${n1}}{${d1}}+\frac{${n2}}{${d2}}$ as a fraction.`), ans,
        b(R`Quy đồng mẫu $${l}$: $\frac{${(n1 * l) / d1}}{${l}}+\frac{${(n2 * l) / d2}}{${l}}$. Cộng tử, giữ mẫu. Đừng cộng cả mẫu với mẫu.`, R`Use the common denominator $${l}$: $\frac{${(n1 * l) / d1}}{${l}}+\frac{${(n2 * l) / d2}}{${l}}$. Add the tops, keep the bottom. Never add the denominators.`),
        [`Rational(${n1},${d1})+Rational(${n2},${d2})`, sym(ans)], rng);
    },
  },
  rootFloor: {
    level: "thcs",
    make: (rng) => {
      let n = int(rng, 20, 300);
      while (Number.isInteger(Math.sqrt(n))) n += 1;
      const f = Math.floor(Math.sqrt(n));
      return mental("rootFloor", b(R`$\sqrt{${n}}$ nằm giữa hai số nguyên liên tiếp nào? Nhập số nhỏ hơn.`, R`$\sqrt{${n}}$ lies between which two consecutive whole numbers? Enter the smaller one.`), frac(f),
        b(R`$${f}^2=${f * f}$ và $${f + 1}^2=${(f + 1) ** 2}$, mà $${n}$ nằm giữa, nên $${f}<\sqrt{${n}}<${f + 1}$.`, R`$${f}^2=${f * f}$ and $${f + 1}^2=${(f + 1) ** 2}$, and $${n}$ is in between, so $${f}<\sqrt{${n}}<${f + 1}$.`),
        [`floor(sqrt(${n}))`, `${f}`], rng, false);
    },
  },
  logPower: {
    level: "thpt",
    make: (rng) => {
      const a = pick(rng, [2, 3, 5]);
      const k = int(rng, 2, 5);
      const square = rng() < 0.5;
      const base = square ? a * a : a;
      const ans = frac(k, square ? 2 : 1);
      return mental("logPower", b(R`Tính $\log_{${base}}${a ** k}$.`, R`Compute $\log_{${base}}${a ** k}$.`), ans,
        square
          ? b(R`Viết cùng cơ số $${a}$: $${a ** k}=${a}^{${k}}$ và $${base}=${a}^2$, nên đáp số là $\frac{${k}}{2}$.`, R`Use the common base $${a}$: $${a ** k}=${a}^{${k}}$ and $${base}=${a}^2$, so the answer is $\frac{${k}}{2}$.`)
          : b(R`Hỏi: $${a}$ mũ mấy bằng $${a ** k}$? Đếm: $${a}^{${k}}=${a ** k}$.`, R`Ask: $${a}$ to what power is $${a ** k}$? Count: $${a}^{${k}}=${a ** k}$.`),
        [`log(${a ** k})/log(${base})`, sym(ans)], rng);
    },
  },
  powerMix: {
    level: "thpt",
    make: (rng) => {
      const p = int(rng, 3, 9);
      const q = int(rng, 1, 3);
      const r = int(rng, 1, 3);
      const e = p + 2 * q - 3 * r;
      const ans = e >= 0 ? frac(2 ** e) : frac(1, 2 ** -e);
      return mental("powerMix", b(R`Tính $\frac{2^{${p}}\cdot4^{${q}}}{8^{${r}}}$.`, R`Compute $\frac{2^{${p}}\cdot4^{${q}}}{8^{${r}}}$.`), ans,
        b(R`Đưa hết về cơ số $2$: $4=2^2$, $8=2^3$, nên số mũ là $${p}+${2 * q}-${3 * r}=${e}$.`, R`Write everything in base $2$: $4=2^2$, $8=2^3$, so the exponent is $${p}+${2 * q}-${3 * r}=${e}$.`),
        [`2**${p}*4**${q}/8**${r}`, `2**(${e})`], rng);
    },
  },
  trigSpecial: {
    level: "thpt",
    make: (rng) => {
      const deg = pick(rng, [0, 30, 90, 150, 180, 210, 270, 330]);
      const useSin = rng() < 0.5;
      const table: Record<number, [Frac, Frac]> = {
        0: [frac(0), frac(1)], 30: [frac(1, 2), frac(0)], 90: [frac(1), frac(0)], 150: [frac(1, 2), frac(0)],
        180: [frac(0), frac(-1)], 210: [frac(-1, 2), frac(0)], 270: [frac(-1), frac(0)], 330: [frac(-1, 2), frac(0)],
      };
      // Cos của 30°, 150°, 210°, 330° có căn, nên với các góc đó chỉ hỏi sin.
      const sinOnly = [30, 150, 210, 330].includes(deg);
      const s = useSin || sinOnly;
      const ans = table[deg]![s ? 0 : 1];
      const fn = s ? R`\sin` : R`\cos`;
      return mental("trigSpecial", b(R`Tính $${fn}${deg}^\circ$.`, R`Compute $${fn}${deg}^\circ$.`), ans,
        b(R`Nhìn điểm ứng với $${deg}^\circ$ trên đường tròn đơn vị: ${s ? "sin là tung độ" : "cos là hoành độ"}. Đáp số là $${fracTex(ans)}$.`, R`Look at the point for $${deg}^\circ$ on the unit circle: ${s ? "sine is its height" : "cosine is its x"}. The answer is $${fracTex(ans)}$.`),
        [`${s ? "sin" : "cos"}(pi*${deg}/180)`, sym(ans)], rng);
    },
  },
  cubeSlope: {
    level: "thpt",
    make: (rng) => {
      const k = int(rng, -4, 5) || 2;
      const ans = frac(3 * k * k);
      return mental("cubeSlope", b(R`Hệ số góc tiếp tuyến của $y=x^3$ tại $x=${k}$ là bao nhiêu?`, R`What is the slope of the tangent to $y=x^3$ at $x=${k}$?`), ans,
        b(R`$(x^3)'=3x^2$, nên tại $x=${k}$ là $3\cdot${k * k}$. Đồ thị $x^3$ luôn đi lên, nên hệ số góc không âm.`, R`$(x^3)'=3x^2$, so at $x=${k}$ it is $3\cdot${k * k}$. The graph of $x^3$ always rises, so the slope is never negative.`),
        [`diff(x**3,x).subs(x,${k})`, `${3 * k * k}`], rng);
    },
  },
};

function sanity(topic: string, prompt: Bi, correct: Frac, shownValue: Frac, why: { ok: Bi; bad: Bi }, check: [string, string]): SanityItem {
  const plausible = correct.n === shownValue.n && correct.d === shownValue.d;
  const v = fracValue(shownValue);
  return {
    kind: "sanity",
    topic,
    prompt,
    shown: { vi: formatNumber(v, "vi"), en: formatNumber(v, "en") },
    shownValue,
    correct,
    plausible,
    why: plausible ? why.ok : why.bad,
    check,
  };
}

/** Các tình huống máy tính hiện một con số: có thể đúng, có thể vì bấm nhầm. */
const SANITY: Record<string, (rng: Rng) => SanityItem> = {
  discount: (rng) => {
    const price = 20 * int(rng, 5, 25);
    const p = pick(rng, [10, 15, 20, 25, 30]);
    const correct = frac(price * (100 - p), 100);
    const slips = [frac(price * (100 + p), 100), frac(price * p, 100), frac(price * (1000 - p), 1000)];
    const shown = rng() < 0.5 ? correct : pick(rng, slips);
    const ten = texNumber(price / 10);
    const right = texNumber(fracValue(correct));
    return sanity("discount",
      b(R`Áo giá $${texNumber(price).vi}$ nghìn đồng, giảm $${p}\%$. Bạn bấm máy tính giá mới.`, R`A shirt costs $${texNumber(price).en}$ thousand dong, with $${p}\%$ off. You use a calculator for the new price.`),
      correct, shown,
      {
        ok: b(R`Hợp lý. $10\%$ của giá là $${ten.vi}$, nên giảm $${p}\%$ thì giá mới hơi thấp hơn giá cũ một chút, đúng là $${right.vi}$.`, R`Sensible. $10\%$ of the price is $${ten.en}$, so $${p}\%$ off lands a little below the old price, at $${right.en}$.`),
        bad: b(R`Không hợp lý. Giảm giá thì giá mới phải nhỏ hơn giá cũ nhưng không quá nhỏ. $10\%$ của giá là $${ten.vi}$, nên đáp số đúng là $${right.vi}$.`, R`Not sensible. After a discount the price must be lower than before, but not tiny. $10\%$ of the price is $${ten.en}$, so the right answer is $${right.en}$.`),
      },
      [`${price}*(1-Rational(${p},100))`, sym(correct)]);
  },
  mean: (rng) => {
    const scores = Array.from({ length: 5 }, () => int(rng, 5, 10));
    const sum = scores.reduce((s, x) => s + x, 0);
    const correct = frac(sum, 5);
    const lo = Math.min(...scores);
    const hi = Math.max(...scores);
    const slip = pick(rng, [frac(sum), frac(sum, 4), frac(sum, 2)]);
    const bad = fracValue(slip) < lo || fracValue(slip) > hi ? slip : frac(sum);
    const shown = rng() < 0.5 ? correct : bad;
    const list = scores.join(R`;\ `);
    const listEn = scores.join(R`,\ `);
    const right = texNumber(fracValue(correct));
    return sanity("mean",
      b(R`Năm bài kiểm tra được $${list}$ điểm. Bạn bấm máy tính điểm trung bình.`, R`Five tests scored $${listEn}$. You use a calculator for the mean.`),
      correct, shown,
      {
        ok: b(R`Hợp lý: trung bình nằm giữa điểm thấp nhất $${lo}$ và cao nhất $${hi}$, và bằng $${right.vi}$.`, R`Sensible: the mean sits between the lowest $${lo}$ and the highest $${hi}$, and it is $${right.en}$.`),
        bad: b(R`Không hợp lý: trung bình phải nằm giữa điểm thấp nhất $${lo}$ và cao nhất $${hi}$. Có lẽ quên chia hoặc chia sai số bài; đúng là $\frac{${sum}}{5}=${right.vi}$.`, R`Not sensible: the mean must lie between the lowest $${lo}$ and the highest $${hi}$. Perhaps the division was skipped or wrong; it should be $\frac{${sum}}{5}=${right.en}$.`),
      },
      [`Rational(${sum},5)`, sym(correct)]);
  },
  chance: (rng) => {
    const r = int(rng, 2, 9);
    const g = int(rng, 2, 9);
    const correct = frac(r, r + g);
    const shown = rng() < 0.5 ? correct : frac(r + g, r);
    const right = texNumber(Math.round(fracValue(correct) * 100) / 100);
    return sanity("chance",
      b(R`Túi có $${r}$ bi đỏ và $${g}$ bi xanh. Bạn bấm máy tính xác suất rút được bi đỏ.`, R`A bag holds $${r}$ red and $${g}$ green marbles. You use a calculator for the chance of drawing red.`),
      correct, shown,
      {
        ok: b(R`Hợp lý: xác suất nằm giữa $0$ và $1$, và bằng $\frac{${r}}{${r + g}}\approx${right.vi}$.`, R`Sensible: a probability lies between $0$ and $1$, and this is $\frac{${r}}{${r + g}}\approx${right.en}$.`),
        bad: b(R`Không hợp lý: xác suất không bao giờ lớn hơn $1$. Tử và mẫu bị đảo; đúng là $\frac{${r}}{${r + g}}$.`, R`Not sensible: a probability is never more than $1$. Top and bottom were swapped; it should be $\frac{${r}}{${r + g}}$.`),
      },
      [`Rational(${r},${r + g})`, sym(correct)]);
  },
  travel: (rng) => {
    const v = pick(rng, [40, 50, 60, 80]);
    const t = int(rng, 2, 5);
    const s = v * t;
    const correct = frac(t);
    const shown = rng() < 0.5 ? correct : frac(s * v);
    return sanity("travel",
      b(R`Ô tô đi $${s}$ km với tốc độ $${v}$ km/h. Bạn bấm máy tính số giờ đi.`, R`A car drives $${s}$ km at $${v}$ km/h. You use a calculator for the hours taken.`),
      correct, shown,
      {
        ok: b(R`Hợp lý: mỗi giờ đi $${v}$ km, cần $${t}$ giờ cho $${s}$ km.`, R`Sensible: $${v}$ km each hour, so $${s}$ km takes $${t}$ hours.`),
        bad: b(R`Không hợp lý: số giờ đó dài hơn cả năm. Thời gian bằng quãng đường chia tốc độ, không phải nhân: $\frac{${s}}{${v}}=${t}$.`, R`Not sensible: that is more hours than in a year. Time is distance divided by speed, not times: $\frac{${s}}{${v}}=${t}$.`),
      },
      [`Rational(${s},${v})`, sym(correct)]);
  },
};

export const MENTAL_KINDS = Object.keys(MENTAL);
export const SANITY_KINDS = Object.keys(SANITY);

/** Một vòng 10 câu: 7 câu tính nhẩm (mỗi câu một dạng khác nhau) và 3 câu soát máy tính ở vị trí 3, 6, 9. */
export function makeRound(seed: number, level: NoCalcLevel): NoCalcItem[] {
  const rng = mulberry32(seed);
  const pool = MENTAL_KINDS.filter((k) => level === "thpt" || MENTAL[k]!.level === "thcs");
  // Lớp 10–12 ưu tiên các dạng THPT, nhưng vẫn trộn vài dạng nhẩm cơ bản.
  const shuffled = [...pool].sort(() => rng() - 0.5);
  const preferred = level === "thpt" ? [...shuffled.filter((k) => MENTAL[k]!.level === "thpt"), ...shuffled.filter((k) => MENTAL[k]!.level === "thcs")] : shuffled;
  const mentalItems = preferred.slice(0, 7).sort(() => rng() - 0.5).map((k) => MENTAL[k]!.make(rng));
  const sanityKinds = [...SANITY_KINDS].sort(() => rng() - 0.5).slice(0, 3);
  const sanityItems = sanityKinds.map((k) => SANITY[k]!(rng));
  const out: NoCalcItem[] = [];
  for (let i = 0; i < 10; i += 1) {
    out.push((i + 1) % 3 === 0 ? sanityItems.shift()! : mentalItems.shift()!);
  }
  return out;
}

/** So câu trả lời: chấp nhận số thập phân hoặc phân số, sai lệch rất nhỏ. */
export function sameNumber(value: number, expected: Frac): boolean {
  return Math.abs(value - fracValue(expected)) < 1e-9 * Math.max(1, Math.abs(fracValue(expected)));
}
