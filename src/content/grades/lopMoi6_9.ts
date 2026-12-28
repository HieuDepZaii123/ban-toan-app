/**
 * Bài bổ sung lớp 6–9 (đợt tháng 12/2026): kiến thức viết bằng ví dụ đời thường, ví dụ giải đủ bước và năm bài
 * tự luyện từ dễ đến nâng cao. Phần "vì sao" và "lỗi hay gặp" nằm ở explainMoi.ts.
 */
import { c, d, k, n, t, v } from "./lopMoi1_5.ts";
import type { GradeLesson } from "./types.ts";

const R = String.raw;

// ---------- Lớp 6 ----------

export const uclnBcnnThucTe6: GradeLesson = {
  id: "ucln-bcnn-thuc-te-6",
  title: "Bài toán thực tế về ước chung lớn nhất và bội chung nhỏ nhất",
  titleEn: "Everyday problems with the greatest common divisor and least common multiple",
  summary: R`Hai câu hỏi hay gặp trong đời sống dẫn tới hai khái niệm này. Chia đều nhiều loại đồ vật vào nhiều phần nhất có thể, mỗi phần có số đồ mỗi loại như nhau, thì số phần là ước chung lớn nhất. Hai việc lặp lại theo chu kì, như hai tuyến xe buýt chạy $10$ phút và $15$ phút một chuyến, sau bao lâu lại cùng diễn ra, thì thời gian đó là bội chung nhỏ nhất.`,
  examples: [
    v("Có $24$ bút và $36$ quyển vở, chia đều thành nhiều phần quà nhất sao cho mỗi phần có số bút như nhau và số vở như nhau. Chia được bao nhiêu phần, mỗi phần có gì?", [
      [R`Số phần phải là ước chung của $24$ và $36$, lớn nhất có thể, tức là ước chung lớn nhất của hai số.`, "Mỗi loại đồ đều phải chia hết cho số phần, và đề muốn số phần nhiều nhất."],
      [R`Ta có $24=2^3\cdot 3$ và $36=2^2\cdot 3^2$, nên ước chung lớn nhất là $2^2\cdot 3=12$.`, "Ước chung lớn nhất lấy các thừa số nguyên tố chung với số mũ nhỏ nhất."],
    ], "Chia được $12$ phần, mỗi phần có $2$ bút và $3$ quyển vở.", [k("gcd(24,36)", "12"), k("24/12", "2")]),
    v("Hai tuyến xe buýt cùng xuất bến lúc $6$ giờ sáng. Tuyến A cứ $10$ phút có một chuyến, tuyến B cứ $15$ phút có một chuyến. Lần tiếp theo hai tuyến cùng xuất bến là lúc mấy giờ?", [
      [R`Thời gian cần tìm là bội chung nhỏ nhất của $10$ và $15$.`, "Tuyến A xuất bến vào các bội của mười phút, tuyến B vào các bội của mười lăm phút."],
      [R`Bội chung nhỏ nhất của $10$ và $15$ là $30$, nên sau $30$ phút hai tuyến lại cùng xuất bến.`, "Bội chung nhỏ nhất là lần trùng nhau đầu tiên sau lúc xuất phát."],
    ], "Hai tuyến cùng xuất bến lần tiếp theo lúc $6$ giờ $30$ phút.", [k("lcm(10,15)", "30")]),
  ],
  drills: [
    d("Tìm ước chung lớn nhất của $18$ và $30$.", "Ước chung lớn nhất là $6$.", "Ta có $18=2\\cdot 3^2$ và $30=2\\cdot 3\\cdot 5$, thừa số chung là $2$ và $3$.", [k("gcd(18,30)", "6")], 1, n(6)),
    d("Tìm bội chung nhỏ nhất của $4$ và $6$.", "Bội chung nhỏ nhất là $12$.", "Bội của sáu là sáu, mười hai, mười tám; số đầu tiên chia hết cho bốn là mười hai.", [k("lcm(4,6)", "12")], 1, n(12)),
    d("Có $48$ bông hồng đỏ và $60$ bông hồng trắng. Bó thành nhiều bó nhất sao cho số hoa mỗi màu trong các bó như nhau. Bó được bao nhiêu bó?", "Bó được $12$ bó.", "Số bó là ước chung lớn nhất của bốn mươi tám và sáu mươi.", [k("gcd(48,60)", "12")], 2, n(12)),
    d("Bạn Mai cứ $4$ ngày trực nhật một lần, bạn Lan cứ $6$ ngày một lần. Hôm nay hai bạn cùng trực. Sau ít nhất bao nhiêu ngày hai bạn lại cùng trực?", "Sau ít nhất $12$ ngày.", "Số ngày cần tìm là bội chung nhỏ nhất của bốn và sáu.", [k("lcm(4,6)", "12")], 2, n(12)),
    d("Số học sinh một khối xếp hàng $4$, hàng $5$, hàng $6$ đều vừa đủ, và có từ $100$ đến $150$ bạn. Khối có bao nhiêu học sinh?", "Khối có $120$ học sinh.", R`Số học sinh là bội chung của $4$, $5$, $6$, tức là bội của $60$; trong khoảng đã cho chỉ có $120$.`, [k("lcm(lcm(4,5),6)*2", "120")], 3, n(120)),
  ],
};

