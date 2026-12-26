/** Lớp 12, chi tiết thứ mười sáu: tích phân thực tế (cổng parabol, mảnh vườn) và thống kê ghép nhóm thực tế. */
import type { GradeLesson } from "./types.ts";
import { bai, buoc, luyen, vd } from "./types.ts";

const R = String.raw;

export const ungDungTp12: GradeLesson = bai("ung-dung-tp-12", "Bài toán thực tế: diện tích cổng parabol và mảnh vườn",
  R`Diện tích hình phẳng giới hạn bởi hai đồ thị $y=f(x)$ và $y=g(x)$ trên $[a;\ b]$ với $f\ge g$ là $S=\int_a^b\left(f(x)-g(x)\right)dx$. Với bài toán thực tế, ta chọn hệ trục sao cho hình có phương trình đơn giản, chẳng hạn đặt trục đối xứng của cổng parabol trùng trục tung. Diện tích của một cung parabol bằng hai phần ba diện tích hình chữ nhật bao quanh nó.`,
  [
    vd(R`Một cổng hình parabol cao $4$ m và rộng $6$ m ở chân. Đặt hệ trục sao cho đỉnh ở $(0;\ 4)$ và hai chân ở $(\pm3;\ 0)$. Tính diện tích cổng.`,
      [
        buoc(R`Parabol có dạng $y=4-ax^2$ và đi qua $(3;\ 0)$ nên $4-9a=0$, tức $a=\frac49$.`, R`Điểm ở chân cổng thuộc parabol nên tọa độ thỏa phương trình.`),
        buoc(R`Diện tích là $S=\int_{-3}^{3}\left(4-\frac49x^2\right)dx=2\left(12-\frac49\cdot9\right)=16$ m$^2$.`, R`Đồ thị đối xứng qua trục tung nên tích phân bằng hai lần tích phân trên $[0;\ 3]$.`),
      ],
      R`Diện tích cổng bằng $16$ m$^2$.`,
      [{ expr: "solve(4-9*x, x)[0]", expect: "4/9" }, { expr: "2*(12-Rational(4,9)*9)", expect: "16" }]),
    vd(R`Một mảnh vườn nằm giữa đường thẳng $y=2x$ và parabol $y=x^2$. Tính diện tích mảnh vườn (đơn vị: m$^2$).`,
      [
        buoc(R`Hai đường cắt nhau khi $x^2=2x$, tức $x=0$ hoặc $x=2$.`, R`Giải phương trình hoành độ giao điểm để tìm cận.`),
        buoc(R`Trên $[0;\ 2]$ đường thẳng nằm trên parabol nên $S=\int_0^2(2x-x^2)\,dx=4-\frac83=\frac43$.`, R`Lấy hàm phía trên trừ hàm phía dưới rồi tính tích phân.`),
      ],
      R`Diện tích mảnh vườn bằng $\frac43$ m$^2$.`,
      [{ expr: "4-Rational(8,3)", expect: "4/3" }]),
  ],
  [
    luyen(R`Một cổng parabol cao $2$ m và rộng $4$ m ở chân. Tính diện tích cổng.`, R`Diện tích bằng $\frac{16}{3}$ m$^2$.`, [{ expr: "Rational(2,3)*4*2", expect: "16/3" }], R`Diện tích cung parabol bằng hai phần ba hình chữ nhật bao quanh $4\cdot2$, tức $\frac23\cdot8=\frac{16}{3}$.`),
    luyen(R`Tính diện tích hình phẳng giới hạn bởi $y=x$ và $y=x^2$.`, R`Diện tích bằng $\frac16$.`, [{ expr: "Rational(1,2)-Rational(1,3)", expect: "1/6" }], R`Hai đường cắt nhau tại $x=0$ và $x=1$ nên $S=\int_0^1(x-x^2)\,dx=\frac12-\frac13=\frac16$.`),
    { ...luyen(R`Với cổng parabol cao $4$ m và rộng $6$ m ở ví dụ đầu, xét tính đúng sai của từng ý.`, R`Ý a sai, ý b đúng, ý c sai, ý d đúng.`, [{ expr: "Rational(2,3)*6*4", expect: "16" }], R`Diện tích là $16$ m$^2$, bằng hai phần ba hình chữ nhật $6\cdot4=24$ chứ không phải $12$ m$^2$ hay một nửa hình chữ nhật.`), ask: { kind: "truefalse", statements: [R`Diện tích cổng bằng $12$ m$^2$.`, R`Diện tích cổng bằng $16$ m$^2$.`, R`Diện tích cổng bằng một nửa diện tích hình chữ nhật bao quanh.`, R`Diện tích cổng bằng hai phần ba diện tích hình chữ nhật bao quanh.`], truth: [false, true, false, true] } },
    luyen(R`Một cổng parabol cao $3$ m và rộng $6$ m ở chân. Tính diện tích cổng.`, R`Diện tích bằng $12$ m$^2$.`, [{ expr: "Rational(2,3)*6*3", expect: "12" }], R`Diện tích bằng hai phần ba hình chữ nhật bao quanh $6\cdot3=18$, tức $12$ m$^2$.`),
    { ...luyen(R`Một cổng parabol cao $5$ m và rộng $6$ m ở chân. Một lời giải viết: "Diện tích cổng bằng diện tích tam giác cùng đáy và chiều cao: $\frac12\cdot6\cdot5=15\ \mathrm{m}^2$". Nhận xét nào đúng?`, R`Sai vì diện tích parabol bằng $\frac23\cdot6\cdot5=20\ \mathrm{m}^2$.`, [{ expr: "integrate(5-Rational(5,9)*x**2, (x, -3, 3))", expect: "20" }, { expr: "Rational(2,3)*6*5", expect: "20" }], R`Chọn $y=5-\frac59x^2$ trên $[-3;\ 3]$ thì $S=\int_{-3}^{3}\left(5-\frac59x^2\right)dx=30-10=20\ \mathrm{m}^2$, bằng $\frac23\cdot6\cdot5$. Tam giác nằm trong parabol nên diện tích nhỏ hơn.`), stars: 3, ask: { kind: "choice", options: [R`Đúng, vì parabol và tam giác cùng đáy, cùng chiều cao thì cùng diện tích.`, R`Sai vì diện tích parabol bằng $\frac23\cdot6\cdot5=20\ \mathrm{m}^2$.`, R`Sai vì diện tích parabol bằng $\frac13\cdot6\cdot5=10\ \mathrm{m}^2$.`], correct: 1 } },
  ],
  { topicId: "integral" });

