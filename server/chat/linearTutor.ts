// Exact rational arithmetic for one-variable linear inequalities and 2×2 linear systems.
// Only linear expressions are parsed; input is never executed.

type Q = { n: bigint; d: bigint };
type Lin = { v: Q[]; k: Q };
type Rel = ">" | "<" | "≥" | "≤";
type Row = { a: Q; b: Q; c: Q };

const abs = (n: bigint) => (n < 0n ? -n : n);
function gcd(a: bigint, b: bigint): bigint {
  a = abs(a);
  b = abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1n;
}
function q(n: bigint, d = 1n): Q {
  if (!d) throw new RangeError("zero denominator");
  if (d < 0n) {
    n = -n;
    d = -d;
  }
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
}
const zero = () => q(0n);
const isZero = (x: Q) => x.n === 0n;
const neg = (x: Q): Q => ({ n: -x.n, d: x.d });
const absQ = (x: Q): Q => ({ n: abs(x.n), d: x.d });
const add = (x: Q, y: Q): Q => q(x.n * y.d + y.n * x.d, x.d * y.d);
const sub = (x: Q, y: Q): Q => q(x.n * y.d - y.n * x.d, x.d * y.d);
const mul = (x: Q, y: Q): Q => q(x.n * y.n, x.d * y.d);
function div(x: Q, y: Q): Q {
  if (!y.n) throw new RangeError("division by zero");
  return q(x.n * y.d, x.d * y.n);
}

function decimal(token: string): Q {
  const [whole = "", tail = ""] = token.split(".");
  return q(BigInt((whole || "0") + tail), 10n ** BigInt(tail.length));
}

function texQ(x: Q): string {
  if (x.d === 1n) return String(x.n);
  return (x.n < 0n ? "-" : "") + `\\frac{${abs(x.n)}}{${x.d}}`;
}

function varMagnitude(coeff: Q, name: string): string {
  const mag = absQ(coeff);
  if (mag.n === mag.d) return name;
  return texQ(mag) + name;
}

function linTex(v: Q[], k: Q, vars: string[]): string {
  let out = "";
  const push = (term: string, negative: boolean) => {
    out += out ? (negative ? "-" : "+") + term : (negative ? "-" : "") + term;
  };
  for (let i = 0; i < v.length; i++) {
    const coeff = v[i]!;
    if (!isZero(coeff)) push(varMagnitude(coeff, vars[i]!), coeff.n < 0n);
  }
  if (!isZero(k)) push(texQ(absQ(k)), k.n < 0n);
  return out || "0";
}

// ---------- Linear expression parser ----------

type Token = { t: "num" | "var" | "op" | "(" | ")"; s: string };

function lex(source: string, vars: string[]): Token[] | undefined {
  const out: Token[] = [];
  for (let i = 0; i < source.length; ) {
    const ch = source[i]!;
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (/[0-9.]/.test(ch)) {
      const m = /^(?:\d+(?:\.\d+)?|\.\d+)/.exec(source.slice(i));
      if (!m || m[0].length > 18) return;
      out.push({ t: "num", s: m[0] });
      i += m[0].length;
      continue;
    }
    if (/[a-zA-Z]/.test(ch)) {
      const name = ch.toLowerCase();
      if (!vars.includes(name)) return;
      if (i + 1 < source.length && /[a-zA-Z]/.test(source[i + 1]!)) return;
      out.push({ t: "var", s: name });
      i++;
      continue;
    }
    if ("+-*/()".includes(ch)) {
      out.push({ t: ch === "(" ? "(" : ch === ")" ? ")" : "op", s: ch });
      i++;
      continue;
    }
    return;
  }
  return out;
}

