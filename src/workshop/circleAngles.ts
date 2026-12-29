/**
 * Góc với đường tròn (Toán 9): năm dạng bài quen thuộc, mỗi dạng nhận vài số đo, tìm số đo còn lại
 * và ghi lời giải KaTeX theo đúng định lí trong sách.
 * - chan-cung: góc ở tâm, góc nội tiếp, góc tạo bởi tia tiếp tuyến và dây cùng chắn một cung.
 * - dinh-trong, dinh-ngoai: góc có đỉnh ở bên trong, bên ngoài đường tròn.
 * - tiep-tuyen: hai tiếp tuyến cắt nhau tại M ngoài đường tròn.
 * - noi-tiep: tứ giác nội tiếp, tổng hai góc đối bằng $180^\circ$.
 * Góc tính bằng độ.
 */
import { num } from "./triangleSolver.ts";
import { eq, value } from "./exactForm.ts";

export type AngleMode = "chan-cung" | "dinh-trong" | "dinh-ngoai" | "tiep-tuyen" | "noi-tiep";
export type AngleValues = Record<string, number | undefined>;
export type AngleFact = { key: string; label: string; value: number; unit?: string };
export type AngleSolved = { facts: AngleFact[]; steps: string[]; values: Record<string, number> };
export type AngleResult = { ok: true; solved: AngleSolved } | { ok: false; message: string };
export type AngleField = { key: string; vi: string; en: string };
export type AngleShape = {
  mode: AngleMode; vi: string; en: string; hint: [string, string];
  fields: AngleField[]; example: AngleValues; solve: (v: AngleValues) => AngleResult;
};

const RAD = Math.PI / 180;
const deg = (x: number) => `${num(x)}^\\circ`;
const fail = (message: string): AngleResult => ({ ok: false, message });
const known = (v: AngleValues, keys: string[]) => keys.filter((k) => v[k] !== undefined);
const facts = (shape: AngleField[], values: Record<string, number>, units: Record<string, string>): AngleFact[] =>
  shape.filter((f) => values[f.key] !== undefined).map((f) => ({ key: f.key, label: f.vi, value: values[f.key]!, unit: units[f.key] }));

const arcShape: AngleShape = {
  mode: "chan-cung",
  vi: "Góc và cung bị chắn",
  en: "Angles and their arc",
  hint: ["Nhập một trong bốn số đo góc hoặc cung. Thêm bán kính R để tính độ dài cung và dây.", "Enter one of the four angle or arc measures. Add R for the arc length and chord."],
  fields: [
    { key: "arc", vi: "Số đo cung AB", en: "Arc AB (°)" },
    { key: "central", vi: "Góc ở tâm AOB", en: "Central angle AOB" },
    { key: "inscribed", vi: "Góc nội tiếp AMB", en: "Inscribed angle AMB" },
    { key: "tangent", vi: "Góc tia tiếp tuyến Ax và dây AB", en: "Tangent–chord angle xAB" },
    { key: "R", vi: "Bán kính R (không bắt buộc)", en: "Radius R (optional)" },
  ],
  example: { inscribed: 35, R: 6 },
  solve(v) {
    const k = known(v, ["arc", "central", "inscribed", "tangent"]);
    if (k.length !== 1) return fail("Nhập đúng một trong bốn số đo: cung $AB$, góc ở tâm, góc nội tiếp, góc tạo bởi tia tiếp tuyến và dây.");
    const key = k[0]!, x = v[key]!;
    const steps: string[] = [];
    let arc: number;
    if (key === "arc") arc = x;
    else if (key === "central") {
      if (x > 180) return fail("Góc ở tâm có số đo không quá $180^\\circ$.");
      arc = x; steps.push(`Số đo cung nhỏ $AB$ bằng số đo góc ở tâm chắn cung đó: $\\overset{\\frown}{AB} = ${deg(x)}$.`);
    } else {
      if (x >= 180) return fail("Góc nội tiếp và góc tạo bởi tia tiếp tuyến và dây nhỏ hơn $180^\\circ$.");
      arc = 2 * x;
      steps.push(key === "inscribed"
        ? `Góc nội tiếp bằng nửa số đo cung bị chắn, nên $\\overset{\\frown}{AB} = 2\\cdot ${deg(x)} = ${deg(arc)}$.`
        : `Góc tạo bởi tia tiếp tuyến và dây cung bằng nửa số đo cung bị chắn, nên $\\overset{\\frown}{AB} = 2\\cdot ${deg(x)} = ${deg(arc)}$.`);
    }
    if (arc >= 360) return fail("Số đo cung phải nhỏ hơn $360^\\circ$.");
    const values: Record<string, number> = { arc, inscribed: arc / 2, tangent: arc / 2 };
    if (arc <= 180) values.central = arc;
    steps.push(
      `Góc nội tiếp $\\widehat{AMB}$ ($M$ nằm trên cung còn lại) và góc tạo bởi tia tiếp tuyến $Ax$ với dây $AB$ cùng bằng $\\frac{1}{2}\\overset{\\frown}{AB} = ${deg(arc / 2)}$.`,
      arc <= 180
        ? `Góc ở tâm chắn cung nhỏ $AB$: $\\widehat{AOB} = ${deg(arc)}$. Góc nội tiếp bằng nửa góc ở tâm cùng chắn một cung.`
        : `Cung $AB$ là cung lớn, góc ở tâm $\\widehat{AOB}$ chắn cung nhỏ còn lại: $360^\\circ - ${deg(arc)} = ${deg(360 - arc)}$.`,
      `Góc nội tiếp chắn cung còn lại $${deg(360 - arc)}$ bằng $${deg(180 - arc / 2)}$, bù với $\\widehat{AMB}$.`,
    );
    if (v.R !== undefined) {
      const R = v.R;
      values.R = R;
      values.length = (Math.PI * R * arc) / 180;
      values.chord = 2 * R * Math.sin((arc / 2) * RAD);
      steps.push(`Độ dài cung: $\\ell = \\frac{\\pi R n}{180} = \\frac{\\pi\\cdot ${value(R)}\\cdot ${num(arc)}}{180} \\approx ${num(values.length)}$. Dây $AB = 2R\\sin\\frac{n}{2} \\approx ${num(values.chord)}$.`);
    }
    const shown = [...this.fields, { key: "length", vi: "Độ dài cung", en: "Arc length" }, { key: "chord", vi: "Dây AB", en: "Chord AB" }];
    return { ok: true, solved: { values, steps, facts: facts(shown, values, { arc: "°", central: "°", inscribed: "°", tangent: "°" }) } };
  },
};

