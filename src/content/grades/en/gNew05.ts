/** Bản tiếng Anh của các bài bổ sung lớp 5 (lopNew05.ts). */
import type { LessonEn } from "./types.ts";

const R = String.raw;

export const gNew05En: Record<string, LessonEn> = {
  "khai-niem-thap-phan": {
    s: R`A decimal fraction is a fraction whose denominator is $10$, $100$ or $1\,000$. We write it more briefly as a decimal number, for example $\frac{3}{10}=0.3$ and $\frac{25}{100}=0.25$. A decimal number has its whole part to the left of the decimal point and its decimal part to the right.`,
    w: R`A denominator of $10$, $100$ or $1\,000$ says that one unit is cut into $10$, $100$ or $1\,000$ equal parts. The number of digits $0$ in the denominator equals the number of digits after the decimal point, so turning a decimal fraction into a decimal number is just putting the point in the right place.`,
    p: R`Writing $\frac{7}{100}$ as $0.7$ because we only look at the digit $7$. A denominator with two digits $0$ gives two digits in the decimal part, so $\frac{7}{100}=0.07$.`,
    ex: [
      [R`Write $\frac{7}{10}$ and $\frac{45}{100}$ as decimal numbers.`, [
        [R`The denominator $10$ has one digit $0$, so $\frac{7}{10}=0.7$ has one digit in the decimal part.`, R`The number of digits $0$ in the denominator equals the number of digits after the point.`],
        [R`The denominator $100$ has two digits $0$, so $\frac{45}{100}=0.45$ has two digits in the decimal part.`, R`The numerator $45$ has exactly two digits to fill the two places after the point.`],
      ], R`We have $\frac{7}{10}=0.7$ and $\frac{45}{100}=0.45$.`],
      [R`Write the mixed number $3\frac{4}{10}$ as a decimal number, then name its whole part and decimal part.`, [
        [R`The whole part is $3$ and the fraction $\frac{4}{10}=0.4$, so $3\frac{4}{10}=3.4$.`, R`A mixed number is a whole part plus a decimal fraction smaller than $1$.`],
        [R`In the number $3.4$, the whole part is $3$ and the decimal part is $4$.`, R`The decimal point separates the whole part on its left from the decimal part on its right.`],
      ], R`The mixed number $3\frac{4}{10}$ is written $3.4$.`],
    ],
    dr: [
      [R`Write $\frac{9}{10}$ as a decimal number.`, R`The decimal number is $0.9$.`, R`The denominator is $10$, so the decimal part has one digit, and $\frac{9}{10}=0.9$.`],
      [R`Which decimal fraction is the decimal number $0.07$ equal to?`, R`It is $\frac{7}{100}$.`, R`The number $0.07$ has two digits in the decimal part, so the denominator is $100$ and the numerator is $7$.`, [], [R`$\frac{7}{10}$`, R`$\frac{7}{100}$`, R`$\frac{7}{1000}$`]],
      [R`Write $\frac{125}{1000}$ as a decimal number.`, R`The decimal number is $0.125$.`, R`The denominator $1\,000$ has three digits $0$, so the decimal part has three digits, that is $0.125$.`],
      [R`About the decimal number $6.08$. Decide whether each statement is true or false.`, R`Statement a is true, b is false, c is true, d is false.`, R`The number $6.08$ is $6$ and $\frac{8}{100}$, so it equals $6\frac{8}{100}$. And $6.8=6\frac{8}{10}$ is larger, so the two numbers are not equal.`, [], [R`The whole part of $6.08$ is $6$.`, R`The numbers $6.08$ and $6.8$ are the same number.`, R`We have $6.08=6\frac{8}{100}$.`, R`We have $6.08=6\frac{8}{10}$.`]],
    ],
  },
  "hang-thap-phan": {
    s: R`To the right of the decimal point come the tenths place, the hundredths place and the thousandths place. Each place is $10$ times the place to its right. Adding or removing a digit $0$ at the end of the decimal part does not change the value of the number.`,
    w: R`Each place of a decimal number is $10$ times the place to its right. So the digit $3$ in the tenths place is worth $\frac{3}{10}$, not $3$, and every decimal number is the sum of the values of its digits.`,
    p: R`Thinking that $4.5$ differs from $4.50$ because it has one more digit. Adding or removing a digit $0$ at the end of the decimal part keeps the value, but a digit $0$ in the middle must not be dropped.`,
    ex: [
      [R`Take the number $25.364$. Which place is the digit $6$ in, and what is its value?`, [
        [R`After the point, the digit $3$ is in the tenths place, the digit $6$ in the hundredths place and the digit $4$ in the thousandths place.`, R`The places after the point are counted in order from left to right.`],
        [R`The digit $6$ is in the hundredths place, so its value is $\frac{6}{100}=0.06$.`, R`The value of a digit is the digit times the value of its place.`],
      ], R`The digit $6$ is in the hundredths place and is worth $0.06$.`],
      [R`Show that $4.5=4.50$.`, [
        [R`We have $4.5=4\frac{5}{10}$.`, R`One digit in the decimal part goes with the denominator $10$.`],
        [R`Multiplying the numerator and denominator of $\frac{5}{10}$ by $10$ gives $\frac{50}{100}$, so $4\frac{5}{10}=4\frac{50}{100}=4.50$.`, R`Multiplying the numerator and the denominator by the same number keeps the value of the fraction.`],
      ], R`The numbers $4.5$ and $4.50$ are equal.`],
    ],
    dr: [
      [R`In the number $3.471$, which place is the digit $7$ in?`, R`The digit $7$ is in the hundredths place.`, R`After the point, the digit $4$ is in the tenths place, the digit $7$ in the hundredths place and the digit $1$ in the thousandths place.`, [], ["The tenths place.", "The hundredths place.", "The thousandths place."]],
      [R`Write as a decimal number: $5+\frac{2}{10}+\frac{9}{100}$.`, R`The decimal number is $5.29$.`, R`The whole part is $5$, with $2$ tenths and $9$ hundredths, so the number is $5.29$.`],
      [R`What is the value of the digit $8$ in the number $40.086$?`, R`Its value is $0.08$.`, R`The tenths digit is $0$, so the digit $8$ is in the hundredths place and is worth $\frac{8}{100}=0.08$.`],
      [R`Tu says: "The number $12.305$ is $12$ units, $3$ tenths and $5$ hundredths." Where is Tu wrong?`, R`The digit $5$ is in the thousandths place, and the hundredths digit is $0$.`, R`After the point come $3$ tenths, $0$ hundredths and $5$ thousandths, so $12.305=12+\frac{3}{10}+\frac{5}{1000}$.`, [], [R`The digit $5$ is in the thousandths place, and the hundredths digit is $0$.`, R`The digit $3$ is in the tens place.`, R`The number $12$ is not the whole part.`]],
    ],
  },
  "hinh-tru-5": {
    s: R`A cylinder has two bases that are equal circles and one curved side surface. The distance between the two bases is the height. A drink can and a milk tin are objects shaped like cylinders. If we cut the side surface and unroll it, we get a rectangle.`,
    w: R`Roll a rectangular sheet of paper into a tube to get the side surface of a cylinder. The length of the sheet is the perimeter of the base, and the width of the sheet is the height of the cylinder.`,
    p: R`Mixing up the radius and the diameter when finding the perimeter of the base. The perimeter equals the diameter times $3.14$, or the radius times $2$ times $3.14$.`,
    ex: [
      [R`A cylindrical drink can has a base that is a circle of radius $3$ cm. What is the diameter of the base? How do the two bases compare?`, [
        [R`The diameter is twice the radius: $3\times 2=6$ cm.`, R`The diameter passes through the centre and is made of two radii joined end to end.`],
        [R`The two bases of a cylinder are equal circles, so the other base also has diameter $6$ cm.`, R`This is the feature that identifies a cylinder.`],
      ], R`The diameter of the base is $6$ cm, and the two bases are equal.`],
      [R`The side surface of a cylinder with base radius $5$ cm is unrolled into a rectangle. How long is the rectangle? Use $3.14$ for pi.`, [
        [R`The length of the rectangle is exactly the perimeter of the circular base.`, R`When the rectangle is rolled up, its long side goes exactly once around the base.`],
        [R`The perimeter of the base is $5\times 2\times 3.14=31.4$ cm.`, R`The perimeter of a circle is the diameter times $3.14$, and the diameter is $5\times 2$.`],
      ], R`The length of the rectangle is $31.4$ cm.`],
    ],
    dr: [
      [R`A cylindrical milk tin has base diameter $8$ cm. What is the radius of the base in centimetres?`, R`The radius of the base is $4$ cm.`, R`The radius is half the diameter, so $8:2=4$.`],
      [R`The base of a cylinder is a circle of radius $2$ cm. How many centimetres is the perimeter of the base? Use $3.14$ for pi.`, R`The perimeter of the base is $12.56$ cm.`, R`The perimeter is $2\times 2\times 3.14=12.56$.`],
      [R`A cylindrical box $15$ cm tall has a base that is a circle of diameter $6$ cm. $3$ such boxes are placed in a row, base touching base. How many centimetres long is the row?`, R`The row is $45$ cm long.`, R`With base touching base, the length of the row is $3$ times the height, that is $3\times 15=45$.`],
      [R`About cylinders. Decide whether each statement is true or false.`, R`Statement a is true, b is false, c is true, d is false.`, R`A cylinder has two bases that are equal circles. The side surface is curved, so statement b is false. A radius of $3$ cm means a diameter of $6$ cm. A drink can is shaped like a cylinder, not a sphere.`, [], [R`A cylinder has two bases that are equal circles.`, R`The side surface of a cylinder is a flat surface.`, R`A base with radius $3$ cm has diameter $6$ cm.`, R`A soft drink can is shaped like a sphere.`]],
    ],
  },
  "hinh-cau-5": {
    s: R`A sphere is like a ball. Every point on its surface is the same distance from the centre, and that distance is the radius. A diameter passes through the centre and is twice the radius. Cutting a sphere with a plane gives a circle.`,
    w: R`Every point on the surface of a sphere is the same distance from the centre, and that distance is the radius. A line through the centre meets the surface at two points on opposite sides of the centre, each one radius away, so the diameter is twice the radius.`,
    p: R`Mixing up a sphere with a circle. A circle lies flat on paper, while a sphere is a solid; cutting a sphere with a plane gives a section that is a circle.`,
    ex: [
      [R`A spherical ball has diameter $24$ cm. What is its radius?`, [
        [R`The diameter is made of two radii joined through the centre.`, R`The diameter passes through the centre, so it splits into two equal parts.`],
        [R`The radius is $24:2=12$ cm.`, R`To find the radius, divide the diameter by $2$.`],
      ], R`The radius of the ball is $12$ cm.`],
      [R`A sphere fits snugly inside a cube-shaped box with edge $10$ cm. What is the radius of the sphere?`, [
        [R`The sphere fits snugly and touches the faces of the box, so its diameter equals the edge of the box, which is $10$ cm.`, R`Two opposite points of the sphere touch two opposite faces of the box.`],
        [R`The radius is $10:2=5$ cm.`, R`The radius is half the diameter.`],
      ], R`The radius of the sphere is $5$ cm.`],
    ],
    dr: [
      [R`A sphere has radius $7$ cm. What is its diameter in centimetres?`, R`The diameter is $14$ cm.`, R`The diameter is twice the radius, so $7\times 2=14$.`],
      [R`A sphere has diameter $30$ cm. What is its radius in centimetres?`, R`The radius is $15$ cm.`, R`The radius is half the diameter, so $30:2=15$.`],
      [R`Take $3$ spheres with the same radius $5$ cm, placed in a row, each touching the next, in a snug box. How many centimetres long must the box be at least?`, R`The box must be at least $30$ cm long.`, R`Each sphere takes one diameter, which is $5\times 2=10$ cm. Three spheres take $3\times 10=30$ cm.`],
      [R`An says: "The ball has radius $9$ cm, so its diameter is $9:2=4.5$ cm." Where is An wrong?`, R`The diameter must be twice the radius, that is $18$ cm.`, R`The diameter is two times the radius, so it is $9\times 2=18$ cm. An halved the number, which is how to go from the diameter to the radius.`, [], [R`The diameter must be twice the radius, that is $18$ cm.`, R`The diameter must be the radius plus $2$, that is $11$ cm.`, R`A ball has no diameter.`]],
    ],
  },
};
