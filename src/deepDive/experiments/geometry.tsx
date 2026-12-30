import { useState } from "react";
import type { Lang } from "../../lib/math.ts";
import { t } from "../../lib/text.ts";
import { MathText } from "../../ui/MathText.tsx";
import { RIVER, RIVER_BEST, circleArea, det2, riverPath } from "../math.ts";
import { num, tex } from "./format.ts";
import { Range, Stat, Stats } from "./shared.tsx";

/* ── 10. A matrix reshapes a house ─────────────────────────────── */

type Matrix = [number, number, number, number];

const PRESETS: readonly { vi: string; en: string; m: Matrix }[] = [
  { vi: "Giữ nguyên", en: "Identity", m: [1, 0, 0, 1] },
  { vi: "Quay 90°", en: "Rotate 90°", m: [0, -1, 1, 0] },
  { vi: "Kéo xiên", en: "Shear", m: [1, 1, 0, 1] },
  { vi: "Lật", en: "Flip", m: [-1, 0, 0, 1] },
  { vi: "Ép phẳng", en: "Squash", m: [1, 2, 0.5, 1] },
];

const HOUSE: readonly [number, number][] = [[0, 0], [2, 0], [2, 1.5], [1, 2.5], [0, 1.5]];
const worldX = (x: number) => 150 + x * 20;
const worldY = (y: number) => 150 - y * 20;
const outline = (points: readonly (readonly [number, number])[]) => points.map(([x, y]) => `${worldX(x)},${worldY(y)}`).join(" ");

export function MatrixHouse({ lang }: { lang: Lang }) {
  const [m, setM] = useState<Matrix>([1, 1, 0, 1]);
  const [a, b, c, d] = m;
  const det = det2(a, b, c, d);
  const image = HOUSE.map(([x, y]) => [a * x + b * y, c * x + d * y] as const);
  const set = (index: number) => (value: number) => setM((old) => old.map((v, i) => (i === index ? value : v)) as Matrix);
  const verdict = Math.abs(det) < 1e-9
    ? t(lang, "det = 0: ngôi nhà bị ép thành đoạn thẳng hoặc một điểm. Không có phép biến đổi ngược.", "det = 0: the house collapses to a segment or a point. There is no inverse.")
    : det < 0
      ? t(lang, `det âm: nhà bị lật như soi gương, diện tích nhân ${num(Math.abs(det), lang)} lần.`, `Negative det: the house is mirrored and its area is multiplied by ${num(Math.abs(det), lang)}.`)
      : t(lang, `det dương: không lật, diện tích nhân ${num(det, lang)} lần.`, `Positive det: no flip, area multiplied by ${num(det, lang)}.`);

  return (
    <>
      <p>{t(lang,
        "Một ma trận 2×2 đưa mỗi điểm (x, y) đến (ax + by, cx + dy). Kéo bốn con số và xem ngôi nhà bị bóp méo ra sao.",
        "A 2×2 matrix sends each point (x, y) to (ax + by, cx + dy). Move the four numbers and watch the house change.")}</p>
      <div className="chips">
        {PRESETS.map((preset) => (
          <button key={preset.en} type="button" aria-pressed={preset.m.every((v, i) => v === m[i])} onClick={() => setM(preset.m)}>
            {t(lang, preset.vi, preset.en)}
          </button>
        ))}
      </div>
      <div className="dd-split">
        <svg className="dd-svg dd-square" viewBox="0 0 300 300" role="img" aria-label={`${t(lang, "Ngôi nhà gốc (nét đứt) và ảnh của nó.", "The original house (dashed) and its image.")} ${verdict}`}>
          {Array.from({ length: 15 }, (_, i) => i - 7).map((k) => (
            <g key={k}>
              <line className="dd-grid" x1={worldX(k)} x2={worldX(k)} y1="0" y2="300" />
              <line className="dd-grid" y1={worldY(k)} y2={worldY(k)} x1="0" x2="300" />
            </g>
          ))}
          <line className="dd-axis" x1="0" x2="300" y1="150" y2="150" />
          <line className="dd-axis" y1="0" y2="300" x1="150" x2="150" />
          <polygon className="dd-ghost" points={outline(HOUSE)} />
          <polygon className="dd-shape" points={outline(image)} />
          <line className="dd-vec" x1={worldX(0)} y1={worldY(0)} x2={worldX(a)} y2={worldY(c)} />
          <line className="dd-vec2" x1={worldX(0)} y1={worldY(0)} x2={worldX(b)} y2={worldY(d)} />
          <circle className="dd-vec-tip" cx={worldX(a)} cy={worldY(c)} r="4" />
          <circle className="dd-vec2-tip" cx={worldX(b)} cy={worldY(d)} r="4" />
        </svg>
        <div>
          <Range label="a" value={a} min={-2} max={2} step={0.25} text={num(a, lang)} onChange={set(0)} />
          <Range label="b" value={b} min={-2} max={2} step={0.25} text={num(b, lang)} onChange={set(1)} />
          <Range label="c" value={c} min={-2} max={2} step={0.25} text={num(c, lang)} onChange={set(2)} />
          <Range label="d" value={d} min={-2} max={2} step={0.25} text={num(d, lang)} onChange={set(3)} />
        </div>
      </div>
      <p className="dd-formula">
        <MathText text={`$\\begin{pmatrix}${tex(a, lang)}&${tex(b, lang)}\\\\${tex(c, lang)}&${tex(d, lang)}\\end{pmatrix},\\qquad\\det=ad-bc=${tex(det, lang, 4)}$`} />
      </p>
      <p className="dd-verdict" role="status">{verdict}</p>
      <p className="dd-note">{t(lang,
        "Hai đoạn màu xuất phát từ gốc là ảnh của hai vectơ đơn vị: cột thứ nhất (a, c) và cột thứ hai (b, d).",
        "The two coloured segments from the origin are the images of the unit vectors: the first column (a, c) and the second (b, d).")}</p>
    </>
  );
}