function parseLin(source: string, vars: string[]): Lin | undefined {
  const tokens = lex(source, vars);
  if (!tokens?.length) return;
  const scale = (a: Lin, c: Q): Lin => ({ v: a.v.map((x) => mul(x, c)), k: mul(a.k, c) });
  const hasVar = (a: Lin) => a.v.some((x) => !isZero(x));
  let pos = 0;
  const peek = () => tokens[pos];
  const next = () => tokens[pos++];

  function primary(): Lin | undefined {
    const token = next();
    if (!token) return;
    if (token.t === "num") {
      if (token.s === ".") return;
      return { v: vars.map(() => zero()), k: decimal(token.s) };
    }
    if (token.t === "var") return { v: vars.map((name) => (name === token.s ? q(1n) : zero())), k: zero() };
    if (token.t === "(") {
      const inner = expr();
      if (!inner || next()?.t !== ")") return;
      return inner;
    }
  }
  function unary(): Lin | undefined {
    const token = peek();
    if (token?.t === "op" && (token.s === "+" || token.s === "-")) {
      next();
      const inner = unary();
      if (!inner) return;
      return token.s === "-" ? scale(inner, q(-1n)) : inner;
    }
    return primary();
  }
  function multiply(a: Lin, b: Lin): Lin | undefined {
    if (hasVar(a) && hasVar(b)) return; // quadratic or bilinear
    if (hasVar(a)) return scale(a, b.k);
    if (hasVar(b)) return scale(b, a.k);
    return { v: vars.map(() => zero()), k: mul(a.k, b.k) };
  }
  function term(): Lin | undefined {
    let left = unary();
    if (!left) return;
    for (;;) {
      const token = peek();
      if (token?.t === "op" && (token.s === "*" || token.s === "/")) {
        next();
        const right = unary();
        if (!right) return;
        if (token.s === "*") {
          left = multiply(left, right);
          if (!left) return;
        } else {
          if (hasVar(right) || isZero(right.k)) return;
          left = scale(left, div(q(1n), right.k));
        }
      } else if (token && (token.t === "var" || token.t === "(")) {
        const right = unary();
        if (!right) return;
        left = multiply(left, right);
        if (!left) return;
      } else break;
    }
    return left;
  }
  function expr(): Lin | undefined {
    let left = term();
    if (!left) return;
    for (;;) {
      const token = peek();
      if (token?.t === "op" && (token.s === "+" || token.s === "-")) {
        next();
        const right = term();
        if (!right) return;
        left = {
          v: left.v.map((x, i) => (token.s === "+" ? add(x, right.v[i]!) : sub(x, right.v[i]!))),
          k: token.s === "+" ? add(left.k, right.k) : sub(left.k, right.k),
        };
      } else break;
    }
    return left;
  }

  const result = expr();
  return result && pos === tokens.length ? result : undefined;
}

// ---------- One-variable linear inequalities ----------

function relTex(op: Rel): string {
  return op === "≥" ? "\\ge" : op === "≤" ? "\\le" : op;
}
function flip(op: Rel): Rel {
  return op === ">" ? "<" : op === "<" ? ">" : op === "≥" ? "≤" : "≥";
}
function holds(c: Q, op: Rel): boolean {
  if (op === ">") return c.n > 0n;
  if (op === "<") return c.n < 0n;
  if (op === "≥") return c.n >= 0n;
  return c.n <= 0n;
}

function normalizeMath(body: string): string {
  let s = body.trim().replace(/^\$([^$]+)\$$/, "$1")
    .replace(/\\geq?(?![a-zA-Z])/g, "≥")
    .replace(/\\leq?(?![a-zA-Z])/g, "≤")
    .replace(/\\(?:left|right)(?=[()])/g, "")
    .replace(/>=/g, "≥")
    .replace(/<=/g, "≤")
    .replace(/[×·]/g, "*")
    .replace(/÷/g, "/")
    .replace(/[−–]/g, "-")
    .replace(/\\(?:cdot|times)(?![a-zA-Z])/g, "*")
    .replace(/(\d),(?=\d)/g, "$1.");
  for (let i = 0; i < 3; i++) s = s.replace(/\\[dt]?frac\{([^{}]+)\}\{([^{}]+)\}/g, "(($1)/($2))");
  return s;
}

