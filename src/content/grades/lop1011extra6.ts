/** Lớp 10, phần chi tiết thứ sáu: lượng từ và mệnh đề kéo theo, định lí côsin, quy tắc vectơ và số gần đúng. */
import type { GradeLesson } from "./types.ts";
import { bai, buoc, luyen, vd } from "./types.ts";

const R = String.raw;

export const menhDeLuongTu: GradeLesson = bai("menh-de-luong-tu", "Mệnh đề chứa biến, lượng từ và mệnh đề kéo theo",
  R`Mệnh đề chứa biến $P(x)$ trở thành mệnh đề khi thay $x$ bằng một giá trị cụ thể. Ký hiệu $\forall x\in X:\ P(x)$ đọc là "với mọi $x$ thuộc $X$ ta có $P(x)$", và $\exists x\in X:\ P(x)$ đọc là "tồn tại $x$ thuộc $X$ sao cho $P(x)$". Phủ định của "với mọi" là "tồn tại" kèm phủ định mệnh đề, và ngược lại. Mệnh đề kéo theo $P\Rightarrow Q$ chỉ sai khi $P$ đúng và $Q$ sai; mệnh đề tương đương $P\Leftrightarrow Q$ đúng khi $P$ và $Q$ cùng đúng hoặc cùng sai.`,
  [
    vd(R`Xét mệnh đề $P:\ \forall x\in\mathbb R:\ x^2>x$. Mệnh đề này đúng hay sai và phủ định của nó là gì?`,
      [
        buoc(R`Với $x=1$ ta có $1^2-1=0$, nên $x^2>x$ không xảy ra.`, R`Chỉ cần một phản ví dụ là đủ để bác bỏ mệnh đề có lượng từ "với mọi".`),
        buoc(R`Vậy $P$ sai, và phủ định của $P$ là $\exists x\in\mathbb R:\ x^2\le x$, một mệnh đề đúng.`, R`Phủ định của "với mọi" là "tồn tại", và phủ định của $x^2>x$ là $x^2\le x$.`),
      ],
      R`Mệnh đề $P$ sai, phủ định của nó đúng.`,
      [{ expr: "1**2-1", expect: "0" }]),
    vd(R`Xét mệnh đề "Nếu $x>2$ thì $x^2>4$" và mệnh đề đảo của nó. Mỗi mệnh đề đúng hay sai?`,
      [
        buoc(R`Nếu $x>2$ thì $x^2>4$ luôn đúng vì bình phương một số lớn hơn $2$ thì lớn hơn $4$.`, R`Hàm bình phương tăng trên các số dương nên giữ nguyên chiều bất đẳng thức.`),
        buoc(R`Mệnh đề đảo "nếu $x^2>4$ thì $x>2$" sai với $x=-3$, vì $(-3)^2-4=5>0$ nhưng $-3<2$.`, R`Một phản ví dụ chỉ ra mệnh đề kéo theo sai.`),
      ],
      R`Mệnh đề thuận đúng còn mệnh đề đảo sai.`,
      [{ expr: "(-3)**2-4", expect: "5" }]),
  ],
  [
    { ...luyen(R`Phủ định của mệnh đề $\forall x\in\mathbb R:\ x^2-2x+1\ge0$ là mệnh đề nào?`, R`Phủ định là $\exists x\in\mathbb R:\ x^2-2x+1<0$.`, [{ expr: "(1-1)**2", expect: "0" }], R`Phủ định của "với mọi" là "tồn tại", và phủ định của $\ge0$ là $<0$.`), ask: { kind: "choice", options: [R`$\exists x\in\mathbb R:\ x^2-2x+1<0$`, R`$\forall x\in\mathbb R:\ x^2-2x+1<0$`, R`$\exists x\in\mathbb R:\ x^2-2x+1\ge0$`], correct: 0 } },
    luyen(R`Tìm số tự nhiên $x$ thỏa $x^2=16$ để chứng tỏ mệnh đề $\exists x\in\mathbb N:\ x^2=16$ là đúng.`, R`Số tự nhiên đó là $4$.`, [{ expr: "Max(*solve(x**2-16, x))", expect: "4" }], R`Phương trình $x^2=16$ có hai nghiệm $\pm4$, và chỉ $4$ là số tự nhiên.`),
    { ...luyen(R`Xét các mệnh đề trên $\mathbb R$. Xét tính đúng sai của từng ý.`, R`Ý a sai, ý b đúng, ý c sai, ý d đúng.`, [{ expr: "(-1)**2-1", expect: "0" }], R`Mệnh đề $\forall x:\ x^2\ge0$ đúng và phủ định của nó là $\exists x:\ x^2<0$ nhưng phủ định đó sai, còn "nếu $x^2=1$ thì $x=1$" sai với $x=-1$.`), ask: { kind: "truefalse", statements: [R`Mệnh đề $\exists x\in\mathbb R:\ x^2<0$ là đúng.`, R`Mệnh đề $\forall x\in\mathbb R:\ x^2\ge0$ là đúng.`, R`Mệnh đề "nếu $x^2=1$ thì $x=1$" là đúng.`, R`Phủ định của mệnh đề ở ý b là $\exists x\in\mathbb R:\ x^2<0$.`], truth: [false, true, false, true] } },
    luyen(R`Tìm số tự nhiên nhỏ nhất $n$ thỏa $n^2>50$ để chứng tỏ mệnh đề $\exists n\in\mathbb N:\ n^2>50$ là đúng.`, R`Số tự nhiên nhỏ nhất là $8$.`, [{ expr: "ceiling(sqrt(51))", expect: "8" }], R`Vì $7^2=49$ chưa lớn hơn $50$ còn $8^2=64>50$, nên số nhỏ nhất là $8$.`),
  ],
);

