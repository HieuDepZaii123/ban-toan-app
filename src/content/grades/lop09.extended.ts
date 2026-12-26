import { lop09 as source } from "./lop09.ts";
import { extendBook, lessonReader } from "./merge.ts";
import { withFifthDrill, withFourthDrill } from "./lop09.drills.ts";
import type { GradeBook, GradeChapter, GradeLesson } from "./types.ts";
import { bai, buoc, chuong, luyen, vd } from "./types.ts";
import { lop9ThucTe } from "./lopExtra.ts";
import { lop9DaGiacDeu, ngoaiNoiTiepTamGiac, trucCanMau, viTriDuongThangDuongTron, viTriHaiDuongTron } from "./lopNew09.ts";

const R = String.raw;

const lesson = lessonReader(source);
const lop09Base: GradeBook = {
  grade: 9,
  band: "thcs",
  title: "Căn bậc hai và căn bậc ba, hàm số bậc hai, bất phương trình, đường tròn, xác suất, và một chương ôn thi vào lớp 10.",
  chapters: [
    chuong("can", "Căn bậc hai", [
      lesson("rut-gon-can"),
      lesson("nhan-can"),
      bai(
        "can-bac-ba",
        "Căn bậc ba",
        R`Căn bậc ba của số $a$ là số $x$ sao cho $x^3=a$. Mọi số thực đều có đúng một căn bậc ba. Căn bậc ba của số âm là số âm.`,
        [vd(
          R`Tính $\sqrt[3]{27}$ và $\sqrt[3]{-8}$.`,
          [
            buoc(R`Vì $3^3=27$ nên $\sqrt[3]{27}=3$.`, R`Tìm số có lập phương bằng số dưới dấu căn.`),
            buoc(R`Vì $(-2)^3=-8$ nên $\sqrt[3]{-8}=-2$.`, R`Lập phương của một số âm là số âm, nên căn bậc ba của số âm tồn tại.`),
          ],
          R`Hai giá trị là $3$ và $-2$.`,
          [{ expr: "real_root(27,3)", expect: "3" }, { expr: "real_root(-8,3)", expect: "-2" }],
        )],
        [
          luyen(R`Tính $\sqrt[3]{64}$.`, R`Kết quả bằng $4$.`, [{ expr: "real_root(64,3)", expect: "4" }], R`Ta có $4^3=64$, nên căn bậc ba của $64$ là $4$.`),
          luyen(R`Tính $\sqrt[3]{-125}$.`, R`Kết quả bằng $-5$.`, [{ expr: "real_root(-125,3)", expect: "-5" }], R`Ta có $(-5)^3=-125$, nên căn bậc ba là $-5$.`),
          luyen(R`Một khối lập phương có thể tích $216$ xentimét khối. Cạnh của khối dài bao nhiêu xentimét?`, R`Cạnh dài $6$ xentimét.`, [{ expr: "real_root(216,3)", expect: "6" }], R`Thể tích bằng lập phương của cạnh, và $6^3=216$.`),
          { ...luyen(R`Hà nói không có căn bậc ba của $-8$ vì $-8<0$. Lỗi sai nằm ở đâu?`, R`Căn bậc ba xác định với mọi số thực và $\sqrt[3]{-8}=-2$.`, [{ expr: "(-2)**3", expect: "-8" }], R`Lập phương của $-2$ bằng $-8$, nên $\sqrt[3]{-8}=-2$. Khác căn bậc hai, căn bậc ba có với số âm.`), ask: { kind: "choice", options: [R`Phải là $\sqrt[3]{-8}=2$.`, R`Căn bậc ba xác định với mọi số thực và $\sqrt[3]{-8}=-2$.`, R`Hà đúng, căn bậc ba chỉ có với số không âm.`], correct: 1 } },
        ],
        {
          whyTrue: R`Hàm số $y=x^3$ luôn tăng và nhận mọi giá trị thực. Vì thế với mỗi số $a$ có đúng một số $x$ thỏa $x^3=a$, kể cả khi $a$ âm.`,
          pitfalls: R`Cho rằng số âm không có căn bậc ba, giống như căn bậc hai. Căn bậc ba của số âm tồn tại và là số âm.`,
        },
      ),
    ]),
    chuong("ham-b2", "Hàm số $y=ax^2$", [
      lesson("y-ax2"),
      { ...lesson("doi-xung"), drills: [
        lesson("doi-xung").drills[0]!,
        lesson("doi-xung").drills[1]!,
        { ...lesson("doi-xung").drills[2]!, ask: {"kind": "choice", "options": ["Giá trị lớn nhất.", "Giá trị nhỏ nhất."], "correct": 0} },
      ] },
    ]),
    chuong("he-pt", "Hệ phương trình bậc nhất hai ẩn", [
      { ...lesson("he-hai-an"), drills: [...lesson("he-hai-an").drills, {"prompt": "Giải hệ $2x+3y=12$ và $2x-y=4$. Tìm $y$.", "answer": "Giá trị cần tìm là $y=2$.", "checks": [{"expr": "solve([2*x+3*y-12, 2*x-y-4],[x,y])[y]", "expect": "2"}], "why": "Trừ vế theo vế được $4y=8$ nên $y=2$, rồi thế lại được $x=3$."}] },
      lesson("he-the"),
    ]),
    chuong("pt-b2", "Phương trình bậc hai", [
      lesson("delta"),
      lesson("viete"),
    ]),
    chuong("bpt", "Bất phương trình bậc nhất một ẩn", [
      lesson("bpt-mot-an"),
      lesson("bpt-am"),
    ]),
    chuong("lg-vuong", "Tỉ số lượng giác của góc nhọn", [
      lesson("ti-so-lg"),
      lesson("canh-lg"),
    ]),
    chuong("tron", "Đường tròn", [
      lesson("tiep-tuyen"),
      lesson("goc-noi-tiep"),
      bai(
        "tu-giac-noi-tiep",
        "Tứ giác nội tiếp",
        R`Tứ giác nội tiếp là tứ giác có bốn đỉnh cùng nằm trên một đường tròn. Trong tứ giác nội tiếp, tổng hai góc đối bằng $180^\circ$.`,
        [vd(
          R`Tứ giác $ABCD$ nội tiếp đường tròn, góc $A$ bằng $70^\circ$ và góc $B$ bằng $95^\circ$. Tính góc $C$ và góc $D$.`,
          [
            buoc(R`Góc $C$ đối với góc $A$ nên bằng $180^\circ-70^\circ=110^\circ$.`, R`Tổng hai góc đối của tứ giác nội tiếp bằng $180^\circ$.`),
            buoc(R`Góc $D$ đối với góc $B$ nên bằng $180^\circ-95^\circ=85^\circ$.`, R`Áp dụng cùng tính chất cho cặp góc đối còn lại.`),
          ],
          R`Góc $C$ bằng $110^\circ$ và góc $D$ bằng $85^\circ$.`,
          [{ expr: "180-70", expect: "110" }, { expr: "180-95", expect: "85" }],
        )],
        [
          luyen(R`Tứ giác nội tiếp có một góc $120^\circ$. Góc đối của nó bằng bao nhiêu độ?`, R`Góc đối bằng $60^\circ$.`, [{ expr: "180-120", expect: "60" }], R`Hai góc đối của tứ giác nội tiếp bù nhau.`),
          luyen(R`Tứ giác có hai góc đối bằng $100^\circ$ và $70^\circ$. Tứ giác đó có nội tiếp được đường tròn không?`, R`Không, vì tổng hai góc đối khác $180^\circ$.`, [{ expr: "100+70", expect: "170" }], R`Tổng hai góc đối là $170^\circ$, không bằng $180^\circ$ nên tứ giác không nội tiếp.`),
          luyen(R`Hình chữ nhật có nội tiếp được đường tròn không? Tổng hai góc đối của nó bằng bao nhiêu độ?`, R`Có, tổng hai góc đối bằng $180^\circ$.`, [{ expr: "90+90", expect: "180" }], R`Mỗi góc của hình chữ nhật bằng $90^\circ$, nên hai góc đối có tổng $180^\circ$.`),
        ],
        {
          figure: "circle",
          whyTrue: R`Hai góc đối của tứ giác nội tiếp là hai góc nội tiếp chắn hai cung ghép lại thành cả đường tròn $360^\circ$. Mỗi góc bằng nửa số đo cung bị chắn, nên tổng hai góc bằng $180^\circ$.`,
          pitfalls: R`Cho rằng tứ giác nào cũng nội tiếp được. Hình bình hành không phải hình chữ nhật có hai góc đối bằng nhau và khác $90^\circ$, nên không nội tiếp.`,
        },
      ),
      bai(
        "do-dai-cung",
        "Độ dài cung tròn và diện tích hình quạt",
        R`Cung $n^\circ$ của đường tròn bán kính $R$ có độ dài $\frac{\pi Rn}{180}$. Hình quạt tròn ứng với cung đó có diện tích $\frac{\pi R^2n}{360}$.`,
        [vd(
          R`Đường tròn bán kính $6$. Tính độ dài cung $60^\circ$ và diện tích hình quạt tương ứng.`,
          [
            buoc(R`Độ dài cung là $\frac{\pi\cdot 6\cdot 60}{180}=2\pi$.`, R`Cung $60^\circ$ chiếm một phần sáu đường tròn có chu vi $12\pi$.`),
            buoc(R`Diện tích hình quạt là $\frac{\pi\cdot 36\cdot 60}{360}=6\pi$.`, R`Hình quạt $60^\circ$ chiếm một phần sáu hình tròn có diện tích $36\pi$.`),
          ],
          R`Độ dài cung bằng $2\pi$ và diện tích hình quạt bằng $6\pi$.`,
          [{ expr: "pi*6*60/180", expect: "2*pi" }, { expr: "pi*36*60/360", expect: "6*pi" }],
        )],
        [
          luyen(R`Tính độ dài cung $90^\circ$ của đường tròn bán kính $4$.`, R`Độ dài cung bằng $2\pi$.`, [{ expr: "pi*4*90/180", expect: "2*pi" }], R`Cung $90^\circ$ là một phần tư đường tròn có chu vi $8\pi$.`),
          luyen(R`Tính diện tích hình quạt $120^\circ$ của hình tròn bán kính $3$.`, R`Diện tích bằng $3\pi$.`, [{ expr: "pi*9*120/360", expect: "3*pi" }], R`Hình quạt $120^\circ$ chiếm một phần ba hình tròn có diện tích $9\pi$.`),
          luyen(R`Một cung của đường tròn bán kính $9$ dài $3\pi$. Số đo cung bằng bao nhiêu độ?`, R`Số đo cung bằng $60^\circ$.`, [{ expr: "3*pi*180/(pi*9)", expect: "60" }], R`Từ $\frac{\pi\cdot 9\cdot n}{180}=3\pi$ suy ra $n=60$.`),
        ],
        {
          figure: "circle",
          whyTrue: R`Cả đường tròn ứng với $360^\circ$ và có chu vi $2\pi R$. Cung $n^\circ$ chiếm $\frac{n}{360}$ đường tròn, nên độ dài cung và diện tích hình quạt lần lượt bằng $\frac{n}{360}$ của chu vi và của diện tích hình tròn.`,
          pitfalls: R`Dùng mẫu $360$ cho độ dài cung. Công thức độ dài cung đã rút gọn số $2$ nên có mẫu $180$, còn diện tích hình quạt có mẫu $360$.`,
        },
      ),
    ]),
    chuong("khoi", "Hình trụ, hình nón và hình cầu", [
      lesson("tru"),
      lesson("non-cau"),
    ]),
    chuong("tan-so", "Tần số tương đối", [
      lesson("tan-so-tuong-doi"),
      { ...lesson("tong-tuong-doi"), drills: [
        lesson("tong-tuong-doi").drills[0]!,
        lesson("tong-tuong-doi").drills[1]!,
        { ...lesson("tong-tuong-doi").drills[2]!, prompt: "Trung bình của các giá trị đại diện $1;\\ 2;\\ 3$ với tần số $1;\\ 1;\\ 2$ bằng bao nhiêu?" },
      ] },
      bai(
        "khong-gian-mau-9",
        "Không gian mẫu và xác suất",
        R`Không gian mẫu là tập hợp mọi kết quả có thể của một phép thử. Khi các kết quả đồng khả năng, xác suất của biến cố bằng số kết quả thuận lợi chia cho số phần tử của không gian mẫu.`,
        [vd(
          R`Gieo hai đồng xu cân đối và phân biệt. Liệt kê không gian mẫu, rồi tính xác suất được đúng một mặt sấp.`,
          [
            buoc(R`Không gian mẫu gồm $4$ kết quả: SS, SN, NS và NN.`, R`Mỗi đồng xu có hai mặt, hai đồng xu phân biệt cho $2\cdot 2=4$ kết quả.`),
            buoc(R`Biến cố đúng một mặt sấp gồm SN và NS, nên xác suất là $\frac{2}{4}=\frac{1}{2}$.`, R`Có hai kết quả thuận lợi trong bốn kết quả đồng khả năng.`),
          ],
          R`Xác suất bằng $\frac{1}{2}$.`,
          [{ expr: "Rational(2,4)", expect: "Rational(1,2)" }],
        )],
        [
          luyen(R`Gieo một con xúc xắc hai lần. Không gian mẫu có bao nhiêu phần tử?`, R`Không gian mẫu có $36$ phần tử.`, [{ expr: "6*6", expect: "36" }], R`Mỗi lần gieo có $6$ kết quả, hai lần gieo cho $6\cdot 6=36$ cặp.`),
          luyen(R`Gieo một con xúc xắc hai lần. Xác suất để tổng số chấm bằng $7$ là bao nhiêu?`, R`Xác suất bằng $\frac{1}{6}$.`, [{ expr: "Rational(6,36)", expect: "Rational(1,6)" }], R`Có $6$ cặp cho tổng $7$ là $(1;6)$, $(2;5)$, $(3;4)$, $(4;3)$, $(5;2)$ và $(6;1)$.`),
          luyen(R`Hộp có $2$ bi đỏ và $1$ bi xanh. Lấy lần lượt hai bi, không trả lại. Xác suất lấy được hai bi đỏ bằng bao nhiêu?`, R`Xác suất bằng $\frac{1}{3}$.`, [{ expr: "Rational(2*1,3*2)", expect: "Rational(1,3)" }], R`Có $3\cdot 2=6$ cách lấy có thứ tự, trong đó $2\cdot 1=2$ cách được hai bi đỏ.`),
        ],
        {
          whyTrue: R`Liệt kê đầy đủ không gian mẫu bảo đảm không bỏ sót và không đếm trùng kết quả nào. Khi mọi kết quả đồng khả năng, chỉ cần đếm là tính được xác suất.`,
          pitfalls: R`Coi SN và NS là một kết quả. Hai đồng xu phân biệt nên đó là hai kết quả khác nhau của không gian mẫu.`,
        },
      ),
    ]),
    chuong("on-vao-10", "Ôn thi vào lớp 10", [
      bai(
        "on10-rut-gon",
        "Rút gọn biểu thức chứa căn và bài toán phụ",
        R`Câu đầu của đề thi vào lớp 10 thường cho một biểu thức chứa căn: tìm điều kiện xác định, rút gọn, rồi tính giá trị hoặc tìm $x$ để biểu thức thỏa một điều kiện. Làm theo thứ tự: điều kiện trước, quy đồng, phân tích tử và mẫu thành nhân tử, rút gọn, cuối cùng mới thay số.`,
        [vd(
          R`Cho $A=\frac{\sqrt{x}}{\sqrt{x}-1}-\frac{1}{\sqrt{x}-1}$ với $x\ge 0$ và $x\neq 1$. Rút gọn $A$ rồi tính $A$ khi $x=9$.`,
          [
            buoc(R`Hai phân thức có cùng mẫu, nên $A=\frac{\sqrt{x}-1}{\sqrt{x}-1}$.`, R`Cùng mẫu thì trừ hai tử và giữ nguyên mẫu, không cần quy đồng.`),
            buoc(R`Vì $x\neq 1$ nên $\sqrt{x}-1\neq 0$, do đó $A=1$.`, R`Điều kiện $x\neq 1$ bảo đảm mẫu khác $0$ nên được phép rút gọn tử với mẫu.`),
            buoc(R`Với $x=9$ thỏa điều kiện, $A=1$.`, R`Biểu thức đã rút gọn là hằng số trên toàn bộ miền xác định, nên tại $x=9$ cũng bằng $1$.`),
          ],
          R`Biểu thức $A=1$ với mọi $x\ge 0$, $x\neq 1$; tại $x=9$ thì $A=1$.`,
          [{ expr: "(sqrt(9)-1)/(sqrt(9)-1)", expect: "1" }],
        ), vd(
          R`Cho $B=\frac{x-4}{\sqrt{x}-2}$ với $x\ge 0$ và $x\neq 4$. Rút gọn $B$ rồi tìm $x$ để $B=5$.`,
          [
            buoc(R`Viết $x-4=(\sqrt{x}-2)(\sqrt{x}+2)$, nên $B=\sqrt{x}+2$.`, R`Với $x\ge 0$ thì $x=\left(\sqrt{x}\right)^2$, và tử là hiệu hai bình phương.`),
            buoc(R`Giải $\sqrt{x}+2=5$ được $\sqrt{x}=3$, tức $x=9$.`, R`Căn bậc hai số học bằng $3$ khi số dưới căn bằng $3^2$.`),
            buoc(R`Đối chiếu: $x=9$ thỏa $x\ge 0$ và $x\neq 4$, nên nhận.`, R`Nghiệm tìm được phải nằm trong điều kiện xác định đã ghi từ đầu.`),
          ],
          R`Rút gọn được $B=\sqrt{x}+2$, và $B=5$ khi $x=9$.`,
          [{ expr: "(9-4)/(sqrt(9)-2)", expect: "5" }],
        )],
        [
          luyen(R`Rút gọn $\frac{x-9}{\sqrt{x}+3}$ với $x\ge 0$.`, R`Kết quả là $\sqrt{x}-3$.`, [{ expr: "(16-9)/(sqrt(16)+3)", expect: "sqrt(16)-3" }], R`Tử là $(\sqrt{x}-3)(\sqrt{x}+3)$, rút gọn với mẫu $\sqrt{x}+3$ luôn dương.`),
          luyen(R`Cho $C=\sqrt{x}+2$ với $x\ge 0$. Tính $C$ khi $x=16$.`, R`Khi đó $C=6$.`, [{ expr: "sqrt(16)+2", expect: "6" }], R`Thay $x=16$ vào biểu thức đã rút gọn: $\sqrt{16}+2=4+2=6$.`),
          luyen(R`Cho $D=\frac{\sqrt{x}+1}{\sqrt{x}}$ với $x>0$. Tìm $x$ để $D=2$.`, R`Giá trị cần tìm là $x=1$.`, [{ expr: "(sqrt(1)+1)/sqrt(1)", expect: "2" }], R`Từ $\sqrt{x}+1=2\sqrt{x}$ suy ra $\sqrt{x}=1$, nên $x=1$, thỏa $x>0$.`),
        ],
        {
          whyTrue: R`Rút gọn chỉ đổi cách viết, không đổi giá trị, khi mọi bước chia đều chia cho số khác $0$. Vì vậy phải viết điều kiện xác định trước tiên: nó cho biết được phép chia cho những gì.`,
          pitfalls: R`Tìm được $x$ rồi quên đối chiếu với điều kiện xác định. Giá trị làm mẫu bằng $0$ hoặc làm số dưới căn âm phải bị loại.`,
        },
      ),
      bai(
        "on10-vi-et",
        "Phương trình bậc hai có tham số và hệ thức Vi-ét",
        R`Câu hỏi quen thuộc: tìm $m$ để phương trình bậc hai có hai nghiệm thỏa một hệ thức. Các bước: tính $\Delta$ và tìm điều kiện để có nghiệm, viết tổng và tích hai nghiệm theo Vi-ét, biến đổi hệ thức về tổng và tích, giải tìm $m$, rồi đối chiếu với điều kiện có nghiệm.`,
        [vd(
          R`Tìm $m$ để phương trình $x^2-2x+m-3=0$ có hai nghiệm $x_1$, $x_2$ thỏa $x_1^2+x_2^2=10$.`,
          [
            buoc(R`Ta có $\Delta'=1-(m-3)=4-m$. Có hai nghiệm khi $4-m\ge 0$, tức $m\le 4$.`, R`Điều kiện có nghiệm phải tìm trước, vì Vi-ét chỉ nói về nghiệm khi nghiệm tồn tại.`),
            buoc(R`Theo Vi-ét: $x_1+x_2=2$ và $x_1x_2=m-3$.`, R`Với phương trình $x^2+bx+c=0$, tổng hai nghiệm là $-b$ và tích là $c$.`),
            buoc(R`Biến đổi $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=4-2(m-3)=10-2m$. Cho bằng $10$ được $m=0$.`, R`Tổng bình phương viết được qua tổng và tích bằng hằng đẳng thức bình phương của tổng.`),
            buoc(R`Giá trị $m=0$ thỏa $m\le 4$, nên nhận.`, R`Giá trị tìm được phải nằm trong điều kiện có nghiệm đã tìm ở bước đầu.`),
          ],
          R`Giá trị cần tìm là $m=0$.`,
          [{ expr: "2**2-2*(0-3)", expect: "10" }],
        )],
        [
          luyen(R`Phương trình $x^2-6x+5=0$ có hai nghiệm $x_1$, $x_2$. Tính $x_1^2+x_2^2$.`, R`Kết quả là $26$.`, [{ expr: "6**2-2*5", expect: "26" }], R`Tổng là $6$, tích là $5$, nên $x_1^2+x_2^2=36-10=26$.`),
          luyen(R`Tìm $m$ để $x^2-4x+m=0$ có nghiệm kép.`, R`Giá trị cần tìm là $m=4$.`, [{ expr: "solve(16-4*m, m)[0]", expect: "4" }], R`Nghiệm kép khi $\Delta=16-4m=0$, tức $m=4$.`),
          luyen(R`Tìm $m$ để $x^2-2x+m=0$ có hai nghiệm thỏa $x_1-x_2=4$, biết $x_1>x_2$.`, R`Giá trị cần tìm là $m=-3$.`, [{ expr: "solve(2**2-4*m-16, m)[0]", expect: "-3" }], R`Ta có $(x_1-x_2)^2=(x_1+x_2)^2-4x_1x_2=4-4m$, cho bằng $16$ được $m=-3$, thỏa $\Delta'=1-m>0$.`),
        ],
        {
          whyTrue: R`Nếu $x_1$, $x_2$ là hai nghiệm thì $x^2+bx+c=(x-x_1)(x-x_2)$. Nhân vế phải ra và so hệ số, ta được tổng hai nghiệm bằng $-b$ và tích bằng $c$.`,
          pitfalls: R`Giải ra $m$ mà không đối chiếu điều kiện $\Delta\ge 0$, nhận cả giá trị làm phương trình vô nghiệm.`,
        },
      ),
      bai(
        "on10-lap-he",
        "Giải bài toán bằng cách lập hệ phương trình",
        R`Bài toán có lời văn thường có hai đại lượng chưa biết. Gọi mỗi đại lượng là một ẩn, ghi đơn vị và điều kiện. Từ hai mối quan hệ trong đề, lập hai phương trình. Giải hệ, đối chiếu điều kiện, rồi trả lời đúng câu đề hỏi.`,
        [vd(
          R`Một mảnh vườn hình chữ nhật có chu vi $34$ m. Nếu tăng chiều dài thêm $3$ m và tăng chiều rộng thêm $2$ m thì diện tích tăng thêm $45$ m². Tính chiều dài và chiều rộng.`,
          [
            buoc(R`Gọi chiều dài là $x$ m, chiều rộng là $y$ m, với $x\ge y>0$. Chu vi cho $x+y=17$.`, R`Nửa chu vi bằng tổng chiều dài và chiều rộng.`),
            buoc(R`Diện tích mới là $(x+3)(y+2)=xy+45$, rút gọn được $2x+3y=39$.`, R`Khai triển vế trái, số hạng $xy$ ở hai vế triệt tiêu, còn lại một phương trình bậc nhất.`),
            buoc(R`Từ $x=17-y$ thế vào: $34-2y+3y=39$, nên $y=5$ và $x=12$.`, R`Rút $x$ từ phương trình thứ nhất rồi thế vào phương trình thứ hai để còn một ẩn.`),
            buoc(R`Kiểm tra: $12+5=17$ và $15\cdot 7-12\cdot 5=45$. Cả hai đều đúng.`, R`Thử lại vào đề bài gốc, không chỉ vào hệ đã lập, để phát hiện lỗi khi lập phương trình.`),
          ],
          R`Chiều dài $12$ m, chiều rộng $5$ m.`,
          [{ expr: "solve([x+y-17, 2*x+3*y-39],[x,y])[x]", expect: "12" }, { expr: "solve([x+y-17, 2*x+3*y-39],[x,y])[y]", expect: "5" }],
        )],
        [
          luyen(R`Hai số có tổng $50$ và hiệu $12$. Tìm số lớn.`, R`Số lớn bằng $31$.`, [{ expr: "solve([x+y-50, x-y-12],[x,y])[x]", expect: "31" }], R`Cộng hai phương trình: $2x=62$, nên $x=31$.`),
          luyen(R`Mua $3$ bút và $2$ vở hết $26$ nghìn đồng, mua $1$ bút và $4$ vở hết $32$ nghìn đồng. Một quyển vở giá bao nhiêu nghìn đồng?`, R`Một quyển vở giá $7$ nghìn đồng.`, [{ expr: "solve([3*x+2*y-26, x+4*y-32],[x,y])[y]", expect: "7" }], R`Nhân phương trình thứ hai với $3$ rồi trừ phương trình thứ nhất: $10y=70$, nên $y=7$.`),
          luyen(R`Một ca nô đi xuôi dòng $60$ km hết $2$ giờ và ngược dòng $60$ km hết $3$ giờ. Vận tốc dòng nước là bao nhiêu km/h?`, R`Vận tốc dòng nước là $5$ km/h.`, [{ expr: "solve([x+y-30, x-y-20],[x,y])[y]", expect: "5" }], R`Vận tốc xuôi là $30$, ngược là $20$. Vận tốc dòng nước bằng nửa hiệu: $5$ km/h.`),
        ],
        {
          whyTrue: R`Mỗi câu trong đề mô tả một quan hệ giữa các đại lượng. Viết quan hệ đó bằng ẩn là chuyển câu chữ thành phương trình, nên nghiệm của hệ chính là các đại lượng cần tìm.`,
          pitfalls: R`Quên điều kiện của ẩn và đơn vị, hoặc trả lời sai đại lượng: đề hỏi vận tốc dòng nước nhưng lại trả lời vận tốc ca nô.`,
        },
      ),
      bai(
        "on10-hinh",
        "Hình học đường tròn trong đề thi vào lớp 10",
        R`Bài hình thường có ba ý: chứng minh bốn điểm cùng thuộc một đường tròn, chứng minh một hệ thức về độ dài, và một ý nâng cao. Công cụ chính: tứ giác có tổng hai góc đối bằng $180^\circ$ thì nội tiếp, tiếp tuyến vuông góc với bán kính, góc nội tiếp bằng nửa góc ở tâm, và tam giác đồng dạng.`,
        [vd(
          R`Từ điểm $A$ nằm ngoài đường tròn tâm $O$, kẻ hai tiếp tuyến $AB$, $AC$ với $B$, $C$ là tiếp điểm. Chứng minh bốn điểm $A$, $B$, $O$, $C$ cùng thuộc một đường tròn. Nếu $OA=10$ và bán kính bằng $6$ thì $AB$ dài bao nhiêu?`,
          [
            buoc(R`Tiếp tuyến vuông góc với bán kính tại tiếp điểm, nên $\widehat{ABO}=\widehat{ACO}=90^\circ$.`, R`Đây là tính chất cơ bản của tiếp tuyến, dùng ở hầu hết bài hình có tiếp tuyến.`),
            buoc(R`Tứ giác $ABOC$ có $\widehat{ABO}+\widehat{ACO}=180^\circ$, nên nội tiếp đường tròn đường kính $OA$.`, R`Hai góc đối có tổng $180^\circ$ là dấu hiệu tứ giác nội tiếp; hai góc vuông cùng nhìn $OA$ nên $OA$ là đường kính.`),
            buoc(R`Tam giác $ABO$ vuông tại $B$: $AB^2=OA^2-OB^2=100-36=64$, nên $AB=8$.`, R`Định lí Pythagore trong tam giác vuông có cạnh huyền là $OA$.`),
          ],
          R`Bốn điểm cùng thuộc đường tròn đường kính $OA$, và $AB=8$.`,
          [{ expr: "sqrt(10**2-6**2)", expect: "8" }],
        )],
        [
          luyen(R`Tứ giác nội tiếp có một góc bằng $75^\circ$. Góc đối diện bằng bao nhiêu độ?`, R`Góc đó bằng $105^\circ$.`, [{ expr: "180-75", expect: "105" }], R`Hai góc đối của tứ giác nội tiếp có tổng $180^\circ$.`),
          luyen(R`Đường tròn bán kính $5$, điểm $A$ cách tâm $13$. Tính độ dài tiếp tuyến kẻ từ $A$.`, R`Độ dài tiếp tuyến bằng $12$.`, [{ expr: "sqrt(13**2-5**2)", expect: "12" }], R`Tam giác tạo bởi tâm, $A$ và tiếp điểm vuông tại tiếp điểm, nên tiếp tuyến dài $\sqrt{169-25}=12$.`),
          luyen(R`Góc ở tâm chắn cung $AB$ bằng $110^\circ$. Góc nội tiếp chắn cung $AB$ bằng bao nhiêu độ?`, R`Góc đó bằng $55^\circ$.`, [{ expr: "110/2", expect: "55" }], R`Góc nội tiếp bằng nửa góc ở tâm cùng chắn một cung.`),
        ],
        {
          figure: "circle",
          whyTrue: R`Một tứ giác nội tiếp khi bốn đỉnh cùng cách đều một điểm. Hai góc vuông cùng nhìn một đoạn thẳng thì hai đỉnh đó nằm trên đường tròn nhận đoạn ấy làm đường kính, vì góc nội tiếp chắn nửa đường tròn là góc vuông.`,
          pitfalls: R`Vẽ hình đặc biệt, như tam giác cân hay vuông, rồi dùng tính chất của hình đặc biệt đó cho trường hợp tổng quát.`,
        },
      ),
    ]),
  ],
};

