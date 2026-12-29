/** Bài bổ sung lớp 8 chuyển từ PR #29, đợt hai. Phần "vì sao" và "lỗi hay gặp" nằm ở explainLop1_9Extra.ts. */
import type { GradeLesson } from "./types.ts";

const R = String.raw;

export const lapPt: GradeLesson = {
  id: "lap-pt",
  title: "Giải bài toán bằng cách lập phương trình",
  summary: "Chọn ẩn và đặt điều kiện cho ẩn. Biểu diễn các đại lượng chưa biết theo ẩn rồi lập phương trình từ mối quan hệ trong đề. Giải phương trình, đối chiếu điều kiện rồi trả lời.",
  examples: [
    {
      prompt: "Một hình chữ nhật có chiều dài hơn chiều rộng $4$ mét và chu vi $32$ mét. Tìm chiều rộng.",
      steps: [
        {
          claim: "Gọi chiều rộng là $x$ mét, với $x>0$. Chiều dài là $x+4$ mét.",
          why: "Chọn đại lượng cần tìm làm ẩn và biểu diễn đại lượng còn lại theo ẩn.",
        },
        {
          claim: "Chu vi cho phương trình $2(x+x+4)=32$, tức $4x+8=32$, nên $x=6$.",
          why: "Giá trị $6$ dương nên thỏa điều kiện của ẩn.",
        },
      ],
      ket: "Chiều rộng bằng $6$ mét.",
      checks: [{ expr: "Rational(32-8,4)", expect: "6" }, { expr: "2*(6+6+4)", expect: "32" }],
    },
    {
      prompt: "Một ô tô đi từ A đến B với vận tốc $50$ km/h, rồi quay về với vận tốc $40$ km/h. Tổng thời gian đi và về là $4{,}5$ giờ. Tính quãng đường AB.",
      steps: [
        {
          claim: R`Gọi quãng đường là $x$ km với $x>0$. Thời gian đi là $\frac{x}{50}$, thời gian về là $\frac{x}{40}$.`,
          why: "Thời gian bằng quãng đường chia cho vận tốc trên mỗi chiều.",
        },
        {
          claim: R`Lập phương trình $\frac{x}{50}+\frac{x}{40}=4{,}5$, nhân hai vế với $200$: $9x=900$, nên $x=100$.`,
          why: "Mẫu chung của $50$ và $40$ là $200$, khử mẫu cho phương trình bậc nhất.",
        },
      ],
      ket: "Quãng đường AB dài $100$ km.",
      checks: [{ expr: "solve(x/50+x/40-Rational(9,2), x)[0]", expect: "100" }],
    },
  ],
  drills: [
    {
      prompt: "Hai số có tổng $45$, số thứ nhất gấp đôi số thứ hai. Tìm số thứ hai.",
      answer: "Số thứ hai bằng $15$.",
      checks: [{ expr: "Rational(45,3)", expect: "15" }],
      why: "Gọi số thứ hai là $x$ thì $2x+x=45$, nên $x=15$.",
      stars: 1,
      ask: { kind: "number", value: 15, tolerance: 0.001 },
    },
    {
      prompt: "Một xe đi từ $A$ đến $B$ với vận tốc $40$ kilômét trên giờ và trở về với vận tốc $60$ kilômét trên giờ, tổng thời gian là $5$ giờ. Quãng đường $AB$ dài bao nhiêu kilômét?",
      answer: "Quãng đường dài $120$ kilômét.",
      checks: [{ expr: "5/(Rational(1,40)+Rational(1,60))", expect: "120" }],
      why: R`Gọi quãng đường là $x$ thì $\frac{x}{40}+\frac{x}{60}=5$, tức $\frac{5x}{120}=5$, nên $x=120$.`,
      stars: 1,
      ask: { kind: "number", value: 120, tolerance: 0.001 },
    },
    {
      prompt: "Tuổi mẹ gấp $3$ lần tuổi con. Sau $10$ năm, tuổi mẹ gấp $2$ lần tuổi con. Hiện nay con bao nhiêu tuổi?",
      answer: "Hiện nay con $10$ tuổi.",
      checks: [{ expr: "2*10-10", expect: "10" }, { expr: "3*10+10-2*(10+10)", expect: "0" }],
      why: "Gọi tuổi con là $x$ thì $3x+10=2(x+10)$, suy ra $x=10$.",
      stars: 2,
      ask: { kind: "number", value: 10, tolerance: 0.001 },
    },
    {
      prompt: "Hai kho có tổng cộng $120$ tấn gạo. Chuyển $10$ tấn từ kho I sang kho II thì kho II có gấp đôi kho I. Ban đầu kho I có bao nhiêu tấn?",
      answer: "Ban đầu kho I có $50$ tấn.",
      checks: [{ expr: "solve(120-x+10-2*(x-10), x)[0]", expect: "50" }],
      why: "Gọi kho I có $x$ tấn thì kho II có $120-x$ tấn, và $120-x+10=2(x-10)$, suy ra $x=50$. Thử lại: $40$ và $80$.",
      stars: 3,
      ask: { kind: "number", value: 50, tolerance: 0.001 },
    },
    {
      prompt: "Tuổi cha hơn tuổi con $28$ tuổi; sau $5$ năm tuổi cha gấp $3$ lần tuổi con. Lan gọi tuổi con hiện nay là $x$ và lập phương trình $x+28+5=3x+5$. Chọn nhận xét đúng.",
      answer: "Vế phải phải là $3(x+5)$, nên $x+33=3x+15$ và $x=9$.",
      why: R`Sau $5$ năm tuổi con là $x+5$, nên tuổi cha gấp $3$ lần là $3(x+5)$, không phải $3x+5$. Giải $x+33=3x+15$ được $x=9$. Thử lại: con $14$ tuổi, cha $42$ tuổi, và $42=3\cdot14$.`,
      checks: [{ expr: "solve(x+28+5-3*(x+5), x)[0]", expect: "9" }],
      stars: 3,
      ask: {
        kind: "choice",
        options: [
          "Lan lập đúng phương trình nên con hiện nay $14$ tuổi.",
          "Vế phải phải là $3(x+5)$, nên $x+33=3x+15$ và $x=9$.",
          "Tuổi cha sau $5$ năm phải là $x+28-5$, nên $x=4$.",
        ],
        correct: 1,
      },
    },
  ],
  titleEn: "Solving word problems with an equation",
};

