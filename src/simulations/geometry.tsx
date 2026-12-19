import { Arrow, Axes, Dot, LabelAt, Line } from "./Marks.tsx";
import { circleCuts, projection } from "./math.ts";
import { experiment, slider } from "./model.ts";
import { chart, clay, ink, path, polar, rad, series, soft, teal } from "./plot.ts";

const vector = experiment({
  question: ["Kéo đầu vectơ u. Hình chiếu của u lên một trục có hướng đổi dấu khi nào?", "Drag the tip of u. When does the signed projection onto an oriented axis change sign?"],
  goal: ["Tìm một vectơ u khác 0 vuông góc với hướng đã chọn.", "Find a non-zero vector u perpendicular to the chosen direction."],
  hint: ["Chọn góc 90° để trục chiếu thẳng đứng. Vectơ nào chỉ đi ngang?", "Use 90° to make the axis vertical. Which vectors point horizontally?"],
  controls: {
    x: slider("Tọa độ x của u", "x-coordinate of u", 3, -3, 3, .5),
    y: slider("Tọa độ y của u", "y-coordinate of u", 1, -3, 3, .5),
    angle: slider("Góc của trục với Ox", "Axis angle from Ox", 45, 0, 180, 5, "°"),
  },
  sweep: "angle",
  examples: [{ label: ["Chiếu lên Ox", "Onto Ox"], values: { angle: 0 } }, { label: ["Ngược chiều", "Opposite"], values: { angle: 45, x: -2, y: -2 } }],
  frame: ({ t, get, f, approx }) => {
    const x = get("x"), y = get("y"), angle = get("angle"), theta = angle * rad;
    const { dot, foot, zero } = projection(x, y, theta);
    const g = chart(-7, 7, -4.25, 4.25, true);
    const along = (v: number) => g.at(v * Math.cos(theta), v * Math.sin(theta));
    const atRightAngles = Math.abs(dot) < 1e-10 && !zero;
    return {
      art: <Axes g={g} xs={[-6, -3, 0, 3, 6]} ys={[-3, 0, 3]}>
        <Line from={along(-10)} to={along(10)} color={soft} width={1.5} dash="6 4"/>
        <Arrow from={along(3.4)} to={along(4.03)} color={soft}/>
        <Line from={g.at(x, y)} to={g.at(...foot)} color={clay} dash="4 4" width={2}/>
        <Arrow from={g.at(0, 0)} to={g.at(x, y)} />
        <Line from={g.at(0, 0)} to={g.at(...foot)} color={clay} width={3.2}/>
        <Dot at={g.at(...foot)} r={5} color={clay}/>
      </Axes>,
      handles: [{ at: g.at(x, y), move: (px, py) => {
        const [u, v] = g.point(px, py);
        return { x: u, y: v };
      } }],
      description: t(`Vectơ u = (${f(x)}; ${f(y)}). Chân chiếu trên trục góc ${angle}° có tọa độ x ${approx(foot[0])}, y ${approx(foot[1])}.`, `Vector u = (${f(x)}, ${f(y)}). Its foot on the ${angle}° axis has coordinates x ${approx(foot[0])}, y ${approx(foot[1])}.`),
      equation: "u · e = x cos θ + y sin θ",
      metrics: [[t("Hình chiếu có dấu", "Signed projection"), approx(dot, 3)], [t("Độ dài hình chiếu", "Projected length"), approx(Math.abs(dot), 3)]],
      insight: zero ? t("Vectơ 0 có hình chiếu bằng 0 trên mọi trục. Góc giữa vectơ 0 và e không xác định.", "The zero vector projects to zero on every axis. Its angle with e is undefined.")
        : atRightAngles ? t("Chân chiếu trùng gốc O. Vì u khác 0 và e là vectơ đơn vị nên u · e = 0 cho biết hai vectơ vuông góc.", "The foot is the origin. Since u is non-zero and e is a unit vector, u · e = 0 means they are perpendicular.")
          : t("Mũi tên xám chỉ chiều của vectơ đơn vị e. Chấm đỏ là chân chiếu. Nếu nó nằm ngược chiều e tính từ O, tích vô hướng âm.", "The grey arrow shows the unit direction e. The red point is the foot. Its signed projection is negative on the opposite side of the origin."),
      reached: atRightAngles,
    };
  },
});

