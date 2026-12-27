import { LabelAt } from "./Marks.tsx";
import { experiment, slider, type Point } from "./model.ts";
import { clay, ink, path, polar, series, soft, teal } from "./plot.ts";

/**
 * Cắt hình thành lát để thấy công thức: hình tròn thành hình quạt ghép lại gần hình chữ nhật,
 * hình trụ thành lát hình quạt ghép lại gần hình hộp, hình cầu thành các lát tròn mỏng.
 */

/** Đường viền một hình quạt tâm (cx; cy), bán kính r, từ góc a0 tới góc a1 theo chiều dương. */
function sector(cx: number, cy: number, r: number, a0: number, a1: number, squash = 1): string {
  const at = (angle: number): Point => {
    const [x, y] = polar(cx, cy, r, angle);
    return [x, cy + (y - cy) * squash];
  };
  const [x0, y0] = at(a0), [x1, y1] = at(a1);
  return `M${cx.toFixed(2)} ${cy.toFixed(2)}L${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${(r * squash).toFixed(2)} 0 0 0 ${x1.toFixed(2)} ${y1.toFixed(2)}Z`;
}

type Wedge = { d: string; up: boolean };

/** n hình quạt xếp xen kẽ úp ngửa thành một dải gần hình chữ nhật, bắt đầu từ x0, đỉnh trên ở top. */
function rearranged(n: number, r: number, x0: number, top: number, squash = 1): { wedges: Wedge[]; width: number; height: number } {
  const angle = (2 * Math.PI) / n, chord = 2 * r * Math.sin(angle / 2);
  const depth = r * Math.cos(angle / 2) * squash;
  const wedges: Wedge[] = [];
  for (let k = 0; k < n / 2; k++) {
    wedges.push({ d: sector(x0 + chord / 2 + k * chord, top, r, -Math.PI / 2 - angle / 2, -Math.PI / 2 + angle / 2, squash), up: true });
    wedges.push({ d: sector(x0 + chord + k * chord, top + depth, r, Math.PI / 2 - angle / 2, Math.PI / 2 + angle / 2, squash), up: false });
  }
  return { wedges, width: (n / 2) * chord + chord / 2, height: depth };
}

/** Diện tích đa giác đều n cạnh nội tiếp đường tròn bán kính r: n tam giác cân ghép lại. */
export function inscribedArea(n: number, r: number): number {
  return (n / 2) * r * r * Math.sin((2 * Math.PI) / n);
}

/** Tổng thể tích n lát tròn của hình cầu, bán kính mỗi lát lấy ở giữa lát. */
export function sphereDisks(n: number, r: number): number {
  const dz = (2 * r) / n;
  return series(n).reduce((sum, i) => {
    const z = -r + (i + 0.5) * dz;
    return sum + Math.PI * (r * r - z * z) * dz;
  }, 0);
}

const R = 56;