export const thales: GradeLesson = {
  id: "thales",
  title: "Định lí Thalès",
  summary: "Nếu một đường thẳng song song với một cạnh của tam giác và cắt hai cạnh còn lại thì nó định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ. Định lí đảo: nếu đường thẳng cắt hai cạnh và định ra các đoạn tương ứng tỉ lệ thì nó song song với cạnh còn lại.",
  examples: [
    {
      prompt: "Trong tam giác $ABC$, đường thẳng song song với $BC$ cắt $AB$ tại $M$ và $AC$ tại $N$. Biết $AM=4$, $MB=6$ và $AN=6$. Tính $NC$.",
      steps: [
        {
          claim: R`Theo định lí Thalès, $\frac{AM}{MB}=\frac{AN}{NC}$.`,
          why: "Đường thẳng $MN$ song song với $BC$ nên chia hai cạnh theo cùng một tỉ số.",
        },
        {
          claim: R`Thay số: $\frac{4}{6}=\frac{6}{NC}$, suy ra $NC=\frac{6\cdot 6}{4}=9$.`,
          why: "Dùng tích chéo của tỉ lệ thức để tìm số hạng chưa biết.",
        },
      ],
      ket: "Độ dài $NC$ bằng $9$.",
      checks: [{ expr: "Rational(6*6,4)", expect: "9" }],
    },
    {
      prompt: "Để đo chiều cao một cây, người ta cắm cọc cao $2$ m. Bóng cọc dài $1{,}5$ m, cùng lúc đó bóng cây dài $9$ m. Cây cao bao nhiêu?",
      steps: [
        {
          claim: "Tia nắng song song, nên tam giác tạo bởi cọc và bóng cọc đồng dạng với tam giác tạo bởi cây và bóng cây.",
          why: "Hai tam giác vuông có góc tạo bởi tia nắng và mặt đất bằng nhau.",
        },
        {
          claim: R`Lập tỉ lệ $\frac{h}{9}=\frac{2}{1{,}5}$, nên $h=9\cdot\frac{4}{3}=12$ m.`,
          why: "Chiều cao chia cho độ dài bóng là như nhau với mọi vật đứng thẳng cùng một lúc.",
        },
      ],
      ket: "Cây cao $12$ m.",
      checks: [{ expr: "9*2/Rational(3,2)", expect: "12" }],
    },
  ],
  drills: [
    {
      prompt: "Đường thẳng song song với $BC$ cắt $AB$, $AC$ tại $M$, $N$. Biết $AM=3$, $AB=9$ và $AC=12$. Tính $AN$.",
      answer: "Độ dài $AN$ bằng $4$.",
      checks: [{ expr: "Rational(3,9)*12", expect: "4" }],
      why: R`Ta có $\frac{AM}{AB}=\frac{AN}{AC}$, nên $AN=\frac{3}{9}\cdot 12=4$.`,
      stars: 1,
      ask: { kind: "number", value: 4, tolerance: 0.001 },
    },
    {
      prompt: "Biết $AM=2$, $MB=4$, $AN=3$ và $NC=6$. Đường thẳng $MN$ có song song với $BC$ không?",
      answer: "Có, vì hai tỉ số bằng nhau.",
      checks: [{ expr: "Rational(2,4)-Rational(3,6)", expect: "0" }],
      why: R`Ta có $\frac{2}{4}=\frac{3}{6}$, nên theo định lí Thalès đảo thì $MN$ song song với $BC$.`,
      stars: 1,
    },
    {
      prompt: "Bóng của một cây cột cao $2$ mét dài $3$ mét. Cùng lúc đó bóng của một cái cây dài $12$ mét. Cây cao bao nhiêu mét?",
      answer: "Cây cao $8$ mét.",
      checks: [{ expr: "Rational(2,3)*12", expect: "8" }],
      why: R`Chiều cao và bóng tỉ lệ với nhau: $\frac{2}{3}=\frac{h}{12}$, nên $h=8$.`,
      stars: 2,
      ask: { kind: "number", value: 8, tolerance: 0.001 },
    },
    {
      prompt: "Trong tam giác $ABC$, đường thẳng $MN$ song song $BC$ với $M$ thuộc $AB$, $N$ thuộc $AC$. Biết $AM=x$, $MB=x+4$, $AN=3$ và $NC=5$. Tìm $x$.",
      answer: "Độ dài $AM$ bằng $x=6$.",
      checks: [{ expr: "solve(x*5-3*(x+4), x)[0]", expect: "6" }],
      why: R`Theo Thalès, $\frac{AM}{MB}=\frac{AN}{NC}$ nên $\frac{x}{x+4}=\frac{3}{5}$. Suy ra $5x=3x+12$ và $x=6$.`,
      stars: 3,
      ask: { kind: "number", value: 6, tolerance: 0.001 },
    },
    {
      prompt: R`Đường thẳng song song với $BC$ cắt $AB$, $AC$ tại $M$, $N$ với $AM=2$, $MB=3$, $AN=4$. Lan viết $\frac{AM}{MB}=\frac{AN}{AC}$ nên $AC=6$. Chọn nhận xét đúng.`,
      answer: R`Phải là $\frac{AM}{MB}=\frac{AN}{NC}$, nên $NC=6$, $AC=10$.`,
      why: R`Theo định lí Thalès, $\frac{AM}{MB}=\frac{AN}{NC}$ nên $NC=\frac{4\cdot3}{2}=6$ và $AC=AN+NC=10$. Lan ghép $MB$ với toàn bộ $AC$ thay vì với đoạn $NC$. Kiểm tra: $\frac{AM}{AB}=\frac{2}{5}=\frac{4}{10}=\frac{AN}{AC}$.`,
      checks: [
        { expr: "solve(Rational(2,3)-4/x, x)[0]", expect: "6" },
        { expr: "4+solve(Rational(2,3)-4/x, x)[0]", expect: "10" },
      ],
      stars: 3,
      ask: {
        kind: "choice",
        options: [
          R`Phải là $\frac{AM}{MB}=\frac{NC}{AN}$, nên $NC=\frac{8}{3}$.`,
          R`Phải là $\frac{AM}{MB}=\frac{AN}{NC}$, nên $NC=6$, $AC=10$.`,
          "Lan đúng, vì $AN$ ứng với $AM$ nên $AC$ ứng với $MB$.",
        ],
        correct: 1,
      },
    },
  ],
  figure: "triangle",
  titleEn: "The Thales theorem",
};

