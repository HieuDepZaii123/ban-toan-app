/** Bài bổ sung lớp 7: phép tính đa thức, quan hệ trong tam giác, các đường đồng quy, thu thập dữ liệu. */
import type { GradeChapter, GradeCheck, GradeDrill } from "./types.ts";
import { bai, buoc, chuong, luyen, vd } from "./types.ts";

const R = String.raw;

/** Bài luyện có đáp số: nhập một số. */
function so(prompt: string, answer: string, checks: GradeCheck[], why: string, value: number): GradeDrill {
  return { ...luyen(prompt, answer, checks, why), ask: { kind: "number", value, tolerance: 0.001 } };
}

/** Bài luyện trắc nghiệm, thường là tìm lỗi sai. */
function chon(prompt: string, answer: string, checks: GradeCheck[], why: string, options: string[], correct: number): GradeDrill {
  return { ...luyen(prompt, answer, checks, why), ask: { kind: "choice", options, correct } };
}

/** Bài luyện bốn ý đúng sai. */
function dungSai(prompt: string, answer: string, checks: GradeCheck[], why: string, statements: string[], truth: boolean[]): GradeDrill {
  return { ...luyen(prompt, answer, checks, why), ask: { kind: "truefalse", statements, truth } };
}

// ---------------------------------------------------------------- Phép tính với đa thức một biến

const congTruDaThuc = bai("cong-tru-da-thuc-7", "Cộng và trừ đa thức một biến",
  R`Muốn cộng hoặc trừ hai đa thức một biến, ta bỏ dấu ngoặc rồi gộp các hạng tử có cùng số mũ. Khi trừ, dấu trừ đứng trước ngoặc làm đổi dấu mọi hạng tử trong ngoặc. Kết quả nên viết theo số mũ giảm dần.`,
  [
    vd(R`Cho $A=3x^2-2x+5$ và $B=x^2+4x-1$. Tính $A+B$.`,
      [
        buoc(R`Bỏ ngoặc và nhóm các hạng tử cùng số mũ: $(3x^2+x^2)+(-2x+4x)+(5-1)$.`, R`Chỉ được cộng các hạng tử có cùng phần biến, nên phải nhóm chúng lại trước.`),
        buoc(R`Cộng các hệ số: $4x^2+2x+4$.`, R`Cộng hệ số của $x^2$ là $3+1=4$, của $x$ là $-2+4=2$ và hạng tử tự do là $5-1=4$.`),
      ],
      R`Tổng là $A+B=4x^2+2x+4$.`,
      [{ expr: "expand((3*x**2-2*x+5)+(x**2+4*x-1))", expect: "4*x**2+2*x+4" }]),
    vd(R`Cho $A=5x^2-3x+2$ và $B=2x^2-x+6$. Tính $A-B$.`,
      [
        buoc(R`Bỏ ngoặc của $B$ và đổi dấu từng hạng tử của $B$: $5x^2-3x+2-2x^2+x-6$.`, R`Dấu trừ đứng trước ngoặc nên $-(2x^2-x+6)=-2x^2+x-6$.`),
        buoc(R`Gộp các hạng tử cùng số mũ: $(5-2)x^2+(-3+1)x+(2-6)=3x^2-2x-4$.`, R`Cộng hệ số của từng cặp hạng tử cùng số mũ, kể cả hạng tử tự do.`),
      ],
      R`Hiệu là $A-B=3x^2-2x-4$.`,
      [{ expr: "expand((5*x**2-3*x+2)-(2*x**2-x+6))", expect: "3*x**2-2*x-4" }]),
  ],
  [
    so(R`Cho $P=2x^2+x-3$ và $Q=x^2-x+5$. Tìm hệ số của $x^2$ trong đa thức $P+Q$.`, R`Hệ số của $x^2$ là $3$.`,
      [{ expr: "expand((2*x**2+x-3)+(x**2-x+5)).coeff(x, 2)", expect: "3" }],
      R`Chỉ cộng hệ số của các hạng tử cùng số mũ, nên hệ số của $x^2$ là $2+1=3$.`, 3),
    so(R`Cho $A=4x^2-3x+1$ và $B=x^2-5x+6$. Tìm hệ số của $x$ trong đa thức $A-B$.`, R`Hệ số của $x$ là $2$.`,
      [{ expr: "expand((4*x**2-3*x+1)-(x**2-5*x+6)).coeff(x, 1)", expect: "2" }],
      R`Khi trừ, hạng tử $-5x$ của $B$ đổi thành $+5x$, nên hệ số của $x$ là $-3+5=2$.`, 2),
    chon(R`Mai tính $(3x^2+2x)-(x^2-4x)=2x^2-2x$. Lỗi sai nằm ở đâu?`, R`Mai quên đổi dấu của $-4x$: kết quả đúng là $2x^2+6x$.`,
      [{ expr: "expand((3*x**2+2*x)-(x**2-4*x))", expect: "2*x**2+6*x" }],
      R`Dấu trừ trước ngoặc đổi $-4x$ thành $+4x$, nên hệ số của $x$ là $2+4=6$ chứ không phải $-2$.`,
      [R`Mai quên đổi dấu của $-4x$: kết quả đúng là $2x^2+6x$.`, R`Mai phải cộng hai đa thức chứ không được trừ.`, R`Không có lỗi, $2x^2-2x$ là kết quả đúng.`], 0),
    so(R`Cho $A=x^2+3x-2$ và $B=2x^2-x+4$. Đa thức $C$ thỏa mãn $A+C=B$. Tính giá trị của $C$ tại $x=2$.`, R`Giá trị của $C$ tại $x=2$ là $2$.`,
      [{ expr: "expand((2*x**2-x+4)-(x**2+3*x-2))", expect: "x**2-4*x+6" }, { expr: "((2*x**2-x+4)-(x**2+3*x-2)).subs(x, 2)", expect: "2" }],
      R`Có $C=B-A=x^2-4x+6$, nên tại $x=2$ giá trị là $4-8+6=2$.`, 2),
  ],
  {
    whyTrue: R`Mỗi hạng tử có dạng $ax^n$, nên hai hạng tử cùng số mũ là $ax^n$ và $bx^n$. Đặt $x^n$ làm thừa số chung, ta có $ax^n+bx^n=(a+b)x^n$, nghĩa là chỉ cộng hệ số.`,
    pitfalls: R`Quên đổi dấu mọi hạng tử trong ngoặc khi trừ đa thức. Dấu trừ trước ngoặc làm $-(x-4)$ thành $-x+4$ chứ không phải $-x-4$.`,
  });

