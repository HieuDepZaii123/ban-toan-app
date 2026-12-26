/** Bản tiếng Anh của các bài mới lớp 2 (lopNew02.ts). */
import type { LessonEn } from "./types.ts";

const R = String.raw;

export const gNew02En: Record<string, LessonEn> = {
  "duong-thang-cong": {
    s: R`The edge of a ruler shows a straight line, because it does not bend. A winding string and a rainbow show curves. Every line in a picture is either a straight line or a curve.`,
    w: R`A straight line never changes direction, while a curve is a line that is not straight and may bend in several places, so each line is only one of the two kinds. That is why the number of curves is the total number of lines minus the number of straight lines.`,
    p: R`Thinking that a slanted line is a curve. A line that is slanted but not bent is still a straight line.`,
    ex: [
      [R`There are $4$ objects: a table edge, a tight straight string, a rainbow and a bracelet. Which objects show a straight line and which show a curve?`, [
        [R`The table edge and the tight straight string do not bend, so they show straight lines.`, R`A straight line goes straight and does not bend to either side.`],
        [R`The rainbow and the bracelet are bent, so they show curves. There are $4-2=2$ curved objects.`, R`A curve is a line that is bent and not straight.`],
      ], R`The table edge and the string are straight lines, and the rainbow and the bracelet are curves.`],
      [R`A drawing has $7$ lines, and $4$ of them are straight lines. How many curves does the drawing have?`, [
        [R`The number of curves is the total number of lines minus the number of straight lines.`, R`Each line is either straight or curved, and no line is both.`],
        [R`There are $7-4=3$ curves.`, R`Taking the straight lines from all the lines leaves the curves.`],
      ], R`The drawing has $3$ curves.`],
    ],
    dr: [
      [R`A drawing has $6$ lines, and $2$ of them are curves. How many straight lines does it have?`, R`The drawing has $4$ straight lines.`, R`Each line is straight or curved, so we take $6-2=4$ straight lines.`],
      [R`Mai draws $3$ straight lines and $5$ curves. How many lines does Mai draw in all?`, R`Mai draws $8$ lines in all.`, R`Putting the straight lines and the curves together gives $3+5=8$ lines.`],
      [R`At first there are $9$ strokes on the board. The teacher rubs out $3$ curves and $4$ curves are left. How many straight lines were there?`, R`At first there were $2$ straight lines.`, R`At first there were $4+3=7$ curves, so the number of straight lines is $9-7=2$.`],
      [R`Consider these statements about straight lines and curves:`, R`Statement a is true, b is false, c is true, d is false.`, R`The edge of a ruler is straight, so it shows a straight line, while the rim of a plate is round, so it is a curve. A curve is a line that is bent. Any two points can always be joined by a straight line.`, [], [
        R`The edge of a ruler shows a straight line.`,
        R`A curve is a line that is not bent.`,
        R`Two given points can be joined by a straight line.`,
        R`The rim of a round plate shows a straight line.`,
      ]],
    ],
  },
  "ba-diem-thang-hang": {
    s: R`Three points that lie on one straight line are called three collinear points. To test them, put the edge of a ruler through two points and see whether the third point touches the edge. If the three points are not collinear, joining them gives a triangle.`,
    w: R`Three collinear points lie on one straight line, so when the middle point is between the other two, the two small segments join to form the big segment. That is why the big length is the sum of the two small lengths.`,
    p: R`Subtracting instead of adding when finding the whole segment. To find the segment joining the two outer points we add; we subtract only when we know the whole segment and look for a part of it.`,
    ex: [
      [R`The points $A$, $B$, $C$ are collinear and $B$ is between $A$ and $C$. The segment $AB$ is $3$ centimetres long and the segment $BC$ is $4$ centimetres long. How long is the segment $AC$?`, [
        [R`The points are collinear and $B$ is between them, so the segment $AC$ is the segment $AB$ joined to the segment $BC$.`, R`The three points lie on one line and $B$ is in the middle, so the two segments join end to end.`],
        [R`The segment $AC$ is $3+4=7$ centimetres long.`, R`The length of the whole segment is the sum of the lengths of the two small segments.`],
      ], R`The segment $AC$ is $7$ centimetres long.`],
      [R`Draw three points $M$, $N$, $P$ that are not collinear, then join each pair of points with a ruler. What shape do we get and how many segments are there?`, [
        [R`The points are not collinear, so joining each pair gives a triangle.`, R`The three points do not lie on one straight line, so the segments make three sides.`],
        [R`The pairs are $MN$, $NP$ and $PM$, so there are $1+1+1=3$ segments.`, R`Each pair of points gives one segment, and there are three pairs.`],
      ], R`We get a triangle with $3$ segments.`],
    ],
    dr: [
      [R`The points $A$, $B$, $C$ are collinear and $B$ is in the middle. The segment $AB$ is $5$ centimetres long and the segment $BC$ is $2$ centimetres long. How long is the segment $AC$?`, R`The segment $AC$ is $7$ centimetres long.`, R`The segment $AC$ is made of two segments joined end to end, so $AC=5+2=7$ centimetres.`],
      [R`The points $A$, $B$, $C$ are collinear and $B$ is between $A$ and $C$. The segment $AC$ is $9$ centimetres long and the segment $AB$ is $4$ centimetres long. How long is the segment $BC$?`, R`The segment $BC$ is $5$ centimetres long.`, R`Taking the segment $AB$ from the whole segment $AC$ leaves the segment $BC$: $9-4=5$ centimetres.`],
      [R`The four points $A$, $B$, $C$, $D$ lie on one line in that order. The segment $AB$ is $2$ centimetres, the segment $BC$ is $3$ centimetres and the segment $CD$ is $4$ centimetres long. How long is the segment $AD$?`, R`The segment $AD$ is $9$ centimetres long.`, R`The three segments join end to end on one line, so $AD=2+3+4=9$ centimetres.`],
      [R`The points $A$, $B$, $C$ are collinear and $B$ is in the middle. The segment $AB$ is $6$ centimetres long and the segment $BC$ is $3$ centimetres long. Consider these statements:`, R`Statement a is true, b is false, c is true, d is false.`, R`The points are collinear with $B$ in the middle, so $AC=6+3=9$ centimetres, and taking $6-3=3$ is a mistake. Collinear points lie on one straight line, so joining them does not make a triangle.`, [], [
        R`The segment $AC$ is $9$ centimetres long.`,
        R`The segment $AC$ is $3$ centimetres long.`,
        R`The points $A$, $B$, $C$ lie on one straight line.`,
        R`Joining the points $A$, $B$, $C$ gives a triangle.`,
      ]],
    ],
  },
  "ngay-thang": {
    s: R`A year has $12$ months. Some months have $30$ days and some have $31$ days, and only month $2$ has $28$ or $29$ days. A week has $7$ days. To find how many days are left in the month, take today's date away from the last day of the month.`,
    w: R`The last day of a month has the same number as the number of days in that month, so the days left from today are the difference of the two numbers. A week has $7$ days, so after every $7$ days the day of the week repeats.`,
    p: R`Thinking that every month has $30$ days. Remember that months $4$, $6$, $9$ and $11$ have $30$ days, month $2$ has fewer, and the other months have $31$ days.`,
    ex: [
      [R`Today is the $14$th of month $6$. Month $6$ has $30$ days. How many days are left from today to the end of month $6$?`, [
        [R`The last day of month $6$ is the $30$th, and today is the $14$th.`, R`Month $6$ has $30$ days, so its last day is day $30$.`],
        [R`The number of days left is $30-14=16$ days.`, R`Take today's date away from the last day of the month.`],
      ], R`There are $16$ days left until the end of month $6$.`],
      [R`Today is Wednesday the $9$th. What day of the week and which date is it two weeks later?`, [
        [R`Two weeks are $7+7=14$ days.`, R`A week has $7$ days, so two weeks are two lots of $7$ days.`],
        [R`After $14$ days the date is $9+14=23$, and it is still Wednesday.`, R`After exactly two weeks the day of the week is the same and only the date goes up.`],
      ], R`Two weeks later it is Wednesday the $23$rd.`],
    ],
    dr: [
      [R`Month $7$ has $31$ days. Today is the $20$th of month $7$. How many days are left until the end of month $7$?`, R`There are $11$ days left.`, R`Take today's date away from the last day of the month: $31-20=11$ days.`],
      [R`A year has $12$ months. This year $5$ months have gone. How many months are left in the year?`, R`There are $7$ months left.`, R`Taking the $5$ months that have gone from $12$ months leaves $7$ months.`],
      [R`Month $6$ has $30$ days and month $7$ has $31$ days. How many days do the two months have in all?`, R`The two months have $61$ days in all.`, R`Putting the days of the two months together gives $30+31=61$ days.`],
      [R`Today is Monday the $3$rd of a month that has $30$ days. Consider these statements:`, R`Statement a is true, b is false, c is true, d is false.`, R`One week later is the date $3+7=10$, still a Monday. The $8$th is $5$ days after the $3$rd, so it is a Saturday, not a Friday. From the $3$rd to the end of the month there are $30-3=27$ days. Months do not all have the same number of days.`, [], [
        R`Next Monday is the $10$th.`,
        R`The $8$th is a Friday.`,
        R`From the $3$rd to the end of the month there are $27$ days left.`,
        R`Every month has $31$ days.`,
      ]],
    ],
  },
};
