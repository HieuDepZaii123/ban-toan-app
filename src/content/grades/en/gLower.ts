/** Bản tiếng Anh của các bài bổ sung lớp 1–8 (lopExtra2.ts). */
import type { LessonEn } from "./types.ts";

const R = String.raw;

export const g1ExtraEn: Record<string, LessonEn> = {
  "toan-them": {
    s: R`When more things are added, we add. Lan has $5$ balls and her mother buys $3$ more, so she has $5+3=8$ balls. After reading the problem, ask yourself: how many were there at first, how many were added, and only then write the calculation.`,
    w: R`Adding to a group joins two groups into a bigger one, and joining groups is addition. So when the problem says more, a gift or bought more, we add.`,
    p: R`Seeing two numbers and rushing to subtract. Check whether the things get more or fewer: more means add, fewer means subtract.`,
    ex: [
      [R`Lan has $5$ balls and her mother buys $3$ more. How many balls does Lan have in all?`, [
        [R`At first there are $5$ and $3$ more are added, so we add.`, R`Adding more makes the number bigger, so we use addition.`],
        [R`The calculation is $5+3=8$.`, R`Counting on from $5$ by three steps gives $6$, $7$, $8$.`],
      ], R`Lan has $8$ balls in all.`],
      [R`Nam has $4$ sweets and a friend gives him $6$ more. How many sweets does Nam have in all?`, [
        [R`There are $4$ and $6$ more are added, so we add.`, R`A friend giving more means adding, so we use addition.`],
        [R`The calculation is $4+6=10$.`, R`Four and six put together make exactly ten.`],
      ], R`Nam has $10$ sweets in all.`],
    ],
    dr: [
      [R`There are $7$ cars and $2$ more come. How many cars are there in all?`, R`There are $9$ cars.`, R`Adding more means we add: $7+2=9$.`],
      [R`Hoa has $6$ flowers and a friend gives her $4$ more. How many flowers does Hoa have in all?`, R`There are $10$ flowers.`, R`Adding more means we add: $6+4=10$.`],
      [R`Binh has $3$ blue marbles and $5$ red marbles, then gets $2$ yellow marbles. How many marbles does Binh have in all?`, R`There are $10$ marbles.`, R`Join all three groups: $3+5+2=10$.`],
      [R`Lan has $8$ sweets. She wants to have $10$ sweets. How many more sweets does she need?`, R`She needs $2$ more sweets.`, R`To find how many more are needed, take $8$ from $10$ to get $2$.`],
      [R`Lan has $5$ balls and her mother buys her $3$ more. Consider these statements:`, R`Statement a is false, b is true, c is false, d is true.`, R`Mother buys more, so there are more balls and we add $5+3=8$. Doing the subtraction $5-3=2$ is a mistake because no balls are taken away.`, [], [R`To find how many balls Lan has, we do the subtraction $5-3$.`, R`Lan has $8$ balls in all.`, R`Lan has $2$ balls.`, R`When there are more things we do addition.`]],
    ],
  },
  "toan-bot": {
    s: R`When things are eaten, given away or taken away, we subtract. Mai has $9$ cakes and eats $4$, so $9-4=5$ cakes are left. To check, add back: $5+4=9$.`,
    w: R`Taking away removes a part from the group, so fewer remain than at first. Subtraction gives exactly how many remain, and adding back what was taken gives the starting number.`,
    p: R`Adding the two numbers in the problem instead of subtracting. Ask whether things were taken away or added, and only then choose the operation.`,
    ex: [
      [R`Mai has $9$ cakes and eats $4$ of them. How many cakes does Mai have left?`, [
        [R`There are $9$ and $4$ are eaten, so we subtract.`, R`Eating means taking away, so we use subtraction.`],
        [R`The calculation is $9-4=5$.`, R`Check: $5+4=9$, so the result is right.`],
      ], R`Mai has $5$ cakes left.`],
      [R`There are $10$ children in the class and $6$ go out to play. How many children are left in the class?`, [
        [R`There are $10$ and $6$ go out, so we subtract.`, R`Going out of the room means taking away, so we use subtraction.`],
        [R`The calculation is $10-6=4$.`, R`Check: $4+6=10$, so the result is right.`],
      ], R`There are $4$ children left in the class.`],
    ],
    dr: [
      [R`There are $8$ eggs and $3$ are used up. How many eggs are left?`, R`There are $5$ eggs left.`, R`Used up means taken away, so $8-3=5$.`],
      [R`Tu has $7$ pens and gives $2$ to a friend. How many pens does Tu have left?`, R`Tu has $5$ pens left.`, R`Giving away means taking away, so $7-2=5$.`],
      [R`There are $10$ birds in a tree, $3$ fly away and then $2$ fly in. How many birds are in the tree?`, R`There are $9$ birds.`, R`Take away $3$ birds then add $2$ birds: $10-3+2=9$.`],
      [R`There are $9$ sweets. Mai eats $2$ and Nam eats $3$. How many sweets are left?`, R`There are $4$ sweets left.`, R`Both children take some away, so subtract twice: $9-2=7$, then $7-3=4$.`],
      [R`Mai has $9$ cakes and she eats $4$ of them. Consider these statements:`, R`Statement a is false, b is false, c is true, d is true.`, R`Eating takes cakes away, so we subtract $9-4=5$ and Mai has $5$ left. To check, add what is left to what was eaten: $5+4=9$. The addition $9+4=13$ is a mistake.`, [], [R`The right calculation is $9+4$.`, R`Mai has $13$ cakes left.`, R`Mai has $5$ cakes left.`, R`Checking: $5+4=9$.`]],
    ],
  },
};