const nhanDaThuc = bai("nhan-da-thuc-7", "Nhân đa thức một biến",
  R`Muốn nhân hai đa thức một biến, ta nhân từng hạng tử của đa thức này với từng hạng tử của đa thức kia rồi cộng các tích lại. Khi nhân hai lũy thừa của cùng một biến, ta cộng số mũ: $x^m\cdot x^n=x^{m+n}$. Sau cùng gộp các hạng tử cùng số mũ.`,
  [
    vd(R`Tính $(x+2)(x^2-3x+1)$.`,
      [
        buoc(R`Nhân $x$ với từng hạng tử của đa thức thứ hai: $x^3-3x^2+x$. Nhân $2$ với từng hạng tử: $2x^2-6x+2$.`, R`Mỗi hạng tử của $x+2$ phải nhân với cả ba hạng tử của $x^2-3x+1$.`),
        buoc(R`Cộng hai kết quả và gộp hạng tử cùng số mũ: $x^3-x^2-5x+2$.`, R`Có $-3x^2+2x^2=-x^2$ và $x-6x=-5x$, còn $x^3$ và hạng tử tự do $2$ giữ nguyên.`),
      ],
      R`Tích là $x^3-x^2-5x+2$.`,
      [{ expr: "expand((x+2)*(x**2-3*x+1))", expect: "x**3-x**2-5*x+2" }]),
    vd(R`Tính $(2x-1)(3x+4)$.`,
      [
        buoc(R`Nhân từng cặp hạng tử: $2x\cdot 3x=6x^2$, $2x\cdot 4=8x$, $-1\cdot 3x=-3x$ và $-1\cdot 4=-4$.`, R`Hai đa thức mỗi bên có hai hạng tử nên có bốn tích.`),
        buoc(R`Gộp các hạng tử cùng số mũ: $6x^2+(8x-3x)-4=6x^2+5x-4$.`, R`Hai hạng tử $8x$ và $-3x$ cùng số mũ nên cộng được với nhau.`),
      ],
      R`Tích là $6x^2+5x-4$.`,
      [{ expr: "expand((2*x-1)*(3*x+4))", expect: "6*x**2+5*x-4" }]),
  ],
  [
    so(R`Khai triển $(x+4)(x-4)$. Hạng tử không chứa $x$ bằng bao nhiêu?`, R`Hạng tử đó bằng $-16$.`,
      [{ expr: "expand((x+4)*(x-4)).subs(x, 0)", expect: "-16" }],
      R`Có $(x+4)(x-4)=x^2-4x+4x-16=x^2-16$, nên hạng tử tự do là $-16$.`, -16),
    so(R`Tìm hệ số của $x^2$ trong tích $(x-2)(x^2+3x-5)$.`, R`Hệ số của $x^2$ là $1$.`,
      [{ expr: "expand((x-2)*(x**2+3*x-5)).coeff(x, 2)", expect: "1" }],
      R`Hạng tử $x^2$ có từ $x\cdot 3x=3x^2$ và $-2\cdot x^2=-2x^2$, nên hệ số là $3-2=1$.`, 1),
    dungSai(R`Xét tích $(x+1)(x^2-x+1)$. Mỗi ý sau đúng hay sai?`, R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`,
      [{ expr: "expand((x+1)*(x**2-x+1))", expect: "x**3+1" }, { expr: "((x+1)*(x**2-x+1)).subs(x, 2)", expect: "9" }],
      R`Nhân ra được $x^3-x^2+x+x^2-x+1=x^3+1$: hạng tử $x^2$ và $x$ triệt tiêu. Tại $x=2$ có $8+1=9$.`,
      [R`Tích bằng $x^3+1$.`, R`Hệ số của $x^2$ trong tích bằng $-1$.`, R`Khi $x=2$ thì tích bằng $9$.`, R`Hạng tử bậc cao nhất của tích là $x^2$.`],
      [true, false, true, false]),
    so(R`Biết $(x+a)(x+3)=x^2+7x+12$. Tìm $a$.`, R`Giá trị cần tìm là $a=4$.`,
      [{ expr: "expand((x+4)*(x+3))", expect: "x**2+7*x+12" }, { expr: "7-3", expect: "4" }],
      R`Khai triển được $x^2+(a+3)x+3a$. So hệ số của $x$ ta có $a+3=7$, nên $a=4$, và $3a=12$ cũng đúng.`, 4),
  ],
  {
    whyTrue: R`Phép nhân phân phối đối với phép cộng: $(a+b)\cdot C=a\cdot C+b\cdot C$. Áp dụng liên tiếp cho từng hạng tử của đa thức thứ nhất, ta phải nhân nó với cả đa thức thứ hai.`,
    pitfalls: R`Chỉ nhân hạng tử đầu với hạng tử đầu và hạng tử cuối với hạng tử cuối, bỏ sót các tích chéo. Tích $(x+2)(x+3)$ có bốn tích riêng, không phải hai.`,
  });

const chiaDaThuc = bai("chia-da-thuc-7", "Chia đa thức một biến",
  R`Muốn chia một đa thức cho một đơn thức, ta chia từng hạng tử cho đơn thức đó rồi cộng các thương, với $x^m:x^n=x^{m-n}$ khi $m\ge n$. Muốn chia hai đa thức đã sắp xếp theo số mũ giảm dần, ta chia hạng tử bậc cao nhất của số bị chia cho hạng tử bậc cao nhất của số chia, nhân thương vừa tìm với số chia rồi trừ đi. Lặp lại với phần còn lại cho đến khi hết.`,
  [
    vd(R`Tính $(6x^3-9x^2+3x):(3x)$.`,
      [
        buoc(R`Chia từng hạng tử cho $3x$: $6x^3:3x=2x^2$, $-9x^2:3x=-3x$ và $3x:3x=1$.`, R`Chia hệ số cho hệ số và trừ số mũ của $x$, như $x^3:x=x^{3-1}=x^2$.`),
        buoc(R`Cộng các thương lại: $2x^2-3x+1$.`, R`Nhân kết quả với $3x$ phải trả lại số bị chia ban đầu để kiểm tra.`),
      ],
      R`Thương là $2x^2-3x+1$.`,
      [{ expr: "cancel((6*x**3-9*x**2+3*x)/(3*x))", expect: "2*x**2-3*x+1" }]),
    vd(R`Tính $(x^2+5x+6):(x+2)$.`,
      [
        buoc(R`Chia $x^2$ cho $x$ được $x$. Nhân $x(x+2)=x^2+2x$ rồi trừ: $(x^2+5x+6)-(x^2+2x)=3x+6$.`, R`Bước trừ làm mất hạng tử bậc cao nhất của số bị chia.`),
        buoc(R`Chia $3x$ cho $x$ được $3$. Nhân $3(x+2)=3x+6$ rồi trừ thì còn $0$.`, R`Phần còn lại bằng $0$ nên phép chia hết và thương là $x+3$.`),
      ],
      R`Thương là $x+3$.`,
      [{ expr: "cancel((x**2+5*x+6)/(x+2))", expect: "x+3" }, { expr: "expand((x+2)*(x+3))", expect: "x**2+5*x+6" }]),
  ],
  [
    so(R`Tính $(8x^4-4x^2):(4x^2)$ rồi tìm giá trị của thương tại $x=2$.`, R`Giá trị của thương tại $x=2$ là $7$.`,
      [{ expr: "cancel((8*x**4-4*x**2)/(4*x**2))", expect: "2*x**2-1" }, { expr: "cancel((8*x**4-4*x**2)/(4*x**2)).subs(x, 2)", expect: "7" }],
      R`Thương là $2x^2-1$, và tại $x=2$ giá trị là $2\cdot 4-1=7$.`, 7),
    so(R`Tính $(x^2-9):(x-3)$ rồi tìm giá trị của thương tại $x=5$.`, R`Giá trị của thương tại $x=5$ là $8$.`,
      [{ expr: "cancel((x**2-9)/(x-3))", expect: "x+3" }, { expr: "cancel((x**2-9)/(x-3)).subs(x, 5)", expect: "8" }],
      R`Có $x^2-9=(x-3)(x+3)$, nên thương là $x+3$ và tại $x=5$ bằng $8$.`, 8),
    chon(R`Lan tính $(4x^3+2x):(2x)=2x^2$. Lỗi sai nằm ở đâu?`, R`Lan quên chia hạng tử $2x$: kết quả đúng là $2x^2+1$.`,
      [{ expr: "cancel((4*x**3+2*x)/(2*x))", expect: "2*x**2+1" }],
      R`Phải chia mọi hạng tử cho $2x$, mà $2x:2x=1$, nên còn thiếu hạng tử $+1$ trong thương.`,
      [R`Lan phải chia $4x^3$ cho $2x$ được $2x^3$.`, R`Lan quên chia hạng tử $2x$: kết quả đúng là $2x^2+1$.`, R`Không có lỗi, $2x^2$ là kết quả đúng.`], 1),
    so(R`Một hình chữ nhật có diện tích $2x^2+5x+2$ $\text{cm}^2$ và chiều rộng $x+2$ cm, với $x$ tính bằng xăng-ti-mét. Tính chiều dài khi $x=3$.`, R`Chiều dài khi $x=3$ là $7$ cm.`,
      [{ expr: "cancel((2*x**2+5*x+2)/(x+2))", expect: "2*x+1" }, { expr: "cancel((2*x**2+5*x+2)/(x+2)).subs(x, 3)", expect: "7" }],
      R`Chiều dài là diện tích chia chiều rộng, tức $2x+1$, nên khi $x=3$ bằng $7$ cm.`, 7),
  ],
  {
    whyTrue: R`Phép chia là phép ngược của phép nhân: $A:B=Q$ khi $A=B\cdot Q$. Vì thế sau mỗi phép chia, thương nhân với số chia phải trả lại đúng số bị chia.`,
    pitfalls: R`Quên chia một hạng tử cho đơn thức, hoặc trừ sai dấu khi lấy số bị chia trừ tích riêng. Sau khi chia nên nhân thương với số chia để kiểm tra.`,
  });

export const lop7PhepTinhDaThuc: GradeChapter = chuong("pheptinh-da-thuc-7", "Phép tính với đa thức một biến", [congTruDaThuc, nhanDaThuc, chiaDaThuc]);

// ---------------------------------------------------------------- Quan hệ giữa các yếu tố trong tam giác

const bdtTamGiac = bai("bdt-tam-giac-7", "Bất đẳng thức tam giác",
  R`Trong một tam giác, độ dài mỗi cạnh nhỏ hơn tổng hai cạnh còn lại và lớn hơn hiệu của chúng: $|a-b|<c<a+b$. Ba đoạn thẳng là ba cạnh của một tam giác khi đoạn dài nhất nhỏ hơn tổng hai đoạn còn lại. Nếu tổng hai đoạn bằng đoạn thứ ba thì ba điểm thẳng hàng, không tạo thành tam giác.`,
  [
    vd(R`Ba đoạn thẳng dài $3$ cm, $4$ cm và $8$ cm có là ba cạnh của một tam giác không?`,
      [
        buoc(R`Đoạn dài nhất là $8$ cm, nên so sánh nó với tổng hai đoạn còn lại: $3+4=7$.`, R`Nếu đoạn dài nhất đã nhỏ hơn tổng hai đoạn kia thì hai đoạn ngắn hơn cũng thỏa điều kiện.`),
        buoc(R`Vì $8>7$ nên điều kiện $8<3+4$ không đúng.`, R`Trong tam giác, mỗi cạnh phải nhỏ hơn tổng hai cạnh còn lại.`),
      ],
      R`Không, ba đoạn này không là ba cạnh của một tam giác.`,
      [{ expr: "3+4", expect: "7" }]),
    vd(R`Một tam giác có hai cạnh dài $4$ cm và $9$ cm, cạnh thứ ba dài $x$ cm với $x$ nguyên. Tìm giá trị lớn nhất của $x$.`,
      [
        buoc(R`Áp dụng bất đẳng thức tam giác: $9-4<x<9+4$, tức là $5<x<13$.`, R`Cạnh thứ ba lớn hơn hiệu và nhỏ hơn tổng của hai cạnh đã cho.`),
        buoc(R`Số nguyên lớn nhất nhỏ hơn $13$ là $12$.`, R`Dấu bất đẳng thức là nhỏ hơn hẳn nên không lấy được $x=13$.`),
      ],
      R`Giá trị lớn nhất của $x$ là $12$ cm.`,
      [{ expr: "9+4-1", expect: "12" }, { expr: "9-4", expect: "5" }]),
  ],
  [
    so(R`Một tam giác có hai cạnh dài $5$ cm và $7$ cm, cạnh thứ ba có độ dài nguyên. Cạnh thứ ba dài nhất là bao nhiêu xentimét?`, R`Cạnh thứ ba dài nhất là $11$ cm.`,
      [{ expr: "5+7-1", expect: "11" }, { expr: "7-5", expect: "2" }],
      R`Cạnh thứ ba nhỏ hơn $5+7=12$, mà là số nguyên nên lớn nhất là $11$ cm.`, 11),
    so(R`Một tam giác có hai cạnh dài $6$ cm và $10$ cm, cạnh thứ ba có độ dài nguyên $x$ cm. Có bao nhiêu giá trị của $x$?`, R`Có $11$ giá trị của $x$.`,
      [{ expr: "10-6", expect: "4" }, { expr: "15-5+1", expect: "11" }],
      R`Có $10-6<x<10+6$, tức $4<x<16$, nên $x$ nhận các giá trị từ $5$ đến $15$, gồm $11$ giá trị.`, 11),
    dungSai(R`Xét các bộ ba đoạn thẳng sau. Mỗi ý có là ba cạnh của một tam giác không?`, R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`,
      [{ expr: "2+3", expect: "5" }, { expr: "4+5", expect: "9" }, { expr: "1+1", expect: "2" }, { expr: "3+3", expect: "6" }],
      R`Bộ ba a có $2+3=5$ nên chỉ thẳng hàng, bộ ba d có $3+3=6<7$ nên vi phạm. Bộ ba b và c có đoạn dài nhất nhỏ hơn tổng hai đoạn kia.`,
      [R`Ba đoạn dài $2$ cm, $3$ cm và $5$ cm.`, R`Ba đoạn dài $4$ cm, $5$ cm và $6$ cm.`, R`Ba đoạn dài $1$ cm, $1$ cm và $1{,}5$ cm.`, R`Ba đoạn dài $7$ cm, $3$ cm và $3$ cm.`],
      [false, true, true, false]),
    so(R`Một tam giác cân có độ dài cạnh bên là $6$ cm, độ dài cạnh đáy là số nguyên xentimét. Chu vi lớn nhất của tam giác đó bằng bao nhiêu xentimét?`, R`Chu vi lớn nhất là $23$ cm.`,
      [{ expr: "6+6-1", expect: "11" }, { expr: "6+6+11", expect: "23" }],
      R`Cạnh đáy nhỏ hơn $6+6=12$ nên lớn nhất là $11$ cm, khi đó chu vi là $6+6+11=23$ cm.`, 23),
  ],
  {
    figure: "triangle",
    whyTrue: R`Đường thẳng là đường ngắn nhất nối hai điểm. Đi thẳng từ $B$ đến $C$ ngắn hơn đi vòng qua $A$, nên $BC<AB+AC$.`,
    pitfalls: R`Chỉ so sánh hai cạnh ngắn với nhau, hoặc nhận cả trường hợp bằng nhau. Nếu tổng hai cạnh bằng cạnh còn lại thì ba điểm thẳng hàng, không có tam giác.`,
  });

