import { Axes, Dot, LabelAt, Line } from "./Marks.tsx";
import { choices, experiment, slider, type Point } from "./model.ts";
import { chart, clay, ink, path, series, soft, teal } from "./plot.ts";

/**
 * Bốn mô phỏng để nhìn khái niệm: hàm hợp đổi đồ thị ra sao, giới hạn khác tiệm cận và khả vi thế nào,
 * vi phân là phần thay đổi theo tiếp tuyến, và vectơ là tổng các bội của vectơ cơ sở.
 */

const cubic = (x: number) => x ** 3 - 3 * x;

export const outers = [
  { vi: "|u|", en: "|u|", of: "|x³ − 3x|", fn: (u: number) => Math.abs(u) },
  { vi: "u²", en: "u²", of: "(x³ − 3x)²", fn: (u: number) => u * u },
  { vi: "2ᵘ", en: "2ᵘ", of: "2^(x³ − 3x)", fn: (u: number) => 2 ** u },
  { vi: "√u", en: "√u", of: "√(x³ − 3x)", fn: (u: number) => (u >= 0 ? Math.sqrt(u) : Number.NaN) },
  { vi: "sin u", en: "sin u", of: "sin(x³ − 3x)", fn: (u: number) => Math.sin(u) },
] as const;

const EDGE = cubic(2.5);

/** Số nghiệm của x³ − 3x = u trên [−2,5; 2,5]: ba nghiệm giữa hai giá trị cực trị, hai nghiệm khi chạm cực trị. */
export function cubicRoots(u: number): number {
  const size = Math.abs(u);
  if (size > EDGE + 1e-9) return 0;
  if (size > 2 + 1e-9) return 1;
  return size > 2 - 1e-9 ? 2 : 3;
}

/** Các giá trị u với g(u) = m mà f còn đạt được trên đoạn đang xét. */
export function levels(index: number, m: number): number[] {
  const near = (u: number) => Math.abs(u) <= EDGE + 1e-9;
  switch (index) {
    case 0: return m < 0 ? [] : m === 0 ? [0] : [m, -m];
    case 1: return m < 0 ? [] : m === 0 ? [0] : [Math.sqrt(m), -Math.sqrt(m)];
    case 2: return m <= 0 ? [] : [Math.log2(m)];
    case 3: return m < 0 ? [] : [m * m];
    default: {
      if (Math.abs(m) > 1) return [];
      const base = [Math.asin(m), Math.PI - Math.asin(m)];
      const found: number[] = [];
      for (let k = -2; k <= 2; k++)
        for (const b of base) {
          const u = b + 2 * Math.PI * k;
          if (near(u) && !found.some((v) => Math.abs(v - u) < 1e-9)) found.push(u);
        }
      return found;
    }
  }
}

/** Số nghiệm phân biệt của g(f(x)) = m trên [−2,5; 2,5]: giải g(u) = m trước, rồi đếm nghiệm của f(x) = u. */
export function countRoots(index: number, m: number): number {
  return levels(index, m).reduce((sum, u) => sum + cubicRoots(u), 0);
}

/** Số điểm đổi chiều của đồ thị trên [−2,5; 2,5], tức số cực trị kể cả điểm nhọn. */
export function countTurns(g: (x: number) => number): number {
  let count = 0, last = 0, prev = g(-2.5);
  for (let k = -2499; k <= 2500; k++) {
    const v = g(k / 1000);
    if (!Number.isFinite(v) || !Number.isFinite(prev)) { prev = v; last = 0; continue; }
    const d = v - prev;
    prev = v;
    if (Math.abs(d) < 1e-12) continue;
    const s = Math.sign(d);
    if (last !== 0 && s !== last) count++;
    last = s;
  }
  return count;
}

