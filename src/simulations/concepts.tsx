import { mulberry32 } from "../lib/prng.ts";
import { Axes, Dot, LabelAt, Line } from "./Marks.tsx";
import { choices, experiment, slider } from "./model.ts";
import { chart, clay, ink, path, series, soft, teal } from "./plot.ts";

/**
 * Mô phỏng khái niệm THPT gắn với một tình huống ngoài đời: tiết kiệm, vận tốc, quãng đường,
 * thăm dò ý kiến và xét nghiệm. Mỗi mô phỏng có một biểu đồ đổi theo thanh trượt.
 */

/** Bước chia trục tròn để có ba đến sáu vạch trên trục tung. */
function niceStep(top: number): number {
  for (const step of [1, 2, 5, 10, 20, 50, 100, 200]) if (top / step <= 6) return step;
  return 500;
}

function ticks(top: number): number[] {
  const step = niceStep(top);
  return series(Math.floor(top / step) + 1).map((i) => i * step);
}

const PRINCIPAL = 10;

const growth = experiment({
  question: ["Gửi 10 triệu đồng tiết kiệm. Lãi kép khác lãi đơn thế nào khi để càng lâu?", "You save 10 million VND. How does compound interest pull away from simple interest over time?"],
  goal: ["Với lãi suất 7%/năm, tìm số năm ít nhất để tiền lãi kép gấp đôi số tiền gửi.", "At 7% a year, find the fewest years for compound interest to double the deposit."],
  hint: ["Gấp đôi nghĩa là 10·(1 + r)ⁿ ≥ 20. Thử từng năm quanh 10 năm.", "Doubling means 10·(1 + r)ⁿ ≥ 20. Try the years around 10."],
  controls: {
    rate: slider("Lãi suất r", "Interest rate r", 6, 1, 12, 1, "%"),
    years: slider("Số năm n", "Years n", 10, 0, 30),
  },
  sweep: "years",
  examples: [
    { label: ["Lãi thấp, gửi lâu", "Low rate, long time"], values: { rate: 3, years: 30 } },
    { label: ["Lãi cao", "High rate"], values: { rate: 12, years: 20 } },
  ],
  frame: ({ get, t, f }) => {
    const r = get("rate") / 100, n = get("years");
    const simple = (x: number) => PRINCIPAL * (1 + r * x);
    const compound = (x: number) => PRINCIPAL * (1 + r) ** x;
    const top = compound(30) * 1.08;
    const g = chart(0, 30, 0, top);
    const double = Math.ceil(Math.log(2) / Math.log(1 + r));
    const unit = t("triệu", "million");
    return {
      art: <Axes g={g} xs={[0, 10, 20, 30]} ys={ticks(top)} xLabel={t("năm", "years")} yLabel={unit}>
        <Line from={g.at(0, 2 * PRINCIPAL)} to={g.at(30, 2 * PRINCIPAL)} color={soft} dash="4 4" width={1.4} />
        <path d={g.curve(simple)} stroke={clay} strokeDasharray="6 5" strokeWidth="2.4" fill="none" />
        <path d={g.curve(compound)} stroke={teal} strokeWidth="3" fill="none" />
        <Line from={g.at(n, simple(n))} to={g.at(n, compound(n))} color={ink} width={1.4} dash="3 3" />
        <Dot at={g.at(n, simple(n))} color={clay} />
        <Dot at={g.at(n, compound(n))} />
      </Axes>,
      description: t(
        `Sau ${n} năm: lãi đơn còn ${f(simple(n))} triệu, lãi kép đã ${f(compound(n))} triệu đồng.`,
        `After ${n} years: simple interest gives ${f(simple(n))} million, compound interest ${f(compound(n))} million VND.`,
      ),
      equation: `Aₙ = 10·(1 + ${f(r, 2)})ⁿ`,
      metrics: [
        [t("Lãi đơn", "Simple"), `${f(simple(n))} ${unit}`],
        [t("Lãi kép", "Compound"), `${f(compound(n))} ${unit}`],
        [t("Năm để gấp đôi", "Years to double"), String(double)],
      ],
      insight: t(
        "Lãi đơn chỉ tính trên tiền gốc nên là đường thẳng. Lãi kép tính cả trên tiền lãi cũ nên là hàm mũ, càng về sau càng dốc. Đây cũng là lý do một khoản vay để lâu tăng nhanh như vậy.",
        "Simple interest is paid on the deposit only, so it is a straight line. Compound interest also earns on old interest, so it is exponential and steepens over time. The same is why a loan left unpaid grows so fast.",
      ),
      reached: get("rate") === 7 && n === 11,
    };
  },
});

const square = (x: number) => x * x;

