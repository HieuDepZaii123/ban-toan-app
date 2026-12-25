import type { ReactNode } from "react";
import { arrow, badge, blue, box, columns, dot, flow, gold, guide, ink, label, line, mint, pair,
  paper, path, peach, repeat, rust, sky, span, teal, tiles, type Scenes } from "./drawing.tsx";
import { plot } from "./plots.tsx";
import { cuboid } from "./solids.tsx";

type P3 = [number, number, number];
type Draw = {
  at: (v: P3) => [number, number];
  seg: (a: P3, b: P3, color?: string, width?: number, dashed?: boolean) => ReactNode;
  vec: (a: P3, b: P3, color?: string) => ReactNode;
  pt: (a: P3, text: string, dx?: number, dy?: number, color?: string) => ReactNode;
  face: (points: P3[], fill?: string) => ReactNode;
};

// Oblique axes for Oxyz scenes: y to the right, z up and x toward the reader.
function space(k: number, draw: (d: Draw) => ReactNode, origin: [number, number] = [118, 128]) {
  const [ox, oy] = origin;
  const at = ([x, y, z]: P3): [number, number] => [ox + y*k - x*k*0.55, oy - z*k + x*k*0.35];
  const d: Draw = {
    at,
    seg: (a, b, color = teal, width = 3, dashed = false) => line(...at(a), ...at(b), color, width, dashed),
    vec: (a, b, color = teal) => arrow(...at(a), ...at(b), color, 3.2),
    pt: (a, text, dx = 0, dy = -16, color = ink) => {
      const [x, y] = at(a);
      return <>{dot(x, y, 4.5, rust)}{text && label(x+dx, y+dy, text, color, 15)}</>;
    },
    face: (points, fill = mint) => <polygon points={points.map(at).map(p => p.join(" ")).join(" ")}
      fill={fill} fillOpacity={0.75} stroke={teal} strokeWidth={2}/>,
  };
  return <>{arrow(ox, oy, 340, oy, guide, 1.6)}{arrow(ox, oy, ox, 10, guide, 1.6)}
    {arrow(ox, oy, ox-62, oy+40, guide, 1.6)}
    {label(350, oy, "y", guide, 15)}{label(ox+12, 14, "z", guide, 15)}{label(ox-72, oy+34, "x", guide, 15)}
    {draw(d)}</>;
}

function formula(lines: [string, string?][], size = 20) {
  const top = 88 - (lines.length-1)*21;
  return <>{lines.map(([text, color], i) => <g key={i}>{label(180, top+42*i, text, color ?? ink, size)}</g>)}</>;
}

// Two parallel planes drawn as slabs, with a dashed gap between them.
function planes(top: string, bottom: string, gap: string) {
  return <>{path("M40 70 L116 26 L320 40 L244 84Z", sky, blue)}{path("M40 146 L116 102 L320 116 L244 160Z", mint)}
    {line(180, 55, 180, 131, rust, 2.5, true)}{label(198, 93, gap, rust)}
    {label(282, 20, top, blue, 15)}{label(100, 168, bottom, teal, 15)}</>;
}

function floor(caption: string) {
  return <>{path("M20 140 L80 112 H340 L280 140Z", mint)}{label(300, 160, caption, teal, 15)}</>;
}

function sphere(x: number, y: number, r: number, fill = sky, stroke = blue) {
  return <>{dot(x, y, r, fill, stroke)}
    <ellipse cx={x} cy={y} rx={r} ry={r*0.3} fill="none" stroke={stroke} strokeWidth={1.4} strokeDasharray="4 4"/></>;
}

function tree(left: string, right: string, a: string, b: string, c: string, d: string) {
  return <>{dot(26, 88, 6, teal)}{repeat(2, i => {
    const y = i ? 127 : 49;
    return <>{line(26, 88, 71, y, teal)}{badge(131, y, 126, i ? right : left, false, 16)}
      {arrow(200, y, 225, y, rust)}{badge(287, y, 112, i ? b : a, true, 16)}
      {label(131, y-30, i ? d : c, ink, 15)}</>;
  })}</>;
}

