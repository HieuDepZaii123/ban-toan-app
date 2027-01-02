import { R, type Curriculum } from "./types.ts";
import { choose, maxOn, simpson, slope } from "./verify.ts";

/** Australian Curriculum senior secondary: Mathematical Methods Units 1 to 4, then Specialist Mathematics. */
export const AUSTRALIA: Curriculum = {
  id: "uc",
  lang: "en",
  name: "Senior secondary maths in Australia",
  country: { vi: "Úc", en: "Australia", native: "Australia" },
  summary: "Core topics from Mathematical Methods, Units 1 to 4, and a first step into Specialist Mathematics, following the Australian Curriculum. Each lesson has the key ideas, a worked example and questions you can check as you go.",
  sources: [
    { label: "Australian Curriculum: structure of Mathematical Methods", url: "https://australiancurriculum.edu.au/senior-secondary-curriculum/mathematics/mathematical-methods/structure-of-mathematical-methods" },
    { label: "Australian Curriculum: structure of Specialist Mathematics", url: "https://australiancurriculum.edu.au/senior-secondary-curriculum/mathematics/specialist-mathematics/structure-of-specialist-mathematics" },
  ],
  levels: [
    { id: "mm12", name: "Mathematical Methods, Units 1 and 2", note: "Functions and graphs, trigonometric functions, counting and probability, exponentials, sequences and series, introductory calculus." },
    { id: "mm34", name: "Mathematical Methods, Units 3 and 4", note: "Further differentiation, integrals, discrete and continuous random variables, the logarithmic function." },
    { id: "sm34", name: "Specialist Mathematics, Units 3 and 4", note: "Complex numbers, functions and sketching graphs, vectors in three dimensions, integration techniques." },
  ],
  lessons: [
    {
      id: "trig-functions",
      level: "mm12",
      title: "Trigonometric functions",
      ref: "Mathematical Methods Unit 1, Trigonometric functions: radian measure, exact values, graphs of sine, cosine and tangent, and solving trigonometric equations.",
      summary: "Radians and exact values, amplitude, period and vertical shift, and solving equations over an interval.",
      sections: [
        {
          heading: "Graphs and transformations",
          body: [
            R`The graph of $y=a\sin\big(b(x-c)\big)+d$ has amplitude $|a|$, period $\dfrac{2\pi}{b}$ (for $b>0$), horizontal translation $c$ and a centre line at $y=d$. The same holds for cosine.`,
            R`So the maximum value is $d+|a|$ and the minimum value is $d-|a|$.`,
          ],
        },
        {
          heading: "Solving equations",
          body: [
            R`Find the reference angle from the exact values, such as $\sin\dfrac{\pi}{6}=\dfrac12$ and $\cos\dfrac{\pi}{3}=\dfrac12$, then use the signs in each quadrant.`,
            R`List every solution in the given interval: each extra period of $2\pi$ adds new solutions.`,
          ],
        },
      ],
      example: {
        ask: R`Solve $2\sin x=1$ for $0\le x\le2\pi$.`,
        steps: [
          R`$\sin x=\dfrac12$, so the reference angle is $\dfrac{\pi}{6}$.`,
          R`Sine is positive in the first and second quadrants.`,
          R`$x=\dfrac{\pi}{6}$ or $x=\pi-\dfrac{\pi}{6}=\dfrac{5\pi}{6}$.`,
        ],
      },
      exercises: [
        {
          id: "au-tf-1",
          ask: R`The period of $y=3\cos(4x)$ is $k\pi$. Find $k$.`,
          answer: 0.5,
          hint: R`The period is $\dfrac{2\pi}{b}$.`,
          solution: [R`Period $=\dfrac{2\pi}{4}=\dfrac{\pi}{2}$, so $k=\dfrac12$.`],
          verify: () => 2 / 4,
        },
        {
          id: "au-tf-2",
          ask: R`Find the maximum value of $y=2\sin\left(x-\dfrac{\pi}{4}\right)+5$.`,
          answer: 7,
          hint: R`The maximum is $d+|a|$.`,
          solution: [R`The amplitude is $2$ and the centre line is $y=5$, so the maximum is $7$.`],
          verify: () => Math.round(maxOn((x) => 2 * Math.sin(x - Math.PI / 4) + 5, 0, 2 * Math.PI) * 1e4) / 1e4,
        },
        {
          id: "au-tf-3",
          ask: R`How many solutions does $\cos x=\dfrac12$ have for $0\le x\le4\pi$?`,
          answer: 4,
          hint: R`There are two solutions in each interval of length $2\pi$.`,
          solution: [R`$x=\dfrac{\pi}{3},\ \dfrac{5\pi}{3},\ \dfrac{7\pi}{3},\ \dfrac{11\pi}{3}$: four solutions.`],
          verify: () => { let n = 0; const steps = 400000; for (let i = 0; i < steps; i++) { const a = Math.cos((4 * Math.PI * i) / steps) - 0.5, b = Math.cos((4 * Math.PI * (i + 1)) / steps) - 0.5; if (a === 0 || a * b < 0) n++; } return n; },
        },
      ],
    },
    {
      id: "sequences-series",
      level: "mm12",
      title: "Arithmetic and geometric sequences",
      ref: "Mathematical Methods Unit 2, Arithmetic and geometric sequences and series: recursive definitions, the general term and partial sums.",
      summary: "Recursive and explicit rules, the $n$th term, and the sum of the first $n$ terms.",
      sections: [
        {
          heading: "Arithmetic sequences",
          body: [
            R`An arithmetic sequence has the recursive rule $t_{n+1}=t_n+d$, so $t_n=a+(n-1)d$ where $a$ is the first term.`,
            R`The sum of the first $n$ terms is $S_n=\dfrac n2\big(2a+(n-1)d\big)$, or $\dfrac n2(a+l)$ where $l$ is the last term.`,
          ],
        },
        {
          heading: "Geometric sequences",
          body: [
            R`A geometric sequence has $t_{n+1}=rt_n$, so $t_n=ar^{n-1}$. Constant percentage growth or decay gives a geometric sequence.`,
            R`For $r\neq1$, $S_n=\dfrac{a(r^n-1)}{r-1}$.`,
          ],
        },
      ],
      example: {
        ask: R`A runner trains 5 km in the first week and adds 1.5 km each week. How far do they run in total over 12 weeks?`,
        steps: [
          R`This is arithmetic with $a=5$ and $d=1.5$; the 12th week is $t_{12}=5+11(1.5)=21.5$ km.`,
          R`$S_{12}=\dfrac{12}{2}(5+21.5)$.`,
          R`$S_{12}=6\times26.5=159$ km.`,
        ],
      },
      exercises: [
        {
          id: "au-ss-1",
          ask: R`For the sequence $7, 11, 15, \ldots$ find $t_{25}$.`,
          answer: 103,
          hint: R`$a=7$ and $d=4$.`,
          solution: [R`$t_{25}=7+24\times4=103$.`],
          verify: () => { let t = 7; for (let n = 1; n < 25; n++) t += 4; return t; },
        },
        {
          id: "au-ss-2",
          ask: R`For the geometric sequence $2, 6, 18, \ldots$ find the sum of the first 8 terms.`,
          answer: 6560,
          hint: R`$a=2$ and $r=3$.`,
          solution: [R`$S_8=\dfrac{2(3^8-1)}{3-1}=3^8-1=6560$.`],
          verify: () => { let s = 0; for (let n = 0; n < 8; n++) s += 2 * 3 ** n; return s; },
        },
        {
          id: "au-ss-3",
          ask: R`A geometric sequence has $t_3=12$ and $t_6=96$. Find the first term.`,
          answer: 3,
          hint: R`$\dfrac{t_6}{t_3}=r^3$.`,
          solution: [R`$r^3=8$, so $r=2$.`, R`$a=\dfrac{t_3}{r^2}=\dfrac{12}{4}=3$.`],
          verify: () => 12 / Math.cbrt(96 / 12) ** 2,
        },
      ],
    },
    {
      id: "differentiation-rules",
      level: "mm34",
      title: "Further differentiation and optimisation",
      ref: "Mathematical Methods Unit 3, Further differentiation and applications: derivatives of exponential and trigonometric functions, the product, quotient and chain rules, and optimisation.",
      summary: R`Differentiating products, quotients and compositions of $e^x$, $\sin x$, $\cos x$ and polynomials, then finding maximum values.`,
      sections: [
        {
          heading: "Rules",
          body: [
            R`$\dfrac{d}{dx}e^{kx}=ke^{kx}$, $\dfrac{d}{dx}\sin x=\cos x$ and $\dfrac{d}{dx}\cos x=-\sin x$.`,
            R`Product rule $(uv)'=u'v+uv'$; quotient rule $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$; chain rule $\dfrac{dy}{dx}=\dfrac{dy}{du}\cdot\dfrac{du}{dx}$.`,
          ],
        },
        {
          heading: "Optimisation",
          body: [
            R`Express the quantity as a function of one variable on a sensible domain, find where the derivative is zero, and compare with the endpoints.`,
            R`A sign diagram of the derivative shows whether each stationary point is a maximum or a minimum.`,
          ],
        },
      ],
      example: {
        ask: R`Differentiate $y=x^2e^{3x}$.`,
        steps: [
          R`Let $u=x^2$ and $v=e^{3x}$, so $u'=2x$ and $v'=3e^{3x}$.`,
          R`$\dfrac{dy}{dx}=2xe^{3x}+3x^2e^{3x}$.`,
          R`Factorised: $\dfrac{dy}{dx}=xe^{3x}(2+3x)$.`,
        ],
      },
      exercises: [
        {
          id: "au-dr-1",
          ask: R`Let $f(x)=e^{2x}\cos x$. Find $f'(0)$.`,
          answer: 2,
          hint: R`Product rule with $u=e^{2x}$ and $v=\cos x$.`,
          solution: [R`$f'(x)=2e^{2x}\cos x-e^{2x}\sin x$.`, R`$f'(0)=2$.`],
          verify: () => Math.round(slope((x) => Math.exp(2 * x) * Math.cos(x), 0) * 1e4) / 1e4,
        },
        {
          id: "au-dr-2",
          ask: R`Let $y=\dfrac{x}{x^2+1}$. Find the value of $\dfrac{dy}{dx}$ at $x=0$.`,
          answer: 1,
          hint: R`Quotient rule.`,
          solution: [R`$\dfrac{dy}{dx}=\dfrac{(x^2+1)-2x^2}{(x^2+1)^2}=\dfrac{1-x^2}{(x^2+1)^2}$.`, R`At $x=0$ this is $1$.`],
          verify: () => Math.round(slope((x) => x / (x * x + 1), 0) * 1e4) / 1e4,
        },
        {
          id: "au-dr-3",
          ask: R`An open box is made from a 12 cm by 12 cm sheet by cutting a square of side $x$ cm from each corner and folding up the sides. Find the maximum volume in $\text{cm}^3$.`,
          answer: 128,
          hint: R`$V=x(12-2x)^2$ for $0<x<6$.`,
          solution: [R`$V'=(12-2x)^2-4x(12-2x)=(12-2x)(12-6x)$, which is zero at $x=2$ in the domain.`, R`$V(2)=2\times8^2=128\ \text{cm}^3$.`],
          verify: () => Math.round(maxOn((x) => x * (12 - 2 * x) ** 2, 0, 6, 60000)),
        },
      ],
    },
    {
      id: "discrete-random-variables",
      level: "mm34",
      title: "Discrete random variables",
      ref: "Mathematical Methods Unit 3, Discrete random variables: probability distributions, expected value and variance, Bernoulli and binomial distributions.",
      summary: R`Probability tables, $E(X)$ and $\mathrm{Var}(X)$, and the mean and variance of a binomial distribution.`,
      sections: [
        {
          heading: "Expected value and variance",
          body: [
            R`A discrete probability distribution lists each value $x$ with its probability $p(x)$; the probabilities are between $0$ and $1$ and add up to $1$.`,
            R`$E(X)=\sum x\,p(x)$ and $\mathrm{Var}(X)=E(X^2)-\big(E(X)\big)^2$. The standard deviation is $\sqrt{\mathrm{Var}(X)}$.`,
          ],
        },
        {
          heading: "The binomial distribution",
          body: [
            R`If $X$ counts successes in $n$ independent trials, each with success probability $p$, then $X\sim\mathrm{Bin}(n,p)$ and $P(X=x)=\binom nx p^x(1-p)^{n-x}$.`,
            R`For a binomial variable, $E(X)=np$ and $\mathrm{Var}(X)=np(1-p)$.`,
          ],
        },
      ],
      example: {
        ask: R`$X$ takes the values $0, 1, 2, 3$ with probabilities $0.1, 0.3, 0.4, 0.2$. Find $E(X)$ and $\mathrm{Var}(X)$.`,
        steps: [
          R`$E(X)=0+0.3+0.8+0.6=1.7$.`,
          R`$E(X^2)=0+0.3+1.6+1.8=3.7$.`,
          R`$\mathrm{Var}(X)=3.7-1.7^2=0.81$.`,
        ],
      },
      exercises: [
        {
          id: "au-dv-1",
          ask: R`$X$ takes the values $1, 2, 3$ with probabilities $0.2, 0.5$ and $k$. Find $k$.`,
          answer: 0.3,
          hint: R`The probabilities must add up to $1$.`,
          solution: [R`$k=1-0.2-0.5=0.3$.`],
          verify: () => 1 - 0.2 - 0.5,
        },
        {
          id: "au-dv-2",
          ask: R`$X\sim\mathrm{Bin}(20, 0.3)$. Find $\mathrm{Var}(X)$.`,
          answer: 4.2,
          hint: R`$\mathrm{Var}(X)=np(1-p)$.`,
          solution: [R`$20\times0.3\times0.7=4.2$.`],
          verify: () => { let m = 0, m2 = 0; for (let x = 0; x <= 20; x++) { const p = choose(20, x) * 0.3 ** x * 0.7 ** (20 - x); m += x * p; m2 += x * x * p; } return m2 - m * m; },
        },
        {
          id: "au-dv-3",
          ask: R`In a game you roll a fair die. You win 6 points for a six and lose 1 point otherwise. Find the expected number of points per roll. A fraction is fine.`,
          answer: 1 / 6,
          tol: 0.005,
          hint: R`$E(X)=6\times\dfrac16+(-1)\times\dfrac56$.`,
          solution: [R`$E(X)=1-\dfrac56=\dfrac16$.`],
          verify: () => { let s = 0; for (let face = 1; face <= 6; face++) s += (face === 6 ? 6 : -1) / 6; return s; },
        },
      ],
    },
    {
      id: "continuous-normal",
      level: "mm34",
      title: "Continuous random variables and the normal distribution",
      ref: "Mathematical Methods Unit 4, Continuous random variables and the normal distribution: probability density functions, expected value, and normal probabilities.",
      summary: "Density functions, probabilities as areas, the mean of a continuous variable, and the 68–95–99.7 rule.",
      sections: [
        {
          heading: "Probability density functions",
          body: [
            R`A continuous random variable has a density $f(x)\ge0$ with $\displaystyle\int_{-\infty}^{\infty}f(x)\,dx=1$. Probabilities are areas: $P(a\le X\le b)=\displaystyle\int_a^b f(x)\,dx$.`,
            R`The mean is $E(X)=\displaystyle\int x f(x)\,dx$ over the values where $f$ is non-zero.`,
          ],
        },
        {
          heading: "The normal distribution",
          body: [
            R`If $X\sim N(\mu,\sigma^2)$, the standardised score $Z=\dfrac{X-\mu}{\sigma}$ follows $N(0,1)$.`,
            R`About 68% of values lie within one standard deviation of the mean, 95% within two and 99.7% within three.`,
          ],
        },
      ],
      example: {
        ask: R`Heights of a group of adults are normally distributed with mean 170 cm and standard deviation 8 cm. Estimate the proportion with heights between 154 cm and 186 cm.`,
        steps: [
          R`$154=170-2\times8$ and $186=170+2\times8$.`,
          R`This is the interval within two standard deviations of the mean.`,
          R`About 95% of the adults are in that range.`,
        ],
      },
      exercises: [
        {
          id: "au-cn-1",
          ask: R`$f(x)=kx$ for $0\le x\le2$ and $0$ elsewhere is a probability density function. Find $k$.`,
          answer: 0.5,
          hint: R`The total area under $f$ must be $1$.`,
          solution: [R`$\displaystyle\int_0^2kx\,dx=2k=1$, so $k=\dfrac12$.`],
          verify: () => 1 / simpson((x) => x, 0, 2),
        },
        {
          id: "au-cn-2",
          ask: R`For the density $f(x)=\dfrac x2$ on $[0,2]$, find $E(X)$. A fraction is fine.`,
          answer: 4 / 3,
          tol: 0.005,
          hint: R`$E(X)=\displaystyle\int_0^2x\cdot\dfrac x2\,dx$.`,
          solution: [R`$\displaystyle\int_0^2\dfrac{x^2}{2}\,dx=\dfrac{8}{6}=\dfrac43$.`],
          verify: () => simpson((x) => (x * x) / 2, 0, 2),
        },
        {
          id: "au-cn-3",
          ask: R`Test scores are normally distributed with mean 65 and standard deviation 10. Using the 68–95–99.7 rule, what percentage of scores are above 85?`,
          answer: 2.5,
          tol: 0.05,
          hint: R`$85$ is two standard deviations above the mean, and the normal curve is symmetric.`,
          solution: [R`95% of scores lie between 45 and 85, so 5% lie outside.`, R`By symmetry, half of that, 2.5%, is above 85.`],
          verify: () => (100 - 95) / 2,
        },
      ],
    },
    {
      id: "complex-numbers",
      level: "sm34",
      title: "Complex numbers in polar form",
      ref: "Specialist Mathematics Unit 3, Complex numbers: Cartesian and polar forms, modulus and argument, multiplication in polar form and De Moivre's theorem.",
      summary: R`Modulus and argument, $r\operatorname{cis}\theta$, and raising a complex number to a power with De Moivre's theorem.`,
      sections: [
        {
          heading: "Cartesian and polar form",
          body: [
            R`A complex number $z=a+bi$ has modulus $|z|=\sqrt{a^2+b^2}$ and an argument $\theta$ with $\cos\theta=\dfrac{a}{|z|}$ and $\sin\theta=\dfrac{b}{|z|}$. The principal argument lies in $(-\pi,\pi]$.`,
            R`In polar form $z=r\operatorname{cis}\theta=r(\cos\theta+i\sin\theta)$.`,
          ],
        },
        {
          heading: "Multiplying and powers",
          body: [
            R`To multiply, multiply the moduli and add the arguments: $r_1\operatorname{cis}\theta_1\times r_2\operatorname{cis}\theta_2=r_1r_2\operatorname{cis}(\theta_1+\theta_2)$.`,
            R`De Moivre's theorem: $(r\operatorname{cis}\theta)^n=r^n\operatorname{cis}(n\theta)$ for every integer $n$.`,
          ],
        },
      ],
      example: {
        ask: R`Write $z=1+i\sqrt3$ in polar form and find $z^6$.`,
        steps: [
          R`$|z|=\sqrt{1+3}=2$ and $\theta=\dfrac{\pi}{3}$, so $z=2\operatorname{cis}\dfrac{\pi}{3}$.`,
          R`$z^6=2^6\operatorname{cis}(2\pi)$.`,
          R`$z^6=64$.`,
        ],
      },
      exercises: [
        {
          id: "au-cx-1",
          ask: R`Find $|3-4i|$.`,
          answer: 5,
          hint: R`$|a+bi|=\sqrt{a^2+b^2}$.`,
          solution: [R`$\sqrt{9+16}=5$.`],
          verify: () => Math.hypot(3, -4),
        },
        {
          id: "au-cx-2",
          ask: R`Find the real part of $(2+i)(3-2i)$.`,
          answer: 8,
          hint: R`Expand and use $i^2=-1$.`,
          solution: [R`$6-4i+3i-2i^2=6-i+2=8-i$.`, R`The real part is $8$.`],
          verify: () => 2 * 3 - 1 * -2,
        },
        {
          id: "au-cx-3",
          ask: R`Let $z=\sqrt3+i$. The number $z^6$ is real. Find it.`,
          answer: -64,
          hint: R`$z=2\operatorname{cis}\dfrac{\pi}{6}$.`,
          solution: [R`$z^6=2^6\operatorname{cis}\pi=64(-1)$.`, R`$z^6=-64$.`],
          verify: () => { let re = 1, im = 0; for (let k = 0; k < 6; k++) { const a = re * Math.sqrt(3) - im, b = re + im * Math.sqrt(3); re = a; im = b; } return Math.round(re * 1e6) / 1e6; },
        },
      ],
    },
  ],
};
