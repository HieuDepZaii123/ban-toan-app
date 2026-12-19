import type { TopicDang } from "./types.ts";

const R = String.raw;

export const linearAlgebraDang: TopicDang = {
  id: "linear-algebra",
  title: "Đại số tuyến tính",
  dang: [
    {
      name: "Tính định thức 2x2",
      nhanDang: "Dạng bài cho ma trận vuông 2x2 và yêu cầu định thức.",
      phuongPhap: "Áp dụng công thức $ad-bc$ cho ma trận $\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$.",
      viDu: {
        prompt: R`Tính định thức của $A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$.`,
        steps: [
          { claim: R`Định thức bằng $2\cdot3-1\cdot5$.`, why: R`Áp dụng công thức $ad-bc$ với $a=2,b=1,c=5,d=3$.` },
          { claim: R`Kết quả bằng $1$.`, why: R`Tính hiệu $6-5$ cho giá trị $1$.` },
        ],
        ket: R`Định thức của $A$ bằng $1$.`,
        check: { expr: "2*3-1*5", expect: "1" },
      },
      loi: R`Nhầm dấu thành $ad+bc$ hoặc nhầm vị trí phần tử sẽ cho định thức sai.`,
      luyen: {
        prompt: R`Tính định thức của $B=\begin{pmatrix}1&4\\2&3\end{pmatrix}$.`,
        think: R`Lấy tích đường chéo chính trừ tích đường chéo phụ.`,
        answer: R`Định thức bằng $-5$.`,
        steps: [
          { claim: R`Định thức bằng $1\cdot3-4\cdot2$.`, why: R`Áp dụng công thức $ad-bc$ với $a=1,b=4,c=2,d=3$.` },
          { claim: R`Kết quả bằng $-5$.`, why: R`Tính hiệu $3-8$ cho giá trị $-5$.` },
        ],
        check: { expr: "1*3-4*2", expect: "-5" },
        kind: "luyen",
      },
    },
    {
      name: "Giải hệ tuyến tính 2 ẩn",
      nhanDang: "Dạng bài cho hệ hai phương trình bậc nhất hai ẩn.",
      phuongPhap: "Dùng cộng đại số hoặc thế để khử một ẩn, rồi thay lại tìm ẩn còn lại.",
      viDu: {
        prompt: R`Giải hệ $\begin{cases}x+y=4\\x-y=2\end{cases}$.`,
        steps: [
          { claim: R`Cộng hai phương trình được $2x=6$.`, why: R`Các số hạng $y$ và $-y$ triệt tiêu khi cộng vế theo vế.` },
          { claim: R`Nghiệm là $x=3,y=1$.`, why: R`Từ $2x=6$ suy ra $x=3$, thay vào $x+y=4$ được $y=1$.` },
        ],
        ket: R`Hệ có nghiệm $(x;y)=(3;1)$.`,
        check: { expr: "3+1", expect: "4" },
      },
      loi: R`Quên thay nghiệm vào phương trình còn lại để kiểm tra là lỗi thường gặp.`,
      luyen: {
        prompt: R`Giải hệ $\begin{cases}x+2y=5\\x-y=2\end{cases}$.`,
        think: R`Trừ hai phương trình để khử $x$.`,
        answer: R`Nghiệm là $(x;y)=(3;1)$.`,
        steps: [
          { claim: R`Trừ hai phương trình được $3y=3$.`, why: R`Lấy $(x+2y)-(x-y)=5-2$ cho $3y=3$.` },
          { claim: R`Suy ra $y=1$ và $x=3$.`, why: R`Từ $3y=3$ có $y=1$, thay vào $x-y=2$ được $x=3$.` },
        ],
        check: { expr: "3-1", expect: "2" },
        kind: "luyen",
      },
    },
    {
      name: "Tìm giá trị riêng ma trận đường chéo",
      nhanDang: "Dạng bài cho ma trận đường chéo và hỏi giá trị riêng.",
      phuongPhap: "Với ma trận đường chéo, giá trị riêng chính là các phần tử trên đường chéo chính.",
      viDu: {
        prompt: R`Tìm giá trị riêng của $A=\begin{pmatrix}3&0\\0&5\end{pmatrix}$.`,
        steps: [
          { claim: R`Ma trận $A$ là ma trận đường chéo.`, why: R`Các phần tử ngoài đường chéo chính đều bằng $0$.` },
          { claim: R`Giá trị riêng là $3$ và $5$.`, why: R`Phương trình đặc trưng $(3-\lambda)(5-\lambda)=0$ cho hai nghiệm $3$ và $5$.` },
        ],
        ket: R`Giá trị riêng của $A$ là $3$ và $5$.`,
        check: { expr: "(3-3)*(3-5)", expect: "0" },
      },
      loi: R`Nhầm giá trị riêng với vết hoặc định thức của ma trận.`,
      luyen: {
        prompt: R`Tìm giá trị riêng của $B=\begin{pmatrix}2&0\\0&7\end{pmatrix}$.`,
        think: R`Đọc trực tiếp các phần tử trên đường chéo.`,
        answer: R`Giá trị riêng là $2$ và $7$.`,
        steps: [
          { claim: R`$B$ là ma trận đường chéo.`, why: R`Phần tử ngoài đường chéo bằng $0$.` },
          { claim: R`Giá trị riêng là $2$ và $7$.`, why: R`Nghiệm của $(2-\lambda)(7-\lambda)=0$ là $2$ và $7$.` },
        ],
        check: { expr: "(2-2)*(2-7)", expect: "0" },
        kind: "luyen",
      },
    },
  ],
  sangTao: [
    {
      prompt: R`Số liệu giả định: một cửa hàng bán 2 loại gói với ma trận giá $\begin{pmatrix}1&2\\3&1\end{pmatrix}$ và cần doanh thu 5 và 5 đơn vị. Tìm số gói mỗi loại.`,
      think: R`Giải hệ $x+2y=5$, $3x+y=5$ bằng khử ẩn.`,
      answer: R`Cần 1 gói loại một và 2 gói loại hai đơn vị.`,
      steps: [
        { claim: R`Từ hệ suy ra $x=1$.`, why: R`Nhân phương trình thứ hai với $2$ rồi trừ phương trình thứ nhất được $5x=5$.` },
        { claim: R`Suy ra $y=2$.`, why: R`Thay $x=1$ vào $x+2y=5$ được $2y=4$ nên $y=2$.` },
      ],
      check: { expr: "1+2*2", expect: "5" },
      kind: "thuc-te",
    },
    {
      prompt: R`Số liệu giả định: một robot di chuyển theo vectơ $(1,2)$ rồi $(2,1)$ mét. Tính tọa độ tổng cộng.`,
      think: R`Cộng hai vectơ theo từng tọa độ.`,
      answer: R`Tọa độ tổng cộng là $(3;3)$ mét.`,
      steps: [
        { claim: R`Cộng hoành độ được $3$.`, why: R`Hoành độ $1+2$ bằng $3$.` },
        { claim: R`Cộng tung độ được $3$.`, why: R`Tung độ $2+1$ bằng $3$, nên vectơ tổng là $(3;3)$.` },
      ],
      check: { expr: "1+2", expect: "3" },
      kind: "thuc-te",
    },
    {
      prompt: R`Số liệu giả định: ma trận biến đổi $\begin{pmatrix}2&0\\0&3\end{pmatrix}$ tác dụng lên hình vuông diện tích 1 đơn vị diện tích. Tính diện tích mới.`,
      think: R`Diện tích nhân với giá trị tuyệt đối của định thức.`,
      answer: R`Diện tích mới bằng 6 đơn vị diện tích.`,
      steps: [
        { claim: R`Định thức bằng $6$.`, why: R`Ma trận đường chéo có định thức $2\cdot3=6$.` },
        { claim: R`Diện tích mới bằng $6$.`, why: R`Nhân diện tích ban đầu $1$ với $|6|$ được $6$.` },
      ],
      check: { expr: "2*3", expect: "6" },
      kind: "thuc-te",
    },
    {
      prompt: R`Số liệu giả định: hệ cảm biến cho hai phương trình $x+y=10$ và $2x+2y=20$ volt. Hỏi hệ có bao nhiêu nghiệm.`,
      think: R`Hai phương trình tỉ lệ nên cùng biểu diễn một đường thẳng.`,
      answer: R`Hệ có vô số nghiệm.`,
      steps: [
        { claim: R`Phương trình thứ hai là bội của phương trình thứ nhất.`, why: R`Nhân $x+y=10$ với $2$ được $2x+2y=20$.` },
        { claim: R`Hệ có vô số nghiệm.`, why: R`Hai phương trình phụ thuộc và tương thích nên không xác định duy nhất nghiệm.` },
      ],
      check: { expr: "2*10", expect: "20" },
      kind: "thuc-te",
    },
    {
      prompt: R`Thay giả thiết ma trận $\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ bằng ma trận có một tham số $k$ trên đường chéo. Hãy tự ra một giá trị $k$ và dự đoán khi nào ma trận khả nghịch.`,
      think: R`Chọn $A=\begin{pmatrix}k&1\\1&1\end{pmatrix}$, định thức là $k-1$. Với $k=2$ thì khả nghịch.`,
      answer: R`Với $k=2$, định thức bằng $1$ nên ma trận khả nghịch.`,
      steps: [
        { claim: R`Định thức bằng $k-1$.`, why: R`Áp dụng công thức $ad-bc$ cho ma trận $\begin{pmatrix}k&1\\1&1\end{pmatrix}$.` },
        { claim: R`Với $k=2$ thì định thức bằng $1$.`, why: R`Thay $k=2$ vào $k-1$ được $1$, khác $0$ nên ma trận khả nghịch.` },
      ],
      check: { expr: "2-1", expect: "1" },
      kind: "tu-ra-de",
    },
  ],
};
