import type { GradeBook, GradeDrill } from "./types.ts";
import { luyen } from "./types.ts";

const R = String.raw;

/** Bài luyện thứ tư của lớp 8: đổi dạng, có biến đại số hoặc vận dụng, khác ba bài đầu. */
const thuTu: Record<string, GradeDrill> = {
  "phan-thuc": { ...luyen(R`Hà rút gọn $\frac{x+4}{x}=4$ bằng cách gạch $x$ ở tử và ở mẫu. Lỗi sai nằm ở đâu?`, R`Chỉ được rút nhân tử chung của cả tử và mẫu, còn $x$ ở tử là một số hạng, không phải nhân tử.`, [{ expr: "Rational(5+4,5)", expect: "9/5" }], R`Tại $x=5$, phân thức bằng $\frac{9}{5}$ chứ không bằng $4$. Chỉ rút được nhân tử chung, không rút được số hạng.`), ask: { kind: "choice", options: [R`Phải gạch cả số $4$, được kết quả $\frac{1}{4}$.`, R`Chỉ được rút nhân tử chung của cả tử và mẫu, còn $x$ ở tử là một số hạng, không phải nhân tử.`, R`Không có lỗi, vì $x\neq0$ nên gạch được.`], correct: 1 } },
  "ham-bac-nhat": luyen(R`Đường thẳng $y=ax+3$ đi qua điểm $A(2;7)$. Tìm hệ số góc $a$.`, R`Hệ số góc bằng $a=2$.`, [{ expr: "solve(a*2+3-7, a)[0]", expect: "2" }], R`Thay $x=2$, $y=7$ vào được $2a+3=7$, nên $2a=4$ và $a=2$.`),
  "lap-pt": luyen(R`Hai kho có tổng cộng $120$ tấn gạo. Chuyển $10$ tấn từ kho I sang kho II thì kho II có gấp đôi kho I. Ban đầu kho I có bao nhiêu tấn?`, R`Ban đầu kho I có $50$ tấn.`, [{ expr: "solve(120-x+10-2*(x-10), x)[0]", expect: "50" }], R`Gọi kho I có $x$ tấn thì kho II có $120-x$ tấn, và $120-x+10=2(x-10)$, suy ra $x=50$. Thử lại: $40$ và $80$.`),
  "ti-so-dong-dang": luyen(R`Tam giác $ABC$ đồng dạng với tam giác $DEF$ với $AB=6$, $DE=9$, $BC=x$ và $EF=15$. Tìm $x$.`, R`Độ dài $BC$ bằng $x=10$.`, [{ expr: "solve(x/15-Rational(6,9), x)[0]", expect: "10" }], R`Các cạnh tương ứng tỉ lệ nên $\frac{x}{15}=\frac{6}{9}=\frac{2}{3}$. Suy ra $x=15\cdot\frac{2}{3}=10$.`),
  "pitago": luyen(R`Tam giác vuông có hai cạnh góc vuông là $x$ và $x+7$, cạnh huyền bằng $13$. Tìm $x$.`, R`Giá trị $x$ bằng $5$.`, [{ expr: "Max(*solve(x**2+(x+7)**2-13**2, x))", expect: "5" }], R`Theo Pythagore, $x^2+(x+7)^2=169$, rút gọn thành $x^2+7x-60=0$, tức $(x-5)(x+12)=0$. Vì $x>0$ nên $x=5$.`),
  "binh-hanh": luyen(R`Hình thoi có diện tích $96$ và một đường chéo bằng $12$. Tính độ dài cạnh hình thoi.`, R`Cạnh hình thoi bằng $10$.`, [{ expr: "sqrt((12/2)**2+(2*96/12/2)**2)", expect: "10" }], R`Đường chéo kia dài $2\cdot96:12=16$. Hai đường chéo vuông góc tại trung điểm nên cạnh là $\sqrt{6^2+8^2}=10$.`),
  "chop-deu": luyen(R`Hình chóp tứ giác đều có chiều cao bằng cạnh đáy $a$ và thể tích bằng $72$. Tìm $a$.`, R`Cạnh đáy bằng $a=6$.`, [{ expr: "(3*72)**Rational(1,3)", expect: "6" }], R`Thể tích là $\frac{1}{3}a^2\cdot a=\frac{a^3}{3}=72$, nên $a^3=216$ và $a=6$.`),
  "thales": luyen(R`Trong tam giác $ABC$, đường thẳng $MN$ song song $BC$ với $M$ thuộc $AB$, $N$ thuộc $AC$. Biết $AM=x$, $MB=x+4$, $AN=3$ và $NC=5$. Tìm $x$.`, R`Độ dài $AM$ bằng $x=6$.`, [{ expr: "solve(x*5-3*(x+4), x)[0]", expect: "6" }], R`Theo Thalès, $\frac{AM}{MB}=\frac{AN}{NC}$ nên $\frac{x}{x+4}=\frac{3}{5}$. Suy ra $5x=3x+12$ và $x=6$.`),
  "duong-trung-binh": luyen(R`Tam giác $ABC$ có $M$, $N$ lần lượt là trung điểm của $AB$, $AC$. Biết $MN=2x+1$ và $BC=5x-2$. Tìm $x$.`, R`Giá trị $x$ bằng $4$.`, [{ expr: "solve(5*x-2-2*(2*x+1), x)[0]", expect: "4" }], R`Đường trung bình $MN$ bằng nửa $BC$ nên $5x-2=2(2x+1)$, tức $x=4$. Khi đó $MN=9$ và $BC=18$.`),
  "phan-giac": luyen(R`Trong tam giác $ABC$, phân giác $AD$ có $DB=x$, $DC=x+4$, $AB=9$ và $AC=15$. Tìm $x$.`, R`Độ dài $DB$ bằng $x=6$.`, [{ expr: "solve(15*x-9*(x+4), x)[0]", expect: "6" }], R`Tính chất phân giác cho $\frac{DB}{DC}=\frac{AB}{AC}$, tức $\frac{x}{x+4}=\frac{9}{15}$. Suy ra $15x=9x+36$ và $x=6$.`),
  "xs-ti-so": luyen(R`Chọn ngẫu nhiên một số nguyên từ $1$ đến $30$. Xác suất để số đó chia hết cho $3$ hoặc chia hết cho $5$ bằng bao nhiêu?`, R`Xác suất bằng $\frac{7}{15}$.`, [{ expr: "Rational(10+6-2,30)", expect: "7/15" }], R`Có $10$ số chia hết cho $3$ và $6$ số chia hết cho $5$, trong đó $2$ số chia hết cho cả hai được đếm hai lần. Có $14$ số thuận lợi, xác suất là $\frac{14}{30}=\frac{7}{15}$.`),
  "xs-thuc-nghiem-8": luyen(R`Một xạ thủ bắn $50$ phát, trúng $42$ phát. Sau khi bắn thêm $50$ phát nữa, xác suất thực nghiệm bắn trúng của cả $100$ phát là $0{,}9$. Trong $50$ phát thêm đó, xạ thủ trúng bao nhiêu phát?`, R`Xạ thủ trúng thêm $48$ phát.`, [{ expr: "Rational(9,10)*100-42", expect: "48" }], R`Cả $100$ phát trúng $0{,}9\cdot100=90$ phát. Vì $42$ phát đã trúng ở lượt đầu nên lượt sau trúng $90-42=48$ phát.`),
  "pt-tich": luyen(R`Giải phương trình $x^3-4x=0$.`, R`Nghiệm là $x=0$, $x=2$ và $x=-2$.`, [{ expr: "factor(x**3-4*x)", expect: "x*(x-2)*(x+2)" }], R`Đặt nhân tử chung: $x(x^2-4)=x(x-2)(x+2)=0$. Mỗi nhân tử bằng $0$ cho một nghiệm.`),
  "pt-mau": { ...luyen(R`Một bạn giải $\frac{x^2}{x-3}=\frac{9}{x-3}$ được $x=3$ hoặc $x=-3$ rồi kết luận cả hai đều là nghiệm. Lỗi sai nằm ở đâu?`, R`Điều kiện là $x\neq3$ nên phải loại $x=3$, phương trình chỉ có nghiệm $x=-3$.`, [{ expr: "Min(*solve(x**2-9, x))", expect: "-3" }], R`Khử mẫu cho $x^2=9$, tức $x=\pm3$. Nhưng $x=3$ làm mẫu bằng $0$ nên bị loại, chỉ còn $x=-3$.`), ask: { kind: "choice", options: [R`Điều kiện là $x\neq3$ nên phải loại $x=3$, phương trình chỉ có nghiệm $x=-3$.`, R`Phải loại $x=-3$ và giữ $x=3$.`, R`Không có lỗi, vì cả hai giá trị đều thỏa $x^2=9$.`], correct: 0 } },
};

/** Thêm bài luyện thứ tư cho mỗi bài học còn đúng ba bài luyện. */
export function withFourthDrill(book: GradeBook): GradeBook {
  return {
    ...book,
    chapters: book.chapters.map((chapter) => ({
      ...chapter,
      lessons: chapter.lessons.map((lesson) => {
        const more = thuTu[lesson.id];
        return more && lesson.drills.length === 3 ? { ...lesson, drills: [...lesson.drills, more] } : lesson;
      }),
    })),
  };
}
