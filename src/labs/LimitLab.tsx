import { limitScenes, type SceneSelection } from "./functionScenes.ts";
import { pointerPoint as point } from "./pointer.ts";
import { DragGraph } from "./DragGraph.tsx";
import { useRef, type PointerEvent } from "react";
import { limitInit, limitRange } from "../content/params.ts";
import { fmt, snap } from "../lib/format.ts";
import { asymptoteCurve, asymptoteLine, coolingTemp, holeY, jumpStudy } from "../lib/math.ts";
import { t } from "../lib/text.ts";
import { Live } from "../ui/Live.tsx";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { Slider } from "../ui/Slider.tsx";
import { useCalm, useClock } from "./clock.ts";
import { dashed, dot, drawAxes, drawGrid, halo, makeMap, paintBase, readColors, strokeFn, type PlotColors } from "./draw.ts";
import { useLessonState } from "./lessonState.ts";
import { SceneBar } from "./SceneBar.tsx";

type Hit = { hx: number; hy: number; to: (px: number, py: number) => number };

export function LimitLab(selection: SceneSelection) {
  const lang = useLang();
  const calm = useCalm();
  const { values, patch, playing, stop, choose, togglePlayback } = useLessonState("limit", limitInit, limitRange);
  const hit = useRef<Hit | null>(null);
  const scene = selection.scene ?? values.scene ?? 0;
  const h = values.h ?? 1;
  const assigned = values.assigned ?? 5;
  const left = values.left ?? -1;
  const right = values.right ?? 1;
  const at = values.at ?? 0;
  const probe = values.probe ?? -1.5;
  const time = values.time ?? 0;
  const aa = values.aa ?? 1;
  const ab = values.ab ?? 1;
  const ac = values.ac ?? 1;
  const ad = values.ad ?? 1;
  const ax = values.ax ?? 2.5;
  const filled = assigned === 2;
  const study = jumpStudy(left, right, at);
  const linear = linearLabel(aa, ab);
  const atPole = Math.abs(ax - ad) < 0.001;
  const asymptoteY = asymptoteCurve(aa, ab, ac, ad, ax);

  useClock(playing && scene === 0 && !calm, 2800, false, (u) => patch({ h: snap(1.5 * (1 - u), 0.05, -2, 2) }, true), stop);
  useClock(playing && scene === 1 && !calm, 3200, false, (u) => patch({ probe: snap(-2.2 + 4.4 * u, 0.05, -2.5, 2.5) }, true), stop);
  useClock(playing && scene === 2 && !calm, 3600, false, (u) => patch({ time: snap(16 * u, 0.1, 0, 20) }, true), stop);
  useClock(playing && scene === 3 && !calm, 3600, false, (u) => patch({ ax: snap(-2.6 + 7 * u, 0.05, -2.8, 4.8) }, true), stop);

  const toggle = () => togglePlayback(calm, () => {
    if (scene === 0) patch({ h: 1.5 }, true);
    if (scene === 1) patch({ probe: -2.2 }, true);
    if (scene === 2) patch({ time: 0 }, true);
    if (scene === 3) patch({ ax: -2.6 }, true);
  });

  const live = scene === 0
    ? t(lang,
      `x = ${fmt(1 + h)}, f(x) = ${fmt(h === 0 ? assigned : holeY(1 + h))}. Giới hạn tại 1 là 2. f(1) = ${fmt(assigned)}. ${filled ? "Liên tục tại 1." : "Gián đoạn tại 1."}`,
      `x = ${fmt(1 + h)}, f(x) = ${fmt(h === 0 ? assigned : holeY(1 + h))}. Limit at 1 is 2. f(1) = ${fmt(assigned)}. ${filled ? "Continuous at 1." : "Discontinuous at 1."}`)
    : scene === 1
      ? t(
          lang,
          study.exists
            ? `Hai phía cùng là ${fmt(left)}. ${study.continuous ? "Liên tục tại 0." : `f(0) = ${fmt(at)}, chưa bằng giới hạn.`}`
            : `Trái ${fmt(left)}, phải ${fmt(right)}. Không có giới hạn. f(0) = ${fmt(at)} không vá được.`,
          study.exists
            ? `Both sides are ${fmt(left)}. ${study.continuous ? "Continuous at 0." : `f(0) = ${fmt(at)}, not equal to the limit.`}`
            : `Left ${fmt(left)}, right ${fmt(right)}. No limit. f(0) = ${fmt(at)} cannot repair it.`,
        )
      : scene === 2
        ? t(
            lang,
            `t = ${fmt(time)} phút, T = ${fmt(coolingTemp(time))}°C. Tiến về 25°C, không phải ${fmt(coolingTemp(0))}°C lúc rót.`,
            `t = ${fmt(time)} min, T = ${fmt(coolingTemp(time))}°C. Approaches 25°C, not the ${fmt(coolingTemp(0))}°C at pouring.`,
          )
        : t(
            lang,
            `x = ${fmt(ax)}, y = ${atPole ? "—" : fmt(asymptoteY)}. Tiệm cận đứng x = ${fmt(ad)}; ${Math.abs(aa) < 1e-9 ? "tiệm cận ngang" : "tiệm cận xiên"} ${linear}.`,
            `x = ${fmt(ax)}, y = ${atPole ? "—" : fmt(asymptoteY)}. Vertical asymptote x = ${fmt(ad)}; ${Math.abs(aa) < 1e-9 ? "horizontal asymptote" : "oblique asymptote"} ${linear}.`,
          );

  const draw = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    const colors = readColors();
    if (scene === 0) hit.current = drawHole(ctx, width, height, h, assigned, colors);
    else if (scene === 1) hit.current = drawJump(ctx, width, height, left, right, at, probe, colors);
    else if (scene === 2) hit.current = drawCooling(ctx, width, height, time, colors);
    else hit.current = drawAsymptote(ctx, width, height, aa, ab, ac, ad, ax, colors);
  };

  const onDown = (event: PointerEvent<HTMLDivElement>) => {
    const g = hit.current;
    if (!g) return;
    const p = point(event);
    if ((p.x - g.hx) ** 2 + (p.y - g.hy) ** 2 > 48 ** 2) return;
    stop();
    apply(p.x, p.y);
    return true;
  };

  const apply = (px: number, py: number) => {
    const g = hit.current;
    if (!g) return;
    const next = g.to(px, py);
    if (scene === 0) patch({ h: next });
    else if (scene === 1) patch({ probe: next });
    else if (scene === 2) patch({ time: next });
    else patch({ ax: next });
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
        scenes={limitScenes}
      />
      <DragGraph draw={draw} label={live} onStart={onDown}
        onDrag={(event) => { const p = point(event);
          apply(p.x, p.y); }} />
      <div className="function-controls">
        <Live text={live} />
        {scene === 0 ? (
          <dl className="readout">
            <div className="wide"><dt>{t(lang, "Đang đứng", "Standing at")}</dt><dd>x = {fmt(1 + h)}</dd></div>
            <div><dt>f(x)</dt><dd>{h === 0 ? fmt(assigned) : fmt(holeY(1 + h))}</dd></div>
            <div><dt>{t(lang, "Giới hạn", "Limit")}</dt><dd>2</dd></div>
            <div><dt>f(1)</dt><dd>{fmt(assigned)}</dd></div>
            <div><dt>{t(lang, "Liên tục", "Continuous")}</dt><dd>{filled ? t(lang, "Có", "Yes") : t(lang, "Không", "No")}</dd></div>
          </dl>
        ) : null}
        {scene === 1 ? (
          <dl className="readout">
            <div className="wide"><dt>{t(lang, "Tại x = 0", "At x = 0")}</dt><dd>{study.continuous
              ? t(lang, "Liên tục", "Continuous")
              : study.exists ? t(lang, "Gián đoạn có thể khử", "Removable discontinuity")
              : t(lang, "Bước nhảy", "Jump size") + " · " + fmt(Math.abs(left - right))}</dd></div>
            <div><dt>{t(lang, "Trái", "Left")}</dt><dd>{fmt(left)}</dd></div>
            <div><dt>{t(lang, "Phải", "Right")}</dt><dd>{fmt(right)}</dd></div>
            <div><dt>f(0)</dt><dd>{fmt(at)}</dd></div>
            <div><dt>{t(lang, "Giới hạn", "Limit")}</dt><dd>{study.exists ? fmt(study.limit ?? 0) : t(lang, "Không có", "None")}</dd></div>
          </dl>
        ) : null}
        {scene === 2 ? (
          <dl className="readout">
            <div><dt>t</dt><dd>{fmt(time)} {t(lang, "phút", "min")}</dd></div>
            <div><dt>T</dt><dd>{fmt(coolingTemp(time))}°C</dd></div>
            <div><dt>T(0)</dt><dd>85°C</dd></div>
            <div><dt>{t(lang, "Tiến về", "Approaches")}</dt><dd>25°C</dd></div>
          </dl>
        ) : null}
        {scene === 3 ? (
          <dl className="readout">
            <div><dt>x</dt><dd>{fmt(ax)}</dd></div>
            <div><dt>f(x)</dt><dd>{atPole ? t(lang, "Không xác định", "Undefined") : fmt(asymptoteY, 4)}</dd></div>
            <div className="wide"><dt>{t(lang, "Độ lệch so với đường thẳng", "Vertical separation")}</dt><dd>|f(x) − (ax + b)| {atPole ? "—" : "≈ " + fmt(Math.abs(ac / (ax - ad)), 4)}</dd></div>
            <div><dt>{t(lang, "Đứng", "Vertical")}</dt><dd>x = {fmt(ad)}</dd></div>
            <div><dt>{Math.abs(aa) < 1e-9 ? t(lang, "Ngang", "Horizontal") : t(lang, "Xiên", "Oblique")}</dt><dd>{linear}</dd></div>
          </dl>
        ) : null}
        {scene === 0 ? (
          <>
            <div className="chips">
              <button type="button" onClick={() => patch({ h: 0, assigned: filled ? 5 : 2 })}>
                {filled ? t(lang, "Tạo lỗ · f(1) = 5", "Create hole · f(1) = 5") : t(lang, "Vá lỗ · f(1) = 2", "Fill hole · f(1) = 2")}
              </button>
            </div>
            <Slider label="h" min={-2} max={2} step={0.05} value={h} onChange={(next) => { stop(); patch({ h: next }); }} />
            <Slider label="f(1)" min={-1} max={5} step={0.5} value={assigned} onChange={(next) => { stop(); patch({ assigned: next }); }} />
          </>
        ) : null}
        {scene === 1 ? (
          <>
            <Slider label={t(lang, "Trái", "Left")} min={-2} max={3} step={0.5} value={left} onChange={(next) => { stop(); patch({ left: next }); }} />
            <Slider label={t(lang, "Phải", "Right")} min={-2} max={3} step={0.5} value={right} onChange={(next) => { stop(); patch({ right: next }); }} />
            <Slider label="f(0)" min={-2} max={3} step={0.5} value={at} onChange={(next) => { stop(); patch({ at: next }); }} />
          </>
        ) : null}
        {scene === 2 ? (
          <Slider label="t" min={0} max={20} step={0.1} suffix={t(lang, " phút", " min")} value={time} onChange={(next) => { stop(); patch({ time: next }); }} />
        ) : null}
        {scene === 3 ? (
          <>
            <div className="chips">
              <button type="button" onClick={() => patch({ aa: 0 })}>{t(lang, "Ngang · a = 0", "Horizontal · a = 0")}</button>
              <button type="button" onClick={() => patch({ aa: 1 })}>{t(lang, "Xiên · a = 1", "Oblique · a = 1")}</button>
              <button type="button" onClick={() => patch({ ax: ad })}>x = d</button>
            </div>
            <Slider label={t(lang, "Hệ số a", "Coefficient a")} min={-1} max={1} step={0.25} value={aa} onChange={(next) => { stop(); patch({ aa: next }); }} />
            <Slider label="b" min={-2} max={2} step={0.5} value={ab} onChange={(next) => { stop(); patch({ ab: next }); }} />
            <Slider label="c" min={0.5} max={4} step={0.5} value={ac} onChange={(next) => { stop(); patch({ ac: next }); }} />
            <Slider label="d" min={-1} max={2} step={0.25} value={ad} onChange={(next) => { stop(); patch({ ad: next }); }} />
            <Slider label="x" min={-2.8} max={4.8} step={0.05} value={ax} onChange={(next) => { stop(); patch({ ax: next }); }} />
          </>
        ) : null}
        <p className="note">
          <MathText
            text={
              scene === 0
                ? t(lang, "$f(x)=\\frac{x^2-1}{x-1}=x+1$ khi $x\\ne1$. Giới hạn tại 1 luôn bằng 2. Hàm liên tục tại 1 khi và chỉ khi $f(1)=2$.", "$f(x)=\\frac{x^2-1}{x-1}=x+1$ for $x\\ne1$. The limit is 2. Continuity at 1 requires exactly $f(1)=2$.")
                : scene === 1
                  ? t(lang, "Trái $\\neq$ phải $\\Rightarrow$ không có $\\lim$. Liên tục còn cần $f(0)=\\lim$.", "Left $\\neq$ right $\\Rightarrow$ no $\\lim$. Continuity still needs $f(0)=\\lim$.")
                  : scene === 2
                    ? t(lang, "$T(0)=85$. $\\lim=25$.", "$T(0)=85$. $\\lim=25$.")
                    : t(lang, "$f(x)=ax+b+\\frac{c}{x-d}$, $c>0$. Khi $x$ tiến đến $d$ từ bên trái và bên phải, $f(x)$ lần lượt tiến đến $-\\infty$ và $+\\infty$. Khi $x\\to\\pm\\infty$, $\\frac{c}{x-d}\\to0$ nên tiệm cận là $y=ax+b$.", "$f(x)=ax+b+\\frac{c}{x-d}$, $c>0$. As $x$ approaches $d$ from the left and right, $f(x)$ tends to $-\\infty$ and $+\\infty$, respectively. As $x\\to\\pm\\infty$, $\\frac{c}{x-d}\\to0$, so the asymptote is $y=ax+b$.")
            }
          />
        </p>
      </div>
    </div>
  );
}