const compose = experiment({
  question: [
    "Lấy f(x) = x³ − 3x rồi cho qua một hàm ngoài g. Đồ thị g(f(x)) đổi thế nào, và số nghiệm của g(f(x)) = m thay đổi ra sao?",
    "Take f(x) = x³ − 3x and feed it into an outer function g. How does the graph of g(f(x)) change, and how many solutions does g(f(x)) = m have?",
  ],
  goal: [
    "Chọn hàm ngoài |u| và tìm một mức m để |f(x)| = m có đúng 6 nghiệm.",
    "Pick the outer function |u| and find a level m where |f(x)| = m has exactly 6 solutions.",
  ],
  hint: [
    "|f| lật phần âm của f lên trên. Đường ngang nằm giữa 0 và giá trị cực đại 2 cắt mỗi nửa ba lần.",
    "|f| flips the negative part of f upwards. A horizontal line between 0 and the maximum 2 meets each half three times.",
  ],
  controls: {
    outer: choices("Hàm ngoài g(u)", "Outer function g(u)", outers.map((o): [string, string] => [o.vi, o.en])),
    m: slider("Mức m", "Level m", 3, -1, 4, 0.5),
  },
  sweep: "m",
  examples: [
    { label: ["Hàm mũ giữ thứ tự", "Exponential keeps order"], values: { outer: 2, m: 2 } },
    { label: ["Sin thêm nhiều sóng", "Sine adds waves"], values: { outer: 4, m: 0.5 } },
  ],
  frame: ({ get, t, f }) => {
    const index = get("outer"), m = get("m");
    const outer = outers[index]!;
    const g = (x: number) => outer.fn(cubic(x));
    const roots = countRoots(index, m);
    const turns = countTurns(g);
    const tall = index === 1 || index === 2;
    const top = tall ? 9 : 4.5, bottom = -4.5;
    const c = chart(-2.5, 2.5, bottom, top);
    const clip = (y: number) => Math.max(bottom - 1, Math.min(top + 1, y));
    const pieces: Point[][] = [[]];
    for (const i of series(401)) {
      const x = -2.5 + i / 80, y = g(x);
      if (!Number.isFinite(y)) { if (pieces.at(-1)!.length) pieces.push([]); continue; }
      pieces.at(-1)!.push(c.at(x, clip(y)));
    }
    const names: [string, string][] = [
      ["lật phần âm của f lên trên trục hoành, tạo điểm nhọn ở nghiệm của f", "flips the negative part of f above the axis, with corners at the roots of f"],
      ["bình phương làm phần âm thành dương và kéo dãn giá trị lớn", "squaring turns negatives positive and stretches large values"],
      ["hàm mũ đồng biến nên giữ nguyên chỗ tăng giảm và cực trị, nhưng luôn dương", "the exponential is increasing, so it keeps where f rises, falls and turns, but stays positive"],
      ["căn chỉ xác định khi f ≥ 0, nên đồ thị bị cắt mất phần f âm", "the root needs f ≥ 0, so the graph loses the part where f is negative"],
      ["sin quấn giá trị của f quanh đoạn [−1; 1], tạo thêm nhiều cực trị", "sine wraps the values of f into [−1, 1] and adds many turning points"],
    ];
    const [vi, en] = names[index]!;
    return {
      art: <Axes g={c} xs={[-2, -1, 0, 1, 2]} ys={tall ? [-4, 0, 4, 8] : [-4, -2, 0, 2, 4]} xLabel="x" yLabel="y">
        <path d={c.curve(cubic, -2.5, 2.5)} stroke={soft} strokeWidth="1.6" strokeDasharray="5 5" fill="none" />
        {pieces.filter((p) => p.length > 1).map((p, i) => <path key={i} d={path(p)} stroke={teal} strokeWidth="2.6" fill="none" />)}
        <Line from={c.at(-2.5, m)} to={c.at(2.5, m)} color={clay} dash="7 5" width={2} />
        <LabelAt at={[c.right - 4, c.y(m) - 12]} size={14} color={clay} anchor="end">y = {f(m, 1)}</LabelAt>
      </Axes>,
      description: t(
        `Đường nét đứt là f(x) = x³ − 3x, đường liền là g(f(x)) với g(u) = ${outer.vi}. Đường ngang y = ${f(m, 1)} cắt đồ thị ${roots} lần.`,
        `The dashed curve is f(x) = x³ − 3x and the solid one is g(f(x)) with g(u) = ${outer.en}. The line y = ${f(m, 1)} meets it ${roots} times.`,
      ),
      equation: `g(f(x)) = ${outer.of}`,
      metrics: [
        [t("Số nghiệm của g(f(x)) = m", "Solutions of g(f(x)) = m"), String(roots)],
        [t("Số điểm cực trị", "Turning points"), String(turns)],
      ],
      insight: t(
        `Với g(u) = ${outer.vi}, hàm ngoài ${vi}. Quy tắc chung: đạo hàm g(f(x)) bằng g′(f(x)) · f′(x), nên cực trị đến từ hai nguồn: chỗ f′ = 0 và chỗ g′ đổi dấu tại giá trị của f. Muốn đếm nghiệm của g(f(x)) = m, giải g(u) = m trước rồi đếm nghiệm của f(x) = u cho từng u.`,
        `With g(u) = ${outer.en}, the outer function ${en}. In general the derivative of g(f(x)) is g′(f(x)) · f′(x), so turning points come from two places: where f′ = 0 and where g′ changes sign at a value of f. To count solutions of g(f(x)) = m, solve g(u) = m first, then count solutions of f(x) = u for each u.`,
      ),
      reached: index === 0 && roots === 6,
    };
  },
});

