import type { GradeChapter, GradeDrill } from "./types.ts";
import { bai, buoc, chuong, luyen, vd } from "./types.ts";

const R = String.raw;

/** Bài luyện trắc nghiệm: đáp án là phương án đầu tiên, các phương án sau là lỗi hay gặp. */
function chon(prompt: string, options: string[], checks: GradeDrill["checks"], why: string): GradeDrill {
  return { ...luyen(prompt, options[0]!, checks, why), ask: { kind: "choice", options, correct: 0 } };
}

/** Bài luyện đúng/sai bốn ý. */
function dungSai(prompt: string, statements: string[], truth: boolean[], checks: GradeDrill["checks"], why: string): GradeDrill {
  const name = ["a", "b", "c", "d"];
  const answer = `${truth.map((t, i) => `Ý ${name[i]} ${t ? "đúng" : "sai"}`).join(", ")}.`;
  return { ...luyen(prompt, answer, checks, why), ask: { kind: "truefalse", statements, truth } };
}

/** Chương: đơn thức và đa thức nhiều biến. */
export const lop8DaThuc: GradeChapter = chuong("da-thuc-8", "Đơn thức và đa thức nhiều biến", [
  bai("don-thuc-nhieu-bien", "Đơn thức nhiều biến",
    R`Đơn thức là biểu thức gồm một số, một biến hoặc tích của các số và các biến. Số đứng đầu là hệ số, các biến cùng số mũ là phần biến, và bậc của đơn thức là tổng các số mũ của các biến. Khi nhân đơn thức, ta nhân các hệ số và cộng số mũ của cùng một biến. Chỉ cộng hay trừ được các đơn thức đồng dạng, tức là có cùng phần biến.`,
    [
      vd(R`Thu gọn đơn thức $A=-3x^2y\cdot 2xy^3$, rồi tìm hệ số và bậc của $A$.`,
        [
          buoc(R`Nhân hệ số: $-3\cdot 2=-6$. Nhân phần biến: $x^2\cdot x=x^3$ và $y\cdot y^3=y^4$.`, R`Khi nhân các lũy thừa cùng cơ số thì giữ cơ số và cộng các số mũ.`),
          buoc(R`Vậy $A=-6x^3y^4$, có hệ số là $-6$ và bậc là $3+4=7$.`, R`Bậc của đơn thức bằng tổng các số mũ của mọi biến trong phần biến.`),
        ],
        R`Đơn thức thu gọn là $-6x^3y^4$, hệ số $-6$, bậc $7$.`,
        [{ expr: "expand(-3*x**2*y*2*x*y**3)", expect: "-6*x**3*y**4" }, { expr: "3+4", expect: "7" }]),
      vd(R`Tính $4xy^2-xy^2+2x^2y$.`,
        [
          buoc(R`Hai đơn thức $4xy^2$ và $-xy^2$ có cùng phần biến $xy^2$ nên đồng dạng. Cộng hệ số: $4-1=3$.`, R`Các đơn thức đồng dạng cộng được bằng cách đặt phần biến chung làm thừa số: $4xy^2-xy^2=(4-1)xy^2$.`),
          buoc(R`Đơn thức $2x^2y$ có phần biến khác nên giữ nguyên. Kết quả là $3xy^2+2x^2y$.`, R`Hai đơn thức khác phần biến không gộp được thành một đơn thức.`),
        ],
        R`Kết quả là $3xy^2+2x^2y$.`,
        [{ expr: "expand(4*x*y**2-x*y**2+2*x**2*y)", expect: "3*x*y**2+2*x**2*y" }]),
    ],
    [
      luyen(R`Tìm bậc của đơn thức $-4x^3y^2$.`, R`Bậc của đơn thức là $5$.`, [{ expr: "3+2", expect: "5" }], R`Bậc bằng tổng các số mũ của các biến, tức là $3+2=5$.`),
      luyen(R`Thu gọn đơn thức $2x\cdot 3xy^2$.`, R`Đơn thức thu gọn là $6x^2y^2$.`, [{ expr: "expand(2*x*3*x*y**2)", expect: "6*x**2*y**2" }], R`Hệ số là $2\cdot 3=6$ và phần biến là $x\cdot x\cdot y^2=x^2y^2$.`),
      luyen(R`Tính $7xy^2-3xy^2-2xy^2$.`, R`Kết quả là $2xy^2$.`, [{ expr: "expand(7*x*y**2-3*x*y**2-2*x*y**2)", expect: "2*x*y**2" }], R`Ba đơn thức có cùng phần biến $xy^2$, nên cộng các hệ số: $7-3-2=2$.`),
      chon(R`Bình thu gọn $2x^2y\cdot 3xy^3$ và viết kết quả $6x^2y^4$. Lỗi sai nằm ở đâu?`,
        [R`Phải là $6x^3y^4$, vì $x^2\cdot x=x^3$.`, R`Hệ số phải là $5$, vì $2+3=5$.`, R`Không có lỗi, vì $x^2\cdot x=x^2$.`],
        [{ expr: "expand(2*x**2*y*3*x*y**3)", expect: "6*x**3*y**4" }],
        R`Nhân các lũy thừa cùng cơ số thì cộng số mũ: $x^2\cdot x=x^{2+1}=x^3$. Bình đã quên số mũ ngầm của $x$ là $1$.`),
    ],
    ),
  bai("da-thuc-nhieu-bien", "Đa thức nhiều biến, cộng và trừ đa thức",
    R`Đa thức là tổng của những đơn thức, mỗi đơn thức là một hạng tử. Thu gọn đa thức là gộp các hạng tử đồng dạng, và bậc của đa thức đã thu gọn là bậc cao nhất của các hạng tử. Khi cộng hay trừ đa thức, ta bỏ ngoặc rồi gộp hạng tử đồng dạng. Nếu có dấu trừ đứng trước ngoặc thì phải đổi dấu mọi hạng tử trong ngoặc.`,
    [
      vd(R`Thu gọn đa thức $P=3x^2y+xy^2-x^2y+2xy^2$ và tìm bậc của $P$.`,
        [
          buoc(R`Nhóm các hạng tử đồng dạng: $x^2y$ có hệ số $3-1=2$ và $xy^2$ có hệ số $1+2=3$.`, R`Chỉ gộp các hạng tử có cùng phần biến, bằng cách cộng các hệ số.`),
          buoc(R`Đa thức thu gọn là $P=2x^2y+3xy^2$. Mỗi hạng tử có bậc $3$ nên $P$ có bậc $3$.`, R`Bậc của đa thức là bậc lớn nhất trong các hạng tử, ở đây $2+1=1+2=3$.`),
        ],
        R`Đa thức thu gọn là $2x^2y+3xy^2$, bậc $3$.`,
        [{ expr: "expand(3*x**2*y+x*y**2-x**2*y+2*x*y**2)", expect: "2*x**2*y+3*x*y**2" }, { expr: "2+1", expect: "3" }]),
      vd(R`Cho $A=x^2+2xy-y^2$ và $B=2x^2-xy+3y^2$. Tính $A-B$.`,
        [
          buoc(R`Viết $A-B=(x^2+2xy-y^2)-(2x^2-xy+3y^2)$ và bỏ ngoặc, đổi dấu mọi hạng tử của $B$: $x^2+2xy-y^2-2x^2+xy-3y^2$.`, R`Dấu trừ trước ngoặc đổi dấu tất cả các hạng tử trong ngoặc, không chỉ hạng tử đầu.`),
          buoc(R`Gộp hạng tử đồng dạng: $x^2-2x^2=-x^2$, $2xy+xy=3xy$ và $-y^2-3y^2=-4y^2$.`, R`Mỗi nhóm đồng dạng được gộp bằng cách cộng các hệ số.`),
        ],
        R`Ta được $A-B=-x^2+3xy-4y^2$.`,
        [{ expr: "expand((x**2+2*x*y-y**2)-(2*x**2-x*y+3*y**2))", expect: "-x**2+3*x*y-4*y**2" }]),
    ],
    [
      luyen(R`Thu gọn đa thức $4x^2+3x-x^2+5x$.`, R`Đa thức thu gọn là $3x^2+8x$.`, [{ expr: "expand(4*x**2+3*x-x**2+5*x)", expect: "3*x**2+8*x" }], R`Gộp $4x^2-x^2=3x^2$ và $3x+5x=8x$.`),
      luyen(R`Tìm bậc của đa thức $x^3y+2xy^2-5$.`, R`Đa thức có bậc $4$.`, [{ expr: "Max(3+1,1+2,0)", expect: "4" }], R`Các hạng tử có bậc $4$, $3$ và $0$, nên bậc của đa thức là $4$.`),
      luyen(R`Tính $(3x^2-2xy)-(x^2-5xy)$.`, R`Kết quả là $2x^2+3xy$.`, [{ expr: "expand((3*x**2-2*x*y)-(x**2-5*x*y))", expect: "2*x**2+3*x*y" }], R`Bỏ ngoặc được $3x^2-2xy-x^2+5xy$, rồi gộp thành $2x^2+3xy$.`),
      chon(R`Lan tính $(x^2+3x)-(x^2-2x)$ và viết $x^2+3x-x^2-2x=x$. Lỗi sai nằm ở đâu?`,
        [R`Dấu của $-2x$ phải đổi thành $+2x$, kết quả đúng là $5x$.`, R`Dấu của $x^2$ phải đổi thành $+x^2$, kết quả đúng là $2x^2+x$.`, R`Lan làm đúng, kết quả là $x$.`],
        [{ expr: "expand((x**2+3*x)-(x**2-2*x))", expect: "5*x" }],
        R`Trừ cả ngoặc phải đổi dấu mọi hạng tử bên trong: $-(x^2-2x)=-x^2+2x$. Do đó $x^2+3x-x^2+2x=5x$.`),
    ],
    ),
  bai("nhan-da-thuc", "Nhân và chia đa thức",
    R`Muốn nhân một đơn thức với một đa thức, ta nhân đơn thức với từng hạng tử của đa thức rồi cộng các tích. Muốn nhân hai đa thức, ta nhân mỗi hạng tử của đa thức này với từng hạng tử của đa thức kia, rồi gộp các hạng tử đồng dạng. Muốn chia một đa thức cho một đơn thức (khi chia hết), ta chia từng hạng tử cho đơn thức đó.`,
    [
      vd(R`Tính $(2x+y)(x-3y)$.`,
        [
          buoc(R`Nhân từng hạng tử: $2x\cdot x=2x^2$, $2x\cdot(-3y)=-6xy$, $y\cdot x=xy$ và $y\cdot(-3y)=-3y^2$.`, R`Có hai hạng tử ở mỗi đa thức nên có $2\cdot 2=4$ tích, không được bỏ sót tích nào.`),
          buoc(R`Cộng các tích rồi gộp: $2x^2-6xy+xy-3y^2=2x^2-5xy-3y^2$.`, R`Hai hạng tử $-6xy$ và $xy$ đồng dạng nên gộp thành $-5xy$.`),
        ],
        R`Kết quả là $2x^2-5xy-3y^2$.`,
        [{ expr: "expand((2*x+y)*(x-3*y))", expect: "2*x**2-5*x*y-3*y**2" }]),
      vd(R`Tính $(6x^3y-9x^2y^2):(3x^2y)$ với $x\neq 0$ và $y\neq 0$.`,
        [
          buoc(R`Chia từng hạng tử cho $3x^2y$: $6x^3y:(3x^2y)=2x$.`, R`Chia hệ số $6:3=2$ và chia các lũy thừa cùng cơ số bằng cách trừ số mũ: $x^3:x^2=x$.`),
          buoc(R`Hạng tử còn lại: $-9x^2y^2:(3x^2y)=-3y$. Kết quả là $2x-3y$.`, R`Chia hệ số $-9:3=-3$, rồi $x^2:x^2=1$ và $y^2:y=y$.`),
        ],
        R`Thương là $2x-3y$.`,
        [{ expr: "cancel((6*x**3*y-9*x**2*y**2)/(3*x**2*y))", expect: "2*x-3*y" }]),
    ],
    [
      luyen(R`Tính $3x(x^2-2y)$.`, R`Kết quả là $3x^3-6xy$.`, [{ expr: "expand(3*x*(x**2-2*y))", expect: "3*x**3-6*x*y" }], R`Nhân $3x$ với từng hạng tử: $3x\cdot x^2=3x^3$ và $3x\cdot(-2y)=-6xy$.`),
      luyen(R`Tính $(x+3)(x-2)$.`, R`Kết quả là $x^2+x-6$.`, [{ expr: "expand((x+3)*(x-2))", expect: "x**2+x-6" }], R`Ta có $x^2-2x+3x-6$, rồi gộp $-2x+3x=x$.`),
      luyen(R`Tính $(10x^3y^2-15x^2y^3):(5x^2y^2)$ với $x\neq 0$ và $y\neq 0$.`, R`Thương là $2x-3y$.`, [{ expr: "cancel((10*x**3*y**2-15*x**2*y**3)/(5*x**2*y**2))", expect: "2*x-3*y" }], R`Chia từng hạng tử: $10x^3y^2:(5x^2y^2)=2x$ và $-15x^2y^3:(5x^2y^2)=-3y$.`),
      chon(R`Hà tính $(x-2y)(x+y)$ và viết $x^2-2y^2$. Lỗi sai nằm ở đâu?`,
        [R`Phải nhân đủ bốn cặp hạng tử, kết quả là $x^2-xy-2y^2$.`, R`Phải là $x^2+2y^2$, vì hai dấu trừ cho dấu cộng.`, R`Không có lỗi, vì $xy$ và $-2xy$ triệt tiêu nhau.`],
        [{ expr: "expand((x-2*y)*(x+y))", expect: "x**2-x*y-2*y**2" }],
        R`Hà chỉ nhân hạng tử đầu với đầu và cuối với cuối, bỏ sót hai tích chéo $x\cdot y=xy$ và $-2y\cdot x=-2xy$. Gộp lại được $-xy$.`),
    ],
    ),
]);