function drawHole(ctx: CanvasRenderingContext2D, width: number, height: number, h: number, assigned: number, colors: PlotColors): Hit {
  const pad = 32;
  const x0 = -1;
  const x1 = 3;
  const y0 = -1;
  const y1 = 6;
  const map = makeMap(width, height, pad, x0, x1, y0, y1);
  paintBase(ctx, width, height, colors);
  drawGrid(ctx, map, x0, x1, y0, y1, colors);
  drawAxes(ctx, map, x0, x1, y0, y1, colors, "x", "y", width, pad);
  strokeFn(ctx, map, width, height, pad, x0, x1, (x) => (Math.abs(x - 1) < 0.02 ? Number.NaN : holeY(x)), colors.curve);
  const hx = map.x(1);
  const hy = map.y(2);
  if (assigned === 2) dot(ctx, hx, hy, colors.ink, colors.bg, 5);
  else openDot(ctx, hx, hy, colors.bg, colors.alt);
  halo(ctx, "(1; 2)", hx, hy - 16, colors.alt, colors.bg);
  if (Math.abs(assigned - 2) > 0.05) {
    dot(ctx, map.x(1), map.y(assigned), colors.ink, colors.bg, 4.5);
    halo(ctx, `f(1) = ${fmt(assigned)}`, map.x(1) + 10, map.y(assigned), colors.ink, colors.bg, "left");
  }
  const x = 1 + h;
  const y = h === 0 ? assigned : holeY(x);
  const px = map.x(Math.min(x1, Math.max(x0, x)));
  const py = map.y(y);
  if (Math.abs(h) >= 0.001) {
    dashed(ctx, px, py, px, map.y(0), colors.soft);
    dot(ctx, px, py, colors.curve, colors.bg, 6);
  }
  return {
    hx: px,
    hy: py,
    to: (clientX) => snap(map.toX(clientX) - 1, 0.05, -2, 2),
  };
}

