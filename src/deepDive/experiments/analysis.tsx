import { useMemo, useRef, useState } from "react";
import { useCalm, useClock } from "../../labs/clock.ts";
import type { Lang } from "../../lib/math.ts";
import { freshSeed, mulberry32 } from "../../lib/prng.ts";
import { t } from "../../lib/text.ts";
import { MathText } from "../../ui/MathText.tsx";
import { BOX, BOX_BEST, LOSS_LIMIT, WHEEL, boxVolume, descend, growth, lossAt, riemann, shareAbove, slopeAt, wheelHeight } from "../math.ts";
import { big, num, tex } from "./format.ts";
import { Range, Stat, Stats } from "./shared.tsx";

/* ── 5. Ferris wheel ───────────────────────────────────────────── */

const SCALE = 4.5;
const GROUND = 209;
const liftY = (metres: number) => GROUND - metres * SCALE;
const timeX = (minutes: number) => 250 + minutes * 17;

export function FerrisWheel({ lang }: { lang: Lang }) {
  const [time, setTime] = useState(0);
  const [level, setLevel] = useState(32);
  const [playing, setPlaying] = useState(false);
  const start = useRef(0);
  const calm = useCalm();
  useClock(playing, 12000, true, (u) => setTime((start.current + u * 20) % 20));

  const angle = (2 * Math.PI * time) / WHEEL.period;
  const height = wheelHeight(time);
  const radius = WHEEL.radius * SCALE;
  const hubY = liftY(WHEEL.centre);
  const cabinX = 110 + radius * Math.sin(angle);
  const cabinY = hubY + radius * Math.cos(angle);

  let curve = "";
  let above = "";
  let open = false;
  for (let i = 0; i <= 400; i += 1) {
    const minutes = i / 20;
    const h = wheelHeight(minutes);
    const point = `${timeX(minutes).toFixed(1)} ${liftY(h).toFixed(1)}`;
    curve += `${i ? "L" : "M"}${point}`;
    if (h > level) {
      above += `${open ? "L" : "M"}${point}`;
      open = true;
    } else open = false;
  }
  const share = shareAbove(level);

  return (
    <>
      <p>{t(lang,
        "Đu quay bán kính 20 m, tâm cao 22 m, quay một vòng hết 10 phút (số giả định). Cabin của bạn xuất phát ở điểm thấp nhất, cách đất 2 m.",
        "A wheel of radius 20 m with its centre 22 m up turns once every 10 minutes (assumed). Your cabin starts at the bottom, 2 m above the ground.")}</p>
      <Range label={t(lang, "Thời gian", "Time")} value={time} min={0} max={20} step={0.1} text={t(lang, `${num(time, lang, 1)} phút`, `${num(time, lang, 1)} min`)} onChange={(v) => { setPlaying(false); setTime(v); }} />
      <Range label={t(lang, "Mức độ cao H", "Height level H")} value={level} min={2} max={42} step={1} text={`${level} m`} onChange={setLevel} />
      <svg className="dd-svg" viewBox="0 0 600 232" role="img" aria-label={t(lang, "Đu quay và đồ thị độ cao theo thời gian.", "The wheel and its height over time.")}>
        <line x1="0" x2="600" y1={GROUND} y2={GROUND} className="dd-axis" />
        <path className="dd-wheel" d={`M70 ${GROUND}L110 ${hubY}L150 ${GROUND}`} />
        <circle className="dd-wheel" cx="110" cy={hubY} r={radius} />
        {Array.from({ length: 8 }, (_, i) => (
          <line key={i} className="dd-spoke" x1="110" y1={hubY} x2={110 + radius * Math.sin((i * Math.PI) / 4)} y2={hubY + radius * Math.cos((i * Math.PI) / 4)} />
        ))}
        <line className="dd-limit" x1="10" x2="590" y1={liftY(level)} y2={liftY(level)} />
        <text x="590" y={level >= 39 ? liftY(level) + 19 : liftY(level) - 5} textAnchor="end">H = {level} m</text>
        <path className="dd-curve" d={curve} />
        {above ? <path className="dd-hot" d={above} /> : null}
        <line className="dd-link" x1={cabinX} y1={cabinY} x2={timeX(time)} y2={cabinY} />
        <circle className="dd-ball" cx={cabinX} cy={cabinY} r="8" />
        <circle className="dd-ball" cx={timeX(time)} cy={cabinY} r="5" />
        {[0, 10, 20].map((minute) => (
          <text key={minute} x={timeX(minute)} y={GROUND + 19} textAnchor={minute === 20 ? "end" : "middle"}>{t(lang, `${minute} ph`, `${minute} min`)}</text>
        ))}
      </svg>
      {calm ? null : (
        <div className="chips">
          <button type="button" aria-pressed={playing} onClick={() => { start.current = time; setPlaying(!playing); }}>
            {playing ? t(lang, "Dừng", "Pause") : t(lang, "Cho quay", "Spin")}
          </button>
        </div>
      )}
      <Stats>
        <Stat label={t(lang, "Độ cao lúc này", "Height now")}>{num(height, lang, 1)} m</Stat>
        <Stat label={t(lang, "Mỗi vòng ở cao hơn H", "Time above H per turn")} tone="ok">
          {t(lang, `${num(share * WHEEL.period, lang)} phút (${num(share * 100, lang, 1)}%)`, `${num(share * WHEEL.period, lang)} min (${num(share * 100, lang, 1)}%)`)}
        </Stat>
      </Stats>
      <p className="dd-formula"><MathText text={`$h(t)=22-20\\cos\\dfrac{\\pi t}{5},\\qquad h>H\\iff\\cos\\dfrac{\\pi t}{5}<\\dfrac{22-H}{20}$`} /></p>
    </>
  );
}

