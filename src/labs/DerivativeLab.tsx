import { derivativeScenes, type SceneSelection } from "./functionScenes.ts";
import { pointerPoint as point } from "./pointer.ts";
import { useRef, type PointerEvent } from "react";
import { derivInit, derivRange } from "../content/params.ts";
import { fmt, snap } from "../lib/format.ts";
import {
  apex, brakeMotion, brakeTimeFromDistance, cubic, cubicExtremaOnInterval, flightTime,
  monoCriticalPoints, monoSlope, monoValue, projectile, secantSlope,
} from "../lib/math.ts";
import { t } from "../lib/text.ts";
import { Live } from "../ui/Live.tsx";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { Slider } from "../ui/Slider.tsx";
import { useCalm, useClock } from "./clock.ts";
import { clipLine, dashed, dot, drawAxes, drawGrid, halo, makeMap, paintBase, readColors, strokeFn, type Map2, type PlotColors } from "./draw.ts";
import { Graph } from "./Graph.tsx";
import { useLessonState } from "./lessonState.ts";
import { SceneBar } from "./SceneBar.tsx";

type Hit =
  | { kind: "h"; hx: number; hy: number; toH: (px: number) => number }
  | { kind: "time"; hx: number; hy: number; toT: (px: number) => number; max: number }
  | { kind: "brake"; hx: number; hy: number; origin: number; scale: number }
  | { kind: "mono"; hx: number; hy: number; toX: (px: number) => number };

