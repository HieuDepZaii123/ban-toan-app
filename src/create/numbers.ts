/**
 * Một số, nhiều cách: người học dùng các số cho sẵn và + − × ÷ cùng dấu ngoặc để tạo ra số mục
 * tiêu. Phép tính dùng phân số chính xác, nên 8 / (3 − 8 / 3) ra đúng 24, không lệch vì làm tròn.
 */
export type NumberGame = {
  id: string;
  title: { vi: string; en: string };
  /** Các số phải dùng, mỗi số đúng một lần. */
  digits: number[];
  /** Số cần tạo ra. Nhiều mục tiêu thì người học tìm lần lượt. */
  targets: number[];
  /** Cho phép ghép chữ số như 44. */
  join?: boolean;
  /** Một lời giải cho mỗi mục tiêu, để kiểm rằng đề giải được. */
  samples: string[];
  note: { vi: string; en: string };
};

export const GAMES: NumberGame[] = [
  {
    id: "muoi-1234",
    title: { vi: "Tạo số 10 từ 1, 2, 3, 4", en: "Make 10 from 1, 2, 3, 4" },
    digits: [1, 2, 3, 4],
    targets: [10],
    samples: ["1+2+3+4"],
    note: { vi: "Có rất nhiều cách. Bạn tìm được bao nhiêu cách khác nhau?", en: "There are many ways. How many different ones can you find?" },
  },
  {
    id: "hai-tu-1234",
    title: { vi: "Tạo số 24 từ 1, 2, 3, 4", en: "Make 24 from 1, 2, 3, 4" },
    digits: [1, 2, 3, 4],
    targets: [24],
    samples: ["1*2*3*4"],
    note: { vi: "Nhân hết là một cách. Còn cách nào dùng phép cộng không?", en: "Multiplying them all is one way. Is there one that uses addition?" },
  },
  {
    id: "bon-so-4",
    title: { vi: "Bốn số 4", en: "Four fours" },
    digits: [4, 4, 4, 4],
    targets: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    join: true,
    samples: ["44/44", "4/4+4/4", "(4+4+4)/4", "4*(4-4)+4", "(4*4+4)/4", "4+(4+4)/4", "44/4-4", "4+4+4-4", "4+4+4/4", "(44-4)/4"],
    note: { vi: "Dùng đúng bốn chữ số 4 để tạo mỗi số từ 1 đến 10. Được ghép 44.", en: "Use exactly four 4s to make each number from 1 to 10. You may write 44." },
  },
  {
    id: "kho-3388",
    title: { vi: "Thử thách khó: 3, 3, 8, 8 thành 24", en: "Hard: make 24 from 3, 3, 8, 8" },
    digits: [3, 3, 8, 8],
    targets: [24],
    samples: ["8/(3-8/3)"],
    note: { vi: "Cộng, trừ, nhân đều không đủ. Phân số có thể giúp bạn.", en: "Adding, subtracting and multiplying are not enough. A fraction might help." },
  },
  {
    id: "kho-1346",
    title: { vi: "Thử thách khó: 1, 3, 4, 6 thành 24", en: "Hard: make 24 from 1, 3, 4, 6" },
    digits: [1, 3, 4, 6],
    targets: [24],
    samples: ["6/(1-3/4)"],
    note: { vi: "Đây là một câu nổi tiếng là khó. Gợi ý: thử chia cho một phân số.", en: "This one is famously hard. Hint: try dividing by a fraction." },
  },
];

type Frac = { n: number; d: number };

function frac(n: number, d = 1): Frac {
  if (d === 0) throw new Error("chia cho 0");
  const g = gcdInt(n, d);
  const sign = d < 0 ? -1 : 1;
  return { n: (sign * n) / g, d: (sign * d) / g };
}

function gcdInt(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) [x, y] = [y, x % y];
  return x || 1;
}

export type Parsed = { ok: true; value: Frac; numbers: number[]; text: string } | { ok: false; why: "syntax" | "zero" };

/** Đọc và tính một biểu thức chỉ gồm số tự nhiên, + − × ÷ và dấu ngoặc. */
export function parseExpr(input: string): Parsed {
  const text = input
    .replace(/\s+/g, "")
    .replace(/[×xX·]/g, "*")
    .replace(/[÷:]/g, "/")
    .replace(/[−–]/g, "-");
  if (!text || text.length > 60 || !/^[0-9+\-*/()]+$/.test(text)) return { ok: false, why: "syntax" };
  let i = 0;
  const numbers: number[] = [];
  const peek = () => text[i];
  const expr = (): Frac => {
    let left = term();
    while (peek() === "+" || peek() === "-") {
      const op = text[i++];
      const right = term();
      left = op === "+" ? frac(left.n * right.d + right.n * left.d, left.d * right.d) : frac(left.n * right.d - right.n * left.d, left.d * right.d);
    }
    return left;
  };
  const term = (): Frac => {
    let left = factor();
    while (peek() === "*" || peek() === "/") {
      const op = text[i++];
      const right = factor();
      if (op === "/" && right.n === 0) throw new RangeError("zero");
      left = op === "*" ? frac(left.n * right.n, left.d * right.d) : frac(left.n * right.d, left.d * right.n);
    }
    return left;
  };
  const factor = (): Frac => {
    if (peek() === "(") {
      i++;
      const inner = expr();
      if (peek() !== ")") throw new SyntaxError("ngoặc");
      i++;
      return inner;
    }
    const start = i;
    while (i < text.length && /[0-9]/.test(text[i] ?? "")) i++;
    if (start === i) throw new SyntaxError("số");
    const value = Number(text.slice(start, i));
    numbers.push(value);
    return frac(value);
  };
  try {
    const value = expr();
    if (i !== text.length) return { ok: false, why: "syntax" };
    return { ok: true, value, numbers, text };
  } catch (error) {
    return { ok: false, why: error instanceof RangeError ? "zero" : "syntax" };
  }
}

const sorted = (xs: number[]) => [...xs].sort((a, b) => a - b).join(",");

export type Judged =
  | { ok: true; target: number; text: string }
  | { ok: false; why: "syntax" | "zero" | "digits" | "miss"; value?: string };

/** Biểu thức có dùng đúng các số cho sẵn không, và ra số mục tiêu nào. */
export function judgeExpr(game: NumberGame, input: string): Judged {
  const parsed = parseExpr(input);
  if (!parsed.ok) return { ok: false, why: parsed.why };
  const used = game.join ? parsed.numbers.flatMap((n) => String(n).split("").map(Number)) : parsed.numbers;
  if (sorted(used) !== sorted(game.digits)) return { ok: false, why: "digits" };
  const { n, d } = parsed.value;
  const hit = game.targets.find((target) => d === 1 && n === target);
  if (hit === undefined) return { ok: false, why: "miss", value: d === 1 ? String(n) : `${n}/${d}` };
  return { ok: true, target: hit, text: parsed.text };
}