export const duongTrungBinh: GradeLesson = {
  id: "duong-trung-binh",
  title: "Đường trung bình của tam giác",
  summary: "Đường trung bình của tam giác là đoạn thẳng nối trung điểm hai cạnh. Nó song song với cạnh thứ ba và dài bằng một nửa cạnh ấy.",
  examples: [
    {
      prompt: "Tam giác $ABC$ có $BC=10$. Gọi $M$, $N$ là trung điểm của $AB$ và $AC$. Tính $MN$.",
      steps: [
        {
          claim: "Đoạn $MN$ là đường trung bình của tam giác $ABC$.",
          why: "Hai điểm $M$ và $N$ là trung điểm của hai cạnh.",
        },
        { claim: R`Vậy $MN=\frac{1}{2}BC=5$.`, why: "Đường trung bình dài bằng một nửa cạnh thứ ba." },
      ],
      ket: "Độ dài $MN$ bằng $5$.",
      checks: [{ expr: "Rational(10,2)", expect: "5" }],
    },
    {
      prompt: "Hình thang $ABCD$ có đáy $AB=6$ cm và $CD=14$ cm. Tính độ dài đường trung bình của hình thang.",
      steps: [
        {
          claim: "Đường trung bình nối trung điểm hai cạnh bên và song song với hai đáy.",
          why: "Đây là định nghĩa đường trung bình của hình thang, tương tự với tam giác.",
        },
        {
          claim: R`Độ dài bằng nửa tổng hai đáy: $\frac{6+14}{2}=10$ cm.`,
          why: "Kẻ đường chéo chia hình thang thành hai tam giác, mỗi đoạn là đường trung bình của một tam giác.",
        },
      ],
      ket: "Đường trung bình dài $10$ cm.",
      checks: [{ expr: "(6+14)/2", expect: "10" }],
    },
  ],
  drills: [
    {
      prompt: "Đường trung bình ứng với cạnh đáy dài $14$ thì dài bao nhiêu?",
      answer: "Đường trung bình dài $7$.",
      checks: [{ expr: "Rational(14,2)", expect: "7" }],
      why: "Đường trung bình bằng một nửa cạnh mà nó song song.",
      stars: 1,
      ask: { kind: "number", value: 7, tolerance: 0.001 },
    },
    {
      prompt: "Đường trung bình dài $6$. Cạnh song song với nó dài bao nhiêu?",
      answer: "Cạnh đó dài $12$.",
      checks: [{ expr: "6*2", expect: "12" }],
      why: "Cạnh thứ ba dài gấp đôi đường trung bình.",
      stars: 1,
      ask: { kind: "number", value: 12, tolerance: 0.001 },
    },
    {
      prompt: "Tam giác có ba cạnh $6$, $8$ và $10$. Tam giác tạo bởi ba đường trung bình có chu vi bằng bao nhiêu?",
      answer: "Chu vi bằng $12$.",
      checks: [{ expr: "Rational(6+8+10,2)", expect: "12" }],
      why: "Mỗi đường trung bình bằng nửa một cạnh, nên chu vi bằng nửa chu vi tam giác ban đầu.",
      stars: 2,
      ask: { kind: "number", value: 12, tolerance: 0.001 },
    },
    {
      prompt: "Tam giác $ABC$ có $M$, $N$ lần lượt là trung điểm của $AB$, $AC$. Biết $MN=2x+1$ và $BC=5x-2$. Tìm $x$.",
      answer: "Giá trị $x$ bằng $4$.",
      checks: [{ expr: "solve(5*x-2-2*(2*x+1), x)[0]", expect: "4" }],
      why: "Đường trung bình $MN$ bằng nửa $BC$ nên $5x-2=2(2x+1)$, tức $x=4$. Khi đó $MN=9$ và $BC=18$.",
      stars: 3,
      ask: { kind: "number", value: 4, tolerance: 0.001 },
    },
    {
      prompt: R`Tam giác $ABC$ có $AB=10$, $AC=14$, $BC=16$; $M$, $N$ lần lượt là trung điểm của $AB$, $AC$. Tú tính $MN=\frac{10+14}{2}=12$. Chọn nhận xét đúng.`,
      answer: R`Đường trung bình $MN$ bằng nửa cạnh thứ ba nên $MN=\frac{16}{2}=8$.`,
      why: R`Đường trung bình $MN$ song song với $BC$ và bằng nửa $BC$, nên $MN=\frac{16}{2}=8$. Độ dài $MN$ không phụ thuộc $AB$ và $AC$. Con số $20$ là nửa chu vi tam giác $ABC$, còn $12$ không có ý nghĩa gì ở đây.`,
      checks: [{ expr: "Rational(16,2)", expect: "8" }],
      stars: 3,
      ask: {
        kind: "choice",
        options: [
          R`Đường trung bình $MN$ bằng nửa cạnh thứ ba nên $MN=\frac{16}{2}=8$.`,
          "Tú đúng, vì $MN$ nối hai trung điểm nên bằng trung bình hai cạnh đó.",
          R`Phải là $MN=\frac{10+14+16}{2}=20$.`,
        ],
        correct: 0,
      },
    },
  ],
  figure: "triangle",
  titleEn: "The midsegment of a triangle",
};