export const timSoBietPhan6: GradeLesson = {
  id: "tim-so-biet-phan-6",
  title: "Tìm một số khi biết giá trị phân số của nó",
  titleEn: "Finding a number from a known fraction of it",
  summary: R`Biết $\frac{2}{3}$ số học sinh của lớp là $18$ bạn, muốn biết cả lớp có bao nhiêu bạn, ta lấy $18:\frac{2}{3}=27$. Nói chung, nếu $\frac{m}{n}$ của một số bằng $a$ thì số đó bằng $a:\frac{m}{n}$. Bài toán này ngược với bài tìm phân số của một số: ở đó biết cả rồi tìm phần, ở đây biết phần rồi tìm cả.`,
  examples: [
    v(R`Bạn Nam đã đọc $40\%$ quyển sách, tức là $60$ trang. Quyển sách có bao nhiêu trang?`, [
      [R`Ta có $40\%=\frac{2}{5}$, nên $\frac{2}{5}$ số trang là $60$.`, "Đổi phần trăm ra phân số để dùng quy tắc chia cho phân số."],
      [R`Số trang là $60:\frac{2}{5}=60\cdot\frac{5}{2}=150$.`, "Chia cho một phân số bằng nhân với phân số đảo ngược của nó."],
    ], "Quyển sách có $150$ trang.", [k("60/Rational(2,5)", "150")]),
    v(R`Một cửa hàng bán $\frac{3}{5}$ số gạo thì còn lại $40$ kg. Lúc đầu cửa hàng có bao nhiêu ki-lô-gam gạo?`, [
      [R`Số gạo còn lại chiếm $1-\frac{3}{5}=\frac{2}{5}$ số gạo lúc đầu.`, "Phải tìm phân số ứng với đúng phần đã biết, ở đây là phần còn lại chứ không phải phần đã bán."],
      [R`Số gạo lúc đầu là $40:\frac{2}{5}=100$ kg.`, "Biết hai phần năm là bốn mươi thì cả lượng gạo là bốn mươi chia cho hai phần năm."],
    ], "Lúc đầu cửa hàng có $100$ kg gạo.", [k("40/(1-Rational(3,5))", "100")]),
  ],
  drills: [
    d(R`Tìm một số, biết $\frac{3}{4}$ của nó bằng $12$.`, "Số đó là $16$.", R`Lấy $12:\frac{3}{4}=12\cdot\frac{4}{3}=16$.`, [k("12/Rational(3,4)", "16")], 1, n(16)),
    d(R`Tìm một số, biết $\frac{1}{5}$ của nó bằng $7$.`, "Số đó là $35$.", "Một phần năm là bảy thì cả số gồm năm phần như thế, bằng ba mươi lăm.", [k("7/Rational(1,5)", "35")], 1, n(35)),
    d(R`Bạn Hà đã tiết kiệm được $300$ nghìn đồng, bằng $60\%$ số tiền cần để mua một chiếc xe đạp. Chiếc xe giá bao nhiêu nghìn đồng?`, "Chiếc xe giá $500$ nghìn đồng.", R`Ta có $60\%=\frac{3}{5}$ và $300:\frac{3}{5}=500$.`, [k("300/Rational(3,5)", "500")], 2, n(500)),
    d(R`Một đội làm đường, ngày đầu làm $\frac{1}{3}$ quãng đường, ngày thứ hai làm $\frac{2}{5}$ quãng đường, còn lại $4$ km. Quãng đường dài bao nhiêu ki-lô-mét?`, "Quãng đường dài $15$ km.", R`Phần còn lại là $1-\frac{1}{3}-\frac{2}{5}=\frac{4}{15}$ quãng đường, nên quãng đường dài $4:\frac{4}{15}=15$ km.`, [k("4/(1-Rational(1,3)-Rational(2,5))", "15")], 3, n(15)),
    d(R`Biết $\frac{2}{7}$ của một số là $10$. Xét các ý sau:`, "Ý a đúng, ý b sai, ý c đúng, ý d sai.", R`Số đó là $10:\frac{2}{7}=35$, nên $\frac{1}{7}$ của nó là $5$ và nó không bằng $10\cdot\frac{2}{7}$.`, [k("10/Rational(2,7)", "35"), k("35*Rational(1,7)", "5")], 2, t([
      R`Số đó bằng $35$.`,
      R`Số đó bằng $10\cdot\frac{2}{7}$.`,
      R`Một phần bảy của số đó bằng $5$.`,
      R`Số đó nhỏ hơn $10$.`,
    ], [true, false, true, false])),
  ],
};

