import { Axes, Dot, LabelAt, Line } from "./Marks.tsx";
import { geometric } from "./math.ts";
import { experiment, slider, type Point } from "./model.ts";
import { chart, clay, ink, path, series, soft, teal } from "./plot.ts";

const quadratic = experiment({
  question: ["Vì sao bình phương của tổng có thêm 2ab?", "Where does the 2ab in the square of a sum come from?"],
  goal: ["Tạo một hình vuông diện tích 100 với bốn phần bằng nhau.", "Build a square of area 100 with four equal parts."],
  hint: ["Cạnh lớn bằng 10. Muốn bốn phần bằng nhau, hãy chia đôi cạnh ấy.", "The large side is 10. Halve it for four equal parts."],
  controls: { a: slider("Đoạn a", "Length a", 5, 1, 8), b: slider("Đoạn b", "Length b", 3, 0, 8) },
  sweep: "b",
  examples: [{ label: ["b = 0", "b = 0"], values: { b: 0 } }, { label: ["a = b", "a = b"], values: { a: 3, b: 3 } }],
  frame: ({ get, t }) => {
    const a = get("a"), b = get("b"), total = a + b;
    const unit = 192 / total, p = unit * a, q = unit * b;
    const rect = (x: number, y: number, w: number, h: number, color: string, label: string) =>
      <g>
        <rect x={x} y={y} width={w} height={h} fill={color} fillOpacity=".16" stroke={color} strokeWidth="2"/>
        <LabelAt at={[x + w / 2, y + h / 2]} size={Math.min(w, h) < 31 ? 13 : 19} color={color}>{label}</LabelAt>
      </g>;
    return {
      art: <>
        {rect(104, 33, p, p, teal, "a²")}
        {b > 0 && <>
          {rect(104 + p, 33, q, p, clay, "ab")}
          {rect(104, 33 + p, p, q, clay, "ab")}
          {rect(104 + p, 33 + p, q, q, ink, "b²")}
        </>}
        <LabelAt at={[104 + p / 2, 16]} color={teal}>{a}</LabelAt>
        <LabelAt at={[82, 33 + p / 2]} color={teal}>{a}</LabelAt>
        {b > 0 && <>
          <LabelAt at={[296 - q / 2, 16]} color={clay}>{b}</LabelAt>
          <LabelAt at={[82, 225 - q / 2]} color={clay}>{b}</LabelAt>
        </>}
        <path d="M307 33h6v192h-6" stroke={soft} fill="none" strokeWidth="1.5" />
        <LabelAt at={[334, 129]}>{total}</LabelAt>
      </>,
      description: t(`Hình vuông cạnh ${total}. Hai hình chữ nhật diện tích ${a * b} mỗi hình.`, `A square of side ${total}. Each cross term has area ${a * b}.`),
      equation: `(${a} + ${b})² = ${a * a} + 2 × ${a * b} + ${b * b} = ${total ** 2}`,
      metrics: [["a² + b²", String(a * a + b * b)], ["2ab", String(2 * a * b)], ["(a + b)²", String(total ** 2)]],
      insight: b === 0 ? t("Khi b = 0, hai phần ab và phần b² biến mất. Chỉ còn lại a².", "At b = 0 both ab pieces and b² disappear, leaving only a².")
        : t("Mỗi dải màu đỏ có một cạnh a và một cạnh b. Cộng diện tích cả hai được 2ab. Hình này minh họa trường hợp a, b không âm.", "Each red rectangle has sides a and b. Together they cover 2ab. The picture uses non-negative lengths."),
      reached: a === 5 && b === 5,
    };
  },
});

