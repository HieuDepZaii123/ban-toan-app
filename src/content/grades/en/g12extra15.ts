/** Bản tiếng Anh của lớp 12, ba bài vận dụng cao và thực tế (lop12extra15.ts). */
import type { LessonEn } from "./types.ts";

const R = String.raw;

export const g12Extra15En: Record<string, LessonEn> = {
  "vdc-gtln-tham-so": {
    s: R`To find the greatest and least values of $f(x)$ on the interval $[a;\ b]$, we compute $f$ at the two endpoints and at the roots of $f'(x)=0$ that lie in the interval, and compare. When $f$ contains a parameter $m$, we decide which value is the greatest and which is the least and then set a condition on $m$. If $f'$ does not change sign on the interval, the greatest and least values lie at the two endpoints.`,
    w: R`A parameter that is only added to the function shifts the whole graph up or down, so it does not change which point is the highest or the lowest, and the condition on the parameter becomes a simple linear equation.`,
    p: R`Including critical points that lie outside the interval, or forgetting the endpoints when comparing the values.`,
    ex: [
      [R`Let $f(x)=x^3-3x^2+m$. Find $m$ so that the sum of the greatest and the least values of $f$ on the interval $[-1;\ 2]$ equals $6$.`, [
        [R`We have $f'(x)=3x^2-6x=0$ for $x=0$ or $x=2$, both in the interval.`, R`Consider only the roots of the derivative that lie in the interval under study.`],
        [R`The values are $f(-1)=m-4$, $f(0)=m$ and $f(2)=m-4$, so the greatest value is $m$ and the least is $m-4$.`, R`The parameter $m$ only shifts the graph up or down so it does not change the order of the comparison.`],
        [R`The sum is $m+(m-4)=2m-4=6$, so $m=5$.`, R`Solve the linear equation in $m$.`],
      ], R`We obtain $m=5$.`],
      [R`Let $f(x)=\frac{x+m}{x-1}$ with $m>-1$. Find $m$ so that the least value of $f$ on the interval $[2;\ 3]$ equals $3$.`, [
        [R`We have $f'(x)=\frac{-1-m}{(x-1)^2}<0$ when $m>-1$, so $f$ is decreasing on the interval.`, R`The derivative of a linear fractional function has the constant numerator $-1-m$.`],
        [R`The least value is attained at $x=3$: $f(3)=\frac{3+m}{2}=3$, so $m=3$.`, R`A decreasing function is least at the right endpoint, and $m=3$ satisfies $m>-1$.`],
      ], R`We obtain $m=3$.`],
    ],
    dr: [
      [R`Let $f(x)=x^3-3x+m$. The greatest value of $f$ on the interval $[0;\ 2]$ equals $5$. Find $m$.`, R`We obtain $m=3$.`, R`We have $f(0)=m$, $f(1)=m-2$ and $f(2)=m+2$, so the greatest value is $m+2=5$, that is $m=3$.`],
      [R`Let $f(x)=x^2-2x+m$. The least value of $f$ on the interval $[0;\ 3]$ equals $2$. Find $m$.`, R`We obtain $m=3$.`, R`The vertex $x=1$ lies in the interval so the least value is $f(1)=m-1=2$, which gives $m=3$.`],
      [R`For $f(x)=x^3-3x^2+m$ on the interval $[-1;\ 2]$, decide whether each statement is true or false.`, R`Statements b and c are true, statements a and d are false.`, R`The greatest value is $m$ and the least is $m-4$, their difference $4$ does not depend on $m$, and $f'$ changes sign at $x=0$ so the greatest value is not at an endpoint.`, [], [R`The greatest value of $f$ is attained at the endpoint $x=-1$.`, R`The least value of $f$ equals $m-4$.`, R`The difference between the greatest and the least values equals $4$ for every $m$.`, R`The difference between the greatest and the least values depends on $m$.`]],
      [R`Let $f(x)=x^3-3x^2+m$. The least value of $f$ on the interval $[0;\ 3]$ equals $1$. Find $m$.`, R`We obtain $m=5$.`, R`We have $f(0)=m$, $f(2)=m-4$ and $f(3)=m$, so the least value is $m-4=1$ and $m=5$.`],
      [R`A solution looks for $m$ so that the minimum of $f(x)=x^2-2x+m$ on $[0;\ 3]$ equals $2$: "The minimum is at the endpoint $x=0$, so $f(0)=m=2$". What is the correct result?`, R`Correct answer: $m=3$, because the vertex $x=1$ inside the interval must be used.`, R`The quadratic has its vertex $x=1$ inside $[0;\ 3]$ and $f(1)=m-1$ is less than $f(0)=m$ and $f(3)=m+3$. Hence $m-1=2$, so $m=3$.`, [], ["$m=3$, because the vertex $x=1$ inside the interval must be used.", "$m=2$, because the minimum is always at the endpoint $x=0$ of the interval.", "$m=-1$, because the minimum is at the endpoint $x=3$ of the interval."]],
    ],
  },
  "vdc-tp-tham-so": {
    s: R`When the limits or the integrand contain a parameter, we compute the integral in terms of the parameter and then solve an equation. A line $x=k$ bisects the area under a graph on $[a;\ b]$ when $\int_a^kf(x)\,dx=\frac12\int_a^bf(x)\,dx$. After finding $k$, we must check that $k$ lies in $[a;\ b]$.`,
    w: R`An integral with a parameter is a function of that parameter, so the condition becomes an ordinary equation; the area condition is just the statement that the left part is half of the total.`,
    p: R`Forgetting to check that the solution lies in the interval, or halving the integrand instead of halving the integral.`,
    ex: [
      [R`Find $k$ so that the line $x=k$ cuts the region bounded by $y=x^2$, the horizontal axis and $x=2$ into two parts of equal area.`, [
        [R`The area of the whole region is $\int_0^2x^2\,dx=\frac83$, so each part has area $\frac43$.`, R`Compute the integral with the antiderivative $\frac{x^3}{3}$.`],
        [R`We need $\int_0^kx^2\,dx=\frac{k^3}{3}=\frac43$, so $k^3=4$.`, R`Set the area of the left part equal to half of the area of the whole region.`],
        [R`Hence $k=\sqrt[3]{4}$, and $k\approx1.59$ lies in the interval $[0;\ 2]$.`, R`Check that the solution belongs to the interval under study.`],
      ], R`We obtain $k=\sqrt[3]{4}$.`],
      [R`Find $m$ so that $\int_0^1(x^2+mx)\,dx=1$.`, [
        [R`We have $\int_0^1(x^2+mx)\,dx=\frac13+\frac m2$.`, R`An antiderivative of $x^2+mx$ is $\frac{x^3}{3}+\frac{mx^2}{2}$.`],
        [R`Setting $\frac13+\frac m2=1$ gives $\frac m2=\frac23$, so $m=\frac43$.`, R`Solve the linear equation in $m$.`],
      ], R`We obtain $m=\frac43$.`],
    ],
    dr: [
      [R`Find $a>0$ such that $\int_0^ax\,dx=8$.`, R`We obtain $a=4$.`, R`We have $\int_0^ax\,dx=\frac{a^2}{2}=8$ so $a^2=16$ and $a=4$ because $a>0$.`],
      [R`Find $m$ such that $\int_0^2(3x^2+m)\,dx=14$.`, R`We obtain $m=3$.`, R`We have $\int_0^2(3x^2+m)\,dx=8+2m=14$ so $m=3$.`],
      [R`Consider integrals over the interval $[0;\ 1]$. Decide whether each statement is true or false.`, R`Statements b and d are true, statements a and c are false.`, R`We have $\int_0^1 2x\,dx=1$, $\int_0^1(2x+1)\,dx=2$, $\int_0^1(x^2+1)\,dx=\frac43$ and not $1$, and $\int_0^1x^2\,dx=\frac13$.`, [], [R`The integral $\int_0^1 2x\,dx$ equals $2$.`, R`The integral $\int_0^1(2x+1)\,dx$ equals $2$.`, R`The integral $\int_0^1(x^2+1)\,dx$ equals $1$.`, R`The integral $\int_0^1x^2\,dx$ equals $\frac13$.`]],
      [R`Find $k>0$ such that $\int_0^k2x\,dx=9$.`, R`We obtain $k=3$.`, R`We have $\int_0^k2x\,dx=k^2=9$ so $k=3$ because $k>0$.`],
      [R`The line $x=k$ splits the region under $y=x^2$ on $[0;\ 2]$ into two parts of equal area. A solution writes: "$\int_0^kx^2\,dx=\frac{k^3}{3}=\frac{4}{3}$ so $k=\frac43$". What is the correct result?`, R`Correct answer: $k=\sqrt[3]{4}$, because $k^3=4$.`, R`The whole region has area $\int_0^2x^2\,dx=\frac83$, so each part is $\frac43$. From $\frac{k^3}{3}=\frac43$ we get $k^3=4$ and $k=\sqrt[3]{4}$, not $\frac43$.`, [], ["$k=\\sqrt[3]{4}$, because $k^3=4$.", "$k=\\frac43$, exactly as the solution states.", "$k=1$, because $k$ is the midpoint of $[0;\\ 2]$."]],
    ],
  },
  "ung-dung-xs-12": {
    s: R`When an event has several possible causes, we use the law of total probability $P(A)=\sum P(B_i)P(A\mid B_i)$ and then Bayes' formula $P(B_i\mid A)=\frac{P(B_i)P(A\mid B_i)}{P(A)}$ to find the probability of a cause given the outcome. In medical testing, the sensitivity is $P(D\mid B)$ and the false positive rate is $P(D\mid\overline{B})$. The probability of a cause after the outcome is known is often very different from its starting probability.`,
    w: R`The probability of a cause given a result depends on how common the cause is at the start, so a rare condition remains unlikely even after a positive test; the formula simply weighs each cause by how often it happens and how likely it is to give the result.`,
    p: R`Confusing $P(A\mid B)$ with $P(B\mid A)$, or forgetting to weigh each cause by its starting probability.`,
    ex: [
      [R`A disease affects $\frac{1}{100}$ of a population. A test is positive for an ill person with probability $\frac{19}{20}$ and for a healthy person with probability $\frac1{10}$. A person tests positive. What is the probability that the person is really ill?`, [
        [R`The probability of a positive result is $P(D)=\frac1{100}\cdot\frac{19}{20}+\frac{99}{100}\cdot\frac1{10}=\frac{19}{2000}+\frac{198}{2000}=\frac{217}{2000}$.`, R`Use the law of total probability over the ill and the healthy groups.`],
        [R`By Bayes, $P(B\mid D)=\frac{19}{217}\approx8.8\%$.`, R`Divide the positive results of ill people by the total probability of a positive result.`],
      ], R`The probability that the person is ill is $\frac{19}{217}$, about $8.8\%$.`],
      [R`Machine $A$ makes $60\%$ of the products with a defect rate of $2\%$ and machine $B$ makes $40\%$ with a defect rate of $5\%$. A product is chosen at random. Find the probability that it is defective and the probability that a defective product was made by machine $A$.`, [
        [R`The probability of a defect is $0.6\cdot0.02+0.4\cdot0.05=0.012+0.02=0.032=\frac{4}{125}$.`, R`Add the probability of a defect contributed by each machine.`],
        [R`By Bayes, $P(A\mid F)=\frac{0.012}{0.032}=\frac38$.`, R`Divide the defects made by machine $A$ by the total probability of a defect.`],
      ], R`The probability of a defect is $\frac{4}{125}$ and the probability that a defective product comes from machine $A$ is $\frac38$.`],
    ],
    dr: [
      [R`A disease affects $\frac1{10}$ of a population. A test is positive for an ill person with probability $\frac45$ and for a healthy person with probability $\frac15$. A person tests positive. Find the probability that the person is ill.`, R`The probability equals $\frac{4}{13}$.`, R`We have $P(D)=\frac1{10}\cdot\frac45+\frac9{10}\cdot\frac15=\frac{26}{100}$ and $P(B\mid D)=\frac{8}{26}=\frac4{13}$.`],
      [R`Machines $A$ and $B$ each make half of the products, with defect rates $\frac1{10}$ and $\frac3{10}$ respectively. Find the probability that a product chosen at random is defective.`, R`The probability equals $\frac15$.`, R`We have $\frac12\cdot\frac1{10}+\frac12\cdot\frac3{10}=\frac{1}{20}+\frac{3}{20}=\frac15$.`],
      [R`For the two machines of the second example, decide whether each statement is true or false.`, R`Statements b and c are true, statements a and d are false.`, R`The probability of a defect is $0.032$ and not $0.05$, and $P(B\mid F)=\frac{0.02}{0.032}=\frac58$ while $P(A\mid F)=\frac38$ and not $\frac35$.`, [], [R`The probability that a defective product was made by machine $A$ is $\frac35$.`, R`The probability of a defect equals $\frac{4}{125}$.`, R`The probability that a defective product was made by machine $B$ is $\frac58$.`, R`The probability of a defect equals $0.05$.`]],
      [R`A disease affects $\frac1{50}$ of a population. A test is positive for an ill person with probability $\frac9{10}$ and for a healthy person with probability $\frac1{20}$. A person tests positive. Find the probability that the person is ill.`, R`The probability equals $\frac{18}{67}$.`, R`We have $P(D)=\frac1{50}\cdot\frac9{10}+\frac{49}{50}\cdot\frac1{20}=\frac{67}{1000}$ and $P(B\mid D)=\frac{18}{67}$.`],
      [R`A disease has prevalence $\frac{1}{100}$. Let $B$ be the event of having the disease. A test is positive for $99\%$ of the people with the disease and for $1\%$ of the people without it. A solution writes: "The test is $99\%$ accurate so a positive person has a $99\%$ chance of being ill". Which comment is correct?`, R`Wrong, because Bayes must be used: there is only a $\frac12$ chance of being ill.`, R`We must use Bayes' formula with the prevalence: $P(B\mid+)=\frac{0.01\cdot0.99}{0.01\cdot0.99+0.99\cdot0.01}=\frac12$. Because the disease is rare, false positives are as many as true positives.`, [], ["Wrong, because the probability is $1\\%$, the same as the prevalence.", "Correct, because the accuracy of the test is exactly the probability of being ill given a positive test.", "Wrong, because Bayes must be used: there is only a $\\frac12$ chance of being ill."]],
    ],
  },
};