export function DerivativeLab(selection: SceneSelection) {
  const lang = useLang();
  const calm = useCalm();
  const { values, ref, patch, playing, stop, choose, togglePlayback } = useLessonState("derivative", derivInit, derivRange);
  const hit = useRef<Hit | null>(null);
  const dragging = useRef(false);
  const scene = selection.scene ?? values.scene ?? 0;
  const h = values.h ?? 1;
  const v0 = values.v0 ?? 20;
  const flight = flightTime(v0);
  const time = Math.min(values.time ?? 2, flight);
  const brakeT = values.brake ?? 0;
  const top = apex(v0);
  const ball = projectile(v0, time);
  const motion = brakeMotion(brakeT);
  const slope = secantSlope(1, h);
  const m = values.m ?? 1;
  const turn = m > 0 ? values.turn ?? 0 : 0;
  const mx = turn ? turn * Math.sqrt(m) : values.mx ?? 1.5;
  const rawLo = values.lo ?? -0.5;
  const hi = values.hi ?? 2.2;
  const lo = snap(Math.min(rawLo, hi - 0.1), 0.05, -2.5, 2.4);
  const monoDerivative = turn ? 0 : monoSlope(mx, m);
  const monoY = monoValue(mx, m);
  const monoCrit = monoCriticalPoints(m);
  const open = values.open === 1;
  const interval = (open ? "(" : "[") + fmt(lo) + "; " + fmt(hi) + (open ? ")" : "]");
  const extrema = cubicExtremaOnInterval(lo, hi, open);
  const describe = ({ value, at }: typeof extrema.max) => at.length
    ? fmt(value, 6) + t(lang, " tại x = ", " at x = ") + at.map(x => fmt(x)).join(t(lang, " và ", " and "))
    : t(lang, "Không có, cận ", "None, bound ") + fmt(value, 6) + t(lang, " không đạt được", " is not attained");
  const r = Math.sqrt(Math.max(0, m));
  const root = (Number.isInteger(r * 2) ? "= " : "≈ ") + fmt(r, 4);
  // Slider ticks are multiples of 1/20. A turning point may lie between them.
  const position = (x: number) => Math.abs(x - Math.round(x * 20) / 20) < 1e-10
    ? "x = " + fmt(x, 4) : "x = " + (x < 0 ? "−" : "") + "√" + fmt(m) + " ≈ " + fmt(x, 4);

  useClock(
    playing && scene === 0 && !calm,
    2600,
    false,
    (u) => patch({ h: snap(1.5 + (0 - 1.5) * u, 0.05, -1.5, 1.5) }, true),
    stop,
  );
  useClock(
    playing && scene === 1 && !calm,
    2800,
    false,
    (u) => patch({ time: snap(u * flightTime(ref.current.v0 ?? 20), 0.05, 0, 10) }, true),
    stop,
  );
  useClock(
    playing && scene === 2 && !calm,
    2800,
    false,
    (u) => patch({ brake: snap(u * 5, 0.1, 0, 5) }, true),
    stop,
  );
  useClock(
    playing && scene === 3 && !calm,
    3200,
    false,
    (u) => patch({ turn: 0, mx: snap(-2.2 + 4.4 * u, 0.05, -2.2, 2.2) }, true),
    stop,
  );
  useClock(
    playing && scene === 4 && !calm,
    3600,
    false,
    (u) => patch({ hi: snap(lo + 0.1 + (2.5 - lo - 0.1) * u, 0.05, -2.4, 2.5) }, true),
    stop,
  );

  const toggle = () => togglePlayback(calm, () => {
    if (scene === 0) patch({ h: 1.5 }, true);
    if (scene === 1) patch({ time: 0 }, true);
    if (scene === 2) patch({ brake: 0 }, true);
    if (scene === 3) patch({ turn: 0, mx: -2.2 }, true);
    if (scene === 4) patch({ lo: -2.2, hi: -2.1 }, true);
  });

  const monoShape = m < -1e-9
    ? t(lang, "f′ > 0 khắp ℝ nên hàm đồng biến trên ℝ, không có cực trị.", "f′ > 0 everywhere on ℝ, so f is increasing on ℝ with no turning points.")
    : m <= 1e-9
      ? t(lang, "f′ = 3x² ≥ 0, bằng 0 tại x = 0 nhưng không đổi dấu: đồng biến trên ℝ, không có cực trị.", "f′ = 3x² ≥ 0, zero at x = 0 without changing sign: increasing on ℝ, no turning points.")
      : t(lang, `Nghịch biến trên (−√m; √m), đồng biến trên (−∞; −√m) và (√m; +∞). √m ${root}.`, `Decreasing on (−√m; √m), increasing on (−∞; −√m) and (√m; +∞). √m ${root}.`);
  const live = scene === 0
    ? t(lang, `Cát tuyến qua x = 1 và x = ${fmt(1 + h)}, hệ số góc ${fmt(slope)}. Tiếp tuyến có hệ số góc 2.`, `Secant through x = 1 and x = ${fmt(1 + h)}, slope ${fmt(slope)}. The tangent slope is 2.`)
    : scene === 1
      ? t(lang, `t = ${fmt(time)} s, cao ${fmt(ball.h)} m, vận tốc ${fmt(ball.v)} m/s. Đỉnh ${fmt(top.h)} m lúc t = ${fmt(top.t)} s.`, `t = ${fmt(time)} s, height ${fmt(ball.h)} m, velocity ${fmt(ball.v)} m/s. Top ${fmt(top.h)} m at t = ${fmt(top.t)} s.`)
      : scene === 2
        ? t(lang, `Phanh t = ${fmt(motion.t)} s, v = ${fmt(motion.v)} m/s, quãng ${fmt(motion.s)} m.`, `Braking t = ${fmt(motion.t)} s, v = ${fmt(motion.v)} m/s, distance ${fmt(motion.s)} m.`)
        : scene === 3
          ? `${position(mx)}, y ≈ ${fmt(monoY, 6)}, f′(x) ≈ ${fmt(monoDerivative, 4)}. ${monoShape}`
          : t(lang, "Trên " + interval + ", GTLN: " + describe(extrema.max) + ". GTNN: " + describe(extrema.min), "On " + interval + ", maximum: " + describe(extrema.max) + ". Minimum: " + describe(extrema.min));

  const draw = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    const colors = readColors();
    if (scene === 0) hit.current = drawSecant(ctx, width, height, h, colors);
    else if (scene === 1) hit.current = drawThrow(ctx, width, height, v0, time, colors);
    else if (scene === 2) hit.current = drawBrake(ctx, width, height, brakeT, colors);
    else if (scene === 3) hit.current = drawMono(ctx, width, height, m, mx, colors);
    else hit.current = drawExtrema(ctx, width, height, lo, hi, open, colors);
  };

  const apply = (px: number) => {
    const g = hit.current;
    if (!g) return;
    if (g.kind === "h") patch({ h: g.toH(px) });
    if (g.kind === "time") patch({ time: g.toT(px) });
    if (g.kind === "mono") patch({ turn: 0, mx: g.toX(px) });
    if (g.kind === "brake") {
      const metres = (px - g.origin) / g.scale;
      patch({ brake: snap(brakeTimeFromDistance(metres), 0.1, 0, 5) });
    }
  };

  const onDown = (event: PointerEvent<HTMLDivElement>) => {
    const g = hit.current;
    if (!g) return;
    const p = point(event);
    if ((p.x - g.hx) ** 2 + (p.y - g.hy) ** 2 > 48 ** 2) return;
    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    stop();
    apply(p.x);
  };

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    apply(point(event).x);
  };

  return (
    <div className="stage" data-scene={scene}>
      <SceneBar
        lang={lang}
        scene={scene}
        calm={calm}
        playing={playing}
        onScene={selection.onScene ?? choose}
        onPlay={toggle}
        scenes={derivativeScenes}
      />
      <div
        className="graph-wrap"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={() => { dragging.current = false; }}
        onPointerCancel={() => { dragging.current = false; }}
      >
        <Graph draw={draw} label={live} />
      </div>
      <div className="function-controls">
        <Live text={live} />
        {scene === 0 ? (
          <dl className="readout">
            <div><dt>h</dt><dd>{fmt(h)}</dd></div>
            <div><dt>{t(lang, "Cát tuyến", "Secant")}</dt><dd>{fmt(slope)}</dd></div>
            <div><dt>{t(lang, "Rút gọn", "Simplified")}</dt><dd>2 + h</dd></div>
            <div><dt>{t(lang, "Tiếp tuyến", "Tangent")}</dt><dd>2</dd></div>
          </dl>
        ) : null}
        {scene === 1 ? (
          <dl className="readout">
            <div><dt>t</dt><dd>{fmt(time)} s</dd></div>
            <div><dt>h</dt><dd>{fmt(ball.h)} m</dd></div>
            <div><dt>v</dt><dd>{fmt(ball.v)} m/s</dd></div>
            <div><dt>{t(lang, "Đỉnh", "Top")}</dt><dd>{fmt(top.h)} m · t = {fmt(top.t)} s</dd></div>
          </dl>
        ) : null}
        {scene === 2 ? (
          <dl className="readout">
            <div><dt>t</dt><dd>{fmt(motion.t)} s</dd></div>
            <div><dt>v</dt><dd>{fmt(motion.v)} m/s</dd></div>
            <div><dt>s</dt><dd>{fmt(motion.s)} m</dd></div>
            <div><dt>{t(lang, "Khi dừng", "When it stops")}</dt><dd>50 m · 5 s</dd></div>
          </dl>
        ) : null}
        {scene === 3 ? (
          <>
            <dl className="readout">
              <div><dt>x</dt><dd>{fmt(mx, 4)}</dd></div>
              <div><dt>y</dt><dd>{fmt(monoY, 6)}</dd></div>
              <div><dt>f′(x)</dt><dd>{fmt(monoDerivative, 4)}</dd></div>
              <div><dt>{t(lang, "Xu hướng", "Trend")}</dt><dd>{Math.abs(monoDerivative) < 1e-9 ? t(lang, "Tiếp tuyến ngang", "Horizontal tangent") : monoDerivative > 0 ? t(lang, "Tăng", "Increasing") : t(lang, "Giảm", "Decreasing")}</dd></div>
              <div className="wide"><dt>{t(lang, "Cực trị", "Turning points")}</dt><dd>{monoCrit.length === 0 ? t(lang, "Không có", "None") : monoCrit.map((point) => `${point.kind === "max" ? t(lang, "CĐ", "max") : t(lang, "CT", "min")} ${fmt(point.y, 4)} ${t(lang, "tại", "at")} ${position(point.x)}`).join(" · ")}</dd></div>
              <div className="wide"><dt>{t(lang, "Chiều biến thiên", "Intervals")}</dt><dd>{monoShape}</dd></div>
            </dl>
            {monoCrit.length > 0 ? (
              <div className="chips" role="group" aria-label={t(lang, "Điểm tới hạn", "Turning points")}>
                {monoCrit.map((point) => (
                  <button key={point.x} type="button" aria-pressed={Math.abs(mx - point.x) < 1e-9} onClick={() => { stop(); patch({ turn: Math.sign(point.x) }); }}>
                    {position(point.x)}
                  </button>
                ))}
              </div>
            ) : null}
          </>
        ) : null}
        {scene === 4 ? (
          <>
            <div className="chips" role="group" aria-label={t(lang, "Miền xét", "Domain")}>
              <button type="button" aria-pressed={!open} onClick={() => patch({ open: 0 })}>{t(lang, "Đoạn [a; b]", "Closed [a, b]")}</button>
              <button type="button" aria-pressed={open} onClick={() => patch({ open: 1 })}>{t(lang, "Khoảng (a; b)", "Open (a, b)")}</button>
              <button type="button" onClick={() => patch({ lo: -2, hi: 2 })}>a = −2, b = 2</button>
            </div>
            <dl className="readout">
              <div className="wide"><dt>{t(lang, "Hàm số và miền xét", "Function and domain")}</dt><dd>f(x) = x³ − 3x, x ∈ {interval}</dd></div>
              <div><dt>{open ? "lim f(x), x → a⁺" : "f(a)"}</dt><dd>{fmt(cubic(lo), 6)}</dd></div>
              <div><dt>{open ? "lim f(x), x → b⁻" : "f(b)"}</dt><dd>{fmt(cubic(hi), 6)}</dd></div>
              <div className="wide"><dt>{t(lang, "Điểm dừng bên trong", "Interior stationary points")}</dt><dd>{extrema.points.filter(p => p.critical).map(p => `f(${fmt(p.x)}) = ${fmt(p.y)}`).join(",  ") || t(lang, "Không có", "None")}</dd></div>
              <div><dt>{t(lang, "Lớn nhất", "Maximum")}</dt><dd>{describe(extrema.max)}</dd></div>
              <div><dt>{t(lang, "Nhỏ nhất", "Minimum")}</dt><dd>{describe(extrema.min)}</dd></div>
            </dl>
          </>
        ) : null}
        {scene === 0 ? <Slider label="h" min={-1.5} max={1.5} step={0.05} value={h} onChange={(next) => { stop(); patch({ h: next }); }} /> : null}
        {scene === 1 ? (
          <>
            <Slider label="v₀" min={8} max={30} step={1} suffix=" m/s" value={v0} onChange={(next) => { stop(); patch({ v0: next, time: Math.min(time, flightTime(next)) }); }} />
            <Slider label="t" min={0} max={flight} step={0.05} suffix=" s" value={time} onChange={(next) => { stop(); patch({ time: next }); }} />
          </>
        ) : null}
        {scene === 2 ? <Slider label="t" min={0} max={5} step={0.1} suffix=" s" value={brakeT} onChange={(next) => { stop(); patch({ brake: next }); }} /> : null}
        {scene === 3 ? (
          <>
            <Slider label="m" min={-2} max={2} step={0.25} value={m} onChange={(next) => { stop(); patch({ m: next, turn: 0 }); }} />
            <Slider label="x" min={-2.2} max={2.2} step={0.05} value={mx} onChange={(next) => { stop(); patch({ turn: 0, mx: next }); }} />
          </>
        ) : null}
        {scene === 4 ? (
          <>
            <Slider label="a" min={-2.5} max={2.4} step={0.05} value={lo} onChange={(next) => { stop(); patch({ lo: snap(Math.min(next, hi - 0.1), 0.05, -2.5, 2.4) }); }} />
            <Slider label="b" min={-2.4} max={2.5} step={0.05} value={hi} onChange={(next) => { stop(); patch({ hi: snap(Math.max(next, lo + 0.1), 0.05, -2.4, 2.5) }); }} />
          </>
        ) : null}
        <p className="note">
          <MathText
            text={
              scene === 0
                ? t(lang, "$y=x^2$: cát tuyến $2+h$, tiếp tuyến $2$. $f'(2)=4$.", "$y=x^2$: secant $2+h$, tangent $2$. $f'(2)=4$.")
                : scene === 1
                  ? t(lang, "$h=20t-5t^2$. Đỉnh $t=2$, $h=20$. $h(1)=15$.", "$h=20t-5t^2$. Apex $t=2$, $h=20$. $h(1)=15$.")
                  : scene === 2
                    ? t(lang, "$v=20-4t=0$ tại $t=5$. $s(5)=50$.", "$v=20-4t=0$ at $t=5$. $s(5)=50$.")
                    : scene === 3
                      ? t(lang, "$f(x)=x^3-3mx$, $f'(x)=3(x^2-m)$. Dấu của $f'$ cho chiều biến thiên.", "$f(x)=x^3-3mx$, $f'(x)=3(x^2-m)$. The sign of $f'$ gives monotonicity.")
                      : open ? t(lang, "Hai đầu mút không thuộc $(a;b)$. Một cận chỉ là GTLN hoặc GTNN khi có điểm trong khoảng đạt cận đó.", "The endpoints are excluded. A bound is a maximum or minimum only if attained in the interval.")
                      : t(lang, "Trên $[a;b]$, so sánh $f$ tại hai đầu mút và các điểm tới hạn $f'(x)=0$ bên trong.", "On $[a;b]$, compare $f$ at the endpoints and at interior critical points where $f'(x)=0$.")
            }
          />
        </p>
      </div>
    </div>
  );
}