type Inequality = { left: Lin; right: Lin; op: Rel };

// Match Vietnamese instructions without accents, keeping the original math intact.
function exerciseBody(raw: string, system: boolean) {
  const input = raw.normalize("NFC");
  const folded = input.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g, "d");
  if (folded.length !== input.length) return input;
  const intro = /^(?:(?:ban|thay|co|gia su)\s+(?:oi[,!]?\s+)?)?(?:hay\s+)?(?:(?:giai|tim\s+(?:tap\s+)?nghiem(?:\s+(?:cua|cho))?|tim\s+x\s*(?:,|va)\s*y\s+(?:biet|sao cho|thoa man))\s*(?:(?:giup|ho)\s+(?:minh|em|toi)\s*)?)?/.exec(folded)![0];
  const label = system ? /^(?:hpt|he(?:\s+(?:pt|phuong trinh))?)(?:\s+bac nhat (?:hai|2) an)?\b/ : /^(?:bpt|bat phuong trinh)\b/;
  const name = label.exec(folded.slice(intro.length))?.[0] ?? "";
  if (!name && !/^(?:hay )?(?:tim .*nghiem|tim x\s*(?:,|va)\s*y|giai (?:giup|ho))/.test(intro)) return input;
  const start = intro.length + name.length;
  const tail = /^(?:\s+(?:sau(?: day)?|duoi day|nay|gom|la)\b)?\s*[:：]?\s*/.exec(folded.slice(start))![0];
  return input.slice(start + tail.length).replace(/\s+(?:nhé|nhe|ạ|giúp (?:em|mình|tôi))!?$/iu, "");
}

function parseInequality(text: string): Inequality | undefined {
  const raw = text.trim().replace(/[?.]$/, "").trim().replace(/^\$(.*)\$$/, "$1").replace(/−/g, "-");
  if (!raw || raw.length > 400) return;
  let body = exerciseBody(raw, false).replace(
    /^(?:hãy\s+|please\s+)?(?:giải|solve|tìm|find)(?=\s|:)\s*(?:bất\s+phương\s+trình|bpt|the\s+inequality|inequality|nghiệm\s+của\s+bất\s+phương\s+trình|x\s+(?:sao\s+cho|biết|thỏa\s+mãn|để|such\s+that)|x(?=\s*:)|for\s+x)?\s*:?\s*/iu,
    "",
  );
  body = normalizeMath(body.replace(/,?\s+(?:kết quả|tập nghiệm|nghiệm) là(?: gì)?\s*:?$/iu, ""))
    .replace(/\s+/g, " ").trim();
  const match = /^([^<>≤≥]+)([<>≤≥])([^<>≤≥]+)$/.exec(body);
  if (!match) return;
  const left = parseLin(match[1]!, ["x"]);
  const right = parseLin(match[3]!, ["x"]);
  if (!left || !right) return;
  return { left, right, op: match[2] as Rel };
}

function inequalityHint(parsed: Inequality, en: boolean, next: boolean): string {
  const a = sub(parsed.left.v[0]!, parsed.right.v[0]!);
  const tr = (vi: string, eng: string) => (en ? eng : vi);
  if (next) {
    if (isZero(a)) {
      return tr(
        "Hệ số của $x$ bằng $0$. Hãy so sánh hằng số còn lại với $0$ để xem bất đẳng thức đúng với mọi $x$ hay vô nghiệm.",
        "The coefficient of $x$ is $0$. Compare the remaining constant with $0$ to decide whether every $x$ works or no solution exists.",
      );
    }
    if (a.n < 0n) {
      return tr(
        "Sắp tới phải chia hai vế cho một số âm. Nhớ đổi chiều bất đẳng thức và kiểm tra lại bằng một giá trị thử.",
        "Next you divide both sides by a negative number. Remember to reverse the inequality and check with a test value.",
      );
    }
    return tr(
      "Chia hai vế cho hệ số dương của $x$, rồi kiểm tra lại bằng một giá trị thử thuộc miền nghiệm.",
      "Divide both sides by the positive coefficient of $x$, then check a test value in your solution set.",
    );
  }
  return tr(
    "Chuyển hết hạng tử chứa $x$ về một vế, hằng số về vế kia rồi thu gọn. Hãy viết bất đẳng thức thu gọn trước khi chia.",
    "Move all $x$-terms to one side and constants to the other, then collect terms. Write the simplified inequality before dividing.",
  );
}

