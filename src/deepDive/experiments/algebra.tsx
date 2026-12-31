import { useState } from "react";
import { useCalm, useClock } from "../../labs/clock.ts";
import type { Lang } from "../../lib/math.ts";
import { t } from "../../lib/text.ts";
import { MathText } from "../../ui/MathText.tsx";
import { G, PAPER_MM, SHOT, bounceDistance, bounceDistanceAfter, bounceTime, firstFoldAbove, foldHeight, isBasket, means, shotHeight } from "../math.ts";
import { big, num, tex } from "./format.ts";
import { Range, Stat, Stats } from "./shared.tsx";

/* ── 1. Basketball ──────────────────────────────────────────────── */

const courtX = (x: number) => 30 + x * 90;
const courtY = (y: number) => 280 - y * 38;

export function QuadraticShot({ lang }: { lang: Lang }) {
  const [angle, setAngle] = useState(50);
  const [speed, setSpeed] = useState(7.5);
  const [playing, setPlaying] = useState(false);
  const [u, setU] = useState(0);
  const calm = useCalm();
  useClock(playing, 1100, false, setU, () => setPlaying(false));

  const path: [number, number][] = [];
  for (let i = 0; i <= 120; i += 1) {
    const x = (6 * i) / 120;
    const y = shotHeight(x, angle, speed);
    if (y < 0) break;
    path.push([x, y]);
  }
  const endX = Math.min(SHOT.d, path[path.length - 1]![0]);
  const ballX = endX * u;
  const ballY = shotHeight(ballX, angle, speed);
  const curve = path.map(([x, y]) => `${courtX(x).toFixed(1)},${courtY(y).toFixed(1)}`).join(" ");

  const radians = (angle * Math.PI) / 180;
  const linear = Math.tan(radians);
  const quadratic = G / (2 * speed * speed * Math.cos(radians) ** 2);
  const peakX = linear / (2 * quadratic);
  const peakY = SHOT.h0 + (linear * linear) / (4 * quadratic);

  const atRim = shotHeight(SHOT.d, angle, speed);
  const basket = isBasket(angle, speed);
  const verdict = basket
    ? t(lang, "Vào rổ!", "Basket!")
    : atRim > SHOT.hoop + SHOT.tolerance
      ? t(lang, "Bay quá cao.", "Too high.")
      : atRim < SHOT.hoop - SHOT.tolerance
        ? t(lang, "Hụt, không tới được miệng rổ.", "Short of the rim.")
        : t(lang, "Bóng còn đang đi lên nên không tính.", "Still rising at the rim, so it does not count.");

  const throwBall = (nextAngle: number, nextSpeed: number) => {
    setAngle(nextAngle);
    setSpeed(nextSpeed);
    setPlaying(false);
    setU(0);
  };

  return (
    <>
      <p>{t(lang,
        "Bạn ném từ độ cao 2 m, rổ cách 4,2 m và cao 3,05 m (số giả định, bỏ qua sức cản không khí). Chỉnh góc và vận tốc cho bóng rơi vào rổ.",
        "You throw from 2 m at a hoop 4.2 m away and 3.05 m high (assumed, no air resistance). Tune the angle and speed to sink it.")}</p>
      <Range label={t(lang, "Góc ném", "Launch angle")} value={angle} min={30} max={70} step={1} text={`${angle}°`} onChange={(v) => throwBall(v, speed)} />
      <Range label={t(lang, "Vận tốc ném", "Launch speed")} value={speed} min={5} max={10} step={0.05} text={`${num(speed, lang)} m/s`} onChange={(v) => throwBall(angle, v)} />
      <svg className="dd-svg" viewBox="0 0 600 300" role="img" aria-label={`${t(lang, "Đường bay của bóng.", "The ball's flight path.")} ${verdict}`}>
        <line x1="0" x2="600" y1={courtY(0)} y2={courtY(0)} className="dd-axis" />
        <g className="dd-player">
          <circle cx={courtX(0)} cy={courtY(1.75)} r="7" />
          <path d={`M${courtX(0)} ${courtY(1.55)}V${courtY(0.8)}L${courtX(-0.1)} ${courtY(0)}M${courtX(0)} ${courtY(0.8)}L${courtX(0.1)} ${courtY(0)}M${courtX(0)} ${courtY(1.45)}L${courtX(0.05)} ${courtY(1.95)}`} />
        </g>
        <path className="dd-board" d={`M${courtX(SHOT.d + 0.35)} ${courtY(3.95)}V${courtY(2.9)}M${courtX(SHOT.d + 0.35)} ${courtY(2.9)}V${courtY(0)}`} />
        <line className="dd-rim" x1={courtX(SHOT.d - 0.23)} x2={courtX(SHOT.d + 0.23)} y1={courtY(SHOT.hoop)} y2={courtY(SHOT.hoop)} />
        <polyline className="dd-curve" points={curve} />
        <circle className="dd-ball" cx={courtX(ballX)} cy={courtY(ballY)} r="10" />
      </svg>
      <div className="chips">
        <button type="button" disabled={playing} onClick={() => { setU(calm ? 1 : 0); setPlaying(!calm); }}>{t(lang, "Ném!", "Throw!")}</button>
        <button type="button" onClick={() => throwBall(50, 7.3)}>{t(lang, "Gợi ý một cú đẹp", "Show a good throw")}</button>
      </div>
      <p className={basket ? "dd-verdict is-ok" : "dd-verdict"} role="status">{verdict}</p>
      <p className="dd-formula">
        <MathText text={`$y\\approx ${SHOT.h0}+${tex(linear, lang)}x-${tex(quadratic, lang, 3)}x^2$`} />
      </p>
      <Stats>
        <Stat label={t(lang, "Đỉnh parabol", "Vertex")}>{t(lang, `cao ${num(peakY, lang)} m, cách ${num(peakX, lang)} m`, `${num(peakY, lang)} m high, ${num(peakX, lang)} m out`)}</Stat>
        <Stat label={t(lang, "Độ cao khi tới rổ", "Height at the hoop")} tone={basket ? "ok" : undefined}>
          {atRim < 0 ? t(lang, "chạm đất trước", "hits the floor first") : `${num(atRim, lang)} m`}
        </Stat>
      </Stats>
      <p className="dd-note">{t(lang,
        "Trò chơi tính là vào khi bóng đang rơi và cách miệng rổ không quá 12 cm.",
        "The game counts a basket when the ball is falling and within 12 cm of the rim height.")}</p>
    </>
  );
}

