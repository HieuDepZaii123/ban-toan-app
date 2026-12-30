// Fixed-point coordinates: up to six decimal places, no floating-point rounding.
const unit = 1000000n;
function scaled(s: string) {
  const [whole, part = ""] = s.replace(",", ".").split(".");
  return (
    BigInt(whole!) * unit +
    (s.startsWith("-") ? -1n : 1n) * BigInt(part.padEnd(6, "0"))
  );
}
function fraction(n: bigint, d = unit): string {
  if (d < 0n) return fraction(-n, -d);
  let a = n < 0n ? -n : n,
    b = d;
  while (b) [a, b] = [b, a % b];
  return d === a
    ? String(n / a)
    : (n < 0n ? "-" : "") +
        "\\frac{" +
        String((n < 0n ? -n : n) / a) +
        "}{" +
        String(d / a) +
        "}";
}
const wrap = (s: string) => (s.startsWith("-") ? "(" + s + ")" : s);
const term = (s: string, v: string) =>
  s === "0" ? "" : s === "1" ? v : s === "-1" ? "-" + v : s + v;

export function lineThroughPoints(raw: string, hint: boolean) {
  const text = raw.normalize("NFC").replaceAll("−", "-").trim();
  if (
    !/(?:phương trình|pt)\s+(?:của\s+)?(?:đường thẳng|đt)|y\s*=\s*a\s*x\s*\+\s*b/i.test(
      text,
    ) ||
    !/(?:đi\s+)?qua\b|nối\b/i.test(text) ||
    /chứng minh|có đi qua|đúng hay sai|tìm m\b|cắt trục|phân biệt hai|đối xứng/i.test(
      text,
    ) ||
    /song song|vuông góc|trung trực|phân giác|tiếp tuyến|khoảng cách|không (?:đi )?qua|trung điểm|đồ thị hàm số bậc hai|parabol|đường cao|trung tuyến|đường tròn|Oxyz|tham số|hệ số góc cho trước/i.test(
      text,
    )
  )
    return;
  const matches = [
    ...text.matchAll(
      /\b([A-Z])\s*\(\s*([+-]?\d{1,12}(?:[.,]\d{1,6})?)\s*;\s*([+-]?\d{1,12}(?:[.,]\d{1,6})?)\s*\)|\b([A-Z])\s*\(\s*([+-]?\d{1,12}(?:\.\d{1,6})?)\s*,\s*([+-]?\d{1,12}(?:\.\d{1,6})?)\s*\)/g,
    ),
  ];
  if (matches.length !== 2 || text.match(/\b[A-Z]\s*\(/g)?.length !== 2) return;
  const point = (m: RegExpMatchArray) => ({
    name: (m[1] ?? m[4])!,
    x: scaled((m[2] ?? m[5])!),
    y: scaled((m[3] ?? m[6])!),
  });
  const p = point(matches[0]!),
    q = point(matches[1]!);
  if (p.name === q.name) return;
  const dx = q.x - p.x,
    dy = q.y - p.y;
  const X = fraction(p.x),
    Y = fraction(p.y),
    U = fraction(q.x),
    V = fraction(q.y);
  if (hint)
    return !dx
      ? "Hai điểm có cùng hoành độ. Hãy so sánh tung độ để biết chúng có trùng nhau không."
      : "Thử tính $k=\\frac{y_2-y_1}{x_2-x_1}$ rồi dùng $y-y_1=k(x-x_1)$. Cách khác là thay từng cặp tọa độ vào $y=ax+b$ và trừ hai phương trình để khử $b$.";
  if (!dx)
    return !dy
      ? "Hai điểm trùng nhau. Có vô số đường thẳng qua điểm này nên chưa xác định được một đường thẳng duy nhất."
      : "Hai điểm phân biệt có cùng hoành độ $" +
          X +
          "$. Đường thẳng đứng có phương trình $x=" +
          X +
          "$. Hệ số góc không xác định. Với $y=ax+b$, cùng một giá trị $x$ không thể cho hai giá trị $y$ khác nhau.";
  const intercept = p.y * dx - p.x * dy;
  if ([p, q].some((pt) => pt.y * dx !== dy * pt.x + intercept)) return;
  const k = fraction(dy, dx),
    b = fraction(intercept, unit * dx);
  const rhs =
    term(k, "x") +
    (b === "0" ? (dy ? "" : "0") : (!dy || b.startsWith("-") ? "" : "+") + b);
  const eq = (x: string, y: string) =>
    (x === "0" ? "b" : term(x, "a") + "+b") + "=" + y;
  const minus = (v: string, z: string) => (z === "0" ? v : v + "-" + wrap(z));
  const subst = (x: string) => wrap(k) + "\\cdot " + wrap(x);
  const check = (x: string, y: string) =>
    "$" +
    subst(x) +
    (b === "0" ? "" : b.startsWith("-") ? b : "+" + b) +
    "=" +
    y +
    "$";
  return [
    "Cách 1. Dùng hệ số góc",
    "Vì hai hoành độ khác nhau nên $k=\\frac{" +
      V +
      "-" +
      wrap(Y) +
      "}{" +
      U +
      "-" +
      wrap(X) +
      "}=" +
      k +
      "$. ",
    "Qua $" +
      p.name +
      "(" +
      X +
      ";" +
      Y +
      ")$, ta có $" +
      minus("y", Y) +
      "=" +
      k +
      "(" +
      minus("x", X) +
      ")$. Rút gọn được $y=" +
      rhs +
      "$.",
    "Cách 2. Thay tọa độ vào $y=ax+b$",
    "Thay tọa độ $" +
      p.name +
      "$ vào, được $" +
      eq(X, Y) +
      "$ (1).\n\nThay tọa độ $" +
      q.name +
      "$ vào, được $" +
      eq(U, V) +
      "$ (2).",
    "Lấy (2) trừ (1) để khử $b$, được $" +
      term(fraction(dx), "a") +
      "=" +
      fraction(dy) +
      "$" +
      (dx === unit ? "." : ", suy ra $a=" + k + "$."),
    "Thế $a=" +
      k +
      "$ vào (1), ta có $b=" +
      Y +
      "-" +
      subst(X) +
      "=" +
      b +
      "$.",
    "Kiểm tra tại $" +
      p.name +
      "$ và $" +
      q.name +
      "$ lần lượt được " +
      check(X, Y) +
      " và " +
      check(U, V) +
      ".",
    "Đáp số: $y=" + rhs + "$.",
  ].join("\n\n");
}
