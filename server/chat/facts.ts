/**
 * Exact numbers for the tutor. Language models slip on arithmetic (a live reply hinted "Δ = 9"
 * for x² − 5x + 6 = 0, where Δ = 1). When the student's message holds a linear or quadratic
 * equation in x, the server computes Δ, Δ' and the roots exactly and hands them to the model.
 */

type Frac = { n: number; d: number };

function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
}

function frac(n: number, d = 1): Frac {
  if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d) || !d) throw new RangeError("Unsafe rational");
  if (d < 0) [n, d] = [-n, -d];
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
}

const add = (x: Frac, y: Frac): Frac => frac(x.n * y.d + y.n * x.d, x.d * y.d);
const mul = (x: Frac, y: Frac): Frac => frac(x.n * y.n, x.d * y.d);
const neg = (x: Frac): Frac => frac(-x.n, x.d);
const isZero = (x: Frac): boolean => x.n === 0;

function tex(x: Frac): string {
  if (x.d === 1) return String(x.n);
  return `${x.n < 0 ? "-" : ""}\\frac{${Math.abs(x.n)}}{${x.d}}`;
}

function parseNumber(raw: string): Frac | null {
  if (/^\d+\/\d+$/.test(raw)) {
    const [n, d] = raw.split("/").map(Number);
    return d ? frac(n!, d!) : null;
  }
  if (/^\d+(\.\d+)?$/.test(raw)) {
    const [whole, part = ""] = raw.split(".");
    const d = 10 ** part.length;
    return frac(Number(whole) * d + Number(part || 0), d);
  }
  return null;
}

/** Coefficients [c, b, a] of one side, or null when the side is not a polynomial of degree ≤ 2 in x. */
function parseSide(side: string): Frac[] | null {
  if (!side || /[+-]$|[+-]{2}|(^|[^\d])\*|\*(?!x)/.test(side)) return null;
  const coeffs = [frac(0), frac(0), frac(0)];
  const terms = side.replace(/-/g, "+-").split("+").filter((part) => part !== "");
  for (const term of terms) {
    const m = /^(-?)(\d+(?:\.\d+)?(?:\/\d+)?)?\*?(x(?:\^([12]))?)?$/.exec(term);
    if (!m || (!m[2] && !m[3])) return null;
    let value = m[2] ? parseNumber(m[2]) : frac(1);
    if (!value) return null;
    if (m[1]) value = neg(value);
    const power = m[3] ? Number(m[4] ?? 1) : 0;
    coeffs[power] = add(coeffs[power]!, value);
  }
  return coeffs;
}

function normalize(text: string): string {
  return text
    .replace(/\$/g, " ")
    .replace(/\\cdot|×|·/g, "*")
    .replace(/[−–—]/g, "-")
    .replace(/²/g, "^2")
    .replace(/\^\{(\d)\}/g, "^$1")
    .replace(/(\d),(\d)/g, "$1.$2")
    .replace(/\\(?:d?frac)\{(\d+)\}\{(\d+)\}/g, "$1/$2")
    .replace(/X/g, "x");
}

type Equation = { a: Frac; b: Frac; c: Frac };

/** Accept a complete problem only. Partial matches like the x=1 in sin x=1 are misleading. */
export function findEquation(text: string): Equation | null {
  const raw = normalize(text).trim()
    .replace(/^(?:(?:hãy\s+)?giải(?:\s+(?:phương trình|pt))?|tìm\s+x|solve(?:\s+(?:the\s+)?equation)?|phương trình)\s*:?\s*/iu, "")
    .replace(/\s*(?:nhé|please)?[.?!]?$/iu, "");
  if (raw.length > 160 || /\d\s+\d|\d{7}/.test(raw)) return null;
  const flat = raw.replace(/\s+/g, "");
  if (!/^[-+*/^.\dx]+=[-+*/^.\dx]+$/.test(flat) || !flat.includes("x")) return null;
  try {
    const [left, right] = flat.split("=");
    const l = parseSide(left!);
    const r = parseSide(right!);
    if (!l || !r) return null;
    const [c, b, a] = [0, 1, 2].map(i => add(l[i]!, neg(r[i]!)));
    if (isZero(a!) && isZero(b!)) return null;
    if ([a!, b!, c!].some(x => Math.abs(x.n) > 10000 || x.d > 100)) return null;
    return { a: a!, b: b!, c: c! };
  } catch (error) {
    if (error instanceof RangeError) return null;
    throw error;
  }
}

/** √(p/q) with q a perfect square after scaling: returns k·√m over den, all integers, m square-free. */
function sqrtParts(x: Frac): { k: number; m: number; den: number } {
  // √(n/d) = √(n·d) / d
  let m = x.n * x.d;
  if (!Number.isSafeInteger(m) || m > 1e10) throw new RangeError("Radicand too large");
  let k = 1;
  for (let f = 2; f * f <= m; f += 1) {
    while (m % (f * f) === 0) {
      m /= f * f;
      k *= f;
    }
  }
  return { k, m, den: x.d };
}

