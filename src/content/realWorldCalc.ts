/** Ví dụ thực tế: tình huống đời sống, lời giải và kết quả tính từ một phép tính kiểm tra. */
export type RealWorld = { field: string; situation: string; solution: string; value: number };

/** Lĩnh vực, tình huống, lời giải và phép tính kiểm tra cho ra kết quả. */
export type RealWorldRow = [field: string, situation: string, solution: string, calc: string];

const FUNCTIONS: Record<string, (...args: number[]) => number> = {
  sqrt: Math.sqrt, cbrt: Math.cbrt, round: Math.round, ceil: Math.ceil, floor: Math.floor,
  max: Math.max, min: Math.min, abs: Math.abs, hypot: Math.hypot, log: Math.log, log10: Math.log10,
  exp: Math.exp, sin: Math.sin, cos: Math.cos, asin: Math.asin, atan: Math.atan,
};
const CONSTANTS: Record<string, number> = { PI: Math.PI, SQRT2: Math.SQRT2, E: Math.E };

/**
 * Tính một phép tính kiểm tra gồm số, + − × ÷, lũy thừa **, dấu ngoặc và vài hàm của Math.
 * Bộ đọc tự viết, không chạy mã, nên một chuỗi lạ chỉ gây lỗi chứ không làm gì khác.
 */
export function evaluateCalc(calc: string): number {
  const tokens = calc.match(/\d+(?:\.\d+)?|\*\*|Math\.[A-Za-z0-9]+|[-+*/(),]|\S/g) ?? [];
  let at = 0;
  const fail = (): never => { throw new Error(`Phép tính kiểm tra không hợp lệ: ${calc}`); };
  const peek = () => tokens[at];
  const take = (want?: string) => {
    const token = tokens[at];
    if (token === undefined || (want !== undefined && token !== want)) fail();
    at += 1;
    return token!;
  };
  function sum(): number {
    let value = product();
    while (peek() === "+" || peek() === "-") value = take() === "+" ? value + product() : value - product();
    return value;
  }
  function product(): number {
    let value = unary();
    while (peek() === "*" || peek() === "/") value = take() === "*" ? value * unary() : value / unary();
    return value;
  }
  function unary(): number {
    if (peek() === "-") { take(); return -unary(); }
    if (peek() === "+") { take(); return unary(); }
    return power();
  }
  function power(): number {
    const base = atom();
    if (peek() !== "**") return base;
    take();
    return base ** unary();
  }
  function atom(): number {
    const token = take();
    if (/^\d/.test(token)) return Number(token);
    if (token === "(") { const value = sum(); take(")"); return value; }
    if (token.startsWith("Math.")) {
      const name = token.slice(5);
      if (Object.hasOwn(CONSTANTS, name)) return CONSTANTS[name]!;
      const fn = Object.hasOwn(FUNCTIONS, name) ? FUNCTIONS[name] : undefined;
      if (!fn) return fail();
      take("(");
      const args = [sum()];
      while (peek() === ",") { take(); args.push(sum()); }
      take(")");
      return fn(...args);
    }
    return fail();
  }
  const value = sum();
  if (at !== tokens.length) fail();
  return value;
}

/** Viết số theo kiểu Việt Nam: dấu phẩy thập phân, tối đa bốn chữ số sau dấu phẩy. */
export function formatValue(value: number): string {
  const rounded = Math.round(value * 10000) / 10000;
  return String(rounded).replace("-", "−").replace(".", ",");
}

export function realWorldOf(row: RealWorldRow | undefined): RealWorld | undefined {
  if (!row) return undefined;
  const [field, situation, solution, calc] = row;
  return { field, situation, solution, value: evaluateCalc(calc) };
}