const sectors = experiment({
  question: [
    "Cắt hình tròn thành n hình quạt rồi xếp xen kẽ úp ngửa. Hình ghép giống hình gì khi n lớn?",
    "Cut a disc into n sectors and lay them alternately up and down. What shape appears as n grows?",
  ],
  goal: [
    "Tìm n nhỏ nhất để hình gần chữ nhật có diện tích sai lệch dưới 1% so với πr².",
    "Find the smallest n for which the near-rectangle differs from πr² by less than 1%.",
  ],
  hint: [
    "Hình gần chữ nhật rộng n/2 dây cung, cao r·cos(π/n). Sai lệch khoảng (2π/n)²/6, nên cần n quanh 26.",
    "The near-rectangle is n/2 chords wide and r·cos(π/n) tall. The gap is about (2π/n)²/6, so n near 26.",
  ],
  controls: {
    n: slider("Số hình quạt n", "Sectors n", 8, 4, 48, 2),
    r: slider("Bán kính r", "Radius r", 3, 1, 5),
  },
  sweep: "n",
  examples: [
    { label: ["Bốn miếng", "Four pieces"], values: { n: 4 } },
    { label: ["Rất mịn", "Very fine"], values: { n: 48 } },
  ],
  frame: ({ get, t, f }) => {
    const n = get("n"), r = get("r");
    const angle = (2 * Math.PI) / n;
    const strip = rearranged(n, R, 176, 92);
    const area = inscribedArea(n, r);
    const exact = Math.PI * r * r;
    const gap = (100 * (exact - area)) / exact;
    return {
      art: <g>
        {series(n).map((k) => <path key={k} d={sector(92, 124, R, k * angle, (k + 1) * angle)}
          fill={k < n / 2 ? teal : clay} fillOpacity=".3" stroke={k < n / 2 ? teal : clay} strokeWidth="1.2" />)}
        {strip.wedges.map((wedge, k) => <path key={k} d={wedge.d} fill={wedge.up ? clay : teal} fillOpacity=".3"
          stroke={wedge.up ? clay : teal} strokeWidth="1.2" />)}
        <path d={path([[176, 92 + R + 12], [176 + strip.width, 92 + R + 12]])} stroke={soft} strokeWidth="1.4" />
        <LabelAt at={[176 + strip.width / 2, 92 + R + 30]} size={15}>{t("rộng ≈ πr", "width ≈ πr")}</LabelAt>
        <LabelAt at={[164, 92 + R / 2]} size={15} anchor="end">r</LabelAt>
        <LabelAt at={[92, 216]} size={15} color={soft}>{t(`${n} hình quạt`, `${n} sectors`)}</LabelAt>
      </g>,
      description: t(
        `Hình tròn bán kính ${f(r, 0)} cắt thành ${n} hình quạt, xếp lại thành dải gần hình chữ nhật có diện tích ${f(area, 3)}, so với πr² ≈ ${f(exact, 3)}.`,
        `A disc of radius ${f(r, 0)} cut into ${n} sectors and laid out as a near-rectangle of area ${f(area, 3)}, against πr² ≈ ${f(exact, 3)}.`,
      ),
      equation: "S = ∫₋ᵣʳ 2√(r² − x²) dx = πr²",
      metrics: [
        [t("Hình gần chữ nhật", "Near-rectangle"), f(area, 3)],
        [t("πr² đúng", "Exact πr²"), f(exact, 3)],
        [t("Sai lệch", "Gap"), `${f(gap, 2)}%`],
      ],
      insight: t(
        "Các miếng không đổi diện tích khi xếp lại. Khi n tăng, dải có chiều cao tiến về r và chiều rộng tiến về nửa chu vi πr, nên diện tích bằng πr · r = πr². Chứng minh bằng tích phân: lát dọc tại hoành độ x dài 2√(r² − x²), cộng mọi lát được ∫₋ᵣʳ 2√(r² − x²) dx. Đặt x = r sin t thì tích phân bằng r² ∫ 2cos² t dt trên [−π/2; π/2], đúng bằng πr².",
        "The pieces keep their area when moved. As n grows the strip's height tends to r and its width to half the circumference πr, so the area is πr · r = πr². By integration: the vertical slice at x is 2√(r² − x²) long, and adding every slice gives ∫₋ᵣʳ 2√(r² − x²) dx. With x = r sin t this is r² ∫ 2cos² t dt over [−π/2, π/2], which is exactly πr².",
      ),
      reached: n === 26,
    };
  },
});

const CYL_R = 2;

