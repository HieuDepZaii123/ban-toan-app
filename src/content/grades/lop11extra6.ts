/** Lớp 11, hai bài mới: hình không gian tổng hợp vận dụng cao và bài toán thực tế. */
import type { GradeLesson } from "./types.ts";
import { bai, buoc, luyen, vd } from "./types.ts";

const R = String.raw;

export const vdcHinhKg11: GradeLesson = bai("vdc-hinh-kg-11", "Hình học không gian tổng hợp: thể tích, góc và khoảng cách trong một bài",
  R`Một bài tổng hợp thường cho hình chóp có cạnh bên vuông góc đáy rồi hỏi thể tích, góc giữa hai mặt và khoảng cách từ chân đường cao đến một mặt bên. Ta tính thể tích bằng $V=\frac13Bh$, tìm góc nhị diện trong tam giác vuông tạo bởi đường cao và đường vuông góc với giao tuyến, và tính khoảng cách bằng hệ thức lượng $d=\frac{h\cdot m}{\sqrt{h^2+m^2}}$ trong tam giác vuông có hai cạnh góc vuông $h$ và $m$.`,
  [
    vd(R`Hình chóp $S.ABCD$ có đáy là hình vuông cạnh $2$, $SA\perp(ABCD)$ và $SA=2$. Tính thể tích, tang góc giữa $(SBD)$ và $(ABCD)$ và khoảng cách từ $A$ đến $(SBD)$.`,
      [
        buoc(R`Thể tích là $V=\frac13\cdot4\cdot2=\frac83$.`, R`Diện tích đáy bằng $4$ và chiều cao là $SA=2$.`),
        buoc(R`Gọi $O$ là tâm đáy thì $AO=\sqrt2$, $AO\perp BD$ và $SO\perp BD$, nên góc cần tìm là góc $\widehat{SOA}$ với $\tan\widehat{SOA}=\frac{SA}{AO}=\sqrt2$.`, R`Đường $BD$ vuông góc với $(SAO)$ nên $AO$ và $SO$ cùng vuông góc với giao tuyến $BD$.`),
        buoc(R`Khoảng cách từ $A$ đến $(SBD)$ là chiều cao hạ từ $A$ trong tam giác vuông $SAO$: $d=\frac{2\cdot\sqrt2}{\sqrt{4+2}}=\frac{2\sqrt3}{3}$.`, R`Chân đường vuông góc nằm trên $SO$ vì $(SAO)$ vuông góc với $(SBD)$.`),
      ],
      R`Thể tích $\frac83$, tang góc $\sqrt2$ và khoảng cách $\frac{2\sqrt3}{3}$.`,
      [{ expr: "Rational(1,3)*4*2", expect: "8/3" }, { expr: "2*sqrt(2)/sqrt(4+2)", expect: "2*sqrt(3)/3" }]),
    vd(R`Lăng trụ đứng $ABC.A'B'C'$ có đáy là tam giác đều cạnh $2$. Tính khoảng cách giữa hai đường thẳng $AA'$ và $BC$.`,
      [
        buoc(R`Gọi $M$ là trung điểm $BC$ thì $AM\perp BC$ vì tam giác $ABC$ đều.`, R`Trung tuyến của tam giác đều cũng là đường cao.`),
        buoc(R`Vì $AA'\perp(ABC)$ nên $AA'\perp AM$, và $AM$ là đoạn vuông góc chung của $AA'$ và $BC$ với $AM=\sqrt{4-1}=\sqrt3$.`, R`Đoạn $AM$ vuông góc với cả hai đường nên độ dài của nó là khoảng cách.`),
      ],
      R`Khoảng cách giữa $AA'$ và $BC$ bằng $\sqrt3$.`,
      [{ expr: "sqrt(4-1)", expect: "sqrt(3)" }]),
  ],
  [
    luyen(R`Hình chóp $S.ABCD$ có đáy là hình vuông cạnh $2$, $SA\perp(ABCD)$ và $SA=3$. Tính thể tích.`, R`Thể tích bằng $4$.`, [{ expr: "Rational(1,3)*4*3", expect: "4" }], R`Ta có $V=\frac13\cdot4\cdot3=4$.`),
    luyen(R`Với hình chóp đáy hình vuông cạnh $2$ và $SA=1$, tính tang góc giữa $(SBD)$ và $(ABCD)$.`, R`Tang bằng $\frac{\sqrt2}{2}$.`, [{ expr: "1/sqrt(2)", expect: "sqrt(2)/2" }], R`Ta có $AO=\sqrt2$ nên $\tan=\frac{SA}{AO}=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}$.`),
    { ...luyen(R`Với hình chóp ở ví dụ đầu, xét tính đúng sai của từng ý.`, R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`, [{ expr: "sqrt(4+2)", expect: "sqrt(6)" }], R`Thể tích là $\frac83$, khoảng cách từ $A$ đến $(SBD)$ là $\frac{2\sqrt3}{3}$, tang góc bằng $\sqrt2$ chứ không phải $2$, và $SO=\sqrt{4+2}=\sqrt6$ chứ không phải $\sqrt8$.`), ask: { kind: "truefalse", statements: [R`Tang góc giữa $(SBD)$ và $(ABCD)$ bằng $2$.`, R`Thể tích khối chóp bằng $\frac83$.`, R`Khoảng cách từ $A$ đến $(SBD)$ bằng $\frac{2\sqrt3}{3}$.`, R`Độ dài $SO$ bằng $\sqrt8$.`], truth: [false, true, true, false] } },
    luyen(R`Hình chóp $S.ABCD$ có đáy là hình vuông cạnh $4$, $SA\perp(ABCD)$ và $SA=4$. Tính khoảng cách từ $A$ đến $(SBD)$.`, R`Khoảng cách bằng $\frac{4\sqrt3}{3}$.`, [{ expr: "4*2*sqrt(2)/sqrt(16+8)", expect: "4*sqrt(3)/3" }], R`Với $AO=2\sqrt2$ ta có $d=\frac{SA\cdot AO}{\sqrt{SA^2+AO^2}}=\frac{8\sqrt2}{\sqrt{24}}=\frac{4\sqrt3}{3}$.`),
      { ...luyen(R`Hình chóp $S.ABCD$ có đáy là hình vuông cạnh $2$, $SA\perp(ABCD)$ và $SA=1$. Một bạn tính khoảng cách từ $A$ đến $(SBD)$ bằng $\frac{SA\cdot AO}{SA+AO}=2-\sqrt2$ với $O$ là tâm đáy. Giá trị đúng là bao nhiêu?`, R`Khoảng cách bằng $\frac{\sqrt6}{3}$.`, [{ expr: "Integer(1)*sqrt(2)/sqrt(1**2+(sqrt(2))**2)", expect: "sqrt(6)/3" }], R`Vì $BD\perp(SAO)$ nên khoảng cách là đường cao của tam giác $SAO$ vuông tại $A$ có $AO=\sqrt2$: $\frac{SA\cdot AO}{SO}=\frac{\sqrt2}{\sqrt3}=\frac{\sqrt6}{3}$. Bạn kia đã chia cho $SA+AO$ thay vì cạnh huyền $SO$.`), ask: { kind: "choice", options: [R`$2-\sqrt2$`, R`$\frac{\sqrt6}{3}$`, R`$\frac{\sqrt2}{2}$`], correct: 1 } }
  ],
  { topicId: "triangle" });

export const ungDungKg11: GradeLesson = bai("ung-dung-kg-11", "Bài toán thực tế: mái nhà hình chóp và dây neo cột",
  R`Mái nhà hình chóp tứ giác đều có diện tích bằng bốn lần diện tích một mặt bên, và mặt bên là tam giác cân với đường cao là trung đoạn $d=\sqrt{h^2+\left(\frac a2\right)^2}$ khi đáy cạnh $a$ và chiều cao $h$. Dây neo từ đỉnh cột thẳng đứng đến mặt đất tạo với cột một tam giác vuông, nên chiều dài dây theo Pi-ta-go và góc nghiêng theo tang. Bài toán thực tế bắt đầu bằng việc nhận ra tam giác vuông trong hình.`,
  [
    vd(R`Một mái nhà hình chóp tứ giác đều có cạnh đáy $6$ m và chiều cao $4$ m. Tính diện tích mái.`,
      [
        buoc(R`Khoảng cách từ tâm đáy đến một cạnh đáy là $3$ m, nên trung đoạn là $d=\sqrt{4^2+3^2}=5$ m.`, R`Trung đoạn là cạnh huyền của tam giác vuông có hai cạnh góc vuông là chiều cao và nửa cạnh đáy.`),
        buoc(R`Mỗi mặt bên có diện tích $\frac12\cdot6\cdot5=15$ m$^2$ nên mái có diện tích $4\cdot15=60$ m$^2$.`, R`Mái gồm bốn mặt bên giống nhau.`),
      ],
      R`Diện tích mái bằng $60$ m$^2$.`,
      [{ expr: "sqrt(16+9)", expect: "5" }, { expr: "4*Rational(1,2)*6*5", expect: "60" }]),
    vd(R`Một cột thẳng đứng cao $12$ m được giữ bằng dây neo từ đỉnh đến điểm trên mặt đất cách chân cột $5$ m. Tính độ dài dây và tang góc giữa dây và mặt đất.`,
      [
        buoc(R`Dây là cạnh huyền của tam giác vuông có hai cạnh góc vuông $12$ và $5$, nên dài $\sqrt{144+25}=13$ m.`, R`Cột vuông góc với mặt đất nên tạo tam giác vuông với dây và mặt đất.`),
        buoc(R`Góc giữa dây và mặt đất có tang bằng $\frac{12}{5}$.`, R`Tang là cạnh đối chia cạnh kề với góc ở chân dây.`),
      ],
      R`Dây dài $13$ m và tang góc bằng $\frac{12}{5}$.`,
      [{ expr: "sqrt(144+25)", expect: "13" }]),
  ],
  [
    luyen(R`Mái nhà hình chóp tứ giác đều có cạnh đáy $8$ m và chiều cao $3$ m. Tính trung đoạn của mái.`, R`Trung đoạn bằng $5$ m.`, [{ expr: "sqrt(9+16)", expect: "5" }], R`Nửa cạnh đáy là $4$ nên trung đoạn là $\sqrt{3^2+4^2}=5$ m.`),
    luyen(R`Một cột cao $8$ m được giữ bằng dây neo dài $10$ m. Dây neo chạm đất cách chân cột bao nhiêu mét?`, R`Dây chạm đất cách chân cột $6$ m.`, [{ expr: "sqrt(100-64)", expect: "6" }], R`Theo Pi-ta-go, khoảng cách là $\sqrt{10^2-8^2}=6$ m.`),
    { ...luyen(R`Với mái nhà ở ví dụ thứ nhất, xét tính đúng sai của từng ý.`, R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`, [{ expr: "sqrt(16+9)", expect: "5" }], R`Trung đoạn là $5$ m, diện tích mỗi mặt bên là $15$ m$^2$ nên mái là $60$ m$^2$ chứ không phải $30$ m$^2$, và thể tích khối chóp là $\frac13\cdot36\cdot4=48$ m$^3$.`), ask: { kind: "truefalse", statements: [R`Trung đoạn của mái bằng $5$ m.`, R`Diện tích mái bằng $30$ m$^2$.`, R`Thể tích khối chóp dưới mái bằng $48$ m$^3$.`, R`Mỗi mặt bên là tam giác có đáy $6$ m và đường cao $4$ m.`], truth: [true, false, true, false] } },
    luyen(R`Một cột cao $9$ m được giữ bằng dây neo dài $15$ m. Dây neo chạm đất cách chân cột bao nhiêu mét?`, R`Dây chạm đất cách chân cột $12$ m.`, [{ expr: "sqrt(225-81)", expect: "12" }], R`Theo Pi-ta-go, khoảng cách là $\sqrt{15^2-9^2}=\sqrt{144}=12$ m.`),
      { ...luyen(R`Dây neo dài $10$ m buộc vào cột thẳng đứng và tạo với mặt đất góc $60^\circ$. Một bạn tính độ cao của điểm buộc bằng $10\cos60^\circ=5$ m. Giá trị đúng là bao nhiêu mét?`, R`Độ cao bằng $5\sqrt3$ m.`, [{ expr: "10*sin(pi/3)", expect: "5*sqrt(3)" }], R`Điểm buộc ở đối diện với góc $60^\circ$ trong tam giác vuông có cạnh huyền $10$, nên độ cao là $10\sin60^\circ=5\sqrt3$ m. Giá trị $10\cos60^\circ=5$ là khoảng cách từ chân cột đến chỗ dây chạm đất.`), ask: { kind: "choice", options: [R`$5\sqrt3$`, R`$5$`, R`$10\sqrt3$`], correct: 0 } }
  ],
  { topicId: "triangle" });
