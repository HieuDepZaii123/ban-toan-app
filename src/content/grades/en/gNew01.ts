/** Bản tiếng Anh của các bài mới lớp 1 (lopNew01.ts). */
import type { LessonEn } from "./types.ts";

const R = String.raw;

export const gNew01En: Record<string, LessonEn> = {
  "so-11-20": {
    s: R`Ten sticks tied together make one ten. The number $14$ is $1$ ten and $4$ single sticks. The numbers from $11$ to $19$ all have $1$ ten and a few single sticks. The number $20$ has $2$ tens and no single sticks.`,
    w: R`Ten ones are tied into one ten, so the numbers from $11$ to $19$ are $1$ ten and a few ones. When there are $10$ single ones, we tie another ten, so after $19$ comes $20$ with $2$ tens.`,
    p: R`Reading the two digits the wrong way round, such as taking $14$ for $41$. The left digit shows the tens and the right digit shows the ones.`,
    ex: [
      [R`How many tens and how many ones are in the number $16$?`, [
        [R`The digit $1$ is in the tens place and the digit $6$ is in the ones place.`, R`The digit on the left shows the tens and the digit on the right shows the ones.`],
        [R`So $16$ is $1$ ten and $6$ ones, written $16=10+6$.`, R`One ten is $10$, so $1$ ten and $6$ ones make $10+6$.`],
      ], R`The number $16$ is $1$ ten and $6$ ones.`],
      [R`Write the number made of $1$ ten and $9$ ones. What number do we get when we add $1$ to it?`, [
        [R`The number made of $1$ ten and $9$ ones is $10+9=19$.`, R`One ten is $10$, and $9$ more ones make $19$.`],
        [R`Adding $1$ to $19$ gives $19+1=20$.`, R`With $10$ ones we tie $1$ more ten, so there are $2$ tens, which is $20$.`],
      ], R`The number is $19$, and adding $1$ gives $20$.`],
    ],
    dr: [
      [R`Which number is made of $1$ ten and $7$ ones?`, R`It is the number $17$.`, R`One ten is $10$, and $7$ more ones make $10+7=17$.`],
      [R`How many tens are in the number $20$?`, R`There are $2$ tens.`, R`Each ten is $10$ and $20=10+10$, so there are two tens.`],
      [R`Keep counting: $17;\ 18;\ 19;\ \dots$ Which number comes next?`, R`The next number is $20$.`, R`Counting on one more gives $19+1=20$, a number with $2$ tens.`],
      [R`Ha has one bundle of $10$ sticks and $4$ single sticks. Consider these statements:`, R`Statement a is true, b is false, c is true, d is false.`, R`One bundle of ten and $4$ single sticks make $10+4=14$ sticks, which is $1$ ten, not $4$ tens. Adding $6$ sticks gives $14+6=20$ sticks, exactly $2$ tens. The number $41$ has $4$ tens, so it differs from $14$.`, [], [
        R`Ha has $14$ sticks.`,
        R`The number $14$ has $4$ tens.`,
        R`Adding $6$ more single sticks gives Ha exactly $2$ tens of sticks.`,
        R`The number $41$ and the number $14$ are the same number.`,
      ]],
    ],
  },
  "cong-tru-20": {
    s: R`To add across $10$, first make $10$. For example $8+5$: take $2$ from the $5$ to join $8$ and make $10$, leaving $3$, so $8+5=10+3=13$. To subtract across $10$, first go back to $10$ and then subtract the rest: $14-6$ is $14-4=10$, then $10-2=8$.`,
    w: R`Splitting a number to make $10$ makes mental sums easier, and the result does not change because we only split the number and put it back together. Subtraction works the same way: go down to $10$ first and then take away the rest.`,
    p: R`Forgetting the rest after splitting, such as taking away $4$ and then $4$ again. After splitting $6=4+2$, each part is used exactly once.`,
    ex: [
      [R`Work out $8+5$.`, [
        [R`Split $5=2+3$ so that $2$ joins $8$ to make $10$.`, R`The number $8$ needs $2$ more to make $10$, so we take $2$ from the $5$.`],
        [R`We have $8+5=8+2+3=10+3=13$.`, R`Ten and three make thirteen, because that is $1$ ten and $3$ ones.`],
      ], R`So $8+5=13$.`],
      [R`Work out $15-7$.`, [
        [R`Split $7=5+2$ so that we subtract $5$ and go back to $10$ first.`, R`Fifteen take away $5$ is exactly $10$, which is easy to continue from.`],
        [R`We have $15-7=15-5-2=10-2=8$.`, R`Ten take away two leaves eight, since we remove $2$ sticks from $10$.`],
      ], R`So $15-7=8$.`],
    ],
    dr: [
      [R`Work out $9+4$.`, R`The result is $13$.`, R`Nine plus $1$ is $10$, and $3$ more gives $10+3=13$.`],
      [R`Work out $13-5$.`, R`The result is $8$.`, R`Thirteen take away $3$ is $10$, and take away $2$ more leaves $8$.`],
      [R`Mai has $7$ sweets. Lan gives Mai $6$ more. How many sweets does Mai have in all?`, R`Mai has $13$ sweets.`, R`Giving more means adding: $7+6$, so $7+3=10$ and $3$ more gives $13$.`],
      [R`Binh works out $14-6$ like this: $14-4=10$, then $10-4=6$. What is the correct result of $14-6$?`, R`The correct result is $8$.`, R`We must split $6=4+2$, so after taking away $4$ we still take away $2$: $10-2=8$. Binh took away $4$ again and got $6$. Stopping at $10$ has not taken away enough.`, [], [R`$8$`, R`$6$`, R`$10$`]],
    ],
  },
  "khoi-hop-lap-phuong": {
    s: R`A pencil box and a brick are shaped like cuboids. A dice is shaped like a cube. Both solids have $6$ faces. All the faces of a cube are identical squares.`,
    w: R`A cuboid and a cube both have a top face, a bottom face and four faces around the sides, so they have $6$ faces. A cube is more special because all six faces are equal squares.`,
    p: R`Mixing up a flat shape with a solid. A square can only be drawn on paper, while a cube can be held in the hand and has $6$ faces.`,
    ex: [
      [R`Here are some objects: a pencil box, a dice and a ball. Which object is shaped like a cube? Which object is shaped like a cuboid?`, [
        [R`The dice has faces that are all squares, so it is shaped like a cube.`, R`A cube has faces that are equal squares.`],
        [R`The pencil box has rectangular faces, so it is shaped like a cuboid. The ball is round, so it is neither of these solids.`, R`A cuboid has rectangular faces, while a ball has no flat faces.`],
      ], R`The dice is shaped like a cube and the pencil box is shaped like a cuboid.`],
      [R`A gift box is shaped like a cube. How many faces do two such gift boxes have in all?`, [
        [R`Each box has $6$ faces: the top, the bottom and four faces around the sides.`, R`Counting the faces gives $4+2=6$.`],
        [R`Two boxes have $6+6=12$ faces in all.`, R`The two boxes are the same, so we add the number of faces of one box twice.`],
      ], R`Two gift boxes have $12$ faces in all.`],
    ],
    dr: [
      [R`How many faces does a dice have?`, R`A dice has $6$ faces.`, R`A cube has a top face, a bottom face and four faces around the sides, $6$ faces in all.`],
      [R`There are $2$ pencil boxes shaped like cuboids. Each box has $6$ faces. How many faces do the two boxes have in all?`, R`They have $12$ faces in all.`, R`The two boxes are the same, so we add $6+6=12$ faces.`],
      [R`Here are some objects: a dice, a pencil box, a ball and a brick. How many objects are shaped like a cube or a cuboid?`, R`There are $3$ objects: the dice, the pencil box and the brick.`, R`The dice is a cube, the pencil box and the brick are cuboids and the ball is neither, so there are $1+2=3$ objects.`],
      [R`Consider these statements about cubes and cuboids:`, R`Statement a is true, b is false, c is true, d is false.`, R`Both solids have $6$ faces, not $4$ faces. All the faces of a cube are squares. A ball is round, so it is not shaped like a cube.`, [], [
        R`A cube has $6$ faces.`,
        R`A cuboid has $4$ faces.`,
        R`All the faces of a cube are squares.`,
        R`A ball is shaped like a cube.`,
      ]],
    ],
  },
  "dai-ngan": {
    s: R`To find out which object is longer, put the two objects side by side with one end level. The object that sticks out is longer and the other is shorter. When we measure with a ruler, the bigger the number of centimetres, the longer the object.`,
    w: R`When two objects are put side by side with one end level, the part that sticks out is exactly how much longer one is than the other. Comparing the two numbers of centimetres gives the same result.`,
    p: R`Choosing the wrong operation. If the object we want is shorter than the known one we subtract, and if it is longer we add; doing it the other way round gives an impossible result.`,
    ex: [
      [R`A pencil is $9$ centimetres long and a pen is $6$ centimetres long. Which one is longer? How many centimetres longer?`, [
        [R`The number $9$ is greater than $6$, so the pencil is longer than the pen.`, R`When both are measured in centimetres, the greater number means the longer object.`],
        [R`The pencil is $9-6=3$ centimetres longer than the pen.`, R`The part that sticks out of the longer pencil is the difference of the two lengths.`],
      ], R`The pencil is $3$ centimetres longer than the pen.`],
      [R`A red string is $8$ centimetres long. A green string is $3$ centimetres shorter than the red string. How long is the green string?`, [
        [R`The green string is shorter, so it is $3$ centimetres less than the red string.`, R`Shorter means having less length, so we subtract.`],
        [R`The green string is $8-3=5$ centimetres long.`, R`Take the length of the red string and remove the part that is shorter.`],
      ], R`The green string is $5$ centimetres long.`],
    ],
    dr: [
      [R`Ruler A is $12$ centimetres long and ruler B is $7$ centimetres long. How many centimetres longer is ruler A than ruler B?`, R`Ruler A is $5$ centimetres longer than ruler B.`, R`To find how much longer, take the smaller number from the larger: $12-7=5$.`],
      [R`A pen is $10$ centimetres long. A rubber is $6$ centimetres shorter than the pen. How long is the rubber?`, R`The rubber is $4$ centimetres long.`, R`It is $6$ centimetres shorter, so $10-6=4$ centimetres.`],
      [R`A green string is $9$ centimetres long. A red string is $4$ centimetres longer than the green string. How long is the red string?`, R`The red string is $13$ centimetres long.`, R`It is $4$ centimetres longer, so $9+4=13$ centimetres.`],
      [R`A string is $15$ centimetres long. A piece $6$ centimetres long is cut off. Ha works out that the rest is $15+6=21$ centimetres long. How long is the rest really?`, R`The rest is $9$ centimetres long.`, R`Cutting off means taking away, so we subtract: $15-6=9$. Ha added and got $21$, which is wrong because the rest cannot be longer than the whole string.`, [], [R`$9$ centimetres.`, R`$21$ centimetres.`, R`$8$ centimetres.`]],
    ],
  },
  "vi-tri": {
    s: R`To say where something is, we use the words above, below, on the left and on the right. A bird sits above on a branch and a fish swims below in the water. When we look at a picture, the left is the side of the viewer's left hand. To find the place in a row, count from one end of the row.`,
    w: R`Left and right depend on which way the viewer faces, while above and below depend on height. Counting the place from one end of a row and then subtracting tells how many objects are on the other side.`,
    p: R`Counting the object we are looking at as well. An object in place $4$ from the left has only $3$ objects on its left, not $4$ objects.`,
    ex: [
      [R`There are $5$ books in a row on a shelf. The Maths book is the $2$nd from the left. How many books are on the right of the Maths book?`, [
        [R`The Maths book is $2$nd from the left, so only $1$ book is before it.`, R`Counting from the left: the first book, then the Maths book.`],
        [R`The number of books on the right is $5-2=3$ books.`, R`Take the books on the left and the Maths book away from $5$ books and the books on the right are left.`],
      ], R`There are $3$ books on the right of the Maths book.`],
      [R`A building has $4$ floors. An lives on the top floor. Binh lives $2$ floors below An. Which floor does Binh live on?`, [
        [R`The top floor is floor $4$.`, R`A building with $4$ floors has its highest floor numbered $4$.`],
        [R`$2$ floors below is floor $4-2=2$.`, R`Going down one floor lowers the number by $1$ and going down two floors lowers it by $2$.`],
      ], R`Binh lives on floor $2$.`],
    ],
    dr: [
      [R`$4$ children stand in a row. Ha stands first on the left. Which place from the left is the child at the far right?`, R`The child is in place $4$.`, R`Ha is first and there are $3$ more children, so the last child is in place $1+3=4$.`],
      [R`A row has $6$ chairs. Lan's chair is the $4$th from the left. How many chairs are on the right of Lan's chair?`, R`There are $2$ chairs.`, R`Take away $4$ chairs from the left, including Lan's, and $6-4=2$ chairs are on the right.`],
      [R`A row has $7$ children. Nam stands $3$rd from the left and Hoa stands $3$rd from the right. How many children are between Nam and Hoa?`, R`There is $1$ child between them.`, R`Take away $3$ children from the left and $3$ from the right out of $7$, and $7-3-3=1$ child is in the middle.`],
      [R`A building has $5$ floors and Mai lives on floor $3$. Consider these statements:`, R`Statement a is true, b is false, c is true, d is false.`, R`The floor with the greater number is higher. Above floor $3$ there are floors $4$ and $5$, which is $5-3=2$ floors. Below floor $3$ there are floors $1$ and $2$, which is $3-1=2$ floors, not $3$ floors.`, [], [
        R`Floor $4$ is above floor $3$.`,
        R`Floor $2$ is above floor $3$.`,
        R`There are $2$ floors above floor $3$.`,
        R`There are $3$ floors below floor $3$.`,
      ]],
    ],
  },
};