const kinds = [
  { vi: "|x|", en: "|x|", fn: (x: number) => Math.abs(x), at0: 0 },
  { vi: "x²", en: "x²", fn: (x: number) => x * x, at0: 0 },
  { vi: "x/|x|", en: "x/|x|", fn: (x: number) => Math.sign(x), at0: Number.NaN },
  { vi: "1/x", en: "1/x", fn: (x: number) => 1 / x, at0: Number.NaN },
  { vi: "sin x / x", en: "sin x / x", fn: (x: number) => Math.sin(x) / x, at0: Number.NaN },
] as const;

const verdicts: [string, string][] = [
  ["Có giới hạn bằng 0, liên tục, nhưng không khả vi: độ dốc trái là −1, phải là 1, có điểm nhọn.", "Has limit 0 and is continuous, but not differentiable: slope −1 on the left, 1 on the right, a corner."],
  ["Có giới hạn, liên tục và khả vi: hai độ dốc cùng dần về 0, tiếp tuyến nằm ngang.", "Has a limit, is continuous and differentiable: both slopes tend to 0, the tangent is flat."],
  ["Không có giới hạn: bên trái về −1, bên phải về 1, đồ thị nhảy bậc.", "No limit: −1 from the left, 1 from the right, the graph jumps."],
  ["Không có giới hạn hữu hạn: hai bên chạy ra vô cực, x = 0 là tiệm cận đứng.", "No finite limit: both sides run off to infinity, x = 0 is a vertical asymptote."],
  ["Có giới hạn bằng 1 dù hàm không xác định tại 0: đồ thị có một lỗ, lấp được.", "Has limit 1 though undefined at 0: the graph has a hole that can be filled."],
];

