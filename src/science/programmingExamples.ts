import type { Lang } from "../lib/math.ts";
import type { ProgramId } from "./programmingIndex.ts";

type Control = [vi: string, en: string, min: number, max: number, start: number];
export const controls: Record<ProgramId, Control[]> = {
  sum: [["Cận trên n", "Upper bound n", 0, 20, 8]],
  modulo: [["Số giờ kể từ 22 giờ", "Offset from 22:00 in hours", -48, 48, 5]],
  logic: [["Năm", "Year", 1800, 2400, 2000]],
  bits: [["Số nguyên hệ 10", "Decimal integer", 0, 63, 13]],
  distance: [["Hoành độ x", "Coordinate x", -6, 6, 4], ["Tung độ y", "Coordinate y", -6, 6, 2]],
  precision: [["Số lần cộng 0,1", "Additions of 0.1", 1, 20, 3]],
  roots: [["Hệ số a", "Coefficient a", -3, 3, 1], ["Hệ số b", "Coefficient b", -6, 6, -2], ["Hệ số c", "Coefficient c", -6, 9, -3]],
  gcd: [["Số thứ nhất a", "First number a", 1, 100, 48], ["Số thứ hai b", "Second number b", 0, 100, 18]],
  sieve: [["Giới hạn n", "Limit n", 2, 36, 30]],
  prefix: [["Đầu trái l", "Left endpoint l", 0, 6, 1], ["Độ dài yêu cầu", "Requested length", 0, 6, 3]],
  search: [["Giá trị cần tìm", "Target", 0, 24, 17]],
  dice: [["Tổng cần tìm", "Target sum", 2, 12, 12]],
  integral: [["Số hình chữ nhật n", "Rectangles n", 1, 100, 8]],
  bisect: [["Số lần chia đôi", "Halvings", 1, 12, 5]],
  power: [["Số mũ n", "Exponent n", 0, 100, 10]],
  paths: [["Số bước sang phải", "Right steps", 0, 6, 3], ["Số bước xuống", "Down steps", 0, 5, 2]],
  bfs: [["Đỉnh đích (0–5)", "Destination (0–5)", 0, 5, 5]],
  rotation: [["Số lần quay 90°", "Quarter turns", 0, 8, 1]],
  collatz: [["Số bắt đầu n", "Starting number n", 1, 30, 6]],
  pairs: [["Số phần tử n", "Number of items n", 2, 8, 5]],
  bubble: [["Số lượt duyệt", "Passes", 0, 5, 2]],
  insertion: [["Phần tử đầu x", "First item x", 0, 9, 5]],
  merge: [["Số phần tử n", "Number of items n", 1, 8, 8]],
  counting: [["Điểm thêm vào x", "Added score x", 0, 10, 8]],
};

// A second input for each example. Let readers predict a result before they inspect it.
function trial(values: number[], vi: string, en: string, resultVi: string, resultEn: string) {
  return { values, vi, en, result: { vi: resultVi, en: resultEn } };
}