/* ── 6. Compounding towards e ──────────────────────────────────── */

const PERIODS = [
  [1, "Mỗi năm", "Yearly"],
  [2, "Mỗi 6 tháng", "Half-yearly"],
  [4, "Mỗi quý", "Quarterly"],
  [12, "Mỗi tháng", "Monthly"],
  [52, "Mỗi tuần", "Weekly"],
  [365, "Mỗi ngày", "Daily"],
  [8760, "Mỗi giờ", "Hourly"],
  [31536000, "Mỗi giây", "Every second"],
] as const;

export function Compounding({ lang }: { lang: Lang }) {
  const [percent, setPercent] = useState(6);
  const rate = percent / 100;
  const limit = Math.exp(rate);
  return (
    <>
      <p>{t(lang,
        "Gửi 100 triệu đồng trong một năm (giả định). Ngân hàng chia lãi suất r cho n lần và cộng lãi vào gốc sau mỗi lần. Chia càng nhỏ thì càng được nhiều, nhưng không vượt nổi một cái trần.",
        "Deposit 100 million dong for a year (assumed). The rate r is split into n periods and interest is added after each. More periods pay more, yet never past one ceiling.")}</p>
      <Range label={t(lang, "Lãi suất năm r", "Yearly rate r")} value={percent} min={1} max={100} step={1} text={`${percent}%`} onChange={setPercent} />
      <div className="chips">
        <button type="button" aria-pressed={percent === 6} onClick={() => setPercent(6)}>r = 6%</button>
        <button type="button" aria-pressed={percent === 100} onClick={() => setPercent(100)}>{t(lang, "r = 100%: tìm số e", "r = 100%: meet e")}</button>
      </div>
      <div className="dd-scroll">
        <table className="dd-table">
          <thead>
            <tr>
              <th scope="col">{t(lang, "Ghép lãi", "Compounded")}</th>
              <th scope="col">{t(lang, "Sau 1 năm (triệu)", "After a year (million)")}</th>
              <th scope="col">{t(lang, "Còn thiếu so với trần (đồng)", "Short of the ceiling (dong)")}</th>
            </tr>
          </thead>
          <tbody>
            {PERIODS.map(([n, vi, en]) => {
              const value = growth(rate, n);
              const gap = (limit - value) * 1e8;
              return (
                <tr key={n}>
                  <th scope="row">{t(lang, vi, en)}</th>
                  <td>{num(value * 100, lang, 4)}</td>
                  <td>{gap < 0.5 ? "< 1" : big(gap, lang)}</td>
                </tr>
              );
            })}
            <tr className="dd-limit-row">
              <th scope="row">{t(lang, "Liên tục (cái trần)", "Continuously (the ceiling)")}</th>
              <td>{num(limit * 100, lang, 4)}</td>
              <td>0</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="dd-formula"><MathText text={`$\\displaystyle\\lim_{n\\to\\infty}\\left(1+\\frac{r}{n}\\right)^{n}=e^{r}$`} /></p>
      {percent === 100 ? (
        <p className="dd-verdict is-ok" role="status">{t(lang,
          "Với r = 100%, trần là 100·e ≈ 271,83 triệu. Số e sinh ra chính ở đây.",
          "At r = 100% the ceiling is 100·e ≈ 271.83 million. That is where the number e comes from.")}</p>
      ) : null}
    </>
  );
}