const limits = experiment({
  question: [
    "Giới hạn, tiệm cận và khả vi khác nhau ra sao tại x = 0? Thu h nhỏ dần và nhìn hai phía.",
    "How do limit, asymptote and differentiability differ at x = 0? Shrink h and watch both sides.",
  ],
  goal: [
    "Chọn hàm |x| và thu h về 0,01: hàm có giới hạn nhưng hai độ dốc không gặp nhau.",
    "Pick |x| and shrink h to 0.01: the function has a limit, but the two slopes never meet.",
  ],
  hint: [
    "Giới hạn hỏi f(±h) dần về đâu. Khả vi hỏi độ dốc (f(h) − f(0)) : h từ hai phía có gặp nhau không.",
    "A limit asks where f(±h) heads. Differentiability asks whether the slopes (f(h) − f(0)) : h from both sides agree.",
  ],
  controls: {
    kind: choices("Hàm số", "Function", kinds.map((k): [string, string] => [k.vi, k.en]), 1),
    h: slider("Khoảng cách h", "Distance h", 0.5, 0.01, 1, 0.01),
  },
  sweep: "h",
  examples: [
    { label: ["Tiệm cận đứng", "Vertical asymptote"], values: { kind: 3, h: 0.2 } },
    { label: ["Lỗ lấp được", "Removable hole"], values: { kind: 4, h: 0.05 } },
  ],
  frame: ({ get, t, f }) => {
    const index = get("kind"), h = get("h");
    const k = kinds[index]!;
    const right = k.fn(h), left = k.fn(-h);
    const c = chart(-2, 2, -2.5, 2.5);
    const clip = (y: number) => Math.max(-3, Math.min(3, y));
    const branch = (a: number, b: number) => c.curve((x) => clip(k.fn(x)), a, b, 120);
    const hasValue = Number.isFinite(k.at0);
    const slopeR = hasValue ? (right - k.at0) / h : Number.NaN;
    const slopeL = hasValue ? (k.at0 - left) / h : Number.NaN;
    const show = (v: number) => (Number.isFinite(v) ? f(v, 3) : "—");
    return {
      art: <Axes g={c} xs={[-2, -1, 0, 1, 2]} ys={[-2, -1, 0, 1, 2]} xLabel="x" yLabel="y">
        <path d={branch(-2, -0.004)} stroke={teal} strokeWidth="2.6" fill="none" />
        <path d={branch(0.004, 2)} stroke={teal} strokeWidth="2.6" fill="none" />
        {index === 3 ? <Line from={c.at(0, -2.5)} to={c.at(0, 2.5)} color={clay} dash="6 5" width={1.8} /> : null}
        {hasValue ? <Dot at={c.at(0, k.at0)} color={ink} /> : null}
        {(index === 2 ? [-1, 1] : index === 4 ? [1] : []).map((y) => <circle key={y} cx={c.x(0)} cy={c.y(y)} r="4.5" fill="var(--plot-bg)" stroke={ink} strokeWidth="1.6" />)}
        {Math.abs(left) < 3 ? <Dot at={c.at(-h, left)} color={clay} /> : null}
        {Math.abs(right) < 3 ? <Dot at={c.at(h, right)} color={clay} /> : null}
        {hasValue && Math.abs(right) < 3 ? <Line from={c.at(0, k.at0)} to={c.at(h, right)} color={clay} width={1.8} /> : null}
        {hasValue && Math.abs(left) < 3 ? <Line from={c.at(-h, left)} to={c.at(0, k.at0)} color={clay} width={1.8} /> : null}
      </Axes>,
      description: t(
        `Hàm y = ${k.vi}. Tại x = −h và x = h với h = ${f(h, 2)}, giá trị là ${show(left)} và ${show(right)}.`,
        `The function y = ${k.en}. At x = −h and x = h with h = ${f(h, 2)}, the values are ${show(left)} and ${show(right)}.`,
      ),
      equation: hasValue ? `(f(h) − f(0)) : h = ${show(slopeR)} ; (f(0) − f(−h)) : h = ${show(slopeL)}` : `f(−h) = ${show(left)} ; f(h) = ${show(right)}`,
      metrics: [
        [t("f(−h) và f(h)", "f(−h) and f(h)"), `${show(left)} ; ${show(right)}`],
        [t("Độ dốc trái và phải", "Left and right slopes"), hasValue ? `${show(slopeL)} ; ${show(slopeR)}` : t("Không có f(0)", "No f(0)")],
      ],
      insight: `${t(verdicts[index]![0], verdicts[index]![1])} ${t(
        "Ba khái niệm là ba câu hỏi khác nhau. Giới hạn: f(x) dần về số nào khi x gần 0, không cần f(0). Tiệm cận đứng: f(x) chạy ra vô cực. Khả vi: độ dốc từ hai phía dần về cùng một số, điều này kéo theo liên tục, nhưng liên tục chưa kéo theo khả vi.",
        "The three ideas answer different questions. Limit: which number f(x) approaches near 0, without needing f(0). Vertical asymptote: f(x) runs off to infinity. Differentiable: the slopes from both sides approach one number, which forces continuity, while continuity does not force differentiability.",
      )}`,
      reached: index === 0 && h === 0.01,
    };
  },
});

const half = (x: number) => (x * x) / 2;