const gocCanhDoi = bai("goc-canh-doi-7", "Quan hệ giữa góc và cạnh đối diện",
  R`Trong một tam giác, góc đối diện với cạnh lớn hơn thì lớn hơn, và cạnh đối diện với góc lớn hơn thì lớn hơn. Vì thế cạnh lớn nhất đối diện với góc lớn nhất, còn hai cạnh bằng nhau thì hai góc đối diện bằng nhau. Biết hai góc, ta tìm góc thứ ba nhờ tổng ba góc bằng $180^\circ$ rồi so sánh.`,
  [
    vd(R`Tam giác $ABC$ có $\widehat{A}=50^\circ$ và $\widehat{B}=60^\circ$. Sắp xếp ba cạnh theo thứ tự tăng dần.`,
      [
        buoc(R`Góc $C$ bằng $180^\circ-50^\circ-60^\circ=70^\circ$.`, R`Tổng ba góc trong của một tam giác bằng $180^\circ$.`),
        buoc(R`Có $\widehat{A}<\widehat{B}<\widehat{C}$, nên các cạnh đối diện cũng thỏa $BC<AC<AB$.`, R`Cạnh $BC$ đối diện góc $A$, cạnh $AC$ đối diện góc $B$ và cạnh $AB$ đối diện góc $C$; góc lớn hơn thì cạnh đối diện lớn hơn.`),
      ],
      R`Thứ tự tăng dần là $BC<AC<AB$.`,
      [{ expr: "180-50-60", expect: "70" }]),
    vd(R`Tam giác $ABC$ có $AB=5$ cm, $BC=7$ cm và $AC=6$ cm. Sắp xếp ba góc theo thứ tự giảm dần.`,
      [
        buoc(R`Cạnh dài nhất là $BC=7$ cm đối diện góc $A$, cạnh ngắn nhất là $AB=5$ cm đối diện góc $C$.`, R`Mỗi cạnh đối diện với đỉnh không nằm trên cạnh đó.`),
        buoc(R`Góc $B$ đối diện cạnh $AC=6$ cm nên nằm giữa, vậy $\widehat{A}>\widehat{B}>\widehat{C}$.`, R`Cạnh lớn hơn thì góc đối diện lớn hơn nên thứ tự các góc giống thứ tự các cạnh đối diện.`),
      ],
      R`Thứ tự giảm dần là $\widehat{A}>\widehat{B}>\widehat{C}$.`,
      [{ expr: "Max(5, 7, 6)", expect: "7" }]),
  ],
  [
    so(R`Tam giác $ABC$ có $\widehat{A}=40^\circ$ và $\widehat{B}=75^\circ$. Góc $C$ bằng bao nhiêu độ?`, R`Góc $C$ bằng $65^\circ$.`,
      [{ expr: "180-40-75", expect: "65" }],
      R`Tổng ba góc là $180^\circ$ nên $\widehat{C}=180^\circ-40^\circ-75^\circ=65^\circ$.`, 65),
    so(R`Tam giác $ABC$ có $AB=AC$ và $\widehat{A}=40^\circ$. Góc $B$ bằng bao nhiêu độ?`, R`Góc $B$ bằng $70^\circ$.`,
      [{ expr: "(180-40)/2", expect: "70" }],
      R`Hai cạnh bằng nhau thì hai góc đối diện bằng nhau, nên $\widehat{B}=\widehat{C}=(180^\circ-40^\circ):2=70^\circ$.`, 70),
    chon(R`Trong tam giác $ABC$ có $AB=4$ cm, $AC=6$ cm và $BC=5$ cm, Hoa nói góc $A$ lớn nhất vì $A$ là đỉnh đứng đầu. Lỗi sai nằm ở đâu?`, R`Góc lớn nhất đối diện cạnh lớn nhất $AC=6$ cm, tức là góc $B$.`,
      [{ expr: "Max(4, 6, 5)", expect: "6" }],
      R`Góc lớn nhất đối diện với cạnh lớn nhất. Cạnh lớn nhất là $AC=6$ cm, đối diện đỉnh $B$.`,
      [R`Góc lớn nhất đối diện cạnh lớn nhất $AC=6$ cm, tức là góc $B$.`, R`Góc lớn nhất đối diện cạnh bé nhất $AB=4$ cm, tức là góc $C$.`, R`Không có lỗi, góc $A$ đúng là góc lớn nhất.`], 0),
    so(R`Tam giác $ABC$ có $\widehat{A}=2\widehat{B}$ và $\widehat{C}=\widehat{B}+20^\circ$. Góc lớn nhất của tam giác bằng bao nhiêu độ?`, R`Góc lớn nhất bằng $80^\circ$.`,
      [{ expr: "(180-20)/4", expect: "40" }, { expr: "2*((180-20)/4)", expect: "80" }],
      R`Từ $2\widehat{B}+\widehat{B}+\widehat{B}+20^\circ=180^\circ$ có $\widehat{B}=40^\circ$, nên $\widehat{A}=80^\circ$ và $\widehat{C}=60^\circ$; góc lớn nhất là $\widehat{A}$.`, 80),
  ],
  {
    figure: "triangle",
    whyTrue: R`Giả sử $AC>AB$. Lấy $D$ trên cạnh $AC$ sao cho $AD=AB$, thì tam giác $ABD$ cân nên $\widehat{ABD}=\widehat{ADB}$. Góc $ADB$ là góc ngoài của tam giác $BDC$ nên lớn hơn góc $C$, suy ra $\widehat{B}>\widehat{C}$.`,
    pitfalls: R`Nhầm cạnh lớn nhất với cạnh kề góc lớn nhất. Cạnh lớn nhất nằm đối diện với góc lớn nhất, tức là không đi qua đỉnh của góc đó.`,
  });