export const phanGiac: GradeLesson = {
  id: "phan-giac",
  title: "Tính chất đường phân giác của tam giác",
  summary: "Trong tam giác, đường phân giác của một góc chia cạnh đối diện thành hai đoạn thẳng tỉ lệ với hai cạnh kề hai đoạn ấy.",
  examples: [
    {
      prompt: "Tam giác $ABC$ có $AB=6$, $AC=9$ và $BC=10$. Đường phân giác của góc $A$ cắt $BC$ tại $D$. Tính $DB$ và $DC$.",
      steps: [
        {
          claim: R`Ta có $\frac{DB}{DC}=\frac{AB}{AC}=\frac{6}{9}=\frac{2}{3}$.`,
          why: "Đường phân giác chia cạnh đối diện theo tỉ số hai cạnh kề.",
        },
        {
          claim: "Chia $BC=10$ thành $5$ phần bằng nhau: $DB=4$ và $DC=6$.",
          why: "Tổng hai đoạn là $10$ và tỉ số là $2:3$, nên mỗi phần dài $2$.",
        },
      ],
      ket: "Độ dài $DB$ bằng $4$ và $DC$ bằng $6$.",
      checks: [{ expr: "Rational(10,5)*2", expect: "4" }, { expr: "Rational(10,5)*3", expect: "6" }],
    },
    {
      prompt: "Tam giác $ABC$ có $AB=4$, $AC=6$, phân giác góc $A$ cắt $BC$ tại $D$ với $BD=2$. Tính $DC$ và $BC$.",
      steps: [
        {
          claim: R`Theo tính chất đường phân giác: $\frac{DB}{DC}=\frac{AB}{AC}=\frac{4}{6}$.`,
          why: "Phân giác chia cạnh đối diện thành hai đoạn tỉ lệ với hai cạnh kề.",
        },
        {
          claim: R`Từ đó $DC=2\cdot\frac{6}{4}=3$, và $BC=2+3=5$.`,
          why: "Điểm $D$ nằm giữa $B$ và $C$ nên $BC$ bằng tổng hai đoạn.",
        },
      ],
      ket: "Ta có $DC=3$ và $BC=5$.",
      checks: [{ expr: "2*Rational(6,4)", expect: "3" }],
    },
  ],
  drills: [
    {
      prompt: "Tam giác có $AB=4$ và $AC=8$. Phân giác góc $A$ cắt $BC$ tại $D$ với $DB=3$. Tính $DC$.",
      answer: "Độ dài $DC$ bằng $6$.",
      checks: [{ expr: "3*Rational(8,4)", expect: "6" }],
      why: R`Ta có $\frac{DB}{DC}=\frac{4}{8}$, nên $DC$ dài gấp đôi $DB$.`,
      stars: 1,
      ask: { kind: "number", value: 6, tolerance: 0.001 },
    },
    {
      prompt: "Tam giác có $AB=5$, $AC=5$ và $BC=8$. Phân giác góc $A$ cắt $BC$ tại $D$. Tính $DB$.",
      answer: "Độ dài $DB$ bằng $4$.",
      checks: [{ expr: "Rational(8,2)", expect: "4" }],
      why: "Hai cạnh kề bằng nhau nên $D$ là trung điểm của $BC$.",
      stars: 1,
      ask: { kind: "number", value: 4, tolerance: 0.001 },
    },
    {
      prompt: "Tam giác có $AB=6$, $AC=12$ và $BC=15$. Phân giác góc $A$ cắt $BC$ tại $D$. Tính $DC$.",
      answer: "Độ dài $DC$ bằng $10$.",
      checks: [{ expr: "Rational(15,3)*2", expect: "10" }],
      why: "Tỉ số $DB:DC$ là $6:12$, tức $1:2$, nên $DC$ chiếm hai phần ba của $15$.",
      stars: 2,
      ask: { kind: "number", value: 10, tolerance: 0.001 },
    },
    {
      prompt: "Trong tam giác $ABC$, phân giác $AD$ có $DB=x$, $DC=x+4$, $AB=9$ và $AC=15$. Tìm $x$.",
      answer: "Độ dài $DB$ bằng $x=6$.",
      checks: [{ expr: "solve(15*x-9*(x+4), x)[0]", expect: "6" }],
      why: R`Tính chất phân giác cho $\frac{DB}{DC}=\frac{AB}{AC}$, tức $\frac{x}{x+4}=\frac{9}{15}$. Suy ra $15x=9x+36$ và $x=6$.`,
      stars: 3,
      ask: { kind: "number", value: 6, tolerance: 0.001 },
    },
    {
      prompt: R`Tam giác $ABC$ có $AB=6$, $AC=9$, $BC=10$; $AD$ là phân giác của góc $A$ với $D$ thuộc $BC$. Lan viết $\frac{DB}{DC}=\frac{AC}{AB}$ và tìm $DB=6$. Chọn nhận xét đúng.`,
      answer: R`Phải là $\frac{DB}{DC}=\frac{AB}{AC}=\frac{2}{3}$, nên $DB=4$.`,
      why: R`Đoạn $DB$ đi với cạnh $AB$ và đoạn $DC$ đi với cạnh $AC$, nên $\frac{DB}{DC}=\frac{6}{9}=\frac{2}{3}$. Vì $DB+DC=10$ nên $DB=4$ và $DC=6$. Lan lấy ngược tỉ số nên được $DB=6$.`,
      checks: [{ expr: "solve(x/(10-x)-Rational(6,9), x)[0]", expect: "4" }],
      stars: 3,
      ask: {
        kind: "choice",
        options: [
          "Phân giác chia đôi $BC$, nên $DB=5$.",
          "Lan đúng, vì đoạn $DB$ phải đi với cạnh $AC$ nằm ở phía đối diện với nó.",
          R`Phải là $\frac{DB}{DC}=\frac{AB}{AC}=\frac{2}{3}$, nên $DB=4$.`,
        ],
        correct: 2,
      },
    },
  ],
  titleEn: "The angle bisector theorem",
};