function halfSum(mode: "dinh-trong" | "dinh-ngoai"): AngleShape {
  const inside = mode === "dinh-trong";
  return {
    mode,
    vi: inside ? "Góc có đỉnh bên trong" : "Góc có đỉnh bên ngoài",
    en: inside ? "Vertex inside the circle" : "Vertex outside the circle",
    hint: inside
      ? ["Hai dây AB và CD cắt nhau tại E trong đường tròn. Nhập hai trong ba số đo.", "Chords AB and CD meet at E inside. Enter two of the three."]
      : ["Hai cát tuyến từ E cắt đường tròn tại A, B và C, D (A, C gần E). Cung BD là cung lớn bị chắn. Nhập hai trong ba số đo.", "Two secants from E meet the circle at A, B and C, D. Enter two of the three."],
    fields: [
      { key: "angle", vi: inside ? "Góc AEC" : "Góc BED", en: inside ? "Angle AEC" : "Angle BED" },
      { key: "x", vi: inside ? "Cung AC" : "Cung lớn BD", en: inside ? "Arc AC" : "Far arc BD" },
      { key: "y", vi: inside ? "Cung BD" : "Cung nhỏ AC", en: inside ? "Arc BD" : "Near arc AC" },
    ],
    example: inside ? { x: 80, y: 40 } : { x: 130, y: 50 },
    solve(v) {
      const k = known(v, ["angle", "x", "y"]);
      if (k.length !== 2) return fail("Nhập đúng hai trong ba số đo: góc và hai cung bị chắn.");
      let { angle, x, y } = v;
      const steps: string[] = [inside
        ? "Góc có đỉnh bên trong đường tròn bằng nửa tổng số đo hai cung bị chắn: $\\widehat{AEC} = \\frac{\\overset{\\frown}{AC} + \\overset{\\frown}{BD}}{2}$."
        : "Góc có đỉnh bên ngoài đường tròn bằng nửa hiệu số đo hai cung bị chắn: $\\widehat{BED} = \\frac{\\overset{\\frown}{BD} - \\overset{\\frown}{AC}}{2}$."];
      const sign = inside ? 1 : -1;
      if (angle === undefined) { angle = (x! + sign * y!) / 2; steps.push(`Thay số: $\\frac{${num(x!)} ${inside ? "+" : "-"} ${num(y!)}}{2} = ${deg(angle)}$.`); }
      else if (x === undefined) { x = 2 * angle - sign * y!; steps.push(`Suy ra cung thứ nhất $= 2\\cdot ${deg(angle)} ${inside ? "-" : "+"} ${deg(y!)} = ${deg(x)}$.`); }
      else { y = sign * (2 * angle - x); steps.push(`Suy ra cung thứ hai $= ${inside ? `2\\cdot ${deg(angle)} - ${deg(x)}` : `${deg(x)} - 2\\cdot ${deg(angle)}`} = ${deg(y)}$.`); }
      if (!(angle! > 0) || !(x! > 0) || !(y! > 0)) return fail(inside ? "Số đo không hợp lệ: mỗi cung và góc phải dương." : "Số đo không hợp lệ: cung lớn phải lớn hơn cung nhỏ.");
      if (x! + y! >= 360) return fail("Hai cung bị chắn không chồng lên nhau nên tổng của chúng nhỏ hơn $360^\\circ$.");
      if (angle! >= 180) return fail("Góc phải nhỏ hơn $180^\\circ$.");
      const values = { angle: angle!, x: x!, y: y! };
      if (inside) steps.push(`Góc kề bù $\\widehat{AED} = 180^\\circ - ${deg(angle!)} = ${deg(180 - angle!)}$ chắn hai cung còn lại.`);
      return { ok: true, solved: { values, steps, facts: facts(this.fields, values, { angle: "°", x: "°", y: "°" }) } };
    },
  };
}

