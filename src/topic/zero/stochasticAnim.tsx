import { useMemo, useState } from "react";
import { Graph } from "../../labs/Graph.tsx";
import { fmt } from "../../lib/format.ts";
import { Slider } from "../../ui/Slider.tsx";
import { PlayButtons } from "./anim.tsx";
import { useLoop } from "./motion.ts";
import { frame, label, line, useTx } from "./kit.ts";
import { brownianPath, geometricPath, scaledWalk, variations } from "./stochastic.ts";
import { Stage } from "./widgets.tsx";

const R = String.raw;

function polyline(ctx: CanvasRenderingContext2D, xs: (i: number) => number, ys: number[], color: string, width = 1.6) {
  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ys.forEach((y, i) => { if (i === 0) ctx.moveTo(xs(i), y); else ctx.lineTo(xs(i), y); });
  ctx.stroke();
}

/* ---------- 1. Bước đi ngẫu nhiên thu nhỏ thành chuyển động Brown ---------- */

const WALKS = 6;
const SAMPLE = 400;

export function BrownianLimitAnim() {
  const tt = useTx();
  const { phase, setPhase, running, setRunning } = useLoop(700, 0.1);
  const k = 1 + Math.floor(phase * 10);
  const n = 2 ** k;
  const paths = useMemo(() => Array.from({ length: WALKS }, (_, i) => scaledWalk(n, 101 + i)), [n]);
  const inside = useMemo(() => {
    let hits = 0;
    for (let i = 0; i < SAMPLE; i++) if (Math.abs(scaledWalk(n, 9000 + i).at(-1)!) <= 2) hits += 1;
    return hits / SAMPLE;
  }, [n]);
  return (
    <Stage
      title={tt("Bước đi ngẫu nhiên thu nhỏ dần thành chuyển động Brown", "A shrinking random walk turns into Brownian motion")}
      story={tt(
        R`Trên đoạn thời gian $[0;1]$, mỗi đường đi $n$ bước, mỗi bước lên hoặc xuống $\frac{1}{\sqrt n}$ theo một đồng xu công bằng. Hai đường chấm là $\pm2\sqrt t$. Tăng $n$ thì các bước nhỏ và dày hơn, đường gấp khúc trông liền một nét nhưng vẫn rung mạnh ở mọi chỗ, và vẫn nằm trong dải theo cùng một tỉ lệ.`,
        R`On the time interval $[0;1]$, each path takes $n$ steps, each up or down by $\frac{1}{\sqrt n}$ on a fair coin. The two dotted lines are $\pm2\sqrt t$. As $n$ grows the steps get smaller and denser, the zigzag looks like one continuous stroke that still shakes everywhere, and it stays inside the band at the same rate.`,
      )}
      read={tt(
        `$n=${n}$ bước. Trong ${SAMPLE} đường, có $${fmt(inside * 100, 1)}\\%$ đường kết thúc với $|W_1|\\le2$ (với chuyển động Brown: khoảng $95{,}4\\%$).`,
        `$n=${n}$ steps. Of ${SAMPLE} paths, $${fmt(inside * 100, 1)}\\%$ end with $|W_1|\\le2$ (for Brownian motion: about $95.4\\%$).`,
      )}
      why={tt(
        R`Sau $n$ bước, tổng $S_n$ có phương sai $n$, nên $W_1=\frac{S_n}{\sqrt n}$ có phương sai đúng bằng $1$ với mọi $n$. Định lí giới hạn trung tâm cho $W_1$ gần $N(0,1)$, và định lí Donsker nói cả đường đi tiến tới chuyển động Brown. Chia cho $\sqrt n$ là cách duy nhất để phương sai không tiến về $0$ hay ra vô cùng.`,
        R`After $n$ steps the sum $S_n$ has variance $n$, so $W_1=\frac{S_n}{\sqrt n}$ has variance exactly $1$ for every $n$. The central limit theorem makes $W_1$ close to $N(0,1)$, and Donsker's theorem says the whole path tends to Brownian motion. Dividing by $\sqrt n$ is the only scaling that keeps the variance from vanishing or blowing up.`,
      )}
    >
      <Graph
        label={tt("Sáu bước đi ngẫu nhiên thu nhỏ trên đoạn từ 0 đến 1 và dải cộng trừ hai căn t", "Six scaled random walks on the interval from 0 to 1 and the band plus or minus two root t")}
        draw={(ctx, w, hh) => {
          const { colors, map } = frame(ctx, w, hh, 0, 1, -3, 3, "t", "W");
          for (const sign of [1, -1]) {
            ctx.setLineDash([4, 4]);
            polyline(ctx, (i) => map.x(i / 100), Array.from({ length: 101 }, (_, i) => map.y(sign * 2 * Math.sqrt(i / 100))), colors.soft, 1.3);
            ctx.setLineDash([]);
          }
          paths.forEach((path, j) => polyline(ctx, (i) => map.x(i / n), path.map((v) => map.y(v)), j % 2 ? colors.alt : colors.curve, 1.4));
          label(ctx, `n = ${n}`, map.x(0.02), map.y(2.7), colors.ink);
        }}
      />
      <div className="fz-controls">
        <Slider label={tt("Số bước n = 2^k, chọn k", "Steps n = 2^k, choose k")} value={k} min={1} max={10} step={1} onChange={(v) => { setRunning(false); setPhase((v - 1) / 10 + 0.01); }} />
      </div>
      <PlayButtons running={running} setRunning={setRunning} tt={tt} />
    </Stage>
  );
}