function drawSecant(ctx: CanvasRenderingContext2D, width: number, height: number, h: number, colors: PlotColors): Hit {
  const pad = 34;
  const x0 = -1;
  const x1 = 4;
  const y0 = -1;
  const y1 = 10;
  const map = makeMap(width, height, pad, x0, x1, y0, y1);
  paintBase(ctx, width, height, colors);
  drawGrid(ctx, map, x0, x1, y0, y1, colors);
  drawAxes(ctx, map, x0, x1, y0, y1, colors, "x", "y", width, pad);
  strokeFn(ctx, map, width, height, pad, x0, x1, (x) => x * x, colors.ink, 2);
  clipLine(ctx, map, width, height, pad, 1, 1, 2, colors.curve, 1.6);
  if (Math.abs(h) > 0.02) clipLine(ctx, map, width, height, pad, 1, 1, 2 + h, colors.alt, 2);
  const bx = 1 + h;
  const by = bx * bx;
  dot(ctx, map.x(1), map.y(1), colors.curve, colors.bg, 5);
  dot(ctx, map.x(bx), map.y(by), colors.alt, colors.bg, 7);
  halo(ctx, "A", map.x(1) - 12, map.y(1) - 12, colors.curve, colors.bg);
  halo(ctx, "B", map.x(bx) + 12, map.y(by) - 12, colors.alt, colors.bg, "left");
  halo(ctx, `2 + h = ${fmt(2 + h)}`, width / 2, pad + 16, colors.alt, colors.bg);
  return {
    kind: "h",
    hx: map.x(bx),
    hy: map.y(by),
    toH: (px) => snap(map.toX(px) - 1, 0.05, -1.5, 1.5),
  };
}

