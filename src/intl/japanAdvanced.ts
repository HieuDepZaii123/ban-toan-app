import { R, type Lesson } from "./types.ts";
import { maxOn, simpson, slope } from "./verify.ts";

/** 数学Ⅲ（極限、微分法、積分法）と数学C（ベクトル、複素数平面）。 */
export const JAPAN_ADVANCED: Lesson[] = [
  {
    id: "kyokugen",
    level: "s3",
    title: "数列と関数の極限",
    ref: "数学Ⅲ「極限」：数列の極限、無限等比級数の和、関数の極限。",
    summary: R`$n\to\infty$ のときの数列の極限、無限等比級数の収束と和、$\lim\limits_{x\to0}\dfrac{\sin x}{x}=1$。`,
    sections: [
      {
        heading: "数列の極限と無限等比級数",
        body: [
          R`分数の形の数列は、分母の最高次の項で分母・分子をわると極限が求めやすい。例えば $\lim\limits_{n\to\infty}\dfrac{3n^2+1}{n^2+2}=\lim\limits_{n\to\infty}\dfrac{3+\frac{1}{n^2}}{1+\frac{2}{n^2}}=3$。`,
          R`無限等比級数 $a+ar+ar^2+\cdots$ $(a\neq0)$ は $|r|<1$ のとき収束し、その和は $\dfrac{a}{1-r}$ である。$|r|\geqq1$ のときは発散する。`,
        ],
      },
      {
        heading: "関数の極限",
        body: [
          R`角の単位を弧度法とするとき、$\lim\limits_{x\to0}\dfrac{\sin x}{x}=1$ が成り立つ。`,
          R`また $\lim\limits_{h\to0}(1+h)^{\frac1h}=e$ であり、$e=2.71828\cdots$ を自然対数の底という。`,
        ],
      },
    ],
    example: {
      ask: R`$\lim\limits_{x\to0}\dfrac{\sin 2x}{x}$ を求めよ。`,
      steps: [
        R`$\dfrac{\sin2x}{x}=2\cdot\dfrac{\sin2x}{2x}$ と変形する。`,
        R`$x\to0$ のとき $2x\to0$ なので $\dfrac{\sin2x}{2x}\to1$。`,
        R`よって極限は $2$。`,
      ],
    },
    exercises: [
      {
        id: "ja-kg-1",
        ask: R`$\lim\limits_{n\to\infty}\dfrac{2n^2-n}{n^2+3}$ を求めよ。`,
        answer: 2,
        hint: R`分母・分子を $n^2$ でわる。`,
        solution: [R`$\dfrac{2-\frac1n}{1+\frac{3}{n^2}}\to\dfrac{2}{1}=2$。`],
        verify: () => { const n = 1e7; return Math.round(((2 * n * n - n) / (n * n + 3)) * 1e4) / 1e4; },
      },
      {
        id: "ja-kg-2",
        ask: R`無限等比級数 $3+1+\dfrac13+\dfrac19+\cdots$ の和を求めよ。`,
        answer: 4.5,
        hint: R`初項 $3$、公比 $\dfrac13$。`,
        solution: [R`$|r|<1$ なので和は $\dfrac{3}{1-\frac13}=\dfrac92$。`],
        verify: () => { let s = 0; for (let k = 0; k < 60; k++) s += 3 * (1 / 3) ** k; return s; },
      },
      {
        id: "ja-kg-3",
        ask: R`$\lim\limits_{x\to0}\dfrac{\sin 3x}{\sin x}$ を求めよ。`,
        answer: 3,
        hint: R`分母・分子をそれぞれ $x$ でわる。`,
        solution: [R`$\dfrac{\sin3x}{\sin x}=3\cdot\dfrac{\sin3x}{3x}\cdot\dfrac{x}{\sin x}\to3$。`],
        verify: () => { const x = 1e-6; return Math.round((Math.sin(3 * x) / Math.sin(x)) * 1e6) / 1e6; },
      },
    ],
  },
  {
    id: "bibunho",
    level: "s3",
    title: "微分法",
    ref: "数学Ⅲ「微分法」：積・商・合成関数の導関数、三角関数・指数関数・対数関数の導関数、導関数の応用。",
    summary: "いろいろな関数の導関数を求め、増減と極値を調べる。",
    sections: [
      {
        heading: "導関数の公式",
        body: [
          R`$\{f(x)g(x)\}'=f'(x)g(x)+f(x)g'(x)$、$\left\{\dfrac{f(x)}{g(x)}\right\}'=\dfrac{f'(x)g(x)-f(x)g'(x)}{\{g(x)\}^2}$。合成関数では $\{f(g(x))\}'=f'(g(x))\,g'(x)$。`,
          R`$(\sin x)'=\cos x$、$(\cos x)'=-\sin x$、$(e^x)'=e^x$、$(\log x)'=\dfrac1x$（$x>0$）。`,
        ],
      },
      {
        heading: "導関数の応用",
        body: [
          R`$f'(x)$ の符号の変化から増減表をかき、極値を求める。$f''(x)$ の符号からはグラフの凹凸がわかる。`,
          R`区間での最大・最小は、極値と区間の端の値を比べて決める。`,
        ],
      },
    ],
    example: {
      ask: R`$y=x^2e^{-x}$ の極大値を求めよ。`,
      steps: [
        R`$y'=2xe^{-x}-x^2e^{-x}=x(2-x)e^{-x}$。`,
        R`$y'$ は $x=2$ の前後で正から負に変わる。`,
        R`極大値は $x=2$ のとき $4e^{-2}=\dfrac{4}{e^2}$。`,
      ],
    },
    exercises: [
      {
        id: "ja-bh-1",
        ask: R`$y=(x^2+1)^3$ のとき、$x=1$ における微分係数を求めよ。`,
        answer: 24,
        hint: R`合成関数の微分：$3(x^2+1)^2\cdot2x$。`,
        solution: [R`$y'=6x(x^2+1)^2$ より $x=1$ で $6\cdot4=24$。`],
        verify: () => Math.round(slope((x) => (x * x + 1) ** 3, 1) * 1e4) / 1e4,
      },
      {
        id: "ja-bh-2",
        ask: R`$y=xe^x$ のとき、$x=0$ における微分係数を求めよ。`,
        answer: 1,
        hint: R`積の微分。`,
        solution: [R`$y'=e^x+xe^x$ より $x=0$ で $1$。`],
        verify: () => Math.round(slope((x) => x * Math.exp(x), 0) * 1e4) / 1e4,
      },
      {
        id: "ja-bh-3",
        ask: R`$f(x)=\dfrac{\log x}{x}$ $(x>0)$ の最大値を小数第 3 位まで求めよ。`,
        answer: 0.368,
        tol: 0.0005,
        hint: R`$f'(x)=\dfrac{1-\log x}{x^2}$ は $x=e$ で $0$ になる。`,
        solution: [R`$x=e$ で極大かつ最大。最大値は $f(e)=\dfrac1e\approx0.368$。`],
        verify: () => maxOn((x) => Math.log(x) / x, 0.5, 10, 200000),
      },
    ],
  },
  {
    id: "sekibunho",
    level: "s3",
    title: "積分法",
    ref: "数学Ⅲ「積分法」：置換積分法、部分積分法、定積分の応用（面積、体積）。",
    summary: "置換積分と部分積分で定積分を計算し、回転体の体積を求める。",
    sections: [
      {
        heading: "置換積分と部分積分",
        body: [
          R`置換積分：$x=g(t)$ とおくと $\displaystyle\int_a^b f(x)\,dx=\int_\alpha^\beta f(g(t))\,g'(t)\,dt$（$a=g(\alpha)$、$b=g(\beta)$）。`,
          R`部分積分：$\displaystyle\int_a^b f(x)g'(x)\,dx=\Big[f(x)g(x)\Big]_a^b-\int_a^b f'(x)g(x)\,dx$。`,
        ],
      },
      {
        heading: "回転体の体積",
        body: [
          R`曲線 $y=f(x)$ と $x$ 軸、2 直線 $x=a$、$x=b$ で囲まれた部分を $x$ 軸のまわりに 1 回転させてできる立体の体積は $V=\pi\displaystyle\int_a^b\{f(x)\}^2\,dx$ である。`,
          R`断面積 $S(x)$ がわかる立体なら、一般に $V=\displaystyle\int_a^b S(x)\,dx$ である。`,
        ],
      },
    ],
    example: {
      ask: R`$\displaystyle\int_1^e\log x\,dx$ を求めよ。`,
      steps: [
        R`$\log x=(x)'\log x$ とみて部分積分する。`,
        R`$\Big[x\log x\Big]_1^e-\displaystyle\int_1^e x\cdot\dfrac1x\,dx=e-(e-1)$。`,
        R`よって値は $1$。`,
      ],
    },
    exercises: [
      {
        id: "ja-sb-1",
        ask: R`$\displaystyle\int_0^1xe^x\,dx$ を求めよ。`,
        answer: 1,
        hint: R`部分積分：$f(x)=x$、$g'(x)=e^x$。`,
        solution: [R`$\Big[xe^x\Big]_0^1-\displaystyle\int_0^1e^x\,dx=e-(e-1)=1$。`],
        verify: () => simpson((x) => x * Math.exp(x), 0, 1),
      },
      {
        id: "ja-sb-2",
        ask: R`$\displaystyle\int_0^1 2x(x^2+1)^3\,dx$ を求めよ。`,
        answer: 3.75,
        hint: R`$x^2+1=t$ とおくと $2x\,dx=dt$。`,
        solution: [R`$\displaystyle\int_1^2t^3\,dt=\Big[\dfrac{t^4}{4}\Big]_1^2=\dfrac{16-1}{4}=\dfrac{15}{4}$。`],
        verify: () => simpson((x) => 2 * x * (x * x + 1) ** 3, 0, 1),
      },
      {
        id: "ja-sb-3",
        ask: R`曲線 $y=\sqrt{x}$ $(0\leqq x\leqq4)$ と $x$ 軸で囲まれた部分を $x$ 軸のまわりに 1 回転させた立体の体積は $k\pi$ である。$k$ を求めよ。`,
        answer: 8,
        hint: R`$V=\pi\displaystyle\int_0^4(\sqrt{x})^2\,dx$。`,
        solution: [R`$\pi\displaystyle\int_0^4x\,dx=\pi\Big[\dfrac{x^2}{2}\Big]_0^4=8\pi$。`],
        verify: () => simpson((x) => Math.sqrt(x) ** 2, 0, 4),
      },
    ],
  },
  {
    id: "vector",
    level: "sC",
    title: "ベクトルと内積",
    ref: "数学C「ベクトル」：平面上のベクトルとその演算、ベクトルの内積、空間座標とベクトル。",
    summary: "ベクトルの成分、内積の定義と成分表示、垂直条件となす角。",
    sections: [
      {
        heading: "内積",
        body: [
          R`2 つのベクトル $\vec a$、$\vec b$ のなす角を $\theta$ とすると、内積は $\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta$。`,
          R`成分で $\vec a=(a_1,\,a_2)$、$\vec b=(b_1,\,b_2)$ なら $\vec a\cdot\vec b=a_1b_1+a_2b_2$。空間では $a_3b_3$ も加える。`,
        ],
      },
      {
        heading: "垂直条件となす角",
        body: [
          R`$\vec a\neq\vec0$、$\vec b\neq\vec0$ のとき、$\vec a\perp\vec b\iff\vec a\cdot\vec b=0$。`,
          R`なす角は $\cos\theta=\dfrac{\vec a\cdot\vec b}{|\vec a||\vec b|}$ から求められる。`,
        ],
      },
    ],
    example: {
      ask: R`$\vec a=(1,\,2)$、$\vec b=(3,\,1)$ のなす角 $\theta$ を求めよ。`,
      steps: [
        R`$\vec a\cdot\vec b=3+2=5$、$|\vec a|=\sqrt5$、$|\vec b|=\sqrt{10}$。`,
        R`$\cos\theta=\dfrac{5}{\sqrt5\sqrt{10}}=\dfrac{1}{\sqrt2}$。`,
        R`$0^\circ\leqq\theta\leqq180^\circ$ より $\theta=45^\circ$。`,
      ],
    },
    exercises: [
      {
        id: "ja-vc-1",
        ask: R`$\vec a=(2,\,3)$、$\vec b=(4,\,-1)$ のとき、内積 $\vec a\cdot\vec b$ を求めよ。`,
        answer: 5,
        hint: R`$a_1b_1+a_2b_2$。`,
        solution: [R`$8-3=5$。`],
        verify: () => 2 * 4 + 3 * -1,
      },
      {
        id: "ja-vc-2",
        ask: R`$|\vec a|=2$、$|\vec b|=3$ で、$\vec a$ と $\vec b$ のなす角が $60^\circ$ のとき、$\vec a\cdot\vec b$ を求めよ。`,
        answer: 3,
        hint: R`$|\vec a||\vec b|\cos60^\circ$。`,
        solution: [R`$2\cdot3\cdot\dfrac12=3$。`],
        verify: () => 2 * 3 * Math.cos(Math.PI / 3),
      },
      {
        id: "ja-vc-3",
        ask: R`$\vec a=(1,\,k)$ と $\vec b=(3,\,-6)$ が垂直になるような $k$ の値を求めよ。`,
        answer: 0.5,
        hint: R`垂直 $\iff$ 内積が $0$。`,
        solution: [R`$3-6k=0$ より $k=\dfrac12$。`],
        verify: () => 3 / 6,
      },
    ],
  },
  {
    id: "fukuso-heimen",
    level: "sC",
    title: "複素数平面",
    ref: "数学C「平面上の曲線と複素数平面」：複素数平面、複素数の極形式と乗法・除法、ド・モアブルの定理。",
    summary: "複素数を平面上の点として表し、極形式で積・商・累乗を計算する。",
    sections: [
      {
        heading: "絶対値と極形式",
        body: [
          R`複素数 $z=a+bi$ を座標平面上の点 $(a,\,b)$ で表す。絶対値は $|z|=\sqrt{a^2+b^2}$ で、原点からの距離を表す。`,
          R`$z=r(\cos\theta+i\sin\theta)$（$r=|z|$）を極形式といい、$\theta$ を偏角という。`,
        ],
      },
      {
        heading: "積・商とド・モアブルの定理",
        body: [
          R`極形式の積では絶対値をかけ、偏角をたす。商では絶対値をわり、偏角をひく。特に $\left|\dfrac{z_1}{z_2}\right|=\dfrac{|z_1|}{|z_2|}$。`,
          R`ド・モアブルの定理：整数 $n$ に対して $(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$。`,
        ],
      },
    ],
    example: {
      ask: R`$(1+i)^8$ を計算せよ。`,
      steps: [
        R`$1+i=\sqrt2\left(\cos\dfrac{\pi}{4}+i\sin\dfrac{\pi}{4}\right)$。`,
        R`ド・モアブルの定理より $(1+i)^8=(\sqrt2)^8(\cos2\pi+i\sin2\pi)$。`,
        R`$(1+i)^8=16$。`,
      ],
    },
    exercises: [
      {
        id: "ja-fh-1",
        ask: R`$\left|\dfrac{3+4i}{1-i}\right|$ の値を小数第 3 位まで求めよ。`,
        answer: 3.536,
        tol: 0.0005,
        hint: R`商の絶対値は絶対値の商。`,
        solution: [R`$\dfrac{|3+4i|}{|1-i|}=\dfrac{5}{\sqrt2}=\dfrac{5\sqrt2}{2}\approx3.536$。`],
        verify: () => Math.hypot(3, 4) / Math.hypot(1, -1),
      },
      {
        id: "ja-fh-2",
        ask: R`$(1-i)^6$ は純虚数である。その虚部を求めよ。`,
        answer: 8,
        hint: R`$1-i=\sqrt2\left\{\cos\left(-\dfrac{\pi}{4}\right)+i\sin\left(-\dfrac{\pi}{4}\right)\right\}$。`,
        solution: [R`$(1-i)^6=8\left\{\cos\left(-\dfrac{3\pi}{2}\right)+i\sin\left(-\dfrac{3\pi}{2}\right)\right\}=8i$。`, R`虚部は $8$。`],
        verify: () => { let re = 1, im = 0; for (let k = 0; k < 6; k++) { const a = re + im, b = im - re; re = a; im = b; } return Math.round(im * 1e6) / 1e6; },
      },
      {
        id: "ja-fh-3",
        ask: R`$(1+i)(\sqrt3+i)$ の偏角 $\theta$ $(0\leqq\theta<2\pi)$ は $k\pi$ である。$k$ を求めよ（分数で答えてよい）。`,
        answer: 5 / 12,
        tol: 0.005,
        hint: R`積の偏角は偏角の和：$\dfrac{\pi}{4}+\dfrac{\pi}{6}$。`,
        solution: [R`$\dfrac{\pi}{4}+\dfrac{\pi}{6}=\dfrac{5\pi}{12}$ より $k=\dfrac{5}{12}$。`],
        verify: () => { const re = Math.sqrt(3) - 1, im = 1 + Math.sqrt(3); return Math.atan2(im, re) / Math.PI; },
      },
    ],
  },
];
