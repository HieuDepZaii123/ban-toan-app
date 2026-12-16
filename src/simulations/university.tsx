import { Arrow, Axes, Line } from "./Marks.tsx";
import { MatrixPlot } from "./MatrixPlot.tsx";
import { gradient, transform } from "./math.ts";
import { experiment, slider } from "./model.ts";
import { chart, clay, matrixChart, soft, teal } from "./plot.ts";

const matrix = experiment({
  question: ["Kéo hai vectơ cột của ma trận. Hình vuông đơn vị bị kéo giãn, lật hay ép phẳng?", "Drag the two matrix columns. Does the unit square stretch, flip or flatten?"],
  goal: ["Lật hướng hình và làm diện tích tăng gấp đôi.", "Reverse orientation and double the area."],
  hint: ["Tìm ma trận có định thức bằng −2. Thử đặt b = c = 0 rồi đổi a và d.", "Aim for determinant −2. Set b = c = 0 and vary a and d."],
  controls: {
    a: slider("Cột 1 · a", "Column 1 · a", 1.5, -2, 2, .5),
    c: slider("Cột 1 · c", "Column 1 · c", .5, -2, 2, .5),
    b: slider("Cột 2 · b", "Column 2 · b", -.5, -2, 2, .5),
    d: slider("Cột 2 · d", "Column 2 · d", 1, -2, 2, .5),
  },
  sweep: "a",
  examples: [{ label: ["Phép trượt", "Shear"], values: { a: 1, b: 1, c: 0, d: 1 } }, { label: ["Ép thành đoạn", "Collapse"], values: { a: 2, b: 1, c: 1, d: .5 } }],
  frame: ({ t, get, f }) => {
    const a = get("a"), b = get("b"), c = get("c"), d = get("d");
    const { determinant, area } = transform(a, b, c, d);
    const g = matrixChart(a, b, c, d);
    const direction = determinant === 0 ? t("Suy biến", "Singular") : determinant < 0 ? t("Đảo hướng", "Reversed") : t("Giữ hướng", "Preserved");
    return {
      art: <MatrixPlot g={g} a={a} b={b} c={c} d={d}/>,
      handles: [
        { at: g.at(a, c), move: (px, py) => { const [x, y] = g.point(px, py); return { a: x, c: y }; } },
        { at: g.at(b, d), alt: true, move: (px, py) => { const [x, y] = g.point(px, py); return { b: x, d: y }; } },
      ],
      description: t(`Hai vectơ cột (${f(a)}; ${f(c)}) và (${f(b)}; ${f(d)}) tạo hình có diện tích ${f(area)}. ${direction}.`, `The columns (${f(a)}, ${f(c)}) and (${f(b)}, ${f(d)}) span an area of ${f(area)}. ${direction}.`),
      equation: <span className="sim-matrix-row">
        <span>A = <span className="sim-matrix">
          <span>{f(a)}</span><span>{f(b)}</span><span>{f(c)}</span><span>{f(d)}</span>
        </span></span>
        <span>det A = ad − bc</span>
      </span>,
      metrics: [["det A", f(determinant)], [t("Diện tích", "Area"), f(area)], [t("Biến đổi", "Orientation"), direction]],
      insight: determinant === 0 ? t("Hai cột phụ thuộc tuyến tính. Hình vuông bị ép thành đoạn thẳng hoặc một điểm nên diện tích bằng 0 và ma trận không khả nghịch.", "The columns are linearly dependent. The square collapses to a segment or point, so its area is zero and the matrix is not invertible.")
        : t("Khung nét đứt là hình vuông đơn vị. Hai cột (a, c) và (b, d) tạo nên hai cạnh mới. Diện tích bằng |det A|. Dấu âm cho biết thứ tự hai hướng đã bị lật.", "The dashed outline is the unit square. The columns (a, c) and (b, d) give its new edges. Area equals |det A|. A negative sign means the orientation flips."),
      reached: determinant === -2,
    };
  },
});

