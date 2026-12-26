/** Bản tiếng Anh của các bài bổ sung lớp 9 (lopNew09.ts). */
import type { LessonEn } from "./types.ts";

const R = String.raw;

export const gNew09En: Record<string, LessonEn> = {
  "truc-can-mau": {
    s: R`Rationalising a denominator means rewriting a fraction so that its denominator contains no root. For a denominator $\sqrt{b}$, multiply the numerator and denominator by $\sqrt{b}$. For a denominator $\sqrt{a}+\sqrt{b}$ or $\sqrt{a}-\sqrt{b}$, multiply the numerator and denominator by the conjugate of the denominator, because $(\sqrt{a}-\sqrt{b})(\sqrt{a}+\sqrt{b})=a-b$.`,
    w: R`Multiplying the numerator and denominator by the same number other than $0$ does not change the value of the fraction. Choosing the conjugate of the denominator makes the denominator a difference of two squares $a-b$, which has no root.`,
    p: R`Multiplying only the denominator and forgetting the numerator, or multiplying by $\sqrt{a}+\sqrt{b}$ when the denominator is also $\sqrt{a}+\sqrt{b}$. You must multiply by the expression with the opposite sign.`,
    ex: [
      [R`Rationalise the denominator of $\frac{6}{\sqrt{3}}$.`, [
        [R`Multiply the numerator and denominator by $\sqrt{3}$ to get $\frac{6\sqrt{3}}{\sqrt{3}\cdot\sqrt{3}}=\frac{6\sqrt{3}}{3}$.`, R`Multiplying the numerator and denominator by the same number other than $0$ keeps the value, and the denominator becomes $\sqrt{3}\cdot\sqrt{3}=3$.`],
        [R`Cancel $3$ to get $2\sqrt{3}$.`, R`The numerator $6\sqrt{3}$ and the denominator $3$ are both divisible by $3$.`],
      ], R`The result is $2\sqrt{3}$.`],
      [R`Rationalise the denominator of $\frac{4}{\sqrt{5}-1}$.`, [
        [R`The conjugate of $\sqrt{5}-1$ is $\sqrt{5}+1$. Multiply the numerator and denominator by $\sqrt{5}+1$.`, R`The product of a sum and the matching difference removes the root from the denominator.`],
        [R`The denominator becomes $(\sqrt{5}-1)(\sqrt{5}+1)=5-1=4$, so the fraction equals $\frac{4(\sqrt{5}+1)}{4}$.`, R`Apply the difference of two squares: $(\sqrt{5})^2-1^2=5-1$.`],
        [R`Cancel $4$ to get $\sqrt{5}+1$.`, R`The numerator and denominator have the common factor $4$.`],
      ], R`The result is $\sqrt{5}+1$.`],
    ],
    dr: [
      [R`Rationalise the denominator of $\frac{10}{\sqrt{5}}$.`, R`The result is $2\sqrt{5}$.`, R`Multiplying the numerator and denominator by $\sqrt{5}$ gives $\frac{10\sqrt{5}}{5}=2\sqrt{5}$.`],
      [R`Rationalise the denominator of $\frac{3}{\sqrt{7}-2}$.`, R`The result is $\sqrt{7}+2$.`, R`Multiply by $\sqrt{7}+2$; the denominator becomes $7-4=3$, and cancelling $3$ gives $\sqrt{7}+2$.`],
      [R`Rationalise the denominator of $\frac{1}{\sqrt{3}+\sqrt{2}}$.`, R`The result is $\sqrt{3}-\sqrt{2}$.`, R`Multiply by $\sqrt{3}-\sqrt{2}$; the denominator becomes $3-2=1$, so the result is $\sqrt{3}-\sqrt{2}$.`],
      [R`Ha rationalises $\frac{2}{\sqrt{3}+1}$ like this: $\frac{2}{\sqrt{3}+1}=\frac{2(\sqrt{3}+1)}{3-1}=\sqrt{3}+1$. Where is the mistake?`, R`You must multiply by the conjugate $\sqrt{3}-1$, and the correct result is $\sqrt{3}-1$.`, R`Multiplying by $\sqrt{3}+1$ makes the denominator $(\sqrt{3}+1)^2$, not $3-1$. Multiplying by $\sqrt{3}-1$ makes it $3-1=2$, so the result is $\sqrt{3}-1$.`, undefined, [
        R`There is no mistake, because multiplying the numerator and denominator by $\sqrt{3}+1$ is the right method.`,
        R`You must multiply by the conjugate $\sqrt{3}-1$, and the correct result is $\sqrt{3}-1$.`,
        R`You must multiply the numerator and denominator by $\sqrt{3}$, and the result is $\frac{2\sqrt{3}}{3+\sqrt{3}}$.`,
      ]],
    ],
  },
  "vi-tri-dt-dtron": {
    s: R`Given a circle $(O;R)$ and a line $a$, let $d$ be the distance from the centre $O$ to $a$. If $d<R$, the line $a$ meets the circle at two points. If $d=R$, the line $a$ is tangent to the circle, with exactly one common point. If $d>R$, the line $a$ and the circle do not meet.`,
    w: R`Every point of the circle is at distance exactly $R$ from the centre. The point of the line nearest the centre is at distance $d$, so the line has a common point with the circle when $d\le R$, and touches it at exactly one point when $d=R$.`,
    p: R`Taking the distance from the centre to any point of the line as $d$. The distance $d$ must be the length of the perpendicular from the centre to the line.`,
    ex: [
      [R`A circle $(O;5)$ and a line $a$ at distance $3$ from $O$. Decide their relative position and find the length of the chord that $a$ cuts off on the circle.`, [
        [R`Since $d=3<R=5$, the line $a$ meets the circle at two points $A$ and $B$.`, R`Compare the distance from the centre to the line with the radius.`],
        [R`Let $H$ be the foot of the perpendicular from $O$ to $a$. Then $OH=3$ and $H$ is the midpoint of $AB$, so $AH=\sqrt{5^2-3^2}=4$.`, R`Triangle $OAB$ is isosceles at $O$, so the altitude $OH$ is also the median, and triangle $OHA$ is right-angled at $H$, which allows Pythagoras.`],
        [R`So $AB=2\cdot 4=8$.`, R`The chord is twice $AH$ because $H$ is the midpoint.`],
      ], R`The line meets the circle at two points and the chord has length $8$.`],
      [R`The point $O$ is at distance $6$ from the line $a$. For which radii $R$ is the circle $(O;R)$ tangent to $a$, meeting $a$, or not meeting $a$?`, [
        [R`Tangent when $d=R$, that is $R=6$.`, R`A line is tangent when the distance from the centre equals the radius.`],
        [R`They meet when $R>d$, that is $R>6$.`, R`A radius larger than the distance makes the circle reach across the line.`],
        [R`They do not meet when $R<d$, that is $0<R<6$.`, R`A radius smaller than the distance keeps the circle entirely on one side of the line.`],
      ], R`Tangent when $R=6$, meeting when $R>6$, not meeting when $R<6$.`],
    ],
    dr: [
      [R`A circle $(O;7)$ and a line $a$ at distance $9$ from $O$. By how much must the radius increase at least for $a$ to become a tangent?`, R`It must increase by $2$.`, R`At first $d=9>R=7$, so the line $a$ and the circle do not meet. When the radius is $9$ the line is tangent, so the increase is $9-7=2$.`],
      [R`A line $a$ is at distance $5$ from the centre of the circle $(O;13)$. Find the length of the chord that $a$ cuts off on the circle.`, R`The chord has length $24$.`, R`Half the chord is $\sqrt{13^2-5^2}=12$, so the chord is $2\cdot 12=24$.`],
      [R`A line $a$ meets the circle $(O;10)$ at $A$ and $B$ with $AB=12$. Find the distance from $O$ to $a$.`, R`The distance is $8$.`, R`The foot of the perpendicular is the midpoint of $AB$, so half the chord is $6$. The distance is $\sqrt{10^2-6^2}=8$.`],
      [R`Given a circle $(O;5)$ and a line $a$ at distance $d$ from $O$. Decide whether each statement is true or false.`, R`Statement a is true, statement b is true, statement c is false, statement d is false.`, R`With $d=3<5$ the line meets the circle at two points, and with $d=5$ it is tangent. With $d=7>5$ there is no common point. If the line meets the circle then $d<5$, not $d>5$.`, undefined, [
        R`If $d=3$ then $a$ meets the circle at two points.`,
        R`If $d=5$ then $a$ is a tangent of the circle.`,
        R`If $d=7$ then $a$ meets the circle at one point.`,
        R`If $a$ meets the circle at two points then $d>5$.`,
      ]],
    ],
  },
  "vi-tri-hai-dtron": {
    s: R`Given circles $(O;R)$ and $(O';r)$ with $R>r$ and distance between centres $d=OO'$ (if $R=r$ and $d=0$ the circles coincide). The circles are apart when $d>R+r$ and externally tangent when $d=R+r$. They meet at two points when $R-r<d<R+r$. They are internally tangent when $d=R-r$, and one lies inside the other when $d<R-r$ (including $d=0$, concentric circles).`,
    w: R`A common point of the two circles is at distance $R$ from $O$ and $r$ from $O'$, so $O$, $O'$ and that point form a triangle or lie on one line. The triangle inequality gives $R-r\le d\le R+r$, with equality when the circles are tangent.`,
    p: R`Mixing up internal and external tangency. External tangency uses the sum of the radii, and internal tangency uses the difference of the radii.`,
    ex: [
      [R`Two circles $(O;5)$ and $(O';3)$ have $OO'=8$. Decide their relative position.`, [
        [R`Compute the sum and difference of the radii: $R+r=5+3=8$ and $R-r=5-3=2$.`, R`The relative position is decided by comparing the distance between centres with the sum and difference of the radii.`],
        [R`Since $d=8=R+r$, the two circles are externally tangent.`, R`The distance between centres equals the sum of the radii, so the circles touch at one point on the segment $OO'$.`],
      ], R`The two circles are externally tangent.`],
      [R`Given $(O;4)$ and $(O';9)$, find $OO'$ so that the circles are externally tangent, internally tangent, and meet at two points.`, [
        [R`Externally tangent when $OO'=R+r=9+4=13$.`, R`The centres are exactly the sum of the radii apart.`],
        [R`Internally tangent when $OO'=R-r=9-4=5$.`, R`The small circle lies inside the large one and touches it, so the centres are the difference of the radii apart.`],
        [R`They meet at two points when $5<OO'<13$.`, R`The distance between centres lies between the difference and the sum of the radii.`],
      ], R`Externally tangent when $OO'=13$, internally tangent when $OO'=5$, meeting at two points when $5<OO'<13$.`],
    ],
    dr: [
      [R`Two circles $(O;6)$ and $(O';2)$ have $OO'=10$. What is the shortest distance between two points, one on each circle?`, R`The shortest distance is $2$.`, R`Since $10>6+2$, the circles are apart. The nearest points lie on the segment $OO'$, at distance $10-6-2=2$.`],
      [R`Two circles $(O;7)$ and $(O';3)$ are internally tangent. Find $OO'$.`, R`The distance between centres is $4$.`, R`For internal tangency $OO'=R-r=7-3=4$.`],
      [R`Two circles $(O;5)$ and $(O';8)$ meet at two points, and $OO'$ is an integer. How many values can $OO'$ take?`, R`There are $9$ values.`, R`They meet when $8-5<OO'<8+5$, that is $3<OO'<13$. The integers are $4,\ 5,\ \ldots,\ 12$, which is $9$ numbers.`],
      [R`Given two circles $(O;5)$ and $(O';3)$ with $OO'=d$. Decide whether each statement is true or false.`, R`Statement a is true, statement b is true, statement c is false, statement d is false.`, R`With $d=8=5+3$ the circles are externally tangent, and with $d=2=5-3$ they are internally tangent. With $d=1<2$ the small circle lies inside the large one, so they do not meet. With $d=9>8$ the circles are apart.`, undefined, [
        R`If $d=8$ then the circles are externally tangent.`,
        R`If $d=2$ then the circles are internally tangent.`,
        R`If $d=1$ then the circles meet at two points.`,
        R`If $d=9$ then the circles meet at two points.`,
      ]],
    ],
  },
  "ngoai-noi-tiep-tg": {
    s: R`The circumscribed circle of a triangle passes through the three vertices, and its centre is where the three perpendicular bisectors meet. The inscribed circle touches the three sides, and its centre is where the three angle bisectors meet. For a right triangle, the centre of the circumscribed circle is the midpoint of the hypotenuse, so the radius is half the hypotenuse. For an equilateral triangle of side $a$, $R=\frac{a\sqrt{3}}{3}$ and $r=\frac{a\sqrt{3}}{6}$.`,
    w: R`A point equidistant from the two ends of a segment lies on its perpendicular bisector, so the circumcentre, equidistant from the three vertices, is where the perpendicular bisectors meet. A point equidistant from the two sides of an angle lies on its bisector, so the incentre is where the angle bisectors meet.`,
    p: R`Mixing up the two circles: the circumcentre goes with perpendicular bisectors, and the incentre goes with angle bisectors. Do not mix up $R$ and $r$ for the equilateral triangle either.`,
    ex: [
      [R`Triangle $ABC$ is right-angled at $A$ with $AB=6$ and $AC=8$. Find the radii of the circumscribed and inscribed circles.`, [
        [R`By the Pythagorean theorem, $BC=\sqrt{6^2+8^2}=10$.`, R`The hypotenuse of a right triangle comes from the two legs.`],
        [R`The centre of the circumscribed circle is the midpoint of $BC$, so $R=\frac{10}{2}=5$.`, R`The right angle $A$ is an inscribed angle on a semicircle, so $BC$ is a diameter.`],
        [R`The area is $\frac{1}{2}\cdot 6\cdot 8=24$. Joining the incentre $I$ to the three vertices splits the triangle into three triangles of equal height $r$, so $24=\frac{1}{2}r(6+8+10)=12r$.`, R`The distance from $I$ to each side equals the radius $r$ because the circle touches all three sides.`],
        [R`Hence $r=2$.`, R`Divide both sides of $24=12r$ by $12$.`],
      ], R`The circumradius is $5$ and the inradius is $2$.`],
      [R`Equilateral triangle $ABC$ has side $6$. Find the radii of the circumscribed and inscribed circles.`, [
        [R`The altitude of an equilateral triangle is $h=\frac{6\sqrt{3}}{2}=3\sqrt{3}$.`, R`The altitude splits the triangle into two right triangles with hypotenuse $6$ and one leg $3$.`],
        [R`The perpendicular bisectors, angle bisectors and medians coincide, so the common centre is the centroid $G$.`, R`In an equilateral triangle, each altitude is also the perpendicular bisector, angle bisector and median of its side.`],
        [R`The centroid is $\frac{2}{3}h$ from a vertex and $\frac{1}{3}h$ from the opposite side, so $R=\frac{2}{3}\cdot 3\sqrt{3}=2\sqrt{3}$ and $r=\frac{1}{3}\cdot 3\sqrt{3}=\sqrt{3}$.`, R`The centroid divides each median in the ratio $2:1$ from the vertex.`],
      ], R`The circumradius is $2\sqrt{3}$ and the inradius is $\sqrt{3}$.`],
    ],
    dr: [
      [R`A right triangle has hypotenuse $26$. Find the radius of its circumscribed circle.`, R`The radius is $13$.`, R`The centre of the circumscribed circle is the midpoint of the hypotenuse, so the radius is half the hypotenuse.`],
      [R`A right triangle has legs $5$ and $12$. Find the radius of its inscribed circle.`, R`The radius is $2$.`, R`The hypotenuse is $13$, the area is $30$ and the perimeter is $30$. From $S=\frac{1}{2}r\cdot 30$ we get $r=\frac{2\cdot 30}{30}=2$.`],
      [R`What is the radius of the circumscribed circle of an equilateral triangle of side $9$?`, R`The radius is $3\sqrt{3}$.`, R`Use $R=\frac{a\sqrt{3}}{3}$ with $a=9$ to get $R=3\sqrt{3}$.`],
      [R`Lan says that the centre of the circumscribed circle of a triangle is where the three angle bisectors meet. Where is the mistake?`, R`The meeting point of the angle bisectors is the centre of the inscribed circle, while the centre of the circumscribed circle is where the perpendicular bisectors meet.`, R`The circumcentre is equidistant from the three vertices, so it lies on the perpendicular bisectors. For example, the triangle with vertices $(0,0)$, $(6,0)$, $(0,8)$ has centre $(3,4)$, at distance $5$ from all three vertices.`, undefined, [
        R`There is no mistake, because a centre equidistant from the three sides is also equidistant from the three vertices.`,
        R`The centre of the circumscribed circle is where the three altitudes meet.`,
        R`The meeting point of the angle bisectors is the centre of the inscribed circle, while the centre of the circumscribed circle is where the perpendicular bisectors meet.`,
      ]],
    ],
  },
  "da-giac-deu": {
    s: R`A regular polygon has all sides equal and all angles equal. Every regular polygon with $n$ sides is inscribed in a circle, and its vertices divide the circle into $n$ equal arcs. The central angle subtending one side is $\frac{360^\circ}{n}$, and each angle of the polygon is $\frac{(n-2)\cdot 180^\circ}{n}$.`,
    w: R`A regular polygon has equal sides, so its vertices cut the circumscribed circle into equal arcs, each of $\frac{360^\circ}{n}$. The angles of an $n$-gon add up to $(n-2)\cdot 180^\circ$, shared equally among $n$ angles.`,
    p: R`Believing that equal sides are enough for a regular polygon. A rhombus has four equal sides but its angles are not all equal, so it is not regular.`,
    ex: [
      [R`A regular hexagon $ABCDEF$ has side $6$. Find the central angle subtending one side, each angle of the hexagon, and the circumradius.`, [
        [R`The central angle subtending one side is $\frac{360^\circ}{6}=60^\circ$.`, R`The six vertices divide the circle into six equal arcs, and the whole circle is $360^\circ$.`],
        [R`Each angle of the hexagon is $\frac{(6-2)\cdot 180^\circ}{6}=120^\circ$.`, R`The angles of a $6$-gon add up to $(6-2)\cdot 180^\circ$, shared equally among $6$ angles.`],
        [R`Triangle $OAB$ is isosceles at $O$ with apex angle $60^\circ$, so it is equilateral and $R=OA=AB=6$.`, R`An isosceles triangle with one angle of $60^\circ$ has its other two angles equal to $60^\circ$ as well.`],
      ], R`The central angle is $60^\circ$, each angle of the hexagon is $120^\circ$ and the radius is $6$.`],
      [R`Each angle of a regular polygon is $144^\circ$. How many sides does the polygon have?`, [
        [R`Let the number of sides be $n$. Then $\frac{(n-2)\cdot 180}{n}=144$, that is $180n-360=144n$.`, R`Multiply both sides by $n$ to clear the denominator, then expand the left side.`],
        [R`So $36n=360$ and $n=10$.`, R`Move $144n$ to the left side and divide both sides by $36$.`],
      ], R`The polygon has $10$ sides.`],
    ],
    dr: [
      [R`Find the central angle subtending one side of a regular pentagon.`, R`The central angle is $72^\circ$.`, R`Five vertices divide the circle into five equal arcs, each of $\frac{360^\circ}{5}=72^\circ$.`],
      [R`Find each angle of a regular octagon.`, R`Each angle is $135^\circ$.`, R`The angles of an octagon add up to $6\cdot 180^\circ=1080^\circ$, shared among $8$ equal angles gives $135^\circ$.`],
      [R`A regular polygon has a central angle of $40^\circ$ subtending one side. How many sides does it have?`, R`It has $9$ sides.`, R`From $\frac{360^\circ}{n}=40^\circ$ we get $n=9$.`],
      [R`Consider these statements about regular polygons. Decide whether each statement is true or false.`, R`Statement a is false, statement b is true, statement c is true, statement d is false.`, R`A rhombus has four equal sides but its angles are not all equal, so it is not regular, and a rectangle with two different dimensions has unequal sides. Each angle of a regular pentagon is $108^\circ$, and with $12$ sides the central angle is $30^\circ$, not $20^\circ$.`, undefined, [
        R`Every rhombus is a regular polygon.`,
        R`A rectangle with two different dimensions is not a regular polygon.`,
        R`Each angle of a regular pentagon is $108^\circ$.`,
        R`A regular polygon with $12$ sides has a central angle of $20^\circ$ subtending one side.`,
      ]],
    ],
  },
  "phep-quay": {
    s: R`The rotation about the centre $O$ through the angle $\alpha$ sends each point $M$ to a point $M'$ with $OM'=OM$ and angle $MOM'$ equal to $\alpha$, in a given direction. A rotation preserves the distance between two points, so it sends a segment to an equal segment and a triangle to an equal triangle. A regular polygon with $n$ sides and centre $O$ is mapped to itself by the rotation about $O$ through $\frac{360^\circ}{n}$.`,
    w: R`A rotation only turns the plane about the centre without stretching it, so the distance between any two points does not change. Hence the image is always equal to the original, and a regular polygon coincides with itself after a rotation through exactly one central angle.`,
    p: R`Mixing up the direction of the rotation, or counting the wrong number of vertices passed. Divide the angle of rotation by the central angle of one side to see how many positions each vertex moves.`,
    ex: [
      [R`Square $ABCD$ has centre $O$, and the vertices $A$, $B$, $C$, $D$ go anticlockwise. The rotation about $O$ through $90^\circ$ anticlockwise sends $A$ to which point?`, [
        [R`The central angle subtending one side of the square is $\frac{360^\circ}{4}=90^\circ$.`, R`The four vertices divide the circumscribed circle into four equal arcs.`],
        [R`Rotating anticlockwise through $90^\circ$ moves $A$ to the next vertex in that direction, which is $B$.`, R`The angle of rotation equals the central angle of one side, and $OA=OB$, so $A$ lands on $B$.`],
      ], R`The rotation sends $A$ to $B$.`],
      [R`Regular hexagon $ABCDEF$ has centre $O$, and the vertices go anticlockwise. The rotation about $O$ through $120^\circ$ anticlockwise sends $A$ to which point?`, [
        [R`The central angle subtending one side of the hexagon is $\frac{360^\circ}{6}=60^\circ$.`, R`The six vertices divide the circumscribed circle into six equal arcs.`],
        [R`The angle $120^\circ$ is $\frac{120}{60}=2$ times $60^\circ$, so $A$ passes $2$ vertices, from $A$ to $B$ and then to $C$.`, R`Each extra $60^\circ$ of rotation moves a vertex to the next vertex.`],
      ], R`The rotation sends $A$ to $C$.`],
    ],
    dr: [
      [R`Find the smallest angle greater than $0^\circ$ for which a rotation about the centre maps a regular pentagon to itself.`, R`The smallest angle is $72^\circ$.`, R`A regular pentagon has five equally spaced vertices, so each rotation of $\frac{360^\circ}{5}=72^\circ$ moves a vertex to the next one.`],
      [R`The rotations about the centre through angles $\alpha$ with $0^\circ<\alpha<360^\circ$ map an equilateral triangle to itself. What is the sum of the values of $\alpha$ in degrees?`, R`The sum is $360^\circ$.`, R`The angle must be a multiple of $\frac{360^\circ}{3}=120^\circ$ and less than $360^\circ$, so only $120^\circ$ and $240^\circ$ work.`],
      [R`The point $M$ is at distance $5$ from the centre $O$. Rotating $M$ about $O$ through $90^\circ$ gives the point $M'$. Find $MM'$.`, R`The length $MM'$ is $5\sqrt{2}$.`, R`Triangle $OMM'$ has $OM=OM'=5$ and a right angle at $O$, so $MM'=\sqrt{5^2+5^2}=5\sqrt{2}$.`],
      [R`Rotate the points $A(2,0)$ and $B(8,0)$ about the origin $O$ through $90^\circ$ anticlockwise to get $A'(0,2)$ and $B'(0,8)$. Ha writes $A'B'=\sqrt{2^2+8^2}$. Where is the mistake?`, R`You must subtract each coordinate: $A'B'=\sqrt{(0-0)^2+(8-2)^2}=6$, equal to $AB$ because a rotation preserves length.`, R`The length of a segment comes from the differences of coordinates, not from the coordinates themselves. Since $AB=8-2=6$ and a rotation preserves length, $A'B'=6$.`, undefined, [
        R`You must add the two lengths: $A'B'=2+8=10$.`,
        R`There is no mistake, because a rotation makes a segment longer.`,
        R`You must subtract each coordinate: $A'B'=\sqrt{(0-0)^2+(8-2)^2}=6$, equal to $AB$ because a rotation preserves length.`,
      ]],
    ],
  },
};