/* ── 2. Four means ─────────────────────────────────────────────── */

export function IneqSpeeds({ lang }: { lang: Lang }) {
  const [a, setA] = useState(40);
  const [b, setB] = useState(60);
  const m = means(a, b);
  const rows = [
    { key: "HM", name: t(lang, "Điều hòa", "Harmonic"), formula: "$\\dfrac{2ab}{a+b}$", value: m.hm },
    { key: "GM", name: t(lang, "Nhân", "Geometric"), formula: "$\\sqrt{ab}$", value: m.gm },
    { key: "AM", name: t(lang, "Cộng", "Arithmetic"), formula: "$\\dfrac{a+b}{2}$", value: m.am },
    { key: "QM", name: t(lang, "Toàn phương", "Quadratic"), formula: "$\\sqrt{\\dfrac{a^2+b^2}{2}}$", value: m.qm },
  ];
  return (
    <>
      <p>{t(lang,
        "Chọn hai tốc độ a và b. Bốn kiểu “trung bình” luôn đứng theo đúng một thứ tự.",
        "Pick two speeds a and b. The four kinds of average always line up in the same order.")}</p>
      <Range label={t(lang, "Tốc độ a", "Speed a")} value={a} min={10} max={100} step={5} text={`${a} km/h`} onChange={setA} />
      <Range label={t(lang, "Tốc độ b", "Speed b")} value={b} min={10} max={100} step={5} text={`${b} km/h`} onChange={setB} />
      <ul className="dd-bars">
        {rows.map((row) => (
          <li key={row.key}>
            <span className="dd-bar-name">{row.name} <MathText text={row.formula} /></span>
            <span className="dd-bar-track"><span className="dd-bar-fill" style={{ width: `${(row.value / Math.max(a, b)) * 100}%` }} /></span>
            <strong>{num(row.value, lang)}</strong>
          </li>
        ))}
      </ul>
      <p className="dd-verdict" role="status">
        {a === b
          ? t(lang, "a = b: bốn trung bình bằng nhau, đúng lúc dấu bằng xảy ra.", "a = b: all four agree, exactly the equality case.")
          : t(lang,
              `Đi và về cùng quãng đường thì tốc độ trung bình là ${num(m.hm, lang)} km/h (điều hòa). Chạy hai khoảng thời gian bằng nhau thì là ${num(m.am, lang)} km/h (cộng).`,
              `Same distance out and back: the average is ${num(m.hm, lang)} km/h (harmonic). Equal times at each speed: ${num(m.am, lang)} km/h (arithmetic).`)}
      </p>
    </>
  );
}