function drawThrow(ctx: CanvasRenderingContext2D, width: number, height: number, v0: number, time: number, colors: PlotColors): Hit {
  const pad = 36;
  const flight = flightTime(v0);
  const top = apex(v0);
  const y1 = Math.max(4, top.h * 1.28);
  const map = makeMap(width, height, pad, 0, Math.max(flight, 0.5), -y1 * 0.08, y1);
  paintBase(ctx, width, height, colors);
  drawGrid(ctx, map, 0, flight, 0, y1, colors);
  drawAxes(ctx, map, 0, flight, -y1 * 0.08, y1, colors, "t (s)", "h (m)", width, pad);
  strokeFn(ctx, map, width, height, pad, 0, flight, (t) => v0 * t - 5 * t * t, colors.curve, 2.4);
  dashed(ctx, map.x(top.t), map.y(0), map.x(top.t), map.y(top.h), colors.soft);
  dot(ctx, map.x(top.t), map.y(top.h), colors.bg, colors.curve, 4);
  const here = projectile(v0, time);
  const bx = map.x(time);
  const by = map.y(here.h);
  dot(ctx, bx, by, colors.alt, colors.bg, 7);
  const arrow = -here.v * (28 / Math.max(8, v0));
  ctx.strokeStyle = colors.alt;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(bx + 16, by);
  ctx.lineTo(bx + 16, by + arrow);
  ctx.stroke();
  halo(ctx, `${fmt(here.h)} m`, bx, by - 16, colors.ink, colors.bg);
  return { kind: "time", hx: bx, hy: by, max: flight, toT: (px) => snap(clampX(map, px, flight), 0.05, 0, flight) };
}

