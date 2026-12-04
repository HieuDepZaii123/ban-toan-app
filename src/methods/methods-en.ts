/**
 * English text for the four solving-method pages.
 * Kept apart from methods.json so the Vietnamese source stays the single place
 * for the maths; every string here is a translation of the matching entry,
 * with LaTeX kept unchanged. Missing keys fall back to Vietnamese at render time.
 */
const R = String.raw;

export type MethodExampleEn = { title: string; prompt: string; steps: string[]; result: string };
export type MethodPracticeEn = { prompt: string; answer: string; steps: string[] };

export type MethodEn = {
  blurb: string;
  formulas?: string[];
  spot: string[];
  thinking: string[];
  care: string[];
  mistakes: string[];
  examples: Record<string, MethodExampleEn>;
  practice: Record<string, MethodPracticeEn>;
  links: Record<string, string>;
};

export const methodsEn = {
  guide: {
    "luong-giac": {
      when: R`There is $\sqrt{a^2-x^2}$, $\sqrt{a^2+x^2}$ or $\sqrt{x^2-a^2}$, and the derivative of the inside is not visible.`,
      topicLabel: "Trigonometry",
    },
    "an-phu": {
      when: R`A repeated block: $\sqrt{x}$, $x+\dfrac{1}{x}$, $a^x+a^{-x}$. Name that block; do not draw a triangle.`,
      topicLabel: "Exponentials and logarithms",
    },
    "doi-bien": {
      when: R`The outside factor is exactly the derivative of the inside, or the definite integral has two clear limits.`,
      topicLabel: "Integration",
    },
    "tung-phan": {
      when: R`A polynomial multiplied by $e^{kx}$, $\sin$, $\cos$ or $\ln$. Needs the boundary term $[uv]$.`,
      topicLabel: "Derivatives",
    },
  } as Record<string, { when: string; topicLabel: string }>,

  methods: {
    "luong-giac": {
      blurb: "Turn a root of a square into a trig function, then move the limits.",
      spot: [
        R`Use it when a square root is a difference or sum of a square and $x^2$.`,
        R`Not for every radical. If the derivative of the inside already sits outside the root, that is an auxiliary substitution or a change of variable; no angle is needed.`,
      ],
      thinking: [
        R`Choose the substitution that leaves a trig function under the root. A right triangle only helps you remember the sides; it does not replace the condition on the angle.`,
        R`For a definite integral, change the limits to angles and finish there. Do not substitute back to $x$ when only a number is asked for.`,
        R`For an indefinite integral, substitute back with the inverse function on the domain you chose, and remember the constant $C$.`,
      ],
      care: [
        R`$x=a\sin\theta$ only when $x\in[-a,a]$ and $\theta\in\left[-\dfrac{\pi}{2},\dfrac{\pi}{2}\right]$. Then $\cos\theta\ge 0$, so $\sqrt{a^2-x^2}=a\cos\theta$.`,
        R`$x=a\tan\theta$ with $\theta\in\left(-\dfrac{\pi}{2},\dfrac{\pi}{2}\right)$. Then $\sec\theta>0$, so $\sqrt{a^2+x^2}=a\sec\theta$.`,
        R`Dropping the absolute value outside this domain flips the sign. The limit for $\theta$ must be the value of the inverse function, not any angle with the same sine or tangent.`,
      ],
      mistakes: [
        R`Seeing a root and setting $t=\sqrt{\cdots}$ even though the derivative of the inside is not outside. With $\sqrt{a^2-x^2}$, $t$ does not remove the root.`,
        R`Writing $\sqrt{\cos^2\theta}=\cos\theta$ once $\theta$ has left $\left[-\dfrac{\pi}{2},\dfrac{\pi}{2}\right]$.`,
        R`Substituting $\theta$ back to $x$ in a definite integral, then using the old limits and getting the wrong value.`,
      ],
      examples: {
        "lg-1": {
          title: "Root of a difference of squares",
          prompt: R`Compute $\displaystyle\int_0^1 \dfrac{1}{\sqrt{4-x^2}}\,dx$.`,
          steps: [
            R`Set $x=2\sin\theta$, $\theta\in\left[0,\dfrac{\pi}{2}\right]$. At $x=0$, $\theta=0$. At $x=1$, $\sin\theta=\dfrac{1}{2}$, so $\theta=\dfrac{\pi}{6}$.`,
            R`$dx=2\cos\theta\,d\theta$ and $\sqrt{4-x^2}=\sqrt{4\cos^2\theta}=2\cos\theta$, because $\cos\theta\ge 0$ on this interval.`,
            R`The integral becomes $\displaystyle\int_0^{\pi/6} \dfrac{2\cos\theta}{2\cos\theta}\,d\theta=\int_0^{\pi/6} 1\,d\theta=\dfrac{\pi}{6}$.`,
            R`Check: the antiderivative is $\arcsin\dfrac{x}{2}$. From $0$ to $1$ that is $\arcsin\dfrac{1}{2}-\arcsin 0=\dfrac{\pi}{6}$.`,
          ],
          result: R`$\dfrac{\pi}{6}$`,
        },
        "lg-2": {
          title: "Root of a sum of squares",
          prompt: R`Compute $\displaystyle\int_0^2 \dfrac{1}{\sqrt{x^2+4}}\,dx$.`,
          steps: [
            R`Set $x=2\tan\theta$, $\theta\in\left(0,\dfrac{\pi}{2}\right)$. Limits: $x=0\Rightarrow\theta=0$, $x=2\Rightarrow\theta=\dfrac{\pi}{4}$.`,
            R`$dx=2\sec^2\theta\,d\theta$ and $\sqrt{x^2+4}=2\sec\theta$. The factor $\sec\theta$ is positive on the chosen interval.`,
            R`What remains is $\displaystyle\int_0^{\pi/4}\sec\theta\,d\theta=\big[\ln|\sec\theta+\tan\theta|\big]_0^{\pi/4}$.`,
            R`At $\dfrac{\pi}{4}$: $\sec+\tan=\sqrt{2}+1$. At $0$: it is $1$. The difference is $\ln(1+\sqrt{2})$.`,
            R`Check by substituting back: $\ln\!\left(\dfrac{x}{2}+\sqrt{\left(\dfrac{x}{2}\right)^2+1}\right)$ from $0$ to $2$ also gives $\ln(1+\sqrt{2})$.`,
          ],
          result: R`$\ln(1+\sqrt{2})$`,
        },
      },
      practice: {
        "lg-p1": {
          prompt: R`Compute $\displaystyle\int_0^2 \dfrac{1}{\sqrt{16-x^2}}\,dx$.`,
          answer: R`$\dfrac{\pi}{6}$`,
          steps: [
            R`$x=4\sin\theta$, $\theta$ from $0$ to $\dfrac{\pi}{6}$.`,
            R`$\sqrt{16-x^2}=4\cos\theta$, $dx=4\cos\theta\,d\theta$, so the ratio is $1$.`,
            R`Integrating over $\theta$ gives $\dfrac{\pi}{6}$. The antiderivative $\arcsin\dfrac{x}{4}$ gives the same result.`,
          ],
        },
        "lg-p2": {
          prompt: R`Compute $\displaystyle\int_0^3 \dfrac{1}{\sqrt{x^2+9}}\,dx$.`,
          answer: R`$\ln(1+\sqrt{2})$`,
          steps: [
            R`$x=3\tan\theta$, $\theta$ from $0$ to $\dfrac{\pi}{4}$, $\sec\theta>0$.`,
            R`It reduces to $\displaystyle\int_0^{\pi/4}\sec\theta\,d\theta=\ln(\sqrt{2}+1)$.`,
            R`That is exactly $\ln(1+\sqrt{2})$.`,
          ],
        },
      },
      links: {
        "/t/trig": "Trigonometry",
        "/t/integral": "Integration",
        "/phuong-phap/an-phu": "Versus an auxiliary substitution",
      },
    },

    "an-phu": {
      formulas: [
        R`$t=g(x),\quad dt=g'(x)\,dx.$ Use this substitution when the remaining expression can be written in terms of $t$.`,
        R`For $t=a^x>0$, we have $a^x+a^{-x}=t+\dfrac{1}{t}$.`,
      ],
      blurb: "Name the repeated algebraic block. No angle.",
      spot: [
        R`A repeated algebraic block, or the derivative of the inside already sits outside the root.`,
        R`Unlike trig substitution, the new variable is an expression in $x$, not an angle. No $\sin,\cos,\sec$.`,
      ],
      thinking: [
        R`Name the repeated block. Write everything else in the new variable, including $dx$ or the condition $t>0$.`,
        R`When done, return to the old variable. For equations, every root $t$ still has to pass the condition of the substitution.`,
        R`If you only need the value of a definite integral, change both limits and stop in the new variable.`,
      ],
      care: [
        R`$t=\sqrt{x}$ forces $x\ge 0$ and $t\ge 0$. On an interval containing $t=0$, do not cancel $t$ from numerator and denominator without treating that point separately.`,
        R`$t=a^x$ forces $t>0$. Both positive roots of the equation in $t$ can be valid.`,
        R`$t=x^2+1$ is always $\ge 1$. To write $\sqrt{t^2}$ you must know $t\ge 0$ before you can drop the absolute value.`,
      ],
      mistakes: [
        R`Using an angle for $\sqrt{x^2+1}$ in $\int x\sqrt{x^2+1}\,dx$. The factor $x\,dx$ is already enough to set $t=x^2+1$.`,
        R`Forgetting $t=2^x>0$ and accepting a negative root $t$.`,
        R`Cancelling $t$ in $\dfrac{2t}{t(t+1)}$ on an interval that contains $t=0$.`,
      ],
      examples: {
        "ap-1": {
          title: "The derivative of the inside is already there",
          prompt: R`Compute $\displaystyle\int x\sqrt{x^2+1}\,dx$.`,
          steps: [
            R`The inside is $x^2+1$; its derivative $2x$ matches the factor $x$ outside the root. Set $t=x^2+1\ge 1$, $dt=2x\,dx$.`,
            R`The integral becomes $\dfrac{1}{2}\displaystyle\int \sqrt{t}\,dt=\dfrac{1}{2}\cdot\dfrac{2}{3}t^{3/2}+C=\dfrac{1}{3}t^{3/2}+C$.`,
            R`Since $t\ge 1>0$, $\sqrt{t^2}=t$ brings in no absolute value when substituting back.`,
            R`The answer is $\dfrac{1}{3}(x^2+1)^{3/2}+C$. Differentiating it gives $x\sqrt{x^2+1}$ again.`,
          ],
          result: R`$\dfrac{1}{3}(x^2+1)^{3/2}+C$`,
        },
        "ap-2": {
          title: "A substitution for a symmetric exponential",
          prompt: R`Solve $2^x+2^{-x}=3$.`,
          steps: [
            R`Set $t=2^x$. The exponential is positive, so $t>0$, and $2^{-x}=\dfrac{1}{t}$.`,
            R`The equation becomes $t+\dfrac{1}{t}=3$. Multiply by $t$: $t^2-3t+1=0$.`,
            R`Roots $t=\dfrac{3\pm\sqrt{5}}{2}$. Both are positive, so both are accepted.`,
            R`So $x=\log_2\dfrac{3+\sqrt{5}}{2}$ or $x=\log_2\dfrac{3-\sqrt{5}}{2}$. Check: each $t$ satisfies $t+\dfrac{1}{t}=3$.`,
          ],
          result: R`$x=\log_2\dfrac{3\pm\sqrt{5}}{2}$`,
        },
      },
      practice: {
        "ap-p1": {
          prompt: R`Compute $\displaystyle\int_1^4 \dfrac{1}{x+\sqrt{x}}\,dx$.`,
          answer: R`$2\ln\dfrac{3}{2}$`,
          steps: [
            R`$t=\sqrt{x}\ge 0$, $x=t^2$, $dx=2t\,dt$. The limits $x=1,4$ become $t=1,2$.`,
            R`$\displaystyle\int_1^2 \dfrac{2t}{t^2+t}\,dt=\int_1^2 \dfrac{2}{t+1}\,dt$; cancelling $t$ is allowed because $t\ge 1$.`,
            R`$2\ln(t+1)$ from $1$ to $2$ gives $2\ln 3-2\ln 2=2\ln\dfrac{3}{2}$.`,
          ],
        },
        "ap-p2": {
          prompt: R`Given $x>0$ and $x+\dfrac{1}{x}=3$, find $x^2+\dfrac{1}{x^2}$.`,
          answer: R`$7$`,
          steps: [
            R`Square the given relation: $\left(x+\dfrac{1}{x}\right)^2=x^2+2+\dfrac{1}{x^2}=9$.`,
            R`Hence $x^2+\dfrac{1}{x^2}=7$.`,
            R`There is no need to find $x$. Both roots $\dfrac{3\pm\sqrt5}{2}$ are positive, so $x>0$ rules out neither and does not change the result.`,
          ],
        },
      },
      links: {
        "/t/exp": "Exponentials and logarithms",
        "/t/integral": "Integration",
        "/phuong-phap/luong-giac": "When trig substitution is required",
      },
    },

    "doi-bien": {
      formulas: [
        R`$\displaystyle\int_a^b f(g(x))g'(x)\,dx=\int_{g(a)}^{g(b)} f(u)\,du.$`,
        R`If $x=\varphi(u)$, then $dx=\varphi'(u)\,du$. Use limits in $u$ and keep the sign of $\varphi'(u)$.`,
      ],
      blurb: "Change the variable, change both limits, and keep the factor of the differential.",
      spot: [
        R`Use it when $du$ matches the remaining factor, or when the new limits are simpler than the old ones.`,
        R`Unlike an auxiliary substitution, it forces you to handle $dx$ and, when there are two limits, both of them. The factor $\varphi'(u)$ is the one-variable Jacobian.`,
      ],
      thinking: [
        R`Choose $u=g(x)$ so that $g'(x)\,dx$ is already in place. Rewrite the limits as $u(a)$ and $u(b)$, in the same order.`,
        R`If you solve $x=\varphi(u)$, then $dx=\varphi'(u)\,du$. Reversing the limits usually absorbs the minus sign in $\varphi'$. Do not reverse a second time.`,
        R`Remove the old variable before taking the antiderivative. The answer to a definite integral is a number, with no $u$ left.`,
      ],
      care: [
        R`Forgetting $\dfrac{1}{2}$ when $du=2\,dx$ doubles the answer.`,
        R`Keeping the $x$ limits after switching to $u$ uses the wrong domain.`,
        R`$u=\cos x$ on $\left[0,\dfrac{\pi}{2}\right]$ runs from $1$ down to $0$. The sign of $du=-\sin x\,dx$ and the reversed limits cancel, giving a positive result.`,
      ],
      mistakes: [
        R`Switching to $u=2x+1$ but still using the limits $0$ and $2$.`,
        R`Writing $dx=du$ when $du=2\,dx$. The Jacobian $\dfrac{1}{2}$ is dropped.`,
        R`Seeing reversed limits and flipping the sign twice.`,
      ],
      examples: {
        "db-1": {
          title: "The outside factor matches the derivative",
          prompt: R`Compute $\displaystyle\int_0^1 2x\,e^{x^2}\,dx$.`,
          steps: [
            R`Set $u=x^2$. $du=2x\,dx$, exactly the outside factor. Limits: $x=0\Rightarrow u=0$, $x=1\Rightarrow u=1$.`,
            R`$\displaystyle\int_0^1 e^u\,du=e-1$.`,
            R`Going the other way, $x=\sqrt{u}$ on $[0,1]$: $dx=\dfrac{du}{2\sqrt{u}}$, and the factor $2x=2\sqrt{u}$ cancels the denominator. Same $e-1$.`,
            R`Check by differentiating: $(e^{x^2})'=2xe^{x^2}$.`,
          ],
          result: R`$e-1$`,
        },
        "db-2": {
          title: "Limits that reverse",
          prompt: R`Compute $\displaystyle\int_0^{\pi/2} \sin x\cos x\,dx$.`,
          steps: [
            R`Set $u=\cos x$. $du=-\sin x\,dx$. Limits: $x=0\Rightarrow u=1$, $x=\dfrac{\pi}{2}\Rightarrow u=0$.`,
            R`$\displaystyle\int_1^0 -u\,du=\int_0^1 u\,du=\dfrac{1}{2}$. Reversing the limits once already absorbs the minus sign. Do not reverse again.`,
            R`Another route: $u=\sin x$ runs from $0$ to $1$, $du=\cos x\,dx$, again $\dfrac{1}{2}$.`,
            R`The antiderivative $\dfrac{1}{2}\sin^2 x$ from $0$ to $\dfrac{\pi}{2}$ is also $\dfrac{1}{2}$.`,
          ],
          result: R`$\dfrac{1}{2}$`,
        },
      },
      practice: {
        "db-p1": {
          prompt: R`Compute $\displaystyle\int_0^2 (2x+1)^3\,dx$.`,
          answer: R`$78$`,
          steps: [
            R`$u=2x+1$, $dx=\dfrac{du}{2}$. Limits $1$ and $5$.`,
            R`$\dfrac{1}{2}\displaystyle\int_1^5 u^3\,du=\dfrac{1}{8}(5^4-1^4)=\dfrac{624}{8}=78$.`,
            R`Dropping the $\dfrac{1}{2}$ gives $156$, twice as much.`,
          ],
        },
        "db-p2": {
          prompt: R`Compute $\displaystyle\int_0^{\pi/2} \cos x\, e^{\sin x}\,dx$.`,
          answer: R`$e-1$`,
          steps: [
            R`$u=\sin x$, $du=\cos x\,dx$, limits from $0$ to $1$.`,
            R`$\displaystyle\int_0^1 e^u\,du=e-1$.`,
            R`The antiderivative $e^{\sin x}$ gives the same difference $e-1$.`,
          ],
        },
      },
      links: {
        "/t/integral": "Integration",
        "/t/derivative": "Derivatives",
        "/phuong-phap/tung-phan": "When the product has no derivative ready",
      },
    },

    "tung-phan": {
      blurb: "Split the product into two parts, then keep the boundary term at both limits.",
      spot: [
        R`A product of two different kinds of function, usually a polynomial with an exponential or a trig function, or one containing $\ln$.`,
        R`Do not use it when one factor is already the derivative of the other. A change of variable is shorter then.`,
      ],
      thinking: [
        R`Choose $u$ as the part that gets simpler when differentiated: a polynomial loses degree, $\ln$ becomes a fraction. The rest is $dv$.`,
        R`For a definite integral, write the boundary term $[uv]_a^b$ first, then subtract the new integral.`,
        R`If the new integral is harder than the original, choose $u$ differently.`,
      ],
      care: [
        R`The definite formula is $\displaystyle\int_a^b u\,dv=[uv]_a^b-\int_a^b v\,du$. Dropping $[uv]_a^b$ loses the whole boundary part.`,
        R`Only one antiderivative $v$ of $dv$ is needed, so $C=0$ is usual. If you do add $C$, then $C[u]_a^b-C\int_a^b du=0$: the constant cancels itself and only makes the work longer.`,
        R`The limits of the boundary term and of the remaining integral must be the same interval $[a,b]$.`,
      ],
      mistakes: [
        R`Forgetting $[uv]_a^b$ and computing only $-\int v\,du$.`,
        R`Taking $v=\sin x+C$ and putting $C$ in the boundary term but forgetting that $C$ is also inside $\int v\,du$, so it no longer cancels.`,
        R`Trying a change of variable on $\int x\cos x\,dx$ although no derivative of $x$ sits beside $\cos x$ in a way that matches $du$.`,
      ],
      examples: {
        "tp-1": {
          title: "A polynomial with an exponential",
          prompt: R`Compute $\displaystyle\int_0^1 x e^x\,dx$.`,
          steps: [
            R`Choose $u=x$, $dv=e^x\,dx$. Then $du=dx$, $v=e^x$.`,
            R`The boundary term is $\big[xe^x\big]_0^1=e-0=e$.`,
            R`Subtract $\displaystyle\int_0^1 e^x\,dx=e-1$. The difference is $e-(e-1)=1$.`,
            R`If you choose $u=e^x$, then $du$ is still an exponential and the polynomial is integrated to a higher degree. That route is longer.`,
          ],
          result: R`$1$`,
        },
        "tp-2": {
          title: "A polynomial with cosine",
          prompt: R`Compute $\displaystyle\int_0^{\pi/2} x\cos x\,dx$.`,
          steps: [
            R`$u=x$, $dv=\cos x\,dx$, so $du=dx$, $v=\sin x$.`,
            R`The boundary term is $\big[x\sin x\big]_0^{\pi/2}=\dfrac{\pi}{2}\cdot 1-0=\dfrac{\pi}{2}$.`,
            R`Subtract $\displaystyle\int_0^{\pi/2}\sin x\,dx=\big[-\cos x\big]_0^{\pi/2}=0-(-1)=1$.`,
            R`The result is $\dfrac{\pi}{2}-1$. The sign of the antiderivative $-\cos x$ sits in this term and must not be dropped.`,
          ],
          result: R`$\dfrac{\pi}{2}-1$`,
        },
      },
      practice: {
        "tp-p1": {
          prompt: R`Compute $\displaystyle\int_0^1 x e^{2x}\,dx$.`,
          answer: R`$\dfrac{e^2+1}{4}$`,
          steps: [
            R`$u=x$, $dv=e^{2x}\,dx$, $v=\dfrac{1}{2}e^{2x}$.`,
            R`The boundary term is $\dfrac{1}{2}e^2$. Subtract $\displaystyle\int_0^1 \dfrac{1}{2}e^{2x}\,dx=\dfrac{1}{4}(e^2-1)$.`,
            R`The difference is $\dfrac{e^2}{2}-\dfrac{e^2}{4}+\dfrac{1}{4}=\dfrac{e^2+1}{4}$.`,
          ],
        },
        "tp-p2": {
          prompt: R`Compute $\displaystyle\int_0^1 \ln(x+1)\,dx$.`,
          answer: R`$2\ln 2-1$`,
          steps: [
            R`$u=\ln(x+1)$, $dv=dx$, $du=\dfrac{dx}{x+1}$, $v=x$.`,
            R`The boundary term is $\big[x\ln(x+1)\big]_0^1=\ln 2$.`,
            R`Subtract $\displaystyle\int_0^1 \dfrac{x}{x+1}\,dx=\int_0^1\left(1-\dfrac{1}{x+1}\right)dx=1-\ln 2$.`,
            R`The difference is $\ln 2-(1-\ln 2)=2\ln 2-1$.`,
          ],
        },
      },
      links: {
        "/t/integral": "Integration",
        "/t/derivative": "Derivatives",
        "/phuong-phap/doi-bien": "Change of variable when the derivative is present",
      },
    },
  } as Record<string, MethodEn>,
};

export function methodEn(id: string): MethodEn | undefined {
  return methodsEn.methods[id];
}

export function guideEn(id: string): { when: string; topicLabel: string } | undefined {
  return methodsEn.guide[id];
}
