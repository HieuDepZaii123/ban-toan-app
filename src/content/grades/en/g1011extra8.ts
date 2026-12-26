/** Bản tiếng Anh của lớp 10, bài vận dụng cao phương trình bậc hai có tham số (lop1011extra8.ts). */
import type { LessonEn } from "./types.ts";

const R = String.raw;

export const g10Extra9En: Record<string, LessonEn> = {
  "vdc-bac-hai-10": {
    s: R`For the equation $ax^2+bx+c=0$ with two roots $x_1$, $x_2$, Vieta's formulas give $x_1+x_2=-\frac ba$ and $x_1x_2=\frac ca$. The equation has two distinct positive roots when $\Delta>0$, $x_1+x_2>0$ and $x_1x_2>0$. Symmetric expressions are rewritten with the sum and the product, for example $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2$. After finding the parameter, always check that the equation has roots.`,
    w: R`Every symmetric expression in the roots depends only on their sum and product, so a condition on the roots becomes an equation in the parameter without ever solving the quadratic; the discriminant then tells whether the roots exist at all.`,
    p: R`Forgetting to check that the discriminant is non-negative after solving for the parameter, or requiring only the sum to be positive for two positive roots.`,
    ex: [
      [R`Find $m$ so that the equation $x^2-2mx+m+2=0$ has two distinct positive roots.`, [
        [R`The condition $\Delta'=m^2-(m+2)=m^2-m-2>0$ gives $m<-1$ or $m>2$.`, R`The quadratic $m^2-m-2$ has roots $-1$ and $2$, so it is positive outside the interval between them.`],
        [R`The sum of the roots is $2m>0$ so $m>0$, and the product is $m+2>0$ so $m>-2$.`, R`For two positive roots the sum and the product must both be positive.`],
        [R`Combining the three conditions gives $m>2$.`, R`The intersection of $m<-1$ or $m>2$ with $m>0$ leaves only $m>2$.`],
      ], R`The condition is $m>2$.`],
      [R`Find $m$ so that the equation $x^2-mx+m-1=0$ has two roots $x_1$, $x_2$ with $x_1^2+x_2^2=5$.`, [
        [R`The equation has $\Delta=m^2-4m+4=(m-2)^2\ge0$, so it always has roots.`, R`The discriminant is the square of an expression, so it is non-negative for every $m$.`],
        [R`By Vieta, $x_1+x_2=m$ and $x_1x_2=m-1$, so $x_1^2+x_2^2=m^2-2(m-1)=m^2-2m+2$.`, R`Rewrite the symmetric expression with the sum and the product.`],
        [R`Setting $m^2-2m+2=5$ gives $m^2-2m-3=0$, so $m=3$ or $m=-1$.`, R`Solve the quadratic equation in $m$.`],
      ], R`We obtain $m=3$ or $m=-1$.`],
    ],
    dr: [
      [R`The equation $x^2-4x+m=0$ has two roots $x_1$, $x_2$ with $x_1^2+x_2^2=10$. Find $m$.`, R`We obtain $m=3$.`, R`We have $x_1^2+x_2^2=16-2m=10$ so $m=3$, and for $m=3$ the equation has $\Delta=16-12>0$.`],
      [R`Find the largest integer value of $m$ for which $x^2-6x+m=0$ has two distinct roots.`, R`The largest value is $m=8$.`, R`We need $\Delta=36-4m>0$ so $m<9$, and the largest integer is $8$.`],
      [R`Consider the equation $x^2-2x+m=0$. Decide whether each statement is true or false.`, R`Statements b and c are true, statements a and d are false.`, R`The equation has roots when $\Delta=4-4m\ge0$, that is $m\le1$, two distinct positive roots when $0<m<1$, and for $m=2$ we have $\Delta=-4<0$ so there are no roots.`, [], [R`The equation has roots for every $m$.`, R`The equation has roots when $m\le1$.`, R`The equation has two distinct positive roots when $0<m<1$.`, R`For $m=2$ the equation has two distinct roots.`]],
      [R`The equation $x^2-5x+m=0$ has two roots $x_1$, $x_2$ with $x_1^2+x_2^2=13$. Find $m$.`, R`We obtain $m=6$.`, R`We have $x_1^2+x_2^2=25-2m=13$ so $m=6$, and then $\Delta=25-24>0$.`],
      [R`Ha solves: "The equation $x^2-2x+m=0$ has two roots $x_1$, $x_2$ with $x_1^2+x_2^2=6$. We have $x_1^2+x_2^2=(x_1+x_2)^2+2x_1x_2=4+2m$, so $4+2m=6$ and $m=1$". Which choice states the mistake and the correct value of $m$?`, R`Ha made a sign error in the identity; the correct value is $m=-1$.`, R`We have $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=4-2m$. From $4-2m=6$ we get $m=-1$, and then $\Delta'=1-m=2>0$, so the equation has two real roots.`, [], [R`Ha should use $x_1^2+x_2^2=(x_1+x_2)^2-x_1x_2=4-m$, so $m=-2$.`, R`Ha did every step correctly, but $\Delta'=1-m=0$, so no value of $m$ works.`, R`Ha made a sign error: $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=4-2m$, so $m=-1$.`]],
    ],
  },
};
