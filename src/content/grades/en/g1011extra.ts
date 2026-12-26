/** Bản tiếng Anh của lớp 10 và 11 chi tiết (lop1011extra.ts). */
import type { LessonEn } from "./types.ts";

const R = String.raw;

export const g10Extra2En: Record<string, LessonEn> = {
  "tap-xac-dinh": {
    s: R`The domain of a function is the set of values of $x$ for which the expression makes sense. A denominator must differ from $0$, an expression under a square root must be non-negative, and an expression under a square root that sits in a denominator must be positive.`,
    w: R`Division by $0$ and the square root of a negative number have no meaning among real numbers, so each part of the expression sets a condition on $x$. The domain is the part common to all these conditions.`,
    p: R`Forgetting that an expression under a root in a denominator must be positive, not just non-negative, and so accepting a value that makes the denominator $0$.`,
    ex: [
      [R`Find the domain of $y=\frac{x+1}{x^2-4}$.`, [
        [R`The function is defined when the denominator differs from $0$, that is $x^2-4\ne0$.`, R`A fraction only makes sense when its denominator differs from $0$.`],
        [R`We have $x^2-4=0$ when $x=2$ or $x=-2$, so these two values are excluded.`, R`Solve the equation that sets the denominator equal to $0$ to see which values must be removed.`],
      ], R`The domain is $\mathbb{R}\setminus\{-2;\ 2\}$.`],
      [R`Find the domain of $y=\sqrt{3-x}$.`, [
        [R`The expression under the root must be non-negative, that is $3-x\ge0$.`, R`The square root of a negative number has no meaning among real numbers.`],
        [R`Moving terms gives $x\le3$.`, R`Add $x$ to both sides of $3-x\ge0$; the value $x=3$ makes the expression equal to $0$ so it still belongs to the domain.`],
      ], R`The domain is $(-\infty;\ 3]$.`],
    ],
    dr: [
      [R`At which value of $x$ is the function $y=\frac{1}{x+5}$ undefined?`, R`At $x=-5$.`, R`The denominator is $0$ when $x+5=0$, that is $x=-5$.`],
      [R`What is the smallest value of $x$ for which $\sqrt{2x-6}$ makes sense?`, R`The smallest value is $3$.`, R`We need $2x-6\ge0$, that is $x\ge3$.`],
      [R`How many integers $x$ lie in the domain of $y=\sqrt{6-x}+\sqrt{x+2}$?`, R`There are $9$ integers.`, R`We need $6-x\ge0$ and $x+2\ge0$, that is $-2\le x\le6$, which has $6-(-2)+1=9$ integers.`],
      [R`Find the smallest integer $m$ for which $y=\frac{1}{x^2-4x+m}$ is defined for every real $x$.`, R`The smallest value is $m=5$.`, R`The denominator must differ from $0$ for every $x$, so the quadratic $x^2-4x+m$ has no root, that is $\Delta=16-4m<0$ or $m>4$. The smallest integer with $m>4$ is $5$.`],
      [R`Consider the function $y=\frac{\sqrt{x+3}}{x-1}$. Decide whether each statement is true or false.`, R`Statements a and d are true, statements b and c are false.`, R`The function is defined when $x+3\ge0$ and $x-1\ne0$, that is $x\ge-3$ and $x\ne1$. The value $x=-3$ makes the expression under the root equal to $0$, so it stays in the domain. The value $x=-4$ makes it equal to $-1$, so it is excluded, and $x=1$ makes the denominator $0$, so it is excluded too. The domain is $[-3;\ +\infty)\setminus\{1\}$.`, [], [R`The domain of the function is $[-3;\ +\infty)\setminus\{1\}$.`, R`The value $x=-4$ belongs to the domain.`, R`The value $x=1$ belongs to the domain.`, R`The value $x=-3$ belongs to the domain.`]],
    ],
  },
  "chan-le": {
    s: R`A function $f$ whose domain is symmetric about $0$ is called even if $f(-x)=f(x)$ for all $x$, and odd if $f(-x)=-f(x)$ for all $x$. The graph of an even function is symmetric about the vertical axis, and that of an odd function is symmetric about the origin.`,
    w: R`Replacing $x$ by $-x$ is a reflection in the vertical axis. If the value does not change the graph is symmetric about the vertical axis, and if it changes sign the graph is symmetric about the origin.`,
    p: R`Drawing a conclusion from one particular value. A single pair of values is enough to rule out a property, but to assert it one must prove it for all $x$ and check that the domain is symmetric.`,
    ex: [
      [R`Decide whether $f(x)=x^4-2x^2$ is even or odd.`, [
        [R`The domain is $\mathbb{R}$, which is symmetric about $0$.`, R`The first condition is that the domain must be symmetric.`],
        [R`We have $f(-x)=(-x)^4-2(-x)^2=x^4-2x^2=f(x)$.`, R`An even power of $-x$ equals the same power of $x$.`],
      ], R`The function $f$ is even.`],
      [R`Decide whether $f(x)=x^2+x$ is even or odd.`, [
        [R`Test at $x=1$: $f(1)=2$ and $f(-1)=0$.`, R`One pair of values is enough to rule out a property.`],
        [R`Since $f(-1)=0$ differs from $f(1)=2$ and from $-f(1)=-2$, the function is neither even nor odd.`, R`Even needs $f(-1)=f(1)$ and odd needs $f(-1)=-f(1)$.`],
      ], R`The function is neither even nor odd.`],
    ],
    dr: [
      [R`For $f(x)=x^3-3x$, simplify $f(x)+f(-x)$ to decide whether the function is even or odd.`, R`It equals $0$ for every $x$, so the function is odd.`, R`We have $f(-x)=-x^3+3x=-f(x)$, so $f(x)+f(-x)=0$ for every $x$, which is exactly an odd function.`],
      [R`For $f(x)=x^2+1$, what is $f(3)-f(-3)$?`, R`It equals $0$.`, R`The function is even, so $f(-3)=f(3)$ and the difference is $0$.`],
      [R`Find $m$ so that $f(x)=x^3+mx^2$ is an odd function.`, R`We obtain $m=0$.`, R`An odd function needs $f(1)+f(-1)=2m=0$, and for $m=0$ we get $f(x)=x^3$, which is indeed odd.`],
      [R`Which of the following functions is an odd function?`, R`The function $y=x|x|$.`, R`For $f(x)=x|x|$ we have $f(-x)=-x|x|=-f(x)$. The function $x^3+1$ has $f(-x)=-x^3+1$, which differs from $-f(x)$; $x^2-|x|$ is even; and $\sqrt{x}$ has a domain that is not symmetric.`, [], [R`$y=x^3+1$`, R`$y=x|x|$`, R`$y=x^2-|x|$`, R`$y=\sqrt{x}$`]],
      [R`Consider four functions defined on $\mathbb R$: $f(x)=x^4-x^2$, $g(x)=x^3+x$, $h(x)=x^2+x$ and $k(x)=x^3+1$. Decide whether each statement is true or false.`, R`Statements c and d are true, statements a and b are false.`, R`We have $f(-x)=f(x)$, so $f$ is even. We have $g(-x)=-g(x)$, so $g$ is odd and not even. For $h$ we have $h(1)=2$ and $h(-1)=0$, which differs from both $h(1)$ and $-h(1)$, so $h$ is neither even nor odd. For $k$ we have $k(1)=2$ and $k(-1)=0$, which differs from $-k(1)=-2$, so $k$ is not odd because of the term $1$.`, [], [R`The function $k$ is odd.`, R`The function $g$ is even.`, R`The function $h$ is neither even nor odd.`, R`The function $f$ is even.`]],
    ],
  },
  "tinh-tien-do-thi": {
    s: R`The graph of $y=f(x)+a$ is obtained from the graph of $y=f(x)$ by translating it up by $a$ units. The graph of $y=f(x-b)$ is obtained by translating it to the right by $b$ units. Negative numbers give the opposite direction.`,
    w: R`A point $(x;\ y)$ lies on the new graph $y=f(x-b)$ when $(x-b;\ y)$ lies on the old graph, so every point moves right by $b$ units. Adding $a$ to $f$ raises every height by $a$.`,
    p: R`Getting the direction of a horizontal translation wrong: $f(x+1)$ shifts to the left, not to the right, because the sign inside the bracket is opposite to the direction of the shift.`,
    ex: [
      [R`The graph of $y=x^2$ is translated $2$ units right and $3$ units up. Write the new function and find its vertex.`, [
        [R`Translating $2$ units right replaces $x$ by $x-2$, and then up $3$ units adds $3$.`, R`Moving $2$ units right replaces $x$ by $x-2$, and moving $3$ units up adds $3$ to the function.`],
        [R`The new function is $y=(x-2)^2+3$, with vertex $(2;\ 3)$.`, R`The vertex $(0;\ 0)$ of $y=x^2$ moves with the translation to $(2;\ 3)$.`],
      ], R`The new function is $y=(x-2)^2+3$ with vertex $(2;\ 3)$.`],
      [R`The graph of $y=x^2$ is translated $1$ unit left and $2$ units down. Find the value of the new function at $x=0$.`, [
        [R`Moving $1$ unit left replaces $x$ by $x+1$, and moving $2$ units down subtracts $2$.`, R`The leftward direction corresponds to the plus sign in the bracket.`],
        [R`The new function is $y=(x+1)^2-2$, so at $x=0$ we get $y=1-2=-1$.`, R`Substitute $x=0$ into the new function.`],
      ], R`The value at $x=0$ is $-1$.`],
    ],
    dr: [
      [R`The graph of $y=|x|$ is translated $2$ units left and $1$ unit down. What is the smallest value of the new function?`, R`The smallest value is $-1$.`, R`The new function is $y=|x+2|-1$, smallest at $x=-2$ where it equals $0-1=-1$.`],
      [R`The graph of $y=x^2$ is translated $a$ units right and $5$ units up and passes through $(4;\ 6)$ with $a<4$. Find $a$.`, R`We obtain $a=3$.`, R`The new function is $y=(x-a)^2+5$, so $(4-a)^2+5=6$, that is $(4-a)^2=1$, and with $a<4$ we get $a=3$.`],
      [R`The graph of $y=x^2$ is translated $2$ units right and $b$ units up, and then passes through the point $(0;\ 7)$. Find $b$.`, R`We obtain $b=3$.`, R`The new function is $y=(x-2)^2+b$, and substituting $(0;\ 7)$ gives $4+b=7$, so $b=3$.`],
      [R`The graph of $y=x^2-4x$ is translated $1$ unit to the left and then $3$ units up. Find the vertex of the new graph.`, R`The new vertex is $(1;\ -1)$.`, R`The new function is $y=(x+1)^2-4(x+1)+3=x^2-2x$, with vertex $(1;\ -1)$. Equally, shifting the old vertex $(2;\ -4)$ left by $1$ and up by $3$ gives $(1;\ -1)$.`],
      [R`The graph of $y=x^2$ is translated $3$ units to the right and then $2$ units up, giving the graph $(G)$ of $y=(x-3)^2+2$. Decide whether each statement is true or false.`, R`Statements b and c are true, statements a and d are false.`, R`Translating $3$ units to the right changes $x$ into $x-3$, so the vertex $(0;\ 0)$ moves to $(3;\ 2)$ and not to $(-3;\ 2)$. At $x=1$ we have $y=(1-3)^2+2=6$, not $4$. Since $(x-3)^2\ge0$, the minimum value of the function is $2$, reached at $x=3$.`, [], [R`The graph $(G)$ passes through the point $(1;\ 4)$.`, R`The vertex of $(G)$ is the point $(3;\ 2)$.`, R`The minimum value of the function $y=(x-3)^2+2$ equals $2$.`, R`The vertex of $(G)$ is the point $(-3;\ 2)$.`]],
    ],
  },
  "don-dieu-bac-hai": {
    s: R`The function $y=ax^2+bx+c$ has its vertex at $x=-\frac{b}{2a}$. When $a>0$ the function is decreasing on the interval to the left of the vertex and increasing on the interval to the right, while for $a<0$ it is the other way round.`,
    w: R`A parabola is symmetric about the line through its vertex, so the direction of variation changes at the x-coordinate of the vertex. With $a>0$ the vertex is the lowest point, so on both sides the values increase as we move away from it.`,
    p: R`Getting the sign of the x-coordinate $-\frac{b}{2a}$ of the vertex wrong, or forgetting to check the sign of $a$ before saying increasing or decreasing.`,
    ex: [
      [R`Study the variation of $y=x^2-4x+1$.`, [
        [R`The x-coordinate of the vertex is $-\frac{-4}{2\cdot1}=2$.`, R`Substitute $a=1$ and $b=-4$ into $-\frac{b}{2a}$.`],
        [R`Since $a=1>0$, the function is decreasing on $(-\infty;\ 2)$ and increasing on $(2;\ +\infty)$.`, R`The parabola opens upwards, so the values fall and then rise around the vertex.`],
      ], R`Decreasing on $(-\infty;\ 2)$ and increasing on $(2;\ +\infty)$.`],
      [R`Study the variation of $y=-2x^2+8x$.`, [
        [R`The x-coordinate of the vertex is $-\frac{8}{2\cdot(-2)}=2$.`, R`Substitute $a=-2$ and $b=8$ into the formula.`],
        [R`Since $a=-2<0$, the function is increasing on $(-\infty;\ 2)$ and decreasing on $(2;\ +\infty)$.`, R`The parabola opens downwards, so the values rise and then fall around the vertex.`],
      ], R`Increasing on $(-\infty;\ 2)$ and decreasing on $(2;\ +\infty)$.`],
    ],
    dr: [
      [R`The function $y=x^2+6x$ is decreasing on the interval $(-\infty;\ a)$. Find the largest $a$.`, R`The largest value is $a=-3$.`, R`The parabola opens upwards, so it is decreasing to the left of the vertex, and the vertex has x-coordinate $-\frac{6}{2\cdot1}=-3$.`],
      [R`The function $y=-x^2+2x-5$ is increasing on the interval $(-\infty;\ a)$. Find the largest $a$.`, R`The largest value is $a=1$.`, R`The parabola opens downwards, so it is increasing to the left of the vertex, and the vertex has x-coordinate $-\frac{2}{2\cdot(-1)}=1$.`],
      [R`Find $m$ so that $y=x^2-mx+1$ is decreasing on $(-\infty;\ 3)$ and increasing on $(3;\ +\infty)$.`, R`We obtain $m=6$.`, R`The vertex is at $x=\frac{m}{2}$ and must equal $3$, so $m=6$.`],
      [R`Find the largest value of $m$ for which $y=x^2-2(m-1)x+3$ is increasing on the interval $(2;\ +\infty)$.`, R`The largest value is $m=3$.`, R`The parabola opens upward and increases to the right of the vertex $x=m-1$. We need $(2;\ +\infty)$ to lie to the right of the vertex, that is $m-1\le2$ or $m\le3$.`],
      [R`Consider the function $y=-x^2+4x-1$. Decide whether each statement is true or false.`, R`Statements b and d are true, statements a and c are false.`, R`The coefficient is $a=-1<0$ and the vertex has $x=-\frac{4}{2\cdot(-1)}=2$, so the function increases on $(-\infty;\ 2)$ and decreases on $(2;\ +\infty)$. The maximum value is $y(2)=-4+8-1=3$. Since $y(3)=2$ is smaller than $y(2)=3$, the claim $y(3)>y(2)$ is false.`, [], [R`The value $y(3)$ is greater than the value $y(2)$.`, R`The function is increasing on the interval $(-\infty;\ 2)$.`, R`The function is increasing on the interval $(2;\ +\infty)$.`, R`The maximum value of the function equals $3$.`]],
    ],
  },
  "toa-do-vt": {
    s: R`The vector $\overrightarrow{AB}$ has coordinates $(x_B-x_A;\ y_B-y_A)$. For $\vec a=(x_1;\ y_1)$ and $\vec b=(x_2;\ y_2)$ we have $\vec a+\vec b=(x_1+x_2;\ y_1+y_2)$, $k\vec a=(kx_1;\ ky_1)$, and the length is $|\vec a|=\sqrt{x_1^2+y_1^2}$.`,
    w: R`A vector depends only on the difference of two points, so take the coordinates of the end point minus those of the start point. Addition and multiplication by a number are done on each coordinate separately.`,
    p: R`Confusing $\overrightarrow{AB}$ with $\overrightarrow{BA}$ and getting opposite coordinates, or adding the lengths of two vectors instead of adding coordinates when finding the length of a sum.`,
    ex: [
      [R`Let $A(1;\ 2)$ and $B(4;\ 6)$. Find the coordinates and the length of $\overrightarrow{AB}$.`, [
        [R`The coordinates are $\overrightarrow{AB}=(4-1;\ 6-2)=(3;\ 4)$.`, R`Take the coordinates of the end point minus those of the start point.`],
        [R`The length is $\sqrt{3^2+4^2}=5$.`, R`Use the length formula in coordinates.`],
      ], R`The vector $\overrightarrow{AB}=(3;\ 4)$ has length $5$.`],
      [R`Let $\vec a=(2;\ -1)$ and $\vec b=(1;\ 3)$. Find the coordinates of $2\vec a-\vec b$.`, [
        [R`We have $2\vec a=(4;\ -2)$.`, R`Multiply each coordinate by $2$.`],
        [R`Subtract $\vec b$: $(4-1;\ -2-3)=(3;\ -5)$.`, R`Subtract the corresponding coordinates.`],
      ], R`The vector $2\vec a-\vec b=(3;\ -5)$.`],
    ],
    dr: [
      [R`Let $A(1;\ 1)$ and $B(7;\ 9)$. Find the length $AB$.`, R`The length is $10$.`, R`The vector $\overrightarrow{AB}=(6;\ 8)$ has length $\sqrt{36+64}=10$.`],
      [R`Let $\vec a=(3;\ 1)$ and $\vec b=(-1;\ 2)$. What is the second coordinate of $\vec a+\vec b$?`, R`The second coordinate is $3$.`, R`Add the two second coordinates of the vectors: $1+2=3$.`],
      [R`Find the positive $m$ so that the vector $(m;\ 4)$ has length $5$.`, R`We obtain $m=3$.`, R`We need $\sqrt{m^2+16}=5$, that is $m^2=9$, and we take the positive value $m=3$.`],
      [R`Given $A(1;\ 1)$, $B(3;\ 4)$ and $C(7;\ 5)$, find the point $D$ such that $ABCD$ is a parallelogram.`, R`The point $D$ has coordinates $(5;\ 2)$.`, R`In the parallelogram $ABCD$ we have $\overrightarrow{AD}=\overrightarrow{BC}=(4;\ 1)$. Hence $D=A+(4;\ 1)=(5;\ 2)$.`],
      [R`Let $A(1;\ 2)$, $B(4;\ 6)$ and $C(-1;\ 5)$. Decide whether each statement is true or false.`, R`Statements a and c are true, statements b and d are false.`, R`We have $\overrightarrow{AB}=(3;\ 4)$ and $\overrightarrow{AC}=(-2;\ 3)$, so $\overrightarrow{AB}+\overrightarrow{AC}=(1;\ 7)$. The length $AB=\sqrt{9+16}=5$, not $7$, because $7$ is only the sum of the two coordinates. The vector $\overrightarrow{BC}=(-1-4;\ 5-6)=(-5;\ -1)$, while $(5;\ 1)$ is the coordinate pair of $\overrightarrow{CB}$.`, [], [R`The sum $\overrightarrow{AB}+\overrightarrow{AC}$ has coordinates $(1;\ 7)$.`, R`The length of the segment $AB$ equals $7$.`, R`The vector $\overrightarrow{AB}$ has coordinates $(3;\ 4)$.`, R`The vector $\overrightarrow{BC}$ has coordinates $(5;\ 1)$.`]],
    ],
  },
  "trung-diem-trong-tam": {
    s: R`The midpoint $M$ of $AB$ has coordinates $\left(\frac{x_A+x_B}{2};\ \frac{y_A+y_B}{2}\right)$. The centroid $G$ of triangle $ABC$ has coordinates $\left(\frac{x_A+x_B+x_C}{3};\ \frac{y_A+y_B+y_C}{3}\right)$.`,
    w: R`The midpoint splits a segment into two equal parts, so its coordinates are the mean of the end points. The centroid balances three points, so its coordinates are the mean of the three.`,
    p: R`Mixing up the order when finding the other end point from a midpoint: one must take $B=2M-A$, not $M-A$, and the divide-by-$2$ formula must not be used for a centroid.`,
    ex: [
      [R`Find the midpoint $M$ of $AB$ with $A(1;\ 2)$ and $B(5;\ 8)$.`, [
        [R`The x-coordinate is $\frac{1+5}{2}=3$.`, R`Take the mean of the two x-coordinates.`],
        [R`The y-coordinate is $\frac{2+8}{2}=5$.`, R`Take the mean of the two y-coordinates.`],
      ], R`The midpoint is $M(3;\ 5)$.`],
      [R`Find the centroid $G$ of the triangle with $A(0;\ 0)$, $B(6;\ 0)$ and $C(0;\ 3)$.`, [
        [R`The x-coordinate is $\frac{0+6+0}{3}=2$.`, R`Take the mean of the three x-coordinates.`],
        [R`The y-coordinate is $\frac{0+0+3}{3}=1$.`, R`Take the mean of the three y-coordinates.`],
      ], R`The centroid is $G(2;\ 1)$.`],
    ],
    dr: [
      [R`Find the x-coordinate of the midpoint of the segment joining $A(-2;\ 4)$ and $B(4;\ 0)$.`, R`The x-coordinate is $1$.`, R`We have $\frac{-2+4}{2}=1$.`],
      [R`Find the x-coordinate of the centroid of the triangle with vertices $(1;\ 1)$, $(4;\ 2)$ and $(1;\ 6)$.`, R`The x-coordinate is $2$.`, R`We have $\frac{1+4+1}{3}=2$.`],
      [R`The point $M(2;\ 3)$ is the midpoint of $AB$ with $A(1;\ 1)$. Find the y-coordinate of $B$.`, R`The y-coordinate is $5$.`, R`From $\frac{1+y_B}{2}=3$ we get $y_B=2\cdot3-1=5$.`],
      [R`Triangle $ABC$ has $A(1;\ 4)$, $B(5;\ -2)$ and centroid $G(2;\ 1)$. Find the vertex $C$.`, R`The vertex $C$ has coordinates $(0;\ 1)$.`, R`From $x_G=\frac{x_A+x_B+x_C}{3}$ we get $x_C=3\cdot2-1-5=0$. Similarly $y_C=3\cdot1-4-(-2)=1$.`],
      [R`Let triangle $ABC$ have $A(2;\ 3)$, $B(6;\ -1)$ and $C(1;\ 7)$. Decide whether each statement is true or false.`, R`Statements a and b are true, statements c and d are false.`, R`The midpoint of $AB$ is $\left(\frac{2+6}{2};\ \frac{3-1}{2}\right)=(4;\ 1)$; the result $(8;\ 2)$ comes from forgetting to divide by $2$. The centroid has abscissa $\frac{2+6+1}{3}=3$ and ordinate $\frac{3-1+7}{3}=3$, so $G(3;\ 3)$. The abscissa $\frac92$ comes from dividing the sum by $2$ instead of $3$.`, [], [R`The centroid $G$ of triangle $ABC$ has coordinates $(3;\ 3)$.`, R`The midpoint $M$ of $AB$ has coordinates $(4;\ 1)$.`, R`The centroid $G$ of triangle $ABC$ has abscissa $\frac92$.`, R`The midpoint $M$ of $AB$ has coordinates $(8;\ 2)$.`]],
    ],
  },
  "goc-hai-vt": {
    s: R`The dot product of $\vec a=(x_1;\ y_1)$ and $\vec b=(x_2;\ y_2)$ is $\vec a\cdot\vec b=x_1x_2+y_1y_2$. The angle $\varphi$ between two vectors different from $\vec0$ satisfies $\cos\varphi=\frac{\vec a\cdot\vec b}{|\vec a|\,|\vec b|}$.`,
    w: R`The dot product measures how much two vectors point the same way: it equals the product of the lengths times $\cos\varphi$. Knowing the dot product and the lengths gives the angle, and a dot product of $0$ means a right angle.`,
    p: R`Forgetting to divide by the product of the two lengths when computing $\cos\varphi$, or forgetting the square root when computing a length.`,
    ex: [
      [R`Find the angle between $\vec a=(1;\ 0)$ and $\vec b=(1;\ 1)$.`, [
        [R`The dot product is $1\cdot1+0\cdot1=1$, and the lengths are $|\vec a|=1$ and $|\vec b|=\sqrt2$.`, R`Compute the numerator and denominator of the formula for $\cos\varphi$.`],
        [R`Hence $\cos\varphi=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}$, so $\varphi=45^\circ$.`, R`This is a familiar trigonometric value of the angle $45^\circ$.`],
      ], R`The angle between the vectors is $45^\circ$.`],
      [R`Show that $\vec a=(1;\ 2)$ and $\vec b=(2;\ -1)$ are perpendicular.`, [
        [R`The dot product is $1\cdot2+2\cdot(-1)=0$.`, R`Two vectors are perpendicular when their dot product is $0$.`],
        [R`The product is $0$, so $\cos\varphi=0$ and $\varphi=90^\circ$.`, R`If the numerator is $0$, the whole fraction is $0$.`],
      ], R`The two vectors are perpendicular.`],
    ],
    dr: [
      [R`Compute the dot product of $(3;\ 4)$ and $(1;\ 2)$.`, R`The dot product is $11$.`, R`We have $3\cdot1+4\cdot2=11$.`],
      [R`Compute $\cos\varphi$ for the vectors $(1;\ 0)$ and $(0;\ 1)$.`, R`It equals $0$.`, R`The dot product is $0$, so $\cos\varphi=0$.`],
      [R`What angle in degrees do the vectors $(2;\ -3)$ and $(3;\ 2)$ make?`, R`The angle is $90$ degrees.`, R`The dot product is $6-6=0$, so $\cos\varphi=0$, that is $\varphi=90^\circ$.`],
      [R`Find $m>0$ such that the angle between $\vec a=(1;\ m)$ and $\vec b=(1;\ 0)$ equals $60^\circ$.`, R`The value is $m=\sqrt{3}$.`, R`We have $\cos60^\circ=\frac{1}{\sqrt{1+m^2}}=\frac12$, so $1+m^2=4$ and $m^2=3$. Since $m>0$, $m=\sqrt3$.`],
      [R`Let $\vec a=(1;\ 1)$ and $\vec b=(-1;\ 0)$. Decide whether each statement is true or false.`, R`Statements a and d are true, statements b and c are false.`, R`The dot product is $\vec a\cdot\vec b=1\cdot(-1)+1\cdot0=-1$, which is not $0$, so the vectors are not perpendicular. We have $\cos\varphi=\frac{-1}{\sqrt2\cdot1}=-\frac{\sqrt2}{2}$, so $\varphi=135^\circ$. The angle $45^\circ$ is the wrong result from ignoring the negative sign of the cosine.`, [], [R`The dot product $\vec a\cdot\vec b$ equals $-1$.`, R`The vectors $\vec a$ and $\vec b$ are perpendicular.`, R`The angle between the two vectors equals $45^\circ$.`, R`The angle between the two vectors equals $135^\circ$.`]],
    ],
  },
  "dk-song-song-vuong": {
    s: R`Two vectors $\vec a=(x_1;\ y_1)$ and $\vec b=(x_2;\ y_2)$ are parallel when $x_1y_2-x_2y_1=0$, and perpendicular when $x_1x_2+y_1y_2=0$. Three points $A$, $B$, $C$ are collinear when $\overrightarrow{AB}$ and $\overrightarrow{AC}$ are parallel.`,
    w: R`Two vectors are parallel when their coordinates are proportional, that is when the determinant $x_1y_2-x_2y_1$ is $0$. They are perpendicular when the dot product is $0$, so the two conditions use two different expressions.`,
    p: R`Confusing the parallel condition with the perpendicular one, because both lead to an expression equal to $0$ but the expressions are different.`,
    ex: [
      [R`Are the vectors $\vec a=(2;\ 3)$ and $\vec b=(4;\ 6)$ parallel?`, [
        [R`Compute $x_1y_2-x_2y_1=2\cdot6-4\cdot3$.`, R`Substitute the coordinates into the parallel condition.`],
        [R`The result is $0$, so the vectors are parallel.`, R`Indeed $\vec b=2\vec a$.`],
      ], R`The vectors are parallel.`],
      [R`Find $m$ so that $\vec a=(1;\ m)$ is perpendicular to $\vec b=(2;\ 4)$.`, [
        [R`We need $1\cdot2+m\cdot4=0$.`, R`Two vectors are perpendicular when their dot product is $0$.`],
        [R`Solving gives $4m=-2$, so $m=-\frac{1}{2}$.`, R`Divide both sides of $4m=-2$ by $4$.`],
      ], R`We obtain $m=-\frac{1}{2}$.`],
    ],
    dr: [
      [R`Find $m$ so that $(1;\ 2)$ is parallel to $(3;\ m)$.`, R`We obtain $m=6$.`, R`We need $1\cdot m-3\cdot2=0$, so $m=6$.`],
      [R`Find $m$ so that $(m;\ 3)$ is perpendicular to $(2;\ -1)$.`, R`We obtain $m=\frac{3}{2}$.`, R`We need $2m-3=0$, so $m=\frac{3}{2}$.`],
      [R`The three points $A(0;\ 0)$, $B(1;\ 2)$ and $C(3;\ m)$ are collinear. Find $m$.`, R`We obtain $m=6$.`, R`The vectors $(1;\ 2)$ and $(3;\ m)$ are parallel, so $1\cdot m-3\cdot2=0$ and $m=6$.`],
      [R`Given $A(1;\ 1)$, $B(3;\ 2)$ and $C(2;\ m)$, find $m$ so that triangle $ABC$ has a right angle at $A$.`, R`The value is $m=-1$.`, R`We have $\overrightarrow{AB}=(2;\ 1)$ and $\overrightarrow{AC}=(1;\ m-1)$. The right angle at $A$ requires $2\cdot1+1\cdot(m-1)=0$, that is $m=-1$.`],
      [R`Let $\vec a=(2;\ 3)$ and $\vec b=(4;\ m)$ with $m$ a real number. Decide whether each statement is true or false.`, R`Statements b and c are true, statements a and d are false.`, R`The vectors are parallel when $2m-3\cdot4=0$, that is $m=6$. They are perpendicular when $2\cdot4+3m=0$, that is $m=-\frac83$ and not $\frac83$. For $m=6$ the dot product is $8+18=26\ne0$, so the vectors are not perpendicular: being parallel and being perpendicular are different conditions.`, [], [R`For $m=6$ the vectors are perpendicular.`, R`The vectors are perpendicular when $m=-\frac83$.`, R`The vectors are parallel when $m=6$.`, R`The vectors are perpendicular when $m=\frac83$.`]],
    ],
  },
};

