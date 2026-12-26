/** Bản tiếng Anh của các bài mới lớp 3 (lopNew03.ts). */
import type { LessonEn } from "./types.ts";

const R = String.raw;

export const gNew03En: Record<string, LessonEn> = {
  "goc-vuong": {
    s: R`A right angle is the angle where two sides meet squarely, like the corner of a sheet of paper or of the board. Use a set square to test it: an angle that fits the corner of the set square exactly is a right angle. An angle that does not fit is not a right angle.`,
    w: R`A set square has one true right angle, so putting an angle against it compares the two angles directly. Fitting means equal, and a gap or an overlap means the angle is not a right angle.`,
    p: R`Judging by eye and then deciding. An angle slightly sharper or wider still looks close to a right angle, so we must test it with a set square.`,
    ex: [
      [R`A rectangle has $4$ right angles. A triangle has $1$ right angle. How many right angles do one such rectangle and one such triangle have in all?`, [
        [R`The rectangle has $4$ right angles and the triangle has $1$ right angle.`, R`All four angles of the rectangle fit the set square.`],
        [R`In all there are $4+1=5$ right angles.`, R`Putting the right angles of the two shapes together is an addition.`],
      ], R`There are $5$ right angles in all.`],
      [R`Mai tests $5$ corners of a picture with a set square. $3$ corners fit the set square. How many corners are not right angles?`, [
        [R`An angle that fits the set square is a right angle, so there are $3$ right angles.`, R`The corner of a set square is a right angle, so fitting it means being a right angle too.`],
        [R`The other angles are not right angles: $5-3=2$ angles.`, R`Each angle is right or not right, so take the right angles from the total.`],
      ], R`There are $2$ angles that are not right.`],
    ],
    dr: [
      [R`How many right angles does a rectangle have?`, R`A rectangle has $4$ right angles.`, R`All four angles of a rectangle fit the set square, so they are all right angles.`],
      [R`A shape has $4$ angles and $3$ of them are not right angles. How many right angles does the shape have?`, R`The shape has $1$ right angle.`, R`Taking $3$ angles that are not right from $4$ angles leaves $1$ right angle.`],
      [R`In the classroom there are three rectangular objects: a sheet of paper, a table top and a window. Each shape has $4$ right angles. How many right angles do the three objects have in all?`, R`There are $12$ right angles in all.`, R`The three shapes have the same number of angles, so we work out $3\times4=12$ right angles.`],
      [R`Nam tests $4$ angles of a shape with a set square: $1$ angle fits and $3$ angles leave a gap. Nam says the shape has $3$ right angles. How many right angles does the shape really have?`, R`The shape has $1$ right angle.`, R`Only an angle that fits the set square is a right angle, and only $1$ angle fits. The three angles with a gap are not right angles, and Nam counted the gaps by mistake.`, [], [R`$1$ right angle.`, R`$3$ right angles.`, R`$4$ right angles.`]],
    ],
  },
  "hinh-chu-nhat-vuong": {
    s: R`A rectangle has $4$ right angles, two equal long sides and two equal short sides. A square has $4$ right angles and $4$ equal sides. A square is a rectangle whose four sides are equal.`,
    w: R`A rectangle has four right angles, so its opposite sides are parallel and equal in length. When all four sides are equal, that rectangle is exactly a square.`,
    p: R`Thinking that every rectangle has four equal sides. Only the opposite sides are equal; four equal sides make a square.`,
    ex: [
      [R`In the rectangle $ABCD$ the side $AB$ is $8$ centimetres long and the side $BC$ is $5$ centimetres long. How many centimetres longer is the side $CD$ than the side $AD$?`, [
        [R`Opposite sides are equal, so $CD=AB=8$ centimetres and $AD=BC=5$ centimetres.`, R`In a rectangle the two opposite sides always have the same length.`],
        [R`The side $CD$ is $8-5=3$ centimetres longer than the side $AD$.`, R`To find how much longer, take the smaller number from the larger.`],
      ], R`The side $CD$ is $3$ centimetres longer than the side $AD$.`],
      [R`A square has sides $6$ centimetres long. How many centimetres long are three sides of the square in all?`, [
        [R`A square has $4$ equal sides and each side is $6$ centimetres long.`, R`Four equal sides are a feature of a square.`],
        [R`Three sides are $6\times3=18$ centimetres long.`, R`The three sides are equal, so multiply the length of one side by $3$.`],
      ], R`Three sides are $18$ centimetres long in all.`],
    ],
    dr: [
      [R`A rectangle has length $9$ centimetres and width $4$ centimetres. How many centimetres longer is the length than the width?`, R`The length is $5$ centimetres longer than the width.`, R`To find how much longer, take the smaller number from the larger: $9-4=5$.`],
      [R`A square has sides $5$ centimetres long. How many centimetres long are two neighbouring sides of the square in all?`, R`The two sides are $10$ centimetres long in all.`, R`The two sides of a square are equal, so $5\times2=10$ centimetres.`],
      [R`A rectangular card has a long side of $12$ centimetres and a short side of $8$ centimetres. A square with sides of $8$ centimetres is cut off at one end. How many centimetres long is the rest of the long side?`, R`The rest is $4$ centimetres long.`, R`After cutting off a square with sides of $8$ centimetres, the long side of $12$ centimetres has $12-8=4$ centimetres left.`],
      [R`Consider these statements about rectangles and squares:`, R`Statement a is true, b is false, c is true, d is false.`, R`A square has $4$ equal sides and $4$ right angles. A rectangle also has $4$ right angles, but only its opposite sides are equal, so not every rectangle is a square.`, [], [
        R`A square has $4$ equal sides.`,
        R`Every rectangle has $4$ equal sides.`,
        R`A rectangle has $4$ right angles.`,
        R`Every rectangle is a square.`,
      ]],
    ],
  },
  "gap-giam": {
    s: R`Multiplying a number by $3$ makes it $3$ times as big. Dividing a number by $3$ makes it $3$ times smaller. Ha has $4$ sweets and Lan has $3$ times as many as Ha, so Lan has $4\times3=12$ sweets. Making $12$ become $3$ times smaller gives $12:3=4$.`,
    w: R`Making a number several times bigger is adding it to itself again and again, which is multiplication. Making a number several times smaller is splitting it into equal parts, which is division.`,
    p: R`Mixing up making a number several times smaller with taking away some units. Making it $4$ times smaller is dividing by $4$, while taking away $4$ is subtracting $4$.`,
    ex: [
      [R`Binh has $6$ marbles. Ha has $4$ times as many marbles as Binh. How many marbles does Ha have?`, [
        [R`$4$ times as many means we multiply the number of Binh's marbles by $4$.`, R`Making a number several times bigger means multiplying it by that number of times.`],
        [R`Ha has $6\times4=24$ marbles.`, R`Four times $6$ marbles is $6\times4$.`],
      ], R`Ha has $24$ marbles.`],
      [R`A red rope is $20$ metres long. The length of a green rope is the length of the red rope made $5$ times smaller. How long is the green rope?`, [
        [R`Making it $5$ times smaller means dividing the length of the red rope by $5$.`, R`Making a number several times smaller means dividing it by that number of times.`],
        [R`The green rope is $20:5=4$ metres long.`, R`Splitting $20$ metres into $5$ equal parts gives $4$ metres in each part.`],
      ], R`The green rope is $4$ metres long.`],
    ],
    dr: [
      [R`What number do we get by making $7$ become $3$ times bigger?`, R`We get the number $21$.`, R`Making it $3$ times bigger is multiplying by $3$: $7\times3=21$.`],
      [R`What number do we get by making $18$ become $3$ times smaller?`, R`We get the number $6$.`, R`Making it $3$ times smaller is dividing by $3$: $18:3=6$.`],
      [R`An's family keeps $5$ hens. The number of ducks is $4$ times the number of hens. The number of geese is the number of ducks made $2$ times smaller. How many geese does An's family keep?`, R`An's family keeps $10$ geese.`, R`The number of ducks is $5\times4=20$, and then the number of geese is $20:2=10$.`],
      [R`Hoa works out that making $24$ become $4$ times smaller gives $24-4=20$. What is the correct result?`, R`The correct result is $6$.`, R`Making a number $4$ times smaller is dividing by $4$, not taking away $4$: $24:4=6$. Hoa subtracted and got $20$. Multiplying by $4$ would give $96$, which is making it $4$ times bigger.`, [], [R`$6$`, R`$20$`, R`$96$`]],
    ],
  },
  "bieu-thuc": {
    s: R`An expression is a string of numbers and operation signs, such as $12+6:3$. If it has only adding and subtracting, work from left to right. If it has multiplying or dividing, do those first and adding or subtracting after. If it has brackets, work inside the brackets first.`,
    w: R`By the rule, multiplying and dividing come before adding and subtracting, because multiplying is repeated adding, so a product stays together as one group. Brackets show which part must be put together and worked first.`,
    p: R`Always working from left to right. If there is a multiplication or division, do it first, even when it comes after an addition or a subtraction.`,
    ex: [
      [R`Work out the value of the expression $12+6:3$.`, [
        [R`The expression has a division and an addition, so we do the division first: $6:3=2$.`, R`Multiplying and dividing are done before adding and subtracting.`],
        [R`Then we do the addition: $12+2=14$.`, R`The addition that is left is done last.`],
      ], R`The value of the expression is $14$.`],
      [R`Work out the value of the expression $(12+6):3$.`, [
        [R`There are brackets, so we work inside them first: $12+6=18$.`, R`The calculation in brackets is always done first.`],
        [R`Then we divide: $18:3=6$.`, R`Divide the result in the brackets by $3$.`],
      ], R`The value of the expression is $6$.`],
    ],
    dr: [
      [R`Work out the value of the expression $20-8+5$.`, R`The value is $17$.`, R`With only subtracting and adding we work from left to right: $20-8=12$ and then $12+5=17$.`],
      [R`Work out the value of the expression $5\times4+6$.`, R`The value is $26$.`, R`Do the multiplication first: $5\times4=20$, and then add $20+6=26$.`],
      [R`Work out the value of the expression $36-(10+8):3$.`, R`The value is $30$.`, R`Work inside the brackets first: $10+8=18$. Then divide: $18:3=6$. Finally subtract: $36-6=30$.`],
      [R`Lan works out $8+4\times3$ like this: $8+4=12$, then $12\times3=36$. What is the correct value of the expression?`, R`The correct value is $20$.`, R`We must do the multiplication first: $4\times3=12$, and then add $8+12=20$. Lan added first and got $36$, which is wrong.`, [], [R`$20$`, R`$36$`, R`$15$`]],
    ],
  },
  "nhiet-do": {
    s: R`Temperature tells us how hot or cold something is. We measure it with a thermometer, and the unit is the degree Celsius. Melting ice has a temperature of $0$ degrees Celsius and boiling water has a temperature of $100$ degrees Celsius. The higher the temperature, the hotter the thing.`,
    w: R`A thermometer measures hot and cold with a number, and a bigger number means hotter. When it gets hotter the reading goes up, so we add, and when it gets colder the reading goes down, so we subtract.`,
    p: R`Choosing the wrong operation when the temperature changes. When the weather gets hotter we add, and when it gets colder we subtract; the result must be hotter or colder than at the start to make sense.`,
    ex: [
      [R`In the morning the temperature is $22$ degrees Celsius. By noon it has risen by $9$ degrees Celsius. What is the temperature at noon?`, [
        [R`The temperature has risen, so we add.`, R`Rising means getting hotter, so the reading becomes bigger.`],
        [R`At noon the temperature is $22+9=31$ degrees Celsius.`, R`Add the starting temperature and the rise.`],
      ], R`At noon the temperature is $31$ degrees Celsius.`],
      [R`One thermometer shows $37$ degrees Celsius and another shows $40$ degrees Celsius. Which temperature is higher and by how many degrees Celsius?`, [
        [R`The number $40$ is greater than $37$, so $40$ degrees Celsius is higher.`, R`The higher the temperature, the bigger the number on the thermometer.`],
        [R`The difference is $40-37=3$ degrees Celsius.`, R`To find how much higher, take the smaller number from the larger.`],
      ], R`The temperature of $40$ degrees Celsius is $3$ degrees Celsius higher.`],
    ],
    dr: [
      [R`The water in a kettle is at $15$ degrees Celsius. After heating, the temperature rises by $60$ degrees Celsius. What is the temperature of the water now?`, R`The water is now at $75$ degrees Celsius.`, R`Rising means adding: $15+60=75$ degrees Celsius.`],
      [R`At noon the temperature is $34$ degrees Celsius. In the evening it falls by $8$ degrees Celsius. What is the temperature in the evening?`, R`In the evening it is $26$ degrees Celsius.`, R`Falling means subtracting: $34-8=26$ degrees Celsius.`],
      [R`On three days in a row the temperature at noon is $28;\ 31;\ 33$ degrees Celsius. How many degrees Celsius hotter is the hottest day than the coolest day?`, R`It is $5$ degrees Celsius hotter.`, R`The hottest day is $33$ degrees Celsius and the coolest day is $28$ degrees Celsius, so they differ by $33-28=5$ degrees Celsius.`],
      [R`The temperature in a room is $25$ degrees Celsius. The weather gets $4$ degrees Celsius hotter, so Tu works out $25-4=21$ degrees Celsius. What is the correct temperature in the room?`, R`The correct temperature is $29$ degrees Celsius.`, R`Getting hotter means the temperature goes up, so we must add: $25+4=29$. Tu subtracted and got $21$, which is wrong because $21$ degrees Celsius is cooler than at the start.`, [], [R`$29$ degrees Celsius.`, R`$21$ degrees Celsius.`, R`$100$ degrees Celsius.`]],
    ],
  },
};