export const trials: Record<ProgramId, ReturnType<typeof trial>> = {
  sum: trial([0], "Nếu n = 0, có lượt cộng nào không?", "Does the loop add anything when n = 0?",
    "range(1, 1) rỗng nên s vẫn bằng 0.", "range(1, 1) is empty, so s stays at zero."),
  modulo: trial([-23], "Lùi 23 giờ từ 22 giờ thì đến lúc nào?", "What time is 23 hours before 22:00?",
    "Kết quả −1 và 23 nghĩa là 23 giờ ngày hôm trước.", "The pair −1 and 23 means 23:00 on the previous day."),
  logic: trial([1900], "Năm 1900 chia hết cho 4. Đó có phải năm nhuận?", "1900 is divisible by 4. Is it a leap year?",
    "1900 chia hết cho 100 nhưng không chia hết cho 400 nên là năm thường.", "1900 is divisible by 100 but not 400, so it is a common year."),
  bits: trial([32], "Cần mấy bit để viết số 32?", "How many bits does 32 need?",
    "32 = 2⁵. Một bit 1 và năm bit 0 tạo thành 100000.", "32 = 2⁵. A one and five zeros give 100000."),
  distance: trial([0, -5], "Điểm (0, −5) có được tính là chạm hình tròn?", "Does (0, −5) count as a hit?",
    "Có. Điểm nằm đúng trên biên vì bình phương khoảng cách bằng 25.", "Yes. The squared distance is 25, exactly on the boundary."),
  precision: trial([10], "Cộng 0,1 mười lần có được đúng 1 trên máy?", "Does adding 0.1 ten times give exactly 1?",
    "So sánh bằng cho False. Sai lệch vẫn nhỏ hơn ngưỡng cho phép.", "Equality gives False. The difference is still within the tolerance."),
  roots: trial([1, -4, 4], "Đồ thị y = x² − 4x + 4 cắt hay tiếp xúc với trục hoành?", "Does y = x² − 4x + 4 cross or touch the x-axis?",
    "Đồ thị tiếp xúc tại (2, 0) vì x² − 4x + 4 = (x − 2)².", "It touches at (2, 0) because x² − 4x + 4 = (x − 2)²."),
  gcd: trial([42, 0], "Nếu b = 0, phép chia dư có được thực hiện?", "Does the remainder operation run when b = 0?",
    "Vòng lặp dừng ngay. Số 0 chia hết cho mọi ước dương của 42.", "The loop stops immediately. Every positive divisor of 42 also divides zero."),
  sieve: trial([9], "Vì sao chỉ gạch bội của 2 chưa đủ khi n = 9?", "Why is crossing out multiples of 2 insufficient for n = 9?",
    "9 là số lẻ nhưng bằng 3². Cần thêm một lượt gạch bội của 3.", "9 is odd but equals 3². The sieve still needs a pass for 3."),
  prefix: trial([2, 0], "Điều gì xảy ra khi hai đầu đoạn bằng nhau?", "What if the endpoints coincide?",
    "Đoạn [2, 2) rỗng. Hai tổng tiền tố bằng nhau nên hiệu là 0.", "The interval [2, 2) is empty. Subtracting equal prefixes gives zero."),
  search: trial([12], "Nếu tìm số 12 nằm giữa 11 và 14 thì sao?", "What if we look for 12 between 11 and 14?",
    "Khi cận trái vượt cận phải, không còn ứng viên. Mã trả về −1.", "The lower bound passes the upper bound. No candidate remains and the code returns −1."),
  dice: trial([6], "Đã có một mặt 6 thì tổng có thể bằng 6 không?", "With at least one six, can the sum be six?",
    "Viên còn lại ít nhất là 1. Không cặp nào trong 11 cặp thỏa mãn.", "The other die is at least 1. None of the 11 pairs qualifies."),
  integral: trial([100], "So với 8 hình chữ nhật, dùng 100 hình thì sai số thay đổi thế nào?", "How does the error change from 8 rectangles to 100?",
    "Sai số giảm từ khoảng 0,0651 xuống 0,0050. Tổng phải vẫn lớn hơn tích phân.", "The error drops from about 0.0651 to 0.0050. The right sum still exceeds the integral."),
  bisect: trial([10], "Độ rộng sau 10 lần chia đôi có nhỏ hơn 0,001?", "Is the interval narrower than 0.001 after 10 halvings?",
    "Có. Độ rộng bằng 1/1024, nhỏ hơn 1/1000.", "Yes. The width is 1/1024, less than 1/1000."),
  power: trial([0], "Khi số mũ bằng 0, tích r có thay đổi không?", "Does the product r change for an exponent of zero?",
    "Không có lượt nhân nào. Tích ban đầu là 1, đúng bằng 3⁰.", "There are no multiplications. The initial product 1 equals 3⁰."),
  paths: trial([0, 4], "Còn bao nhiêu đường nếu chỉ được đi xuống 4 bước?", "How many paths are there with only four down steps?",
    "Chỉ có một cột điểm và đúng một đường từ trên xuống.", "There is a single column of points and just one path straight down."),
  bfs: trial([0], "Nếu đích trùng điểm xuất phát thì cần đi mấy chặng?", "How many hops if the destination is the starting point?",
    "Khoảng cách từ đỉnh 0 đến chính nó bằng 0. Không cần xét hàng xóm.", "Vertex 0 is zero hops from itself. No neighbours need to be visited."),
  rotation: trial([4], "Sau bốn lần quay 90°, điểm nằm ở đâu?", "Where does the point land after four quarter turns?",
    "Bốn lần quay tạo thành một vòng tròn. Điểm trở về (3, 2).", "Four turns make a full circle. The point returns to (3, 2)."),
  collatz: trial([1], "Bắt đầu từ n = 1 thì thân vòng lặp chạy mấy lần?", "Starting from n = 1, how many times does the loop body run?",
    "Không lần nào. Điều kiện n != 1 sai ngay từ đầu nên steps vẫn bằng 0.", "None. The condition n != 1 is false at the start, so steps stays at zero."),
  pairs: trial([2], "Với n = 2, vòng lặp trong chạy bao nhiêu lần?", "With n = 2, how many times does the inner loop run?",
    "Chỉ một lần, cho cặp (1, 2). Khi i = 2, range(3, 3) rỗng.", "Only once, for the pair (1, 2). When i = 2, range(3, 3) is empty."),
  bubble: trial([5], "Sau lượt thứ ba dãy đã tăng. Hai lượt cuối còn đổi chỗ không?", "The list is sorted after the third pass. Do the last two passes swap anything?",
    "Không. Số lần đổi chỗ dừng ở 7, đúng bằng số cặp nghịch thế của dãy ban đầu.", "No. The swap count stays at 7, the number of inversions in the original list."),
  insertion: trial([9], "Nếu phần tử đầu là 9, lớn nhất dãy, thì phải dời bao nhiêu lần?", "If the first item is 9, the largest, how many shifts are needed?",
    "Số 9 tạo nghịch thế với cả bốn số sau nên tổng số lần dời tăng lên 8.", "The 9 forms an inversion with all four later items, so the total rises to 8 shifts."),
  merge: trial([5], "Với 5 phần tử, cần mấy vòng trộn?", "How many merge rounds do 5 items need?",
    "Cần 3 vòng vì độ rộng khối đi 1, 2, 4 và $2^2<5\\le2^3$.", "Three rounds, since the block width goes 1, 2, 4 and $2^2<5\\le2^3$."),
  counting: trial([0], "Thêm điểm 0 thì số 0 đứng ở đâu sau khi sắp xếp?", "Where does an added score of 0 land after sorting?",
    "Ở đầu dãy, vì ô đếm của điểm 0 được đọc trước mọi ô khác.", "At the front, because the count for 0 is read before every other count."),
};