const contours = experiment({
  question: ["Đặt điểm P trên bản đồ độ cao. Đi hướng nào để độ cao tăng nhanh nhất ngay tại P?", "Place P on a height map. Which direction gives the steepest local ascent?"],
  goal: ["Đặt a = 2 và tìm P sao cho gradient bằng (2, −4).", "Set a = 2 and find P with gradient (2, −4)."],
  hint: ["Giải đồng thời 2x = 2 và 2ay = −4.", "Solve 2x = 2 and 2ay = −4 together."],
  controls: { x: slider("Hoành độ x", "Coordinate x", 1, -2, 2, .25), y: slider("Tung độ y", "Coordinate y", 1, -2, 2, .25), a: slider("Hệ số a", "Coefficient a", 1.5, .5, 2, .5) },
  sweep: "y",
  examples: [{ label: ["Tại gốc", "At the origin"], values: { x: 0, y: 0 } }, { label: ["Đường tròn", "Circles"], values: { a: 1, x: -1.5, y: .5 } }],
  frame: ({ get, f, approx, t }) => {
    const x = get("x"), y = get("y"), a = get("a");
    const { z, dx, dy } = gradient(x, y, a);
    const len = Math.hypot(dx, dy), g = chart(-5.6, 5.6, -3.45, 3.45, true);
    const from = g.at(x, y), arrow = g.at(x + dx / 7, y + dy / 7);
    const level = (h: number, active: boolean) => <ellipse key={active ? "active" : h} cx={g.x(0)} cy={g.y(0)}
      rx={Math.sqrt(h) * g.sx} ry={Math.sqrt(h / a) * g.sy} stroke={teal} strokeWidth={active ? 2.8 : 1.3}
      opacity={active ? 1 : .55} fill="none"/>;
    return {
      art: <Axes g={g} xs={[-4, -2, 0, 2, 4]} ys={[-3, -2, -1, 0, 1, 2, 3]}>
        {[.5, 1, 2, 4, 6, 9, 12, 16, 20].map(h => level(h, false))}
        {len > 0 && <>
          {level(z, true)}
          <Line from={g.at(x + dy / len, y - dx / len)} to={g.at(x - dy / len, y + dx / len)} color={soft} width={2} dash="5 4"/>
          <Arrow from={from} to={arrow} color={clay}/>
        </>}
      </Axes>,
      handles: [{ at: from, move: (px, py) => {
        const [u, v] = g.point(px, py);
        return { x: u, y: v };
      } }],
      description: t(`Điểm P(${f(x)}; ${f(y)}) có độ cao ${f(z, 5)}, gradient (${f(dx)}; ${f(dy)}).`, `Point P(${f(x)}, ${f(y)}) has height ${f(z, 5)} and gradient (${f(dx)}, ${f(dy)}).`),
      equation: "f(x, y) = x² + ay²    ·    ∇f = (2x, 2ay)",
      metrics: [["f(P)", f(z, 5)], ["∇f(P)", `(${f(dx)}; ${f(dy)})`], ["‖∇f(P)‖", approx(len, 3)]],
      insight: len === 0 ? t("Tại O, gradient bằng 0 nên mọi đạo hàm theo hướng đều bằng 0. Với a > 0, đây là điểm cực tiểu toàn cục.", "At O the gradient vanishes, so every directional derivative is zero. For a > 0 this is the global minimum.")
        : t("Đường đậm nối các điểm cùng độ cao. Mũi tên đỏ biểu diễn ∇f/7 để vừa hình. Nó vuông góc với tiếp tuyến nét đứt và chỉ hướng tăng nhanh nhất tại P.", "The bold contour connects equal heights. The red arrow displays ∇f/7 to fit the plot. It is normal to the dashed tangent and points along the steepest ascent at P."),
      reached: a === 2 && dx === 2 && dy === -4,
    };
  },
});

export const university = { "linear-algebra": matrix, "calculus-advanced": contours };
