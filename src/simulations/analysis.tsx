import { cubic } from "../lib/math.ts";
import { Axes, Dot, LabelAt, Line } from "./Marks.tsx";
import { band, cutBox, intersections, motion } from "./math.ts";
import { experiment, slider } from "./model.ts";
import { chart, clay, ink, path, series, soft, teal } from "./plot.ts";

const trig = experiment({
  question: ["Khi tăng tần số góc, số ngọn sóng trên đoạn từ 0 đến 2π thay đổi thế nào?", "What happens to the number of peaks from 0 to 2π as angular frequency increases?"],
  goal: ["Tạo ba chu kì trọn vẹn với đỉnh cao gấp đôi sóng sin gốc.", "Show three complete cycles with twice the original peak height."],
  hint: ["A điều chỉnh chiều cao. Với ω nguyên dương, ω cũng là số chu kì trên đoạn này.", "A controls height. A positive integer ω also counts the cycles in this interval."],
  controls: { a: slider("Biên độ A", "Amplitude A", 1.5, .5, 3, .5), w: slider("Tần số góc ω", "Angular frequency ω", 2, 1, 4) },
  sweep: "w",
  examples: [{ label: ["Sóng gốc", "Original sine"], values: { a: 1, w: 1 } }, { label: ["Bốn chu kì", "Four cycles"], values: { a: 1, w: 4 } }],
  frame: ({ get, t, f }) => {
    const a = get("a"), w = get("w"), pi = Math.PI;
    const period = 2 * pi / w;
    const g = chart(0, 2 * pi, -3.5, 3.5);
    return {
      art: <Axes g={g} xs={[0, [pi / 2, "π/2"], [pi, "π"], [3 * pi / 2, "3π/2"], [2 * pi, "2π"]]} ys={[-3, -1, 0, 1, 3]}>
        <rect x={g.left} width={period * g.sx} y={g.top} height={g.bottom - g.top} fill={teal} opacity=".09"/>
        <path d={g.curve(Math.sin)} stroke={clay} strokeDasharray="6 5" strokeWidth="2.3" fill="none"/>
        <path d={g.curve(x => a * Math.sin(w * x), 0, pi * 2, 320)} stroke={teal} strokeWidth="3" fill="none"/>
        <Line from={g.at(period / 4, 0)} to={g.at(period / 4, a)} color={ink} dash="4 3" width={1.6}/>
        {series(w).map(i => <Dot key={i} at={g.at((i + .25) * period, a)} />)}
      </Axes>,
      description: t(`${w} chu kì trên [0, 2π]. Đỉnh cao ${f(a)} và đáy thấp ${f(-a)}.`, `${w} cycles on [0, 2π]. Peaks at ${f(a)} and troughs at ${f(-a)}.`),
      equation: `y = ${a === 1 ? "" : f(a) + " "}sin(${w === 1 ? "" : w}x)`,
      metrics: [[t("Biên độ", "Amplitude"), f(a)], [t("Chu kì (rad)", "Period (rad)"), ["", "2π", "π", "2π/3", "π/2"][w]!], [t("Số đỉnh", "Peaks"), String(w)]],
      insight: t("Nền tô đánh dấu chu kì đầu tiên, rộng 2π/ω radian. So với nét đứt y = sin x, tăng A chỉ kéo giãn theo chiều dọc.", "Shading marks the first period, 2π/ω radians wide. Compared with the dashed y = sin x, increasing A stretches only the height."),
      reached: a === 2 && w === 3,
    };
  },
});