/* ── 3. Folding paper ──────────────────────────────────────────── */

function lengthText(metres: number, lang: Lang): string {
  if (metres < 0.01) return `${num(metres * 1000, lang)} mm`;
  if (metres < 1) return `${num(metres * 100, lang, 1)} cm`;
  if (metres < 1000) return `${num(metres, lang)} m`;
  if (metres < 100e3) return `${num(metres / 1000, lang)} km`;
  return `${big(metres / 1000, lang)} km`;
}

const MARKS = [
  { metres: 1.7, vi: "Cao hơn một người 1,7 m", en: "Taller than a 1.7 m person" },
  { metres: 8849, vi: "Vượt đỉnh Everest (8 849 m)", en: "Above Everest (8,849 m)" },
  { metres: 400e3, vi: "Vượt độ cao trạm vũ trụ (khoảng 400 km)", en: "Above the space station (about 400 km)" },
  { metres: 384400e3, vi: "Chạm Mặt Trăng (khoảng 384 400 km)", en: "Reaching the Moon (about 384,400 km)" },
];

const logX = (metres: number) => 20 + ((Math.log10(metres) + 4) / 14) * 560;

export function FoldPaper({ lang }: { lang: Lang }) {
  const [folds, setFolds] = useState(10);
  const height = foldHeight(folds);
  return (
    <>
      <p>{t(lang,
        `Tờ giấy dày ${String(PAPER_MM).replace(".", ",")} mm (giả định). Mỗi lần gấp đôi, độ dày nhân hai. Kéo thử xem bao giờ tới Mặt Trăng.`,
        `A sheet ${PAPER_MM} mm thick (assumed). Each fold doubles the thickness. Drag to see when it reaches the Moon.`)}</p>
      <Range label={t(lang, "Số lần gấp", "Number of folds")} value={folds} min={0} max={45} step={1} text={String(folds)} onChange={setFolds} />
      <p className="dd-big" role="status">{lengthText(height, lang)}</p>
      <p className="dd-note"><MathText text={`$${lang === "en" ? "0.1" : "0{,}1"}\\,\\text{mm}\\times 2^{${folds}}$`} /></p>
      <svg className="dd-svg" viewBox="0 0 600 90" role="img" aria-label={t(lang, "Thang logarit: mỗi lần gấp nhích thêm một bước bằng nhau.", "Log scale: every fold moves one equal step.")}>
        <line x1="20" x2="580" y1="50" y2="50" className="dd-axis" />
        {MARKS.map((mark, i) => (
          <g key={mark.metres}>
            <line x1={logX(mark.metres)} x2={logX(mark.metres)} y1="40" y2="60" className="dd-tick" />
            <text x={logX(mark.metres)} y={i % 2 ? 80 : 30} textAnchor="middle">{[`${num(1.7, lang)} m`, "Everest", "400 km", t(lang, "Trăng", "Moon")][i]}</text>
          </g>
        ))}
        <circle className="dd-ball" cx={logX(height)} cy="50" r="9" />
      </svg>
      <p className="dd-note">{t(lang, "Thang trên là thang logarit: mỗi lần gấp chỉ nhích đúng một bước.", "That ruler is logarithmic: every fold is one equal step.")}</p>
      <ul className="dd-marks">
        {MARKS.map((mark) => (
          <li key={mark.metres} data-done={height > mark.metres || undefined}>
            <span aria-hidden="true">{height > mark.metres ? "✓" : "○"}</span> {t(lang, mark.vi, mark.en)}
            {t(lang, `: từ lần gấp thứ ${firstFoldAbove(mark.metres)}`, `: from fold ${firstFoldAbove(mark.metres)}`)}
          </li>
        ))}
      </ul>
      <p className="dd-note">{t(lang, "Giấy thật chỉ gấp được vài lần: đây là phép nhân đôi, không phải thủ công.", "Real paper folds only a few times: this is about doubling, not craft.")}</p>
    </>
  );
}