export const ungDungTk12: GradeLesson = bai("ung-dung-tk-12", "Bài toán thực tế: so sánh hai máy đóng gói bằng mẫu số liệu ghép nhóm",
  R`Với mẫu số liệu ghép nhóm, giá trị đại diện của mỗi nhóm là trung điểm của nhóm. Số trung bình là $\bar x=\frac{\sum f_ix_i}{n}$ và phương sai là $s^2=\frac{\sum f_i(x_i-\bar x)^2}{n}$, độ lệch chuẩn là $s=\sqrt{s^2}$. Khi hai mẫu có cùng số trung bình, mẫu có độ lệch chuẩn nhỏ hơn thì ổn định hơn. Kết luận về hai mẫu phải dựa trên cả số trung bình lẫn độ phân tán.`,
  [
    vd(R`Hai máy đóng gói được kiểm tra, mỗi máy $25$ gói, khối lượng (gam) ghép nhóm: máy $1$ có $5$ gói thuộc $[48;\ 50)$, $15$ gói thuộc $[50;\ 52)$ và $5$ gói thuộc $[52;\ 54)$; máy $2$ có $10$, $5$, $10$ gói theo cùng các nhóm. Máy nào ổn định hơn?`,
      [
        buoc(R`Giá trị đại diện là $49$, $51$, $53$. Máy $1$ có $\bar x=\frac{5\cdot49+15\cdot51+5\cdot53}{25}=51$ và máy $2$ có $\bar x=\frac{10\cdot49+5\cdot51+10\cdot53}{25}=51$, hai máy cùng trung bình.`, R`Cùng số trung bình thì so sánh bằng độ phân tán.`),
        buoc(R`Phương sai máy $1$ là $\frac{5\cdot4+15\cdot0+5\cdot4}{25}=\frac85$, và máy $2$ là $\frac{10\cdot4+5\cdot0+10\cdot4}{25}=\frac{16}{5}$.`, R`Mỗi nhóm lệch $\pm2$ so với trung bình $51$ nên bình phương độ lệch là $4$.`),
        buoc(R`Phương sai máy $1$ nhỏ hơn nên máy $1$ ổn định hơn.`, R`Phương sai nhỏ nghĩa là các gói tập trung gần giá trị trung bình hơn.`),
      ],
      R`Máy $1$ ổn định hơn, với phương sai $\frac85$ so với $\frac{16}{5}$.`,
      [{ expr: "(5*49+15*51+5*53)/25", expect: "51" }, { expr: "Rational(5*4+5*4,25)", expect: "8/5" }]),
    vd(R`Với máy $1$ ở ví dụ trên, tính độ lệch chuẩn.`,
      [
        buoc(R`Phương sai của máy $1$ là $\frac85$.`, R`Dùng kết quả đã tính ở ví dụ trước.`),
        buoc(R`Độ lệch chuẩn là $\sqrt{\frac85}=\frac{2\sqrt{10}}{5}\approx1{,}26$ gam.`, R`Độ lệch chuẩn là căn bậc hai của phương sai.`),
      ],
      R`Độ lệch chuẩn của máy $1$ khoảng $1{,}26$ gam.`,
      [{ expr: "sqrt(Rational(8,5))", expect: "2*sqrt(10)/5" }]),
  ],
  [
    luyen(R`Máy $3$ có $8$ gói thuộc $[48;\ 50)$, $9$ gói thuộc $[50;\ 52)$ và $8$ gói thuộc $[52;\ 54)$. Tính phương sai.`, R`Phương sai bằng $\frac{64}{25}$.`, [{ expr: "Rational(8*4+8*4,25)", expect: "64/25" }], R`Số trung bình là $51$ nên phương sai là $\frac{8\cdot4+0+8\cdot4}{25}=\frac{64}{25}$.`),
    luyen(R`Một mẫu có phương sai $\frac{16}{5}$. Tính độ lệch chuẩn.`, R`Độ lệch chuẩn bằng $\frac{4\sqrt5}{5}$.`, [{ expr: "sqrt(Rational(16,5))", expect: "4*sqrt(5)/5" }], R`Độ lệch chuẩn là $\sqrt{\frac{16}{5}}=\frac{4}{\sqrt5}=\frac{4\sqrt5}{5}$.`),
    { ...luyen(R`Với hai máy ở ví dụ đầu, xét tính đúng sai của từng ý.`, R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`, [{ expr: "Rational(10*4+10*4,25)", expect: "16/5" }], R`Hai máy cùng số trung bình $51$ gam, máy $1$ có phương sai $\frac85$ nhỏ hơn máy $2$ có $\frac{16}{5}$ nên ổn định hơn, và không thể kết luận máy $2$ nặng hơn vì trung bình bằng nhau.`), ask: { kind: "truefalse", statements: [R`Máy $2$ có khối lượng trung bình lớn hơn máy $1$.`, R`Hai máy có cùng khối lượng trung bình $51$ gam.`, R`Máy $1$ ổn định hơn máy $2$.`, R`Máy $2$ ổn định hơn máy $1$.`], truth: [false, true, true, false] } },
    luyen(R`Mẫu ghép nhóm có $2$ giá trị thuộc $[0;\ 10)$, $6$ giá trị thuộc $[10;\ 20)$ và $2$ giá trị thuộc $[20;\ 30)$. Tính số trung bình.`, R`Số trung bình bằng $15$.`, [{ expr: "(2*5+6*15+2*25)/10", expect: "15" }], R`Giá trị đại diện là $5$, $15$, $25$ nên $\bar x=\frac{10+90+50}{10}=15$.`),
    { ...luyen(R`Máy $A$ đóng gói có khối lượng trung bình $50$ g và phương sai $4$; máy $B$ có trung bình $52$ g và phương sai $9$. Một lời giải viết: "Máy $B$ có trung bình lớn hơn nên ổn định hơn". Nhận xét nào đúng?`, R`Sai vì $s_A=2<s_B=3$ nên máy $A$ ổn định hơn.`, [{ expr: "sqrt(9)-sqrt(4)", expect: "1" }, { expr: "sqrt(4)", expect: "2" }], R`Độ phân tán đo bằng độ lệch chuẩn, không phải trung bình. Ta có $s_A=\sqrt4=2$ và $s_B=\sqrt9=3$; độ lệch chuẩn nhỏ hơn nghĩa là dữ liệu ít phân tán hơn, nên máy $A$ ổn định hơn.`), stars: 3, ask: { kind: "choice", options: [R`Sai vì $s_A=2<s_B=3$ nên máy $A$ ổn định hơn.`, R`Đúng, vì trung bình lớn hơn thì dữ liệu ít phân tán hơn.`, R`Sai vì phương sai lớn hơn nghĩa là ổn định hơn nên máy $B$ tốt hơn.`], correct: 0 } },
  ],
);