const secant = experiment({
  question: ["Vận tốc trung bình trên khoảng thời gian rất ngắn tiến về giá trị nào?", "What does the average speed over a very short interval settle on?"],
  goal: ["Tại a = 1,5, thu h về 0,1 và so độ dốc cát tuyến với 2a.", "At a = 1.5, shrink h to 0.1 and compare the secant slope with 2a."],
  hint: ["Độ dốc cát tuyến của y = x² là ((a + h)² − a²)/h = 2a + h.", "The secant slope of y = x² is ((a + h)² − a²)/h = 2a + h."],
  controls: {
    a: slider("Điểm a", "Point a", 1, -2, 2, 0.5),
    h: slider("Khoảng h", "Gap h", 1, 0.1, 2, 0.1),
  },
  sweep: "h",
  examples: [
    { label: ["Khoảng rộng", "Wide gap"], values: { a: 0, h: 2 } },
    { label: ["Bên trái", "Left side"], values: { a: -1.5, h: 0.5 } },
  ],
  frame: ({ get, t, f }) => {
    const a = get("a"), h = get("h");
    const b = a + h;
    const slope = (square(b) - square(a)) / h;
    const g = chart(-3, 4.2, -1.5, 17);
    const line = (m: number) => (x: number) => square(a) + m * (x - a);
    return {
      art: <Axes g={g} xs={[-2, 0, 2, 4]} ys={[0, 4, 8, 12, 16]} xLabel="t" yLabel="s">
        <path d={g.curve(square)} stroke={ink} strokeWidth="2.6" fill="none" />
        <path d={g.curve(line(2 * a))} stroke={clay} strokeDasharray="6 5" strokeWidth="2" fill="none" />
        <path d={g.curve(line(slope))} stroke={teal} strokeWidth="2.6" fill="none" />
        <Dot at={g.at(a, square(a))} color={ink} />
        <Dot at={g.at(b, square(b))} />
        <LabelAt at={[g.x(b) + 14, g.y(square(b)) - 12]} size={14}>h = {f(h, 1)}</LabelAt>
      </Axes>,
      description: t(
        `Cát tuyến nối t = ${f(a, 1)} và t = ${f(b, 1)} có độ dốc ${f(slope)}. Tiếp tuyến nét đứt có độ dốc ${f(2 * a)}.`,
        `The secant from t = ${f(a, 1)} to t = ${f(b, 1)} has slope ${f(slope)}. The dashed tangent has slope ${f(2 * a)}.`,
      ),
      equation: `(s(a + h) − s(a))/h = 2a + h = ${f(slope)}`,
      metrics: [
        [t("Vận tốc trung bình", "Average speed"), f(slope)],
        [t("Vận tốc tức thời 2a", "Instant speed 2a"), f(2 * a)],
        [t("Chênh lệch", "Difference"), f(slope - 2 * a)],
      ],
      insight: t(
        "Nếu s = t² là quãng đường đi được, độ dốc cát tuyến là vận tốc trung bình. Khi h càng nhỏ, chênh lệch đúng bằng h nên tiến về 0. Giới hạn đó là đạo hàm, chính là con số đồng hồ tốc độ hiện ra.",
        "If s = t² is the distance travelled, the secant slope is the average speed. As h shrinks, the difference equals h and goes to 0. That limit is the derivative, the number a speedometer shows.",
      ),
      reached: a === 1.5 && Math.abs(h - 0.1) < 1e-9,
    };
  },
});

const EXACT_AREA = 8 / 3;