export const g2ExtraEn: Record<string, LessonEn> = {
  "nhieu-hon": {
    s: R`To find which side has more and by how much, subtract the smaller number from the larger. Lan has $15$ exercise books and Mai has $9$, so Lan has $15-9=6$ more. When we know the smaller side and the difference, we add to find the larger.`,
    w: R`When two groups are lined up in pairs, the part left over in the larger group is exactly the difference. So when asked how many more, subtract the smaller number from the larger.`,
    p: R`Subtracting as soon as the word fewer appears. When the problem gives the smaller number and asks for the larger, we must add, because the larger number is the smaller one plus the difference.`,
    ex: [
      [R`Lan has $15$ exercise books and Mai has $9$. How many more books does Lan have than Mai?`, [
        [R`Asked how many more books, so subtract the smaller number from the larger.`, R`The difference of two numbers tells how much bigger the larger group is.`],
        [R`The calculation is $15-9=6$.`, R`Check: $9+6=15$, so the result is right.`],
      ], R`Lan has $6$ more books than Mai.`],
      [R`Binh has $12$ marbles, which is $5$ fewer than An. How many marbles does An have?`, [
        [R`An has $5$ more than Binh, so add $5$ to Binh's number.`, R`Knowing the smaller number and the difference, find the larger number by adding.`],
        [R`The calculation is $12+5=17$.`, R`Check: $17-12=5$, so the result is right.`],
      ], R`An has $17$ marbles.`],
    ],
    dr: [
      [R`There are $18$ oranges and $11$ apples. How many more oranges are there than apples?`, R`There are $7$ more oranges than apples.`, R`Take the smaller number from the larger: $18-11=7$.`],
      [R`Nga has $20$ sweets, which is $8$ fewer than Ha. How many sweets does Ha have?`, R`Ha has $28$ sweets.`, R`Ha has $8$ more than Nga, so $20+8=28$.`],
      [R`A shop sold $34$ cakes in the morning and $9$ fewer in the afternoon. How many cakes did it sell all day?`, R`It sold $59$ cakes all day.`, R`The afternoon sales are $34-9=25$ cakes, and all day is $34+25=59$ cakes.`],
      [R`Lan has $15$ labels. Mai has $6$ more than Lan. Ha has $4$ fewer than Mai. How many labels does Ha have?`, R`Ha has $17$ labels.`, R`Mai has $15+6=21$ labels. Ha has $4$ fewer, so $21-4=17$.`],
      [R`Nga has $20$ sweets, which is $8$ fewer than Ha has. Consider these statements:`, R`Statement a is true, b is false, c is true, d is false.`, R`Nga has $8$ fewer than Ha, so Ha has more and we add: $20+8=28$, not $12$. Together they have $20+28=48$. Nga is the one with fewer, so we cannot say Nga has more than Ha.`, [], [R`The two girls have $48$ sweets in all.`, R`Nga has $8$ more sweets than Ha.`, R`Ha has $28$ sweets.`, R`Ha has $12$ sweets.`]],
    ],
  },
  "chia-deu-2": {
    s: R`Sharing equally means making equal parts, all exactly alike. Sharing $10$ sweets between $2$ children gives each child $10:2=5$ sweets. To check, multiply back: $2\times5=10$.`,
    w: R`Sharing equally gives out equal parts until the group is used up, so the number of parts times the amount in each part equals the whole group. Division is the operation that undoes that multiplication.`,
    p: R`Dividing the smaller number by the larger, or not checking after dividing. The number divided is the total amount, and the result can be checked by multiplying.`,
    ex: [
      [R`There are $10$ sweets shared equally between $2$ children. How many sweets does each child get?`, [
        [R`Sharing $10$ sweets equally between $2$ children, so we divide.`, R`Making equal parts is done with division.`],
        [R`The calculation is $10:2=5$.`, R`Check: $2\times5=10$, so the result is right.`],
      ], R`Each child gets $5$ sweets.`],
      [R`There are $15$ oranges put equally onto $5$ plates. How many oranges are on each plate?`, [
        [R`Putting $15$ oranges equally onto $5$ plates, so we divide.`, R`Each plate has the same number, so we use division.`],
        [R`The calculation is $15:5=3$.`, R`Check: $5\times3=15$, so the result is right.`],
      ], R`Each plate has $3$ oranges.`],
    ],
    dr: [
      [R`There are $20$ pens shared equally between $5$ children. How many pens does each child get?`, R`Each child gets $4$ pens.`, R`Sharing equally is division: $20:5=4$.`],
      [R`There are $18$ cakes put equally into $2$ boxes. How many cakes are in each box?`, R`Each box has $9$ cakes.`, R`Sharing equally is division: $18:2=9$.`],
      [R`There are $24$ sweets shared equally between $4$ children, then each child gets $3$ more from the teacher. How many sweets does each child have in all?`, R`Each child has $9$ sweets.`, R`Each child gets $24:4=6$ sweets, and with $3$ more that is $9$ sweets.`],
      [R`There are $35$ mangoes packed into bags of $5$. How many bags are needed?`, R`$7$ bags are needed.`, R`Divide the $35$ mangoes into groups of $5$: $35:5=7$ groups.`],
      [R`There are $24$ sweets shared equally among $4$ children. To check an equal share, multiply back. Consider these statements:`, R`Statement a is false, b is true, c is true, d is true.`, R`The number divided is the total number of sweets, so $24:4=6$, and we check $4\times 6=24$. When the teacher gives $3$ more, each child has $6+3=9$. Packing mangoes is dividing into groups: $35:5=7$ bags. We cannot write $4:24$.`, [], [R`The right division is $4:24$.`, R`Each child gets $6$ sweets.`, R`There are $35$ mangoes packed in bags of $5$, so $7$ bags are needed.`, R`The teacher gives each child $3$ more, so each child then has $9$ sweets.`]],
    ],
  },
};

