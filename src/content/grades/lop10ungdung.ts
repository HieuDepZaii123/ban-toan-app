/** Chương ứng dụng hàm số bậc hai của lớp 10 (chuyển từ PR #29). */
import type { GradeChapter } from "./types.ts";
import { bai, buoc, chuong, luyen, vd } from "./types.ts";

const R = String.raw;

export const lop10UngDung: GradeChapter = chuong("ung-dung-b2", "Ứng dụng hàm số bậc hai", [
  bai("doanh-thu-b2", "Doanh thu và lợi nhuận lớn nhất",
    R`Nhiều bài toán thực tế cho một đại lượng là hàm bậc hai của giá bán, chẳng hạn doanh thu bằng giá bán nhân số sản phẩm bán được. Khi hệ số của $x^2$ âm, giá trị lớn nhất đạt tại đỉnh của parabol, có hoành độ $x=-\frac{b}{2a}$.`,
    [
      vd(R`Một cửa hàng bán mỗi sản phẩm với giá $x$ nghìn đồng thì bán được $100-2x$ sản phẩm mỗi ngày. Tìm giá $x$ để doanh thu lớn nhất.`,
        [
          buoc(R`Doanh thu là $R(x)=x(100-2x)=-2x^2+100x$.`, R`Doanh thu bằng giá bán nhân số sản phẩm bán được.`),
          buoc(R`Hệ số của $x^2$ là $-2<0$ nên $R$ lớn nhất tại đỉnh, $x=-\frac{100}{2\cdot(-2)}=25$.`, R`Parabol quay xuống dưới nên đỉnh là điểm cao nhất, và hoành độ đỉnh là $-\frac{b}{2a}$.`),
          buoc(R`Doanh thu lớn nhất là $R(25)=25\cdot 50=1250$ nghìn đồng.`, R`Thay hoành độ đỉnh vào hàm số để có giá trị lớn nhất.`),
        ],
        R`Giá $25$ nghìn đồng cho doanh thu lớn nhất, bằng $1250$ nghìn đồng.`,
        [{ expr: "-100/(2*(-2))", expect: "25" }, { expr: "25*(100-2*25)", expect: "1250" }],
      ),
      vd(R`Mỗi sản phẩm có chi phí $10$ nghìn đồng. Với cùng quy luật bán hàng, tìm giá bán $x$ để lợi nhuận lớn nhất.`,
        [
          buoc(R`Lợi nhuận là $L(x)=(x-10)(100-2x)=-2x^2+120x-1000$.`, R`Lợi nhuận mỗi sản phẩm là $x-10$ nghìn đồng, nhân với số sản phẩm bán được.`),
          buoc(R`Đỉnh ở $x=-\frac{120}{2\cdot(-2)}=30$.`, R`Parabol quay xuống dưới nên hoành độ đỉnh cho lợi nhuận lớn nhất.`),
          buoc(R`Lợi nhuận lớn nhất là $L(30)=20\cdot 40=800$ nghìn đồng.`, R`Thay $x=30$ thì $x-10=20$ và $100-2x=40$.`),
        ],
        R`Giá bán $30$ nghìn đồng cho lợi nhuận lớn nhất, bằng $800$ nghìn đồng.`,
        [{ expr: "-120/(2*(-2))", expect: "30" }, { expr: "(30-10)*(100-2*30)", expect: "800" }],
      ),
    ],
    [
      luyen(R`Số sản phẩm bán được là $80-2x$ nên doanh thu là $x(80-2x)$. Tìm $x$ để doanh thu lớn nhất.`, R`Giá $x=20$.`, [{ expr: "-80/(2*(-2))", expect: "20" }], R`Hàm $-2x^2+80x$ có hoành độ đỉnh $-\frac{80}{2\cdot(-2)}=20$.`),
      luyen(R`Giá trị lớn nhất của doanh thu $-2x^2+80x$ bằng bao nhiêu?`, R`Doanh thu lớn nhất bằng $800$.`, [{ expr: "20*(80-2*20)", expect: "800" }], R`Thay $x=20$ vào hàm số: $20\cdot 40=800$.`),
      luyen(R`Với chi phí $5$ cho mỗi sản phẩm và số sản phẩm bán được là $80-2x$, tìm giá $x$ để lợi nhuận $(x-5)(80-2x)$ lớn nhất.`, R`Giá $x=22{,}5$.`, [{ expr: "Rational(90,4)", expect: "Rational(45,2)" }], R`Khai triển $(x-5)(80-2x)=-2x^2+90x-400$ có hoành độ đỉnh $\frac{90}{4}=22{,}5$.`),
    ],
    { topicId: "quadratic" }),
  bai("quy-dao-b2", "Quỹ đạo parabol",
    R`Vật ném xiên chuyển động theo đường parabol $y=-ax^2+bx$ với $a>0$ khi chọn gốc tọa độ tại điểm ném. Độ cao lớn nhất nằm ở đỉnh, còn tầm xa là nghiệm dương của phương trình $y=0$.`,
    [
      vd(R`Một quả bóng bay theo quỹ đạo $y=-0{,}1x^2+x$ (đơn vị mét). Tìm độ cao lớn nhất của bóng.`,
        [
          buoc(R`Hoành độ đỉnh là $x=-\frac{1}{2\cdot(-0{,}1)}=5$.`, R`Dùng công thức hoành độ đỉnh $-\frac{b}{2a}$ với $a=-0{,}1$ và $b=1$.`),
          buoc(R`Độ cao lớn nhất là $y(5)=-0{,}1\cdot 25+5=2{,}5$.`, R`Thay hoành độ đỉnh vào phương trình quỹ đạo.`),
        ],
        R`Độ cao lớn nhất của bóng là $2{,}5$ mét.`,
        [{ expr: "-1/(2*Rational(-1,10))", expect: "5" }, { expr: "-Rational(1,10)*25+5", expect: "Rational(5,2)" }],
      ),
      vd(R`Với quỹ đạo trên, bóng chạm đất cách chỗ ném bao xa?`,
        [
          buoc(R`Bóng chạm đất khi $y=0$, tức là $-0{,}1x^2+x=0$.`, R`Độ cao bằng $0$ nghĩa là bóng đã trở lại mặt đất.`),
          buoc(R`Phân tích $x(1-0{,}1x)=0$ cho $x=0$ hoặc $x=10$.`, R`Nghiệm $x=0$ là chỗ ném, nên tầm xa là nghiệm còn lại $x=10$.`),
        ],
        R`Bóng chạm đất cách chỗ ném $10$ mét.`,
        [{ expr: "Max(*solve(-Rational(1,10)*x**2+x, x))", expect: "10" }],
      ),
    ],
    [
      luyen(R`Quỹ đạo của một vật là $y=-x^2+4x$. Tìm độ cao lớn nhất.`, R`Độ cao lớn nhất là $4$.`, [{ expr: "-(2**2)+4*2", expect: "4" }], R`Đỉnh ở $x=2$ và $y(2)=-4+8=4$.`),
      luyen(R`Với quỹ đạo $y=-x^2+4x$, vật chạm đất tại điểm cách gốc bao xa?`, R`Cách gốc $4$.`, [{ expr: "Max(*solve(-x**2+4*x, x))", expect: "4" }], R`Giải $-x^2+4x=0$ được $x=0$ hoặc $x=4$.`),
      luyen(R`Quỹ đạo của một vật là $y=-0{,}05x^2+x$. Tìm độ cao lớn nhất.`, R`Độ cao lớn nhất là $5$.`, [{ expr: "-Rational(5,100)*100+10", expect: "5" }], R`Đỉnh ở $x=\frac{1}{0{,}1}=10$ và $y(10)=-5+10=5$.`),
    ],
    { topicId: "quadratic" }),
]);
