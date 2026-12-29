import { b, isPrime, maker, R, type Item } from "./types.ts";

const counter = maker("phan-vi-du");
const proof = maker("chung-minh");

/** Kiểm $2^{2^n}+1$ có là số nguyên tố, với $n\le5$ (số lớn nhất là $4294967297$). */
function fermatPrime(n: number): boolean {
  const value = 2 ** (2 ** n) + 1;
  if (value % 2 === 0) return value === 2;
  for (let d = 3; d * d <= value; d += 2) if (value % d === 0) return false;
  return true;
}

/** Tìm phản ví dụ: một ví dụ đủ để bác bỏ một câu nói về "mọi". */
export const counterItems: Item[] = [
  counter({
    id: "phan-vi-du-tan-cung-2", band: "1-5", grade: 4,
    title: b(R`Tận cùng là $2$`, R`Ending in $2$`),
    prompt: b(R`Câu nói: "Số nào có chữ số tận cùng là $2$ thì chia hết cho $4$." Hãy nhập một số làm câu này sai.`, R`The claim: "Any number ending in the digit $2$ is divisible by $4$." Enter a number that makes it false.`),
    ask: { type: "counter", min: 0, max: 100000, model: 22, holds: [12, 32, 52], breaks: (n) => n % 10 === 2 && n % 4 !== 0 },
    hint: b(R`$12$ và $32$ chia hết cho $4$. Thử các số khác tận cùng là $2$.`, R`$12$ and $32$ are divisible by $4$. Try other numbers ending in $2$.`),
    solution: [
      b(R`$22$ tận cùng là $2$ nhưng $22$ chia $4$ dư $2$.`, R`$22$ ends in $2$, but $22$ divided by $4$ leaves $2$.`),
      b(R`Chỉ một số như vậy là đủ để câu nói sai. Muốn biết chia hết cho $4$, phải xem hai chữ số tận cùng.`, R`One such number is enough to make the claim false. To test for $4$, look at the last two digits.`),
    ],
    takeaway: b(R`Một câu nói về "mọi số" chỉ cần một phản ví dụ là đổ.`, R`A claim about "every number" falls with a single counterexample.`),
    checks: [["Mod(22,4)", "2"], ["Mod(32,4)", "0"]],
  }),
  counter({
    id: "phan-vi-du-nhan-chinh-no", band: "1-5", grade: 3,
    title: b(R`Nhân với chính nó`, R`Multiplying by itself`),
    prompt: b(R`Câu nói: "Nhân một số tự nhiên với chính nó thì luôn được số lớn hơn số đó." Hãy nhập một số tự nhiên làm câu này sai.`, R`The claim: "Multiplying a whole number by itself always gives something bigger than the number." Enter a whole number that makes it false.`),
    ask: { type: "counter", min: 0, max: 1000, model: 1, holds: [2, 3, 10], breaks: (n) => n * n <= n },
    hint: b(R`Thử những số nhỏ nhất.`, R`Try the smallest numbers.`),
    solution: [
      b(R`$1\cdot1=1$, không lớn hơn $1$. Cả $0\cdot0=0$ cũng vậy.`, R`$1\cdot1=1$, which is not bigger than $1$. So is $0\cdot0=0$.`),
      b(R`Câu nói chỉ đúng từ $2$ trở đi: các số nhỏ ở "rìa" thường là nơi tìm thấy phản ví dụ.`, R`The claim only works from $2$ upwards: small numbers at the edge are where counterexamples often hide.`),
    ],
    takeaway: b(R`Thử trường hợp ở biên ($0$, $1$, số âm) trước khi tin một câu nói.`, R`Test the edge cases ($0$, $1$, negatives) before believing a claim.`),
    checks: [["1*1", "1"], ["0*0", "0"]],
  }),
  counter({
    id: "phan-vi-du-hinh-thoi", band: "1-5", grade: 5,
    title: b(R`Bốn cạnh bằng nhau`, R`Four equal sides`),
    prompt: b(R`Câu nói: "Hình nào có bốn cạnh bằng nhau cũng là hình vuông." Hình nào là phản ví dụ?`, R`The claim: "Every shape with four equal sides is a square." Which shape is a counterexample?`),
    ask: { type: "choice", correct: 0, options: [b(R`Hình thoi có một góc $60^\circ$`, R`A rhombus with a $60^\circ$ angle`), b(R`Hình chữ nhật $2$ cm nhân $3$ cm`, R`A $2$ cm by $3$ cm rectangle`), b(R`Hình vuông cạnh $5$ cm`, R`A square of side $5$ cm`)] },
    hint: b(R`Phản ví dụ phải có bốn cạnh bằng nhau nhưng không phải hình vuông.`, R`A counterexample must have four equal sides and still not be a square.`),
    solution: [
      b(R`Hình chữ nhật $2$ cm nhân $3$ cm không có bốn cạnh bằng nhau, nên không liên quan. Hình vuông thì làm câu nói đúng.`, R`The $2$ cm by $3$ cm rectangle does not have four equal sides, so it says nothing. The square fits the claim.`),
      b(R`Hình thoi có góc $60^\circ$ có bốn cạnh bằng nhau mà góc không vuông: câu nói sai.`, R`A rhombus with a $60^\circ$ angle has four equal sides but no right angle: the claim is false.`),
    ],
    takeaway: b(R`Phản ví dụ phải thỏa phần "nếu" và làm sai phần "thì".`, R`A counterexample must meet the "if" part and break the "then" part.`),
  }),
  counter({
    id: "phan-vi-du-6k-1", band: "6-9", grade: 6,
    title: b(R`Số nguyên tố dạng $6k+1$`, R`Primes of the form $6k+1$`),
    prompt: b(R`Câu nói: "Mọi số nguyên tố đều chia $6$ dư $1$." Ví dụ $7$, $13$, $19$ đều đúng. Hãy nhập một số nguyên tố làm câu này sai.`, R`The claim: "Every prime leaves remainder $1$ when divided by $6$." The examples $7$, $13$, $19$ all fit. Enter a prime that makes it false.`),
    ask: { type: "counter", min: 0, max: 100000, model: 5, holds: [7, 13, 19, 31], breaks: (n) => isPrime(n) && n % 6 !== 1 },
    hint: b(R`Số bạn nhập phải là số nguyên tố.`, R`The number you enter must be prime.`),
    solution: [
      b(R`$5$ là số nguyên tố và chia $6$ dư $5$. Các số $2$, $3$, $11$, $17$ cũng là phản ví dụ.`, R`$5$ is prime and leaves remainder $5$ when divided by $6$. So do $2$, $3$, $11$ and $17$.`),
      b(R`Câu đúng là: mọi số nguyên tố lớn hơn $3$ chia $6$ dư $1$ hoặc dư $5$.`, R`The true statement is: every prime above $3$ leaves remainder $1$ or $5$ when divided by $6$.`),
    ],
    takeaway: b(R`Tìm được phản ví dụ rồi, hãy sửa câu nói cho đúng.`, R`Once you find a counterexample, repair the claim.`),
    checks: [["Mod(5,6)", "5"], ["Mod(11,6)", "5"]],
  }),
  counter({
    id: "phan-vi-du-vo-ti", band: "6-9", grade: 7,
    title: b(R`Tổng hai số vô tỉ`, R`Sum of two irrationals`),
    prompt: b(R`Câu nói: "Tổng của hai số vô tỉ luôn là số vô tỉ." Cặp số nào là phản ví dụ?`, R`The claim: "The sum of two irrational numbers is always irrational." Which pair is a counterexample?`),
    ask: { type: "choice", correct: 0, options: [b(R`$\sqrt2$ và $-\sqrt2$`, R`$\sqrt2$ and $-\sqrt2$`), b(R`$\sqrt2$ và $\sqrt3$`, R`$\sqrt2$ and $\sqrt3$`), b(R`$\sqrt2$ và $1$`, R`$\sqrt2$ and $1$`)] },
    hint: b(R`Cần hai số vô tỉ mà phần vô tỉ triệt tiêu nhau.`, R`You need two irrationals whose irrational parts cancel.`),
    solution: [
      b(R`$\sqrt2+(-\sqrt2)=0$ là số hữu tỉ, nên câu nói sai.`, R`$\sqrt2+(-\sqrt2)=0$ is rational, so the claim is false.`),
      b(R`$1$ không phải số vô tỉ nên cặp thứ ba không dùng được; $\sqrt2+\sqrt3$ vẫn là số vô tỉ.`, R`$1$ is not irrational, so the third pair does not count; $\sqrt2+\sqrt3$ is still irrational.`),
    ],
    takeaway: b(R`Phản ví dụ hay thường được dựng có chủ ý chứ không chờ may mắn.`, R`Good counterexamples are often built on purpose, not found by luck.`),
    checks: [["sqrt(2)+(-sqrt(2))", "0"]],
  }),
  counter({
    id: "phan-vi-du-2n-n2", band: "6-9", grade: 8,
    title: b(R`$2^n$ và $n^2$`, R`$2^n$ against $n^2$`),
    prompt: b(R`Câu nói: "Với mọi số tự nhiên $n$, $2^n>n^2$." Với $n=0,1,5,6$ đều đúng. Hãy nhập một số tự nhiên làm câu này sai.`, R`The claim: "For every whole number $n$, $2^n>n^2$." It holds for $n=0,1,5,6$. Enter a whole number that makes it false.`),
    ask: { type: "counter", min: 0, max: 60, model: 3, holds: [0, 1, 5, 6, 10], breaks: (n) => 2 ** n <= n * n },
    hint: b(R`Lập bảng $2^n$ và $n^2$ cho $n$ từ $0$ đến $5$.`, R`Make a table of $2^n$ and $n^2$ for $n$ from $0$ to $5$.`),
    solution: [
      b(R`$n=3$: $2^3=8<9=3^2$. Với $n=2$ và $n=4$ hai bên bằng nhau, cũng không thỏa dấu $>$.`, R`$n=3$: $2^3=8<9=3^2$. At $n=2$ and $n=4$ the two sides are equal, which also fails $>$.`),
      b(R`Từ $n=5$ trở đi thì $2^n>n^2$ luôn đúng: sửa câu nói thành "với mọi $n\ge5$".`, R`From $n=5$ on, $2^n>n^2$ does hold: repair the claim to "for every $n\ge5$".`),
    ],
    takeaway: b(R`Thử vài số đầu và vài số sau không đủ: phản ví dụ có thể nằm ở giữa.`, R`Testing a few early and a few late values is not enough: a counterexample can sit in between.`),
    checks: [["2**3-3**2", "-1"], ["2**4-4**2", "0"], ["2**5-5**2", "7"]],
  }),
  counter({
    id: "phan-vi-du-fermat", band: "10-12", grade: 11,
    title: b(R`Số Fermat`, R`Fermat numbers`),
    prompt: b(R`Fermat đoán: "Với mọi số tự nhiên $n$, $2^{2^n}+1$ là số nguyên tố." Với $n=0,1,2,3,4$ ta được $3,5,17,257,65537$, đều là số nguyên tố. Hãy nhập $n$ (từ $0$ đến $5$) làm câu này sai.`, R`Fermat guessed: "For every whole number $n$, $2^{2^n}+1$ is prime." For $n=0,1,2,3,4$ we get $3,5,17,257,65537$, all prime. Enter $n$ (from $0$ to $5$) that makes it false.`),
    ask: { type: "counter", min: 0, max: 5, model: 5, holds: [0, 1, 2, 3, 4], breaks: (n) => !fermatPrime(n) },
    hint: b(R`Năm giá trị đầu đều đúng. Còn một giá trị trong khoảng cho phép.`, R`The first five values all work. One value in the range is left.`),
    solution: [
      b(R`$n=5$: $2^{32}+1=4294967297=641\cdot6700417$, không phải số nguyên tố.`, R`$n=5$: $2^{32}+1=4294967297=641\cdot6700417$, not prime.`),
      b(R`Euler tìm ra phản ví dụ này năm $1732$, gần một trăm năm sau dự đoán. Năm trường hợp đúng vẫn chưa phải là chứng minh.`, R`Euler found this counterexample in $1732$, almost a century after the guess. Five cases that work are still not a proof.`),
    ],
    takeaway: b(R`Ngay cả nhà toán học giỏi cũng đoán sai; chỉ chứng minh hoặc phản ví dụ mới kết thúc câu hỏi.`, R`Even great mathematicians guess wrong; only a proof or a counterexample settles the question.`),
    checks: [["2**32+1-641*6700417", "0"], ["2**16+1", "65537"]],
  }),
  counter({
    id: "phan-vi-du-lien-tuc", band: "10-12", grade: 11,
    title: b(R`Liên tục nhưng không có đạo hàm`, R`Continuous but not differentiable`),
    prompt: b(R`Câu nói: "Hàm số liên tục tại $x_0$ thì có đạo hàm tại $x_0$." Ví dụ nào là phản ví dụ?`, R`The claim: "A function that is continuous at $x_0$ has a derivative at $x_0$." Which example is a counterexample?`),
    ask: { type: "choice", correct: 0, options: [b(R`$f(x)=|x|$ tại $x_0=0$`, R`$f(x)=|x|$ at $x_0=0$`), b(R`$f(x)=x^2$ tại $x_0=0$`, R`$f(x)=x^2$ at $x_0=0$`), b(R`$f(x)=\frac{1}{x}$ tại $x_0=0$`, R`$f(x)=\frac{1}{x}$ at $x_0=0$`)] },
    hint: b(R`Phản ví dụ phải liên tục tại $x_0$. Hàm nào có đồ thị gãy góc ở đó?`, R`The counterexample must be continuous at $x_0$. Which graph has a corner there?`),
    solution: [
      b(R`$\frac{1}{x}$ không xác định tại $0$, nên không thỏa phần "liên tục". $x^2$ có đạo hàm bằng $0$ tại $0$.`, R`$\frac{1}{x}$ is not defined at $0$, so it fails "continuous". $x^2$ has derivative $0$ at $0$.`),
      b(R`$|x|$ liên tục tại $0$, nhưng tỉ số $\frac{|h|}{h}$ dần tới $1$ khi $h>0$ và tới $-1$ khi $h<0$: không có đạo hàm.`, R`$|x|$ is continuous at $0$, but $\frac{|h|}{h}$ tends to $1$ for $h>0$ and to $-1$ for $h<0$: no derivative.`),
    ],
    takeaway: b(R`Có đạo hàm thì liên tục, nhưng chiều ngược lại cần một phản ví dụ để thấy là sai.`, R`Differentiable implies continuous, but the converse needs a counterexample to see it fails.`),
    checks: [["limit(Abs(x)/x, x, 0, '+')", "1"], ["limit(Abs(x)/x, x, 0, '-')", "-1"]],
  }),
  counter({
    id: "phan-vi-du-can-binh-phuong", band: "10-12", grade: 10,
    title: b(R`Căn của bình phương`, R`Root of a square`),
    prompt: b(R`Câu nói: "Với mọi số nguyên $x$, $\sqrt{x^2}=x$." Hãy nhập một số nguyên làm câu này sai.`, R`The claim: "For every integer $x$, $\sqrt{x^2}=x$." Enter an integer that makes it false.`),
    ask: { type: "counter", min: -1000, max: 1000, model: -3, holds: [0, 2, 7], breaks: (n) => Math.sqrt(n * n) !== n },
    hint: b(R`Căn bậc hai luôn cho kết quả không âm.`, R`A square root is never negative.`),
    solution: [
      b(R`$x=-3$: $\sqrt{(-3)^2}=\sqrt9=3\ne-3$.`, R`$x=-3$: $\sqrt{(-3)^2}=\sqrt9=3\ne-3$.`),
      b(R`Câu đúng là $\sqrt{x^2}=|x|$. Quên điều này là lỗi hay gặp khi rút gọn biểu thức có căn.`, R`The true statement is $\sqrt{x^2}=|x|$. Forgetting it is a common slip when simplifying roots.`),
    ],
    takeaway: b(R`Một số âm thường là phản ví dụ cho các quy tắc chỉ đúng với số dương.`, R`A negative number is often the counterexample to rules that only hold for positives.`),
    checks: [["sqrt((-3)**2)", "3"]],
  }),
];