const riemann = experiment({
  question: ["Xếp n hình chữ nhật dưới đường y = x² trên [0; 2]. Cần bao nhiêu hình để gần đúng diện tích?", "Stack n rectangles under y = x² on [0, 2]. How many do you need to get close to the area?"],
  goal: ["Dùng điểm giữa và tìm n nhỏ nhất để sai số nhỏ hơn 0,01.", "Use midpoints and find the smallest n with an error below 0.01."],
  hint: ["Diện tích đúng là F(2) − F(0) với F(x) = x³/3. Với điểm giữa, sai số là 2/(3n²).", "The exact area is F(2) − F(0) with F(x) = x³/3. With midpoints the error is 2/(3n²)."],
  controls: {
    kind: choices("Chiều cao lấy tại", "Height taken at", [["Mép trái", "Left edge"], ["Điểm giữa", "Midpoint"], ["Mép phải", "Right edge"]]),
    n: slider("Số hình chữ nhật n", "Rectangles n", 4, 1, 40),
  },
  sweep: "n",
  examples: [
    { label: ["Một hình", "One rectangle"], values: { kind: 2, n: 1 } },
    { label: ["Rất mịn", "Very fine"], values: { kind: 0, n: 40 } },
  ],
  frame: ({ get, t, f }) => {
    const kind = get("kind"), n = get("n");
    const width = 2 / n;
    const offset = kind / 2;
    const heights = series(n).map((i) => square((i + offset) * width));
    const sum = heights.reduce((total, height) => total + height * width, 0);
    const error = sum - EXACT_AREA;
    const g = chart(0, 2.2, 0, 4.6);
    return {
      art: <Axes g={g} xs={[0, 1, 2]} ys={[0, 1, 2, 3, 4]} xLabel="t" yLabel="v">
        {heights.map((height, i) => <rect key={i} x={g.x(i * width)} y={g.y(height)} width={width * g.sx} height={height * g.sy}
          fill={teal} fillOpacity=".22" stroke={teal} strokeWidth="1" />)}
        <path d={g.curve(square, 0, 2.1)} stroke={clay} strokeWidth="2.8" fill="none" />
      </Axes>,
      description: t(
        `${n} hình chữ nhật có tổng diện tích ${f(sum, 4)}. Diện tích đúng là 8/3 ≈ 2,6667.`,
        `${n} rectangles cover ${f(sum, 4)} in total. The exact area is 8/3 ≈ 2.6667.`,
      ),
      equation: `∫₀² x² dx = [x³/3]₀² = 8/3`,
      metrics: [
        [t("Tổng xấp xỉ", "Approximation"), f(sum, 4)],
        [t("Diện tích đúng", "Exact area"), f(EXACT_AREA, 4)],
        [t("Sai số", "Error"), f(error, 4)],
      ],
      insight: t(
        "Nếu v = t² là vận tốc, mỗi hình chữ nhật là quãng đường đi trong một khoảng ngắn với vận tốc gần như không đổi. Cộng lại được quãng đường. Khi n tăng, tổng tiến về tích phân, và nguyên hàm F(x) = x³/3 cho con số đúng mà không cần cộng.",
        "If v = t² is a speed, each rectangle is the distance covered in a short stretch at almost constant speed. Adding them gives the distance. As n grows the sum approaches the integral, and the antiderivative F(x) = x³/3 gives the exact value without adding.",
      ),
      reached: kind === 1 && n === 9,
    };
  },
});

/** Tần suất mặt ngửa sau từng lần tung, với cùng một hạt giống thì luôn cùng kết quả. */
export function coinRun(flips: number, chance: number, seed: number): number[] {
  const rng = mulberry32(seed);
  let heads = 0;
  return series(flips).map((i) => {
    if (rng() < chance) heads++;
    return heads / (i + 1);
  });
}

const coins = experiment({
  question: ["Mỗi lần tung đồng xu độc lập với lần trước. Tung càng nhiều thì tần suất mặt ngửa ra sao?", "Each flip is independent of the last. What happens to the share of heads as you flip more?"],
  goal: ["Tung đồng xu cân đối 1000 lần và xem tần suất bám sát 50%.", "Flip a fair coin 1000 times and watch the share of heads hug 50%."],
  hint: ["Vài chục lần đầu tần suất dao động mạnh. Kéo số lần tung lên tối đa.", "The first few dozen flips swing widely. Push the number of flips to the maximum."],
  controls: {
    chance: slider("Xác suất ngửa p", "Chance of heads p", 50, 10, 90, 10, "%"),
    flips: slider("Số lần tung", "Flips", 50, 10, 1000, 10),
  },
  sweep: "flips",
  random: true,
  examples: [
    { label: ["Đồng xu lệch", "Biased coin"], values: { chance: 70, flips: 500 } },
    { label: ["Ít lần tung", "Few flips"], values: { chance: 50, flips: 20 } },
  ],
  frame: ({ get, t, f, seed }) => {
    const p = get("chance") / 100, n = get("flips");
    const run = coinRun(n, p, seed);
    const last = run[run.length - 1] ?? 0;
    const heads = Math.round(last * n);
    const g = chart(0, n, 0, 1);
    const points = run.map((value, i) => g.at(i + 1, value));
    return {
      art: <Axes g={g} xs={[0, Math.round(n / 2), n]} ys={[0, [0.5, t("0,5", "0.5")], 1]} xLabel="n" yLabel={t("tần suất", "share")}>
        <Line from={g.at(0, p)} to={g.at(n, p)} color={clay} dash="6 5" width={2} />
        <path d={path(points)} stroke={teal} strokeWidth="2.2" fill="none" />
        <Dot at={g.at(n, last)} />
      </Axes>,
      description: t(
        `${heads} lần ngửa trong ${n} lần tung, tần suất ${f(last * 100, 1)}%. Xác suất lý thuyết là ${f(p * 100, 0)}%.`,
        `${heads} heads in ${n} flips, a share of ${f(last * 100, 1)}%. The theoretical chance is ${f(p * 100, 0)}%.`,
      ),
      equation: `fₙ = ${t("số lần ngửa", "heads")} / n → p = ${f(p, 1)}`,
      metrics: [
        [t("Số lần ngửa", "Heads"), String(heads)],
        [t("Tần suất", "Share"), `${f(last * 100, 1)}%`],
        [t("Cách p", "Off p by"), `${f(Math.abs(last - p) * 100, 1)}%`],
      ],
      insight: t(
        "Các lần tung độc lập nên may rủi của lần trước không bù cho lần sau. Dù vậy, khi n lớn, tần suất dần sát xác suất. Thăm dò ý kiến và bảo hiểm đều dựa vào điều này: hỏi đủ nhiều người thì tỉ lệ mẫu gần tỉ lệ thật.",
        "Independent flips do not make up for earlier luck. Still, as n grows, the share settles near the chance. Opinion polls and insurance both rely on this: ask enough people and the sample share comes close to the true one.",
      ),
      reached: get("chance") === 50 && n === 1000,
    };
  },
});