const ineq = experiment({
  question: ["Nhân cả −2 và 3 với cùng một số. Khi nào hai điểm đổi thứ tự?", "Multiply −2 and 3 by the same number. When do the points reverse order?"],
  goal: ["Đảo thứ tự hai điểm và làm khoảng cách giữa chúng tăng gấp đôi.", "Reverse the order and double the distance between the points."],
  hint: ["Dấu của k quyết định chiều. |k| quyết định khoảng cách được nhân lên mấy lần.", "The sign of k determines the order. Its magnitude scales the distance."],
  controls: { k: slider("Hệ số k", "Multiplier k", 1, -3, 3, 0.5) },
  sweep: "k",
  examples: [{ label: ["Qua số 0", "Meet at zero"], values: { k: 0 } }, { label: ["Đối xứng", "Reflect"], values: { k: -1 } }],
  frame: ({ get, t, f }) => {
    const k = get("k"), a = -2 * k, b = 3 * k, x = (v: number) => 200 + 18 * v;
    const sign = k > 0 ? "<" : k < 0 ? ">" : "=";
    return {
      art: <>
        {[67, 177].map(y => <g key={y}>
          <Line from={[15, y]} to={[385, y]} color={soft} width={1.5}/>
          {series(19).map(i => <Line key={i} from={[x(i - 9), y - 4]} to={[x(i - 9), y + 4]} color={soft} width={1.2}/>)}
          <LabelAt at={[200, y + 20]} size={13}>0</LabelAt>
        </g>)}
        <Line from={[200, 42]} to={[200, 190]} color={soft} dash="4 6" width={1.2}/>
        <Line from={[x(-2), 67]} to={[x(a), 177]} color={teal} />
        <Line from={[x(3), 67]} to={[x(b), 177]} color={clay} dash="5 5" />
        <LabelAt at={[x(-2), 43]} color={teal}>−2</LabelAt><LabelAt at={[x(3), 43]} color={clay}>3</LabelAt>
        <LabelAt at={[55, 121]} size={19}>× {f(k)}</LabelAt>
        <Dot at={[x(-2), 67]} r={6}/><Dot at={[x(3), 67]} color={clay} r={6}/>
        <Dot at={[x(a), 177]} r={7}/><Dot at={[x(b), 177]} r={k ? 7 : 4} color={clay}/>
        {k !== 0 && <>
          <LabelAt at={[x(a), 212]} color={teal}>{f(a)}</LabelAt>
          <LabelAt at={[x(b), 212]} color={clay}>{f(b)}</LabelAt>
        </>}
      </>,
      description: t(`Trên trục thứ hai, −2 chuyển đến ${f(a)}, 3 chuyển đến ${f(b)}.`, `On the second number line, −2 moves to ${f(a)} and 3 moves to ${f(b)}.`),
      equation: `−2 < 3   →   ${f(a)} ${sign} ${f(b)}`,
      metrics: [["−2k", f(a)], ["3k", f(b)], [t("Khoảng cách", "Distance"), f(Math.abs(b - a))]],
      insight: k < 0 ? t("Hai đường nối cắt nhau. Nhân hoặc chia với số âm làm đảo chiều bất đẳng thức.", "The paths cross. Multiplying or dividing by a negative reverses the inequality.")
        : k === 0 ? t("Cả hai vế đều thành 0, nên mất dấu bất đẳng thức nghiêm. Không thể chia lại cho 0.", "Both sides become zero. The strict inequality is lost and division by zero is undefined.")
          : t("Hệ số dương giữ nguyên thứ tự hai điểm trên trục số.", "A positive multiplier preserves the order on the number line."),
      reached: k === -2,
    };
  },
});

const exp = experiment({
  question: ["Nâng x lên lũy thừa n rồi lấy căn bậc n trong ℝ. Ta nhận lại gì?", "Raise x to n, then take the real nth root. What comes back?"],
  goal: ["Tìm một x âm sao cho lấy căn sau khi nâng lũy thừa vẫn cho chính x.", "Find a negative x that survives the power and root unchanged."],
  hint: ["Thử một bậc lẻ khi x ở bên trái gốc tọa độ.", "Try an odd index with x to the left of the origin."],
  controls: { x: slider("Giá trị x", "Value of x", -3, -5, 5, 0.5), n: slider("Bậc n", "Index n", 2, 2, 5) },
  sweep: "x",
  examples: [{ label: ["Căn bậc ba", "Cube root"], values: { n: 3, x: -2 } }, { label: ["Tại gốc", "Origin"], values: { x: 0 } }],
  frame: ({ get, t, f }) => {
    const x = get("x"), n = get("n"), even = n % 2 === 0;
    const root = (v: number) => even ? Math.abs(v) : v;
    const g = chart(-9, 9, -5.5, 5.5, true);
    const index = ["", "", "²", "³", "⁴", "⁵"][n]!;
    return {
      art: <Axes g={g} xs={[-5, 0, 5]} ys={[-5, 0, 5]}>
        <Line from={g.at(-5, -5)} to={g.at(5, 5)} color={clay} width={2} dash="6 4"/>
        <path d={g.curve(root, -5, 5)} fill="none" stroke={teal} strokeWidth="3"/>
        <Line from={g.at(x, 0)} to={g.at(x, root(x))} color={soft} width={1.4} dash="3 4"/>
        {even && x < 0 && <Dot at={g.at(x, x)} color={clay}/>}
        <LabelAt at={g.at(-7, 4)} color={teal}>{even ? "|x|" : "x"}</LabelAt>
      </Axes>,
      handles: [{ at: g.at(x, root(x)), move: px => ({ x: g.point(px, 0)[0] }) }],
      description: t(`Đồ thị y = ${even ? "|x|" : "x"}. Tại x = ${f(x)}, kết quả là ${f(root(x))}.`, `Graph of y = ${even ? "|x|" : "x"}. At x = ${f(x)} the output is ${f(root(x))}.`),
      equation: `${n === 2 ? "" : index}√((${f(x)})${index}) = ${f(root(x))}`,
      metrics: [[`x${index}`, f(x ** n, 5)], [t("Giá trị căn", "Root"), f(root(x))]],
      insight: even ? t("Căn bậc chẵn lấy giá trị không âm. Nửa bên trái của đường y = x được lật lên thành y = |x|.", "The principal even root is non-negative. The left half of y = x folds up to form y = |x|.")
        : t("Với bậc lẻ, căn thực giữ dấu. Đồ thị trùng đường y = x trên cả hai nửa trục.", "An odd real root preserves the sign. Its graph follows y = x on both sides of zero."),
      reached: x < 0 && !even,
    };
  },
});