export const g3ExtraEn: Record<string, LessonEn> = {
  "rut-ve-don-vi": {
    s: R`Knowing the price of several items, find the price of one item first. Buying $4$ notebooks costs $24$ thousand dong, so one notebook is $24:4=6$ thousand dong. Then buying $7$ notebooks costs $6\times7=42$ thousand dong.`,
    w: R`Equal units have equal value, so dividing the total by the number of units gives the value of one unit. More units multiply the value by the same number, so we multiply.`,
    p: R`Doing only one calculation and stopping. First divide to get the value of one unit, and only then multiply by the new number of units.`,
    ex: [
      [R`Buying $4$ notebooks costs $24$ thousand dong. How many thousand dong does it cost to buy $7$ of the same notebooks?`, [
        [R`The price of one notebook is $24:4=6$ thousand dong.`, R`Divide the total money by the number of notebooks to find the price of one.`],
        [R`The price of $7$ notebooks is $6\times7=42$ thousand dong.`, R`Multiply the price of one notebook by the number to buy.`],
      ], R`Buying $7$ notebooks costs $42$ thousand dong.`],
      [R`A lorry carries $40$ tonnes of rice in $5$ trips. How many tonnes does it carry in $8$ such trips?`, [
        [R`Each trip carries $40:5=8$ tonnes of rice.`, R`Divide the total tonnes by the number of trips to find one trip.`],
        [R`Eight trips carry $8\times8=64$ tonnes of rice.`, R`Multiply the tonnes of one trip by $8$ trips.`],
      ], R`The lorry carries $64$ tonnes of rice.`],
    ],
    dr: [
      [R`$3$ boxes hold $18$ pens. How many pens do $5$ such boxes hold?`, R`They hold $30$ pens.`, R`One box holds $18:3=6$ pens, and $5$ boxes hold $6\times5=30$ pens.`],
      [R`A car travels $200$ km in $4$ hours. How many kilometres does it travel in $6$ hours at the same rate?`, R`It travels $300$ km.`, R`Each hour it travels $200:4=50$ km, so $6$ hours is $50\times6=300$ km.`],
      [R`A worker earns $480$ thousand dong in $6$ days. How many thousand dong does the worker earn in $9$ such days?`, R`The worker earns $720$ thousand dong.`, R`Each day earns $480:6=80$ thousand dong, and $9$ days earn $80\times9=720$ thousand dong.`],
      [R`$4$ notebooks cost $28$ thousand dong. How many thousand dong do $7$ such notebooks cost?`, R`They cost $49$ thousand dong.`, R`One notebook costs $28:4=7$ thousand dong. Seven notebooks cost $7\times 7=49$ thousand dong.`],
      [R`Buying $4$ exercise books costs $28$ thousand dong, and all the books cost the same. To find the cost of many books, first find the cost of one. Consider these statements:`, R`Statement a is false, b is false, c is true, d is true.`, R`One book costs $28:4=7$ thousand dong, so $7$ books cost $7\times 7=49$ thousand dong. We do not add $7$ to $28$ to get $35$, nor multiply $28\times 4=112$, because when we know the price of several books we divide to find the price of one.`, [], [R`Buying $7$ such exercise books costs $35$ thousand dong.`, R`One exercise book costs $112$ thousand dong.`, R`One exercise book costs $7$ thousand dong.`, R`Buying $7$ such exercise books costs $49$ thousand dong.`]],
    ],
  },
  "hai-buoc": {
    s: R`Some problems need two calculations, done one after the other. There are $45$ kg of rice, and $18$ kg then $15$ kg are sold. Step one: sold $18+15=33$ kg. Step two: left $45-33=12$ kg.`,
    w: R`In a two-step problem the result of the first calculation is the input of the second. Skipping the first step leaves too little information for the second.`,
    p: R`Giving the result of the first calculation as the final answer. Reread the question to check you answered what was asked.`,
    ex: [
      [R`A shop has $45$ kg of rice, sells $18$ kg in the morning and $15$ kg in the afternoon. How many kilograms of rice are left?`, [
        [R`All day it sold $18+15=33$ kg.`, R`Join the two sales to find how much rice was sold.`],
        [R`What is left is $45-33=12$ kg.`, R`Take the amount sold from the rice at the start.`],
      ], R`The shop has $12$ kg of rice left.`],
      [R`Each box has $6$ cakes. Mother buys $4$ boxes and gives $9$ cakes to a friend. How many cakes does Mother have left?`, [
        [R`Mother buys $6\times4=24$ cakes.`, R`Each box has $6$ cakes, and for $4$ boxes we multiply.`],
        [R`Mother has $24-9=15$ cakes left.`, R`Giving cakes away takes them away, so we subtract.`],
      ], R`Mother has $15$ cakes left.`],
    ],
    dr: [
      [R`A class has $32$ pupils, of whom $14$ are girls. Each boy plants $2$ trees. How many trees do the boys plant?`, R`The boys plant $36$ trees.`, R`There are $32-14=18$ boys, who plant $18\times2=36$ trees.`],
      [R`A rope is $50$ m long and $2$ pieces of $12$ m each are cut off. How many metres are left?`, R`$26$ m are left.`, R`Two pieces are $2\times12=24$ m, so $50-24=26$ m are left.`],
      [R`A shop sells $3$ bags of rice of $5$ kg each and $4$ bags of sugar of $2$ kg each. How many kilograms do the rice and sugar weigh together?`, R`They weigh $23$ kg.`, R`The rice weighs $3\times5=15$ kg and the sugar $4\times2=8$ kg, so the total is $15+8=23$ kg.`],
      [R`Mum buys $3$ boxes of cakes with $8$ cakes in each box. The family eats $11$ cakes. How many cakes are left?`, R`There are $13$ cakes left.`, R`Mum buys $3\times 8=24$ cakes. After eating $11$ cakes, $24-11=13$ are left.`],
      [R`Mother buys $3$ boxes of cakes with $8$ cakes in each box. The family eats $11$ of them. This problem is solved with two calculations. Consider these statements:`, R`Statement a is true, b is false, c is false, d is true.`, R`Step one: the cakes bought are $3\times 8=24$. Step two: the cakes left are $24-11=13$. The number $24$ is only the result of step one and does not answer the question, and $19$ comes from wrongly adding $8+11$.`, [], [R`Mother buys $24$ cakes in all.`, R`The number of cakes left is $19$.`, R`The number of cakes left is $24$.`, R`The number of cakes left is $13$.`]],
    ],
  },
};

