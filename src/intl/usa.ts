import { R, type Curriculum } from "./types.ts";
import { simpson, slope } from "./verify.ts";

/** US high-school sequence: Common Core conceptual categories, then AP Calculus AB. */
export const USA: Curriculum = {
  id: "my",
  lang: "en",
  name: "High school math in the United States",
  country: { vi: "Mỹ", en: "United States", native: "United States" },
  summary: "The usual high school path, from Algebra I through Geometry, Algebra II and Precalculus to AP Calculus AB. Each lesson has the key ideas, a worked example and practice problems you can check on the spot.",
  sources: [
    { label: "Common Core State Standards for Mathematics (California edition, high school conceptual categories)", url: "https://www.cde.ca.gov/be/st/ss/documents/ccssmathstandardaug2013.pdf" },
    { label: "College Board: AP Calculus AB course overview", url: "https://apcentral.collegeboard.org/media/pdf/ap-calculus-ab-course-overview.pdf" },
  ],
  levels: [
    { id: "alg1", name: "Algebra I", note: "Linear equations, systems, functions and quadratics." },
    { id: "geo", name: "Geometry", note: "Similarity, right triangles and trigonometry, circles." },
    { id: "alg2", name: "Algebra II", note: "Polynomial, rational, exponential and logarithmic functions." },
    { id: "precalc", name: "Precalculus", note: "Trigonometric functions, the unit circle, vectors." },
    { id: "apcalc", name: "AP Calculus AB", note: "Limits, derivatives, integrals and their applications." },
  ],
  lessons: [
    {
      id: "linear-systems",
      level: "alg1",
      title: "Systems of linear equations",
      ref: "Algebra I, Reasoning with Equations and Inequalities: solve systems of equations (A-REI.5, A-REI.6).",
      summary: "Slope, slope-intercept form, and solving a pair of linear equations by substitution or elimination.",
      sections: [
        {
          heading: "Lines and slope",
          body: [
            R`The slope of the line through $(x_1, y_1)$ and $(x_2, y_2)$ is $m=\dfrac{y_2-y_1}{x_2-x_1}$. In slope-intercept form $y=mx+b$, the number $b$ is the $y$-intercept.`,
            R`Each solution of a linear equation in two variables is a point on its graph, so a solution of a system of two equations is a point where the two lines meet.`,
          ],
        },
        {
          heading: "Substitution and elimination",
          body: [
            R`Substitution: solve one equation for one variable, then plug that expression into the other equation.`,
            R`Elimination: add or subtract multiples of the equations so that one variable cancels. A system has one solution when the lines cross, none when they are parallel, and infinitely many when they are the same line.`,
          ],
        },
      ],
      example: {
        ask: R`A theater sells adult tickets for 12 dollars and child tickets for 8 dollars. One night it sold 150 tickets for a total of 1,520 dollars. How many adult tickets were sold?`,
        steps: [
          R`Let $a$ be adult tickets and $c$ child tickets: $a+c=150$ and $12a+8c=1520$.`,
          R`Substitute $c=150-a$: $12a+8(150-a)=1520$, so $4a+1200=1520$.`,
          R`$a=80$ adult tickets, and $c=70$ child tickets.`,
        ],
      },
      exercises: [
        {
          id: "us-ls-1",
          ask: R`Solve the system $2x+y=11$ and $x-y=1$. What is $x$?`,
          answer: 4,
          hint: R`Add the two equations to eliminate $y$.`,
          solution: [R`Adding gives $3x=12$, so $x=4$ (and then $y=3$).`],
          verify: () => (11 + 1) / 3,
        },
        {
          id: "us-ls-2",
          ask: R`Find the slope of the line through $(-2, 5)$ and $(4, -7)$.`,
          answer: -2,
          hint: R`Use $m=\dfrac{y_2-y_1}{x_2-x_1}$.`,
          solution: [R`$m=\dfrac{-7-5}{4-(-2)}=\dfrac{-12}{6}=-2$.`],
          verify: () => (-7 - 5) / (4 - -2),
        },
        {
          id: "us-ls-3",
          ask: R`Solve the system $3x+2y=16$ and $x+4y=22$. What is $y$?`,
          answer: 5,
          hint: R`Solve the second equation for $x$ and substitute.`,
          solution: [R`$x=22-4y$, so $3(22-4y)+2y=16$.`, R`$66-10y=16$, so $y=5$ (and $x=2$).`],
          verify: () => (3 * 22 - 16) / (3 * 4 - 2),
        },
      ],
    },
    {
      id: "right-triangle-trig",
      level: "geo",
      title: "Right triangle trigonometry",
      ref: "Geometry, Similarity, Right Triangles, and Trigonometry: define trigonometric ratios and solve problems involving right triangles (G-SRT.6, G-SRT.8).",
      summary: "The Pythagorean theorem, sine, cosine and tangent as ratios of sides, and the special right triangles.",
      sections: [
        {
          heading: "Ratios of sides",
          body: [
            R`In a right triangle with legs $a$, $b$ and hypotenuse $c$, the Pythagorean theorem says $a^2+b^2=c^2$.`,
            R`For an acute angle $\theta$: $\sin\theta=\dfrac{\text{opposite}}{\text{hypotenuse}}$, $\cos\theta=\dfrac{\text{adjacent}}{\text{hypotenuse}}$ and $\tan\theta=\dfrac{\text{opposite}}{\text{adjacent}}$. These depend only on the angle, because all right triangles with that angle are similar.`,
          ],
        },
        {
          heading: "Special right triangles",
          body: [
            R`In a 45-45-90 triangle the sides are in the ratio $1:1:\sqrt2$. In a 30-60-90 triangle they are $1:\sqrt3:2$, with the shortest side opposite the $30^\circ$ angle.`,
            R`To find an angle from two sides, use an inverse function such as $\theta=\tan^{-1}\left(\dfrac{\text{opposite}}{\text{adjacent}}\right)$.`,
          ],
        },
      ],
      example: {
        ask: R`A 20-foot ladder leans against a wall and makes a $70^\circ$ angle with the ground. How high up the wall does it reach?`,
        steps: [
          R`The ladder is the hypotenuse and the height is the side opposite the $70^\circ$ angle.`,
          R`$h=20\sin70^\circ\approx20(0.9397)$.`,
          R`The ladder reaches about $18.8$ feet up the wall.`,
        ],
      },
      exercises: [
        {
          id: "us-rt-1",
          ask: R`A right triangle has legs of length $9$ and $12$. How long is the hypotenuse?`,
          answer: 15,
          hint: R`$c=\sqrt{a^2+b^2}$.`,
          solution: [R`$c=\sqrt{81+144}=\sqrt{225}=15$.`],
          verify: () => Math.hypot(9, 12),
        },
        {
          id: "us-rt-2",
          ask: R`In a 30-60-90 triangle the shorter leg is $7$. How long is the hypotenuse?`,
          answer: 14,
          hint: R`The sides are in the ratio $1:\sqrt3:2$.`,
          solution: [R`The hypotenuse is twice the shorter leg: $14$.`],
          verify: () => 7 / Math.sin(Math.PI / 6),
        },
        {
          id: "us-rt-3",
          ask: R`A ramp rises 3 feet over a horizontal distance of 20 feet. Find its angle of elevation, to the nearest tenth of a degree.`,
          answer: 8.5,
          tol: 0.05,
          hint: R`Rise and run are the opposite and adjacent sides: use $\tan^{-1}$.`,
          solution: [R`$\theta=\tan^{-1}\left(\dfrac{3}{20}\right)\approx8.5^\circ$.`],
          verify: () => (Math.atan(3 / 20) * 180) / Math.PI,
        },
      ],
    },
    {
      id: "exponential-log",
      level: "alg2",
      title: "Exponential growth and logarithms",
      ref: "Algebra II, Linear, Quadratic, and Exponential Models: construct exponential models and solve them with logarithms (F-LE.1, F-LE.4).",
      summary: "Growth and decay models, compound interest, and using logarithms to solve for an exponent.",
      sections: [
        {
          heading: "Exponential models",
          body: [
            R`A quantity that changes by the same percent each period follows $f(t)=a(1+r)^t$: growth when $r>0$, decay when $-1<r<0$. A quantity that doubles every $d$ units of time follows $f(t)=a\cdot2^{t/d}$.`,
            R`With interest rate $r$ compounded $n$ times a year, a balance $P$ grows to $A=P\left(1+\dfrac rn\right)^{nt}$ after $t$ years. Compounded continuously, $A=Pe^{rt}$.`,
          ],
        },
        {
          heading: "Logarithms",
          body: [
            R`$\log_b x=y$ means $b^y=x$. The common log is $\log x=\log_{10}x$ and the natural log is $\ln x=\log_e x$.`,
            R`Logarithms turn exponents into factors: $\log_b(x^k)=k\log_b x$. So to solve $b^x=c$, take a log of both sides: $x=\dfrac{\ln c}{\ln b}$.`,
          ],
        },
      ],
      example: {
        ask: R`You deposit 5,000 dollars at 4% annual interest compounded monthly. How long until the balance reaches 8,000 dollars?`,
        steps: [
          R`Solve $5000\left(1+\dfrac{0.04}{12}\right)^{12t}=8000$, so $\left(1+\dfrac{0.04}{12}\right)^{12t}=1.6$.`,
          R`Take natural logs: $12t\ln\left(1+\dfrac{0.04}{12}\right)=\ln1.6$.`,
          R`$t\approx11.8$, so it takes about 11.8 years.`,
        ],
      },
      exercises: [
        {
          id: "us-el-1",
          ask: R`Solve $3^x=81$.`,
          answer: 4,
          hint: R`Write $81$ as a power of $3$.`,
          solution: [R`$81=3^4$, so $x=4$.`],
          verify: () => Math.round(Math.log(81) / Math.log(3)),
        },
        {
          id: "us-el-2",
          ask: R`A colony of 2,000 bacteria doubles every 3 hours. How many bacteria are there after 12 hours?`,
          answer: 32000,
          hint: R`Twelve hours is four doubling periods.`,
          solution: [R`$2000\cdot2^{12/3}=2000\cdot16=32{,}000$.`],
          verify: () => 2000 * 2 ** (12 / 3),
        },
        {
          id: "us-el-3",
          ask: R`Solve $5e^{0.2t}=40$. Round to the nearest hundredth.`,
          answer: 10.4,
          tol: 0.005,
          hint: R`Divide by $5$ first, then take $\ln$ of both sides.`,
          solution: [R`$e^{0.2t}=8$, so $0.2t=\ln8$.`, R`$t=5\ln8\approx10.40$.`],
          verify: () => Math.log(40 / 5) / 0.2,
        },
      ],
    },
    {
      id: "unit-circle",
      level: "precalc",
      title: "Radian measure and the unit circle",
      ref: "Precalculus, Trigonometric Functions: extend trigonometric functions using the unit circle (F-TF.1, F-TF.2, F-TF.8).",
      summary: "Radians as arc length over radius, coordinates on the unit circle, reference angles and the Pythagorean identity.",
      sections: [
        {
          heading: "Radians",
          body: [
            R`An angle of $\theta$ radians cuts off an arc of length $s=r\theta$ on a circle of radius $r$. A full turn is $2\pi$ radians, so $180^\circ=\pi$ radians.`,
            R`To convert degrees to radians multiply by $\dfrac{\pi}{180}$; to convert radians to degrees multiply by $\dfrac{180}{\pi}$.`,
          ],
        },
        {
          heading: "The unit circle",
          body: [
            R`The terminal side of angle $\theta$ meets the unit circle at $(\cos\theta, \sin\theta)$. Since that point lies on $x^2+y^2=1$, we get $\sin^2\theta+\cos^2\theta=1$.`,
            R`The signs of sine and cosine depend on the quadrant; their sizes come from the reference angle, the acute angle between the terminal side and the $x$-axis.`,
          ],
        },
      ],
      example: {
        ask: R`Find $\cos\dfrac{5\pi}{6}$ and $\sin\dfrac{5\pi}{6}$.`,
        steps: [
          R`$\dfrac{5\pi}{6}$ lies in Quadrant II with reference angle $\dfrac{\pi}{6}$.`,
          R`$\cos\dfrac{\pi}{6}=\dfrac{\sqrt3}{2}$ and $\sin\dfrac{\pi}{6}=\dfrac12$.`,
          R`In Quadrant II cosine is negative: $\cos\dfrac{5\pi}{6}=-\dfrac{\sqrt3}{2}$ and $\sin\dfrac{5\pi}{6}=\dfrac12$.`,
        ],
      },
      exercises: [
        {
          id: "us-uc-1",
          ask: R`Convert $225^\circ$ to radians. Enter the number $k$ such that the angle is $k\pi$.`,
          answer: 5 / 4,
          hint: R`Multiply by $\dfrac{\pi}{180}$.`,
          solution: [R`$225\cdot\dfrac{\pi}{180}=\dfrac{5\pi}{4}$, so $k=\dfrac54$.`],
          verify: () => 225 / 180,
        },
        {
          id: "us-uc-2",
          ask: R`A circle has radius 6 cm. Find the length of the arc cut off by a central angle of $\dfrac{\pi}{3}$, to the nearest hundredth.`,
          answer: 6.28,
          tol: 0.005,
          hint: R`$s=r\theta$.`,
          solution: [R`$s=6\cdot\dfrac{\pi}{3}=2\pi\approx6.28$ cm.`],
          verify: () => (6 * Math.PI) / 3,
        },
        {
          id: "us-uc-3",
          ask: R`If $\sin\theta=\dfrac35$ and $\theta$ is in Quadrant II, find $\cos\theta$.`,
          answer: -0.8,
          hint: R`Use $\sin^2\theta+\cos^2\theta=1$ and the sign in Quadrant II.`,
          solution: [R`$\cos^2\theta=1-\dfrac{9}{25}=\dfrac{16}{25}$.`, R`Cosine is negative in Quadrant II, so $\cos\theta=-\dfrac45$.`],
          verify: () => Math.cos(Math.PI - Math.asin(3 / 5)),
        },
      ],
    },
    {
      id: "derivatives",
      level: "apcalc",
      title: "Limits and derivatives",
      ref: "AP Calculus AB, Units 1 to 4: limits and continuity, differentiation rules including the chain rule, and derivatives in context.",
      summary: "Evaluating limits, the definition of the derivative, the power and chain rules, tangent lines and velocity.",
      sections: [
        {
          heading: "Limits and the derivative",
          body: [
            R`If a limit gives $\dfrac00$ when you substitute, simplify first, for example by factoring and canceling. The derivative is the limit of the difference quotient: $f'(x)=\lim\limits_{h\to0}\dfrac{f(x+h)-f(x)}{h}$.`,
            R`The derivative is the slope of the tangent line and the instantaneous rate of change. The tangent line at $x=a$ is $y=f(a)+f'(a)(x-a)$.`,
          ],
        },
        {
          heading: "Rules",
          body: [
            R`Power rule: $\dfrac{d}{dx}x^n=nx^{n-1}$. Product rule: $(fg)'=f'g+fg'$. Chain rule: $\dfrac{d}{dx}f(g(x))=f'(g(x))\,g'(x)$.`,
            R`For position $s(t)$, velocity is $v(t)=s'(t)$ and acceleration is $a(t)=v'(t)$. The object is at rest when $v(t)=0$.`,
          ],
        },
      ],
      example: {
        ask: R`A particle moves along a line with position $s(t)=t^3-6t^2+9t$ for $t\ge0$. When is it at rest?`,
        steps: [
          R`$v(t)=s'(t)=3t^2-12t+9=3(t-1)(t-3)$.`,
          R`$v(t)=0$ when $t=1$ or $t=3$.`,
          R`The particle is at rest at $t=1$ and $t=3$; it moves left between those times, when $v(t)<0$.`,
        ],
      },
      exercises: [
        {
          id: "us-dv-1",
          ask: R`Evaluate $\lim\limits_{x\to3}\dfrac{x^2-9}{x-3}$.`,
          answer: 6,
          hint: R`Factor the numerator as a difference of squares.`,
          solution: [R`$\dfrac{(x-3)(x+3)}{x-3}=x+3$ for $x\ne3$, so the limit is $6$.`],
          verify: () => { const x = 3 + 1e-7; return Math.round(((x * x - 9) / (x - 3)) * 1e4) / 1e4; },
        },
        {
          id: "us-dv-2",
          ask: R`Let $f(x)=(2x+1)^5$. Find $f'(0)$.`,
          answer: 10,
          hint: R`Chain rule: the inside function is $2x+1$.`,
          solution: [R`$f'(x)=5(2x+1)^4\cdot2=10(2x+1)^4$.`, R`$f'(0)=10$.`],
          verify: () => Math.round(slope((x) => (2 * x + 1) ** 5, 0) * 1e4) / 1e4,
        },
        {
          id: "us-dv-3",
          ask: R`Find the $y$-intercept of the line tangent to $y=\sqrt{x}$ at $x=4$.`,
          answer: 1,
          hint: R`$\dfrac{d}{dx}\sqrt{x}=\dfrac{1}{2\sqrt{x}}$.`,
          solution: [R`The slope is $\dfrac14$ and the point is $(4,2)$, so $y=2+\dfrac14(x-4)=\dfrac14x+1$.`, R`The $y$-intercept is $1$.`],
          verify: () => 2 - slope(Math.sqrt, 4) * 4,
        },
      ],
    },
    {
      id: "integrals",
      level: "apcalc",
      title: "Integrals and accumulation",
      ref: "AP Calculus AB, Units 6 and 8: integration and accumulation of change, and applications of integration.",
      summary: "Definite integrals as accumulated change, the Fundamental Theorem of Calculus, average value and area between curves.",
      sections: [
        {
          heading: "The Fundamental Theorem",
          body: [
            R`The definite integral $\displaystyle\int_a^b f(x)\,dx$ is the limit of Riemann sums. If $F'=f$, then $\displaystyle\int_a^b f(x)\,dx=F(b)-F(a)$.`,
            R`If $r(t)$ is a rate of change, then $\displaystyle\int_a^b r(t)\,dt$ is the net change in the quantity from $t=a$ to $t=b$.`,
          ],
        },
        {
          heading: "Applications",
          body: [
            R`The average value of $f$ on $[a,b]$ is $\dfrac{1}{b-a}\displaystyle\int_a^b f(x)\,dx$.`,
            R`If $f(x)\ge g(x)$ on $[a,b]$, the area between the curves is $\displaystyle\int_a^b \big(f(x)-g(x)\big)\,dx$.`,
          ],
        },
      ],
      example: {
        ask: R`Water flows into a tank at $r(t)=4t+2$ gallons per minute. How much water enters during the first 5 minutes?`,
        steps: [
          R`The amount is $\displaystyle\int_0^5(4t+2)\,dt$.`,
          R`An antiderivative is $2t^2+2t$.`,
          R`$(2\cdot25+10)-0=60$ gallons.`,
        ],
      },
      exercises: [
        {
          id: "us-in-1",
          ask: R`Evaluate $\displaystyle\int_1^4(2x+3)\,dx$.`,
          answer: 24,
          hint: R`An antiderivative is $x^2+3x$.`,
          solution: [R`$(16+12)-(1+3)=24$.`],
          verify: () => simpson((x) => 2 * x + 3, 1, 4),
        },
        {
          id: "us-in-2",
          ask: R`Evaluate $\displaystyle\int_0^{\pi/2}\cos x\,dx$.`,
          answer: 1,
          hint: R`An antiderivative of $\cos x$ is $\sin x$.`,
          solution: [R`$\sin\dfrac{\pi}{2}-\sin0=1$.`],
          verify: () => simpson(Math.cos, 0, Math.PI / 2),
        },
        {
          id: "us-in-3",
          ask: R`Find the average value of $f(x)=x^2$ on $[0,3]$.`,
          answer: 3,
          hint: R`Divide the integral by the length of the interval.`,
          solution: [R`$\displaystyle\int_0^3x^2\,dx=9$, and $\dfrac{9}{3}=3$.`],
          verify: () => simpson((x) => x * x, 0, 3) / 3,
        },
        {
          id: "us-in-4",
          ask: R`Find the area of the region between $y=x$ and $y=x^2$ for $0\le x\le1$. A fraction is fine.`,
          answer: 1 / 6,
          tol: 0.005,
          hint: R`On $[0,1]$ the line is above the parabola.`,
          solution: [R`$\displaystyle\int_0^1(x-x^2)\,dx=\dfrac12-\dfrac13=\dfrac16$.`],
          verify: () => simpson((x) => x - x * x, 0, 1),
        },
      ],
    },
  ],
};