/* ── 4. A bouncing ball ────────────────────────────────────────── */

export function BounceBall({ lang }: { lang: Lang }) {
  const [h, setH] = useState(10);
  const [r, setR] = useState(0.5);
  const [shown, setShown] = useState(4);
  const total = bounceTime(h, r);
  const fall = Math.sqrt((2 * h) / G);

  const timeX = (s: number) => 20 + (s / total) * 560;
  const heightY = (y: number) => 190 - (y / h) * 170;
  const points: string[] = [];
  for (let i = 0; i <= 20; i += 1) {
    const s = (fall * i) / 20;
    points.push(`${timeX(s).toFixed(1)},${heightY(h - (G * s * s) / 2).toFixed(1)}`);
  }
  let start = fall;
  // Draw bounces until each is too short to see; the last stretch along the floor stands for the rest.
  for (let k = 1; k <= 200; k += 1) {
    const peak = h * r ** k;
    const duration = 2 * fall * Math.sqrt(r) ** k;
    if (duration < total / 600) break;
    for (let i = 1; i <= 16; i += 1) {
      const u = i / 16;
      points.push(`${timeX(start + u * duration).toFixed(1)},${heightY(peak * (1 - (2 * u - 1) ** 2)).toFixed(1)}`);
    }
    start += duration;
  }
  points.push(`${timeX(total).toFixed(1)},${heightY(0).toFixed(1)}`);

  return (
    <>
      <p>{t(lang,
        "Thả bóng từ độ cao h; mỗi lần nảy nó lên lại một tỉ lệ r của độ cao trước (mô hình giả định, bỏ qua sức cản không khí). Nảy vô số lần mà vẫn dừng sau hữu hạn giây!",
        "Drop a ball from height h; each bounce reaches a fraction r of the previous height (a model, no air resistance). It bounces infinitely often yet stops in finite time!")}</p>
      <Range label={t(lang, "Độ cao thả h", "Drop height h")} value={h} min={1} max={20} step={1} text={`${h} m`} onChange={setH} />
      <Range label={t(lang, "Tỉ lệ nảy r", "Bounce ratio r")} value={r} min={0.1} max={0.9} step={0.05} text={num(r, lang)} onChange={setR} />
      <Range label={t(lang, "Đã tính đến lần nảy thứ", "Bounces counted")} value={shown} min={1} max={30} step={1} text={String(shown)} onChange={setShown} />
      <svg className="dd-svg" viewBox="0 0 600 210" role="img" aria-label={t(lang, "Độ cao của bóng theo thời gian.", "Ball height over time.")}>
        <line x1="20" x2="580" y1="190" y2="190" className="dd-axis" />
        <polyline className="dd-curve" points={points.join(" ")} />
        <line x1={timeX(total)} x2={timeX(total)} y1="20" y2="190" className="dd-limit" />
        <text x={timeX(total) - 6} y="32" textAnchor="end">{num(total, lang)} s</text>
      </svg>
      <Stats>
        <Stat label={t(lang, `Quãng đường sau ${shown} lần nảy`, `Distance after ${shown} bounces`)}>{num(bounceDistanceAfter(h, r, shown), lang, 3)} m</Stat>
        <Stat label={t(lang, "Giới hạn khi nảy mãi", "Limit as it bounces forever")} tone="ok">{num(bounceDistance(h, r), lang, 3)} m</Stat>
        <Stat label={t(lang, "Tổng thời gian", "Total time")}>{num(total, lang)} s</Stat>
      </Stats>
      <p className="dd-formula"><MathText text={t(lang, "$s=h\\,\\dfrac{1+r}{1-r}$ (cấp số nhân lùi vô hạn, vì $0<r<1$)", "$s=h\\,\\dfrac{1+r}{1-r}$ (an infinite geometric sum, since $0<r<1$)")} /></p>
    </>
  );
}