function clampX(map: Map2, px: number, max: number): number {
  return Math.min(max, Math.max(0, map.toX(px)));
}

function drawBrake(ctx: CanvasRenderingContext2D, width: number, height: number, t: number, colors: PlotColors): Hit {
  paintBase(ctx, width, height, colors);
  const pad = 36;
  const ground = height * 0.62;
  const scale = (width - pad * 2) / 60;
  const origin = pad;
  const motion = brakeMotion(t);
  const x = origin + motion.s * scale;
  ctx.strokeStyle = colors.axis;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad, ground);
  ctx.lineTo(width - pad, ground);
  ctx.stroke();
  for (const mark of [0, 50]) {
    const mx = origin + mark * scale;
    ctx.strokeStyle = colors.soft;
    ctx.beginPath();
    ctx.moveTo(mx, ground - 8);
    ctx.lineTo(mx, ground + 8);
    ctx.stroke();
    halo(ctx, mark === 0 ? "0" : "50 m", mx, ground + 22, colors.ink, colors.bg);
  }
  ctx.fillStyle = colors.alt;
  roundCar(ctx, x, ground, colors.ink);
  halo(ctx, `${fmt(motion.v)} m/s`, x, ground - 46, colors.alt, colors.bg);
  halo(ctx, `${fmt(motion.s)} m`, x, ground - 64, colors.ink, colors.bg);
  return { kind: "brake", hx: x, hy: ground - 16, origin, scale };
}

