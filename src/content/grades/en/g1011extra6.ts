/** Bản tiếng Anh của lớp 10, phần chi tiết thứ sáu (lop1011extra6.ts). */
import type { LessonEn } from "./types.ts";

const R = String.raw;

export const g10Extra7En: Record<string, LessonEn> = {
  "menh-de-luong-tu": {
    s: R`A statement with a variable $P(x)$ becomes a proposition when $x$ is replaced by a specific value. The symbol $\forall x\in X:\ P(x)$ reads "for every $x$ in $X$ we have $P(x)$", and $\exists x\in X:\ P(x)$ reads "there exists $x$ in $X$ such that $P(x)$". The negation of "for every" is "there exists" together with the negated statement, and conversely. The implication $P\Rightarrow Q$ is false only when $P$ is true and $Q$ is false; the equivalence $P\Leftrightarrow Q$ is true when $P$ and $Q$ are both true or both false.`,
    w: R`A single counterexample is enough to refute a statement that says "for every", while a single example is enough to prove one that says "there exists"; this asymmetry is why the negation swaps the two quantifiers.`,
    p: R`Negating only the inner statement and keeping the same quantifier, or believing that an implication is false whenever its converse is false.`,
    ex: [
      [R`Consider the proposition $P:\ \forall x\in\mathbb R:\ x^2>x$. Is it true or false, and what is its negation?`, [
        [R`For $x=1$ we have $1^2-1=0$, so $x^2>x$ does not hold.`, R`One counterexample is enough to refute a statement with the quantifier "for every".`],
        [R`So $P$ is false, and the negation of $P$ is $\exists x\in\mathbb R:\ x^2\le x$, which is true.`, R`The negation of "for every" is "there exists", and the negation of $x^2>x$ is $x^2\le x$.`],
      ], R`The proposition $P$ is false and its negation is true.`],
      [R`Consider the proposition "If $x>2$ then $x^2>4$" and its converse. Is each of them true or false?`, [
        [R`If $x>2$ then $x^2>4$ is always true because the square of a number larger than $2$ is larger than $4$.`, R`The squaring function is increasing on positive numbers, so it keeps the direction of the inequality.`],
        [R`The converse "if $x^2>4$ then $x>2$" is false for $x=-3$, because $(-3)^2-4=5>0$ but $-3<2$.`, R`One counterexample shows that an implication is false.`],
      ], R`The direct implication is true and the converse is false.`],
    ],
    dr: [
      [R`What is the negation of the proposition $\forall x\in\mathbb R:\ x^2-2x+1\ge0$?`, R`The negation is $\exists x\in\mathbb R:\ x^2-2x+1<0$.`, R`The negation of "for every" is "there exists", and the negation of $\ge0$ is $<0$.`, [], [R`$\exists x\in\mathbb R:\ x^2-2x+1<0$`, R`$\forall x\in\mathbb R:\ x^2-2x+1<0$`, R`$\exists x\in\mathbb R:\ x^2-2x+1\ge0$`]],
      [R`Find a natural number $x$ with $x^2=16$ to show that the proposition $\exists x\in\mathbb N:\ x^2=16$ is true.`, R`The natural number is $4$.`, R`The equation $x^2=16$ has two solutions $\pm4$, and only $4$ is a natural number.`],
      [R`Consider the following propositions over $\mathbb R$. Decide whether each statement is true or false.`, R`Statements b and d are true, statements a and c are false.`, R`The proposition $\forall x:\ x^2\ge0$ is true and its negation is $\exists x:\ x^2<0$ but that negation is false, while "if $x^2=1$ then $x=1$" is false for $x=-1$.`, [], [R`The proposition $\exists x\in\mathbb R:\ x^2<0$ is true.`, R`The proposition $\forall x\in\mathbb R:\ x^2\ge0$ is true.`, R`The proposition "if $x^2=1$ then $x=1$" is true.`, R`The negation of the proposition in part b is $\exists x\in\mathbb R:\ x^2<0$.`]],
      [R`Find the smallest natural number $n$ with $n^2>50$ to show that the proposition $\exists n\in\mathbb N:\ n^2>50$ is true.`, R`The smallest natural number is $8$.`, R`Since $7^2=49$ is not larger than $50$ while $8^2=64>50$, the smallest number is $8$.`],
      [R`Ha wrote that the negation of $\forall x\in\mathbb R:\ x^2>0$ is $\forall x\in\mathbb R:\ x^2\le0$. Which choice states Ha's mistake and the correction correctly?`, R`Ha kept the wrong quantifier; the correct negation is $\exists x\in\mathbb R:\ x^2\le0$.`, R`The negation of "for all" is "there exists", and the negation of $>$ is $\le$, so the correct negation is $\exists x\in\mathbb R:\ x^2\le0$. This negation is true because $x=0$ gives $0^2=0\le0$, while the original proposition is false.`, [], [R`Ha only needs to change $>$ to $<$ and keep "for all", that is $\forall x\in\mathbb R:\ x^2<0$.`, R`Ha must change "for all" to "there exists": $\exists x\in\mathbb R:\ x^2\le0$.`, R`Ha is right, because a negation only flips the inequality sign and keeps the quantifier.`]],
    ],
  },
  "dinh-li-cosin": {
    s: R`In a triangle $ABC$ with $a=BC$, $b=CA$, $c=AB$, the law of cosines gives $a^2=b^2+c^2-2bc\cos A$, and hence $\cos A=\frac{b^2+c^2-a^2}{2bc}$. When $A=90^\circ$ the law becomes the Pythagorean theorem. The length of the median $m_a$ satisfies $m_a^2=\frac{2b^2+2c^2-a^2}{4}$.`,
    w: R`The law of cosines is the Pythagorean theorem with a correction term that depends on the angle, so it measures how far the triangle is from being right-angled; the median formula follows from applying it twice.`,
    p: R`Using the angle that is not between the two given sides, or forgetting the minus sign in front of $2bc\cos A$ when the angle is obtuse.`,
    ex: [
      [R`In triangle $ABC$ we have $b=5$, $c=8$ and $A=60^\circ$. Find the side $a$.`, [
        [R`By the law of cosines, $a^2=25+64-2\cdot5\cdot8\cdot\cos60^\circ=89-40=49$.`, R`Substitute the two adjacent sides and the included angle into the formula.`],
        [R`Therefore $a=7$.`, R`The side is the non-negative square root of $a^2$.`],
      ], R`The side $a$ equals $7$.`],
      [R`In triangle $ABC$ we have $a=6$, $b=5$, $c=7$. Find the length of the median $m_a$.`, [
        [R`Applying $m_a^2=\frac{2b^2+2c^2-a^2}{4}$ we get $m_a^2=\frac{50+98-36}{4}=28$.`, R`Substitute the three sides into the median formula.`],
        [R`Hence $m_a=\sqrt{28}=2\sqrt7$.`, R`Simplify the square root of $28$ as $4\cdot7$.`],
      ], R`The median $m_a$ has length $2\sqrt7$.`],
    ],
    dr: [
      [R`A triangle has $b=3$, $c=4$ and $A=90^\circ$. Find the side $a$.`, R`The side $a$ equals $5$.`, R`Since $\cos90^\circ=0$ we get $a^2=9+16=25$ and $a=5$.`],
      [R`A triangle has $a=7$, $b=5$, $c=8$. Find $\cos A$.`, R`The cosine of the angle $A$ equals $\frac12$.`, R`We have $\cos A=\frac{25+64-49}{2\cdot5\cdot8}=\frac{40}{80}=\frac12$.`],
      [R`An isosceles triangle has $b=c=2$ and $A=120^\circ$. Find the side $a$.`, R`The side $a$ equals $2\sqrt3$.`, R`Since $\cos120^\circ=-\frac12$ we get $a^2=4+4+4=12$ and $a=2\sqrt3$.`],
      [R`A triangle has sides $13$, $14$, $15$. Find the cosine of the angle opposite the side $15$.`, R`The cosine equals $\frac{5}{13}$.`, R`We have $\cos C=\frac{169+196-225}{2\cdot13\cdot14}=\frac{140}{364}=\frac5{13}$.`],
      [R`Triangle $ABC$ has $AB=3$, $AC=5$ and $\widehat A=60^\circ$. Decide whether each statement is true or false.`, R`Statements c and d are true, statements a and b are false.`, R`By the law of cosines, $BC^2=3^2+5^2-2\cdot3\cdot5\cdot\cos60^\circ=34-15=19$. The value $34$ is only correct when $\widehat A=90^\circ$, in which case $BC=\sqrt{34}$. Since $AC^2=25<AB^2+BC^2=28$, we get $\cos\widehat B>0$ and the angle $B$ is acute.`, [], [R`The square of the side $BC$ equals $34$.`, R`The angle $\widehat B$ is obtuse.`, R`The square of the side $BC$ equals $19$.`, R`If $\widehat A=90^\circ$ then $BC=\sqrt{34}$.`]],
    ],
  },
  "quy-tac-vecto-mp": {
    s: R`The triangle rule: $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$. The parallelogram rule: if $ABCD$ is a parallelogram then $\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}$. The difference rule: $\overrightarrow{AB}-\overrightarrow{AC}=\overrightarrow{CB}$. If $I$ is the midpoint of $AB$ then $\overrightarrow{MA}+\overrightarrow{MB}=2\overrightarrow{MI}$ for every point $M$. If $G$ is the centroid of triangle $ABC$ then $\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec{0}$.`,
    w: R`Each rule says that vectors placed head to tail add up to the vector from the first tail to the last head, so a long sum can be shortened by joining consecutive points; the midpoint and centroid relations come from the same idea.`,
    p: R`Joining vectors that are not head to tail, or reversing the order in the difference rule and getting $\overrightarrow{BC}$ instead of $\overrightarrow{CB}$.`,
    ex: [
      [R`Let $ABCD$ be a parallelogram. Simplify $\overrightarrow{AB}+\overrightarrow{AD}+\overrightarrow{CB}$.`, [
        [R`By the parallelogram rule, $\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}$.`, R`Two adjacent sides from $A$ give the diagonal $AC$.`],
        [R`So the sum is $\overrightarrow{AC}+\overrightarrow{CB}=\overrightarrow{AB}$ by the triangle rule.`, R`Two consecutive vectors give the vector from the first starting point to the last end point.`],
      ], R`The sum equals $\overrightarrow{AB}$.`],
      [R`Let triangle $ABC$ have centroid $G$ and let $M$ be the midpoint of $BC$. Show that $\overrightarrow{AB}+\overrightarrow{AC}=3\overrightarrow{AG}$.`, [
        [R`Since $M$ is the midpoint of $BC$ we have $\overrightarrow{AB}+\overrightarrow{AC}=2\overrightarrow{AM}$.`, R`Use the midpoint relation with the point $A$ as the arbitrary point.`],
        [R`Since $G$ is the centroid we have $\overrightarrow{AG}=\frac23\overrightarrow{AM}$, that is $\overrightarrow{AM}=\frac32\overrightarrow{AG}$, so $2\overrightarrow{AM}=3\overrightarrow{AG}$.`, R`The centroid divides the median in the ratio two thirds from the vertex.`],
      ], R`The identity $\overrightarrow{AB}+\overrightarrow{AC}=3\overrightarrow{AG}$ is proved.`],
    ],
    dr: [
      [R`The parallelogram $ABCD$ has $A(0;\ 0)$, $B(3;\ 0)$, $C(4;\ 2)$. Find the abscissa of the vertex $D$.`, R`The abscissa of $D$ equals $1$.`, R`From $\overrightarrow{AD}=\overrightarrow{AC}-\overrightarrow{AB}=(1;\ 2)$ we get $D(1;\ 2)$.`],
      [R`Let $I$ be the midpoint of $AB$ and $M$ any point, with $\overrightarrow{MA}+\overrightarrow{MB}=k\overrightarrow{MI}$. Find $k$.`, R`We obtain $k=2$.`, R`Since $I$ is the midpoint, $\overrightarrow{MI}=\frac12\left(\overrightarrow{MA}+\overrightarrow{MB}\right)$, so $k=2$.`],
      [R`For any three points $A$, $B$, $C$, which vector equals the difference $\overrightarrow{AB}-\overrightarrow{AC}$?`, R`The difference equals $\overrightarrow{CB}$.`, R`By the difference rule, $\overrightarrow{AB}-\overrightarrow{AC}=\overrightarrow{CB}$.`, [], [R`$\overrightarrow{CB}$`, R`$\overrightarrow{BC}$`, R`$\overrightarrow{BA}$`]],
      [R`Let $ABCD$ be a parallelogram with $\overrightarrow{AB}+\overrightarrow{AC}+\overrightarrow{AD}=k\overrightarrow{AC}$. Find $k$.`, R`We obtain $k=2$.`, R`By the parallelogram rule $\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}$ so the sum equals $2\overrightarrow{AC}$.`],
      [R`Let $ABCD$ be a parallelogram with $A(0;\ 0)$, $B(4;\ 1)$ and $D(1;\ 3)$. Decide whether each statement is true or false.`, R`Statements a and d are true, statements b and c are false.`, R`By the parallelogram rule, $\overrightarrow{AC}=\overrightarrow{AB}+\overrightarrow{AD}=(5;\ 4)$, so $C(5;\ 4)$. Then $|\overrightarrow{AC}|=\sqrt{25+16}=\sqrt{41}$, not $5$. Meanwhile $\overrightarrow{BD}=\overrightarrow{AD}-\overrightarrow{AB}=(-3;\ 2)$, which differs from the sum $\overrightarrow{AB}+\overrightarrow{AD}=(5;\ 4)$.`, [], [R`The vertex $C$ has coordinates $(5;\ 4)$.`, R`The length $AC$ equals $5$.`, R`We have $\overrightarrow{BD}=\overrightarrow{AB}+\overrightarrow{AD}$.`, R`We have $\overrightarrow{AC}=\overrightarrow{AB}+\overrightarrow{AD}$.`]],
    ],
  },
  "so-gan-dung-quy-tron": {
    s: R`For an approximation $a$ of an exact number $\bar a$, the absolute error is $\Delta_a=\left|a-\bar a\right|$. If $\Delta_a\le d$ then $d$ is the accuracy and we write $\bar a=a\pm d$. The relative error is $\delta_a=\frac{\Delta_a}{\left|a\right|}$, and its largest value is $\frac{d}{\left|a\right|}$. When rounding to a place, the accuracy is half a unit of that place; if the digit that is dropped is $5$ or more, the preceding digit increases by one.`,
    w: R`Rounding can move a number by at most half a unit of the place we keep, which is why that half unit is the accuracy; the relative error compares this uncertainty with the size of the number itself.`,
    p: R`Taking the whole unit of the place as the accuracy instead of half of it, or dividing the accuracy by the exact number instead of by the approximation.`,
    ex: [
      [R`A rod is measured as $a=12.3$ cm with accuracy $d=0.05$ cm. In what interval does the true length lie and what is the largest relative error?`, [
        [R`The true length lies between $12.3-0.05=12.25$ and $12.3+0.05=12.35$.`, R`The exact number differs from the approximation by at most the accuracy.`],
        [R`The largest relative error is $\frac{0.05}{12.3}=\frac{1}{246}$, about $0.4\%$.`, R`Divide the accuracy by the absolute value of the approximation.`],
      ], R`The true length is between $12.25$ cm and $12.35$ cm and the largest relative error is about $0.4\%$.`],
      [R`Round the number $72\,465$ to the hundreds place and state the accuracy.`, [
        [R`The tens digit is $6$, larger than $5$, so the hundreds digit increases from $4$ to $5$ and we get $72\,500$.`, R`A dropped digit of $5$ or more makes us round up.`],
        [R`The accuracy is half a unit of the hundreds place, that is $50$.`, R`The rounding error never exceeds half a unit of the kept place.`],
      ], R`The rounded number is $72\,500$ with accuracy $50$.`],
    ],
    dr: [
      [R`An approximation $a=50$ has absolute error at most $1$. Find the largest value of the relative error.`, R`The largest value is $\frac{1}{50}$.`, R`The largest relative error equals $\frac{d}{\left|a\right|}=\frac{1}{50}$.`],
      [R`Round the number $1\,987$ to the hundreds place.`, R`The rounded number is $2000$.`, R`The tens digit is $8$ so the hundreds digit increases from $9$ to $10$, and we get $2000$.`],
      [R`When a number is rounded to the thousands place, what is the accuracy?`, R`The accuracy is $500$.`, R`The accuracy is half a unit of the thousands place, that is $\frac{1000}{2}=500$.`, [], ["$500$", "$1000$", "$100$"]],
      [R`Round the number $3\,456$ to the tens place.`, R`The rounded number is $3460$.`, R`The units digit is $6$ so the tens digit increases from $5$ to $6$, and we get $3460$.`],
      [R`The exact number is $\bar a=3\,678$. Decide whether each statement about rounding is true or false.`, R`Statements a and d are true, statements b and c are false.`, R`Rounding to the tens: the units digit is $8\ge5$, so we get $3680$. Rounding to the hundreds: the remainder is $78\ge50$, so we get $3700$, not $3600$. Rounding to the thousands: the remainder is $678\ge500$, so we get $4000$. When rounding to the hundreds, the accuracy is half a unit of that place, that is $50$, not $100$.`, [], [R`Rounding $\bar a$ to the tens gives $3680$.`, R`When rounding to the hundreds, the accuracy is $100$.`, R`Rounding $\bar a$ to the hundreds gives $3600$.`, R`Rounding $\bar a$ to the thousands gives $4000$.`]],
    ],
  },
};