const differential = experiment({
  question: [
    "Với f(x) = x²/2, độ thay đổi thật Δy khác vi phân dy = f′(x)·dx bao nhiêu khi dx nhỏ dần?",
    "For f(x) = x²/2, how far is the real change Δy from the differential dy = f′(x)·dx as dx shrinks?",
  ],
  goal: [
    "Với x = 2, tìm dx lớn nhất (bước 0,01) để Δy − dy nhỏ hơn 1% của dy.",
    "At x = 2, find the largest dx (in steps of 0.01) with Δy − dy below 1% of dy.",
  ],
  hint: [
    "Ở đây Δy − dy = dx²/2 còn dy = x·dx, nên tỉ lệ là dx/(2x). Với x = 2 cần dx < 0,04.",
    "Here Δy − dy = dx²/2 and dy = x·dx, so the ratio is dx/(2x). At x = 2 you need dx < 0.04.",
  ],
  controls: {
    x: slider("Điểm x", "Point x", 1, 0.5, 3, 0.5),
    dx: slider("Độ tăng dx", "Step dx", 1, 0.01, 1.5, 0.01),
  },
  sweep: "dx",
  examples: [
    { label: ["Bước lớn", "Big step"], values: { x: 2, dx: 1.5 } },
    { label: ["Bước nhỏ", "Small step"], values: { x: 1, dx: 0.1 } },
  ],
  frame: ({ get, t, f }) => {
    const x = get("x"), dx = get("dx");
    const dy = x * dx, delta = half(x + dx) - half(x), gap = delta - dy;
    // Khung theo điểm x (không theo dx) để vùng quanh tiếp điểm luôn đủ lớn, và khung đứng yên khi dx chạy.
    const xMax = x + 2.1;
    const yMax = half(x + 1.6) + 0.4;
    const yStep = yMax > 6 ? 2 : 1;
    const c = chart(0, xMax, 0, yMax);
    const tangent = (u: number) => half(x) + x * (u - x);
    const ticks = (top: number, step: number) => Array.from({ length: Math.floor(top / step) + 1 }, (_, i) => i * step);
    return {
      art: <Axes g={c} xs={ticks(xMax, 1)} ys={ticks(yMax, yStep)} xLabel="x" yLabel="y">
        <path d={c.curve(half, 0, Math.min(xMax, Math.sqrt(2 * yMax)))} stroke={teal} strokeWidth="2.6" fill="none" />
        <path d={c.curve(tangent, Math.max(0, x - 1.2), Math.min(xMax, x + dx + 0.5))} stroke={soft} strokeWidth="1.6" fill="none" />
        <Line from={c.at(x, half(x))} to={c.at(x + dx, half(x))} color={ink} width={1.6} dash="4 4" />
        <Line from={c.at(x + dx, half(x))} to={c.at(x + dx, half(x) + dy)} color={clay} width={3} />
        <Line from={c.at(x + dx, half(x) + dy)} to={c.at(x + dx, half(x + dx))} color={teal} width={3} />
        <Dot at={c.at(x, half(x))} color={ink} />
        <Dot at={c.at(x + dx, half(x + dx))} />
        <LabelAt at={[c.x(x + dx) + 8, c.y(half(x) + dy / 2)]} size={14} color={clay} anchor="start">dy</LabelAt>
        <LabelAt at={[c.x(x) + 4, c.y(half(x)) + 14]} size={14} anchor="start">dx</LabelAt>
      </Axes>,
      description: t(
        `Tại x = ${f(x, 1)}, tăng dx = ${f(dx, 2)}. Đoạn cam là dy = ${f(dy, 4)} đi theo tiếp tuyến, phần xanh phía trên là Δy − dy = ${f(gap, 4)}.`,
        `At x = ${f(x, 1)}, step dx = ${f(dx, 2)}. The orange segment is dy = ${f(dy, 4)} along the tangent, and the green part above it is Δy − dy = ${f(gap, 4)}.`,
      ),
      equation: `Δy = ${f(delta, 4)} ; dy = f′(x)·dx = ${f(dy, 4)}`,
      metrics: [
        ["Δy", f(delta, 4)],
        ["dy", f(dy, 4)],
        [t("(Δy − dy) : dy", "(Δy − dy) : dy"), `${f((100 * gap) / dy, 2)}%`],
      ],
      insight: t(
        "Vi phân dy là phần thay đổi nếu đồ thị được thay bằng tiếp tuyến. Phần chênh Δy − dy tỉ lệ với dx², nên khi dx nhỏ đi mười lần thì phần chênh nhỏ đi một trăm lần, còn dy chỉ nhỏ đi mười lần. Đó là lý do f(x + dx) ≈ f(x) + f′(x)·dx dùng được để tính gần đúng và ước lượng sai số.",
        "The differential dy is the change you get if the graph is replaced by its tangent. The gap Δy − dy is proportional to dx², so making dx ten times smaller makes the gap a hundred times smaller while dy only shrinks tenfold. That is why f(x + dx) ≈ f(x) + f′(x)·dx works for estimates and error bounds.",
      ),
      reached: x === 2 && dx === 0.03,
    };
  },
});

