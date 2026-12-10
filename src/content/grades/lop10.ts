import type { GradeBook } from "./types.ts";
import { bai, buoc, chuong, luyen, vd } from "./types.ts";
import { lop10UngDung } from "./lopExtra.ts";
import { lop10HamSo, lop10ToaDoVt } from "./lop1011extra.ts";
import { lop10DuongThangNC, lop10ThongKeNC } from "./lop1011extra2.ts";
import { lop10ConicNC } from "./lop1011extra3.ts";
import { lop10DuongTronNC } from "./lop1011extra4.ts";
import { bptThamSo, dienTichHeron, duongTronBaDiem } from "./lop1011extra5.ts";
import { baiCua, gop } from "./merge.ts";
import { ungDungConic } from "./lop1011extra7.ts";
import { vdcBacHai10 } from "./lop1011extra8.ts";
import { vdcXs10 } from "./lop1011extra9.ts";
import { dinhLiCosin, menhDeLuongTu, quyTacVectoMp, soGanDungQuyTron } from "./lop1011extra6.ts";

const R = String.raw;

const W = {
  hop: "Phần giao đã được tính trong cả hai tập, nên phải trừ đúng một lần.",
  mien: "Thế phương trình thứ nhất vào phương trình thứ hai thì chỉ còn một giá trị cho tọa độ kia.",
  dinh: "Đỉnh nằm chính giữa hai nghiệm, mà hai nghiệm là một và năm.",
  dau: "Hệ số bậc hai dương nên tam thức âm đúng giữa hai nghiệm.",
  bpt2: "Bất phương trình không chặt nhận cả hai nghiệm của tam thức.",
  can: "Bình phương cho điều kiện cần. Nghiệm còn phải thỏa phương trình ban đầu.",
  sin180: "Sin của góc bù bằng sin của góc đó, còn côsin thì đổi dấu.",
  sinlaw: "Định lí sin gắn mỗi cạnh với sin của góc đối diện cạnh ấy.",
  giai: "Hai cạnh và góc xen giữa xác định một tam giác. Cạnh còn lại theo định lí côsin.",
  vec: "Cộng, trừ hoặc nhân từng tọa độ. Hoành và tung được tính riêng.",
  dot: "Tích vô hướng trong mặt phẳng là tổng hai tích tọa độ tương ứng.",
  tron: "Điểm thuộc đường tròn khi khoảng cách tới tâm bằng bán kính.",
  dem: "Các bước nối tiếp thì nhân. Các trường hợp loại trừ nhau thì cộng.",
  hv: "Hoán vị xếp đủ và có thứ tự. Chỉnh hợp chọn một phần và vẫn kể thứ tự.",
  tohop: "Không kể thứ tự thì chia số cách xếp cho giai thừa của số phần tử được chọn.",
  newton: "Số mũ của nhị thức không vượt quá năm. Chỉ số k là số mũ của thừa số chứa x.",
  saiso: "Sai số tuyệt đối là trị tuyệt đối của hiệu giữa số gần đúng và số đúng.",
  tv: "Dãy chẵn phần tử thì trung vị là trung bình của hai số giữa. Mốt là giá trị lặp nhiều nhất.",
  ps: "Phương sai chia tổng bình phương độ lệch cho số phần tử. Độ lệch chuẩn là căn không âm của phương sai.",
  omega: "Bốn kết quả được liệt kê và đồng khả năng. Không nhân hai xác suất từng đồng xu.",
  doi: "Xác suất biến cố đối bằng một trừ xác suất biến cố đã cho.",
};