/* ── 11. Fetching water on the way ─────────────────────────────── */

const mapX = (x: number) => 104 + x * 24;
const mapY = (y: number) => 140 - y * 24;

export function RiverDrink({ lang }: { lang: Lang }) {
  const [x, setX] = useState(1.5);
  const [reveal, setReveal] = useState(false);
  const [ax, ay] = RIVER.a;
  const [bx, by] = RIVER.b;
  const pa = Math.hypot(x - ax, ay);
  const pb = Math.hypot(bx - x, by);
  const total = riverPath(x);
  const best = Math.abs(x - RIVER_BEST) < 0.01;
  return (
    <>
      <p>{t(lang,
        "Từ nhà A, bạn ghé sông lấy nước rồi đi đến trại B. A cách sông 3 km, B cách sông 5 km, hai chân đường vuông góc cách nhau 6 km (số giả định). Ghé chỗ nào thì quãng đường ngắn nhất?",
        "From house A you stop at the river for water, then walk to camp B. A is 3 km from the river, B is 5 km, and their feet on the bank are 6 km apart (assumed). Where should you stop?")}</p>
      <Range label={t(lang, "Điểm lấy nước P (km dọc sông)", "Stop P (km along the river)")} value={x} min={0} max={8} step={0.05} text={`${num(x, lang)} km`} onChange={setX} />
      <svg className="dd-svg" viewBox="0 0 400 280" role="img" aria-label={t(lang, `Đường đi A → P → B dài ${num(total, lang)} km.`, `The path A → P → B is ${num(total, lang)} km long.`)}>
        <line className="dd-river" x1="0" x2="400" y1={mapY(0)} y2={mapY(0)} />
        {reveal ? <line className="dd-limit" x1={mapX(ax)} y1={mapY(ay)} x2={mapX(bx)} y2={mapY(-by)} /> : null}
        <line className="dd-ghost-line" x1={mapX(x)} y1={mapY(0)} x2={mapX(bx)} y2={mapY(-by)} />
        <polyline className="dd-curve" points={`${mapX(ax)},${mapY(ay)} ${mapX(x)},${mapY(0)} ${mapX(bx)},${mapY(by)}`} />
        <circle className="dd-point" cx={mapX(ax)} cy={mapY(ay)} r="6" />
        <circle className="dd-point" cx={mapX(bx)} cy={mapY(by)} r="6" />
        <circle className="dd-ghost-point" cx={mapX(bx)} cy={mapY(-by)} r="6" />
        <circle className="dd-ball" cx={mapX(x)} cy={mapY(0)} r="7" />
        <text x={mapX(ax) - 10} y={mapY(ay) - 8} textAnchor="end">A</text>
        <text x={mapX(bx) + 10} y={mapY(by) - 6}>B</text>
        <text x={mapX(bx) + 10} y={mapY(-by) + 4}>B′</text>
        <text x={mapX(x)} y={mapY(0) - 12} textAnchor="middle">P</text>
      </svg>
      <div className="chips">
        <button type="button" onClick={() => { setReveal(true); setX(RIVER_BEST); }}>{t(lang, "Mở mẹo soi gương", "Show the mirror trick")}</button>
      </div>
      <Stats>
        <Stat label="PA">{num(pa, lang)} km</Stat>
        <Stat label="PB">{num(pb, lang)} km</Stat>
        <Stat label={t(lang, "Tổng PA + PB", "Total PA + PB")} tone={best ? "ok" : undefined}>{num(total, lang, 3)} km</Stat>
      </Stats>
      <p className="dd-verdict" role="status">
        {best
          ? t(lang, "Ngắn nhất: 10 km, khi P cách chân A 2,25 km (x = 3,25).", "The shortest: 10 km, with P 2.25 km past A's foot (x = 3.25).")
          : t(lang, "Thử dịch P: tổng quãng đường còn giảm được.", "Move P: the total can still go down.")}
      </p>
      {reveal ? (
        <p>{t(lang,
          "Lấy B′ đối xứng với B qua sông thì PB = PB′. Vậy PA + PB = PA + PB′, ngắn nhất khi A, P, B′ thẳng hàng. Đoạn AB′ dài √(6² + 8²) = 10 km.",
          "Reflect B across the river to B′, then PB = PB′. So PA + PB = PA + PB′, shortest when A, P, B′ line up. AB′ is √(6² + 8²) = 10 km long.")}</p>
      ) : null}
    </>
  );
}