const vuongGocXien = bai("vuong-goc-xien-7", "Đường vuông góc và đường xiên",
  R`Từ điểm $A$ không nằm trên đường thẳng $d$, kẻ $AH$ vuông góc với $d$ tại $H$. Đoạn $AH$ là đường vuông góc, còn các đoạn $AB$, $AC$ nối $A$ với các điểm khác của $d$ là các đường xiên, và $HB$, $HC$ là hình chiếu của chúng. Đường vuông góc ngắn hơn mọi đường xiên. Đường xiên có hình chiếu lớn hơn thì dài hơn, và hai đường xiên bằng nhau khi hai hình chiếu bằng nhau.`,
  [
    vd(R`Cho $AH\perp d$ tại $H$. Hai điểm $B$ và $C$ thuộc $d$, nằm cùng phía với $H$, và $HB=3$ cm, $HC=5$ cm. So sánh $AB$ với $AC$.`,
      [
        buoc(R`Hai đường xiên $AB$ và $AC$ có hình chiếu lần lượt là $HB=3$ cm và $HC=5$ cm.`, R`Hình chiếu của đường xiên là đoạn nối chân đường vuông góc với đầu đường xiên.`),
        buoc(R`Vì $HB<HC$ nên $AB<AC$.`, R`Đường xiên có hình chiếu lớn hơn thì dài hơn.`),
      ],
      R`Ta có $AB<AC$.`,
      [{ expr: "5-3", expect: "2" }]),
    vd(R`Tam giác $ABC$ cân tại $A$, $AH\perp BC$ tại $H$ và $BC=10$ cm. Tính $HB$.`,
      [
        buoc(R`Hai đường xiên $AB$ và $AC$ bằng nhau, nên hai hình chiếu $HB$ và $HC$ bằng nhau.`, R`Hai đường xiên bằng nhau thì có hình chiếu bằng nhau.`),
        buoc(R`Vì $H$ nằm giữa $B$ và $C$ nên $HB=BC:2=5$ cm.`, R`Hai đoạn bằng nhau ghép lại thành $BC$ nên mỗi đoạn bằng nửa $BC$.`),
      ],
      R`Ta có $HB=5$ cm.`,
      [{ expr: "10/2", expect: "5" }]),
  ],
  [
    so(R`Điểm $A$ cách đường thẳng $d$ là $6$ cm. Điểm $B$ thuộc $d$, không là chân đường vuông góc hạ từ $A$, và $AB$ là số nguyên xentimét nhỏ hơn $8$. Tìm độ dài $AB$ theo xentimét.`, R`Độ dài $AB$ là $7$ cm.`,
      [{ expr: "6+1", expect: "7" }],
      R`Đường xiên dài hơn đường vuông góc nên $AB>6$. Mà $AB<8$ và là số nguyên nên $AB=7$ cm.`, 7),
    so(R`Cho $AH\perp d$ tại $H$, hai điểm $B$ và $C$ thuộc $d$ sao cho $H$ nằm giữa $B$ và $C$ và $AB=AC$. Biết $BC=14$ cm, tính $HB$ theo xentimét.`, R`Độ dài $HB$ là $7$ cm.`,
      [{ expr: "14/2", expect: "7" }],
      R`Hai đường xiên bằng nhau thì hình chiếu bằng nhau, nên $H$ là trung điểm của $BC$ và $HB=14:2=7$ cm.`, 7),
    dungSai(R`Cho $AH\perp d$ tại $H$. Hai điểm $B$, $C$ thuộc $d$, nằm cùng phía với $H$, và $HB=2$ cm, $HC=5$ cm. Mỗi ý sau đúng hay sai?`, R`Ý a đúng, ý b đúng, ý c sai, ý d sai.`,
      [{ expr: "Max(2, 5)", expect: "5" }],
      R`Hình chiếu $HB=2$ cm nhỏ hơn $HC=5$ cm nên $AB<AC$. Đường vuông góc $AH$ ngắn hơn mọi đường xiên, còn $AC$ là đường xiên chứ không vuông góc với $d$.`,
      [R`$AB<AC$.`, R`$AH<AB$.`, R`$AC$ là đường vuông góc hạ từ $A$ xuống $d$.`, R`$AB=AC$ vì $B$ và $C$ cùng thuộc $d$.`],
      [true, true, false, false]),
    so(R`Tam giác $ABC$ cân tại $A$ có chu vi $32$ cm và $AB=10$ cm. Kẻ $AH\perp BC$ tại $H$. Tính $HB$ theo xentimét.`, R`Độ dài $HB$ là $6$ cm.`,
      [{ expr: "32-2*10", expect: "12" }, { expr: "(32-2*10)/2", expect: "6" }],
      R`Có $BC=32-10-10=12$ cm. Hai đường xiên $AB$ và $AC$ bằng nhau nên $HB=HC$, suy ra $HB=12:2=6$ cm.`, 6),
  ],
  {
    figure: "triangle",
    whyTrue: R`Trong tam giác $AHB$ vuông tại $H$, hai góc còn lại đều nhọn nên góc vuông là góc lớn nhất. Cạnh đối diện góc lớn nhất là cạnh lớn nhất, suy ra $AB>AH$.`,
    pitfalls: R`Cho rằng đường xiên nào cũng ngắn hơn hoặc bằng đường vuông góc. Đoạn $AH$ vuông góc với $d$ mới là đoạn ngắn nhất, vì mọi đường xiên đều dài hơn nó.`,
  });

