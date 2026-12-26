/** Bản tiếng Anh của các bài bổ sung lớp 7 trong lopNew07.ts. */
import type { LessonEn } from "./types.ts";

const R = String.raw;

export const g7NewEn: Record<string, LessonEn> = {
  "cong-tru-da-thuc-7": {
    s: R`To add or subtract two polynomials in one variable, remove the brackets and combine the terms with the same exponent. When subtracting, the minus sign in front of a bracket changes the sign of every term inside it. Write the result with exponents in descending order.`,
    w: R`Each term has the form $ax^n$, so two terms with the same exponent are $ax^n$ and $bx^n$. Taking $x^n$ out as a common factor gives $ax^n+bx^n=(a+b)x^n$, which means we only add the coefficients.`,
    p: R`Forgetting to change the sign of every term in the bracket when subtracting polynomials. The minus sign before the bracket turns $-(x-4)$ into $-x+4$, not $-x-4$.`,
    ex: [
      [R`Let $A=3x^2-2x+5$ and $B=x^2+4x-1$. Find $A+B$.`, [
        [R`Remove the brackets and group the terms with the same exponent: $(3x^2+x^2)+(-2x+4x)+(5-1)$.`, R`We may only add terms with the same variable part, so we group them first.`],
        [R`Add the coefficients: $4x^2+2x+4$.`, R`The coefficient of $x^2$ is $3+1=4$, that of $x$ is $-2+4=2$, and the constant term is $5-1=4$.`],
      ], R`The sum is $A+B=4x^2+2x+4$.`],
      [R`Let $A=5x^2-3x+2$ and $B=2x^2-x+6$. Find $A-B$.`, [
        [R`Remove the bracket of $B$ and change the sign of each term of $B$: $5x^2-3x+2-2x^2+x-6$.`, R`The minus sign stands before the bracket, so $-(2x^2-x+6)=-2x^2+x-6$.`],
        [R`Combine the terms with the same exponent: $(5-2)x^2+(-3+1)x+(2-6)=3x^2-2x-4$.`, R`Add the coefficients of each pair of terms with the same exponent, constant terms included.`],
      ], R`The difference is $A-B=3x^2-2x-4$.`],
    ],
    dr: [
      [R`Let $P=2x^2+x-3$ and $Q=x^2-x+5$. Find the coefficient of $x^2$ in $P+Q$.`, R`The coefficient of $x^2$ is $3$.`, R`We only add the coefficients of terms with the same exponent, so the coefficient of $x^2$ is $2+1=3$.`, []],
      [R`Let $A=4x^2-3x+1$ and $B=x^2-5x+6$. Find the coefficient of $x$ in $A-B$.`, R`The coefficient of $x$ is $2$.`, R`When subtracting, the term $-5x$ of $B$ becomes $+5x$, so the coefficient of $x$ is $-3+5=2$.`, []],
      [R`Mai computes $(3x^2+2x)-(x^2-4x)=2x^2-2x$. Where is the mistake?`, R`Mai forgot to change the sign of $-4x$: the correct result is $2x^2+6x$.`, R`The minus sign before the bracket turns $-4x$ into $+4x$, so the coefficient of $x$ is $2+4=6$, not $-2$.`, [], [R`Mai forgot to change the sign of $-4x$: the correct result is $2x^2+6x$.`, R`Mai must add the two polynomials, not subtract them.`, R`There is no mistake, $2x^2-2x$ is the correct result.`]],
      [R`Let $A=x^2+3x-2$ and $B=2x^2-x+4$. The polynomial $C$ satisfies $A+C=B$. Find the value of $C$ at $x=2$.`, R`The value of $C$ at $x=2$ is $2$.`, R`We have $C=B-A=x^2-4x+6$, so at $x=2$ the value is $4-8+6=2$.`, []],
    ],
  },
  "nhan-da-thuc-7": {
    s: R`To multiply two polynomials in one variable, multiply each term of one polynomial by each term of the other and add the products. When multiplying powers of the same variable we add the exponents: $x^m\cdot x^n=x^{m+n}$. Finally combine the terms with the same exponent.`,
    w: R`Multiplication distributes over addition: $(a+b)\cdot C=a\cdot C+b\cdot C$. Applying this to each term of the first polynomial, we must multiply it by the whole second polynomial.`,
    p: R`Multiplying only the first terms together and the last terms together and missing the cross products. The product $(x+2)(x+3)$ has four separate products, not two.`,
    ex: [
      [R`Calculate $(x+2)(x^2-3x+1)$.`, [
        [R`Multiply $x$ by each term of the second polynomial: $x^3-3x^2+x$. Multiply $2$ by each term: $2x^2-6x+2$.`, R`Each term of $x+2$ must be multiplied by all three terms of $x^2-3x+1$.`],
        [R`Add the two results and combine the terms with the same exponent: $x^3-x^2-5x+2$.`, R`We have $-3x^2+2x^2=-x^2$ and $x-6x=-5x$, while $x^3$ and the constant term $2$ stay as they are.`],
      ], R`The product is $x^3-x^2-5x+2$.`],
      [R`Calculate $(2x-1)(3x+4)$.`, [
        [R`Multiply every pair of terms: $2x\cdot 3x=6x^2$, $2x\cdot 4=8x$, $-1\cdot 3x=-3x$ and $-1\cdot 4=-4$.`, R`Each polynomial has two terms, so there are four products.`],
        [R`Combine the terms with the same exponent: $6x^2+(8x-3x)-4=6x^2+5x-4$.`, R`The terms $8x$ and $-3x$ have the same exponent, so they can be added.`],
      ], R`The product is $6x^2+5x-4$.`],
    ],
    dr: [
      [R`Expand $(x+4)(x-4)$. What is the term that does not contain $x$?`, R`That term equals $-16$.`, R`We have $(x+4)(x-4)=x^2-4x+4x-16=x^2-16$, so the constant term is $-16$.`, []],
      [R`Find the coefficient of $x^2$ in the product $(x-2)(x^2+3x-5)$.`, R`The coefficient of $x^2$ is $1$.`, R`The $x^2$ terms come from $x\cdot 3x=3x^2$ and $-2\cdot x^2=-2x^2$, so the coefficient is $3-2=1$.`, []],
      [R`Consider the product $(x+1)(x^2-x+1)$. Decide whether each statement is true or false.`, R`Statement a is true, statement b is false, statement c is true, statement d is false.`, R`Multiplying gives $x^3-x^2+x+x^2-x+1=x^3+1$: the terms in $x^2$ and in $x$ cancel. At $x=2$ we get $8+1=9$.`, [], [R`The product equals $x^3+1$.`, R`The coefficient of $x^2$ in the product is $-1$.`, R`When $x=2$ the product equals $9$.`, R`The term of highest degree in the product is $x^2$.`]],
      [R`Given $(x+a)(x+3)=x^2+7x+12$, find $a$.`, R`The required value is $a=4$.`, R`Expanding gives $x^2+(a+3)x+3a$. Comparing the coefficients of $x$ gives $a+3=7$, so $a=4$, and $3a=12$ agrees.`, []],
    ],
  },
  "chia-da-thuc-7": {
    s: R`To divide a polynomial by a monomial, divide each term by the monomial and add the quotients, using $x^m:x^n=x^{m-n}$ when $m\ge n$. To divide two polynomials written with exponents in descending order, divide the highest-degree term of the dividend by the highest-degree term of the divisor, multiply the quotient found by the divisor and subtract. Repeat with what is left until nothing remains.`,
    w: R`Division is the reverse of multiplication: $A:B=Q$ when $A=B\cdot Q$. So after dividing, the quotient times the divisor must give back the dividend.`,
    p: R`Forgetting to divide one term by the monomial, or subtracting with the wrong sign when taking the partial product away from the dividend. After dividing, multiply the quotient by the divisor to check.`,
    ex: [
      [R`Calculate $(6x^3-9x^2+3x):(3x)$.`, [
        [R`Divide each term by $3x$: $6x^3:3x=2x^2$, $-9x^2:3x=-3x$ and $3x:3x=1$.`, R`Divide the coefficients and subtract the exponents of $x$, as in $x^3:x=x^{3-1}=x^2$.`],
        [R`Add the quotients: $2x^2-3x+1$.`, R`Multiplying the result by $3x$ must give back the original dividend, which is a way to check.`],
      ], R`The quotient is $2x^2-3x+1$.`],
      [R`Calculate $(x^2+5x+6):(x+2)$.`, [
        [R`Dividing $x^2$ by $x$ gives $x$. Multiply $x(x+2)=x^2+2x$ and subtract: $(x^2+5x+6)-(x^2+2x)=3x+6$.`, R`The subtraction removes the highest-degree term of the dividend.`],
        [R`Dividing $3x$ by $x$ gives $3$. Multiply $3(x+2)=3x+6$ and subtract, which leaves $0$.`, R`The remainder is $0$, so the division is exact and the quotient is $x+3$.`],
      ], R`The quotient is $x+3$.`],
    ],
    dr: [
      [R`Calculate $(8x^4-4x^2):(4x^2)$ and then find the value of the quotient at $x=2$.`, R`The value of the quotient at $x=2$ is $7$.`, R`The quotient is $2x^2-1$, and at $x=2$ its value is $2\cdot 4-1=7$.`, []],
      [R`Calculate $(x^2-9):(x-3)$ and then find the value of the quotient at $x=5$.`, R`The value of the quotient at $x=5$ is $8$.`, R`We have $x^2-9=(x-3)(x+3)$, so the quotient is $x+3$, which equals $8$ at $x=5$.`, []],
      [R`Lan computes $(4x^3+2x):(2x)=2x^2$. Where is the mistake?`, R`Lan forgot to divide the term $2x$: the correct result is $2x^2+1$.`, R`Every term must be divided by $2x$, and $2x:2x=1$, so the term $+1$ is missing from the quotient.`, [], [R`Lan must divide $4x^3$ by $2x$ to get $2x^3$.`, R`Lan forgot to divide the term $2x$: the correct result is $2x^2+1$.`, R`There is no mistake, $2x^2$ is the correct result.`]],
      [R`A rectangle has area $2x^2+5x+2$ $\text{cm}^2$ and width $x+2$ cm, where $x$ is in centimetres. Find its length when $x=3$.`, R`The length when $x=3$ is $7$ cm.`, R`The length is the area divided by the width, that is $2x+1$, which equals $7$ cm when $x=3$.`, []],
    ],
  },
  "bdt-tam-giac-7": {
    s: R`In a triangle, each side is less than the sum of the other two and greater than their difference: $|a-b|<c<a+b$. Three segments are the sides of a triangle when the longest one is less than the sum of the other two. If the sum of two segments equals the third, the three points lie on a line and there is no triangle.`,
    w: R`A straight line is the shortest path between two points. Going straight from $B$ to $C$ is shorter than going around through $A$, so $BC<AB+AC$.`,
    p: R`Comparing only the two short sides with each other, or accepting the case of equality. If the sum of two sides equals the third side, the three points are collinear and there is no triangle.`,
    ex: [
      [R`Are segments of length $3$ cm, $4$ cm and $8$ cm the three sides of a triangle?`, [
        [R`The longest segment is $8$ cm, so compare it with the sum of the other two: $3+4=7$.`, R`If the longest segment is already less than the sum of the other two, the shorter segments satisfy the condition too.`],
        [R`Since $8>7$, the condition $8<3+4$ is false.`, R`In a triangle each side must be less than the sum of the other two.`],
      ], R`No, these three segments are not the sides of a triangle.`],
      [R`A triangle has two sides of length $4$ cm and $9$ cm, and the third side has length $x$ cm with $x$ an integer. Find the largest value of $x$.`, [
        [R`By the triangle inequality, $9-4<x<9+4$, that is $5<x<13$.`, R`The third side is greater than the difference and less than the sum of the two given sides.`],
        [R`The largest integer less than $13$ is $12$.`, R`The inequality is strict, so $x=13$ is not allowed.`],
      ], R`The largest value of $x$ is $12$ cm.`],
    ],
    dr: [
      [R`A triangle has two sides of length $5$ cm and $7$ cm, and the third side has an integer length. What is the longest possible third side in cm?`, R`The longest third side is $11$ cm.`, R`The third side is less than $5+7=12$, and it is an integer, so the largest value is $11$ cm.`, []],
      [R`A triangle has two sides of length $6$ cm and $10$ cm, and the third side has integer length $x$ cm. How many values can $x$ take?`, R`There are $11$ values of $x$.`, R`We have $10-6<x<10+6$, that is $4<x<16$, so $x$ takes the values from $5$ to $15$, which is $11$ values.`, []],
      [R`Consider the following triples of segments. Does each one form the sides of a triangle?`, R`Statement a is false, statement b is true, statement c is true, statement d is false.`, R`Triple a has $2+3=5$, so the points are collinear, and triple d has $3+3=6<7$, so it fails. In triples b and c the longest segment is less than the sum of the other two.`, [], [R`Three segments of length $2$ cm, $3$ cm and $5$ cm.`, R`Three segments of length $4$ cm, $5$ cm and $6$ cm.`, R`Three segments of length $1$ cm, $1$ cm and $1.5$ cm.`, R`Three segments of length $7$ cm, $3$ cm and $3$ cm.`]],
      [R`An isosceles triangle has legs of length $6$ cm and a base of integer length in cm. What is the largest possible perimeter in cm?`, R`The largest perimeter is $23$ cm.`, R`The base is less than $6+6=12$, so the largest is $11$ cm, and then the perimeter is $6+6+11=23$ cm.`, []],
    ],
  },
  "goc-canh-doi-7": {
    s: R`In a triangle, the angle opposite the longer side is larger, and the side opposite the larger angle is longer. So the longest side is opposite the largest angle, and two equal sides have equal opposite angles. Given two angles, find the third from the angle sum $180^\circ$ and then compare.`,
    w: R`Suppose $AC>AB$. Take $D$ on side $AC$ with $AD=AB$, so triangle $ABD$ is isosceles and $\widehat{ABD}=\widehat{ADB}$. The angle $ADB$ is an exterior angle of triangle $BDC$, so it is larger than angle $C$, which gives $\widehat{B}>\widehat{C}$.`,
    p: R`Mixing up the longest side with the side next to the largest angle. The longest side lies opposite the largest angle, that is, it does not pass through the vertex of that angle.`,
    ex: [
      [R`Triangle $ABC$ has $\widehat{A}=50^\circ$ and $\widehat{B}=60^\circ$. Arrange the three sides in increasing order.`, [
        [R`Angle $C$ equals $180^\circ-50^\circ-60^\circ=70^\circ$.`, R`The three interior angles of a triangle add up to $180^\circ$.`],
        [R`We have $\widehat{A}<\widehat{B}<\widehat{C}$, so the opposite sides satisfy $BC<AC<AB$.`, R`Side $BC$ is opposite angle $A$, side $AC$ is opposite angle $B$ and side $AB$ is opposite angle $C$; the larger angle has the longer opposite side.`],
      ], R`The increasing order is $BC<AC<AB$.`],
      [R`Triangle $ABC$ has $AB=5$ cm, $BC=7$ cm and $AC=6$ cm. Arrange the three angles in decreasing order.`, [
        [R`The longest side is $BC=7$ cm, opposite angle $A$, and the shortest side is $AB=5$ cm, opposite angle $C$.`, R`Each side is opposite the vertex that is not on that side.`],
        [R`Angle $B$ is opposite side $AC=6$ cm, so it is in the middle: $\widehat{A}>\widehat{B}>\widehat{C}$.`, R`The longer side has the larger opposite angle, so the order of the angles matches the order of the opposite sides.`],
      ], R`The decreasing order is $\widehat{A}>\widehat{B}>\widehat{C}$.`],
    ],
    dr: [
      [R`Triangle $ABC$ has $\widehat{A}=40^\circ$ and $\widehat{B}=75^\circ$. How many degrees is angle $C$?`, R`Angle $C$ equals $65^\circ$.`, R`The angle sum is $180^\circ$, so $\widehat{C}=180^\circ-40^\circ-75^\circ=65^\circ$.`, []],
      [R`Triangle $ABC$ has $AB=AC$ and $\widehat{A}=40^\circ$. How many degrees is angle $B$?`, R`Angle $B$ equals $70^\circ$.`, R`Equal sides have equal opposite angles, so $\widehat{B}=\widehat{C}=(180^\circ-40^\circ):2=70^\circ$.`, []],
      [R`In triangle $ABC$ with $AB=4$ cm, $AC=6$ cm and $BC=5$ cm, Hoa says angle $A$ is the largest because $A$ is the first vertex. Where is the mistake?`, R`The largest angle is opposite the longest side $AC=6$ cm, that is, angle $B$.`, R`The largest angle is opposite the longest side. The longest side is $AC=6$ cm, opposite vertex $B$.`, [], [R`The largest angle is opposite the longest side $AC=6$ cm, that is, angle $B$.`, R`The largest angle is opposite the shortest side $AB=4$ cm, that is, angle $C$.`, R`There is no mistake, angle $A$ is indeed the largest.`]],
      [R`Triangle $ABC$ has $\widehat{A}=2\widehat{B}$ and $\widehat{C}=\widehat{B}+20^\circ$. How many degrees is the largest angle?`, R`The largest angle equals $80^\circ$.`, R`From $2\widehat{B}+\widehat{B}+\widehat{B}+20^\circ=180^\circ$ we get $\widehat{B}=40^\circ$, so $\widehat{A}=80^\circ$ and $\widehat{C}=60^\circ$; the largest angle is $\widehat{A}$.`, []],
    ],
  },
  "vuong-goc-xien-7": {
    s: R`From a point $A$ not on a line $d$, draw $AH$ perpendicular to $d$ at $H$. The segment $AH$ is the perpendicular, the segments $AB$, $AC$ joining $A$ to other points of $d$ are oblique segments, and $HB$, $HC$ are their projections. The perpendicular is shorter than every oblique segment. An oblique segment with a longer projection is longer, and two oblique segments are equal when their projections are equal.`,
    w: R`In triangle $AHB$ with a right angle at $H$, the other two angles are acute, so the right angle is the largest. The side opposite the largest angle is the longest side, which gives $AB>AH$.`,
    p: R`Thinking that an oblique segment can be shorter than or equal to the perpendicular. The segment $AH$ perpendicular to $d$ is the shortest one, because every oblique segment is longer than it.`,
    ex: [
      [R`Let $AH\perp d$ at $H$. Points $B$ and $C$ lie on $d$ on the same side of $H$, with $HB=3$ cm and $HC=5$ cm. Compare $AB$ and $AC$.`, [
        [R`The oblique segments $AB$ and $AC$ have projections $HB=3$ cm and $HC=5$ cm.`, R`The projection of an oblique segment joins the foot of the perpendicular to the end of the oblique segment.`],
        [R`Since $HB<HC$, we get $AB<AC$.`, R`An oblique segment with a longer projection is longer.`],
      ], R`We have $AB<AC$.`],
      [R`Triangle $ABC$ is isosceles at $A$, $AH\perp BC$ at $H$ and $BC=10$ cm. Find $HB$.`, [
        [R`The oblique segments $AB$ and $AC$ are equal, so their projections $HB$ and $HC$ are equal.`, R`Equal oblique segments have equal projections.`],
        [R`Since $H$ lies between $B$ and $C$, $HB=BC:2=5$ cm.`, R`Two equal segments put together make $BC$, so each is half of $BC$.`],
      ], R`We have $HB=5$ cm.`],
    ],
    dr: [
      [R`Point $A$ is $6$ cm from line $d$. Point $B$ lies on $d$, is not the foot of the perpendicular from $A$, and $AB$ is an integer number of cm less than $8$. Find $AB$ in cm.`, R`The length $AB$ is $7$ cm.`, R`An oblique segment is longer than the perpendicular, so $AB>6$. Since $AB<8$ and it is an integer, $AB=7$ cm.`, []],
      [R`Let $AH\perp d$ at $H$, and let $B$ and $C$ lie on $d$ with $H$ between $B$ and $C$ and $AB=AC$. Given $BC=14$ cm, find $HB$ in cm.`, R`The length $HB$ is $7$ cm.`, R`Equal oblique segments have equal projections, so $H$ is the midpoint of $BC$ and $HB=14:2=7$ cm.`, []],
      [R`Let $AH\perp d$ at $H$. Points $B$, $C$ lie on $d$ on the same side of $H$, with $HB=2$ cm and $HC=5$ cm. Decide whether each statement is true or false.`, R`Statement a is true, statement b is true, statement c is false, statement d is false.`, R`The projection $HB=2$ cm is less than $HC=5$ cm, so $AB<AC$. The perpendicular $AH$ is shorter than every oblique segment, and $AC$ is an oblique segment, not perpendicular to $d$.`, [], [R`$AB<AC$.`, R`$AH<AB$.`, R`$AC$ is the perpendicular from $A$ to $d$.`, R`$AB=AC$ because $B$ and $C$ both lie on $d$.`]],
      [R`Triangle $ABC$ is isosceles at $A$ with perimeter $32$ cm and $AB=10$ cm. Draw $AH\perp BC$ at $H$. Find $HB$ in cm.`, R`The length $HB$ is $6$ cm.`, R`We have $BC=32-10-10=12$ cm. The oblique segments $AB$ and $AC$ are equal, so $HB=HC$, which gives $HB=12:2=6$ cm.`, []],
    ],
  },
  "trung-tuyen-7": {
    s: R`A median of a triangle is the segment joining a vertex to the midpoint of the opposite side. The three medians pass through one point, called the centroid of the triangle. The centroid is at a distance of $\frac{2}{3}$ of the median's length from the vertex it passes through.`,
    w: R`The three medians split the triangle into six small triangles of equal area. The part from the vertex to $G$ holds two of them, the part from $G$ to the midpoint holds one, and they have the same height, so the two parts are in the ratio $2:1$.`,
    p: R`Taking $\frac{2}{3}$ of the part from the centroid to the midpoint, or measuring $\frac{2}{3}$ from the midpoint end. The fraction $\frac{2}{3}$ is always taken of the whole median and measured from the vertex.`,
    ex: [
      [R`Let $G$ be the centroid of triangle $ABC$ and $M$ the midpoint of $BC$. Given $AM=12$ cm, find $AG$ and $GM$.`, [
        [R`The centroid is $\frac{2}{3}$ of the median from the vertex, so $AG=\frac{2}{3}\cdot 12=8$ cm.`, R`The point $G$ lies on the median $AM$, at two thirds of the length of $AM$ from $A$.`],
        [R`The rest is $GM=AM-AG=12-8=4$ cm.`, R`The point $G$ lies between $A$ and $M$, so $AG$ and $GM$ together make $AM$.`],
      ], R`We have $AG=8$ cm and $GM=4$ cm.`],
      [R`Let $G$ be the centroid of triangle $ABC$ and $BN$ a median. Given $BG=10$ cm, find the length of $BN$.`, [
        [R`We have $BG=\frac{2}{3}BN$ because $G$ is the centroid.`, R`The distance from vertex $B$ to the centroid is two thirds of the median $BN$.`],
        [R`So $BN=BG:\frac{2}{3}=10\cdot\frac{3}{2}=15$ cm.`, R`Dividing by $\frac{2}{3}$ is multiplying by $\frac{3}{2}$.`],
      ], R`The median $BN$ is $15$ cm long.`],
    ],
    dr: [
      [R`Let $G$ be the centroid of triangle $ABC$ and the median $AM=18$ cm. Find $AG$ in cm.`, R`The length $AG$ is $12$ cm.`, R`The centroid is $\frac{2}{3}$ of the median from the vertex, so $AG=\frac{2}{3}\cdot 18=12$ cm.`, []],
      [R`Let $G$ be the centroid of triangle $ABC$ and $N$ the midpoint of $AC$. Given $GN=5$ cm, find $BG$ in cm.`, R`The length $BG$ is $10$ cm.`, R`The centroid divides the median $BN$ in the ratio $2:1$ from the vertex, so $BG=2\cdot GN=10$ cm.`, []],
      [R`Let $G$ be the centroid of triangle $ABC$ with median $AM=9$ cm. Nam says $AG=\frac{1}{3}\cdot 9=3$ cm. Where is the mistake?`, R`The centroid is $\frac{2}{3}$ of the median from the vertex, so $AG=6$ cm.`, R`The part $\frac{1}{3}$ is the distance from the centroid to the midpoint $M$, while $AG$ is $\frac{2}{3}$ of $AM$, that is $6$ cm.`, [], [R`The centroid is the midpoint of $AM$, so $AG=4.5$ cm.`, R`The centroid is $\frac{2}{3}$ of the median from the vertex, so $AG=6$ cm.`, R`There is no mistake, $AG=3$ cm is correct.`]],
      [R`Let $G$ be the centroid of triangle $ABC$ with medians $AM=15$ cm, $BN=12$ cm and $CP=9$ cm. Find $AG+BG+CG$ in cm.`, R`The sum $AG+BG+CG$ is $24$ cm.`, R`We have $AG=10$ cm, $BG=8$ cm and $CG=6$ cm, since each is $\frac{2}{3}$ of a median; the sum is $24$ cm.`, []],
    ],
  },
  "phan-giac-3-duong-7": {
    s: R`An angle bisector of a triangle starts at a vertex and splits the angle at that vertex into two equal angles. The three angle bisectors pass through one point inside the triangle. This point is at equal distances from the three sides.`,
    w: R`A point on the bisector of an angle is at equal distances from the two sides of the angle. The intersection $I$ of two bisectors is equidistant from all three sides, so $I$ also lies on the third bisector.`,
    p: R`Mixing up the point equidistant from the three sides with the point equidistant from the three vertices. The meeting point of the three angle bisectors is equidistant from the sides, while the point equidistant from the vertices is where the three perpendicular bisectors meet.`,
    ex: [
      [R`Triangle $ABC$ has $\widehat{B}=70^\circ$ and $\widehat{C}=50^\circ$. Let $I$ be the intersection of the three angle bisectors. Find $\widehat{BIC}$.`, [
        [R`Since $BI$ and $CI$ are bisectors, $\widehat{IBC}=70^\circ:2=35^\circ$ and $\widehat{ICB}=50^\circ:2=25^\circ$.`, R`An angle bisector splits the angle at the vertex into two equal angles, each half of it.`],
        [R`In triangle $IBC$, $\widehat{BIC}=180^\circ-35^\circ-25^\circ=120^\circ$.`, R`The three angles of triangle $IBC$ add up to $180^\circ$.`],
      ], R`The angle $\widehat{BIC}$ equals $120^\circ$.`],
      [R`Triangle $ABC$ has $\widehat{A}=80^\circ$. Let $I$ be the intersection of the three angle bisectors. Find $\widehat{BIC}$.`, [
        [R`We have $\widehat{B}+\widehat{C}=180^\circ-80^\circ=100^\circ$, so $\widehat{IBC}+\widehat{ICB}=100^\circ:2=50^\circ$.`, R`The sum of angles $IBC$ and $ICB$ is half the sum of angles $B$ and $C$ because $BI$ and $CI$ are bisectors.`],
        [R`In triangle $IBC$, $\widehat{BIC}=180^\circ-50^\circ=130^\circ$.`, R`The three angles of triangle $IBC$ add up to $180^\circ$.`],
      ], R`The angle $\widehat{BIC}$ equals $130^\circ$.`],
    ],
    dr: [
      [R`Triangle $ABC$ has $\widehat{A}=78^\circ$ and $AD$ is an angle bisector. Find $\widehat{BAD}$ in degrees.`, R`The angle $\widehat{BAD}$ equals $39^\circ$.`, R`The bisector $AD$ splits angle $A$ into two equal angles, so $\widehat{BAD}=78^\circ:2=39^\circ$.`, []],
      [R`Triangle $ABC$ has $\widehat{B}=50^\circ$, $\widehat{C}=70^\circ$ and $I$ is the intersection of the three angle bisectors. Find $\widehat{BIC}$ in degrees.`, R`The angle $\widehat{BIC}$ equals $120^\circ$.`, R`We have $\widehat{IBC}=25^\circ$ and $\widehat{ICB}=35^\circ$, so $\widehat{BIC}=180^\circ-25^\circ-35^\circ=120^\circ$.`, []],
      [R`Let $I$ be the intersection of the three angle bisectors of triangle $ABC$, with $ID=3$ cm and $ID\perp BC$. Decide whether each statement is true or false.`, R`Statement a is true, statement b is false, statement c is true, statement d is false.`, R`The point $I$ is equidistant from the three sides, so its distance to $AB$ is also $3$ cm, and $I$ lies inside the triangle. The point $I$ is not equidistant from the vertices. If $\widehat{A}=60^\circ$ then $\widehat{BAI}=60^\circ:2=30^\circ$.`, [], [R`The distance from $I$ to side $AB$ is $3$ cm.`, R`The point $I$ is equidistant from the three vertices $A$, $B$, $C$.`, R`If $\widehat{A}=60^\circ$ then $\widehat{BAI}=30^\circ$.`, R`The point $I$ lies outside triangle $ABC$.`]],
      [R`In triangle $ABC$, $I$ is the intersection of the three angle bisectors and $\widehat{BIC}=125^\circ$. Find $\widehat{A}$ in degrees.`, R`The angle $\widehat{A}$ equals $70^\circ$.`, R`In triangle $IBC$, $\widehat{IBC}+\widehat{ICB}=55^\circ$, so $\widehat{B}+\widehat{C}=110^\circ$ and $\widehat{A}=180^\circ-110^\circ=70^\circ$.`, []],
    ],
  },
  "trung-truc-3-duong-7": {
    s: R`The perpendicular bisector of a segment is the line perpendicular to the segment at its midpoint. Every point on the perpendicular bisector of $AB$ is at equal distances from the ends $A$ and $B$. The three perpendicular bisectors of a triangle pass through one point, which is equidistant from the three vertices.`,
    w: R`Let $I$ be the midpoint of $AB$ and $M$ a point on the perpendicular bisector of $AB$. The right triangles $MIA$ and $MIB$ share $MI$ and have $IA=IB$, so they are congruent, which gives $MA=MB$.`,
    p: R`Mixing up the meeting point of the perpendicular bisectors with that of the angle bisectors. The point equidistant from the vertices lies on the perpendicular bisectors, while the point equidistant from the sides lies on the angle bisectors.`,
    ex: [
      [R`In triangle $ABC$, the perpendicular bisector of side $AB$ meets side $BC$ at $M$. Given $MA=5$ cm and $MC=8$ cm, find $BC$.`, [
        [R`The point $M$ is on the perpendicular bisector of $AB$, so $MB=MA=5$ cm.`, R`A point on the perpendicular bisector of a segment is equidistant from the two ends of the segment.`],
        [R`The point $M$ lies between $B$ and $C$, so $BC=MB+MC=5+8=13$ cm.`, R`The segments $MB$ and $MC$ follow each other along side $BC$.`],
      ], R`Side $BC$ is $13$ cm long.`],
      [R`Let $O$ be the intersection of the three perpendicular bisectors of triangle $ABC$, with $OA=6$ cm and $BC=8$ cm. Find the perimeter of triangle $OBC$.`, [
        [R`The point $O$ is equidistant from the three vertices, so $OB=OC=OA=6$ cm.`, R`The meeting point of the three perpendicular bisectors is equidistant from the vertices of the triangle.`],
        [R`The perimeter of triangle $OBC$ is $OB+OC+BC=6+6+8=20$ cm.`, R`The perimeter is the sum of the lengths of the three sides.`],
      ], R`The perimeter of triangle $OBC$ is $20$ cm.`],
    ],
    dr: [
      [R`Point $M$ lies on the perpendicular bisector of segment $AB$, with $AB=12$ cm and $MA=9$ cm. Find the perimeter of triangle $MAB$ in cm.`, R`The perimeter of triangle $MAB$ is $30$ cm.`, R`We have $MB=MA=9$ cm, so the perimeter is $9+9+12=30$ cm.`, []],
      [R`Let $O$ be the intersection of the three perpendicular bisectors of triangle $ABC$, with $OA=5$ cm. Find $OB+OC$ in cm.`, R`The sum $OB+OC$ is $10$ cm.`, R`The point $O$ is equidistant from the three vertices, so $OB=OC=OA=5$ cm and the sum is $10$ cm.`, []],
      [R`Let $O$ be the intersection of the three perpendicular bisectors of triangle $ABC$ with $OA=5$ cm. Ha says $O$ is equidistant from the three sides, so the distance from $O$ to each side is $5$ cm. Where is the mistake?`, R`The point $O$ is equidistant from the three vertices, so $OA=OB=OC=5$ cm; the distances from $O$ to the sides are in general not $5$ cm.`, R`The meeting point of the perpendicular bisectors is equidistant from the vertices, while the point equidistant from the sides is where the angle bisectors meet. The number $5$ cm is the length of $OA$, $OB$, $OC$.`, [], [R`The point $O$ is equidistant from the three vertices, so $OA=OB=OC=5$ cm; the distances from $O$ to the sides are in general not $5$ cm.`, R`The point $O$ is equidistant from the three sides but the distance must be $10$ cm.`, R`There is no mistake in what Ha says.`]],
      [R`Triangle $ABC$ has $BC=7$ cm. The perpendicular bisector of side $AB$ meets side $AC$ at $D$, and the perimeter of triangle $BDC$ is $19$ cm. Find $AC$ in cm.`, R`The length $AC$ is $12$ cm.`, R`Since $DB=DA$, the perimeter of triangle $BDC$ is $BC+CD+DA=BC+AC$, so $AC=19-7=12$ cm.`, []],
    ],
  },
  "duong-cao-3-duong-7": {
    s: R`An altitude of a triangle is the perpendicular segment drawn from a vertex to the line containing the opposite side. The three altitudes pass through one point, called the orthocenter of the triangle. An acute triangle has its orthocenter inside, a right triangle has it at the vertex of the right angle, and an obtuse triangle has it outside.`,
    w: R`Through each vertex draw the line parallel to the opposite side to get a larger triangle. The three altitudes of the original triangle are the three perpendicular bisectors of that larger triangle, and since three perpendicular bisectors pass through one point, so do the three altitudes.`,
    p: R`Believing that an altitude always lies inside the triangle. In an obtuse triangle two altitudes lie outside it, and an altitude coincides with the median only when the triangle is isosceles at that vertex.`,
    ex: [
      [R`Acute triangle $ABC$ has $\widehat{A}=50^\circ$. The altitude $BH$ is perpendicular to $AC$ at $H$. Find $\widehat{ABH}$.`, [
        [R`Triangle $ABH$ has a right angle at $H$, so $\widehat{ABH}+\widehat{A}=90^\circ$.`, R`In a right triangle the two acute angles add up to $90^\circ$.`],
        [R`So $\widehat{ABH}=90^\circ-50^\circ=40^\circ$.`, R`Subtract the known angle $A$ from the total $90^\circ$.`],
      ], R`The angle $\widehat{ABH}$ equals $40^\circ$.`],
      [R`Triangle $ABC$ is isosceles at $A$ with $BC=12$ cm and $\widehat{A}=40^\circ$. Draw the altitude $AH$. Find $HB$ and $\widehat{BAH}$.`, [
        [R`In an isosceles triangle the altitude from the apex is also a median, so $HB=BC:2=6$ cm.`, R`The oblique segments $AB$ and $AC$ are equal, so their projections $HB$ and $HC$ are equal.`],
        [R`That altitude is also an angle bisector, so $\widehat{BAH}=40^\circ:2=20^\circ$.`, R`The right triangles $AHB$ and $AHC$ are congruent, so the two angles at vertex $A$ are equal.`],
      ], R`We have $HB=6$ cm and $\widehat{BAH}=20^\circ$.`],
    ],
    dr: [
      [R`Acute triangle $ABC$ has $\widehat{B}=65^\circ$ and $AH\perp BC$ at $H$. Find $\widehat{BAH}$ in degrees.`, R`The angle $\widehat{BAH}$ equals $25^\circ$.`, R`Triangle $ABH$ has a right angle at $H$, so $\widehat{BAH}=90^\circ-65^\circ=25^\circ$.`, []],
      [R`Triangle $ABC$ is isosceles at $A$ with perimeter $36$ cm and $AB=13$ cm. Draw the altitude $AH$. Find $HC$ in cm.`, R`The length $HC$ is $5$ cm.`, R`We have $BC=36-13-13=10$ cm. The altitude $AH$ is also a median, so $HC=10:2=5$ cm.`, []],
      [R`Triangle $ABC$ is isosceles at $A$ with $BC=8$ cm and altitude $AH$. Decide whether each statement is true or false.`, R`Statement a is true, statement b is true, statement c is false, statement d is true.`, R`The altitude $AH$ is also a median, so $HB=8:2=4$ cm. If $\widehat{A}=60^\circ$ then $\widehat{BAH}=30^\circ$, not $60^\circ$. In a triangle with a right angle at $A$, the two altitudes along the legs meet at $A$.`, [], [R`The point $H$ is the midpoint of $BC$, so $HB=4$ cm.`, R`The three altitudes of triangle $ABC$ pass through one point.`, R`If $\widehat{A}=60^\circ$ then $\widehat{BAH}=60^\circ$.`, R`If $\widehat{A}=90^\circ$ then the orthocenter of the triangle is the point $A$.`]],
      [R`Acute triangle $ABC$ has $\widehat{A}=70^\circ$, and the altitudes $BD$ and $CE$ meet at $H$. Find $\widehat{BHC}$ in degrees.`, R`The angle $\widehat{BHC}$ equals $110^\circ$.`, R`Triangle $ABD$ has a right angle at $D$, so $\widehat{ABD}=20^\circ$. In triangle $BEH$ with a right angle at $E$, $\widehat{BHE}=70^\circ$, and $\widehat{BHC}$ is supplementary to $\widehat{BHE}$, so it equals $110^\circ$.`, []],
    ],
  },
  "thu-thap-du-lieu-7": {
    s: R`Data are pieces of information obtained by counting, measuring or surveying. Qualitative data are not numbers, such as a favourite colour or a subject name, while quantitative data are numbers, such as height or the number of books. We collect data by observing, using questionnaires or interviewing, then classify them and record them in a statistics table. The data should come from objects that represent the whole group we want to study.`,
    w: R`To draw a correct conclusion about a whole group, the data must come from objects that represent that group. Each object goes into only one category, so the parts must add up to the number of objects surveyed.`,
    p: R`Surveying a group that is too small or made of similar students and then drawing a conclusion for the whole school. Add up the numbers in the table to check that they match the total number of objects.`,
    ex: [
      [R`Class $7A$ surveys the favourite subject of $30$ students: Mathematics $9$, Literature $7$, English $8$, Informatics $6$. What type of data is this, and does the table match $30$ students?`, [
        [R`A subject name is not a number, so this is qualitative data; the number of students choosing each subject is quantitative data.`, R`Qualitative data describe a feature in words, while the number of students is the result of counting.`],
        [R`Add the numbers of students: $9+7+8+6=30$.`, R`Each student chooses only one subject, so the groups must add up to the number of students asked.`],
      ], R`The data about subjects are qualitative, and the table matches $30$ students.`],
      [R`A survey of $40$ students asks how they travel to school: on foot $12$, by bicycle $15$, by bus $8$, and the rest by other means. How many students use other means?`, [
        [R`The students already sorted into the first three groups number $12+15+8=35$.`, R`Add the numbers of the known groups before finding the remaining group.`],
        [R`The number using other means is $40-35=5$ students.`, R`All groups together equal the number of students surveyed, so the remaining group is the missing part.`],
      ], R`There are $5$ students who use other means.`],
    ],
    dr: [
      [R`A survey of $25$ students asks for a favourite colour: blue $10$, red $8$, yellow $5$, and the rest chose purple. How many students chose purple?`, R`There are $2$ students who chose purple.`, R`The number choosing purple is $25-10-8-5=2$, because the groups add up to the number of students asked.`, []],
      [R`Among $40$ students surveyed, $15$ come to school by bicycle. What percent come by bicycle?`, R`The students who cycle make up $37.5\%$.`, R`The percentage is $15:40\cdot 100\%=37.5\%$.`, []],
      [R`Lan asks $10$ students in the Mathematics club, and $9$ of them like Mathematics. Lan concludes that $90\%$ of the whole school likes Mathematics. Where is the mistake?`, R`The group asked does not represent the whole school because it consists only of Mathematics club members.`, R`The calculation $9:10=90\%$ is correct for the $10$ students asked, but this group is full of Mathematics fans, so no conclusion can be drawn for the whole school.`, [], [R`The percentage calculation is wrong, it should be $9:10=9\%$.`, R`The group asked does not represent the whole school because it consists only of Mathematics club members.`, R`Lan needs to ask fewer than $10$ students.`]],
      [R`A group of $5$ students records the number of books read this month: $3;\ 5;\ 2;\ 4;\ 6$. Decide whether each statement is true or false.`, R`Statement a is true, statement b is true, statement c is false, statement d is false.`, R`The number of books is a count, so it is quantitative data, and the total is $3+5+2+4+6=20$. The students' names are qualitative data, and these $5$ students do not represent the whole school.`, [], [R`The number of books each student read is quantitative data.`, R`The total number of books read by the five students is $20$.`, R`The names of the students in the group are quantitative data.`, R`Asking only these $5$ students is enough to know the average number of books for the whole school.`]],
    ],
  },
};
