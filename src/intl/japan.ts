import { R, type Curriculum } from "./types.ts";
import { simpson } from "./verify.ts";
import { JAPAN_ADVANCED } from "./japanAdvanced.ts";
import { JAPAN_CHUGAKU } from "./japanChugaku.ts";

/** 中学校学習指導要領（平成29年告示）と高等学校学習指導要領（平成30年告示）の数学から、柱となる単元を選んだ。 */
export const JAPAN: Curriculum = {
  id: "nhat",
  lang: "ja",
  name: "中学校・高等学校の数学",
  country: { vi: "Nhật Bản", en: "Japan", native: "日本" },
  summary: "学習指導要領の中学校数学（第1学年〜第3学年）と、高等学校の数学Ⅰ・A・Ⅱ・B・Ⅲ・Cの中心となる単元を、要点、例題、練習問題の順にまとめた。練習問題はその場で答え合わせができる。",
  sources: [
    { label: "大日本図書「中学校学習指導要領（平成29年告示）数学 内容一覧」", url: "https://www.dainippon-tosho.co.jp/math/files/cos2017j_sugaku_f.pdf" },
    { label: "文部科学省「高等学校学習指導要領（平成30年告示）解説 数学編」", url: "https://www.mext.go.jp/content/20230217-mxt_kyoiku02-100002620_05.pdf" },
  ],
  levels: [
    { id: "c1", name: "中学校第1学年", note: "正の数・負の数、文字と式、一元一次方程式、比例と反比例、平面図形・空間図形" },
    { id: "c2", name: "中学校第2学年", note: "式の計算、連立方程式、一次関数、図形の合同、確率、箱ひげ図" },
    { id: "c3", name: "中学校第3学年", note: "平方根、展開と因数分解、二次方程式、関数 y=ax²、相似、三平方の定理" },
    { id: "s1", name: "数学Ⅰ", note: "数と式、図形と計量、二次関数、データの分析" },
    { id: "sA", name: "数学A", note: "図形の性質、場合の数と確率" },
    { id: "s2", name: "数学Ⅱ", note: "いろいろな式、図形と方程式、指数関数・対数関数、三角関数、微分・積分の考え" },
    { id: "sB", name: "数学B", note: "数列、統計的な推測" },
    { id: "s3", name: "数学Ⅲ", note: "極限、微分法、積分法" },
    { id: "sC", name: "数学C", note: "ベクトル、平面上の曲線と複素数平面" },
  ],
  lessons: [
    ...JAPAN_CHUGAKU,
    {
      id: "niji-kansu",
      level: "s1",
      title: "二次関数のグラフと最大・最小",
      ref: "数学Ⅰ「二次関数」：二次関数の値の変化、最大・最小、二次方程式・二次不等式との関係。",
      summary: "平方完成で頂点を求め、定義域に注意して最大値・最小値を調べる。判別式でグラフと x 軸の共有点を判定する。",
      sections: [
        {
          heading: "平方完成と頂点",
          body: [
            R`二次関数 $y=ax^2+bx+c$ は $y=a(x-p)^2+q$ の形に変形できる。これを平方完成という。グラフは頂点 $(p,\,q)$、軸 $x=p$ の放物線である。`,
            R`$a>0$ のとき下に凸で、$x=p$ で最小値 $q$ をとる。$a<0$ のときは上に凸で、$x=p$ で最大値 $q$ をとる。定義域が限られているときは、軸と定義域の位置関係を調べ、端の値とも比べる。`,
          ],
        },
        {
          heading: "判別式と共有点",
          body: [
            R`二次方程式 $ax^2+bx+c=0$ の解は $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$ である。$D=b^2-4ac$ を判別式という。`,
            R`放物線 $y=ax^2+bx+c$ と $x$ 軸の共有点の個数は、$D>0$ なら 2 個、$D=0$ なら 1 個（接する）、$D<0$ なら 0 個である。`,
          ],
        },
      ],
      example: {
        ask: R`$y=2x^2-8x+5$ $(0\leqq x\leqq5)$ の最大値と最小値を求めよ。`,
        steps: [
          R`平方完成すると $y=2(x-2)^2-3$。頂点は $(2,\,-3)$ で、下に凸である。`,
          R`軸 $x=2$ は定義域に含まれるので、最小値は $x=2$ のとき $-3$。`,
          R`軸から遠い端は $x=5$ で、最大値は $2\cdot25-40+5=15$。`,
        ],
      },
      exercises: [
        {
          id: "ja-nk-1",
          ask: R`$y=x^2+4x+1$ の最小値を求めよ。`,
          answer: -3,
          hint: R`$x^2+4x=(x+2)^2-4$ と変形する。`,
          solution: [R`$y=(x+2)^2-3$ なので、$x=-2$ のとき最小値 $-3$。`],
          verify: () => (-2) ** 2 + 4 * -2 + 1,
        },
        {
          id: "ja-nk-2",
          ask: R`$y=-x^2+6x$ $(1\leqq x\leqq4)$ の最大値を求めよ。`,
          answer: 9,
          hint: R`軸 $x=3$ が定義域に入っているか確かめる。`,
          solution: [R`$y=-(x-3)^2+9$。軸 $x=3$ は定義域内なので、最大値は $9$。`],
          verify: () => { let m = -Infinity; for (let i = 0; i <= 3000; i++) { const x = 1 + i / 1000; m = Math.max(m, -x * x + 6 * x); } return m; },
        },
        {
          id: "ja-nk-3",
          ask: R`放物線 $y=x^2-2x+k$ が $x$ 軸に接するとき、定数 $k$ の値を求めよ。`,
          answer: 1,
          hint: R`接する条件は $D=0$ である。`,
          solution: [R`$D=(-2)^2-4k=4-4k=0$ より $k=1$。`],
          verify: () => 4 / 4,
        },
      ],
    },
    {
      id: "zukei-keiryo",
      level: "s1",
      title: "正弦定理・余弦定理と三角形の面積",
      ref: "数学Ⅰ「図形と計量」：三角比、正弦定理、余弦定理、図形の計量。",
      summary: "三角形の辺と角の関係を正弦定理・余弦定理で表し、2 辺とその間の角から面積を求める。",
      sections: [
        {
          heading: "正弦定理と余弦定理",
          body: [
            R`$\triangle ABC$ の外接円の半径を $R$ とすると、$\dfrac{a}{\sin A}=\dfrac{b}{\sin B}=\dfrac{c}{\sin C}=2R$ が成り立つ（正弦定理）。`,
            R`また $a^2=b^2+c^2-2bc\cos A$ が成り立つ（余弦定理）。3 辺がわかれば $\cos A=\dfrac{b^2+c^2-a^2}{2bc}$ から角も求められる。`,
          ],
        },
        {
          heading: "三角形の面積",
          body: [
            R`2 辺 $b,\,c$ とその間の角 $A$ がわかっているとき、面積は $S=\dfrac12bc\sin A$ である。`,
            R`$\sin150^\circ=\dfrac12$、$\cos120^\circ=-\dfrac12$ のように、鈍角の三角比は $180^\circ-\theta$ の値から求める。`,
          ],
        },
      ],
      example: {
        ask: R`$\triangle ABC$ において $b=5$、$c=8$、$A=60^\circ$ のとき、$a$ と面積 $S$ を求めよ。`,
        steps: [
          R`余弦定理より $a^2=25+64-2\cdot5\cdot8\cdot\dfrac12=49$。よって $a=7$。`,
          R`$S=\dfrac12\cdot5\cdot8\cdot\sin60^\circ=20\cdot\dfrac{\sqrt3}{2}=10\sqrt3$。`,
        ],
      },
      exercises: [
        {
          id: "ja-zk-1",
          ask: R`$\triangle ABC$ において $b=3$、$c=5$、$A=120^\circ$ のとき、$a$ を求めよ。`,
          answer: 7,
          hint: R`$\cos120^\circ=-\dfrac12$ を使う。`,
          solution: [R`$a^2=9+25-2\cdot3\cdot5\cdot\left(-\dfrac12\right)=49$ より $a=7$。`],
          verify: () => Math.sqrt(9 + 25 - 2 * 3 * 5 * Math.cos((2 * Math.PI) / 3)),
        },
        {
          id: "ja-zk-2",
          ask: R`$\triangle ABC$ において $a=6$、$A=30^\circ$ のとき、外接円の半径 $R$ を求めよ。`,
          answer: 6,
          hint: R`正弦定理 $\dfrac{a}{\sin A}=2R$。`,
          solution: [R`$2R=\dfrac{6}{\sin30^\circ}=12$ より $R=6$。`],
          verify: () => 6 / Math.sin(Math.PI / 6) / 2,
        },
        {
          id: "ja-zk-3",
          ask: R`$\triangle ABC$ において $b=4$、$c=6$、$A=150^\circ$ のとき、面積を求めよ。`,
          answer: 6,
          hint: R`$S=\dfrac12bc\sin A$、$\sin150^\circ=\dfrac12$。`,
          solution: [R`$S=\dfrac12\cdot4\cdot6\cdot\dfrac12=6$。`],
          verify: () => 0.5 * 4 * 6 * Math.sin((5 * Math.PI) / 6),
        },
      ],
    },
    {
      id: "baai-kakuritsu",
      level: "sA",
      title: "順列・組合せと確率",
      ref: "数学A「場合の数と確率」：順列、組合せ、確率とその基本的な法則、独立な試行の確率。",
      summary: "並べ方と選び方を区別して数え、余事象や反復試行を使って確率を求める。",
      sections: [
        {
          heading: "順列と組合せ",
          body: [
            R`異なる $n$ 個から $r$ 個を取り出して並べる順列の総数は $\,{}_n\mathrm{P}_r=\dfrac{n!}{(n-r)!}$、並べずに選ぶだけの組合せの総数は $\,{}_n\mathrm{C}_r=\dfrac{n!}{r!\,(n-r)!}$ である。`,
            R`「少なくとも 1 つ」を数えるときは、全体から「1 つもない」場合を引くと簡単になることが多い。`,
          ],
        },
        {
          heading: "確率",
          body: [
            R`どの根元事象も同様に確からしいとき、事象 $A$ の確率は $P(A)=\dfrac{n(A)}{n(U)}$。余事象について $P(\overline{A})=1-P(A)$ が成り立つ。`,
            R`1 回の試行で事象 $A$ が起こる確率が $p$ のとき、この試行を $n$ 回繰り返して $A$ がちょうど $r$ 回起こる確率は $\,{}_n\mathrm{C}_r\,p^r(1-p)^{n-r}$ である（反復試行）。`,
          ],
        },
      ],
      example: {
        ask: R`男子 4 人、女子 3 人から 3 人を選ぶとき、女子が少なくとも 1 人含まれる選び方は何通りか。`,
        steps: [
          R`選び方の総数は $\,{}_7\mathrm{C}_3=35$ 通り。`,
          R`女子が 1 人も含まれないのは男子だけから選ぶ場合で、$\,{}_4\mathrm{C}_3=4$ 通り。`,
          R`よって $35-4=31$ 通り。`,
        ],
      },
      exercises: [
        {
          id: "ja-bk-1",
          ask: R`6 人の中から委員長と副委員長を 1 人ずつ選ぶ方法は何通りか。`,
          answer: 30,
          hint: R`役割が違うので順列 $\,{}_6\mathrm{P}_2$。`,
          solution: [R`$\,{}_6\mathrm{P}_2=6\cdot5=30$ 通り。`],
          verify: () => 6 * 5,
        },
        {
          id: "ja-bk-2",
          ask: R`硬貨を 5 回投げるとき、表がちょうど 3 回出る確率を求めよ（分数で答えてよい）。`,
          answer: 5 / 16,
          hint: R`反復試行の確率 $\,{}_5\mathrm{C}_3\left(\dfrac12\right)^3\left(\dfrac12\right)^2$。`,
          solution: [R`$\,{}_5\mathrm{C}_3\left(\dfrac12\right)^5=\dfrac{10}{32}=\dfrac{5}{16}$。`],
          verify: () => { let hits = 0; for (let m = 0; m < 32; m++) { let c = 0; for (let b = 0; b < 5; b++) c += (m >> b) & 1; if (c === 3) hits++; } return hits / 32; },
        },
        {
          id: "ja-bk-3",
          ask: R`1 から 10 までの番号のカードから同時に 2 枚引くとき、2 枚とも偶数である確率を求めよ。`,
          answer: 2 / 9,
          hint: R`偶数のカードは 5 枚ある。`,
          solution: [R`$\dfrac{\,{}_5\mathrm{C}_2}{\,{}_{10}\mathrm{C}_2}=\dfrac{10}{45}=\dfrac29$。`],
          verify: () => { let good = 0, all = 0; for (let i = 1; i <= 10; i++) for (let j = i + 1; j <= 10; j++) { all++; if (i % 2 === 0 && j % 2 === 0) good++; } return good / all; },
        },
      ],
    },
    {
      id: "shisu-taisu",
      level: "s2",
      title: "指数関数と対数関数",
      ref: "数学Ⅱ「指数関数・対数関数」：指数の拡張、指数関数、対数、対数関数、常用対数。",
      summary: "指数を有理数まで広げ、対数を指数の逆として定め、常用対数で大きな数の桁数を調べる。",
      sections: [
        {
          heading: "指数の拡張",
          body: [
            R`$a>0$ のとき、$a^0=1$、$a^{-n}=\dfrac{1}{a^n}$、$a^{\frac mn}=\sqrt[n]{a^m}$ と定める。指数法則 $a^pa^q=a^{p+q}$、$(a^p)^q=a^{pq}$ は有理数の指数でも成り立つ。`,
            R`$a>1$ のとき指数関数 $y=a^x$ は増加関数、$0<a<1$ のとき減少関数である。`,
          ],
        },
        {
          heading: "対数と常用対数",
          body: [
            R`$a>0$、$a\neq1$、$M>0$ のとき、$a^p=M\iff p=\log_aM$。$\log_aMN=\log_aM+\log_aN$、$\log_a\dfrac MN=\log_aM-\log_aN$、$\log_aM^k=k\log_aM$ が成り立つ。`,
            R`底の変換公式 $\log_ab=\dfrac{\log_cb}{\log_ca}$ も大切である。$N$ が $n$ 桁の正の整数であることは $n-1\leqq\log_{10}N<n$ と同じである。`,
          ],
        },
      ],
      example: {
        ask: R`$\log_{10}2=0.3010$ として、$2^{50}$ は何桁の数か。`,
        steps: [
          R`$\log_{10}2^{50}=50\log_{10}2=15.05$。`,
          R`$15\leqq15.05<16$ なので $10^{15}\leqq2^{50}<10^{16}$。`,
          R`よって $2^{50}$ は 16 桁の数である。`,
        ],
      },
      exercises: [
        {
          id: "ja-st-1",
          ask: R`$8^{\frac23}$ の値を求めよ。`,
          answer: 4,
          hint: R`$8=2^3$ と書き直す。`,
          solution: [R`$8^{\frac23}=(2^3)^{\frac23}=2^2=4$。`],
          verify: () => Math.round(8 ** (2 / 3) * 1e9) / 1e9,
        },
        {
          id: "ja-st-2",
          ask: R`$\log_2 48-\log_2 3$ の値を求めよ。`,
          answer: 4,
          hint: R`差は商の対数にまとめられる。`,
          solution: [R`$\log_2\dfrac{48}{3}=\log_2 16=4$。`],
          verify: () => Math.round((Math.log2(48) - Math.log2(3)) * 1e9) / 1e9,
        },
        {
          id: "ja-st-3",
          ask: R`$\log_{10}3=0.4771$ として、$3^{20}$ は何桁の数か。`,
          answer: 10,
          hint: R`$\log_{10}3^{20}=20\log_{10}3$ を計算する。`,
          solution: [R`$20\times0.4771=9.542$。`, R`$9\leqq9.542<10$ なので 10 桁。`],
          verify: () => String(3 ** 20).length,
        },
      ],
    },
    {
      id: "bibun-sekibun",
      level: "s2",
      title: "微分・積分の考え",
      ref: "数学Ⅱ「微分・積分の考え」：微分係数と導関数、導関数の応用、不定積分と定積分、面積。",
      summary: "導関数で接線の傾きと関数の増減を調べ、定積分で放物線が囲む面積を求める。",
      sections: [
        {
          heading: "導関数と増減",
          body: [
            R`関数 $f(x)$ の $x=a$ における微分係数は $f'(a)=\lim\limits_{h\to0}\dfrac{f(a+h)-f(a)}{h}$。$(x^n)'=nx^{n-1}$、定数の導関数は $0$ である。`,
            R`曲線 $y=f(x)$ 上の点 $(a,\,f(a))$ における接線は $y-f(a)=f'(a)(x-a)$。$f'(x)$ の符号が正から負に変わる点で極大、負から正に変わる点で極小となる。`,
          ],
        },
        {
          heading: "定積分と面積",
          body: [
            R`$F'(x)=f(x)$ のとき $\displaystyle\int_a^b f(x)\,dx=\Big[F(x)\Big]_a^b=F(b)-F(a)$。`,
            R`$a\leqq x\leqq b$ で $f(x)\geqq0$ のとき、曲線 $y=f(x)$ と $x$ 軸、2 直線 $x=a$、$x=b$ で囲まれた部分の面積は $\displaystyle\int_a^b f(x)\,dx$ である。`,
          ],
        },
      ],
      example: {
        ask: R`$f(x)=x^3-3x^2$ の極値を求めよ。`,
        steps: [
          R`$f'(x)=3x^2-6x=3x(x-2)$。`,
          R`$f'(x)$ の符号は $x<0$ で正、$0<x<2$ で負、$x>2$ で正。`,
          R`よって $x=0$ で極大値 $0$、$x=2$ で極小値 $-4$。`,
        ],
      },
      exercises: [
        {
          id: "ja-bs-1",
          ask: R`$f(x)=x^3-6x^2+9x$ の極大値を求めよ。`,
          answer: 4,
          hint: R`$f'(x)=3(x-1)(x-3)$。`,
          solution: [R`$f'(x)$ は $x=1$ で正から負に変わるので、極大値は $f(1)=1-6+9=4$。`],
          verify: () => { const f = (x: number) => x ** 3 - 6 * x * x + 9 * x; let m = -Infinity; for (let i = 0; i <= 2000; i++) m = Math.max(m, f(i / 1000)); return m; },
        },
        {
          id: "ja-bs-2",
          ask: R`定積分 $\displaystyle\int_1^3(x^2+1)\,dx$ を求めよ（分数で答えてよい）。`,
          answer: 32 / 3,
          tol: 0.005,
          hint: R`$x^2+1$ の原始関数は $\dfrac{x^3}{3}+x$。`,
          solution: [R`$\Big[\dfrac{x^3}{3}+x\Big]_1^3=(9+3)-\left(\dfrac13+1\right)=\dfrac{32}{3}$。`],
          verify: () => simpson((x) => x * x + 1, 1, 3),
        },
        {
          id: "ja-bs-3",
          ask: R`放物線 $y=-x^2+2x$ と $x$ 軸で囲まれた部分の面積を求めよ（分数で答えてよい）。`,
          answer: 4 / 3,
          tol: 0.005,
          hint: R`$x$ 軸との交点は $x=0,\,2$。`,
          solution: [R`$\displaystyle\int_0^2(-x^2+2x)\,dx=\Big[-\dfrac{x^3}{3}+x^2\Big]_0^2=-\dfrac83+4=\dfrac43$。`],
          verify: () => simpson((x) => -x * x + 2 * x, 0, 2),
        },
      ],
    },
    {
      id: "suretsu",
      level: "sB",
      title: "数列と漸化式",
      ref: "数学B「数列」：等差数列と等比数列、いろいろな数列（和の記号 Σ）、漸化式と数学的帰納法。",
      summary: "等差数列・等比数列の一般項と和、Σ の公式、漸化式 $a_{n+1}=pa_n+q$ の解き方。",
      sections: [
        {
          heading: "等差数列・等比数列と Σ",
          body: [
            R`初項 $a$、公差 $d$ の等差数列は $a_n=a+(n-1)d$、和は $S_n=\dfrac{n}{2}\{2a+(n-1)d\}$。初項 $a$、公比 $r$ の等比数列は $a_n=ar^{n-1}$、$r\neq1$ のとき $S_n=\dfrac{a(r^n-1)}{r-1}$。`,
            R`$\displaystyle\sum_{k=1}^{n}k=\dfrac12n(n+1)$、$\displaystyle\sum_{k=1}^{n}k^2=\dfrac16n(n+1)(2n+1)$、$\displaystyle\sum_{k=1}^{n}k^3=\left\{\dfrac12n(n+1)\right\}^2$。`,
          ],
        },
        {
          heading: "漸化式",
          body: [
            R`$a_{n+1}=pa_n+q$ $(p\neq1)$ の形の漸化式は、$\alpha=p\alpha+q$ を満たす $\alpha$ を用いて $a_{n+1}-\alpha=p(a_n-\alpha)$ と変形する。$\{a_n-\alpha\}$ は公比 $p$ の等比数列になる。`,
            R`得られた一般項が正しいことは、数学的帰納法で確かめることもできる。`,
          ],
        },
      ],
      example: {
        ask: R`$a_1=1$、$a_{n+1}=2a_n+1$ で定められる数列の一般項を求めよ。`,
        steps: [
          R`$\alpha=2\alpha+1$ より $\alpha=-1$。よって $a_{n+1}+1=2(a_n+1)$。`,
          R`$\{a_n+1\}$ は初項 $2$、公比 $2$ の等比数列なので $a_n+1=2^n$。`,
          R`したがって $a_n=2^n-1$。`,
        ],
      },
      exercises: [
        {
          id: "ja-sr-1",
          ask: R`初項 $5$、公差 $3$ の等差数列の第 20 項を求めよ。`,
          answer: 62,
          hint: R`$a_n=a+(n-1)d$。`,
          solution: [R`$a_{20}=5+19\cdot3=62$。`],
          verify: () => { let a = 5; for (let n = 1; n < 20; n++) a += 3; return a; },
        },
        {
          id: "ja-sr-2",
          ask: R`$\displaystyle\sum_{k=1}^{10}k^2$ の値を求めよ。`,
          answer: 385,
          hint: R`$\dfrac16n(n+1)(2n+1)$ に $n=10$ を代入する。`,
          solution: [R`$\dfrac16\cdot10\cdot11\cdot21=385$。`],
          verify: () => { let s = 0; for (let k = 1; k <= 10; k++) s += k * k; return s; },
        },
        {
          id: "ja-sr-3",
          ask: R`$a_1=2$、$a_{n+1}=3a_n-2$ で定められる数列について、$a_5$ を求めよ。`,
          answer: 82,
          hint: R`$\alpha=3\alpha-2$ より $\alpha=1$。$\{a_n-1\}$ は公比 $3$ の等比数列。`,
          solution: [R`$a_n-1=3^{n-1}(a_1-1)=3^{n-1}$ より $a_n=3^{n-1}+1$。`, R`$a_5=81+1=82$。`],
          verify: () => { let a = 2; for (let n = 1; n < 5; n++) a = 3 * a - 2; return a; },
        },
      ],
    },
    ...JAPAN_ADVANCED,
  ],
};