const limit = experiment({
  question: ["Bắt đầu từ chỉ số nào thì mọi số hạng tiếp theo đều cách 1 ít hơn ε?", "What is the first index from which all terms stay strictly within ε of 1?"],
  goal: ["Với ε = 0,1, tìm N nhỏ nhất để mọi n ≥ N đều thỏa điều kiện.", "At ε = 0.1, find the smallest N that works for all n ≥ N."],
  hint: ["Khi n = 10, sai số đúng bằng 0,1. Đề yêu cầu nhỏ hơn, nên hãy thử số nguyên kế tiếp.", "At n = 10 the error equals 0.1. The inequality is strict, so try the next integer."],
  controls: { percent: slider("Bán kính ε (% của 1)", "Radius ε (% of 1)", 20, 5, 50, 5, "%"), n: slider("Chỉ số N", "Start index N", 5, 1, 24) },
  sweep: "n",
  examples: [{ label: ["Trên biên", "On the boundary"], values: { percent: 10, n: 10 } }, { label: ["Dải hẹp", "Narrow band"], values: { percent: 5, n: 16 } }],
  frame: ({ get, t, f }) => {
    const n = get("n"), percent = get("percent"), e = percent / 100;
    const { first, inside } = band(percent, n);
    const g = chart(0, 25, -.08, 1.6);
    const u = (i: number) => 1 + (-1) ** i / i;
    return {
      art: <Axes g={g} xs={[1, 5, 10, 15, 20, 24]} ys={[0, 1, [1.5, f(1.5)]]} xLabel="n" yLabel="uₙ">
        <rect x={g.left} width={g.right - g.left} y={g.y(1 + e)} height={2 * g.sy * e} fill={teal} opacity=".13"/>
        {[1 - e, 1 + e].map(h => <Line key={h} from={g.at(0, h)} to={g.at(25, h)} width={1.6} dash="5 3"/>)}
        <Line from={g.at(n, 0)} to={g.at(n, 1.6)} color={ink} width={1.3} dash="3 4"/>
        {series(24).map(i => {
          const j = i + 1, [x, y] = g.at(j, u(j));
          return band(percent, j).inside ? <Dot key={j} at={[x, y]} r={4.2}/> :
            <path key={j} d={`M${x - 4} ${y - 4}l8 8m0 -8l-8 8`} stroke={clay} strokeWidth="2.5"/>;
        })}
        <circle cx={g.x(n)} cy={g.y(u(n))} r="8" stroke={ink} strokeWidth="1.9" fill="none"/>
      </Axes>,
      description: t(`Các dấu chéo nằm ngoài dải mở quanh 1. Từ n = ${first} trở đi mọi điểm đều ở trong.`, `Crosses mark terms outside the open band around 1. All terms from n = ${first} onwards lie inside.`),
      equation: `uₙ = 1 + (−1)ⁿ/n     ·     |uₙ − 1| = 1/n`,
      metrics: [["ε", f(e)], [t("Sai số tại N", "Error at N"), n === 1 ? "1" : `1/${n}`], [t("Mọi n ≥ N", "All n ≥ N"), inside ? t("Đạt", "Yes") : t("Chưa đạt", "No")]],
      insight: t(`Sai số 1/n giảm khi n tăng. Vì thế chỉ cần 1/N < ${f(e)}. N nhỏ nhất là ${first}. Dấu chéo kể cả điểm trên biên đều bị loại.`, `The error 1/n decreases with n, so 1/N < ${f(e)} suffices. The smallest N is ${first}. Crosses, including boundary points, are excluded.`),
      reached: percent === 10 && n === first,
    };
  },
});