function intervalTex(root: Q, op: Rel): string {
  const bound = texQ(root);
  const open = op === ">" || op === "<";
  if (op === ">" || op === "≥") return `${open ? "(" : "["}${bound};+\\infty)`;
  return `(-\\infty;${bound}${open ? ")" : "]"}`;
}

export function linearInequality(text: string, english: boolean, hint = false, next = false): string | undefined {
  const parsed = parseInequality(text);
  if (!parsed) return;
  if (hint) return inequalityHint(parsed, english, next);
  const { left, right, op } = parsed;
  const a = sub(left.v[0]!, right.v[0]!);
  const b = sub(left.k, right.k);
  const tr = (vi: string, eng: string) => (english ? eng : vi);
  const parts: string[] = [];
  parts.push(
    tr("Thu gọn hai vế về dạng $ax+b$ rồi so sánh với $0$: ", "Collect each side into $ax+b$ and compare with $0$: ") +
      `$${linTex([a], b, ["x"])} ${relTex(op)} 0$.`,
  );
  if (isZero(a)) {
    const ok = holds(b, op);
    parts.push(
      ok
        ? tr(
            "Hệ số của $x$ bằng $0$ và mệnh đề còn lại đúng, nên mọi số thực đều thỏa mãn.",
            "The coefficient of $x$ is $0$ and the remaining statement is true, so every real number satisfies it.",
          )
        : tr(
            "Hệ số của $x$ bằng $0$ và mệnh đề còn lại sai, nên không có số thực nào thỏa mãn.",
            "The coefficient of $x$ is $0$ and the remaining statement is false, so no real number satisfies it.",
          ),
    );
    const answer = ok
      ? `${tr("Đáp số", "Answer")}: $x\\in\\mathbb R$ ${tr("hay", "or")} $S=\\mathbb R$.`
      : `${tr("Đáp số", "Answer")}: $S=\\varnothing$.`;
    parts.push(answer);
    return parts.join("\n");
  }
  const rhs = neg(b);
  if (!isZero(b)) {
    parts.push(
      tr("Chuyển hằng số sang vế phải: ", "Move the constant to the right: ") +
        `$${linTex([a], zero(), ["x"])} ${relTex(op)} ${texQ(rhs)}$.`,
    );
  }
  const root = div(rhs, a);
  const reversed = a.n < 0n;
  const finalOp = reversed ? flip(op) : op;
  parts.push(
    (reversed
      ? tr("Chia hai vế cho hệ số âm ", "Divide both sides by the negative coefficient ")
      : tr("Chia hai vế cho hệ số dương ", "Divide both sides by the positive coefficient ")) +
      `$${texQ(a)}$` +
      (reversed
        ? tr(" và đổi chiều bất đẳng thức: ", " and reverse the inequality: ")
        : tr(" và giữ nguyên chiều bất đẳng thức: ", " and keep the inequality direction: ")) +
      `$x ${relTex(finalOp)} ${texQ(root)}$.`,
  );
  parts.push(
    `${tr("Đáp số", "Answer")}: $x ${relTex(finalOp)} ${texQ(root)}$ ${tr("hay", "or")} $S=${intervalTex(root, finalOp)}$.`,
  );
  return parts.join("\n");
}

// ---------- Two-variable linear systems ----------