/* ---------- 2. Biến phân bậc hai: tổng bình phương dồn về T ---------- */

const FINE = 4096;
const PATH = brownianPath(FINE, 1, 77);

export function QuadraticVariationAnim() {
  const tt = useTx();
  const [k, setK] = useState(4);
  const n = 2 ** k;
  const stride = FINE / n;
  const { quadratic, total } = variations(PATH, n);
  const running = useMemo(() => {
    const out = [0];
    for (let i = 0; i < n; i++) {
      const d = PATH[(i + 1) * stride]! - PATH[i * stride]!;
      out.push(out[i]! + d * d);
    }
    return out;
  }, [n, stride]);
  return (
    <Stage
      title={tt("Biến phân bậc hai: tổng bình phương các bước nhảy dồn về T", "Quadratic variation: the sum of squared jumps settles at T")}
      story={tt(
        R`Một quỹ đạo Brown cố định trên $[0;1]$ được chia thành $n$ đoạn bằng nhau. Nét xanh là quỹ đạo nhìn qua lưới đó. Nét cam là tổng cộng dồn $\sum(\Delta B_i)^2$ đến thời điểm $t$, còn đường chấm là $y=t$. Chia càng mịn, nét cam càng bám sát đường chéo, trong khi tổng $\sum|\Delta B_i|$ cứ lớn mãi.`,
        R`One fixed Brownian path on $[0;1]$ is cut into $n$ equal pieces. The teal line is the path seen through that grid. The orange line is the running total $\sum(\Delta B_i)^2$ up to time $t$, and the dotted line is $y=t$. The finer the grid, the closer the orange line hugs the diagonal, while the sum $\sum|\Delta B_i|$ keeps growing.`,
      )}
      read={tt(
        `$n=${n}$ đoạn: $\\sum(\\Delta B_i)^2=${fmt(quadratic, 4)}$ (lí thuyết: kì vọng $1$, độ lệch chuẩn $${fmt(Math.sqrt(2 / n), 3)}$), còn $\\sum|\\Delta B_i|=${fmt(total, 2)}$ (kì vọng $${fmt(Math.sqrt((2 * n) / Math.PI), 2)}$).`,
        `$n=${n}$ pieces: $\\sum(\\Delta B_i)^2=${fmt(quadratic, 4)}$ (theory: mean $1$, standard deviation $${fmt(Math.sqrt(2 / n), 3)}$), while $\\sum|\\Delta B_i|=${fmt(total, 2)}$ (mean $${fmt(Math.sqrt((2 * n) / Math.PI), 2)}$).`,
      )}
      why={tt(
        R`Mỗi gia số có $E[(\Delta B_i)^2]=\Delta t$ và $\operatorname{Var}(\Delta B_i)^2=2\Delta t^2$. Cộng $n$ đoạn độc lập: kì vọng $T$, phương sai $\frac{2T^2}{n}\to0$. Đó là quy tắc $(dB_t)^2=dt$ mà bổ đề Itô dùng. Với hàm trơn, tổng bình phương lại tiến về $0$.`,
        R`Each increment has $E[(\Delta B_i)^2]=\Delta t$ and $\operatorname{Var}(\Delta B_i)^2=2\Delta t^2$. Adding $n$ independent pieces gives mean $T$ and variance $\frac{2T^2}{n}\to0$. That is the rule $(dB_t)^2=dt$ used by Itô's lemma. For a smooth function the sum of squares tends to $0$ instead.`,
      )}
    >
      <Graph
        label={tt("Quỹ đạo Brown trên lưới n đoạn và tổng cộng dồn các bình phương bước nhảy so với đường y bằng t", "A Brownian path on an n-piece grid and the running sum of squared jumps against the line y equals t")}
        draw={(ctx, w, hh) => {
          const { colors, map } = frame(ctx, w, hh, 0, 1, -1.6, 1.6, "t", "");
          ctx.setLineDash([4, 4]);
          line(ctx, map.x(0), map.y(0), map.x(1), map.y(1), colors.soft, 1.3);
          ctx.setLineDash([]);
          polyline(ctx, (i) => map.x(i / n), Array.from({ length: n + 1 }, (_, i) => map.y(PATH[i * stride]!)), colors.curve, 1.4);
          polyline(ctx, (i) => map.x(i / n), running.map((v) => map.y(v)), colors.alt, 2.2);
          label(ctx, `n = ${n}`, map.x(0.02), map.y(1.45), colors.ink);
        }}
      />
      <div className="fz-controls">
        <Slider label={tt("Số đoạn n = 2^k, chọn k", "Pieces n = 2^k, choose k")} value={k} min={1} max={12} step={1} onChange={setK} />
      </div>
    </Stage>
  );
}