const basis = experiment({
  question: [
    "Mọi vectơ trong mặt phẳng viết được thành a·i + b·j với i, j là hai vectơ đơn vị. Tọa độ (a; b) chính là hai hệ số đó.",
    "Every plane vector can be written a·i + b·j with i and j the unit vectors. The coordinates (a, b) are exactly those two coefficients.",
  ],
  goal: [
    "Tạo một vectơ có độ dài đúng bằng 5 mà cả hai hệ số đều khác 0.",
    "Build a vector of length exactly 5 with both coefficients non-zero.",
  ],
  hint: [
    "Độ dài là √(a² + b²). Cần a² + b² = 25, chẳng hạn bộ ba số Pythagore 3, 4, 5.",
    "The length is √(a² + b²). You need a² + b² = 25, for instance the Pythagorean triple 3, 4, 5.",
  ],
  controls: {
    a: slider("Hệ số a của i", "Coefficient a of i", 2, -4, 4),
    b: slider("Hệ số b của j", "Coefficient b of j", 1, -4, 4),
  },
  sweep: "a",
  examples: [
    { label: ["Chỉ có i", "Only i"], values: { a: 3, b: 0 } },
    { label: ["Hướng ngược", "Opposite way"], values: { a: -2, b: -3 } },
  ],
  frame: ({ get, t, f }) => {
    const a = get("a"), b = get("b");
    // Trục ngang giữ cố định khi chạy theo a; trục đứng co lại khi b nhỏ để hình to hơn trên điện thoại.
    const yHalf = Math.max(2.4, Math.abs(b) + 0.8);
    const c = chart(-4.6, 4.6, -yHalf, yHalf, true);
    const length = Math.hypot(a, b);
    const yTicks = [-4, -3, -2, -1, 0, 1, 2, 3, 4].filter((v) => Math.abs(v) <= yHalf - 0.3 && (yHalf > 3 ? v % 2 === 0 : true));
    // Nhãn v đặt lệch sang bên trái của mũi tên để không đè lên vectơ.
    const nx = length ? -b / length : 0, ny = length ? a / length : 1;
    return {
      art: <Axes g={c} xs={[-4, -2, 0, 2, 4]} ys={yTicks} xLabel="x" yLabel="y">
        {series(Math.abs(a)).map((i) => <Line key={`a${i}`} from={c.at(Math.sign(a) * i, 0)} to={c.at(Math.sign(a) * (i + 1), 0)} color={clay} width={3.2} />)}
        {series(Math.abs(b)).map((i) => <Line key={`b${i}`} from={c.at(a, Math.sign(b) * i)} to={c.at(a, Math.sign(b) * (i + 1))} color={soft} width={3.2} />)}
        <Line from={c.at(0, 0)} to={c.at(a, b)} color={teal} width={3.4} />
        <Dot at={c.at(a, b)} />
        <Line from={c.at(0, 0)} to={c.at(1, 0)} color={ink} width={2} />
        <Line from={c.at(0, 0)} to={c.at(0, 1)} color={ink} width={2} />
        <LabelAt at={[c.x(0.5), c.y(0) + 18]} size={15}>i</LabelAt>
        <LabelAt at={[c.x(0) - 12, c.y(0.5) + 5]} size={15}>j</LabelAt>
        <LabelAt at={[c.x(a / 2) + nx * 16, c.y(b / 2) - ny * 16 + 5]} size={15} color={teal}>v</LabelAt>
      </Axes>,
      description: t(
        `v = ${a}·i + ${b}·j: đi ${Math.abs(a)} bước theo ${a < 0 ? "ngược " : ""}i rồi ${Math.abs(b)} bước theo ${b < 0 ? "ngược " : ""}j. Tọa độ là (${a}; ${b}).`,
        `v = ${a}·i + ${b}·j: walk ${Math.abs(a)} steps ${a < 0 ? "against" : "along"} i, then ${Math.abs(b)} steps ${b < 0 ? "against" : "along"} j. Its coordinates are (${a}, ${b}).`,
      ),
      equation: `v = ${a}i + ${b}j = (${a}; ${b}) ; |v| = √(${a}² + ${b}²)`,
      metrics: [
        [t("Tọa độ", "Coordinates"), `(${a}; ${b})`],
        [t("Độ dài", "Length"), f(length, 3)],
      ],
      insight: t(
        "Hai vectơ i và j dài 1, vuông góc nhau, gọi là cơ sở. Vì chúng không cùng phương, mỗi vectơ v có đúng một cách viết v = a·i + b·j, và cặp số (a; b) là tọa độ của v. Cộng hai vectơ là cộng từng hệ số, nhân với một số là nhân từng hệ số. Trong không gian thêm vectơ k vuông góc với cả hai, và v = a·i + b·j + c·k.",
        "The vectors i and j have length 1 and are perpendicular; together they form a basis. Since they are not parallel, every vector v has exactly one way to be written v = a·i + b·j, and the pair (a, b) is its coordinates. Adding vectors adds coefficients, scaling a vector scales them. In space a third vector k, perpendicular to both, gives v = a·i + b·j + c·k.",
      ),
      reached: a * a + b * b === 25 && a !== 0 && b !== 0,
    };
  },
});

export const views = { compose, limits, differential, basis };