/** Bài mới xen vào đúng chỗ trong chương cùng mạch (thứ tự theo sách giáo khoa). */
function withNewLessons(chapter: GradeChapter): GradeChapter {
  const place = (before: string, ...added: GradeLesson[]) => chapter.lessons.flatMap((item) => (item.id === before ? [...added, item] : [item]));
  if (chapter.id === "can") return { ...chapter, lessons: [...chapter.lessons.slice(0, 2), trucCanMau, ...chapter.lessons.slice(2)] };
  if (chapter.id === "tron") {
    const lessons = place("tiep-tuyen", viTriDuongThangDuongTron).flatMap((item) => (item.id === "tiep-tuyen" ? [item, viTriHaiDuongTron] : item.id === "goc-noi-tiep" ? [item, ngoaiNoiTiepTamGiac] : [item]));
    return { ...chapter, lessons };
  }
  return chapter;
}

/** Chương bổ sung xen vào cạnh chương cùng mạch. */
export const lop09: GradeBook = withFifthDrill(withFourthDrill(extendBook(source, {
  ...lop09Base,
  chapters: lop09Base.chapters.map(withNewLessons).flatMap((chapter) => (chapter.id === "on-vao-10" ? [lop9ThucTe, chapter] : chapter.id === "tron" ? [chapter, lop9DaGiacDeu] : [chapter])),
})));