export const g4ExtraEn: Record<string, LessonEn> = {
  "hinh-binh-hanh-4": {
    s: R`A parallelogram has two pairs of parallel, equal sides. Its area is the length of the base times the corresponding height.`,
    w: R`Cut a triangle from one side of a parallelogram and move it to the other side, and you get a rectangle with the same base and height. The area of a rectangle is base times height, so the same is true of the parallelogram.`,
    p: R`Multiplying the base by the slanted side instead of by the height. The height is the segment perpendicular to the base, usually shorter than the slanted side.`,
    ex: [
      [R`A parallelogram has a base of $8$ cm and a height of $5$ cm. Find its area.`, [
        [R`The area is the base times the height.`, R`Cutting a triangle from one side and moving it to the other makes a rectangle with the same base and height.`],
        [R`We have $S=8\times5=40$ square centimetres.`, R`The product $8\times5$ gives the number of one-centimetre squares that cover the shape.`],
      ], R`The area is $40$ square centimetres.`],
      [R`A parallelogram has area $72$ square cm and base $9$ cm. Find its height.`, [
        [R`The height is the area divided by the base.`, R`Division undoes the multiplication of base by height.`],
        [R`We have $72:9=8$ cm.`, R`Check: $9\times8=72$, so the result is right.`],
      ], R`The height is $8$ cm.`],
    ],
    dr: [
      [R`A parallelogram has base $12$ cm and height $7$ cm. What is its area?`, R`The area is $84$ square centimetres.`, R`The area is the base times the height: $12\times7=84$.`],
      [R`A parallelogram has area $60$ square cm and height $5$ cm. How long is the base?`, R`The base is $12$ cm.`, R`The base is the area divided by the height: $60:5=12$.`],
      [R`A parallelogram has two adjacent sides of $10$ cm and $6$ cm. What is its perimeter?`, R`The perimeter is $32$ cm.`, R`Opposite sides are equal, so the perimeter is $(10+6)\times2=32$.`],
      [R`A parallelogram has base $15$ cm and height $8$ cm. A rectangle has the same area and width $6$ cm. How many centimetres long is the rectangle?`, R`The length of the rectangle is $20$ cm.`, R`The area of the parallelogram is $15\times 8=120$ square centimetres. The length of the rectangle is $120:6=20$ cm.`],
      [R`About parallelograms. Decide whether each statement is true or false.`, R`Statements a and c are true, statements b and d are false.`, R`The area is $9\times 4=36$ square centimetres. The perimeter is $2\times(8+5)=26$ cm, not $13$ cm, because $13$ is only half the perimeter. The base is $48:6=8$ cm. A parallelogram only has equal opposite sides; four equal sides is a feature of the rhombus.`, [], [R`A parallelogram with base $9$ cm and height $4$ cm has an area of $36$ square centimetres.`, R`A parallelogram with adjacent sides of $8$ cm and $5$ cm has a perimeter of $13$ cm.`, R`A parallelogram with area $48$ square centimetres and height $6$ cm has a base of $8$ cm.`, R`Every parallelogram has four equal sides.`]],
    ],
  },
  "hinh-thoi-4": {
    s: R`A rhombus has four equal sides and perpendicular diagonals. Its area is the product of the two diagonals divided by $2$.`,
    w: R`The diagonals of a rhombus are perpendicular and meet at their midpoints, cutting the rhombus into four equal right triangles. Put together, the rhombus is half of a rectangle whose sides are the two diagonals.`,
    p: R`Forgetting to divide by $2$, so the area is doubled. The formula is the product of the diagonals divided by $2$.`,
    ex: [
      [R`A rhombus has diagonals of $6$ cm and $8$ cm. Find its area.`, [
        [R`The area is the product of the diagonals divided by $2$.`, R`A rhombus is half of a rectangle whose sides are the two diagonals.`],
        [R`We have $S=6\times8:2=24$ square centimetres.`, R`Multiply the two diagonals, then divide by $2$.`],
      ], R`The area is $24$ square centimetres.`],
      [R`A rhombus has sides of $5$ cm. Find its perimeter.`, [
        [R`The four sides are equal, so the perimeter is a side times $4$.`, R`A rhombus has four sides of equal length.`],
        [R`We have $5\times4=20$ cm.`, R`The product $5\times4$ gives the total length of the four sides.`],
      ], R`The perimeter is $20$ cm.`],
    ],
    dr: [
      [R`A rhombus has diagonals of $10$ cm and $12$ cm. What is its area?`, R`The area is $60$ square centimetres.`, R`The area is $10\times12:2=60$.`],
      [R`A rhombus has perimeter $36$ cm. How long is each side?`, R`Each side is $9$ cm.`, R`The four sides are equal, so each is $36:4=9$.`],
      [R`A rhombus has area $48$ square cm and one diagonal of $8$ cm. How long is the other diagonal?`, R`The other diagonal is $12$ cm.`, R`From $S=d_1\times d_2:2$ we get $d_2=2S:d_1=96:8=12$.`],
      [R`A rhombus has a first diagonal of $16$ cm, and the second diagonal is half of the first. What is the area of the rhombus?`, R`The area is $64$ square centimetres.`, R`The second diagonal is $16:2=8$ cm long. The area is $16\times 8:2=64$ square centimetres.`],
      [R`About rhombuses. Decide whether each statement is true or false.`, R`Statements b and c are true, statements a and d are false.`, R`The area of a rhombus is $6\times 8:2=24$ square centimetres, not $48$, because we must divide by $2$. The four sides are equal, so the perimeter is $7\times 4=28$ cm. The diagonals of a rhombus are perpendicular. The other diagonal is $2\times 30:5=12$ cm, not $6$ cm.`, [], [R`A rhombus with diagonals of $6$ cm and $8$ cm has an area of $48$ square centimetres.`, R`A rhombus with side $7$ cm has a perimeter of $28$ cm.`, R`The two diagonals of a rhombus are perpendicular.`, R`A rhombus has area $30$ square centimetres and one diagonal of $5$ cm, so the other diagonal is $6$ cm.`]],
    ],
  },
};

