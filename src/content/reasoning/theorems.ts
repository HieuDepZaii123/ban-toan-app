import type { CardId } from "../cards.ts";

const R = String.raw;

/** Một đoạn chữ hai thứ tiếng. Công thức viết trong $…$ để MathText dựng bằng KaTeX. */
export type Bi = { vi: string; en: string };
export type Reasoned = { say: Bi; why: Bi };

export type BoPractice = {
  mcq: { q: Bi; options: [string, string, string, string]; answer: 0 | 1 | 2 | 3; why: Bi };
  tf: { stem: Bi; items: [TfItem, TfItem, TfItem, TfItem] };
  short: { q: Bi; answer: number; why: Bi };
};
type TfItem = { text: Bi; truth: boolean; why: Bi };

/**
 * Một định lý theo khuôn bốn bước bạn đã duyệt ở bài mẫu Cô-si:
 * thấy (trực giác) → nói chính xác → chứng minh có lý do từng bước → dùng (ví dụ, lỗi hay gặp, luyện theo cấu trúc đề).
 */
export type TheoremReasoning = {
  topic: CardId;
  title: Bi;
  see: Bi;
  /** Bài có hình kéo được riêng (Cô-si); các bài khác chỉ tới phòng thí nghiệm của chuyên đề. */
  figure?: "am-gm";
  statement: Bi;
  words: Bi[];
  proof: Reasoned[];
  bridge: Bi;
  example: { title: Bi; steps: Reasoned[] };
  traps: Bi[];
  practice: BoPractice;
};