const cylinder = experiment({
  question: [
    "Cắt hình trụ bán kính 2 thành n lát hình quạt như cắt bánh, rồi xếp xen kẽ. Khối ghép gần hình hộp nào?",
    "Cut a cylinder of radius 2 into n wedges like a cake and lay them alternately. Which box does the result approach?",
  ],
  goal: [
    "Tìm n nhỏ nhất để thể tích khối ghép từ các lăng trụ tam giác sai lệch dưới 0,5% so với πr²h.",
    "Find the smallest n for which the stack of triangular prisms differs from πr²h by less than 0.5%.",
  ],
  hint: [
    "Mỗi lát gần một lăng trụ đáy tam giác. Sai lệch không phụ thuộc h và giảm như (2π/n)²/6.",
    "Each wedge is close to a prism on a triangle. The gap does not depend on h and shrinks like (2π/n)²/6.",
  ],
  controls: {
    n: slider("Số lát n", "Wedges n", 8, 4, 60, 2),
    h: slider("Chiều cao h", "Height h", 3, 1, 6),
  },
  sweep: "n",
  examples: [
    { label: ["Ít lát", "Few wedges"], values: { n: 6 } },
    { label: ["Hình trụ thấp", "Short cylinder"], values: { n: 30, h: 1 } },
  ],
  frame: ({ get, t, f }) => {
    const n = get("n"), h = get("h");
    const angle = (2 * Math.PI) / n;
    const tall = 20 * h, squash = 0.36, top = 40;
    const strip = rearranged(n, R, 176, top, squash);
    const prisms = inscribedArea(n, CYL_R) * h;
    const exact = Math.PI * CYL_R * CYL_R * h;
    const gap = (100 * (exact - prisms)) / exact;
    const bottom = top + strip.height + R * squash;
    return {
      art: <g>
        <path d={path([[36, 62], [36, 62 + tall]])} stroke={ink} strokeWidth="1.4" />
        <path d={path([[148, 62], [148, 62 + tall]])} stroke={ink} strokeWidth="1.4" />
        <ellipse cx="92" cy={62 + tall} rx={R} ry={R * squash} fill="none" stroke={ink} strokeWidth="1.4" />
        {series(n).map((k) => <path key={k} d={sector(92, 62, R, k * angle, (k + 1) * angle, squash)}
          fill={k < n / 2 ? teal : clay} fillOpacity=".35" stroke={k < n / 2 ? teal : clay} strokeWidth="1" />)}
        <rect x={176} y={bottom} width={strip.width} height={tall} fill={soft} fillOpacity=".12" stroke={ink} strokeWidth="1.2" />
        {strip.wedges.map((wedge, k) => <path key={k} d={wedge.d} fill={wedge.up ? clay : teal} fillOpacity=".35"
          stroke={wedge.up ? clay : teal} strokeWidth="1" />)}
        <LabelAt at={[176 + strip.width + 8, bottom + tall / 2]} size={15} anchor="start">h</LabelAt>
        <LabelAt at={[176 + strip.width / 2, bottom + tall + 18]} size={15}>{t("dài ≈ πr", "length ≈ πr")}</LabelAt>
        <LabelAt at={[92, 62 + tall + 34]} size={15} color={soft}>{t(`${n} lát`, `${n} wedges`)}</LabelAt>
      </g>,
      description: t(
        `Hình trụ bán kính 2, cao ${f(h, 0)}, cắt thành ${n} lát. Các lăng trụ tam giác bên trong có tổng thể tích ${f(prisms, 3)}, so với πr²h ≈ ${f(exact, 3)}.`,
        `A cylinder of radius 2 and height ${f(h, 0)} cut into ${n} wedges. The triangular prisms inside total ${f(prisms, 3)}, against πr²h ≈ ${f(exact, 3)}.`,
      ),
      equation: "V = ∫₀ʰ πr² dz = πr²h",
      metrics: [
        [t("Tổng các lăng trụ", "Prisms in total"), f(prisms, 3)],
        [t("πr²h đúng", "Exact πr²h"), f(exact, 3)],
        [t("Sai lệch", "Gap"), `${f(gap, 2)}%`],
      ],
      insight: t(
        "Khối ghép có đáy gần hình chữ nhật dài πr, rộng r và cao h, nên thể tích gần πr · r · h = πr²h. Tích phân cho cùng kết quả theo hai cách. Cắt ngang: mọi lát ở độ cao z đều là hình tròn diện tích πr², nên V = ∫₀ʰ πr² dz = πr²h. Cắt theo hình quạt: một lát góc dθ có thể tích ½r²h dθ, cộng lại được ∫₀^{2π} ½r²h dθ = πr²h.",
        "The stack has a base close to a rectangle πr long and r wide, and height h, so its volume is close to πr · r · h = πr²h. Integration gives the same answer two ways. Cutting across: every slice at height z is a disc of area πr², so V = ∫₀ʰ πr² dz = πr²h. Cutting into wedges: a wedge of angle dθ holds ½r²h dθ, and adding them gives ∫₀^{2π} ½r²h dθ = πr²h.",
      ),
      reached: n === 38,
    };
  },
});

