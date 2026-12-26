/** Bản tiếng Anh của lớp 11, hai bài về dãy số (lop11extra7.ts). */
import type { LessonEn } from "./types.ts";

const R = String.raw;

export const g11Extra8En: Record<string, LessonEn> = {
  "day-so-tq": {
    s: R`A sequence is a function defined on the positive integers, written $(u_n)$ with $u_1$ the first term. A sequence can be given by a formula for the general term $u_n=f(n)$ or by a recurrence that gives $u_1$ and $u_{n+1}$ in terms of $u_n$. A sequence is increasing when $u_{n+1}>u_n$ for every $n$, decreasing when $u_{n+1}<u_n$, and bounded above or below when every term is smaller or larger than a fixed number. To study monotonicity we study the sign of the difference $u_{n+1}-u_n$.`,
    w: R`A sequence is only a list of numbers indexed by $n$, so everything about its behaviour comes from comparing consecutive terms; the sign of the difference tells at once whether it rises or falls.`,
    p: R`Guessing a general formula from too few terms without checking it against the recurrence, or concluding that a sequence is increasing from its first two terms only.`,
    ex: [
      [R`Let $(u_n)$ have $u_1=2$ and $u_{n+1}=2u_n-1$. Compute the first four terms and guess the general term.`, [
        [R`We have $u_2=2\cdot2-1=3$, $u_3=2\cdot3-1=5$ and $u_4=2\cdot5-1=9$.`, R`Substitute each previous term into the recurrence in turn.`],
        [R`The terms $2$, $3$, $5$, $9$ exceed $1$ by $1$, $2$, $4$, $8$ respectively, so we guess $u_n=2^{n-1}+1$.`, R`The difference $u_n-1$ doubles at each step so it is a power of $2$.`],
      ], R`The first four terms are $2$, $3$, $5$, $9$ and $u_n=2^{n-1}+1$.`],
      [R`Study the monotonicity and boundedness of the sequence $u_n=\frac{n+1}{n}$.`, [
        [R`We have $u_n=1+\frac1n$ so $u_{n+1}-u_n=\frac1{n+1}-\frac1n=-\frac{1}{n(n+1)}<0$.`, R`The difference of two consecutive terms is negative for every $n$ so the sequence is decreasing.`],
        [R`Since $\frac1n>0$ we have $u_n>1$, and since $u_1=2$ and the sequence is decreasing, $u_n\le2$.`, R`In a decreasing sequence the first term is the largest.`],
      ], R`The sequence is decreasing and bounded, with $1<u_n\le2$.`],
    ],
    dr: [
      [R`Let $u_n=n^2-3n$. Compute $u_5$.`, R`The term $u_5$ equals $10$.`, R`Substitute $n=5$ into the formula: $u_5=25-15=10$.`],
      [R`A sequence has $u_1=1$ and $u_{n+1}=u_n+2n$. Compute $u_4$.`, R`The term $u_4$ equals $13$.`, R`We have $u_2=1+2=3$, $u_3=3+4=7$ and $u_4=7+6=13$.`],
      [R`Let $u_n=\frac{n+1}{n}$. Decide whether each statement is true or false.`, R`Statements b and c are true, statements a and d are false.`, R`We have $u_n=1+\frac1n$ so $u_1=2$ and the sequence is decreasing, hence $u_n>2$ is not true for every $n$ and the sequence is not increasing.`, [], [R`Every term satisfies $u_n>2$.`, R`The first term is $u_1=2$.`, R`The sequence $(u_n)$ is decreasing.`, R`The sequence $(u_n)$ is increasing.`]],
      [R`Let $u_n=2n+1$. Compute $u_{10}$.`, R`The term $u_{10}$ equals $21$.`, R`Substitute $n=10$ into the formula: $u_{10}=2\cdot10+1=21$.`],
      [R`A sequence has $u_1=2$ and $u_{n+1}=3u_n-1$. A student computes $u_3=3\cdot2-1=5$. What is the correct value of $u_3$?`, R`The term $u_3$ equals $14$.`, R`We must compute step by step: $u_2=3\cdot2-1=5$ and then $u_3=3\cdot5-1=14$. The student stopped at $u_2$, and the value $15$ comes from dropping the subtraction of $1$.`, [], [R`$5$`, R`$14$`, R`$15$`]]
    ],
  },
  "tong-cap-so": {
    s: R`An arithmetic progression has $u_n=u_1+(n-1)d$ and the sum of its first $n$ terms is $S_n=\frac{n(u_1+u_n)}{2}$. A geometric progression has $u_n=u_1q^{n-1}$ and, when $q\ne1$, the sum $S_n=u_1\cdot\frac{1-q^n}{1-q}$. In real-world problems, if each step adds the same amount the progression is arithmetic, and if each step multiplies by the same ratio it is geometric. Before using a formula, identify the type of progression correctly.`,
    w: R`The sum of an arithmetic progression is the number of terms times the average of the first and last terms, because the terms pair up symmetrically; the geometric sum comes from multiplying the sum by the ratio and subtracting.`,
    p: R`Using the arithmetic formula for a progression that multiplies by a ratio, or forgetting that the geometric formula needs the ratio to be different from $1$.`,
    ex: [
      [R`An arithmetic progression has $u_1=3$ and common difference $d=4$. Find the sum of the first $20$ terms.`, [
        [R`The twentieth term is $u_{20}=3+19\cdot4=79$.`, R`Substitute $n=20$ into the formula for the general term.`],
        [R`The sum is $S_{20}=\frac{20\cdot(3+79)}{2}=820$.`, R`The sum is half the number of terms times the sum of the first and last terms.`],
      ], R`The sum of the first $20$ terms equals $820$.`],
      [R`A geometric progression has $u_1=2$ and common ratio $q=3$. Find the sum of the first $5$ terms.`, [
        [R`Since $q\ne1$ we have $S_5=2\cdot\frac{1-3^5}{1-3}$.`, R`Use the sum formula of a geometric progression with ratio different from one.`],
        [R`We get $S_5=2\cdot\frac{1-243}{-2}=242$.`, R`Compute $3^5=243$ and simplify.`],
      ], R`The sum of the first $5$ terms equals $242$.`],
    ],
    dr: [
      [R`An arithmetic progression has $u_1=5$ and $d=3$. Find the sum of the first $10$ terms.`, R`The sum equals $185$.`, R`We have $u_{10}=5+9\cdot3=32$ so $S_{10}=\frac{10\cdot37}{2}=185$.`],
      [R`A geometric progression has $u_1=1$ and $q=2$. Find the sum of the first $8$ terms.`, R`The sum equals $255$.`, R`We have $S_8=\frac{1-256}{1-2}=255$.`],
      [R`Each month a person saves $100$ thousand dong more than the month before, starting with $500$ thousand dong in the first month. Decide whether each statement is true or false.`, R`Statements b and d are true, statements a and c are false.`, R`The savings form an arithmetic progression with difference $100$, the twelfth month saves $1600$ thousand dong, and the total over twelve months is $\frac{12\cdot(500+1600)}{2}=12600$ thousand dong and not $12000$.`, [], [R`The total savings over $12$ months equal $12000$ thousand dong.`, R`The amount saved in the $12$th month is $1600$ thousand dong.`, R`The monthly amounts form a geometric progression.`, R`The monthly amounts form an arithmetic progression.`]],
      [R`An arithmetic progression has $u_1=2$, common difference $d=3$ and the sum of the first $n$ terms equals $77$. Find $n$.`, R`We obtain $n=7$.`, R`From $S_n=\frac{n(4+3(n-1))}{2}=77$ we get $3n^2+n-154=0$, so $n=7$ because $n>0$.`],
      [R`In the first month a person saves $500$ thousand dong, and each later month saves $100$ thousand dong more than the month before. A student computes $u_6=500+6\cdot100=1100$ and then $S_6=\frac{6(500+1100)}{2}=4800$. What is the correct total after $6$ months, in thousand dong?`, R`The total is $4500$ thousand dong.`, R`The sixth month's amount is $u_6=500+5\cdot100=1000$, since there are only $5$ increases from the first month to the sixth. Then $S_6=\frac{6(500+1000)}{2}=4500$.`, [], [R`$4800$`, R`$4500$`, R`$3000$`]]
    ],
  },
};