function drawJump(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  left: number,
  right: number,
  at: number,
  probe: number,
  colors: PlotColors,
): Hit {
  const pad = 32;
  const x0 = -3;
  const x1 = 3;
  const y0 = -2.5;
  const y1 = 3.5;
  const map = makeMap(width, height, pad, x0, x1, y0, y1);
  paintBase(ctx, width, height, colors);
  drawGrid(ctx, map, x0, x1, y0, y1, colors);
  drawAxes(ctx, map, x0, x1, y0, y1, colors, "x", "y", width, pad);
  strokeFn(ctx, map, width, height, pad, x0, -0.04, () => left, colors.curve);
  strokeFn(ctx, map, width, height, pad, 0.04, x1, () => right, colors.alt);
  openDot(ctx, map.x(0), map.y(left), colors.bg, colors.curve);
  openDot(ctx, map.x(0), map.y(right), colors.bg, colors.alt);
  dot(ctx, map.x(0), map.y(at), colors.ink, colors.bg, 4.5);
  const y = probe < 0 ? left : probe > 0 ? right : at;
  const px = map.x(probe);
  const py = map.y(y);
  dot(ctx, px, py, colors.curve, colors.bg, 6);
  halo(ctx, fmt(y), px, py - 14, colors.ink, colors.bg);
  return { hx: px, hy: py, to: (clientX) => snap(map.toX(clientX), 0.05, -2.5, 2.5) };
}

