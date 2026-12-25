import type { GradeBook, GradeDrill } from "./types.ts";
import { luyen } from "./types.ts";

const R = String.raw;

/** Bài luyện thứ tư của lớp 9: đổi dạng, có biến đại số hoặc vận dụng, khác ba bài đầu. */
const thuTu: Record<string, GradeDrill> = {
  "rut-gon-can": { ...luyen(R`Hà tính $\sqrt{9+16}=\sqrt{9}+\sqrt{16}=7$. Lỗi sai nằm ở đâu?`, R`Căn của một tổng không bằng tổng các căn: $\sqrt{9+16}=\sqrt{25}=5$.`, [{ expr: "sqrt(9+16)", expect: "5" }], R`Phép nhân và chia mới tách được qua dấu căn, còn phép cộng thì không. Cộng trước được $\sqrt{25}=5$, không phải $7$.`), ask: { kind: "choice", options: [R`Không có lỗi, vì $3+4=7$.`, R`Căn của một tổng không bằng tổng các căn: $\sqrt{9+16}=\sqrt{25}=5$.`, R`Phải tính $\sqrt{9}\cdot\sqrt{16}=12$.`], correct: 1 } },
  "nhan-can": luyen(R`Với $x\ge 0$, rút gọn $(\sqrt{x}+3)(\sqrt{x}-3)$.`, R`Kết quả bằng $x-9$.`, [{ expr: "expand((sqrt(x)+3)*(sqrt(x)-3))", expect: "x-9" }], R`Đây là hiệu hai bình phương: $(\sqrt{x})^2-3^2$. Vì $x\ge0$ nên $(\sqrt{x})^2=x$, và kết quả là $x-9$.`),
  "y-ax2": luyen(R`Parabol $y=ax^2$ đi qua điểm $A(2;-12)$. Tìm hệ số $a$.`, R`Hệ số $a$ bằng $-3$.`, [{ expr: "solve(a*2**2+12, a)[0]", expect: "-3" }], R`Thay $x=2$, $y=-12$ vào được $4a=-12$, nên $a=-3$. Hệ số âm nên parabol hướng xuống.`),
  "doi-xung": { ...luyen(R`Điểm $M(3;18)$ thuộc đồ thị $y=ax^2$. Điểm nào sau đây cũng thuộc đồ thị đó?`, R`Điểm $N(-3;18)$, vì đồ thị đối xứng qua trục tung.`, [{ expr: "Rational(18,3**2)*(-3)**2", expect: "18" }], R`Từ $18=a\cdot9$ được $a=2$. Khi đó $y=2\cdot(-3)^2=18$, nên $N(-3;18)$ thuộc đồ thị, còn hai điểm kia thì không.`), ask: { kind: "choice", options: [R`Điểm $N(3;-18)$, vì đồ thị đối xứng qua trục hoành.`, R`Điểm $N(-3;-18)$, vì đồ thị đối xứng qua gốc tọa độ.`, R`Điểm $N(-3;18)$, vì đồ thị đối xứng qua trục tung.`], correct: 2 } },
  "he-the": luyen(R`Hệ phương trình $x+y=5$ và $2x-my=4$ có nghiệm $(x;y)$ với $x=3$. Tìm $m$.`, R`Giá trị $m$ bằng $1$.`, [{ expr: "solve(2*3-m*(5-3)-4, m)[0]", expect: "1" }], R`Từ $x+y=5$ và $x=3$ suy ra $y=2$. Thế vào phương trình thứ hai: $6-2m=4$, nên $m=1$.`),
  "delta": luyen(R`Tìm giá trị của $m$ để phương trình $x^2-6x+m=0$ có nghiệm kép.`, R`Giá trị cần tìm là $m=9$.`, [{ expr: "solve(6**2-4*1*m, m)[0]", expect: "9" }], R`Nghiệm kép khi $\Delta=36-4m=0$, nên $m=9$. Khi đó phương trình là $(x-3)^2=0$.`),
  "viete": luyen(R`Phương trình $x^2-5x+3=0$ có hai nghiệm $x_1$, $x_2$. Tính $\frac{1}{x_1}+\frac{1}{x_2}$.`, R`Giá trị bằng $\frac{5}{3}$.`, [{ expr: "Rational(-(-5),3)", expect: "5/3" }], R`Quy đồng được $\frac{x_1+x_2}{x_1x_2}$. Theo Vi-ét, tổng bằng $5$ và tích bằng $3$, nên giá trị là $\frac{5}{3}$.`),
  "bpt-mot-an": luyen(R`Tìm số nguyên lớn nhất thỏa bất phương trình $2x-7<9$.`, R`Số nguyên lớn nhất là $7$.`, [{ expr: "ceiling(Rational(9+7,2))-1", expect: "7" }], R`Giải được $2x<16$, tức $x<8$. Dấu nhỏ hơn loại $x=8$, nên số nguyên lớn nhất là $7$.`),
  "bpt-am": { ...luyen(R`Lan giải bất phương trình $-3x<9$ và viết $x<-3$. Lỗi sai nằm ở đâu?`, R`Chia hai vế cho số âm phải đổi chiều: $x>-3$.`, [{ expr: "solve_univariate_inequality(-3*x-9<0, x, relational=False)", expect: "Interval.open(-3, oo)" }], R`Chia cả hai vế cho $-3$ là chia cho số âm nên dấu đổi chiều, được $x>-3$. Thử $x=0$: $0<9$ đúng, còn $x<-3$ thì sai.`), ask: { kind: "choice", options: [R`Chia hai vế cho số âm phải đổi chiều: $x>-3$.`, R`Phải chia cho $9$ chứ không chia cho $-3$.`, R`Không có lỗi, vì $9:(-3)=-3$.`], correct: 0 } },
  "ti-so-lg": luyen(R`Cho góc nhọn $\alpha$ có $\tan\alpha=\frac{3}{4}$. Tính $\sin\alpha$.`, R`Giá trị $\sin\alpha$ bằng $\frac{3}{5}$.`, [{ expr: "Rational(3, sqrt(3**2+4**2))", expect: "3/5" }], R`Dựng tam giác vuông có cạnh đối $3$ và cạnh kề $4$, thì cạnh huyền là $\sqrt{9+16}=5$. Vậy $\sin\alpha=\frac{3}{5}$.`),
  "canh-lg": luyen(R`Tam giác $ABC$ vuông tại $A$ có $BC=20$ và $\cos B=\frac{3}{5}$. Tính $AC$.`, R`Độ dài $AC$ bằng $16$.`, [{ expr: "sqrt(20**2-(20*Rational(3,5))**2)", expect: "16" }], R`Cạnh kề góc $B$ là $AB=20\cdot\frac{3}{5}=12$. Theo Pythagore, $AC=\sqrt{20^2-12^2}=16$.`),
  "tiep-tuyen": luyen(R`Từ điểm $M$ ngoài đường tròn $(O;6)$ kẻ hai tiếp tuyến $MA$ và $MB$. Biết $OM=10$. Tính chu vi tứ giác $OAMB$.`, R`Chu vi bằng $28$.`, [{ expr: "2*(6+sqrt(10**2-6**2))", expect: "28" }], R`Tam giác $OAM$ vuông tại $A$ nên $MA=\sqrt{10^2-6^2}=8$, và $MB=MA=8$. Chu vi là $2(6+8)=28$.`),
  "goc-noi-tiep": luyen(R`Tam giác $ABC$ nội tiếp đường tròn đường kính $AB$, và góc $A$ gấp đôi góc $B$. Tính góc $B$.`, R`Góc $B$ bằng $30^\circ$.`, [{ expr: "90/(1+2)", expect: "30" }], R`Góc $C$ chắn nửa đường tròn nên bằng $90^\circ$. Gọi góc $B$ là $x$ thì $x+2x=90^\circ$, nên $x=30^\circ$.`),
  "tu-giac-noi-tiep": luyen(R`Tứ giác $ABCD$ nội tiếp có góc $A=(2x)^\circ$ và góc đối $C=(x+30)^\circ$. Tìm $x$.`, R`Giá trị $x$ bằng $50$.`, [{ expr: "solve(2*x+x+30-180, x)[0]", expect: "50" }], R`Hai góc đối của tứ giác nội tiếp bù nhau nên $2x+x+30=180$, tức $x=50$. Khi đó $A=100^\circ$ và $C=80^\circ$.`),
  "do-dai-cung": luyen(R`Hình quạt tròn bán kính $6$ có diện tích $12\pi$. Tính số đo cung của hình quạt.`, R`Số đo cung bằng $120^\circ$.`, [{ expr: "12*pi*360/(pi*6**2)", expect: "120" }], R`Diện tích hình quạt là $\frac{\pi\cdot36\cdot n}{360}=12\pi$, nên $n=\frac{12\cdot360}{36}=120$.`),
  "tru": luyen(R`Hình trụ có chu vi đáy bằng $8\pi$ và thể tích bằng $80\pi$. Tính chiều cao.`, R`Chiều cao bằng $5$.`, [{ expr: "80*pi/(pi*(8*pi/(2*pi))**2)", expect: "5" }], R`Chu vi đáy $2\pi r=8\pi$ cho $r=4$. Từ $\pi\cdot16\cdot h=80\pi$ suy ra $h=5$.`),
  "non-cau": luyen(R`Hình cầu bán kính $3$ có thể tích bằng thể tích hình nón có bán kính đáy $6$. Tính chiều cao hình nón.`, R`Chiều cao hình nón bằng $3$.`, [{ expr: "Rational(4,3)*pi*3**3/(Rational(1,3)*pi*6**2)", expect: "3" }], R`Thể tích cầu là $\frac{4}{3}\pi\cdot27=36\pi$. Thể tích nón là $\frac{1}{3}\pi\cdot36\cdot h=12\pi h$, nên $12\pi h=36\pi$ và $h=3$.`),
  "tan-so-tuong-doi": luyen(R`Trong mẫu $40$ học sinh, tần số tương đối của điểm $8$ là $\frac{3}{8}$. Có bao nhiêu học sinh được điểm $8$?`, R`Có $15$ học sinh được điểm $8$.`, [{ expr: "Rational(3,8)*40", expect: "15" }], R`Tần số bằng tần số tương đối nhân cỡ mẫu: $\frac{3}{8}\cdot40=15$.`),
  "tong-tuong-doi": luyen(R`Bảng có ba nhóm với tần số tương đối lần lượt là $\frac{1}{4}$, $x$ và $2x$. Tìm $x$.`, R`Giá trị $x$ bằng $\frac{1}{4}$.`, [{ expr: "solve(Rational(1,4)+x+2*x-1, x)[0]", expect: "1/4" }], R`Tổng các tần số tương đối bằng $1$ nên $\frac{1}{4}+x+2x=1$, tức $3x=\frac{3}{4}$ và $x=\frac{1}{4}$.`),
  "khong-gian-mau-9": luyen(R`Gieo một con xúc xắc cân đối hai lần. Xác suất để tổng số chấm chia hết cho $5$ bằng bao nhiêu?`, R`Xác suất bằng $\frac{7}{36}$.`, [{ expr: "Rational(4+3,36)", expect: "7/36" }], R`Tổng bằng $5$ có $4$ kết quả và tổng bằng $10$ có $3$ kết quả, tổng cộng $7$ kết quả thuận lợi trong $36$ kết quả.`),
  "lai-suat": luyen(R`Giá một món hàng tăng $20\%$ rồi sau đó giảm $20\%$. So với giá ban đầu, giá cuối giảm bao nhiêu phần trăm?`, R`Giá cuối giảm $4\%$ so với giá ban đầu.`, [{ expr: "100-100*Rational(120,100)*Rational(80,100)", expect: "4" }], R`Giá cuối bằng $1{,}2\cdot0{,}8=0{,}96$ giá ban đầu, tức giảm $4\%$. Hai tỉ lệ phần trăm không triệt tiêu nhau vì lấy trên hai giá khác nhau.`),
  "dong-nuoc": luyen(R`Ca nô đi xuôi dòng từ $A$ đến $B$ hết $2$ giờ và ngược dòng từ $B$ về $A$ hết $3$ giờ. Vận tốc dòng nước là $4$ km/h. Tính độ dài khúc sông $AB$.`, R`Khúc sông $AB$ dài $48$ km.`, [{ expr: "(solve((x+4)*2-(x-4)*3, x)[0]+4)*2", expect: "48" }], R`Gọi vận tốc riêng là $v$ thì $2(v+4)=3(v-4)$, suy ra $v=20$. Quãng đường là $2\cdot(20+4)=48$ km.`),
  "on10-rut-gon": luyen(R`Cho $P=\frac{\sqrt{x}+2}{\sqrt{x}-1}$ với $x\ge0$ và $x\neq1$. Tìm $x$ để $P=3$.`, R`Giá trị cần tìm là $x=\frac{25}{4}$.`, [{ expr: "Rational(3+2,3-1)**2", expect: "25/4" }], R`Từ $\sqrt{x}+2=3(\sqrt{x}-1)$ được $2\sqrt{x}=5$, nên $\sqrt{x}=\frac{5}{2}$ và $x=\frac{25}{4}$. Giá trị này thỏa điều kiện.`),
  "on10-vi-et": luyen(R`Tìm $m$ để phương trình $x^2-(m+1)x+m=0$ có hai nghiệm $x_1$, $x_2$ thỏa $x_1^2+x_2^2=5$.`, R`Giá trị cần tìm là $m=2$ hoặc $m=-2$.`, [{ expr: "Max(*solve((m+1)**2-2*m-5, m))", expect: "2" }], R`Có $\Delta=(m-1)^2\ge0$ nên luôn có nghiệm. Theo Vi-ét, $x_1^2+x_2^2=(m+1)^2-2m=m^2+1=5$, suy ra $m=\pm2$.`),
  "on10-lap-he": luyen(R`Một số có hai chữ số có tổng hai chữ số bằng $9$. Nếu đổi chỗ hai chữ số thì được số mới lớn hơn số ban đầu $27$ đơn vị. Tìm số ban đầu.`, R`Số ban đầu là $36$.`, [{ expr: "10*solve([x+y-9, 9*y-9*x-27],[x,y])[x]+solve([x+y-9, 9*y-9*x-27],[x,y])[y]", expect: "36" }], R`Gọi chữ số hàng chục là $x$, hàng đơn vị là $y$ thì $x+y=9$ và $(10y+x)-(10x+y)=27$, tức $y-x=3$. Suy ra $x=3$, $y=6$.`),
  "on10-hinh": luyen(R`Tam giác $ABC$ nội tiếp đường tròn $(O)$ có góc $A$ bằng $50^\circ$ và góc $BOC$ là góc ở tâm chắn cung $BC$. Tính góc $OBC$.`, R`Góc $OBC$ bằng $40^\circ$.`, [{ expr: "(180-2*50)/2", expect: "40" }], R`Góc ở tâm $BOC=2\cdot50^\circ=100^\circ$. Tam giác $OBC$ cân tại $O$ nên góc $OBC=\frac{180^\circ-100^\circ}{2}=40^\circ$.`),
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
