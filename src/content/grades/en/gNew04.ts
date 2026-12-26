/** Bản tiếng Anh của các bài bổ sung lớp 4 (lopNew04.ts). */
import type { LessonEn } from "./types.ts";

const R = String.raw;

export const gNew04En: Record<string, LessonEn> = {
  "chia-het-2-5": {
    s: R`A number whose last digit is $0$, $2$, $4$, $6$ or $8$ is divisible by $2$. A number whose last digit is $0$ or $5$ is divisible by $5$. A number whose last digit is $0$ is divisible by both $2$ and $5$.`,
    w: R`Every number made of whole tens is divisible by $2$ and by $5$, because $10=2\times 5$. Each number is a number of whole tens plus its last digit, so whether it is divisible depends only on the last digit.`,
    p: R`Thinking that a number divisible by $5$ must end in $0$. A number ending in $5$ is also divisible by $5$, for example $25$ and $145$.`,
    ex: [
      [R`Among the numbers $3\,560$, $4\,175$ and $2\,918$, which are divisible by $2$ and which are divisible by $5$?`, [
        [R`Look at the last digits: $3\,560$ ends in $0$, $4\,175$ ends in $5$, $2\,918$ ends in $8$.`, R`We only need the last digit to know whether a number is divisible by $2$ or by $5$.`],
        [R`The number $3\,560$ is divisible by both $2$ and $5$, the number $4\,175$ only by $5$, and the number $2\,918$ only by $2$.`, R`A last digit of $0$ fits both rules, a last digit of $5$ is odd, and $8$ is neither $0$ nor $5$.`],
      ], R`The numbers $3\,560$ and $2\,918$ are divisible by $2$. The numbers $3\,560$ and $4\,175$ are divisible by $5$.`],
      [R`Write a digit in the box so that the number $47\square$ is divisible by both $2$ and $5$.`, [
        [R`Divisible by $2$ means the last digit is $0$, $2$, $4$, $6$ or $8$. Divisible by $5$ means the last digit is $0$ or $5$.`, R`The number must follow both rules at the same time.`],
        [R`The only digit in both groups is $0$, so the box holds $0$ and the number is $470$.`, R`Check: $470:10=47$, so $470$ is divisible by $2$ and by $5$.`],
      ], R`The box holds the digit $0$, which gives the number $470$.`],
    ],
    dr: [
      [R`Among the numbers $345$, $128$ and $706$, which one is divisible by $5$?`, R`The number $345$ is divisible by $5$.`, R`Only $345$ has last digit $5$, while $128$ and $706$ end in $8$ and $6$.`],
      [R`Is the number $1\,360$ divisible by both $2$ and $5$?`, R`Yes, because the last digit is $0$.`, R`The last digit is $0$, so the number is divisible by $2$ and by $5$.`, [], ["Yes.", "No."]],
      [R`What is the largest three-digit number divisible by $5$?`, R`It is the number $995$.`, R`The number $999$ ends in $9$, so it is not divisible by $5$. Going down to the nearest number ending in $5$ gives $995$.`],
      [R`About divisibility by $2$ and $5$. Decide whether each statement is true or false.`, R`Statement a is true, b is false, c is false, d is true.`, R`The number $124$ ends in $4$, so it is divisible by $2$. The number $25$ ends in $5$ and is odd, yet it is still divisible by $5$. The number $1\,230$ ends in $0$, so it is divisible by both $2$ and $5$.`, [], [R`A number whose last digit is $4$ is divisible by $2$.`, R`A number whose last digit is $5$ is divisible by $2$.`, R`A number divisible by $5$ must have last digit $0$.`, R`The number $1\,230$ is divisible by both $2$ and $5$.`]],
    ],
  },
  "chia-het-9-3": {
    s: R`A number whose digit sum is divisible by $9$ is divisible by $9$. A number whose digit sum is divisible by $3$ is divisible by $3$. A number divisible by $9$ is also divisible by $3$, but a number divisible by $3$ need not be divisible by $9$.`,
    w: R`The numbers $10$, $100$, $1\,000$ leave remainder $1$ when divided by $9$. So the number $2\,358$ leaves the same remainder on division by $9$ as the sum $2+3+5+8$. Since $3$ is a divisor of $9$, the same method works for $3$.`,
    p: R`Thinking that a number divisible by $3$ is also divisible by $9$. The number $12$ is divisible by $3$ but not by $9$. On the other hand, a number divisible by $9$ is always divisible by $3$.`,
    ex: [
      [R`Is the number $2\,358$ divisible by $9$? Is it divisible by $3$?`, [
        [R`Add the digits: $2+3+5+8=18$.`, R`The rules for $9$ and $3$ use the digit sum, not the last digit.`],
        [R`Since $18$ is divisible by $9$, the number $2\,358$ is divisible by $9$, and also by $3$.`, R`A number divisible by $9$ is divisible by $3$, because $9$ is divisible by $3$.`],
      ], R`The number $2\,358$ is divisible by both $9$ and $3$.`],
      [R`Is the number $4\,125$ divisible by $3$? Is it divisible by $9$?`, [
        [R`The digit sum is $4+1+2+5=12$.`, R`Add the digits of the given number to use the rule.`],
        [R`The number $12$ is divisible by $3$ but not by $9$, so $4\,125$ is divisible by $3$ and not by $9$.`, R`To be divisible by $9$, the digit sum must be divisible by $9$.`],
      ], R`The number $4\,125$ is divisible by $3$ but not by $9$.`],
    ],
    dr: [
      [R`Is the number $513$ divisible by $9$?`, R`Yes, because the digit sum is $9$.`, R`We have $5+1+3=9$ and $9$ is divisible by $9$, so the number $513$ is divisible by $9$.`, [], ["Yes.", "No."]],
      [R`Among the numbers $231$, $452$ and $719$, which one is divisible by $3$?`, R`The number $231$ is divisible by $3$.`, R`The digit sum of $231$ is $6$, which is divisible by $3$. The digit sums of $452$ and $719$ are $11$ and $17$, neither divisible by $3$.`],
      [R`Write a digit in the box so that the number $73\square$ is divisible by $9$.`, R`The digit to write is $8$.`, R`The two digits already there add up to $7+3=10$. The digit sum must reach $18$, so the missing digit is $8$ and the number is $738$.`],
      [R`Lan says: "The number $1\,236$ has digit sum $12$, and $12$ is divisible by $3$, so $1\,236$ is divisible by $9$." Where is Lan wrong?`, R`The sum $12$ is only divisible by $3$, so $1\,236$ is only divisible by $3$.`, R`The sum $12$ leaves remainder $3$ when divided by $9$, so the number $1\,236$ is not divisible by $9$. It is only divisible by $3$.`, [], [R`The digit sum was added wrongly, it should be $13$.`, R`The sum $12$ is only divisible by $3$, not by $9$, so the number is only divisible by $3$.`, R`A number divisible by $3$ is not divisible by any other number.`]],
    ],
  },
  "bieu-thuc-chu-4": {
    s: R`An expression with letters has letters standing in for numbers, for example $a+4$ or $3\times n$. When a letter is given a particular value, we replace the letter by that number and calculate. The result is the value of the expression for that value of the letter.`,
    w: R`A letter in an expression is a blank to be filled with a number. Replace the letter by a number and do the operations in the right order to get the value of the expression, so one expression serves many different cases.`,
    p: R`Joining a number and a letter into one number, such as writing $3$ and $4$ as $34$. The expression $3\times n$ with $n=4$ equals $3\times 4=12$, not $34$.`,
    ex: [
      [R`Nam has $a$ exercise books and his mother buys $4$ more. Write an expression for his books, then calculate it when $a=6$.`, [
        [R`The number of books afterwards is $a+4$.`, R`He has $a$ books and gets $4$ more, so we add.`],
        [R`With $a=6$ we get $a+4=6+4=10$.`, R`Replace the letter $a$ by the number $6$ and calculate.`],
      ], R`The expression is $a+4$, and when $a=6$ Nam has $10$ books.`],
      [R`Calculate the value of the expression $3\times n-5$ when $n=4$ and when $n=7$.`, [
        [R`For $n=4$: $3\times 4-5=12-5=7$.`, R`Multiply first and subtract after, because multiplication comes before subtraction.`],
        [R`For $n=7$: $3\times 7-5=21-5=16$.`, R`A different value of $n$ gives a different value of the expression.`],
      ], R`When $n=4$ the expression equals $7$, and when $n=7$ it equals $16$.`],
    ],
    dr: [
      [R`Calculate the value of the expression $a+9$ when $a=8$.`, R`The value is $17$.`, R`Replace $a$ by $8$ to get $8+9=17$.`],
      [R`Each box holds $m$ pens. There are $4$ such boxes. Which expression gives the number of pens in $4$ boxes?`, R`The expression is $4\times m$.`, R`Each box holds $m$ pens and the four boxes are alike, so we take $4\times m$. For example $m=5$ gives $20$ pens.`, [], [R`$m+4$`, R`$4\times m$`, R`$m:4$`]],
      [R`Calculate the value of the expression $2\times a+b$ when $a=5$ and $b=3$.`, R`The value is $13$.`, R`Substituting gives $2\times 5+3$. Multiply first: $10+3=13$.`],
      [R`With $a=3$ and $b=5$, decide whether each statement is true or false.`, R`Statement a is true, b is false, c is true, d is false.`, R`We have $a+b=8$ and $a\times b=15$, so statement b is false. The difference $b-a=2$. And $b\times a-a=15-3=12$, not $10$.`, [], [R`The expression $a+b$ has value $8$.`, R`The expression $a\times b$ has value $8$.`, R`The expression $b-a$ has value $2$.`, R`The expression $b\times a-a$ has value $10$.`]],
    ],
  },
  "cong-thuc-chu-4": {
    s: R`We use letters to write a rule that is true in every case. The perimeter of a square with side $a$ is $P=a\times 4$. The perimeter of a rectangle with length $a$ and width $b$ is $P=(a+b)\times 2$. To calculate, replace the letters by the actual measurements.`,
    w: R`Perimeter is the sum of the lengths of the sides. A rectangle has two long sides and two short sides, so its perimeter is $a+b+a+b=(a+b)\times 2$. A square has four equal sides, so its perimeter is $a\times 4$.`,
    p: R`Leaving out the brackets, so that only the width is multiplied by $2$. Add the length and the width first, and only then multiply by $2$.`,
    ex: [
      [R`Calculate the perimeter of a square with side $6$ cm.`, [
        [R`The perimeter formula of a square is $P=a\times 4$.`, R`A square has four equal sides, so the perimeter is the side times $4$.`],
        [R`Replace $a=6$ in the formula: $P=6\times 4=24$ cm.`, R`Replace the letter by the measurement and multiply.`],
      ], R`The perimeter of the square is $24$ cm.`],
      [R`Calculate the perimeter of a rectangle with length $9$ m and width $5$ m.`, [
        [R`The perimeter formula of a rectangle is $P=(a+b)\times 2$.`, R`The perimeter is the sum of four sides, two lengths and two widths.`],
        [R`Replace $a=9$ and $b=5$: $P=(9+5)\times 2=14\times 2=28$ m.`, R`Calculate inside the brackets first, then multiply by $2$.`],
      ], R`The perimeter of the rectangle is $28$ m.`],
    ],
    dr: [
      [R`Calculate the perimeter of a square with side $8$ cm.`, R`The perimeter is $32$ cm.`, R`Use $P=a\times 4$ with $a=8$ to get $8\times 4=32$.`],
      [R`Calculate the perimeter of a rectangle with length $12$ cm and width $8$ cm.`, R`The perimeter is $40$ cm.`, R`Adding the length and the width gives $20$, and multiplying by $2$ gives $40$.`],
      [R`A square has perimeter $36$ m. How many metres long is its side?`, R`The side is $9$ m long.`, R`The perimeter is the side times $4$, so the side is the perimeter divided by $4$, that is $36:4=9$.`],
      [R`Minh calculates the perimeter of a rectangle $10$ cm long and $6$ cm wide as $10+6\times 2=22$ cm. Where is this wrong?`, R`We must add first and then multiply by $2$, so the perimeter is $32$ cm.`, R`Multiplication comes first, so $10+6\times 2$ only multiplies the width by $2$. Brackets are needed: $(10+6)\times 2=32$.`, [], [R`We must multiply $10$ by $2$ first and then add $6$.`, R`We must add the length and the width first and then multiply by $2$, giving $32$ cm.`, R`The perimeter is $10\times 6=60$ cm.`]],
    ],
  },
  "kiem-dem-4": {
    s: R`When we do something many times, such as tossing a coin or rolling a die, we record each result with a tally mark. Every five marks are grouped together to make counting easier. Count the marks of each result to see how many times it happened.`,
    w: R`Each attempt gives exactly one result, so each time we draw exactly one mark. So the total number of marks for all results must equal the number of attempts, and that is how we check a tally table.`,
    p: R`Missing a mark or drawing one twice, so that the total of the marks differs from the number of attempts. Also, a result that came up many times is not certain to come up next time.`,
    ex: [
      [R`Ha tosses a coin $10$ times and records: T, H, H, T, H, H, T, H, T, H (T is tails, H is heads). How many times does each side appear?`, [
        [R`Count tails (T): the $1$st, $4$th, $7$th and $9$th tosses, so $4$ times.`, R`Draw one mark for each time it appears, then count the marks.`],
        [R`The number of times heads appears is $10-4=6$ times.`, R`Each toss gives exactly one side, so the counts of the two sides add up to $10$.`],
      ], R`Tails appears $4$ times and heads appears $6$ times.`],
      [R`A die is rolled $12$ times and gives: $3$, $5$, $1$, $3$, $6$, $3$, $2$, $5$, $3$, $4$, $1$, $3$. Which face appears most often, and how many times?`, [
        [R`Tally: face $3$ appears $5$ times, face $5$ appears $2$ times, face $1$ appears $2$ times, and faces $2$, $4$, $6$ appear $1$ time each.`, R`Read each roll in turn and draw a mark on the row of that face.`],
        [R`Check: $5+2+2+1+1+1=12$, exactly the number of rolls.`, R`The tallies must add up to the number of attempts, otherwise we missed one or counted one twice.`],
      ], R`Face $3$ appears most often, $5$ times.`],
    ],
    dr: [
      [R`Mai draws a ball $8$ times, putting it back each time. The results are: R, B, R, R, B, R, B, R (R is red, B is blue). How many times is a red ball drawn?`, R`A red ball is drawn $5$ times.`, R`The blue ball (B) appears $3$ times, so the red ball appears $8-3=5$ times.`],
      [R`In a tally table, oranges have two groups of five marks and $3$ extra marks. How many oranges are there?`, R`There are $13$ oranges.`, R`Each group has $5$ marks, so two groups make $2\times 5=10$ marks, and $3$ more gives $13$.`],
      [R`A die is rolled $20$ times. Face $1$ appears $3$ times, face $2$ appears $4$ times, face $3$ appears $2$ times, face $4$ appears $5$ times, face $5$ appears $3$ times. How many times does face $6$ appear?`, R`Face $6$ appears $3$ times.`, R`The first five faces appear $3+4+2+5+3=17$ times. The remaining count for face $6$ is $20-17=3$.`],
      [R`Ha tosses a coin $10$ times and gets heads $7$ times. Decide whether each statement is true or false.`, R`Statement a is true, b is false, c is true, d is false.`, R`Tails appears $10-7=3$ times and heads appears $7-3=4$ times more than tails. The results of past tosses do not tell us for certain what the next toss gives.`, [], [R`Tails appears $3$ times.`, R`The next toss is certain to give tails.`, R`Heads appears $4$ times more than tails.`, R`If we toss another $10$ times, heads is certain to appear $7$ times again.`]],
    ],
  },
};