function drawMono(ctx: CanvasRenderingContext2D, width: number, height: number, m: number, x: number, colors: PlotColors): Hit {
  const pad = 32;
  const x0 = -2.3;
  const x1 = 2.3;
  const span = Math.max(5, 2 * Math.max(m, 0) ** 1.5, Math.abs(monoValue(2.3, m))) * 1.15;
  const y0 = -span;
  const y1 = span;
  const map = makeMap(width, height, pad, x0, x1, y0, y1);
  paintBase(ctx, width, height, colors);
  drawGrid(ctx, map, x0, x1, y0, y1, colors);
  drawAxes(ctx, map, x0, x1, y0, y1, colors, "x", "y", width, pad);
  if (m > 1e-9) {
    const r = Math.sqrt(m);
    ctx.save();
    ctx.fillStyle = colors.alt;
    ctx.globalAlpha = 0.09;
    ctx.fillRect(map.x(-r), map.y(y1), map.x(r) - map.x(-r), map.y(y0) - map.y(y1));
    ctx.restore();
  }
  strokeFn(ctx, map, width, height, pad, x0, x1, (value) => monoValue(value, m), colors.curve, 2.6);
  for (const point of monoCriticalPoints(m)) {
    dashed(ctx, map.x(point.x), map.y(y0), map.x(point.x), map.y(y1), colors.soft);
    dot(ctx, map.x(point.x), map.y(point.y), colors.alt, colors.bg, 4.5);
    halo(ctx, fmt(point.y), map.x(point.x), map.y(point.y) + (point.kind === "max" ? -15 : 15), colors.alt, colors.bg);
  }
  const px = map.x(x);
  const py = map.y(monoValue(x, m));
  clipLine(ctx, map, width, height, pad, x, monoValue(x, m), monoSlope(x, m), colors.alt, 1.4);
  dot(ctx, px, py, colors.curve, colors.bg, 6);
  if (!monoCriticalPoints(m).some(p => Math.abs(p.x - x) < 0.2)) {
    halo(ctx, fmt(monoValue(x, m)), px, py - 16, colors.ink, colors.bg);
  }
  return { kind: "mono", hx: px, hy: py, toX: (clientX) => snap(map.toX(clientX), 0.05, -2.2, 2.2) };
}

