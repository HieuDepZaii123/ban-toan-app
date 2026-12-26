/** Bản tiếng Anh của các bài bổ sung lớp 6 (lopNew06.ts). */
import type { LessonEn } from "./types.ts";

const R = String.raw;

export const gNew06En: Record<string, LessonEn> = {
  "tap-hop-6": {
    s: R`A set is a well-defined group of objects, and each object is an element. We write a set by listing its elements in curly brackets, separated by commas, as in $A=\{1;2;3\}$. Writing $2\in A$ is read "$2$ belongs to $A$", and writing $5\notin A$ is read "$5$ does not belong to $A$".`,
    w: R`A set is determined when we know clearly whether each object belongs to it. So each element is listed only once, and changing the order of listing does not change the set.`,
    p: R`Writing an element twice and counting both. The elements of a set are different from each other, so $\{1;2;2;3\}$ has only three elements, $1$, $2$ and $3$.`,
    ex: [
      [R`Write the set $A$ of natural numbers less than $5$ by listing its elements. How many elements does $A$ have?`, [
        [R`The natural numbers less than $5$ are $0$, $1$, $2$, $3$, $4$, so $A=\{0;1;2;3;4\}$.`, R`Natural numbers start at $0$, so $0$ is also an element of $A$.`],
        [R`Counting from $0$ to $4$ gives $4-0+1=5$ elements.`, R`From $a$ to $b$ there are $b-a+1$ consecutive natural numbers.`],
      ], R`The set $A=\{0;1;2;3;4\}$ has $5$ elements.`],
      [R`Let $B=\{2;4;6;8\}$. Fill in $\in$ or $\notin$: $6\ldots B$ and $5\ldots B$.`, [
        [R`The number $6$ is in the list of elements of $B$, so $6\in B$.`, R`The sign $\in$ is used when an object is an element of the set.`],
        [R`The number $5$ is not in the list, so $5\notin B$.`, R`The sign $\notin$ is used when an object is not an element of the set.`],
      ], R`We have $6\in B$ and $5\notin B$.`],
    ],
    dr: [
      [R`How many elements does the set of odd natural numbers less than $10$ have?`, R`It has $5$ elements.`, R`The set is $\{1;3;5;7;9\}$, which has $5$ odd numbers.`],
      [R`Let $D=\{1;3;5;7\}$. Which statement is true?`, R`The true statement is $5\in D$.`, R`The number $5$ is in $D$, so $5\in D$. The number $3$ is in $D$ and the number $4$ is not in $D$.`, [], [R`$3\notin D$`, R`$5\in D$`, R`$4\in D$`]],
      [R`How many elements does the set $E=\{x\in\mathbb{N}\mid 2<x\le 9\}$ have?`, R`It has $7$ elements.`, R`The elements are $3$, $4$, $5$, $6$, $7$, $8$, $9$. The number $2$ is not in $E$ because $x$ must be greater than $2$.`],
      [R`Let $A=\{0;2;4;6\}$. Decide whether each statement is true or false.`, R`Statement a is true, b is true, c is false, d is false.`, R`The set $A$ has $4$ elements, $0$, $2$, $4$ and $6$, so statement c is false. The number $0$ is an element of $A$, so $0\notin A$ is false.`, [], [R`We have $2\in A$.`, R`We have $3\notin A$.`, R`The set $A$ has $3$ elements.`, R`We have $0\notin A$.`]],
    ],
  },
  "ghi-so-6": {
    s: R`In the decimal system the value of a digit depends on its place, for example $\overline{abc}=a\cdot 100+b\cdot 10+c$. Roman numerals use the symbols I for $1$, V for $5$ and X for $10$. A smaller symbol after a larger one is added, and before it is subtracted, so VI is $6$ and IV is $4$.`,
    w: R`In the decimal system, a digit in a place to the left is worth $10$ times the same digit one place to the right. Roman numerals are written with symbols of fixed value, added when the smaller symbol comes after and subtracted when it comes before, so no digit $0$ is needed.`,
    p: R`Reading IV as $6$ or VI as $4$. A smaller symbol before a larger one is subtracted, so IV is $5-1=4$. After it, it is added, so VI is $5+1=6$.`,
    ex: [
      [R`Write the number $5\,207$ as a sum of the values of its places.`, [
        [R`The number $5\,207$ has $5$ thousands, $2$ hundreds, $0$ tens and $7$ units.`, R`Read each digit by its place, including the tens place that holds the digit $0$.`],
        [R`So $5\,207=5\cdot 1\,000+2\cdot 100+0\cdot 10+7$.`, R`Multiply each digit by the value of its place, then add.`],
      ], R`We have $5\,207=5\cdot 1\,000+2\cdot 100+0\cdot 10+7$.`],
      [R`Read the Roman numeral XXIV and write the number $19$ in Roman numerals.`, [
        [R`XXIV is made of XX, which is $20$, and IV, which is $5-1=4$, so XXIV equals $20+4=24$.`, R`The symbol I before V is subtracted, and equal X symbols are added.`],
        [R`We have $19=10+9$, and $9=10-1$ is written IX, so $19$ is written XIX.`, R`X before IX is added, and I before X is subtracted.`],
      ], R`XXIV equals $24$ and the number $19$ is written XIX.`],
    ],
    dr: [
      [R`How is the number $14$ written in Roman numerals?`, R`The number $14$ is written XIV.`, R`We have $14=10+4$, and $4$ is written IV, so $14$ is written XIV.`, [], ["XIV.", "XVI.", "IVX."]],
      [R`What is the value of the Roman numeral XXVII?`, R`The value is $27$.`, R`Two X symbols make $20$, the V symbol is $5$, two I symbols make $2$, and $20+5+2=27$.`],
      [R`From the digits $0$, $4$, $7$, using each once, form the largest three-digit number. Which number is it?`, R`It is the number $740$.`, R`The largest digit goes in the hundreds place, then the next largest in the tens place, so the largest number is $740$.`],
      [R`About Roman numerals. Decide whether each statement is true or false.`, R`Statement a is false, b is true, c is true, d is false.`, R`IV equals $5-1=4$, not $6$. XIX equals $10+9=19$ and XXX equals $30$. The number $4$ is written IV, not IIII.`, [], [R`IV equals $6$.`, R`XIX equals $19$.`, R`The number $30$ is written XXX.`, R`By the textbook rule, the correct way to write $4$ is IIII.`]],
    ],
  },
  "hinh-deu-ba-6": {
    s: R`An equilateral triangle has three equal sides and three equal angles. A square has four equal sides, four right angles, and two equal diagonals that meet at the midpoint of each. A regular hexagon has six equal sides and six equal angles; its three main diagonals meet at the centre and cut it into six equilateral triangles.`,
    w: R`Joining the centre of a regular hexagon to its six vertices gives six equal triangles. Each triangle has two sides that are the distance from the centre to a vertex and one side that is a side of the hexagon, and this distance equals the side of the hexagon, so these triangles are equilateral.`,
    p: R`Thinking that a main diagonal of a regular hexagon equals its side or three times its side. A main diagonal passes through the centre, so it equals two distances from the centre to a vertex, that is twice the side.`,
    ex: [
      [R`In square $ABCD$ the two diagonals meet at $O$ and $AC=12$ cm. Find $BD$, $OA$ and $OB$.`, [
        [R`The two diagonals of a square are equal, so $BD=AC=12$ cm.`, R`This is the property of a square about its two diagonals.`],
        [R`The diagonals meet at their midpoints, so $OA=OB=12:2=6$ cm.`, R`The meeting point is the midpoint of each diagonal, so each half is the same length.`],
      ], R`We have $BD=12$ cm and $OA=OB=6$ cm.`],
      [R`The regular hexagon $ABCDEF$ has centre $O$ and side $5$ cm. Find the length of the main diagonal $AD$.`, [
        [R`Triangle $OAB$ is equilateral, so $OA=AB=5$ cm.`, R`The three main diagonals cut a regular hexagon into six equilateral triangles.`],
        [R`The diagonal $AD$ passes through $O$, so $AD=OA+OD=5+5=10$ cm.`, R`The point $O$ lies between $A$ and $D$, and $OD$ is also equal to the side of the hexagon.`],
      ], R`The main diagonal $AD$ is $10$ cm long.`],
    ],
    dr: [
      [R`In a square the diagonals meet at $O$ and the diagonal $AC$ is $14$ cm long. How many centimetres is $OB$?`, R`The length $OB$ is $7$ cm.`, R`The diagonals are equal, so $BD=14$ cm, and $O$ is the midpoint, so $OB=14:2=7$.`],
      [R`A regular hexagon has centre $O$ and side $5$ cm. Join $O$ to two neighbouring vertices $A$ and $B$. How many centimetres is the perimeter of triangle $OAB$?`, R`The perimeter is $15$ cm.`, R`Triangle $OAB$ is equilateral with side $5$ cm, so its perimeter is $3\cdot 5=15$.`],
      [R`A regular hexagon has side $4$ cm. How many centimetres is the total length of its three main diagonals?`, R`The total is $24$ cm.`, R`Each main diagonal is $2\cdot 4=8$ cm long, so the three diagonals total $3\cdot 8=24$ cm.`],
      [R`About regular shapes. Decide whether each statement is true or false.`, R`Statement a is true, b is true, c is false, d is false.`, R`A regular hexagon with side $3$ cm has perimeter $6\cdot 3=18$ cm, not $9$ cm. The three main diagonals cut a regular hexagon into $6$ equilateral triangles, not $3$.`, [], [R`A regular hexagon has six equal sides.`, R`A square has two equal diagonals.`, R`A regular hexagon with side $3$ cm has perimeter $9$ cm.`, R`The three main diagonals cut a regular hexagon into $3$ equilateral triangles.`]],
    ],
  },
  "hinh-thang-can-6": {
    s: R`An isosceles trapezoid has two parallel bases, two equal legs and two equal diagonals. The perimeter is the sum of the four sides. The area is half the product of the sum of the bases and the height. The height is the segment perpendicular to both bases.`,
    w: R`An isosceles trapezoid has one axis of symmetry through the midpoints of the two bases. Folding along it makes the two legs coincide and the two diagonals coincide, so the legs are equal and the diagonals are equal.`,
    p: R`Using the leg as the height when finding the area. The height is the segment perpendicular to the bases and is shorter than the leg, as in a leg of $5$ cm with a height of only $4$ cm.`,
    ex: [
      [R`The isosceles trapezoid $ABCD$ has base $AB=6$ cm, base $CD=12$ cm and legs of $5$ cm. Find the perimeter.`, [
        [R`The two legs are equal, so $AD=BC=5$ cm.`, R`An isosceles trapezoid has two equal legs.`],
        [R`The perimeter is $6+12+5+5=28$ cm.`, R`The perimeter is the sum of the lengths of the four sides.`],
      ], R`The perimeter of the isosceles trapezoid is $28$ cm.`],
      [R`The same trapezoid has height $4$ cm. Find the area.`, [
        [R`The sum of the two bases is $6+12=18$ cm.`, R`The area formula uses the sum of the bases, not the legs.`],
        [R`The area is $18\cdot 4:2=36$ square centimetres.`, R`The area is the sum of the bases times the height, divided by $2$.`],
      ], R`The area of the isosceles trapezoid is $36$ square centimetres.`],
    ],
    dr: [
      [R`An isosceles trapezoid has bases $8$ cm and $14$ cm and legs of $5$ cm. How many centimetres is its perimeter?`, R`The perimeter is $32$ cm.`, R`Both legs are $5$ cm, so the perimeter is $8+14+5+5=32$.`],
      [R`An isosceles trapezoid has bases $10$ cm and $6$ cm and height $5$ cm. How many square centimetres is its area?`, R`The area is $40$ square centimetres.`, R`The sum of the bases is $16$, times the height $5$ gives $80$, and dividing by $2$ gives $40$.`],
      [R`An isosceles trapezoid has perimeter $40$ cm and bases $12$ cm and $18$ cm. How many centimetres long is each leg?`, R`Each leg is $5$ cm long.`, R`The bases total $12+18=30$ cm. The two equal legs total $40-30=10$ cm, so each leg is $5$ cm.`],
      [R`Lan calculates the area of an isosceles trapezoid with bases $4$ cm and $10$ cm and height $3$ cm as $(4+10)\cdot 3=42$ square centimetres. Where is Lan wrong?`, R`Lan forgot to divide by $2$, and the correct area is $21$ square centimetres.`, R`The formula is half the product of the sum of the bases and the height, so $42$ must be divided by $2$ to give $21$.`, [], [R`Lan forgot to divide by $2$, and the correct area is $21$ square centimetres.`, R`Lan must add the two legs.`, R`Lan must take $4\cdot 10\cdot 3=120$.`]],
    ],
  },
  "binh-hanh-thoi-6": {
    s: R`A parallelogram has opposite sides parallel and equal, opposite angles equal, and diagonals that meet at the midpoint of each. A rhombus is a parallelogram with four equal sides, and its two diagonals are perpendicular. The area of a rhombus is half the product of its diagonals.`,
    w: R`A diagonal cuts a parallelogram into two equal triangles, so opposite sides and opposite angles are equal. A rhombus has four equal sides, so each diagonal is an axis of symmetry, and the two diagonals are perpendicular.`,
    p: R`Thinking that the diagonals of every parallelogram are perpendicular. Only a rhombus has perpendicular diagonals; a general parallelogram only has diagonals that meet at their midpoints.`,
    ex: [
      [R`In parallelogram $ABCD$ the diagonals meet at $O$, with $AC=16$ cm and $BD=10$ cm. Find $OA$ and $OB$.`, [
        [R`The diagonals of a parallelogram meet at the midpoint of each.`, R`This is the property of a parallelogram about its diagonals.`],
        [R`So $OA=16:2=8$ cm and $OB=10:2=5$ cm.`, R`The midpoint cuts each diagonal into two equal parts.`],
      ], R`We have $OA=8$ cm and $OB=5$ cm.`],
      [R`Rhombus $ABCD$ has $AB=13$ cm, diagonal $AC=24$ cm and diagonal $BD=10$ cm. Find its perimeter and area.`, [
        [R`The four sides are equal, so the perimeter is $4\cdot 13=52$ cm.`, R`A rhombus has four equal sides.`],
        [R`The area is $24\cdot 10:2=120$ square centimetres.`, R`The area of a rhombus is half the product of the two diagonals.`],
      ], R`The perimeter of the rhombus is $52$ cm and its area is $120$ square centimetres.`],
    ],
    dr: [
      [R`In parallelogram $ABCD$ the diagonals meet at $O$ and $AC=18$ cm. How many centimetres is $OA$?`, R`The length $OA$ is $9$ cm.`, R`The point $O$ is the midpoint of $AC$, so $OA=18:2=9$.`],
      [R`Parallelogram $ABCD$ has $AB=7$ cm and $BC=4$ cm. How many centimetres is the sum $CD+DA$?`, R`The sum is $11$ cm.`, R`Opposite sides are equal, so $CD=AB=7$ cm and $DA=BC=4$ cm, and the sum is $7+4=11$.`],
      [R`Parallelogram $ABCD$ has perimeter $40$ cm and $AB=12$ cm. How many centimetres is $BC$?`, R`The length $BC$ is $8$ cm.`, R`Half the perimeter is $AB+BC=20$ cm, so $BC=20-12=8$.`],
      [R`About parallelograms and rhombuses. Decide whether each statement is true or false.`, R`Statement a is true, b is false, c is true, d is false.`, R`A rhombus is a parallelogram with four equal sides. The diagonals of a parallelogram are perpendicular only when it is a rhombus. A parallelogram with consecutive sides $6$ cm and $4$ cm has perimeter $(6+4)\cdot 2=20$ cm.`, [], [R`A rhombus is a parallelogram with four equal sides.`, R`The two diagonals of a parallelogram are always perpendicular.`, R`The two diagonals of a rhombus meet at the midpoint of each.`, R`A parallelogram with consecutive sides $6$ cm and $4$ cm has perimeter $10$ cm.`]],
    ],
  },
  "doi-xung-tam-6": {
    s: R`Two points $A$ and $A'$ are symmetric about the point $O$ if $O$ is the midpoint of the segment $AA'$. A shape has centre of symmetry $O$ if every point of the shape has its symmetric point about $O$ also in the shape. Parallelograms, rectangles, rhombuses, squares, regular hexagons and circles have a centre of symmetry.`,
    w: R`Symmetry about the centre $O$ sends each vertex to an opposite vertex, the same distance from $O$. The vertices must pair up, so the number of vertices is even, and a triangle has $3$ vertices so it cannot have a centre of symmetry.`,
    p: R`Mixing up a centre of symmetry with an axis of symmetry. An axis is a line to fold along, while a centre is a point to turn a half turn about; an isosceles trapezoid has an axis but no centre of symmetry.`,
    ex: [
      [R`The point $A$ is $4$ cm from the centre $O$. The point $A'$ is symmetric to $A$ about $O$. Find $OA'$ and $AA'$.`, [
        [R`The point $O$ is the midpoint of $AA'$, so $OA'=OA=4$ cm.`, R`A midpoint is the same distance from both ends of the segment.`],
        [R`The points $A$, $O$, $A'$ are collinear with $O$ in the middle, so $AA'=4+4=8$ cm.`, R`The length of the whole segment is the sum of its two halves.`],
      ], R`We have $OA'=4$ cm and $AA'=8$ cm.`],
      [R`In parallelogram $ABCD$ we have $AC=14$ cm, and $O$ is the intersection of the diagonals. Which point is symmetric to $A$ about $O$? Find $OC$.`, [
        [R`The point $O$ is the midpoint of $AC$, so $C$ is the point symmetric to $A$ about $O$.`, R`The diagonals of a parallelogram meet at the midpoint of each.`],
        [R`So $OC=OA=14:2=7$ cm.`, R`Two points symmetric about $O$ are the same distance from $O$.`],
      ], R`The point symmetric to $A$ is $C$ and $OC=7$ cm.`],
    ],
    dr: [
      [R`The point $M$ is $6$ cm from the centre $O$. The point $M'$ is symmetric to $M$ about $O$. How many centimetres is $MM'$?`, R`The length $MM'$ is $12$ cm.`, R`We have $OM'=OM=6$ cm and $O$ lies between $M$ and $M'$, so $MM'=6+6=12$.`],
      [R`The point $B$ is symmetric to the point $A$ about $O$ and $AB=18$ cm. How many centimetres is $OA$?`, R`The length $OA$ is $9$ cm.`, R`The point $O$ is the midpoint of $AB$, so $OA=18:2=9$.`],
      [R`Which of these shapes has no centre of symmetry?`, R`The equilateral triangle has no centre of symmetry.`, R`The vertices must pair up as symmetric points about the centre. A triangle has $3$ vertices, an odd number, so they cannot all be paired.`, [], ["The rectangle.", "The rhombus.", "The equilateral triangle."]],
      [R`About central symmetry. Decide whether each statement is true or false.`, R`Statement a is true, b is false, c is true, d is false.`, R`A circle has its centre as a centre of symmetry. An equilateral triangle has $3$ vertices, so it has no centre of symmetry. A regular hexagon has $6$ vertices that pair up as $3$ pairs about the centre. An isosceles trapezoid has an axis of symmetry but no centre of symmetry.`, [], [R`A circle has its centre as a centre of symmetry.`, R`An equilateral triangle has a centre of symmetry.`, R`A regular hexagon has the intersection of its three main diagonals as a centre of symmetry.`, R`An isosceles trapezoid has a centre of symmetry.`]],
    ],
  },
};