function drawCooling(ctx: CanvasRenderingContext2D, width: number, height: number, time: number, colors: PlotColors): Hit {
  const pad = 36;
  const x0 = 0;
  const x1 = 20;
  const y0 = 0;
  const y1 = 100;
  const map = makeMap(width, height, pad, x0, x1, y0, y1);
  paintBase(ctx, width, height, colors);
  drawGrid(ctx, map, x0, x1, y0, y1, colors);
  drawAxes(ctx, map, x0, x1, y0, y1, colors, "t", "T", width, pad);
  dashed(ctx, map.x(0), map.y(25), map.x(20), map.y(25), colors.alt);
  halo(ctx, "25°C", width - 36, map.y(25) - 12, colors.alt, colors.bg, "right");
  strokeFn(ctx, map, width, height, pad, 0, 20, coolingTemp, colors.curve);
  const px = map.x(time);
  const py = map.y(coolingTemp(time));
  dot(ctx, px, py, colors.curve, colors.bg, 6);
  halo(ctx, `${fmt(coolingTemp(time))}°C`, px, py - 16, colors.ink, colors.bg);
  return { hx: px, hy: py, to: (clientX) => snap(map.toX(clientX), 0.1, 0, 20) };
}

function linearLabel(a: number, b: number): string {
  if (Math.abs(a) < 1e-9) return `y = ${fmt(b)}`;
  const slope = Math.abs(a - 1) < 1e-9 ? "" : Math.abs(a + 1) < 1e-9 ? "−" : fmt(a);
  const offset = Math.abs(b) < 1e-9 ? "" : ` ${b > 0 ? "+" : "−"} ${fmt(Math.abs(b))}`;
  return `y = ${slope}x${offset}`;
}