// ---------- Lớp 7 ----------

export const lamTronSoThuc7: GradeLesson = {
  id: "lam-tron-so-thuc-7",
  title: "Làm tròn số và độ chính xác",
  titleEn: "Rounding numbers and precision",
  summary: R`Nhiều số thực như $\sqrt{2}=1{,}41421\dots$ hay $\pi=3{,}14159\dots$ có vô số chữ số, nên khi đo đạc, tính tiền hay ghi kết quả ta phải làm tròn. Làm tròn đến hàng nào thì xét chữ số ngay sau hàng đó: nhỏ hơn $5$ thì bỏ đi, từ $5$ trở lên thì cộng thêm $1$ vào hàng làm tròn. Làm tròn với độ chính xác $0{,}05$ nghĩa là kết quả sai khác số đúng không quá $0{,}05$, khi đó ta làm tròn đến hàng phần mười.`,
  examples: [
    v(R`Làm tròn số $\pi=3{,}14159\dots$ đến hàng phần trăm.`, [
      [R`Chữ số hàng phần trăm là $4$, chữ số ngay sau là $1$.`, "Chỉ xét một chữ số đứng ngay sau hàng làm tròn để quyết định."],
      [R`Vì $1<5$ nên bỏ các chữ số phía sau, được $3{,}14$.`, "Chữ số đứng sau nhỏ hơn năm thì số gần với mốc phía dưới hơn."],
    ], R`Ta có $\pi\approx 3{,}14$.`, [k("floor(pi*100+Rational(1,2))/100", "157/50")]),
    v(R`Dân số một tỉnh là $1\,234\,567$ người. Làm tròn với độ chính xác $5\,000$.`, [
      [R`Độ chính xác $5\,000$ là nửa của $10\,000$, nên làm tròn đến hàng chục nghìn.`, "Làm tròn đến một hàng thì sai số không vượt quá nửa đơn vị của hàng đó."],
      [R`Chữ số hàng nghìn là $4<5$, nên được $1\,230\,000$.`, "Chữ số ngay sau hàng chục nghìn nhỏ hơn năm thì giữ nguyên hàng chục nghìn."],
    ], R`Dân số làm tròn là khoảng $1\,230\,000$ người.`, [k("floor(Rational(1234567,10000)+Rational(1,2))*10000", "1230000")]),
  ],
  drills: [
    d(R`Làm tròn số $2{,}718$ đến hàng phần mười.`, R`Kết quả là $2{,}7$.`, "Chữ số hàng phần trăm là một, nhỏ hơn năm, nên giữ nguyên hàng phần mười.", [k("floor(Rational(2718,100)+Rational(1,2))/10", "27/10")], 1, n(2.7)),
    d(R`Làm tròn số $0{,}4567$ đến hàng phần trăm.`, R`Kết quả là $0{,}46$.`, "Chữ số hàng phần nghìn là sáu, từ năm trở lên, nên hàng phần trăm tăng từ năm lên sáu.", [k("floor(Rational(4567,100)+Rational(1,2))/100", "23/50")], 1, n(0.46)),
    d(R`Làm tròn $\sqrt{5}$ đến hàng phần trăm, biết $\sqrt{5}=2{,}2360\dots$`, R`Kết quả là $2{,}24$.`, "Chữ số hàng phần nghìn là sáu nên hàng phần trăm tăng từ ba lên bốn.", [k("floor(sqrt(5)*100+Rational(1,2))/100", "56/25")], 2, n(2.24)),
    d(R`Làm tròn một số với độ chính xác $0{,}005$ là làm tròn đến hàng nào?`, "Là làm tròn đến hàng phần trăm.", R`Nửa đơn vị của hàng phần trăm là $0{,}005$, nên sai số không vượt quá độ chính xác đó.`, [k("Rational(1,100)/2", "1/200")], 2, c(["Hàng phần mười", "Hàng phần trăm", "Hàng phần nghìn"], 1)),
    d(R`Một sân tròn có bán kính $3$ m. Lấy $\pi\approx 3{,}14$, tính diện tích sân rồi làm tròn đến hàng đơn vị.`, R`Diện tích khoảng $28$ m².`, R`Diện tích là $3{,}14\cdot 3^2=28{,}26$ m², chữ số hàng phần mười là hai nên làm tròn được $28$.`, [k("Rational(314,100)*3**2", "2826/100"), k("floor(Rational(2826,100)+Rational(1,2))", "28")], 3, n(28)),
  ],
};