const derivative = experiment({
  question: ["Cắt bốn góc bằng nhau của tờ giấy vuông rồi gấp thành hộp không nắp. Cắt bao nhiêu để hộp chứa được nhiều nhất?", "Cut four equal squares from the corners of a square sheet and fold an open box. Which cut gives the most volume?"],
  goal: ["Dùng tờ giấy cạnh 24 cm và tìm kích thước cắt tối ưu.", "Choose a 24 cm sheet and find the cut that maximises volume."],
  hint: ["Xét V′(x) = (L − 2x)(L − 6x). So sánh giá trị tại điểm dừng và hai đầu mút.", "Use V′(x) = (L − 2x)(L − 6x). Compare the critical point with both endpoints."],
  controls: {
    side: slider("Cạnh giấy L", "Sheet side L", 18, 12, 24, 6, " cm"),
    x: { ...slider("Cạnh cắt x", "Cut size x", 1.5, 0, 12, .5, " cm"), atMost: v => v.side! / 2 },
  },
  sweep: "x",
  examples: [{ label: ["Chưa cắt", "Uncut"], values: { x: 0 } }, { label: ["Mất đáy", "No base"], values: { side: 12, x: 6 } }],
  frame: ({ get, t, f }) => {
    const side = get("side"), x = get("x");
    const { base, volume, derivative: slope, best } = cutBox(side, x);
    const pad = x * 154 / side, inner = 154 - 2 * pad;
    const max = cutBox(side, best).volume;
    const u = (v: number) => 226 + v / (side / 2) * 152;
    const h = (v: number) => 202 - v / max * 152;
    return {
      art: <>
        <g transform="translate(19,43)">
          <rect width="154" height="154" fill={teal} opacity=".12"/>
          <rect width="154" height="154" fill="none" stroke={soft} strokeWidth="1.6"/>
          {[0, 154 - pad].map((left, i) => [0, 154 - pad].map((top, j) =>
            <rect key={i * 2 + j} x={left} y={top} width={pad} height={pad} fill={clay} fillOpacity=".27" stroke={clay} strokeWidth="1.6"/>))}
          <rect x={pad} y={pad} width={inner} height={inner} stroke={teal} strokeWidth="2" strokeDasharray="5 3" fill={teal} fillOpacity=".18"/>
          {inner > 44 && <LabelAt at={[77, 77]} size={15} color={teal}>{f(base)} cm</LabelAt>}
        </g>
        <LabelAt at={[96, 23]}>L = {side} cm</LabelAt>
        <LabelAt at={[96, 221]} color={clay}>x = {f(x)} cm</LabelAt>
        <path d="M226 32V202H387" stroke={soft} strokeWidth="1.6" fill="none"/>
        <LabelAt at={[221, 19]} size={14}>V</LabelAt><LabelAt at={[389, 189]} size={14}>x</LabelAt>
        <Line from={[226, 50]} to={[u(best), 50]} dash="4 4" width={1.4} color={clay}/>
        <LabelAt at={[219, 50]} size={13} anchor="end" color={clay}>{max}</LabelAt>
        <path d={path(series(121).map(i => {
          const c = i * side / 240;
          return [u(c), h(cutBox(side, c).volume)];
        }))} fill="none" stroke={teal} strokeWidth="3"/>
        <Line from={[u(x), 202]} to={[u(x), h(volume)]} width={1.8} dash="4 3" color={clay}/>
        <Dot at={[u(x), h(volume)]} r={6} color={clay}/>
        <LabelAt at={[226, 221]} size={14}>0</LabelAt><LabelAt at={[378, 221]} size={14}>{side / 2}</LabelAt>
      </>,
      description: t(`Đáy vuông cạnh ${f(base)} cm, cao ${f(x)} cm. Thể tích ${f(volume)} cm³.`, `Base side ${f(base)} cm and height ${f(x)} cm. Volume ${f(volume)} cm³.`),
      equation: `V(x) = x(${side} − 2x)²,   0 ≤ x ≤ ${side / 2}`,
      metrics: [[t("Cạnh đáy", "Base side"), `${f(base)} cm`], [t("Thể tích", "Volume"), `${f(volume)} cm³`], ["V′(x)", `${f(slope)} cm²`]],
      insight: volume === 0 ? t("Đây là trường hợp biên. Chiều cao hoặc cạnh đáy bằng 0 nên không tạo được hộp chứa đồ.", "At this endpoint the height or base is zero. The sheet cannot form a usable box.")
        : t(`V′ dương trước x = ${best}, âm sau đó trong khoảng (0, ${side / 2}). Cả hai đầu mút cho V = 0. Cắt ${best} cm cho thể tích lớn nhất ${max} cm³.`, `V′ is positive before x = ${best} and negative after it inside (0, ${side / 2}). Both endpoints give zero. A ${best} cm cut maximises volume at ${max} cm³.`),
      reached: side === 24 && x === best,
    };
  },
});

const survey = experiment({
  question: ["Dịch đường thẳng y = k qua hai cực trị của đồ thị. Phương trình có bao nhiêu nghiệm thực phân biệt?", "Move y = k past the turning points. How many distinct real roots are there?"],
  goal: ["Chọn k dương để phương trình có đúng hai nghiệm thực phân biệt.", "Choose a positive k with exactly two distinct real roots."],
  hint: ["Cho đường ngang chạm điểm cực đại và cắt đồ thị ở một nơi nữa.", "Touch the local maximum and cross the curve at one other point."],
  controls: { k: slider("Mức ngang k", "Horizontal level k", .5, -4, 4, .25) },
  sweep: "k",
  examples: [{ label: ["Qua gốc", "Through zero"], values: { k: 0 } }, { label: ["Chạm cực tiểu", "Touch minimum"], values: { k: -2 } }],
  frame: ({ get, f, t, approx }) => {
    const k = get("k"), roots = intersections(k);
    const g = chart(-2.8, 2.8, -4.7, 4.7);
    return {
      art: <Axes g={g} xs={[-2, -1, 0, 1, 2]} ys={[-4, -2, 0, 2, 4]}>
        <path d={g.curve(cubic)} fill="none" stroke={teal} strokeWidth="3"/>
        <Line from={g.at(-2.8, k)} to={g.at(2.8, k)} color={clay}/>
        {[-1, 1].map(s => <Dot key={s} at={g.at(s, -2 * s)} r={4}/>)}
        {roots.map(x => <Dot key={x} at={g.at(x, k)} color={clay} r={6}/>)}
      </Axes>,
      handles: [{ at: g.at(2.56, k), alt: true, move: (_, py) => ({ k: g.point(0, py)[1] }) }],
      description: t(`Có ${roots.length} giao điểm với đường y = ${f(k)}.`, `There are ${roots.length} intersections with y = ${f(k)}.`),
      equation: `x³ − 3x = ${f(k)}`,
      metrics: [[t("Số nghiệm", "Root count"), String(roots.length)], [t("Hoành độ giao điểm", "Root values"), roots.map(v => approx(v, 3)).join(" ; ")]],
      insight: Math.abs(k) === 2 ? t("Tiếp điểm là một nghiệm kép, chỉ tính một lần khi đếm nghiệm phân biệt. Giao điểm còn lại là nghiệm đơn.", "The tangency is a double root counted once among distinct roots. The other intersection is a simple root.")
        : t("Đạo hàm 3x² − 3 đổi dấu tại −1 và 1. Hai mức cực trị là 2 và −2. Giữa hai mức có ba nghiệm, ngoài hai mức chỉ có một.", "The derivative 3x² − 3 changes sign at −1 and 1. Between the critical heights −2 and 2 there are three roots, and outside there is one."),
      reached: k === 2,
    };
  },
});