export const g5ExtraEn: Record<string, LessonEn> = {
  "chuyen-dong-2": {
    s: R`Two objects moving towards each other close the gap at the sum of their speeds. If one chases the other in the same direction, it closes the gap at the difference of their speeds.`,
    w: R`When two objects move towards each other, the distance between them shrinks each hour by the sum of the speeds. In the same direction it shrinks by the difference, so the time to meet is the distance divided by that sum or difference.`,
    p: R`Using the sum of the speeds for two cars in the same direction, or the difference for opposite directions. Draw a diagram to see whether the cars approach each other or one chases the other.`,
    ex: [
      [R`Two cars start from two towns $180$ km apart and drive towards each other at $40$ km/h and $50$ km/h. After how many hours do they meet?`, [
        [R`Each hour the cars get closer by $40+50=90$ km.`, R`Moving towards each other, the distance shrinks by the sum of the speeds.`],
        [R`The time to meet is $180:90=2$ hours.`, R`Divide the starting distance by how much the cars close the gap in one hour.`],
      ], R`The cars meet after $2$ hours.`],
      [R`The first car travels at $30$ km/h. At the same moment a second car, $60$ km behind, travels in the same direction at $50$ km/h. After how many hours does the second car catch up?`, [
        [R`Each hour the second car gains $50-30=20$ km.`, R`In the same direction, the gap shrinks by the difference of the speeds.`],
        [R`The time to catch up is $60:20=3$ hours.`, R`Divide the starting gap by how much is gained in one hour.`],
      ], R`The second car catches up after $3$ hours.`],
    ],
    dr: [
      [R`Two cars start $240$ km apart and drive towards each other at $50$ km/h and $70$ km/h. After how many hours do they meet?`, R`They meet after $2$ hours.`, R`Each hour the cars close the gap by $50+70=120$ km, so the time is $240:120=2$ hours.`],
      [R`A motorbike travels at $45$ km/h and a car at $60$ km/h in the same direction, the car $90$ km behind the motorbike. After how many hours does the car catch up?`, R`The car catches up after $6$ hours.`, R`Each hour the car gains $60-45=15$ km, so the time is $90:15=6$ hours.`],
      [R`Two cars $200$ km apart drive towards each other at $40$ km/h and $60$ km/h. How many kilometres from the slower car's start do they meet?`, R`They meet $80$ km away.`, R`They meet after $200:100=2$ hours, and the slower car has travelled $40\times2=80$ km.`],
      [R`Two cyclists ride towards each other from two stations $63$ km apart, at $12$ km/h and $9$ km/h. They both start at $7$ o'clock. At what time do they meet?`, R`They meet at $10$ o'clock.`, R`They close the gap at $12+9=21$ km/h. The time until they meet is $63:21=3$ hours, so they meet at $7+3=10$ o'clock.`],
      [R`Two cars set off towards each other from places $300$ kilometres apart at $40$ and $60$ kilometres per hour. Khoa works out the meeting time as $300:(60-40)=15$ hours. What is the correct time?`, R`The correct time is $3$ hours.`, R`Two cars moving towards each other close the gap at the sum of their speeds: $40+60=100$ kilometres per hour. The time is $300:100=3$ hours. Khoa used the difference of the speeds, which is for two cars going the same way. Using only the speed $60$ gives $5$ hours.`, [], [R`$3$ hours.`, R`$15$ hours.`, R`$5$ hours.`]],
    ],
  },
  "lai-lo": {
    s: R`Profit is the selling price minus the cost price when the selling price is larger. The percentage profit on the cost price is the profit divided by the cost price, times $100$.`,
    w: R`A percentage compares a quantity with the cost price, so the cost price is $100\%$. A profit of $25\%$ means the selling price is $125\%$ of the cost price.`,
    p: R`Comparing the profit with the selling price instead of the cost price. When the problem says profit on the cost price, divide by the cost price.`,
    ex: [
      [R`A shop buys a shirt for $200$ thousand dong and sells it for $250$ thousand dong. What percentage profit is that on the cost price?`, [
        [R`The profit is $250-200=50$ thousand dong.`, R`Profit is the selling price minus the cost price.`],
        [R`The percentage profit is $\frac{50}{200}\times100=25$.`, R`Compare the profit with the cost price, then multiply by $100$ to get a percentage.`],
      ], R`The shop makes a profit of $25\%$ on the cost price.`],
      [R`A seller makes a profit of $20\%$ on the cost price of $150$ thousand dong. What is the selling price in thousand dong?`, [
        [R`The profit is $150\times20:100=30$ thousand dong.`, R`The profit is $20\%$ of the cost price.`],
        [R`The selling price is $150+30=180$ thousand dong.`, R`The selling price is the cost price plus the profit.`],
      ], R`The selling price is $180$ thousand dong.`],
    ],
    dr: [
      [R`Bought for $80$ thousand dong and sold for $100$ thousand dong. What percentage profit on the cost price?`, R`The profit is $25\%$.`, R`The profit is $20$ thousand dong, and $\frac{20}{80}=0.25$, that is $25\%$.`],
      [R`The cost price is $50$ thousand dong and it is sold at a profit of $30\%$. What is the selling price in thousand dong?`, R`The selling price is $65$ thousand dong.`, R`The selling price is $130\%$ of the cost price: $50\times1.3=65$.`],
      [R`An item sold for $90$ thousand dong makes a loss of $10\%$ on the cost price. What is the cost price in thousand dong?`, R`The cost price is $100$ thousand dong.`, R`The selling price is $90\%$ of the cost price, so the cost price is $90:0.9=100$.`],
      [R`A shop sells two items, each at a selling price of $120$ thousand dong. The first item makes a profit of $20\%$ of its cost and the second makes a loss of $20\%$ of its cost. By how many thousand dong does the shop lose on the two items together?`, R`The shop loses $10$ thousand dong.`, R`The cost of the first item is $120:1.2=100$ and of the second is $120:0.8=150$. The total cost is $250$ and the total sales are $240$, so the loss is $10$ thousand dong.`],
      [R`An item is bought for $60$ thousand dong and sold for $75$ thousand dong. Lan works out the profit as $15:75=20\%$. What is the correct profit as a percentage of the cost price?`, R`The correct profit is $25\%$ of the cost price.`, R`The profit is $75-60=15$ thousand dong and it must be divided by the cost price: $15:60=25\%$. Lan divided by the selling price and got $20\%$. The value $15\%$ takes the profit of $15$ thousand dong as a percentage.`, [], [R`$25\%$`, R`$20\%$`, R`$15\%$`]],
    ],
  },
};