const sequence = experiment({
  question: ["Cộng lần lượt 1, q, q², … Khi nào các tổng riêng tiến đến một số?", "Add 1, q, q², … When do the partial sums approach a number?"],
  goal: ["Chọn q âm để tổng riêng dao động quanh giới hạn và sai số nhỏ hơn 0,01.", "Choose a negative ratio so the sums oscillate around a limit with error below 0.01."],
  hint: ["Thử q = −0,5 rồi cộng thêm từng số hạng.", "Try q = −0.5 and increase the number of terms."],
  controls: { q: slider("Công bội q", "Ratio q", .6, -1.1, 1.1, .1), n: slider("Số hạng đã cộng", "Terms added", 7, 1, 18) },
  sweep: "n",
  examples: [{ label: ["Đổi dấu", "Alternating"], values: { q: -.8, n: 9 } }, { label: ["Biên q = 1", "Boundary q = 1"], values: { q: 1, n: 12 } }],
  frame: ({ get, t, f, approx }) => {
    const q = get("q"), n = get("n");
    const { sums } = geometric(q, 18);
    const { last, limit } = geometric(q, n);
    // Subtracting rounded partial and infinite sums may incorrectly give exactly 0.
    const gap = limit === null ? null : Math.abs(q) ** n / (1 - q);
    const top = Math.max(...sums, limit ?? 1, 1), low = Math.min(...sums, 0);
    const g = chart(0, 19, low - top * .07, top * 1.08);
    const pts: Point[] = sums.slice(0, n).map((s, i) => g.at(i + 1, s));
    return {
      art: <Axes g={g} xs={[1, 4, 8, 12, 16, 18]} ys={low <= -1 ? [Math.ceil(low), 0, Math.floor(top)] : [0, Math.floor(top)]} xLabel="n" yLabel="Sₙ">
        {limit !== null && <Line from={g.at(0, limit)} to={g.at(19, limit)} color={clay} dash="6 5"/>}
        <path d={path(pts)} stroke={teal} strokeWidth="1.6" fill="none"/>
        {pts.map((pt, i) => <Dot key={i} at={pt} r={i + 1 === n ? 6.5 : 3.8} />)}
      </Axes>,
      description: t(`${n} tổng riêng với công bội ${f(q)}. Tổng cuối ${approx(last, 4)}.`, `${n} partial sums with ratio ${f(q)}. Last sum ${approx(last, 4)}.`),
      equation: q === 1 ? "Sₙ = n" : "Sₙ = (1 − qⁿ) / (1 − q)",
      metrics: [["Sₙ", approx(last, 4)], [t("Giới hạn", "Limit"), limit === null ? t("Không có", "None") : approx(limit, 4)],
        [t("Sai số", "Error"), gap === null ? "—" : gap > 0 && gap < .0001 ? `< ${f(.0001, 4)}` : approx(gap, 4)]],
      insight: limit === null
        ? t("Với |q| ≥ 1, số hạng qⁿ không tiến về 0. Chuỗi bắt đầu bằng 1 này phân kì.", "For |q| ≥ 1, qⁿ does not tend to zero. This series starting at 1 diverges.")
        : t("Nét đứt đánh dấu 1/(1 − q). Vì |q| < 1 nên qⁿ tiến về 0 và tổng riêng tiến đến nét đứt.", "The dashed line marks 1/(1 − q). Since |q| < 1, qⁿ tends to zero and the sums approach the line."),
      reached: q < 0 && gap !== null && gap < .01,
    };
  },
});

export const algebra = { quadratic, ineq, exp, sequence };