export const dinhLiCosin: GradeLesson = bai("dinh-li-cosin", "Định lí côsin: tính cạnh, tính góc và độ dài trung tuyến",
  R`Trong tam giác $ABC$ với $a=BC$, $b=CA$, $c=AB$, định lí côsin cho $a^2=b^2+c^2-2bc\cos A$, và suy ra $\cos A=\frac{b^2+c^2-a^2}{2bc}$. Khi $A=90^\circ$ định lí trở thành định lí Pi-ta-go. Độ dài trung tuyến $m_a$ thỏa $m_a^2=\frac{2b^2+2c^2-a^2}{4}$.`,
  [
    vd(R`Tam giác $ABC$ có $b=5$, $c=8$ và $A=60^\circ$. Tính cạnh $a$.`,
      [
        buoc(R`Theo định lí côsin, $a^2=25+64-2\cdot5\cdot8\cdot\cos60^\circ=89-40=49$.`, R`Thay hai cạnh kề và góc xen giữa vào công thức.`),
        buoc(R`Do đó $a=7$.`, R`Cạnh là căn bậc hai không âm của $a^2$.`),
      ],
      R`Cạnh $a$ bằng $7$.`,
      [{ expr: "25+64-2*5*8*cos(pi/3)", expect: "49" }]),
    vd(R`Tam giác $ABC$ có $a=6$, $b=5$, $c=7$. Tính độ dài trung tuyến $m_a$.`,
      [
        buoc(R`Áp dụng $m_a^2=\frac{2b^2+2c^2-a^2}{4}$, ta có $m_a^2=\frac{50+98-36}{4}=28$.`, R`Thay ba cạnh vào công thức trung tuyến.`),
        buoc(R`Do đó $m_a=\sqrt{28}=2\sqrt7$.`, R`Rút gọn căn bậc hai của $28$ bằng $4\cdot7$.`),
      ],
      R`Trung tuyến $m_a$ dài $2\sqrt7$.`,
      [{ expr: "(2*25+2*49-36)/4", expect: "28" }]),
  ],
  [
    luyen(R`Tam giác có $b=3$, $c=4$ và $A=90^\circ$. Tính cạnh $a$.`, R`Cạnh $a$ bằng $5$.`, [{ expr: "sqrt(9+16-2*3*4*cos(pi/2))", expect: "5" }], R`Vì $\cos90^\circ=0$ nên $a^2=9+16=25$ và $a=5$.`),
    luyen(R`Tam giác có $a=7$, $b=5$, $c=8$. Tính $\cos A$.`, R`Côsin của góc $A$ bằng $\frac12$.`, [{ expr: "(25+64-49)/(2*5*8)", expect: "1/2" }], R`Ta có $\cos A=\frac{25+64-49}{2\cdot5\cdot8}=\frac{40}{80}=\frac12$.`),
    luyen(R`Tam giác cân có $b=c=2$ và $A=120^\circ$. Tính cạnh $a$.`, R`Cạnh $a$ bằng $2\sqrt3$.`, [{ expr: "sqrt(4+4-2*2*2*cos(2*pi/3))", expect: "2*sqrt(3)" }], R`Vì $\cos120^\circ=-\frac12$ nên $a^2=4+4+4=12$ và $a=2\sqrt3$.`),
    luyen(R`Tam giác có ba cạnh $13$, $14$, $15$. Tính côsin của góc đối diện cạnh $15$.`, R`Côsin bằng $\frac{5}{13}$.`, [{ expr: "(169+196-225)/(2*13*14)", expect: "5/13" }], R`Ta có $\cos C=\frac{169+196-225}{2\cdot13\cdot14}=\frac{140}{364}=\frac5{13}$.`),
  ],
  { topicId: "triangle" });