function parseSystem(text: string): Row[] | undefined {
  const raw = text.trim().replace(/[?.]$/, "").replace(/^\$(.*)\$$/, "$1").replace(/−/g, "-");
  if (!raw || raw.length > 600) return;
  let body = exerciseBody(raw, true)
    .replace(/\\begin\{cases\}/gi, " ")
    .replace(/&\s*=/g, "=")
    .replace(/\\end\{cases\}/gi, " ")
    .replace(/\\\\/g, ";")
    .replace(/\\left\\\{/g, " ")
    .replace(/\\right\./g, " ")
    .replace(/\\text\{([^}]*)\}/g, "$1")
    .replace(
      /^(?:hãy\s+|please\s+)?(?:(?:giải|solve)\s+)?(?:(?:the\s+)?(?:system(?:\s+of\s+(?:linear\s+)?equations)?|linear\s+system)|hệ(?:\s+(?:phương\s+trình|pt))?(?:\s+bậc\s+nhất\s+(?:hai\s+ẩn|2\s+ẩn))?|hpt)\s*:?\s*/iu,
      "",
    );
  body = normalizeMath(body.replace(/^(?:giải|solve)(?:\s+|:\s*)/iu, ""));
  if (/[<>≤≥]/.test(body) || !/[xy]/i.test(body)) return;
  const parts = body
    .split(/;|\n+|\s+(?:và|va|and|đồng thời|dong thoi)\s+|,(?=\s|[xy])/iu)
    .map((s) => s.trim().replace(/\.$/, ""))
    .filter(Boolean);
  if (parts.length !== 2) return;
  const rows: Row[] = [];
  for (const part of parts) {
    const sides = part.split("=");
    if (sides.length !== 2) return;
    const left = parseLin(sides[0]!, ["x", "y"]);
    const right = parseLin(sides[1]!, ["x", "y"]);
    if (!left || !right) return;
    rows.push({
      a: sub(left.v[0]!, right.v[0]!),
      b: sub(left.v[1]!, right.v[1]!),
      c: neg(sub(left.k, right.k)),
    });
  }
  return rows;
}

function rowTex(row: Row): string {
  return `${linTex([row.a, row.b], zero(), ["x", "y"])} = ${texQ(row.c)}`;
}

function verifyRow(row: Row, x: Q, y: Q): boolean {
  return isZero(sub(add(mul(row.a, x), mul(row.b, y)), row.c));
}

// Check a proposed bound or ordered pair without disclosing the solution.
// One satisfying point need not describe an entire solution set.
export function checkLinearAnswer(problem: string, answer: string, en: boolean): string | undefined {
  if (answer.length > 240) return;
  const tr = (vi: string, eng: string) => en ? eng : vi;
  const input = normalizeMath(answer);
  const bound = /^x\s*([<>≤≥])\s*(.+)$/i.exec(input);
  if (bound) {
    const proposed = parseLin(bound[2]!, [])?.k;
    const p = parseInequality(problem);
    if (!proposed || !p) return;
    const a = sub(p.left.v[0]!, p.right.v[0]!);
    const b = sub(p.left.k, p.right.k);
    if (isZero(a)) return inequalityHint(p, en, true);
    if (!isZero(add(mul(a, proposed), b))) {
      return tr("Mốc chưa đúng. Thay mốc vào đề, hai vế phải bằng nhau.",
        "Check the boundary. Both sides must be equal there.");
    }
    const expected = a.n < 0n ? flip(p.op) : p.op;
    const greater = (op: string) => op === ">" || op === "≥";
    if (greater(bound[1]!) !== greater(expected)) {
      return tr("Mốc đúng, chiều bất đẳng thức chưa đúng. Kiểm tra dấu của hệ số khi chia.",
        "Correct boundary, wrong direction. Check the sign of the divisor.");
    }
    if (bound[1] !== expected) return tr("Mốc và chiều đúng. Kiểm tra xem có lấy cả điểm biên không.",
      "Correct boundary and direction. Check whether to include the endpoint.");
    return tr("Đúng cả mốc, chiều và điều kiện ở biên.", "The boundary, direction and endpoint inclusion are correct.");
  }
  const pair = /^x\s*=\s*([^;,]+)\s*[,;]\s*y\s*=\s*([^;,]+)$/i.exec(input)
    ?? /^\(\s*([^;,]+)\s*;\s*([^;,]+)\s*\)$/.exec(input);
  if (!pair) return;
  const rows = parseSystem(problem);
  const x = parseLin(pair[1]!, [])?.k, y = parseLin(pair[2]!, [])?.k;
  if (!rows || !x || !y) return;
  const failed = rows.findIndex(row => !verifyRow(row, x, y));
  if (failed >= 0) return tr(`Cặp số chưa thỏa phương trình thứ ${failed+1}. Hãy thay lại từng ẩn vào hai vế.`,
    `The pair fails equation ${failed+1}. Substitute both values and compare the sides.`);
  const [r, s] = rows as [Row, Row];
  if (isZero(sub(mul(r.a, s.b), mul(s.a, r.b)))) {
    return tr("Cặp số này đúng nhưng hệ có vô số nghiệm. Hãy mô tả toàn bộ tập nghiệm bằng tham số.",
      "This pair works, but there are infinitely many solutions. Describe the full set using parameters.");
  }
  return tr("Cặp số thỏa cả hai phương trình và là nghiệm duy nhất.",
    "The pair satisfies both equations and is the unique solution.");
}

