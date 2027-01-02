import { R, type Curriculum } from "./types.ts";
import { choose, maxOn, slope } from "./verify.ts";

/** GCSE Mathematics (Higher tier) then A level Mathematics, pure content, as set out by the DfE. */
export const UK: Curriculum = {
  id: "anh",
  lang: "en",
  name: "GCSE and A level Mathematics",
  country: { vi: "Anh", en: "England", native: "England" },
  summary: "Higher-tier GCSE topics and the pure maths at the heart of A level, following the Department for Education subject content. Each lesson gives the key results, a worked example and questions you can mark straight away.",
  sources: [
    { label: "Department for Education: GCSE mathematics subject content and assessment objectives", url: "https://www.gov.uk/government/publications/gcse-mathematics-subject-content-and-assessment-objectives" },
    { label: "Department for Education: GCE AS and A level subject content for mathematics", url: "https://dera.ioe.ac.uk/21704/1/GCE_AS_and_A_level_subject_content_for_mathematics.pdf" },
  ],
  levels: [
    { id: "gcse", name: "GCSE Mathematics (Higher tier)", note: "Number, algebra, ratio, geometry, probability and statistics, Years 10 and 11." },
    { id: "alevel", name: "A level Mathematics: pure", note: "Proof, algebra and functions, sequences and series, calculus, exponentials and logarithms, Years 12 and 13." },
  ],
  lessons: [
    {
      id: "surds-indices",
      level: "gcse",
      title: "Surds and indices",
      ref: "GCSE Number: calculate with roots and with integer and fractional indices; calculate exactly with surds and simplify surd expressions.",
      summary: "The laws of indices, negative and fractional powers, simplifying surds and rationalising the denominator.",
      sections: [
        {
          heading: "Laws of indices",
          body: [
            R`$a^m\times a^n=a^{m+n}$, $a^m\div a^n=a^{m-n}$ and $(a^m)^n=a^{mn}$. Also $a^0=1$ and $a^{-n}=\dfrac{1}{a^n}$.`,
            R`A fractional index means a root: $a^{\frac1n}=\sqrt[n]{a}$ and $a^{\frac mn}=\left(\sqrt[n]{a}\right)^m$. Take the root first to keep the numbers small.`,
          ],
        },
        {
          heading: "Surds",
          body: [
            R`Use $\sqrt{ab}=\sqrt a\times\sqrt b$ to take out square factors, for example $\sqrt{50}=\sqrt{25}\sqrt2=5\sqrt2$.`,
            R`To rationalise a denominator, multiply top and bottom by a suitable surd: $\dfrac{6}{\sqrt3}=\dfrac{6\sqrt3}{3}=2\sqrt3$. With $a+\sqrt b$ in the denominator, multiply by $a-\sqrt b$, since $(a+\sqrt b)(a-\sqrt b)=a^2-b$.`,
          ],
        },
      ],
      example: {
        ask: R`Simplify $\sqrt{50}+\sqrt{18}$ and write $\dfrac{4}{3-\sqrt5}$ with a rational denominator.`,
        steps: [
          R`$\sqrt{50}+\sqrt{18}=5\sqrt2+3\sqrt2=8\sqrt2$.`,
          R`$\dfrac{4}{3-\sqrt5}\times\dfrac{3+\sqrt5}{3+\sqrt5}=\dfrac{4(3+\sqrt5)}{9-5}$.`,
          R`This simplifies to $3+\sqrt5$.`,
        ],
      },
      exercises: [
        {
          id: "uk-si-1",
          ask: R`Work out $27^{-\frac23}$. A fraction is fine.`,
          answer: 1 / 9,
          hint: R`Cube root first, then square, then take the reciprocal.`,
          solution: [R`$\sqrt[3]{27}=3$, $3^2=9$, so $27^{-\frac23}=\dfrac19$.`],
          verify: () => 27 ** (-2 / 3),
        },
        {
          id: "uk-si-2",
          ask: R`$\sqrt{72}=k\sqrt2$. Find $k$.`,
          answer: 6,
          hint: R`Look for the largest square factor of $72$.`,
          solution: [R`$72=36\times2$, so $\sqrt{72}=6\sqrt2$.`],
          verify: () => Math.sqrt(72) / Math.sqrt(2),
        },
        {
          id: "uk-si-3",
          ask: R`Expand and simplify $(3+\sqrt5)(3-\sqrt5)$.`,
          answer: 4,
          hint: R`This is a difference of two squares.`,
          solution: [R`$3^2-(\sqrt5)^2=9-5=4$.`],
          verify: () => (3 + Math.sqrt(5)) * (3 - Math.sqrt(5)),
        },
      ],
    },
    {
      id: "simultaneous-quadratic",
      level: "gcse",
      title: "Simultaneous equations with a quadratic",
      ref: "GCSE Algebra: solve two simultaneous equations in two variables, one linear and one quadratic, algebraically; find approximate solutions using a graph.",
      summary: "Substitute the linear equation into the quadratic one, solve, and read the answers as points where a line meets a curve or circle.",
      sections: [
        {
          heading: "Method",
          body: [
            R`Rearrange the linear equation to make one letter the subject, substitute into the quadratic equation, then solve the resulting quadratic by factorising or with the formula $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$.`,
            R`Always substitute each $x$ value back into the linear equation to find the matching $y$. Solutions come in pairs $(x, y)$.`,
          ],
        },
        {
          heading: "Graphs",
          body: [
            R`Each solution is a point where the line crosses the curve. Two solutions mean the line cuts the curve twice; one solution means the line is a tangent; none means they do not meet.`,
            R`The equation $x^2+y^2=r^2$ is a circle with centre the origin and radius $r$.`,
          ],
        },
      ],
      example: {
        ask: R`Solve $x^2+y^2=25$ and $y=x+1$ simultaneously.`,
        steps: [
          R`Substitute: $x^2+(x+1)^2=25$, so $2x^2+2x-24=0$, or $x^2+x-12=0$.`,
          R`Factorise: $(x+4)(x-3)=0$, so $x=3$ or $x=-4$.`,
          R`Then $y=4$ or $y=-3$: the line meets the circle at $(3,4)$ and $(-4,-3)$.`,
        ],
      },
      exercises: [
        {
          id: "uk-sq-1",
          ask: R`Solve $y=x^2-3$ and $y=2x$. Give the positive value of $x$.`,
          answer: 3,
          hint: R`Set $x^2-3=2x$ and factorise.`,
          solution: [R`$x^2-2x-3=0$, so $(x-3)(x+1)=0$.`, R`The positive solution is $x=3$ (with $y=6$).`],
          verify: () => (2 + Math.sqrt(4 + 12)) / 2,
        },
        {
          id: "uk-sq-2",
          ask: R`Solve $x^2+y^2=10$ and $y=3x$. Give the value of $y$ when $x$ is positive.`,
          answer: 3,
          hint: R`Substitute $y=3x$ to get an equation in $x$ only.`,
          solution: [R`$x^2+9x^2=10$, so $x^2=1$ and $x=\pm1$.`, R`For $x=1$, $y=3$.`],
          verify: () => 3 * Math.sqrt(10 / 10),
        },
        {
          id: "uk-sq-3",
          ask: R`The line $y=4x$ is a tangent to the curve $y=x^2+4$. Find the $x$-coordinate of the point where they touch.`,
          answer: 2,
          hint: R`Set the expressions equal; a tangent gives a repeated root.`,
          solution: [R`$x^2-4x+4=0$, so $(x-2)^2=0$.`, R`They touch at $x=2$.`],
          verify: () => 4 / 2,
        },
      ],
    },
    {
      id: "circle-theorems",
      level: "gcse",
      title: "Circle theorems",
      ref: "GCSE Geometry and measures: apply and prove the standard circle theorems concerning angles, radii, tangents and chords.",
      summary: "Angles at the centre and circumference, angles in the same segment, cyclic quadrilaterals, tangents and the alternate segment theorem.",
      sections: [
        {
          heading: "Angles in circles",
          body: [
            R`The angle subtended by an arc at the centre is twice the angle it subtends at the circumference. As a special case, the angle in a semicircle is $90^\circ$.`,
            R`Angles in the same segment are equal. Opposite angles of a cyclic quadrilateral add up to $180^\circ$.`,
          ],
        },
        {
          heading: "Tangents and chords",
          body: [
            R`A tangent is perpendicular to the radius at the point of contact, and two tangents from an external point are equal in length.`,
            R`The perpendicular from the centre to a chord bisects the chord. Alternate segment theorem: the angle between a tangent and a chord equals the angle in the alternate segment.`,
          ],
        },
      ],
      example: {
        ask: R`$A$, $B$ and $C$ lie on a circle with centre $O$, and $\angle ACB=38^\circ$, with $C$ on the major arc. Find $\angle AOB$, and say which theorem you used.`,
        steps: [
          R`$\angle AOB$ and $\angle ACB$ stand on the same arc $AB$.`,
          R`The angle at the centre is twice the angle at the circumference.`,
          R`$\angle AOB=2\times38^\circ=76^\circ$.`,
        ],
      },
      exercises: [
        {
          id: "uk-ct-1",
          ask: R`$ABCD$ is a cyclic quadrilateral and $\angle ABC=112^\circ$. Find $\angle ADC$ in degrees.`,
          answer: 68,
          hint: R`Opposite angles of a cyclic quadrilateral.`,
          solution: [R`$\angle ADC=180^\circ-112^\circ=68^\circ$.`],
          verify: () => 180 - 112,
        },
        {
          id: "uk-ct-2",
          ask: R`$O$ is the centre of a circle through $A$, $B$ and $C$, with $C$ on the major arc. $\angle AOB=130^\circ$. Find $\angle ACB$ in degrees.`,
          answer: 65,
          hint: R`The angle at the centre is twice the angle at the circumference.`,
          solution: [R`$\angle ACB=\dfrac{130^\circ}{2}=65^\circ$.`],
          verify: () => 130 / 2,
        },
        {
          id: "uk-ct-3",
          ask: R`A circle has centre $O$ and radius 5 cm. A point $P$ is 13 cm from $O$, and $PT$ is a tangent touching the circle at $T$. Find the length $PT$ in cm.`,
          answer: 12,
          hint: R`$OT$ is perpendicular to $PT$, so triangle $OTP$ is right-angled at $T$.`,
          solution: [R`$PT^2=13^2-5^2=144$, so $PT=12$ cm.`],
          verify: () => Math.sqrt(13 ** 2 - 5 ** 2),
        },
      ],
    },
    {
      id: "binomial-expansion",
      level: "alevel",
      title: "The binomial expansion",
      ref: "A level pure, Sequences and series: binomial expansion of $(a+bx)^n$ for positive integer $n$, and of $(1+x)^n$ for rational $n$ with $|x|<1$.",
      summary: "Binomial coefficients, the general term, and using the series for rational powers to approximate values.",
      sections: [
        {
          heading: "Positive integer powers",
          body: [
            R`$(a+b)^n=\displaystyle\sum_{r=0}^{n}\binom{n}{r}a^{n-r}b^r$, where $\binom nr={}^nC_r=\dfrac{n!}{r!\,(n-r)!}$. These are the numbers in Pascal's triangle.`,
            R`The term in $b^r$ is $\binom nr a^{n-r}b^r$. Keep track of signs and of powers of any coefficient inside the bracket.`,
          ],
        },
        {
          heading: "Rational powers",
          body: [
            R`For any rational $n$ and $|x|<1$: $(1+x)^n=1+nx+\dfrac{n(n-1)}{2!}x^2+\dfrac{n(n-1)(n-2)}{3!}x^3+\cdots$, an infinite series.`,
            R`To expand $(a+bx)^n$, first take out $a^n$: $(a+bx)^n=a^n\left(1+\dfrac bax\right)^n$, valid for $\left|\dfrac{bx}{a}\right|<1$.`,
          ],
        },
      ],
      example: {
        ask: R`Find the coefficient of $x^3$ in the expansion of $(2+x)^5$.`,
        steps: [
          R`The term in $x^3$ is $\binom53\,2^{2}x^3$.`,
          R`$\binom53=10$ and $2^2=4$.`,
          R`The coefficient is $40$.`,
        ],
      },
      exercises: [
        {
          id: "uk-be-1",
          ask: R`Find the coefficient of $x^2$ in the expansion of $(1-3x)^6$.`,
          answer: 135,
          hint: R`The term is $\binom62(-3x)^2$.`,
          solution: [R`$\binom62=15$ and $(-3)^2=9$, so the coefficient is $135$.`],
          verify: () => choose(6, 2) * (-3) ** 2,
        },
        {
          id: "uk-be-2",
          ask: R`Find the term independent of $x$ in the expansion of $\left(x+\dfrac2x\right)^4$.`,
          answer: 24,
          hint: R`The powers of $x$ cancel when there are two factors of $x$ and two of $\dfrac2x$.`,
          solution: [R`$\binom42x^2\left(\dfrac2x\right)^2=6\times4=24$.`],
          verify: () => { let t = 0; for (let r = 0; r <= 4; r++) if (4 - 2 * r === 0) t += choose(4, r) * 2 ** r; return t; },
        },
        {
          id: "uk-be-3",
          ask: R`Use the first three terms of the expansion of $(1+x)^{\frac12}$ to estimate $\sqrt{1.02}$. Give your answer to 5 decimal places.`,
          answer: 1.00995,
          tol: 0.000005,
          hint: R`Put $x=0.02$ into $1+\dfrac12x-\dfrac18x^2$.`,
          solution: [R`$1+\dfrac12(0.02)-\dfrac18(0.02)^2=1+0.01-0.00005$.`, R`$\sqrt{1.02}\approx1.00995$.`],
          verify: () => { const n = 0.5, x = 0.02; return 1 + n * x + ((n * (n - 1)) / 2) * x * x; },
        },
      ],
    },
    {
      id: "stationary-points",
      level: "alevel",
      title: "Stationary points and optimisation",
      ref: "A level pure, Differentiation: apply differentiation to find gradients, tangents and normals, maxima and minima and stationary points.",
      summary: R`Finding where $\frac{dy}{dx}=0$, classifying with the second derivative, and solving optimisation problems.`,
      sections: [
        {
          heading: "Finding and classifying",
          body: [
            R`Stationary points are where $\dfrac{dy}{dx}=0$. If $\dfrac{d^2y}{dx^2}>0$ there, the point is a local minimum; if $\dfrac{d^2y}{dx^2}<0$, a local maximum.`,
            R`If the second derivative is $0$, check the sign of $\dfrac{dy}{dx}$ on either side; it may be a point of inflection.`,
          ],
        },
        {
          heading: "Optimisation",
          body: [
            R`Write the quantity to be maximised or minimised in terms of a single variable, using any constraint to eliminate the others.`,
            R`Differentiate, set the derivative to zero, and check that the answer is a maximum or minimum and makes sense in context.`,
          ],
        },
      ],
      example: {
        ask: R`Find and classify the stationary points of $y=x^3-12x+5$.`,
        steps: [
          R`$\dfrac{dy}{dx}=3x^2-12=0$ gives $x=2$ or $x=-2$.`,
          R`$\dfrac{d^2y}{dx^2}=6x$: at $x=2$ it is $12>0$, a minimum at $(2,-11)$.`,
          R`At $x=-2$ it is $-12<0$, a maximum at $(-2,21)$.`,
        ],
      },
      exercises: [
        {
          id: "uk-sp-1",
          ask: R`Find the $y$-coordinate of the stationary point of $y=2x^2-8x+3$.`,
          answer: -5,
          hint: R`$\dfrac{dy}{dx}=4x-8$.`,
          solution: [R`$4x-8=0$ gives $x=2$, and $y=8-16+3=-5$.`],
          verify: () => -maxOn((x) => -(2 * x * x - 8 * x + 3), -10, 10),
        },
        {
          id: "uk-sp-2",
          ask: R`A farmer has 60 m of fencing to make a rectangular pen against a long wall, so only three sides need fencing. Find the largest possible area in $\text{m}^2$.`,
          answer: 450,
          hint: R`If the two sides at right angles to the wall are $x$ m, the area is $x(60-2x)$.`,
          solution: [R`$A=60x-2x^2$, so $\dfrac{dA}{dx}=60-4x=0$ at $x=15$.`, R`$A=15\times30=450\ \text{m}^2$, a maximum since $\dfrac{d^2A}{dx^2}=-4<0$.`],
          verify: () => Math.round(maxOn((x) => x * (60 - 2 * x), 0, 30, 60000)),
        },
        {
          id: "uk-sp-3",
          ask: R`Find the $x$-coordinate of the local minimum of $f(x)=x^3-3x^2-9x+1$.`,
          answer: 3,
          hint: R`Factorise $f'(x)=3x^2-6x-9$.`,
          solution: [R`$f'(x)=3(x-3)(x+1)$, so stationary points at $x=3$ and $x=-1$.`, R`$f''(x)=6x-6$ is positive at $x=3$, so the minimum is at $x=3$.`],
          verify: () => { const f = (x: number) => x ** 3 - 3 * x * x - 9 * x + 1; return Math.round(slope(f, 3) * 1e6) === 0 && slope(f, 2.9) < 0 && slope(f, 3.1) > 0 ? 3 : NaN; },
        },
      ],
    },
    {
      id: "exponentials-logs",
      level: "alevel",
      title: "Exponentials and logarithms",
      ref: R`A level pure, Exponentials and logarithms: the function $e^x$ and its graph, $\ln x$ as its inverse, laws of logarithms, solving $a^x=b$, and exponential models.`,
      summary: "Why $e^x$ is special, the laws of logarithms, solving exponential equations and using $y=Ae^{kt}$ as a model.",
      sections: [
        {
          heading: "The exponential function",
          body: [
            R`The gradient of $y=e^{kx}$ is $ke^{kx}$: the rate of change is proportional to the value. This is why $y=Ae^{kt}$ models growth ($k>0$) and decay ($k<0$).`,
            R`$\ln x$ is the inverse of $e^x$, so $e^{\ln x}=x$ for $x>0$ and $\ln(e^x)=x$.`,
          ],
        },
        {
          heading: "Laws of logarithms",
          body: [
            R`$\log_a x+\log_a y=\log_a(xy)$, $\log_a x-\log_a y=\log_a\left(\dfrac xy\right)$ and $k\log_a x=\log_a(x^k)$.`,
            R`To solve $a^x=b$, take logs: $x=\dfrac{\ln b}{\ln a}$. Equations like $e^{2x}-5e^x+6=0$ become quadratics after the substitution $u=e^x$.`,
          ],
        },
      ],
      example: {
        ask: R`Solve $3^{2x-1}=20$, giving $x$ to 3 significant figures.`,
        steps: [
          R`Take natural logs: $(2x-1)\ln3=\ln20$.`,
          R`$2x-1=\dfrac{\ln20}{\ln3}\approx2.727$.`,
          R`$x\approx1.86$.`,
        ],
      },
      exercises: [
        {
          id: "uk-el-1",
          ask: R`Solve $\log_2(x+3)=5$.`,
          answer: 29,
          hint: R`Rewrite the equation without logarithms: $x+3=2^5$.`,
          solution: [R`$x+3=32$, so $x=29$.`],
          verify: () => 2 ** 5 - 3,
        },
        {
          id: "uk-el-2",
          ask: R`The value of a car, in pounds, is modelled by $V=18000e^{-0.15t}$, where $t$ is its age in years. Find its value after 4 years, to the nearest pound.`,
          answer: 9879,
          tol: 0.5,
          hint: R`Substitute $t=4$.`,
          solution: [R`$V=18000e^{-0.6}\approx18000\times0.5488$.`, R`$V\approx$ £9879.`],
          verify: () => 18000 * Math.exp(-0.15 * 4),
        },
        {
          id: "uk-el-3",
          ask: R`Solve $e^{2x}-5e^x+6=0$. Give the larger solution to 3 decimal places.`,
          answer: 1.099,
          tol: 0.0005,
          hint: R`Let $u=e^x$, so the equation is $u^2-5u+6=0$.`,
          solution: [R`$(u-2)(u-3)=0$, so $e^x=2$ or $e^x=3$.`, R`The larger solution is $x=\ln3\approx1.099$.`],
          verify: () => Math.log((5 + Math.sqrt(25 - 24)) / 2),
        },
      ],
    },
  ],
};