/** Chương: phép tính với phân thức đại số. */
export const lop8PhanThuc: GradeChapter = chuong("phan-thuc-8", "Phép tính với phân thức đại số", [
  bai("pt-cong-tru", "Cộng và trừ phân thức",
    R`Cộng hoặc trừ hai phân thức cùng mẫu thì giữ nguyên mẫu và cộng hoặc trừ các tử. Với hai phân thức khác mẫu, ta phân tích các mẫu thành nhân tử, tìm mẫu thức chung, quy đồng rồi tính. Cuối cùng rút gọn kết quả nếu có thể và nhớ giữ điều kiện để mọi mẫu khác $0$.`,
    [
      vd(R`Tính $\frac{3x+1}{x-2}-\frac{x-5}{x-2}$ với $x\neq 2$.`,
        [
          buoc(R`Hai phân thức cùng mẫu nên giữ mẫu: $\frac{(3x+1)-(x-5)}{x-2}$.`, R`Khi trừ phải đặt tử thứ hai trong ngoặc để đổi dấu mọi hạng tử của nó.`),
          buoc(R`Bỏ ngoặc ở tử: $3x+1-x+5=2x+6$. Vậy kết quả là $\frac{2x+6}{x-2}$.`, R`Tử $2x+6$ và mẫu $x-2$ không có nhân tử chung nên không rút gọn được.`),
        ],
        R`Kết quả là $\frac{2x+6}{x-2}$.`,
        [{ expr: "simplify((3*x+1)/(x-2)-(x-5)/(x-2))", expect: "(2*x+6)/(x-2)" }]),
      vd(R`Tính $\frac{x}{x^2-1}+\frac{1}{x+1}$ với $x\neq 1$ và $x\neq -1$.`,
        [
          buoc(R`Phân tích mẫu $x^2-1=(x-1)(x+1)$, nên mẫu thức chung là $(x-1)(x+1)$.`, R`Mẫu của phân thức thứ hai là một nhân tử của mẫu thứ nhất nên chỉ cần quy đồng một phân thức.`),
          buoc(R`Quy đồng $\frac{1}{x+1}=\frac{x-1}{(x-1)(x+1)}$, rồi cộng tử: $\frac{x+(x-1)}{(x-1)(x+1)}=\frac{2x-1}{(x-1)(x+1)}$.`, R`Nhân cả tử và mẫu với $x-1$ không làm đổi giá trị phân thức.`),
        ],
        R`Kết quả là $\frac{2x-1}{(x-1)(x+1)}$.`,
        [{ expr: "simplify(x/(x**2-1)+1/(x+1))", expect: "(2*x-1)/((x-1)*(x+1))" }]),
    ],
    [
      luyen(R`Tính $\frac{x+3}{x-1}+\frac{2x}{x-1}$ với $x\neq 1$.`, R`Kết quả là $\frac{3x+3}{x-1}$.`, [{ expr: "simplify((x+3)/(x-1)+2*x/(x-1))", expect: "(3*x+3)/(x-1)" }], R`Giữ mẫu $x-1$ và cộng các tử: $x+3+2x=3x+3$.`),
      luyen(R`Tính $\frac{5}{x}-\frac{2}{x}$ với $x\neq 0$.`, R`Kết quả là $\frac{3}{x}$.`, [{ expr: "simplify(5/x-2/x)", expect: "3/x" }], R`Hai phân thức cùng mẫu $x$ nên trừ các tử: $5-2=3$.`),
      luyen(R`Tính $\frac{1}{x}+\frac{1}{x+1}$ với $x\neq 0$ và $x\neq -1$.`, R`Kết quả là $\frac{2x+1}{x(x+1)}$.`, [{ expr: "simplify(1/x+1/(x+1))", expect: "(2*x+1)/(x*(x+1))" }], R`Mẫu thức chung là $x(x+1)$. Tử là $(x+1)+x=2x+1$.`),
      chon(R`Nam tính $\frac{x}{x+2}-\frac{x-1}{x+2}$ và viết $\frac{x-x-1}{x+2}=\frac{-1}{x+2}$. Lỗi sai nằm ở đâu?`,
        [R`Phải đặt ngoặc: $x-(x-1)=1$, kết quả là $\frac{1}{x+2}$.`, R`Phải cộng các mẫu, kết quả là $\frac{-1}{2x+4}$.`, R`Không có lỗi, vì kết quả là $-\frac{1}{x+2}$.`],
        [{ expr: "simplify(x/(x+2)-(x-1)/(x+2))", expect: "1/(x+2)" }],
        R`Dấu trừ trước phân thức thứ hai đổi dấu cả $x$ và $-1$ trong tử: $x-(x-1)=x-x+1=1$.`),
    ],
    ),
  bai("pt-nhan-chia", "Nhân và chia phân thức",
    R`Muốn nhân hai phân thức, ta nhân các tử với nhau, nhân các mẫu với nhau rồi rút gọn. Muốn chia cho một phân thức khác $0$, ta nhân với phân thức nghịch đảo của nó, tức là đổi chỗ tử và mẫu. Nên phân tích tử và mẫu thành nhân tử trước để rút gọn dễ hơn.`,
    [
      vd(R`Tính $\frac{x+1}{x-2}\cdot\frac{x^2-4}{x^2-1}$ với $x\neq 2$, $x\neq 1$ và $x\neq -1$.`,
        [
          buoc(R`Phân tích $x^2-4=(x-2)(x+2)$ và $x^2-1=(x-1)(x+1)$. Tích bằng $\frac{(x+1)(x-2)(x+2)}{(x-2)(x-1)(x+1)}$.`, R`Dùng hằng đẳng thức hiệu hai bình phương để thấy các nhân tử chung của tử và mẫu.`),
          buoc(R`Rút gọn các nhân tử chung $x+1$ và $x-2$, còn lại $\frac{x+2}{x-1}$.`, R`Chỉ được gạch các nhân tử chung của cả tử và mẫu, không gạch các hạng tử trong một tổng.`),
        ],
        R`Kết quả là $\frac{x+2}{x-1}$.`,
        [{ expr: "simplify((x+1)/(x-2)*(x**2-4)/(x**2-1))", expect: "(x+2)/(x-1)" }]),
      vd(R`Tính $\frac{2x}{x+3}:\frac{x}{x^2-9}$ với $x\neq 0$, $x\neq 3$ và $x\neq -3$.`,
        [
          buoc(R`Chia cho một phân thức là nhân với nghịch đảo: $\frac{2x}{x+3}\cdot\frac{x^2-9}{x}$.`, R`Phân thức nghịch đảo của $\frac{x}{x^2-9}$ là $\frac{x^2-9}{x}$, nhân với nó thì tích với $\frac{x}{x^2-9}$ bằng $1$.`),
          buoc(R`Phân tích $x^2-9=(x-3)(x+3)$ rồi rút gọn $x$ và $x+3$: kết quả là $2(x-3)=2x-6$.`, R`Sau khi nhân, các nhân tử $x$ và $x+3$ xuất hiện cả ở tử lẫn mẫu nên gạch được.`),
        ],
        R`Kết quả là $2x-6$.`,
        [{ expr: "simplify((2*x/(x+3))/(x/(x**2-9)))", expect: "2*x-6" }]),
    ],
    [
      luyen(R`Tính $\frac{3}{x}\cdot\frac{x^2}{6}$ với $x\neq 0$.`, R`Kết quả là $\frac{x}{2}$.`, [{ expr: "simplify(3/x*x**2/6)", expect: "x/2" }], R`Tích là $\frac{3x^2}{6x}$, rút gọn $3$ và $x$ được $\frac{x}{2}$.`),
      luyen(R`Tính $\frac{x+1}{x}:\frac{x+1}{2}$ với $x\neq 0$ và $x\neq -1$.`, R`Kết quả là $\frac{2}{x}$.`, [{ expr: "simplify(((x+1)/x)/((x+1)/2))", expect: "2/x" }], R`Nhân với nghịch đảo: $\frac{x+1}{x}\cdot\frac{2}{x+1}=\frac{2}{x}$ sau khi rút gọn $x+1$.`),
      luyen(R`Tính $\frac{x^2-1}{x}\cdot\frac{x}{x+1}$ với $x\neq 0$ và $x\neq -1$.`, R`Kết quả là $x-1$.`, [{ expr: "simplify((x**2-1)/x*x/(x+1))", expect: "x-1" }], R`Phân tích $x^2-1=(x-1)(x+1)$, rút gọn $x$ và $x+1$ thì còn lại $x-1$.`),
      chon(R`Vy tính $\frac{x}{2}:\frac{x}{4}$ với $x\neq0$ và viết $\frac{x}{2}\cdot\frac{x}{4}=\frac{x^2}{8}$. Lỗi sai nằm ở đâu?`,
        [R`Phải nhân với phân thức nghịch đảo $\frac{4}{x}$, kết quả là $2$.`, R`Phải nhân với $\frac{-x}{4}$, kết quả là $-2$.`, R`Không có lỗi, vì chia hay nhân đều cho $\frac{x^2}{8}$.`],
        [{ expr: "simplify((x/2)/(x/4))", expect: "2" }],
        R`Chia cho một phân thức là nhân với phân thức nghịch đảo, tức là đổi chỗ tử và mẫu: $\frac{x}{2}\cdot\frac{4}{x}=2$.`),
    ],
    ),
]);

