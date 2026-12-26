/** Bản tiếng Anh của lớp 12 chi tiết, phần tám: Oxyz tổng hợp (lop12extra8.ts). */
import type { LessonEn } from "./types.ts";

const R = String.raw;

export const g12Extra8En: Record<string, LessonEn> = {
  "mp-cuc-tri-oxyz": {
    s: R`Given a plane $(P)$ and two points $A$, $B$. If $A$, $B$ lie on the same side of $(P)$, then $MA+MB$ with $M\in(P)$ is smallest when $M$ is the intersection of $A'B$ with $(P)$, where $A'$ is the reflection of $A$ in $(P)$, and the minimum is $A'B$. If $A$, $B$ lie on opposite sides, then $M$ is the intersection of $AB$ with $(P)$ and the minimum is $AB$. The two points are on the same side when the two values substituted into the left side of the plane equation have the same sign.`,
    w: R`Reflection in a plane keeps the distance to every point of the plane, so one point is replaced by its mirror image to turn two points on the same side into two points on opposite sides, and then the triangle inequality applies.`,
    p: R`Taking the intersection of $AB$ with the plane when the points are on the same side, or forgetting to check the signs to decide whether the points are on the same side or on opposite sides.`,
    ex: [
      [R`Let $(P):\ z=0$, $A(1;\ 2;\ 3)$ and $B(3;\ 0;\ 1)$. Find $M\in(P)$ so that $MA+MB$ is smallest and compute that minimum.`, [
        [R`Both points have $z>0$ so they lie on the same side of $(P)$, and the reflection of $A$ is $A'(1;\ 2;\ -3)$.`, R`The points are on the same side, so we reflect one point to get two points on opposite sides.`],
        [R`The minimum is $A'B=\sqrt{4+4+16}=2\sqrt6$.`, R`For any $M$ on $(P)$ we have $MA'=MA$, and $MA'+MB\ge A'B$ by the triangle inequality.`],
        [R`The line $A'B$ is $(1+2t;\ 2-2t;\ -3+4t)$; $z=0$ gives $t=\frac34$ so $M=\left(\frac52;\ \frac12;\ 0\right)$.`, R`Equality holds when $M$ lies on the segment $A'B$, that is at its intersection with the plane.`],
      ], R`The minimum is $2\sqrt6$, attained at $M\left(\frac52;\ \frac12;\ 0\right)$.`],
      [R`Let $(P):\ x+y+z-3=0$, $A(2;\ 1;\ 1)$ and $B(1;\ 2;\ 3)$. Find the minimum of $MA+MB$ for $M\in(P)$.`, [
        [R`The left side equals $1$ at $A$ and $3$ at $B$, with the same sign, so the points lie on the same side of $(P)$.`, R`Two points are on the same side when these two values have the same sign.`],
        [R`The reflection of $A$ is $A'=A-\frac{2\cdot1}{3}(1;\ 1;\ 1)=\left(\frac43;\ \frac13;\ \frac13\right)$.`, R`Reflecting in a plane means going two more signed distances along the normal.`],
        [R`Then $A'B=\sqrt{\frac19+\frac{25}{9}+\frac{64}{9}}=\sqrt{10}$.`, R`Subtract the coordinates of $A'$ from those of $B$ and compute the length.`],
      ], R`The minimum of $MA+MB$ is $\sqrt{10}$.`],
    ],
    dr: [
      [R`Let $(P):\ z=0$, $A(0;\ 0;\ 1)$ and $B(0;\ 3;\ 3)$. Find the minimum of $MA+MB$ for $M\in(P)$.`, R`The minimum equals $5$.`, R`The points are on the same side, $A'(0;\ 0;\ -1)$ and $A'B=\sqrt{0+9+16}=5$.`],
      [R`The point $M$ of the line $d:\ x=t;\ y=0;\ z=2t$ is at distance $4$ from $(P):\ z=0$. Find the positive value of $t$.`, R`We obtain $t=2$.`, R`The distance is $\left|2t\right|=4$, so $t=2$ for the positive value.`],
      [R`Let $(P):\ z=0$, $A(0;\ 0;\ 1)$ and $B(0;\ 0;\ -1)$ on opposite sides of $(P)$. What is the minimum of $MA+MB$ and when is it attained?`, R`The minimum equals $2$, attained when $M$ is the intersection of $AB$ with $(P)$.`, R`The points are on opposite sides so $MA+MB\ge AB=2$, with equality when $M$ lies on the segment $AB$.`, [], [R`Equal to $2$, attained when $M$ is the intersection of $AB$ with $(P)$.`, R`Equal to $0$.`, R`Equal to $\sqrt2$.`]],
      [R`Let $(P):\ z=0$, $A(1;\ 2;\ 3)$ and $B(3;\ 0;\ 1)$, with $M\in(P)$. Decide whether each statement is true or false.`, R`Statements a, b and c are true, statement d is false.`, R`The points are on the same side, so the minimum is $A'B=\sqrt{4+4+16}=2\sqrt6$ and not $AB=2\sqrt3$.`, [], [R`The reflection of $A$ in $(P)$ is $A'(1;\ 2;\ -3)$.`, R`The points $A$ and $B$ lie on the same side of $(P)$.`, R`The minimum of $MA+MB$ equals $2\sqrt6$.`, R`The minimum of $MA+MB$ equals $AB$.`]],
      [R`Given $(P):\ z=0$, $A(0;\ 0;\ 2)$ and $B(0;\ 12;\ 3)$. A solution writes: "$MA+MB\ge AB=\sqrt{12^2+1^2}=\sqrt{145}$ so the minimum of $MA+MB$ for $M\in(P)$ is $\sqrt{145}$". Which comment is correct?`, R`Wrong, because the points are on the same side: the minimum is $A'B=13$.`, R`$A$ and $B$ are on the same side of $(P)$, so $M$ cannot lie on segment $AB$. Taking $A'(0;\ 0;\ -2)$, the reflection of $A$, we get $MA+MB=MA'+MB\ge A'B=\sqrt{12^2+5^2}=13$.`, [], ["Correct, because $AB$ is the shortest segment joining any two points.", "Wrong, because the minimum is $A'B=\\sqrt{12^2+3^2}=\\sqrt{153}$.", "Wrong, because the points are on the same side: the minimum is $A'B=13$."]],
    ],
  },
  "tong-hop-oxyz": {
    s: R`A multi-step Oxyz problem often combines: writing a plane from three points with the cross product, computing the volume of a tetrahedron $\frac{1}{6}\left|\left[\overrightarrow{OA},\overrightarrow{OB}\right]\cdot\overrightarrow{OC}\right|$, the area of a triangle $\frac12\left|\left[\overrightarrow{AB},\overrightarrow{AC}\right]\right|$ and the distance $h=\frac{3V}{S}$, and then building a perpendicular line to find a projection. Two ways to compute the same quantity check each other.`,
    w: R`Each quantity in the problem has at least two independent ways of being computed, so when they agree we can trust both; when they differ, some step is wrong and needs rechecking.`,
    p: R`Forgetting to divide by $6$ for the volume of a tetrahedron, or forgetting to halve the length of the cross product for the area of a triangle.`,
    ex: [
      [R`Let $A(1;\ 0;\ 0)$, $B(0;\ 2;\ 0)$, $C(0;\ 0;\ 3)$. Write the plane $(ABC)$, compute the volume of $OABC$, the area of triangle $ABC$ and the distance from $O$ to $(ABC)$.`, [
        [R`We have $\overrightarrow{AB}=(-1;\ 2;\ 0)$, $\overrightarrow{AC}=(-1;\ 0;\ 3)$ and $\left[\overrightarrow{AB},\overrightarrow{AC}\right]=(6;\ 3;\ 2)$, so $(ABC):\ 6x+3y+2z-6=0$.`, R`The normal is the cross product, and we substitute the point $A$ to find the constant.`],
        [R`The volume is $V=\frac{1\cdot2\cdot3}{6}=1$ and the area is $S=\frac12\sqrt{36+9+4}=\frac72$.`, R`The tetrahedron $OABC$ has a right angle at $O$, so its volume is one sixth of the product of three edges.`],
        [R`The distance is $h=\frac{3V}{S}=\frac{3}{\frac72}=\frac67$, which matches $\frac{6}{\sqrt{36+9+4}}=\frac67$.`, R`Two independent computations give the same result, so we can trust both.`],
      ], R`The plane is $6x+3y+2z-6=0$, the volume is $1$, the area is $\frac72$ and the distance is $\frac67$.`],
      [R`Find the projection $H$ of $O$ onto the plane $(ABC):\ 6x+3y+2z-6=0$ from the previous example.`, [
        [R`The line through $O$ perpendicular to $(ABC)$ is $x=6t,\ y=3t,\ z=2t$.`, R`Its direction vector is the normal $(6;\ 3;\ 2)$.`],
        [R`Substituting into the plane: $36t+9t+4t-6=0$, so $t=\frac{6}{49}$.`, R`The value of $t$ that makes the plane equation $0$ gives the intersection.`],
        [R`So $H=\left(\frac{36}{49};\ \frac{18}{49};\ \frac{12}{49}\right)$ and $OH=\frac{6}{49}\cdot7=\frac67$.`, R`The length $OH$ matches the distance computed in the previous example.`],
      ], R`The projection is $H\left(\frac{36}{49};\ \frac{18}{49};\ \frac{12}{49}\right)$.`],
    ],
    dr: [
      [R`Compute the volume of the tetrahedron $OABC$ with $A(2;\ 0;\ 0)$, $B(0;\ 3;\ 0)$, $C(0;\ 0;\ 4)$.`, R`The volume equals $4$.`, R`The tetrahedron has a right angle at $O$, so $V=\frac{2\cdot3\cdot4}{6}=4$.`],
      [R`Compute the distance from $O$ to the plane $6x+3y+2z-12=0$.`, R`The distance equals $\frac{12}{7}$.`, R`We have $\frac{|-12|}{\sqrt{36+9+4}}=\frac{12}{7}$.`],
      [R`The line through $O$ perpendicular to $6x+3y+2z-12=0$ has equations $x=6t,\ y=3t,\ z=2t$. Find $t$ for the projection of $O$.`, R`We obtain $t=\frac{12}{49}$.`, R`Substituting gives $49t-12=0$, so $t=\frac{12}{49}$.`],
      [R`Let $A(1;\ 0;\ 0)$, $B(0;\ 2;\ 0)$ and $C(0;\ 0;\ 3)$. Decide whether each statement is true or false.`, R`Statements a and d are true, statements b and c are false.`, R`The volume of $OABC$ equals $\frac{1\cdot2\cdot3}{6}=1$ and the area of $ABC$ equals $\frac72$, so the distance from $O$ is $\frac{3}{\frac72}=\frac67$.`, [], [R`The distance from $O$ to $(ABC)$ equals $\frac67$.`, R`The area of the triangle $ABC$ equals $7$.`, R`The volume of the tetrahedron $OABC$ equals $2$.`, R`The equation of the plane $(ABC)$ is $6x+3y+2z-6=0$.`]],
      [R`The tetrahedron $OABC$ has $A(4;\ 0;\ 0)$, $B(0;\ 2;\ 0)$, $C(0;\ 0;\ 1)$. A solution writes: "The base $OAB$ has area $4\cdot2=8$ so $V=\frac13\cdot8\cdot1=\frac83$". Which comment is correct?`, R`Wrong, because the base $OAB$ has area $4$, so $V=\frac43$.`, R`The right triangle $OAB$ has area $\frac12\cdot4\cdot2=4$, not $8$. Hence $V=\frac13\cdot4\cdot1=\frac43$, and $\frac83$ is twice the volume.`, [], ["Wrong, because the height is $OC=1$ but we must use $V=OC\\cdot S$.", "Wrong, because the base $OAB$ has area $4$, so $V=\\frac43$.", "Correct, because the base area is the product of the two legs."]],
    ],
  },
};