export const network = [[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2, 5], [3, 4]];

export type Picture =
  | { kind: "cells"; labels: (string | number)[]; columns: number; active?: number[]; muted?: number[]; marked?: number[] }
  | { kind: "sum"; n: number; i: number }
  | { kind: "clock"; hour: number }
  | { kind: "point"; x: number; y: number; circle: boolean }
  | { kind: "parabola"; a: number; b: number; c: number; roots: number[] }
  | { kind: "integral"; n: number; i: number }
  | { kind: "interval"; lo: number; hi: number }
  | { kind: "network"; dist: number[]; current: number; target: number };

type Frame = { caption: string; picture: Picture };
const indices = (n: number) => Array.from({ length: n }, (_, i) => i);
const decimal = (x: number) => Number(x.toFixed(8)).toString();
const truth = (value: boolean) => value ? "True" : "False";

// The browser simulates only the bounded examples below. Python is exported as plain text.
export function runExample(id: ProgramId, lang: Lang, values: number[] = controls[id].map(item => item[4])) {
  if (values.length !== controls[id].length || controls[id].some(([, , min, max], i) =>
    !Number.isInteger(values[i]) || values[i]! < min || values[i]! > max)) throw new RangeError(id);
  const [n = 0, second = 0, third = 0] = values;
  const say = (vi: string, en: string) => lang === "vi" ? vi : en;
  const frames: Frame[] = [];
  function show(caption: string, picture: Picture) { frames.push({ caption, picture }); }
  function cells(caption: string, labels: (string | number)[], columns: number, active: number[] = [], muted: number[] = [], marked: number[] = []) {
    show(caption, { kind: "cells", labels, columns, active, muted, marked });
  }
  const finish = (code: string, output: string | number) => ({ frames, code, output: String(output) });
  switch (id) {
    case "sum": {
      let s = 0;
      show(say("Ban đầu s = 0.", "Start with s = 0."), { kind: "sum", n, i: 0 });
      for (let i = 1; i <= n; i++) {
        const before = s;
        s += i;
        show(`i = ${i}   ·   s = ${before} + ${i} = ${s}`, { kind: "sum", n, i });
      }
      return finish(`def total(n):
    s = 0
    for i in range(1, n + 1):
        s += i
    return s

print(total(${n}))`, s);
    }
    case "modulo": {
      const a = 22 + n, q = Math.floor(a / 24), r = a - 24 * q;
      show(say("Bắt đầu lúc 22 giờ.", "Start at 22:00."), { kind: "clock", hour: 22 });
      show(`${a} = 24 × (${q}) + ${r}   ·   ${String(r).padStart(2, "0")}:00`, { kind: "clock", hour: r });
      return finish(`offset = ${n}
a = 22 + offset
q = a // 24
r = a % 24
print(q, r)`, `${q} ${r}`);
    }
    case "logic": {
      const tests = [4, 100, 400].map(d => n % d === 0);
      const leap = tests[2] || (tests[0] && !tests[1]);
      const labels = [4, 100, 400].map(d => `% ${d} = ${n % d}`);
      cells(say("Xét ba phần dư của năm đã chọn.", "Inspect the three remainders of the selected year."), labels, 3, indices(3).filter(i => tests[i]));
      cells(leap ? say("Năm nhuận có 366 ngày.", "A leap year has 366 days.") : say("Năm thường có 365 ngày.", "A common year has 365 days."),
        labels, 3, tests[2] ? [2] : [0, 1]);
      return finish(`year = ${n}
leap = (year % 400 == 0 or
        (year % 4 == 0 and year % 100 != 0))
print(leap)`, truth(!!leap));
    }
    case "bits": {
      let a = n, bits = "";
      while (a > 0) {
        const r = a % 2, q = Math.floor(a / 2);
        bits = r + bits;
        cells(`${a} = 2 × ${q} + ${r}   ·   ${say("Thêm bit bên trái", "Prepend bit")} ${r}`, bits.split(""), bits.length, [0]);
        a = q;
      }
      if (!bits) {
        bits = "0";
        cells(say("Với n = 0, bỏ qua vòng lặp và in 0.", "For n = 0, skip the loop and print 0."), [bits], 1, [0]);
      }
      return finish(`n = ${n}
bits = ""
while n > 0:
    bits = str(n % 2) + bits
    n //= 2
print(bits or "0")`, bits);
    }
    case "distance": {
      const d2 = n * n + second * second;
      const picture = { kind: "point", x: n, y: second, circle: true } as const;
      show(`P = (${n}, ${second})   ·   r = 5`, picture);
      show(`OP² = ${n * n} + ${second * second} = ${d2}   ·   ` + (d2 === 25 ? say("Trên biên", "On the boundary") :
        d2 < 25 ? say("Bên trong", "Inside") : say("Bên ngoài", "Outside")), picture);
      return finish(`x, y = ${n}, ${second}
r = 5
d2 = x*x + y*y
print(d2, d2 <= r*r)`, `${d2} ${truth(d2 <= 25)}`);
    }
    case "precision": {
      let s = 0;
      for (let i = 1; i <= n; i++) {
        s += 0.1;
        cells(`i = ${i}   ·   |s − i/10| = ${Math.abs(s - i / 10)}`, [`s = ${s}`, `i/10 = ${i / 10}`], 1, [0]);
      }
      return finish(`n = ${n}
s = 0.0
for i in range(1, n + 1):
    s += 0.1
print(s)
print(s == n / 10)
print(abs(s - n / 10) <= 1e-12)`, `${s}\n${truth(s === n / 10)}\n${truth(Math.abs(s - n / 10) <= 1e-12)}`);
    }
    case "roots": {
      const a = n, b = second, c = third, d = b * b - 4 * a * c;
      const plot: Picture = { kind: "parabola", a, b, c, roots: [] };
      show(a ? `Δ = ${b * b} − (${4 * a * c}) = ${d}` : `a = 0   ·   ${b}x + (${c}) = 0`, plot);
      const roots = !a ? (b ? [-c / b] : []) : d < 0 ? [] : d === 0 ? [-b / (2 * a)] :
        [(-b - Math.sqrt(d)) / (2 * a), (-b + Math.sqrt(d)) / (2 * a)];
      const all = !a && !b && !c;
      const output = all ? "R" : roots.length ? roots.map(x =>
        Number.isInteger(x) ? x.toFixed(1) : decimal(x)).join(" ") : "[]";
      show(all ? say("Mọi số thực đều là nghiệm.", "Every real number is a solution.") :
        roots.length ? say("Nghiệm thực (tối đa 8 chữ số thập phân)", "Real roots (up to 8 decimal places)") + " · " + output :
          say("Không có nghiệm thực.", "No real roots."), { ...plot, roots });
      return finish(`from math import sqrt

def rounded(x):
    return 0.0 if x == 0 else round(x, 8)

a, b, c = ${a}, ${b}, ${c}
if a == 0:
    if b == 0:
        print("R" if c == 0 else [])
    else:
        print(rounded(-c / b))
else:
    d = b*b - 4*a*c
    if d < 0:
        print([])
    elif d == 0:
        print(rounded(-b / (2*a)))
    else:
        x1 = (-b - sqrt(d)) / (2*a)
        x2 = (-b + sqrt(d)) / (2*a)
        print(rounded(x1), rounded(x2))`, output);
    }
    case "gcd": {
      let a = n, b = second;
      while (b > 0) {
        const r = a % b;
        cells(`${a} = ${Math.floor(a / b)} × ${b} + ${r}`, [`a = ${a}`, `b = ${b}`, `r = ${r}`], 3, [2]);
        [a, b] = [b, r];
      }
      cells(say("Dừng khi b = 0. Ước chung lớn nhất là a.", "Stop at b = 0. The GCD is a."), [`a = ${a}`, "b = 0"], 2, [0]);
      return finish(`a, b = ${n}, ${second}
while b:
    a, b = b, a % b
print(a)`, a);
    }
    case "sieve": {
      const labels = indices(n).map(i => i + 1), removed = new Set([0]);
      cells(say("Loại 1, giữ các ứng viên từ 2 đến n.", "Exclude 1 and start with candidates 2 through n."), labels, 6, [], [0]);
      for (let p = 2; p * p <= n; p++) {
        if (removed.has(p - 1)) continue;
        for (let k = p * p; k <= n; k += p) removed.add(k - 1);
        cells(say(`Gạch bội của ${p} từ ${p * p}.`, `Cross out multiples of ${p} from ${p * p}.`), labels, 6, [p - 1], [...removed]);
      }
      cells(say("Đếm các số còn lại.", "Count the surviving numbers."), labels, 6, [], [...removed], indices(n).filter(i => !removed.has(i)));
      return finish(`n = ${n}
prime = [False, False] + [True] * (n-1)
p = 2
while p*p <= n:
    if prime[p]:
        for k in range(p*p, n+1, p):
            prime[k] = False
    p += 1
print(sum(prime))`, n - removed.size);
    }
    case "prefix": {
      const a = [3, -1, 4, 2, -2, 5], p = [0], r = Math.min(a.length, n + second);
      for (let i = 0; i < a.length; i++) {
        p.push(p[i]! + a[i]!);
        cells(`P[${i + 1}] = ${p[i]} + (${a[i]}) = ${p[i + 1]}`, p.slice(), 7, [i + 1]);
      }
      const total = p[r]! - p[n]!;
      const action = r < n + second ? say("Cắt đoạn ở cuối mảng", "Clip at the array end") :
        r === n ? say("Đoạn rỗng", "Empty interval") : say("Lấy hiệu hai tổng", "Subtract the two prefixes");
      cells(action + `   ·   [${n}, ${r})   ·   ${p[r]} − ${p[n]} = ${total}`, p, 7, [n, r]);
      return finish(`a = [3, -1, 4, 2, -2, 5]
l, length = ${n}, ${second}
r = min(len(a), l + length)
P = [0]
for x in a:
    P.append(P[-1] + x)
print(P[r] - P[l])`, total);
    }
    case "search": {
      const a = [1, 3, 5, 8, 11, 14, 17, 19, 22];
      let lo = 0, hi = a.length - 1, found = -1;
      while (lo <= hi) {
        const m = Math.floor((lo + hi) / 2), x = a[m]!;
        const decision = x === n ? say("Tìm thấy", "Found") : x < n ? say("Tìm bên phải", "Search right") : say("Tìm bên trái", "Search left");
        cells(`[${lo}, ${hi}]   ·   a[${m}] = ${x}   ·   ${decision}`, a, 9, [m], indices(a.length).filter(i => i < lo || i > hi));
        if (x === n) { found = m; break; }
        if (x < n) lo = m + 1;
        else hi = m - 1;
      }
      if (found < 0) cells(say("Đoạn rỗng, trả về −1.", "Empty interval, return −1."), a, 9, [], indices(a.length));
      return finish(`a = [1, 3, 5, 8, 11, 14, 17, 19, 22]
target = ${n}
lo, hi = 0, len(a) - 1
found = -1
while lo <= hi:
    m = (lo + hi) // 2
    if a[m] == target:
        found = m
        break
    if a[m] < target:
        lo = m + 1
    else:
        hi = m - 1
print(found)`, found);
    }
    case "dice": {
      const pairs = indices(36);
      const first = (i: number) => 1 + Math.floor(i / 6), last = (i: number) => 1 + i % 6;
      const labels = pairs.map(i => `${first(i)},${last(i)}`);
      const excluded = pairs.filter(i => first(i) !== 6 && last(i) !== 6);
      const hits = pairs.filter(i => !excluded.includes(i) && first(i) + last(i) === n);
      cells(say("36 cặp có thứ tự, hàng là viên thứ nhất.", "36 ordered pairs, with the first die in rows."), labels, 6);
      cells(say("Chỉ giữ 11 cặp có ít nhất một mặt 6.", "Keep only 11 pairs with at least one six."), labels, 6, [], excluded);
      cells(say(`Có ${hits.length} cặp còn lại với tổng ${n}.`, `${hits.length} surviving pairs sum to ${n}.`), labels, 6, hits, excluded);
      return finish(`from fractions import Fraction
target = ${n}
hits = count = 0
for i in range(1, 7):
    for j in range(1, 7):
        if i == 6 or j == 6:
            count += 1
            if i + j == target:
                hits += 1
print(Fraction(hits, count))`, hits.length ? `${hits.length}/11` : "0");
    }
    case "integral": {
      let s = 0;
      for (let i = 1; i <= n; i++) {
        const x = i / n;
        s += x * x / n;
        show(say("Tổng đến hình", "Sum through rectangle") + ` ${i} ≈ ${decimal(s)}` +
          (i === n ? say("   ·   Sai số ≈ ", "   ·   Error ≈ ") + decimal(Math.abs(s - 1 / 3)) : ""), { kind: "integral", n, i });
      }
      return finish(`n = ${n}
s = 0
for i in range(1, n + 1):
    x = i / n
    s += x*x / n
print(f"{s:.8f}")`, s.toFixed(8));
    }
    case "bisect": {
      let lo = 1, hi = 2;
      show(say("Đoạn ban đầu [1, 2].", "Starting interval [1, 2]."), { kind: "interval", lo, hi });
      for (let i = 0; i < n; i++) {
        const mid = (lo + hi) / 2;
        if (mid * mid < 2) lo = mid;
        else hi = mid;
        show(`${mid}² ${mid * mid < 2 ? "<" : ">"} 2  ·  ${say("Độ rộng", "Width")} = ${hi - lo}`, { kind: "interval", lo, hi });
      }
      return finish(`lo, hi = 1, 2
for _ in range(${n}):
    mid = (lo + hi) / 2
    if mid * mid < 2:
        lo = mid
    else:
        hi = mid
print((lo + hi) / 2)`, (lo + hi) / 2);
    }
    case "power": {
      let a = 3, r = 1, e = n;
      cells(say("Khởi tạo tích r = 1.", "Start with product r = 1."), ["r = 1", "a = 3", `e = ${n}`], 3);
      while (e > 0) {
        const odd = e % 2 === 1;
        if (odd) r = r * a % 17;
        a = a * a % 17;
        e = Math.floor(e / 2);
        cells(odd ? say("Số mũ lẻ, nhân thêm trước khi bình phương.", "Odd exponent, multiply before squaring.") :
          say("Số mũ chẵn, giữ nguyên r.", "Even exponent, keep r unchanged."), [`r = ${r}`, `a = ${a}`, `e = ${e}`], 3, odd ? [0, 1, 2] : [1, 2]);
      }
      return finish(`r, a, e = 1, 3, ${n}
while e > 0:
    if e % 2:
        r = r * a % 17
    a = a * a % 17
    e //= 2
print(r)`, r);
    }
    case "paths": {
      const width = n + 1;
      const table: number[] = indices(width * (second + 1)).map(i => i < width || i % width === 0 ? 1 : 0);
      const labels = () => table.map(x => x || "·");
      cells(say("Điền 1 ở hàng và cột đầu. Dấu chấm chỉ ô chưa tính.", "Set the first row and column to 1. Dots mark cells still to compute."), labels(), width, [], [], indices(table.length).filter(i => table[i]));
      for (let row = 1; row <= second; row++) {
        for (let col = 1; col <= n; col++) {
          const k = row * width + col;
          table[k] = table[k - width]! + table[k - 1]!;
          cells(`(${row}, ${col})   ·   ${table[k - width]} + ${table[k - 1]} = ${table[k]}`, labels(), width, [k], [], [k - width, k - 1]);
        }
      }
      return finish(`right, down = ${n}, ${second}
dp = [[1] + [0] * right
      for _ in range(down + 1)]
dp[0] = [1] * (right + 1)
for i in range(1, down + 1):
    for j in range(1, right + 1):
        dp[i][j] = dp[i-1][j] + dp[i][j-1]
print(dp[down][right])`, table.at(-1)!);
    }
    case "bfs": {
      const dist = network.map((): number => -1), queue = [0];
      dist[0] = 0;
      show(say("Xuất phát từ đỉnh 0. Dấu chấm chỉ đỉnh chưa thăm.", "Start at vertex 0. Dots show unseen vertices."),
        { kind: "network", dist: [...dist], current: 0, target: n });
      while (queue.length) {
        const u = queue.shift()!;
        if (u === n) {
          show(say(`Đến đỉnh ${n} sau ${dist[u]} chặng.`, `Vertex ${n} is ${dist[u]} hops away.`), { kind: "network", dist: [...dist], current: u, target: n });
          break;
        }
        for (const v of network[u]!) {
          if (dist[v] !== -1) continue;
          dist[v] = dist[u]! + 1;
          queue.push(v);
        }
        show(say(`Xét đỉnh ${u}. Hàng đợi`, `Visit ${u}. Queue`) + ` [${queue.join(", ")}]`, { kind: "network", dist: [...dist], current: u, target: n });
      }
      return finish(`from collections import deque
graph = [${network.map(neighbours => JSON.stringify(neighbours)).join(",\n         ")}]
target = ${n}
dist = [-1] * len(graph)
dist[0] = 0
queue = deque([0])
while queue:
    u = queue.popleft()
    if u == target:
        break
    for v in graph[u]:
        if dist[v] == -1:
            dist[v] = dist[u] + 1
            queue.append(v)
print(dist[target])`, dist[n]!);
    }
    case "rotation": {
      let x = 3, y = 2;
      for (let i = 0; i <= n; i++) {
        if (i) [x, y] = [-y, x];
        show(`${90 * i}°   ·   P = (${x}, ${y})   ·   OP² = ${x * x + y * y}`, { kind: "point", x, y, circle: false });
      }
      return finish(`x, y = 3, 2
for _ in range(${n}):
    x, y = -y, x
print(x, y)`, `${x} ${y}`);
    }
    case "collatz": {
      let a = n, steps = 0;
      const seen = [a];
      cells(say("Bắt đầu với n = ", "Start with n = ") + a + ".", seen.slice(), 8, [0]);
      while (a !== 1) {
        const even = a % 2 === 0, before = a;
        a = even ? a / 2 : 3 * a + 1;
        steps += 1;
        seen.push(a);
        cells((even ? `${before} ${say("chẵn", "is even")} → ${before} // 2 = ${a}` : `${before} ${say("lẻ", "is odd")} → 3 × ${before} + 1 = ${a}`)
          + `   ·   steps = ${steps}`, seen.slice(), 8, [seen.length - 1]);
      }
      if (!steps) cells(say("n đã bằng 1 nên vòng lặp không chạy.", "n is already 1, so the loop does not run."), seen, 8, [0]);
      return finish(`n = ${n}
steps = 0
while n != 1:
    if n % 2 == 0:
        n //= 2
    else:
        n = 3 * n + 1
    steps += 1
print(steps)`, steps);
    }
    case "pairs": {
      const labels = indices(n * n).map(k => `${1 + Math.floor(k / n)},${1 + k % n}`);
      const lower = indices(n * n).filter(k => k % n <= Math.floor(k / n));
      const chosen: number[] = [];
      cells(say(`Bảng ${n} × ${n} cặp. Chỉ lấy ô có i < j.`, `A ${n} × ${n} table of pairs. Keep only cells with i < j.`), labels, n, [], lower);
      for (let i = 1; i <= n; i++) {
        const row = indices(n).filter(c => c + 1 > i).map(c => (i - 1) * n + c);
        chosen.push(...row);
        cells(`i = ${i}   ·   j ${say("chạy từ", "runs from")} ${i + 1} ${say("đến", "to")} ${n}   ·   count = ${chosen.length}`,
          labels, n, row, lower, chosen.slice());
      }
      return finish(`n = ${n}
count = 0
for i in range(1, n + 1):
    for j in range(i + 1, n + 1):
        count += 1
print(count)`, chosen.length);
    }
    case "bubble": {
      const a = [5, 1, 4, 2, 8, 3];
      let swaps = 0;
      cells(say("Dãy ban đầu.", "The original list."), a.slice(), 6);
      for (let pass = 0; pass < n; pass++) {
        let changed = 0;
        for (let i = 0; i < a.length - 1 - pass; i++) {
          if (a[i]! > a[i + 1]!) {
            [a[i], a[i + 1]] = [a[i + 1]!, a[i]!];
            swaps += 1;
            changed += 1;
          }
        }
        const fixed = indices(a.length).filter(i => i >= a.length - 1 - pass);
        cells(say(`Sau lượt ${pass + 1}: ${changed} lần đổi chỗ, tổng ${swaps}.`, `After pass ${pass + 1}: ${changed} swaps, ${swaps} in total.`),
          a.slice(), 6, [], [], fixed);
      }
      if (!n) cells(say("Chưa duyệt lượt nào.", "No pass has run yet."), a.slice(), 6);
      return finish(`a = [5, 1, 4, 2, 8, 3]
swaps = 0
for p in range(${n}):
    for i in range(len(a) - 1 - p):
        if a[i] > a[i + 1]:
            a[i], a[i + 1] = a[i + 1], a[i]
            swaps += 1
print(a, swaps)`, `[${a.join(", ")}] ${swaps}`);
    }
    case "insertion": {
      const a = [n, 8, 2, 6, 4];
      let shifts = 0;
      cells(say("Phần tử đầu tự nó là một dãy đã sắp.", "The first item alone is already sorted."), a.slice(), 5, [0], [], [0]);
      for (let i = 1; i < a.length; i++) {
        const x = a[i]!;
        let j = i - 1;
        while (j >= 0 && a[j]! > x) {
          a[j + 1] = a[j]!;
          j -= 1;
          shifts += 1;
        }
        a[j + 1] = x;
        cells(say(`Chèn ${x} vào vị trí ${j + 1}. Tổng số lần dời: ${shifts}.`, `Insert ${x} at index ${j + 1}. Shifts so far: ${shifts}.`),
          a.slice(), 5, [j + 1], [], indices(i + 1));
      }
      return finish(`a = [${n}, 8, 2, 6, 4]
shifts = 0
for i in range(1, len(a)):
    x = a[i]
    j = i - 1
    while j >= 0 and a[j] > x:
        a[j + 1] = a[j]
        j -= 1
        shifts += 1
    a[j + 1] = x
print(a, shifts)`, `[${a.join(", ")}] ${shifts}`);
    }
    case "merge": {
      let a = [38, 27, 43, 3, 9, 82, 10, 5].slice(0, n);
      let width = 1, comparisons = 0;
      cells(say(`Mỗi phần tử là một khối dài 1.`, `Each item is a block of length 1.`), a.slice(), 8);
      while (width < a.length) {
        const merged: number[] = [];
        for (let lo = 0; lo < a.length; lo += 2 * width) {
          const left = a.slice(lo, lo + width), right = a.slice(lo + width, lo + 2 * width);
          let i = 0, j = 0;
          while (i < left.length && j < right.length) {
            comparisons += 1;
            if (left[i]! <= right[j]!) merged.push(left[i++]!);
            else merged.push(right[j++]!);
          }
          merged.push(...left.slice(i), ...right.slice(j));
        }
        a = merged;
        width *= 2;
        cells(say(`Trộn xong các khối dài ${width}. Tổng số phép so sánh: ${comparisons}.`, `Blocks of length ${width} merged. Comparisons so far: ${comparisons}.`),
          a.slice(), 8, [], [], indices(Math.min(width, a.length)));
      }
      if (a.length < 2) cells(say("Một phần tử thì đã sắp xếp, không cần trộn.", "A single item is already sorted, so no merge is needed."), a.slice(), 8);
      return finish(`a = [38, 27, 43, 3, 9, 82, 10, 5][:${n}]
width = 1
comparisons = 0
while width < len(a):
    merged = []
    for lo in range(0, len(a), 2 * width):
        left = a[lo:lo + width]
        right = a[lo + width:lo + 2 * width]
        i = j = 0
        while i < len(left) and j < len(right):
            comparisons += 1
            if left[i] <= right[j]:
                merged.append(left[i])
                i += 1
            else:
                merged.append(right[j])
                j += 1
        merged += left[i:] + right[j:]
    a = merged
    width *= 2
print(a, comparisons)`, `[${a.join(", ")}] ${comparisons}`);
    }
    case "counting": {
      const scores = [7, 3, 9, 3, 10, 7, 5, n];
      const count = indices(11).map(() => 0);
      for (const s of scores) count[s]! += 1;
      const bins = () => count.map((c, s) => `${s}: ${c}`);
      cells(say("Đếm số lần xuất hiện của từng điểm từ 0 đến 10.", "Count how often each score from 0 to 10 appears."), bins(), 6, [n], [], indices(11).filter(s => count[s]));
      const out: number[] = [];
      for (let s = 0; s <= 10; s++) {
        if (!count[s]) continue;
        for (let k = 0; k < count[s]!; k++) out.push(s);
        cells(say(`Viết ${count[s]} lần điểm ${s}. Dãy kết quả có ${out.length} số.`, `Write score ${s} ${count[s]} time(s). The output now has ${out.length} items.`),
          bins(), 6, [s], [], indices(11).filter(t => count[t] && t <= s));
      }
      return finish(`scores = [7, 3, 9, 3, 10, 7, 5, ${n}]
count = [0] * 11
for s in scores:
    count[s] += 1
result = []
for s in range(11):
    result += [s] * count[s]
print(result)`, `[${out.join(", ")}]`);
    }
  }
}