const tangents: AngleShape = {
  mode: "tiep-tuyen",
  vi: "Hai tiếp tuyến cắt nhau",
  en: "Two tangents from a point",
  hint: ["MA, MB tiếp xúc đường tròn (O; R) tại A, B. Nhập hai số đo, có ít nhất một độ dài.", "MA and MB touch the circle (O; R) at A and B. Enter two values, at least one a length."],
  fields: [
    { key: "R", vi: "Bán kính R", en: "Radius R" },
    { key: "d", vi: "Khoảng cách OM", en: "Distance OM" },
    { key: "t", vi: "Tiếp tuyến MA = MB", en: "Tangent MA = MB" },
    { key: "m", vi: "Góc AMB", en: "Angle AMB" },
    { key: "o", vi: "Góc AOB", en: "Angle AOB" },
  ],
  example: { R: 3, d: 5 },
  solve(v) {
    const k = known(v, ["R", "d", "t", "m", "o"]);
    if (k.length !== 2 || known(v, ["R", "d", "t"]).length === 0) return fail("Nhập đúng hai số đo, trong đó có ít nhất một độ dài.");
    if (v.m !== undefined && v.o !== undefined) return fail("Góc $AMB$ và góc $AOB$ luôn bù nhau, nên cần thêm một độ dài.");
    const steps = ["Tiếp tuyến vuông góc bán kính tại tiếp điểm: $OA \\perp MA$. Tính chất hai tiếp tuyến cắt nhau: $MA = MB$, $MO$ là phân giác góc $AMB$ và góc $AOB$, $\\widehat{AMB} + \\widehat{AOB} = 180^\\circ$."];
    let half: number | undefined;
    if (v.m !== undefined || v.o !== undefined) {
      const m = v.m ?? 180 - v.o!;
      if (!(m > 0 && m < 180)) return fail("Góc $AMB$ phải nằm giữa $0^\\circ$ và $180^\\circ$.");
      if (v.o !== undefined) steps.push(`$\\widehat{AMB} = 180^\\circ - ${deg(v.o)} = ${deg(m)}$.`);
      half = m / 2;
    }
    let { R, d, t } = v;
    if (half !== undefined) {
      const s = Math.sin(half * RAD), c = Math.cos(half * RAD);
      if (R !== undefined) d = R / s; else if (t !== undefined) d = t / c;
      steps.push(`Tam giác $OAM$ vuông tại $A$, $\\widehat{AMO} = ${deg(half)}$: $OA = OM\\sin\\widehat{AMO}$, $MA = OM\\cos\\widehat{AMO}$, nên $OM \\approx ${num(d!)}$.`);
      R = d! * s; t = d! * c;
    } else if (d === undefined) {
      d = Math.hypot(R!, t!);
      steps.push(`Định lí Pythagore trong tam giác $OAM$: $OM = \\sqrt{R^2 + MA^2} ${eq(d)}$.`);
    } else if (t === undefined) {
      if (d <= R!) return fail("Điểm $M$ phải nằm ngoài đường tròn: $OM > R$.");
      t = Math.sqrt(d * d - R! * R!);
      steps.push(`Định lí Pythagore trong tam giác $OAM$: $MA = \\sqrt{OM^2 - R^2} = \\sqrt{${value(d * d)} - ${value(R! * R!)}} ${eq(t)}$.`);
    } else {
      if (t >= d) return fail("Tiếp tuyến $MA$ phải ngắn hơn $OM$.");
      R = Math.sqrt(d * d - t * t);
      steps.push(`Định lí Pythagore trong tam giác $OAM$: $R = \\sqrt{OM^2 - MA^2} ${eq(R)}$.`);
    }
    const m = 2 * Math.asin(R! / d!) / RAD;
    const AB = (2 * R! * t!) / d!;
    if (half === undefined) steps.push(`$\\sin\\widehat{AMO} = \\frac{R}{OM} ${eq(R! / d!)}$, nên $\\widehat{AMB} = 2\\widehat{AMO} \\approx ${deg(m)}$ và $\\widehat{AOB} \\approx ${deg(180 - m)}$.`);
    steps.push(
      `$OM$ là trung trực của $AB$; gọi $H$ là giao điểm thì $AH = \\frac{OA\\cdot MA}{OM}$, nên $AB = 2AH ${eq(AB)}$.`,
      `Diện tích tứ giác $OAMB = 2S_{OAM} = R\\cdot MA ${eq(R! * t!)}$. Tứ giác $OAMB$ nội tiếp đường tròn đường kính $OM$.`,
    );
    const values = { R: R!, d: d!, t: t!, m, o: 180 - m, AB, area: R! * t! };
    const shown = [...this.fields, { key: "AB", vi: "Dây AB", en: "Chord AB" }, { key: "area", vi: "Diện tích OAMB", en: "Area OAMB" }];
    return { ok: true, solved: { values, steps, facts: facts(shown, values, { m: "°", o: "°" }) } };
  },
};