export const lop7QuanHeTamGiac: GradeChapter = chuong("quan-he-tam-giac-7", "Quan hệ giữa các yếu tố trong tam giác", [bdtTamGiac, gocCanhDoi, vuongGocXien]);

// ---------------------------------------------------------------- Các đường đồng quy

const trungTuyen = bai("trung-tuyen-7", "Ba đường trung tuyến của tam giác",
  R`Đường trung tuyến của tam giác là đoạn nối một đỉnh với trung điểm của cạnh đối diện. Ba đường trung tuyến cùng đi qua một điểm, gọi là trọng tâm của tam giác. Trọng tâm cách mỗi đỉnh một khoảng bằng $\frac{2}{3}$ độ dài đường trung tuyến đi qua đỉnh đó.`,
  [
    vd(R`Cho $G$ là trọng tâm tam giác $ABC$ và $M$ là trung điểm của $BC$. Biết $AM=12$ cm, tính $AG$ và $GM$.`,
      [
        buoc(R`Trọng tâm cách đỉnh $\frac{2}{3}$ trung tuyến, nên $AG=\frac{2}{3}\cdot 12=8$ cm.`, R`Điểm $G$ nằm trên trung tuyến $AM$ và cách đỉnh $A$ hai phần ba độ dài $AM$.`),
        buoc(R`Phần còn lại là $GM=AM-AG=12-8=4$ cm.`, R`Điểm $G$ nằm giữa $A$ và $M$ nên hai đoạn $AG$ và $GM$ ghép thành $AM$.`),
      ],
      R`Ta có $AG=8$ cm và $GM=4$ cm.`,
      [{ expr: "2*12/3", expect: "8" }, { expr: "12-8", expect: "4" }]),
    vd(R`Cho $G$ là trọng tâm tam giác $ABC$ và $BN$ là trung tuyến. Biết $BG=10$ cm, tính độ dài $BN$.`,
      [
        buoc(R`Có $BG=\frac{2}{3}BN$ vì $G$ là trọng tâm.`, R`Khoảng cách từ đỉnh $B$ đến trọng tâm bằng hai phần ba trung tuyến $BN$.`),
        buoc(R`Từ đó $BN=BG:\frac{2}{3}=10\cdot\frac{3}{2}=15$ cm.`, R`Chia cho $\frac{2}{3}$ là nhân với $\frac{3}{2}$.`),
      ],
      R`Trung tuyến $BN$ dài $15$ cm.`,
      [{ expr: "10*3/2", expect: "15" }]),
  ],
  [
    so(R`Cho $G$ là trọng tâm tam giác $ABC$ và trung tuyến $AM=18$ cm. Tính $AG$ theo xentimét.`, R`Độ dài $AG$ là $12$ cm.`,
      [{ expr: "2*18/3", expect: "12" }],
      R`Trọng tâm cách đỉnh $\frac{2}{3}$ trung tuyến, nên $AG=\frac{2}{3}\cdot 18=12$ cm.`, 12),
    so(R`Cho $G$ là trọng tâm tam giác $ABC$ và $N$ là trung điểm của $AC$. Biết $GN=5$ cm, tính $BG$ theo xentimét.`, R`Độ dài $BG$ là $10$ cm.`,
      [{ expr: "2*5", expect: "10" }],
      R`Trọng tâm chia trung tuyến $BN$ thành hai đoạn theo tỉ lệ $2:1$ kể từ đỉnh, nên $BG=2\cdot GN=10$ cm.`, 10),
    chon(R`Cho $G$ là trọng tâm tam giác $ABC$, trung tuyến $AM=9$ cm. Nam nói $AG=\frac{1}{3}\cdot 9=3$ cm. Lỗi sai nằm ở đâu?`, R`Trọng tâm cách đỉnh $\frac{2}{3}$ trung tuyến, nên $AG=6$ cm.`,
      [{ expr: "2*9/3", expect: "6" }],
      R`Phần $\frac{1}{3}$ là khoảng cách từ trọng tâm đến trung điểm $M$, còn $AG$ là $\frac{2}{3}$ của $AM$, tức $6$ cm.`,
      [R`Trọng tâm là trung điểm của $AM$ nên $AG=4{,}5$ cm.`, R`Trọng tâm cách đỉnh $\frac{2}{3}$ trung tuyến, nên $AG=6$ cm.`, R`Không có lỗi, $AG=3$ cm là đúng.`], 1),
    so(R`Cho $G$ là trọng tâm tam giác $ABC$ với ba trung tuyến $AM=15$ cm, $BN=12$ cm và $CP=9$ cm. Tính $AG+BG+CG$ theo xentimét.`, R`Tổng $AG+BG+CG$ bằng $24$ cm.`,
      [{ expr: "2*15/3", expect: "10" }, { expr: "2*(15+12+9)/3", expect: "24" }],
      R`Có $AG=10$ cm, $BG=8$ cm và $CG=6$ cm, vì mỗi đoạn bằng $\frac{2}{3}$ trung tuyến; tổng là $24$ cm.`, 24),
  ],
  {
    figure: "triangle",
    whyTrue: R`Ba trung tuyến chia tam giác thành sáu tam giác nhỏ có diện tích bằng nhau. Phần từ đỉnh đến $G$ chứa hai tam giác, phần từ $G$ đến trung điểm chứa một tam giác, và các tam giác này cùng chiều cao, nên tỉ lệ hai đoạn là $2:1$.`,
    pitfalls: R`Lấy $\frac{2}{3}$ của đoạn từ trọng tâm đến trung điểm, hoặc lấy $\frac{2}{3}$ từ phía trung điểm. Tỉ lệ $\frac{2}{3}$ luôn tính trên cả đường trung tuyến và đo từ đỉnh.`,
  });