/* ── 7. Gradient descent ───────────────────────────────────────── */

const lossX = (x: number) => 20 + ((x + 2.3) / 4.6) * 560;
const lossY = (y: number) => 20 + ((10 - y) / 16) * 240;

export function GradientDescent({ lang }: { lang: Lang }) {
  const [x0, setX0] = useState(1.8);
  const [rate, setRate] = useState(0.05);
  const [steps, setSteps] = useState(0);
  const path = descend(x0, rate, steps);
  const x = path[path.length - 1]!;
  const slope = slopeAt(x);
  const gone = Math.abs(x) > LOSS_LIMIT;

  const curve = Array.from({ length: 116 }, (_, i) => {
    const at = -2.3 + (4.6 * i) / 115;
    return `${lossX(at).toFixed(1)},${lossY(lossAt(at)).toFixed(1)}`;
  }).join(" ");
  const seen = path.filter((p) => Math.abs(p) <= 2.3);
  const half = Math.min(0.6, 2.5 / Math.sqrt(1 + slope * slope));

  let message: string;
  if (gone) message = t(lang, "Bước quá dài: điểm bay khỏi khung. Giảm η rồi thử lại.", "The step is too long: the point flew out. Lower η and retry.");
  else if (steps === 0) message = t(lang, "Bấm “Một bước” để trượt xuống dốc.", "Press “One step” to slide downhill.");
  else if (Math.abs(slope) < 0.01 && Math.abs(x) < 0.5)
    message = t(lang, "Đạo hàm gần 0 nhưng ở đây là lân cận cực đại. Nhìn dấu của độ dốc ở hai bên.", "The derivative is near zero here, close to a local maximum. Check the slope on both sides.");
  else if (Math.abs(slope) < 0.01)
    message = x > 0
      ? t(lang, "Đứng yên ở đáy nông bên phải, x ≈ 1,35. Đây chỉ là cực tiểu địa phương; đáy sâu hơn nằm bên trái.", "Settled in the shallow valley on the right, x ≈ 1.35. Only a local minimum; a deeper one lies on the left.")
      : t(lang, "Xuống đúng đáy sâu nhất, x ≈ −1,47: giá trị nhỏ nhất của f.", "Reached the deepest valley, x ≈ −1.47: the smallest value of f.");
  else if (path.length > 2 && slopeAt(path[path.length - 2]!) * slope < 0)
    message = t(lang, "Đang nhảy qua nhảy lại quanh đáy: bước hơi dài.", "Hopping back and forth across a valley: the step is a bit long.");
  else message = t(lang, "Đang đi xuống dốc, ngược chiều đạo hàm.", "Heading downhill, against the derivative.");

  const restart = (nextX: number, nextRate: number) => {
    setX0(nextX);
    setRate(nextRate);
    setSteps(0);
  };

  return (
    <>
      <p>{t(lang,
        "Đây là cách máy “học” thu nhỏ: tìm đáy của hàm sai số bằng cách đi ngược đạo hàm. Thử vài điểm xuất phát và cỡ bước η (eta).",
        "Machine learning in miniature: find the bottom of an error curve by stepping against the derivative. Try starting points and step sizes η (eta).")}</p>
      <p className="dd-formula"><MathText text={`$f(x)=x^4-4x^2+x,\\qquad x_{\\text{new}}=x-\\eta\\,f'(x)$`} /></p>
      <Range label={t(lang, "Điểm xuất phát x", "Starting x")} value={x0} min={-2} max={2} step={0.1} text={num(x0, lang, 1)} onChange={(v) => restart(v, rate)} />
      <Range label={t(lang, "Cỡ bước η", "Step size η")} value={rate} min={0.01} max={0.25} step={0.01} text={num(rate, lang)} onChange={(v) => restart(x0, v)} />
      <svg className="dd-svg" viewBox="0 0 600 280" role="img" aria-label={t(lang, "Đồ thị f và đường đi của điểm.", "The graph of f and the point's path.")}>
        <line x1="20" x2="580" y1={lossY(0)} y2={lossY(0)} className="dd-axis" />
        <line x1={lossX(0)} x2={lossX(0)} y1="10" y2="270" className="dd-axis" />
        <polyline className="dd-curve" points={curve} />
        <polyline className="dd-path" points={seen.map((p) => `${lossX(p).toFixed(1)},${lossY(lossAt(p)).toFixed(1)}`).join(" ")} />
        {seen.map((p, i) => <circle key={i} className="dd-point" cx={lossX(p)} cy={lossY(lossAt(p))} r="3.5" />)}
        {Math.abs(x) <= 2.3 ? (
          <>
            <line className="dd-tangent" x1={lossX(x - half)} y1={lossY(lossAt(x) - slope * half)} x2={lossX(x + half)} y2={lossY(lossAt(x) + slope * half)} />
            <circle className="dd-ball" cx={lossX(x)} cy={lossY(lossAt(x))} r="8" />
          </>
        ) : null}
      </svg>
      <div className="chips">
        <button type="button" onClick={() => setSteps((n) => n + 1)} disabled={gone || steps >= 300}>{t(lang, "Một bước", "One step")}</button>
        <button type="button" onClick={() => setSteps((n) => Math.min(300, n + 30))} disabled={gone || steps >= 300}>{t(lang, "Chạy 30 bước", "Run 30 steps")}</button>
        <button type="button" onClick={() => setSteps(0)}>{t(lang, "Làm lại", "Reset")}</button>
      </div>
      <p className="dd-verdict" role="status">{message}</p>
      {gone ? null : (
        <Stats>
          <Stat label={t(lang, "Số bước", "Steps")}>{path.length - 1}</Stat>
          <Stat label="x">{num(x, lang, 4)}</Stat>
          <Stat label="f(x)">{num(lossAt(x), lang, 3)}</Stat>
          <Stat label="f′(x)">{num(slope, lang, 3)}</Stat>
        </Stats>
      )}
      <p className="dd-note">{t(lang, "Đặt η = 0,05 rồi xuất phát ở 0,1 và 0,2, bạn sẽ đi về hai đáy khác nhau.", "With η = 0.05, starting at 0.1 and at 0.2 ends in two different valleys.")}</p>
    </>
  );
}