export const tamGiacVuongBangNhau7: GradeLesson = {
  id: "tam-giac-vuong-bang-nhau-7",
  title: "Các trường hợp bằng nhau của tam giác vuông",
  titleEn: "Congruence cases for right triangles",
  summary: R`Hai tam giác vuông đã có sẵn một cặp góc vuông bằng nhau, nên chỉ cần thêm ít điều kiện hơn để bằng nhau. Hai tam giác vuông bằng nhau nếu có hai cạnh góc vuông bằng nhau, hoặc một cạnh góc vuông và góc nhọn kề cạnh ấy bằng nhau, hoặc cạnh huyền và một góc nhọn bằng nhau, hoặc cạnh huyền và một cạnh góc vuông bằng nhau. Thợ mộc dùng điều này khi cắt hai miếng ê ke giống hệt nhau.`,
  examples: [
    v(R`Tam giác $ABC$ cân tại $A$ có đường cao $AH$, cạnh đáy $BC=12$ cm. Tính $BH$.`, [
      [R`Hai tam giác vuông $ABH$ và $ACH$ có cạnh huyền $AB=AC$ và cạnh góc vuông chung $AH$.`, "Tam giác cân có hai cạnh bên bằng nhau, đó là hai cạnh huyền của hai tam giác vuông."],
      [R`Vậy $\triangle ABH=\triangle ACH$ theo cạnh huyền và cạnh góc vuông, suy ra $BH=HC=\frac{12}{2}=6$ cm.`, "Hai cạnh tương ứng của hai tam giác bằng nhau thì dài bằng nhau, và chúng ghép thành cạnh đáy."],
    ], "Ta có $BH=6$ cm.", [k("12/2", "6")]),
    v(R`Hai tam giác $ABC$ vuông tại $A$ và $DEF$ vuông tại $D$ có $BC=EF$ và $\widehat{B}=\widehat{E}=40^\circ$. Tính $\widehat{F}$.`, [
      [R`Hai tam giác vuông có cạnh huyền và một góc nhọn bằng nhau nên $\triangle ABC=\triangle DEF$.`, "Đây là trường hợp cạnh huyền và góc nhọn của tam giác vuông."],
      [R`Trong tam giác vuông $DEF$, $\widehat{F}=90^\circ-40^\circ=50^\circ$.`, "Hai góc nhọn của một tam giác vuông có tổng bằng chín mươi độ."],
    ], R`Ta có $\widehat{F}=50^\circ$.`, [k("90-40", "50")]),
  ],
  drills: [
    d(R`Tam giác vuông có một góc nhọn bằng $62^\circ$. Góc nhọn còn lại bằng bao nhiêu độ?`, R`Góc còn lại bằng $28^\circ$.`, "Hai góc nhọn của tam giác vuông có tổng chín mươi độ.", [k("90-62", "28")], 1, n(28)),
    d("Tam giác cân có cạnh đáy dài $18$ cm. Đường cao kẻ từ đỉnh chia cạnh đáy thành hai đoạn, mỗi đoạn dài bao nhiêu?", "Mỗi đoạn dài $9$ cm.", "Hai tam giác vuông tạo thành bằng nhau theo cạnh huyền và cạnh góc vuông, nên hai đoạn bằng nhau.", [k("18/2", "9")], 1, n(9)),
    d(R`Hai tam giác vuông có cạnh huyền bằng nhau và một cặp cạnh góc vuông bằng nhau. Chúng bằng nhau theo trường hợp nào?`, "Theo trường hợp cạnh huyền và cạnh góc vuông.", "Điều kiện đề cho đúng là cạnh huyền và một cạnh góc vuông, không có góc nhọn nào được biết.", [k("90-90", "0")], 2, c(["Hai cạnh góc vuông", "Cạnh huyền và góc nhọn", "Cạnh huyền và cạnh góc vuông"], 2)),
    d(R`Hai cây cột cao bằng nhau đứng thẳng trên mặt đất phẳng. Hai sợi dây dài bằng nhau nối đỉnh mỗi cột xuống đất. Chân dây thứ nhất cách chân cột $2{,}4$ m. Chân dây thứ hai cách chân cột bao nhiêu mét?`, R`Cũng cách $2{,}4$ m.`, "Hai tam giác vuông có cạnh huyền là dây và cạnh góc vuông là cột bằng nhau, nên khoảng cách tới chân cột bằng nhau.", [k("Rational(24,10)", "12/5")], 2, n(2.4)),
    d(R`Cho $\triangle ABC$ vuông tại $A$ và $\triangle MNP$ vuông tại $M$. Xét các ý sau:`, "Ý a đúng, ý b đúng, ý c sai, ý d đúng.", R`Ba trường hợp a, b, d là các trường hợp bằng nhau của tam giác vuông, còn hai góc nhọn bằng nhau thì chỉ cho hai tam giác cùng hình dạng mà có thể khác kích thước, như hai góc nhọn $30^\circ$ và $90^\circ-30^\circ=60^\circ$.`, [k("90-30", "60")], 3, t([
      R`Nếu $AB=MN$ và $AC=MP$ thì hai tam giác bằng nhau.`,
      R`Nếu $BC=NP$ và $\widehat{B}=\widehat{N}$ thì hai tam giác bằng nhau.`,
      R`Nếu $\widehat{B}=\widehat{N}$ và $\widehat{C}=\widehat{P}$ thì hai tam giác bằng nhau.`,
      R`Nếu $BC=NP$ và $AB=MN$ thì hai tam giác bằng nhau.`,
    ], [true, true, false, true])),
  ],
};