/** Chứng minh: sắp xếp các bước thành một lập luận chặt; mỗi bài có định lý Lean tương ứng. */
export const proofItems: Item[] = [
  proof({
    id: "chung-minh-chia-10", band: "1-5", grade: 4,
    title: b(R`Chia hết cho $10$ thì chia hết cho $5$`, R`Divisible by $10$, so by $5$`),
    prompt: b(R`Vì sao một số chia hết cho $10$ thì cũng chia hết cho $5$? Hãy xếp các bước theo đúng thứ tự.`, R`Why is a number divisible by $10$ also divisible by $5$? Put the steps in the right order.`),
    ask: { type: "order", steps: [b(R`Số chia hết cho $10$ viết được thành $10\cdot k$ với $k$ là số tự nhiên.`, R`A number divisible by $10$ can be written as $10\cdot k$ for a whole number $k$.`), b(R`Mà $10\cdot k=5\cdot(2\cdot k)$.`, R`And $10\cdot k=5\cdot(2\cdot k)$.`), b(R`Số đó bằng $5$ nhân một số tự nhiên, nên chia hết cho $5$.`, R`The number is $5$ times a whole number, so it is divisible by $5$.`)] },
    hint: b(R`Bắt đầu bằng việc viết ra "chia hết cho $10$" nghĩa là gì.`, R`Start by writing what "divisible by $10$" means.`),
    solution: [b(R`Một chứng minh đi từ định nghĩa, qua một phép biến đổi, tới kết luận.`, R`A proof goes from the definition, through one manipulation, to the conclusion.`)],
    takeaway: b(R`Chứng minh bắt đầu bằng việc viết định nghĩa ra thành phép tính.`, R`A proof starts by turning the definition into a calculation.`),
    checks: [["10*k-5*(2*k)", "0"]],
    lean: "div10Div5",
  }),
  proof({
    id: "chung-minh-hai-so-chan", band: "1-5", grade: 3,
    title: b(R`Tổng hai số chẵn`, R`The sum of two evens`),
    prompt: b(R`Chứng minh tổng của hai số chẵn là một số chẵn. Hãy xếp các bước theo đúng thứ tự.`, R`Prove that the sum of two even numbers is even. Put the steps in the right order.`),
    ask: { type: "order", steps: [b(R`Số chẵn thứ nhất là $2\cdot a$, số chẵn thứ hai là $2\cdot b$.`, R`The first even number is $2\cdot a$, the second is $2\cdot b$.`), b(R`Tổng của chúng là $2\cdot a+2\cdot b=2\cdot(a+b)$.`, R`Their sum is $2\cdot a+2\cdot b=2\cdot(a+b)$.`), b(R`Tổng bằng $2$ nhân một số tự nhiên, nên là số chẵn.`, R`The sum is $2$ times a whole number, so it is even.`)] },
    hint: b(R`Số chẵn là số viết được thành $2$ nhân một số.`, R`An even number is $2$ times some number.`),
    solution: [b(R`Dùng hai chữ khác nhau $a$ và $b$, vì hai số chẵn không nhất thiết bằng nhau.`, R`Use two different letters $a$ and $b$, because the two even numbers need not be equal.`)],
    takeaway: b(R`Dùng chữ cái thay cho số cụ thể thì chứng minh đúng cho mọi trường hợp cùng lúc.`, R`Letters instead of specific numbers make the proof cover every case at once.`),
    checks: [["2*a+2*b-2*(a+b)", "0"]],
    lean: "evenAddEven",
  }),
  proof({
    id: "chung-minh-tong-chu-so", band: "1-5", grade: 5,
    title: b(R`Dấu hiệu chia hết cho $3$`, R`The test for $3$`),
    prompt: b(R`Với một số có hai chữ số, vì sao nếu tổng hai chữ số chia hết cho $3$ thì số đó chia hết cho $3$? Hãy xếp các bước theo đúng thứ tự.`, R`For a two-digit number, why does a digit sum divisible by $3$ make the number divisible by $3$? Put the steps in the right order.`),
    ask: { type: "order", steps: [b(R`Số có chữ số hàng chục $a$ và hàng đơn vị $b$ bằng $10\cdot a+b$.`, R`The number with tens digit $a$ and units digit $b$ equals $10\cdot a+b$.`), b(R`Viết lại: $10\cdot a+b=9\cdot a+(a+b)$.`, R`Rewrite: $10\cdot a+b=9\cdot a+(a+b)$.`), b(R`$9\cdot a$ chia hết cho $3$, và $a+b$ chia hết cho $3$ theo giả thiết.`, R`$9\cdot a$ is divisible by $3$, and $a+b$ is divisible by $3$ by assumption.`), b(R`Tổng của hai số chia hết cho $3$ thì chia hết cho $3$, nên số đó chia hết cho $3$.`, R`A sum of two multiples of $3$ is a multiple of $3$, so the number is divisible by $3$.`)] },
    hint: b(R`Tách $10\cdot a$ thành $9\cdot a$ cộng một phần còn lại.`, R`Split $10\cdot a$ into $9\cdot a$ plus what is left.`),
    solution: [b(R`Mẹo $10=9+1$ cũng giải thích dấu hiệu chia hết cho $9$.`, R`The trick $10=9+1$ also explains the test for $9$.`)],
    takeaway: b(R`Một dấu hiệu học thuộc trở nên dễ nhớ khi biết vì sao nó đúng.`, R`A memorised rule sticks once you know why it is true.`),
    checks: [["10*a+b-(9*a+(a+b))", "0"]],
    lean: "twoDigitDiv3",
  }),
  proof({
    id: "chung-minh-hai-so-lien-tiep", band: "6-9", grade: 6,
    title: b(R`Tích hai số liên tiếp`, R`Product of two consecutive numbers`),
    prompt: b(R`Chứng minh $n(n+1)$ chia hết cho $2$ với mọi số tự nhiên $n$. Hãy xếp các bước theo đúng thứ tự.`, R`Prove that $n(n+1)$ is divisible by $2$ for every whole number $n$. Put the steps in the right order.`),
    ask: { type: "order", steps: [b(R`Xét hai trường hợp: $n$ chẵn hoặc $n$ lẻ.`, R`Consider two cases: $n$ even or $n$ odd.`), b(R`Nếu $n$ chẵn thì $n(n+1)$ có thừa số chẵn là $n$.`, R`If $n$ is even, $n(n+1)$ has the even factor $n$.`), b(R`Nếu $n$ lẻ thì $n+1$ chẵn, nên $n(n+1)$ có thừa số chẵn là $n+1$.`, R`If $n$ is odd, $n+1$ is even, so $n(n+1)$ has the even factor $n+1$.`), b(R`Cả hai trường hợp đều có thừa số chẵn, nên $n(n+1)$ chia hết cho $2$.`, R`Both cases have an even factor, so $n(n+1)$ is divisible by $2$.`)] },
    hint: b(R`Khi không biết $n$ là số gì, chia ra các trường hợp mà mọi số đều rơi vào một trong số đó.`, R`When you do not know what $n$ is, split into cases that every number falls into.`),
    solution: [b(R`Chia trường hợp chỉ đúng khi các trường hợp bao hết mọi khả năng: mọi số tự nhiên đều chẵn hoặc lẻ.`, R`Splitting into cases only works when the cases cover everything: every whole number is even or odd.`)],
    takeaway: b(R`Chia trường hợp phải bao hết mọi khả năng và xét đủ từng trường hợp.`, R`A case split must cover every possibility, and each case must be finished.`),
    checks: [["expand(n*(n+1))", "n**2+n"]],
    lean: "consecutiveEven",
  }),
  proof({
    id: "chung-minh-binh-phuong-tong", band: "6-9", grade: 8,
    title: b(R`Bình phương của một tổng`, R`The square of a sum`),
    prompt: b(R`Chứng minh $(a+b)^2=a^2+2ab+b^2$. Hãy xếp các bước theo đúng thứ tự.`, R`Prove that $(a+b)^2=a^2+2ab+b^2$. Put the steps in the right order.`),
    ask: { type: "order", steps: [b(R`Theo định nghĩa lũy thừa: $(a+b)^2=(a+b)(a+b)$.`, R`By the definition of a power: $(a+b)^2=(a+b)(a+b)$.`), b(R`Nhân phân phối: $(a+b)(a+b)=a(a+b)+b(a+b)$.`, R`Distribute: $(a+b)(a+b)=a(a+b)+b(a+b)$.`), b(R`Nhân tiếp: $a(a+b)+b(a+b)=a^2+ab+ba+b^2$.`, R`Distribute again: $a(a+b)+b(a+b)=a^2+ab+ba+b^2$.`), b(R`Vì $ab=ba$ nên tổng bằng $a^2+2ab+b^2$.`, R`Since $ab=ba$, the sum equals $a^2+2ab+b^2$.`)] },
    hint: b(R`Bắt đầu từ vế trái và chỉ dùng các tính chất của phép nhân.`, R`Start from the left side and use only the properties of multiplication.`),
    solution: [b(R`Mỗi dấu bằng dựa trên một tính chất: định nghĩa lũy thừa, phân phối, giao hoán.`, R`Each equals sign rests on one property: the definition of a power, distributivity, commutativity.`)],
    takeaway: b(R`Mỗi bước của chứng minh nên nói được nó dựa trên tính chất nào.`, R`Each step of a proof should be able to name the property it uses.`),
    checks: [["expand((a+b)**2)", "a**2+2*a*b+b**2"]],
    lean: "sqSum",
  }),
  proof({
    id: "chung-minh-ba-so-lien-tiep", band: "6-9", grade: 6,
    title: b(R`Tổng ba số liên tiếp`, R`Three consecutive numbers`),
    prompt: b(R`Chứng minh tổng ba số tự nhiên liên tiếp luôn chia hết cho $3$. Hãy xếp các bước theo đúng thứ tự.`, R`Prove that the sum of three consecutive whole numbers is always divisible by $3$. Put the steps in the right order.`),
    ask: { type: "order", steps: [b(R`Gọi ba số liên tiếp là $n$, $n+1$, $n+2$.`, R`Call the three consecutive numbers $n$, $n+1$, $n+2$.`), b(R`Tổng của chúng là $n+(n+1)+(n+2)=3n+3$.`, R`Their sum is $n+(n+1)+(n+2)=3n+3$.`), b(R`$3n+3=3(n+1)$ là $3$ nhân một số tự nhiên, nên chia hết cho $3$.`, R`$3n+3=3(n+1)$ is $3$ times a whole number, so it is divisible by $3$.`)] },
    hint: b(R`Đặt tên cho số nhỏ nhất, hai số kia viết theo nó.`, R`Name the smallest number and write the other two in terms of it.`),
    solution: [b(R`Một cái tên chung cho mọi bộ ba số liên tiếp biến một quan sát thành chứng minh.`, R`One name that fits every run of three turns an observation into a proof.`)],
    takeaway: b(R`Gọi tên đối tượng bằng chữ là bước đầu của hầu hết chứng minh đại số.`, R`Naming the objects with letters is the first step of most algebra proofs.`),
    checks: [["n+(n+1)+(n+2)-3*(n+1)", "0"]],
    lean: "threeConsecutive",
  }),
  proof({
    id: "chung-minh-quy-nap", band: "10-12", grade: 11,
    title: b(R`Quy nạp: tổng các số lẻ`, R`Induction: the sum of odd numbers`),
    prompt: b(R`Chứng minh $1+3+5+\dots+(2n-1)=n^2$ với mọi $n\ge1$ bằng quy nạp. Hãy xếp các bước theo đúng thứ tự.`, R`Prove $1+3+5+\dots+(2n-1)=n^2$ for every $n\ge1$ by induction. Put the steps in the right order.`),
    ask: { type: "order", steps: [b(R`Với $n=1$: vế trái là $1$, vế phải là $1^2=1$, đúng.`, R`For $n=1$: the left side is $1$, the right side is $1^2=1$, true.`), b(R`Giả sử đúng với $n=k$: $1+3+\dots+(2k-1)=k^2$.`, R`Assume it holds for $n=k$: $1+3+\dots+(2k-1)=k^2$.`), b(R`Cộng $2k+1$ vào hai vế: $1+3+\dots+(2k+1)=k^2+2k+1$.`, R`Add $2k+1$ to both sides: $1+3+\dots+(2k+1)=k^2+2k+1$.`), b(R`Vì $k^2+2k+1=(k+1)^2$ nên mệnh đề đúng với $n=k+1$, do đó đúng với mọi $n\ge1$.`, R`Since $k^2+2k+1=(k+1)^2$, the statement holds for $n=k+1$, so it holds for every $n\ge1$.`)] },
    hint: b(R`Quy nạp có hai phần: bước đầu, rồi bước chuyển từ $k$ sang $k+1$.`, R`Induction has two parts: the base case, then the step from $k$ to $k+1$.`),
    solution: [b(R`Bước đầu như viên domino đầu tiên; bước chuyển bảo đảm viên nào đổ cũng làm đổ viên sau.`, R`The base case is the first domino; the step makes sure each falling domino knocks over the next.`)],
    takeaway: b(R`Quy nạp biến vô số trường hợp thành hai việc cần kiểm.`, R`Induction turns infinitely many cases into two things to check.`),
    checks: [["summation(2*k-1, (k, 1, n))", "n**2"], ["k**2+2*k+1-(k+1)**2", "0"]],
    lean: "oddSumEq",
  }),
  proof({
    id: "chung-minh-phan-chung", band: "10-12", grade: 10,
    title: b(R`Phản chứng: $n^2$ chẵn thì $n$ chẵn`, R`Contradiction: $n^2$ even means $n$ even`),
    prompt: b(R`Chứng minh: nếu $n^2$ chẵn thì $n$ chẵn, bằng phản chứng. Hãy xếp các bước theo đúng thứ tự.`, R`Prove by contradiction: if $n^2$ is even then $n$ is even. Put the steps in the right order.`),
    ask: { type: "order", steps: [b(R`Giả sử ngược lại: $n$ lẻ, tức $n=2k+1$.`, R`Suppose the opposite: $n$ is odd, so $n=2k+1$.`), b(R`Khi đó $n^2=4k^2+4k+1=2(2k^2+2k)+1$ là số lẻ.`, R`Then $n^2=4k^2+4k+1=2(2k^2+2k)+1$ is odd.`), b(R`Điều này mâu thuẫn với giả thiết $n^2$ chẵn.`, R`This contradicts the assumption that $n^2$ is even.`), b(R`Vậy giả sử sai, $n$ phải là số chẵn.`, R`So the supposition is false and $n$ must be even.`)] },
    hint: b(R`Phản chứng bắt đầu bằng việc giả sử điều cần chứng minh là sai.`, R`A proof by contradiction starts by assuming the conclusion is false.`),
    solution: [b(R`Kết quả này là bước chính trong chứng minh $\sqrt2$ là số vô tỉ.`, R`This result is the key step in proving that $\sqrt2$ is irrational.`)],
    takeaway: b(R`Khi đi thẳng khó, giả sử điều ngược lại và tìm mâu thuẫn.`, R`When the direct road is hard, assume the opposite and look for a contradiction.`),
    checks: [["expand((2*k+1)**2)", "4*k**2+4*k+1"]],
    lean: "sqEvenEven",
  }),
  proof({
    id: "chung-minh-cosi", band: "10-12", grade: 10,
    title: b(R`Bất đẳng thức $a^2+b^2\ge2ab$`, R`The inequality $a^2+b^2\ge2ab$`),
    prompt: b(R`Chứng minh $a^2+b^2\ge2ab$ với mọi số thực $a,b$. Hãy xếp các bước theo đúng thứ tự.`, R`Prove that $a^2+b^2\ge2ab$ for all real numbers $a,b$. Put the steps in the right order.`),
    ask: { type: "order", steps: [b(R`Xét hiệu hai vế: $a^2+b^2-2ab$.`, R`Look at the difference: $a^2+b^2-2ab$.`), b(R`Hiệu đó bằng $(a-b)^2$.`, R`That difference equals $(a-b)^2$.`), b(R`Bình phương của một số thực luôn $\ge0$, nên $(a-b)^2\ge0$.`, R`The square of a real number is always $\ge0$, so $(a-b)^2\ge0$.`), b(R`Vậy $a^2+b^2\ge2ab$, dấu bằng xảy ra khi $a=b$.`, R`So $a^2+b^2\ge2ab$, with equality when $a=b$.`)] },
    hint: b(R`Muốn so sánh hai vế, xét hiệu của chúng.`, R`To compare two sides, look at their difference.`),
    solution: [b(R`Đưa một bất đẳng thức về "một bình phương thì không âm" là cách làm dùng được rất nhiều lần.`, R`Reducing an inequality to "a square is never negative" is a move you will use again and again.`)],
    takeaway: b(R`Chứng minh bất đẳng thức thường bắt đầu bằng xét hiệu và kết thúc bằng một điều luôn đúng.`, R`Inequality proofs often start with the difference and end at something always true.`),
    checks: [["expand((a-b)**2)", "a**2-2*a*b+b**2"]],
    lean: "amGmTwo",
  }),
];