/* ── 8. The roomiest box ───────────────────────────────────────── */

const graphX = (x: number) => 270 + x * 31;
const graphY = (v: number) => 180 - (v / 1100) * 160;

export function BoxCut({ lang }: { lang: Lang }) {
  const [x, setX] = useState(2);
  const [shown, setShown] = useState(false);
  const volume = boxVolume(x);
  const slope = 12 * x * x - 200 * x + 600;
  const cut = x * 7;
  const curve = Array.from({ length: 101 }, (_, i) => `${graphX(i / 10).toFixed(1)},${graphY(boxVolume(i / 10)).toFixed(1)}`).join(" ");
  return (
    <>
      <p>{t(lang,
        "Tấm bìa 30 × 20 cm. Cắt bốn hình vuông cạnh x ở bốn góc rồi gấp thành hộp không nắp. Cắt bao nhiêu thì hộp đựng được nhiều nhất?",
        "A 30 × 20 cm card. Cut a square of side x from each corner and fold up an open box. Which x holds the most?")}</p>
      <Range label={t(lang, "Cạnh ô cắt x", "Cut side x")} value={x} min={0.2} max={9.8} step={0.1} text={`${num(x, lang)} cm`} onChange={setX} />
      <svg className="dd-svg" viewBox="0 0 600 200" role="img" aria-label={t(lang, "Tấm bìa bị cắt góc và đồ thị thể tích theo x.", "The card with cut corners and the volume against x.")}>
        <rect className="dd-fill" x="20" y="20" width={BOX.long * 7} height={BOX.short * 7} />
        {[[20, 20], [230 - cut, 20], [20, 160 - cut], [230 - cut, 160 - cut]].map(([px, py]) => (
          <rect key={`${px}-${py}`} className="dd-cut" x={px} y={py} width={cut} height={cut} />
        ))}
        <rect className="dd-fold" x={20 + cut} y={20 + cut} width={210 - 2 * cut} height={140 - 2 * cut} />
        <text x="125" y="178" textAnchor="middle">30 cm × 20 cm</text>
        <line x1={graphX(0)} x2={graphX(10)} y1={graphY(0)} y2={graphY(0)} className="dd-axis" />
        <line x1={graphX(0)} x2={graphX(0)} y1="10" y2={graphY(0)} className="dd-axis" />
        <polyline className="dd-curve" points={curve} />
        {shown ? <line className="dd-limit" x1={graphX(BOX_BEST)} x2={graphX(BOX_BEST)} y1={graphY(boxVolume(BOX_BEST))} y2={graphY(0)} /> : null}
        <circle className="dd-ball" cx={graphX(x)} cy={graphY(volume)} r="7" />
        <text x={graphX(10)} y={graphY(0) + 16} textAnchor="end">x = 10</text>
        <text x={graphX(0) + 6} y="18">V (cm³)</text>
      </svg>
      <div className="chips">
        <button type="button" onClick={() => { setShown(true); setX(BOX_BEST); }}>{t(lang, "Đặt x tối ưu", "Jump to the best x")}</button>
      </div>
      <Stats>
        <Stat label={t(lang, "Thể tích V", "Volume V")} tone={Math.abs(slope) < 1e-8 ? "ok" : undefined}>{num(volume, lang, 1)} cm³</Stat>
        <Stat label={t(lang, "Đạo hàm V′(x)", "Derivative V′(x)")}>{num(slope, lang, 1)}</Stat>
      </Stats>
      <p className="dd-verdict" role="status">
        {slope > 1e-8
          ? t(lang, "V′ > 0: cắt thêm thì hộp còn to ra.", "V′ > 0: cutting more still grows the box.")
          : slope < -1e-8
            ? t(lang, "V′ < 0: cắt thêm là thiệt.", "V′ < 0: cutting more shrinks it.")
            : t(lang, "V′ ≈ 0: bạn đang đứng ở đỉnh, x ≈ 3,92 cm.", "V′ ≈ 0: you are at the top, x ≈ 3.92 cm.")}
      </p>
      <p className="dd-formula"><MathText text={`$V(x)=x(30-2x)(20-2x),\\;0<x<10\\qquad V'(x)=12x^2-200x+600$`} /></p>
    </>
  );
}

