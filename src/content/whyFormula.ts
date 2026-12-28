/**
 * Vì sao công thức đúng: học sinh tự dựng lại công thức từng bước thay vì học thuộc.
 * Mỗi bước có một câu hỏi, một bước đúng kèm lý do, và hai bước sai là lỗi hay gặp, kèm vì sao sai.
 * Chữ song ngữ {vi, en}, công thức giống nhau ở hai bản. Số liệu và đẳng thức qua sympy (scripts/why.test.ts).
 */
const R = String.raw;

export type Bi = { vi: string; en: string };
const b = (vi: string, en: string): Bi => ({ vi, en });

export type WhyChoice = { text: Bi; why: Bi };
export type WhyStep = {
  ask: Bi;
  right: Bi;
  /** Vì sao bước đúng hợp lệ. */
  because: Bi;
  /** Hai bước sai, mỗi bước là một nhầm lẫn thật. */
  wrong: [WhyChoice, WhyChoice];
};
export type WhyLevel = "thcs" | "thpt";
export type WhyFormula = {
  id: string;
  level: WhyLevel;
  name: Bi;
  tex: string;
  /** Mục trong sổ công thức có nút "Vì sao đúng?", dạng "Nhóm|Tên". */
  book: string[];
  /** Một hình ảnh dễ hiểu để bắt đầu. */
  story: Bi;
  steps: WhyStep[];
  /** Thử lại bằng số nhỏ. */
  tryIt: { ask: Bi; answer: number; explain: Bi; /** Biểu thức sympy cho đáp số. */ expr: string };
  /** Ý chính để tự soát lời giải thích của mình. */
  ideas: Bi[];
  /** Quên công thức thì dựng lại thế nào trong nửa phút. */
  rebuild: Bi;
  /** Đẳng thức đúng, sympy phải xác nhận. */
  checks: [string, string][];
  /** Công thức sai hay gặp, sympy phải xác nhận là khác. */
  traps: [string, string][];
};

const step = (ask: Bi, right: Bi, because: Bi, w1: [Bi, Bi], w2: [Bi, Bi]): WhyStep => ({
  ask,
  right,
  because,
  wrong: [{ text: w1[0], why: w1[1] }, { text: w2[0], why: w2[1] }],
});

export const LEVEL_LABEL: Record<WhyLevel, Bi> = {
  thcs: b("THCS", "Lower secondary"),
  thpt: b("THPT", "Upper secondary"),
};

