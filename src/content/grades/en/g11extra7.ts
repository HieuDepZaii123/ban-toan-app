/** Bản tiếng Anh của lớp 11, hai bài hình không gian tổng hợp và thực tế (lop11extra6.ts). */
import type { LessonEn } from "./types.ts";

const R = String.raw;

export const g11Extra7En: Record<string, LessonEn> = {
  "vdc-hinh-kg-11": {
    s: R`A combined problem usually gives a pyramid with a lateral edge perpendicular to the base and then asks for the volume, the angle between two faces and the distance from the foot of the altitude to a lateral face. We compute the volume with $V=\frac13Bh$, find the dihedral angle in the right triangle formed by the altitude and the line perpendicular to the edge of intersection, and compute the distance with the right-triangle relation $d=\frac{h\cdot m}{\sqrt{h^2+m^2}}$ for a right triangle with legs $h$ and $m$.`,
    w: R`All three quantities live in the same small right triangle formed by the altitude, the segment in the base and the slant edge, so one picture answers the volume, the angle and the distance.`,
    p: R`Using the whole diagonal instead of half of it in the right triangle, or reading the angle between the faces from the wrong pair of lines.`,
    ex: [
      [R`The pyramid $S.ABCD$ has a square base of side $2$, $SA\perp(ABCD)$ and $SA=2$. Find the volume, the tangent of the angle between $(SBD)$ and $(ABCD)$ and the distance from $A$ to $(SBD)$.`, [
        [R`The volume is $V=\frac13\cdot4\cdot2=\frac83$.`, R`The base area equals $4$ and the height is $SA=2$.`],
        [R`Let $O$ be the centre of the base; then $AO=\sqrt2$, $AO\perp BD$ and $SO\perp BD$, so the required angle is $\widehat{SOA}$ with $\tan\widehat{SOA}=\frac{SA}{AO}=\sqrt2$.`, R`The line $BD$ is perpendicular to $(SAO)$ so $AO$ and $SO$ are both perpendicular to the line of intersection $BD$.`],
        [R`The distance from $A$ to $(SBD)$ is the altitude from $A$ in the right triangle $SAO$: $d=\frac{2\cdot\sqrt2}{\sqrt{4+2}}=\frac{2\sqrt3}{3}$.`, R`The foot of the perpendicular lies on $SO$ because $(SAO)$ is perpendicular to $(SBD)$.`],
      ], R`The volume is $\frac83$, the tangent is $\sqrt2$ and the distance is $\frac{2\sqrt3}{3}$.`],
      [R`The right prism $ABC.A'B'C'$ has an equilateral base of side $2$. Find the distance between the lines $AA'$ and $BC$.`, [
        [R`Let $M$ be the midpoint of $BC$; then $AM\perp BC$ because the triangle $ABC$ is equilateral.`, R`The median of an equilateral triangle is also an altitude.`],
        [R`Since $AA'\perp(ABC)$ we have $AA'\perp AM$, so $AM$ is the common perpendicular of $AA'$ and $BC$ with $AM=\sqrt{4-1}=\sqrt3$.`, R`The segment $AM$ is perpendicular to both lines so its length is the distance.`],
      ], R`The distance between $AA'$ and $BC$ equals $\sqrt3$.`],
    ],
    dr: [
      [R`The pyramid $S.ABCD$ has a square base of side $2$, $SA\perp(ABCD)$ and $SA=3$. Find the volume.`, R`The volume equals $4$.`, R`We have $V=\frac13\cdot4\cdot3=4$.`],
      [R`For the pyramid with a square base of side $2$ and $SA=1$, find the tangent of the angle between $(SBD)$ and $(ABCD)$.`, R`The tangent equals $\frac{\sqrt2}{2}$.`, R`We have $AO=\sqrt2$ so $\tan=\frac{SA}{AO}=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}$.`],
      [R`For the pyramid of the first example, decide whether each statement is true or false.`, R`Statements b and c are true, statements a and d are false.`, R`The volume is $\frac83$, the distance from $A$ to $(SBD)$ is $\frac{2\sqrt3}{3}$, the tangent equals $\sqrt2$ and not $2$, and $SO=\sqrt{4+2}=\sqrt6$ and not $\sqrt8$.`, [], [R`The tangent of the angle between $(SBD)$ and $(ABCD)$ equals $2$.`, R`The volume of the pyramid equals $\frac83$.`, R`The distance from $A$ to $(SBD)$ equals $\frac{2\sqrt3}{3}$.`, R`The length $SO$ equals $\sqrt8$.`]],
      [R`The pyramid $S.ABCD$ has a square base of side $4$, $SA\perp(ABCD)$ and $SA=4$. Find the distance from $A$ to $(SBD)$.`, R`The distance equals $\frac{4\sqrt3}{3}$.`, R`With $AO=2\sqrt2$ we have $d=\frac{SA\cdot AO}{\sqrt{SA^2+AO^2}}=\frac{8\sqrt2}{\sqrt{24}}=\frac{4\sqrt3}{3}$.`],
      [R`The pyramid $S.ABCD$ has a square base of side $2$, $SA\perp(ABCD)$ and $SA=1$. A student computes the distance from $A$ to $(SBD)$ as $\frac{SA\cdot AO}{SA+AO}=2-\sqrt2$, where $O$ is the centre of the base. What is the correct value?`, R`The distance equals $\frac{\sqrt6}{3}$.`, R`Since $BD\perp(SAO)$, the distance is the altitude of the triangle $SAO$ with a right angle at $A$ and $AO=\sqrt2$: $\frac{SA\cdot AO}{SO}=\frac{\sqrt2}{\sqrt3}=\frac{\sqrt6}{3}$. The student divided by $SA+AO$ instead of the hypotenuse $SO$.`, [], [R`$2-\sqrt2$`, R`$\frac{\sqrt6}{3}$`, R`$\frac{\sqrt2}{2}$`]]
    ],
  },
  "ung-dung-kg-11": {
    s: R`The roof of a regular square pyramid has area equal to four times the area of one lateral face, and a lateral face is an isosceles triangle whose height is the slant height $d=\sqrt{h^2+\left(\frac a2\right)^2}$ when the base has side $a$ and the height is $h$. A guy wire from the top of a vertical pole to the ground forms a right triangle with the pole, so the length of the wire follows from Pythagoras and the angle of the wire from the tangent. A real-world problem starts by spotting the right triangle in the picture.`,
    w: R`A practical question about a roof or a wire is a question about a right triangle hidden in the figure, so the work is to find that triangle and name its two legs correctly.`,
    p: R`Using the height of the pyramid instead of the slant height for the area of a face, or using the whole side of the base instead of half of it in the right triangle.`,
    ex: [
      [R`A roof in the shape of a regular square pyramid has a base side of $6$ m and a height of $4$ m. Find the area of the roof.`, [
        [R`The distance from the centre of the base to a side of the base is $3$ m, so the slant height is $d=\sqrt{4^2+3^2}=5$ m.`, R`The slant height is the hypotenuse of the right triangle whose legs are the height and half of the base side.`],
        [R`Each lateral face has area $\frac12\cdot6\cdot5=15$ m$^2$ so the roof has area $4\cdot15=60$ m$^2$.`, R`The roof consists of four identical lateral faces.`],
      ], R`The area of the roof equals $60$ m$^2$.`],
      [R`A vertical pole $12$ m high is held by a guy wire from its top to a point on the ground $5$ m from the foot of the pole. Find the length of the wire and the tangent of the angle between the wire and the ground.`, [
        [R`The wire is the hypotenuse of a right triangle with legs $12$ and $5$, so it is $\sqrt{144+25}=13$ m long.`, R`The pole is perpendicular to the ground so it forms a right triangle with the wire and the ground.`],
        [R`The angle between the wire and the ground has tangent $\frac{12}{5}$.`, R`The tangent is the opposite side over the adjacent side for the angle at the foot of the wire.`],
      ], R`The wire is $13$ m long and the tangent of the angle equals $\frac{12}{5}$.`],
    ],
    dr: [
      [R`A roof in the shape of a regular square pyramid has a base side of $8$ m and a height of $3$ m. Find the slant height of the roof.`, R`The slant height equals $5$ m.`, R`Half of the base side is $4$, so the slant height is $\sqrt{3^2+4^2}=5$ m.`],
      [R`A pole $8$ m high is held by a guy wire $10$ m long. How far from the foot of the pole does the wire touch the ground?`, R`The wire touches the ground $6$ m from the foot of the pole.`, R`By Pythagoras the distance is $\sqrt{10^2-8^2}=6$ m.`],
      [R`For the roof of the first example, decide whether each statement is true or false.`, R`Statements a and c are true, statements b and d are false.`, R`The slant height is $5$ m, each lateral face has area $15$ m$^2$ so the roof is $60$ m$^2$ and not $30$ m$^2$, and the volume of the pyramid is $\frac13\cdot36\cdot4=48$ m$^3$.`, [], [R`The slant height of the roof equals $5$ m.`, R`The area of the roof equals $30$ m$^2$.`, R`The volume of the pyramid under the roof equals $48$ m$^3$.`, R`Each lateral face is a triangle with base $6$ m and height $4$ m.`]],
      [R`A pole $9$ m high is held by a guy wire $15$ m long. How far from the foot of the pole does the wire touch the ground?`, R`The wire touches the ground $12$ m from the foot of the pole.`, R`By Pythagoras the distance is $\sqrt{15^2-9^2}=\sqrt{144}=12$ m.`],
      [R`A guy wire of length $10$ m is tied to a vertical pole and makes an angle of $60^\circ$ with the ground. A student computes the height of the tie point as $10\cos60^\circ=5$ m. What is the correct value in metres?`, R`The height is $5\sqrt3$ m.`, R`The tie point is opposite the $60^\circ$ angle in a right triangle with hypotenuse $10$, so the height is $10\sin60^\circ=5\sqrt3$ m. The value $10\cos60^\circ=5$ is the distance from the foot of the pole to where the wire meets the ground.`, [], [R`$5\sqrt3$`, R`$5$`, R`$10\sqrt3$`]]
    ],
  },
};