/* ── 9. Darts and rectangles ───────────────────────────────────── */

const CAP = 20000;
const DRAWN = 1500;
const unitX = (x: number) => 10 + x * 200;
const unitY = (y: number) => 210 - y * 200;
const PARABOLA = Array.from({ length: 41 }, (_, i) => `${unitX(i / 40)},${unitY((i / 40) ** 2).toFixed(1)}`).join(" ");

export function Darts({ lang }: { lang: Lang }) {
  const [run, setRun] = useState({ seed: 1, total: 100 });
  const [slices, setSlices] = useState(6);
  const throws = useMemo(() => {
    const random = mulberry32(run.seed);
    const dots: { x: number; y: number; under: boolean }[] = [];
    let hits = 0;
    for (let i = 0; i < run.total; i += 1) {
      const x = random();
      const y = random();
      const under = y < x * x;
      if (under) hits += 1;
      if (i < DRAWN) dots.push({ x, y, under });
    }
    return { dots, hits };
  }, [run]);
  const estimate = throws.hits / run.total;
  const sums = riemann(slices);
  const add = (more: number) => setRun((r) => ({ ...r, total: Math.min(CAP, r.total + more) }));

  return (
    <>
      <p>{t(lang,
        "Diện tích dưới parabol y = x² từ 0 đến 1 đúng bằng 1/3. Thử đo nó bằng hai cách: ném phi tiêu ngẫu nhiên, và xếp hình chữ nhật.",
        "The area under y = x² from 0 to 1 is exactly 1/3. Measure it two ways: random darts, and stacked rectangles.")}</p>
      <div className="dd-pair">
        <figure>
          <svg className="dd-svg" viewBox="0 0 220 220" role="img" aria-label={t(lang, `Đã ném ${run.total} phi tiêu.`, `${run.total} darts thrown.`)}>
            <rect className="dd-frame" x="10" y="10" width="200" height="200" />
            {throws.dots.map((dot, i) => <circle key={i} className={dot.under ? "dd-dot-in" : "dd-dot-out"} cx={unitX(dot.x)} cy={unitY(dot.y)} r="1.6" />)}
            <polyline className="dd-curve" points={PARABOLA} />
          </svg>
          <div className="chips">
            <button type="button" onClick={() => add(100)} disabled={run.total >= CAP}>+100</button>
            <button type="button" onClick={() => add(1000)} disabled={run.total >= CAP}>+1000</button>
            <button type="button" onClick={() => setRun({ seed: freshSeed(), total: 100 })}>{t(lang, "Ném lại", "Restart")}</button>
          </div>
          <figcaption role="status">
            {run.total > DRAWN ? t(lang, "Hình chỉ vẽ 1 500 điểm đầu. ", "Only the first 1,500 dots are drawn. ") : null}
            {t(lang,
              `${big(run.total, lang)} phi tiêu, ${big(throws.hits, lang)} nằm dưới: ước lượng ${num(estimate, lang, 4)} (lệch ${num(Math.abs(estimate - 1 / 3), lang, 4)}).`,
              `${big(run.total, lang)} darts, ${big(throws.hits, lang)} below: estimate ${num(estimate, lang, 4)} (off by ${num(Math.abs(estimate - 1 / 3), lang, 4)}).`)}
          </figcaption>
        </figure>
        <figure>
          <svg className="dd-svg" viewBox="0 0 220 220" role="img" aria-label={t(lang, `${slices} hình chữ nhật.`, `${slices} rectangles.`)}>
            <rect className="dd-frame" x="10" y="10" width="200" height="200" />
            {Array.from({ length: slices }, (_, i) => (
              <g key={i}>
                <rect className="dd-fill" x={unitX(i / slices)} y={unitY((i / slices) ** 2)} width={200 / slices} height={210 - unitY((i / slices) ** 2)} />
                <rect className="dd-outline" x={unitX(i / slices)} y={unitY(((i + 1) / slices) ** 2)} width={200 / slices} height={210 - unitY(((i + 1) / slices) ** 2)} />
              </g>
            ))}
            <polyline className="dd-curve" points={PARABOLA} />
          </svg>
          <Range label={t(lang, "Số lát n", "Slices n")} value={slices} min={2} max={60} step={1} text={String(slices)} onChange={setSlices} />
          <figcaption role="status">
            <MathText text={`$L_{${slices}}\\approx${tex(sums.left, lang, 4)}<\\dfrac13<R_{${slices}}\\approx${tex(sums.right, lang, 4)}$`} />
          </figcaption>
        </figure>
      </div>
      <p className="dd-note">{t(lang,
        "Vì x² đồng biến trên [0;1], tổng dùng đầu trái luôn thiếu, đầu phải luôn thừa; n càng lớn hai tổng càng kẹp chặt 1/3. Các phi tiêu được gieo đều và độc lập trong hình vuông đơn vị. Tỉ lệ trúng là ước lượng, có thể tạm kém chính xác hơn khi ném thêm.",
        "Since x² increases on [0,1], left sums fall short and right sums overshoot; more slices squeeze both toward 1/3. Darts are independent and uniform in the unit square. The hit fraction is an estimate and can briefly get worse with more throws.")}</p>
    </>
  );
}
