/** Lớp 10, phần chi tiết thứ bảy: ứng dụng thực tế của ba đường conic. */
import type { GradeLesson } from "./types.ts";
import { bai, buoc, luyen, vd } from "./types.ts";

const R = String.raw;

export const ungDungConic: GradeLesson = bai("ung-dung-conic", "Ứng dụng của ba đường conic: ăng-ten, phòng thì thầm và quỹ đạo",
  R`Gương hoặc ăng-ten hình parabol hội tụ các tia song song với trục về tiêu điểm, nên máy thu được đặt tại tiêu điểm; khi đặt đỉnh ở gốc và trục dọc theo trục hoành ta có $y^2=2px$ với tiêu điểm $F\left(\frac p2;\ 0\right)$. Căn phòng hình elip có hai tiêu điểm cách nhau $2c$ với $c^2=a^2-b^2$, và quỹ đạo vệ tinh là elip có tâm sai $e=\frac ca$. Bài toán thực tế bắt đầu bằng việc chọn hệ trục rồi đọc điểm đã biết thành tọa độ.`,
  [
    vd(R`Một ăng-ten parabol có miệng rộng $4$ m và sâu $1$ m. Đặt đỉnh ở gốc, trục dọc theo trục hoành. Máy thu phải đặt cách đỉnh bao nhiêu mét?`,
      [
        buoc(R`Điểm ở mép miệng có tọa độ $(1;\ 2)$ vì sâu $1$ m và nửa độ rộng $2$ m.`, R`Đặt đỉnh ở gốc thì độ sâu là hoành độ và nửa độ rộng là tung độ.`),
        buoc(R`Thay vào $y^2=2px$: $4=2p\cdot1$, nên $p=2$ và phương trình là $y^2=4x$.`, R`Điểm ở mép thuộc parabol nên tọa độ thỏa phương trình.`),
        buoc(R`Tiêu điểm là $F(1;\ 0)$, nên máy thu cách đỉnh $\frac p2=1$ m.`, R`Máy thu được đặt tại tiêu điểm của parabol.`),
      ],
      R`Máy thu đặt cách đỉnh $1$ m.`,
      [{ expr: "4/(2*1)", expect: "2" }, { expr: "2/2", expect: "1" }]),
    vd(R`Một căn phòng thì thầm có mặt cắt là elip dài $10$ m và rộng $6$ m. Hai người đứng ở hai tiêu điểm nghe được tiếng thì thầm của nhau. Hai tiêu điểm cách nhau bao nhiêu mét?`,
      [
        buoc(R`Bán trục lớn là $a=5$ và bán trục nhỏ là $b=3$.`, R`Độ dài trục là hai lần bán trục.`),
        buoc(R`Khi đó $c^2=a^2-b^2=25-9=16$, nên $c=4$.`, R`Dùng hệ thức liên hệ giữa ba số của elip.`),
        buoc(R`Hai tiêu điểm cách nhau $2c=8$ m.`, R`Tiêu cự bằng hai lần khoảng cách từ tâm đến tiêu điểm.`),
      ],
      R`Hai người đứng cách nhau $8$ m.`,
      [{ expr: "sqrt(25-9)", expect: "4" }, { expr: "2*sqrt(25-9)", expect: "8" }]),
  ],
  [
    luyen(R`Một ăng-ten parabol có miệng rộng $8$ m và sâu $2$ m. Máy thu cách đỉnh bao nhiêu mét?`, R`Máy thu cách đỉnh $2$ m.`, [{ expr: "16/(2*2)/2", expect: "2" }], R`Điểm mép là $(2;\ 4)$ nên $16=2p\cdot2$ và $p=4$, tiêu điểm cách đỉnh $\frac p2=2$ m.`),
    luyen(R`Quỹ đạo của một vệ tinh là elip có $a=10$ và $c=6$. Tính tâm sai.`, R`Tâm sai bằng $\frac35$.`, [{ expr: "Rational(6,10)", expect: "3/5" }], R`Tâm sai là $e=\frac{c}{a}=\frac{6}{10}=\frac35$.`),
    { ...luyen(R`Một gương parabol có phương trình $y^2=8x$. Xét tính đúng sai của từng ý.`, R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`, [{ expr: "8/2", expect: "4" }], R`Từ $2p=8$ ta được $p=4$ nên tiêu điểm là $(2;\ 0)$ cách đỉnh $2$ m, và điểm $(2;\ 4)$ thỏa $16=8\cdot2$.`), ask: { kind: "truefalse", statements: [R`Tham số $p$ của parabol bằng $8$.`, R`Tiêu điểm của parabol là $(2;\ 0)$.`, R`Điểm $(2;\ 4)$ thuộc parabol.`, R`Máy thu đặt ở tiêu điểm cách đỉnh $4$ m.`], truth: [false, true, true, false] } },
      luyen(R`Hai trạm vô tuyến cách nhau $100$ km. Một tàu có hiệu khoảng cách đến hai trạm luôn bằng $60$ km nên chạy trên một nhánh hypebol nhận hai trạm làm tiêu điểm. Tính độ dài bán trục ảo $b$ của hypebol đó theo km.`, R`Bán trục ảo $b=40$ km.`, [{ expr: "sqrt(50**2-30**2)", expect: "40" }], R`Hiệu khoảng cách bằng $2a=60$ nên $a=30$, và tiêu cự $2c=100$ nên $c=50$. Từ $b^2=c^2-a^2=2500-900=1600$ có $b=40$.`),
  ],
  { topicId: "analytic" });
