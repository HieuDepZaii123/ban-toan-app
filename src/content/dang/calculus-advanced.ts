import type { TopicDang } from "./types.ts";

const R = String.raw;

export const calculusAdvancedDang: TopicDang = {
  id: "calculus-advanced",
  title: "Giải tích nâng cao",
  dang: [
    {
      name: "Tính tổng chuỗi hình học",
      nhanDang: "Dạng bài cho chuỗi hình học hội tụ và yêu cầu tổng.",
      phuongPhap: "Nhận dạng công bội $r$, kiểm tra $|r|<1$, rồi dùng $S=\\frac{1}{1-r}$ cho chuỗi bắt đầu từ $n=0$.",
      viDu: {
        prompt: R`Tính tổng $\sum_{n=0}^{\infty}\left(\frac{1}{3}\right)^n$.`,
        steps: [
          { claim: R`Đây là chuỗi hình học với $r=\frac{1}{3}$.`, why: R`Mỗi số hạng bằng số hạng trước nhân với $\frac{1}{3}$ và $|r|<1$.` },
          { claim: R`Tổng bằng $\frac{3}{2}$.`, why: R`Áp dụng công thức $S=\frac{1}{1-r}=\frac{1}{1-1/3}=\frac{3}{2}$.` },
        ],
        ket: R`Tổng chuỗi bằng $\frac{3}{2}$.`,
        check: { expr: "1/(1-Rational(1,3))", expect: "Rational(3,2)" },
      },
      loi: R`Dùng công thức hình học khi $|r|\ge1$ sẽ cho kết luận sai.`,
      luyen: {
        prompt: R`Tính tổng $\sum_{n=0}^{\infty}\left(\frac{1}{2}\right)^n$.`,
        think: R`Công bội là $1/2$, nhỏ hơn $1$ về giá trị tuyệt đối.`,
        answer: R`Tổng chuỗi bằng $2$.`,
        steps: [
          { claim: R`Công bội là $r=\frac{1}{2}$.`, why: R`Tỉ số giữa hai số hạng liên tiếp luôn bằng $\frac{1}{2}$.` },
          { claim: R`Tổng bằng $2$.`, why: R`Áp dụng $S=\frac{1}{1-1/2}=2$.` },
        ],
        check: { expr: "1/(1-Rational(1,2))", expect: "2" },
        kind: "luyen",
      },
    },
    {
      name: "Tính đạo hàm riêng",
      nhanDang: "Dạng bài cho hàm hai biến và yêu cầu đạo hàm riêng theo một biến.",
      phuongPhap: "Khi đạo hàm theo $x$, coi $y$ là hằng; khi đạo hàm theo $y$, coi $x$ là hằng.",
      viDu: {
        prompt: R`Cho $f(x,y)=x^2y+3y^2$. Tính $\frac{\partial f}{\partial x}$ tại $(1,2)$.`,
        steps: [
          { claim: R`Ta có $\frac{\partial f}{\partial x}=2xy$.`, why: R`Đạo hàm theo $x$ cho $2xy$, còn $3y^2$ là hằng theo $x$ nên đạo hàm bằng $0$.` },
          { claim: R`Tại $(1,2)$ giá trị là $4$.`, why: R`Thay $x=1,y=2$ vào $2xy$ được $4$.` },
        ],
        ket: R`Giá trị $\frac{\partial f}{\partial x}(1,2)$ bằng $4$.`,
        check: { expr: "2*1*2", expect: "4" },
      },
      loi: R`Quên coi biến còn lại là hằng khi lấy đạo hàm riêng.`,
      luyen: {
        prompt: R`Cho $f(x,y)=x^2+xy$. Tính $\frac{\partial f}{\partial y}$ tại $(3,1)$.`,
        think: R`Đạo hàm theo $y$ thì $x^2$ là hằng.`,
        answer: R`Giá trị bằng $3$.`,
        steps: [
          { claim: R`Ta có $\frac{\partial f}{\partial y}=x$.`, why: R`Đạo hàm theo $y$ của $x^2$ bằng $0$ và của $xy$ bằng $x$.` },
          { claim: R`Tại $(3,1)$ giá trị là $3$.`, why: R`Thay $x=3$ vào $x$ được $3$.` },
        ],
        check: { expr: "3", expect: "3" },
        kind: "luyen",
      },
    },
    {
      name: "Tính tích phân kép trên hình chữ nhật",
      nhanDang: "Dạng bài cho tích phân lặp trên miền chữ nhật với cận hằng.",
      phuongPhap: "Tính tích phân trong trước, rồi tích phân kết quả theo biến ngoài.",
      viDu: {
        prompt: R`Tính $I=\int_0^1\int_0^2 1\,dy\,dx$.`,
        steps: [
          { claim: R`Tích phân trong bằng $2$.`, why: R`Tích phân $\int_0^2 1\,dy$ cho độ dài đoạn $[0,2]$ là $2$.` },
          { claim: R`Tích phân ngoài bằng $2$.`, why: R`Tính $\int_0^1 2\,dx$ được $2$.` },
        ],
        ket: R`Giá trị tích phân kép là $2$.`,
        check: { expr: "integrate(integrate(1,(y,0,2)),(x,0,1))", expect: "2" },
      },
      loi: R`Đổi thứ tự biến nhưng giữ nguyên cận cũ có thể làm sai miền tích phân.`,
      luyen: {
        prompt: R`Tính $J=\int_0^1\int_0^1 (x+y)\,dx\,dy$.`,
        think: R`Tích phân theo $x$ trước, coi $y$ là hằng.`,
        answer: R`Giá trị bằng $1$.`,
        steps: [
          { claim: R`Tích phân trong bằng $\frac{1}{2}+y$.`, why: R`Ta có $\int_0^1 x\,dx=\frac{1}{2}$ và $\int_0^1 y\,dx=y$.` },
          { claim: R`Tích phân ngoài bằng $1$.`, why: R`Tính $\int_0^1 (\frac{1}{2}+y)\,dy=\frac{1}{2}+\frac{1}{2}=1$.` },
        ],
        check: { expr: "integrate(integrate(x+y,(x,0,1)),(y,0,1))", expect: "1" },
        kind: "luyen",
      },
    },
  ],
  sangTao: [
    {
      prompt: R`Số liệu giả định: một quả bóng nảy với độ cao mỗi lần bằng $1/2$ lần trước, bắt đầu từ 2 mét. Tính tổng quãng đường đi xuống lý tưởng.`,
      think: R`Đây là chuỗi hình học với số hạng đầu 2 và công bội 1/2.`,
      answer: R`Tổng quãng đường đi xuống bằng 4 mét.`,
      steps: [
        { claim: R`Công bội là $1/2$.`, why: R`Mỗi lần nảy sau cao bằng một nửa lần trước.` },
        { claim: R`Tổng bằng $4$.`, why: R`Áp dụng $S=\frac{2}{1-1/2}=4$.` },
      ],
      check: { expr: "2/(1-Rational(1,2))", expect: "4" },
      kind: "thuc-te",
    },
    {
      prompt: R`Số liệu giả định: nhiệt độ mặt phẳng là $T(x,y)=x^2+2y^2$ độ C. Tính tốc độ đổi theo $x$ tại $(1,1)$.`,
      think: R`Lấy đạo hàm riêng theo $x$, coi $y$ là hằng.`,
      answer: R`Tốc độ đổi theo $x$ bằng 2 độ C trên đơn vị.`,
      steps: [
        { claim: R`Đạo hàm riêng theo $x$ là $2x$.`, why: R`Số hạng $2y^2$ là hằng theo $x$ nên đạo hàm bằng $0$.` },
        { claim: R`Tại $(1,1)$ giá trị là $2$.`, why: R`Thay $x=1$ vào $2x$ được $2$.` },
      ],
      check: { expr: "2*1", expect: "2" },
      kind: "thuc-te",
    },
    {
      prompt: R`Số liệu giả định: mật độ vật liệu trên tấm vuông $[0,1]\times[0,1]$ là $1$ kg trên đơn vị diện tích. Tính khối lượng tấm.`,
      think: R`Khối lượng là tích phân kép của mật độ trên miền.`,
      answer: R`Khối lượng bằng 1 kg.`,
      steps: [
        { claim: R`Tích phân trong theo $y$ bằng $1$.`, why: R`Tích phân của $1$ trên đoạn $[0,1]$ bằng $1$.` },
        { claim: R`Tích phân ngoài bằng $1$.`, why: R`Tích phân của $1$ theo $x$ trên $[0,1]$ cho kết quả $1$.` },
      ],
      check: { expr: "integrate(integrate(1,(y,0,1)),(x,0,1))", expect: "1" },
      kind: "thuc-te",
    },
    {
      prompt: R`Số liệu giả định: một máy bơm giảm lưu lượng theo cấp số nhân với công bội $1/4$ từ 8 lít. Tính tổng lưu lượng lý tưởng.`,
      think: R`Dùng tổng chuỗi hình học $a/(1-r)$.`,
      answer: R`Tổng lưu lượng bằng 32/3 lít.`,
      steps: [
        { claim: R`Số hạng đầu là $8$ và công bội là $1/4$.`, why: R`Đề bài cho mức giảm theo cấp số nhân với tỉ số $1/4$.` },
        { claim: R`Tổng bằng $32/3$.`, why: R`Áp dụng $S=\frac{8}{1-1/4}=\frac{8}{3/4}=\frac{32}{3}$.` },
      ],
      check: { expr: "8/(1-Rational(1,4))", expect: "Rational(32,3)" },
      kind: "thuc-te",
    },
    {
      prompt: R`Thay giả thiết hàm $f(x,y)=x^2+y^2$ bằng hàm có tham số $a$ ở số hạng $y^2$. Hãy tự ra một giá trị $a$ và dự đoán đạo hàm riêng theo $y$ tại $(1,1)$.`,
      think: R`Chọn $f(x,y)=x^2+2y^2$, khi đó $\partial f/\partial y=4y$.`,
      answer: R`Với $a=2$, đạo hàm riêng theo $y$ tại $(1,1)$ bằng $4$.`,
      steps: [
        { claim: R`Đạo hàm riêng theo $y$ là $2ay$.`, why: R`Đạo hàm của $ay^2$ theo $y$ cho $2ay$ trong khi $x^2$ là hằng.` },
        { claim: R`Với $a=2$ tại $(1,1)$ giá trị là $4$.`, why: R`Thay $a=2,y=1$ vào $2ay$ được $4$.` },
      ],
      check: { expr: "2*2*1", expect: "4" },
      kind: "tu-ra-de",
    },
  ],
};