export const WHY_FORMULAS: WhyFormula[] = [
  {
    id: "binh-phuong",
    level: "thcs",
    name: b("Bình phương của một tổng", "Square of a sum"),
    tex: R`(a+b)^2=a^2+2ab+b^2`,
    book: ["Hằng đẳng thức và căn thức|Bình phương"],
    story: b(
      R`Một mảnh vườn hình vuông có cạnh $a+b$ mét. Bác nông dân kẻ hai lối đi, chia vườn thành bốn ô. Diện tích cả vườn bằng tổng bốn ô, và công thức chỉ là cách viết gọn việc cộng bốn ô đó.`,
      R`A square garden has side $a+b$ metres. The farmer lays two paths that split it into four plots. The whole garden equals the four plots added up, and the formula is just a short way to write that sum.`,
    ),
    steps: [
      step(
        b(R`Chia mỗi cạnh của hình vuông thành đoạn $a$ và đoạn $b$, rồi kẻ hai đường cắt. Bạn được những mảnh nào?`, R`Split each side of the square into a piece $a$ and a piece $b$ and draw the two cuts. Which pieces do you get?`),
        b(R`Một hình vuông $a\times a$, một hình vuông $b\times b$ và hai hình chữ nhật $a\times b$.`, R`One $a\times a$ square, one $b\times b$ square and two $a\times b$ rectangles.`),
        b(R`Mỗi ô có hai cạnh, mỗi cạnh là $a$ hoặc $b$, nên có đúng bốn kiểu ghép.`, R`Each plot has two sides, each side is $a$ or $b$, so there are exactly four combinations.`),
        [b(R`Chỉ có hai hình vuông $a\times a$ và $b\times b$.`, R`Only two squares, $a\times a$ and $b\times b$.`), b(R`Hai đường cắt tạo ra bốn ô. Hai góc còn lại là hình chữ nhật, bỏ đi là thiếu diện tích.`, R`Two cuts make four plots. The other two corners are rectangles, and leaving them out loses area.`)],
        [b(R`Bốn hình vuông bằng nhau.`, R`Four equal squares.`), b(R`Bốn ô chỉ bằng nhau khi $a=b$.`, R`The four plots are equal only when $a=b$.`)],
      ),
      step(
        b(R`Cộng diện tích bốn mảnh.`, R`Add the areas of the four pieces.`),
        b(R`$a^2+ab+ab+b^2$`, R`$a^2+ab+ab+b^2$`),
        b(R`Diện tích hình lớn bằng tổng diện tích các mảnh ghép thành nó.`, R`The big area equals the sum of the pieces that make it up.`),
        [b(R`$a^2+b^2$`, R`$a^2+b^2$`), b(R`Đây là lỗi hay gặp nhất: quên hai hình chữ nhật ở hai góc.`, R`This is the most common slip: forgetting the two corner rectangles.`)],
        [b(R`$a^2+ab+b^2$`, R`$a^2+ab+b^2$`), b(R`Có hai hình chữ nhật, mỗi cái có diện tích $ab$.`, R`There are two rectangles, each of area $ab$.`)],
      ),
      step(
        b(R`Viết gọn lại.`, R`Write it compactly.`),
        b(R`$(a+b)^2=a^2+2ab+b^2$`, R`$(a+b)^2=a^2+2ab+b^2$`),
        b(R`Hai số hạng $ab$ gộp thành $2ab$.`, R`The two $ab$ terms combine into $2ab$.`),
        [b(R`$(a+b)^2=a^2+b^2+ab^2$`, R`$(a+b)^2=a^2+b^2+ab^2$`), b(R`Hình chữ nhật có hai cạnh $a$ và $b$ nên diện tích là $ab$, không có bình phương.`, R`The rectangle has sides $a$ and $b$, so its area is $ab$, with no square.`)],
        [b(R`$(a+b)^2=2a+2b$`, R`$(a+b)^2=2a+2b$`), b(R`$2a+2b$ là chu vi một nửa, không phải diện tích.`, R`$2a+2b$ is about lengths, not area.`)],
      ),
    ],
    tryIt: {
      ask: b(R`Thử với $a=3$, $b=4$. Tính $3^2+2\cdot3\cdot4+4^2$.`, R`Try $a=3$, $b=4$. Compute $3^2+2\cdot3\cdot4+4^2$.`),
      answer: 49,
      expr: "3**2+2*3*4+4**2",
      explain: b(R`$9+24+16=49=(3+4)^2$. Còn $3^2+4^2=25$ thì thiếu hẳn $24$.`, R`$9+24+16=49=(3+4)^2$. But $3^2+4^2=25$ misses $24$ altogether.`),
    },
    ideas: [b(R`Hình vuông cạnh $a+b$ chia thành bốn mảnh.`, R`The square of side $a+b$ splits into four pieces.`), b(R`Có hai hình chữ nhật $ab$ nên mới có $2ab$.`, R`There are two $ab$ rectangles, which is where $2ab$ comes from.`)],
    rebuild: b(R`Vẽ một hình vuông, chia cạnh thành $a$ và $b$, đếm bốn mảnh.`, R`Draw a square, split the side into $a$ and $b$, count four pieces.`),
    checks: [["expand((a+b)**2)", "a**2+2*a*b+b**2"], ["3**2+2*3*4+4**2", "49"], ["(3+4)**2", "49"]],
    traps: [["(a+b)**2", "a**2+b**2"], ["(a+b)**2", "a**2+a*b+b**2"]],
  },
  {
    id: "hieu-binh-phuong",
    level: "thcs",
    name: b("Hiệu hai bình phương", "Difference of two squares"),
    tex: R`a^2-b^2=(a-b)(a+b)`,
    book: ["Hằng đẳng thức và căn thức|Hiệu hai bình phương"],
    story: b(
      R`Bạn có một tấm bìa vuông cạnh $a$ và cắt bỏ một góc vuông cạnh $b$. Phần còn lại trông như chữ L. Cắt chữ L làm hai rồi ghép lại, bạn được một hình chữ nhật.`,
      R`You have a square card of side $a$ and cut a small square of side $b$ off one corner. What is left looks like an L. Cut the L in two and rearrange it, and you get a rectangle.`,
    ),
    steps: [
      step(
        b(R`Phần còn lại sau khi cắt góc có diện tích bao nhiêu?`, R`What is the area of what is left after cutting the corner?`),
        b(R`$a^2-b^2$`, R`$a^2-b^2$`),
        b(R`Lấy cả tấm $a^2$ trừ phần bị cắt $b^2$.`, R`The whole card $a^2$ minus the cut piece $b^2$.`),
        [b(R`$(a-b)^2$`, R`$(a-b)^2$`), b(R`$(a-b)^2$ là một hình vuông cạnh $a-b$, nhỏ hơn hẳn chữ L.`, R`$(a-b)^2$ is a square of side $a-b$, much smaller than the L.`)],
        [b(R`$a^2-2b$`, R`$a^2-2b$`), b(R`Phần cắt đi là một hình vuông, diện tích $b^2$ chứ không phải $2b$.`, R`The piece cut away is a square of area $b^2$, not $2b$.`)],
      ),
      step(
        b(R`Cắt chữ L thành hai hình chữ nhật. Kích thước hai mảnh là gì?`, R`Cut the L into two rectangles. What are their sizes?`),
        b(R`Một mảnh $a\times(a-b)$ và một mảnh $b\times(a-b)$.`, R`One piece $a\times(a-b)$ and one piece $b\times(a-b)$.`),
        b(R`Dải bên cạnh rộng $a-b$, chính là phần cạnh còn lại sau khi cắt góc.`, R`The side strip is $a-b$ wide, the part of the side left after the corner is cut.`),
        [b(R`Hai mảnh $a\times b$.`, R`Two pieces $a\times b$.`), b(R`Chiều rộng của dải là phần còn lại $a-b$, không phải $b$.`, R`The strip's width is what is left, $a-b$, not $b$.`)],
        [b(R`Một mảnh $a\times a$ và một mảnh $b\times b$.`, R`One piece $a\times a$ and one piece $b\times b$.`), b(R`Đó là hai hình vuông lúc đầu, không phải hai mảnh của chữ L.`, R`Those are the two original squares, not the two pieces of the L.`)],
      ),
      step(
        b(R`Ghép hai mảnh nối đuôi nhau dọc theo cạnh $a-b$. Bạn được hình gì?`, R`Join the two pieces end to end along the side $a-b$. What shape do you get?`),
        b(R`Hình chữ nhật $(a+b)\times(a-b)$, nên $a^2-b^2=(a-b)(a+b)$.`, R`A rectangle $(a+b)\times(a-b)$, so $a^2-b^2=(a-b)(a+b)$.`),
        b(R`Hai mảnh cùng rộng $a-b$, chiều dài cộng lại là $a+b$. Ghép hình không làm đổi diện tích.`, R`Both pieces are $a-b$ wide and their lengths add up to $a+b$. Rearranging does not change area.`),
        [b(R`Hình vuông cạnh $a-b$, nên $a^2-b^2=(a-b)^2$.`, R`A square of side $a-b$, so $a^2-b^2=(a-b)^2$.`), b(R`Hai chiều là $a+b$ và $a-b$, khác nhau, nên không phải hình vuông.`, R`The two sides are $a+b$ and $a-b$, which differ, so it is not a square.`)],
        [b(R`Hình chữ nhật $a\times b$, nên $a^2-b^2=ab$.`, R`A rectangle $a\times b$, so $a^2-b^2=ab$.`), b(R`Thử $a=3$, $b=1$: $9-1=8$ còn $ab=3$.`, R`Try $a=3$, $b=1$: $9-1=8$ but $ab=3$.`)],
      ),
    ],
    tryIt: {
      ask: b(R`Tính $51\cdot49$ không cần máy tính.`, R`Work out $51\cdot49$ without a calculator.`),
      answer: 2499,
      expr: "51*49",
      explain: b(R`$51\cdot49=(50+1)(50-1)=50^2-1^2=2499$.`, R`$51\cdot49=(50+1)(50-1)=50^2-1^2=2499$.`),
    },
    ideas: [b(R`Cắt góc vuông $b$ khỏi hình vuông $a$ được chữ L.`, R`Cutting a $b$ square from an $a$ square leaves an L.`), b(R`Ghép lại chữ L thành hình chữ nhật $(a+b)\times(a-b)$.`, R`The L rearranges into an $(a+b)\times(a-b)$ rectangle.`)],
    rebuild: b(R`Nhân thử $(a-b)(a+b)$: hai số hạng $ab$ và $-ab$ triệt tiêu nhau.`, R`Multiply out $(a-b)(a+b)$: the terms $ab$ and $-ab$ cancel.`),
    checks: [["expand((a-b)*(a+b))", "a**2-b**2"], ["51*49", "50**2-1"], ["51*49", "2499"]],
    traps: [["a**2-b**2", "(a-b)**2"]],
  },
  {
    id: "nghiem-bac-hai",
    level: "thcs",
    name: b("Công thức nghiệm của phương trình bậc hai", "The quadratic formula"),
    tex: R`x=\frac{-b\pm\sqrt{\Delta}}{2a},\quad \Delta=b^2-4ac`,
    book: ["Đại số|Nghiệm", "Đại số|Delta"],
    story: b(
      R`Phương trình bậc hai khó vì $x$ xuất hiện ở hai chỗ, trong $x^2$ và trong $x$. Mẹo là gom hai chỗ đó vào một bình phương, như gom hai món vào một hộp. Khi chỉ còn một chỗ có $x$, ta gỡ ra được.`,
      R`A quadratic is hard because $x$ appears in two places, in $x^2$ and in $x$. The trick is to pack both into one square, like putting two items into one box. Once $x$ sits in only one place, we can get it out.`,
    ),
    steps: [
      step(
        b(R`Bắt đầu từ $ax^2+bx+c=0$ với $a\ne0$. Bước đầu nên làm gì?`, R`Start from $ax^2+bx+c=0$ with $a\ne0$. What should the first step be?`),
        b(R`Chia hai vế cho $a$: $x^2+\frac{b}{a}x+\frac{c}{a}=0$.`, R`Divide both sides by $a$: $x^2+\frac{b}{a}x+\frac{c}{a}=0$.`),
        b(R`Khi hệ số của $x^2$ bằng $1$, ta dễ đưa về hằng đẳng thức $(x+m)^2$.`, R`With $1$ in front of $x^2$, it is easy to reach the identity $(x+m)^2$.`),
        [b(R`Chuyển vế: $ax^2=-bx-c$ rồi lấy căn hai vế.`, R`Move terms: $ax^2=-bx-c$, then take square roots.`), b(R`Vế phải vẫn còn $x$, lấy căn không gỡ được $x$ ra.`, R`The right side still has $x$, so a square root does not free $x$.`)],
        [b(R`Chia hai vế cho $x$.`, R`Divide both sides by $x$.`), b(R`Có thể $x=0$, và chia cho $x$ vẫn để lại $\frac{c}{x}$ có $x$.`, R`It may be that $x=0$, and dividing by $x$ still leaves $\frac{c}{x}$, which has $x$.`)],
      ),
      step(
        b(R`Cần thêm số nào để $x^2+\frac{b}{a}x$ thành một bình phương?`, R`Which number must be added so that $x^2+\frac{b}{a}x$ becomes a square?`),
        b(R`Thêm $\frac{b^2}{4a^2}$ vào hai vế: $\left(x+\frac{b}{2a}\right)^2=\frac{b^2}{4a^2}-\frac{c}{a}$.`, R`Add $\frac{b^2}{4a^2}$ to both sides: $\left(x+\frac{b}{2a}\right)^2=\frac{b^2}{4a^2}-\frac{c}{a}$.`),
        b(R`$(x+m)^2=x^2+2mx+m^2$. Muốn $2m=\frac{b}{a}$ thì $m=\frac{b}{2a}$, và phần cần thêm là $m^2$.`, R`$(x+m)^2=x^2+2mx+m^2$. For $2m=\frac{b}{a}$ we need $m=\frac{b}{2a}$, and the missing piece is $m^2$.`),
        [b(R`Thêm $\frac{b^2}{a^2}$.`, R`Add $\frac{b^2}{a^2}$.`), b(R`Khi đó $m=\frac{b}{a}$ và số hạng giữa thành $\frac{2b}{a}x$, gấp đôi số cần có.`, R`Then $m=\frac{b}{a}$ and the middle term becomes $\frac{2b}{a}x$, twice what we need.`)],
        [b(R`Thêm $\frac{b}{2a}$.`, R`Add $\frac{b}{2a}$.`), b(R`Phải thêm bình phương của nửa hệ số, không phải nửa hệ số.`, R`We add the square of half the coefficient, not half the coefficient.`)],
      ),
      step(
        b(R`Quy đồng vế phải.`, R`Put the right side over a common denominator.`),
        b(R`$\left(x+\frac{b}{2a}\right)^2=\frac{b^2-4ac}{4a^2}=\frac{\Delta}{4a^2}$`, R`$\left(x+\frac{b}{2a}\right)^2=\frac{b^2-4ac}{4a^2}=\frac{\Delta}{4a^2}$`),
        b(R`Mẫu chung là $4a^2$, và $\frac{c}{a}=\frac{4ac}{4a^2}$. Đây là nơi $\Delta$ xuất hiện.`, R`The common denominator is $4a^2$, and $\frac{c}{a}=\frac{4ac}{4a^2}$. This is where $\Delta$ comes from.`),
        [b(R`$\frac{b^2-4ac}{2a}$`, R`$\frac{b^2-4ac}{2a}$`), b(R`Mẫu chung của $4a^2$ và $a$ là $4a^2$, không phải $2a$.`, R`The common denominator of $4a^2$ and $a$ is $4a^2$, not $2a$.`)],
        [b(R`$\frac{b^2+4ac}{4a^2}$`, R`$\frac{b^2+4ac}{4a^2}$`), b(R`Vế phải đang trừ $\frac{c}{a}$, nên phải là $-4ac$.`, R`The right side subtracts $\frac{c}{a}$, so it must be $-4ac$.`)],
      ),
      step(
        b(R`Lấy căn hai vế. Khi nào làm được?`, R`Take square roots. When is that allowed?`),
        b(R`Khi $\Delta\ge0$: $x+\frac{b}{2a}=\pm\frac{\sqrt{\Delta}}{2a}$, nên $x=\frac{-b\pm\sqrt{\Delta}}{2a}$.`, R`When $\Delta\ge0$: $x+\frac{b}{2a}=\pm\frac{\sqrt{\Delta}}{2a}$, so $x=\frac{-b\pm\sqrt{\Delta}}{2a}$.`),
        b(R`Một số dương có hai căn bậc hai trái dấu, nên có dấu $\pm$. Dấu $\pm$ cũng lo luôn trường hợp $a<0$.`, R`A positive number has two square roots of opposite sign, hence $\pm$. The $\pm$ also covers the case $a<0$.`),
        [b(R`Luôn lấy được, kể cả khi $\Delta<0$.`, R`Always, even when $\Delta<0$.`), b(R`Bình phương của một số thực không âm, nên khi $\Delta<0$ phương trình vô nghiệm thực.`, R`A real square is never negative, so when $\Delta<0$ there is no real solution.`)],
        [b(R`Chỉ lấy dấu cộng: $x=\frac{-b+\sqrt{\Delta}}{2a}$.`, R`Only the plus sign: $x=\frac{-b+\sqrt{\Delta}}{2a}$.`), b(R`Bỏ dấu trừ là mất một nghiệm.`, R`Dropping the minus sign loses a root.`)],
      ),
    ],
    tryIt: {
      ask: b(R`Giải $x^2-5x+6=0$ bằng công thức. Nghiệm lớn hơn bằng bao nhiêu?`, R`Solve $x^2-5x+6=0$ with the formula. What is the larger root?`),
      answer: 3,
      expr: "(5+sqrt(25-24))/2",
      explain: b(R`$\Delta=25-24=1$, nên $x=\frac{5\pm1}{2}$, tức $3$ hoặc $2$. Thế lại: $9-15+6=0$.`, R`$\Delta=25-24=1$, so $x=\frac{5\pm1}{2}$, that is $3$ or $2$. Check: $9-15+6=0$.`),
    },
    ideas: [b(R`Gom $x^2$ và $x$ vào một bình phương $\left(x+\frac{b}{2a}\right)^2$.`, R`Pack $x^2$ and $x$ into one square $\left(x+\frac{b}{2a}\right)^2$.`), b(R`$\Delta$ là phần còn lại bên vế phải, phải không âm mới lấy căn được.`, R`$\Delta$ is what remains on the right, and it must be non-negative to take a root.`), b(R`Lấy căn cho hai dấu $\pm$.`, R`Taking the root gives both signs $\pm$.`)],
    rebuild: b(R`Nhớ một ý: thêm bình phương của nửa hệ số $x$ để có hằng đẳng thức.`, R`Remember one idea: add the square of half the $x$ coefficient to get a perfect square.`),
    checks: [
      ["expand(a*((x+b/(2*a))**2-(b**2-4*a*c)/(4*a**2)))", "a*x**2+b*x+c"],
      ["(5+sqrt(25-24))/2", "3"],
      ["3**2-5*3+6", "0"],
    ],
    traps: [["(x+b/a)**2", "x**2+b*x/a+b**2/a**2"]],
  },
  {
    id: "dinh-parabol",
    level: "thpt",
    name: b("Đỉnh của parabol", "Vertex of a parabola"),
    tex: R`I\left(-\frac{b}{2a};-\frac{\Delta}{4a}\right)`,
    book: ["Đại số|Đỉnh"],
    story: b(
      R`Parabol giống một chiếc cầu vồng cân đối. Hai điểm cao bằng nhau luôn cách đều trục giữa, nên đỉnh nằm ngay chính giữa hai điểm đó.`,
      R`A parabola is like a balanced arch. Two points at the same height are always the same distance from the middle line, so the vertex sits exactly halfway between them.`,
    ),
    steps: [
      step(
        b(R`Hai điểm nào trên $y=ax^2+bx+c$ dễ thấy cùng có tung độ $c$?`, R`Which two points on $y=ax^2+bx+c$ clearly have the same height $c$?`),
        b(R`$x=0$ và $x=-\frac{b}{a}$, vì $ax^2+bx=x(ax+b)$ bằng $0$ ở hai chỗ đó.`, R`$x=0$ and $x=-\frac{b}{a}$, because $ax^2+bx=x(ax+b)$ is $0$ at both.`),
        b(R`Đặt nhân tử chung là cách nhanh nhất để thấy khi nào một biểu thức bằng $0$.`, R`Factoring is the quickest way to see when an expression is $0$.`),
        [b(R`$x=0$ và $x=\frac{b}{a}$.`, R`$x=0$ and $x=\frac{b}{a}$.`), b(R`Thế vào: $a\cdot\frac{b^2}{a^2}+b\cdot\frac{b}{a}=\frac{2b^2}{a}$, khác $0$ khi $b\ne0$.`, R`Substitute: $a\cdot\frac{b^2}{a^2}+b\cdot\frac{b}{a}=\frac{2b^2}{a}$, not $0$ when $b\ne0$.`)],
        [b(R`$x=1$ và $x=-1$.`, R`$x=1$ and $x=-1$.`), b(R`Hai tung độ chênh nhau $2b$, chỉ bằng nhau khi $b=0$.`, R`The two heights differ by $2b$, so they match only when $b=0$.`)],
      ),
      step(
        b(R`Trục đối xứng nằm ở đâu?`, R`Where is the axis of symmetry?`),
        b(R`Chính giữa hai điểm đó: $x=\frac{0-\frac{b}{a}}{2}=-\frac{b}{2a}$.`, R`Halfway between them: $x=\frac{0-\frac{b}{a}}{2}=-\frac{b}{2a}$.`),
        b(R`Điểm giữa của hai số là trung bình cộng của chúng.`, R`The midpoint of two numbers is their average.`),
        [b(R`$x=-\frac{b}{a}$`, R`$x=-\frac{b}{a}$`), b(R`Đó là một trong hai điểm, chưa chia đôi khoảng cách.`, R`That is one of the two points; the gap has not been halved.`)],
        [b(R`$x=\frac{b}{2a}$`, R`$x=\frac{b}{2a}$`), b(R`Sai dấu: với $a>0$, $b>0$ thì điểm $-\frac{b}{a}$ nằm bên trái nên đỉnh cũng ở bên trái.`, R`Wrong sign: with $a>0$, $b>0$ the point $-\frac{b}{a}$ is on the left, so the vertex is too.`)],
      ),
      step(
        b(R`Thế $x=-\frac{b}{2a}$ để tìm tung độ đỉnh.`, R`Substitute $x=-\frac{b}{2a}$ to get the height of the vertex.`),
        b(R`$y=\frac{b^2}{4a}-\frac{b^2}{2a}+c=-\frac{b^2-4ac}{4a}=-\frac{\Delta}{4a}$`, R`$y=\frac{b^2}{4a}-\frac{b^2}{2a}+c=-\frac{b^2-4ac}{4a}=-\frac{\Delta}{4a}$`),
        b(R`$a\cdot\frac{b^2}{4a^2}=\frac{b^2}{4a}$ và $b\cdot\left(-\frac{b}{2a}\right)=-\frac{b^2}{2a}$, quy đồng mẫu $4a$.`, R`$a\cdot\frac{b^2}{4a^2}=\frac{b^2}{4a}$ and $b\cdot\left(-\frac{b}{2a}\right)=-\frac{b^2}{2a}$; use the denominator $4a$.`),
        [b(R`$y=-\frac{\Delta}{2a}$`, R`$y=-\frac{\Delta}{2a}$`), b(R`Mẫu chung là $4a$, không phải $2a$.`, R`The common denominator is $4a$, not $2a$.`)],
        [b(R`$y=\frac{\Delta}{4a}$`, R`$y=\frac{\Delta}{4a}$`), b(R`Sai dấu. Với $a>0$ và hai nghiệm ($\Delta>0$), đỉnh nằm dưới trục hoành nên tung độ phải âm.`, R`Wrong sign. With $a>0$ and two roots ($\Delta>0$), the vertex is below the axis, so its height is negative.`)],
      ),
    ],
    tryIt: {
      ask: b(R`Hoành độ đỉnh của $y=x^2-6x+5$ là bao nhiêu?`, R`What is the horizontal coordinate of the vertex of $y=x^2-6x+5$?`),
      answer: 3,
      expr: "-(-6)/(2*1)",
      explain: b(R`Hai nghiệm là $1$ và $5$, chính giữa là $3$. Công thức cũng cho $-\frac{-6}{2}=3$.`, R`The roots are $1$ and $5$, halfway is $3$. The formula gives $-\frac{-6}{2}=3$ too.`),
    },
    ideas: [b(R`Hai điểm cùng độ cao cách đều trục đối xứng.`, R`Two points at the same height are equally far from the axis.`), b(R`Hoành độ đỉnh là trung bình cộng của hai điểm đó.`, R`The vertex's horizontal position is the average of those two points.`)],
    rebuild: b(R`Tìm hai điểm có cùng tung độ $c$ rồi lấy điểm chính giữa.`, R`Find the two points at height $c$ and take the midpoint.`),
    checks: [
      ["a*(-b/(2*a))**2+b*(-b/(2*a))+c", "-(b**2-4*a*c)/(4*a)"],
      ["a*(-b/a)**2+b*(-b/a)", "0"],
      ["-(-6)/(2*1)", "3"],
    ],
    traps: [["a*(b/a)**2+b*(b/a)", "0"]],
  },
  {
    id: "viete",
    level: "thcs",
    name: b("Định lý Viète", "Vieta's formulas"),
    tex: R`x_1+x_2=-\frac{b}{a},\quad x_1x_2=\frac{c}{a}`,
    book: ["Đại số|Viète"],
    story: b(
      R`Biết hai nghiệm thì viết lại được cả đa thức, giống như biết hai mảnh ghép thì dựng lại được bức tranh. So bức tranh mới với bức tranh cũ là ra Viète.`,
      R`Knowing the two roots lets you rebuild the whole polynomial, like rebuilding a picture from its pieces. Compare the rebuilt picture with the original and Vieta's formulas appear.`,
    ),
    steps: [
      step(
        b(R`Nếu $x_1$, $x_2$ là hai nghiệm của $ax^2+bx+c$ thì viết đa thức thế nào?`, R`If $x_1$ and $x_2$ are the roots of $ax^2+bx+c$, how can the polynomial be written?`),
        b(R`$a(x-x_1)(x-x_2)$`, R`$a(x-x_1)(x-x_2)$`),
        b(R`Biểu thức này bằng $0$ đúng tại $x_1$, $x_2$ và có hệ số của $x^2$ là $a$.`, R`It is $0$ exactly at $x_1$ and $x_2$, and its $x^2$ coefficient is $a$.`),
        [b(R`$(x-x_1)(x-x_2)$`, R`$(x-x_1)(x-x_2)$`), b(R`Thiếu $a$: hệ số của $x^2$ lúc này là $1$.`, R`The $a$ is missing: the $x^2$ coefficient here is $1$.`)],
        [b(R`$a(x+x_1)(x+x_2)$`, R`$a(x+x_1)(x+x_2)$`), b(R`Biểu thức này bằng $0$ tại $-x_1$ và $-x_2$, sai dấu.`, R`This is $0$ at $-x_1$ and $-x_2$: wrong sign.`)],
      ),
      step(
        b(R`Nhân ra.`, R`Multiply it out.`),
        b(R`$ax^2-a(x_1+x_2)x+ax_1x_2$`, R`$ax^2-a(x_1+x_2)x+ax_1x_2$`),
        b(R`$(x-x_1)(x-x_2)=x^2-x_1x-x_2x+x_1x_2$.`, R`$(x-x_1)(x-x_2)=x^2-x_1x-x_2x+x_1x_2$.`),
        [b(R`$ax^2+a(x_1+x_2)x+ax_1x_2$`, R`$ax^2+a(x_1+x_2)x+ax_1x_2$`), b(R`Hai số hạng giữa là $-x_1x$ và $-x_2x$, đều mang dấu trừ.`, R`The middle terms are $-x_1x$ and $-x_2x$, both negative.`)],
        [b(R`$ax^2-ax_1x_2x+a(x_1+x_2)$`, R`$ax^2-ax_1x_2x+a(x_1+x_2)$`), b(R`Tổng và tích bị đổi chỗ. Số hạng không chứa $x$ là $x_1x_2$.`, R`Sum and product are swapped. The term without $x$ is $x_1x_2$.`)],
      ),
      step(
        b(R`So hệ số với $ax^2+bx+c$.`, R`Match coefficients with $ax^2+bx+c$.`),
        b(R`$-a(x_1+x_2)=b$ và $ax_1x_2=c$, nên $x_1+x_2=-\frac{b}{a}$, $x_1x_2=\frac{c}{a}$.`, R`$-a(x_1+x_2)=b$ and $ax_1x_2=c$, so $x_1+x_2=-\frac{b}{a}$, $x_1x_2=\frac{c}{a}$.`),
        b(R`Hai đa thức bằng nhau với mọi $x$ thì từng hệ số bằng nhau.`, R`Two polynomials equal for every $x$ have equal coefficients.`),
        [b(R`$x_1+x_2=\frac{b}{a}$`, R`$x_1+x_2=\frac{b}{a}$`), b(R`Quên dấu trừ trước $a(x_1+x_2)$.`, R`The minus sign in front of $a(x_1+x_2)$ was lost.`)],
        [b(R`$x_1x_2=\frac{a}{c}$`, R`$x_1x_2=\frac{a}{c}$`), b(R`Từ $ax_1x_2=c$ chia cho $a$, được $\frac{c}{a}$.`, R`From $ax_1x_2=c$, divide by $a$ to get $\frac{c}{a}$.`)],
      ),
    ],
    tryIt: {
      ask: b(R`Tổng hai nghiệm của $2x^2-7x+3=0$ là bao nhiêu?`, R`What is the sum of the roots of $2x^2-7x+3=0$?`),
      answer: 3.5,
      expr: "3+Rational(1,2)",
      explain: b(R`Viète cho $\frac{7}{2}$. Hai nghiệm thật là $3$ và $\frac{1}{2}$, cộng lại đúng $\frac{7}{2}$.`, R`Vieta gives $\frac{7}{2}$. The actual roots are $3$ and $\frac{1}{2}$, which add up to $\frac{7}{2}$.`),
    },
    ideas: [b(R`Viết đa thức theo hai nghiệm: $a(x-x_1)(x-x_2)$.`, R`Write the polynomial through its roots: $a(x-x_1)(x-x_2)$.`), b(R`Nhân ra rồi so từng hệ số.`, R`Multiply out and compare coefficients.`)],
    rebuild: b(R`Nhân $(x-x_1)(x-x_2)$ trong đầu: tổng có dấu trừ, tích giữ nguyên dấu.`, R`Multiply $(x-x_1)(x-x_2)$ in your head: the sum gets a minus, the product keeps its sign.`),
    checks: [
      ["expand(a*(x-p)*(x-q))", "a*x**2-a*(p+q)*x+a*p*q"],
      ["3+Rational(1,2)", "Rational(7,2)"],
      ["3*Rational(1,2)", "Rational(3,2)"],
    ],
    traps: [["expand(a*(x+p)*(x+q))", "a*x**2-a*(p+q)*x+a*p*q"]],
  },
  {
    id: "cap-so-cong",
    level: "thpt",
    name: b("Tổng cấp số cộng", "Sum of an arithmetic sequence"),
    tex: R`S_n=\frac{n(u_1+u_n)}{2}`,
    book: ["Đại số|Cấp số cộng"],
    story: b(
      R`Chuyện kể rằng cậu bé Gauss được giao cộng $1+2+\dots+100$. Cậu viết dãy xuôi, viết thêm dãy ngược bên dưới, và thấy mỗi cột đều bằng $101$.`,
      R`The story goes that young Gauss was told to add $1+2+\dots+100$. He wrote the list forwards, wrote it backwards underneath, and saw that every column made $101$.`,
    ),
    steps: [
      step(
        b(R`Viết $S=u_1+u_2+\dots+u_n$ xuôi, rồi viết ngược bên dưới. Mỗi cột trên dưới cộng lại bằng gì?`, R`Write $S=u_1+u_2+\dots+u_n$ forwards and then backwards underneath. What does each column add up to?`),
        b(R`Mỗi cột bằng $u_1+u_n$.`, R`Each column is $u_1+u_n$.`),
        b(R`Đi sang phải, số trên tăng $d$ còn số dưới giảm $d$, nên tổng giữ nguyên.`, R`Moving right, the top number grows by $d$ and the bottom one shrinks by $d$, so the sum stays the same.`),
        [b(R`Mỗi cột bằng $u_n$.`, R`Each column is $u_n$.`), b(R`Mỗi cột có hai số, một ở trên và một ở dưới.`, R`Each column has two numbers, one on top and one below.`)],
        [b(R`Các cột tăng dần.`, R`The columns keep growing.`), b(R`Thử $1+2+3$: các cột là $1+3$, $2+2$, $3+1$, đều bằng $4$.`, R`Try $1+2+3$: the columns are $1+3$, $2+2$, $3+1$, all equal to $4$.`)],
      ),
      step(
        b(R`Có bao nhiêu cột, và hai dòng cộng lại được bao nhiêu?`, R`How many columns are there, and what do both rows add up to?`),
        b(R`Có $n$ cột, nên $2S=n(u_1+u_n)$.`, R`There are $n$ columns, so $2S=n(u_1+u_n)$.`),
        b(R`Mỗi dòng có $n$ số, xếp thẳng hàng thành $n$ cột.`, R`Each row has $n$ numbers lined up in $n$ columns.`),
        [b(R`Có $\frac{n}{2}$ cột, nên $2S=\frac{n}{2}(u_1+u_n)$.`, R`There are $\frac{n}{2}$ columns, so $2S=\frac{n}{2}(u_1+u_n)$.`), b(R`Đó là cách ghép cặp trong một dòng. Ở đây có hai dòng nên có đủ $n$ cột.`, R`That is pairing within one row. Here there are two rows, so all $n$ columns are there.`)],
        [b(R`Có $n-1$ cột.`, R`There are $n-1$ columns.`), b(R`Đếm cả số đầu và số cuối: từ $u_1$ đến $u_n$ có $n$ số.`, R`Count both ends: from $u_1$ to $u_n$ there are $n$ numbers.`)],
      ),
      step(
        b(R`Suy ra $S$.`, R`Now find $S$.`),
        b(R`$S=\frac{n(u_1+u_n)}{2}$`, R`$S=\frac{n(u_1+u_n)}{2}$`),
        b(R`Hai dòng là hai lần cùng một tổng, nên chia đôi.`, R`The two rows are the same sum twice, so halve it.`),
        [b(R`$S=n(u_1+u_n)$`, R`$S=n(u_1+u_n)$`), b(R`Đó là $2S$, tổng của cả hai dòng.`, R`That is $2S$, both rows together.`)],
        [b(R`$S=\frac{u_1+u_n}{2}$`, R`$S=\frac{u_1+u_n}{2}$`), b(R`Đó là trung bình của một số hạng, còn phải nhân với $n$ số hạng.`, R`That is the average term; it still has to be multiplied by $n$ terms.`)],
      ),
    ],
    tryIt: {
      ask: b(R`Tính $1+2+\dots+100$.`, R`Compute $1+2+\dots+100$.`),
      answer: 5050,
      expr: "summation(k,(k,1,100))",
      explain: b(R`Có $100$ cột, mỗi cột $101$, chia đôi: $\frac{100\cdot101}{2}=5050$.`, R`$100$ columns of $101$, halved: $\frac{100\cdot101}{2}=5050$.`),
    },
    ideas: [b(R`Viết dãy xuôi và ngược, mỗi cột có cùng tổng $u_1+u_n$.`, R`Forwards and backwards, every column has the same sum $u_1+u_n$.`), b(R`$n$ cột là hai lần tổng, nên chia đôi.`, R`$n$ columns make twice the sum, so halve it.`)],
    rebuild: b(R`Nghĩ: số lượng số hạng nhân với số trung bình (trung bình của số đầu và số cuối).`, R`Think: number of terms times the average term (the average of the first and last).`),
    checks: [
      ["summation(u+(k-1)*d,(k,1,n))", "n*(u+(u+(n-1)*d))/2"],
      ["summation(k,(k,1,100))", "100*101/2"],
      ["100*101/2", "5050"],
    ],
    traps: [["summation(k,(k,1,100))", "100*101"]],
  },
  {
    id: "cap-so-nhan",
    level: "thpt",
    name: b("Tổng cấp số nhân", "Sum of a geometric sequence"),
    tex: R`S_n=u_1\frac{1-q^n}{1-q}\ (q\ne1)`,
    book: ["Đại số|Cấp số nhân"],
    story: b(
      R`Một tin đồn: hôm đầu $1$ người biết, mỗi hôm số người mới biết gấp đôi hôm trước. Muốn đếm tổng số người, ta dùng một mẹo: chép tổng, nhân với $2$, rồi trừ cho nhau, gần như mọi số hạng biến mất.`,
      R`A rumour: on day one $1$ person hears it, and each day twice as many new people hear it as the day before. To count everyone, use a trick: copy the sum, multiply by $2$ and subtract; almost every term vanishes.`,
    ),
    steps: [
      step(
        b(R`Viết $S=u_1+u_1q+\dots+u_1q^{n-1}$. Nhân hai vế với $q$ được gì?`, R`Write $S=u_1+u_1q+\dots+u_1q^{n-1}$. What does multiplying both sides by $q$ give?`),
        b(R`$qS=u_1q+u_1q^2+\dots+u_1q^n$`, R`$qS=u_1q+u_1q^2+\dots+u_1q^n$`),
        b(R`Mỗi số hạng được nhân thêm $q$, nên cả dãy dịch sang phải một bậc.`, R`Every term picks up one more $q$, so the whole list shifts one place.`),
        [b(R`$qS=u_1+u_1q+\dots+u_1q^{n-1}$`, R`$qS=u_1+u_1q+\dots+u_1q^{n-1}$`), b(R`Đó vẫn là $S$; chưa nhân $q$ vào từng số hạng.`, R`That is still $S$; no term was multiplied by $q$.`)],
        [b(R`$qS=u_1q^n$`, R`$qS=u_1q^n$`), b(R`Phải nhân $q$ vào mọi số hạng chứ không chỉ số cuối.`, R`Every term is multiplied by $q$, not only the last one.`)],
      ),
      step(
        b(R`Lấy $S-qS$. Còn lại gì?`, R`Compute $S-qS$. What is left?`),
        b(R`$S-qS=u_1-u_1q^n$`, R`$S-qS=u_1-u_1q^n$`),
        b(R`Các số hạng từ $u_1q$ đến $u_1q^{n-1}$ có ở cả hai dòng nên triệt tiêu.`, R`The terms from $u_1q$ to $u_1q^{n-1}$ are in both rows, so they cancel.`),
        [b(R`$S-qS=u_1$`, R`$S-qS=u_1$`), b(R`Số hạng $u_1q^n$ của $qS$ không có cặp trong $S$, nên vẫn còn.`, R`The term $u_1q^n$ in $qS$ has no partner in $S$, so it stays.`)],
        [b(R`$S-qS=u_1q^{n-1}-u_1q^n$`, R`$S-qS=u_1q^{n-1}-u_1q^n$`), b(R`$u_1q^{n-1}$ có trong cả hai dòng nên bị triệt tiêu, còn $u_1$ thì không.`, R`$u_1q^{n-1}$ is in both rows and cancels, but $u_1$ does not.`)],
      ),
      step(
        b(R`Chia hai vế cho $1-q$. Cần điều kiện gì?`, R`Divide both sides by $1-q$. What condition is needed?`),
        b(R`Cần $q\ne1$, khi đó $S=u_1\frac{1-q^n}{1-q}$.`, R`We need $q\ne1$; then $S=u_1\frac{1-q^n}{1-q}$.`),
        b(R`Không được chia cho $0$. Khi $q=1$ mọi số hạng bằng $u_1$ và $S=nu_1$.`, R`We cannot divide by $0$. When $q=1$ every term is $u_1$ and $S=nu_1$.`),
        [b(R`Không cần điều kiện gì.`, R`No condition is needed.`), b(R`$q=1$ làm mẫu $1-q$ bằng $0$.`, R`$q=1$ makes the denominator $1-q$ equal to $0$.`)],
        [b(R`$S=u_1\frac{1-q^{n-1}}{1-q}$`, R`$S=u_1\frac{1-q^{n-1}}{1-q}$`), b(R`Số hạng còn lại sau khi trừ là $u_1q^n$, mũ $n$.`, R`The leftover term after subtracting is $u_1q^n$, with exponent $n$.`)],
      ),
    ],
    tryIt: {
      ask: b(R`Tính $1+2+4+\dots+2^9$.`, R`Compute $1+2+4+\dots+2^9$.`),
      answer: 1023,
      expr: "summation(2**k,(k,0,9))",
      explain: b(R`Có $10$ số hạng, $q=2$: $\frac{1-2^{10}}{1-2}=1023$. Cộng tay cũng ra $1023$.`, R`There are $10$ terms with $q=2$: $\frac{1-2^{10}}{1-2}=1023$. Adding by hand gives $1023$ too.`),
    },
    ideas: [b(R`Nhân tổng với $q$ làm dãy dịch đi một bậc.`, R`Multiplying by $q$ shifts the list by one place.`), b(R`Trừ hai dòng, chỉ còn số đầu và số cuối.`, R`Subtract the rows; only the first and last terms survive.`), b(R`Chia cho $1-q$ nên cần $q\ne1$.`, R`Dividing by $1-q$ needs $q\ne1$.`)],
    rebuild: b(R`Viết $S$ và $qS$ chồng lên nhau rồi trừ.`, R`Write $S$ and $qS$ one above the other and subtract.`),
    checks: [
      ["expand(summation(u*q**k,(k,0,5))*(1-q))", "u*(1-q**6)"],
      ["summation(2**k,(k,0,9))", "(1-2**10)/(1-2)"],
      ["(1-2**10)/(1-2)", "1023"],
    ],
    traps: [["summation(2**k,(k,0,9))", "(1-2**9)/(1-2)"]],
  },
  {
    id: "pythagore",
    level: "thcs",
    name: b("Định lý Pythagore", "Pythagoras' theorem"),
    tex: R`a^2+b^2=c^2`,
    book: ["Toán trong đời sống|Pythagore"],
    story: b(
      R`Cầm bốn miếng bánh hình tam giác vuông giống hệt nhau và xếp vào một khay vuông. Ở giữa chừa ra một lỗ vuông. Đếm diện tích khay bằng hai cách là ra định lý.`,
      R`Take four identical right-triangle crackers and place them in a square tray. A square hole is left in the middle. Count the tray's area in two ways and the theorem appears.`,
    ),
    steps: [
      step(
        b(R`Bốn tam giác vuông có hai cạnh góc vuông $a$, $b$ và cạnh huyền $c$, xếp vào hình vuông cạnh $a+b$, chừa một hình vuông ở giữa. Hình vuông giữa có cạnh bao nhiêu?`, R`Four right triangles with legs $a$, $b$ and hypotenuse $c$ are placed inside a square of side $a+b$, leaving a square in the middle. What is the middle square's side?`),
        b(R`Cạnh $c$, vì mỗi cạnh của nó là cạnh huyền của một tam giác.`, R`It is $c$, since each of its sides is the hypotenuse of a triangle.`),
        b(R`Bốn cạnh huyền quây lại thành lỗ ở giữa.`, R`The four hypotenuses enclose the hole.`),
        [b(R`Cạnh $a+b$.`, R`Side $a+b$.`), b(R`$a+b$ là cạnh của hình vuông lớn bên ngoài.`, R`$a+b$ is the side of the big outer square.`)],
        [b(R`Cạnh $a$.`, R`Side $a$.`), b(R`Lỗ được quây bởi các cạnh huyền, mà cạnh huyền dài hơn $a$.`, R`The hole is bounded by hypotenuses, and a hypotenuse is longer than $a$.`)],
      ),
      step(
        b(R`Viết diện tích hình vuông lớn theo hai cách.`, R`Write the area of the big square in two ways.`),
        b(R`$(a+b)^2=c^2+4\cdot\frac{ab}{2}$`, R`$(a+b)^2=c^2+4\cdot\frac{ab}{2}$`),
        b(R`Cả khay bằng lỗ ở giữa cộng bốn tam giác.`, R`The whole tray is the hole plus four triangles.`),
        [b(R`$(a+b)^2=c^2+4ab$`, R`$(a+b)^2=c^2+4ab$`), b(R`Mỗi tam giác vuông chỉ bằng nửa hình chữ nhật $ab$, tức $\frac{ab}{2}$.`, R`Each right triangle is half of an $ab$ rectangle, so $\frac{ab}{2}$.`)],
        [b(R`$(a+b)^2=c^2$`, R`$(a+b)^2=c^2$`), b(R`Quên bốn tam giác.`, R`The four triangles were forgotten.`)],
      ),
      step(
        b(R`Rút gọn.`, R`Simplify.`),
        b(R`$a^2+2ab+b^2=c^2+2ab$, nên $a^2+b^2=c^2$.`, R`$a^2+2ab+b^2=c^2+2ab$, so $a^2+b^2=c^2$.`),
        b(R`Khai triển $(a+b)^2$ rồi bỏ $2ab$ ở hai vế.`, R`Expand $(a+b)^2$ and remove $2ab$ from both sides.`),
        [b(R`$a^2+b^2=c^2+2ab$`, R`$a^2+b^2=c^2+2ab$`), b(R`$(a+b)^2$ có cả $2ab$; khai triển thiếu thì còn thừa $2ab$.`, R`$(a+b)^2$ contains $2ab$; expanding it wrongly leaves an extra $2ab$.`)],
        [b(R`$a+b=c$`, R`$a+b=c$`), b(R`Tổng hai cạnh của tam giác luôn lớn hơn cạnh còn lại.`, R`In a triangle, two sides together are always longer than the third.`)],
      ),
    ],
    tryIt: {
      ask: b(R`Hai cạnh góc vuông dài $6$ và $8$. Cạnh huyền dài bao nhiêu?`, R`The legs are $6$ and $8$. How long is the hypotenuse?`),
      answer: 10,
      expr: "sqrt(6**2+8**2)",
      explain: b(R`$36+64=100$, nên cạnh huyền là $10$. Hợp lý: dài hơn $8$ nhưng ngắn hơn $6+8$.`, R`$36+64=100$, so the hypotenuse is $10$. Sensible: longer than $8$ but shorter than $6+8$.`),
    },
    ideas: [b(R`Bốn tam giác và một lỗ vuông cạnh $c$ lấp đầy hình vuông cạnh $a+b$.`, R`Four triangles and a $c$ square fill the $a+b$ square.`), b(R`Đếm diện tích hai cách rồi bỏ phần $2ab$ chung.`, R`Count the area two ways and cancel the shared $2ab$.`)],
    rebuild: b(R`Vẽ bốn tam giác quanh một hình vuông nghiêng, đếm diện tích hai cách.`, R`Draw four triangles round a tilted square and count the area two ways.`),
    checks: [["expand((a+b)**2-4*a*b/2)", "a**2+b**2"], ["sqrt(6**2+8**2)", "10"]],
    traps: [["expand((a+b)**2-4*a*b)", "a**2+b**2"]],
  },
  {
    id: "dien-tich-sin",
    level: "thpt",
    name: b("Diện tích tam giác theo sin", "Triangle area with sine"),
    tex: R`S=\frac{1}{2}ab\sin C`,
    book: ["Hình học|Tam giác"],
    story: b(
      R`Ai cũng nhớ diện tích tam giác là nửa đáy nhân cao. Công thức có sin chỉ là cách tính chiều cao khi bạn biết một cạnh và một góc.`,
      R`Everyone remembers that a triangle's area is half base times height. The sine formula is just a way to get the height when you know a side and an angle.`,
    ),
    steps: [
      step(
        b(R`Tam giác có $BC=a$, $CA=b$ và góc $C$ xen giữa. Lấy $BC$ làm đáy. Chiều cao hạ từ $A$ bằng bao nhiêu?`, R`A triangle has $BC=a$, $CA=b$ and the angle $C$ between them. Take $BC$ as the base. What is the height from $A$?`),
        b(R`$h=b\sin C$`, R`$h=b\sin C$`),
        b(R`Chiều cao cùng $CA$ tạo một tam giác vuông có cạnh huyền $b$, và $\sin C=\frac{h}{b}$.`, R`The height and $CA$ form a right triangle with hypotenuse $b$, and $\sin C=\frac{h}{b}$.`),
        [b(R`$h=b\cos C$`, R`$h=b\cos C$`), b(R`$b\cos C$ là bóng của $CA$ nằm trên đáy, không phải chiều cao.`, R`$b\cos C$ is the shadow of $CA$ along the base, not the height.`)],
        [b(R`$h=a\sin C$`, R`$h=a\sin C$`), b(R`Chiều cao từ $A$ nằm trong tam giác vuông có cạnh huyền $CA=b$, không phải $a$.`, R`The height from $A$ lies in a right triangle with hypotenuse $CA=b$, not $a$.`)],
      ),
      step(
        b(R`Viết diện tích.`, R`Write the area.`),
        b(R`$S=\frac{1}{2}ah=\frac{1}{2}ab\sin C$`, R`$S=\frac{1}{2}ah=\frac{1}{2}ab\sin C$`),
        b(R`Nửa đáy nhân cao, với cao vừa tìm được.`, R`Half base times height, with the height just found.`),
        [b(R`$S=ab\sin C$`, R`$S=ab\sin C$`), b(R`Đó là diện tích hình bình hành; tam giác chỉ bằng một nửa.`, R`That is the area of a parallelogram; the triangle is half of it.`)],
        [b(R`$S=\frac{1}{2}ab$`, R`$S=\frac{1}{2}ab$`), b(R`Chỉ đúng khi $C=90^\circ$, lúc $\sin C=1$.`, R`Only true when $C=90^\circ$, where $\sin C=1$.`)],
      ),
      step(
        b(R`Giữ $a$, $b$ cố định. Khi nào diện tích lớn nhất?`, R`Keep $a$ and $b$ fixed. When is the area largest?`),
        b(R`Khi $\sin C=1$, tức $C=90^\circ$.`, R`When $\sin C=1$, that is $C=90^\circ$.`),
        b(R`$\sin C\le1$ nên $S\le\frac{1}{2}ab$; chiều cao lớn nhất khi $CA$ đứng thẳng trên đáy.`, R`$\sin C\le1$, so $S\le\frac{1}{2}ab$; the height is greatest when $CA$ stands straight up.`),
        [b(R`Khi $C=180^\circ$.`, R`When $C=180^\circ$.`), b(R`Lúc đó tam giác dẹt thành đoạn thẳng, $\sin C=0$ và diện tích bằng $0$.`, R`Then the triangle is flat, $\sin C=0$ and the area is $0$.`)],
        [b(R`Diện tích không phụ thuộc góc $C$.`, R`The area does not depend on $C$.`), b(R`Mở góc ra hay khép lại thì chiều cao đổi, nên diện tích đổi.`, R`Opening or closing the angle changes the height, so the area changes.`)],
      ),
    ],
    tryIt: {
      ask: b(R`$a=6$, $b=5$, $C=30^\circ$. Diện tích bằng bao nhiêu?`, R`$a=6$, $b=5$, $C=30^\circ$. What is the area?`),
      answer: 7.5,
      expr: "Rational(1,2)*6*5*sin(pi/6)",
      explain: b(R`$\sin30^\circ=\frac{1}{2}$ nên chiều cao là $\frac{5}{2}$ và $S=\frac{1}{2}\cdot6\cdot\frac{5}{2}=\frac{15}{2}$.`, R`$\sin30^\circ=\frac{1}{2}$, so the height is $\frac{5}{2}$ and $S=\frac{1}{2}\cdot6\cdot\frac{5}{2}=\frac{15}{2}$.`),
    },
    ideas: [b(R`Chiều cao bằng $b\sin C$.`, R`The height is $b\sin C$.`), b(R`Diện tích vẫn là nửa đáy nhân cao.`, R`The area is still half base times height.`)],
    rebuild: b(R`Vẽ chiều cao, nhìn tam giác vuông nhỏ có cạnh huyền $b$.`, R`Draw the height and look at the small right triangle with hypotenuse $b$.`),
    checks: [["Rational(1,2)*6*5*sin(pi/6)", "Rational(15,2)"]],
    traps: [["6*5*sin(pi/6)", "Rational(15,2)"]],
  },
  {
    id: "dinh-ly-cosin",
    level: "thpt",
    name: b("Định lý cosin", "The law of cosines"),
    tex: R`c^2=a^2+b^2-2ab\cos C`,
    book: ["Hình học|Tam giác"],
    story: b(
      R`Định lý cosin là Pythagore cho mọi tam giác, kèm một số hạng sửa sai khi góc không vuông. Đặt tam giác lên hệ tọa độ, ta tính được số hạng sửa đó.`,
      R`The law of cosines is Pythagoras for every triangle, with a correction term when the angle is not right. Put the triangle on coordinates and the correction appears.`,
    ),
    steps: [
      step(
        b(R`Đặt $C$ ở gốc tọa độ, $B$ trên trục hoành. Tọa độ của $B$ và $A$ là gì?`, R`Put $C$ at the origin and $B$ on the horizontal axis. What are the coordinates of $B$ and $A$?`),
        b(R`$B(a;\ 0)$ và $A(b\cos C;\ b\sin C)$.`, R`$B(a,\ 0)$ and $A(b\cos C,\ b\sin C)$.`),
        b(R`$A$ cách gốc một đoạn $b$ theo hướng góc $C$: hoành độ dùng cos, tung độ dùng sin.`, R`$A$ is $b$ from the origin in the direction of angle $C$: cosine for the horizontal coordinate, sine for the vertical one.`),
        [b(R`$A(b\sin C;\ b\cos C)$`, R`$A(b\sin C,\ b\cos C)$`), b(R`Đổi chỗ sin và cos. Góc $C=0$ thì $A$ nằm trên trục hoành, tức tung độ $0$.`, R`Sine and cosine are swapped. With $C=0$, $A$ lies on the horizontal axis, so its height is $0$.`)],
        [b(R`$A(\cos C;\ \sin C)$`, R`$A(\cos C,\ \sin C)$`), b(R`Điểm đó cách gốc $1$, còn $A$ cách gốc $b$.`, R`That point is $1$ from the origin, but $A$ is $b$ away.`)],
      ),
      step(
        b(R`Tính $c^2=AB^2$.`, R`Compute $c^2=AB^2$.`),
        b(R`$c^2=(b\cos C-a)^2+b^2\sin^2C$`, R`$c^2=(b\cos C-a)^2+b^2\sin^2C$`),
        b(R`Bình phương khoảng cách là tổng bình phương hai hiệu tọa độ.`, R`The squared distance is the sum of the squared coordinate differences.`),
        [b(R`$c^2=(b\cos C+a)^2+b^2\sin^2C$`, R`$c^2=(b\cos C+a)^2+b^2\sin^2C$`), b(R`Hiệu hoành độ là $b\cos C-a$, có dấu trừ.`, R`The horizontal difference is $b\cos C-a$, with a minus.`)],
        [b(R`$c=(b\cos C-a)+b\sin C$`, R`$c=(b\cos C-a)+b\sin C$`), b(R`Khoảng cách dùng Pythagore: cộng các bình phương, không cộng thẳng.`, R`Distance uses Pythagoras: add the squares, not the lengths.`)],
      ),
      step(
        b(R`Khai triển và dùng $\sin^2C+\cos^2C=1$.`, R`Expand and use $\sin^2C+\cos^2C=1$.`),
        b(R`$c^2=a^2+b^2-2ab\cos C$`, R`$c^2=a^2+b^2-2ab\cos C$`),
        b(R`$b^2\cos^2C+b^2\sin^2C=b^2$, còn lại $a^2$ và $-2ab\cos C$.`, R`$b^2\cos^2C+b^2\sin^2C=b^2$, leaving $a^2$ and $-2ab\cos C$.`),
        [b(R`$c^2=a^2+b^2+2ab\cos C$`, R`$c^2=a^2+b^2+2ab\cos C$`), b(R`Sai dấu. Góc $C$ nhọn thì $c$ phải ngắn hơn trường hợp góc vuông.`, R`Wrong sign. An acute $C$ must give a shorter $c$ than a right angle.`)],
        [b(R`$c^2=a^2+b^2$`, R`$c^2=a^2+b^2$`), b(R`Chỉ đúng khi $C=90^\circ$, lúc $\cos C=0$.`, R`Only true when $C=90^\circ$, where $\cos C=0$.`)],
      ),
    ],
    tryIt: {
      ask: b(R`$a=3$, $b=8$, $C=60^\circ$. Tính $c$.`, R`$a=3$, $b=8$, $C=60^\circ$. Find $c$.`),
      answer: 7,
      expr: "sqrt(3**2+8**2-2*3*8*cos(pi/3))",
      explain: b(R`$c^2=9+64-2\cdot3\cdot8\cdot\frac{1}{2}=49$, nên $c=7$.`, R`$c^2=9+64-2\cdot3\cdot8\cdot\frac{1}{2}=49$, so $c=7$.`),
    },
    ideas: [b(R`Đặt tam giác lên hệ tọa độ, $A=(b\cos C;\ b\sin C)$.`, R`Put the triangle on coordinates, $A=(b\cos C,\ b\sin C)$.`), b(R`Tính khoảng cách $AB$ rồi dùng $\sin^2C+\cos^2C=1$.`, R`Compute the distance $AB$ and use $\sin^2C+\cos^2C=1$.`)],
    rebuild: b(R`Bắt đầu từ $c^2=a^2+b^2$ khi góc vuông, rồi nhớ góc nhọn làm $c$ ngắn đi nên có dấu trừ.`, R`Start from $c^2=a^2+b^2$ for a right angle; an acute angle makes $c$ shorter, hence the minus sign.`),
    checks: [
      ["expand((b*cos(C)-a)**2+b**2*sin(C)**2)", "a**2+b**2-2*a*b*cos(C)"],
      ["sqrt(3**2+8**2-2*3*8*cos(pi/3))", "7"],
    ],
    traps: [["sqrt(3**2+8**2+2*3*8*cos(pi/3))", "7"]],
  },
  {
    id: "lai-kep",
    level: "thcs",
    name: b("Lãi kép", "Compound interest"),
    tex: R`A=P(1+r)^n`,
    book: ["Toán trong đời sống|Lãi kép"],
    story: b(
      R`Gửi tiết kiệm lãi kép giống lăn quả cầu tuyết: cuối mỗi năm tiền lãi được nhập vào gốc, nên năm sau lãi được tính trên một quả cầu to hơn.`,
      R`Compound interest is like rolling a snowball: at the end of each year the interest joins the principal, so next year's interest is computed on a bigger ball.`,
    ),
    steps: [
      step(
        b(R`Gửi $P$ đồng, lãi suất $r$ mỗi năm. Sau một năm có bao nhiêu?`, R`Deposit $P$ at interest rate $r$ per year. How much after one year?`),
        b(R`$P+Pr=P(1+r)$`, R`$P+Pr=P(1+r)$`),
        b(R`Tiền lãi là $r$ phần của gốc, tức $Pr$, cộng vào gốc $P$.`, R`The interest is the fraction $r$ of the principal, $Pr$, added to $P$.`),
        [b(R`$Pr$`, R`$Pr$`), b(R`Đó chỉ là tiền lãi, chưa cộng tiền gốc.`, R`That is only the interest, without the principal.`)],
        [b(R`$P+r$`, R`$P+r$`), b(R`$r$ là một tỉ lệ, phải nhân với $P$ mới ra tiền.`, R`$r$ is a rate; it must be multiplied by $P$ to become money.`)],
      ),
      step(
        b(R`Năm thứ hai, lãi được tính trên số tiền nào?`, R`In the second year, the interest is computed on which amount?`),
        b(R`Trên $P(1+r)$, nên cuối năm hai có $P(1+r)^2$.`, R`On $P(1+r)$, so after two years there is $P(1+r)^2$.`),
        b(R`Lãi đã nhập gốc, và năm mới lại nhân với $(1+r)$.`, R`The interest has joined the principal, and the new year multiplies by $(1+r)$ again.`),
        [b(R`Trên $P$, nên có $P(1+2r)$.`, R`On $P$, giving $P(1+2r)$.`), b(R`Đó là lãi đơn: lãi không nhập vào gốc.`, R`That is simple interest: the interest does not join the principal.`)],
        [b(R`Có $P(1+r)\cdot r$.`, R`There is $P(1+r)\cdot r$.`), b(R`Đó chỉ là tiền lãi của năm hai, chưa cộng số tiền đang có.`, R`That is only the second year's interest, without the money already there.`)],
      ),
      step(
        b(R`Sau $n$ năm có bao nhiêu?`, R`How much after $n$ years?`),
        b(R`$A=P(1+r)^n$`, R`$A=P(1+r)^n$`),
        b(R`Mỗi năm nhân thêm một lần $(1+r)$, $n$ năm là $n$ lần.`, R`Each year multiplies once more by $(1+r)$; $n$ years means $n$ times.`),
        [b(R`$A=P(1+nr)$`, R`$A=P(1+nr)$`), b(R`Đó là công thức lãi đơn.`, R`That is the simple-interest formula.`)],
        [b(R`$A=P(1+r^n)$`, R`$A=P(1+r^n)$`), b(R`Số mũ áp cho cả $(1+r)$, không chỉ cho $r$.`, R`The power applies to all of $(1+r)$, not only to $r$.`)],
      ),
    ],
    tryIt: {
      ask: b(R`Gửi $100$ triệu, lãi $10\%$ một năm. Sau $2$ năm có bao nhiêu triệu?`, R`Deposit $100$ million at $10\%$ a year. How many million after $2$ years?`),
      answer: 121,
      expr: "100*(1+Rational(10,100))**2",
      explain: b(R`Năm một: $110$. Năm hai lãi trên $110$ là $11$, được $121$. Lãi đơn chỉ cho $120$.`, R`Year one: $110$. Year two earns $11$ on $110$, giving $121$. Simple interest gives only $120$.`),
    },
    ideas: [b(R`Mỗi năm số tiền nhân với $(1+r)$.`, R`Each year the money is multiplied by $(1+r)$.`), b(R`Lãi nhập gốc nên năm sau lãi lớn hơn năm trước.`, R`Interest joins the principal, so each year's interest is bigger.`)],
    rebuild: b(R`Tính tay một hai năm đầu, thấy mỗi năm nhân thêm $(1+r)$.`, R`Work out the first year or two by hand and see the extra factor $(1+r)$ each year.`),
    checks: [["100*(1+Rational(10,100))**2", "121"]],
    traps: [["100*(1+2*Rational(10,100))", "121"]],
  },
  {
    id: "to-hop",
    level: "thpt",
    name: b("Số tổ hợp", "Combinations"),
    tex: R`C_n^k=\frac{n!}{k!(n-k)!}`,
    book: ["Tổ hợp và xác suất|Đếm"],
    story: b(
      R`Chọn $3$ bạn vào đội trực nhật thì không quan trọng ai đứng trước. Mẹo là đếm như khi có thứ tự (dễ đếm), rồi chia cho số lần mỗi nhóm bị đếm lặp.`,
      R`When picking $3$ classmates for cleaning duty, order does not matter. The trick: count as if order mattered (easy), then divide by how many times each group was counted.`,
    ),
    steps: [
      step(
        b(R`Chọn $k$ bạn trong $n$ bạn và xếp theo thứ tự nhất, nhì, ba. Có bao nhiêu cách?`, R`Choose $k$ of $n$ classmates and rank them first, second, third. How many ways?`),
        b(R`$A_n^k=n(n-1)\cdots(n-k+1)=\frac{n!}{(n-k)!}$`, R`$A_n^k=n(n-1)\cdots(n-k+1)=\frac{n!}{(n-k)!}$`),
        b(R`Chỗ thứ nhất có $n$ lựa chọn, chỗ thứ hai còn $n-1$, cứ thế giảm dần.`, R`The first place has $n$ options, the second $n-1$, and so on.`),
        [b(R`$n^k$`, R`$n^k$`), b(R`$n^k$ cho phép chọn một bạn nhiều lần; ở đây đã chọn rồi thì không chọn lại.`, R`$n^k$ lets one person be picked many times; here nobody is picked twice.`)],
        [b(R`$n\cdot k$`, R`$n\cdot k$`), b(R`Các chỗ phải nhân với nhau theo quy tắc nhân, không phải $n$ nhân $k$.`, R`The places multiply together by the product rule, not $n$ times $k$.`)],
      ),
      step(
        b(R`Một nhóm $k$ bạn cố định xuất hiện bao nhiêu lần trong $A_n^k$?`, R`How many times does one fixed group of $k$ appear in $A_n^k$?`),
        b(R`$k!$ lần, bằng số cách xếp $k$ bạn đó.`, R`$k!$ times, the number of ways to order those $k$.`),
        b(R`Cùng một nhóm nhưng mỗi cách xếp thứ tự là một lần đếm.`, R`Same group, but each ordering is counted once.`),
        [b(R`$k$ lần.`, R`$k$ times.`), b(R`Xếp $3$ bạn có $3\cdot2\cdot1=6$ cách chứ không phải $3$.`, R`Ordering $3$ people gives $3\cdot2\cdot1=6$ ways, not $3$.`)],
        [b(R`$1$ lần.`, R`$1$ time.`), b(R`$A_n^k$ đếm có thứ tự, nên một nhóm hiện ra ở mọi thứ tự.`, R`$A_n^k$ counts with order, so a group shows up in every order.`)],
      ),
      step(
        b(R`Suy ra số nhóm không kể thứ tự.`, R`Now find the number of groups without order.`),
        b(R`$C_n^k=\frac{A_n^k}{k!}=\frac{n!}{k!(n-k)!}$`, R`$C_n^k=\frac{A_n^k}{k!}=\frac{n!}{k!(n-k)!}$`),
        b(R`Mỗi nhóm bị đếm $k!$ lần, nên chia cho $k!$.`, R`Each group was counted $k!$ times, so divide by $k!$.`),
        [b(R`$C_n^k=A_n^k\cdot k!$`, R`$C_n^k=A_n^k\cdot k!$`), b(R`Đếm thừa thì phải chia bớt, không nhân thêm.`, R`Overcounting calls for dividing, not multiplying.`)],
        [b(R`$C_n^k=\frac{n!}{k!}$`, R`$C_n^k=\frac{n!}{k!}$`), b(R`Quên $(n-k)!$ có sẵn trong $A_n^k$.`, R`The $(n-k)!$ already in $A_n^k$ was forgotten.`)],
      ),
    ],
    tryIt: {
      ask: b(R`Chọn $3$ bạn trong $5$ bạn, không kể thứ tự. Có bao nhiêu cách?`, R`Choose $3$ of $5$ classmates, order not mattering. How many ways?`),
      answer: 10,
      expr: "binomial(5,3)",
      explain: b(R`Có thứ tự: $5\cdot4\cdot3=60$. Mỗi nhóm bị đếm $3!=6$ lần, nên còn $\frac{60}{6}=10$.`, R`With order: $5\cdot4\cdot3=60$. Each group is counted $3!=6$ times, leaving $\frac{60}{6}=10$.`),
    },
    ideas: [b(R`Đếm có thứ tự trước vì dễ đếm.`, R`Count with order first, because that is easy.`), b(R`Mỗi nhóm bị đếm $k!$ lần nên chia cho $k!$.`, R`Each group is counted $k!$ times, so divide by $k!$.`)],
    rebuild: b(R`Đếm có thứ tự rồi chia cho số cách xếp lại nhóm.`, R`Count with order, then divide by the ways to reorder a group.`),
    checks: [["binomial(5,3)", "5*4*3/factorial(3)"], ["binomial(5,3)", "10"], ["factorial(n)/(factorial(k)*factorial(n-k))", "binomial(n,k)"]],
    traps: [["binomial(5,3)", "5*4*3"]],
  },
  {
    id: "dao-ham-x2",
    level: "thpt",
    name: b("Đạo hàm của $x^2$", "Derivative of $x^2$"),
    tex: R`(x^2)'=2x`,
    book: ["Giải tích|Đạo hàm"],
    story: b(
      R`Một tấm kính vuông cạnh $x$ nở ra một chút, thêm $h$. Diện tích tăng bao nhiêu? Gần như toàn bộ phần tăng là hai dải mỏng dọc hai cạnh, mỗi dải dài $x$. Đó là $2x$.`,
      R`A square pane of side $x$ expands a little, by $h$. How much does the area grow? Almost all of it is two thin strips along two sides, each of length $x$. That is $2x$.`,
    ),
    steps: [
      step(
        b(R`Với $f(x)=x^2$ và một bước nhỏ $h$, $f$ thay đổi bao nhiêu?`, R`For $f(x)=x^2$ and a small step $h$, how much does $f$ change?`),
        b(R`$(x+h)^2-x^2=2xh+h^2$`, R`$(x+h)^2-x^2=2xh+h^2$`),
        b(R`Khai triển $(x+h)^2=x^2+2xh+h^2$ rồi bỏ $x^2$.`, R`Expand $(x+h)^2=x^2+2xh+h^2$ and remove $x^2$.`),
        [b(R`$h^2$`, R`$h^2$`), b(R`$(x+h)^2$ không bằng $x^2+h^2$; thiếu hai dải $xh$.`, R`$(x+h)^2$ is not $x^2+h^2$; the two $xh$ strips are missing.`)],
        [b(R`$2h$`, R`$2h$`), b(R`Phần tăng phải phụ thuộc vào $x$: tấm kính to thì dải dài hơn.`, R`The growth must depend on $x$: a bigger pane has longer strips.`)],
      ),
      step(
        b(R`Chia cho $h$ để được độ dốc trung bình.`, R`Divide by $h$ to get the average slope.`),
        b(R`$\frac{2xh+h^2}{h}=2x+h$`, R`$\frac{2xh+h^2}{h}=2x+h$`),
        b(R`Mỗi số hạng chia cho $h$: $\frac{2xh}{h}=2x$, $\frac{h^2}{h}=h$.`, R`Divide each term by $h$: $\frac{2xh}{h}=2x$, $\frac{h^2}{h}=h$.`),
        [b(R`$2x+h^2$`, R`$2x+h^2$`), b(R`$h^2$ chia cho $h$ được $h$, không còn bình phương.`, R`$h^2$ divided by $h$ is $h$, no longer squared.`)],
        [b(R`$2xh$`, R`$2xh$`), b(R`Đó là phần tăng, chưa chia cho bước $h$.`, R`That is the growth, not yet divided by the step $h$.`)],
      ),
      step(
        b(R`Cho $h$ nhỏ dần về $0$. Độ dốc dần tới đâu?`, R`Let $h$ shrink towards $0$. What does the slope approach?`),
        b(R`Dần tới $2x$, nên $(x^2)'=2x$.`, R`It approaches $2x$, so $(x^2)'=2x$.`),
        b(R`Phần $h$ nhỏ đến mức bỏ qua được, còn $2x$ giữ nguyên.`, R`The $h$ part becomes negligible while $2x$ stays.`),
        [b(R`Bằng $0$ vì $h=0$.`, R`It is $0$ because $h=0$.`), b(R`Ta không đặt $h=0$ (sẽ chia cho $0$); ta xem $2x+h$ tiến tới đâu khi $h$ rất nhỏ.`, R`We never set $h=0$ (that divides by $0$); we watch where $2x+h$ goes as $h$ gets tiny.`)],
        [b(R`Dần tới $x$.`, R`It approaches $x$.`), b(R`Có hai dải dọc hai cạnh chứ không phải một.`, R`There are two strips along two sides, not one.`)],
      ),
    ],
    tryIt: {
      ask: b(R`Độ dốc của $y=x^2$ tại $x=3$ bằng bao nhiêu?`, R`What is the slope of $y=x^2$ at $x=3$?`),
      answer: 6,
      expr: "diff(x**2,x).subs(x,3)",
      explain: b(R`$2\cdot3=6$. Thử bằng số: $\frac{3{,}01^2-9}{0{,}01}$ gần bằng $6$.`, R`$2\cdot3=6$. Numerically: $\frac{3.01^2-9}{0.01}$ is close to $6$.`),
    },
    ideas: [b(R`Phần tăng là $2xh+h^2$.`, R`The growth is $2xh+h^2$.`), b(R`Chia cho $h$ rồi cho $h$ rất nhỏ, còn lại $2x$.`, R`Divide by $h$ and let $h$ be tiny; $2x$ remains.`)],
    rebuild: b(R`Vẽ hình vuông nở thêm $h$: hai dải dài $x$ và một ô góc tí hon.`, R`Draw the square growing by $h$: two strips of length $x$ and a tiny corner.`),
    checks: [["limit(((x+h)**2-x**2)/h,h,0)", "2*x"], ["expand((x+h)**2-x**2)", "2*x*h+h**2"], ["diff(x**2,x).subs(x,3)", "6"]],
    traps: [["expand((x+h)**2-x**2)", "h**2"]],
  },
  {
    id: "sin-cos",
    level: "thpt",
    name: b("Hệ thức $\\sin^2+\\cos^2=1$", "The identity $\\sin^2+\\cos^2=1$"),
    tex: R`\sin^2\alpha+\cos^2\alpha=1`,
    book: ["Lượng giác|Cơ bản"],
    story: b(
      R`Đi một vòng trên vòng đu quay bán kính $1$. Dù cabin ở đâu, khoảng cách tới trục quay luôn là $1$. Viết khoảng cách đó bằng Pythagore là ra hệ thức.`,
      R`Ride a Ferris wheel of radius $1$. Wherever your cabin is, it is always $1$ from the axle. Writing that distance with Pythagoras gives the identity.`,
    ),
    steps: [
      step(
        b(R`Trên đường tròn đơn vị, điểm ứng với góc $\alpha$ có tọa độ gì?`, R`On the unit circle, what are the coordinates of the point at angle $\alpha$?`),
        b(R`$(\cos\alpha;\ \sin\alpha)$`, R`$(\cos\alpha,\ \sin\alpha)$`),
        b(R`Đó chính là định nghĩa: hoành độ là cos, tung độ là sin.`, R`That is the definition: cosine is the horizontal coordinate and sine is the vertical one.`),
        [b(R`$(\sin\alpha;\ \cos\alpha)$`, R`$(\sin\alpha,\ \cos\alpha)$`), b(R`Với $\alpha=0$ điểm là $(1;\ 0)$, nên hoành độ là $\cos0=1$.`, R`At $\alpha=0$ the point is $(1,\ 0)$, so the horizontal coordinate is $\cos0=1$.`)],
        [b(R`$(\alpha;\ \alpha)$`, R`$(\alpha,\ \alpha)$`), b(R`Góc không phải tọa độ; điểm luôn nằm trên đường tròn bán kính $1$.`, R`An angle is not a coordinate; the point always lies on the radius-$1$ circle.`)],
      ),
      step(
        b(R`Điểm đó cách gốc $O$ bao xa?`, R`How far is that point from the origin $O$?`),
        b(R`Đúng $1$, vì nó nằm trên đường tròn bán kính $1$.`, R`Exactly $1$, because it lies on the circle of radius $1$.`),
        b(R`Mọi điểm trên đường tròn cách tâm bằng bán kính.`, R`Every point on a circle is one radius from the centre.`),
        [b(R`Bằng $\alpha$.`, R`It is $\alpha$.`), b(R`$\alpha$ là góc quay, không phải khoảng cách.`, R`$\alpha$ is the turning angle, not a distance.`)],
        [b(R`Bằng $\cos\alpha+\sin\alpha$.`, R`It is $\cos\alpha+\sin\alpha$.`), b(R`Khoảng cách không phải tổng hai tọa độ; nó dùng Pythagore.`, R`Distance is not the sum of the coordinates; it uses Pythagoras.`)],
      ),
      step(
        b(R`Viết Pythagore cho khoảng cách đó.`, R`Write Pythagoras for that distance.`),
        b(R`$\cos^2\alpha+\sin^2\alpha=1$`, R`$\cos^2\alpha+\sin^2\alpha=1$`),
        b(R`Bình phương khoảng cách bằng tổng bình phương hai tọa độ, và bằng $1^2$.`, R`The squared distance is the sum of the squared coordinates, and it equals $1^2$.`),
        [b(R`$\cos\alpha+\sin\alpha=1$`, R`$\cos\alpha+\sin\alpha=1$`), b(R`Thử $\alpha=45^\circ$: tổng bằng $\sqrt2$, lớn hơn $1$.`, R`Try $\alpha=45^\circ$: the sum is $\sqrt2$, more than $1$.`)],
        [b(R`$\cos^2\alpha-\sin^2\alpha=1$`, R`$\cos^2\alpha-\sin^2\alpha=1$`), b(R`Thử $\alpha=90^\circ$: được $0-1=-1$.`, R`Try $\alpha=90^\circ$: it gives $0-1=-1$.`)],
      ),
    ],
    tryIt: {
      ask: b(R`Góc $\alpha$ nhọn và $\sin\alpha=\frac{3}{5}$. Tính $\cos\alpha$.`, R`The angle $\alpha$ is acute and $\sin\alpha=\frac{3}{5}$. Find $\cos\alpha$.`),
      answer: 0.8,
      expr: "sqrt(1-Rational(3,5)**2)",
      explain: b(R`$\cos^2\alpha=1-\frac{9}{25}=\frac{16}{25}$, góc nhọn nên $\cos\alpha=\frac{4}{5}$. Đó là tam giác $3$, $4$, $5$.`, R`$\cos^2\alpha=1-\frac{9}{25}=\frac{16}{25}$, and the angle is acute, so $\cos\alpha=\frac{4}{5}$. It is the $3$, $4$, $5$ triangle.`),
    },
    ideas: [b(R`Điểm $(\cos\alpha;\ \sin\alpha)$ nằm trên đường tròn bán kính $1$.`, R`The point $(\cos\alpha,\ \sin\alpha)$ lies on the radius-$1$ circle.`), b(R`Pythagore cho khoảng cách tới tâm bằng $1$.`, R`Pythagoras says its distance to the centre is $1$.`)],
    rebuild: b(R`Vẽ đường tròn đơn vị và một tam giác vuông bên trong.`, R`Draw the unit circle with a right triangle inside.`),
    checks: [["cos(t)**2+sin(t)**2", "1"], ["sqrt(1-Rational(3,5)**2)", "Rational(4,5)"]],
    traps: [["cos(pi/4)+sin(pi/4)", "1"]],
  },
  {
    id: "doi-co-so",
    level: "thpt",
    name: b("Đổi cơ số logarit", "Change of base for logarithms"),
    tex: R`\log_a b=\frac{\log_c b}{\log_c a}`,
    book: ["Đại số|Mũ và logarit"],
    story: b(
      R`Logarit chỉ là một câu hỏi: "$a$ mũ mấy thì bằng $b$?". Đặt tên cho câu trả lời rồi dùng một loại log khác để gỡ số mũ xuống.`,
      R`A logarithm is just a question: "$a$ to what power gives $b$?". Give the answer a name, then use another log to bring the exponent down.`,
    ),
    steps: [
      step(
        b(R`Gọi $x=\log_a b$. Viết lại mà không dùng log.`, R`Let $x=\log_a b$. Rewrite it without logs.`),
        b(R`$a^x=b$`, R`$a^x=b$`),
        b(R`$\log_a b$ là số mũ cần đặt lên $a$ để được $b$.`, R`$\log_a b$ is the exponent to put on $a$ to get $b$.`),
        [b(R`$x^a=b$`, R`$x^a=b$`), b(R`$x$ là số mũ, không phải cơ số.`, R`$x$ is the exponent, not the base.`)],
        [b(R`$b^x=a$`, R`$b^x=a$`), b(R`Cơ số là $a$; câu hỏi là $a$ mũ mấy ra $b$.`, R`The base is $a$; the question is what power of $a$ gives $b$.`)],
      ),
      step(
        b(R`Lấy $\log_c$ hai vế.`, R`Take $\log_c$ of both sides.`),
        b(R`$x\log_c a=\log_c b$`, R`$x\log_c a=\log_c b$`),
        b(R`Log của một lũy thừa: số mũ ra phía trước thành phép nhân.`, R`The log of a power: the exponent comes to the front as a factor.`),
        [b(R`$x+\log_c a=\log_c b$`, R`$x+\log_c a=\log_c b$`), b(R`Số mũ ra trước thành phép nhân, không phải phép cộng.`, R`The exponent comes out as a product, not a sum.`)],
        [b(R`$\log_c(ax)=\log_c b$`, R`$\log_c(ax)=\log_c b$`), b(R`$a^x$ không phải $a$ nhân $x$.`, R`$a^x$ is not $a$ times $x$.`)],
      ),
      step(
        b(R`Tìm $x$.`, R`Solve for $x$.`),
        b(R`$x=\frac{\log_c b}{\log_c a}$`, R`$x=\frac{\log_c b}{\log_c a}$`),
        b(R`Chia hai vế cho $\log_c a$, khác $0$ vì $a\ne1$.`, R`Divide by $\log_c a$, which is not $0$ because $a\ne1$.`),
        [b(R`$x=\frac{\log_c a}{\log_c b}$`, R`$x=\frac{\log_c a}{\log_c b}$`), b(R`Bị lật ngược. Thử $\log_2 8$: đúng phải ra $3$, bản lật ra $\frac{1}{3}$.`, R`Upside down. Try $\log_2 8$: it must be $3$, and the flipped one gives $\frac{1}{3}$.`)],
        [b(R`$x=\log_c b-\log_c a$`, R`$x=\log_c b-\log_c a$`), b(R`Đó là $\log_c\frac{b}{a}$, một số khác.`, R`That is $\log_c\frac{b}{a}$, a different number.`)],
      ),
    ],
    tryIt: {
      ask: b(R`Tính $\log_4 8$.`, R`Compute $\log_4 8$.`),
      answer: 1.5,
      expr: "log(8)/log(4)",
      explain: b(R`Đổi về cơ số $2$: $\frac{\log_2 8}{\log_2 4}=\frac{3}{2}$. Kiểm: $4^{3/2}=8$.`, R`Switch to base $2$: $\frac{\log_2 8}{\log_2 4}=\frac{3}{2}$. Check: $4^{3/2}=8$.`),
    },
    ideas: [b(R`Đặt $x=\log_a b$ nghĩa là $a^x=b$.`, R`Setting $x=\log_a b$ means $a^x=b$.`), b(R`Lấy log cơ số khác để đưa $x$ xuống rồi chia.`, R`Take another log to bring $x$ down, then divide.`)],
    rebuild: b(R`Thử với số dễ: $\log_2 8=3$ thì $\frac{\log 8}{\log 2}$ cũng phải bằng $3$, nên log của $b$ ở trên.`, R`Test an easy case: $\log_2 8=3$, so $\frac{\log 8}{\log 2}$ must also be $3$; the log of $b$ is on top.`),
    checks: [["log(8)/log(4)", "Rational(3,2)"], ["4**Rational(3,2)", "8"], ["log(81)/log(3)", "4"]],
    traps: [["log(4)/log(8)", "Rational(3,2)"]],
  },
  {
    id: "xac-suat-dieu-kien",
    level: "thpt",
    name: b("Xác suất có điều kiện", "Conditional probability"),
    tex: R`P(A|B)=\frac{P(AB)}{P(B)}`,
    book: ["Tổ hợp và xác suất|Bayes"],
    story: b(
      R`Hình dung $100$ người đứng trong sân. Khi biết người được chọn có $B$, ta đuổi những người không có $B$ ra khỏi sân. Xác suất mới chỉ đếm trong số người còn lại.`,
      R`Picture $100$ people in a yard. Once we know the chosen person has $B$, everyone without $B$ leaves the yard. The new probability counts only among those left.`,
    ),
    steps: [
      step(
        b(R`Biết người được chọn có $B$. Ta chỉ còn xét nhóm nào?`, R`We know the chosen person has $B$. Which group is left to consider?`),
        b(R`Chỉ nhóm có $B$, khoảng $100P(B)$ người.`, R`Only the $B$ group, about $100P(B)$ people.`),
        b(R`Điều đã biết thu nhỏ không gian mẫu xuống còn nhóm $B$.`, R`What we know shrinks the sample space to the $B$ group.`),
        [b(R`Vẫn cả $100$ người.`, R`Still all $100$ people.`), b(R`Người không có $B$ không thể là người được chọn nữa.`, R`Someone without $B$ can no longer be the chosen person.`)],
        [b(R`Nhóm có $A$.`, R`The $A$ group.`), b(R`Điều đã biết là $B$, chưa biết gì về $A$.`, R`What we know is $B$; nothing is known about $A$ yet.`)],
      ),
      step(
        b(R`Trong nhóm đó, những ai có $A$?`, R`Inside that group, who has $A$?`),
        b(R`Những người có cả $A$ và $B$, khoảng $100P(AB)$ người.`, R`Those with both $A$ and $B$, about $100P(AB)$ people.`),
        b(R`Người có $A$ mà không có $B$ đã ra khỏi sân.`, R`People with $A$ but not $B$ have left the yard.`),
        [b(R`Mọi người có $A$, khoảng $100P(A)$ người.`, R`Everyone with $A$, about $100P(A)$ people.`), b(R`Trong đó có cả người không có $B$, họ đã bị loại.`, R`That includes people without $B$, who were removed.`)],
        [b(R`Không ai cả.`, R`Nobody.`), b(R`Chỉ đúng khi $A$ và $B$ không thể cùng xảy ra.`, R`Only true when $A$ and $B$ cannot happen together.`)],
      ),
      step(
        b(R`Viết tỉ lệ.`, R`Write the ratio.`),
        b(R`$P(A|B)=\frac{100P(AB)}{100P(B)}=\frac{P(AB)}{P(B)}$`, R`$P(A|B)=\frac{100P(AB)}{100P(B)}=\frac{P(AB)}{P(B)}$`),
        b(R`Số người thuận lợi chia cho số người còn trong sân; $100$ giản ước.`, R`Favourable people over people still in the yard; the $100$ cancels.`),
        [b(R`$\frac{P(AB)}{P(A)}$`, R`$\frac{P(AB)}{P(A)}$`), b(R`Đó là $P(B|A)$: chia cho nhóm $A$.`, R`That is $P(B|A)$: it divides by the $A$ group.`)],
        [b(R`$P(AB)$`, R`$P(AB)$`), b(R`Chưa chia cho cỡ của nhóm $B$, vẫn đang đếm trên cả sân.`, R`It has not been divided by the size of $B$; it still counts over the whole yard.`)],
      ),
    ],
    tryIt: {
      ask: b(R`Lớp $40$ bạn: $10$ bạn đeo kính, $4$ bạn vừa đeo kính vừa thích Toán. Chọn một bạn đeo kính. Xác suất bạn đó thích Toán?`, R`A class of $40$: $10$ wear glasses and $4$ both wear glasses and like maths. A student with glasses is picked. What is the chance they like maths?`),
      answer: 0.4,
      expr: "Rational(4,40)/Rational(10,40)",
      explain: b(R`Chỉ còn $10$ bạn đeo kính, trong đó $4$ bạn thích Toán: $\frac{4}{10}$. Công thức: $\frac{4/40}{10/40}$, cũng ra $\frac{2}{5}$.`, R`Only the $10$ with glasses remain, and $4$ of them like maths: $\frac{4}{10}$. The formula $\frac{4/40}{10/40}$ also gives $\frac{2}{5}$.`),
    },
    ideas: [b(R`Biết $B$ thì chỉ đếm trong nhóm $B$.`, R`Knowing $B$ means counting only inside $B$.`), b(R`Trong nhóm $B$, người có $A$ là người có cả $A$ và $B$.`, R`Inside $B$, those with $A$ are those with both $A$ and $B$.`)],
    rebuild: b(R`Đổi sang số người: thuận lợi chia cho số người còn lại sau khi biết $B$.`, R`Switch to head counts: favourable over who is left once $B$ is known.`),
    checks: [["Rational(4,40)/Rational(10,40)", "Rational(2,5)"]],
    traps: [["Rational(4,40)/Rational(40,40)", "Rational(2,5)"]],
  },
];

export const whyById: Record<string, WhyFormula> = Object.fromEntries(WHY_FORMULAS.map((item) => [item.id, item]));

/** Các bài "Vì sao đúng?" gắn với một mục trong sổ công thức. */
export function whyForBook(group: string, name: string): WhyFormula[] {
  const key = `${group}|${name}`;
  return WHY_FORMULAS.filter((item) => item.book.includes(key));
}

/** Thứ tự ba lựa chọn cố định theo bài và bước, để mỗi lần mở không nhảy lung tung nhưng đáp án đúng không luôn ở đầu. */
export function choiceOrder(id: string, stepIndex: number): [number, number, number] {
  let h = stepIndex * 7;
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const orders: [number, number, number][] = [[0, 1, 2], [1, 0, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [2, 1, 0]];
  return orders[h % orders.length]!;
}
