/** Bản tiếng Anh của lớp 12 chi tiết, phần mười ba: tiếp diện của mặt cầu và bài toán thực tế (lop12extra13.ts). */
import type { LessonEn } from "./types.ts";

const R = String.raw;

export const g12Extra13En: Record<string, LessonEn> = {
  "tiep-dien-cau": {
    s: R`The tangent plane of a sphere $(S)$ with centre $I$ at a point $M_0\in(S)$ is the plane through $M_0$ with $\overrightarrow{IM_0}$ as normal vector. A plane tangent to $(S)$ and parallel to $(Q):\ Ax+By+Cz+D=0$ has the form $Ax+By+Cz+D'=0$ with $D'\ne D$ and distance $R$ from $I$, and there are usually two values of $D'$. A plane is tangent exactly when the distance from the centre to the plane equals the radius.`,
    w: R`The tangent plane is perpendicular to the radius at the point of contact, which gives its normal vector at once; for parallel planes the tangency condition becomes an absolute value equation with two solutions, one on each side of the sphere.`,
    p: R`Forgetting one of the two parallel tangent planes by taking only one sign in the absolute value, or checking tangency with the radius squared instead of the radius.`,
    ex: [
      [R`Let $(S):\ (x-1)^2+(y-2)^2+(z-3)^2=9$ and $M_0(3;\ 3;\ 5)$. Show that $M_0\in(S)$ and write the tangent plane at $M_0$.`, [
        [R`We have $(3-1)^2+(3-2)^2+(5-3)^2=4+1+4=9$, so $M_0$ lies on $(S)$.`, R`A point lies on the sphere when its coordinates satisfy the equation.`],
        [R`The vector $\overrightarrow{IM_0}=(2;\ 1;\ 2)$ is normal, so the tangent plane is $2(x-3)+(y-3)+2(z-5)=0$.`, R`The tangent plane is perpendicular to the radius at the point of contact.`],
      ], R`The tangent plane is $2x+y+2z-19=0$.`],
      [R`Write the planes tangent to the sphere of the previous example and parallel to $(Q):\ 2x+y+2z+1=0$.`, [
        [R`The plane has the form $2x+y+2z+D'=0$, and the distance from $I(1;\ 2;\ 3)$ is $\frac{\left|10+D'\right|}{3}=3$.`, R`Substitute the coordinates of the centre into the left side: $2+2+6=10$, and the denominator is the length $3$ of the normal.`],
        [R`Hence $\left|10+D'\right|=9$, so $D'=-1$ or $D'=-19$.`, R`The absolute value equation gives two solutions, corresponding to the two planes on either side of the sphere.`],
      ], R`The two planes are $2x+y+2z-1=0$ and $2x+y+2z-19=0$.`],
    ],
    dr: [
      [R`The sphere with centre $O$ and radius $5$ contains $M_0(3;\ 4;\ 0)$. The tangent plane at $M_0$ has the form $3x+4y+c=0$. Find $c$.`, R`We obtain $c=-25$.`, R`The tangent plane is $3(x-3)+4(y-4)=0$, so the constant equals $-9-16=-25$.`],
      [R`The sphere $x^2+y^2+z^2=4$ has two tangent planes parallel to $2x-y+2z+3=0$ of the form $2x-y+2z+D'=0$. Find the positive value of $D'$.`, R`We obtain $D'=6$.`, R`The distance from $O$ is $\frac{\left|D'\right|}{3}=2$, so $\left|D'\right|=6$.`],
      [R`Let $(S):\ x^2+y^2+z^2=9$ be a sphere. Decide whether each statement is true or false.`, R`Statements b and d are true, statements a and c are false.`, R`The planes $z=3$ and $2x+2y+z-9=0$ are at distance exactly $3$ from $O$ so they are tangent, while $x=4$ is at distance $4>3$ from $O$ and $x+y+z=3$ is at distance $\sqrt3<3$ from $O$, so they are not tangent.`, [], [R`The plane $x+y+z=3$ is tangent to $(S)$.`, R`The plane $2x+2y+z-9=0$ is tangent to $(S)$.`, R`The plane $x=4$ is tangent to $(S)$.`, R`The plane $z=3$ is tangent to $(S)$.`]],
      [R`The sphere with centre $O$ and radius $3$ contains $M_0(1;\ 2;\ 2)$. The tangent plane at $M_0$ has the form $x+2y+2z+c=0$. Find $c$.`, R`We obtain $c=-9$.`, R`The tangent plane is $(x-1)+2(y-2)+2(z-2)=0$ so the constant equals $-1-4-4=-9$.`],
      [R`The sphere with centre $I(1;\ 2;\ 3)$ and radius $3$ contains $M_0(2;\ 4;\ 5)$. A solution takes $\overrightarrow{OM_0}=(2;\ 4;\ 5)$ as the normal of the tangent plane at $M_0$. Which comment is correct?`, R`Wrong, because the normal must be $\overrightarrow{IM_0}=(1;\ 2;\ 2)$, from the centre to the point of tangency.`, R`The tangent plane is perpendicular to the radius $IM_0$, so the normal is $\overrightarrow{IM_0}=(1;\ 2;\ 2)$, not $\overrightarrow{OM_0}$. The equation is $(x-2)+2(y-4)+2(z-5)=0$, that is $x+2y+2z-20=0$.`, [], ["Wrong, because the normal must be $\\overrightarrow{IM_0}=(1;\\ 2;\\ 2)$, from the centre to the point of tangency.", "Correct, because the normal always goes from the origin to the point of tangency.", "Wrong, because the normal must be $\\overrightarrow{M_0I}=(-1;\\ -2;\\ -2)$ and the tangent plane does not pass through $M_0$."]],
    ],
  },
  "ung-dung-oxyz-thuc-te": {
    s: R`When we model with coordinates, the scanning region of a radar placed at the origin $O$ is a ball of radius $R$, a straight flight path is a line, and two flying devices are two lines. The distance from $O$ to the flight path tells whether the path enters the region, the chord length divided by the speed gives the time spent inside, and the distance between two skew lines is a lower bound for the distance between the two devices, attained when both reach the feet of the common perpendicular. Units must be made consistent before computing.`,
    w: R`Each real-world question becomes a distance or a chord in space, so the geometry of lines and spheres gives the answer once the units are consistent; the only modelling choice is where to put the origin.`,
    p: R`Mixing units, such as kilometres with metres or hours with minutes, or treating the distance from the radar to a point of the path as the distance to the whole path.`,
    ex: [
      [R`A radar at the origin $O$ has a range of $17$ km. A plane flies in a straight line through $A(0;\ 12;\ 9)$ with direction vector $(1;\ 0;\ 0)$ at speed $480$ km/h (the coordinate unit is the kilometre). Does the plane enter the scanning region and for how long does it stay in it?`, [
        [R`The distance from $O$ to the flight path is $\frac{\left|\left[\overrightarrow{OA},\vec u\right]\right|}{\left|\vec u\right|}=\left|(0;\ 9;\ -12)\right|=15$.`, R`Use the formula for the distance from a point to a line with the cross product.`],
        [R`Since $15<17$ the plane enters the region, and the part of the path inside is a chord of length $2\sqrt{17^2-15^2}=16$ km.`, R`The chord equals twice the square root of the difference of the squares of the radius and the distance from the centre.`],
        [R`The time inside is $\frac{16}{480}$ hours, that is $2$ minutes.`, R`Divide the distance by the speed and convert hours to minutes.`],
      ], R`The plane enters the scanning region and stays inside for $2$ minutes.`],
      [R`Two drones fly in straight lines: the first through $O$ with direction vector $(1;\ 0;\ 0)$, the second through $B(0;\ 3;\ 4)$ with direction vector $(0;\ 1;\ 0)$ (unit: metre). The minimum safe distance is $3$ m. Do the flight paths meet the requirement?`, [
        [R`The direction vectors are not parallel and the cross product $(0;\ 0;\ 1)$ has length $1$.`, R`The lines are not parallel, so they may be skew.`],
        [R`The scalar triple product with $\overrightarrow{OB}=(0;\ 3;\ 4)$ equals $4$, so the lines are skew and the distance between them is $\frac41=4$ m.`, R`The distance between two skew lines is the absolute value of the scalar triple product divided by the length of the cross product.`],
      ], R`The closest approach is $4$ m, larger than $3$ m, so the requirement is met.`],
    ],
    dr: [
      [R`A radar at $O$ has a range of $10$ km and a plane flies in a straight line through $A(0;\ 6;\ 8)$ with direction vector $(1;\ 0;\ 0)$. Does the plane enter the scanning region?`, R`The plane only touches the boundary of the scanning region and does not enter it.`, R`The distance from $O$ to the flight path is $\sqrt{36+64}=10$, equal to the range, so the path is tangent to the boundary.`, [], ["It never touches the scanning region.", "It only touches the boundary of the scanning region.", "It passes through the inside of the scanning region."]],
      [R`A radar has a range of $13$ km and a straight flight path is $5$ km from the radar. Find the distance flown inside the scanning region.`, R`The distance equals $24$ km.`, R`The chord has length $2\sqrt{13^2-5^2}=2\cdot12=24$ km.`],
      [R`For the two drones of the second example with minimum safe distance $5$ m, decide whether each statement is true or false.`, R`Statements b and c are true, statements a and d are false.`, R`The distance between the two skew lines is $4$ m, which is less than $5$ m, and the lines neither meet nor are parallel.`, [], [R`The flight paths are parallel.`, R`The flight paths do not meet the safety requirement of $5$ m.`, R`The distance between the flight paths equals $4$ m.`, R`The flight paths meet.`]],
      [R`Two drones fly at the same height (coordinates in metres) and their positions after $t$ seconds are $P_1(4t;\ 0;\ 1)$ and $P_2(0;\ 10-3t;\ 1)$. Find the smallest distance between the two drones.`, R`The smallest distance equals $8$ m.`, R`We have $P_1P_2^2=16t^2+(10-3t)^2=25t^2-60t+100$, whose minimum is $100-\frac{60^2}{4\cdot25}=64$ at $t=\frac65$. So the smallest distance is $8$ m.`],
      [R`Two drones are at $A(0;\ 0;\ 1)$ and $B(3;\ 4;\ 13)$ (units in km). A solution writes: "The distance between the drones is $\sqrt{3^2+4^2}=5$ km". Which comment is correct?`, R`Wrong, because the height difference was forgotten: $\sqrt{3^2+4^2+12^2}=13$ km.`, R`The distance in space is $\sqrt{\Delta x^2+\Delta y^2+\Delta z^2}$. The height difference is $13-1=12$, so the distance is $\sqrt{9+16+144}=13$ km; the wrong solution only used the horizontal plane.`, [], ["Wrong, because the height difference was forgotten: $\\sqrt{3^2+4^2+12^2}=13$ km.", "Correct, because the drones fly in a horizontal plane so the height is ignored.", "Wrong, because the distance is $3+4+12=19$ km, adding the three coordinate differences."]],
    ],
  },
};