const integral = experiment({
  question: ["Một vật chuyển động thẳng có vận tốc đổi dấu. Khi nào vật đã đi xa mà lại trở về chỗ cũ?", "A moving object reverses direction on a line. When is it back at its starting point?"],
  goal: ["Đưa vật trở lại điểm đầu sau khi đã đi được 4 m.", "Return to the start after travelling 4 m."],
  hint: ["Để hai tam giác có diện tích bằng nhau, thử T = 2c. Sau đó đổi c để tổng diện tích bằng 4.", "For equal triangle areas, try T = 2c. Then adjust c so the areas add to 4."],
  controls: { turn: slider("Thời điểm đổi chiều c", "Turnaround time c", 2, 1, 3, .5, " s"), time: slider("Thời gian T", "Time T", 3, 0, 6, .25, " s") },
  sweep: "time",
  examples: [{ label: ["Vừa dừng", "Just stopped"], values: { turn: 2, time: 2 } }, { label: ["Quay về", "Round trip"], values: { turn: 3, time: 6 } }],
  frame: ({ get, t, f }) => {
    const c = get("turn"), end = get("time");
    const { negative, positive, displacement, distance } = motion(end, c);
    const g = chart(0, 6.25, -3.5, 5.5);
    const left = Math.min(c, end);
    return {
      art: <Axes g={g} xs={[0, 1, 2, 3, 4, 5, 6]} ys={[-3, -1, 0, 2, 4]} xLabel="t" yLabel="v">
        <path d={path([g.at(0, 0), g.at(0, -c), g.at(left, left - c), g.at(left, 0)], true)} fill={clay} fillOpacity=".24" stroke={clay} strokeWidth="1.6"/>
        {end > c && <path d={path([g.at(c, 0), g.at(end, end - c), g.at(end, 0)], true)} fill={teal} fillOpacity=".24" stroke={teal} strokeWidth="1.6"/>}
        <Line from={g.at(0, -c)} to={g.at(6, 6 - c)} color={ink} width={2.4}/>
        <Line from={g.at(end, 0)} to={g.at(end, end - c)} color={soft} dash="4 3"/>
        {left > .9 && c >= 1.5 && <LabelAt at={g.at(.3 * left, -.33 * c)} color={clay} size={18}>−</LabelAt>}
        {end > c + 1.5 && <LabelAt at={g.at(c + .69 * (end - c), .3 * (end - c))} color={teal} size={17}>+</LabelAt>}
      </Axes>,
      handles: [{ at: g.at(end, end - c), move: px => ({ time: g.point(px, 0)[0] }) }],
      description: t(`Trục ngang là giây, trục dọc là m/s. Đi lùi ${f(negative, 5)} m và đi tới ${f(positive, 5)} m.`, `Time in seconds, velocity in m/s. Backward ${f(negative, 5)} m and forward ${f(positive, 5)} m.`),
      equation: `v(t) = t − ${f(c)}  (m/s),   0 ≤ t ≤ ${f(end)} s`,
      metrics: [[t("Độ dời ∫v dt", "Displacement ∫v dt"), `${f(displacement, 5)} m`], [t("Quãng đường ∫|v| dt", "Distance ∫|v| dt"), `${f(distance, 5)} m`]],
      insight: t(`Phần dưới trục t ứng với ${f(negative, 5)} m đi lùi, phần trên ứng với ${f(positive, 5)} m đi tới. Lấy phần đi tới trừ phần đi lùi để tính độ dời, cộng cả hai để tính quãng đường.`, `The region below the t-axis represents ${f(negative, 5)} m backward, the one above it ${f(positive, 5)} m forward. Subtract backward from forward for displacement. Add both for distance.`),
      reached: displacement === 0 && distance === 4,
    };
  },
});

export const analysis = { trig, limit, derivative, survey, integral };
