/** Bản tiếng Anh của lớp 10, bài vận dụng cao về xác suất cổ điển (lop1011extra9.ts). */
import type { LessonEn } from "./types.ts";

const R = String.raw;

export const g10Extra10En: Record<string, LessonEn> = {
  "vdc-xs-10": {
    s: R`The classical probability of an event $A$ is $P(A)=\frac{n(A)}{n(\Omega)}$ when the outcomes are equally likely. For the complementary event $\overline{A}$ we have $P(A)=1-P(\overline{A})$, which is very convenient for "at least one" problems. The number of outcomes is usually computed with the multiplication rule or with combinations $C_n^k$. Before computing, make sure that all outcomes of the sample space are equally likely.`,
    w: R`Counting the opposite event is often much shorter than counting the event itself, especially when the question says "at least one"; the complement rule turns a long case analysis into a single subtraction.`,
    p: R`Counting ordered outcomes in the numerator and unordered ones in the denominator, or using the formula when the outcomes are not equally likely.`,
    ex: [
      [R`Two fair dice are rolled. Find the probability that the sum of the two faces is not less than $10$ and the probability that at least one face is $6$.`, [
        [R`The sample space has $6\cdot6=36$ equally likely outcomes.`, R`Each die has $6$ faces and the two dice are independent.`],
        [R`A sum of at least $10$ occurs for $(4;\ 6)$, $(5;\ 5)$, $(6;\ 4)$, $(5;\ 6)$, $(6;\ 5)$, $(6;\ 6)$, that is $6$ outcomes, so the probability is $\frac{6}{36}=\frac16$.`, R`List all the pairs with a sum from $10$ to $12$.`],
        [R`The complement of "at least one face is $6$" is "no face is $6$" with $5\cdot5=25$ outcomes, so the required probability is $1-\frac{25}{36}=\frac{11}{36}$.`, R`Counting the complement is easier than counting directly the cases that contain a $6$.`],
      ], R`The probabilities are $\frac16$ and $\frac{11}{36}$.`],
      [R`$3$ students are chosen at random from a group of $10$ students with $6$ boys and $4$ girls. Find the probability that there is at least one girl.`, [
        [R`The sample space has $C_{10}^3=120$ ways of choosing.`, R`Choose $3$ people from $10$ without regard to order.`],
        [R`The complement is choosing only boys, in $C_6^3=20$ ways, so the required probability is $1-\frac{20}{120}=\frac56$.`, R`At least one girl is the complement of having no girl at all.`],
      ], R`The required probability equals $\frac56$.`],
    ],
    dr: [
      [R`Two fair dice are rolled. Find the probability that the sum of the two faces equals $7$.`, R`The probability equals $\frac16$.`, R`There are $6$ pairs with a sum of $7$ among $36$ outcomes, so the probability is $\frac{6}{36}=\frac16$.`],
      [R`Three fair coins are tossed. Find the probability that there is at least one tail.`, R`The probability equals $\frac78$.`, R`The complement is that all three show heads with probability $\frac18$, so the required probability is $1-\frac18=\frac78$.`],
      [R`$3$ students are chosen at random from $10$ students with $6$ boys and $4$ girls. Decide whether each statement is true or false.`, R`Statements b and c are true, statements a and d are false.`, R`There are $C_{10}^3=120$ ways, all boys in $20$ ways gives probability $\frac16$, all girls in $C_4^3=4$ ways gives $\frac1{30}$, and the probability of at least one girl is $\frac56$ and not $\frac16$.`, [], [R`The probability of at least one girl equals $\frac16$.`, R`The probability that all three students are boys equals $\frac16$.`, R`The probability that all three students are girls equals $\frac1{30}$.`, R`The number of ways of choosing $3$ students from $10$ is $720$.`]],
      [R`A draw of $3$ cards is made at random from $10$ cards numbered $1;\ 2;\ \dots;\ 10$. Find the probability that at least one card shows an even number.`, R`The probability is $\frac{11}{12}$.`, R`The complementary event is that all three cards are odd, which has $C_5^3=10$ ways out of $C_{10}^3=120$. The required probability is $1-\frac{10}{120}=\frac{11}{12}$.`],
      [R`Ha solves: "$2$ students are chosen at random from $8$ students: $5$ boys and $3$ girls. For at least one girl, choose $1$ girl from $3$ and $1$ student from $5$ boys, so the probability is $\frac{C_3^1\cdot C_5^1}{C_8^2}=\frac{15}{28}$". Which choice states Ha's mistake correctly?`, R`Ha missed the case of two girls; the correct probability is $\frac{9}{14}$.`, R`At least one girl covers exactly one girl ($15$ ways) and two girls ($C_3^2=3$ ways), so the probability is $\frac{15+3}{28}=\frac{9}{14}$. Alternatively $1-\frac{C_5^2}{C_8^2}=1-\frac{10}{28}=\frac{9}{14}$.`, [], [R`Ha should divide by $8^2=64$ because each pick has $8$ students, so the correct probability is $\frac{15}{64}$.`, R`Ha missed the case of two girls: the correct probability is $\frac{15+3}{28}=\frac{9}{14}$.`, R`Ha is right because "at least one girl" only means exactly one girl, so the answer stays $\frac{15}{28}$.`]],
    ],
  },
};