export const xsTiSo: GradeLesson = {
  id: "xs-ti-so",
  title: "Xác suất của biến cố bằng tỉ số",
  summary: "Khi mọi kết quả của một phép thử có cùng khả năng xảy ra, xác suất của một biến cố bằng số kết quả thuận lợi chia cho tổng số kết quả có thể. Xác suất luôn nằm trong đoạn từ $0$ đến $1$.",
  examples: [
    {
      prompt: "Gieo một con xúc xắc cân đối. Tính xác suất được mặt có số chấm chẵn.",
      steps: [
        {
          claim: "Có $6$ kết quả có thể, cùng khả năng xảy ra.",
          why: "Xúc xắc cân đối nên sáu mặt có khả năng xuất hiện như nhau.",
        },
        {
          claim: R`Các mặt chẵn là $2$, $4$ và $6$, nên xác suất là $\frac{3}{6}=\frac{1}{2}$.`,
          why: "Có ba kết quả thuận lợi trong sáu kết quả có thể.",
        },
      ],
      ket: R`Xác suất bằng $\frac{1}{2}$.`,
      checks: [{ expr: "Rational(3,6)", expect: "Rational(1,2)" }],
    },
    {
      prompt: "Một hộp có $5$ bi đỏ, $3$ bi xanh và $2$ bi vàng. Lấy ngẫu nhiên một viên. Tính xác suất viên lấy ra không phải màu đỏ.",
      steps: [
        {
          claim: "Có $10$ viên bi đồng khả năng, trong đó $3+2=5$ viên không đỏ.",
          why: "Các kết quả thuận lợi là bi xanh hoặc bi vàng.",
        },
        {
          claim: R`Xác suất là $\frac{5}{10}=\frac{1}{2}$.`,
          why: "Cũng có thể tính bằng một trừ xác suất lấy được bi đỏ.",
        },
      ],
      ket: R`Xác suất bằng $\frac{1}{2}$.`,
      checks: [{ expr: "1-Rational(5,10)", expect: "Rational(1,2)" }],
    },
  ],
  drills: [
    {
      prompt: "Gieo một con xúc xắc cân đối. Xác suất được mặt có số chấm lớn hơn $4$ bằng bao nhiêu?",
      answer: R`Xác suất bằng $\frac{1}{3}$.`,
      checks: [{ expr: "Rational(2,6)", expect: "Rational(1,3)" }],
      why: "Các mặt lớn hơn $4$ là $5$ và $6$, tức hai kết quả thuận lợi trong sáu.",
      stars: 1,
      ask: { kind: "number", value: 0.3333333333333333, tolerance: 0.001 },
    },
    {
      prompt: "Hộp có $4$ thẻ ghi các số $1$, $2$, $3$, $4$. Rút ngẫu nhiên một thẻ. Xác suất rút được số lớn hơn $1$ bằng bao nhiêu?",
      answer: R`Xác suất bằng $\frac{3}{4}$.`,
      checks: [{ expr: "Rational(4-1,4)", expect: "Rational(3,4)" }],
      why: "Các số lớn hơn $1$ là $2$, $3$ và $4$, tức ba kết quả thuận lợi trong bốn.",
      stars: 1,
      ask: { kind: "number", value: 0.75, tolerance: 0.001 },
    },
    {
      prompt: "Lớp có $18$ bạn nam và $22$ bạn nữ. Chọn ngẫu nhiên một bạn. Xác suất chọn được bạn nữ bằng bao nhiêu?",
      answer: R`Xác suất bằng $\frac{11}{20}$.`,
      checks: [{ expr: "Rational(22,18+22)", expect: "Rational(11,20)" }],
      why: R`Có $22$ kết quả thuận lợi trong $40$ kết quả có thể, rút gọn được $\frac{11}{20}$.`,
      stars: 2,
      ask: { kind: "number", value: 0.55, tolerance: 0.001 },
    },
    {
      prompt: "Chọn ngẫu nhiên một số nguyên từ $1$ đến $30$. Xác suất để số đó chia hết cho $3$ hoặc chia hết cho $5$ bằng bao nhiêu?",
      answer: R`Xác suất bằng $\frac{7}{15}$.`,
      checks: [{ expr: "Rational(10+6-2,30)", expect: "7/15" }],
      why: R`Có $10$ số chia hết cho $3$ và $6$ số chia hết cho $5$, trong đó $2$ số chia hết cho cả hai được đếm hai lần. Có $14$ số thuận lợi, xác suất là $\frac{14}{30}=\frac{7}{15}$.`,
      stars: 3,
      ask: { kind: "number", value: 0.4666666666666667, tolerance: 0.001 },
    },
    {
      prompt: R`Gieo hai con xúc xắc cân đối. Bình nói có $11$ tổng khác nhau ($2$ đến $12$) nên xác suất được tổng bằng $7$ là $\frac{1}{11}$. Chọn nhận xét đúng.`,
      answer: R`Có $36$ cặp đồng khả năng, $6$ cặp có tổng $7$: xác suất $\frac{1}{6}$.`,
      why: R`Các tổng không đồng khả năng. Các kết quả đồng khả năng là $36$ cặp $(a;\ b)$, và tổng bằng $7$ có $6$ cặp: $(1;\ 6)$, $(2;\ 5)$, $(3;\ 4)$, $(4;\ 3)$, $(5;\ 2)$, $(6;\ 1)$. Xác suất bằng $\frac{6}{36}=\frac{1}{6}$.`,
      checks: [{ expr: "Rational(6,6*6)", expect: "1/6" }, { expr: "Rational(1,11)-Rational(6,36)", expect: "-5/66" }],
      stars: 3,
      ask: {
        kind: "choice",
        options: [
          "Bình đúng, vì mỗi tổng từ $2$ đến $12$ đều có cùng khả năng xảy ra như nhau.",
          R`Có $36$ cặp đồng khả năng, $6$ cặp có tổng $7$: xác suất $\frac{1}{6}$.`,
          R`Có $12$ khả năng nên xác suất bằng $\frac{1}{12}$.`,
        ],
        correct: 1,
      },
    },
  ],
  dataNote: "Số liệu giả định.",
  titleEn: "Probability as a ratio",
};