function systemHint(en: boolean, next: boolean): string {
  const tr = (vi: string, eng: string) => (en ? eng : vi);
  if (next) {
    return tr(
      "Tính $D$. Nếu $D\\ne0$, hệ có một nghiệm $(x;y)$; nếu $D=0$, hãy kiểm tra hai đường thẳng trùng nhau hay song song.",
      "Compute $D$. If $D\\ne0$, the system has one solution $(x;y)$; if $D=0$, check whether the two lines coincide or are parallel.",
    );
  }
  return tr(
    "Đưa mỗi phương trình về dạng $ax+by=c$. Khử một ẩn bằng cách nhân hai phương trình với hệ số phù hợp rồi cộng hoặc trừ, hoặc dùng định thức $D=a_1b_2-a_2b_1$.",
    "Write each equation as $ax+by=c$. Eliminate one variable by multiplying the equations by suitable coefficients and adding or subtracting, or use the determinant $D=a_1b_2-a_2b_1$.",
  );
}

export function linearSystem(text: string, english: boolean, hint = false, next = false): string | undefined {
  if (text.length > 650) return;
  const question = text.trim().replace(/[?.:]$/, "").trim();
  const count = /,?\s+(?:có (?:bao nhiêu nghiệm|mấy nghiệm|số nghiệm (?:là|bằng))|how many solutions(?: are there)?)$/iu;
  const coordinate = /,?\s+(?:(?:có nghiệm )?([xy]) (?:bằng bao nhiêu|là gì)|(?:tìm|find|solve for) ([xy]))$/iu;
  const askCount = count.test(question);
  const match = coordinate.exec(question);
  const variable = (match?.[1] ?? match?.[2])?.toLowerCase();
  const rows = parseSystem(question.replace(askCount ? count : coordinate, ""));
  if (!rows) return;
  const tr = (vi: string, eng: string) => (english ? eng : vi);
  if (hint) {
    if (next && rows.some(r => isZero(r.a) && isZero(r.b))) {
      return tr("Có một dòng đã mất cả hai ẩn. Hãy kiểm tra xem dòng đó có đúng với mọi cặp số thực không.",
        "Both variables cancel in one row. Check whether that row holds for every real pair.");
    }
    return systemHint(english, next);
  }
  const [r1, r2] = rows as [Row, Row];
  const answer = tr("Đáp số", "Answer") + ": ";
  const noSolution = answer + (askCount ? "$0$." : tr("Hệ vô nghiệm", "No solution")+" ($S=\\varnothing$).");
  const infiniteCount = answer + tr("Vô số.", "Infinitely many.");
  if (rows.some((r) => isZero(r.a) && isZero(r.b) && !isZero(r.c))) {
    return [
      tr("Một phương trình thu gọn thành đẳng thức sai nên hệ vô nghiệm.", "One equation simplifies to a false identity, so the system has no solution."),
      noSolution,
    ].join("\n");
  }
  const effective = rows.filter((r) => !isZero(r.a) || !isZero(r.b));
  const determinant = sub(mul(r1.a, r2.b), mul(r2.a, r1.b));
  const detX = sub(mul(r1.c, r2.b), mul(r2.c, r1.b));
  const detY = sub(mul(r1.a, r2.c), mul(r2.a, r1.c));

  if (effective.length === 2 && !isZero(determinant)) {
    const x = div(detX, determinant);
    const y = div(detY, determinant);
    if (!verifyRow(r1, x, y) || !verifyRow(r2, x, y)) return;
    return [
      tr("Viết hệ: ", "Write the system: ") + `$${rowTex(r1)}$, $${rowTex(r2)}$.`,
      tr("Tính ", "Compute ") +
        `$D = (${texQ(r1.a)})(${texQ(r2.b)}) - (${texQ(r2.a)})(${texQ(r1.b)}) = ${texQ(determinant)} \\ne 0$` +
        tr(" nên hệ có nghiệm duy nhất.", ", so the system has a unique solution."),
      `$D_x = (${texQ(r1.c)})(${texQ(r2.b)}) - (${texQ(r2.c)})(${texQ(r1.b)}) = ${texQ(detX)}$, ` +
        `$D_y = (${texQ(r1.a)})(${texQ(r2.c)}) - (${texQ(r2.a)})(${texQ(r1.c)}) = ${texQ(detY)}$.`,
      tr("Theo quy tắc Cramer: ", "By Cramer’s rule: ") +
        `$x = \\frac{D_x}{D} = ${texQ(x)}$, $y = \\frac{D_y}{D} = ${texQ(y)}$.`,
      tr("Thay vào cả hai phương trình ban đầu đều thỏa mãn.", "Both original equations are satisfied by substitution."),
      answer + (askCount ? "$1$." : variable ? `$${variable} = ${texQ(variable === "x" ? x : y)}$.` : `$x = ${texQ(x)},\\ y = ${texQ(y)}$.`),
    ].join("\n");
  }

  if (effective.length === 0) {
    return [
      tr("Cả hai phương trình đều thu gọn thành $0=0$ nên mọi cặp số thực đều thỏa mãn.", "Both equations simplify to $0=0$, so every real pair satisfies the system."),
      askCount ? infiniteCount : `${answer}${tr("Hệ có vô số nghiệm", "Infinitely many solutions")}: $x = t,\\ y = s$ (${tr("tùy ý", "arbitrary")} $t,s\\in\\mathbb R$).`,
    ].join("\n");
  }

  if (effective.length === 1 || (isZero(detX) && isZero(detY))) {
    const line = effective[0]!;
    const pair = isZero(line.b)
      ? `x = ${texQ(div(line.c, line.a))},\\ y = t`
      : `x = t,\\ y = ${linTex([div(neg(line.a), line.b)], div(line.c, line.b), ["t"])}`;
    return [
      tr("Hệ rút gọn còn một phương trình ", "The system reduces to a single equation ") + `$${rowTex(line)}$.`,
      askCount ? infiniteCount : answer + tr("Hệ có vô số nghiệm", "Infinitely many solutions") + `: $${pair}$, $t\\in\\mathbb R$.`,
    ].join("\n");
  }

  const detail = tr("Hai phương trình cho hai đường thẳng song song phân biệt nên hệ vô nghiệm.", "The two equations give parallel distinct lines, so the system has no solution.");
  return [`$D=0,\\ D_x=${texQ(detX)},\\ D_y=${texQ(detY)}$.`, detail, noSolution].join("\n");
}