/* ---------- 3. Chuyển động Brown hình học: kì vọng và trung vị của giá ---------- */

const MU = 0.05;
const STEPS = 250;
const BROWN = Array.from({ length: 40 }, (_, i) => brownianPath(STEPS, 1, 500 + i));

export function GeometricBrownianAnim() {
  const tt = useTx();
  const [sigma, setSigma] = useState(0.3);
  const prices = useMemo(() => BROWN.map((b) => geometricPath(b, 1, 100, MU, sigma)), [sigma]);
  const finals = prices.map((p) => p.at(-1)!);
  const mean = 100 * Math.exp(MU);
  const median = 100 * Math.exp(MU - (sigma * sigma) / 2);
  const below = finals.filter((v) => v < mean).length;
  const sampleMean = finals.reduce((s, v) => s + v, 0) / finals.length;
  const top = Math.max(200, ...finals) * 1.05;
  return (
    <Stage
      title={tt("Giá theo chuyển động Brown hình học: kì vọng nằm trên trung vị", "Prices following geometric Brownian motion: the mean sits above the median")}
      story={tt(
        R`Bốn mươi kịch bản giá trong một năm, bắt đầu từ $100$ với $\mu=0{,}05$, theo nghiệm $S_t=100\,e^{(\mu-\sigma^2/2)t+\sigma B_t}$. Đường chấm đậm là kì vọng $100e^{\mu t}$, đường chấm nhạt là trung vị $100e^{(\mu-\sigma^2/2)t}$. Tăng độ biến động $\sigma$ thì các đường tỏa rộng và trung vị tụt xuống dưới kì vọng.`,
        R`Forty one-year price scenarios starting at $100$ with $\mu=0.05$, following the solution $S_t=100\,e^{(\mu-\sigma^2/2)t+\sigma B_t}$. The dark dotted line is the mean $100e^{\mu t}$, the light dotted line is the median $100e^{(\mu-\sigma^2/2)t}$. Raising the volatility $\sigma$ spreads the paths and drags the median below the mean.`,
      )}
      read={tt(
        `$\\sigma=${fmt(sigma, 2)}$: kì vọng cuối năm $${fmt(mean, 2)}$, trung vị $${fmt(median, 2)}$. Trong 40 kịch bản, trung bình cuối năm là $${fmt(sampleMean, 2)}$ và có ${below} kịch bản kết thúc dưới mức kì vọng.`,
        `$\\sigma=${fmt(sigma, 2)}$: year-end mean $${fmt(mean, 2)}$, median $${fmt(median, 2)}$. Across 40 scenarios the year-end average is $${fmt(sampleMean, 2)}$ and ${below} scenarios finish below the mean.`,
      )}
      why={tt(
        R`Bổ đề Itô cho $d\ln S_t=\left(\mu-\frac{\sigma^2}{2}\right)dt+\sigma\,dB_t$, nên $\ln S_t$ có phân phối chuẩn và trung vị của $S_t$ là $S_0e^{(\mu-\sigma^2/2)t}$. Vì $E[e^{\sigma B_t}]=e^{\sigma^2t/2}$, kì vọng là $S_0e^{\mu t}$. Một số ít kịch bản tăng rất mạnh kéo kì vọng lên trên mức mà đa số kịch bản đạt được.`,
        R`Itô's lemma gives $d\ln S_t=\left(\mu-\frac{\sigma^2}{2}\right)dt+\sigma\,dB_t$, so $\ln S_t$ is normal and the median of $S_t$ is $S_0e^{(\mu-\sigma^2/2)t}$. Since $E[e^{\sigma B_t}]=e^{\sigma^2t/2}$, the mean is $S_0e^{\mu t}$. A few scenarios that rise sharply pull the mean above the level most scenarios reach.`,
      )}
    >
      <Graph
        label={tt("Bốn mươi đường giá theo chuyển động Brown hình học cùng đường kì vọng và đường trung vị", "Forty geometric Brownian price paths with the mean and median curves")}
        draw={(ctx, w, hh) => {
          const { colors, map } = frame(ctx, w, hh, 0, 1, 0, top, "t", "S");
          ctx.globalAlpha = 0.45;
          prices.forEach((p) => polyline(ctx, (i) => map.x(i / STEPS), p.map((v) => map.y(v)), colors.curve, 1));
          ctx.globalAlpha = 1;
          const curve = (rate: number) => Array.from({ length: 51 }, (_, i) => map.y(100 * Math.exp(rate * (i / 50))));
          ctx.setLineDash([5, 4]);
          polyline(ctx, (i) => map.x(i / 50), curve(MU), colors.ink, 2);
          polyline(ctx, (i) => map.x(i / 50), curve(MU - (sigma * sigma) / 2), colors.alt, 2);
          ctx.setLineDash([]);
        }}
      />
      <div className="fz-controls">
        <Slider label={tt("Độ biến động σ", "Volatility σ")} value={sigma} min={0.05} max={0.6} step={0.05} onChange={setSigma} />
      </div>
    </Stage>
  );
}
