/** Bản tiếng Anh của lớp 12, hai bài thực tế về tích phân và thống kê (lop12extra16.ts). */
import type { LessonEn } from "./types.ts";

const R = String.raw;

export const g12Extra16En: Record<string, LessonEn> = {
  "ung-dung-tp-12": {
    s: R`The area of the region bounded by two graphs $y=f(x)$ and $y=g(x)$ on $[a;\ b]$ with $f\ge g$ is $S=\int_a^b\left(f(x)-g(x)\right)dx$. In real-world problems we choose axes so that the shape has a simple equation, for example by placing the axis of symmetry of a parabolic gate on the vertical axis. The area of a parabolic segment equals two thirds of the area of the rectangle that encloses it.`,
    w: R`Choosing the axes well turns a physical shape into a simple formula, and then the area is an ordinary definite integral; symmetry lets us integrate over half the interval and double the result.`,
    p: R`Subtracting the lower function from the upper one in the wrong order and getting a negative area, or using the whole width instead of the half width when the formula is set up for $[0;\ 3]$.`,
    ex: [
      [R`A parabolic gate is $4$ m high and $6$ m wide at the base. Place axes so that the vertex is at $(0;\ 4)$ and the two feet at $(\pm3;\ 0)$. Find the area of the gate.`, [
        [R`The parabola has the form $y=4-ax^2$ and passes through $(3;\ 0)$ so $4-9a=0$, that is $a=\frac49$.`, R`A point at the foot of the gate lies on the parabola so its coordinates satisfy the equation.`],
        [R`The area is $S=\int_{-3}^{3}\left(4-\frac49x^2\right)dx=2\left(12-\frac49\cdot9\right)=16$ m$^2$.`, R`The graph is symmetric about the vertical axis so the integral is twice the integral over $[0;\ 3]$.`],
      ], R`The area of the gate equals $16$ m$^2$.`],
      [R`A garden lies between the line $y=2x$ and the parabola $y=x^2$. Find the area of the garden (unit: m$^2$).`, [
        [R`The two graphs meet when $x^2=2x$, that is $x=0$ or $x=2$.`, R`Solve the equation for the abscissas of the intersection points to find the limits.`],
        [R`On $[0;\ 2]$ the line lies above the parabola so $S=\int_0^2(2x-x^2)\,dx=4-\frac83=\frac43$.`, R`Subtract the lower function from the upper one and integrate.`],
      ], R`The area of the garden equals $\frac43$ m$^2$.`],
    ],
    dr: [
      [R`A parabolic gate is $2$ m high and $4$ m wide at the base. Find the area of the gate.`, R`The area equals $\frac{16}{3}$ m$^2$.`, R`The area of a parabolic segment is two thirds of the enclosing rectangle $4\cdot2$, that is $\frac23\cdot8=\frac{16}{3}$.`],
      [R`Find the area of the region bounded by $y=x$ and $y=x^2$.`, R`The area equals $\frac16$.`, R`The graphs meet at $x=0$ and $x=1$ so $S=\int_0^1(x-x^2)\,dx=\frac12-\frac13=\frac16$.`],
      [R`For the parabolic gate $4$ m high and $6$ m wide of the first example, decide whether each statement is true or false.`, R`Statements b and d are true, statements a and c are false.`, R`The area is $16$ m$^2$, which is two thirds of the rectangle $6\cdot4=24$, and not $12$ m$^2$ or half of the rectangle.`, [], [R`The area of the gate equals $12$ m$^2$.`, R`The area of the gate equals $16$ m$^2$.`, R`The area of the gate equals half of the area of the enclosing rectangle.`, R`The area of the gate equals two thirds of the area of the enclosing rectangle.`]],
      [R`A parabolic gate is $3$ m high and $6$ m wide at the base. Find the area of the gate.`, R`The area equals $12$ m$^2$.`, R`The area equals two thirds of the enclosing rectangle $6\cdot3=18$, that is $12$ m$^2$.`],
      [R`A parabolic gate is $5$ m high and $6$ m wide at the base. A solution writes: "The area of the gate equals the area of the triangle with the same base and height: $\frac12\cdot6\cdot5=15\ \mathrm{m}^2$". Which comment is correct?`, R`Wrong, because the area of the parabola is $\frac23\cdot6\cdot5=20\ \mathrm{m}^2$.`, R`Take $y=5-\frac59x^2$ on $[-3;\ 3]$, then $S=\int_{-3}^{3}\left(5-\frac59x^2\right)dx=30-10=20\ \mathrm{m}^2$, which equals $\frac23\cdot6\cdot5$. The triangle lies inside the parabola, so its area is smaller.`, [], ["Correct, because a parabola and a triangle with the same base and height have the same area.", "Wrong, because the area of the parabola is $\\frac23\\cdot6\\cdot5=20\\ \\mathrm{m}^2$.", "Wrong, because the area of the parabola is $\\frac13\\cdot6\\cdot5=10\\ \\mathrm{m}^2$."]],
    ],
  },
  "ung-dung-tk-12": {
    s: R`For a grouped sample, the representative value of each group is its midpoint. The mean is $\bar x=\frac{\sum f_ix_i}{n}$, the variance is $s^2=\frac{\sum f_i(x_i-\bar x)^2}{n}$ and the standard deviation is $s=\sqrt{s^2}$. When two samples have the same mean, the one with the smaller standard deviation is more stable. A conclusion about two samples must rest on both the mean and the spread.`,
    w: R`The mean says where the data are centred and the variance says how tightly they cluster around that centre, so two machines with the same mean are told apart only by their spread.`,
    p: R`Comparing two machines by the mean alone, or using the class limits instead of the midpoints as the representative values.`,
    ex: [
      [R`Two packing machines are tested, $25$ packs each, with the masses (grams) grouped: machine $1$ has $5$ packs in $[48;\ 50)$, $15$ packs in $[50;\ 52)$ and $5$ packs in $[52;\ 54)$; machine $2$ has $10$, $5$, $10$ packs in the same groups. Which machine is more stable?`, [
        [R`The representative values are $49$, $51$, $53$. Machine $1$ has $\bar x=\frac{5\cdot49+15\cdot51+5\cdot53}{25}=51$ and machine $2$ has $\bar x=\frac{10\cdot49+5\cdot51+10\cdot53}{25}=51$, so the two machines have the same mean.`, R`With the same mean we compare the spread.`],
        [R`The variance of machine $1$ is $\frac{5\cdot4+15\cdot0+5\cdot4}{25}=\frac85$ and that of machine $2$ is $\frac{10\cdot4+5\cdot0+10\cdot4}{25}=\frac{16}{5}$.`, R`Each group deviates by $\pm2$ from the mean $51$ so the squared deviation is $4$.`],
        [R`The variance of machine $1$ is smaller so machine $1$ is more stable.`, R`A small variance means that the packs cluster closer to the mean.`],
      ], R`Machine $1$ is more stable, with variance $\frac85$ against $\frac{16}{5}$.`],
      [R`For machine $1$ of the previous example, find the standard deviation.`, [
        [R`The variance of machine $1$ is $\frac85$.`, R`Use the result computed in the previous example.`],
        [R`The standard deviation is $\sqrt{\frac85}=\frac{2\sqrt{10}}{5}\approx1.26$ grams.`, R`The standard deviation is the square root of the variance.`],
      ], R`The standard deviation of machine $1$ is about $1.26$ grams.`],
    ],
    dr: [
      [R`Machine $3$ has $8$ packs in $[48;\ 50)$, $9$ packs in $[50;\ 52)$ and $8$ packs in $[52;\ 54)$. Find the variance.`, R`The variance equals $\frac{64}{25}$.`, R`The mean is $51$ so the variance is $\frac{8\cdot4+0+8\cdot4}{25}=\frac{64}{25}$.`],
      [R`A sample has variance $\frac{16}{5}$. Find the standard deviation.`, R`The standard deviation equals $\frac{4\sqrt5}{5}$.`, R`The standard deviation is $\sqrt{\frac{16}{5}}=\frac{4}{\sqrt5}=\frac{4\sqrt5}{5}$.`],
      [R`For the two machines of the first example, decide whether each statement is true or false.`, R`Statements b and c are true, statements a and d are false.`, R`The two machines have the same mean $51$ grams, machine $1$ has variance $\frac85$, smaller than $\frac{16}{5}$ of machine $2$, so it is more stable, and we cannot say machine $2$ is heavier because the means are equal.`, [], [R`Machine $2$ has a larger mean mass than machine $1$.`, R`The two machines have the same mean mass of $51$ grams.`, R`Machine $1$ is more stable than machine $2$.`, R`Machine $2$ is more stable than machine $1$.`]],
      [R`A grouped sample has $2$ values in $[0;\ 10)$, $6$ values in $[10;\ 20)$ and $2$ values in $[20;\ 30)$. Find the mean.`, R`The mean equals $15$.`, R`The representative values are $5$, $15$, $25$ so $\bar x=\frac{10+90+50}{10}=15$.`],
      [R`Packing machine $A$ has mean mass $50$ g and variance $4$; machine $B$ has mean $52$ g and variance $9$. A solution writes: "Machine $B$ has the larger mean so it is more stable". Which comment is correct?`, R`Wrong, because $s_A=2<s_B=3$ so machine $A$ is more stable.`, R`Spread is measured by the standard deviation, not the mean. We have $s_A=\sqrt4=2$ and $s_B=\sqrt9=3$; a smaller standard deviation means less spread, so machine $A$ is more stable.`, [], ["Wrong, because $s_A=2<s_B=3$ so machine $A$ is more stable.", "Correct, because a larger mean means less spread.", "Wrong, because a larger variance means more stable so machine $B$ is better."]],
    ],
  },
};
