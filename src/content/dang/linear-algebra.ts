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
    {
      name: "Định thức 3x3 và tính khả nghịch",
      nhanDang: R`Cho ma trận vuông cấp ba, đề hỏi định thức, hoặc ma trận có khả nghịch không, hoặc hệ phương trình có nghiệm duy nhất không.`,
      phuongPhap: R`Khai triển theo một hàng hoặc một cột, ưu tiên hàng có nhiều số $0$: $\det A=\sum_j(-1)^{i+j}a_{ij}M_{ij}$ với $M_{ij}$ là định thức con bỏ hàng $i$, cột $j$. Ma trận khả nghịch khi và chỉ khi $\det A\neq 0$, lúc đó hệ $AX=B$ có nghiệm duy nhất.`,
      viDu: {
        prompt: R`Tính định thức của $A=\begin{pmatrix}1&2&3\\0&1&4\\5&6&0\end{pmatrix}$ và cho biết $A$ có khả nghịch không.`,
        steps: [
          { claim: R`Khai triển theo hàng đầu: $\det A=1(0-24)-2(0-20)+3(0-5)$.`, why: R`Mỗi phần tử hàng đầu nhân với định thức con của nó, và dấu đổi luân phiên cộng trừ theo vị trí.` },
          { claim: R`Tính được $\det A=-24+40-15=1$, khác $0$, nên $A$ khả nghịch.`, why: R`Định thức khác không nghĩa là các cột độc lập tuyến tính, nên phép biến đổi có phép ngược.` },
        ],
        ket: R`Định thức bằng $1$ và $A$ khả nghịch.`,
        checks: [{ expr: "Matrix([[1,2,3],[0,1,4],[5,6,0]]).det()", expect: "1" }],
      },
      loi: "Quên đổi dấu ở vị trí thứ hai khi khai triển, hoặc bỏ sót một định thức con.",
      ungDung: "Kiểm tra một hệ ba phương trình ba ẩn trong kinh tế hay mạch điện có nghiệm duy nhất, và tính thể tích khối hộp từ ba vectơ cạnh.",
      kyNang: "Chọn hàng thuận lợi để giảm tính toán, và nối một con số với tính chất của cả ma trận.",
      luyen: {
        kind: "luyen",
        prompt: R`Tính định thức của $B=\begin{pmatrix}2&0&1\\1&3&2\\1&1&1\end{pmatrix}$ và cho biết $B$ có khả nghịch không.`,
        think: R`Khai triển theo hàng đầu vì có một số $0$, rồi xét định thức có bằng $0$ không.`,
        answer: R`Định thức bằng $0$ nên $B$ không khả nghịch.`,
        steps: [
          { claim: R`Ta có $\det B=2(3-2)-0+1(1-3)=2-2=0$.`, why: R`Phần tử $0$ ở hàng đầu làm mất một số hạng, hai số hạng còn lại triệt tiêu nhau.` },
          { claim: R`Định thức bằng $0$ nên $B$ không khả nghịch.`, why: R`Khi đó các cột phụ thuộc tuyến tính, và hệ $BX=C$ hoặc vô nghiệm hoặc có vô số nghiệm.` },
        ],
        checks: [{ expr: "Matrix([[2,0,1],[1,3,2],[1,1,1]]).det()", expect: "0" }],
      },
    },
    {
      name: "Ma trận nghịch đảo cấp hai",
      nhanDang: R`Cho ma trận $\begin{pmatrix}a&b\\c&d\end{pmatrix}$, đề hỏi ma trận nghịch đảo, hoặc giải hệ $AX=B$ bằng ma trận nghịch đảo.`,
      phuongPhap: R`Nếu $ad-bc\neq 0$ thì $A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$: đổi chỗ hai phần tử chéo chính, đổi dấu hai phần tử chéo phụ, chia cho định thức. Kiểm tra bằng cách nhân $AA^{-1}$ phải ra ma trận đơn vị. Nghiệm của $AX=B$ là $X=A^{-1}B$.`,
      viDu: {
        prompt: R`Tìm ma trận nghịch đảo của $A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$.`,
        steps: [
          { claim: R`Định thức là $2\cdot 3-1\cdot 5=1$, khác $0$.`, why: R`Định thức khác không bảo đảm ma trận nghịch đảo tồn tại, và nó là số ta sẽ chia cho.` },
          { claim: R`Vậy $A^{-1}=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$.`, why: R`Đổi chỗ $2$ và $3$, đổi dấu $1$ và $5$, rồi chia cho định thức bằng $1$, và tích $AA^{-1}$ ra ma trận đơn vị.` },
        ],
        ket: R`Ma trận nghịch đảo là $\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$.`,
        checks: [{ expr: "Matrix([[2,1],[5,3]]).inv()", expect: "Matrix([[3,-1],[-5,2]])" }],
      },
      loi: "Đổi dấu nhầm phần tử trên đường chéo chính, hoặc quên chia cho định thức.",
      ungDung: "Giải ngược một phép mã hóa bằng ma trận, và tìm lượng hàng cần sản xuất khi biết nhu cầu trong mô hình đầu vào đầu ra.",
      kyNang: "Nhớ một quy tắc thao tác ngắn, và luôn kiểm tra lại bằng phép nhân.",
      luyen: {
        kind: "luyen",
        prompt: R`Tìm ma trận nghịch đảo của $B=\begin{pmatrix}4&7\\2&6\end{pmatrix}$.`,
        think: R`Tính định thức trước, rồi áp dụng quy tắc đổi chỗ, đổi dấu và chia cho định thức.`,
        answer: R`Ma trận nghịch đảo là $\frac1{10}\begin{pmatrix}6&-7\\-2&4\end{pmatrix}$.`,
        steps: [
          { claim: R`Định thức là $4\cdot 6-7\cdot 2=10$.`, why: R`Tích đường chéo chính trừ tích đường chéo phụ cho định thức của ma trận cấp hai.` },
          { claim: R`Vậy $B^{-1}=\frac1{10}\begin{pmatrix}6&-7\\-2&4\end{pmatrix}$.`, why: R`Đổi chỗ $4$ và $6$, đổi dấu $7$ và $2$, rồi chia mọi phần tử cho $10$.` },
        ],
        checks: [{ expr: "Matrix([[4,7],[2,6]]).inv()", expect: "Matrix([[6,-7],[-2,4]])/10" }],
      },
    },
    {
      name: "Giá trị riêng và vectơ riêng của ma trận cấp hai",
      nhanDang: R`Cho ma trận cấp hai bất kì, đề hỏi giá trị riêng $\lambda$ và vectơ riêng $v$ thỏa $Av=\lambda v$.`,
      phuongPhap: R`Giải phương trình đặc trưng $\det(A-\lambda I)=0$, với ma trận cấp hai là $\lambda^2-(\operatorname{tr}A)\lambda+\det A=0$. Với mỗi $\lambda$, giải hệ $(A-\lambda I)v=0$ để tìm vectơ riêng khác không. Kiểm tra: tổng các giá trị riêng bằng vết, tích bằng định thức.`,
      viDu: {
        prompt: R`Tìm giá trị riêng và vectơ riêng của $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$.`,
        steps: [
          { claim: R`Phương trình đặc trưng là $\lambda^2-7\lambda+10=0$, nên $\lambda=2$ hoặc $\lambda=5$.`, why: R`Vết bằng $7$ và định thức bằng $10$, nên hai giá trị riêng có tổng $7$ và tích $10$.` },
          { claim: R`Với $\lambda=5$, hệ $-x+y=0$ cho $v=(1;1)$; với $\lambda=2$, hệ $2x+y=0$ cho $v=(1;-2)$.`, why: R`Ma trận $A-\lambda I$ suy biến nên hai phương trình của hệ tỉ lệ, chỉ cần giải một phương trình.` },
        ],
        ket: R`Giá trị riêng $5$ với vectơ riêng $(1;1)$, giá trị riêng $2$ với vectơ riêng $(1;-2)$.`,
        checks: [
          { expr: "Matrix([[4,1],[2,3]])*Matrix([1,1])", expect: "5*Matrix([1,1])" },
          { expr: "Matrix([[4,1],[2,3]])*Matrix([1,-2])", expect: "2*Matrix([1,-2])" },
        ],
      },
      loi: "Lấy vectơ không làm vectơ riêng, hoặc giải hệ với ma trận A thay vì A trừ lambda I.",
      ungDung: "Tìm trạng thái ổn định của chuỗi Markov, phân tích dao động của kết cấu, và nén dữ liệu bằng phân tích thành phần chính.",
      kyNang: "Biến bài toán tìm hướng đặc biệt thành một phương trình bậc hai, và kiểm tra bằng vết và định thức.",
      luyen: {
        kind: "luyen",
        prompt: R`Tìm giá trị riêng và vectơ riêng của $B=\begin{pmatrix}2&1\\1&2\end{pmatrix}$.`,
        think: R`Vết bằng $4$, định thức bằng $3$. Giải phương trình đặc trưng, rồi giải hệ cho từng giá trị riêng.`,
        answer: R`Giá trị riêng $3$ với vectơ riêng $(1;1)$, giá trị riêng $1$ với vectơ riêng $(1;-1)$.`,
        steps: [
          { claim: R`Phương trình đặc trưng $\lambda^2-4\lambda+3=0$ cho $\lambda=1$ hoặc $\lambda=3$.`, why: R`Hai số có tổng bằng vết $4$ và tích bằng định thức $3$ là $1$ và $3$.` },
          { claim: R`Với $\lambda=3$ được $v=(1;1)$; với $\lambda=1$ được $v=(1;-1)$.`, why: R`Hệ $-x+y=0$ cho hướng $(1;1)$, hệ $x+y=0$ cho hướng $(1;-1)$, và hai hướng này vuông góc vì ma trận đối xứng.` },
        ],
        checks: [
          { expr: "Matrix([[2,1],[1,2]])*Matrix([1,1])", expect: "3*Matrix([1,1])" },
          { expr: "Matrix([[2,1],[1,2]])*Matrix([1,-1])", expect: "Matrix([1,-1])" },
        ],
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