export const upper12: Scenes = {
  "12/toi-uu": ["Tấm bìa vuông cạnh 12 cm bị cắt bốn hình vuông nhỏ cạnh x ở bốn góc, rồi gấp thành chiếc hộp không nắp.", () => <>
    {box(30, 10, 124, 124, mint)}
    {[[30, 10], [124, 10], [30, 104], [124, 104]].map(([x, y], i) => <g key={i}>{box(x!, y!, 30, 30, peach, rust)}{label(x!+15, y!+15, "x", rust, 15)}</g>)}
    {line(60, 40, 124, 40, guide, 1.4, true)}{line(60, 104, 124, 104, guide, 1.4, true)}
    {line(60, 40, 60, 104, guide, 1.4, true)}{line(124, 40, 124, 104, guide, 1.4, true)}
    {span(30, 154, 162, "12 cm")}{arrow(176, 88, 206, 88, rust)}
    {path("M222 82 L256 62 H330 L296 82Z", "#80cbb7")}{path("M222 82 H296 V136 H222Z", mint)}{path("M296 82 L330 62 V116 L296 136Z", sky)}
    {label(276, 156, "V lớn nhất ?", rust, 16)}</>],
  "12/tham-so-dd": ["Đồ thị doanh thu bậc ba luôn đi lên. Tham số m quyết định đạo hàm có đổi dấu hay không.", () =>
    plot({x: [-0.5, 2.5], y: [-3, 5], f: x => x**3 - 3*x*x + 3*x, axes: ["x", "R"], notes: ["x³ − 3x² + mx", "R′ ≥ 0", "m nhỏ nhất ?"]})],
  "12/boi-cuc-tri": ["Trục thời gian với ba nghiệm của đạo hàm tại 1, 3 và 5, mỗi nghiệm ghi số lần lặp của thừa số.", () => <>
    {arrow(20, 96, 340, 96, ink)}{label(350, 96, "t", ink, 16)}
    {[[1, "bội 2"], [3, "bội 1"], [5, "bội 3"]].map(([t, m], i) => <g key={i}>
      {dot(50+(t as number)*44, 96, 6, rust)}{label(50+(t as number)*44, 120, t as number)}
      {badge(50+(t as number)*44, 52, 76, m as string, i !== 0, 16)}</g>)}
    {label(180, 154, "T′ = (t − 1)²(t − 3)(t − 5)³", teal, 16)}</>],
  "12/vdc-gtln-tham-so": ["Đường độ cao bậc ba trên đoạn từ 0 đến 2 giây, đánh dấu hai đầu mút và điểm t bằng 1.", () =>
    plot({x: [0, 2.2], y: [0, 10], f: t => t**3 - 3*t + 6, axes: ["t", "h"], marks: [[1, "1"], [2, "2"]], notes: ["t³ − 3t + m", "Min = 4", "m = ?"]})],
  "12/nhan-dang-do-thi": ["Đồ thị bậc ba cắt trục tung tại tung độ 4, có một cực đại và một cực tiểu.", () =>
    plot({x: [-2.3, 2.3], y: [-2, 10], f: x => x**3 - 3*x + 4, marks: [[1, "1"]], notes: ["x³ − 3x + c", "Cắt Oy tại 4", "y cực tiểu ?"]})],
  "12/tuong-giao": ["Đường cong bậc ba của đường ray và đường thẳng ngang y bằng 1.", () =>
    plot({x: [-2.1, 2.1], y: [-3, 3], f: x => x**3 - 3*x, second: () => 1, notes: ["y = x³ − 3x", "y = 1", "Số giao điểm ?"]})],
  "12/tham-so-cuc-tri": ["Đồ thị bậc ba có tham số m, cần đủ hai điểm cực trị.", () =>
    plot({x: [-0.3, 2.3], y: [-1.2, 1.2], f: x => x**3 - 3*x*x + 2*x, notes: ["x³ − 3x² + mx", "Hai cực trị", "m nguyên lớn nhất ?"]})],
  "12/tiep-tuyen-hs": ["Cung đường parabol và tiếp tuyến tại điểm có hoành độ 4.", () =>
    plot({x: [0, 6], y: [-1, 12], f: x => 0.5*x*x - x, tangent: [4, 3, 2.6, 5.4], marks: [[4, "4"]], notes: ["0,5x² − x", "Hệ số góc ?"]})],
  "12/giao-do-thi-duong-thang": ["Parabol quỹ đạo và đường dây thẳng cắt nhau tại hai điểm.", () =>
    plot({x: [-2, 3], y: [0, 10], f: x => x*x + 1, second: x => x + 3, notes: ["y = x² + 1", "y = x + 3", "Tổng hoành độ ?"]})],
  "12/tuong-giao-tham-so": ["Đồ thị bậc ba và thanh chắn ngang y bằng m có thể trượt lên xuống.", () =>
    plot({x: [-2.1, 2.1], y: [-3, 3], f: x => x**3 - 3*x, asymptote: 0.6, notes: ["y = x³ − 3x", "y = m", "Số m nguyên ?"]})],
  "12/tiep-xuc-hai-do-thi": ["Cung parabol và thước thẳng có hệ số góc 2 đang được dịch xuống tới khi chạm cung.", () =>
    plot({x: [-1, 3], y: [0, 10], f: x => x*x + 1, second: x => 2*x + 3, notes: ["y = x² + 1", "y = 2x + m", "Chạm khi m = ?"]})],
  "12/quy-tac-vecto-kg": ["Ba lực 4 N, 3 N và 12 N dọc ba cạnh của một hình hộp, đường chéo là hợp lực.", () => cuboid(4, 3, 12, "N", "diagonal")],
  "12/phan-tich-vecto": ["Căn phòng hình hộp, đường đi chéo từ góc sàn A tới góc trần đối diện C′.", () => <>
    {cuboid(5, 4, 3, "m", "diagonal")}{label(52, 150, "A", rust, 16)}{label(288, 22, "C′", rust, 16)}</>],
  "12/tich-vo-huong-hinh": ["Thùng hàng bị kéo bằng lực 10 N chếch 60° so với hướng đi, thùng dịch chuyển 5 m.", () => <>
    {line(20, 132, 340, 132, ink, 2)}{box(40, 92, 52, 40, gold, rust, 4)}
    {arrow(92, 112, 162, 34, rust, 3.5)}{label(176, 30, "10 N", rust)}
    {arrow(92, 112, 300, 112, teal, 3)}{label(254, 96, "5 m", teal)}
    {path("M128 112 A36 36 0 0 0 116 86", "none", ink, 2)}{label(142, 96, "60°", ink, 15)}
    {label(180, 158, "Công = ?", ink, 17)}</>],
  "12/dong-phang-3-vecto": ["Ba thanh giằng xuất phát từ một điểm, hướng (1; 0; 2), (0; 1; 1) và (2; 3; m).", () => space(40, d => <>
    {d.vec([0, 0, 0], [1, 0, 2], teal)}{d.vec([0, 0, 0], [0, 1, 1], blue)}{d.vec([0, 0, 0], [2, 3, 1.2], rust)}
    {d.pt([1, 0, 2], "(1; 0; 2)", -40, -4, teal)}{d.pt([0, 1, 1], "(0; 1; 1)", 0, -18, blue)}{d.pt([2, 3, 1.2], "(2; 3; m)", 46, 0, rust)}
    {label(282, 160, "Đồng phẳng khi m = ?", ink, 15)}</>)],
  "12/chung-minh-vecto-kg": ["Ống thẳng nối A ở gốc tới B(3; 6; 9), van M chia ống theo tỉ số 2 phần 1 tính từ A.", () => space(11, d => <>
    {d.seg([0, 0, 0], [3, 6, 9], teal, 4)}{d.pt([0, 0, 0], "A", -12, 8)}{d.pt([3, 6, 9], "B(3; 6; 9)", 46, 4)}
    {d.pt([2, 4, 6], "M ?", 26, 6, rust)}{label(290, 150, "MA = −2 MB", ink, 15)}</>)],
  "12/tinh-goc-do-dai-vecto": ["Căn phòng lập phương cạnh 3 m với dây căng từ góc sàn tới góc trần đối diện.", () => cuboid(3, 3, 3, "m", "diagonal")],
  "12/toa-do-hoa-hinh": ["Góc tủ có ba cạnh vuông góc từng đôi dài 3 dm, 4 dm và 5 dm, nối ba đầu mút thành một khối.", () => space(19, d => <>
    {d.face([[3, 0, 0], [0, 4, 0], [0, 0, 5]])}{d.seg([0, 0, 0], [3, 0, 0], rust)}{d.seg([0, 0, 0], [0, 4, 0], rust)}{d.seg([0, 0, 0], [0, 0, 5], rust)}
    {d.pt([3, 0, 0], "3 dm", -26, 4)}{d.pt([0, 4, 0], "4 dm", 4, 18)}{d.pt([0, 0, 5], "5 dm", 30, 0)}
    {label(290, 60, "V = ?", rust, 18)}</>)],
  "12/doi-bien-tp": ["Miền dưới đường lưu lượng 2t(t² + 1)³ trong phút đầu tiên được tô màu.", () =>
    plot({x: [0, 1.1], y: [0, 22], f: t => 2*t*(t*t + 1)**3, axes: ["t", "Q"], fill: [0, 1], marks: [[1, "1"]], notes: ["2t(t² + 1)³", "u = t² + 1"]})],
  "12/tung-phan-bai": ["Miền dưới đường tốc độ tiết thuốc t nhân e mũ t trong giờ đầu được tô màu.", () =>
    plot({x: [0, 1.2], y: [0, 4.2], f: t => t*Math.exp(t), axes: ["t", "q"], fill: [0, 1], marks: [[1, "1"]], notes: ["t·eᵗ", "Lượng = ?"]})],
  "12/van-toc-qd": ["Đường vận tốc giảm đều khi ô tô phanh, miền dưới đường tới lúc dừng được tô màu.", () =>
    plot({x: [0, 4.6], y: [-3, 22], f: t => 20 - 5*t, axes: ["t", "v"], fill: [0, 4], notes: ["v = 20 − 5t", "Quãng đường ?"]})],
  "12/tp-tuyet-doi": ["Đường vận tốc t − 2 đi xuống dưới trục rồi lên trên, từ 0 tới 5 giây.", () =>
    plot({x: [0, 5.2], y: [-2.5, 3.5], f: t => t - 2, axes: ["t", "v"], fill: [0, 5], marks: [[5, "5"]], notes: ["v = t − 2", "Tổng quãng ?"]})],
  "12/tp-chan-le": ["Đồ thị tín hiệu t² + t⁵ quanh gốc tọa độ, đoạn đo đối xứng từ −3 đến 3.", () =>
    plot({x: [-1.5, 1.5], y: [-6, 10], f: t => t*t + t**5, second: t => t*t, axes: ["t", "f"], notes: ["t² + t⁵", "t²", "[−3; 3]"]})],
  "12/dt-hai-do-thi": ["Mặt hồ được tô giữa con đường thẳng ở trên và bờ cong parabol ở dưới.", () =>
    plot({x: [-1.5, 2.5], y: [0, 6.4], f: x => x + 2, second: x => x*x, fill: [-1, 2], notes: ["y = x + 2", "y = x²", "Diện tích ?"]})],
  "12/tp-huu-ti": ["Đường lưu lượng xả giảm dần 4 chia (t + 1)², miền 3 phút đầu được tô màu.", () =>
    plot({x: [0, 3.6], y: [0, 4.4], f: t => 4/(t + 1)**2, axes: ["t", "Q"], fill: [0, 3], marks: [[3, "3"]], notes: ["4/(t + 1)²", "Lượng = ?"]})],
  "12/vdc-tp-tham-so": ["Đường lưu lượng bơm 3t² tăng dần, cần tìm thời điểm a để lượng nước đủ 27 lít.", () =>
    plot({x: [0, 3.6], y: [0, 38], f: t => 3*t*t, axes: ["t", "Q"], notes: ["3t²", "Đủ 27 lít", "a = ?"]})],
  "12/ung-dung-tp-12": ["Mặt cổng hình parabol, chân cổng rộng 6 m và đỉnh cao 3 m.", () =>
    plot({x: [-3.3, 3.3], y: [0, 3.6], f: x => 3 - x*x/3, fill: [-3, 3], notes: ["Rộng 6 m", "Cao 3 m", "Diện tích ?"]})],
  "12/tinh-tich-co-huong": ["Vectơ vị trí r và lực F được ghép thành tích có hướng, thành phần cuối còn trống.", () =>
    formula([["r = (1; 2; 0)", teal], ["F = (0; 3; 4)", blue], ["M = [r, F] = (…; …; ?)", rust]])],
  "12/dien-tich-tam-giac": ["Tấm pin tam giác có ba đỉnh A ở gốc, B(4; 0; 0) và C(0; 3; 4).", () => space(18, d => <>
    {d.face([[0, 0, 0], [4, 0, 0], [0, 3, 4]], gold)}
    {d.pt([0, 0, 0], "A", 12, 12)}{d.pt([4, 0, 0], "B(4; 0; 0)", 48, 4)}{d.pt([0, 3, 4], "C(0; 3; 4)", 44, -4)}
    {label(292, 150, "S = ?", rust, 18)}</>)],
  "12/the-tich-hon-tap": ["Ba cạnh của thùng hàng đi ra từ một góc theo các vectơ (2; 0; 0), (1; 3; 0) và (0; 1; 4).", () => space(21, d => <>
    {d.face([[0, 0, 0], [2, 0, 0], [3, 3, 0], [1, 3, 0]], sky)}
    {d.vec([0, 0, 0], [2, 0, 0], rust)}{d.vec([0, 0, 0], [1, 3, 0], blue)}{d.vec([0, 0, 0], [0, 1, 4], teal)}
    {d.pt([2, 0, 0], "(2; 0; 0)", -44, -6)}{d.pt([1, 3, 0], "(1; 3; 0)", 30, 14)}{d.pt([0, 1, 4], "(0; 1; 4)", 40, 0)}
    {label(292, 50, "V = ?", rust, 18)}</>)],
  "12/mp-qua-ba-diem": ["Tấm kính mái nối ba điểm neo trên ba trục tọa độ.", () => space(22, d => <>
    {d.face([[2, 0, 0], [0, 4, 0], [0, 0, 4]], sky)}
    {d.pt([2, 0, 0], "(2; 0; 0)", -36, 4)}{d.pt([0, 4, 0], "(0; 4; 0)", 6, 18)}{d.pt([0, 0, 4], "(0; 0; 4)", 40, 0)}
    {label(270, 46, "2x + y + cz = 4", rust, 15)}</>)],
  "12/pt-dt-oxyz": ["Đường bay thẳng của drone xuất phát từ điểm (2; 1; 0) và đi lên theo hướng (1; 2; 3).", () => space(15, d => <>
    {d.seg([2, 1, 0], [4.6, 6.2, 7.8], teal, 3.5)}{d.pt([2, 1, 0], "(2; 1; 0)", -6, 18)}
    {d.pt([4, 5, 6], "z = 6 ?", 40, 0, rust)}{label(286, 150, "x = 2 + t", ink, 15)}</>)],
  "12/doan-thang-oxyz": ["Ống nước thẳng nối A(1; 2; 0) tới B(7; 8; 12), van đặt ở hai phần ba đường từ A.", () => space(9.5, d => <>
    {d.seg([1, 2, 0], [7, 8, 12], teal, 4)}{d.pt([1, 2, 0], "A", -12, 10)}{d.pt([7, 8, 12], "B(7; 8; 12)", 50, 0)}
    {d.pt([5, 6, 8], "Van ?", 30, 6, rust)}{label(290, 150, "AM = 2MB", ink, 15)}</>)],
  "12/pt-mp-dang": ["Mặt dốc cắt ba trục tại 3, 6 và 2 đơn vị.", () => space(18, d => <>
    {d.face([[3, 0, 0], [0, 6, 0], [0, 0, 2]])}
    {d.pt([3, 0, 0], "3", -14, 4)}{d.pt([0, 6, 0], "6", 0, 18)}{d.pt([0, 0, 2], "2", 14, -8)}
    {label(270, 46, "2x + y + cz = 6", rust, 15)}</>)],
  "12/lap-dt-mp": ["Tấm che phía trên song song với mặt phẳng cho trước ở dưới và đi qua bóng đèn A.", () => <>
    {planes("x + 2y + 2z + d = 0", "x + 2y + 2z − 1 = 0", "")}{dot(212, 52, 6, gold, rust)}{label(266, 64, "A(1; 1; 2)", rust, 15)}
    {label(60, 30, "d = ?", rust, 18)}</>],
  "12/tich-vo-huong-kg": ["Hai thanh thép đi ra từ một mối hàn, hướng (2; m; 1) và (1; 2; −4).", () => space(34, d => <>
    {d.vec([0, 0, 0], [2, 2.5, 1.5], teal)}{d.vec([0, 0, 0], [1, 2, -1], rust)}
    {d.pt([2, 2.5, 1.5], "(2; m; 1)", -10, -18, teal)}{d.pt([1, 2, -1], "(1; 2; −4)", 46, 6, rust)}
    {label(282, 30, "Vuông góc khi m = ?", ink, 15)}</>, [118, 96])],
  "12/goc-hai-dt-kg": ["Hai sợi cáp xuất phát từ một điểm theo hướng (1; 0; 1) và (0; 1; 1).", () => space(46, d => <>
    {d.vec([0, 0, 0], [1, 0, 1], teal)}{d.vec([0, 0, 0], [0, 1, 1], rust)}
    {d.pt([1, 0, 1], "(1; 0; 1)", -40, -4, teal)}{d.pt([0, 1, 1], "(0; 1; 1)", 40, -4, rust)}
    {label(290, 140, "Góc = ?", ink, 17)}</>)],
  "12/song-song-vuong-goc-mp": ["Mái nhà phẳng nghiêng dựng trên mặt sàn nằm ngang, góc giữa hai mặt cần tìm.", () => <>
    {floor("Sàn z = 0")}{path("M80 112 L150 40 H340 L340 112Z", sky, blue)}
    {path("M118 112 A38 38 0 0 0 107 85", "none", rust, 2.5)}{label(130, 96, "?", rust, 18)}
    {label(256, 30, "Mái x + z = 0", blue, 15)}</>],
  "12/duong-mat-quan-he": ["Cột ăng-ten dựng trên mặt đất, pháp tuyến của mặt đất là (4; 2; 6).", () => <>
    {floor("Pháp tuyến (4; 2; 6)")}{line(180, 126, 180, 22, ink, 5)}{dot(180, 22, 6, rust)}
    {arrow(250, 126, 250, 60, teal, 3)}{label(296, 60, "n", teal, 16)}{label(102, 46, "(2; 1; m)", rust)}</>],
  "12/vtt-hai-dt": ["Ống thứ nhất đi qua gốc theo hướng (1; 1; 0), ống thứ hai đi qua điểm (0; 0; 2) theo hướng (1; −1; 0).", () => space(32, d => <>
    {d.seg([-1, -1, 0], [2, 2, 0], teal, 4)}{d.seg([-1, 1, 2], [2, -2, 2], rust, 4)}
    {d.pt([0, 0, 0], "A", -14, -10)}{d.pt([0, 0, 2], "B", -14, -10)}
    {label(282, 150, "[u₁, u₂] · AB = ?", ink, 15)}</>)],
  "12/giao-hai-dt": ["Hai đường bay thẳng cắt nhau tại một điểm trên không.", () => space(30, d => <>
    {d.seg([0, 0, 1], [2.2, 2.2, 3.2], teal, 3.5)}{d.seg([2.5, -0.5, 3.5], [-0.3, 2.3, 0.7], rust, 3.5)}
    {d.pt([1, 1, 2], "Cao độ ?", 44, -4, rust)}{label(286, 150, "x = t, y = t, z = 1 + t", ink, 14)}</>)],
  "12/duong-cat-hai-dt": ["Từ bóng đèn A(3; 4; 7) kéo một dây nằm ngang tới cột thẳng đứng Oz.", () => space(13, d => <>
    {d.seg([0, 0, 0], [0, 0, 7.8], ink, 5)}{d.seg([3, 4, 7], [0, 0, 7], rust, 3, true)}
    {d.pt([3, 4, 7], "A(3; 4; 7)", 44, 0)}{d.pt([0, 0, 7], "", 0, 0)}{label(290, 150, "Dây dài ?", rust, 16)}</>)],
  "12/dt-trong-mp": ["Đường ray nằm trên sàn và vuông góc với hướng gió (1; 3; 5) thổi xiên lên.", () => <>
    {floor("Sàn z = 0")}{line(110, 132, 300, 116, rust, 5)}{label(318, 102, "(a; 1; 0)", rust, 15)}
    {arrow(180, 124, 214, 30, teal, 3)}{label(260, 30, "Gió (1; 3; 5)", teal, 15)}{label(60, 40, "a = ?", ink, 18)}</>],
  "12/kc-hai-dt": ["Dây điện chạy dọc trục Ox, ống nước chạy song song Oy qua điểm (2; 0; 6).", () => space(14, d => <>
    {d.seg([-1, 0, 0], [6, 0, 0], teal, 4)}{d.seg([2, -2, 6], [2, 12, 6], rust, 4)}
    {d.seg([2, 0, 0], [2, 0, 6], ink, 2, true)}{d.pt([2, 0, 6], "(2; 0; 6)", -32, -6)}
    {label(170, 160, "Khoảng cách ?", ink, 15)}</>)],
  "12/hinh-chieu-dx": ["Bóng đèn M(1; 2; 3) trước tấm gương phẳng, ảnh của đèn nằm sau gương.", () => <>
    {path("M40 120 L116 76 L320 90 L244 134Z", sky, blue)}{label(300, 150, "x + y + z = 0", blue, 15)}
    {line(180, 20, 180, 160, guide, 2, true)}{dot(180, 20, 7, gold, rust)}{label(240, 22, "M(1; 2; 3)", rust, 15)}
    {dot(180, 160, 7, paper, rust)}{label(220, 160, "Ảnh ?", rust, 15)}</>],
  "12/mat-cau-tx": ["Quả bóng tâm I(1; 2; 3) tựa vào tấm ván phẳng nghiêng.", () => <>
    {sphere(150, 84, 54)}{dot(150, 84, 4, ink)}{label(150, 102, "I(1; 2; 3)", ink, 14)}
    {line(214, 20, 194, 166, rust, 5)}{label(290, 40, "x + 2y + 2z + 4 = 0", rust, 14)}
    {label(290, 140, "R = ?", teal, 18)}</>],
  "12/pt-mat-cau-tq": ["Bồn chứa hình cầu đặt trên chân đỡ, phương trình mặt bồn ở dạng khai triển.", () => <>
    {sphere(120, 72, 56)}{line(90, 120, 76, 166, ink, 3)}{line(150, 120, 164, 166, ink, 3)}
    {label(270, 60, "x² + y² + z²", teal, 16)}{label(270, 88, "− 4x + 6y − 2z − 2 = 0", teal, 14)}{label(270, 130, "R = ?", rust, 18)}</>],
  "12/cau-cat-mp-dt": ["Quả cầu bán kính 10 cm bị cắt bởi mặt phẳng cách tâm 6 cm.", () => <>
    {sphere(170, 90, 72)}{line(80, 46, 270, 46, rust, 3)}{line(170, 90, 170, 46, ink, 2, true)}
    {line(170, 90, 227, 46, teal, 2.5)}{dot(170, 90, 4, ink)}
    {label(156, 70, "6", ink, 16)}{label(212, 82, "10", teal, 16)}{label(300, 30, "r = ?", rust, 18)}</>],
  "12/hai-cau-kc-ss": ["Hai quả bóng bán kính 4 và 6, đoạn nối hai tâm dài 13.", () => <>
    {sphere(84, 86, 40)}{sphere(276, 86, 60, mint, teal)}{line(84, 86, 276, 86, ink, 2, true)}
    {dot(84, 86, 4, ink)}{dot(276, 86, 4, ink)}{label(98, 70, "4", ink, 15)}{label(250, 70, "6", ink, 15)}
    {span(84, 276, 160, "13", ink)}{label(170, 64, "?", rust, 20)}</>],
  "12/tiep-dien-cau": ["Mái vòm hình cầu tâm O bán kính 13, tấm chắn phẳng tiếp xúc mái tại M(5; 0; 12).", () => <>
    {path("M40 150 A110 110 0 0 1 260 150Z", sky, blue)}{dot(150, 150, 4, ink)}{label(150, 166, "O", ink, 15)}
    {line(150, 150, 200, 52, ink, 2, true)}{dot(200, 52, 6, rust)}{label(252, 60, "M(5; 0; 12)", rust, 14)}
    {line(112, 7, 298, 102, teal, 4)}{label(296, 24, "5x + 12z + c = 0", teal, 14)}</>],
  "12/kc-diem-oxyz": ["Hai tấm kính song song x + 2y + 2z − 1 = 0 và x + 2y + 2z − 10 = 0.", () =>
    planes("x + 2y + 2z − 10 = 0", "x + 2y + 2z − 1 = 0", "?")],
  "12/mp-cuc-tri-oxyz": ["Đèn A và cảm biến B cùng cao 3 m trên sàn, cách nhau 8 m theo phương ngang. Tia sáng chạm sàn rồi tới B.", () => <>
    {line(20, 110, 340, 110, teal, 4)}{label(320, 126, "Sàn", teal, 15)}
    {dot(60, 50, 7, gold, rust)}{label(60, 30, "A", rust)}{dot(300, 50, 7, mint, teal)}{label(300, 30, "B", teal)}
    {dot(60, 170, 6, paper, guide)}{line(60, 50, 60, 170, guide, 1.6, true)}{label(42, 160, "A′", guide, 15)}
    {path("M60 50 L180 110 L300 50", "none", rust, 2.5)}{line(60, 170, 180, 110, guide, 1.6, true)}
    {span(60, 300, 82, "8 m", ink)}{label(170, 140, "Ngắn nhất ?", rust, 15)}</>],
  "12/cuc-tri-hieu-oxyz": ["Trạm A thấp và trạm B cao ở cùng phía mặt đất, đường thẳng qua hai trạm kéo dài xuống đất.", () => <>
    {line(20, 150, 340, 150, teal, 4)}{label(320, 166, "z = 0", teal, 15)}
    {line(80, 150, 300, 18, rust, 2, true)}{dot(116, 128, 7, gold, rust)}{label(172, 140, "A(0; 0; 2)", rust, 14)}
    {dot(270, 36, 7, mint, teal)}{label(220, 30, "B(0; 5; 14)", teal, 14)}{dot(80, 150, 5, ink)}{label(80, 168, "M", ink, 15)}
    {label(290, 100, "|MA − MB| lớn nhất ?", ink, 14)}</>],
  "12/tong-hop-oxyz": ["Mặt mái cắt ba trục tại 3, 4 và 5, cùng ba mặt tọa độ tạo thành một khối.", () => space(19, d => <>
    {d.face([[3, 0, 0], [0, 4, 0], [0, 0, 5]], gold)}
    {d.pt([3, 0, 0], "3", -14, 4)}{d.pt([0, 4, 0], "4", 0, 18)}{d.pt([0, 0, 5], "5", 14, -8)}
    {label(270, 46, "x/3 + y/4 + z/5 = 1", rust, 15)}{label(290, 150, "V = ?", ink, 18)}</>)],
  "12/mp-chua-dt-cuc-tri": ["Đường ray d đi qua điểm P(0; 0; 6) theo hướng Ox, mặt phẳng quay quanh d.", () => space(15, d => <>
    {d.seg([-2, 0, 6], [5.5, 0, 6], rust, 4)}{d.seg([0, 0, 0], [0, 0, 6], ink, 2, true)}
    {d.pt([0, 0, 6], "P(0; 0; 6)", 44, -6)}{d.pt([0, 0, 0], "O", 12, 12)}{label(60, 52, "d", rust, 18)}
    {label(282, 150, "Khoảng cách lớn nhất ?", ink, 14)}</>)],
  "12/cuc-tri-mat-cau": ["Trái Đất mô hình là mặt cầu tâm O bán kính 2, vệ tinh ở điểm A(2; 4; 4).", () => <>
    {sphere(100, 100, 46)}{dot(100, 100, 4, ink)}{label(100, 118, "O", ink, 15)}
    {line(54, 120, 310, 26, guide, 1.6, true)}{dot(300, 30, 7, gold, rust)}{label(300, 52, "A(2; 4; 4)", rust, 14)}
    {label(120, 26, "R = 2", blue, 16)}{label(240, 150, "MA lớn nhất ?", ink, 15)}</>],
  "12/vdc-dung-hinh-oxyz": ["Từ gốc O kéo một dây vuông góc với hướng (1; 1; 0) tới chạm đường thẳng d.", () => space(26, d => <>
    {d.seg([-3, 2, -1.5], [2, 2, 3.5], teal, 4)}{d.seg([0, 0, 0], [-2, 2, -0.5], rust, 2.5, true)}
    {d.pt([0, 0, 0], "O", -10, 12)}{label(300, 34, "d: (s; 2; s)", teal, 15)}{label(290, 150, "s = ?", rust, 18)}</>)],
  "12/vdc-cuc-tri-binh-phuong": ["Hai đèn A và B trên sàn cách nhau 4, điểm M chạy trên trần cao 3.", () => <>
    {line(20, 34, 340, 34, blue, 4)}{label(320, 18, "Trần z = 3", blue, 14)}{line(20, 146, 340, 146, teal, 4)}
    {dot(110, 146, 7, gold, rust)}{label(110, 166, "A", rust, 15)}{dot(250, 146, 7, gold, rust)}{label(250, 166, "B", rust, 15)}
    {dot(150, 34, 7, paper, ink)}{label(150, 54, "M", ink, 15)}{line(150, 34, 110, 146, ink, 2)}{line(150, 34, 250, 146, ink, 2)}
    {label(290, 90, "MA² + MB² nhỏ nhất ?", ink, 14)}</>],
  "12/ung-dung-oxyz-thuc-te": ["Vùng phủ sóng radar bán kính 13 km quanh O, đường bay thẳng cách O một khoảng 5 km.", () => <>
    {dot(160, 88, 78, sky, blue)}{dot(160, 88, 4, ink)}{label(146, 102, "O", ink, 15)}
    {line(20, 58, 340, 58, rust, 3)}{line(160, 88, 160, 58, ink, 2, true)}{label(172, 74, "5", ink, 15)}
    {label(304, 40, "Đường bay", rust, 15)}{label(276, 150, "R = 13", blue, 16)}{label(160, 40, "?", rust, 20)}</>],
  "12/trung-vi-nhom": ["Ba nhóm thời gian chờ với 4, 10 và 6 khách.", () => columns([4, 10, 6], ["[0; 5)", "[5; 10)", "[10; 15)"])],
  "12/phuong-sai-ngan": ["Bốn lần đo nhiệt độ 6, 7, 8 và 9 độ.", () => tiles([6, 7, 8, 9], "Phương sai = ?")],
  "12/so-sanh-hai-mau": ["Biểu đồ số ngày theo lượng mưa đại diện 10, 20 và 30 mm.", () => columns([1, 2, 1], ["10 mm", "20 mm", "30 mm"])],
  "12/bien-doi-mau": ["Dữ liệu nhiệt độ có phương sai 4 được đổi từ độ C sang độ F.", () => flow("°C", "× 1,8 + 32", "°F", ["Phương sai 4", "Đổi đơn vị", "Phương sai ?"])],
  "12/ung-dung-tk-12": ["Biểu đồ khối lượng gói hàng theo ba nhóm có 10, 20 và 10 gói.", () => columns([10, 20, 10], ["[98; 100)", "[100; 102)", "[102; 104)"])],
  "12/cay-xac-suat": ["Sơ đồ cây lần lấy pin thứ nhất từ hộp 3 pin tốt và 2 pin hỏng, nhánh tiếp theo không hoàn lại.", () =>
    tree("3/5", "2/5", "Tốt 2/4", "Tốt 3/4", "Lần 1 tốt", "Lần 1 hỏng")],
  "12/cong-thuc-nhan": ["Sơ đồ cây trời mưa với xác suất 0,4 rồi tắc đường với xác suất có điều kiện 0,6.", () =>
    tree("0,4", "0,6", "Tắc 0,6", "…", "Mưa", "Không mưa")],
  "12/doc-lap-12": ["Hai bóng đèn hỏng độc lập với xác suất 0,1 và 0,2.", () => pair(["Đèn 1", "hỏng 0,1"], ["Đèn 2", "hỏng 0,2"], "∩")],
  "12/bayes-cay": ["Hai ca may mỗi ca một nửa số áo, ca sáng lỗi 1% và ca tối lỗi 4%.", () =>
    tree("1/2", "1/2", "Lỗi 1%", "Lỗi 4%", "Ca sáng", "Ca tối")],
  "12/ung-dung-xs-12": ["Sơ đồ cây xét nghiệm: 10% mắc bệnh, dương tính ở 90% người bệnh và 10% người khỏe.", () =>
    tree("Bệnh 10%", "Khỏe 90%", "Dương 90%", "Dương 10%", "Mắc bệnh", "Không bệnh")],
};