/** Chương: hình thang cân, hình thoi, hình vuông. */
export const lop8TuGiacDacBiet: GradeChapter = chuong("tu-giac-dac-biet-8", "Hình thang cân, hình thoi và hình vuông", [
  bai("hinh-thang-can", "Hình thang cân",
    R`Hình thang cân là hình thang có hai góc kề một đáy bằng nhau. Trong hình thang cân, hai cạnh bên bằng nhau và hai đường chéo bằng nhau. Dấu hiệu nhận biết: hình thang có hai góc kề một đáy bằng nhau, hoặc hình thang có hai đường chéo bằng nhau, là hình thang cân.`,
    [
      vd(R`Hình thang cân $ABCD$ có $AB\parallel CD$ và $\widehat{D}=65^\circ$. Tính các góc còn lại.`,
        [
          buoc(R`Hai góc kề đáy $CD$ bằng nhau nên $\widehat{C}=\widehat{D}=65^\circ$.`, R`Theo định nghĩa, hình thang cân có hai góc kề một đáy bằng nhau.`),
          buoc(R`Vì $AB\parallel CD$ nên $\widehat{A}+\widehat{D}=180^\circ$, suy ra $\widehat{A}=180^\circ-65^\circ=115^\circ$ và $\widehat{B}=\widehat{A}=115^\circ$.`, R`Hai góc kề một cạnh bên của hình thang bù nhau, vì chúng là hai góc trong cùng phía.`),
        ],
        R`Các góc là $\widehat{C}=65^\circ$, $\widehat{A}=\widehat{B}=115^\circ$.`,
        [{ expr: "180-65", expect: "115" }]),
      vd(R`Hình thang cân có hai đáy dài $6$ cm và $14$ cm, cạnh bên dài $5$ cm. Tính chiều cao.`,
        [
          buoc(R`Kẻ hai đường cao từ hai đầu đáy nhỏ xuống đáy lớn. Mỗi phía thừa ra đoạn $(14-6):2=4$ cm.`, R`Hình thang cân đối xứng nên hai đoạn thừa hai bên bằng nhau, và tổng của chúng là hiệu hai đáy.`),
          buoc(R`Trong tam giác vuông tạo bởi cạnh bên, đường cao và đoạn thừa, theo định lí Pythagore, chiều cao là $\sqrt{5^2-4^2}=3$ cm.`, R`Cạnh bên là cạnh huyền, còn đường cao và đoạn thừa là hai cạnh góc vuông.`),
        ],
        R`Chiều cao bằng $3$ cm.`,
        [{ expr: "sqrt(5**2-4**2)", expect: "3" }, { expr: "Rational(14-6,2)", expect: "4" }]),
    ],
    [
      luyen(R`Hình thang cân $ABCD$ có $AB\parallel CD$ và $\widehat{C}=75^\circ$. Tính $\widehat{A}$.`, R`Góc $\widehat{A}$ bằng $105^\circ$.`, [{ expr: "180-75", expect: "105" }], R`Hai góc kề cạnh bên $BC$ bù nhau nên $\widehat{B}=180^\circ-75^\circ=105^\circ$, và $\widehat{A}=\widehat{B}$.`),
      luyen(R`Hình thang cân $ABCD$ có đáy $AB=6$ cm, cạnh bên $AD=7$ cm và chu vi $34$ cm. Tính đáy $CD$.`, R`Đáy $CD$ dài $14$ cm.`, [{ expr: "34-6-2*7", expect: "14" }], R`Hai cạnh bên bằng nhau nên $CD=34-6-7-7=14$ cm.`),
      luyen(R`Hình thang cân có hai đáy $4$ cm và $10$ cm, cạnh bên $5$ cm. Tính diện tích.`, R`Diện tích bằng $28$ cm².`, [{ expr: "Rational(10+4,2)*sqrt(5**2-3**2)", expect: "28" }], R`Đoạn thừa mỗi phía là $3$ cm nên chiều cao là $\sqrt{5^2-3^2}=4$ cm, diện tích là $\frac{(4+10)\cdot 4}{2}=28$.`),
      dungSai(R`Xét các khẳng định về hình thang:`,
        [R`Hình thang cân có hai đường chéo bằng nhau.`, R`Hình thang có hai cạnh bên bằng nhau luôn là hình thang cân.`, R`Trong hình thang cân, hai góc kề một cạnh bên bù nhau.`, R`Hình thang có hai góc kề một đáy bằng nhau là hình thang cân.`],
        [true, false, true, true],
        [{ expr: "110+70", expect: "180" }],
        R`Hình bình hành có hai cạnh bên bằng nhau nhưng không phải hình thang cân, nên ý b sai. Các ý còn lại đúng theo tính chất và dấu hiệu của hình thang cân.`),
    ],
    ),
  bai("hinh-thoi-dau-hieu", "Hình thoi và dấu hiệu nhận biết",
    R`Hình thoi là tứ giác có bốn cạnh bằng nhau; nó là hình bình hành đặc biệt. Hai đường chéo của hình thoi cắt nhau tại trung điểm mỗi đường, vuông góc với nhau và là phân giác của các góc. Dấu hiệu nhận biết: tứ giác có bốn cạnh bằng nhau; hình bình hành có hai cạnh kề bằng nhau; hình bình hành có hai đường chéo vuông góc.`,
    [
      vd(R`Tứ giác $ABCD$ có hai đường chéo $AC=10$ cm và $BD=24$ cm cắt nhau tại trung điểm mỗi đường và vuông góc với nhau. Chứng tỏ $ABCD$ là hình thoi rồi tính chu vi.`,
        [
          buoc(R`Hai đường chéo cắt nhau tại trung điểm mỗi đường nên $ABCD$ là hình bình hành. Hình bình hành này có hai đường chéo vuông góc nên là hình thoi.`, R`Đây là dấu hiệu nhận biết hình thoi: hình bình hành có hai đường chéo vuông góc.`),
          buoc(R`Gọi $O$ là giao điểm, ta có $OA=5$ cm và $OB=12$ cm. Cạnh $AB=\sqrt{5^2+12^2}=13$ cm nên chu vi là $4\cdot 13=52$ cm.`, R`Tam giác $OAB$ vuông tại $O$ và bốn cạnh của hình thoi bằng nhau.`),
        ],
        R`Chu vi hình thoi là $52$ cm.`,
        [{ expr: "4*sqrt(5**2+12**2)", expect: "52" }]),
      vd(R`Hình thoi $ABCD$ có cạnh $8$ cm và $\widehat{A}=60^\circ$. Tính độ dài $BD$ và $AC$.`,
        [
          buoc(R`Tam giác $ABD$ có $AB=AD$ và $\widehat{A}=60^\circ$ nên là tam giác đều, suy ra $BD=8$ cm.`, R`Tam giác cân có một góc bằng $60^\circ$ thì là tam giác đều.`),
          buoc(R`Gọi $O$ là giao điểm hai đường chéo thì $OB=4$ cm và $AO=\sqrt{8^2-4^2}=4\sqrt{3}$ cm, nên $AC=2\cdot 4\sqrt{3}=8\sqrt{3}$ cm.`, R`Hai đường chéo của hình thoi vuông góc nên dùng được định lí Pythagore trong tam giác $AOB$.`),
        ],
        R`Ta có $BD=8$ cm và $AC=8\sqrt{3}$ cm.`,
        [{ expr: "2*sqrt(8**2-4**2)", expect: "8*sqrt(3)" }]),
    ],
    [
      luyen(R`Hình thoi có hai đường chéo dài $12$ cm và $16$ cm. Tính độ dài cạnh.`, R`Cạnh hình thoi dài $10$ cm.`, [{ expr: "sqrt(6**2+8**2)", expect: "10" }], R`Nửa hai đường chéo là $6$ cm và $8$ cm, nên cạnh là $\sqrt{6^2+8^2}=10$ cm.`),
      luyen(R`Hình thoi có chu vi $52$ cm. Tính độ dài cạnh.`, R`Cạnh hình thoi dài $13$ cm.`, [{ expr: "Rational(52,4)", expect: "13" }], R`Bốn cạnh bằng nhau nên mỗi cạnh dài $52:4=13$ cm.`),
      luyen(R`Hình thoi có cạnh $13$ cm và một đường chéo dài $24$ cm. Tính đường chéo còn lại.`, R`Đường chéo còn lại dài $10$ cm.`, [{ expr: "2*sqrt(13**2-12**2)", expect: "10" }], R`Nửa đường chéo đã biết là $12$ cm nên nửa đường chéo kia là $\sqrt{13^2-12^2}=5$ cm, và đường chéo kia dài $10$ cm.`),
      dungSai(R`Xét các khẳng định về hình thoi:`,
        [R`Hình bình hành có hai đường chéo vuông góc là hình thoi.`, R`Tứ giác có hai đường chéo vuông góc là hình thoi.`, R`Hình bình hành có hai cạnh kề bằng nhau là hình thoi.`, R`Hình chữ nhật có hai đường chéo bằng nhau nên là hình thoi.`],
        [true, false, true, false],
        [{ expr: "sqrt(3**2+4**2)", expect: "5" }, { expr: "3-4", expect: "-1" }],
        R`Tứ giác chỉ có hai đường chéo vuông góc chưa chắc là hình bình hành nên ý b sai. Hình chữ nhật $3\times 4$ có hai đường chéo bằng nhau nhưng các cạnh kề không bằng nhau nên ý d sai.`),
    ],
    ),
  bai("hinh-vuong-dau-hieu", "Hình vuông và dấu hiệu nhận biết",
    R`Hình vuông là tứ giác có bốn góc vuông và bốn cạnh bằng nhau, nên vừa là hình chữ nhật vừa là hình thoi. Hai đường chéo của hình vuông bằng nhau, vuông góc và cắt nhau tại trung điểm mỗi đường. Dấu hiệu nhận biết: hình chữ nhật có hai cạnh kề bằng nhau; hình chữ nhật có hai đường chéo vuông góc; hình thoi có một góc vuông; hình thoi có hai đường chéo bằng nhau.`,
    [
      vd(R`Hình vuông có đường chéo dài $10$ cm. Tính độ dài cạnh và diện tích.`,
        [
          buoc(R`Gọi cạnh là $a$. Tam giác vuông cân có hai cạnh góc vuông $a$ và cạnh huyền $10$, nên $a^2+a^2=10^2$, tức là $a^2=50$.`, R`Đường chéo chia hình vuông thành hai tam giác vuông cân nên dùng được định lí Pythagore.`),
          buoc(R`Cạnh là $a=\sqrt{50}=5\sqrt{2}$ cm, diện tích là $a^2=50$ cm².`, R`Diện tích hình vuông bằng bình phương cạnh, và $a^2$ đã tính ở bước trước.`),
        ],
        R`Cạnh dài $5\sqrt{2}$ cm và diện tích bằng $50$ cm².`,
        [{ expr: "sqrt(10**2/2)", expect: "5*sqrt(2)" }, { expr: "10**2/2", expect: "50" }]),
      vd(R`Hình thoi $ABCD$ có $AC=BD=14$ cm. Chứng tỏ $ABCD$ là hình vuông và tính diện tích.`,
        [
          buoc(R`Hình thoi là hình bình hành. Hình bình hành có hai đường chéo bằng nhau là hình chữ nhật, mà hình thoi có hai cạnh kề bằng nhau, nên $ABCD$ là hình vuông.`, R`Hình chữ nhật có hai cạnh kề bằng nhau là hình vuông, theo dấu hiệu nhận biết.`),
          buoc(R`Diện tích hình thoi bằng nửa tích hai đường chéo: $\frac{1}{2}\cdot 14\cdot 14=98$ cm².`, R`Hình vuông là hình thoi đặc biệt nên dùng được công thức diện tích hình thoi.`),
        ],
        R`Diện tích hình vuông bằng $98$ cm².`,
        [{ expr: "Rational(1,2)*14*14", expect: "98" }]),
    ],
    [
      luyen(R`Hình vuông có chu vi $20$ cm. Tính diện tích.`, R`Diện tích bằng $25$ cm².`, [{ expr: "(20/4)**2", expect: "25" }], R`Cạnh là $20:4=5$ cm nên diện tích là $5^2=25$ cm².`),
      luyen(R`Hình vuông có cạnh $4$ cm. Tính độ dài đường chéo.`, R`Đường chéo dài $4\sqrt{2}$ cm.`, [{ expr: "sqrt(4**2+4**2)", expect: "4*sqrt(2)" }], R`Theo định lí Pythagore, đường chéo là $\sqrt{4^2+4^2}=\sqrt{32}=4\sqrt{2}$ cm.`),
      luyen(R`Hình vuông có diện tích $32$ cm². Tính độ dài đường chéo.`, R`Đường chéo dài $8$ cm.`, [{ expr: "sqrt(2*32)", expect: "8" }], R`Bình phương đường chéo bằng $a^2+a^2=2\cdot 32=64$, nên đường chéo dài $8$ cm.`),
      chon(R`Hùng nói: "Hình thoi có hai đường chéo vuông góc nên là hình vuông." Nhận xét nào đúng?`,
        [R`Sai, vì hai đường chéo vuông góc có ở mọi hình thoi; cần thêm một góc vuông.`, R`Đúng, vì hình thoi có hai đường chéo vuông góc thì có bốn góc vuông.`, R`Sai, vì hình vuông không có hai đường chéo vuông góc.`],
        [{ expr: "sqrt(3**2+4**2)", expect: "5" }, { expr: "6-8", expect: "-2" }],
        R`Hình thoi có hai đường chéo $6$ cm và $8$ cm vuông góc nhau nhưng không bằng nhau, nên không có góc vuông và không phải hình vuông.`),
    ],
    ),
]);

