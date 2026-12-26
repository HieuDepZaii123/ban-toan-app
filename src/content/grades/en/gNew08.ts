/** Bản tiếng Anh của các bài mới lớp 8 (lopNew08.ts). */
import type { LessonEn } from "./types.ts";

const R = String.raw;

export const g8NewEn: Record<string, LessonEn> = {
  "don-thuc-nhieu-bien": {
    s: R`A monomial is an expression made of a number, a variable, or a product of numbers and variables. The number in front is the coefficient, the variables with their exponents are the variable part, and the degree of the monomial is the sum of the exponents of the variables. To multiply monomials we multiply the coefficients and add the exponents of the same variable. We can only add or subtract like monomials, those with the same variable part.`,
    w: R`A monomial is a product, so its factors can be reordered and grouped: multiply coefficient by coefficient, and multiply powers of the same base by adding exponents. Adding and subtracting works only for like monomials, because then the common variable part can be taken out: $3x^2y+5x^2y=(3+5)x^2y$.`,
    p: R`Combining monomials that are not alike, for instance writing $x^2y+xy^2=2x^2y^2$. They combine only when the variable parts are identical. When multiplying, people often add the coefficients or multiply the exponents by mistake.`,
    ex: [
      [R`Simplify the monomial $A=-3x^2y\cdot 2xy^3$, then find the coefficient and degree of $A$.`, [
        [R`Multiply the coefficients: $-3\cdot 2=-6$. Multiply the variable parts: $x^2\cdot x=x^3$ and $y\cdot y^3=y^4$.`, R`When multiplying powers of the same base, keep the base and add the exponents.`],
        [R`So $A=-6x^3y^4$, with coefficient $-6$ and degree $3+4=7$.`, R`The degree of a monomial is the sum of the exponents of all variables in the variable part.`],
      ], R`The simplified monomial is $-6x^3y^4$, with coefficient $-6$ and degree $7$.`],
      [R`Compute $4xy^2-xy^2+2x^2y$.`, [
        [R`The monomials $4xy^2$ and $-xy^2$ have the same variable part $xy^2$, so they are like monomials. Add the coefficients: $4-1=3$.`, R`Like monomials are added by taking the common variable part out as a factor: $4xy^2-xy^2=(4-1)xy^2$.`],
        [R`The monomial $2x^2y$ has a different variable part, so it stays as it is. The result is $3xy^2+2x^2y$.`, R`Two monomials with different variable parts cannot be merged into one monomial.`],
      ], R`The result is $3xy^2+2x^2y$.`],
    ],
    dr: [
      [R`Find the degree of the monomial $-4x^3y^2$.`, R`The degree of the monomial is $5$.`, R`The degree is the sum of the exponents of the variables, that is $3+2=5$.`],
      [R`Simplify the monomial $2x\cdot 3xy^2$.`, R`The simplified monomial is $6x^2y^2$.`, R`The coefficient is $2\cdot 3=6$ and the variable part is $x\cdot x\cdot y^2=x^2y^2$.`],
      [R`Compute $7xy^2-3xy^2-2xy^2$.`, R`The result is $2xy^2$.`, R`The three monomials have the same variable part $xy^2$, so add the coefficients: $7-3-2=2$.`],
      [R`Binh simplifies $2x^2y\cdot 3xy^3$ and writes the result $6x^2y^4$. Where is the mistake?`, R`It must be $6x^3y^4$, because $x^2\cdot x=x^3$.`, R`Multiplying powers of the same base adds the exponents: $x^2\cdot x=x^{2+1}=x^3$. Binh forgot that the hidden exponent of $x$ is $1$.`, [], [R`It must be $6x^3y^4$, because $x^2\cdot x=x^3$.`, R`The coefficient must be $5$, because $2+3=5$.`, R`There is no mistake, because $x^2\cdot x=x^2$.`]],
    ],
  },
  "da-thuc-nhieu-bien": {
    s: R`A polynomial is a sum of monomials, and each monomial is a term. To simplify a polynomial we combine like terms, and the degree of a simplified polynomial is the highest degree among its terms. To add or subtract polynomials we remove the brackets and combine like terms. If a minus sign stands in front of a bracket, we must change the sign of every term inside it.`,
    w: R`A polynomial is a sum of monomials, so the familiar rules for numbers still work: commutative, associative and removing brackets. Subtracting a polynomial means adding its opposite, that is, changing the sign of every term in the bracket.`,
    p: R`Changing the sign of only the first term when removing brackets with a minus sign in front. For example $-(x-3)=-x+3$, not $-x-3$.`,
    ex: [
      [R`Simplify the polynomial $P=3x^2y+xy^2-x^2y+2xy^2$ and find the degree of $P$.`, [
        [R`Group the like terms: $x^2y$ has coefficient $3-1=2$ and $xy^2$ has coefficient $1+2=3$.`, R`Only terms with the same variable part can be combined, by adding their coefficients.`],
        [R`The simplified polynomial is $P=2x^2y+3xy^2$. Each term has degree $3$, so $P$ has degree $3$.`, R`The degree of a polynomial is the largest degree of its terms, here $2+1=1+2=3$.`],
      ], R`The simplified polynomial is $2x^2y+3xy^2$, of degree $3$.`],
      [R`Let $A=x^2+2xy-y^2$ and $B=2x^2-xy+3y^2$. Compute $A-B$.`, [
        [R`Write $A-B=(x^2+2xy-y^2)-(2x^2-xy+3y^2)$ and remove the brackets, changing the sign of every term of $B$: $x^2+2xy-y^2-2x^2+xy-3y^2$.`, R`A minus sign in front of a bracket changes the sign of all terms inside, not only the first.`],
        [R`Combine like terms: $x^2-2x^2=-x^2$, $2xy+xy=3xy$ and $-y^2-3y^2=-4y^2$.`, R`Each group of like terms is combined by adding the coefficients.`],
      ], R`We get $A-B=-x^2+3xy-4y^2$.`],
    ],
    dr: [
      [R`Simplify the polynomial $4x^2+3x-x^2+5x$.`, R`The simplified polynomial is $3x^2+8x$.`, R`Combine $4x^2-x^2=3x^2$ and $3x+5x=8x$.`],
      [R`Find the degree of the polynomial $x^3y+2xy^2-5$.`, R`The polynomial has degree $4$.`, R`The terms have degrees $4$, $3$ and $0$, so the degree of the polynomial is $4$.`],
      [R`Compute $(3x^2-2xy)-(x^2-5xy)$.`, R`The result is $2x^2+3xy$.`, R`Removing the brackets gives $3x^2-2xy-x^2+5xy$, which combines to $2x^2+3xy$.`],
      [R`Lan computes $(x^2+3x)-(x^2-2x)$ and writes $x^2+3x-x^2-2x=x$. Where is the mistake?`, R`The sign of $-2x$ must change to $+2x$, and the correct result is $5x$.`, R`Subtracting a whole bracket changes the sign of every term inside: $-(x^2-2x)=-x^2+2x$. So $x^2+3x-x^2+2x=5x$.`, [], [R`The sign of $-2x$ must change to $+2x$, and the correct result is $5x$.`, R`The sign of $x^2$ must change to $+x^2$, and the correct result is $2x^2+x$.`, R`Lan is correct, and the result is $x$.`]],
    ],
  },
  "nhan-da-thuc": {
    s: R`To multiply a monomial by a polynomial, multiply the monomial by each term of the polynomial and add the products. To multiply two polynomials, multiply each term of one by every term of the other, then combine like terms. To divide a polynomial by a monomial (when it divides exactly), divide each term by that monomial.`,
    w: R`Multiplying polynomials rests on the distributive property $a(b+c)=ab+ac$. Multiplying two polynomials uses this property twice, so every term must be multiplied by every term. Dividing by a monomial is the reverse of multiplying, so it can be done term by term.`,
    p: R`Missing the cross products when multiplying two polynomials, or getting the sign wrong when multiplying by a negative term. Count the products: polynomials with $m$ and $n$ terms give $m\cdot n$ products.`,
    ex: [
      [R`Compute $(2x+y)(x-3y)$.`, [
        [R`Multiply term by term: $2x\cdot x=2x^2$, $2x\cdot(-3y)=-6xy$, $y\cdot x=xy$ and $y\cdot(-3y)=-3y^2$.`, R`Each polynomial has two terms, so there are $2\cdot 2=4$ products and none may be missed.`],
        [R`Add the products and combine: $2x^2-6xy+xy-3y^2=2x^2-5xy-3y^2$.`, R`The terms $-6xy$ and $xy$ are like terms, so they combine to $-5xy$.`],
      ], R`The result is $2x^2-5xy-3y^2$.`],
      [R`Compute $(6x^3y-9x^2y^2):(3x^2y)$ with $x\neq 0$ and $y\neq 0$.`, [
        [R`Divide each term by $3x^2y$: $6x^3y:(3x^2y)=2x$.`, R`Divide the coefficients $6:3=2$ and divide powers of the same base by subtracting exponents: $x^3:x^2=x$.`],
        [R`The other term: $-9x^2y^2:(3x^2y)=-3y$. The result is $2x-3y$.`, R`Divide the coefficients $-9:3=-3$, then $x^2:x^2=1$ and $y^2:y=y$.`],
      ], R`The quotient is $2x-3y$.`],
    ],
    dr: [
      [R`Compute $3x(x^2-2y)$.`, R`The result is $3x^3-6xy$.`, R`Multiply $3x$ by each term: $3x\cdot x^2=3x^3$ and $3x\cdot(-2y)=-6xy$.`],
      [R`Compute $(x+3)(x-2)$.`, R`The result is $x^2+x-6$.`, R`We get $x^2-2x+3x-6$, then combine $-2x+3x=x$.`],
      [R`Compute $(10x^3y^2-15x^2y^3):(5x^2y^2)$ with $x\neq 0$ and $y\neq 0$.`, R`The quotient is $2x-3y$.`, R`Divide term by term: $10x^3y^2:(5x^2y^2)=2x$ and $-15x^2y^3:(5x^2y^2)=-3y$.`],
      [R`Ha computes $(x-2y)(x+y)$ and writes $x^2-2y^2$. Where is the mistake?`, R`All four pairs of terms must be multiplied, and the result is $x^2-xy-2y^2$.`, R`Ha multiplied only first by first and last by last, missing the two cross products $x\cdot y=xy$ and $-2y\cdot x=-2xy$. Together they give $-xy$.`, [], [R`All four pairs of terms must be multiplied, and the result is $x^2-xy-2y^2$.`, R`It must be $x^2+2y^2$, because two minus signs give a plus.`, R`There is no mistake, because $xy$ and $-2xy$ cancel each other.`]],
    ],
  },
  "pt-cong-tru": {
    s: R`To add or subtract two algebraic fractions with the same denominator, keep the denominator and add or subtract the numerators. For different denominators, factorise the denominators, find a common denominator, convert and then compute. Finally simplify the result if possible and keep the condition that every denominator is different from $0$.`,
    w: R`An algebraic fraction is a fraction whose numerator and denominator are polynomials, so it can be added or subtracted only when the denominators are the same. Converting to a common denominator multiplies the numerator and denominator by the same polynomial different from $0$, so the value does not change.`,
    p: R`Adding both numerators and denominators, for example $\frac{1}{x}+\frac{1}{y}=\frac{2}{x+y}$, or forgetting to change the sign of every term of the numerator when subtracting.`,
    ex: [
      [R`Compute $\frac{3x+1}{x-2}-\frac{x-5}{x-2}$ with $x\neq 2$.`, [
        [R`The fractions have the same denominator, so keep it: $\frac{(3x+1)-(x-5)}{x-2}$.`, R`When subtracting, put the second numerator in brackets so that the sign of every one of its terms changes.`],
        [R`Remove the brackets in the numerator: $3x+1-x+5=2x+6$. So the result is $\frac{2x+6}{x-2}$.`, R`The numerator $2x+6$ and the denominator $x-2$ have no common factor, so there is nothing to simplify.`],
      ], R`The result is $\frac{2x+6}{x-2}$.`],
      [R`Compute $\frac{x}{x^2-1}+\frac{1}{x+1}$ with $x\neq 1$ and $x\neq -1$.`, [
        [R`Factorise the denominator $x^2-1=(x-1)(x+1)$, so the common denominator is $(x-1)(x+1)$.`, R`The denominator of the second fraction is a factor of the first denominator, so only one fraction needs converting.`],
        [R`Convert $\frac{1}{x+1}=\frac{x-1}{(x-1)(x+1)}$, then add the numerators: $\frac{x+(x-1)}{(x-1)(x+1)}=\frac{2x-1}{(x-1)(x+1)}$.`, R`Multiplying the numerator and denominator by $x-1$ does not change the value of the fraction.`],
      ], R`The result is $\frac{2x-1}{(x-1)(x+1)}$.`],
    ],
    dr: [
      [R`Compute $\frac{x+3}{x-1}+\frac{2x}{x-1}$ with $x\neq 1$.`, R`The result is $\frac{3x+3}{x-1}$.`, R`Keep the denominator $x-1$ and add the numerators: $x+3+2x=3x+3$.`],
      [R`Compute $\frac{5}{x}-\frac{2}{x}$ with $x\neq 0$.`, R`The result is $\frac{3}{x}$.`, R`The fractions have the same denominator $x$, so subtract the numerators: $5-2=3$.`],
      [R`Compute $\frac{1}{x}+\frac{1}{x+1}$ with $x\neq 0$ and $x\neq -1$.`, R`The result is $\frac{2x+1}{x(x+1)}$.`, R`The common denominator is $x(x+1)$. The numerator is $(x+1)+x=2x+1$.`],
      [R`Nam computes $\frac{x}{x+2}-\frac{x-1}{x+2}$ and writes $\frac{x-x-1}{x+2}=\frac{-1}{x+2}$. Where is the mistake?`, R`The brackets are needed: $x-(x-1)=1$, so the result is $\frac{1}{x+2}$.`, R`The minus sign in front of the second fraction changes the sign of both $x$ and $-1$ in its numerator: $x-(x-1)=x-x+1=1$.`, [], [R`The brackets are needed: $x-(x-1)=1$, so the result is $\frac{1}{x+2}$.`, R`The denominators must be added, so the result is $\frac{-1}{2x+4}$.`, R`There is no mistake, because the result is $-\frac{1}{x+2}$.`]],
    ],
  },
  "pt-nhan-chia": {
    s: R`To multiply two algebraic fractions, multiply the numerators, multiply the denominators and then simplify. To divide by a fraction different from $0$, multiply by its reciprocal, that is, swap its numerator and denominator. It is best to factorise numerators and denominators first so that simplifying is easier.`,
    w: R`Algebraic fractions are multiplied and divided by the same rules as numerical fractions, because they are fractions whose numerators and denominators are polynomials. Dividing by a fraction equals multiplying by its reciprocal, since $\frac{A}{B}\cdot\frac{B}{A}=1$.`,
    p: R`Forgetting the condition: besides the denominators, the fraction we divide by must also be different from $0$. People also cancel terms inside a sum, such as cancelling $x$ in $\frac{x+2}{x}$, instead of cancelling only common factors.`,
    ex: [
      [R`Compute $\frac{x+1}{x-2}\cdot\frac{x^2-4}{x^2-1}$ with $x\neq 2$, $x\neq 1$ and $x\neq -1$.`, [
        [R`Factorise $x^2-4=(x-2)(x+2)$ and $x^2-1=(x-1)(x+1)$. The product is $\frac{(x+1)(x-2)(x+2)}{(x-2)(x-1)(x+1)}$.`, R`The difference of two squares identity shows the common factors of the numerator and denominator.`],
        [R`Cancel the common factors $x+1$ and $x-2$, leaving $\frac{x+2}{x-1}$.`, R`We may cancel only common factors of the whole numerator and denominator, not terms inside a sum.`],
      ], R`The result is $\frac{x+2}{x-1}$.`],
      [R`Compute $\frac{2x}{x+3}:\frac{x}{x^2-9}$ with $x\neq 0$, $x\neq 3$ and $x\neq -3$.`, [
        [R`Dividing by a fraction is multiplying by its reciprocal: $\frac{2x}{x+3}\cdot\frac{x^2-9}{x}$.`, R`The reciprocal of $\frac{x}{x^2-9}$ is $\frac{x^2-9}{x}$, and its product with $\frac{x}{x^2-9}$ is $1$.`],
        [R`Factorise $x^2-9=(x-3)(x+3)$ and cancel $x$ and $x+3$: the result is $2(x-3)=2x-6$.`, R`After multiplying, the factors $x$ and $x+3$ appear in both the numerator and the denominator, so they cancel.`],
      ], R`The result is $2x-6$.`],
    ],
    dr: [
      [R`Compute $\frac{3}{x}\cdot\frac{x^2}{6}$ with $x\neq 0$.`, R`The result is $\frac{x}{2}$.`, R`The product is $\frac{3x^2}{6x}$, and cancelling $3$ and $x$ gives $\frac{x}{2}$.`],
      [R`Compute $\frac{x+1}{x}:\frac{x+1}{2}$ with $x\neq 0$ and $x\neq -1$.`, R`The result is $\frac{2}{x}$.`, R`Multiply by the reciprocal: $\frac{x+1}{x}\cdot\frac{2}{x+1}=\frac{2}{x}$ after cancelling $x+1$.`],
      [R`Compute $\frac{x^2-1}{x}\cdot\frac{x}{x+1}$ with $x\neq 0$ and $x\neq -1$.`, R`The result is $x-1$.`, R`Factorise $x^2-1=(x-1)(x+1)$ and cancel $x$ and $x+1$, leaving $x-1$.`],
      [R`Vy computes $\frac{x}{2}:\frac{x}{4}$ with $x\neq0$ and writes $\frac{x}{2}\cdot\frac{x}{4}=\frac{x^2}{8}$. Where is the mistake?`, R`We must multiply by the reciprocal $\frac{4}{x}$, and the result is $2$.`, R`Dividing by a fraction means multiplying by its reciprocal, that is, swapping numerator and denominator: $\frac{x}{2}\cdot\frac{4}{x}=2$.`, [], [R`We must multiply by the reciprocal $\frac{4}{x}$, and the result is $2$.`, R`We must multiply by $\frac{-x}{4}$, and the result is $-2$.`, R`There is no mistake, because dividing and multiplying both give $\frac{x^2}{8}$.`]],
    ],
  },
  "hinh-thang-can": {
    s: R`An isosceles trapezoid is a trapezoid whose two angles at one base are equal. In an isosceles trapezoid the two legs are equal and the two diagonals are equal. Ways to recognise one: a trapezoid with two equal angles at one base, or a trapezoid with two equal diagonals, is isosceles.`,
    w: R`Equal angles at one base make the trapezoid symmetric about the perpendicular bisector of the two bases. This symmetry maps one leg onto the other and one diagonal onto the other, so they are equal.`,
    p: R`Thinking that a trapezoid with two equal legs is isosceles. A parallelogram also has two equal legs, but its angles at a base are not equal.`,
    ex: [
      [R`In the isosceles trapezoid $ABCD$ we have $AB\parallel CD$ and $\widehat{D}=65^\circ$. Find the other angles.`, [
        [R`The two angles at base $CD$ are equal, so $\widehat{C}=\widehat{D}=65^\circ$.`, R`By definition, an isosceles trapezoid has two equal angles at one base.`],
        [R`Since $AB\parallel CD$, we have $\widehat{A}+\widehat{D}=180^\circ$, so $\widehat{A}=180^\circ-65^\circ=115^\circ$ and $\widehat{B}=\widehat{A}=115^\circ$.`, R`The two angles next to one leg of a trapezoid are supplementary, because they are co-interior angles.`],
      ], R`The angles are $\widehat{C}=65^\circ$ and $\widehat{A}=\widehat{B}=115^\circ$.`],
      [R`An isosceles trapezoid has bases $6$ cm and $14$ cm and legs $5$ cm. Find its height.`, [
        [R`Draw the two heights from the ends of the short base to the long base. Each side sticks out by $(14-6):2=4$ cm.`, R`An isosceles trapezoid is symmetric, so the two overhangs are equal and together make the difference of the bases.`],
        [R`In the right triangle formed by a leg, the height and the overhang, the Pythagorean theorem gives the height $\sqrt{5^2-4^2}=3$ cm.`, R`The leg is the hypotenuse, and the height and the overhang are the two perpendicular sides.`],
      ], R`The height is $3$ cm.`],
    ],
    dr: [
      [R`The isosceles trapezoid $ABCD$ has $AB\parallel CD$ and $\widehat{C}=75^\circ$. Find $\widehat{A}$.`, R`The angle $\widehat{A}$ equals $105^\circ$.`, R`The two angles at leg $BC$ are supplementary, so $\widehat{B}=180^\circ-75^\circ=105^\circ$, and $\widehat{A}=\widehat{B}$.`],
      [R`The isosceles trapezoid $ABCD$ has base $AB=6$ cm, leg $AD=7$ cm and perimeter $34$ cm. Find the base $CD$.`, R`The base $CD$ is $14$ cm.`, R`The two legs are equal, so $CD=34-6-7-7=14$ cm.`],
      [R`An isosceles trapezoid has bases $4$ cm and $10$ cm and legs $5$ cm. Find its area.`, R`The area is $28$ cm².`, R`Each overhang is $3$ cm, so the height is $\sqrt{5^2-3^2}=4$ cm and the area is $\frac{(4+10)\cdot 4}{2}=28$.`],
      [R`Consider these statements about trapezoids:`, R`Statement a is true, b is false, c is true, d is true.`, R`A parallelogram has two equal legs but is not an isosceles trapezoid, so statement b is false. The other statements are true by the properties and recognition tests of isosceles trapezoids.`, [], [R`An isosceles trapezoid has two equal diagonals.`, R`A trapezoid with two equal legs is always an isosceles trapezoid.`, R`In an isosceles trapezoid, the two angles at one leg are supplementary.`, R`A trapezoid with two equal angles at one base is an isosceles trapezoid.`]],
    ],
  },
  "hinh-thoi-dau-hieu": {
    s: R`A rhombus is a quadrilateral with four equal sides, and it is a special parallelogram. Its diagonals bisect each other, are perpendicular, and bisect the angles. Ways to recognise a rhombus: a quadrilateral with four equal sides; a parallelogram with two equal adjacent sides; a parallelogram with perpendicular diagonals.`,
    w: R`In a parallelogram the diagonals bisect each other. If they are also perpendicular, each diagonal is the perpendicular bisector of the other, so $AB=AD$. A parallelogram with two equal adjacent sides has all four sides equal, so it is a rhombus.`,
    p: R`Concluding that a quadrilateral is a rhombus only because its diagonals are perpendicular. It must also be a parallelogram, that is, its diagonals must bisect each other.`,
    ex: [
      [R`The quadrilateral $ABCD$ has diagonals $AC=10$ cm and $BD=24$ cm which bisect each other and are perpendicular. Show that $ABCD$ is a rhombus and find its perimeter.`, [
        [R`The diagonals bisect each other, so $ABCD$ is a parallelogram. This parallelogram has perpendicular diagonals, so it is a rhombus.`, R`This is a recognition test for a rhombus: a parallelogram with perpendicular diagonals.`],
        [R`Let $O$ be the intersection, so $OA=5$ cm and $OB=12$ cm. Then $AB=\sqrt{5^2+12^2}=13$ cm and the perimeter is $4\cdot 13=52$ cm.`, R`Triangle $OAB$ has a right angle at $O$, and the four sides of a rhombus are equal.`],
      ], R`The perimeter of the rhombus is $52$ cm.`],
      [R`The rhombus $ABCD$ has side $8$ cm and $\widehat{A}=60^\circ$. Find the lengths of $BD$ and $AC$.`, [
        [R`Triangle $ABD$ has $AB=AD$ and $\widehat{A}=60^\circ$, so it is equilateral and $BD=8$ cm.`, R`An isosceles triangle with one angle of $60^\circ$ is equilateral.`],
        [R`Let $O$ be the intersection of the diagonals. Then $OB=4$ cm and $AO=\sqrt{8^2-4^2}=4\sqrt{3}$ cm, so $AC=2\cdot 4\sqrt{3}=8\sqrt{3}$ cm.`, R`The diagonals of a rhombus are perpendicular, so the Pythagorean theorem applies in triangle $AOB$.`],
      ], R`We have $BD=8$ cm and $AC=8\sqrt{3}$ cm.`],
    ],
    dr: [
      [R`A rhombus has diagonals $12$ cm and $16$ cm. Find the length of its side.`, R`The side of the rhombus is $10$ cm.`, R`Half the diagonals are $6$ cm and $8$ cm, so the side is $\sqrt{6^2+8^2}=10$ cm.`],
      [R`A rhombus has perimeter $52$ cm. Find the length of its side.`, R`The side of the rhombus is $13$ cm.`, R`The four sides are equal, so each is $52:4=13$ cm.`],
      [R`A rhombus has side $13$ cm and one diagonal $24$ cm. Find the other diagonal.`, R`The other diagonal is $10$ cm.`, R`Half the known diagonal is $12$ cm, so half the other diagonal is $\sqrt{13^2-12^2}=5$ cm, and the other diagonal is $10$ cm.`],
      [R`Consider these statements about rhombuses:`, R`Statement a is true, b is false, c is true, d is false.`, R`A quadrilateral whose diagonals are only perpendicular need not be a parallelogram, so statement b is false. A $3\times 4$ rectangle has equal diagonals but its adjacent sides are not equal, so statement d is false.`, [], [R`A parallelogram with perpendicular diagonals is a rhombus.`, R`A quadrilateral with perpendicular diagonals is a rhombus.`, R`A parallelogram with two equal adjacent sides is a rhombus.`, R`A rectangle has equal diagonals, so it is a rhombus.`]],
    ],
  },
  "hinh-vuong-dau-hieu": {
    s: R`A square is a quadrilateral with four right angles and four equal sides, so it is both a rectangle and a rhombus. Its diagonals are equal, perpendicular and bisect each other. Ways to recognise a square: a rectangle with two equal adjacent sides; a rectangle with perpendicular diagonals; a rhombus with one right angle; a rhombus with equal diagonals.`,
    w: R`A square satisfies both the conditions of a rectangle (four right angles) and of a rhombus (four equal sides). So a rectangle needs only two equal adjacent sides, and a rhombus needs only one right angle, to become a square.`,
    p: R`Taking perpendicular diagonals as a test for a square. Every rhombus has this property, so it is not enough; we also need a right angle or equal diagonals.`,
    ex: [
      [R`A square has a diagonal of $10$ cm. Find its side and its area.`, [
        [R`Let the side be $a$. A right isosceles triangle with legs $a$ and hypotenuse $10$ gives $a^2+a^2=10^2$, that is, $a^2=50$.`, R`The diagonal splits the square into two right isosceles triangles, so the Pythagorean theorem applies.`],
        [R`The side is $a=\sqrt{50}=5\sqrt{2}$ cm and the area is $a^2=50$ cm².`, R`The area of a square is the square of its side, and $a^2$ was found in the previous step.`],
      ], R`The side is $5\sqrt{2}$ cm and the area is $50$ cm².`],
      [R`The rhombus $ABCD$ has $AC=BD=14$ cm. Show that $ABCD$ is a square and find its area.`, [
        [R`A rhombus is a parallelogram. A parallelogram with equal diagonals is a rectangle, and a rhombus has two equal adjacent sides, so $ABCD$ is a square.`, R`A rectangle with two equal adjacent sides is a square, by the recognition test.`],
        [R`The area of a rhombus is half the product of its diagonals: $\frac{1}{2}\cdot 14\cdot 14=98$ cm².`, R`A square is a special rhombus, so the area formula for a rhombus applies.`],
      ], R`The area of the square is $98$ cm².`],
    ],
    dr: [
      [R`A square has perimeter $20$ cm. Find its area.`, R`The area is $25$ cm².`, R`The side is $20:4=5$ cm, so the area is $5^2=25$ cm².`],
      [R`A square has side $4$ cm. Find the length of its diagonal.`, R`The diagonal is $4\sqrt{2}$ cm.`, R`By the Pythagorean theorem, the diagonal is $\sqrt{4^2+4^2}=\sqrt{32}=4\sqrt{2}$ cm.`],
      [R`A square has area $32$ cm². Find the length of its diagonal.`, R`The diagonal is $8$ cm.`, R`The square of the diagonal is $a^2+a^2=2\cdot 32=64$, so the diagonal is $8$ cm.`],
      [R`Hung says: "A rhombus with perpendicular diagonals is a square." Which remark is correct?`, R`Wrong, because every rhombus has perpendicular diagonals; a right angle is also needed.`, R`A rhombus with diagonals $6$ cm and $8$ cm has perpendicular diagonals that are not equal, so it has no right angle and is not a square.`, [], [R`Wrong, because every rhombus has perpendicular diagonals; a right angle is also needed.`, R`Right, because a rhombus with perpendicular diagonals has four right angles.`, R`Wrong, because a square does not have perpendicular diagonals.`]],
    ],
  },
  "dd-gg": {
    s: R`If two angles of one triangle are equal to two angles of another triangle, the two triangles are similar (the angle-angle case, or A.A.). Then the corresponding sides are proportional, and the similarity ratio equals the ratio of two corresponding sides. For two right triangles, one equal acute angle is enough.`,
    w: R`If two angles are equal, the third angles are equal too, because the angles of a triangle add up to $180^\circ$. With all three angles equal, the triangles have the same shape and differ only in size, so corresponding sides are proportional.`,
    p: R`Writing the vertices in the wrong order and so setting up the wrong ratio. Corresponding vertices are those with equal angles, and corresponding sides are those opposite equal angles.`,
    ex: [
      [R`Triangle $ABC$ has $\widehat{A}=50^\circ$ and $\widehat{B}=60^\circ$. Triangle $DEF$ has $\widehat{D}=50^\circ$ and $\widehat{E}=60^\circ$. Given $AB=6$, $DE=9$ and $BC=8$, find $EF$.`, [
        [R`The triangles have two pairs of equal angles, so $\triangle ABC\sim\triangle DEF$ by the A.A. case.`, R`By the A.A. case, two equal angles are enough to conclude that the triangles are similar.`],
        [R`Corresponding sides are proportional: $\frac{EF}{BC}=\frac{DE}{AB}=\frac{9}{6}=\frac{3}{2}$, so $EF=8\cdot\frac{3}{2}=12$.`, R`The two sides $EF$ and $BC$ lie opposite the equal angles $D$ and $A$, so they correspond.`],
      ], R`The length $EF$ is $12$.`],
      [R`Triangle $ABC$ has a right angle at $A$, with $AB=6$ cm, $BC=10$ cm and altitude $AH$. Find $BH$.`, [
        [R`Triangles $HBA$ and $ABC$ have $\widehat{BHA}=\widehat{BAC}=90^\circ$ and share angle $B$, so $\triangle HBA\sim\triangle ABC$ by the A.A. case.`, R`Two right triangles that share an acute angle are similar.`],
        [R`From $\frac{BH}{BA}=\frac{BA}{BC}$ we get $BH=\frac{BA^2}{BC}=\frac{36}{10}=3.6$ cm.`, R`The side $BH$ of the small triangle corresponds to the side $BA$ of the large triangle.`],
      ], R`The length $BH$ is $3.6$ cm.`],
    ],
    dr: [
      [R`Triangle $ABC$ has $\widehat{A}=40^\circ$ and $\widehat{B}=75^\circ$. Triangle $DEF$ has $\widehat{D}=40^\circ$ and $\widehat{F}=65^\circ$. Find $\widehat{C}$ and say whether the triangles are similar.`, R`The angle $\widehat{C}$ equals $65^\circ$, so the triangles are similar by the A.A. case.`, R`We have $\widehat{C}=180^\circ-40^\circ-75^\circ=65^\circ=\widehat{F}$ and $\widehat{A}=\widehat{D}$, so there are two pairs of equal angles.`],
      [R`Given $\triangle ABC\sim\triangle DEF$ with $AB=4$, $DE=10$ and $BC=6$, find $EF$.`, R`The length $EF$ is $15$.`, R`The similarity ratio is $\frac{DE}{AB}=\frac{10}{4}$, so $EF=6\cdot\frac{10}{4}=15$.`],
      [R`In the trapezoid $ABCD$ ($AB\parallel CD$) the diagonals meet at $O$ with $OA=3$, $OC=6$ and $AB=4$. Find $CD$.`, R`The length $CD$ is $8$.`, R`Triangles $OAB$ and $OCD$ have equal alternate angles and equal vertical angles, so they are similar by A.A., and $CD=AB\cdot\frac{OC}{OA}=8$.`],
      [R`Triangle $ABC$ has $\widehat{A}=50^\circ$ and $\widehat{B}=60^\circ$. Triangle $DEF$ has $\widehat{D}=50^\circ$ and $\widehat{F}=60^\circ$. Mai writes $\triangle ABC\sim\triangle DEF$. Where is the mistake?`, R`It must be $\triangle ABC\sim\triangle DFE$, because angle $B$ equals angle $F$, so $\frac{AB}{DF}=\frac{BC}{FE}$.`, R`The third angle of both triangles is $180^\circ-50^\circ-60^\circ=70^\circ$. Corresponding vertices must have equal angles, so $A\to D$, $B\to F$ and $C\to E$.`, [], [R`It must be $\triangle ABC\sim\triangle DFE$, because angle $B$ equals angle $F$, so $\frac{AB}{DF}=\frac{BC}{FE}$.`, R`The triangles are not similar, because only one pair of angles is equal.`, R`There is no mistake, because the order of the vertices does not matter.`]],
    ],
  },
  "dd-cgc": {
    s: R`If two sides of one triangle are proportional to two sides of another triangle, and the angles between those pairs of sides are equal, then the triangles are similar (the side-angle-side case, or S.A.S.). We must check the angle lying between the two sides, not just any angle.`,
    w: R`Two sides next to an angle, together with that angle, completely determine the shape of a triangle. If the two sides are proportional and the included angle is equal, the third side is proportional with the same ratio, so the triangles are similar.`,
    p: R`Using an angle that is not between the two given sides. With two proportional sides and an equal angle that is not included, we cannot conclude that the triangles are similar.`,
    ex: [
      [R`Triangle $ABC$ has $AB=4$, $AC=6$, $\widehat{A}=70^\circ$. Triangle $DEF$ has $DE=6$, $DF=9$, $\widehat{D}=70^\circ$. Given $BC=5$, find $EF$.`, [
        [R`We have $\frac{DE}{AB}=\frac{6}{4}=\frac{3}{2}$ and $\frac{DF}{AC}=\frac{9}{6}=\frac{3}{2}$, so the two ratios are equal. Angles $A$ and $D$ lie between those sides and are equal, so $\triangle ABC\sim\triangle DEF$ by the S.A.S. case.`, R`Two proportional sides with equal included angles satisfy the S.A.S. condition.`],
        [R`The similarity ratio is $\frac{3}{2}$, so $EF=\frac{3}{2}\cdot BC=\frac{3}{2}\cdot 5=7.5$.`, R`The side $EF$ is opposite angle $D$, so it corresponds to $BC$, which is opposite angle $A$.`],
      ], R`The length $EF$ is $7.5$.`],
      [R`Triangle $ABC$ has $AB=6$, $AC=9$ and $BC=12$. The point $D$ lies on $AB$ with $AD=4$, and $E$ lies on $AC$ with $AE=6$. Find $DE$.`, [
        [R`We have $\frac{AD}{AB}=\frac{4}{6}=\frac{2}{3}$ and $\frac{AE}{AC}=\frac{6}{9}=\frac{2}{3}$, and the angle $A$ is shared and lies between them, so $\triangle ADE\sim\triangle ABC$ by the S.A.S. case.`, R`Angle $A$ is common, and it lies between the pairs of sides $AD$, $AE$ and $AB$, $AC$.`],
        [R`The similarity ratio is $\frac{2}{3}$, so $DE=\frac{2}{3}\cdot BC=\frac{2}{3}\cdot 12=8$.`, R`The side $DE$ corresponds to the side $BC$.`],
      ], R`The length $DE$ is $8$.`],
    ],
    dr: [
      [R`Given $\triangle ABC\sim\triangle MNP$ by the S.A.S. case with $AB=3$, $MN=9$ and $AC=5$, find $MP$.`, R`The length $MP$ is $15$.`, R`The similarity ratio is $\frac{MN}{AB}=\frac{9}{3}=3$, so $MP=3\cdot 5=15$.`],
      [R`Triangle $ABC$ has $AB=2$, $AC=3$. Triangle $DEF$ has $DE=6$, $DF=9$ and $\widehat{A}=\widehat{D}$. Find the similarity ratio $\frac{DE}{AB}$.`, R`The similarity ratio is $3$.`, R`We have $\frac{6}{2}=3$ and $\frac{9}{3}=3$, two equal ratios with equal included angles, so the triangles are similar.`],
      [R`Triangle $ABC$ has a right angle at $A$ with $AB=3$ and $AC=4$. Triangle $DEF$ has a right angle at $D$ with $DE=6$ and $DF=8$. Find $EF$.`, R`The length $EF$ is $10$.`, R`We have $\frac{6}{3}=\frac{8}{4}=2$ and the right angles are equal, so the triangles are similar by S.A.S. Since $BC=5$, $EF=2\cdot 5=10$.`],
      [R`Triangle $ABC$ has $AB=4$, $BC=6$, $\widehat{A}=50^\circ$. Triangle $DEF$ has $DE=8$, $EF=12$, $\widehat{D}=50^\circ$. Nam concludes that the triangles are similar by the S.A.S. case. Where is the mistake?`, R`Angle $\widehat{A}$ is not between $AB$ and $BC$, so we cannot yet conclude by S.A.S.`, R`The two ratios $\frac{8}{4}=\frac{12}{6}=2$ are equal, but the angle between $AB$ and $BC$ is angle $B$, not angle $A$. The included angles must be equal to use S.A.S.`, [], [R`Angle $\widehat{A}$ is not between $AB$ and $BC$, so we cannot yet conclude by S.A.S.`, R`The ratios $\frac{8}{4}$ and $\frac{12}{6}$ are not equal.`, R`There is no mistake, because any equal angle can be used.`]],
    ],
  },
  "dd-ccc": {
    s: R`If the three sides of one triangle are proportional to the three sides of another triangle, then the triangles are similar (the side-side-side case, or S.S.S.). To check, order the sides of each triangle from smallest to largest and form the ratio of each pair in the same position. All three ratios must be equal.`,
    w: R`Three proportional sides mean that one triangle is an enlargement or reduction of the other with a fixed ratio. Then the shape is kept, so corresponding angles are equal and the triangles are similar.`,
    p: R`Checking only two pairs of sides and stopping, or matching sides that do not correspond. Order the sides of each triangle from smallest to largest first, and check all three pairs.`,
    ex: [
      [R`Triangle $ABC$ has $AB=4$, $BC=6$, $CA=8$. Triangle $DEF$ has $DE=6$, $EF=9$, $FD=12$. Show the triangles are similar, then find the ratio of their perimeters.`, [
        [R`We have $\frac{DE}{AB}=\frac{6}{4}=\frac{3}{2}$, $\frac{EF}{BC}=\frac{9}{6}=\frac{3}{2}$ and $\frac{FD}{CA}=\frac{12}{8}=\frac{3}{2}$, so $\triangle ABC\sim\triangle DEF$ by the S.S.S. case.`, R`All three pairs of corresponding sides have the same ratio $\frac{3}{2}$.`],
        [R`The perimeter of $ABC$ is $4+6+8=18$ and that of $DEF$ is $6+9+12=27$, and the ratio is $\frac{27}{18}=\frac{3}{2}$.`, R`The ratio of the perimeters equals the similarity ratio, because every side is multiplied by the same number.`],
      ], R`The triangles are similar with ratio $\frac{3}{2}$, and the ratio of the perimeters is also $\frac{3}{2}$.`],
      [R`Triangle $ABC$ has sides $3$, $5$, $7$ and triangle $MNP$ has sides $6$, $10$, $15$. Are the triangles similar?`, [
        [R`Order from smallest to largest and form ratios: $\frac{6}{3}=2$ and $\frac{10}{5}=2$.`, R`The first two pairs of sides are proportional with the same ratio $2$.`],
        [R`The largest pair gives $\frac{15}{7}\neq 2$, so the three ratios are not equal.`, R`All three ratios must be equal before we can conclude similarity by S.S.S.`],
      ], R`The triangles are not similar.`],
    ],
    dr: [
      [R`Given $\triangle ABC\sim\triangle DEF$ by the S.S.S. case with ratio $\frac{AB}{DE}=\frac{1}{2}$ and $DE=10$, $EF=14$, $FD=16$, find the perimeter of triangle $ABC$.`, R`The perimeter of triangle $ABC$ is $20$.`, R`Each side of $ABC$ is half the corresponding side, so its perimeter is half of $10+14+16=40$.`],
      [R`Two triangles have sides $5$, $6$, $7$ and $10$, $12$, $14$. Find the similarity ratio of the second triangle to the first.`, R`The similarity ratio is $2$.`, R`The three ratios $\frac{10}{5}$, $\frac{12}{6}$ and $\frac{14}{7}$ are all $2$, so the triangles are similar with ratio $2$.`],
      [R`A triangle has sides $6$, $8$, $10$ and is similar to a triangle whose smallest side is $3$. Find the other two sides of the second triangle.`, R`The other two sides are $4,\ 5$.`, R`The similarity ratio is $\frac{3}{6}=\frac{1}{2}$, so the other sides are $8\cdot\frac{1}{2}=4$ and $10\cdot\frac{1}{2}=5$.`],
      [R`Ha sees that $\frac{6}{3}=\frac{8}{4}$ and concludes that the triangles with sides $3$, $4$, $5$ and $6$, $8$, $11$ are similar. Where is the mistake?`, R`The largest pair must also be checked: $\frac{11}{5}\neq 2$, so the triangles are not similar.`, R`The S.S.S. case needs all three pairs of sides to have the same ratio. Here $\frac{11}{5}$ differs from $2$, so the triangles are not similar.`, [], [R`The largest pair must also be checked: $\frac{11}{5}\neq 2$, so the triangles are not similar.`, R`We must compare the smallest side of one triangle with the largest side of the other.`, R`There is no mistake, because two proportional pairs are enough.`]],
    ],
  },
  "dd-ung-dung": {
    s: R`Similar triangles help us find lengths that are hard to measure directly, such as the height of a tree or the distance between two points separated by a pond. We set up two similar triangles, usually using parallel sun rays or a shared angle, write the ratios of corresponding sides, then compute the required length.`,
    w: R`Sun rays are almost parallel, so at the same moment upright objects and their shadows form right triangles with equal acute angles. These triangles are similar, so the heights are proportional to the lengths of the shadows.`,
    p: R`Setting up the proportion with the wrong corresponding sides, for example multiplying height by shadow instead of forming a ratio. Height must be compared with height, and shadow with shadow.`,
    ex: [
      [R`A pole $1.5$ m tall casts a shadow $2$ m long. At the same moment, a tree casts a shadow $12$ m long. Find the height of the tree.`, [
        [R`Sun rays are parallel, so the two right triangles formed by the pole, the tree and their shadows have an equal acute angle, hence they are similar by the A.A. case.`, R`Two right triangles with a pair of equal acute angles are similar.`],
        [R`Let the height of the tree be $h$. Then $\frac{h}{12}=\frac{1.5}{2}$, so $h=12\cdot\frac{1.5}{2}=9$ m.`, R`Height is compared with height and shadow with shadow, because these are corresponding sides.`],
      ], R`The tree is $9$ m tall.`],
      [R`To measure the distance $AB$ between two points on opposite sides of a pond, we choose a point $O$, then take $M$ on $OA$ and $N$ on $OB$ with $OM=10$ m, $OA=40$ m, $ON=15$ m and $OB=60$ m. We measure $MN=18$ m. Find $AB$.`, [
        [R`We have $\frac{OM}{OA}=\frac{10}{40}=\frac{1}{4}$ and $\frac{ON}{OB}=\frac{15}{60}=\frac{1}{4}$, and the angle $O$ is shared, so $\triangle OMN\sim\triangle OAB$ by the S.A.S. case.`, R`Two proportional pairs of sides with the shared included angle $O$ satisfy S.A.S.`],
        [R`The similarity ratio is $\frac{1}{4}$, so $AB=4\cdot MN=4\cdot 18=72$ m.`, R`The side $AB$ corresponds to $MN$ and is $4$ times as long.`],
      ], R`The distance $AB$ is $72$ m.`],
    ],
    dr: [
      [R`A post $3$ m tall casts a shadow $2$ m long. At the same moment, a tree casts a shadow $10$ m long. Find the height of the tree.`, R`The tree is $15$ m tall.`, R`The ratio of height to shadow is $\frac{3}{2}$, so the tree is $10\cdot\frac{3}{2}=15$ m tall.`],
      [R`A pole $2$ m tall casts a shadow $1.6$ m long. At the same moment, a tower casts a shadow $40$ m long. Find the height of the tower.`, R`The tower is $50$ m tall.`, R`The proportion $\frac{h}{40}=\frac{2}{1.6}$ gives $h=\frac{2\cdot 40}{1.6}=50$ m.`],
      [R`In triangle $ABC$, $M$ lies on $AB$ and $N$ lies on $AC$ with $\widehat{AMN}=\widehat{ACB}$. Given $AM=4$, $AB=10$ and $AC=8$, find $AN$.`, R`The length $AN$ is $5$.`, R`Triangles $AMN$ and $ACB$ share angle $A$ and have $\widehat{AMN}=\widehat{ACB}$, so they are similar by A.A. Hence $\frac{AM}{AC}=\frac{AN}{AB}$, that is, $AN=\frac{4\cdot 10}{8}=5$.`],
      [R`Lan measures a pole $1$ m tall with a shadow $0.8$ m long, and a tree with a shadow $6$ m long. Lan computes the height of the tree as $6\cdot 0.8=4.8$ m. Where is the mistake?`, R`The proportion must be $\frac{h}{6}=\frac{1}{0.8}$, so the tree is $7.5$ m tall.`, R`The height of the tree compared with the height of the pole equals the shadow of the tree compared with the shadow of the pole. So $h=\frac{6}{0.8}=7.5$ m, taller than the pole because its shadow is longer.`, [], [R`The proportion must be $\frac{h}{6}=\frac{1}{0.8}$, so the tree is $7.5$ m tall.`, R`The proportion must be $\frac{h}{1}=\frac{0.8}{6}$, so the tree is $\frac{2}{15}$ m tall.`, R`There is no mistake, because height equals shadow times shadow.`]],
    ],
  },
  "thu-thap-phan-loai": {
    s: R`Data are pieces of collected information. Qualitative data are not numbers, such as colours or favourite subjects; quantitative data are numbers, such as heights or test scores. To draw a conclusion about a whole large group from a small sample, the sample must be large enough and represent the whole group.`,
    w: R`A conclusion about a large group is reliable only when the sample is large enough and every part of the group has a chance to be chosen. Classifying data helps us choose the right calculation and the right way to display it.`,
    p: R`Surveying only a group of friends or people with the same interest and then concluding for everyone. People also mistake labels such as shirt numbers or exam numbers for real numerical data: adding them together means nothing.`,
    ex: [
      [R`Lan records four kinds of data: (1) shirt colour; (2) height; (3) test score; (4) favourite subject. How many kinds are quantitative data?`, [
        [R`Shirt colour and favourite subject are names, not numbers to compute with, so they are qualitative data.`, R`Qualitative data describe a feature or a type and are not measured by numbers.`],
        [R`Height and test score are measurements or scores that can be compared and averaged, so they are quantitative data. There are $2$ kinds.`, R`Quantitative data are numbers, so calculations can be done with them.`],
      ], R`There are $2$ kinds of quantitative data.`],
      [R`A survey of $40$ students about how they get to school found: $8$ walk, $14$ cycle, $12$ take the bus, and the rest are driven by parents. Find the number driven by parents and the percentage who cycle.`, [
        [R`The number driven by parents is $40-(8+14+12)=6$.`, R`Subtract the three known groups from the total number of students.`],
        [R`The percentage who cycle is $\frac{14}{40}=0.35$, that is, $35\%$.`, R`The percentage is the size of the group divided by the total, times $100\%$.`],
      ], R`There are $6$ students driven by parents, and $35\%$ of the students cycle.`],
    ],
    dr: [
      [R`A survey of $30$ students about pets found $12$ have a dog, $10$ have a cat, and the rest have another kind of pet. How many students have another kind of pet?`, R`There are $8$ students with another kind of pet.`, R`The number is the total minus the two known groups: $30-12-10=8$.`],
      [R`The numbers of books borrowed from Monday to Friday are $12,\ 9,\ 15,\ 8,\ 16$. Find the total number borrowed in the week.`, R`The total number borrowed is $60$.`, R`Add the five values: $12+9+15+8+16=60$.`],
      [R`Grade $8$ has $250$ students. In a random sample of $50$ students, $18$ like football. Estimate how many students in the whole grade like football.`, R`About $90$ students like football.`, R`The proportion in the sample is $\frac{18}{50}$, so we estimate $250\cdot\frac{18}{50}=90$ students in the whole grade.`],
      [R`A school has $500$ students. To find the most popular dish in the canteen, Hoa asks only $10$ students in the cooking club. What is wrong with this method?`, R`The sample is not representative, because it is a group with the same interest and is too small.`, R`The sample of $10$ students is only $2\%$ of the school and all of them like cooking, so the result may differ from the whole school.`, [], [R`The sample is not representative, because it is a group with the same interest and is too small.`, R`The sample is too large to compute.`, R`There is nothing wrong, because any number of students is enough.`]],
    ],
  },
  "bieu-do-cot-kep": {
    s: R`A double bar chart uses two bars side by side, each in its own colour, to compare two groups of data on the same criterion. Each pair of bars belongs to one category, and the height of a bar gives its value. We should read the legend, the axis titles and the unit before computing totals, differences or percentages.`,
    w: R`Two bars side by side are measured on the same axis, so they can be compared directly by height. Each value is read from the top of a bar on the vertical axis, so totals, differences and percentages are all computed from these numbers.`,
    p: R`Comparing only one bar and concluding for the whole group, or misreading a value by ignoring the unit and the scale of the axis.`,
    ex: [
      [R`A double bar chart shows the books borrowed in four months: class $8A$ borrowed $20,\ 25,\ 30,\ 35$ and class $8B$ borrowed $15,\ 32,\ 24,\ 41$. Which class borrowed more, and by how many books?`, [
        [R`The total for class $8A$ is $20+25+30+35=110$ books.`, R`Read the height of each bar of class $8A$ and add them.`],
        [R`The total for class $8B$ is $15+32+24+41=112$ books, which is $112-110=2$ books more than class $8A$.`, R`Do the same with the bars of class $8B$, then compare the two totals.`],
      ], R`Class $8B$ borrowed $2$ books more than class $8A$.`],
      [R`With the data above, in which month do the two classes differ the most, and by how many books?`, [
        [R`The differences in the four months are $|20-15|=5$, $|25-32|=7$, $|30-24|=6$ and $|35-41|=6$.`, R`The difference between the two bars of the same month is the larger value minus the smaller value.`],
        [R`The largest is $7$, in the second month, when class $8B$ borrowed more than class $8A$.`, R`Compare the four differences to find the largest.`],
      ], R`The second month has the largest difference, which is $7$ books.`],
    ],
    dr: [
      [R`A double bar chart shows boys and girls in a club: class $8A$ has $12$ boys and $18$ girls; class $8B$ has $15$ boys and $15$ girls; class $8C$ has $18$ boys and $12$ girls. Find the total number of girls in the three classes.`, R`The total number of girls is $45$.`, R`Add the three bars for girls: $18+15+12=45$.`],
      [R`With the data above, how many more boys than girls does class $8C$ have?`, R`There are $6$ more boys.`, R`The boys' bar of class $8C$ is $18$ high and the girls' bar is $12$ high, and the difference is $18-12=6$.`],
      [R`With the data above, find the percentage of girls in class $8A$.`, R`The percentage of girls is $60\%$.`, R`Class $8A$ has $12+18=30$ students, of whom $18$ are girls, so the percentage is $\frac{18}{30}=60\%$.`],
      [R`With the data above, Lan compares classes $8A$ and $8C$ using only the girls' bars and concludes that $8A$ is larger because $18>12$. Where is the mistake?`, R`We must add the boys' and girls' bars of each class: $12+18=18+12=30$, so the two classes have the same number of students.`, R`Each class has two bars, so the number of students is the sum of both bars. Both classes have $30$ students and differ only in how boys and girls are split.`, [], [R`We must add the boys' and girls' bars of each class: $12+18=18+12=30$, so the two classes have the same number of students.`, R`We must compare the boys' bars: $12<18$, so class $8C$ is larger.`, R`There is no mistake, because the higher girls' bar means the larger class.`]],
    ],
  },
  "bieu-do-doan-thang": {
    s: R`A line graph shows how a quantity changes over time: the points for each moment are joined by line segments. A segment going up means the quantity increases, going down means it decreases, and a horizontal one means no change. The difference of two consecutive values is the increase or decrease, and comparing it with the earlier value gives the percentage change.`,
    w: R`Each point gives the value at a moment, and the segment joining two consecutive points shows the trend between them. The difference of two consecutive values is the increase or decrease, and the steeper the segment, the faster the change.`,
    p: R`Computing the percentage change relative to the later value instead of the earlier one. For example, from $50$ to $60$ is an increase of $\frac{10}{50}=20\%$, not $\frac{10}{60}$.`,
    ex: [
      [R`A shop's revenue (million dong) in five consecutive months is $40,\ 55,\ 50,\ 50,\ 70$. Which month had the largest increase over the month before, and how large was it?`, [
        [R`The differences between consecutive months are $55-40=15$, $50-55=-5$, $50-50=0$ and $70-50=20$.`, R`The change each month is the later value minus the earlier value, and a negative number means a decrease.`],
        [R`The largest number is $20$, in the fifth month.`, R`The month with the largest increase is the one with the largest positive difference.`],
      ], R`The fifth month had the largest increase, which was $20$ million dong.`],
      [R`With the data above, by what percentage did the revenue of the fifth month increase compared with the first month?`, [
        [R`The revenue increased by $70-40=30$ million dong compared with the first month.`, R`The increase is the difference between the final and the initial value.`],
        [R`The percentage increase is $\frac{30}{40}=0.75$, that is, $75\%$.`, R`A percentage change is always divided by the initial value, here the first month.`],
      ], R`The revenue increased by $75\%$.`],
    ],
    dr: [
      [R`The temperatures at $6$, $9$, $12$ and $15$ o'clock are $22^\circ$C, $26^\circ$C, $31^\circ$C and $29^\circ$C. By how many degrees did the temperature rise from $6$ to $12$ o'clock?`, R`The temperature rose by $9^\circ$C.`, R`The temperature at $12$ o'clock minus the temperature at $6$ o'clock is $31-22=9$.`],
      [R`A baby weighs $4.2$ kg, $5.1$ kg and $6.0$ kg at $1$, $2$ and $3$ months old. By how many kilograms did the baby gain from the first month to the third month?`, R`The baby gained $1.8$ kg.`, R`The difference of the two weights is $6.0-4.2=1.8$ kg.`],
      [R`The numbers of customers of a cafe from Monday to Wednesday are $80$, $100$ and $60$. By what percentage did the number of customers fall from Tuesday to Wednesday?`, R`The number of customers fell by $40\%$.`, R`The fall is $100-60=40$, compared with the earlier value $100$, which is $\frac{40}{100}=40\%$.`],
      [R`A line graph shows the number of students who visit the library from Monday to Thursday: $20,\ 30,\ 30,\ 24$. Consider these statements:`, R`Statement a is true, b is false, c is true, d is false.`, R`From Tuesday to Wednesday the number does not change, so the segment is horizontal and statement b is false. The largest value is $30$, not $24$, so statement d is false.`, [], [R`From Monday to Tuesday, the number of students increases by $10$.`, R`From Tuesday to Wednesday, the segment goes up.`, R`From Wednesday to Thursday, the number of students falls by $20\%$.`, R`The largest number of students visiting the library is $24$.`]],
    ],
  },
  "bieu-do-hinh-quat": {
    s: R`A pie chart shows the percentage of each part of a total, and the whole circle is $100\%$. The central angle of each sector is proportional to its percentage: the full turn of $360^\circ$ stands for $100\%$, so $1\%$ stands for $3.6^\circ$. This chart shows proportions, not changes over time.`,
    w: R`The whole circle stands for all the data, so the percentages add up to $100\%$ and the central angles add up to $360^\circ$. The angle of each sector is directly proportional to its percentage.`,
    p: R`Reading a sector as a count instead of a proportion, then comparing two charts with different totals. People also forget that $1\%$ stands for $3.6^\circ$, not $1^\circ$.`,
    ex: [
      [R`A survey of $200$ students about their favourite sport gave: football $40\%$, badminton $30\%$, swimming $20\%$, other $10\%$. How many students chose swimming, and what is the central angle of the swimming sector?`, [
        [R`The number who chose swimming is $20\%$ of $200$, that is, $\frac{20}{100}\cdot 200=40$ students.`, R`The count of a part equals its percentage times the total.`],
        [R`The central angle is $20\%$ of $360^\circ$, that is, $\frac{20}{100}\cdot 360^\circ=72^\circ$.`, R`The central angle of a sector equals its percentage times $360^\circ$.`],
      ], R`There are $40$ students who chose swimming, and the central angle is $72^\circ$.`],
      [R`On a pie chart of $120$ students, the sector "bus" has a central angle of $90^\circ$. Find the percentage and the number of students who take the bus.`, [
        [R`The proportion is $\frac{90}{360}=\frac{1}{4}$, that is, $25\%$.`, R`The percentage of a sector equals its central angle divided by $360^\circ$.`],
        [R`The number of students who take the bus is $\frac{1}{4}\cdot 120=30$.`, R`Multiply the proportion by the total number of students.`],
      ], R`The share is $25\%$, that is, $30$ students take the bus.`],
    ],
    dr: [
      [R`A sector takes up $50\%$ of a pie chart. Find the central angle of that sector.`, R`The central angle is $180^\circ$.`, R`The central angle is $50\%$ of $360^\circ$, that is, $180^\circ$.`],
      [R`A sector has a central angle of $54^\circ$. What percentage of the chart does it take up?`, R`The sector takes up $15\%$.`, R`The proportion is $\frac{54}{360}=0.15$, that is, $15\%$.`],
      [R`A class has $40$ students. The sector "walk" has a central angle of $81^\circ$. How many students walk?`, R`There are $9$ students who walk.`, R`The proportion is $\frac{81}{360}=\frac{9}{40}$, so the number of students who walk is $\frac{9}{40}\cdot 40=9$.`],
      [R`Ha draws a pie chart with three parts $45\%$, $35\%$ and $30\%$ of the same total. Where is the mistake?`, R`The parts add up to $110\%$, which is more than the $100\%$ of the whole circle.`, R`The parts of a circle must add up to $100\%$. Here $45+35+30=110$, so the data or the calculation is wrong.`, [], [R`The parts add up to $110\%$, which is more than the $100\%$ of the whole circle.`, R`Every part must be equal, so each part is $33.3\%$.`, R`There is no mistake, because every part is less than $50\%$.`]],
    ],
  },
  "chon-bieu-do": {
    s: R`Each kind of chart suits a purpose. A bar chart compares separate values, a double bar chart compares two groups on the same criterion, a line graph shows change over time, and a pie chart shows the proportions of parts in a total. Before drawing, decide what you want to show.`,
    w: R`The height of a bar helps us compare, the direction of a line shows a trend, and the angle of a sector shows a share of a total. With the right chart, the message is clear and less likely to be misunderstood.`,
    p: R`Choosing a chart for its looks instead of its purpose, such as using a pie chart for data over time, or joining separate groups with a line, because the line then means nothing.`,
    ex: [
      [R`Nam wants to present: (a) the numbers of boys and girls in three classes; (b) the temperature at each hour of a day; (c) the shares of spending $50\%$, $30\%$ and $20\%$ in a month. Choose a chart for each.`, [
        [R`Task (a) compares two groups, boys and girls, in each class, so use a double bar chart. Task (b) is a change over time, so use a line graph.`, R`A double bar chart puts two bars side by side to compare, and a line graph shows rises and falls.`],
        [R`Task (c) has three parts that add up to $50+30+20=100$, so they are parts of a total, and we use a pie chart.`, R`A pie chart is suitable only when the percentages add up to exactly $100\%$.`],
      ], R`Choose a double bar chart, a line graph and a pie chart.`],
      [R`The numbers of bikes a shop sold in six consecutive months are $12,\ 15,\ 18,\ 14,\ 20,\ 25$. Which chart should be used, and which month rose the most over the month before?`, [
        [R`The data change over time, so choose a line graph.`, R`The segments show clearly which month goes up and which goes down.`],
        [R`The changes are $3$, $3$, $-4$, $6$ and $5$, and the largest is $6$ in the fifth month.`, R`The change each month is the difference of two consecutive months, so choose the largest positive difference.`],
      ], R`Use a line graph. The fifth month rose the most, by $6$ bikes.`],
    ],
    dr: [
      [R`The mean temperatures of three consecutive months are $24^\circ$C, $26^\circ$C and $30^\circ$C. To see how the temperature changes, which chart should be used?`, R`A line graph.`, R`The data change over time, so use a line graph, and its segments show the temperature rising by $2$ and then by $4$ degrees.`, [], [R`A line graph.`, R`A pie chart.`, R`A double bar chart.`]],
      [R`A pie chart has two parts of $35\%$ and $25\%$, and the rest is a third part. What percentage is the third part?`, R`The third part is $40\%$.`, R`The whole circle is $100\%$, so the rest is $100-35-25=40$.`],
      [R`A pie chart has three parts, and two of them have central angles $150^\circ$ and $120^\circ$. What percentage is the third part?`, R`The third part is $25\%$.`, R`The angle of the third part is $360^\circ-150^\circ-120^\circ=90^\circ$, that is, $\frac{90}{360}=25\%$.`],
      [R`Consider these statements about choosing charts:`, R`Statement a is false, b is true, c is true, d is false.`, R`Revenue over $12$ months changes over time, so it needs a line graph, and statement a is false. Proportions of parts in a total use a pie chart, so statement d is false.`, [], [R`Use a pie chart to show the revenue of a shop over $12$ months.`, R`Use a double bar chart to compare the numbers of boys and girls in three classes.`, R`Use a line graph to show the height of a tree over the years.`, R`Use a line graph to show the percentages of the parts of a total.`]],
    ],
  },
};