const phanGiac = bai("phan-giac-3-duong-7", "Ba đường phân giác của tam giác",
  R`Đường phân giác của tam giác xuất phát từ một đỉnh và chia góc ở đỉnh đó thành hai góc bằng nhau. Ba đường phân giác cùng đi qua một điểm nằm trong tam giác. Điểm này cách đều ba cạnh của tam giác.`,
  [
    vd(R`Tam giác $ABC$ có $\widehat{B}=70^\circ$ và $\widehat{C}=50^\circ$. Gọi $I$ là giao điểm ba đường phân giác. Tính $\widehat{BIC}$.`,
      [
        buoc(R`Vì $BI$ và $CI$ là phân giác nên $\widehat{IBC}=70^\circ:2=35^\circ$ và $\widehat{ICB}=50^\circ:2=25^\circ$.`, R`Đường phân giác chia góc ở đỉnh thành hai góc bằng nhau, mỗi góc bằng một nửa.`),
        buoc(R`Trong tam giác $IBC$ có $\widehat{BIC}=180^\circ-35^\circ-25^\circ=120^\circ$.`, R`Tổng ba góc trong của tam giác $IBC$ bằng $180^\circ$.`),
      ],
      R`Góc $\widehat{BIC}$ bằng $120^\circ$.`,
      [{ expr: "70/2", expect: "35" }, { expr: "180-35-25", expect: "120" }]),
    vd(R`Tam giác $ABC$ có $\widehat{A}=80^\circ$. Gọi $I$ là giao điểm ba đường phân giác. Tính $\widehat{BIC}$.`,
      [
        buoc(R`Có $\widehat{B}+\widehat{C}=180^\circ-80^\circ=100^\circ$, nên $\widehat{IBC}+\widehat{ICB}=100^\circ:2=50^\circ$.`, R`Tổng hai góc $IBC$ và $ICB$ bằng một nửa tổng hai góc $B$ và $C$ vì $BI$ và $CI$ là phân giác.`),
        buoc(R`Trong tam giác $IBC$ có $\widehat{BIC}=180^\circ-50^\circ=130^\circ$.`, R`Tổng ba góc trong của tam giác $IBC$ bằng $180^\circ$.`),
      ],
      R`Góc $\widehat{BIC}$ bằng $130^\circ$.`,
      [{ expr: "(180-80)/2", expect: "50" }, { expr: "180-(180-80)/2", expect: "130" }]),
  ],
  [
    so(R`Tam giác $ABC$ có $\widehat{A}=78^\circ$ và $AD$ là đường phân giác. Tính $\widehat{BAD}$ theo độ.`, R`Góc $\widehat{BAD}$ bằng $39^\circ$.`,
      [{ expr: "78/2", expect: "39" }],
      R`Đường phân giác $AD$ chia góc $A$ thành hai góc bằng nhau nên $\widehat{BAD}=78^\circ:2=39^\circ$.`, 39),
    so(R`Tam giác $ABC$ có $\widehat{B}=50^\circ$, $\widehat{C}=70^\circ$ và $I$ là giao điểm ba đường phân giác. Tính $\widehat{BIC}$ theo độ.`, R`Góc $\widehat{BIC}$ bằng $120^\circ$.`,
      [{ expr: "180-50/2-70/2", expect: "120" }],
      R`Có $\widehat{IBC}=25^\circ$ và $\widehat{ICB}=35^\circ$, nên $\widehat{BIC}=180^\circ-25^\circ-35^\circ=120^\circ$.`, 120),
    dungSai(R`Gọi $I$ là giao điểm ba đường phân giác của tam giác $ABC$ và $ID=3$ cm với $ID\perp BC$. Mỗi ý sau đúng hay sai?`, R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`,
      [{ expr: "60/2", expect: "30" }],
      R`Điểm $I$ cách đều ba cạnh nên khoảng cách từ $I$ đến $AB$ cũng là $3$ cm, và $I$ nằm trong tam giác. Nó không cách đều ba đỉnh. Nếu $\widehat{A}=60^\circ$ thì $\widehat{BAI}=60^\circ:2=30^\circ$.`,
      [R`Khoảng cách từ $I$ đến cạnh $AB$ bằng $3$ cm.`, R`Điểm $I$ cách đều ba đỉnh $A$, $B$, $C$.`, R`Nếu $\widehat{A}=60^\circ$ thì $\widehat{BAI}=30^\circ$.`, R`Điểm $I$ nằm ngoài tam giác $ABC$.`],
      [true, false, true, false]),
    so(R`Tam giác $ABC$ có $I$ là giao điểm ba đường phân giác và $\widehat{BIC}=125^\circ$. Tính $\widehat{A}$ theo độ.`, R`Góc $\widehat{A}$ bằng $70^\circ$.`,
      [{ expr: "180-125", expect: "55" }, { expr: "180-2*(180-125)", expect: "70" }],
      R`Tam giác $IBC$ có $\widehat{IBC}+\widehat{ICB}=55^\circ$, nên $\widehat{B}+\widehat{C}=110^\circ$ và $\widehat{A}=180^\circ-110^\circ=70^\circ$.`, 70),
  ],
  {
    figure: "triangle",
    whyTrue: R`Điểm nằm trên tia phân giác của một góc thì cách đều hai cạnh của góc. Giao điểm $I$ của hai đường phân giác cách đều ba cạnh, nên $I$ cũng nằm trên đường phân giác thứ ba.`,
    pitfalls: R`Nhầm điểm cách đều ba cạnh với điểm cách đều ba đỉnh. Giao ba đường phân giác cách đều ba cạnh, còn điểm cách đều ba đỉnh là giao ba đường trung trực.`,
  });

const trungTruc = bai("trung-truc-3-duong-7", "Ba đường trung trực của tam giác",
  R`Đường trung trực của một đoạn thẳng là đường thẳng vuông góc với đoạn thẳng tại trung điểm của nó. Mọi điểm nằm trên đường trung trực của đoạn $AB$ đều cách đều hai đầu $A$ và $B$. Ba đường trung trực của tam giác cùng đi qua một điểm, điểm này cách đều ba đỉnh của tam giác.`,
  [
    vd(R`Tam giác $ABC$ có đường trung trực của cạnh $AB$ cắt cạnh $BC$ tại $M$. Biết $MA=5$ cm và $MC=8$ cm, tính $BC$.`,
      [
        buoc(R`Điểm $M$ nằm trên trung trực của $AB$ nên $MB=MA=5$ cm.`, R`Điểm thuộc đường trung trực của một đoạn thẳng thì cách đều hai đầu đoạn thẳng.`),
        buoc(R`Điểm $M$ nằm giữa $B$ và $C$ nên $BC=MB+MC=5+8=13$ cm.`, R`Hai đoạn $MB$ và $MC$ nối tiếp nhau trên cạnh $BC$.`),
      ],
      R`Cạnh $BC$ dài $13$ cm.`,
      [{ expr: "5+8", expect: "13" }]),
    vd(R`Gọi $O$ là giao điểm ba đường trung trực của tam giác $ABC$, biết $OA=6$ cm và $BC=8$ cm. Tính chu vi tam giác $OBC$.`,
      [
        buoc(R`Điểm $O$ cách đều ba đỉnh nên $OB=OC=OA=6$ cm.`, R`Giao điểm ba đường trung trực cách đều ba đỉnh của tam giác.`),
        buoc(R`Chu vi tam giác $OBC$ là $OB+OC+BC=6+6+8=20$ cm.`, R`Chu vi là tổng độ dài ba cạnh của tam giác.`),
      ],
      R`Chu vi tam giác $OBC$ là $20$ cm.`,
      [{ expr: "6+6+8", expect: "20" }]),
  ],
  [
    so(R`Điểm $M$ nằm trên đường trung trực của đoạn $AB$ với $AB=12$ cm và $MA=9$ cm. Tính chu vi tam giác $MAB$ theo xentimét.`, R`Chu vi tam giác $MAB$ là $30$ cm.`,
      [{ expr: "9+9+12", expect: "30" }],
      R`Có $MB=MA=9$ cm, nên chu vi là $9+9+12=30$ cm.`, 30),
    so(R`Gọi $O$ là giao điểm ba đường trung trực của tam giác $ABC$ và $OA=5$ cm. Tính $OB+OC$ theo xentimét.`, R`Tổng $OB+OC$ bằng $10$ cm.`,
      [{ expr: "5+5", expect: "10" }],
      R`Điểm $O$ cách đều ba đỉnh nên $OB=OC=OA=5$ cm, và tổng bằng $10$ cm.`, 10),
    chon(R`Gọi $O$ là giao điểm ba đường trung trực của tam giác $ABC$ với $OA=5$ cm. Hà nói $O$ cách đều ba cạnh nên khoảng cách từ $O$ đến mỗi cạnh bằng $5$ cm. Lỗi sai nằm ở đâu?`, R`Điểm $O$ cách đều ba đỉnh, nên $OA=OB=OC=5$ cm; khoảng cách từ $O$ đến các cạnh nói chung không bằng $5$ cm.`,
      [{ expr: "5+5+5", expect: "15" }],
      R`Giao ba đường trung trực cách đều ba đỉnh, còn điểm cách đều ba cạnh là giao ba đường phân giác. Số $5$ cm là độ dài $OA$, $OB$, $OC$.`,
      [R`Điểm $O$ cách đều ba đỉnh, nên $OA=OB=OC=5$ cm; khoảng cách từ $O$ đến các cạnh nói chung không bằng $5$ cm.`, R`Điểm $O$ cách đều ba cạnh nhưng khoảng cách phải bằng $10$ cm.`, R`Không có lỗi trong lời nói của Hà.`], 0),
    so(R`Tam giác $ABC$ có $BC=7$ cm. Đường trung trực của cạnh $AB$ cắt cạnh $AC$ tại $D$, và chu vi tam giác $BDC$ là $19$ cm. Tính $AC$ theo xentimét.`, R`Độ dài $AC$ là $12$ cm.`,
      [{ expr: "19-7", expect: "12" }],
      R`Vì $DB=DA$ nên chu vi tam giác $BDC$ là $BC+CD+DA=BC+AC$, suy ra $AC=19-7=12$ cm.`, 12),
  ],
  {
    figure: "triangle",
    whyTrue: R`Gọi $I$ là trung điểm của $AB$ và $M$ nằm trên trung trực của $AB$. Hai tam giác vuông $MIA$ và $MIB$ có chung $MI$ và $IA=IB$, nên bằng nhau, suy ra $MA=MB$.`,
    pitfalls: R`Nhầm giao ba đường trung trực với giao ba đường phân giác. Điểm cách đều ba đỉnh nằm trên các đường trung trực, còn điểm cách đều ba cạnh nằm trên các đường phân giác.`,
  });

const duongCao = bai("duong-cao-3-duong-7", "Ba đường cao của tam giác",
  R`Đường cao của tam giác là đoạn vuông góc kẻ từ một đỉnh đến đường thẳng chứa cạnh đối diện. Ba đường cao cùng đi qua một điểm, gọi là trực tâm của tam giác. Tam giác nhọn có trực tâm nằm trong tam giác, tam giác vuông có trực tâm là đỉnh góc vuông và tam giác tù có trực tâm nằm ngoài tam giác.`,
  [
    vd(R`Tam giác $ABC$ nhọn có $\widehat{A}=50^\circ$. Đường cao $BH$ vuông góc với $AC$ tại $H$. Tính $\widehat{ABH}$.`,
      [
        buoc(R`Tam giác $ABH$ vuông tại $H$, nên $\widehat{ABH}+\widehat{A}=90^\circ$.`, R`Trong tam giác vuông, hai góc nhọn có tổng bằng $90^\circ$.`),
        buoc(R`Vậy $\widehat{ABH}=90^\circ-50^\circ=40^\circ$.`, R`Lấy tổng $90^\circ$ trừ đi góc $A$ đã biết.`),
      ],
      R`Góc $\widehat{ABH}$ bằng $40^\circ$.`,
      [{ expr: "180-90-50", expect: "40" }]),
    vd(R`Tam giác $ABC$ cân tại $A$ có $BC=12$ cm và $\widehat{A}=40^\circ$. Kẻ đường cao $AH$. Tính $HB$ và $\widehat{BAH}$.`,
      [
        buoc(R`Trong tam giác cân, đường cao kẻ từ đỉnh cân cũng là đường trung tuyến, nên $HB=BC:2=6$ cm.`, R`Hai đường xiên $AB$ và $AC$ bằng nhau nên hai hình chiếu $HB$ và $HC$ bằng nhau.`),
        buoc(R`Đường cao đó cũng là đường phân giác, nên $\widehat{BAH}=40^\circ:2=20^\circ$.`, R`Hai tam giác vuông $AHB$ và $AHC$ bằng nhau nên hai góc ở đỉnh $A$ bằng nhau.`),
      ],
      R`Ta có $HB=6$ cm và $\widehat{BAH}=20^\circ$.`,
      [{ expr: "12/2", expect: "6" }, { expr: "40/2", expect: "20" }]),
  ],
  [
    so(R`Tam giác $ABC$ nhọn có $\widehat{B}=65^\circ$ và $AH\perp BC$ tại $H$. Tính $\widehat{BAH}$ theo độ.`, R`Góc $\widehat{BAH}$ bằng $25^\circ$.`,
      [{ expr: "180-90-65", expect: "25" }],
      R`Tam giác $ABH$ vuông tại $H$ nên $\widehat{BAH}=90^\circ-65^\circ=25^\circ$.`, 25),
    so(R`Tam giác $ABC$ cân tại $A$ có chu vi $36$ cm và $AB=13$ cm. Kẻ đường cao $AH$. Tính $HC$ theo xentimét.`, R`Độ dài $HC$ là $5$ cm.`,
      [{ expr: "36-2*13", expect: "10" }, { expr: "(36-2*13)/2", expect: "5" }],
      R`Có $BC=36-13-13=10$ cm. Đường cao $AH$ cũng là trung tuyến nên $HC=10:2=5$ cm.`, 5),
    dungSai(R`Cho tam giác $ABC$ cân tại $A$ có $BC=8$ cm và đường cao $AH$. Mỗi ý sau đúng hay sai?`, R`Ý a đúng, ý b đúng, ý c sai, ý d đúng.`,
      [{ expr: "8/2", expect: "4" }, { expr: "60/2", expect: "30" }],
      R`Đường cao $AH$ cũng là trung tuyến nên $HB=8:2=4$ cm. Nếu $\widehat{A}=60^\circ$ thì $\widehat{BAH}=30^\circ$ chứ không phải $60^\circ$. Tam giác vuông tại $A$ có hai đường cao là hai cạnh góc vuông gặp nhau tại $A$.`,
      [R`Điểm $H$ là trung điểm của $BC$, nên $HB=4$ cm.`, R`Ba đường cao của tam giác $ABC$ cùng đi qua một điểm.`, R`Nếu $\widehat{A}=60^\circ$ thì $\widehat{BAH}=60^\circ$.`, R`Nếu $\widehat{A}=90^\circ$ thì trực tâm của tam giác là điểm $A$.`],
      [true, true, false, true]),
    so(R`Tam giác $ABC$ nhọn có $\widehat{A}=70^\circ$, hai đường cao $BD$ và $CE$ cắt nhau tại $H$. Tính $\widehat{BHC}$ theo độ.`, R`Góc $\widehat{BHC}$ bằng $110^\circ$.`,
      [{ expr: "180-90-70", expect: "20" }, { expr: "180-(180-90-20)", expect: "110" }],
      R`Tam giác $ABD$ vuông tại $D$ nên $\widehat{ABD}=20^\circ$. Tam giác $BEH$ vuông tại $E$ có $\widehat{BHE}=70^\circ$, mà $\widehat{BHC}$ kề bù với $\widehat{BHE}$ nên bằng $110^\circ$.`, 110),
  ],
  {
    figure: "triangle",
    whyTrue: R`Qua mỗi đỉnh kẻ đường thẳng song song với cạnh đối diện, ta được một tam giác lớn hơn. Ba đường cao của tam giác ban đầu là ba đường trung trực của tam giác lớn đó, mà ba đường trung trực cùng đi qua một điểm nên ba đường cao cũng vậy.`,
    pitfalls: R`Cho rằng đường cao luôn nằm trong tam giác. Với tam giác tù có hai đường cao nằm ngoài tam giác, và đường cao chỉ trùng với trung tuyến khi tam giác cân tại đỉnh đó.`,
  });

export const lop7DongQuy: GradeChapter = chuong("dong-quy-7", "Các đường đồng quy trong tam giác", [trungTuyen, phanGiac, trungTruc, duongCao]);

// ---------------------------------------------------------------- Thu thập và phân loại dữ liệu

export const thuThap = bai("thu-thap-du-lieu-7", "Thu thập và phân loại dữ liệu",
  R`Dữ liệu là những thông tin thu được khi đếm, đo hoặc khảo sát. Dữ liệu định tính không phải là số, như màu yêu thích hay tên môn học, còn dữ liệu định lượng là số, như chiều cao hay số quyển sách. Ta thu thập dữ liệu bằng cách quan sát, lập phiếu hỏi hoặc phỏng vấn, rồi phân loại và ghi vào bảng thống kê. Dữ liệu cần lấy từ các đối tượng đại diện cho cả nhóm cần tìm hiểu.`,
  [
    vd(R`Lớp $7A$ khảo sát môn học yêu thích của $30$ bạn: Toán $9$ bạn, Văn $7$ bạn, Tiếng Anh $8$ bạn, Tin học $6$ bạn. Đây là loại dữ liệu nào, và bảng có khớp với $30$ bạn không?`,
      [
        buoc(R`Tên môn học không phải là số nên đây là dữ liệu định tính; số bạn chọn mỗi môn là dữ liệu định lượng.`, R`Dữ liệu định tính mô tả đặc điểm bằng chữ, còn số bạn là kết quả của việc đếm.`),
        buoc(R`Cộng các số bạn: $9+7+8+6=30$.`, R`Mỗi bạn chỉ chọn một môn nên tổng các nhóm phải bằng số bạn được hỏi.`),
      ],
      R`Dữ liệu về môn học là dữ liệu định tính, và bảng khớp với $30$ bạn.`,
      [{ expr: "9+7+8+6", expect: "30" }]),
    vd(R`Khảo sát $40$ học sinh về phương tiện đến trường: đi bộ $12$ bạn, xe đạp $15$ bạn, xe buýt $8$ bạn, còn lại là phương tiện khác. Có bao nhiêu bạn dùng phương tiện khác?`,
      [
        buoc(R`Số bạn đã phân loại vào ba nhóm đầu là $12+15+8=35$ bạn.`, R`Cộng số bạn của các nhóm đã biết trước khi tìm nhóm còn lại.`),
        buoc(R`Số bạn dùng phương tiện khác là $40-35=5$ bạn.`, R`Tổng số bạn của mọi nhóm bằng số học sinh được khảo sát, nên nhóm còn lại là phần thiếu.`),
      ],
      R`Có $5$ bạn dùng phương tiện khác.`,
      [{ expr: "40-(12+15+8)", expect: "5" }]),
  ],
  [
    so(R`Khảo sát $25$ bạn về màu yêu thích: xanh $10$ bạn, đỏ $8$ bạn, vàng $5$ bạn, còn lại chọn màu tím. Có bao nhiêu bạn chọn màu tím?`, R`Có $2$ bạn chọn màu tím.`,
      [{ expr: "25-10-8-5", expect: "2" }],
      R`Số bạn chọn màu tím là $25-10-8-5=2$, vì tổng các nhóm bằng số bạn được hỏi.`, 2),
    so(R`Trong $40$ học sinh được khảo sát có $15$ bạn đi xe đạp đến trường. Số bạn đi xe đạp chiếm bao nhiêu phần trăm?`, R`Số bạn đi xe đạp chiếm $37{,}5\%$.`,
      [{ expr: "15/40*100", expect: "75/2" }],
      R`Tỉ lệ phần trăm là $15:40\cdot 100\%=37{,}5\%$.`, 37.5),
    chon(R`Lan hỏi $10$ bạn trong câu lạc bộ Toán, có $9$ bạn thích Toán. Lan kết luận $90\%$ học sinh cả trường thích Toán. Lỗi sai nằm ở đâu?`, R`Nhóm được hỏi không đại diện cho cả trường vì chỉ gồm bạn trong câu lạc bộ Toán.`,
      [{ expr: "9/10*100", expect: "90" }],
      R`Phép tính $9:10=90\%$ đúng cho $10$ bạn được hỏi, nhưng nhóm này toàn bạn yêu Toán nên không thể kết luận cho cả trường.`,
      [R`Phép tính phần trăm sai, phải là $9:10=9\%$.`, R`Nhóm được hỏi không đại diện cho cả trường vì chỉ gồm bạn trong câu lạc bộ Toán.`, R`Lan cần hỏi ít hơn $10$ bạn.`], 1),
    dungSai(R`Nhóm $5$ bạn ghi số quyển sách đã đọc trong tháng: $3;\ 5;\ 2;\ 4;\ 6$. Mỗi ý sau đúng hay sai?`, R`Ý a đúng, ý b đúng, ý c sai, ý d sai.`,
      [{ expr: "3+5+2+4+6", expect: "20" }],
      R`Số quyển sách là số đếm được nên là dữ liệu định lượng, và tổng là $3+5+2+4+6=20$. Tên các bạn là dữ liệu định tính, và $5$ bạn này chưa đủ đại diện cho cả trường.`,
      [R`Số quyển sách mỗi bạn đọc là dữ liệu định lượng.`, R`Tổng số sách cả $5$ bạn đọc là $20$ quyển.`, R`Tên các bạn trong nhóm là dữ liệu định lượng.`, R`Chỉ cần hỏi $5$ bạn này là đủ để biết số sách trung bình của cả trường.`],
      [true, true, false, false]),
  ],
  {
    dataNote: R`Số liệu trong bài là số liệu giả định để luyện tập.`,
    whyTrue: R`Muốn kết luận đúng về cả nhóm, dữ liệu phải lấy từ các đối tượng đại diện cho nhóm đó. Mỗi đối tượng chỉ ghi vào một nhóm, nên tổng các phần phải bằng số đối tượng được khảo sát.`,
    pitfalls: R`Khảo sát một nhóm quá nhỏ hoặc toàn những bạn giống nhau rồi kết luận cho cả trường. Nên cộng lại các số trong bảng để kiểm tra có khớp với tổng số đối tượng hay không.`,
  });