function drawAsymptote(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  a: number,
  b: number,
  c: number,
  d: number,
  x: number,
  colors: PlotColors,
): Hit {
  const pad = 32;
  const x0 = -3;
  const x1 = 5;
  const y0 = -9;
  const y1 = 9;
  const map = makeMap(width, height, pad, x0, x1, y0, y1);
  paintBase(ctx, width, height, colors);
  drawGrid(ctx, map, x0, x1, y0, y1, colors);
  drawAxes(ctx, map, x0, x1, y0, y1, colors, "x", "y", width, pad);
  dashed(ctx, map.x(d), map.y(y0), map.x(d), map.y(y1), colors.alt);
  dashed(ctx, map.x(x0), map.y(asymptoteLine(a, b, x0)), map.x(x1), map.y(asymptoteLine(a, b, x1)), colors.soft);
  const gap = 0.04;
  strokeFn(ctx, map, width, height, pad, x0, d - gap, (value) => asymptoteCurve(a, b, c, d, value), colors.curve);
  strokeFn(ctx, map, width, height, pad, d + gap, x1, (value) => asymptoteCurve(a, b, c, d, value), colors.curve);
  halo(
    ctx,
    `x = ${fmt(d)}`,
    map.x(d) + (d < 1 ? 9 : -9),
    map.y(y0) + 14,
    colors.alt,
    colors.bg,
    d < 1 ? "left" : "right",
  );
  const px = map.x(x);
  const y = asymptoteCurve(a, b, c, d, x);
  const py = Number.isFinite(y) ? map.y(Math.max(y0, Math.min(y1, y))) : map.y(0);
  if (Number.isFinite(y) && Math.abs(x - d) >= 0.001) {
    const outside = y < y0 || y > y1;
    if (!outside) dot(ctx, px, py, colors.curve, colors.bg, 6);
    const label = (outside ? (y > y1 ? "↑ " : "↓ ") : "") + fmt(y);
    halo(ctx, label, px, Math.max(map.y(y1) + 12, py - 16), colors.ink, colors.bg);
  }
  return { hx: px, hy: py, to: (clientX) => snap(map.toX(clientX), 0.05, -2.8, 4.8) };
}

function openDot(ctx: CanvasRenderingContext2D, x: number, y: number, fill: string, ring: string) {
  ctx.beginPath();
  ctx.fillStyle = fill;
  ctx.strokeStyle = ring;
  ctx.lineWidth = 2;
  ctx.arc(x, y, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}
