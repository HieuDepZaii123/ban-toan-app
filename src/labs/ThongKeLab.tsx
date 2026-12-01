import { useRef, type PointerEvent } from "react";
import { statsInit, statsRange } from "../content/params.ts";
import { fmt, snap } from "../lib/format.ts";
import { meanOfList, medianOfList, quartilesOfList, sdOfList, varianceOfList } from "../lib/stats.ts";
import { writeParams } from "../lib/store.ts";
import { t } from "../lib/text.ts";
import { Live } from "../ui/Live.tsx";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { Slider } from "../ui/Slider.tsx";
import { useCalm, useClock } from "./clock.ts";
import { dashed, dot, halo, makeMap, paintBase, readColors, type PlotColors } from "./draw.ts";
import { Graph } from "./Graph.tsx";
import { useLessonState } from "./lessonState.ts";
import { SceneBar } from "./SceneBar.tsx";

const KEYS = ["v1", "v2", "v3", "v4", "v5"] as const;

/** Pixel position of each data dot, and how to turn a pointer x back into a value. */
type Hit = { dots: { key: string; px: number; py: number }[]; to: (px: number) => number };

/**
 * Thống kê mô tả: năm giá trị kéo được trên trục số.
 * Cảnh 0: số trung bình và trung vị; kéo giá trị lớn nhất ra xa để thấy số trung bình chạy theo, trung vị đứng yên.
 * Cảnh 1: mẫu mới c·x + k với biểu đồ hộp và khoảng x̄ ± s; cộng k không đổi s, nhân c thì s nhân c.
 */