export const xsThucNghiem8: GradeLesson = {
  id: "xs-thuc-nghiem-8",
  title: "Xác suất thực nghiệm và xác suất lí thuyết",
  summary: "Xác suất thực nghiệm bằng số lần biến cố xảy ra chia cho số lần thử. Khi số lần thử càng lớn, xác suất thực nghiệm càng gần xác suất tính theo tỉ số.",
  examples: [
    {
      prompt: "Gieo một đồng xu cân đối $200$ lần, được $104$ lần mặt ngửa. Tính xác suất thực nghiệm của mặt ngửa và so với xác suất lí thuyết.",
      steps: [
        {
          claim: R`Xác suất thực nghiệm là $\frac{104}{200}=0{,}52$.`,
          why: "Lấy số lần được mặt ngửa chia cho tổng số lần gieo.",
        },
        {
          claim: R`Xác suất lí thuyết là $\frac{1}{2}=0{,}5$, hai số chênh nhau $0{,}02$.`,
          why: "Đồng xu cân đối có hai mặt đồng khả năng.",
        },
      ],
      ket: "Xác suất thực nghiệm bằng $0{,}52$, gần với xác suất lí thuyết $0{,}5$.",
      checks: [{ expr: "Rational(104,200)", expect: "Rational(13,25)" }],
    },
    {
      prompt: "Số liệu giả định. Một nhà máy kiểm tra $400$ sản phẩm thấy $12$ sản phẩm lỗi. Ước lượng số sản phẩm lỗi trong lô $5000$ sản phẩm.",
      steps: [
        {
          claim: R`Xác suất thực nghiệm của sản phẩm lỗi là $\frac{12}{400}=0{,}03$.`,
          why: "Tỉ lệ quan sát được trên mẫu lớn dùng làm ước lượng cho xác suất.",
        },
        {
          claim: R`Ước lượng số lỗi: $5000\cdot 0{,}03=150$ sản phẩm.`,
          why: "Nhân xác suất với số sản phẩm để được số lỗi dự kiến, chỉ là con số gần đúng.",
        },
      ],
      ket: "Lô hàng có khoảng $150$ sản phẩm lỗi.",
      checks: [{ expr: "5000*Rational(12,400)", expect: "150" }],
    },
  ],
  drills: [
    {
      prompt: "Gieo xúc xắc $60$ lần, được $12$ lần mặt $6$ chấm. Xác suất thực nghiệm của mặt $6$ chấm bằng bao nhiêu?",
      answer: R`Xác suất thực nghiệm bằng $\frac{1}{5}$.`,
      checks: [{ expr: "Rational(12,60)", expect: "Rational(1,5)" }],
      why: R`Lấy $12$ chia $60$ rồi rút gọn thành $\frac{1}{5}$.`,
      stars: 1,
      ask: { kind: "number", value: 0.2, tolerance: 0.001 },
    },
    {
      prompt: "Kiểm tra $500$ sản phẩm thấy $15$ sản phẩm lỗi. Xác suất thực nghiệm của sản phẩm lỗi bằng bao nhiêu phần trăm?",
      answer: R`Bằng $3\%$.`,
      checks: [{ expr: "Rational(15,500)*100", expect: "3" }],
      why: R`Ta có $\frac{15}{500}=0{,}03$, tức $3\%$.`,
      stars: 1,
    },
    {
      prompt: "Xác suất thực nghiệm của một biến cố là $0{,}3$ sau $200$ lần thử. Biến cố đã xảy ra bao nhiêu lần?",
      answer: "Biến cố đã xảy ra $60$ lần.",
      checks: [{ expr: "Rational(3,10)*200", expect: "60" }],
      why: "Số lần xảy ra bằng xác suất thực nghiệm nhân với số lần thử.",
      stars: 2,
      ask: { kind: "number", value: 60, tolerance: 0.001 },
    },
    {
      prompt: "Một xạ thủ bắn $50$ phát, trúng $42$ phát. Sau khi bắn thêm $50$ phát nữa, xác suất thực nghiệm bắn trúng của cả $100$ phát là $0{,}9$. Trong $50$ phát thêm đó, xạ thủ trúng bao nhiêu phát?",
      answer: "Xạ thủ trúng thêm $48$ phát.",
      checks: [{ expr: "Rational(9,10)*100-42", expect: "48" }],
      why: R`Cả $100$ phát trúng $0{,}9\cdot100=90$ phát. Vì $42$ phát đã trúng ở lượt đầu nên lượt sau trúng $90-42=48$ phát.`,
      stars: 3,
      ask: { kind: "number", value: 48, tolerance: 0.001 },
    },
    {
      prompt: "Gieo một đồng xu cân đối $10$ lần được $7$ lần sấp. Tú kết luận xác suất lí thuyết của mặt sấp là $0{,}7$. Chọn nhận xét đúng.",
      answer: "Xác suất thực nghiệm là $0{,}7$; xác suất lí thuyết là $0{,}5$.",
      why: R`Xác suất thực nghiệm là $\frac{7}{10}=0{,}7$, tính từ kết quả đã gieo. Xác suất lí thuyết của đồng xu cân đối là $\frac{1}{2}$, vì hai mặt đồng khả năng. Hai số chỉ gần nhau hơn khi số lần gieo lớn.`,
      checks: [{ expr: "Rational(7,10)", expect: "7/10" }, { expr: "Rational(1,2)", expect: "1/2" }],
      stars: 3,
      ask: {
        kind: "choice",
        options: [
          "Xác suất thực nghiệm là $0{,}7$; xác suất lí thuyết là $0{,}5$.",
          "Cả hai xác suất đều bằng $0{,}7$, vì đã gieo $10$ lần.",
          R`Xác suất lí thuyết là $\frac{7}{3}$, bằng số lần sấp chia số lần ngửa.`,
        ],
        correct: 0,
      },
    },
  ],
  dataNote: "Số liệu giả định.",
  titleEn: "Experimental and theoretical probability",
};