export const g6ExtraEn: Record<string, LessonEn> = {
  "tinh-nhanh": {
    s: R`Use the commutative, associative and distributive properties to group numbers into round tens or hundreds, then calculate quickly. The distributive property is $a\cdot b+a\cdot c=a\cdot(b+c)$.`,
    w: R`The commutative, associative and distributive properties hold for all numbers, so reordering or regrouping does not change the result. We only choose the grouping that gives round numbers.`,
    p: R`Taking out the common factor wrongly, for instance turning $45\cdot99+45$ into $45\cdot99$. The last term $45$ is $45\cdot1$, so grouping gives $45\cdot(99+1)$.`,
    ex: [
      [R`Calculate quickly $25\cdot37\cdot4$.`, [
        [R`Use the commutative and associative properties to pair $25\cdot4$.`, R`The product $25\cdot4=100$ is a round hundred, so multiplying on is easy.`],
        [R`We have $25\cdot37\cdot4=(25\cdot4)\cdot37=100\cdot37=3700$.`, R`Multiplying by $100$ just adds two digits $0$.`],
      ], R`The result is $3700$.`],
      [R`Calculate quickly $87\cdot13+13\cdot13$.`, [
        [R`Take out the common factor $13$: $13\cdot(87+13)$.`, R`The distributive property of multiplication over addition allows a common factor to be taken out.`],
        [R`We have $13\cdot(87+13)=13\cdot100=1300$.`, R`The sum $87+13=100$ is a round hundred.`],
      ], R`The result is $1300$.`],
    ],
    dr: [
      [R`Calculate quickly $125\cdot8\cdot17$.`, R`The result is $17000$.`, R`Pair $125\cdot8=1000$, then multiply by $17$ to get $17000$.`],
      [R`Calculate quickly $45\cdot99+45$.`, R`The result is $4500$.`, R`Take $45$ as a common factor: $45\cdot(99+1)=4500$.`],
      [R`Calculate quickly $101\cdot99$.`, R`The result is $9999$.`, R`We have $(100+1)(100-1)=100^2-1=9999$.`],
      [R`Compute quickly $998\cdot 25$.`, R`The result is $24950$.`, R`Write $998\cdot 25=(1000-2)\cdot 25=25000-50=24950$.`],
      [R`An calculates $37\cdot 99$ quickly by writing $99=100+1$, so $37\cdot 99=37\cdot 100+37=3737$. What is the correct result?`, R`The correct result is $3663$.`, R`We have $99=100-1$, so $37\cdot 99=37\cdot 100-37=3700-37=3663$. An wrote $99=100+1$ wrongly and got $3737$. Subtracting only $1$ instead of $37$ gives $3699$.`, [], [R`$3663$`, R`$3737$`, R`$3699$`]],
    ],
  },
  "day-cach-deu": {
    s: R`In an arithmetic sequence the difference of consecutive numbers does not change; it is called the common difference $d$. The $n$th term is $a_1+(n-1)\cdot d$ and the sum of $n$ terms is $\frac{(a_1+a_n)\cdot n}{2}$.`,
    w: R`From the first term, each step to the next term adds the common difference, so reaching the $n$th term takes $n-1$ additions. Pairing the first term with the last, and the second with the one before the last, gives pairs with the same sum.`,
    p: R`Adding the common difference $n$ times instead of $n-1$ times. The first term has no common difference added yet.`,
    ex: [
      [R`For the sequence $3,\ 7,\ 11,\ 15,\ \dots$ find the $10$th term.`, [
        [R`The difference of consecutive terms is $7-3=4$.`, R`In an arithmetic sequence the difference between neighbouring terms is constant.`],
        [R`The $10$th term is $3+(10-1)\cdot4=39$.`, R`From the first term, add the difference $9$ times to reach the tenth term.`],
      ], R`The $10$th term is $39$.`],
      [R`Compute the sum $1+3+5+\dots+19$.`, [
        [R`The number of terms is $\frac{19-1}{2}+1=10$.`, R`The number of terms is the difference of the ends divided by the common difference, plus one.`],
        [R`The sum is $\frac{(1+19)\cdot10}{2}=100$.`, R`Pair the first number with the last; each pair adds to $20$ and there are five pairs.`],
      ], R`The sum is $100$.`],
    ],
    dr: [
      [R`For the sequence $5,\ 8,\ 11,\ 14,\ \dots$ find the $20$th term.`, R`The $20$th term is $62$.`, R`We have $5+(20-1)\cdot3=5+57=62$.`],
      [R`Compute the sum $2+4+6+\dots+20$.`, R`The sum is $110$.`, R`There are $10$ terms, so the sum is $\frac{(2+20)\cdot10}{2}=110$.`],
      [R`Compute the sum of the natural numbers from $1$ to $100$.`, R`The sum is $5050$.`, R`There are $100$ terms, so the sum is $\frac{(1+100)\cdot100}{2}=5050$.`],
      [R`The sequence $7,\ 12,\ 17,\ \dots$ ends with the term $102$. How many terms does it have?`, R`The sequence has $20$ terms.`, R`The common difference is $5$ and $a_n=a_1+(n-1)\cdot 5$, so $102=7+(n-1)\cdot 5$, which gives $n=20$.`],
      [R`The sequence $3,\ 7,\ 11,\ 15,\ \dots$ has common difference $4$. Ha works out the $10$th term as $3+10\cdot 4=43$. What is the correct $10$th term?`, R`The $10$th term is $39$.`, R`The $n$th term is $a_1+(n-1)\cdot d$, so the $10$th term is $3+9\cdot 4=39$. Ha multiplied by $10$ instead of $9$, but from the first term to the $10$th there are only $9$ steps. And $40$ is just $10\cdot 4$.`, [], [R`$43$`, R`$39$`, R`$40$`]],
    ],
  },
};