// ---------- Lớp 8 ----------

export const matPhangToaDo8: GradeLesson = {
  id: "mat-phang-toa-do-8",
  title: "Mặt phẳng tọa độ và tọa độ của một điểm",
  titleEn: "The coordinate plane and coordinates of a point",
  summary: R`Mặt phẳng tọa độ có hai trục số vuông góc cắt nhau tại gốc $O$: trục hoành $Ox$ nằm ngang, trục tung $Oy$ thẳng đứng. Mỗi điểm $M$ ứng với một cặp số $(x;y)$, giống như số hàng và số ghế trên vé xem phim: $x$ là hoành độ, $y$ là tung độ. Điểm $M(x_0;y_0)$ thuộc đồ thị hàm số $y=ax+b$ khi và chỉ khi $y_0=ax_0+b$.`,
  examples: [
    v(R`Điểm $A(2;3)$ có thuộc đồ thị hàm số $y=2x-1$ không?`, [
      [R`Thay hoành độ $x=2$ vào công thức: $y=2\cdot 2-1=3$.`, "Một điểm thuộc đồ thị khi tung độ của nó bằng giá trị của hàm số tại hoành độ đó."],
      [R`Giá trị tính được bằng tung độ $3$ của điểm $A$.`, "Hai số trùng nhau nên tọa độ của điểm thỏa mãn công thức của hàm số."],
    ], R`Điểm $A$ thuộc đồ thị hàm số $y=2x-1$.`, [k("2*2-1", "3")]),
    v(R`Tính độ dài đoạn thẳng nối $A(1;2)$ và $B(4;6)$.`, [
      [R`Từ $A$ đi ngang $4-1=3$ đơn vị và đi lên $6-2=4$ đơn vị thì tới $B$, tạo thành tam giác vuông.`, "Hai bước đi dọc theo hai trục vuông góc nên chúng là hai cạnh góc vuông."],
      [R`Theo định lí Pythagore, $AB=\sqrt{3^2+4^2}=5$.`, "Đoạn $AB$ là cạnh huyền của tam giác vuông vừa tạo thành."],
    ], "Đoạn $AB$ dài $5$ đơn vị.", [k("sqrt(3**2+4**2)", "5")]),
  ],
  drills: [
    d(R`Cho điểm $M(-3;4)$. Hoành độ của $M$ bằng bao nhiêu?`, "Hoành độ của $M$ là $-3$.", "Số đứng trước trong cặp tọa độ là hoành độ, số đứng sau là tung độ.", [k("-3+0", "-3")], 1, n(-3)),
    d(R`Điểm thuộc đồ thị $y=3x+2$ có hoành độ $2$. Tung độ của điểm đó bằng bao nhiêu?`, "Tung độ bằng $8$.", R`Thay $x=2$ vào công thức được $y=3\cdot 2+2=8$.`, [k("3*2+2", "8")], 1, n(8)),
    d("Một điểm nằm trên trục hoành thì tung độ của nó bằng bao nhiêu?", "Tung độ bằng $0$.", "Mọi điểm trên trục hoành đều nằm ngang với gốc tọa độ nên không lên cũng không xuống.", [k("5*0", "0")], 2, n(0)),
    d(R`Đồ thị hàm số $y=ax+3$ đi qua điểm $(2;7)$. Tìm $a$.`, "Ta có $a=2$.", R`Thay tọa độ điểm vào công thức: $7=2a+3$ nên $a=2$.`, [k("solve(2*a+3-7, a)[0]", "2")], 2, n(2)),
    d(R`Tính diện tích tam giác có ba đỉnh $O(0;0)$, $A(4;0)$, $B(0;3)$.`, "Diện tích bằng $6$ đơn vị diện tích.", R`Tam giác vuông tại $O$ với hai cạnh góc vuông dài $4$ và $3$, nên diện tích là $\frac{4\cdot 3}{2}=6$.`, [k("4*3/2", "6")], 3, n(6)),
  ],
};