export function ThongKeLab() {
  const lang = useLang();
  const calm = useCalm();
  const { values, ref, patch, play, halt, playing } = useLessonState("thong-ke", statsInit, statsRange);
  const hit = useRef<Hit>({ dots: [], to: () => 0 });
  const dragging = useRef<string | null>(null);
  const scene = values.scene ?? 0;
  const k = values.k ?? 0;
  const c = values.c ?? 1;
  const base = KEYS.map((key) => values[key] ?? 0);
  const data = scene === 1 ? base.map((x) => c * x + k) : base;
  const mean = meanOfList(data);
  const median = medianOfList(data);
  const variance = varianceOfList(data);
  const sd = sdOfList(data);
  const sd0 = sdOfList(base);

  const stop = () => {
    halt();
    writeParams("thong-ke", ref.current);
  };

  // Play: scene 0 drags the largest value out to 20; scene 1 sweeps k from −5 to 5.
  useClock(playing && scene === 0 && !calm, 3600, false, (u) => patch({ v5: snap(9 + 11 * u, 1, 0, 20) }, true), stop);
  useClock(playing && scene === 1 && !calm, 3600, false, (u) => patch({ k: snap(-5 + 10 * u, 1, -5, 5) }, true), stop);

  const toggle = () => {
    if (calm) return;
    if (playing) {
      stop();
      return;
    }
    play();
    if (scene === 0) patch({ v5: 9 }, true);
    else patch({ k: -5 }, true);
  };

  const choose = (next: number) => {
    stop();
    patch({ scene: next });
  };

  const live = scene === 0
    ? t(
        lang,
        `Dữ liệu ${base.join(", ")}. Số trung bình ${fmt(mean)}, trung vị ${fmt(median)}.`,
        `Data ${base.join(", ")}. Mean ${fmt(mean)}, median ${fmt(median)}.`,
      )
    : t(
        lang,
        `Mẫu mới ${fmt(c)}·x ${k < 0 ? "−" : "+"} ${Math.abs(k)}: số trung bình ${fmt(mean)}, độ lệch chuẩn ${fmt(sd)}, gấp ${fmt(sd / sd0 || 0)} lần độ lệch chuẩn ban đầu ${fmt(sd0)}.`,
        `New data ${fmt(c)}·x ${k < 0 ? "−" : "+"} ${Math.abs(k)}: mean ${fmt(mean)}, standard deviation ${fmt(sd)}, ${fmt(sd / sd0 || 0)} times the original ${fmt(sd0)}.`,
      );

  const draw = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    const colors = readColors();
    hit.current = scene === 0
      ? drawCentre(ctx, width, height, base, colors, lang)
      : drawSpread(ctx, width, height, base, data, colors, lang);
  };

  const point = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const onDown = (event: PointerEvent<HTMLDivElement>) => {
    if (scene !== 0) return;
    const p = point(event);
    let best: { key: string; d: number } | null = null;
    for (const item of hit.current.dots) {
      const d = (p.x - item.px) ** 2 + (p.y - item.py) ** 2;
      if (d <= 30 ** 2 && (!best || d < best.d)) best = { key: item.key, d };
    }
    if (!best) return;
    dragging.current = best.key;
    event.currentTarget.setPointerCapture(event.pointerId);
    stop();
    patch({ [best.key]: hit.current.to(p.x) });
  };

  return (
    <div className="stage" data-scene={scene}>
      <SceneBar
        lang={lang}
        scene={scene}
        calm={calm}
        playing={playing}
        onScene={choose}
        onPlay={toggle}
        scenes={[
          { id: 0, vi: "Trung bình và trung vị", en: "Mean and median" },
          { id: 1, vi: "Độ phân tán", en: "Spread" },
        ]}
      />
      <div
        className="graph-wrap"
        onPointerDown={onDown}
        onPointerMove={(event) => {
          const key = dragging.current;
          if (!key) return;
          patch({ [key]: hit.current.to(point(event).x) });
        }}
        onPointerUp={() => {
          dragging.current = null;
        }}
        onPointerCancel={() => {
          dragging.current = null;
        }}
      >
        <Graph draw={draw} label={live} />
      </div>
      <Live text={live} />
      <dl className="readout">
        <div><dt>{t(lang, "Trung bình", "Mean")}</dt><dd>{fmt(mean)}</dd></div>
        <div><dt>{t(lang, "Trung vị", "Median")}</dt><dd>{fmt(median)}</dd></div>
        <div><dt>s²</dt><dd>{fmt(variance)}</dd></div>
        <div><dt>s</dt><dd>{fmt(sd)}</dd></div>
      </dl>
      {scene === 0
        ? KEYS.map((key, index) => (
            <Slider key={key} label={`x${index + 1}`} min={0} max={20} step={1} value={values[key] ?? 0} onChange={(next) => { stop(); patch({ [key]: next }); }} />
          ))
        : (
            <>
              <Slider label={t(lang, "Cộng k", "Add k")} min={-5} max={5} step={1} value={k} onChange={(next) => { stop(); patch({ k: next }); }} />
              <Slider label={t(lang, "Nhân c", "Multiply by c")} min={0.5} max={3} step={0.5} value={c} onChange={(next) => { stop(); patch({ c: next }); }} />
            </>
          )}
      <p className="note">
        <MathText
          text={
            scene === 0
              ? t(lang, "Kéo một chấm. Số trung bình $\\bar x$ chạy theo mọi giá trị; trung vị chỉ phụ thuộc số đứng giữa.", "Drag a dot. The mean $\\bar x$ follows every value; the median depends only on the middle one.")
              : t(lang, "Mẫu mới là $c\\cdot x + k$. Cộng $k$ dời cả mẫu, $s$ không đổi; nhân $c$ thì $s$ nhân $c$.", "The new data are $c\\cdot x + k$. Adding $k$ shifts everything and keeps $s$; multiplying by $c$ multiplies $s$ by $c$.")
          }
        />
      </p>
    </div>
  );
}

/** Dots stacked where values repeat, so every value stays visible and draggable. */
function stackDots(xs: readonly number[]): number[] {
  const seen = new Map<number, number>();
  return xs.map((x) => {
    const level = seen.get(x) ?? 0;
    seen.set(x, level + 1);
    return level;
  });
}

function axisLine(ctx: CanvasRenderingContext2D, map: ReturnType<typeof makeMap>, x0: number, x1: number, y: number, step: number, colors: PlotColors) {
  ctx.save();
  ctx.strokeStyle = colors.axis;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(map.x(x0), map.y(y));
  ctx.lineTo(map.x(x1), map.y(y));
  ctx.stroke();
  ctx.fillStyle = colors.ink;
  ctx.font = "11px 'Be Vietnam Pro', sans-serif";
  ctx.textAlign = "center";
  for (let v = Math.ceil(x0 / step) * step; v <= x1 + 1e-9; v += step) {
    ctx.beginPath();
    ctx.moveTo(map.x(v), map.y(y) - 4);
    ctx.lineTo(map.x(v), map.y(y) + 4);
    ctx.stroke();
    ctx.fillText(String(Math.round(v * 10) / 10), map.x(v), map.y(y) + 16);
  }
  ctx.restore();
}