export const quyTacVectoMp: GradeLesson = bai("quy-tac-vecto-mp", "Quy tắc ba điểm, quy tắc hình bình hành và các hệ thức trung điểm, trọng tâm",
  R`Quy tắc ba điểm: $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$. Quy tắc hình bình hành: nếu $ABCD$ là hình bình hành thì $\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}$. Quy tắc hiệu: $\overrightarrow{AB}-\overrightarrow{AC}=\overrightarrow{CB}$. Nếu $I$ là trung điểm của $AB$ thì $\overrightarrow{MA}+\overrightarrow{MB}=2\overrightarrow{MI}$ với mọi điểm $M$. Nếu $G$ là trọng tâm tam giác $ABC$ thì $\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec{0}$.`,
  [
    vd(R`Cho hình bình hành $ABCD$. Rút gọn $\overrightarrow{AB}+\overrightarrow{AD}+\overrightarrow{CB}$.`,
      [
        buoc(R`Theo quy tắc hình bình hành, $\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}$.`, R`Hai cạnh kề xuất phát từ $A$ cho đường chéo $AC$.`),
        buoc(R`Do đó tổng là $\overrightarrow{AC}+\overrightarrow{CB}=\overrightarrow{AB}$ theo quy tắc ba điểm.`, R`Hai vectơ nối tiếp nhau cho vectơ từ điểm đầu đến điểm cuối.`),
      ],
      R`Tổng bằng $\overrightarrow{AB}$.`,
      [{ expr: "(Matrix([2,0])+Matrix([0,1])+Matrix([0,-1]))[0]", expect: "2" }]),
    vd(R`Cho tam giác $ABC$ có trọng tâm $G$ và $M$ là trung điểm $BC$. Chứng minh $\overrightarrow{AB}+\overrightarrow{AC}=3\overrightarrow{AG}$.`,
      [
        buoc(R`Vì $M$ là trung điểm $BC$ nên $\overrightarrow{AB}+\overrightarrow{AC}=2\overrightarrow{AM}$.`, R`Dùng hệ thức trung điểm với điểm $A$ làm điểm bất kỳ.`),
        buoc(R`Vì $G$ là trọng tâm nên $\overrightarrow{AG}=\frac23\overrightarrow{AM}$, tức $\overrightarrow{AM}=\frac32\overrightarrow{AG}$, do đó $2\overrightarrow{AM}=3\overrightarrow{AG}$.`, R`Trọng tâm chia trung tuyến theo tỉ lệ hai phần ba tính từ đỉnh.`),
      ],
      R`Đẳng thức $\overrightarrow{AB}+\overrightarrow{AC}=3\overrightarrow{AG}$ được chứng minh.`,
      [{ expr: "2*Rational(3,2)", expect: "3" }]),
  ],
  [
    luyen(R`Hình bình hành $ABCD$ có $A(0;\ 0)$, $B(3;\ 0)$, $C(4;\ 2)$. Tìm hoành độ của đỉnh $D$.`, R`Hoành độ của $D$ bằng $1$.`, [{ expr: "(Matrix([4,2])-Matrix([3,0]))[0]", expect: "1" }], R`Từ $\overrightarrow{AD}=\overrightarrow{AC}-\overrightarrow{AB}=(1;\ 2)$ suy ra $D(1;\ 2)$.`),
    luyen(R`Cho $I$ là trung điểm của $AB$ và $M$ là điểm bất kỳ, $\overrightarrow{MA}+\overrightarrow{MB}=k\overrightarrow{MI}$. Tìm $k$.`, R`Giá trị cần tìm là $k=2$.`, [{ expr: "solve(x*Rational(1,2)-1, x)[0]", expect: "2" }], R`Vì $I$ là trung điểm nên $\overrightarrow{MI}=\frac12\left(\overrightarrow{MA}+\overrightarrow{MB}\right)$, suy ra $k=2$.`),
    { ...luyen(R`Với ba điểm $A$, $B$, $C$ bất kỳ, hiệu $\overrightarrow{AB}-\overrightarrow{AC}$ bằng vectơ nào?`, R`Hiệu bằng $\overrightarrow{CB}$.`, [{ expr: "(Matrix([2,0])-Matrix([0,3]))[1]", expect: "-3" }], R`Theo quy tắc hiệu, $\overrightarrow{AB}-\overrightarrow{AC}=\overrightarrow{CB}$.`), ask: { kind: "choice", options: [R`$\overrightarrow{CB}$`, R`$\overrightarrow{BC}$`, R`$\overrightarrow{BA}$`], correct: 0 } },
    luyen(R`Cho hình bình hành $ABCD$ và $\overrightarrow{AB}+\overrightarrow{AC}+\overrightarrow{AD}=k\overrightarrow{AC}$. Tìm $k$.`, R`Giá trị cần tìm là $k=2$.`, [{ expr: "2*1", expect: "2" }], R`Theo quy tắc hình bình hành $\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}$ nên tổng bằng $2\overrightarrow{AC}$.`),
  ],
  { topicId: "vector" });

