/** Bản tiếng Anh của lớp 10, bài ứng dụng ba đường conic (lop1011extra7.ts). */
import type { LessonEn } from "./types.ts";

const R = String.raw;

export const g10Extra8En: Record<string, LessonEn> = {
  "ung-dung-conic": {
    s: R`A parabolic mirror or antenna gathers rays parallel to its axis at the focus, so the receiver is placed at the focus; with the vertex at the origin and the axis along the horizontal axis we have $y^2=2px$ with focus $F\left(\frac p2;\ 0\right)$. An elliptical room has two foci at distance $2c$ with $c^2=a^2-b^2$, and a satellite orbit is an ellipse with eccentricity $e=\frac ca$. A real-world problem starts by choosing axes and reading the known points as coordinates.`,
    w: R`Every application reduces to reading a measurement as a coordinate and then using the standard equation, so the physical meaning, a focus where signals gather, comes straight from the geometry of the conic.`,
    p: R`Placing the vertex of the parabola at the wrong point so that the depth and the half width swap roles, or confusing the full width of the mouth with the half width.`,
    ex: [
      [R`A parabolic antenna has a mouth $4$ m wide and $1$ m deep. Put the vertex at the origin with the axis along the horizontal axis. How far from the vertex must the receiver be placed?`, [
        [R`The point on the rim has coordinates $(1;\ 2)$ because the depth is $1$ m and the half width is $2$ m.`, R`With the vertex at the origin, the depth is the abscissa and the half width is the ordinate.`],
        [R`Substituting into $y^2=2px$: $4=2p\cdot1$, so $p=2$ and the equation is $y^2=4x$.`, R`A point on the rim lies on the parabola so its coordinates satisfy the equation.`],
        [R`The focus is $F(1;\ 0)$, so the receiver is at distance $\frac p2=1$ m from the vertex.`, R`The receiver is placed at the focus of the parabola.`],
      ], R`The receiver is placed $1$ m from the vertex.`],
      [R`A whispering room has an elliptical cross-section $10$ m long and $6$ m wide. Two people standing at the two foci can hear each other whisper. How far apart are the foci?`, [
        [R`The semi-major axis is $a=5$ and the semi-minor axis is $b=3$.`, R`The length of an axis is twice the semi-axis.`],
        [R`Then $c^2=a^2-b^2=25-9=16$, so $c=4$.`, R`Use the relation among the three numbers of the ellipse.`],
        [R`The two foci are $2c=8$ m apart.`, R`The focal length is twice the distance from the centre to a focus.`],
      ], R`The two people stand $8$ m apart.`],
    ],
    dr: [
      [R`A parabolic antenna has a mouth $8$ m wide and $2$ m deep. How far from the vertex is the receiver?`, R`The receiver is $2$ m from the vertex.`, R`The rim point is $(2;\ 4)$ so $16=2p\cdot2$ and $p=4$, and the focus is $\frac p2=2$ m from the vertex.`],
      [R`The orbit of a satellite is an ellipse with $a=10$ and $c=6$. Find the eccentricity.`, R`The eccentricity equals $\frac35$.`, R`The eccentricity is $e=\frac{c}{a}=\frac{6}{10}=\frac35$.`],
      [R`A parabolic mirror has equation $y^2=8x$. Decide whether each statement is true or false.`, R`Statements b and c are true, statements a and d are false.`, R`From $2p=8$ we get $p=4$, so the focus is $(2;\ 0)$ at distance $2$ m from the vertex, and the point $(2;\ 4)$ satisfies $16=8\cdot2$.`, [], [R`The parameter $p$ of the parabola equals $8$.`, R`The focus of the parabola is $(2;\ 0)$.`, R`The point $(2;\ 4)$ lies on the parabola.`, R`The receiver at the focus is $4$ m from the vertex.`]],
      [R`Two radio stations are $100$ km apart. A ship whose distances to the two stations always differ by $60$ km travels along one branch of a hyperbola with the stations as foci. Find the length of the semi-conjugate axis $b$ of this hyperbola in km.`, R`The semi-conjugate axis is $b=40$ km.`, R`The difference of distances equals $2a=60$, so $a=30$, and the focal length $2c=100$, so $c=50$. From $b^2=c^2-a^2=2500-900=1600$ we get $b=40$.`],
      [R`Ha solves: "A parabolic antenna has an opening $12$ m wide and $3$ m deep. Put the vertex at the origin with the axis along $Ox$; the parabola $y^2=2px$ passes through $(3;\ 6)$, so $36=6p$ and $p=6$. The focus is $F(p;\ 0)=(6;\ 0)$, so the receiver is $6$ m from the vertex". Which choice states the mistake and the correct answer?`, R`Ha got the focus coordinates wrong; the receiver is $3$ m from the vertex.`, R`The correct equation is $y^2=12x$ with $p=6$, and the focus of $y^2=2px$ is $F\left(\frac p2;\ 0\right)=(3;\ 0)$. So the receiver is $3$ m from the vertex, not $6$ m.`, [], [R`Ha should substitute the point $(6;\ 3)$ into the equation, then $p=\frac34$ and the receiver is $\frac38$ m from the vertex.`, R`Ha is right, because the focus of the parabola $y^2=2px$ is $F(p;\ 0)$, so the receiver is $6$ m from the vertex.`, R`The focus is $F\left(\frac p2;\ 0\right)=(3;\ 0)$, so the receiver is $3$ m from the vertex.`]],
    ],
  },
};