export const THEOREMS: TheoremReasoning[] = [
  {
    topic: "ineq",
    title: { vi: "Bất đẳng thức Cô-si cho hai số", en: "The AM–GM inequality for two numbers" },
    figure: "am-gm",
    see: {
      vi: R`Bốn hình chữ nhật $a\times b$ xoay quanh nhau thành một hình vuông cạnh $a+b$, chừa một lỗ vuông cạnh $|a-b|$ ở giữa. Diện tích lỗ không bao giờ âm, nên bốn hình chữ nhật không bao giờ vượt hình vuông lớn, và lỗ biến mất đúng khi $a=b$.`,
      en: R`Four $a\times b$ rectangles turned around each other make a square of side $a+b$ with a square hole of side $|a-b|$ in the middle. The hole never has negative area, so the four rectangles never exceed the big square, and the hole disappears exactly when $a=b$.`,
    },
    statement: {
      vi: R`Với mọi $a\ge 0$, $b\ge 0$: $\dfrac{a+b}{2}\ge\sqrt{ab}$. Dấu bằng xảy ra khi và chỉ khi $a=b$.`,
      en: R`For all $a\ge 0$, $b\ge 0$: $\dfrac{a+b}{2}\ge\sqrt{ab}$, with equality if and only if $a=b$.`,
    },
    words: [
      { vi: R`**không âm**: để $\sqrt{ab}$ có nghĩa và để đặt được $x=\sqrt a$, $y=\sqrt b$.`, en: R`**non-negative**: so that $\sqrt{ab}$ makes sense and we can set $x=\sqrt a$, $y=\sqrt b$.` },
      { vi: R`**khi và chỉ khi**: có dấu bằng thì $a=b$. Chiều này mới là chiều dùng để tìm giá trị lớn nhất, nhỏ nhất.`, en: R`**if and only if**: equality forces $a=b$. That direction is the one used to find a maximum or minimum.` },
    ],
    proof: [
      { say: { vi: R`Đặt $x=\sqrt a$, $y=\sqrt b$, khi đó $x,y\ge 0$, $x^2=a$, $y^2=b$, $xy=\sqrt{ab}$.`, en: R`Let $x=\sqrt a$, $y=\sqrt b$. Then $x,y\ge 0$, $x^2=a$, $y^2=b$, $xy=\sqrt{ab}$.` }, why: { vi: "Đây là chỗ cần điều kiện không âm.", en: "This is where non-negativity is needed." } },
      { say: { vi: R`$(x-y)^2\ge 0$.`, en: R`$(x-y)^2\ge 0$.` }, why: { vi: "Bình phương của một số thực không âm. Đây chính là lỗ hổng trong hình.", en: "A real square is never negative. This is the hole in the picture." } },
      { say: { vi: R`$x^2-2xy+y^2\ge 0 \Rightarrow a+b\ge 2\sqrt{ab} \Rightarrow \dfrac{a+b}{2}\ge\sqrt{ab}$.`, en: R`$x^2-2xy+y^2\ge 0 \Rightarrow a+b\ge 2\sqrt{ab} \Rightarrow \dfrac{a+b}{2}\ge\sqrt{ab}$.` }, why: { vi: "Khai triển hằng đẳng thức, chuyển vế, chia cho số dương 2.", en: "Expand, move a term across, divide by the positive number 2." } },
      { say: { vi: R`Dấu bằng $\iff (x-y)^2=0 \iff \sqrt a=\sqrt b \iff a=b$.`, en: R`Equality $\iff (x-y)^2=0 \iff \sqrt a=\sqrt b \iff a=b$.` }, why: { vi: "Các bước đều tương đương, và căn bậc hai đồng biến trên $[0;+\\infty)$.", en: "Every step is reversible, and the square root is increasing on $[0;+\\infty)$." } },
    ],
    bridge: {
      vi: R`Hình nói $(a+b)^2-4ab=(a-b)^2\ge 0$, chứng minh nói $(x-y)^2\ge 0$. Cả hai cùng dựa trên một điều: bình phương thì không âm.`,
      en: R`The picture says $(a+b)^2-4ab=(a-b)^2\ge 0$; the proof says $(x-y)^2\ge 0$. Both rest on one fact: a square is never negative.`,
    },
    example: {
      title: { vi: "Vườn chữ nhật với 40 m lưới", en: "A rectangular garden with 40 m of fence" },
      steps: [
        { say: { vi: R`Hai cạnh $a,b>0$, chu vi $2(a+b)=40$ nên $a+b=20$.`, en: R`Sides $a,b>0$ with perimeter $2(a+b)=40$, so $a+b=20$.` }, why: { vi: "Cho tổng, hỏi lớn nhất của tích: đúng dạng Cô-si.", en: "A fixed sum and the largest product: the AM–GM shape." } },
        { say: { vi: R`$ab\le\left(\dfrac{a+b}{2}\right)^2=100$.`, en: R`$ab\le\left(\dfrac{a+b}{2}\right)^2=100$.` }, why: { vi: "Bình phương hai vế không âm của bất đẳng thức.", en: "Square both non-negative sides." } },
        { say: { vi: R`Dấu bằng tại $a=b=10$, nên diện tích lớn nhất là $100\text{ m}^2$.`, en: R`Equality at $a=b=10$, so the largest area is $100\text{ m}^2$.` }, why: { vi: "Phải chỉ ra dấu bằng xảy ra được thì 100 mới là giá trị lớn nhất.", en: "Showing equality can happen is what makes 100 the maximum, not just a bound." } },
      ],
    },
    traps: [
      { vi: R`Bỏ điều kiện không âm: với $a=b=-1$ thì $\frac{a+b}{2}=-1<1=\sqrt{ab}$.`, en: R`Dropping non-negativity: with $a=b=-1$, $\frac{a+b}{2}=-1<1=\sqrt{ab}$.` },
      { vi: R`Dấu bằng nằm ngoài miền: trên $[2;+\infty)$, $x+\frac1x$ nhỏ nhất bằng $\frac52$ tại $x=2$, không phải 2.`, en: R`Equality outside the domain: on $[2;+\infty)$, the least value of $x+\frac1x$ is $\frac52$ at $x=2$, not 2.` },
    ],
    practice: {
      mcq: { q: { vi: R`Giá trị nhỏ nhất của $f(x)=x+\dfrac{9}{x}$ trên $(0;+\infty)$ bằng`, en: R`The least value of $f(x)=x+\dfrac{9}{x}$ on $(0;+\infty)$ is` }, options: ["3", "6", "9", "10"], answer: 1, why: { vi: R`$x+\frac9x\ge 2\sqrt9=6$, dấu bằng tại $x=3$.`, en: R`$x+\frac9x\ge 2\sqrt9=6$, with equality at $x=3$.` } },
      tf: {
        stem: { vi: R`Cho hai số dương $a,b$ với $a+b=6$.`, en: R`Let $a,b$ be positive with $a+b=6$.` },
        items: [
          { text: { vi: R`$ab\le 9$.`, en: R`$ab\le 9$.` }, truth: true, why: { vi: R`$ab\le\left(\frac{a+b}{2}\right)^2=9$.`, en: R`$ab\le\left(\frac{a+b}{2}\right)^2=9$.` } },
          { text: { vi: R`$ab=9$ khi và chỉ khi $a=b=3$.`, en: R`$ab=9$ if and only if $a=b=3$.` }, truth: true, why: { vi: "Dấu bằng cần $a=b$.", en: "Equality needs $a=b$." } },
          { text: { vi: R`Với mọi số thực $a,b$: $a+b\ge 2\sqrt{ab}$.`, en: R`For all real $a,b$: $a+b\ge 2\sqrt{ab}$.` }, truth: false, why: { vi: R`Cần $a,b\ge 0$; $a=b=-1$ là phản ví dụ.`, en: R`It needs $a,b\ge 0$; $a=b=-1$ is a counterexample.` } },
          { text: { vi: R`$a^2+b^2\ge 18$.`, en: R`$a^2+b^2\ge 18$.` }, truth: true, why: { vi: R`$a^2+b^2=36-2ab\ge 18$.`, en: R`$a^2+b^2=36-2ab\ge 18$.` } },
        ],
      },
      short: { q: { vi: R`Mảnh đất chữ nhật diện tích $36\text{ m}^2$. Chu vi nhỏ nhất là bao nhiêu mét?`, en: R`A rectangular plot has area $36\text{ m}^2$. What is the least perimeter in metres?` }, answer: 24, why: { vi: R`$a+b\ge 2\sqrt{36}=12$, chu vi $\ge 24$, dấu bằng khi là hình vuông cạnh 6.`, en: R`$a+b\ge 2\sqrt{36}=12$, so the perimeter is at least 24, reached by the 6 m square.` } },
    },
  },
  {
    topic: "quadratic",
    title: { vi: "Công thức nghiệm của phương trình bậc hai", en: "The quadratic formula" },
    see: {
      vi: R`Nghiệm của $ax^2+bx+c=0$ là chỗ parabol $y=ax^2+bx+c$ cắt trục hoành. Đẩy parabol lên hoặc xuống thì số giao điểm đổi từ 2 sang 1 rồi 0. Thử kéo hệ số ở phòng thí nghiệm bên dưới. Con số quyết định chuyện đó chính là $\Delta=b^2-4ac$.`,
      en: R`The roots of $ax^2+bx+c=0$ are where the parabola $y=ax^2+bx+c$ meets the $x$-axis. Push the parabola up or down and the count of crossings goes from 2 to 1 to 0. Try the coefficients in the lab below. The number that decides this is $\Delta=b^2-4ac$.`,
    },
    statement: {
      vi: R`Cho $ax^2+bx+c=0$ với $a\neq 0$ và $\Delta=b^2-4ac$. Nếu $\Delta<0$: vô nghiệm thực. Nếu $\Delta=0$: nghiệm kép $x=-\dfrac{b}{2a}$. Nếu $\Delta>0$: hai nghiệm $x=\dfrac{-b\pm\sqrt\Delta}{2a}$.`,
      en: R`Let $ax^2+bx+c=0$ with $a\neq 0$ and $\Delta=b^2-4ac$. If $\Delta<0$: no real root. If $\Delta=0$: a double root $x=-\dfrac{b}{2a}$. If $\Delta>0$: two roots $x=\dfrac{-b\pm\sqrt\Delta}{2a}$.`,
    },
    words: [
      { vi: R`**$a\neq 0$**: nếu $a=0$ thì đây là phương trình bậc nhất, không có $\Delta$.`, en: R`**$a\neq 0$**: if $a=0$ the equation is linear and has no $\Delta$.` },
      { vi: R`**nghiệm thực**: $\Delta<0$ không có nghĩa là “không giải được”, chỉ là không có số thực nào thỏa.`, en: R`**real root**: $\Delta<0$ doesn't mean "unsolvable", only that no real number works.` },
    ],
    proof: [
      { say: { vi: R`Chia hai vế cho $a$: $x^2+\dfrac ba x+\dfrac ca=0$.`, en: R`Divide by $a$: $x^2+\dfrac ba x+\dfrac ca=0$.` }, why: { vi: R`Được vì $a\neq 0$, và chia cho số khác 0 không làm mất hay thêm nghiệm.`, en: R`Allowed since $a\neq 0$; dividing by a non-zero number neither loses nor adds roots.` } },
      { say: { vi: R`Thêm bớt $\dfrac{b^2}{4a^2}$: $\left(x+\dfrac{b}{2a}\right)^2=\dfrac{b^2-4ac}{4a^2}=\dfrac{\Delta}{4a^2}$.`, en: R`Complete the square: $\left(x+\dfrac{b}{2a}\right)^2=\dfrac{b^2-4ac}{4a^2}=\dfrac{\Delta}{4a^2}$.` }, why: { vi: "Biến vế trái thành một bình phương để chỉ còn một chỗ có $x$.", en: "Turning the left side into one square leaves $x$ in a single place." } },
      { say: { vi: R`$4a^2>0$ nên vế phải cùng dấu với $\Delta$. Nếu $\Delta<0$, một bình phương không thể âm: vô nghiệm.`, en: R`$4a^2>0$, so the right side has the sign of $\Delta$. If $\Delta<0$, a square can't be negative: no root.` }, why: { vi: "Đây là lý do $\\Delta$ quyết định số nghiệm.", en: "This is why $\\Delta$ decides the number of roots." } },
      { say: { vi: R`Nếu $\Delta\ge 0$: $x+\dfrac{b}{2a}=\pm\dfrac{\sqrt\Delta}{2a}$, tức $x=\dfrac{-b\pm\sqrt\Delta}{2a}$; khi $\Delta=0$ hai giá trị trùng nhau.`, en: R`If $\Delta\ge 0$: $x+\dfrac{b}{2a}=\pm\dfrac{\sqrt\Delta}{2a}$, so $x=\dfrac{-b\pm\sqrt\Delta}{2a}$; when $\Delta=0$ both coincide.` }, why: { vi: R`$\sqrt{4a^2}=2|a|$, nhưng dấu $\pm$ đã gồm cả hai dấu nên viết được $2a$.`, en: R`$\sqrt{4a^2}=2|a|$, but the $\pm$ already covers both signs, so $2a$ will do.` } },
    ],
    bridge: {
      vi: R`Cộng và nhân hai nghiệm trong công thức được ngay định lý Vi-ét: $x_1+x_2=-\dfrac ba$, $x_1x_2=\dfrac ca$. Đỉnh parabol có hoành độ $-\dfrac{b}{2a}$, đúng là trung điểm hai nghiệm.`,
      en: R`Adding and multiplying the two roots gives Vieta's formulas: $x_1+x_2=-\dfrac ba$, $x_1x_2=\dfrac ca$. The vertex sits at $x=-\dfrac{b}{2a}$, the midpoint of the roots.`,
    },
    example: {
      title: { vi: R`Giải $2x^2-3x-2=0$`, en: R`Solve $2x^2-3x-2=0$` },
      steps: [
        { say: { vi: R`$a=2$, $b=-3$, $c=-2$, $\Delta=9+16=25>0$.`, en: R`$a=2$, $b=-3$, $c=-2$, $\Delta=9+16=25>0$.` }, why: { vi: "Giữ dấu của $b$ và $c$ khi thay.", en: "Keep the signs of $b$ and $c$." } },
        { say: { vi: R`$x=\dfrac{3\pm 5}{4}$, nên $x_1=2$, $x_2=-\dfrac12$.`, en: R`$x=\dfrac{3\pm 5}{4}$, so $x_1=2$, $x_2=-\dfrac12$.` }, why: { vi: R`$-b=3$ và $\sqrt{25}=5$.`, en: R`$-b=3$ and $\sqrt{25}=5$.` } },
        { say: { vi: R`Kiểm bằng Vi-ét: $2-\frac12=\frac32=-\frac{b}{a}$ và $2\cdot\left(-\frac12\right)=-1=\frac ca$.`, en: R`Check with Vieta: $2-\frac12=\frac32=-\frac{b}{a}$ and $2\cdot\left(-\frac12\right)=-1=\frac ca$.` }, why: { vi: "Một phép thử nhanh thay cho việc thế lại.", en: "A quick check instead of substituting back." } },
      ],
    },
    traps: [
      { vi: R`Bài có tham số $mx^2+\dots=0$: quên xét riêng $m=0$, khi đó phương trình là bậc nhất.`, en: R`With a parameter, $mx^2+\dots=0$: forgetting the case $m=0$, where the equation is linear.` },
      { vi: R`Chia hai vế cho $x$: $x^2=3x\Rightarrow x=3$ làm mất nghiệm $x=0$. Chuyển vế rồi đặt nhân tử: $x(x-3)=0$.`, en: R`Dividing by $x$: $x^2=3x\Rightarrow x=3$ loses the root $x=0$. Move terms and factor: $x(x-3)=0$.` },
    ],
    practice: {
      mcq: { q: { vi: R`Phương trình $x^2-4x+m=0$ có hai nghiệm phân biệt khi và chỉ khi`, en: R`The equation $x^2-4x+m=0$ has two distinct roots if and only if` }, options: ["m < 4", "m > 4", "m ≤ 4", "m = 4"], answer: 0, why: { vi: R`$\Delta=16-4m>0\iff m<4$.`, en: R`$\Delta=16-4m>0\iff m<4$.` } },
      tf: {
        stem: { vi: R`Cho phương trình $x^2-6x+5=0$.`, en: R`Consider $x^2-6x+5=0$.` },
        items: [
          { text: { vi: R`$\Delta=16$.`, en: R`$\Delta=16$.` }, truth: true, why: { vi: R`$36-20=16$.`, en: R`$36-20=16$.` } },
          { text: { vi: "Phương trình có hai nghiệm phân biệt.", en: "The equation has two distinct roots." }, truth: true, why: { vi: R`$\Delta>0$; hai nghiệm là 1 và 5.`, en: R`$\Delta>0$; the roots are 1 and 5.` } },
          { text: { vi: "Tổng hai nghiệm bằng $-6$.", en: "The sum of the roots is $-6$." }, truth: false, why: { vi: R`$x_1+x_2=-\frac ba=6$.`, en: R`$x_1+x_2=-\frac ba=6$.` } },
          { text: { vi: "Tích hai nghiệm bằng 5.", en: "The product of the roots is 5." }, truth: true, why: { vi: R`$x_1x_2=\frac ca=5$.`, en: R`$x_1x_2=\frac ca=5$.` } },
        ],
      },
      short: { q: { vi: R`Nghiệm lớn hơn của phương trình $x^2-x-6=0$ bằng bao nhiêu?`, en: R`What is the larger root of $x^2-x-6=0$?` }, answer: 3, why: { vi: R`$\Delta=25$, $x=\frac{1\pm5}{2}$, hai nghiệm là 3 và $-2$.`, en: R`$\Delta=25$, $x=\frac{1\pm5}{2}$, roots 3 and $-2$.` } },
    },
  },
  {
    topic: "derivative",
    title: { vi: "Định lý Fermat: ở điểm cực trị, đạo hàm bằng 0", en: "Fermat's theorem: at an extremum the derivative is 0" },
    see: {
      vi: R`Ở đỉnh một ngọn đồi, bạn không đi lên cũng không đi xuống: tiếp tuyến nằm ngang. Ngay trước đỉnh dốc đi lên, ngay sau đỉnh dốc đi xuống, nên độ dốc đúng tại đỉnh phải bằng 0. Kéo điểm trên đồ thị ở phòng thí nghiệm bên dưới để xem tiếp tuyến xoay.`,
      en: R`At the top of a hill you are going neither up nor down: the tangent is flat. Just before the top the slope goes up, just after it goes down, so the slope at the top must be 0. Drag the point in the lab below to watch the tangent turn.`,
    },
    statement: {
      vi: R`Nếu hàm số $f$ đạt cực trị tại $x_0$ và có đạo hàm tại $x_0$ thì $f'(x_0)=0$.`,
      en: R`If $f$ has an extremum at $x_0$ and is differentiable at $x_0$, then $f'(x_0)=0$.`,
    },
    words: [
      { vi: R`**có đạo hàm tại $x_0$**: hàm $y=|x|$ đạt cực tiểu tại 0 nhưng không có đạo hàm ở đó, nên định lý không nói gì.`, en: R`**differentiable at $x_0$**: $y=|x|$ has a minimum at 0 but no derivative there, so the theorem says nothing.` },
      { vi: R`**chỉ một chiều**: $f'(x_0)=0$ chưa đủ để có cực trị. Cần xét $f'$ có đổi dấu qua $x_0$ hay không.`, en: R`**one direction only**: $f'(x_0)=0$ is not enough for an extremum. Check whether $f'$ changes sign at $x_0$.` },
    ],
    proof: [
      { say: { vi: R`Giả sử $f$ đạt cực đại tại $x_0$: có khoảng quanh $x_0$ để $f(x)\le f(x_0)$.`, en: R`Say $f$ has a maximum at $x_0$: on some interval around $x_0$, $f(x)\le f(x_0)$.` }, why: { vi: "Đó là định nghĩa cực đại. Cực tiểu làm tương tự.", en: "That is the definition of a maximum. A minimum works the same way." } },
      { say: { vi: R`Với $h>0$ nhỏ: $\dfrac{f(x_0+h)-f(x_0)}{h}\le 0$, nên giới hạn phải $\le 0$.`, en: R`For small $h>0$: $\dfrac{f(x_0+h)-f(x_0)}{h}\le 0$, so the right-hand limit is $\le 0$.` }, why: { vi: "Tử không dương, mẫu dương.", en: "Numerator not positive, denominator positive." } },
      { say: { vi: R`Với $h<0$ nhỏ: tỉ số đó $\ge 0$, nên giới hạn trái $\ge 0$.`, en: R`For small $h<0$: the same ratio is $\ge 0$, so the left-hand limit is $\ge 0$.` }, why: { vi: "Tử không dương, mẫu âm.", en: "Numerator not positive, denominator negative." } },
      { say: { vi: R`Có đạo hàm nên hai giới hạn bằng nhau và bằng $f'(x_0)$. Một số vừa $\le 0$ vừa $\ge 0$ thì bằng 0.`, en: R`Since $f$ is differentiable, both limits equal $f'(x_0)$. A number that is both $\le 0$ and $\ge 0$ is 0.` }, why: { vi: "Đây là chỗ dùng giả thiết có đạo hàm.", en: "This is where differentiability is used." } },
    ],
    bridge: {
      vi: R`Chứng minh chính là trực giác viết bằng giới hạn: “dốc lên trước đỉnh” là giới hạn trái $\ge 0$, “dốc xuống sau đỉnh” là giới hạn phải $\le 0$.`,
      en: R`The proof is the intuition written with limits: "uphill before the top" is the left limit $\ge 0$, "downhill after" is the right limit $\le 0$.`,
    },
    example: {
      title: { vi: R`Cực trị của $y=x^3-3x+2$`, en: R`Extrema of $y=x^3-3x+2$` },
      steps: [
        { say: { vi: R`$y'=3x^2-3=0\iff x=\pm1$.`, en: R`$y'=3x^2-3=0\iff x=\pm1$.` }, why: { vi: "Theo Fermat, cực trị chỉ có thể ở các điểm này.", en: "By Fermat, extrema can only be at these points." } },
        { say: { vi: R`$y'$ đổi dấu từ $+$ sang $-$ tại $x=-1$: cực đại $y(-1)=4$.`, en: R`$y'$ goes from $+$ to $-$ at $x=-1$: a maximum $y(-1)=4$.` }, why: { vi: "Đổi dấu mới là điều kiện đủ.", en: "The sign change is what makes it sufficient." } },
        { say: { vi: R`$y'$ đổi dấu từ $-$ sang $+$ tại $x=1$: cực tiểu $y(1)=0$.`, en: R`$y'$ goes from $-$ to $+$ at $x=1$: a minimum $y(1)=0$.` }, why: { vi: R`$y(1)=1-3+2=0$.`, en: R`$y(1)=1-3+2=0$.` } },
      ],
    },
    traps: [
      { vi: R`Tưởng $f'(x_0)=0$ là có cực trị: $f(x)=x^3$ có $f'(0)=0$ nhưng đồng biến trên $\mathbb R$.`, en: R`Thinking $f'(x_0)=0$ means an extremum: $f(x)=x^3$ has $f'(0)=0$ but is increasing on $\mathbb R$.` },
      { vi: R`Bỏ sót điểm không có đạo hàm: $y=|x-1|$ đạt cực tiểu tại $x=1$ dù $y'(1)$ không tồn tại.`, en: R`Missing points with no derivative: $y=|x-1|$ has a minimum at $x=1$ though $y'(1)$ doesn't exist.` },
    ],
    practice: {
      mcq: { q: { vi: R`Hàm số $y=x^3-3x^2+1$ đạt cực đại tại`, en: R`The function $y=x^3-3x^2+1$ has a local maximum at` }, options: ["x = 0", "x = 2", "x = 1", "x = −2"], answer: 0, why: { vi: R`$y'=3x(x-2)$ đổi dấu từ $+$ sang $-$ tại $x=0$.`, en: R`$y'=3x(x-2)$ goes from $+$ to $-$ at $x=0$.` } },
      tf: {
        stem: { vi: R`Cho $f(x)=x^4-2x^2$, có $f'(x)=4x(x^2-1)$.`, en: R`Let $f(x)=x^4-2x^2$, so $f'(x)=4x(x^2-1)$.` },
        items: [
          { text: { vi: R`$f'(0)=0$.`, en: R`$f'(0)=0$.` }, truth: true, why: { vi: "Thay $x=0$.", en: "Substitute $x=0$." } },
          { text: { vi: R`$f$ đạt cực đại tại $x=0$.`, en: R`$f$ has a local maximum at $x=0$.` }, truth: true, why: { vi: R`$f'$ dương trên $(-1;0)$, âm trên $(0;1)$.`, en: R`$f'$ is positive on $(-1;0)$ and negative on $(0;1)$.` } },
          { text: { vi: R`$f$ đạt cực tiểu tại $x=1$.`, en: R`$f$ has a local minimum at $x=1$.` }, truth: true, why: { vi: R`$f'$ âm trên $(0;1)$, dương trên $(1;+\infty)$.`, en: R`$f'$ is negative on $(0;1)$ and positive on $(1;+\infty)$.` } },
          { text: { vi: R`Với mọi hàm số, điểm có đạo hàm bằng 0 là điểm cực trị.`, en: R`For every function, a point with zero derivative is an extremum.` }, truth: false, why: { vi: R`$x^3$ tại 0 là phản ví dụ.`, en: R`$x^3$ at 0 is a counterexample.` } },
        ],
      },
      short: { q: { vi: R`Giá trị cực tiểu của hàm số $y=x^3-3x+2$ bằng bao nhiêu?`, en: R`What is the local minimum value of $y=x^3-3x+2$?` }, answer: 0, why: { vi: R`Cực tiểu tại $x=1$, $y(1)=0$.`, en: R`The minimum is at $x=1$, $y(1)=0$.` } },
    },
  },
  {
    topic: "integral",
    title: { vi: "Công thức Newton–Leibniz", en: "The Newton–Leibniz formula" },
    see: {
      vi: R`Muốn biết xe đi bao xa từ giờ $a$ đến giờ $b$, có hai cách: cộng vận tốc nhân từng quãng thời gian rất nhỏ (tích phân), hoặc nhìn đồng hồ quãng đường lúc $b$ trừ lúc $a$. Hai cách phải ra cùng một số. Định lý nói đúng điều đó.`,
      en: R`To know how far a car went from time $a$ to time $b$, you can add speed times many tiny time slices (the integral), or read the odometer at $b$ minus at $a$. Both must give the same number. The theorem says exactly that.`,
    },
    statement: {
      vi: R`Nếu $f$ liên tục trên $[a;b]$ và $F$ là một nguyên hàm của $f$ trên đoạn đó thì $\displaystyle\int_a^b f(x)\,dx=F(b)-F(a)$.`,
      en: R`If $f$ is continuous on $[a;b]$ and $F$ is an antiderivative of $f$ there, then $\displaystyle\int_a^b f(x)\,dx=F(b)-F(a)$.`,
    },
    words: [
      { vi: R`**liên tục trên cả đoạn**: một chỗ đứt làm công thức có thể cho kết quả vô lý (xem lỗi hay gặp).`, en: R`**continuous on the whole interval**: one break can make the formula give nonsense (see the mistakes).` },
      { vi: R`**một nguyên hàm**: chọn nguyên hàm nào cũng được, vì hằng số $C$ triệt tiêu trong hiệu $F(b)-F(a)$.`, en: R`**an antiderivative**: any one works, since the constant $C$ cancels in $F(b)-F(a)$.` },
    ],
    proof: [
      { say: { vi: R`Chia $[a;b]$ bởi $a=x_0<x_1<\dots<x_n=b$. Khi đó $F(b)-F(a)=\sum_{k=1}^{n}\big(F(x_k)-F(x_{k-1})\big)$.`, en: R`Split $[a;b]$ by $a=x_0<x_1<\dots<x_n=b$. Then $F(b)-F(a)=\sum_{k=1}^{n}\big(F(x_k)-F(x_{k-1})\big)$.` }, why: { vi: "Tổng rút gọn: các số hạng ở giữa triệt tiêu.", en: "A telescoping sum: the middle terms cancel." } },
      { say: { vi: R`Theo định lý Lagrange, mỗi số hạng bằng $f(c_k)(x_k-x_{k-1})$ với $c_k\in(x_{k-1};x_k)$.`, en: R`By the mean value theorem, each term equals $f(c_k)(x_k-x_{k-1})$ for some $c_k\in(x_{k-1};x_k)$.` }, why: { vi: R`Vì $F'=f$: trên mỗi đoạn nhỏ, độ tăng của $F$ bằng độ dốc tại một điểm nhân độ dài.`, en: R`Because $F'=f$: on each piece, the rise of $F$ is a slope at some point times the length.` } },
      { say: { vi: R`Vậy $F(b)-F(a)$ đúng bằng một tổng Riemann của $f$, với mọi cách chia.`, en: R`So $F(b)-F(a)$ equals a Riemann sum of $f$, for every partition.` }, why: { vi: "Đây là các dải hình chữ nhật trong mô phỏng tổng Riemann.", en: "These are the rectangles in the Riemann sum simulation." } },
      { say: { vi: R`Chia mịn dần, tổng Riemann tiến tới $\int_a^b f(x)\,dx$, còn vế trái không đổi, nên hai vế bằng nhau.`, en: R`As the partition gets finer, Riemann sums tend to $\int_a^b f(x)\,dx$ while the left side never changes, so they are equal.` }, why: { vi: R`$f$ liên tục nên tích phân tồn tại.`, en: R`$f$ is continuous, so the integral exists.` } },
    ],
    bridge: {
      vi: R`Trong ví dụ chiếc xe, $F$ là đồng hồ quãng đường và mỗi $F(x_k)-F(x_{k-1})$ là quãng đi trong một khoảng thời gian nhỏ. Cộng các quãng nhỏ là cộng các dải của tích phân.`,
      en: R`In the car picture, $F$ is the odometer and each $F(x_k)-F(x_{k-1})$ is the distance in one short time slice. Adding the slices is adding the strips of the integral.`,
    },
    example: {
      title: { vi: R`Tính $\int_0^2 (3x^2+1)\,dx$`, en: R`Compute $\int_0^2 (3x^2+1)\,dx$` },
      steps: [
        { say: { vi: R`Một nguyên hàm là $F(x)=x^3+x$.`, en: R`An antiderivative is $F(x)=x^3+x$.` }, why: { vi: R`Kiểm: $F'(x)=3x^2+1$.`, en: R`Check: $F'(x)=3x^2+1$.` } },
        { say: { vi: R`$F(2)-F(0)=(8+2)-0=10$.`, en: R`$F(2)-F(0)=(8+2)-0=10$.` }, why: { vi: R`Hàm dưới dấu tích phân liên tục trên $[0;2]$.`, en: R`The integrand is continuous on $[0;2]$.` } },
      ],
    },
    traps: [
      { vi: R`Dùng công thức khi hàm bị đứt: $\int_{-1}^{1}\frac{1}{x^2}dx$ “bằng” $\left[-\frac1x\right]_{-1}^{1}=-2$, một số âm cho hàm luôn dương. Sai vì $\frac1{x^2}$ không liên tục tại 0.`, en: R`Using the formula across a break: $\int_{-1}^{1}\frac{1}{x^2}dx$ "equals" $\left[-\frac1x\right]_{-1}^{1}=-2$, a negative number for a positive function. Wrong, because $\frac1{x^2}$ is not continuous at 0.` },
      { vi: R`Coi tích phân luôn là diện tích: $\int_0^{2\pi}\sin x\,dx=0$ vì phần dưới trục mang dấu âm.`, en: R`Treating an integral as always an area: $\int_0^{2\pi}\sin x\,dx=0$ because the part below the axis counts as negative.` },
    ],
    practice: {
      mcq: { q: { vi: R`$\displaystyle\int_1^e \frac{1}{x}\,dx$ bằng`, en: R`$\displaystyle\int_1^e \frac{1}{x}\,dx$ equals` }, options: ["0", "1", "e", "e − 1"], answer: 1, why: { vi: R`$\ln e-\ln 1=1$.`, en: R`$\ln e-\ln 1=1$.` } },
      tf: {
        stem: { vi: R`Biết $F(x)=x^2$ là một nguyên hàm của $f(x)=2x$.`, en: R`$F(x)=x^2$ is an antiderivative of $f(x)=2x$.` },
        items: [
          { text: { vi: R`$\int_0^3 2x\,dx=9$.`, en: R`$\int_0^3 2x\,dx=9$.` }, truth: true, why: { vi: R`$F(3)-F(0)=9$.`, en: R`$F(3)-F(0)=9$.` } },
          { text: { vi: R`Dùng $G(x)=x^2+5$ cũng được $\int_0^3 2x\,dx=9$.`, en: R`Using $G(x)=x^2+5$ also gives $\int_0^3 2x\,dx=9$.` }, truth: true, why: { vi: "Hằng số 5 triệt tiêu.", en: "The constant 5 cancels." } },
          { text: { vi: R`$\int_0^3 2x\,dx=\int_3^0 2x\,dx$.`, en: R`$\int_0^3 2x\,dx=\int_3^0 2x\,dx$.` }, truth: false, why: { vi: R`Đổi cận thì đổi dấu: $\int_3^0 2x\,dx=-9$.`, en: R`Swapping the limits flips the sign: $\int_3^0 2x\,dx=-9$.` } },
          { text: { vi: R`$\int_{-3}^{3} 2x\,dx=0$.`, en: R`$\int_{-3}^{3} 2x\,dx=0$.` }, truth: true, why: { vi: R`$F(3)-F(-3)=9-9=0$.`, en: R`$F(3)-F(-3)=9-9=0$.` } },
        ],
      },
      short: { q: { vi: R`Tính $\int_0^2 (3x^2+1)\,dx$.`, en: R`Compute $\int_0^2 (3x^2+1)\,dx$.` }, answer: 10, why: { vi: R`$F(x)=x^3+x$, $F(2)-F(0)=10$.`, en: R`$F(x)=x^3+x$, $F(2)-F(0)=10$.` } },
    },
  },
  {
    topic: "probability",
    title: { vi: "Công thức Bayes", en: "Bayes' formula" },
    see: {
      vi: R`Hình dung 10 000 người, 1% mắc bệnh: 100 người. Xét nghiệm báo đúng 99% người bệnh: 99 người dương tính. Với 9 900 người khỏe, xét nghiệm báo nhầm 5%: 495 người dương tính giả. Trong 594 người dương tính chỉ có 99 người bệnh thật, khoảng 1 trên 6.`,
      en: R`Picture 10,000 people, 1% ill: 100 people. The test flags 99% of ill people: 99 positives. Of the 9,900 healthy people, it wrongly flags 5%: 495 false positives. Of 594 positives only 99 are really ill, about 1 in 6.`,
    },
    statement: {
      vi: R`Với hai biến cố $A$, $B$ có $P(A)>0$, $P(B)>0$: $P(A\mid B)=\dfrac{P(B\mid A)\,P(A)}{P(B)}$, trong đó $P(B)=P(B\mid A)P(A)+P(B\mid\overline A)P(\overline A)$.`,
      en: R`For events $A$, $B$ with $P(A)>0$, $P(B)>0$: $P(A\mid B)=\dfrac{P(B\mid A)\,P(A)}{P(B)}$, where $P(B)=P(B\mid A)P(A)+P(B\mid\overline A)P(\overline A)$.`,
    },
    words: [
      { vi: R`**$P(A\mid B)$ khác $P(B\mid A)$**: “bệnh khi đã dương tính” khác “dương tính khi đã bệnh”. Công thức là cách đi từ cái này sang cái kia.`, en: R`**$P(A\mid B)$ is not $P(B\mid A)$**: "ill given positive" differs from "positive given ill". The formula turns one into the other.` },
      { vi: R`**mẫu số $P(B)$**: gồm mọi cách để $B$ xảy ra, kể cả khi $A$ không xảy ra.`, en: R`**the denominator $P(B)$**: every way $B$ can happen, including when $A$ doesn't.` },
    ],
    proof: [
      { say: { vi: R`Theo định nghĩa: $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$ và $P(B\mid A)=\dfrac{P(A\cap B)}{P(A)}$.`, en: R`By definition: $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$ and $P(B\mid A)=\dfrac{P(A\cap B)}{P(A)}$.` }, why: { vi: "Cả hai cùng có tử $P(A\\cap B)$.", en: "Both share the numerator $P(A\\cap B)$." } },
      { say: { vi: R`Từ đẳng thức thứ hai, $P(A\cap B)=P(B\mid A)P(A)$; thay vào đẳng thức thứ nhất.`, en: R`From the second, $P(A\cap B)=P(B\mid A)P(A)$; substitute into the first.` }, why: { vi: "Đây là toàn bộ công thức Bayes.", en: "That is the whole of Bayes' formula." } },
      { say: { vi: R`$B=(B\cap A)\cup(B\cap\overline A)$, hai phần xung khắc, nên $P(B)=P(B\mid A)P(A)+P(B\mid\overline A)P(\overline A)$.`, en: R`$B=(B\cap A)\cup(B\cap\overline A)$, two disjoint parts, so $P(B)=P(B\mid A)P(A)+P(B\mid\overline A)P(\overline A)$.` }, why: { vi: "Công thức xác suất toàn phần.", en: "The law of total probability." } },
    ],
    bridge: {
      vi: R`Bảng 10 000 người chính là công thức: 99 là $P(B\mid A)P(A)$ nhân 10 000, còn 594 là $P(B)$ nhân 10 000.`,
      en: R`The 10,000-person table is the formula: 99 is $P(B\mid A)P(A)$ times 10,000 and 594 is $P(B)$ times 10,000.`,
    },
    example: {
      title: { vi: "Xét nghiệm dương tính thì khả năng bệnh bao nhiêu?", en: "How likely is illness after a positive test?" },
      steps: [
        { say: { vi: R`$P(A)=0{,}01$, $P(B\mid A)=0{,}99$, $P(B\mid\overline A)=0{,}05$.`, en: R`$P(A)=0.01$, $P(B\mid A)=0.99$, $P(B\mid\overline A)=0.05$.` }, why: { vi: "$A$: bị bệnh. $B$: dương tính.", en: "$A$: ill. $B$: positive." } },
        { say: { vi: R`$P(B)=0{,}99\cdot0{,}01+0{,}05\cdot0{,}99=0{,}0594$.`, en: R`$P(B)=0.99\cdot0.01+0.05\cdot0.99=0.0594$.` }, why: { vi: "Xác suất toàn phần.", en: "Total probability." } },
        { say: { vi: R`$P(A\mid B)=\dfrac{0{,}0099}{0{,}0594}=\dfrac16\approx 16{,}7\%$.`, en: R`$P(A\mid B)=\dfrac{0.0099}{0.0594}=\dfrac16\approx 16.7\%$.` }, why: { vi: "Bệnh hiếm nên phần lớn kết quả dương tính là nhầm.", en: "The illness is rare, so most positives are false." } },
      ],
    },
    traps: [
      { vi: R`Đọc “xét nghiệm đúng 99%” thành “dương tính thì 99% là bệnh”: đó là nhầm $P(B\mid A)$ với $P(A\mid B)$.`, en: R`Reading "the test is 99% accurate" as "a positive means 99% ill": that confuses $P(B\mid A)$ with $P(A\mid B)$.` },
      { vi: R`Quên phần dương tính giả trong mẫu số, khi đó kết quả luôn bằng 1.`, en: R`Leaving the false positives out of the denominator, which always gives 1.` },
    ],
    practice: {
      mcq: { q: { vi: R`Hộp I có 3 bi đỏ, 2 bi xanh; hộp II có 1 bi đỏ, 4 bi xanh. Chọn ngẫu nhiên một hộp rồi lấy một bi, được bi đỏ. Xác suất bi đó từ hộp I là`, en: R`Box I has 3 red and 2 blue balls; box II has 1 red and 4 blue. Pick a box at random, then a ball; it is red. The probability it came from box I is` }, options: ["3/5", "3/4", "1/2", "2/5"], answer: 1, why: { vi: R`$\dfrac{\frac12\cdot\frac35}{\frac12\cdot\frac35+\frac12\cdot\frac15}=\dfrac34$.`, en: R`$\dfrac{\frac12\cdot\frac35}{\frac12\cdot\frac35+\frac12\cdot\frac15}=\dfrac34$.` } },
      tf: {
        stem: { vi: R`Cho $P(A)=0{,}4$, $P(B\mid A)=0{,}5$, $P(B\mid\overline A)=0{,}25$.`, en: R`Let $P(A)=0.4$, $P(B\mid A)=0.5$, $P(B\mid\overline A)=0.25$.` },
        items: [
          { text: { vi: R`$P(A\cap B)=0{,}2$.`, en: R`$P(A\cap B)=0.2$.` }, truth: true, why: { vi: R`$0{,}5\cdot0{,}4$.`, en: R`$0.5\cdot0.4$.` } },
          { text: { vi: R`$P(B)=0{,}35$.`, en: R`$P(B)=0.35$.` }, truth: true, why: { vi: R`$0{,}2+0{,}25\cdot0{,}6=0{,}35$.`, en: R`$0.2+0.25\cdot0.6=0.35$.` } },
          { text: { vi: R`$P(A\mid B)=0{,}5$.`, en: R`$P(A\mid B)=0.5$.` }, truth: false, why: { vi: R`$\frac{0{,}2}{0{,}35}=\frac47\approx0{,}57$.`, en: R`$\frac{0.2}{0.35}=\frac47\approx0.57$.` } },
          { text: { vi: R`$P(A\mid B)>P(A)$.`, en: R`$P(A\mid B)>P(A)$.` }, truth: true, why: { vi: R`$\frac47>0{,}4$: biết $B$ xảy ra làm $A$ dễ xảy ra hơn.`, en: R`$\frac47>0.4$: knowing $B$ makes $A$ more likely.` } },
        ],
      },
      short: { q: { vi: R`Trong ví dụ xét nghiệm trên, $P(A\mid B)$ bằng bao nhiêu? Làm tròn đến hàng phần trăm.`, en: R`In the test example above, what is $P(A\mid B)$? Round to two decimal places.` }, answer: 0.17, why: { vi: R`$\frac16\approx0{,}17$.`, en: R`$\frac16\approx0.17$.` } },
    },
  },
  {
    topic: "exp",
    title: { vi: "Logarit của một tích", en: "The logarithm of a product" },
    see: {
      vi: R`$8\cdot32=256$ cũng là $2^3\cdot2^5=2^8$: nhân hai lũy thừa cùng cơ số là cộng số mũ. Logarit chính là “đọc số mũ”, nên nhân hai số thì logarit cộng lại. Đây là cách thước logarit ngày trước biến phép nhân thành phép cộng hai đoạn thẳng.`,
      en: R`$8\cdot32=256$ is also $2^3\cdot2^5=2^8$: multiplying powers of the same base adds the exponents. A logarithm reads off the exponent, so multiplying numbers adds their logarithms. That is how the old slide rule turned multiplication into adding two lengths.`,
    },
    statement: {
      vi: R`Với $a>0$, $a\neq1$ và $x>0$, $y>0$: $\log_a(xy)=\log_a x+\log_a y$.`,
      en: R`For $a>0$, $a\neq1$ and $x>0$, $y>0$: $\log_a(xy)=\log_a x+\log_a y$.`,
    },
    words: [
      { vi: R`**$x>0$, $y>0$**: logarit chỉ có nghĩa với số dương. $xy>0$ không đủ: với $x=y=-2$ thì $\log(xy)$ có nghĩa nhưng vế phải không có.`, en: R`**$x>0$, $y>0$**: logarithms only exist for positive numbers. $xy>0$ isn't enough: with $x=y=-2$, $\log(xy)$ exists but the right side doesn't.` },
      { vi: R`**$a\neq1$**: lũy thừa của 1 luôn bằng 1 nên không “đọc ngược” được số mũ.`, en: R`**$a\neq1$**: every power of 1 is 1, so the exponent can't be read back.` },
    ],
    proof: [
      { say: { vi: R`Đặt $m=\log_a x$, $n=\log_a y$, tức $x=a^m$, $y=a^n$.`, en: R`Let $m=\log_a x$, $n=\log_a y$, that is $x=a^m$, $y=a^n$.` }, why: { vi: "Định nghĩa logarit.", en: "The definition of a logarithm." } },
      { say: { vi: R`$xy=a^m\cdot a^n=a^{m+n}$.`, en: R`$xy=a^m\cdot a^n=a^{m+n}$.` }, why: { vi: "Tính chất của lũy thừa, đúng điều đã thấy ở $2^3\\cdot2^5$.", en: "The power rule, exactly what we saw with $2^3\\cdot2^5$." } },
      { say: { vi: R`Theo định nghĩa, $\log_a(xy)=m+n=\log_a x+\log_a y$.`, en: R`By definition, $\log_a(xy)=m+n=\log_a x+\log_a y$.` }, why: { vi: "Đọc ngược số mũ.", en: "Reading the exponent back." } },
    ],
    bridge: {
      vi: R`Cùng cách đó cho $\log_a\frac xy=\log_a x-\log_a y$ và $\log_a x^k=k\log_a x$. Cả ba tính chất chỉ là quy tắc của số mũ đọc theo chiều ngược.`,
      en: R`The same argument gives $\log_a\frac xy=\log_a x-\log_a y$ and $\log_a x^k=k\log_a x$. All three are the exponent rules read backwards.`,
    },
    example: {
      title: { vi: R`Tính $\log_2 12+\log_2\frac23$`, en: R`Compute $\log_2 12+\log_2\frac23$` },
      steps: [
        { say: { vi: R`$=\log_2\left(12\cdot\frac23\right)=\log_2 8$.`, en: R`$=\log_2\left(12\cdot\frac23\right)=\log_2 8$.` }, why: { vi: "Cả hai số đều dương.", en: "Both numbers are positive." } },
        { say: { vi: R`$=3$, vì $2^3=8$.`, en: R`$=3$, since $2^3=8$.` }, why: { vi: "Đọc số mũ.", en: "Read the exponent." } },
      ],
    },
    traps: [
      { vi: R`Viết $\log(x+y)=\log x+\log y$: với $x=y=1$ vế trái là $\log2\approx0{,}301$, vế phải là 0.`, en: R`Writing $\log(x+y)=\log x+\log y$: with $x=y=1$ the left side is $\log2\approx0.301$ and the right side is 0.` },
      { vi: R`Viết $\log x^2=2\log x$ khi $x$ có thể âm: đúng ra là $2\log|x|$. Giải $\log x^2=2$ được $x=\pm10$, không chỉ $x=10$.`, en: R`Writing $\log x^2=2\log x$ when $x$ may be negative: it should be $2\log|x|$. Solving $\log x^2=2$ gives $x=\pm10$, not only $x=10$.` },
    ],
    practice: {
      mcq: { q: { vi: R`$\log_3 18-\log_3 2$ bằng`, en: R`$\log_3 18-\log_3 2$ equals` }, options: ["2", "3", "9", "16"], answer: 0, why: { vi: R`$\log_3 9=2$.`, en: R`$\log_3 9=2$.` } },
      tf: {
        stem: { vi: R`Cho $a>0$, $a\neq1$ và $x,y>0$.`, en: R`Let $a>0$, $a\neq1$ and $x,y>0$.` },
        items: [
          { text: { vi: R`$\log_a(xy)=\log_a x\cdot\log_a y$.`, en: R`$\log_a(xy)=\log_a x\cdot\log_a y$.` }, truth: false, why: { vi: "Là tổng, không phải tích.", en: "It is a sum, not a product." } },
          { text: { vi: R`$\log_a x^3=3\log_a x$.`, en: R`$\log_a x^3=3\log_a x$.` }, truth: true, why: { vi: R`Vì $x>0$.`, en: R`Since $x>0$.` } },
          { text: { vi: R`$\log_2 5+\log_2\frac85=3$.`, en: R`$\log_2 5+\log_2\frac85=3$.` }, truth: true, why: { vi: R`$\log_2 8=3$.`, en: R`$\log_2 8=3$.` } },
          { text: { vi: R`$\log_a(x+y)=\log_a x+\log_a y$.`, en: R`$\log_a(x+y)=\log_a x+\log_a y$.` }, truth: false, why: { vi: "Không có quy tắc nào cho logarit của một tổng.", en: "There is no rule for the logarithm of a sum." } },
        ],
      },
      short: { q: { vi: R`Tính $\log_2 12+\log_2\frac23$.`, en: R`Compute $\log_2 12+\log_2\frac23$.` }, answer: 3, why: { vi: R`$\log_2 8=3$.`, en: R`$\log_2 8=3$.` } },
    },
  },
  {
    topic: "sequence",
    title: { vi: "Tổng n số hạng đầu của cấp số cộng", en: "The sum of an arithmetic progression" },
    see: {
      vi: R`Cộng $1+2+\dots+100$: ghép số đầu với số cuối, $1+100$, $2+99$, … Mọi cặp đều bằng 101, và có 50 cặp, nên tổng là 5050.`,
      en: R`Add $1+2+\dots+100$: pair the first with the last, $1+100$, $2+99$, … Every pair is 101 and there are 50 pairs, so the sum is 5050.`,
    },
    statement: {
      vi: R`Với cấp số cộng $(u_n)$: $S_n=u_1+u_2+\dots+u_n=\dfrac{n(u_1+u_n)}{2}=\dfrac{n\big(2u_1+(n-1)d\big)}{2}$.`,
      en: R`For an arithmetic progression $(u_n)$: $S_n=u_1+u_2+\dots+u_n=\dfrac{n(u_1+u_n)}{2}=\dfrac{n\big(2u_1+(n-1)d\big)}{2}$.`,
    },
    words: [
      { vi: R`**cấp số cộng**: các số hạng cách đều nhau một khoảng $d$. Với $1+2+4+8+\dots$ thì công thức này không dùng được.`, en: R`**arithmetic**: terms are equally spaced by $d$. For $1+2+4+8+\dots$ this formula doesn't apply.` },
      { vi: R`**$n$ là số số hạng**: $n=\dfrac{u_n-u_1}{d}+1$, thường bị đếm thiếu 1.`, en: R`**$n$ is the number of terms**: $n=\dfrac{u_n-u_1}{d}+1$, often miscounted by one.` },
    ],
    proof: [
      { say: { vi: R`Viết $S_n=u_1+u_2+\dots+u_n$ và viết ngược $S_n=u_n+u_{n-1}+\dots+u_1$.`, en: R`Write $S_n=u_1+u_2+\dots+u_n$ and backwards $S_n=u_n+u_{n-1}+\dots+u_1$.` }, why: { vi: "Đây là cách ghép cặp của Gauss, viết cho mọi $n$.", en: "Gauss's pairing, written for every $n$." } },
      { say: { vi: R`Cộng theo cột: $u_k+u_{n+1-k}=\big(u_1+(k-1)d\big)+\big(u_1+(n-k)d\big)=2u_1+(n-1)d=u_1+u_n$.`, en: R`Add by columns: $u_k+u_{n+1-k}=\big(u_1+(k-1)d\big)+\big(u_1+(n-k)d\big)=2u_1+(n-1)d=u_1+u_n$.` }, why: { vi: "Mọi cột có cùng tổng, không phụ thuộc $k$.", en: "Every column has the same total, whatever $k$ is." } },
      { say: { vi: R`Có $n$ cột nên $2S_n=n(u_1+u_n)$, suy ra $S_n=\dfrac{n(u_1+u_n)}{2}$.`, en: R`There are $n$ columns, so $2S_n=n(u_1+u_n)$ and $S_n=\dfrac{n(u_1+u_n)}{2}$.` }, why: { vi: "Viết hai lần nên được hai lần tổng.", en: "Writing it twice gives twice the sum." } },
    ],
    bridge: {
      vi: R`Ghép cặp kiểu Gauss cần $n$ chẵn. Viết xuôi và ngược thì không cần: với $n$ lẻ, số ở giữa tự ghép với chính nó.`,
      en: R`Gauss's pairing needs $n$ even. Writing forwards and backwards doesn't: with $n$ odd, the middle term pairs with itself.`,
    },
    example: {
      title: { vi: "Tổng các số lẻ từ 1 đến 99", en: "The sum of the odd numbers from 1 to 99" },
      steps: [
        { say: { vi: R`$u_1=1$, $d=2$, $u_n=99$ nên $n=\dfrac{99-1}{2}+1=50$.`, en: R`$u_1=1$, $d=2$, $u_n=99$, so $n=\dfrac{99-1}{2}+1=50$.` }, why: { vi: "Đếm số hạng trước khi dùng công thức.", en: "Count the terms before using the formula." } },
        { say: { vi: R`$S_{50}=\dfrac{50\cdot(1+99)}{2}=2500$.`, en: R`$S_{50}=\dfrac{50\cdot(1+99)}{2}=2500$.` }, why: { vi: R`Cũng bằng $50^2$: tổng $n$ số lẻ đầu tiên là $n^2$.`, en: R`Also $50^2$: the first $n$ odd numbers add to $n^2$.` } },
      ],
    },
    traps: [
      { vi: R`Đếm thiếu số hạng: từ 5 đến 50 cách 5 có 10 số, không phải 9.`, en: R`Miscounting terms: from 5 to 50 in steps of 5 there are 10 numbers, not 9.` },
      { vi: R`Dùng cho dãy không cách đều, như $1+2+4+8$; đó là cấp số nhân.`, en: R`Using it on a sequence that isn't evenly spaced, like $1+2+4+8$; that is geometric.` },
    ],
    practice: {
      mcq: { q: { vi: R`Cấp số cộng có $u_1=2$, $d=3$. Tổng 10 số hạng đầu bằng`, en: R`An arithmetic progression has $u_1=2$, $d=3$. The sum of its first 10 terms is` }, options: ["145", "155", "165", "310"], answer: 1, why: { vi: R`$\frac{10(4+27)}{2}=155$.`, en: R`$\frac{10(4+27)}{2}=155$.` } },
      tf: {
        stem: { vi: R`Cho cấp số cộng $(u_n)$ với $u_1=3$, $d=4$.`, en: R`Let $(u_n)$ be arithmetic with $u_1=3$, $d=4$.` },
        items: [
          { text: { vi: R`$u_5=19$.`, en: R`$u_5=19$.` }, truth: true, why: { vi: R`$3+4\cdot4=19$.`, en: R`$3+4\cdot4=19$.` } },
          { text: { vi: R`$S_5=55$.`, en: R`$S_5=55$.` }, truth: true, why: { vi: R`$\frac{5(3+19)}{2}=55$.`, en: R`$\frac{5(3+19)}{2}=55$.` } },
          { text: { vi: R`$u_n=4n-1$.`, en: R`$u_n=4n-1$.` }, truth: true, why: { vi: R`$3+4(n-1)=4n-1$.`, en: R`$3+4(n-1)=4n-1$.` } },
          { text: { vi: R`Khi $n$ gấp đôi thì $S_n$ gấp đôi.`, en: R`Doubling $n$ doubles $S_n$.` }, truth: false, why: { vi: R`$S_n=n(2n+1)$; $S_1=3$ nhưng $S_2=10$.`, en: R`$S_n=n(2n+1)$; $S_1=3$ but $S_2=10$.` } },
        ],
      },
      short: { q: { vi: R`Tính $1+2+3+\dots+200$.`, en: R`Compute $1+2+3+\dots+200$.` }, answer: 20100, why: { vi: R`$\frac{200\cdot201}{2}=20100$.`, en: R`$\frac{200\cdot201}{2}=20100$.` } },
    },
  },
];

export function theoremsFor(topic: string): TheoremReasoning[] {
  return THEOREMS.filter((item) => item.topic === topic);
}