/** Chương: các trường hợp đồng dạng của tam giác. */
export const lop8DongDang: GradeChapter = chuong("dong-dang-8", "Các trường hợp đồng dạng của tam giác", [
  bai("dd-gg", "Đồng dạng góc – góc",
    R`Nếu hai góc của tam giác này lần lượt bằng hai góc của tam giác kia thì hai tam giác đồng dạng (trường hợp g.g). Khi đó các cạnh tương ứng tỉ lệ và tỉ số đồng dạng bằng tỉ số hai cạnh tương ứng. Với hai tam giác vuông, chỉ cần một góc nhọn bằng nhau.`,
    [
      vd(R`Tam giác $ABC$ có $\widehat{A}=50^\circ$ và $\widehat{B}=60^\circ$. Tam giác $DEF$ có $\widehat{D}=50^\circ$ và $\widehat{E}=60^\circ$. Biết $AB=6$, $DE=9$ và $BC=8$. Tính $EF$.`,
        [
          buoc(R`Hai tam giác có hai cặp góc bằng nhau nên $\triangle ABC\sim\triangle DEF$ theo trường hợp g.g.`, R`Theo trường hợp g.g, hai góc bằng nhau là đủ để kết luận đồng dạng.`),
          buoc(R`Các cạnh tương ứng tỉ lệ: $\frac{EF}{BC}=\frac{DE}{AB}=\frac{9}{6}=\frac{3}{2}$, nên $EF=8\cdot\frac{3}{2}=12$.`, R`Hai cạnh $EF$ và $BC$ nằm đối diện với các góc $D$ và $A$ bằng nhau nên là hai cạnh tương ứng.`),
        ],
        R`Độ dài $EF$ bằng $12$.`,
        [{ expr: "8*Rational(9,6)", expect: "12" }]),
      vd(R`Tam giác $ABC$ vuông tại $A$ có $AB=6$ cm, $BC=10$ cm và $AH$ là đường cao. Tính $BH$.`,
        [
          buoc(R`Hai tam giác $HBA$ và $ABC$ có $\widehat{BHA}=\widehat{BAC}=90^\circ$ và chung góc $B$, nên $\triangle HBA\sim\triangle ABC$ theo trường hợp g.g.`, R`Hai tam giác vuông có chung một góc nhọn thì đồng dạng.`),
          buoc(R`Từ $\frac{BH}{BA}=\frac{BA}{BC}$ suy ra $BH=\frac{BA^2}{BC}=\frac{36}{10}=3{,}6$ cm.`, R`Cạnh $BH$ của tam giác nhỏ tương ứng với cạnh $BA$ của tam giác lớn.`),
        ],
        R`Độ dài $BH$ bằng $3{,}6$ cm.`,
        [{ expr: "Rational(6**2,10)", expect: "Rational(18,5)" }]),
    ],
    [
      luyen(R`Tam giác $ABC$ có $\widehat{A}=40^\circ$ và $\widehat{B}=75^\circ$. Tam giác $DEF$ có $\widehat{D}=40^\circ$ và $\widehat{F}=65^\circ$. Tính $\widehat{C}$ rồi cho biết hai tam giác có đồng dạng không.`, R`Góc $\widehat{C}$ bằng $65^\circ$, nên hai tam giác đồng dạng theo trường hợp g.g.`, [{ expr: "180-40-75", expect: "65" }], R`Ta có $\widehat{C}=180^\circ-40^\circ-75^\circ=65^\circ=\widehat{F}$ và $\widehat{A}=\widehat{D}$, nên có hai cặp góc bằng nhau.`),
      luyen(R`Cho $\triangle ABC\sim\triangle DEF$ với $AB=4$, $DE=10$ và $BC=6$. Tính $EF$.`, R`Độ dài $EF$ bằng $15$.`, [{ expr: "6*Rational(10,4)", expect: "15" }], R`Tỉ số đồng dạng là $\frac{DE}{AB}=\frac{10}{4}$ nên $EF=6\cdot\frac{10}{4}=15$.`),
      luyen(R`Hình thang $ABCD$ ($AB\parallel CD$) có hai đường chéo cắt nhau tại $O$ với $OA=3$, $OC=6$ và $AB=4$. Tính $CD$.`, R`Độ dài $CD$ bằng $8$.`, [{ expr: "4*Rational(6,3)", expect: "8" }], R`Hai tam giác $OAB$ và $OCD$ có các góc so le trong bằng nhau và hai góc đối đỉnh bằng nhau nên đồng dạng g.g, suy ra $CD=AB\cdot\frac{OC}{OA}=8$.`),
      chon(R`Tam giác $ABC$ có $\widehat{A}=50^\circ$ và $\widehat{B}=60^\circ$. Tam giác $DEF$ có $\widehat{D}=50^\circ$ và $\widehat{F}=60^\circ$. Mai viết $\triangle ABC\sim\triangle DEF$. Lỗi sai nằm ở đâu?`,
        [R`Phải viết $\triangle ABC\sim\triangle DFE$, vì góc $B$ bằng góc $F$, nên $\frac{AB}{DF}=\frac{BC}{FE}$.`, R`Hai tam giác không đồng dạng, vì chỉ có một cặp góc bằng nhau.`, R`Không có lỗi, vì thứ tự các đỉnh không quan trọng.`],
        [{ expr: "180-50-60", expect: "70" }],
        R`Góc thứ ba của cả hai tam giác là $180^\circ-50^\circ-60^\circ=70^\circ$. Các đỉnh tương ứng phải là các đỉnh có góc bằng nhau, nên $A\to D$, $B\to F$ và $C\to E$.`),
    ],
    ),
  bai("dd-cgc", "Đồng dạng cạnh – góc – cạnh",
    R`Nếu hai cạnh của tam giác này tỉ lệ với hai cạnh của tam giác kia và hai góc xen giữa các cặp cạnh ấy bằng nhau thì hai tam giác đồng dạng (trường hợp c.g.c). Cần kiểm tra góc nằm xen giữa hai cạnh, không phải một góc bất kì.`,
    [
      vd(R`Tam giác $ABC$ có $AB=4$, $AC=6$, $\widehat{A}=70^\circ$. Tam giác $DEF$ có $DE=6$, $DF=9$, $\widehat{D}=70^\circ$. Biết $BC=5$. Tính $EF$.`,
        [
          buoc(R`Ta có $\frac{DE}{AB}=\frac{6}{4}=\frac{3}{2}$ và $\frac{DF}{AC}=\frac{9}{6}=\frac{3}{2}$, hai tỉ số bằng nhau. Góc $A$ và góc $D$ đều xen giữa hai cạnh đó và bằng nhau, nên $\triangle ABC\sim\triangle DEF$ theo trường hợp c.g.c.`, R`Hai cạnh tỉ lệ cùng với góc xen giữa bằng nhau là đủ điều kiện c.g.c.`),
          buoc(R`Tỉ số đồng dạng là $\frac{3}{2}$ nên $EF=\frac{3}{2}\cdot BC=\frac{3}{2}\cdot 5=7{,}5$.`, R`Cạnh $EF$ đối diện với góc $D$, tương ứng với cạnh $BC$ đối diện với góc $A$.`),
        ],
        R`Độ dài $EF$ bằng $7{,}5$.`,
        [{ expr: "5*Rational(3,2)", expect: "Rational(15,2)" }]),
      vd(R`Tam giác $ABC$ có $AB=6$, $AC=9$ và $BC=12$. Điểm $D$ nằm trên $AB$ với $AD=4$, điểm $E$ nằm trên $AC$ với $AE=6$. Tính $DE$.`,
        [
          buoc(R`Ta có $\frac{AD}{AB}=\frac{4}{6}=\frac{2}{3}$ và $\frac{AE}{AC}=\frac{6}{9}=\frac{2}{3}$, lại có chung góc $A$ xen giữa, nên $\triangle ADE\sim\triangle ABC$ theo trường hợp c.g.c.`, R`Góc $A$ là góc chung, nằm xen giữa các cặp cạnh $AD$, $AE$ và $AB$, $AC$.`),
          buoc(R`Tỉ số đồng dạng là $\frac{2}{3}$ nên $DE=\frac{2}{3}\cdot BC=\frac{2}{3}\cdot 12=8$.`, R`Cạnh $DE$ tương ứng với cạnh $BC$.`),
        ],
        R`Độ dài $DE$ bằng $8$.`,
        [{ expr: "12*Rational(2,3)", expect: "8" }]),
    ],
    [
      luyen(R`Cho $\triangle ABC\sim\triangle MNP$ theo trường hợp c.g.c với $AB=3$, $MN=9$ và $AC=5$. Tính $MP$.`, R`Độ dài $MP$ bằng $15$.`, [{ expr: "5*Rational(9,3)", expect: "15" }], R`Tỉ số đồng dạng là $\frac{MN}{AB}=\frac{9}{3}=3$ nên $MP=3\cdot 5=15$.`),
      luyen(R`Tam giác $ABC$ có $AB=2$, $AC=3$. Tam giác $DEF$ có $DE=6$, $DF=9$ và $\widehat{A}=\widehat{D}$. Tính tỉ số đồng dạng $\frac{DE}{AB}$.`, R`Tỉ số đồng dạng bằng $3$.`, [{ expr: "Rational(6,2)", expect: "3" }, { expr: "Rational(9,3)", expect: "3" }], R`Ta có $\frac{6}{2}=3$ và $\frac{9}{3}=3$, hai tỉ số bằng nhau cùng với góc xen giữa bằng nhau nên hai tam giác đồng dạng.`),
      luyen(R`Tam giác $ABC$ vuông tại $A$ có $AB=3$, $AC=4$. Tam giác $DEF$ vuông tại $D$ có $DE=6$, $DF=8$. Tính $EF$.`, R`Độ dài $EF$ bằng $10$.`, [{ expr: "sqrt(6**2+8**2)", expect: "10" }], R`Có $\frac{6}{3}=\frac{8}{4}=2$ và hai góc vuông bằng nhau nên hai tam giác đồng dạng theo trường hợp c.g.c. Do $BC=5$ nên $EF=2\cdot 5=10$.`),
      chon(R`Tam giác $ABC$ có $AB=4$, $BC=6$, $\widehat{A}=50^\circ$. Tam giác $DEF$ có $DE=8$, $EF=12$, $\widehat{D}=50^\circ$. Nam kết luận hai tam giác đồng dạng theo trường hợp c.g.c. Lỗi sai nằm ở đâu?`,
        [R`Góc $\widehat{A}$ không xen giữa $AB$ và $BC$, nên chưa kết luận được theo c.g.c.`, R`Các tỉ số $\frac{8}{4}$ và $\frac{12}{6}$ không bằng nhau.`, R`Không có lỗi, vì mọi góc bằng nhau đều dùng được.`],
        [{ expr: "Rational(8,4)-Rational(12,6)", expect: "0" }],
        R`Hai tỉ số $\frac{8}{4}=\frac{12}{6}=2$ bằng nhau, nhưng góc xen giữa $AB$ và $BC$ là góc $B$, không phải góc $A$. Phải có góc xen giữa bằng nhau mới dùng được c.g.c.`),
    ],
    ),
  bai("dd-ccc", "Đồng dạng cạnh – cạnh – cạnh",
    R`Nếu ba cạnh của tam giác này tỉ lệ với ba cạnh của tam giác kia thì hai tam giác đồng dạng (trường hợp c.c.c). Để kiểm tra, sắp xếp các cạnh mỗi tam giác từ nhỏ đến lớn rồi lập tỉ số của từng cặp cạnh cùng thứ tự. Cả ba tỉ số phải bằng nhau.`,
    [
      vd(R`Tam giác $ABC$ có $AB=4$, $BC=6$, $CA=8$. Tam giác $DEF$ có $DE=6$, $EF=9$, $FD=12$. Chứng tỏ hai tam giác đồng dạng rồi tính tỉ số hai chu vi.`,
        [
          buoc(R`Ta có $\frac{DE}{AB}=\frac{6}{4}=\frac{3}{2}$, $\frac{EF}{BC}=\frac{9}{6}=\frac{3}{2}$ và $\frac{FD}{CA}=\frac{12}{8}=\frac{3}{2}$, nên $\triangle ABC\sim\triangle DEF$ theo trường hợp c.c.c.`, R`Cả ba cặp cạnh tương ứng có cùng tỉ số $\frac{3}{2}$.`),
          buoc(R`Chu vi $ABC$ là $4+6+8=18$ và chu vi $DEF$ là $6+9+12=27$, tỉ số là $\frac{27}{18}=\frac{3}{2}$.`, R`Tỉ số hai chu vi bằng tỉ số đồng dạng, vì mỗi cạnh được nhân với cùng một số.`),
        ],
        R`Hai tam giác đồng dạng với tỉ số $\frac{3}{2}$, và tỉ số hai chu vi cũng bằng $\frac{3}{2}$.`,
        [{ expr: "Rational(6+9+12,4+6+8)", expect: "Rational(3,2)" }]),
      vd(R`Tam giác $ABC$ có ba cạnh $3$; $5$; $7$ và tam giác $MNP$ có ba cạnh $6$; $10$; $15$. Hai tam giác có đồng dạng không?`,
        [
          buoc(R`Sắp từ nhỏ đến lớn và lập tỉ số: $\frac{6}{3}=2$ và $\frac{10}{5}=2$.`, R`Hai cặp cạnh đầu tỉ lệ với cùng tỉ số $2$.`),
          buoc(R`Cặp cạnh lớn nhất cho $\frac{15}{7}\neq 2$, nên ba tỉ số không bằng nhau.`, R`Phải có đủ cả ba tỉ số bằng nhau mới kết luận được đồng dạng theo c.c.c.`),
        ],
        R`Hai tam giác không đồng dạng.`,
        [{ expr: "Rational(15,7)-2", expect: "Rational(1,7)" }]),
    ],
    [
      luyen(R`Cho $\triangle ABC\sim\triangle DEF$ theo trường hợp c.c.c với tỉ số $\frac{AB}{DE}=\frac{1}{2}$ và $DE=10$, $EF=14$, $FD=16$. Tính chu vi tam giác $ABC$.`, R`Chu vi tam giác $ABC$ bằng $20$.`, [{ expr: "Rational(1,2)*(10+14+16)", expect: "20" }], R`Mỗi cạnh của tam giác $ABC$ bằng một nửa cạnh tương ứng, nên chu vi bằng nửa của $10+14+16=40$.`),
      luyen(R`Hai tam giác có các cạnh $5$; $6$; $7$ và $10$; $12$; $14$. Tính tỉ số đồng dạng của tam giác sau so với tam giác trước.`, R`Tỉ số đồng dạng bằng $2$.`, [{ expr: "Rational(10,5)", expect: "2" }, { expr: "Rational(14,7)", expect: "2" }], R`Ba tỉ số $\frac{10}{5}$, $\frac{12}{6}$ và $\frac{14}{7}$ đều bằng $2$ nên hai tam giác đồng dạng với tỉ số $2$.`),
      luyen(R`Tam giác có ba cạnh $6$; $8$; $10$ đồng dạng với một tam giác có cạnh nhỏ nhất bằng $3$. Tính hai cạnh còn lại của tam giác sau.`, R`Hai cạnh còn lại là $4;\ 5$.`, [{ expr: "8*Rational(3,6)", expect: "4" }, { expr: "10*Rational(3,6)", expect: "5" }], R`Tỉ số đồng dạng là $\frac{3}{6}=\frac{1}{2}$, nên các cạnh còn lại là $8\cdot\frac{1}{2}=4$ và $10\cdot\frac{1}{2}=5$.`),
      chon(R`Hà thấy $\frac{6}{3}=\frac{8}{4}$ nên kết luận hai tam giác có ba cạnh $3$; $4$; $5$ và $6$; $8$; $11$ đồng dạng. Lỗi sai nằm ở đâu?`,
        [R`Phải kiểm tra cả cặp cạnh lớn nhất: $\frac{11}{5}\neq 2$, nên hai tam giác không đồng dạng.`, R`Phải so sánh cạnh nhỏ nhất của tam giác này với cạnh lớn nhất của tam giác kia.`, R`Không có lỗi, vì hai cặp cạnh tỉ lệ là đủ.`],
        [{ expr: "Rational(11,5)-2", expect: "Rational(1,5)" }],
        R`Trường hợp c.c.c đòi hỏi cả ba cặp cạnh có cùng tỉ số. Ở đây $\frac{11}{5}$ khác $2$ nên không đồng dạng.`),
    ],
    ),
  bai("dd-ung-dung", "Ứng dụng của tam giác đồng dạng",
    R`Tam giác đồng dạng giúp tính những độ dài khó đo trực tiếp, như chiều cao của cây hay khoảng cách giữa hai điểm bị ngăn cách bởi ao hồ. Ta lập hai tam giác đồng dạng, thường nhờ các tia nắng song song hoặc góc chung, viết các tỉ số cạnh tương ứng rồi tính độ dài cần tìm.`,
    [
      vd(R`Một cọc cao $1{,}5$ m có bóng dài $2$ m. Cùng lúc đó, một cái cây có bóng dài $12$ m. Tính chiều cao của cây.`,
        [
          buoc(R`Các tia nắng song song nên hai tam giác vuông tạo bởi cọc, cây và bóng của chúng có một góc nhọn bằng nhau, do đó đồng dạng theo trường hợp g.g.`, R`Hai tam giác vuông có một cặp góc nhọn bằng nhau thì đồng dạng.`),
          buoc(R`Gọi chiều cao cây là $h$. Ta có $\frac{h}{12}=\frac{1{,}5}{2}$, suy ra $h=12\cdot\frac{1{,}5}{2}=9$ m.`, R`Chiều cao so với chiều cao và bóng so với bóng, vì đó là các cạnh tương ứng.`),
        ],
        R`Cây cao $9$ m.`,
        [{ expr: "12*Rational(3,2)/2", expect: "9" }]),
      vd(R`Để đo khoảng cách $AB$ giữa hai điểm hai bên một cái ao, ta chọn điểm $O$ rồi lấy $M$ trên $OA$ và $N$ trên $OB$ sao cho $OM=10$ m, $OA=40$ m, $ON=15$ m, $OB=60$ m. Đo được $MN=18$ m. Tính $AB$.`,
        [
          buoc(R`Ta có $\frac{OM}{OA}=\frac{10}{40}=\frac{1}{4}$ và $\frac{ON}{OB}=\frac{15}{60}=\frac{1}{4}$, lại có chung góc $O$, nên $\triangle OMN\sim\triangle OAB$ theo trường hợp c.g.c.`, R`Hai cặp cạnh tỉ lệ cùng với góc chung $O$ xen giữa là đủ điều kiện c.g.c.`),
          buoc(R`Tỉ số đồng dạng là $\frac{1}{4}$ nên $AB=4\cdot MN=4\cdot 18=72$ m.`, R`Cạnh $AB$ tương ứng với cạnh $MN$ và lớn gấp $4$ lần.`),
        ],
        R`Khoảng cách $AB$ bằng $72$ m.`,
        [{ expr: "Rational(40,10)*18", expect: "72" }]),
    ],
    [
      luyen(R`Một cột cao $3$ m có bóng dài $2$ m. Cùng lúc đó, một cái cây có bóng dài $10$ m. Tính chiều cao của cây.`, R`Cây cao $15$ m.`, [{ expr: "3*Rational(10,2)", expect: "15" }], R`Tỉ lệ chiều cao với bóng là $\frac{3}{2}$, nên cây cao $10\cdot\frac{3}{2}=15$ m.`),
      luyen(R`Một cọc cao $2$ m có bóng dài $1{,}6$ m. Cùng lúc đó, một tháp có bóng dài $40$ m. Tính chiều cao của tháp.`, R`Tháp cao $50$ m.`, [{ expr: "2*40/Rational(8,5)", expect: "50" }], R`Tỉ lệ $\frac{h}{40}=\frac{2}{1{,}6}$ nên $h=\frac{2\cdot 40}{1{,}6}=50$ m.`),
      luyen(R`Tam giác $ABC$ có $M$ nằm trên $AB$, $N$ nằm trên $AC$ sao cho $\widehat{AMN}=\widehat{ACB}$. Biết $AM=4$, $AB=10$, $AC=8$. Tính $AN$.`, R`Độ dài $AN$ bằng $5$.`, [{ expr: "Rational(4*10,8)", expect: "5" }], R`Hai tam giác $AMN$ và $ACB$ có chung góc $A$ và $\widehat{AMN}=\widehat{ACB}$, nên đồng dạng g.g. Do đó $\frac{AM}{AC}=\frac{AN}{AB}$, tức $AN=\frac{4\cdot 10}{8}=5$.`),
      chon(R`Lan đo thấy cọc cao $1$ m có bóng dài $0{,}8$ m, còn cây có bóng dài $6$ m. Lan tính chiều cao cây là $6\cdot 0{,}8=4{,}8$ m. Lỗi sai nằm ở đâu?`,
        [R`Phải lập $\frac{h}{6}=\frac{1}{0{,}8}$, nên cây cao $7{,}5$ m.`, R`Phải lập $\frac{h}{1}=\frac{0{,}8}{6}$, nên cây cao $\frac{2}{15}$ m.`, R`Không có lỗi, vì chiều cao bằng bóng nhân với bóng.`],
        [{ expr: "6/Rational(4,5)", expect: "Rational(15,2)" }],
        R`Chiều cao của cây so với chiều cao của cọc bằng bóng cây so với bóng cọc. Do đó $h=\frac{6}{0{,}8}=7{,}5$ m, lớn hơn chiều cao cọc vì bóng cây dài hơn.`),
    ],
    ),
]);