export const soGanDungQuyTron: GradeLesson = bai("so-gan-dung-quy-tron", "Độ chính xác, sai số tương đối và quy tròn số gần đúng",
  R`Với số gần đúng $a$ của số đúng $\bar a$, sai số tuyệt đối là $\Delta_a=\left|a-\bar a\right|$. Nếu $\Delta_a\le d$ thì $d$ là độ chính xác và ta viết $\bar a=a\pm d$. Sai số tương đối là $\delta_a=\frac{\Delta_a}{\left|a\right|}$, và giá trị lớn nhất của nó là $\frac{d}{\left|a\right|}$. Khi quy tròn đến một hàng, độ chính xác là nửa đơn vị của hàng đó; chữ số ở hàng bị bỏ từ $5$ trở lên thì chữ số liền trước tăng thêm một.`,
  [
    vd(R`Đo chiều dài một thanh được $a=12{,}3$ cm với độ chính xác $d=0{,}05$ cm. Chiều dài thật nằm trong khoảng nào và sai số tương đối lớn nhất là bao nhiêu?`,
      [
        buoc(R`Chiều dài thật nằm trong đoạn từ $12{,}3-0{,}05=12{,}25$ đến $12{,}3+0{,}05=12{,}35$.`, R`Số đúng cách số gần đúng không quá độ chính xác.`),
        buoc(R`Sai số tương đối lớn nhất là $\frac{0{,}05}{12{,}3}=\frac{1}{246}$, khoảng $0{,}4\%$.`, R`Chia độ chính xác cho giá trị tuyệt đối của số gần đúng.`),
      ],
      R`Chiều dài thật từ $12{,}25$ cm đến $12{,}35$ cm và sai số tương đối lớn nhất khoảng $0{,}4\%$.`,
      [{ expr: "Rational(5,100)/Rational(123,10)", expect: "1/246" }]),
    vd(R`Quy tròn số $72\,465$ đến hàng trăm và cho biết độ chính xác.`,
      [
        buoc(R`Chữ số hàng chục là $6$, lớn hơn $5$, nên chữ số hàng trăm tăng từ $4$ lên $5$ và ta được $72\,500$.`, R`Chữ số bị bỏ từ $5$ trở lên thì làm tròn lên.`),
        buoc(R`Độ chính xác là nửa đơn vị hàng trăm, tức $50$.`, R`Sai số khi quy tròn không vượt quá nửa đơn vị của hàng giữ lại.`),
      ],
      R`Số quy tròn là $72\,500$ với độ chính xác $50$.`,
      [{ expr: "round(72465,-2)", expect: "72500" }, { expr: "100/2", expect: "50" }]),
  ],
  [
    luyen(R`Số gần đúng $a=50$ có sai số tuyệt đối không vượt quá $1$. Tìm giá trị lớn nhất của sai số tương đối.`, R`Giá trị lớn nhất là $\frac{1}{50}$.`, [{ expr: "Rational(1,50)", expect: "1/50" }], R`Sai số tương đối lớn nhất bằng $\frac{d}{\left|a\right|}=\frac{1}{50}$.`),
    luyen(R`Quy tròn số $1\,987$ đến hàng trăm.`, R`Số quy tròn là $2000$.`, [{ expr: "round(1987,-2)", expect: "2000" }], R`Chữ số hàng chục là $8$ nên hàng trăm tăng từ $9$ lên $10$, và ta được $2000$.`),
    { ...luyen(R`Khi quy tròn một số đến hàng nghìn thì độ chính xác là bao nhiêu?`, R`Độ chính xác là $500$.`, [{ expr: "1000/2", expect: "500" }], R`Độ chính xác bằng nửa đơn vị hàng nghìn, tức $\frac{1000}{2}=500$.`), ask: { kind: "choice", options: ["$500$", "$1000$", "$100$"], correct: 0 } },
    luyen(R`Quy tròn số $3\,456$ đến hàng chục.`, R`Số quy tròn là $3460$.`, [{ expr: "round(3456,-1)", expect: "3460" }], R`Chữ số hàng đơn vị là $6$ nên hàng chục tăng từ $5$ lên $6$, và ta được $3460$.`),
  ],
);
