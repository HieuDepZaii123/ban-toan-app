/** Lớp 11, hai bài về dãy số: định nghĩa và công thức truy hồi, tổng cấp số cộng và cấp số nhân. */
import type { GradeLesson } from "./types.ts";
import { bai, buoc, luyen, vd } from "./types.ts";

const R = String.raw;

export const daySoTongQuat: GradeLesson = bai("day-so-tq", "Dãy số: số hạng tổng quát, công thức truy hồi và tính đơn điệu",
  R`Dãy số là một hàm số xác định trên tập các số nguyên dương, kí hiệu $(u_n)$ với $u_1$ là số hạng đầu. Dãy có thể cho bằng công thức số hạng tổng quát $u_n=f(n)$ hoặc bằng công thức truy hồi cho $u_1$ và $u_{n+1}$ theo $u_n$. Dãy tăng khi $u_{n+1}>u_n$ với mọi $n$, dãy giảm khi $u_{n+1}<u_n$, và dãy bị chặn trên hoặc dưới khi mọi số hạng nhỏ hơn hoặc lớn hơn một số cố định. Để xét tính đơn điệu ta xét dấu của hiệu $u_{n+1}-u_n$.`,
  [
    vd(R`Cho dãy $(u_n)$ với $u_1=2$ và $u_{n+1}=2u_n-1$. Tính bốn số hạng đầu và dự đoán số hạng tổng quát.`,
      [
        buoc(R`Ta có $u_2=2\cdot2-1=3$, $u_3=2\cdot3-1=5$ và $u_4=2\cdot5-1=9$.`, R`Thay lần lượt số hạng trước vào công thức truy hồi.`),
        buoc(R`Các số hạng $2$, $3$, $5$, $9$ hơn $1$ lần lượt là $1$, $2$, $4$, $8$, nên dự đoán $u_n=2^{n-1}+1$.`, R`Hiệu $u_n-1$ gấp đôi sau mỗi bước nên là lũy thừa của $2$.`),
      ],
      R`Bốn số hạng đầu là $2$, $3$, $5$, $9$ và $u_n=2^{n-1}+1$.`,
      [{ expr: "2*5-1", expect: "9" }, { expr: "2**3+1", expect: "9" }]),
    vd(R`Xét tính đơn điệu và tính bị chặn của dãy $u_n=\frac{n+1}{n}$.`,
      [
        buoc(R`Ta có $u_n=1+\frac1n$ nên $u_{n+1}-u_n=\frac1{n+1}-\frac1n=-\frac{1}{n(n+1)}<0$.`, R`Hiệu hai số hạng liên tiếp âm với mọi $n$ nên dãy giảm.`),
        buoc(R`Vì $\frac1n>0$ nên $u_n>1$, và vì $u_1=2$ cùng dãy giảm nên $u_n\le2$.`, R`Dãy giảm thì số hạng đầu là lớn nhất.`),
      ],
      R`Dãy giảm và bị chặn, với $1<u_n\le2$.`,
      [{ expr: "Rational(1,2)-1", expect: "-1/2" }]),
  ],
  [
    luyen(R`Cho dãy $u_n=n^2-3n$. Tính $u_5$.`, R`Số hạng $u_5$ bằng $10$.`, [{ expr: "5**2-3*5", expect: "10" }], R`Thay $n=5$ vào công thức: $u_5=25-15=10$.`),
    luyen(R`Cho dãy có $u_1=1$ và $u_{n+1}=u_n+2n$. Tính $u_4$.`, R`Số hạng $u_4$ bằng $13$.`, [{ expr: "1+2*1+2*2+2*3", expect: "13" }], R`Ta có $u_2=1+2=3$, $u_3=3+4=7$ và $u_4=7+6=13$.`),
    { ...luyen(R`Cho dãy $u_n=\frac{n+1}{n}$. Xét tính đúng sai của từng ý.`, R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`, [{ expr: "(1+1)/1", expect: "2" }], R`Ta có $u_n=1+\frac1n$ nên $u_1=2$ và dãy giảm, nên $u_n>2$ không đúng với mọi $n$ và dãy không tăng.`), ask: { kind: "truefalse", statements: [R`Mọi số hạng đều thỏa $u_n>2$.`, R`Số hạng đầu $u_1=2$.`, R`Dãy $(u_n)$ là dãy giảm.`, R`Dãy $(u_n)$ là dãy tăng.`], truth: [false, true, true, false] } },
    luyen(R`Cho dãy $u_n=2n+1$. Tính $u_{10}$.`, R`Số hạng $u_{10}$ bằng $21$.`, [{ expr: "2*10+1", expect: "21" }], R`Thay $n=10$ vào công thức: $u_{10}=2\cdot10+1=21$.`),
      { ...luyen(R`Cho dãy có $u_1=2$ và $u_{n+1}=3u_n-1$. Một bạn tính $u_3=3\cdot2-1=5$. Kết quả đúng của $u_3$ là bao nhiêu?`, R`Số hạng $u_3$ bằng $14$.`, [{ expr: "3*(3*2-1)-1", expect: "14" }], R`Phải tính lần lượt: $u_2=3\cdot2-1=5$ rồi $u_3=3\cdot5-1=14$. Bạn kia dừng ở $u_2$, còn kết quả $15$ do bỏ phép trừ $1$.`), ask: { kind: "choice", options: [R`$5$`, R`$14$`, R`$15$`], correct: 1 } }
  ],
  { topicId: "sequence" });

export const tongCapSo: GradeLesson = bai("tong-cap-so", "Tổng của cấp số cộng và cấp số nhân, bài toán tiết kiệm",
  R`Cấp số cộng có $u_n=u_1+(n-1)d$ và tổng $n$ số hạng đầu $S_n=\frac{n(u_1+u_n)}{2}$. Cấp số nhân có $u_n=u_1q^{n-1}$ và, khi $q\ne1$, tổng $S_n=u_1\cdot\frac{1-q^n}{1-q}$. Trong bài toán thực tế, nếu mỗi lần tăng thêm một lượng không đổi thì đó là cấp số cộng, còn nếu mỗi lần tăng thêm cùng một tỉ lệ thì đó là cấp số nhân. Trước khi dùng công thức, cần xác định đúng loại cấp số.`,
  [
    vd(R`Cấp số cộng có $u_1=3$ và công sai $d=4$. Tính tổng $20$ số hạng đầu.`,
      [
        buoc(R`Số hạng thứ hai mươi là $u_{20}=3+19\cdot4=79$.`, R`Thay $n=20$ vào công thức số hạng tổng quát.`),
        buoc(R`Tổng là $S_{20}=\frac{20\cdot(3+79)}{2}=820$.`, R`Tổng bằng một nửa số số hạng nhân với tổng số hạng đầu và cuối.`),
      ],
      R`Tổng $20$ số hạng đầu bằng $820$.`,
      [{ expr: "3+19*4", expect: "79" }, { expr: "20*(3+79)/2", expect: "820" }]),
    vd(R`Cấp số nhân có $u_1=2$ và công bội $q=3$. Tính tổng $5$ số hạng đầu.`,
      [
        buoc(R`Vì $q\ne1$ nên $S_5=2\cdot\frac{1-3^5}{1-3}$.`, R`Dùng công thức tổng của cấp số nhân với công bội khác một.`),
        buoc(R`Ta có $S_5=2\cdot\frac{1-243}{-2}=242$.`, R`Tính $3^5=243$ rồi rút gọn.`),
      ],
      R`Tổng $5$ số hạng đầu bằng $242$.`,
      [{ expr: "2*(1-3**5)/(1-3)", expect: "242" }]),
  ],
  [
    luyen(R`Cấp số cộng có $u_1=5$ và $d=3$. Tính tổng $10$ số hạng đầu.`, R`Tổng bằng $185$.`, [{ expr: "10*(5+32)/2", expect: "185" }], R`Ta có $u_{10}=5+9\cdot3=32$ nên $S_{10}=\frac{10\cdot37}{2}=185$.`),
    luyen(R`Cấp số nhân có $u_1=1$ và $q=2$. Tính tổng $8$ số hạng đầu.`, R`Tổng bằng $255$.`, [{ expr: "(1-2**8)/(1-2)", expect: "255" }], R`Ta có $S_8=\frac{1-256}{1-2}=255$.`),
    { ...luyen(R`Mỗi tháng một người gửi tiết kiệm nhiều hơn tháng trước $100$ nghìn đồng, tháng đầu gửi $500$ nghìn đồng. Xét tính đúng sai của từng ý.`, R`Ý a sai, ý b đúng, ý c sai, ý d đúng.`, [{ expr: "12*(500+1600)/2", expect: "12600" }], R`Số tiền gửi lập thành cấp số cộng công sai $100$, tháng thứ mười hai gửi $1600$ nghìn đồng và tổng mười hai tháng là $\frac{12\cdot(500+1600)}{2}=12600$ nghìn đồng chứ không phải $12000$.`), ask: { kind: "truefalse", statements: [R`Tổng số tiền gửi trong $12$ tháng bằng $12000$ nghìn đồng.`, R`Số tiền gửi tháng thứ $12$ là $1600$ nghìn đồng.`, R`Số tiền gửi các tháng lập thành cấp số nhân.`, R`Số tiền gửi các tháng lập thành cấp số cộng.`], truth: [false, true, false, true] } },
    luyen(R`Cấp số cộng có $u_1=2$, công sai $d=3$ và tổng $n$ số hạng đầu bằng $77$. Tìm $n$.`, R`Giá trị cần tìm là $n=7$.`, [{ expr: "Max(*solve(3*x**2+x-154, x))", expect: "7" }], R`Từ $S_n=\frac{n(4+3(n-1))}{2}=77$ ta được $3n^2+n-154=0$, nên $n=7$ vì $n>0$.`),
      { ...luyen(R`Tháng đầu một người gửi tiết kiệm $500$ nghìn đồng, mỗi tháng sau gửi nhiều hơn tháng trước $100$ nghìn đồng. Một bạn tính $u_6=500+6\cdot100=1100$ rồi $S_6=\frac{6(500+1100)}{2}=4800$. Tổng đúng sau $6$ tháng là bao nhiêu nghìn đồng?`, R`Tổng là $4500$ nghìn đồng.`, [{ expr: "6*(500+(500+5*100))/2", expect: "4500" }], R`Số tiền tháng thứ sáu là $u_6=500+5\cdot100=1000$, vì từ tháng đầu đến tháng sáu chỉ tăng $5$ lần. Khi đó $S_6=\frac{6(500+1000)}{2}=4500$.`), ask: { kind: "choice", options: [R`$4800$`, R`$4500$`, R`$3000$`], correct: 1 } }
  ],
  { topicId: "sequence" });