export const g11Extra2En: Record<string, LessonEn> = {
  "pt-asin-bcos": {
    s: R`The equation $a\sin x+b\cos x=c$ has solutions if and only if $c^2\le a^2+b^2$. Then divide both sides by $\sqrt{a^2+b^2}$ to reduce it to the form $\sin(x+\alpha)=\frac{c}{\sqrt{a^2+b^2}}$.`,
    w: R`Expanding $\sin(x+\alpha)=\sin x\cos\alpha+\cos x\sin\alpha$ shows that $a\sin x+b\cos x=\sqrt{a^2+b^2}\sin(x+\alpha)$. The largest value of the left side is $\sqrt{a^2+b^2}$, so $c$ cannot exceed that number.`,
    p: R`Forgetting to check the condition $c^2\le a^2+b^2$ and solving anyway. When $c^2>a^2+b^2$ the equation has no solution even though the manipulation can still be carried out.`,
    ex: [
      [R`Solve $\sqrt3\sin x+\cos x=2$.`, [
        [R`We have $a^2+b^2=3+1=4$ and $c^2=4$, so the equation has solutions.`, R`The condition for solutions is $c^2\le a^2+b^2$, and here equality holds.`],
        [R`Divide both sides by $2$: $\frac{\sqrt3}{2}\sin x+\frac12\cos x=1$, that is $\sin\left(x+\frac{\pi}{6}\right)=1$.`, R`Since $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$ and $\sin\frac{\pi}{6}=\frac12$, the left side is $\sin\left(x+\frac{\pi}{6}\right)$.`],
        [R`Hence $x+\frac{\pi}{6}=\frac{\pi}{2}+k2\pi$ and $x=\frac{\pi}{3}+k2\pi$.`, R`Solve the equation $\sin t=1$.`],
      ], R`The solutions are $x=\frac{\pi}{3}+k2\pi$ with $k$ an integer.`],
      [R`Does the equation $\sin x+\cos x=3$ have a solution?`, [
        [R`We have $a^2+b^2=1+1=2$ and $c^2=9$.`, R`Compute the two sides of the condition for solutions.`],
        [R`Since $9>2$, the equation has no solution.`, R`The largest value of $\sin x+\cos x$ is only $\sqrt2$.`],
      ], R`The equation has no solution.`],
    ],
    dr: [
      [R`How many integers $c$ make the equation $3\sin x+4\cos x=c$ have a solution?`, R`There are $11$ integers.`, R`We need $c^2\le9+16=25$, that is $-5\le c\le5$, which gives $11$ integers.`],
      [R`What is the largest positive integer $c$ for which $\sin x+\sqrt3\cos x=c$ has a solution?`, R`It is $2$.`, R`We need $c^2\le1+3=4$, that is $c\le2$; the value $c=2$ still has a solution because equality can occur.`],
      [R`Solve $\sin x+\cos x=\sqrt2$ on $[0;\ 2\pi)$. How many degrees is that solution?`, R`It is $45$ degrees, that is $x=\frac{\pi}{4}$.`, R`We have $\sqrt2\sin\left(x+\frac{\pi}{4}\right)=\sqrt2$, so $x+\frac{\pi}{4}=\frac{\pi}{2}$ and $x=\frac{\pi}{4}$.`],
      [R`Find the smallest positive value of $m$ for which the equation $m\sin x-\cos x=2$ has a solution.`, R`The required value is $m=\sqrt3$.`, R`The condition for a solution is $m^2+1\ge2^2=4$, that is $m^2\ge3$; for $m>0$ the smallest value is $\sqrt3$.`, [], [R`$\sqrt3$`, R`$3$`, R`$\sqrt5$`]],
      [R`A student looks at $2\sin x+2\cos x=3$ and writes: the condition for a solution is $c\le a+b$, that is $3\le4$, so the equation has a solution. Which conclusion is correct?`, R`The equation has no solution.`, R`The condition for a solution is $c^2\le a^2+b^2$, not $c\le a+b$. Here $c^2=9>2^2+2^2=8$, so there is no solution, because $2\sin x+2\cos x$ never exceeds $2\sqrt2$.`, [], [R`No solution, because $9>8$`, R`There is a solution, because $3<2+2=4$`, R`Cannot be decided.`]]
    ],
  },
  "pt-bac-hai-lg": {
    s: R`An equation of the form $at^2+bt+c=0$ with $t=\sin x$ or $t=\cos x$ is solved by substituting $t$, solving the quadratic, and keeping only the roots with $-1\le t\le1$.`,
    w: R`Every value of $\sin x$ and $\cos x$ lies in $[-1;\ 1]$, so only a root $t$ in this interval corresponds to some value of $x$.`,
    p: R`Keeping a root $t$ outside $[-1;\ 1]$ and then solving $\sin x=t$, or forgetting to solve the basic trigonometric equation after finding $t$.`,
    ex: [
      [R`Solve $2\sin^2x-\sin x-1=0$.`, [
        [R`Let $t=\sin x$ with $|t|\le1$, giving $2t^2-t-1=0$.`, R`Reduce to a quadratic equation in $t$.`],
        [R`The equation has roots $t=1$ and $t=-\frac12$, both in $[-1;\ 1]$.`, R`Factor $2t^2-t-1=(t-1)(2t+1)$.`],
        [R`For $t=1$ we get $x=\frac{\pi}{2}+k2\pi$; for $t=-\frac12$ we get $x=-\frac{\pi}{6}+k2\pi$ or $x=\frac{7\pi}{6}+k2\pi$.`, R`Solve each basic trigonometric equation.`],
      ], R`There are three families of solutions as above.`],
      [R`Solve $2\cos^2x+3\cos x-2=0$.`, [
        [R`Let $t=\cos x$, giving $2t^2+3t-2=0$ with roots $t=\frac12$ and $t=-2$.`, R`Factor $2t^2+3t-2=(2t-1)(t+2)$.`],
        [R`The root $t=-2$ is less than $-1$ so it is rejected, and $\cos x=\frac12$ gives $x=\pm\frac{\pi}{3}+k2\pi$.`, R`The value of $\cos x$ is never less than $-1$.`],
      ], R`The solutions are $x=\pm\frac{\pi}{3}+k2\pi$.`],
    ],
    dr: [
      [R`Solve $t^2-3t+2=0$ with $t=\sin x$. Which root of $t$ can be used?`, R`Only $t=1$, because $t=2$ is greater than $1$.`, R`The equation has roots $t=1$ and $t=2$, but $|\sin x|\le1$.`],
      [R`Solve $2t^2-t=0$. What is the larger root?`, R`The larger root is $\frac12$.`, R`Factor $t(2t-1)=0$, so $t=0$ or $t=\frac12$.`],
      [R`What is the larger root of $t^2+t-6=0$, and can it be used for $t=\cos x$?`, R`It equals $2$, which is greater than $1$, so it cannot be used.`, R`The equation has two roots $2$ and $-3$, both outside $[-1;\ 1]$, so the trigonometric equation has no solution.`],
      [R`The equation $2\cos^2x-3\cos x+m=0$ has the solution $x=0$. Find $m$ and the other value of $\cos x$ that satisfies the equation.`, R`We get $m=1$ and the other value is $\cos x=\frac12$.`, R`Substituting $x=0$ gives $\cos x=1$, so $2-3+m=0$ and $m=1$; the equation $2t^2-3t+1=0$ has the two roots $t=1$ and $t=\frac12$.`, []],
      [R`A student solves $\cos^2x-\cos x-2=0$ as follows. Step 1: put $t=\cos x$ to get $t^2-t-2=0$. Step 2: $t=-1$ or $t=2$. Step 3: both values can be used because they solve the quadratic equation. Which step is wrong?`, R`Step 3 is wrong.`, R`Since $-1\le\cos x\le1$, the value $t=2$ must be rejected, leaving only $\cos x=-1$, which gives $x=\pi+k\cdot 2\pi$. Steps 1 and 2 are correct because $t^2-t-2=(t+1)(t-2)$.`, [], [R`Step 1.`, R`Step 2.`, R`Step 3.`]]
    ],
  },
  "nghiem-trong-khoang": {
    s: R`The general solution of $\sin x=\sin\alpha$ is $x=\alpha+k2\pi$ or $x=\pi-\alpha+k2\pi$, and that of $\cos x=\cos\alpha$ is $x=\pm\alpha+k2\pi$. To pick the solutions in an interval, try integer values of $k$ and keep the solutions that lie in the interval.`,
    w: R`Each time $k$ increases by $1$ the solution grows by one period, so only a few values of $k$ put a solution in the interval. Try neighbouring values of $k$ and stop when the solution leaves the interval.`,
    p: R`Taking one family of solutions and dropping the second, or including a solution at an end point when the interval is open.`,
    ex: [
      [R`Find the solutions of $\sin x=\frac12$ in $[0;\ 2\pi]$.`, [
        [R`We have $\sin\frac{\pi}{6}=\frac12$, so $x=\frac{\pi}{6}+k2\pi$ or $x=\frac{5\pi}{6}+k2\pi$.`, R`Use the two families of solutions of $\sin x=\sin\alpha$ with $\alpha=\frac{\pi}{6}$.`],
        [R`For $k=0$ both solutions lie in $[0;\ 2\pi]$, while other values of $k$ push the solutions outside the interval.`, R`Each increase of $k$ adds $2\pi$, which goes beyond $2\pi$.`],
      ], R`There are two solutions, $\frac{\pi}{6}$ and $\frac{5\pi}{6}$.`],
      [R`Find the solutions of $\cos x=-\frac12$ in $[0;\ 2\pi]$.`, [
        [R`We have $\cos\frac{2\pi}{3}=-\frac12$, so $x=\pm\frac{2\pi}{3}+k2\pi$.`, R`Use the family of solutions of $\cos x=\cos\alpha$ with $\alpha=\frac{2\pi}{3}$.`],
        [R`Choose $x=\frac{2\pi}{3}$ with the plus sign and $k=0$, and $x=-\frac{2\pi}{3}+2\pi=\frac{4\pi}{3}$ with $k=1$.`, R`A negative solution needs $2\pi$ added to enter the interval.`],
      ], R`There are two solutions, $\frac{2\pi}{3}$ and $\frac{4\pi}{3}$.`],
    ],
    dr: [
      [R`How many degrees is the solution of $\tan x=1$ in $[0;\ \pi)$?`, R`It is $45$ degrees, that is $x=\frac{\pi}{4}$.`, R`We have $\tan\frac{\pi}{4}=1$ and the tangent has period $\pi$, so there is only one solution in $[0;\ \pi)$.`],
      [R`How many degrees is the solution of $\sin x=1$ in $[0;\ 2\pi]$?`, R`It is $90$ degrees, that is $x=\frac{\pi}{2}$.`, R`The two families of solutions coincide, and there is only one solution in the interval.`],
      [R`Find the sum of the two solutions of $\sin x=-\frac12$ in $[0;\ 2\pi]$ in degrees.`, R`The sum is $540$ degrees, that is $3\pi$.`, R`The two solutions are $\frac{7\pi}{6}$ and $\frac{11\pi}{6}$, whose sum is $3\pi$, that is $540^\circ$.`],
      [R`Find the sum of the solutions of $\sin\left(x-\frac{\pi}{3}\right)=\frac12$ in $[0;\ 2\pi]$.`, R`The sum of the solutions is $\frac{5\pi}{3}$.`, R`Put $u=x-\frac{\pi}{3}$, so $u\in\left[-\frac{\pi}{3};\ \frac{5\pi}{3}\right]$ and $\sin u=\frac12$ gives $u=\frac{\pi}{6}$ or $u=\frac{5\pi}{6}$, that is $x=\frac{\pi}{2}$ or $x=\frac{7\pi}{6}$.`, []],
      [R`A student solves $\cos x=-\frac{\sqrt2}{2}$ on the interval $[0,\ \pi]$: the general solution is $x=\pm\frac{3\pi}{4}+k\cdot 2\pi$, taking $k=0$ gives two solutions $\frac{3\pi}{4}$ and $-\frac{3\pi}{4}$, so the sum of the solutions is $0$. What is the correct sum of the solutions in the interval?`, R`The sum is $\frac{3\pi}{4}$.`, R`The solution $-\frac{3\pi}{4}$ is not in $[0,\ \pi]$, and every $k\ne0$ moves the solutions outside the interval, so only $\frac{3\pi}{4}$ remains.`, [], [R`$\frac{3\pi}{4}$`, R`$0$`, R`$\frac{3\pi}{2}$`]]
    ],
  },
  "gtln-lg": {
    s: R`The expression $a\sin x+b\cos x$ takes every value in the interval $[-\sqrt{a^2+b^2};\ \sqrt{a^2+b^2}]$. So the maximum and minimum of $y=a\sin x+b\cos x+d$ are $d\pm\sqrt{a^2+b^2}$.`,
    w: R`The expression $a\sin x+b\cos x$ is a dot product of two vectors, and by the Cauchy–Schwarz inequality its absolute value does not exceed the product of the lengths. Equality is reached at some value of $x$.`,
    p: R`Thinking the maximum is $|a|+|b|$, although $\sin x$ and $\cos x$ do not reach their maxima at the same time.`,
    ex: [
      [R`Find the maximum and minimum of $y=3\sin x+4\cos x$.`, [
        [R`We have $\sqrt{a^2+b^2}=\sqrt{9+16}=5$.`, R`Substitute $a=3$ and $b=4$ into the formula.`],
        [R`So $y$ takes every value in $[-5;\ 5]$.`, R`The ends of the interval are $\pm\sqrt{a^2+b^2}$.`],
      ], R`The maximum is $5$ and the minimum is $-5$.`],
      [R`Find the maximum of $y=\sin x+\cos x+2$.`, [
        [R`We have $\sqrt{1^2+1^2}=\sqrt2$.`, R`Substitute $a=1$ and $b=1$ into the formula.`],
        [R`The maximum is $2+\sqrt2$.`, R`Add the constant $2$ to the maximum of the trigonometric part.`],
      ], R`The maximum is $2+\sqrt2$.`],
    ],
    dr: [
      [R`Find the maximum of $y=5\sin x+12\cos x$.`, R`The maximum is $13$.`, R`We have $\sqrt{25+144}=13$.`],
      [R`Find the minimum of $y=\sqrt3\sin x-\cos x$.`, R`The minimum is $-2$.`, R`We have $\sqrt{3+1}=2$, so the minimum is $-2$.`],
      [R`Find the minimum of $y=\sin x-\cos x+3$.`, R`The minimum is $3-\sqrt2$.`, R`The trigonometric part has minimum $-\sqrt2$, which we add to $3$.`],
      [R`What is the minimum value of $y=\cos^2x+\cos x+1$?`, R`The minimum value is $\frac34$.`, R`Put $t=\cos x\in[-1;\ 1]$; then $y=t^2+t+1$ is smallest at the vertex $t=-\frac12$, which lies in the interval, giving $\frac14-\frac12+1=\frac34$; the endpoints give only $1$ and $3$.`, [], [R`$\frac34$`, R`$1$`, R`$\frac14$`]],
      [R`A student finds the minimum of $y=3\sin x+4\cos x-1$ like this: $3\sin x+4\cos x\ge-(3+4)=-7$, so the minimum is $-7-1=-8$. What is the correct value?`, R`The minimum is $-6$.`, R`The minimum of $3\sin x+4\cos x$ is $-\sqrt{3^2+4^2}=-5$, not $-(3+4)$, because $\sin x$ and $\cos x$ cannot both equal $-1$. So the minimum of $y$ is $-5-1=-6$.`, [], [R`$-8$`, R`$-5$`, R`$-6$`]]
    ],
  },
  "pt-mu-an-phu": {
    s: R`Equations of the form $a^{2x}+b\cdot a^x+c=0$ are solved by setting $t=a^x$ with $t>0$, solving the quadratic in $t$, discarding any non-positive root, and then returning to $x$.`,
    w: R`Writing $a^{2x}=(a^x)^2$ reduces the equation to a quadratic in $t=a^x$. A power with a positive base is always positive, so a root $t\le0$ corresponds to no value of $x$.`,
    p: R`Keeping a negative root $t$ and then solving $a^x=t$ meaninglessly, or stopping at $t$ and forgetting to find $x$.`,
    ex: [
      [R`Solve $4^x-3\cdot2^x+2=0$.`, [
        [R`Let $t=2^x>0$, giving $t^2-3t+2=0$.`, R`Because $4^x=(2^x)^2$ so the substitution $t=2^x$ is reasonable.`],
        [R`The equation has roots $t=1$ and $t=2$, both positive.`, R`Factor $t^2-3t+2=(t-1)(t-2)$.`],
        [R`For $t=1$ we get $x=0$; for $t=2$ we get $x=1$.`, R`Solve $2^x=1$ and $2^x=2$.`],
      ], R`The equation has two solutions $x=0$ and $x=1$.`],
      [R`Solve $4^x+2^x-6=0$.`, [
        [R`Let $t=2^x>0$, giving $t^2+t-6=0$ with roots $t=2$ and $t=-3$.`, R`Factor $t^2+t-6=(t-2)(t+3)$.`],
        [R`The root $t=-3$ is rejected because $2^x>0$, and $2^x=2$ gives $x=1$.`, R`A power with a positive base is always positive.`],
      ], R`The equation has one solution $x=1$.`],
    ],
    dr: [
      [R`Solve $4^x-5\cdot2^x+4=0$. What is the larger solution for $x$?`, R`The larger solution is $2$.`, R`Setting $t=2^x$ gives $t^2-5t+4=0$, so $t=1$ or $t=4$; the larger solution corresponds to $2^x=4$.`],
      [R`Solve $9^x-10\cdot3^x+9=0$. What is the larger solution for $x$?`, R`The larger solution is $2$.`, R`Setting $t=3^x$ gives $t=1$ or $t=9$; the larger solution corresponds to $3^x=9$.`],
      [R`The equation $4^x-3\cdot2^x+m=0$ has exactly one solution $x$ when $t=2^x$ is a positive double root. Find $m$ in this case.`, R`We obtain $m=\frac{9}{4}$.`, R`The equation $t^2-3t+m=0$ has a double root when $\Delta=9-4m=0$, and then $t=\frac{3}{2}>0$. Also when $m\le0$ the equation in $t$ has exactly one positive root, so the original equation also has exactly one solution.`],
      [R`Solve $2^{2x+1}-9\cdot2^x+4=0$. What is the sum of the solutions?`, R`The sum of the solutions is $1$.`, R`Put $t=2^x>0$ to get $2t^2-9t+4=0$, so $t=4$ or $t=\frac12$, that is $x=2$ or $x=-1$.`, []],
      [R`A student solves $4^x-3\cdot2^x-4=0$: put $t=2^x$ to get $t^2-3t-4=0$, so $t=4$ or $t=-1$, hence $x=2$ or $x=-1$. What are the correct solutions?`, R`The equation has the single solution $x=2$.`, R`Since $t=2^x>0$, the value $t=-1$ is rejected, leaving $2^x=4$ and $x=2$. No real $x$ gives $2^x=-1$.`, [], [R`$x=2$ or $x=-1$`, R`$x=4$`, R`$x=2$`]]
    ],
  },
  "bpt-log-dk": {
    s: R`When solving a logarithmic inequality, first require that the expression under each logarithm be positive. With a base greater than $1$ the inequality sign is kept when the logarithm is removed; with a base between $0$ and $1$ the sign reverses.`,
    w: R`A logarithm is defined only for positive numbers, so the condition comes before any manipulation. The logarithm is increasing when the base is greater than $1$, so removing it does not change the direction of the sign.`,
    p: R`Skipping the condition for the logarithm to be defined, or forgetting to reverse the inequality when the base lies between $0$ and $1$.`,
    ex: [
      [R`Solve $\log_2(x-1)<3$.`, [
        [R`The condition is $x-1>0$, that is $x>1$.`, R`The expression under the logarithm must be positive.`],
        [R`The base $2>1$, so $x-1<2^3=8$, that is $x<9$.`, R`Remove the logarithm and keep the direction of the sign.`],
      ], R`The solution set is $(1;\ 9)$.`],
      [R`Solve $\log_3(2x-4)\ge2$.`, [
        [R`The condition is $2x-4>0$, that is $x>2$.`, R`The expression under the logarithm must be positive.`],
        [R`The inequality gives $2x-4\ge3^2=9$, so $x\ge\frac{13}{2}$, which satisfies the condition $x>2$.`, R`The base $3>1$, so the direction of the sign is kept.`],
      ], R`The solution set is $\left[\frac{13}{2};\ +\infty\right)$.`],
    ],
    dr: [
      [R`The condition for $\log_5(x-7)$ is that $x$ be greater than which number?`, R`Greater than $7$.`, R`The expression under the logarithm must be positive, that is $x-7>0$.`],
      [R`Solve $\log_2x<4$. What is the upper bound of $x$?`, R`The upper bound is $16$.`, R`The base $2>1$, so $x<2^4=16$, and with the condition $x>0$ we get $0<x<16$.`],
      [R`Solve $\log_3(x-1)\ge1$. What is the lower bound of $x$?`, R`The lower bound is $4$.`, R`We need $x-1\ge3$, that is $x\ge4$, which satisfies the condition $x>1$.`],
      [R`Solve the inequality $\log_{\frac12}(x-1)>\log_{\frac12}(2x-4)$.`, R`The solution set is $x>3$.`, R`The condition is $x>2$; the base $\frac12$ is less than $1$, so the inequality reverses to $x-1<2x-4$, that is $x>3$, which meets the condition.`, [], [R`$x>3$`, R`$2<x<3$`, R`$x>2$`]],
      [R`A student solves $\log_2(x-1)<3$ like this: $x-1<8$, so $x<9$. What is the correct solution set?`, R`The solution set is $1<x<9$.`, R`We need the domain condition $x-1>0$, that is $x>1$. Together with $x-1<8$ this gives $1<x<9$; the student dropped the domain condition.`, [], [R`$1<x<9$`, R`$x<9$`, R`$1<x<8$`]]
    ],
  },
  "ung-dung-mu-log": {
    s: R`An amount $A$ deposited at compound interest rate $r$ per period becomes $A(1+r)^n$ after $n$ periods. To find the number of periods $n$ needed, solve the exponential inequality by taking logarithms of both sides and rounding up to an integer.`,
    w: R`Taking logarithms of both sides turns the exponential inequality into a linear inequality in $n$, and the logarithm is increasing so the direction is kept. The number of periods is an integer, so we must round up.`,
    p: R`Rounding down or to the nearest integer, so that the real amount has not yet reached the target at the period found.`,
    ex: [
      [R`A deposit of $100$ million VND earns $10\%$ per year at compound interest. After at least how many years does the amount double?`, [
        [R`We need $100\cdot1.1^n\ge200$, that is $1.1^n\ge2$.`, R`Divide both sides of the inequality by the initial amount $100$.`],
        [R`Taking logarithms: $n\ge\frac{\ln2}{\ln1.1}\approx7.27$.`, R`Dividing both sides by $\ln1.1>0$ keeps the direction of the sign.`],
        [R`The number of years is an integer, so $n=8$.`, R`Round up to meet the requirement.`],
      ], R`After at least $8$ years.`],
      [R`The population of a town grows $2\%$ per year. After at least how many years does the population double?`, [
        [R`We need $1.02^n\ge2$, so $n\ge\frac{\ln2}{\ln1.02}\approx35.0$.`, R`Take logarithms of both sides to bring the exponent $n$ down as a factor.`],
        [R`The value $35.0$ is slightly more than $35$, so $n=36$.`, R`We get $1.02^{35}\approx1.9999$, still less than $2$, while $1.02^{36}\approx2.04$ is already more than $2$.`],
      ], R`After at least $36$ years.`],
    ],
    dr: [
      [R`A deposit of $100$ million VND earns $10\%$ per year at compound interest. How many million VND are there after $3$ years?`, R`There are $133.1$ million VND.`, R`We have $100\cdot1.1^3=133.1$.`],
      [R`The interest rate is $8\%$ per year at compound interest. After at least how many years does the amount triple?`, R`After at least $15$ years.`, R`We need $n\ge\frac{\ln3}{\ln1.08}\approx14.27$, and rounding up gives $15$.`],
      [R`A radioactive substance halves in each period. What fraction of the original mass remains after $3$ periods?`, R`A fraction $\frac{1}{8}$ remains.`, R`Each period multiplies by $\frac12$, so after $3$ periods $\left(\frac12\right)^3=\frac18$ remains.`],
      [R`Deposit $200$ million dong at $6\%$ per year with compound interest. After at least how many years does the amount exceed $300$ million dong?`, R`After at least $7$ years.`, R`We need $1.06^n>1.5$, so $n>\frac{\ln1.5}{\ln1.06}\approx6.96$; the smallest integer is $7$.`, []],
      [R`Deposit $100$ million dong at $7\%$ per year with compound interest. A student solves $100\cdot1.07^n>200$ to get $n>10.24$, rounds down and concludes $10$ years are needed. What is the correct least number of years?`, R`At least $11$ years are needed.`, R`After $10$ years the amount is only $100\cdot1.07^{10}\approx196.7$ million dong, which does not exceed $200$ million. Since $n$ is an integer at least $10.24$, we must round up to $11$.`, [], [R`$10$`, R`$11$`, R`$15$`]]
    ],
  },
  "so-sanh-mu-log": {
    s: R`For a base $a>1$ the functions $a^x$ and $\log_ax$ are increasing; for $0<a<1$ they are decreasing. Use the definition $\log_ab=c\iff a^c=b$ to compute exact values, and use the direction of variation to compare.`,
    w: R`An exponential and a logarithm with the same base are inverse functions and vary in the same direction. Knowing the direction of variation, we compare two values by comparing their arguments.`,
    p: R`Forgetting that a base between $0$ and $1$ reverses the comparison, or confusing $\log_ab$ with $\log_ba$.`,
    ex: [
      [R`Compare $\log_23$ with $\frac32$.`, [
        [R`We have $\frac32=\log_22^{3/2}=\log_2\left(2\sqrt2\right)$.`, R`Write $\frac32$ as a logarithm to base $2$.`],
        [R`Since $3^2=9>8=\left(2\sqrt2\right)^2$ we have $3>2\sqrt2$, and the function $\log_2$ is increasing.`, R`Square the two positive numbers to compare them.`],
      ], R`Hence $\log_23>\frac32$.`],
      [R`Compare $\left(\frac12\right)^3$ and $\left(\frac12\right)^2$.`, [
        [R`The base $\frac12$ lies between $0$ and $1$, so the exponential is decreasing.`, R`A larger exponent gives a smaller value.`],
        [R`Since $3>2$ we have $\left(\frac12\right)^3<\left(\frac12\right)^2$, that is $\frac18<\frac14$.`, R`Check by computing the two powers directly.`],
      ], R`Hence $\left(\frac12\right)^3<\left(\frac12\right)^2$.`],
    ],
    dr: [
      [R`Which is larger: $\log_{1/2}3$ or $\log_{1/2}5$?`, R`The number $\log_{1/2}3$ is larger, because a base between $0$ and $1$ makes the function decreasing.`, R`The base $\frac12$ lies between $0$ and $1$, so $3<5$ gives $\log_{1/2}3>\log_{1/2}5$; indeed $\log_{1/2}3\approx-1.58$ and $\log_{1/2}5\approx-2.32$.`, [], ["$\\log_{1/2}3$", "$\\log_{1/2}5$"]],
      [R`Compute $\log_3\frac19$.`, R`It equals $-2$.`, R`By the definition of the logarithm, since $3^{-2}=\frac19$ the result is $-2$.`],
      [R`Compute $\log_{1/2}4$.`, R`It equals $-2$.`, R`By the definition of the logarithm, since $\left(\frac12\right)^{-2}=4$ the result is $-2$.`],
      [R`Among $a=2^{0.5}$, $b=\log_23$ and $c=\log_{\frac12}3$, which number is the largest?`, R`The largest is $b=\log_23$.`, R`We have $a=\sqrt2\approx1.41$, $b\approx1.58$ and $c=-\log_23<0$, so $b$ is the largest.`, [], [R`$2^{0.5}$`, R`$\log_23$`, R`$\log_{\frac12}3$`]],
      [R`A student compares $0.5^{0.3}$ and $0.5^{0.7}$ like this: since $0.3<0.7$, we get $0.5^{0.3}<0.5^{0.7}$. Which conclusion is correct?`, R`We have $0.5^{0.3}>0.5^{0.7}$.`, R`The base $0.5$ is between $0$ and $1$, so $y=0.5^x$ is decreasing: the smaller exponent gives the larger value. So $0.5^{0.3}>0.5^{0.7}$, roughly $0.81>0.62$.`, [], [R`$0.5^{0.3}<0.5^{0.7}$`, R`$0.5^{0.3}=0.5^{0.7}$`, R`$0.5^{0.3}>0.5^{0.7}$`]]
    ],
  },
};