export const phanTramMuaBan8: GradeLesson = {
  id: "phan-tram-mua-ban-8",
  title: "Phần trăm trong mua bán: thuế và giảm giá liên tiếp",
  titleEn: "Percentages when buying and selling: tax and successive discounts",
  summary: R`Giá chưa thuế $P$ cộng thuế $t\%$ thì giá phải trả là $P\cdot\left(1+\frac{t}{100}\right)$. Giảm giá $a\%$ thì giá còn $P\cdot\left(1-\frac{a}{100}\right)$. Giảm $a\%$ rồi giảm tiếp $b\%$ thì mỗi lần giảm tính trên giá mới, nên tổng mức giảm nhỏ hơn $a\%+b\%$. Biết giá sau khi tăng hoặc giảm, muốn tìm giá ban đầu thì lập phương trình bậc nhất.`,
  examples: [
    v(R`Một chiếc áo giá $500$ nghìn đồng được giảm $20\%$, sau đó giảm tiếp $10\%$ trên giá mới. Giá cuối cùng là bao nhiêu, và tổng cộng giảm bao nhiêu phần trăm?`, [
      [R`Sau lần đầu giá là $500\cdot 0{,}8=400$ nghìn, sau lần hai là $400\cdot 0{,}9=360$ nghìn đồng.`, "Lần giảm thứ hai tính trên giá đã giảm, không tính trên giá gốc."],
      [R`Đã giảm $500-360=140$ nghìn, bằng $\frac{140}{500}=28\%$ giá gốc.`, "So số tiền giảm với giá gốc để biết tổng mức giảm theo phần trăm."],
    ], R`Giá cuối cùng là $360$ nghìn đồng, tổng cộng giảm $28\%$, không phải $30\%$.`, [k("500*Rational(8,10)*Rational(9,10)", "360"), k("(500-360)*100/500", "28")]),
    v(R`Giá một chiếc quạt sau khi cộng thuế $10\%$ là $660$ nghìn đồng. Giá chưa thuế là bao nhiêu?`, [
      [R`Gọi giá chưa thuế là $x$ nghìn đồng, ta có $1{,}1x=660$.`, "Giá sau thuế bằng giá chưa thuế nhân với một cộng mười phần trăm."],
      [R`Giải được $x=\frac{660}{1{,}1}=600$.`, "Chia cả hai vế cho một phẩy một để tìm x."],
    ], "Giá chưa thuế là $600$ nghìn đồng.", [k("solve(Rational(11,10)*x-660, x)[0]", "600")]),
  ],
  drills: [
    d(R`Món hàng giá $80$ nghìn đồng chưa thuế, thuế $8\%$. Giá phải trả là bao nhiêu nghìn đồng?`, R`Giá phải trả là $86{,}4$ nghìn đồng.`, R`Ta có $80\cdot 1{,}08=86{,}4$.`, [k("80*Rational(108,100)", "432/5")], 1, n(86.4)),
    d(R`Đôi giày giá $240$ nghìn đồng được giảm $25\%$. Giá sau khi giảm là bao nhiêu nghìn đồng?`, "Giá sau khi giảm là $180$ nghìn đồng.", R`Giá còn lại bằng $75\%$ giá gốc: $240\cdot 0{,}75=180$.`, [k("240*Rational(75,100)", "180")], 1, n(180)),
    d(R`Một món hàng giảm $10\%$ rồi giảm tiếp $10\%$. Tổng cộng giá giảm bao nhiêu phần trăm so với giá gốc?`, R`Tổng cộng giảm $19\%$.`, R`Giá còn $0{,}9\cdot 0{,}9=0{,}81$ giá gốc, tức là giảm $19\%$.`, [k("100-100*Rational(9,10)**2", "19")], 2, n(19)),
    d(R`Sau khi tăng giá $20\%$, một bộ sách giá $360$ nghìn đồng. Giá ban đầu là bao nhiêu nghìn đồng?`, "Giá ban đầu là $300$ nghìn đồng.", R`Lập phương trình $1{,}2x=360$, giải được $x=300$.`, [k("solve(Rational(12,10)*x-360, x)[0]", "300")], 2, n(300)),
    d(R`Cửa hàng A giảm $30\%$, cửa hàng B giảm $20\%$ rồi giảm tiếp $10\%$ cho cùng một chiếc tủ giá $1\,000$ nghìn đồng. Cửa hàng nào bán rẻ hơn?`, "Cửa hàng A bán rẻ hơn.", R`Cửa hàng A bán $700$ nghìn, cửa hàng B bán $1\,000\cdot 0{,}8\cdot 0{,}9=720$ nghìn đồng.`, [k("1000*Rational(7,10)", "700"), k("1000*Rational(8,10)*Rational(9,10)", "720")], 3, c(["Cửa hàng A", "Cửa hàng B", "Hai cửa hàng như nhau"], 0)),
  ],
};