const lop10Base: GradeBook = {
  grade: 10,
  band: "thpt",
  title: "Mệnh đề, bất phương trình hai ẩn, hàm số và hàm số bậc hai, vectơ và tọa độ vectơ, tổ hợp và thống kê.",
  chapters: [
    chuong("menh-de", "Mệnh đề và tập hợp", [
      bai("menh-de-bai", "Mệnh đề",
        R`Mệnh đề là câu khẳng định hoặc đúng hoặc sai, không thể vừa đúng vừa sai. Phủ định của một mệnh đề đúng là mệnh đề sai, và ngược lại.`,
        [vd(R`Xét mệnh đề $P$: "$6$ là số chẵn". Nêu tính đúng sai của $P$ và của phủ định $P$.`,
          [
            buoc(R`Mệnh đề $P$ đúng vì $6$ chia cho $2$ dư $0$.`, "Số chẵn là số nguyên chia hết cho $2$. Phép chia này cho số dư bằng không."),
            buoc(R`Phủ định của $P$ là câu "$6$ không phải số chẵn", và câu này sai.`, "Đúng và sai đổi chỗ khi lấy phủ định. Không có trường hợp thứ ba."),
          ],
          R`Mệnh đề $P$ đúng và phủ định của $P$ sai.`,
          [{ expr: "Mod(6,2)", expect: "0" }],
        )],
        [
          luyen(R`Mệnh đề "$3\cdot 4=11$" đúng hay sai?`, R`Mệnh đề sai.`, [{ expr: "3*4", expect: "12" }], "Tích $3$ với $4$ bằng $12$, khác $11$, nên câu khẳng định đó sai."),
          luyen(R`Mệnh đề "$9$ là số chính phương" đúng hay sai?`, R`Mệnh đề đúng, vì $3^2=9$.`, [{ expr: "3**2", expect: "9" }], "Một số chính phương là bình phương của một số nguyên. Bình phương của $3$ khớp số đã cho."),
          luyen(R`Mệnh đề "$7$ là số lẻ" đúng hay sai?`, R`Mệnh đề đúng, vì $7$ chia $2$ dư $1$.`, [{ expr: "Mod(7,2)", expect: "1" }], "Số lẻ chia cho $2$ dư $1$. Phép chia này xác nhận mệnh đề."),
        ]),
      bai("phep-tap", "Các phép toán tập hợp",
        R`Với hai tập hữu hạn, $n(A\cup B)=n(A)+n(B)-n(A\cap B)$. Hiệu $A\setminus B$ gồm phần tử thuộc $A$ và không thuộc $B$.`,
        [vd(R`Có $20$ bạn học Toán, $15$ bạn học Văn và $8$ bạn học cả hai. Có bao nhiêu bạn học ít nhất một môn?`,
          [
            buoc(R`Dùng $n(A\cup B)=20+15-8$.`, "Tám bạn học cả hai đã nằm trong số $20$ và trong số $15$, nên bị đếm hai lần nếu chỉ cộng."),
            buoc(R`Hợp có $27$ phần tử.`, "Phép $20+15-8$ ra $27$. Đây là số bạn thuộc ít nhất một trong hai tập."),
          ],
          R`Có $27$ bạn học ít nhất một môn.`,
          [{ expr: "20+15-8", expect: "27" }],
        )],
        [
          luyen(R`Cho $n(A)=12$, $n(B)=9$ và $n(A\cap B)=4$. Tính $n(A\cup B)$.`, R`Hợp có $17$ phần tử.`, [{ expr: "12+9-4", expect: "17" }], W.hop),
          luyen(R`Hai tập rời nhau có $6$ và $5$ phần tử. Hợp có bao nhiêu phần tử?`, R`Hợp có $11$ phần tử.`, [{ expr: "6+5", expect: "11" }], "Giao rỗng nên không có phần tử nào bị đếm hai lần."),
          luyen(R`Tập $A$ có $10$ phần tử và $A\cap B$ có $3$ phần tử. Hiệu $A\setminus B$ có bao nhiêu phần tử?`, R`Hiệu có $7$ phần tử.`, [{ expr: "10-3", expect: "7" }], "Hiệu bỏ khỏi $A$ đúng các phần tử đã thuộc giao."),
        ]),
    ]),
    chuong("bpt-hai-an", "Bất phương trình và hệ bất phương trình bậc nhất hai ẩn", [
      bai("bpt-hai", "Bất phương trình bậc nhất hai ẩn",
        R`Nghiệm của $ax+by\le c$ là một nửa mặt phẳng, gồm đường biên khi bất phương trình không chặt. Miền nghiệm là giao của các nửa mặt phẳng nếu có thêm điều kiện dấu.`,
        [vd(R`Miền $x+y\le 4$, $x\ge 0$, $y\ge 0$. Điểm $(1;2)$ có thuộc miền không, và biên $x+y=4$ cắt trục tung tại đâu?`,
          [
            buoc(R`Tại $(1;2)$ ta có $1+2=3\le 4$, đồng thời cả hai tọa độ không âm.`, "Cả ba bất phương trình đều đúng, nên điểm thuộc giao của ba nửa mặt phẳng."),
            buoc(R`Giao của $x=0$ và $x+y=4$ là điểm $(0;4)$.`, "Trên trục tung, hoành độ bằng $0$. Thế vào đường biên được tung độ $4$."),
          ],
          R`Điểm $(1;2)$ thuộc miền. Biên cắt trục tung tại $(0;4)$.`,
          [{ expr: "solve([x+y-4, x],[x,y])[y]", expect: "4" }],
        )],
        [
          luyen(R`Điểm $(3;2)$ có thuộc miền $x+y\le 4$, $x\ge 0$, $y\ge 0$ không?`, R`Không thuộc miền.`, [{ expr: "3+2", expect: "5" }], "Tổng hai tọa độ lớn hơn $4$, nên sai bất phương trình chính của miền."),
          luyen(R`Đường $x+2y=6$ cắt trục hoành tại điểm nào?`, R`Cắt tại $(6;0)$.`, [{ expr: "solve([x+2*y-6, y],[x,y])[x]", expect: "6" }], "Trên trục hoành, tung độ bằng $0$. Thế vào đường thẳng được hoành độ."),
          luyen(R`Điểm $(0;0)$ có thuộc nửa mặt phẳng $x+y\le 4$ không?`, R`Có, gốc tọa độ thuộc nửa mặt phẳng đó.`, [{ expr: "0+0", expect: "0" }], "Tổng hai tọa độ bằng $0$, và $0$ không vượt quá $4$."),
        ],
        { topicId: "ineq" }),
      bai("he-bpt", "Hệ bất phương trình bậc nhất hai ẩn",
        R`Miền nghiệm của hệ là giao các nửa mặt phẳng. Mỗi đỉnh của đa giác là giao của hai đường biên và phải thỏa mọi bất phương trình còn lại.`,
        [vd(R`Tìm giao của $x=3$ và $x+y=4$ trong hệ $x\ge 0$, $y\ge 0$, $x+y\le 4$, $x\le 3$, rồi kiểm tra điểm đó.`,
          [
            buoc(R`Hai đường cắt nhau tại $(3;1)$.`, "Từ $x=3$ thế vào $x+y=4$ được $y=1$. Hai phương trình bậc nhất độc lập có đúng một nghiệm."),
            buoc(R`Điểm $(3;1)$ thỏa $y\ge 0$ và $x\le 3$.`, "Các bất phương trình còn lại đều đúng, nên giao này là một đỉnh của miền, không bị loại."),
          ],
          R`Một đỉnh của miền là $(3;1)$.`,
          [{ expr: "solve([x-3, x+y-4],[x,y])[y]", expect: "1" }],
        )],
        [
          luyen(R`Tìm giao của $x=0$ và $x+y=4$.`, R`Giao là điểm $(0;4)$.`, [{ expr: "solve([x, x+y-4],[x,y])[y]", expect: "4" }], W.mien),
          luyen(R`Điểm $(4;0)$ có phải đỉnh của miền $x\le 3$, $x+y\le 4$, $x\ge 0$, $y\ge 0$ không?`, R`Không, vì hoành độ $4$ vượt quá $3$.`, [{ expr: "4-3", expect: "1" }], "Giao của hai biên chưa đủ. Điểm còn phải thỏa mọi bất phương trình khác của hệ."),
          luyen(R`Trên bốn đỉnh $(0;0)$, $(3;0)$, $(3;1)$, $(0;4)$, giá trị lớn nhất của $x+2y$ bằng bao nhiêu?`, R`Giá trị lớn nhất bằng $8$, tại $(0;4)$.`, [{ expr: "0+2*4", expect: "8" }], "Hàm bậc nhất trên đa giác đóng đạt lớn nhất tại một đỉnh. Đã xét đủ bốn đỉnh."),
        ],
        { topicId: "ineq" }),
    ]),
    chuong("ham-bac-hai", "Hàm số bậc hai", [
      bai("do-thi", "Hàm số bậc hai và đồ thị",
        R`Parabol $y=ax^2+bx+c$ với $a\neq 0$ có hoành độ đỉnh $x=-\frac{b}{2a}$ và tung độ đỉnh $-\frac{\Delta}{4a}$, trong đó $\Delta=b^2-4ac$. Nếu $a>0$ thì bề lõm quay lên và đỉnh là giá trị nhỏ nhất. Nếu $a<0$ thì bề lõm quay xuống và đỉnh là giá trị lớn nhất.`,
        [vd(R`Với $y=x^2-4x+1$, tìm đỉnh và cho biết đó là giá trị nhỏ nhất hay lớn nhất.`,
          [
            buoc(R`Hoành độ đỉnh bằng $-\frac{-4}{2}=2$. Tung độ bằng $-\frac{\Delta}{4a}=-\frac{12}{4}=-3$.`, "Biệt thức $\\Delta=16-4=12$. Công thức tung độ đỉnh là trừ biệt thức chia cho $4a$."),
            buoc(R`Vì $a=1>0$, bề lõm quay lên và $-3$ là giá trị nhỏ nhất.`, "Dấu của hệ số bậc hai quyết định chiều bề lõm. Đỉnh là điểm thấp nhất khi bề lõm quay lên."),
          ],
          R`Đỉnh là $(2;-3)$ và đó là giá trị nhỏ nhất.`,
          [{ expr: "-((-4)**2-4*1*1)/(4*1)", expect: "-3" }],
        )],
        [
          luyen(R`Tìm hoành độ đỉnh của $y=x^2-6x+5$.`, R`Hoành độ đỉnh bằng $3$.`, [{ expr: "-(-6)/(2*1)", expect: "3" }], W.dinh),
          luyen(R`Tìm tung độ đỉnh của $y=x^2-6x+5$.`, R`Tung độ đỉnh bằng $-4$.`, [{ expr: "-((-6)**2-4*1*5)/(4*1)", expect: "-4" }], "Biệt thức bằng $36-20=16$. Tung độ đỉnh là $-16$ chia cho $4$."),
          luyen(R`Hệ số bậc hai của $y=-2x^2+x$ cho bề lõm quay về phía nào?`, R`Bề lõm quay xuống, vì hệ số bậc hai âm.`, [{ expr: "diff(-2*x**2+x, x, 2)/2", expect: "-2" }], "Dấu âm của hệ số bậc hai là điều kiện đủ để bề lõm quay xuống."),
        ],
        { topicId: "quadratic" }),
      bai("dau-tam-thuc", "Dấu của tam thức bậc hai",
        R`Nếu $a\neq 0$ và $\Delta>0$ thì hai nghiệm chia trục hoành thành ba khoảng. Dấu ở hai khoảng ngoài cùng trùng dấu của $a$, và đổi khi đi qua mỗi nghiệm đơn.`,
        [vd(R`Xét dấu $f(x)=x^2-5x+6$.`,
          [
            buoc(R`Hai nghiệm là $x=2$ và $x=3$, hệ số bậc hai bằng $1>0$.`, "Tam thức phân tích $(x-2)(x-3)$. Dấu khoảng ngoài cùng trùng dấu dương của hệ số bậc hai."),
            buoc(R`Trên $(2;3)$ tam thức âm. Tại $x=\frac{5}{2}$, giá trị bằng $-\frac{1}{4}$.`, "Một điểm trong khoảng giữa đủ cho cả khoảng, vì dấu chỉ đổi khi đi qua nghiệm."),
          ],
          R`Tam thức dương ngoài đoạn $[2;3]$, âm trên $(2;3)$, và bằng $0$ tại hai nghiệm.`,
          [
            { expr: "solve(x**2-5*x+6, x)[0]", expect: "2" },
            { expr: "solve(x**2-5*x+6, x)[1]", expect: "3" },
          ],
        )],
        [
          luyen(R`Giá trị của $x^2-5x+6$ tại $x=\frac{5}{2}$ âm hay dương?`, R`Giá trị bằng $-\frac{1}{4}$, nên âm.`, [{ expr: "Rational(5,2)**2-5*Rational(5,2)+6", expect: "Rational(-1,4)" }], W.dau),
          luyen(R`Hai nghiệm của $-x^2+1=0$ là gì?`, R`Hai nghiệm là $x=-1$ và $x=1$.`, [{ expr: "solve(-x**2+1, x)[0]", expect: "-1" }], "Hệ số bậc hai âm, nên khoảng ngoài hai nghiệm mang dấu âm."),
          luyen(R`Tại $x=0$, $-x^2+1$ bằng bao nhiêu?`, R`Giá trị bằng $1$, nên khoảng $(-1;1)$ dương.`, [{ expr: "-0**2+1", expect: "1" }], "Một điểm trong khoảng giữa đủ kết luận dấu của cả khoảng."),
          { ...luyen(R`Lan viết $x^2-4>0\iff x>2$. Lỗi sai nằm ở đâu?`, R`Thiếu trường hợp $x<-2$, vì $x=-3$ cũng cho $x^2-4>0$.`, [{ expr: "(-3)**2-4", expect: "5" }], R`Với $x=-3$ ta có $(-3)^2-4=5>0$, nên tập nghiệm là $x<-2$ hoặc $x>2$.`), ask: { kind: "choice", options: [R`Thiếu trường hợp $x<-2$, vì $x=-3$ cũng cho $x^2-4>0$.`, R`Phải là $x>4$.`, R`Không có lỗi, vì $x=-3$ không thỏa bất phương trình.`], correct: 0 } },
        ],
        { topicId: "quadratic" }),
      bai("bpt-bac-hai", "Bất phương trình bậc hai",
        R`Lập bảng dấu của tam thức $ax^2+bx+c$ với $a\neq 0$. Tập nghiệm là hợp các khoảng có dấu đúng chiều bất phương trình. Bất phương trình không chặt nhận thêm các nghiệm của tam thức.`,
        [vd(R`Giải $x^2-5x+6\le 0$.`,
          [
            buoc(R`Tam thức có hai nghiệm $2$ và $3$, và âm trên khoảng giữa.`, "Hệ số bậc hai dương. Dấu âm nằm giữa hai nghiệm đơn."),
            buoc(R`Bất phương trình có dấu nhỏ hơn hoặc bằng, nên tập nghiệm là $[2;3]$.`, "Hai đầu mút làm tam thức bằng $0$, và $0$ thỏa bất phương trình không chặt."),
          ],
          R`Tập nghiệm là $[2;3]$.`,
          [{ expr: "solve_univariate_inequality(x**2-5*x+6<=0, x, relational=False)", expect: "Interval(2, 3)" }],
        )],
        [
          luyen(R`Giải $x^2-4>0$.`, R`Tập nghiệm là $(-\infty;-2)\cup(2;+\infty)$.`, [{ expr: "solve_univariate_inequality(x**2-4>0, x, relational=False)", expect: "Union(Interval.open(-oo, -2), Interval.open(2, oo))" }], "Bất phương trình chặt loại hai nghiệm. Hệ số bậc hai dương nên giữ hai khoảng ngoài."),
          luyen(R`Giải $x^2-4\le 0$.`, R`Tập nghiệm là $[-2;2]$.`, [{ expr: "solve_univariate_inequality(x**2-4<=0, x, relational=False)", expect: "Interval(-2, 2)" }], "Dấu nhỏ hơn hoặc bằng nhận cả hai nghiệm và khoảng ở giữa."),
          luyen(R`Số $x=3$ có thuộc tập nghiệm của $x^2-5x+6\le 0$ không?`, R`Có, vì $x=3$ là một nghiệm của tam thức.`, [{ expr: "solve(x**2-5*x+6, x)[1]", expect: "3" }], "Bất phương trình không chặt nhận nghiệm làm tam thức bằng không."),
        ],
        { topicId: "ineq" }),
      bai("quy-ve-bac-hai", "Phương trình quy về phương trình bậc hai",
        R`Với phương trình chứa căn bậc hai, điều kiện cần gồm căn thức xác định và vế còn lại không âm. Bình phương là hệ quả, chưa đủ. Mỗi nghiệm của phương trình mới phải được thử lại.`,
        [vd(R`Giải $\sqrt{x+1}=x-1$.`,
          [
            buoc(R`Điều kiện cần là $x\ge 1$. Bình phương được $x(x-3)=0$, nên các ứng viên là $0$ và $3$.`, "Bình phương bảo toàn đẳng thức nên chỉ là điều kiện cần. Phương trình hệ quả có hai nghiệm."),
            buoc(R`Loại $x=0$ vì không thỏa $x\ge 1$. Giữ $x=3$.`, "Tại $x=3$, hai vế cùng bằng $2$. Nghiệm bị loại không được ghi vào tập nghiệm."),
          ],
          R`Nghiệm duy nhất là $x=3$.`,
          [{ expr: "solve(Eq(sqrt(x+1), x-1), x)[0]", expect: "3" }],
        )],
        [
          luyen(R`Giải $\sqrt{x}=x-2$.`, R`Nghiệm duy nhất là $x=4$.`, [{ expr: "solve(Eq(sqrt(x), x-2), x)[0]", expect: "4" }], W.can),
          luyen(R`Phương trình sau khi bình phương $\sqrt{x+1}=x-1$ có ứng viên $x=0$. Ứng viên này có được giữ không?`, R`Không được giữ, vì $0$ không thuộc điều kiện $x\ge 1$.`, [{ expr: "solve((x+1)-(x-1)**2, x)[0]", expect: "0" }], "Ứng viên của phương trình hệ quả vẫn phải đối chiếu với điều kiện và với phương trình ban đầu."),
          luyen(R`Giải $x^2=9$ trong số thực.`, R`Hai nghiệm là $x=-3$ và $x=3$.`, [{ expr: "solve(x**2-9, x)[1]", expect: "3" }], "Phương trình $x^2=a$ với $a>0$ có hai nghiệm đối nhau. Cả hai đều được giữ khi không có điều kiện phụ."),
        ],
        { topicId: "quadratic" }),
    ]),
    chuong("luong-giac", "Hệ thức lượng trong tam giác", [
      bai("gtlg", "Giá trị lượng giác của góc từ $0^\\circ$ đến $180^\\circ$",
        R`Với góc $\alpha$ từ $0^\circ$ đến $180^\circ$, $\sin(180^\circ-\alpha)=\sin\alpha$ và $\cos(180^\circ-\alpha)=-\cos\alpha$. Sin không âm trên đoạn này. Côsin âm khi góc lớn hơn $90^\circ$.`,
        [vd(R`Tính $\sin 150^\circ$ và $\cos 150^\circ$.`,
          [
            buoc(R`Góc $150^\circ$ bù với $30^\circ$, nên $\sin 150^\circ=\sin 30^\circ=\frac{1}{2}$.`, "Công thức góc bù giữ nguyên sin. Giá trị sin của $30^\\circ$ bằng $\\frac{1}{2}$."),
            buoc(R`Côsin đổi dấu: $\cos 150^\circ=-\cos 30^\circ=-\frac{\sqrt{3}}{2}$.`, "Công thức góc bù là $\\cos(180^\\circ-\\alpha)=-\\cos\\alpha$. Góc $150^\\circ$ ở góc phần tư thứ hai nên côsin âm."),
          ],
          R`Sin bằng $\frac{1}{2}$ và côsin bằng $-\frac{\sqrt{3}}{2}$.`,
          [
            { expr: "sin(5*pi/6)", expect: "Rational(1,2)" },
            { expr: "cos(5*pi/6)", expect: "-sqrt(3)/2" },
          ],
        )],
        [
          luyen(R`Tính $\sin 90^\circ$.`, R`Sin bằng $1$.`, [{ expr: "sin(pi/2)", expect: "1" }], "Góc vuông có sin bằng $1$ và côsin bằng $0$."),
          luyen(R`Tính $\cos 120^\circ$.`, R`Côsin bằng $-\frac{1}{2}$.`, [{ expr: "cos(2*pi/3)", expect: "Rational(-1,2)" }], W.sin180),
          luyen(R`Tính $\sin 0^\circ$.`, R`Sin bằng $0$.`, [{ expr: "sin(0)", expect: "0" }], "Góc $0^\\circ$ nằm trên cạnh đầu của đường tròn lượng giác, tung độ bằng $0$."),
        ],
        { topicId: "trig" }),
      bai("dinh-li-sin", "Định lí sin",
        R`Trong một tam giác, $\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}=2R$. Mỗi cạnh đứng với sin của góc đối diện cạnh đó.`,
        [vd(R`Cạnh đối diện góc $30^\circ$ bằng $6$. Đường kính đường tròn ngoại tiếp bằng bao nhiêu?`,
          [
            buoc(R`Định lí sin cho $\frac{6}{\sin 30^\circ}=2R$.`, "Cạnh và góc đối diện lập thành một tỉ số bằng đường kính đường tròn ngoại tiếp."),
            buoc(R`Vì $\sin 30^\circ=\frac{1}{2}$, ta có $2R=12$.`, "Chia cho $\\frac{1}{2}$ là nhân với $2$. Đường kính chính là $2R$."),
          ],
          R`Đường kính bằng $12$.`,
          [{ expr: "6/sin(pi/6)", expect: "12" }],
        )],
        [
          luyen(R`Góc $A=30^\circ$, góc $B=45^\circ$ và cạnh $a=\sqrt{2}$. Tính cạnh $b$.`, R`Cạnh $b$ bằng $2$.`, [{ expr: "sqrt(2)*(sin(pi/4)/sin(pi/6))", expect: "2" }], W.sinlaw),
          luyen(R`Cạnh đối diện góc $90^\circ$ bằng $10$. Bán kính đường tròn ngoại tiếp bằng bao nhiêu?`, R`Bán kính bằng $5$.`, [{ expr: "10/sin(pi/2)/2", expect: "5" }], "Sin của góc vuông bằng $1$, nên cạnh huyền bằng đường kính. Bán kính là một nửa đường kính."),
          luyen(R`Nếu $\frac{a}{\sin A}=8$ và $\sin B=\frac{1}{2}$, tính cạnh $b$.`, R`Cạnh $b$ bằng $4$.`, [{ expr: "8*Rational(1,2)", expect: "4" }], "Nhân tỉ số chung với sin của góc đối diện cạnh cần tìm."),
        ],
        { topicId: "triangle" }),
      bai("giai-tam-giac", "Giải tam giác",
        R`Hai cạnh và góc xen giữa xác định một tam giác. Cạnh thứ ba tìm bằng định lí côsin. Diện tích tìm bằng $\frac{1}{2}ab\sin C$ với đúng góc xen giữa.`,
        [vd(R`Hai cạnh bằng $5$ và $5$, góc xen giữa bằng $60^\circ$. Tính cạnh thứ ba.`,
          [
            buoc(R`Bình phương cạnh thứ ba bằng $25+25-25=25$.`, "Côsin của $60^\\circ$ bằng $\\frac{1}{2}$, nên số hạng $2ab\\cos C$ bằng $25$."),
            buoc(R`Cạnh thứ ba bằng $5$.`, "Căn không âm của $25$ là $5$. Ba cạnh bằng nhau, khớp với góc kẹp $60^\\circ$."),
          ],
          R`Cạnh thứ ba bằng $5$.`,
          [{ expr: "sqrt(5**2+5**2-2*5*5*cos(pi/3))", expect: "5" }],
        )],
        [
          luyen(R`Hai cạnh $3$ và $4$ kẹp góc $90^\circ$. Cạnh còn lại bằng bao nhiêu?`, R`Cạnh còn lại bằng $5$.`, [{ expr: "sqrt(3**2+4**2-2*3*4*cos(pi/2))", expect: "5" }], W.giai),
          luyen(R`Hai cạnh $6$ và $4$ kẹp góc $30^\circ$. Diện tích bằng bao nhiêu?`, R`Diện tích bằng $6$.`, [{ expr: "Rational(1,2)*6*4*sin(pi/6)", expect: "6" }], "Diện tích dùng sin của góc xen giữa hai cạnh đã chọn."),
          luyen(R`Tam giác đều cạnh $2$ có diện tích bằng bao nhiêu?`, R`Diện tích bằng $\sqrt{3}$.`, [{ expr: "Rational(1,2)*2*2*sin(pi/3)", expect: "sqrt(3)" }], "Góc xen giữa hai cạnh của tam giác đều bằng $60^\\circ$."),
        ],
        { topicId: "triangle", figure: "triangle" }),
    ]),
    chuong("vecto", "Vectơ", [
      bai("tong-hieu", "Tổng, hiệu và tích của vectơ với một số",
        R`Với $\vec u=(x_1;y_1)$ và $\vec v=(x_2;y_2)$, tổng là $(x_1+x_2;y_1+y_2)$ và hiệu là $(x_1-x_2;y_1-y_2)$. Tích $k\vec u$ là $(kx_1;ky_1)$.`,
        [vd(R`Cho $\vec u=(2;1)$ và $\vec v=(1;-3)$. Tính $\vec u+\vec v$ và $3\vec u$.`,
          [
            buoc(R`Tổng bằng $(3;-2)$.`, "Cộng từng tọa độ: hoành $2+1$, tung $1+(-3)$."),
            buoc(R`Tích $3\vec u$ bằng $(6;3)$.`, "Nhân cả hai tọa độ với cùng một số $3$. Thứ tự hoành, tung được giữ."),
          ],
          R`Tổng là $(3;-2)$ và $3\vec u$ là $(6;3)$.`,
          [
            { expr: "2+1", expect: "3" },
            { expr: "1+(-3)", expect: "-2" },
          ],
        )],
        [
          luyen(R`Tính $(4;1)-(1;3)$.`, R`Hiệu bằng $(3;-2)$.`, [{ expr: "4-1", expect: "3" }], W.vec),
          luyen(R`Tính $2(1;4)$.`, R`Tích bằng $(2;8)$.`, [{ expr: "2*4", expect: "8" }], "Tích với một số nhân cả hai tọa độ của vectơ."),
          luyen(R`Tính $2(1;0)+(0;5)$.`, R`Kết quả là $(2;5)$.`, [{ expr: "2*1+0", expect: "2" }], "Nhân trước, rồi cộng từng tọa độ của vectơ còn lại."),
        ],
        { topicId: "vector" }),
      bai("tich-vh", "Tích vô hướng",
        R`Tích vô hướng là $x_1x_2+y_1y_2$. Khi cả hai vectơ khác vectơ không, $\cos(\vec u,\vec v)=\frac{\vec u\cdot\vec v}{|\vec u||\vec v|}$. Hai vectơ vuông góc khi và chỉ khi tích vô hướng bằng $0$.`,
        [vd(R`Cho $\vec u=(1;2)$ và $\vec v=(3;-1)$. Tính tích vô hướng.`,
          [
            buoc(R`Tích từng cặp tọa độ là $1\cdot 3$ và $2\cdot(-1)$.`, "Định nghĩa trong mặt phẳng chỉ có hai số hạng này."),
            buoc(R`Tổng bằng $3-2=1$.`, "Cộng hai tích thành phần. Kết quả là một số, chưa phải một vectơ."),
          ],
          R`Tích vô hướng bằng $1$.`,
          [{ expr: "1*3+2*(-1)", expect: "1" }],
        )],
        [
          luyen(R`Tích vô hướng của $(2;0)$ và $(0;5)$ bằng bao nhiêu?`, R`Tích vô hướng bằng $0$, nên hai vectơ vuông góc.`, [{ expr: "2*0+0*5", expect: "0" }], W.dot),
          luyen(R`Tính $\cos$ của góc giữa $(1;2)$ và $(3;-1)$, biết tích vô hướng bằng $1$ và mẫu bằng $\sqrt{50}$.`, R`Côsin bằng $\frac{\sqrt{2}}{10}$.`, [{ expr: "1/sqrt(50)", expect: "sqrt(2)/10" }], "Côsin là tích vô hướng chia cho tích hai độ dài. Mẫu khác $0$ vì cả hai vectơ đều khác vectơ không."),
          luyen(R`Độ dài vectơ $(3;4)$ bằng bao nhiêu?`, R`Độ dài bằng $5$.`, [{ expr: "sqrt(3**2+4**2)", expect: "5" }], "Độ dài là căn không âm của tổng bình phương hai tọa độ."),
        ],
        { topicId: "vector" }),
    ]),
    chuong("toa-do", "Phương pháp tọa độ trong mặt phẳng", [
      bai("duong-thang", "Phương trình đường thẳng",
        R`Đường $ax+by+c=0$ với $a$ và $b$ không đồng thời bằng $0$ có vectơ pháp tuyến $\vec n=(a;b)$ và một vectơ chỉ phương $\vec u$ thỏa $\vec u\cdot\vec n=0$. Phương trình tham số qua $M_0(x_0;y_0)$ là $x=x_0+ut$, $y=y_0+vt$. Khoảng cách từ $M_0$ đến đường thẳng là $\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$.`,
        [vd(R`Cho đường $x+y-4=0$. Nêu một pháp tuyến, một chỉ phương, và khoảng cách từ gốc tọa độ đến đường.`,
          [
            buoc(R`Một vectơ pháp tuyến là $(1;1)$. Một vectơ chỉ phương là $(1;-1)$, vì tích vô hướng bằng $0$.`, "Hệ số của $x$ và của $y$ là hai tọa độ pháp tuyến. Chỉ phương vuông góc với pháp tuyến."),
            buoc(R`Khoảng cách từ $(0;0)$ bằng $\frac{|-4|}{\sqrt{2}}=2\sqrt{2}$.`, "Tử là trị tuyệt đối của vế trái tại điểm. Mẫu là độ dài pháp tuyến, khác $0$."),
          ],
          R`Pháp tuyến $(1;1)$, chỉ phương $(1;-1)$, khoảng cách bằng $2\sqrt{2}$.`,
          [
            { expr: "1*1+1*(-1)", expect: "0" },
            { expr: "Abs(0+0-4)/sqrt(1**2+1**2)", expect: "2*sqrt(2)" },
          ],
        )],
        [
          luyen(R`Khoảng cách từ điểm $(1;1)$ đến đường $x+y-4=0$ bằng bao nhiêu?`, R`Khoảng cách bằng $\sqrt{2}$.`, [{ expr: "Abs(1+1-4)/sqrt(1**2+1**2)", expect: "sqrt(2)" }], "Cùng công thức khoảng cách. Tử $|1+1-4|$ bằng $2$, mẫu bằng $\\sqrt{2}$."),
          luyen(R`Đường $2x-y+3=0$ có pháp tuyến $(2;-1)$. Vectơ $(1;2)$ có phải một chỉ phương không?`, R`Có, vì tích vô hướng với pháp tuyến bằng $0$.`, [{ expr: "2*1+(-1)*2", expect: "0" }], "Chỉ phương vuông góc với pháp tuyến. Cả hai vectơ đều khác vectơ không."),
          luyen(R`Đường tham số $x=1+2t$, $y=3-t$. Tại $t=2$, điểm có tọa độ nào?`, R`Điểm là $(5;1)$.`, [{ expr: "1+2*2", expect: "5" }, { expr: "3-2", expect: "1" }], "Tham số nhân từng tọa độ của chỉ phương rồi cộng vào điểm mốc."),
        ]),
      bai("duong-tron", "Phương trình đường tròn",
        R`Đường tròn tâm $I(a;b)$ bán kính $R>0$ có phương trình $(x-a)^2+(y-b)^2=R^2$. Một điểm thuộc đường tròn khi khoảng cách từ điểm đó tới tâm bằng $R$.`,
        [vd(R`Đường tròn $(x-1)^2+(y-2)^2=9$. Nêu tâm, bán kính, và kiểm tra điểm $(4;2)$.`,
          [
            buoc(R`Tâm là $(1;2)$ và bán kính bằng $3$.`, "Vế phải là bình phương bán kính. Căn không âm của $9$ bằng $3$."),
            buoc(R`Khoảng cách từ $(4;2)$ tới tâm bằng $3$, nên điểm thuộc đường tròn.`, "Hoành lệch $3$, tung lệch $0$. Khoảng cách bằng bán kính là điều kiện cần và đủ để điểm nằm trên đường tròn."),
          ],
          R`Tâm $(1;2)$, bán kính $3$, và điểm $(4;2)$ thuộc đường tròn.`,
          [{ expr: "sqrt((4-1)**2+(2-2)**2)", expect: "3" }],
        )],
        [
          luyen(R`Đường tròn tâm $(0;0)$ bán kính $5$ có phương trình nào?`, R`Phương trình là $x^2+y^2=25$.`, [{ expr: "5**2", expect: "25" }], W.tron),
          luyen(R`Điểm $(0;5)$ có thuộc đường tròn $x^2+y^2=25$ không?`, R`Có, vì khoảng cách tới gốc bằng $5$.`, [{ expr: "sqrt(0**2+5**2)", expect: "5" }], "Điểm thuộc đường tròn khi bình phương khoảng cách bằng bình phương bán kính."),
          luyen(R`Bán kính của $(x+2)^2+(y-1)^2=4$ bằng bao nhiêu?`, R`Bán kính bằng $2$.`, [{ expr: "sqrt(4)", expect: "2" }], "Tâm là $(-2;1)$. Bán kính là căn không âm của vế phải."),
        ]),
    ]),
    chuong("to-hop", "Đại số tổ hợp", [
      bai("quy-tac", "Quy tắc cộng và quy tắc nhân",
        R`Quy tắc nhân dùng khi một việc gồm các bước nối tiếp. Quy tắc cộng dùng khi các cách thực hiện loại trừ lẫn nhau. Cộng nhầm một dãy bước sẽ đếm thiếu.`,
        [vd(R`Từ $A$ tới $B$ có $2$ đường, từ $B$ tới $C$ có $3$ đường, và có $4$ đường thẳng từ $A$ tới $C$. Có bao nhiêu cách đi từ $A$ tới $C$ nếu chỉ xét đường qua $B$ hoặc đường thẳng?`,
          [
            buoc(R`Đi qua $B$ có $2\cdot 3=6$ cách.`, "Hai chặng nối tiếp, mỗi đường chặng sau ghép được với mỗi đường chặng trước."),
            buoc(R`Hai kiểu đường loại trừ nhau, nên tổng cộng $6+4=10$ cách.`, "Một cách đi không vừa qua $B$ vừa là đường thẳng. Quy tắc cộng áp dụng cho hai trường hợp này."),
          ],
          R`Có $10$ cách.`,
          [{ expr: "2*3+4", expect: "10" }],
        )],
        [
          luyen(R`Một phần ăn gồm một món trong $3$ món và một đồ uống trong $4$ loại. Có bao nhiêu phần ăn?`, R`Có $12$ phần ăn.`, [{ expr: "3*4", expect: "12" }], W.dem),
          luyen(R`Chọn một bạn trong $5$ bạn hoặc một bạn trong $4$ bạn của nhóm khác, hai nhóm rời nhau. Có bao nhiêu cách?`, R`Có $9$ cách.`, [{ expr: "5+4", expect: "9" }], "Hai nhóm rời nhau nên các cách loại trừ nhau và được cộng."),
          luyen(R`Xếp một chữ số hàng chục từ $2$ chữ số chẵn và một hàng đơn vị từ $3$ chữ số còn lại. Có bao nhiêu số?`, R`Có $6$ số.`, [{ expr: "2*3", expect: "6" }], "Hai hàng là hai bước nối tiếp, nên nhân số cách của từng hàng."),
        ],
        { topicId: "combo" }),
      bai("hoan-vi", "Hoán vị và chỉnh hợp",
        R`Hoán vị của $n$ phần tử khác nhau là $n!$. Chỉnh hợp chập $k$ là $A_n^k=n(n-1)\cdots(n-k+1)$. Cả hai đều kể thứ tự.`,
        [vd(R`Có $4$ quyển sách khác nhau xếp vào một hàng. Có bao nhiêu cách xếp?`,
          [
            buoc(R`Xếp đủ bốn quyển và có thứ tự, nên dùng hoán vị $4!$.`, "Đổi chỗ hai quyển tạo một cách xếp khác. Mọi quyển đều được dùng."),
            buoc(R`Ta có $4!=24$.`, "Nhân $4\\cdot 3\\cdot 2\\cdot 1$. Không chia cho giai thừa vì thứ tự được tính là khác nhau."),
          ],
          R`Có $24$ cách xếp.`,
          [{ expr: "factorial(4)", expect: "24" }],
        )],
        [
          luyen(R`Số mật khẩu $3$ chữ số khác nhau lập từ năm chữ số $1;\ 2;\ 3;\ 4;\ 5$ bằng bao nhiêu?`, R`Có $60$ mật khẩu.`, [{ expr: "5*4*3", expect: "60" }], W.hv),
          luyen(R`Chọn lần lượt trưởng và phó từ $5$ bạn. Có bao nhiêu cách?`, R`Có $20$ cách.`, [{ expr: "5*4", expect: "20" }], "Hai chức vụ khác nhau nên kể thứ tự. Chọn trưởng trước rồi chọn phó trong số bạn còn lại."),
          luyen(R`Tính $3!$.`, R`Hoán vị bằng $6$.`, [{ expr: "factorial(3)", expect: "6" }], "Ba phần tử khác nhau có $3\\cdot 2\\cdot 1$ cách xếp đủ."),
          { ...luyen(R`Nam tính số cách xếp $4$ bạn thành một hàng là $4^2=16$. Lỗi sai nằm ở đâu?`, R`Phải là hoán vị: $4!=24$.`, [{ expr: "factorial(4)", expect: "24" }], R`Mỗi bạn chỉ đứng một vị trí nên số cách là $4\cdot3\cdot2\cdot1=24$.`), hints: ["Nếu một bạn đã đứng đầu hàng, những ai còn có thể đứng ở vị trí thứ hai?", "Thử vẽ các ô cho từng vị trí và ghi số lựa chọn còn lại vào mỗi ô."], ask: { kind: "choice", options: [R`Phải là $4+4=8$.`, R`Phải là hoán vị: $4!=24$.`, R`Không có lỗi, vì mỗi vị trí có $4$ lựa chọn.`], correct: 1 } },
        ],
        { topicId: "combo" }),
      bai("to-hop-bai", "Tổ hợp",
        R`Số cách chọn $k$ phần tử từ $n$ phần tử, không kể thứ tự, là $C_n^k=\frac{n!}{k!(n-k)!}$. Đổi thứ tự trong một bộ không tạo cách mới thì không dùng chỉnh hợp.`,
        [vd(R`Chọn $3$ bạn từ $10$ bạn để đi trực, không phân biệt vai trò. Có bao nhiêu cách?`,
          [
            buoc(R`Không phân biệt vai trò nên dùng tổ hợp $C_{10}^3$.`, "Đổi chỗ ba bạn trong một nhóm trực không thành một cách mới."),
            buoc(R`Ta có $C_{10}^3=\frac{10\cdot 9\cdot 8}{6}=120$.`, "Chia cho $3!$ vì mỗi bộ ba bị đếm sáu lần nếu giữ thứ tự chọn."),
          ],
          R`Có $120$ cách.`,
          [{ expr: "binomial(10,3)", expect: "120" }],
        )],
        [
          luyen(R`Chọn $2$ bạn từ $30$ bạn, không phân biệt chức vụ. Có bao nhiêu cách?`, R`Có $435$ cách.`, [{ expr: "binomial(30,2)", expect: "435" }], W.tohop),
          luyen(R`Tính $C_5^2$.`, R`Tổ hợp bằng $10$.`, [{ expr: "binomial(5,2)", expect: "10" }], "Mỗi cặp bị đếm hai lần trong tích $5\\cdot 4$, nên chia cho $2$."),
          luyen(R`Tính $C_6^1$.`, R`Tổ hợp bằng $6$.`, [{ expr: "binomial(6,1)", expect: "6" }], "Chọn một phần tử từ sáu phần tử có đúng sáu cách."),
        ],
        { topicId: "combo" }),
      bai("nhi-thuc", "Nhị thức Newton",
        R`Nhị thức Newton viết $(a+b)^n=\sum_{k=0}^{n}C_n^k a^{n-k}b^k$. Trong các bài này, số mũ $n$ không vượt quá $5$. Hệ số của số hạng ứng với $k$ là $C_n^k$ nhân các hệ số đến từ hai thừa số.`,
        [vd(R`Tìm hệ số của $x^2$ trong $(1+2x)^5$.`,
          [
            buoc(R`Số hạng ứng với $k=2$ là $C_5^2\cdot 1^{3}\cdot(2x)^2$.`, "Số mũ của $x$ bằng chỉ số $k$. Số mũ của nhị thức là $5$, không vượt quá năm."),
            buoc(R`Hệ số bằng $C_5^2\cdot 4=10\cdot 4=40$.`, "Tổ hợp chập hai của năm bằng $10$, và bình phương của $2$ bằng $4$."),
          ],
          R`Hệ số của $x^2$ bằng $40$.`,
          [{ expr: "binomial(5,2)*2**2", expect: "40" }],
        )],
        [
          luyen(R`Tìm hệ số của $x^3$ trong $(1+x)^5$.`, R`Hệ số bằng $10$.`, [{ expr: "binomial(5,3)", expect: "10" }], W.newton),
          luyen(R`Tìm hệ số của $x$ trong $(1+3x)^4$.`, R`Hệ số bằng $12$.`, [{ expr: "binomial(4,1)*3", expect: "12" }], "Lấy $k=1$. Tổ hợp $C_4^1$ nhân với hệ số $3$ của thừa số $3x$."),
          luyen(R`Khai triển $(1+x)^5$ có bao nhiêu số hạng?`, R`Có $6$ số hạng, ứng với $k$ từ $0$ đến $5$.`, [{ expr: "5-0+1", expect: "6" }], "Số mũ không vượt quá năm, nên chỉ số $k$ chạy từ $0$ đến $5$ và có sáu giá trị."),
        ],
        { topicId: "combo" }),
    ]),
    chuong("thong-ke", "Thống kê", [
      bai("sai-so", "Số gần đúng và sai số",
        R`Nếu $a$ là số gần đúng của số đúng $x$ thì sai số tuyệt đối là $|a-x|$. Sai số tương đối là sai số tuyệt đối chia cho trị tuyệt đối của số đúng khi số đúng khác $0$.`,
        [vd(R`Lấy $3{,}14$ làm số gần đúng của $\pi$. Sai số tuyệt đối bằng bao nhiêu?`,
          [
            buoc(R`Sai số tuyệt đối là $\left|\pi-\frac{314}{100}\right|$.`, "Số gần đúng trừ số đúng, rồi lấy trị tuyệt đối. Chiều của hiệu không đổi độ lớn sai số."),
            buoc(R`Giá trị bằng $\pi-\frac{157}{50}$.`, "Vì $\\pi$ lớn hơn $3{,}14$, trị tuyệt đối bỏ được dấu trừ và giữ hiệu theo thứ tự này."),
          ],
          R`Sai số tuyệt đối bằng $\pi-\frac{157}{50}$.`,
          [{ expr: "Abs(pi-Rational(314,100))", expect: "pi-Rational(157,50)" }],
        )],
        [
          luyen(R`Số gần đúng $2{,}4$ của số đúng $2{,}37$ có sai số tuyệt đối bao nhiêu?`, R`Sai số tuyệt đối bằng $0{,}03$.`, [{ expr: "Abs(Rational(24,10)-Rational(237,100))", expect: "Rational(3,100)" }], W.saiso),
          luyen(R`Số đúng $20$, số gần đúng $19$. Sai số tuyệt đối bằng bao nhiêu?`, R`Sai số tuyệt đối bằng $1$.`, [{ expr: "Abs(19-20)", expect: "1" }], "Trị tuyệt đối của hiệu không phụ thuộc thứ tự trừ khi đã đặt trong dấu trị tuyệt đối."),
          luyen(R`Sai số tuyệt đối bằng $1$ và số đúng bằng $20$. Sai số tương đối bằng bao nhiêu?`, R`Sai số tương đối bằng $\frac{1}{20}$.`, [{ expr: "1/20", expect: "Rational(1,20)" }], "Sai số tương đối là sai số tuyệt đối chia cho trị tuyệt đối của số đúng."),
        ]),
      bai("trung-vi", "Trung vị, tứ phân vị và mốt",
        R`Sắp dãy tăng. Nếu số phần tử chẵn, trung vị là trung bình của hai số giữa, rồi chia dãy thành hai nửa bằng nhau. Tứ phân vị thứ nhất là trung vị của nửa dưới, tứ phân vị thứ ba là trung vị của nửa trên. Mốt là giá trị có tần số lớn nhất.`,
        [vd(R`Dãy đã xếp $1;\ 3;\ 5;\ 7;\ 9;\ 11$. Tìm trung vị, tứ phân vị thứ nhất và tứ phân vị thứ ba.`,
          [
            buoc(R`Hai số giữa là $5$ và $7$, nên trung vị bằng $6$.`, "Sáu số, vị trí giữa là số thứ ba và thứ tư. Trung vị là trung bình của đúng hai số đó."),
            buoc(R`Nửa dưới $1;\ 3;\ 5$ có số giữa $3$. Nửa trên $7;\ 9;\ 11$ có số giữa $9$.`, "Mỗi nửa giữ một trong hai số đứng giữa. Số giữa của nửa là tứ phân vị tương ứng."),
          ],
          R`Trung vị bằng $6$, tứ phân vị thứ nhất bằng $3$ và tứ phân vị thứ ba bằng $9$.`,
          [{ expr: "Rational(5+7,2)", expect: "6" }],
        )],
        [
          luyen(R`Dãy $2;\ 4;\ 4;\ 6$ có mốt bằng bao nhiêu?`, R`Mốt bằng $4$, vì giá trị này xuất hiện $2$ lần, nhiều hơn mỗi giá trị còn lại.`, [{ expr: "(2==4)+(4==4)+(4==4)+(6==4)", expect: "2" }], "Mốt là giá trị có tần số lớn nhất. Đếm số lần xuất hiện của $4$ trong dãy được hai lần."),
          luyen(R`Dãy đã xếp $1;\ 2;\ 3;\ 4$. Trung vị bằng bao nhiêu?`, R`Trung vị bằng $\frac{5}{2}$.`, [{ expr: "Rational(2+3,2)", expect: "Rational(5,2)" }], "Bốn số, hai số giữa là số thứ hai và số thứ ba."),
          luyen(R`Với dãy $1;\ 3;\ 5;\ 7;\ 9;\ 11$, tứ phân vị thứ nhất bằng bao nhiêu?`, R`Tứ phân vị thứ nhất bằng $3$.`, [{ expr: "Rational(1+5,2)", expect: "3" }], "Nửa dưới gồm ba số $1;\\ 3;\\ 5$. Số giữa của nửa này là tứ phân vị thứ nhất."),
        ],
        { topicId: "combo", figure: "bar" }),
      bai("phuong-sai", "Khoảng biến thiên, phương sai và độ lệch chuẩn",
        R`Khoảng biến thiên là hiệu giữa giá trị lớn nhất và giá trị nhỏ nhất. Phương sai là $\frac{1}{n}\sum (x_i-\bar x)^2$. Độ lệch chuẩn là căn không âm của phương sai.`,
        [vd(R`Với dãy điểm $2;\ 4;\ 4;\ 6;\ 9$, tính khoảng biến thiên và phương sai.`,
          [
            buoc(R`Khoảng biến thiên bằng $9-2=7$ điểm.`, "Lấy giá trị lớn nhất trừ giá trị nhỏ nhất sau khi đã nhìn cả dãy."),
            buoc(R`Trung bình bằng $5$. Phương sai bằng $\frac{9+1+1+1+16}{5}=\frac{28}{5}$ điểm$^2$.`, "Các độ lệch so với trung bình là $-3;\\ -1;\\ -1;\\ 1;\\ 4$. Chia tổng bình phương cho số phần tử."),
          ],
          R`Khoảng biến thiên bằng $7$ điểm và phương sai bằng $\frac{28}{5}$ điểm$^2$.`,
          [{ expr: "Rational((2-5)**2+(4-5)**2+(4-5)**2+(6-5)**2+(9-5)**2,5)", expect: "Rational(28,5)" }],
        )],
        [
          luyen(R`Độ lệch chuẩn của dãy có phương sai $\frac{28}{5}$ bằng bao nhiêu?`, R`Độ lệch chuẩn bằng $\sqrt{\frac{28}{5}}$ điểm.`, [{ expr: "sqrt(Rational(28,5))", expect: "sqrt(28)/sqrt(5)" }], W.ps),
          luyen(R`Dãy $1;\ 2;\ 3$ có phương sai bằng bao nhiêu?`, R`Phương sai bằng $\frac{2}{3}$ điểm$^2$.`, [{ expr: "Rational((1-2)**2+(2-2)**2+(3-2)**2,3)", expect: "Rational(2,3)" }], "Trung bình bằng $2$. Chia tổng bình phương hai độ lệch khác không cho ba phần tử."),
          luyen(R`Dãy $4;\ 7;\ 10$ có khoảng biến thiên bằng bao nhiêu?`, R`Khoảng biến thiên bằng $6$.`, [{ expr: "10-4", expect: "6" }], "Hiệu giữa số lớn nhất và số nhỏ nhất của mẫu."),
        ],
        { topicId: "combo" }),
    ]),
    chuong("xs", "Xác suất", [
      bai("liet-ke", "Xác suất cổ điển bằng liệt kê",
        R`Khi các kết quả đồng khả năng, $P(A)=\frac{n(A)}{n(\Omega)}$. Với hai đồng xu, liệt kê đủ không gian mẫu. Không thay việc liệt kê bằng cách nhân hai xác suất.`,
        [vd(R`Tung hai đồng xu cân đối. Gọi S là mặt sấp và N là mặt ngửa. Tính xác suất được hai mặt ngửa.`,
          [
            buoc(R`Không gian mẫu là $\Omega=\{\mathrm{SS},\mathrm{SN},\mathrm{NS},\mathrm{NN}\}$, có $4$ kết quả.`, "Mỗi đồng xu có hai mặt và thứ tự hai đồng xu được phân biệt trong bộ kết quả. Bốn bộ này phủ hết các khả năng."),
            buoc(R`Chỉ có $\mathrm{NN}$ là hai mặt ngửa, nên xác suất bằng $\frac{1}{4}$.`, "Một kết quả thuận lợi trên bốn kết quả đồng khả năng. Không nhân $\\frac{1}{2}$ với $\\frac{1}{2}$ để thay cho việc đếm."),
          ],
          R`Xác suất hai mặt ngửa bằng $\frac{1}{4}$.`,
          [{ expr: "Rational(1,4)", expect: "1/(1+1+1+1)" }],
        )],
        [
          luyen(R`Với không gian mẫu bốn kết quả ở ví dụ, xác suất được đúng một mặt ngửa bằng bao nhiêu?`, R`Xác suất bằng $\frac{1}{2}$.`, [{ expr: "Rational(2,4)", expect: "Rational(1,2)" }], W.omega),
          luyen(R`Túi có $3$ bi đỏ và $2$ bi xanh, rút một bi. Xác suất được bi đỏ bằng bao nhiêu?`, R`Xác suất bằng $\frac{3}{5}$.`, [{ expr: "Rational(3,3+2)", expect: "Rational(3,5)" }], "Năm bi đồng khả năng, ba bi thuận lợi. Tử và mẫu đều đếm kết quả, không phải tỉ lệ đã nhân sẵn."),
          luyen(R`Một xúc xắc cân đối. Xác suất ra mặt chẵn bằng bao nhiêu?`, R`Xác suất bằng $\frac{1}{2}$.`, [{ expr: "Rational(3,6)", expect: "Rational(1,2)" }], "Sáu mặt đồng khả năng, ba mặt chẵn. Liệt kê mặt chẵn là $2;\\ 4;\\ 6$."),
        ],
        { topicId: "probability" }),
      bai("bien-co-doi", "Biến cố và biến cố đối",
        R`Biến cố đối của $A$, ký hiệu $\overline A$, xảy ra khi $A$ không xảy ra. Với không gian mẫu hữu hạn, $P(\overline A)=1-P(A)$.`,
        [vd(R`Xác suất rút được bi đỏ là $\frac{3}{5}$. Xác suất không rút được bi đỏ bằng bao nhiêu?`,
          [
            buoc(R`Biến cố đối là rút được bi không đỏ.`, "Phần bù của biến cố đỏ trong không gian mẫu chính là biến cố đối."),
            buoc(R`Xác suất bằng $1-\frac{3}{5}=\frac{2}{5}$.`, "Công thức biến cố đối. Hai xác suất cộng lại bằng $1$."),
          ],
          R`Xác suất biến cố đối bằng $\frac{2}{5}$.`,
          [{ expr: "1-Rational(3,5)", expect: "Rational(2,5)" }],
        )],
        [
          luyen(R`Nếu $P(A)=\frac{1}{4}$ thì $P(\overline A)$ bằng bao nhiêu?`, R`Xác suất biến cố đối bằng $\frac{3}{4}$.`, [{ expr: "1-Rational(1,4)", expect: "Rational(3,4)" }], W.doi),
          luyen(R`Xác suất ra mặt $6$ của một xúc xắc cân đối bằng bao nhiêu?`, R`Xác suất bằng $\frac{1}{6}$.`, [{ expr: "Rational(1,6)", expect: "1/6" }], "Sáu mặt đồng khả năng và đúng một mặt thuận lợi."),
          luyen(R`Xác suất không ra mặt $6$ bằng bao nhiêu?`, R`Xác suất bằng $\frac{5}{6}$.`, [{ expr: "1-Rational(1,6)", expect: "Rational(5,6)" }], "Biến cố đối lấy phần còn lại của không gian mẫu."),
        ],
        { topicId: "probability" }),
    ]),
  ],
};

