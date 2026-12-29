import { b, R, type Competency } from "./types.ts";

/** Tám năng lực, theo thứ tự hiện trên trang. */
export const COMPETENCIES: Competency[] = [
  {
    id: "logic",
    name: { vi: "Tư duy logic", en: "Logical thinking", fr: "Raisonnement logique", ja: "論理的思考" },
    short: b(R`Đi từ điều đã biết tới điều chắc chắn đúng, từng bước một.`, R`Go from what you know to what must be true, one step at a time.`),
    what: b(R`Tư duy logic là suy ra một điều chắc chắn đúng từ những điều đã biết, không đoán và không nhảy cóc. Bạn dùng các từ "nếu… thì…", "và", "hoặc", "không", "với mọi", "tồn tại" một cách chính xác.`, R`Logical thinking means deriving something that must be true from what you already know, with no guessing and no leaps. You use "if… then…", "and", "or", "not", "for all" and "there exists" precisely.`),
    why: b(R`Mỗi lời giải là một chuỗi suy luận; chỉ một bước sai là cả bài sai. Logic cũng giúp đọc đúng đề, nhất là các câu Đúng/Sai trong đề thi.`, R`Every solution is a chain of reasoning; one broken link breaks the whole. Logic also helps you read questions correctly, especially true-or-false items in exams.`),
    signs: [b(R`Bạn nói được mỗi bước dựa vào điều gì.`, R`You can say what each step relies on.`), b(R`Bạn phân biệt được một câu và câu đảo của nó.`, R`You can tell a statement from its converse.`), b(R`Bạn thử giả sử một trường hợp rồi đi tới cùng.`, R`You try assuming one case and follow it through.`)],
    example: {
      title: b(R`Ba hộp dán nhãn sai`, R`Three mislabelled boxes`),
      prompt: b(R`Ba hộp dán nhãn "Táo", "Cam" và "Táo và Cam", nhưng cả ba nhãn đều sai. Bạn chỉ được lấy một quả từ một hộp mà không nhìn vào trong. Làm sao biết đúng cả ba hộp?`, R`Three boxes are labelled "Apples", "Oranges" and "Apples and Oranges", but all three labels are wrong. You may take one fruit from one box without looking inside. How do you identify all three?`),
      steps: [
        b(R`Lấy một quả từ hộp dán "Táo và Cam". Nhãn sai nên hộp này chỉ có một loại.`, R`Take a fruit from the box labelled "Apples and Oranges". Its label is wrong, so it holds only one kind.`),
        b(R`Giả sử lấy ra táo: hộp đó là hộp "Táo".`, R`Say you draw an apple: that box is "Apples".`),
        b(R`Hộp dán "Cam" không thể là cam (nhãn sai) và không còn là táo, nên nó là "Táo và Cam".`, R`The box labelled "Oranges" cannot be oranges (wrong label) and cannot be apples now, so it is "Apples and Oranges".`),
        b(R`Hộp còn lại, dán "Táo", là hộp "Cam".`, R`The last box, labelled "Apples", is "Oranges".`),
      ],
      answer: b(R`Một quả từ hộp "Táo và Cam" là đủ để biết cả ba hộp.`, R`One fruit from the "Apples and Oranges" box settles all three.`),
      checks: [],
    },
    related: [
      { href: "/to-mo", label: b(R`Góc tò mò`, R`Curiosity corner`), note: b(R`Mỗi ngày một câu đố cần suy luận.`, R`A reasoning puzzle every day.`) },
      { href: "/tu-duy", label: b(R`Tư duy và sáng tạo`, R`Thinking and creating`), note: b(R`Bài đố mẹo theo từng lớp.`, R`Puzzles for every grade.`) },
    ],
  },
  {
    id: "phan-bien",
    name: { vi: "Tư duy phản biện", en: "Critical thinking", fr: "Esprit critique", ja: "批判的思考" },
    short: b(R`Không tin ngay: soát căn cứ, điều kiện và con số.`, R`Do not believe at once: check the grounds, the conditions and the numbers.`),
    what: b(R`Tư duy phản biện là đọc một lời giải, một lập luận hay một con số rồi tự hỏi: căn cứ ở đâu, điều kiện có đủ không, có cách hiểu nào khác không. Bạn tìm được chỗ sai và nói được vì sao nó sai.`, R`Critical thinking means reading a solution, an argument or a number and asking: what is it based on, are the conditions met, could it mean something else? You find the flaw and say why it is a flaw.`),
    why: b(R`Bạn sẽ tự soát bài của mình tốt hơn, làm tốt câu Đúng/Sai, và không bị lừa bởi quảng cáo hay tin tức dùng số liệu sai cách.`, R`You check your own work better, handle true-or-false questions well, and are not fooled by adverts or news that misuse numbers.`),
    signs: [b(R`Bạn hỏi "phần trăm của cái gì?".`, R`You ask "percent of what?".`), b(R`Bạn kiểm điều kiện trước khi chia hay bình phương.`, R`You check conditions before dividing or squaring.`), b(R`Bạn đối chiếu đáp số với tình huống.`, R`You test the answer against the situation.`)],
    example: {
      title: b(R`Chứng minh $2=1$?`, R`A proof that $2=1$?`),
      prompt: b(R`Cho $a=b\ne0$. Ta có $a^2=ab$, nên $a^2-b^2=ab-b^2$, tức $(a-b)(a+b)=b(a-b)$. Chia hai vế cho $a-b$ được $a+b=b$, tức $2b=b$, vậy $2=1$. Sai ở đâu?`, R`Let $a=b\ne0$. Then $a^2=ab$, so $a^2-b^2=ab-b^2$, that is $(a-b)(a+b)=b(a-b)$. Dividing by $a-b$ gives $a+b=b$, so $2b=b$ and $2=1$. Where is the mistake?`),
      steps: [
        b(R`Mọi bước biến đổi đến $(a-b)(a+b)=b(a-b)$ đều đúng.`, R`Every step up to $(a-b)(a+b)=b(a-b)$ is correct.`),
        b(R`Nhưng $a=b$ nên $a-b=0$: bước "chia cho $a-b$" là chia cho $0$.`, R`But $a=b$, so $a-b=0$: "dividing by $a-b$" divides by $0$.`),
        b(R`Phương trình $0\cdot x=0\cdot y$ không cho phép kết luận $x=y$.`, R`The equation $0\cdot x=0\cdot y$ does not let you conclude $x=y$.`),
      ],
      answer: b(R`Lỗi là chia cho $a-b=0$.`, R`The mistake is dividing by $a-b=0$.`),
      checks: [],
    },
    related: [
      { href: "/tu-duy", label: b(R`Tư duy và sáng tạo`, R`Thinking and creating`), note: b(R`Các bài tìm lỗi sai theo lớp.`, R`Spot-the-error problems by grade.`) },
      { href: "/khong-may-tinh", label: b(R`Vòng không máy tính`, R`No-calculator round`), note: b(R`Tập nhận ra khi một con số vô lý.`, R`Practise spotting a number that makes no sense.`) },
    ],
  },
  {
    id: "truu-tuong",
    name: { vi: "Tư duy trừu tượng", en: "Abstract thinking", fr: "Pensée abstraite", ja: "抽象的思考" },
    short: b(R`Bỏ chi tiết của câu chuyện, giữ lại cấu trúc toán học.`, R`Drop the story's details and keep the mathematical structure.`),
    what: b(R`Tư duy trừu tượng là nhìn qua câu chuyện để thấy cấu trúc bên dưới: kẹo, ghế hay bóng đèn không quan trọng, quan trọng là phép toán và quan hệ giữa các đại lượng. Bạn dùng chữ và kí hiệu để nói về mọi trường hợp cùng lúc.`, R`Abstract thinking means seeing the structure under a story: sweets, chairs or light bulbs do not matter, the operation and the relations do. You use letters and symbols to talk about every case at once.`),
    why: b(R`Khi nhận ra hai bài khác nhau có cùng cấu trúc, giải một bài là giải được cả nhóm. Đó là lí do đại số, hàm số và hình học giải tích có ích.`, R`Once two different problems share a structure, solving one solves the group. That is why algebra, functions and coordinate geometry are useful.`),
    signs: [b(R`Bạn nói "bài này giống bài kia" và chỉ ra vì sao.`, R`You say "this is like that one" and explain why.`), b(R`Bạn dùng chữ thay cho số cụ thể.`, R`You use letters instead of specific numbers.`), b(R`Bạn làm việc với tính chất thay vì công thức.`, R`You work with properties instead of formulas.`)],
    example: {
      title: b(R`Bắt tay, đá bóng và nối điểm`, R`Handshakes, matches and lines`),
      prompt: b(R`(1) $5$ người, mỗi cặp bắt tay một lần. (2) $5$ đội bóng, mỗi cặp đá một trận. (3) $5$ điểm, nối mỗi cặp bằng một đoạn thẳng. Mỗi bài có đáp số bao nhiêu?`, R`(1) $5$ people, each pair shakes hands once. (2) $5$ teams, each pair plays once. (3) $5$ points, each pair joined by a segment. What is each answer?`),
      steps: [
        b(R`Bỏ người, đội, điểm: cả ba bài đều hỏi "có bao nhiêu cặp trong $5$ thứ".`, R`Drop people, teams and points: all three ask "how many pairs among $5$ things".`),
        b(R`Mỗi thứ ghép với $4$ thứ còn lại, mỗi cặp được đếm hai lần: $\frac{5\cdot4}{2}=10$.`, R`Each thing pairs with the other $4$, each pair counted twice: $\frac{5\cdot4}{2}=10$.`),
        b(R`Tổng quát: $n$ thứ có $\frac{n(n-1)}{2}=C_n^2$ cặp.`, R`In general: $n$ things have $\frac{n(n-1)}{2}=C_n^2$ pairs.`),
      ],
      answer: b(R`Cả ba bài đều có đáp số $10$.`, R`All three answers are $10$.`),
      checks: [{ expr: "binomial(5,2)", expect: "10" }],
    },
    related: [
      { href: "/phuong-phap", label: b(R`Phương pháp giải`, R`Problem-solving methods`), note: b(R`Nhóm các bài theo cấu trúc chung.`, R`Problems grouped by shared structure.`) },
      { href: "/xuong-hinh?khu=dung-hinh&cong-cu=bien-hinh", label: b(R`Ghép phép biến hình`, R`Compose transformations`), note: b(R`Xem phép biến hình như một đối tượng để ghép.`, R`Treat transformations as objects you combine.`) },
    ],
  },
  {
    id: "khai-quat",
    name: { vi: "Khái quát hóa", en: "Generalisation", fr: "Généralisation", ja: "一般化" },
    short: b(R`Từ vài trường hợp tìm ra quy luật chung, rồi kiểm lại.`, R`Find a general rule from a few cases, then check it.`),
    what: b(R`Khái quát hóa là thử vài trường hợp, nhận ra điều lặp lại, viết nó thành quy luật cho mọi trường hợp, rồi tìm lí do vì sao quy luật đúng. Một quy luật chưa có lí do mới chỉ là một dự đoán.`, R`Generalising means trying a few cases, noticing what repeats, writing it as a rule for every case, and finding the reason it holds. A rule without a reason is only a guess.`),
    why: b(R`Công thức trong sách đều ra đời theo cách này. Biết tự khái quát, bạn dựng lại được công thức khi quên, và giải được dạng bài chưa gặp.`, R`Every textbook formula was born this way. If you can generalise, you can rebuild a formula you forgot and solve types you have not met.`),
    signs: [b(R`Bạn lập bảng các trường hợp nhỏ.`, R`You tabulate small cases.`), b(R`Bạn viết quy luật cho trường hợp thứ $n$.`, R`You write the rule for case $n$.`), b(R`Bạn thử thêm một ví dụ khác kiểu trước khi tin.`, R`You test one different kind of example before believing it.`)],
    example: {
      title: b(R`Tổng các số lẻ đầu tiên`, R`The first odd numbers`),
      prompt: b(R`Tính $1$, $1+3$, $1+3+5$, $1+3+5+7$. Bạn đoán $1+3+\dots+(2n-1)$ bằng bao nhiêu, và vì sao?`, R`Work out $1$, $1+3$, $1+3+5$, $1+3+5+7$. What do you guess $1+3+\dots+(2n-1)$ equals, and why?`),
      steps: [
        b(R`Các tổng là $1$, $4$, $9$, $16$: đều là số chính phương.`, R`The sums are $1$, $4$, $9$, $16$: all perfect squares.`),
        b(R`Đoán: tổng $n$ số lẻ đầu tiên là $n^2$.`, R`Guess: the first $n$ odd numbers add up to $n^2$.`),
        b(R`Lí do bằng hình: hình vuông $n\cdot n$ ô lớn thêm thành $(n+1)\cdot(n+1)$ khi ghép thêm một hình chữ L gồm $2n+1$ ô.`, R`A picture explains it: an $n\cdot n$ square grows to $(n+1)\cdot(n+1)$ by adding an L-shape of $2n+1$ cells.`),
      ],
      answer: b(R`$1+3+\dots+(2n-1)=n^2$; phần Chứng minh có lời chứng minh bằng quy nạp.`, R`$1+3+\dots+(2n-1)=n^2$; the Proof section proves it by induction.`),
      checks: [{ expr: "summation(2*k-1, (k, 1, n))", expect: "n**2" }],
      lean: "oddSumEq",
    },
    related: [
      { href: "/vi-sao", label: b(R`Vì sao công thức đúng`, R`Why formulas are true`), note: b(R`Tự dựng lại công thức từ trường hợp nhỏ.`, R`Rebuild formulas from small cases.`) },
      { href: "/sang-tao", label: b(R`Xưởng sáng tạo`, R`Creative studio`), note: b(R`Tìm hết đáp án rồi đoán quy luật.`, R`Find every answer, then guess the rule.`) },
    ],
  },
  {
    id: "phan-vi-du",
    name: { vi: "Tìm phản ví dụ", en: "Finding counterexamples", fr: "Trouver un contre-exemple", ja: "反例を見つける" },
    short: b(R`Một ví dụ duy nhất đủ để bác bỏ một câu nói về "mọi".`, R`One example is enough to refute a claim about "every".`),
    what: b(R`Phản ví dụ là một trường hợp thỏa điều kiện của câu nói nhưng làm kết luận sai. Câu "mọi số… đều…" cần chứng minh mới tin được, nhưng chỉ cần một phản ví dụ là đổ.`, R`A counterexample is a case that meets a claim's conditions but breaks its conclusion. "Every number…" needs a proof to be believed, but one counterexample brings it down.`),
    why: b(R`Tìm phản ví dụ giúp bạn kiểm một dự đoán trước khi tốn công chứng minh, và hiểu rõ vì sao điều kiện của một định lý cần có.`, R`Looking for counterexamples tests a guess before you spend effort proving it, and shows why a theorem needs its conditions.`),
    signs: [b(R`Bạn thử số ở "rìa": $0$, $1$, số âm, số rất lớn.`, R`You try edge cases: $0$, $1$, negatives, huge numbers.`), b(R`Bạn dựng ví dụ có chủ ý.`, R`You build examples on purpose.`), b(R`Bạn sửa câu nói sau khi bác bỏ nó.`, R`You repair a claim after refuting it.`)],
    example: {
      title: b(R`Số nguyên tố của Euler`, R`Euler's prime formula`),
      prompt: b(R`Biểu thức $n^2+n+41$ cho số nguyên tố với $n=0,1,2,\dots,39$. Có phải nó luôn cho số nguyên tố?`, R`The expression $n^2+n+41$ gives a prime for $n=0,1,2,\dots,39$. Does it always give a prime?`),
      steps: [
        b(R`Bốn mươi trường hợp đúng liền nhau trông rất thuyết phục.`, R`Forty cases in a row look very convincing.`),
        b(R`Thử $n=40$: $40^2+40+41=40\cdot41+41=41\cdot41$.`, R`Try $n=40$: $40^2+40+41=40\cdot41+41=41\cdot41$.`),
        b(R`$1681=41^2$ không phải số nguyên tố, nên câu nói sai.`, R`$1681=41^2$ is not prime, so the claim is false.`),
      ],
      answer: b(R`$n=40$ là phản ví dụ: nhiều trường hợp đúng chưa phải là chứng minh.`, R`$n=40$ is a counterexample: many cases that work are not a proof.`),
      checks: [{ expr: "40**2+40+41", expect: "41**2" }],
    },
    related: [
      { href: "/tu-duy", label: b(R`Tư duy và sáng tạo`, R`Thinking and creating`), note: b(R`Các bài phản ví dụ theo lớp.`, R`Counterexample problems by grade.`) },
      { href: "/to-mo", label: b(R`Góc tò mò`, R`Curiosity corner`), note: b(R`Những kết quả bất ngờ làm sai trực giác.`, R`Surprising results that break intuition.`) },
    ],
  },
  {
    id: "chung-minh",
    name: { vi: "Chứng minh Toán học", en: "Mathematical proof", fr: "Démonstration mathématique", ja: "数学的証明" },
    short: b(R`Lập luận chặt chẽ cho thấy một điều đúng với mọi trường hợp.`, R`A tight argument showing something is true in every case.`),
    what: b(R`Chứng minh là một chuỗi bước, mỗi bước dựa trên định nghĩa, giả thiết hay một điều đã chứng minh, đi tới kết luận. Nó cho biết điều đó đúng với mọi trường hợp, chứ không chỉ những trường hợp đã thử.`, R`A proof is a chain of steps, each resting on a definition, an assumption or something already proved, leading to the conclusion. It shows the result holds in every case, not only those you tried.`),
    why: b(R`Chứng minh là điều làm nên Toán học: nhờ nó ta chắc chắn công thức đúng. Các bài chứng minh ở đây đều đã được kiểm bằng Lean, một trình kiểm chứng minh trên máy tính.`, R`Proof is what makes mathematics: it is how we are sure a formula is right. Every proof here has also been checked by Lean, a computer proof checker.`),
    signs: [b(R`Bạn bắt đầu bằng việc viết định nghĩa ra.`, R`You start by writing out the definition.`), b(R`Bạn nói được mỗi bước dựa vào đâu.`, R`You can say what each step rests on.`), b(R`Bạn chọn được cách: trực tiếp, chia trường hợp, phản chứng, quy nạp.`, R`You can choose an approach: direct, cases, contradiction, induction.`)],
    example: {
      title: b(R`Tổng hai số lẻ`, R`The sum of two odd numbers`),
      prompt: b(R`Chứng minh tổng của hai số lẻ bất kì là số chẵn.`, R`Prove that the sum of any two odd numbers is even.`),
      steps: [
        b(R`Số lẻ là số có dạng $2a+1$. Gọi hai số lẻ là $2a+1$ và $2b+1$.`, R`An odd number has the form $2a+1$. Call the two odd numbers $2a+1$ and $2b+1$.`),
        b(R`Tổng là $(2a+1)+(2b+1)=2a+2b+2=2(a+b+1)$.`, R`The sum is $(2a+1)+(2b+1)=2a+2b+2=2(a+b+1)$.`),
        b(R`Tổng bằng $2$ nhân một số tự nhiên nên là số chẵn.`, R`The sum is $2$ times a whole number, so it is even.`),
      ],
      answer: b(R`Tổng hai số lẻ luôn là số chẵn, với mọi cặp số lẻ.`, R`The sum of two odd numbers is always even, for every pair.`),
      checks: [{ expr: "(2*a+1)+(2*b+1)-2*(a+b+1)", expect: "0" }],
      lean: "oddAddOdd",
    },
    related: [
      { href: "/xuong-hinh?khu=bai-tap&cong-cu=de-bai", label: b(R`Từ đề bài: vẽ và chứng minh`, R`From a problem: draw and prove`), note: b(R`Gõ đề hình học, xem từng điều được chứng minh.`, R`Type a geometry problem and see each claim proved.`) },
      { href: "/xuong-hinh?khu=dinh-ly&cong-cu=dinh-ly", label: b(R`Định lý trong Xưởng hình`, R`Theorems in the workshop`), note: b(R`Kéo hình để thấy định lý luôn đúng.`, R`Drag a figure to see a theorem keep holding.`) },
      { href: "/vi-sao", label: b(R`Vì sao công thức đúng`, R`Why formulas are true`), note: b(R`Tự chọn từng bước để dựng lại công thức.`, R`Pick each step to rebuild a formula.`) },
      { href: "/khoa-hoc/python", label: b(R`Lập trình và Lean`, R`Programming and Lean`), note: b(R`Viết chứng minh để máy kiểm.`, R`Write proofs a computer checks.`) },
    ],
  },
  {
    id: "mo-hinh",
    name: { vi: "Mô hình hóa vấn đề thực tế", en: "Modelling real problems", fr: "Modéliser des problèmes réels", ja: "現実の問題のモデル化" },
    short: b(R`Dịch tình huống thật thành toán, giải, rồi hỏi mô hình đúng tới đâu.`, R`Turn a real situation into maths, solve it, then ask how far the model holds.`),
    what: b(R`Mô hình hóa là chọn những gì quan trọng trong một tình huống, viết chúng thành phép tính, phương trình hay hàm số, giải, rồi đọc kết quả trở lại tình huống. Bước cuối là hỏi: mình đã giả sử gì, và khi nào mô hình sai?`, R`Modelling means picking what matters in a situation, writing it as a calculation, an equation or a function, solving, and reading the result back into the situation. The last step asks: what did I assume, and when does the model fail?`),
    why: b(R`Đây là cách Toán học được dùng ngoài lớp học: tính tiền, chọn gói cước, dự báo, thiết kế. Đề thi THPT từ năm $2025$ cũng có nhiều câu thực tế.`, R`This is how mathematics is used outside class: budgets, phone plans, forecasts, design. The Vietnamese school-leaving exam since $2025$ also has many real-life questions.`),
    signs: [b(R`Bạn viết ra mình đã giả sử điều gì.`, R`You write down what you assumed.`), b(R`Bạn làm tròn đáp số theo đúng tình huống.`, R`You round answers the way the situation needs.`), b(R`Bạn nói được khi nào mô hình không còn đúng.`, R`You can say when the model stops working.`)],
    example: {
      title: b(R`Cước taxi`, R`A taxi fare`),
      prompt: b(R`Một hãng taxi tính $12$ nghìn đồng cho km đầu và $15$ nghìn đồng cho mỗi km tiếp theo. Đi $8$ km hết bao nhiêu?`, R`A taxi firm charges $12$ thousand dong for the first km and $15$ thousand for each further km. How much does an $8$ km ride cost?`),
      steps: [
        b(R`Mô hình: đi $x$ km (với $x\ge1$) thì giá là $y=12+15(x-1)$ nghìn đồng.`, R`Model: a ride of $x$ km (with $x\ge1$) costs $y=12+15(x-1)$ thousand dong.`),
        b(R`Với $x=8$: $y=12+15\cdot7=117$ nghìn đồng.`, R`For $x=8$: $y=12+15\cdot7=117$ thousand dong.`),
        b(R`Giới hạn: hãng thật tính theo từng đoạn ngắn, có phí chờ và giá đêm, nên đây là ước tính.`, R`Limits: real firms charge by short stretches and add waiting and night fees, so this is an estimate.`),
      ],
      answer: b(R`Khoảng $117$ nghìn đồng, nếu mô hình đúng với cách hãng tính.`, R`About $117$ thousand dong, if the model matches how the firm charges.`),
      checks: [{ expr: "12+15*(8-1)", expect: "117" }],
    },
    related: [
      { href: "/khoa-hoc/doi-song", label: b(R`Toán trong đời sống`, R`Maths in everyday life`), note: b(R`Các tình huống thật với số liệu thật.`, R`Real situations with real figures.`) },
      { href: "/xuong-hinh?khu=thuc-dia&cong-cu=tram-do", label: b(R`Trạm đo thực địa`, R`Survey station`), note: b(R`Đo sông, đo cây và xem sai số.`, R`Measure a river or a tree and see the error.`) },
    ],
  },
  {
    id: "so-sanh",
    name: { vi: "So sánh nhiều phương pháp giải", en: "Comparing solution methods", fr: "Comparer plusieurs méthodes", ja: "複数の解き方を比べる" },
    short: b(R`Giải một bài bằng nhiều cách và biết khi nào dùng cách nào.`, R`Solve one problem several ways and know when to use which.`),
    what: b(R`So sánh phương pháp là giải cùng một bài bằng hai, ba cách, rồi so xem cách nào ngắn, cách nào dễ sai, cách nào dùng được cho bài khó hơn. Hai cách cho cùng đáp số cũng là cách tự kiểm tra tốt nhất.`, R`Comparing methods means solving the same problem two or three ways, then asking which is shortest, which is error-prone, and which still works on harder problems. Two methods that agree are also the best self-check.`),
    why: b(R`Khi cách quen thuộc không dùng được, bạn vẫn còn đường. Trong giờ thi, chọn đúng cách ngay từ đầu tiết kiệm rất nhiều thời gian.`, R`When the familiar method fails, you still have a way forward. In an exam, picking the right method at the start saves a lot of time.`),
    signs: [b(R`Bạn nhìn con số trước khi chọn cách.`, R`You look at the numbers before choosing a method.`), b(R`Bạn biết cách nào là cách "chung" dùng được mọi lúc.`, R`You know which method is the general one that always works.`), b(R`Bạn dùng cách thứ hai để kiểm đáp số.`, R`You use a second method to check the answer.`)],
    example: {
      title: b(R`Cộng từ $1$ đến $100$`, R`Adding $1$ to $100$`),
      prompt: b(R`Tính $1+2+3+\dots+100$ bằng ba cách và so sánh.`, R`Find $1+2+3+\dots+100$ three ways and compare them.`),
      steps: [
        b(R`Cách 1, cộng lần lượt: đúng nhưng cần $99$ phép cộng và dễ nhầm.`, R`Way 1, add one by one: correct but $99$ additions and easy to slip.`),
        b(R`Cách 2, ghép cặp như Gauss: $1+100=2+99=\dots=101$, có $50$ cặp, được $5050$.`, R`Way 2, pair up like Gauss: $1+100=2+99=\dots=101$, $50$ pairs, giving $5050$.`),
        b(R`Cách 3, hình tam giác chấm: hai tam giác ghép thành hình chữ nhật $100\cdot101$, nên tổng là $\frac{100\cdot101}{2}=5050$.`, R`Way 3, a dot triangle: two triangles make a $100\cdot101$ rectangle, so the sum is $\frac{100\cdot101}{2}=5050$.`),
      ],
      answer: b(R`$5050$. Cách 2 nhanh để tính, cách 3 cho thấy vì sao công thức $\frac{n(n+1)}{2}$ đúng với mọi $n$.`, R`$5050$. Way 2 is quick to compute; way 3 shows why $\frac{n(n+1)}{2}$ works for every $n$.`),
      checks: [{ expr: "summation(k, (k, 1, 100))", expect: "5050" }],
    },
    related: [
      { href: "/phuong-phap", label: b(R`Phương pháp giải`, R`Problem-solving methods`), note: b(R`Mỗi dạng bài với các cách giải của nó.`, R`Each problem type with its methods.`) },
      { href: "/sang-tao", label: b(R`Xưởng sáng tạo`, R`Creative studio`), note: b(R`Tìm nhiều cách tạo ra cùng một số.`, R`Find many ways to make the same number.`) },
    ],
  },
];

export const HUB_TITLE = { vi: "Tám năng lực tư duy toán học", en: "Eight mathematical thinking skills", fr: "Huit compétences de pensée mathématique", ja: "数学的思考の8つの力" };