// ---------- Lớp 9 ----------

export const lapPtBacHai9: GradeLesson = {
  id: "lap-pt-bac-hai-9",
  title: "Giải bài toán bằng cách lập phương trình bậc hai",
  titleEn: "Solving word problems with quadratic equations",
  summary: R`Nhiều bài toán về diện tích, chuyển động hay số học dẫn tới phương trình bậc hai. Cách làm gồm bốn bước: chọn ẩn và đặt điều kiện cho ẩn, biểu diễn các đại lượng theo ẩn, lập và giải phương trình, rồi đối chiếu nghiệm với điều kiện. Bước cuối rất quan trọng vì phương trình bậc hai thường có một nghiệm không hợp với thực tế, như chiều dài âm.`,
  examples: [
    v(R`Mảnh vườn hình chữ nhật có chiều dài hơn chiều rộng $4$ m và diện tích $96$ m². Tính chiều rộng.`, [
      [R`Gọi chiều rộng là $x$ mét, $x>0$, thì chiều dài là $x+4$ và $x(x+4)=96$, tức là $x^2+4x-96=0$.`, "Diện tích hình chữ nhật bằng chiều dài nhân chiều rộng."],
      [R`Phương trình có hai nghiệm $x=8$ và $x=-12$; chỉ $x=8$ thỏa $x>0$.`, "Chiều rộng là độ dài nên phải dương, loại nghiệm âm."],
    ], "Chiều rộng mảnh vườn là $8$ m.", [k("Max(*solve(x**2+4*x-96, x))", "8")]),
    v(R`Một ô tô đi quãng đường $120$ km. Nếu vận tốc tăng thêm $10$ km/h thì đến sớm hơn $1$ giờ. Tính vận tốc ban đầu.`, [
      [R`Gọi vận tốc ban đầu là $v$ km/h, $v>0$; ta có $\frac{120}{v}-\frac{120}{v+10}=1$.`, "Thời gian bằng quãng đường chia vận tốc, đi nhanh hơn thì thời gian ít hơn đúng một giờ."],
      [R`Quy đồng được $v^2+10v-1200=0$, nghiệm dương là $v=30$.`, "Nhân hai vế với mẫu chung rồi chỉ giữ nghiệm dương."],
    ], "Vận tốc ban đầu là $30$ km/h.", [k("Max(*solve(v**2+10*v-1200, v))", "30"), k("120/30-120/40", "1")]),
  ],
  drills: [
    d(R`Tìm số dương $x$, biết $x^2+x=56$.`, "Ta có $x=7$.", R`Phương trình $x^2+x-56=0$ có hai nghiệm $7$ và $-8$, chỉ lấy nghiệm dương.`, [k("Max(*solve(x**2+x-56, x))", "7")], 1, n(7)),
    d("Một khung ảnh hình chữ nhật có chiều dài gấp đôi chiều rộng và diện tích $50$ cm². Tính chiều rộng.", "Chiều rộng là $5$ cm.", R`Ta có $x\cdot 2x=50$ nên $x^2=25$, lấy $x=5$ vì độ dài dương.`, [k("Max(*solve(2*x**2-50, x))", "5")], 1, n(5)),
    d("Tích của hai số chẵn liên tiếp bằng $168$. Tìm số nhỏ hơn, biết hai số đều dương.", "Số nhỏ hơn là $12$.", R`Gọi số nhỏ là $x$, ta có $x(x+2)=168$, nghiệm dương là $12$, và $12\cdot 14=168$.`, [k("Max(*solve(x**2+2*x-168, x))", "12")], 2, n(12)),
    d(R`Một tấm bìa hình vuông được cắt đi một dải rộng $3$ cm ở một cạnh, phần còn lại là hình chữ nhật có diện tích $40$ cm². Tính cạnh tấm bìa ban đầu.`, "Cạnh tấm bìa là $8$ cm.", R`Gọi cạnh là $x$, ta có $x(x-3)=40$, nghiệm thỏa $x>3$ là $8$.`, [k("Max(*solve(x**2-3*x-40, x))", "8")], 2, n(8)),
    d(R`Một quả bóng được ném lên, độ cao sau $t$ giây là $h=20t-5t^2$ mét. Sau bao nhiêu giây quả bóng rơi xuống đất?`, "Sau $4$ giây quả bóng chạm đất.", R`Giải $20t-5t^2=0$ được $t=0$ lúc ném và $t=4$ lúc chạm đất.`, [k("Max(*solve(20*t-5*t**2, t))", "4")], 3, n(4)),
  ],
};