const analytic = experiment({
  question: ["Di chuyển đường thẳng y = d qua đường tròn tâm O. Khi nào dây cung co về một điểm?", "Slide the line y = d across a circle centred at O. When does the chord shrink to one point?"],
  goal: ["Tạo tiếp tuyến nằm dưới tâm đường tròn.", "Make a tangent below the centre of the circle."],
  hint: ["Khoảng cách từ tâm đến đường thẳng bằng |d|. Hãy cho nó bằng bán kính và chọn d âm.", "Set the distance |d| equal to the radius and use a negative d."],
  controls: { radius: slider("Bán kính r", "Radius r", 3, 1, 4, .5), d: slider("Tung độ d", "Height d", 1, -5, 5, .25) },
  sweep: "d",
  examples: [{ label: ["Đường kính", "Diameter"], values: { d: 0 } }, { label: ["Ở ngoài", "Outside"], values: { d: 4, radius: 2 } }],
  frame: ({ t, get, f, approx }) => {
    const r = get("radius"), d = get("d");
    const { count, half } = circleCuts(r, d);
    const g = chart(-8, 8, -5.5, 5.5, true);
    return {
      art: <Axes g={g} xs={[-4, -2, 0, 2, 4]} ys={[-4, -2, 0, 2, 4]}>
        <circle cx={g.x(0)} cy={g.y(0)} r={g.sx * r} stroke={teal} strokeWidth="2.8" fill={teal} fillOpacity=".055"/>
        <Line from={g.at(0, 0)} to={g.at(0, d)} color={ink} width={2.3} dash="4 3"/>
        <Line from={g.at(-8, d)} to={g.at(8, d)} color={clay} width={1.8}/>
        <Dot at={g.at(0, 0)} r={3.6} color={ink}/>
        {half !== null && <>
          <Line from={g.at(0, 0)} to={g.at(half, d)} color={soft} dash="4 3" width={2.2}/>
          <Line from={g.at(-half, d)} to={g.at(half, d)} color={clay} width={4}/>
          <Dot at={g.at(half, d)} r={5.5} color={clay}/>
          {half > 0 && <Dot at={g.at(-half, d)} r={5.5} color={clay}/>}
        </>}
      </Axes>,
      handles: [{ at: g.at(6.7, d), alt: true, move: (_, py) => ({ d: g.point(0, py)[1] }) }],
      description: t(`Đường tròn bán kính ${f(r)} và đường y = ${f(d)} có ${count} điểm chung.`, `The circle of radius ${f(r)} and y = ${f(d)} share ${count} point(s).`),
      equation: `x² + y² = ${f(r ** 2)},   y = ${f(d)}   ⇒   x² = ${f(r ** 2 - d ** 2, 4)}`,
      metrics: [["|d|", f(Math.abs(d))], [t("Giao điểm", "Intersections"), String(count)], [t("Độ dài dây", "Chord length"), half === null ? "—" : approx(2 * half, 3)]],
      insight: count === 0 ? t("Vì |d| > r nên x² phải âm, vô nghiệm trong ℝ. Không có dây cung.", "When |d| > r, x² would be negative. There is no real intersection or chord.")
        : count === 1 ? t("Khi |d| = r, x = 0 là nghiệm duy nhất. Đường thẳng vuông góc với bán kính tại tiếp điểm. Độ dài dây tiến về 0.", "At |d| = r, x = 0 is the only root. The line is perpendicular to the radius at contact. Chord length tends to zero.")
          : t("Khi |d| < r, hai nghiệm đối nhau. Dây dài 2√(r² − d²) và dài nhất khi qua tâm.", "For |d| < r the roots are opposites. The chord has length 2√(r² − d²) and is longest through the centre."),
      reached: d === -r,
    };
  },
});