export const g7ExtraEn: Record<string, LessonEn> = {
  "luy-thua-huu-ti": {
    s: R`The $n$th power of $x$ is the product of $n$ factors $x$. We have $x^m\cdot x^n=x^{m+n}$, $x^m:x^n=x^{m-n}$ and $(x^m)^n=x^{mn}$.`,
    w: R`A power is repeated multiplication, so multiplying two powers of the same base adds the number of factors, that is, adds the exponents. Dividing removes factors, that is, subtracts exponents.`,
    p: R`Multiplying the exponents when multiplying two powers of the same base. For $2^3\cdot2^2$ we add the exponents to get $2^5$, not $2^6$.`,
    ex: [
      [R`Calculate $\left(\frac{2}{3}\right)^3$.`, [
        [R`The third power of $\frac{2}{3}$ is the product of three factors $\frac{2}{3}$.`, R`The exponent tells how many equal factors there are.`],
        [R`Numerator and denominator are both raised to the power: $\frac{2^3}{3^3}=\frac{8}{27}$.`, R`Multiplying three equal fractions multiplies numerators together and denominators together.`],
      ], R`The result is $\frac{8}{27}$.`],
      [R`Calculate $2^5\cdot2^3:2^6$.`, [
        [R`Multiplying powers of the same base adds the exponents: $2^5\cdot2^3=2^8$.`, R`There are $5$ factors of $2$ and then $3$ more factors of $2$, making $8$ factors.`],
        [R`Dividing powers of the same base subtracts the exponents: $2^8:2^6=2^2=4$.`, R`Taking $6$ factors of $2$ from $8$ factors leaves $2$ factors.`],
      ], R`The result is $4$.`],
    ],
    dr: [
      [R`Calculate $(-2)^3$.`, R`It equals $-8$.`, R`Three factors $-2$ multiply to $-8$ because the number of negative factors is odd.`],
      [R`Calculate $\left(\frac{1}{2}\right)^4$.`, R`It equals $\frac{1}{16}$.`, R`The numerator is $1^4=1$ and the denominator is $2^4=16$.`],
      [R`Calculate $(3^2)^3:3^4$.`, R`It equals $9$.`, R`We have $(3^2)^3=3^6$, then $3^6:3^4=3^2=9$.`],
      [R`Lan computes $2^3\cdot2^2=2^6$. Where is the mistake?`, R`When multiplying powers with the same base we add the exponents: $2^3\cdot2^2=2^5$.`, R`To multiply powers with the same base we keep the base and add the exponents. Check: $8\cdot4=32=2^5$, not $2^6=64$.`, [], [R`We must multiply the bases: $2^3\cdot2^2=4^5$.`, R`There is no mistake, because $3\cdot2=6$.`, R`When multiplying powers with the same base we add the exponents: $2^3\cdot2^2=2^5$.`]],
      [R`Consider powers of rational numbers. Decide whether each statement is true or false.`, R`Statement a is false, statement b is false, statement c is true, statement d is true.`, R`Dividing powers with the same base subtracts the exponents: $2^5:2^2=2^3$, not $2^7$. A power of a power multiplies the exponents: $(2^3)^2=2^6$, not $2^5$. Both $\left(\frac{2}{3}\right)^2=\frac{4}{9}$ and $(-2)^3\cdot(-2)^2=(-2)^5=-32$ are correct.`, [], [R`We have $2^5:2^2=2^7$.`, R`We have $(2^3)^2=2^5$.`, R`We have $\left(\frac{2}{3}\right)^2=\frac{4}{9}$.`, R`We have $(-2)^3\cdot(-2)^2=-32$.`]],
    ],
  },
  "chia-ti-le": {
    s: R`To split a number $S$ into parts proportional to $a$, $b$, $c$, write the parts as $ka$, $kb$, $kc$ and use the property of equal ratios: $k=\frac{S}{a+b+c}$.`,
    w: R`Parts proportional to $a$, $b$, $c$ are $ka$, $kb$, $kc$ with the same factor $k$. They add up to $k(a+b+c)$, which equals the total, and that gives $k$.`,
    p: R`Dividing the total by the number of ratios without adding the ratios. You must divide by $a+b+c$, the sum of the parts.`,
    ex: [
      [R`Split $60$ into two parts proportional to $2$ and $3$.`, [
        [R`Let the parts be $2k$ and $3k$ with $2k+3k=60$.`, R`Parts proportional to $2$ and $3$ can be written as $k$ times those numbers.`],
        [R`So $k=12$, and the parts are $24$ and $36$.`, R`From $5k=60$ we get $k=12$, then multiply $2$ and $3$ by $k$.`],
      ], R`The two parts are $24$ and $36$.`],
      [R`Three friends invest in the ratio $1$, $2$, $3$ and make a total profit of $180$ thousand dong, shared in proportion to their investment. How much does each get?`, [
        [R`Let the three profits be $k$, $2k$ and $3k$ with $k+2k+3k=180$.`, R`The profits are proportional to the investments $1$, $2$, $3$, so they have the form $k$, $2k$, $3k$.`],
        [R`We have $6k=180$, so $k=30$; the friends get $30$, $60$ and $90$ thousand dong.`, R`Divide the total by the sum of the parts, $180:6=30$, then multiply by each factor.`],
      ], R`The three friends get $30$, $60$ and $90$ thousand dong.`],
    ],
    dr: [
      [R`Split $100$ into two parts proportional to $2$ and $3$. Find the larger part.`, R`The larger part is $60$.`, R`We have $k=100:5=20$, so the larger part is $3\cdot20=60$.`],
      [R`A triangle has perimeter $36$ cm and sides proportional to $3$, $4$, $5$. Find the longest side.`, R`The longest side is $15$ cm.`, R`We have $k=36:12=3$, so the longest side is $5\cdot3=15$ cm.`],
      [R`Three numbers $x$, $y$, $z$ are proportional to $2$, $3$, $4$ and $x+y+z=45$. Find $z-x$.`, R`We have $z-x=10$.`, R`We have $k=45:9=5$, so $z-x=(4-2)\cdot5=10$.`],
      [R`Given $\frac{x}{2}=\frac{y}{3}$ and $xy=54$ with $x>0$, find $x$.`, R`The value of $x$ is $6$.`, R`Put $x=2k$ and $y=3k$. Then $xy=6k^2=54$, so $k^2=9$ and $k=3$ because $x>0$. Hence $x=2\cdot3=6$.`],
      [R`Split the number $90$ into three parts $x;\ y;\ z$ proportional to $2;\ 3;\ 4$. Decide whether each statement is true or false.`, R`Statement a is false, statement b is true, statement c is false, statement d is true.`, R`The parts of the ratio add up to $2+3+4=9$, so each part is $90:9=10$. Hence $x=20$, $y=30$, $z=40$. Therefore $x=30$ and $z=45$ are both wrong, while $z-x=40-20=20$ is correct.`, [], [R`The part $x=30$.`, R`The part $y=30$.`, R`The part $z=45$.`, R`The difference $z-x=20$.`]],
    ],
  },
};