const cyclic: AngleShape = {
  mode: "noi-tiep",
  vi: "Tứ giác nội tiếp",
  en: "Cyclic quadrilateral",
  hint: ["Nhập các góc đã biết của tứ giác ABCD. Đủ hai góc đối thì công cụ kiểm tra tứ giác có nội tiếp được không.", "Enter known angles of ABCD. With two opposite angles it tests whether ABCD is cyclic."],
  fields: [
    { key: "A", vi: "Góc A", en: "Angle A" },
    { key: "B", vi: "Góc B", en: "Angle B" },
    { key: "C", vi: "Góc C", en: "Angle C" },
    { key: "D", vi: "Góc D", en: "Angle D" },
  ],
  example: { A: 70, B: 105 },
  solve(v) {
    const k = known(v, ["A", "B", "C", "D"]);
    if (k.length < 2) return fail("Nhập ít nhất hai góc.");
    for (const key of k) if (v[key]! >= 180) return fail("Mỗi góc của tứ giác lồi nhỏ hơn $180^\\circ$.");
    const steps: string[] = [];
    const values: Record<string, number> = {};
    for (const key of k) values[key] = v[key]!;
    for (const [p, q] of [["A", "C"], ["B", "D"]] as const) {
      const P = v[p], Q = v[q];
      if (P !== undefined && Q !== undefined) {
        if (Math.abs(P + Q - 180) > 1e-9) {
          return fail(`$\\widehat{${p}} + \\widehat{${q}} = ${deg(P + Q)} \\ne 180^\\circ$. Theo dấu hiệu nhận biết, tứ giác có tổng hai góc đối khác $180^\\circ$ thì không nội tiếp được đường tròn.`);
        }
        steps.push(`$\\widehat{${p}} + \\widehat{${q}} = ${deg(P)} + ${deg(Q)} = 180^\\circ$: tứ giác có tổng hai góc đối bằng $180^\\circ$ thì nội tiếp được đường tròn.`);
      } else if (P !== undefined || Q !== undefined) {
        const [from, to] = P !== undefined ? [p, q] : [q, p];
        values[to] = 180 - values[from]!;
        steps.push(`Tứ giác nội tiếp có tổng hai góc đối bằng $180^\\circ$: $\\widehat{${to}} = 180^\\circ - \\widehat{${from}} = ${deg(values[to]!)}$.`);
      }
    }
    const all = ["A", "B", "C", "D"].every((key) => values[key] !== undefined);
    if (!all) return fail("Cần một góc trong cặp $A$, $C$ và một góc trong cặp $B$, $D$: hai góc đối chỉ cho biết lẫn nhau.");
    steps.push(`Kiểm tra tổng bốn góc: $${["A", "B", "C", "D"].map((key) => num(values[key]!)).join(" + ")} = 360^\\circ$. Góc ngoài tại một đỉnh bằng góc trong ở đỉnh đối diện, ví dụ góc ngoài tại $C$ bằng $\\widehat{A} = ${deg(values.A!)}$.`);
    return { ok: true, solved: { values, steps, facts: facts(this.fields, values, { A: "°", B: "°", C: "°", D: "°" }) } };
  },
};

export const ANGLE_SHAPES: AngleShape[] = [arcShape, halfSum("dinh-trong"), halfSum("dinh-ngoai"), tangents, cyclic];

export function solveAngles(mode: AngleMode, values: AngleValues): AngleResult {
  const shape = ANGLE_SHAPES.find((s) => s.mode === mode);
  if (!shape) return fail("Chưa có dạng này.");
  for (const x of Object.values(values)) if (x !== undefined && !(Number.isFinite(x) && x > 0)) return fail("Mỗi số đã nhập phải là số dương.");
  return shape.solve.call(shape, values);
}