function equationTex({ a, b, c }: Equation): string {
  const parts: string[] = [];
  const term = (coef: Frac, body: string) => {
    if (isZero(coef)) return;
    const sign = coef.n < 0 ? "-" : parts.length ? "+" : "";
    const abs = frac(Math.abs(coef.n), coef.d);
    const shown = body && abs.n === 1 && abs.d === 1 ? "" : tex(abs);
    parts.push(`${sign}${shown}${body}`);
  };
  term(a, "x^2");
  term(b, "x");
  term(c, "");
  return `${parts.join(" ") || "0"} = 0`;
}

export function equationFacts(eq: Equation, en = false): string {
  const { a, b, c } = eq;
  const lines = [`${en ? "Collect terms over the reals" : "Trên tập số thực, chuyển vế và thu gọn"} $${equationTex(eq)}$.`];
  if (isZero(a)) {
    lines.push(`${en ? "Move the constant and divide both sides by" : "Chuyển hằng số sang vế phải rồi chia hai vế cho"} $${tex(b)}\\ne 0$.`);
    lines.push(`${en ? "Linear equation" : "Phương trình bậc nhất"}: $x = ${tex(mul(neg(c), frac(b.d, b.n)))}$.`);
    return lines.join("\n");
  }
  lines.push(`$a = ${tex(a)}$, $b = ${tex(b)}$, $c = ${tex(c)}$.`);
  const delta = add(mul(b, b), neg(mul(frac(4), mul(a, c))));
  lines.push(`$\\Delta = b^2 - 4ac = ${tex(delta)}$.`);
  const half = mul(b, frac(1, 2));
  if (half.d === 1) lines.push(`$b' = ${tex(half)}$, $\\Delta' = b'^2 - ac = ${tex(add(mul(half, half), neg(mul(a, c))))}$.`);
  const twoA = mul(frac(2), a);
  if (delta.n >= 0) lines.push(`${en ? "Apply" : "Áp dụng"} $x=\\frac{-b\\pm\\sqrt{\\Delta}}{2a}$.`);
  if (delta.n < 0) {
    lines.push(en ? "$\\Delta < 0$: no real roots." : "$\\Delta < 0$: phương trình vô nghiệm (trong tập số thực).");
  } else if (delta.n === 0) {
    lines.push(`$\\Delta = 0$: ${en ? "double root" : "nghiệm kép"} $x = ${tex(mul(neg(b), frac(twoA.d, twoA.n)))}$.`);
  } else {
    const { k, m, den } = sqrtParts(delta);
    if (m === 1) {
      const root = frac(k, den);
      const x1 = mul(add(neg(b), neg(root)), frac(twoA.d, twoA.n));
      const x2 = mul(add(neg(b), root), frac(twoA.d, twoA.n));
      const [lo, hi] = x1.n / x1.d <= x2.n / x2.d ? [x1, x2] : [x2, x1];
      lines.push(`$\\Delta > 0$, $\\sqrt{\\Delta} = ${tex(root)}$: ${en ? "two roots" : "hai nghiệm"} $x_1 = ${tex(lo)}$, $x_2 = ${tex(hi)}$.`);
    } else {
      // x = (-b ± √Δ) / 2a with √Δ = (k/den)√m, rewritten as (P ± Q√m) / R in integers.
      const L = (b.d * den) / gcd(b.d, den);
      let P = ((-b.n * L) / b.d) * a.d;
      let Q = ((k * L) / den) * a.d;
      let R = L * 2 * a.n;
      const g = gcd(gcd(P, Q), R);
      [P, Q, R] = [P / g, Q / g, R / g];
      if (R < 0) [P, R] = [-P, -R];
      Q = Math.abs(Q);
      const top = `${P === 0 ? "" : P} \\pm ${Q === 1 ? "" : Q}\\sqrt{${m}}`.trim();
      const shown = R === 1 ? top : `\\frac{${top}}{${R}}`;
      lines.push(`$\\Delta > 0$, $\\sqrt{\\Delta}$ ${en ? "is irrational" : "vô tỉ"}: ${en ? "two roots" : "hai nghiệm"} $x = ${shown}$.`);
    }
  }
  if (delta.n >= 0) lines.push(`${en ? "Vieta" : "Vi-ét"}: $x_1 + x_2 = ${tex(mul(neg(b), frac(a.d, a.n)))}$, $x_1 x_2 = ${tex(mul(c, frac(a.d, a.n)))}$.`);
  return lines.join("\n");
}

export function checkedEquation(text: string, en = false) {
  const eq = findEquation(text);
  if (!eq) return null;
  try {
    return { facts: equationFacts(eq, en), quadratic: !isZero(eq.a), standard: equationTex(eq) };
  } catch (error) {
    if (error instanceof RangeError) return null;
    throw error;
  }
}

export function verifiedNote(text: string): string {
  const result = checkedEquation(text);
  return result ? "\nVerified numbers for this equation over the reals. Use as a private check, following the selected answer style. Do not reveal solutions in hint mode.\n" + result.facts : "";
}
