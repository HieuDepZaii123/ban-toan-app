/** Bản tiếng Anh của lớp 10, phần chi tiết thứ năm (lop1011extra5.ts). */
import type { LessonEn } from "./types.ts";

const R = String.raw;

export const g10Extra6En: Record<string, LessonEn> = {
  "duong-tron-3-diem": {
    s: R`The equation $x^2+y^2-2ax-2by+c=0$ is the equation of a circle when $a^2+b^2-c>0$, with centre $I(a;\ b)$ and radius $R=\sqrt{a^2+b^2-c}$. A circle through three non-collinear points is found by substituting the coordinates of each point into the expanded form, which gives three linear equations for the three unknowns $a$, $b$, $c$.`,
    w: R`The expanded form has three free numbers, and a circle is fixed by three points, so three substitutions give exactly the three equations needed; the condition $a^2+b^2-c>0$ only guarantees that the radius is real and positive.`,
    p: R`Reading the centre as $(-a;\ -b)$ because of the minus signs, or forgetting to check that $a^2+b^2-c$ is positive before calling the equation a circle.`,
    ex: [
      [R`Show that $x^2+y^2-4x+6y-12=0$ is the equation of a circle and find its centre and radius.`, [
        [R`Comparing with the expanded form, we have $-2a=-4$, $-2b=6$ and $c=-12$, so $a=2$, $b=-3$.`, R`Match the coefficients of $x$, $y$ and the constant with the standard form.`],
        [R`Since $a^2+b^2-c=4+9+12=25>0$, this is a circle with centre $I(2;\ -3)$ and radius $R=5$.`, R`The condition $a^2+b^2-c>0$ guarantees that the radius is a positive real number.`],
      ], R`The circle has centre $I(2;\ -3)$ and radius $5$.`],
      [R`Write the equation of the circle through $A(0;\ 0)$, $B(4;\ 0)$ and $C(0;\ 2)$.`, [
        [R`Substituting $A$ into $x^2+y^2-2ax-2by+c=0$ gives $c=0$.`, R`A point on the circle has coordinates satisfying the equation.`],
        [R`Substituting $B$: $16-8a+c=0$ so $a=2$; substituting $C$: $4-4b+c=0$ so $b=1$.`, R`With $c=0$ each remaining point gives an equation containing only $a$ or $b$.`],
        [R`Hence the equation is $x^2+y^2-4x-2y=0$ with centre $I(2;\ 1)$ and radius $R=\sqrt{2^2+1^2}=\sqrt5$.`, R`Compute the radius from $R=\sqrt{a^2+b^2-c}$ with $c=0$.`],
      ], R`The circle is $x^2+y^2-4x-2y=0$ with radius $\sqrt5$.`],
    ],
    dr: [
      [R`Find the radius of the circle $x^2+y^2+2x-4y-4=0$.`, R`The radius equals $3$.`, R`We have $a=-1$, $b=2$, $c=-4$, so $R=\sqrt{1+4+4}=3$.`],
      [R`Find the largest integer value of $m$ for which $x^2+y^2-2x+4y+m=0$ is the equation of a circle.`, R`The largest value is $m=4$.`, R`We need $a^2+b^2-c=1+4-m>0$, so $m<5$, and the largest integer is $4$.`],
      [R`What is the radius of the circle through $O(0;\ 0)$, $A(6;\ 0)$ and $B(0;\ 8)$?`, R`The radius equals $5$.`, R`Substituting the three points gives $c=0$, $a=3$, $b=4$, so $R=\sqrt{9+16}=5$.`],
      [R`What is the radius of the circle through $A(1;\ 1)$, $B(1;\ -3)$ and $C(5;\ 1)$?`, R`The radius equals $2\sqrt2$.`, R`Substituting the three points gives $b=-1$, $a=3$, $c=2$, so $R=\sqrt{9+1-2}=\sqrt8=2\sqrt2$.`],
      [R`Let $x^2+y^2-4x+6y-12=0$ be the equation of a circle $(C)$. Decide whether each statement is true or false.`, R`Statements b and c are true, statements a and d are false.`, R`Written as $x^2+y^2-2ax-2by+c=0$ we have $a=2$, $b=-3$ and $c=-12$, so the centre is $I(2;\ -3)$ and not $(-2;\ 3)$. The radius is $R=\sqrt{a^2+b^2-c}=\sqrt{4+9+12}=5$; the result $1$ comes from a sign error with $c$. The point $(2;\ 2)$ gives $4+4-8+12-12=0$, so it lies on $(C)$.`, [], [R`The radius of the circle $(C)$ equals $1$.`, R`The point $(2;\ 2)$ lies on the circle $(C)$.`, R`The centre of the circle $(C)$ is $I(2;\ -3)$.`, R`The centre of the circle $(C)$ is $I(-2;\ 3)$.`]],
    ],
  },
  "dien-tich-heron": {
    s: R`The area of a triangle can be computed as $S=\frac12ab\sin C$ or by Heron's formula $S=\sqrt{p(p-a)(p-b)(p-c)}$ with $p=\frac{a+b+c}{2}$. The inradius is $r=\frac{S}{p}$ and the circumradius is $R=\frac{abc}{4S}$. When the three sides are known, the angle $C$ is found with the law of cosines $\cos C=\frac{a^2+b^2-c^2}{2ab}$.`,
    w: R`Every formula expresses the same area in a different way, so a problem usually needs one of them to find $S$ and another to turn $S$ into $r$ or $R$; the law of cosines supplies the angle that Heron's formula does not.`,
    p: R`Using the perimeter instead of the semi-perimeter in Heron's formula, or computing the angle opposite the wrong side in the law of cosines.`,
    ex: [
      [R`A triangle has sides $13$, $14$, $15$. Find its area, inradius and circumradius.`, [
        [R`The semi-perimeter is $p=21$, so $S=\sqrt{21\cdot8\cdot7\cdot6}=84$.`, R`Apply Heron's formula with $p-a=8$, $p-b=7$, $p-c=6$.`],
        [R`The inradius is $r=\frac{84}{21}=4$.`, R`The area equals the semi-perimeter times the inradius.`],
        [R`The circumradius is $R=\frac{13\cdot14\cdot15}{4\cdot84}=\frac{65}{8}$.`, R`Use $S=\frac{abc}{4R}$ and solve for $R$.`],
      ], R`The area is $84$, $r=4$ and $R=\frac{65}{8}$.`],
      [R`A triangle has sides $3$, $5$, $7$. Find its largest angle and its area.`, [
        [R`The largest angle is opposite the longest side $c=7$, and $\cos C=\frac{9+25-49}{2\cdot3\cdot5}=-\frac12$, so $C=120^\circ$.`, R`Use the law of cosines for the angle opposite the longest side.`],
        [R`The area is $S=\frac12\cdot3\cdot5\cdot\sin120^\circ=\frac{15\sqrt3}{4}$.`, R`Use the formula with two sides and the included angle.`],
      ], R`The largest angle is $120^\circ$ and the area equals $\frac{15\sqrt3}{4}$.`],
    ],
    dr: [
      [R`Find the area of the triangle with sides $6$, $8$, $10$ by Heron's formula.`, R`The area equals $24$.`, R`The semi-perimeter is $p=12$ so $S=\sqrt{12\cdot6\cdot4\cdot2}=24$.`],
      [R`Find the inradius of the triangle with sides $6$, $8$, $10$.`, R`The inradius equals $2$.`, R`We have $r=\frac{S}{p}=\frac{24}{12}=2$.`],
      [R`Find the circumradius of the triangle with sides $6$, $8$, $10$.`, R`The circumradius equals $5$.`, R`We have $R=\frac{abc}{4S}=\frac{480}{96}=5$.`],
      [R`A triangle has sides $5$, $12$, $13$. Find the inradius.`, R`The inradius equals $2$.`, R`The area is $\frac12\cdot5\cdot12=30$ and the semi-perimeter is $15$ so $r=\frac{30}{15}=2$.`],
      [R`Triangle $ABC$ has sides $13$, $14$ and $15$. Decide whether each statement is true or false.`, R`Statements a and d are true, statements b and c are false.`, R`The semi-perimeter is $p=\frac{13+14+15}{2}=21$, not $42$. By Heron's formula, $S=\sqrt{21\cdot8\cdot7\cdot6}=\sqrt{7056}=84$. The inradius is $r=\frac{S}{p}=\frac{84}{21}=4$; the result $2$ comes from dividing by the perimeter $42$ instead of the semi-perimeter. The circumradius is $R=\frac{abc}{4S}=\frac{2730}{336}=\frac{65}{8}$.`, [], [R`The area of the triangle equals $84$.`, R`The semi-perimeter $p$ of the triangle equals $42$.`, R`The inradius equals $2$.`, R`The circumradius equals $\frac{65}{8}$.`]],
    ],
  },
  "bpt-tham-so": {
    s: R`The inequality $ax^2+bx+c>0$ holds for every $x$ when $a>0$ and $\Delta<0$. The inequality $ax^2+bx+c\le0$ holds for every $x$ when $a<0$ and $\Delta\le0$. When the coefficient $a$ contains a parameter, the case $a=0$ must be treated separately, because then the inequality becomes linear.`,
    w: R`A parabola that opens upward and never meets the horizontal axis stays above it, and one that opens downward without crossing the axis stays below it, so the sign of $a$ and the sign of $\Delta$ decide whether the inequality holds for every $x$.`,
    p: R`Forgetting the case $a=0$, or using $\Delta<0$ when the inequality is not strict and equality is allowed.`,
    ex: [
      [R`Find $m$ so that $x^2-2x+m>0$ holds for every $x$.`, [
        [R`The coefficient $a=1>0$ so it is enough that $\Delta<0$.`, R`A parabola opening upward that does not meet the horizontal axis always lies above it.`],
        [R`We have $\Delta=4-4m<0$, so $m>1$.`, R`The discriminant of $x^2-2x+m$ is $(-2)^2-4\cdot1\cdot m$.`],
      ], R`The condition is $m>1$.`],
      [R`Find $m$ so that $mx^2-4x+m\le0$ holds for every $x$.`, [
        [R`If $m=0$ the inequality is $-4x\le0$, which does not hold for every $x$, so we reject it.`, R`When the coefficient $a=0$ the inequality becomes linear and changes sign with $x$.`],
        [R`If $m\ne0$ we need $m<0$ and $\Delta=16-4m^2\le0$, that is $m^2\ge4$.`, R`A parabola opening downward that does not rise above the horizontal axis always lies below it.`],
        [R`Combining with $m<0$ we get $m\le-2$.`, R`From $m^2\ge4$ we have $m\le-2$ or $m\ge2$, and only the negative branch satisfies $m<0$.`],
      ], R`The condition is $m\le-2$.`],
    ],
    dr: [
      [R`What is the threshold of $m$ for $x^2+4x+m>0$ to hold for every $x$?`, R`The threshold of $m$ is $4$, and we need $m>4$.`, R`We have $\Delta=16-4m<0$, so $m>4$.`],
      [R`Find the largest value of $m$ for which $-x^2+2x+m\le0$ holds for every $x$.`, R`The largest value is $m=-1$.`, R`We have $a=-1<0$ and $\Delta=4+4m\le0$, so $m\le-1$.`],
      [R`What is the condition on $m$ for $mx^2+2x+1>0$ to hold for every $x$?`, R`The condition is $m>1$.`, R`For $m=0$ the inequality is $2x+1>0$, which does not hold for every $x$. We need $m>0$ and $\Delta=4-4m<0$, so $m>1$; for $m=1$ the expression $(x+1)^2$ equals $0$ at $x=-1$, so we reject it.`, [], [R`$m>1$`, R`$m<1$`, R`$m\ge1$`]],
      [R`How many integers $m$ make $x^2-2mx+4>0$ hold for every $x$?`, R`There are $3$ integers: $-1$, $0$, $1$.`, R`We need $\Delta'=m^2-4<0$ so $-2<m<2$, and the integers in that interval are $-1$, $0$, $1$.`],
      [R`Consider the inequality $x^2+2x+m\ge0$ with a parameter $m$. Decide whether each statement is true or false.`, R`Statements a and b are true, statements c and d are false.`, R`The inequality holds for all $x$ when $a=1>0$ and $\Delta'=1-m\le0$, that is $m\ge1$; equality is allowed because the inequality is not strict. For $m=1$ we get $(x+1)^2\ge0$, true for all $x$. For $m=0$, $x=-1$ gives $-1<0$, so it does not hold for all $x$. For $m=3$ we have $\Delta'=-2<0$, so it holds for all $x$.`, [], [R`For $m=3$, the inequality holds for every real $x$.`, R`For $m=1$, the inequality holds for every real $x$.`, R`The inequality holds for every $x$ if and only if $m>1$.`, R`For $m=0$, the inequality holds for every real $x$.`]],
    ],
  },
};