function drawExtrema(ctx: CanvasRenderingContext2D, width: number, height: number, lo: number, hi: number, open: boolean, colors: PlotColors): Hit | null {
  const pad = 32;
  const x0 = -2.7;
  const x1 = 2.7;
  const y0 = -9;
  const y1 = 9;
  const map = makeMap(width, height, pad, x0, x1, y0, y1);
  paintBase(ctx, width, height, colors);
  ctx.save();
  ctx.fillStyle = colors.curve;
  ctx.globalAlpha = 0.08;
  ctx.fillRect(map.x(lo), map.y(y1), map.x(hi) - map.x(lo), map.y(y0) - map.y(y1));
  ctx.restore();
  drawGrid(ctx, map, x0, x1, y0, y1, colors);
  drawAxes(ctx, map, x0, x1, y0, y1, colors, "x", "y", width, pad);
  strokeFn(ctx, map, width, height, pad, x0, x1, cubic, colors.soft, 1.6);
  strokeFn(ctx, map, width, height, pad, lo, hi, cubic, colors.curve, 3);
  dashed(ctx, map.x(lo), map.y(y0), map.x(lo), map.y(y1), colors.soft);
  dashed(ctx, map.x(hi), map.y(y0), map.x(hi), map.y(y1), colors.soft);
  const data = cubicExtremaOnInterval(lo, hi, open);
  for (const point of data.points) {
    if (open && !point.critical) {
      dot(ctx, map.x(point.x), map.y(point.y), colors.bg, colors.curve, 5);
      continue;
    }
    const isMax = data.max.at.some((value) => Math.abs(value - point.x) < 1e-9);
    const isMin = data.min.at.some((value) => Math.abs(value - point.x) < 1e-9);
    dot(ctx, map.x(point.x), map.y(point.y), isMax ? colors.alt : isMin ? colors.curve : colors.ink, colors.bg, isMax || isMin ? 6 : 4.5);
  }
  labelExtremum(ctx, map, data.points, data.max, colors.alt, colors.bg, "max", -16);
  labelExtremum(ctx, map, data.points, data.min, colors.curve, colors.bg, "min", 16);
  return null;
}

function labelExtremum(
  ctx: CanvasRenderingContext2D,
  map: ReturnType<typeof makeMap>,
  points: { x: number; y: number }[],
  extremum: { value: number; at: number[] },
  color: string,
  bg: string,
  label: string,
  offset: number,
): void {
  const first = extremum.at[0];
  if (first === undefined) return;
  const point = points.find(item => item.x === first);
  if (!point) return;
  const align = point.x > 1.6 ? "right" : point.x < -1.6 ? "left" : "center";
  const dx = align === "right" ? -8 : align === "left" ? 8 : 0;
  halo(ctx, `${label} ${fmt(extremum.value, 6)}`, map.x(point.x) + dx, map.y(point.y) + offset, color, bg, align);
}

function roundCar(ctx: CanvasRenderingContext2D, x: number, ground: number, wheel: string) {
  ctx.beginPath();
  ctx.roundRect(x - 16, ground - 28, 32, 16, 4);
  ctx.fill();
  ctx.fillStyle = wheel;
  ctx.beginPath();
  ctx.arc(x - 8, ground - 10, 4, 0, Math.PI * 2);
  ctx.arc(x + 8, ground - 10, 4, 0, Math.PI * 2);
  ctx.fill();
}