const triangle = experiment({
  question: ["Giữ nguyên A và B, rồi trượt C trên cung đối diện. Góc ACB có đổi không?", "Fix A and B, then slide C along the opposite arc. Does angle ACB change?"],
  goal: ["Tạo tam giác vuông tại C với C nằm lệch sang phải.", "Make a right angle at C while C is to the right of the centre."],
  hint: ["Khi AB là đường kính, góc ở tâm chắn nửa đường tròn. Đặt vị trí C lớn hơn 0°.", "A diameter spans a semicircle. Use a positive position for C."],
  controls: { angle: slider("Góc ở tâm AOB", "Central angle AOB", 110, 40, 180, 10, "°"), position: slider("Vị trí C từ đáy", "Position of C from bottom", -25, -55, 55, 5, "°") },
  sweep: "position",
  examples: [{ label: ["Tam giác cân", "Isosceles"], values: { position: 0 } }, { label: ["AB là đường kính", "AB is a diameter"], values: { angle: 180, position: 0 } }],
  frame: ({ get, t }) => {
    const theta = get("angle"), position = get("position");
    const circle = (angle: number, r = 97) => polar(200, 124, r, angle * rad);
    const a = 90 + theta / 2, b = 90 - theta / 2, c = -90 + position;
    const A = circle(a), B = circle(b), C = circle(c);
    const fromC = (angle: number) => polar(...C, 22, angle * rad);
    const start = (b + c) / 2 + 90;
    return {
      art: <>
        <circle cx="200" cy="124" r="97" stroke={soft} strokeWidth="1.7" fill="none"/>
        <path d={path(series(61).map(i => circle(b + theta * i / 60)))} fill="none" stroke={teal} strokeWidth="5"/>
        <path d={path([A, [200, 124], B])} fill="none" stroke={teal} strokeWidth="2" strokeDasharray="5 4"/>
        <path d={path([[200, 124], ...series(51).map(i => circle(b + theta * i / 50, 28))], true)} fill={teal} fillOpacity=".18" stroke={teal} strokeWidth="1.8"/>
        <path d={path([A, C, B, A])} fill="none" stroke={ink} strokeWidth="2"/>
        <path d={path([C, ...series(41).map(i => fromC(start + theta / 2 * i / 40))], true)} fill={clay} fillOpacity=".23" stroke={clay} strokeWidth="2"/>
        <Dot at={A}/><Dot at={B}/><Dot at={[200, 124]} color={ink} r={3.5}/>
        <LabelAt at={circle(a, 114)}>A</LabelAt><LabelAt at={circle(b, 114)}>B</LabelAt>
        <LabelAt at={circle(c, 115)} color={clay}>C</LabelAt>
        <LabelAt at={[199, 141]} size={14}>O</LabelAt>
        <LabelAt at={[29, 58]} anchor="start" size={15} color={teal}>∠AOB</LabelAt>
        <LabelAt at={[29, 81]} anchor="start" size={20} color={teal}>{theta}°</LabelAt>
        <LabelAt at={[312, 176]} anchor="start" size={15} color={clay}>∠ACB</LabelAt>
        <LabelAt at={[312, 199]} anchor="start" size={20} color={clay}>{theta / 2}°</LabelAt>
      </>,
      handles: [{ at: C, alt: true, move: (px, py) => ({ position: Math.atan2(px - 200, py - 124) / rad }) }],
      description: t(`A, B, C cùng thuộc đường tròn tâm O. ∠AOB = ${theta}°, ∠ACB = ${theta / 2}°.`, `A, B and C lie on the circle centred at O. ∠AOB = ${theta}°, ∠ACB = ${theta / 2}°.`),
      equation: `∠ACB = ½ × ${theta}° = ${theta / 2}°`,
      metrics: [[t("Góc ở tâm", "Central angle"), `${theta}°`], [t("Góc nội tiếp", "Inscribed angle"), `${theta / 2}°`]],
      insight: t("Chừng nào C vẫn nằm trên cung đối diện, góc ACB luôn chắn cùng cung AB tô đậm. Theo định lí góc nội tiếp, số đo góc đó bằng nửa số đo cung bị chắn.", "As C slides on the opposite arc, angle ACB still intercepts the highlighted arc AB. The inscribed angle theorem makes its measure half that arc’s measure."),
      reached: theta === 180 && position > 0,
    };
  },
});

export const geometry = { vector, analytic, triangle };