/* ── 12. One big pizza or two small ones ───────────────────────── */

export function Pizza({ lang }: { lang: Lang }) {
  const [big, setBig] = useState(30);
  const [small, setSmall] = useState(20);
  const one = circleArea(big);
  const two = 2 * circleArea(small);
  const gap = ((Math.max(one, two) / Math.min(one, two)) - 1) * 100;
  const equal = Math.abs(one - two) / one < 0.005;
  return (
    <>
      <p>{t(lang,
        "Giá như nhau: lấy một bánh đường kính D hay hai bánh đường kính d? Mắt thì dễ bị lừa, diện tích thì không.",
        "Same price: one pizza of diameter D or two of diameter d? Eyes are easy to fool; areas are not.")}</p>
      <Range label={t(lang, "Đường kính bánh lớn D", "Big diameter D")} value={big} min={20} max={45} step={1} text={`${big} cm`} onChange={(v) => { setBig(v); setSmall(Math.min(small, v - 1)); }} />
      <Range label={t(lang, "Đường kính mỗi bánh nhỏ d", "Small diameter d")} value={small} min={10} max={Math.min(30,big - 1)} step={1} text={`${small} cm`} onChange={setSmall} />
      <svg className="dd-svg" viewBox="0 0 400 165" role="img" aria-label={t(lang, "Một bánh lớn và hai bánh nhỏ vẽ đúng tỉ lệ.", "One big pizza and two small ones, drawn to scale.")}>
        <circle className="dd-pizza" cx="75" cy="75" r={big * 1.5} />
        <circle className="dd-pizza" cx="230" cy="75" r={small * 1.5} />
        <circle className="dd-pizza" cx="335" cy="75" r={small * 1.5} />
        <text x="75" y="160" textAnchor="middle">D = {big} cm</text>
        <text x="282" y="160" textAnchor="middle">{t(lang, "2 bánh, d", "2 pizzas, d")} = {small} cm</text>
      </svg>
      <Stats>
        <Stat label={t(lang, "Một bánh lớn", "One big")} tone={!equal && one > two ? "ok" : undefined}>{num(one, lang, 1)} cm²</Stat>
        <Stat label={t(lang, "Hai bánh nhỏ", "Two small")} tone={!equal && two > one ? "ok" : undefined}>{num(two, lang, 1)} cm²</Stat>
      </Stats>
      <p className="dd-verdict" role="status">
        {equal
          ? t(lang, "Gần như bằng nhau.", "Practically equal.")
          : one > two
            ? t(lang, `Lấy bánh lớn: nhiều hơn ${num(gap, lang, 1)}%.`, `Take the big one: ${num(gap, lang, 1)}% more.`)
            : t(lang, `Lấy hai bánh nhỏ: nhiều hơn ${num(gap, lang, 1)}%.`, `Take the two small ones: ${num(gap, lang, 1)}% more.`)}
      </p>
      <p className="dd-formula">
        <MathText text={t(lang,
          `Hòa nhau khi $2\\cdot\\dfrac{\\pi d^2}{4}=\\dfrac{\\pi D^2}{4}$, tức $d=\\dfrac{D}{\\sqrt2}\\approx ${tex(big / Math.SQRT2, lang, 1)}$ cm.`,
          `They tie when $2\\cdot\\dfrac{\\pi d^2}{4}=\\dfrac{\\pi D^2}{4}$, that is $d=\\dfrac{D}{\\sqrt2}\\approx ${tex(big / Math.SQRT2, lang, 1)}$ cm.`)} />
      </p>
      <p className="dd-note">{t(lang,
        "Khi phóng to hoặc thu nhỏ đồng dạng theo tỉ lệ k > 0, diện tích nhân k² và thể tích nhân k³.",
        "Multiply lengths by k and area grows by k², volume by k³.")}</p>
    </>
  );
}
