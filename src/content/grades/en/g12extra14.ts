/** Bản tiếng Anh của lớp 12, bài phương trình mặt cầu dạng khai triển (lop12extra14.ts). */
import type { LessonEn } from "./types.ts";

const R = String.raw;

export const g12Extra14En: Record<string, LessonEn> = {
  "pt-mat-cau-tq": {
    s: R`The equation $x^2+y^2+z^2-2ax-2by-2cz+d=0$ is the equation of a sphere when $a^2+b^2+c^2-d>0$, with centre $I(a;\ b;\ c)$ and radius $R=\sqrt{a^2+b^2+c^2-d}$. A sphere through four non-coplanar points is found by substituting the coordinates of each point into this form, which gives four linear equations for the four unknowns $a$, $b$, $c$, $d$.`,
    w: R`The expanded form has four free numbers and a sphere is fixed by four points, so four substitutions give exactly the four equations needed; the condition on $a^2+b^2+c^2-d$ only guarantees that the squared radius is positive.`,
    p: R`Reading the centre as $(-a;\ -b;\ -c)$ because of the minus signs, or forgetting to check that the squared radius is positive before calling the equation a sphere.`,
    ex: [
      [R`Find $m$ so that $x^2+y^2+z^2-2x+4y-6z+m=0$ is the equation of a sphere, and then compute the radius when $m=5$.`, [
        [R`Comparing with the expanded form we have $a=1$, $b=-2$, $c=3$ and $d=m$.`, R`Match the coefficients of $x$, $y$, $z$ with $-2a$, $-2b$, $-2c$.`],
        [R`The condition is $a^2+b^2+c^2-d=1+4+9-m=14-m>0$, so $m<14$.`, R`The squared radius must be positive for a sphere to exist.`],
        [R`When $m=5$ we have $R=\sqrt{14-5}=3$.`, R`Substitute $m=5$ into the formula for the radius.`],
      ], R`The condition is $m<14$, and when $m=5$ the radius equals $3$.`],
      [R`Write the equation of the sphere through $O(0;\ 0;\ 0)$, $A(2;\ 0;\ 0)$, $B(0;\ 4;\ 0)$ and $C(0;\ 0;\ 6)$.`, [
        [R`Substituting $O$ gives $d=0$.`, R`A point on the sphere has coordinates satisfying the equation.`],
        [R`Substituting $A$: $4-4a=0$ so $a=1$; substituting $B$: $16-8b=0$ so $b=2$; substituting $C$: $36-12c=0$ so $c=3$.`, R`With $d=0$ each remaining point gives an equation containing only one of the three unknowns $a$, $b$, $c$.`],
        [R`The equation is $x^2+y^2+z^2-2x-4y-6z=0$ with centre $I(1;\ 2;\ 3)$ and radius $R=\sqrt{1+4+9}=\sqrt{14}$.`, R`Compute the radius from $R=\sqrt{a^2+b^2+c^2-d}$ with $d=0$.`],
      ], R`The sphere is $x^2+y^2+z^2-2x-4y-6z=0$ with radius $\sqrt{14}$.`],
    ],
    dr: [
      [R`Find the radius of the sphere $x^2+y^2+z^2+2x-2y-7=0$.`, R`The radius equals $3$.`, R`We have $a=-1$, $b=1$, $c=0$, $d=-7$, so $R=\sqrt{1+1+0+7}=3$.`],
      [R`Find the largest integer value of $m$ for which $x^2+y^2+z^2-4x+2y+m=0$ is the equation of a sphere.`, R`The largest value is $m=4$.`, R`We need $a^2+b^2+c^2-d=4+1+0-m>0$, so $m<5$, and the largest integer is $4$.`],
      [R`Let $(S):\ x^2+y^2+z^2-2x-4y-6z=0$ be a sphere. Decide whether each statement is true or false.`, R`Statements a and d are true, statements b and c are false.`, R`The sphere passes through $O$, has centre $I(1;\ 2;\ 3)$ and radius $\sqrt{14}$ and not $14$, and the point $A(1;\ 2;\ 3)$ is the centre itself so it does not lie on $(S)$.`, [], [R`The sphere $(S)$ passes through the origin $O$.`, R`The radius of $(S)$ equals $14$.`, R`The point $A(1;\ 2;\ 3)$ lies on $(S)$.`, R`The centre of $(S)$ is the point $I(1;\ 2;\ 3)$.`]],
      [R`What is the radius of the sphere through $O(0;\ 0;\ 0)$, $A(2;\ 0;\ 0)$, $B(0;\ 2;\ 0)$ and $C(0;\ 0;\ 2)$?`, R`The radius equals $\sqrt3$.`, R`Substituting the points gives $d=0$, $a=b=c=1$ so $R=\sqrt{1+1+1}=\sqrt3$.`],
      [R`Given the sphere $x^2+y^2+z^2+2x-4y+6z+5=0$. A solution writes: "The centre is $I(-1;\ 2;\ -3)$ and the radius is $R=\sqrt{1+4+9+5}=\sqrt{19}$". Which comment is correct?`, R`Wrong about the sign of the constant term: $R=\sqrt{1+4+9-5}=3$.`, R`For $x^2+y^2+z^2-2ax-2by-2cz+d=0$ we have $R^2=a^2+b^2+c^2-d$. Here $a=-1$, $b=2$, $c=-3$, $d=5$ so $R^2=1+4+9-5=9$ and $R=3$.`, [], ["Wrong about the sign of the constant term: $R=\\sqrt{1+4+9-5}=3$.", "Correct, because $R^2=a^2+b^2+c^2+d$.", "Wrong about the centre: it is $I(1;\\ -2;\\ 3)$ and the radius is still $\\sqrt{19}$."]],
    ],
  },
};