const sphere = experiment({
  question: [
    "Cắt hình cầu thành n lát tròn mỏng nằm ngang. Tổng thể tích các lát tiến về bao nhiêu?",
    "Slice a ball into n thin horizontal discs. What does the total volume of the discs approach?",
  ],
  goal: [
    "Lấy bán kính mỗi lát ở giữa lát. Tìm n nhỏ nhất để sai lệch so với 4/3·πr³ dưới 0,5%.",
    "Take each disc's radius at its middle. Find the smallest n with a gap below 0.5% from 4/3·πr³.",
  ],
  hint: [
    "Lát ở độ cao z có bán kính √(r² − z²). Với cách lấy ở giữa, sai lệch đúng bằng 1/(2n²).",
    "The disc at height z has radius √(r² − z²). Taking the middle, the gap is exactly 1/(2n²).",
  ],
  controls: {
    n: slider("Số lát n", "Discs n", 4, 2, 30),
    r: slider("Bán kính r", "Radius r", 2, 1, 5),
  },
  sweep: "n",
  examples: [
    { label: ["Hai lát", "Two discs"], values: { n: 2 } },
    { label: ["Rất mịn", "Very fine"], values: { n: 30 } },
  ],
  frame: ({ get, t, f }) => {
    const n = get("n"), r = get("r");
    const scale = 92, cx = 104, cy = 124;
    const dz = 2 / n;
    const total = sphereDisks(n, r);
    const exact = (4 / 3) * Math.PI * r ** 3;
    const gap = (100 * (total - exact)) / exact;
    const bars = series(n).map((i) => {
      const z = -1 + (i + 0.5) * dz;
      return { z, half: Math.sqrt(1 - z * z) };
    });
    const profile: Point[] = series(41).map((i) => {
      const z = -1 + i / 20;
      return [236 + 140 * (1 - z * z), cy - z * scale];
    });
    return {
      art: <g>
        <circle cx={cx} cy={cy} r={scale} fill="none" stroke={ink} strokeWidth="1.4" />
        {bars.map(({ z, half }, i) => <rect key={i} x={cx - half * scale} y={cy - (z + dz / 2) * scale} width={2 * half * scale}
          height={dz * scale} fill={i % 2 ? teal : clay} fillOpacity=".32" stroke={i % 2 ? teal : clay} strokeWidth="1" />)}
        {bars.map(({ z, half }, i) => <rect key={`a${i}`} x={236} y={cy - (z + dz / 2) * scale} width={140 * half * half}
          height={dz * scale} fill={teal} fillOpacity=".22" stroke={teal} strokeWidth="1" />)}
        <path d={path(profile)} stroke={clay} strokeWidth="2.4" fill="none" />
        <path d={path([[236, cy - scale], [236, cy + scale]])} stroke={soft} strokeWidth="1.3" />
        <LabelAt at={[306, 22]} size={14}>A(z) = π(r² − z²)</LabelAt>
        <LabelAt at={[cx, 233]} size={15} color={soft}>{t(`${n} lát`, `${n} discs`)}</LabelAt>
      </g>,
      description: t(
        `Hình cầu bán kính ${f(r, 0)} cắt thành ${n} lát tròn. Tổng thể tích các lát là ${f(total, 3)}, so với 4/3·πr³ ≈ ${f(exact, 3)}.`,
        `A ball of radius ${f(r, 0)} cut into ${n} discs. The discs hold ${f(total, 3)} in total, against 4/3·πr³ ≈ ${f(exact, 3)}.`,
      ),
      equation: "V = ∫₋ᵣʳ π(r² − z²) dz = 4/3·πr³",
      metrics: [
        [t("Tổng các lát", "Discs in total"), f(total, 3)],
        [t("4/3·πr³ đúng", "Exact 4/3·πr³"), f(exact, 3)],
        [t("Sai lệch", "Gap"), `${f(gap, 2)}%`],
      ],
      insight: t(
        "Lát ở độ cao z là hình tròn bán kính √(r² − z²), diện tích A(z) = π(r² − z²), vẽ thành các thanh bên phải. Cộng các lát mỏng chính là tích phân: V = ∫₋ᵣʳ π(r² − z²) dz = π[r²z − z³/3] từ −r tới r = π(2r³ − 2r³/3) = 4/3·πr³. Đó là chứng minh công thức thể tích hình cầu.",
        "The disc at height z has radius √(r² − z²) and area A(z) = π(r² − z²), drawn as the bars on the right. Adding thin discs is an integral: V = ∫₋ᵣʳ π(r² − z²) dz = π[r²z − z³/3] from −r to r = π(2r³ − 2r³/3) = 4/3·πr³. That proves the formula for the volume of a ball.",
      ),
      reached: n === 11,
    };
  },
});

export const slices = { sectors, cylinder, sphere };
