import type { GradeBook, GradeDrill } from "./types.ts";
import { luyen } from "./types.ts";

const R = String.raw;

/** Bài luyện thứ tư của lớp 7: đổi dạng, có biến đại số hoặc vận dụng, khác ba bài đầu. */
const thuTu: Record<string, GradeDrill> = {
  "huu-ti-bai": { ...luyen(R`Nam tính $\frac{1}{2}+\frac{1}{3}=\frac{2}{5}$. Lỗi sai nằm ở đâu?`, R`Phải quy đồng mẫu: $\frac{1}{2}+\frac{1}{3}=\frac{3}{6}+\frac{2}{6}=\frac{5}{6}$.`, [{ expr: "Rational(1,2)+Rational(1,3)", expect: "5/6" }], R`Hai phân số khác mẫu phải quy đồng trước khi cộng, nên tổng đúng là $\frac{5}{6}$. Không được cộng tử với tử và mẫu với mẫu.`), ask: { kind: "choice", options: [R`Phải nhân hai phân số, kết quả là $\frac{1}{6}$.`, R`Phải quy đồng mẫu: $\frac{1}{2}+\frac{1}{3}=\frac{3}{6}+\frac{2}{6}=\frac{5}{6}$.`, R`Không có lỗi, vì $\frac{2}{5}$ là kết quả đúng.`], correct: 1 } },
  "so-thuc": luyen(R`Tìm số $x\ge 0$ thỏa $\sqrt{x}+3=7$.`, R`Số cần tìm là $x=16$.`, [{ expr: "solve(sqrt(x)+3-7, x)[0]", expect: "16" }], R`Chuyển $3$ sang vế phải được $\sqrt{x}=4$. Căn bậc hai số học bằng $4$ thì $x=4^2=16$.`),
  "ti-le-thuc": luyen(R`Tìm $x$ biết $\frac{x+1}{4}=\frac{9}{6}$.`, R`Giá trị $x$ bằng $5$.`, [{ expr: "solve((x+1)*6-4*9, x)[0]", expect: "5" }], R`Nhân chéo được $6(x+1)=4\cdot9=36$, nên $x+1=6$ và $x=5$.`),
  "dai-luong-ti-le": luyen(R`Ba người làm xong một công việc trong $10$ ngày. Sau $2$ ngày làm, có thêm $3$ người cùng năng suất đến làm tiếp. Cả nhóm làm nốt phần việc còn lại trong bao nhiêu ngày?`, R`Cả nhóm làm nốt trong $4$ ngày.`, [{ expr: "(3*10-3*2)/(3+3)", expect: "4" }], R`Cả việc cần $3\cdot10=30$ người-ngày, đã làm $3\cdot2=6$, còn $24$. Với $6$ người thì cần $24:6=4$ ngày.`),
  "gia-tri-bt": luyen(R`Tính giá trị của $2x^2-3xy+y^2$ khi $x=2$ và $y=-1$.`, R`Giá trị bằng $15$.`, [{ expr: "2*2**2-3*2*(-1)+(-1)**2", expect: "15" }], R`Thay vào được $2\cdot4-3\cdot2\cdot(-1)+1=8+6+1=15$. Chú ý dấu của $y$ khi nhân.`),
  "tong-goc": luyen(R`Trong tam giác $ABC$, góc $A$ gấp đôi góc $B$ và góc $C$ gấp ba góc $B$. Tính góc $B$.`, R`Góc $B$ bằng $30^\circ$.`, [{ expr: "180/(2+1+3)", expect: "30" }], R`Gọi góc $B$ là $x$ thì $2x+x+3x=180^\circ$, nên $6x=180^\circ$ và $x=30^\circ$.`),
  "bang-nhau": luyen(R`Tam giác $ABC$ bằng tam giác $DEF$ với $A\leftrightarrow D$, $B\leftrightarrow E$, $C\leftrightarrow F$. Biết $AB=5$, $BC=7$ và chu vi tam giác $DEF$ bằng $20$. Tính $DF$.`, R`Độ dài $DF$ bằng $8$.`, [{ expr: "20-5-7", expect: "8" }], R`Hai tam giác bằng nhau nên chu vi bằng nhau, suy ra $AC=20-5-7=8$. Cạnh $DF$ tương ứng với $AC$ nên $DF=8$.`),
  "can-deu": luyen(R`Tam giác cân có mỗi góc ở đáy gấp đôi góc ở đỉnh. Tính góc ở đỉnh.`, R`Góc ở đỉnh bằng $36^\circ$.`, [{ expr: "180/(1+2+2)", expect: "36" }], R`Gọi góc ở đỉnh là $x$ thì hai góc đáy mỗi góc $2x$, nên $x+2x+2x=180^\circ$. Suy ra $5x=180^\circ$ và $x=36^\circ$.`),
  "doan-thang": luyen(R`Doanh thu bốn tháng liên tiếp là $12;\ 15;\ 11;\ 18$ (triệu đồng). Giữa hai tháng liên tiếp, mức thay đổi lớn nhất bằng bao nhiêu triệu đồng?`, R`Mức thay đổi lớn nhất là $7$ triệu đồng.`, [{ expr: "Max(Abs(15-12), Abs(11-15), Abs(18-11))", expect: "7" }], R`Các mức thay đổi là $15-12=3$, $11-15=-4$ và $18-11=7$. Trị tuyệt đối lớn nhất là $7$, ứng với đoạn đi lên cuối cùng.`),
  "quat-tron": luyen(R`Trong biểu đồ quạt tròn, một hình quạt có góc ở tâm $108^\circ$ ứng với $27$ học sinh. Cả nhóm khảo sát có bao nhiêu học sinh?`, R`Cả nhóm có $90$ học sinh.`, [{ expr: "27*360/108", expect: "90" }], R`Quạt $108^\circ$ chiếm $\frac{108}{360}=\frac{3}{10}$ cả nhóm. Vậy cả nhóm có $27:\frac{3}{10}=90$ học sinh.`),
  "xs-bien-co": luyen(R`Hộp có $4$ bi đỏ, $5$ bi xanh và $x$ bi vàng. Xác suất lấy ngẫu nhiên được bi vàng bằng $\frac{1}{4}$. Tìm $x$.`, R`Hộp có $x=3$ bi vàng.`, [{ expr: "solve(x/(4+5+x)-Rational(1,4), x)[0]", expect: "3" }], R`Xác suất là $\frac{x}{9+x}=\frac{1}{4}$, nên $4x=9+x$ và $x=3$. Thử lại: $\frac{3}{12}=\frac{1}{4}$.`),
  "doi-dinh": luyen(R`Hai góc kề bù, trong đó một góc gấp $4$ lần góc kia. Góc nhỏ bằng bao nhiêu độ?`, R`Góc nhỏ bằng $36^\circ$.`, [{ expr: "180/(1+4)", expect: "36" }], R`Gọi góc nhỏ là $x$ thì $x+4x=180^\circ$, nên $5x=180^\circ$ và $x=36^\circ$.`),
  "song-song-7": luyen(R`Đường thẳng $a$ song song với $b$ và bị cắt bởi một cát tuyến. Hai góc trong cùng phía có số đo $(2x+10)^\circ$ và $(x+20)^\circ$. Tìm $x$.`, R`Giá trị $x$ bằng $50$.`, [{ expr: "solve((2*x+10)+(x+20)-180, x)[0]", expect: "50" }], R`Hai góc trong cùng phía bù nhau nên $(2x+10)+(x+20)=180$, tức $3x=150$ và $x=50$. Hai góc là $110^\circ$ và $70^\circ$.`),
  "hop-7": luyen(R`Hình hộp chữ nhật có đáy là hình vuông cạnh $x$, chiều cao $5$ và thể tích $80$. Tìm $x$.`, R`Cạnh đáy bằng $x=4$.`, [{ expr: "Max(*solve(x**2*5-80, x))", expect: "4" }], R`Thể tích là $x^2\cdot5=80$, nên $x^2=16$. Vì $x>0$ nên $x=4$.`),
  "lang-tru-7": luyen(R`Lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông $6$ và $8$, thể tích bằng $240$. Tính chiều cao lăng trụ.`, R`Chiều cao bằng $10$.`, [{ expr: "240/(Rational(1,2)*6*8)", expect: "10" }], R`Diện tích đáy là $\frac{1}{2}\cdot6\cdot8=24$. Thể tích bằng đáy nhân chiều cao nên chiều cao là $240:24=10$.`),
  "chia-ti-le": luyen(R`Cho $\frac{x}{2}=\frac{y}{3}$ và $xy=54$ với $x>0$. Tìm $x$.`, R`Giá trị $x$ bằng $6$.`, [{ expr: "Max(*solve(x*(3*x/2)-54, x))", expect: "6" }], R`Đặt $x=2k$, $y=3k$ thì $xy=6k^2=54$, nên $k^2=9$ và $k=3$ vì $x>0$. Vậy $x=2\cdot3=6$.`),
  "luy-thua-huu-ti": { ...luyen(R`Lan tính $2^3\cdot2^2=2^6$. Lỗi sai nằm ở đâu?`, R`Nhân hai lũy thừa cùng cơ số thì cộng số mũ: $2^3\cdot2^2=2^5$.`, [{ expr: "2**3*2**2", expect: "32" }], R`Nhân lũy thừa cùng cơ số thì giữ cơ số và cộng số mũ. Thử lại: $8\cdot4=32=2^5$, không phải $2^6=64$.`), ask: { kind: "choice", options: [R`Phải nhân cơ số: $2^3\cdot2^2=4^5$.`, R`Không có lỗi, vì $3\cdot2=6$.`, R`Nhân hai lũy thừa cùng cơ số thì cộng số mũ: $2^3\cdot2^2=2^5$.`], correct: 2 } },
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