export const g8ExtraEn: Record<string, LessonEn> = {
  "pt-tich": {
    s: R`The equation $A(x)\cdot B(x)=0$ is equivalent to $A(x)=0$ or $B(x)=0$. Bring the left side to a product of factors, then solve each equation.`,
    w: R`If a product is $0$, at least one factor is $0$, because the product of two numbers different from $0$ is different from $0$. So we only need to set each factor equal to $0$ and solve separately.`,
    p: R`Dividing both sides by $x$ and so losing the root $x=0$. For $x^2-5x=0$ take out the common factor $x(x-5)=0$; do not divide.`,
    ex: [
      [R`Solve the equation $(x-2)(x+3)=0$.`, [
        [R`A product is $0$ when one of the two factors is $0$.`, R`If two numbers have product $0$, at least one of them is $0$.`],
        [R`From $x-2=0$ we get $x=2$ and from $x+3=0$ we get $x=-3$.`, R`Solve each linear equation obtained.`],
      ], R`The equation has two solutions, $x=2$ and $x=-3$.`],
      [R`Solve the equation $x^2-5x=0$.`, [
        [R`Factorise $x^2-5x=x(x-5)$.`, R`Take out the common factor $x$ so the left side becomes a product.`],
        [R`So $x=0$ or $x-5=0$, that is $x=5$.`, R`Each factor equal to $0$ gives one solution.`],
      ], R`The equation has two solutions, $x=0$ and $x=5$.`],
    ],
    dr: [
      [R`Solve the equation $(2x-4)(x+1)=0$.`, R`The solutions are $x=2$ and $x=-1$.`, R`From $2x-4=0$ we get $x=2$ and from $x+1=0$ we get $x=-1$.`],
      [R`Solve the equation $x^2-9=0$.`, R`The solutions are $x=3$ and $x=-3$.`, R`Factorising $(x-3)(x+3)=0$ gives $x=3$ or $x=-3$.`],
      [R`Solve the equation $x^2-3x+2=0$.`, R`The solutions are $x=1$ and $x=2$.`, R`Factorising $(x-1)(x-2)=0$ gives $x=1$ or $x=2$.`],
      [R`Solve the equation $x^3-4x=0$.`, R`The solutions are $x=0$, $x=2$ and $x=-2$.`, R`Take out the common factor: $x(x^2-4)=x(x-2)(x+2)=0$. Each factor equal to $0$ gives one solution.`],
      [R`Binh solves $(x-1)(x+2)=4$ and writes $x-1=4$ or $x+2=4$. Choose the correct remark.`, R`We must rewrite it as $x^2+x-6=0$, so $x=2$ or $x=-3$.`, R`If a product is $0$ then some factor is $0$; if a product is $4$ it does not follow that a factor is $4$. Rewriting as $x^2+x-6=0$, that is $(x-2)(x+3)=0$, gives $x=2$ or $x=-3$. Testing $x=5$: $4\cdot7=28\neq4$.`, [], [R`It must be $x-1=2$ or $x+2=2$, because $2\cdot2=4$ and both factors equal $2$.`, R`Binh is correct, so $x=5$ or $x=2$.`, R`We must rewrite it as $x^2+x-6=0$, so $x=2$ or $x=-3$.`]],
    ],
  },
  "pt-mau": {
    s: R`For an equation with the unknown in a denominator, find the condition that makes every denominator different from $0$, clear the denominators, solve the resulting equation, then check the solutions against the condition.`,
    w: R`A fraction only makes sense when its denominator is not $0$, so the condition is found first. Clearing denominators can produce a solution that makes a denominator $0$, so every solution must be checked against the condition.`,
    p: R`Solving and accepting every solution without checking the condition. A solution that makes a denominator $0$ is extraneous and must be rejected.`,
    ex: [
      [R`Solve the equation $\frac{2}{x-1}=1$.`, [
        [R`The condition of the equation is $x\ne1$.`, R`The denominator $x-1$ must not be $0$.`],
        [R`Multiplying both sides by $x-1$ gives $2=x-1$, so $x=3$.`, R`Clear the denominator by multiplying both sides by $x-1$.`],
        [R`The value $x=3$ satisfies the condition $x\ne1$.`, R`A solution must differ from the value that makes the denominator $0$.`],
      ], R`The solution of the equation is $x=3$.`],
      [R`Solve the equation $\frac{x}{x-2}=\frac{2}{x-2}$.`, [
        [R`The condition of the equation is $x\ne2$.`, R`The denominator $x-2$ must not be $0$.`],
        [R`Clearing the denominator gives $x=2$.`, R`Two fractions with the same denominator are equal when their numerators are equal.`],
        [R`The value $x=2$ does not satisfy the condition, so it is rejected.`, R`With $x=2$ the denominator is $0$, so the division has no meaning.`],
      ], R`The equation has no solution.`],
    ],
    dr: [
      [R`Solve the equation $\frac{3}{x+1}=1$.`, R`The solution is $x=2$.`, R`The condition is $x\ne-1$, and clearing the denominator gives $3=x+1$, so $x=2$.`],
      [R`Solve the equation $\frac{1}{x}+\frac{1}{2}=1$.`, R`The solution is $x=2$.`, R`The condition is $x\ne0$, and $\frac{1}{x}=\frac{1}{2}$, so $x=2$.`],
      [R`Solve the equation $\frac{x+1}{x-1}=\frac{2}{x-1}+3$.`, R`The equation has no solution.`, R`Clearing denominators gives $x+1=2+3(x-1)$, so $x=1$, but $x=1$ makes a denominator $0$ so it is rejected.`],
      [R`A student solves $\frac{x^2}{x-3}=\frac{9}{x-3}$, gets $x=3$ or $x=-3$, and concludes that both are solutions. Where is the mistake?`, R`The condition is $x\neq3$, so $x=3$ must be rejected and the only solution is $x=-3$.`, R`Clearing the denominator gives $x^2=9$, that is $x=\pm3$. But $x=3$ makes the denominator $0$, so it is rejected and only $x=-3$ remains.`, [], [R`The condition is $x\neq3$, so $x=3$ must be rejected and the only solution is $x=-3$.`, R`We must reject $x=-3$ and keep $x=3$.`, R`There is no mistake, because both values satisfy $x^2=9$.`]],
      [R`Lan solves $\frac{x}{x-2}-3=\frac{4}{x-2}$ by multiplying both sides by $x-2$ and writes $x-3=4$, so $x=7$. Choose the correct remark.`, R`The $3$ must also be multiplied by $x-2$: $x-3(x-2)=4$, so $x=1$.`, R`When multiplying both sides by $x-2$ every term must be multiplied, including $-3$: $x-3(x-2)=4$, that is $-2x+6=4$ and $x=1$. The condition $x\neq2$ holds. Check $x=1$: $\frac{1}{-1}-3=-4$ and $\frac{4}{-1}=-4$.`, [], [R`The $3$ must also be multiplied by $x-2$: $x-3(x-2)=4$, so $x=1$.`, R`Lan is correct, because both sides were multiplied by $x-2$ so the solution is $x=7$.`, R`We must reject $x=7$ because it makes the denominator $0$.`]],
    ],
  },
};