const SENSITIVITY = 0.9;
const PEOPLE = 1000;

const bayes = experiment({
  question: ["Xét nghiệm phát hiện đúng 90% người bệnh. Nếu bạn dương tính, khả năng bạn thật sự mắc bệnh là bao nhiêu?", "A test catches 90% of people who are ill. If you test positive, how likely are you to be ill?"],
  goal: ["Với bệnh hiếm 1%, tìm độ đặc hiệu thấp nhất để dương tính đúng nhiều hơn dương tính giả.", "For a rare 1% illness, find the lowest specificity at which true positives outnumber false ones."],
  hint: ["Đếm trong 1000 người: 10 người bệnh, 9 người dương tính thật. Dương tính giả phải ít hơn 9.", "Count 1000 people: 10 are ill, 9 test truly positive. False positives must be fewer than 9."],
  controls: {
    prevalence: slider("Tỉ lệ mắc bệnh", "How common", 10, 1, 50, 1, "%"),
    specificity: slider("Độ đặc hiệu", "Specificity", 90, 80, 99.5, 0.5, "%"),
  },
  sweep: "specificity",
  examples: [
    { label: ["Bệnh phổ biến", "Common illness"], values: { prevalence: 30, specificity: 90 } },
    { label: ["Bệnh hiếm", "Rare illness"], values: { prevalence: 1, specificity: 95 } },
  ],
  frame: ({ get, t, f }) => {
    const p = get("prevalence") / 100, q = get("specificity") / 100;
    const ill = Math.round(PEOPLE * p);
    const truePositive = Math.round(ill * SENSITIVITY);
    const falsePositive = Math.round((PEOPLE - ill) * (1 - q));
    // Tính từ chính các số người đang hiện, để phép chia trên màn hình ra đúng phần trăm bên cạnh.
    const posterior = truePositive / (truePositive + falsePositive);
    const colour = (i: number) => i < truePositive ? teal : i < ill ? ink : i < ill + falsePositive ? clay : "var(--line)";
    return {
      art: <g>
        {series(PEOPLE).map((i) => <circle key={i} cx={22 + (i % 40) * 9.2} cy={14 + Math.floor(i / 40) * 8.6} r="3.1" fill={colour(i)} />)}
      </g>,
      description: t(
        `Trong 1000 người: ${ill} người bệnh, ${truePositive} dương tính thật, ${falsePositive} dương tính giả. Màu nhấn là dương tính thật, màu đất nung là dương tính giả.`,
        `In 1000 people: ${ill} are ill, ${truePositive} test truly positive, ${falsePositive} falsely positive. Accent dots are true positives, terracotta dots false positives.`,
      ),
      equation: `P(B | +) = ${truePositive}/(${truePositive} + ${falsePositive}) ≈ ${f(posterior * 100, 1)}%`,
      metrics: [
        [t("Dương tính thật", "True positives"), String(truePositive)],
        [t("Dương tính giả", "False positives"), String(falsePositive)],
        [t("P(bệnh | dương tính)", "P(ill | positive)"), `${f(posterior * 100, 1)}%`],
      ],
      insight: t(
        "Khi bệnh hiếm, người khỏe đông hơn rất nhiều, nên chỉ một phần nhỏ trong họ dương tính giả cũng đủ lấn át người bệnh thật. Vì vậy bác sĩ thường cho xét nghiệm lại trước khi kết luận.",
        "When an illness is rare, healthy people far outnumber the ill, so even a small share of false positives can swamp the true ones. That is why doctors usually ask for a second test before concluding.",
      ),
      reached: get("prevalence") === 1 && get("specificity") === 99.5,
    };
  },
});

export const concepts = { growth, secant, riemann, coins, bayes };