/** Chương: dữ liệu và biểu đồ. */
export const lop8DuLieu: GradeChapter = chuong("du-lieu-8", "Dữ liệu và biểu đồ", [
  bai("thu-thap-phan-loai", "Thu thập và phân loại dữ liệu",
    R`Dữ liệu là các thông tin thu thập được. Dữ liệu định tính không phải là số, như màu sắc hay môn học yêu thích; dữ liệu định lượng là số, như chiều cao hay điểm kiểm tra. Muốn rút ra kết luận về cả một nhóm lớn từ một mẫu nhỏ thì mẫu phải đủ lớn và đại diện cho cả nhóm.`,
    [
      vd(R`Bạn Lan ghi bốn loại dữ liệu: (1) màu áo; (2) chiều cao; (3) điểm kiểm tra; (4) môn học yêu thích. Có bao nhiêu loại là dữ liệu định lượng?`,
        [
          buoc(R`Màu áo và môn học yêu thích chỉ tên gọi, không phải số để tính toán, nên là dữ liệu định tính.`, R`Dữ liệu định tính mô tả đặc điểm hay loại, không đo đếm bằng số.`),
          buoc(R`Chiều cao và điểm kiểm tra là các số đo hoặc điểm có thể so sánh và tính trung bình, nên là dữ liệu định lượng. Có $2$ loại.`, R`Dữ liệu định lượng là số, có thể thực hiện các phép tính.`),
        ],
        R`Có $2$ loại dữ liệu định lượng.`,
        [{ expr: "Rational(4,2)", expect: "2" }]),
      vd(R`Khảo sát phương tiện đến trường của $40$ học sinh: đi bộ có $8$ bạn, xe đạp có $14$ bạn, xe buýt có $12$ bạn, còn lại do phụ huynh đưa đón. Tính số bạn được đưa đón và tỉ lệ phần trăm số bạn đi xe đạp.`,
        [
          buoc(R`Số bạn được đưa đón là $40-(8+14+12)=6$.`, R`Tổng số bạn trừ đi số bạn của ba nhóm đã biết.`),
          buoc(R`Tỉ lệ đi xe đạp là $\frac{14}{40}=0{,}35$, tức $35\%$.`, R`Tỉ lệ phần trăm là số bạn của nhóm chia cho tổng số rồi nhân với $100\%$.`),
        ],
        R`Có $6$ bạn được đưa đón và $35\%$ số bạn đi xe đạp.`,
        [{ expr: "40-(8+14+12)", expect: "6" }, { expr: "Rational(14,40)*100", expect: "35" }]),
    ],
    [
      luyen(R`Khảo sát $30$ học sinh về thú cưng: có $12$ bạn nuôi chó, $10$ bạn nuôi mèo, còn lại nuôi loài khác. Có bao nhiêu bạn nuôi loài khác?`, R`Có $8$ bạn nuôi loài khác.`, [{ expr: "30-12-10", expect: "8" }], R`Số bạn nuôi loài khác là tổng số trừ hai nhóm đã biết: $30-12-10=8$.`),
      luyen(R`Số lần mượn sách từ Thứ Hai đến Thứ Sáu lần lượt là $12;\ 9;\ 15;\ 8;\ 16$. Tính tổng số lần mượn trong tuần.`, R`Tổng số lần mượn là $60$.`, [{ expr: "12+9+15+8+16", expect: "60" }], R`Cộng năm số liệu: $12+9+15+8+16=60$.`),
      luyen(R`Khối $8$ có $250$ học sinh. Chọn ngẫu nhiên $50$ học sinh thì có $18$ bạn thích bóng đá. Ước tính số học sinh thích bóng đá của cả khối.`, R`Khoảng $90$ học sinh thích bóng đá.`, [{ expr: "250*Rational(18,50)", expect: "90" }], R`Tỉ lệ trong mẫu là $\frac{18}{50}$, nên ước tính cả khối có $250\cdot\frac{18}{50}=90$ học sinh.`),
      chon(R`Trường có $500$ học sinh. Để biết món ăn nào được yêu thích nhất ở căng tin, Hòa chỉ hỏi $10$ bạn trong câu lạc bộ nấu ăn. Cách làm này có lỗi gì?`,
        [R`Mẫu chưa đại diện, vì chỉ gồm một nhóm bạn có cùng sở thích và quá ít.`, R`Mẫu quá lớn nên không tính được.`, R`Không có lỗi, vì hỏi bao nhiêu bạn cũng đủ.`],
        [{ expr: "Rational(10,500)*100", expect: "2" }],
        R`Mẫu $10$ bạn chỉ chiếm $2\%$ số học sinh và đều thích nấu ăn, nên kết quả có thể lệch so với cả trường.`),
    ],
    { dataNote: "Số liệu giả định." }),
  bai("bieu-do-cot-kep", "Biểu đồ cột kép",
    R`Biểu đồ cột kép dùng hai cột cạnh nhau, mỗi cột một màu, để so sánh hai nhóm dữ liệu theo cùng một tiêu chí. Mỗi cặp cột ứng với một mục, chiều cao cột cho biết giá trị. Cần đọc chú giải, tên trục và đơn vị trước khi tính tổng, chênh lệch hay tỉ lệ.`,
    [
      vd(R`Biểu đồ cột kép cho số quyển sách mượn trong bốn tháng của lớp $8A$ là $20;\ 25;\ 30;\ 35$ và của lớp $8B$ là $15;\ 32;\ 24;\ 41$. Lớp nào mượn nhiều hơn và nhiều hơn bao nhiêu quyển?`,
        [
          buoc(R`Tổng của lớp $8A$ là $20+25+30+35=110$ quyển.`, R`Đọc chiều cao từng cột màu của lớp $8A$ rồi cộng lại.`),
          buoc(R`Tổng của lớp $8B$ là $15+32+24+41=112$ quyển, nhiều hơn lớp $8A$ là $112-110=2$ quyển.`, R`Làm tương tự với cột của lớp $8B$ rồi so sánh hai tổng.`),
        ],
        R`Lớp $8B$ mượn nhiều hơn lớp $8A$ là $2$ quyển.`,
        [{ expr: "20+25+30+35", expect: "110" }, { expr: "15+32+24+41", expect: "112" }]),
      vd(R`Với số liệu trên, tháng nào hai lớp chênh lệch nhiều nhất và chênh bao nhiêu quyển?`,
        [
          buoc(R`Chênh lệch bốn tháng lần lượt là $|20-15|=5$, $|25-32|=7$, $|30-24|=6$ và $|35-41|=6$.`, R`Chênh lệch giữa hai cột của cùng một tháng là hiệu của hai giá trị, lấy giá trị lớn trừ giá trị nhỏ.`),
          buoc(R`Số lớn nhất là $7$, ứng với tháng thứ hai, khi lớp $8B$ mượn nhiều hơn lớp $8A$.`, R`So sánh bốn chênh lệch để tìm số lớn nhất.`),
        ],
        R`Tháng thứ hai chênh nhiều nhất, là $7$ quyển.`,
        [{ expr: "Max(abs(20-15),abs(25-32),abs(30-24),abs(35-41))", expect: "7" }]),
    ],
    [
      luyen(R`Biểu đồ cột kép cho số học sinh nam và nữ tham gia câu lạc bộ: lớp $8A$ có nam $12$, nữ $18$; lớp $8B$ có nam $15$, nữ $15$; lớp $8C$ có nam $18$, nữ $12$. Tính tổng số học sinh nữ của ba lớp.`, R`Tổng số học sinh nữ là $45$.`, [{ expr: "18+15+12", expect: "45" }], R`Cộng ba cột nữ: $18+15+12=45$.`),
      luyen(R`Với số liệu trên, lớp $8C$ có số học sinh nam nhiều hơn số học sinh nữ bao nhiêu bạn?`, R`Nhiều hơn $6$ bạn.`, [{ expr: "18-12", expect: "6" }], R`Cột nam của lớp $8C$ cao $18$ và cột nữ cao $12$, hiệu là $18-12=6$.`),
      luyen(R`Với số liệu trên, tính tỉ lệ phần trăm học sinh nữ của lớp $8A$.`, R`Tỉ lệ học sinh nữ là $60\%$.`, [{ expr: "Rational(18,30)*100", expect: "60" }], R`Lớp $8A$ có $12+18=30$ bạn, trong đó $18$ bạn nữ, nên tỉ lệ là $\frac{18}{30}=60\%$.`),
      chon(R`Với số liệu trên, Lan so sánh số học sinh lớp $8A$ và lớp $8C$ chỉ bằng cột nữ và kết luận lớp $8A$ đông hơn vì $18>12$. Lỗi sai nằm ở đâu?`,
        [R`Phải cộng cả cột nam và cột nữ của mỗi lớp: $12+18=18+12=30$, nên hai lớp có số học sinh bằng nhau.`, R`Phải so sánh cột nam: $12<18$ nên lớp $8C$ đông hơn.`, R`Không có lỗi, vì cột nữ cao hơn thì lớp đông hơn.`],
        [{ expr: "(12+18)-(18+12)", expect: "0" }],
        R`Mỗi lớp có hai cột, nên số học sinh của lớp là tổng hai cột. Cả hai lớp đều có $30$ bạn, chỉ khác cơ cấu nam và nữ.`),
    ],
    { dataNote: "Số liệu giả định." }),
  bai("bieu-do-doan-thang", "Biểu đồ đoạn thẳng",
    R`Biểu đồ đoạn thẳng biểu diễn sự thay đổi của một đại lượng theo thời gian: các điểm ứng với từng mốc được nối bằng các đoạn thẳng. Đoạn đi lên cho thấy đại lượng tăng, đi xuống cho thấy giảm, nằm ngang cho thấy không đổi. Hiệu hai giá trị liên tiếp là mức tăng hay giảm, và so với giá trị trước đó thì cho tỉ lệ phần trăm thay đổi.`,
    [
      vd(R`Doanh thu của một cửa hàng (triệu đồng) trong năm tháng liên tiếp là $40;\ 55;\ 50;\ 50;\ 70$. Tháng nào tăng nhiều nhất so với tháng trước và tăng bao nhiêu?`,
        [
          buoc(R`Hiệu hai tháng liên tiếp là $55-40=15$, $50-55=-5$, $50-50=0$ và $70-50=20$.`, R`Mức thay đổi mỗi tháng là giá trị tháng sau trừ giá trị tháng trước, số âm nghĩa là giảm.`),
          buoc(R`Số lớn nhất là $20$, ứng với tháng thứ năm.`, R`Tháng tăng nhiều nhất là tháng có hiệu dương lớn nhất.`),
        ],
        R`Tháng thứ năm tăng nhiều nhất, tăng $20$ triệu đồng.`,
        [{ expr: "Max(55-40,50-55,50-50,70-50)", expect: "20" }]),
      vd(R`Với số liệu trên, doanh thu tháng thứ năm tăng bao nhiêu phần trăm so với tháng thứ nhất?`,
        [
          buoc(R`Doanh thu tăng thêm $70-40=30$ triệu đồng so với tháng thứ nhất.`, R`Mức tăng là hiệu giữa giá trị cuối và giá trị đầu.`),
          buoc(R`Tỉ lệ tăng là $\frac{30}{40}=0{,}75$, tức $75\%$.`, R`Tỉ lệ phần trăm thay đổi luôn chia cho giá trị ban đầu, ở đây là tháng thứ nhất.`),
        ],
        R`Doanh thu tăng $75\%$.`,
        [{ expr: "Rational(70-40,40)*100", expect: "75" }]),
    ],
    [
      luyen(R`Nhiệt độ lúc $6$ giờ, $9$ giờ, $12$ giờ, $15$ giờ lần lượt là $22^\circ$C, $26^\circ$C, $31^\circ$C, $29^\circ$C. Nhiệt độ tăng bao nhiêu độ từ $6$ giờ đến $12$ giờ?`, R`Nhiệt độ tăng $9^\circ$C.`, [{ expr: "31-22", expect: "9" }], R`Nhiệt độ lúc $12$ giờ trừ nhiệt độ lúc $6$ giờ: $31-22=9$.`),
      luyen(R`Cân nặng của một bé khi $1$, $2$, $3$ tháng tuổi lần lượt là $4{,}2$ kg, $5{,}1$ kg và $6{,}0$ kg. Từ tháng thứ nhất đến tháng thứ ba, bé tăng bao nhiêu kilôgam?`, R`Bé tăng $1{,}8$ kg.`, [{ expr: "Rational(60,10)-Rational(42,10)", expect: "Rational(9,5)" }], R`Hiệu hai cân nặng là $6{,}0-4{,}2=1{,}8$ kg.`),
      luyen(R`Số khách của một quán từ Thứ Hai đến Thứ Tư lần lượt là $80$, $100$ và $60$. Từ Thứ Ba sang Thứ Tư, số khách giảm bao nhiêu phần trăm?`, R`Số khách giảm $40\%$.`, [{ expr: "Rational(100-60,100)*100", expect: "40" }], R`Số khách giảm $100-60=40$, so với giá trị trước là $100$ nên giảm $\frac{40}{100}=40\%$.`),
      dungSai(R`Biểu đồ đoạn thẳng cho số bạn đến thư viện từ Thứ Hai đến Thứ Năm là $20;\ 30;\ 30;\ 24$. Xét các khẳng định:`,
        [R`Từ Thứ Hai đến Thứ Ba, số bạn tăng $10$ bạn.`, R`Từ Thứ Ba đến Thứ Tư, đoạn thẳng đi lên.`, R`Từ Thứ Tư đến Thứ Năm, số bạn giảm $20\%$.`, R`Số bạn đến thư viện nhiều nhất là $24$.`],
        [true, false, true, false],
        [{ expr: "30-20", expect: "10" }, { expr: "Rational(30-24,30)*100", expect: "20" }],
        R`Từ Thứ Ba đến Thứ Tư số bạn không đổi nên đoạn thẳng nằm ngang, ý b sai. Giá trị lớn nhất là $30$ chứ không phải $24$, ý d sai.`),
    ],
    { dataNote: "Số liệu giả định." }),
  bai("bieu-do-hinh-quat", "Biểu đồ hình quạt tròn",
    R`Biểu đồ hình quạt tròn cho thấy tỉ lệ phần trăm của từng phần trong một tổng, cả hình tròn là $100\%$. Góc ở tâm của mỗi hình quạt tỉ lệ với phần trăm của nó: cả vòng $360^\circ$ ứng với $100\%$, nên $1\%$ ứng với $3{,}6^\circ$. Biểu đồ này cho biết tỉ lệ, không cho biết sự thay đổi theo thời gian.`,
    [
      vd(R`Khảo sát $200$ học sinh về môn thể thao yêu thích, được kết quả: bóng đá $40\%$, cầu lông $30\%$, bơi $20\%$, môn khác $10\%$. Có bao nhiêu bạn chọn bơi và góc ở tâm hình quạt của môn bơi là bao nhiêu độ?`,
        [
          buoc(R`Số bạn chọn bơi là $20\%$ của $200$, tức $\frac{20}{100}\cdot 200=40$ bạn.`, R`Số lượng của một phần bằng phần trăm của phần đó nhân với tổng số.`),
          buoc(R`Góc ở tâm là $20\%$ của $360^\circ$, tức $\frac{20}{100}\cdot 360^\circ=72^\circ$.`, R`Góc ở tâm của hình quạt bằng phần trăm của phần đó nhân với $360^\circ$.`),
        ],
        R`Có $40$ bạn chọn bơi và góc ở tâm là $72^\circ$.`,
        [{ expr: "Rational(20,100)*200", expect: "40" }, { expr: "Rational(20,100)*360", expect: "72" }]),
      vd(R`Trên biểu đồ hình quạt của $120$ học sinh, hình quạt "đi xe buýt" có góc ở tâm $90^\circ$. Tính tỉ lệ phần trăm và số học sinh đi xe buýt.`,
        [
          buoc(R`Tỉ lệ là $\frac{90}{360}=\frac{1}{4}$, tức $25\%$.`, R`Phần trăm của hình quạt bằng góc ở tâm chia cho $360^\circ$.`),
          buoc(R`Số học sinh đi xe buýt là $\frac{1}{4}\cdot 120=30$ bạn.`, R`Lấy tỉ lệ nhân với tổng số học sinh.`),
        ],
        R`Có $25\%$ tức $30$ học sinh đi xe buýt.`,
        [{ expr: "Rational(90,360)*100", expect: "25" }, { expr: "Rational(90,360)*120", expect: "30" }]),
    ],
    [
      luyen(R`Một hình quạt chiếm $50\%$ của biểu đồ hình quạt. Tính góc ở tâm của hình quạt đó.`, R`Góc ở tâm bằng $180^\circ$.`, [{ expr: "Rational(50,100)*360", expect: "180" }], R`Góc ở tâm là $50\%$ của $360^\circ$, tức là $180^\circ$.`),
      luyen(R`Một hình quạt có góc ở tâm $54^\circ$. Hình quạt đó chiếm bao nhiêu phần trăm?`, R`Hình quạt chiếm $15\%$.`, [{ expr: "Rational(54,360)*100", expect: "15" }], R`Tỉ lệ là $\frac{54}{360}=0{,}15$, tức $15\%$.`),
      luyen(R`Lớp có $40$ học sinh. Hình quạt "đi bộ" có góc ở tâm $81^\circ$. Có bao nhiêu học sinh đi bộ?`, R`Có $9$ học sinh đi bộ.`, [{ expr: "Rational(81,360)*40", expect: "9" }], R`Tỉ lệ là $\frac{81}{360}=\frac{9}{40}$ nên số học sinh đi bộ là $\frac{9}{40}\cdot 40=9$.`),
      chon(R`Hà vẽ biểu đồ hình quạt có ba phần $45\%$, $35\%$ và $30\%$ của cùng một tổng. Lỗi sai nằm ở đâu?`,
        [R`Tổng các phần là $110\%$, vượt quá $100\%$ của cả hình tròn.`, R`Mỗi phần phải bằng nhau, tức là mỗi phần là $33{,}3\%$.`, R`Không có lỗi, vì mỗi phần đều nhỏ hơn $50\%$.`],
        [{ expr: "45+35+30", expect: "110" }],
        R`Các phần của một hình tròn cộng lại phải bằng $100\%$. Ở đây $45+35+30=110$ nên số liệu hoặc cách tính bị sai.`),
    ],
    { dataNote: "Số liệu giả định." }),
  bai("chon-bieu-do", "Chọn biểu đồ phù hợp",
    R`Mỗi loại biểu đồ hợp với một mục đích. Biểu đồ cột so sánh các giá trị riêng lẻ, biểu đồ cột kép so sánh hai nhóm theo cùng tiêu chí, biểu đồ đoạn thẳng cho thấy sự thay đổi theo thời gian, biểu đồ hình quạt cho thấy tỉ lệ các phần trong một tổng. Trước khi vẽ, cần xác định điều muốn thể hiện.`,
    [
      vd(R`Nam muốn trình bày: (a) số học sinh nam và nữ của ba lớp; (b) nhiệt độ từng giờ trong một ngày; (c) tỉ lệ các khoản chi $50\%$, $30\%$ và $20\%$ trong tháng. Hãy chọn loại biểu đồ cho từng việc.`,
        [
          buoc(R`Việc (a) so sánh hai nhóm nam và nữ theo từng lớp nên dùng biểu đồ cột kép. Việc (b) là sự thay đổi theo thời gian nên dùng biểu đồ đoạn thẳng.`, R`Cột kép đặt hai cột cạnh nhau để so sánh, đoạn thẳng cho thấy xu hướng tăng giảm.`),
          buoc(R`Việc (c) có ba phần cộng lại $50+30+20=100$ nên là các phần của một tổng, dùng biểu đồ hình quạt.`, R`Biểu đồ hình quạt chỉ phù hợp khi các phần trăm cộng lại đúng bằng $100\%$.`),
        ],
        R`Chọn biểu đồ cột kép, biểu đồ đoạn thẳng và biểu đồ hình quạt.`,
        [{ expr: "50+30+20", expect: "100" }]),
      vd(R`Số xe một cửa hàng bán được trong sáu tháng liên tiếp là $12;\ 15;\ 18;\ 14;\ 20;\ 25$. Nên dùng biểu đồ nào, và tháng nào tăng nhiều nhất so với tháng trước?`,
        [
          buoc(R`Số liệu thay đổi theo thời gian nên chọn biểu đồ đoạn thẳng.`, R`Các đoạn nối cho thấy rõ tháng nào tăng, tháng nào giảm.`),
          buoc(R`Các mức thay đổi là $3$, $3$, $-4$, $6$ và $5$, số lớn nhất là $6$ ở tháng thứ năm.`, R`Mức thay đổi mỗi tháng là hiệu của hai tháng liên tiếp, nên chọn hiệu dương lớn nhất.`),
        ],
        R`Dùng biểu đồ đoạn thẳng. Tháng thứ năm tăng nhiều nhất, tăng $6$ chiếc.`,
        [{ expr: "Max(15-12,18-15,14-18,20-14,25-20)", expect: "6" }]),
    ],
    [
      chon(R`Nhiệt độ trung bình ba tháng liên tiếp là $24^\circ$C, $26^\circ$C và $30^\circ$C. Muốn thấy nhiệt độ thay đổi thế nào, nên dùng biểu đồ nào?`,
        [R`Biểu đồ đoạn thẳng.`, R`Biểu đồ hình quạt.`, R`Biểu đồ cột kép.`],
        [{ expr: "26-24", expect: "2" }, { expr: "30-26", expect: "4" }],
        R`Số liệu thay đổi theo thời gian nên dùng biểu đồ đoạn thẳng, và các đoạn cho thấy nhiệt độ tăng $2$ rồi tăng $4$ độ.`),
      luyen(R`Một biểu đồ hình quạt có hai phần $35\%$ và $25\%$, phần còn lại là phần thứ ba. Phần thứ ba chiếm bao nhiêu phần trăm?`, R`Phần thứ ba chiếm $40\%$.`, [{ expr: "100-35-25", expect: "40" }], R`Cả hình tròn là $100\%$ nên phần còn lại là $100-35-25=40$.`),
      luyen(R`Một biểu đồ hình quạt có ba phần, hai phần có góc ở tâm $150^\circ$ và $120^\circ$. Phần thứ ba chiếm bao nhiêu phần trăm?`, R`Phần thứ ba chiếm $25\%$.`, [{ expr: "Rational(360-150-120,360)*100", expect: "25" }], R`Góc phần thứ ba là $360^\circ-150^\circ-120^\circ=90^\circ$, tức $\frac{90}{360}=25\%$.`),
      dungSai(R`Xét việc chọn biểu đồ:`,
        [R`Nên dùng biểu đồ hình quạt để thể hiện doanh thu của một cửa hàng trong $12$ tháng.`, R`Nên dùng biểu đồ cột kép để so sánh số học sinh nam và nữ của ba lớp.`, R`Nên dùng biểu đồ đoạn thẳng để thể hiện chiều cao của một cây qua các năm.`, R`Nên dùng biểu đồ đoạn thẳng để thể hiện tỉ lệ phần trăm của các phần trong một tổng.`],
        [false, true, true, false],
        [{ expr: "25+35+40", expect: "100" }],
        R`Doanh thu qua $12$ tháng thay đổi theo thời gian nên cần biểu đồ đoạn thẳng, ý a sai. Tỉ lệ các phần trong một tổng thì dùng biểu đồ hình quạt, ý d sai.`),
    ],
    { dataNote: "Số liệu giả định." }),
]);