export const ungDungLg9: GradeLesson = {
  id: "ung-dung-lg-9",
  title: "Ứng dụng tỉ số lượng giác: đo chiều cao và khoảng cách",
  titleEn: "Using trigonometric ratios to measure heights and distances",
  summary: R`Muốn đo chiều cao một cây hay một tòa nhà mà không trèo lên, ta đứng cách chân của nó một khoảng $d$ và đo góc nâng $\alpha$ từ mắt lên đỉnh. Tam giác tạo thành là tam giác vuông, nên chiều cao bằng $d\cdot\tan\alpha$, cộng thêm chiều cao từ mắt xuống đất nếu cần. Tương tự, cạnh đối bằng cạnh huyền nhân $\sin\alpha$, cạnh kề bằng cạnh huyền nhân $\cos\alpha$.`,
  examples: [
    v(R`Đứng cách chân một tháp nước $20$ m, nhìn lên đỉnh tháp với góc nâng $60^\circ$. Bỏ qua chiều cao người đo, tính chiều cao tháp.`, [
      [R`Tam giác vuông có cạnh kề $20$ m với góc $60^\circ$, chiều cao là cạnh đối, nên $h=20\cdot\tan 60^\circ$.`, "Tang của góc nhọn bằng cạnh đối chia cạnh kề."],
      [R`Ta có $h=20\sqrt{3}\approx 34{,}6$ m.`, "Tang của sáu mươi độ bằng căn ba, nhân với hai mươi rồi làm tròn."],
    ], R`Tháp cao $20\sqrt{3}\approx 34{,}6$ m.`, [k("20*tan(pi/3)", "20*sqrt(3)")]),
    v(R`Một chiếc thang dài $6$ m dựa vào tường, tạo với mặt đất góc $60^\circ$. Chân thang cách tường bao nhiêu mét?`, [
      [R`Thang là cạnh huyền, khoảng cách từ chân thang tới tường là cạnh kề góc $60^\circ$.`, "Phải xác định đúng cạnh huyền và cạnh kề trước khi chọn tỉ số."],
      [R`Khoảng cách là $6\cdot\cos 60^\circ=6\cdot\frac{1}{2}=3$ m.`, "Côsin của góc nhọn bằng cạnh kề chia cạnh huyền."],
    ], "Chân thang cách tường $3$ m.", [k("6*cos(pi/3)", "3")]),
  ],
  drills: [
    d(R`Dây diều dài $50$ m, căng thẳng và tạo với mặt đất góc $30^\circ$. Bỏ qua chiều cao tay người cầm, diều bay cao bao nhiêu mét?`, "Diều bay cao $25$ m.", R`Độ cao là cạnh đối góc $30^\circ$: $50\cdot\sin 30^\circ=25$.`, [k("50*sin(pi/6)", "25")], 1, n(25)),
    d(R`Đứng cách chân cột điện $15$ m, nhìn đỉnh cột với góc nâng $45^\circ$. Bỏ qua chiều cao người đo, cột cao bao nhiêu mét?`, "Cột cao $15$ m.", R`Tang của $45^\circ$ bằng $1$, nên chiều cao bằng khoảng cách $15$ m.`, [k("15*tan(pi/4)", "15")], 1, n(15)),
    d(R`Một con dốc dài $100$ m nghiêng $30^\circ$ so với mặt đất. Đi hết dốc thì lên cao bao nhiêu mét?`, "Lên cao $50$ m.", R`Độ cao là cạnh đối góc $30^\circ$ của tam giác vuông có cạnh huyền là con dốc: $100\cdot\sin 30^\circ=50$.`, [k("100*sin(pi/6)", "50")], 2, n(50)),
    d(R`Cột cờ cao $10$ m có bóng trên mặt đất dài $10\sqrt{3}$ m. Góc nâng của tia nắng mặt trời bằng bao nhiêu độ?`, R`Góc nâng bằng $30^\circ$.`, R`Ta có $\tan\alpha=\frac{10}{10\sqrt{3}}=\frac{1}{\sqrt{3}}$, nên $\alpha=30^\circ$.`, [k("atan(10/(10*sqrt(3)))*180/pi", "30")], 2, n(30)),
    d(R`Một người có tầm mắt cao $1{,}5$ m đứng cách gốc cây $12$ m, nhìn ngọn cây với góc nâng $45^\circ$. Cây cao bao nhiêu mét?`, R`Cây cao $13{,}5$ m.`, R`Phần cây cao hơn tầm mắt là $12\cdot\tan 45^\circ=12$ m, cộng thêm $1{,}5$ m từ mắt xuống đất.`, [k("12*tan(pi/4)+Rational(3,2)", "27/2")], 3, n(13.5)),
  ],
};