/** Chương bổ sung xen vào cạnh chương cùng mạch. */
export const lop10: GradeBook = {
  ...lop10Base,
  chapters: lop10Base.chapters.flatMap((chapter) => {
    if (chapter.id === "ham-bac-hai") return [lop10HamSo, { ...chapter, lessons: [...chapter.lessons, bptThamSo, vdcBacHai10] }, lop10UngDung];
    if (chapter.id === "luong-giac") return [{ ...chapter, lessons: [...chapter.lessons.flatMap((l) => (l.id === "giai-tam-giac" ? [dinhLiCosin, l] : [l])), dienTichHeron] }];
    if (chapter.id === "xs") return [{ ...chapter, lessons: [...chapter.lessons, vdcXs10] }];
    if (chapter.id === "vecto") return [{ ...chapter, lessons: [quyTacVectoMp, ...chapter.lessons] }, lop10ToaDoVt];
    if (chapter.id === "toa-do") {
      const duongThang = { ...chapter, title: "Đường thẳng trong mặt phẳng", lessons: baiCua(chapter, "duong-thang") };
      const duongTron = { ...lop10DuongTronNC, title: "Đường tròn trong mặt phẳng", lessons: [...baiCua(chapter, "duong-tron"), ...lop10DuongTronNC.lessons, duongTronBaDiem] };
      return [gop(duongThang, null, lop10DuongThangNC), duongTron, { ...lop10ConicNC, lessons: [...lop10ConicNC.lessons, ungDungConic] }];
    }
    if (chapter.id === "thong-ke") return [gop({ ...chapter, lessons: chapter.lessons.flatMap((l) => (l.id === "sai-so" ? [l, soGanDungQuyTron] : [l])) }, null, lop10ThongKeNC)];
    if (chapter.id === "menh-de") return [{ ...chapter, lessons: [...chapter.lessons, menhDeLuongTu] }];
    return [chapter];
  }),
};