function drawCentre(ctx: CanvasRenderingContext2D, width: number, height: number, xs: readonly number[], colors: PlotColors, lang: "vi" | "en"): Hit {
  const pad = 28;
  const map = makeMap(width, height, pad, -1, 21, 0, 10);
  paintBase(ctx, width, height, colors);
  axisLine(ctx, map, 0, 20, 2, 2, colors);
  const levels = stackDots(xs);
  const dots = xs.map((x, i) => {
    const px = map.x(x);
    const py = map.y(2) - 16 - (levels[i] ?? 0) * 18;
    dot(ctx, px, py, colors.curve, colors.bg, 7);
    return { key: KEYS[i] ?? "v1", px, py };
  });
  const mean = meanOfList(xs);
  const median = medianOfList(xs);
  dashed(ctx, map.x(median), map.y(9), map.x(median), map.y(2), colors.alt);
  halo(ctx, t(lang, `trung vị ${fmt(median)}`, `median ${fmt(median)}`), map.x(median), map.y(9.4), colors.alt, colors.bg);
  // The mean as a balance point under the axis.
  ctx.save();
  ctx.fillStyle = colors.ink;
  ctx.beginPath();
  ctx.moveTo(map.x(mean), map.y(2) + 22);
  ctx.lineTo(map.x(mean) - 8, map.y(2) + 36);
  ctx.lineTo(map.x(mean) + 8, map.y(2) + 36);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  halo(ctx, t(lang, `trung bình ${fmt(mean)}`, `mean ${fmt(mean)}`), map.x(mean), map.y(2) + 48, colors.ink, colors.bg);
  return { dots, to: (px) => snap(map.toX(px), 1, 0, 20) };
}

function drawSpread(ctx: CanvasRenderingContext2D, width: number, height: number, base: readonly number[], data: readonly number[], colors: PlotColors, lang: "vi" | "en"): Hit {
  const pad = 28;
  const lo = Math.min(0, ...base, ...data) - 1;
  const hi = Math.max(20, ...base, ...data) + 1;
  const step = hi - lo > 40 ? 10 : 5;
  const map = makeMap(width, height, pad, lo, hi, 0, 10);
  paintBase(ctx, width, height, colors);
  // Original data, faint, on the lower line.
  axisLine(ctx, map, lo, hi, 1.5, step, colors);
  const lowLevels = stackDots(base);
  base.forEach((x, i) => dot(ctx, map.x(x), map.y(1.5) - 12 - (lowLevels[i] ?? 0) * 12, colors.soft, colors.bg, 4.5));
  halo(ctx, t(lang, "ban đầu", "original"), map.x(lo) + 4, map.y(3.2), colors.soft, colors.bg, "left");
  // New data with its box plot and the band x̄ ± s.
  const row = 6;
  const levels = stackDots(data);
  data.forEach((x, i) => dot(ctx, map.x(x), map.y(row) - 12 - (levels[i] ?? 0) * 14, colors.curve, colors.bg, 6));
  const { q1, q2, q3 } = quartilesOfList(data);
  const top = map.y(row) + 6;
  const bottom = map.y(row) + 26;
  ctx.save();
  ctx.strokeStyle = colors.curve;
  ctx.lineWidth = 1.6;
  ctx.strokeRect(map.x(q1), top, Math.max(1, map.x(q3) - map.x(q1)), bottom - top);
  ctx.beginPath();
  ctx.moveTo(map.x(q2), top);
  ctx.lineTo(map.x(q2), bottom);
  ctx.moveTo(map.x(Math.min(...data)), (top + bottom) / 2);
  ctx.lineTo(map.x(q1), (top + bottom) / 2);
  ctx.moveTo(map.x(q3), (top + bottom) / 2);
  ctx.lineTo(map.x(Math.max(...data)), (top + bottom) / 2);
  ctx.stroke();
  ctx.restore();
  const mean = meanOfList(data);
  const sd = sdOfList(data);
  ctx.save();
  ctx.strokeStyle = colors.alt;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(map.x(mean - sd), map.y(9));
  ctx.lineTo(map.x(mean + sd), map.y(9));
  ctx.stroke();
  ctx.restore();
  halo(ctx, t(lang, `trung bình ± s = ${fmt(mean)} ± ${fmt(sd)}`, `mean ± s = ${fmt(mean)} ± ${fmt(sd)}`), map.x(mean), map.y(9.6), colors.alt, colors.bg);
  return { dots: [], to: () => 0 };
}
