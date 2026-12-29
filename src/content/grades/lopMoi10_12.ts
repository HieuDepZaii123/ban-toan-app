/**
 * Bài bổ sung lớp 10–12 (đợt tháng 12/2026): bài toán thực tế dùng kiến thức THPT, mỗi bài có ví dụ giải đủ bước
 * và năm bài tự luyện. Phần "vì sao" và "lỗi hay gặp" nằm ở explainMoi.ts.
 */
import { c, d, k, n, t, v } from "./lopMoi1_5.ts";
import type { GradeLesson } from "./types.ts";

const R = String.raw;

// ---------- Lớp 10 ----------

export const doDacThucTe10: GradeLesson = {
  id: "do-dac-thuc-te-10",
  title: "Đo khoảng cách và chiều cao không tới được",
  titleEn: "Measuring distances and heights you cannot reach",
  summary: R`Muốn biết khoảng cách tới một cái cây bên kia sông mà không qua sông, ta chọn hai điểm $A$, $B$ ở bờ bên này, đo đoạn $AB$ và hai góc nhìn về phía cây. Biết một cạnh và hai góc của tam giác thì định lí sin cho các cạnh còn lại. Khi đo được hai cạnh và góc xen giữa, như khoảng cách hai đầu một cái hồ, ta dùng định lí côsin. Người đo đạc ngày xưa đã vẽ bản đồ cả một vùng bằng chuỗi các tam giác như thế.`,
  examples: [
    v(R`Hai điểm $A$, $B$ ở cùng một bờ sông cách nhau $100$ m. Cái cây $C$ ở bờ bên kia, đo được $\widehat{CAB}=60^\circ$ và $\widehat{CBA}=75^\circ$. Tính khoảng cách $AC$.`, [
      [R`Góc còn lại là $\widehat{ACB}=180^\circ-60^\circ-75^\circ=45^\circ$.`, "Tổng ba góc của tam giác bằng một trăm tám mươi độ."],
      [R`Theo định lí sin, $AC=\frac{AB\sin 75^\circ}{\sin 45^\circ}=50\left(\sqrt{3}+1\right)\approx 136{,}6$ m.`, "Mỗi cạnh tỉ lệ với sin của góc đối diện, và cạnh AC đối diện góc B."],
    ], R`Khoảng cách từ $A$ tới cây khoảng $136{,}6$ m.`, [k("100*sin(5*pi/12)/sin(pi/4)", "50*sqrt(3)+50")]),
    v(R`Đứng tại $C$ nhìn hai đầu $A$, $B$ của một cái hồ, đo được $CA=300$ m, $CB=200$ m và $\widehat{ACB}=60^\circ$. Tính chiều dài $AB$ của hồ.`, [
      [R`Biết hai cạnh và góc xen giữa nên dùng định lí côsin: $AB^2=300^2+200^2-2\cdot 300\cdot 200\cos 60^\circ=70\,000$.`, "Định lí côsin nối cạnh đối diện với hai cạnh kề và góc xen giữa."],
      [R`Vậy $AB=100\sqrt{7}\approx 264{,}6$ m.`, "Lấy căn bậc hai của kết quả rồi làm tròn đến một chữ số thập phân."],
    ], R`Hồ dài khoảng $264{,}6$ m.`, [k("sqrt(300**2+200**2-2*300*200*cos(pi/3))", "100*sqrt(7)")]),
  ],
  drills: [
    d(R`Tam giác $ABC$ có $CA=8$, $CB=5$ và $\widehat{C}=60^\circ$. Tính $AB$.`, "Ta có $AB=7$.", R`Theo định lí côsin, $AB^2=64+25-2\cdot 8\cdot 5\cdot\frac{1}{2}=49$.`, [k("sqrt(8**2+5**2-2*8*5*cos(pi/3))", "7")], 1, n(7)),
    d(R`Tam giác có cạnh $a=10$ đối diện góc $A=30^\circ$. Tính bán kính đường tròn ngoại tiếp.`, "Bán kính bằng $10$.", R`Định lí sin cho $\frac{a}{\sin A}=2R$, tức là $2R=\frac{10}{0{,}5}=20$.`, [k("10/sin(pi/6)/2", "10")], 1, n(10)),
    d(R`Hai tàu cùng rời cảng, tàu thứ nhất đi thẳng $30$ km, tàu thứ hai đi thẳng $50$ km theo hướng tạo với hướng tàu thứ nhất góc $120^\circ$. Hai tàu cách nhau bao nhiêu ki-lô-mét?`, "Hai tàu cách nhau $70$ km.", R`Ta có $30^2+50^2-2\cdot 30\cdot 50\cos 120^\circ=4\,900$.`, [k("sqrt(30**2+50**2-2*30*50*cos(2*pi/3))", "70")], 2, n(70)),
    d(R`Từ hai điểm $A$, $B$ cách nhau $40$ m trên một đường thẳng đi tới chân tháp, góc nâng nhìn đỉnh tháp là $30^\circ$ tại $A$ và $60^\circ$ tại $B$ gần tháp hơn. Tháp cao bao nhiêu mét?`, R`Tháp cao $20\sqrt{3}\approx 34{,}6$ m.`, R`Góc ở đỉnh tháp trong tam giác có cạnh $AB$ là $30^\circ$, nên tam giác cân và đoạn từ $B$ tới đỉnh dài $40$ m; chiều cao là $40\sin 60^\circ$.`, [k("40*tan(pi/6)*tan(pi/3)/(tan(pi/3)-tan(pi/6))", "20*sqrt(3)")], 2, c([R`$20$ m`, R`$20\sqrt{3}$ m`, R`$40\sqrt{3}$ m`], 1)),
    d(R`Để đo khoảng cách giữa hai cột điện $A$, $B$ bị ngăn bởi một ao, người ta đứng tại $C$ đo $CA=60$ m, $CB=80$ m, $\widehat{ACB}=90^\circ$. Xét các ý sau:`, "Ý a đúng, ý b sai, ý c đúng, ý d sai.", R`Góc vuông nên $AB=\sqrt{60^2+80^2}=100$ m, đúng với định lí côsin vì $\cos 90^\circ=0$, và đó là cạnh dài nhất.`, [k("sqrt(60**2+80**2-2*60*80*cos(pi/2))", "100")], 3, t([
      R`Ta có $AB=100$ m.`,
      R`Ta có $AB=60+80=140$ m.`,
      R`Định lí côsin ở đây trở thành định lí Pythagore.`,
      R`Đoạn $AB$ ngắn hơn đoạn $CB$.`,
    ], [true, false, true, false])),
  ],
};

export const duongDiNganNhat10: GradeLesson = {
  id: "duong-di-ngan-nhat-10",
  title: "Đường đi ngắn nhất bằng phép đối xứng trong mặt phẳng tọa độ",
  titleEn: "Shortest paths by reflection in the coordinate plane",
  summary: R`Hai làng $A$, $B$ ở cùng một phía bờ sông muốn đặt chung một trạm bơm $M$ trên bờ sao cho tổng đường ống $MA+MB$ ngắn nhất. Lấy $A'$ đối xứng với $A$ qua bờ sông thì $MA=MA'$, nên $MA+MB=MA'+MB\ge A'B$. Dấu bằng xảy ra khi $M$ là giao điểm của đoạn $A'B$ với bờ sông. Tia sáng phản xạ trên gương cũng đi theo đúng đường ngắn nhất như vậy.`,
  examples: [
    v(R`Cho $A(1;2)$, $B(5;4)$. Tìm điểm $M$ trên trục $Ox$ để $MA+MB$ nhỏ nhất và tính giá trị nhỏ nhất đó.`, [
      [R`Điểm đối xứng với $A$ qua $Ox$ là $A'(1;-2)$, và $MA+MB=MA'+MB\ge A'B=\sqrt{4^2+6^2}=2\sqrt{13}$.`, "Đối xứng qua trục hoành giữ hoành độ và đổi dấu tung độ, còn tổng hai đoạn gấp khúc không nhỏ hơn đoạn thẳng nối hai đầu."],
      [R`Đường thẳng $A'B$ là $y=\frac{3}{2}x-\frac{7}{2}$, cắt $Ox$ tại $M\left(\frac{7}{3};0\right)$.`, "Dấu bằng xảy ra khi M nằm trên đoạn thẳng A'B, nên M là giao điểm của A'B với trục hoành."],
    ], R`Giá trị nhỏ nhất là $2\sqrt{13}$, đạt tại $M\left(\frac{7}{3};0\right)$.`, [k("sqrt(4**2+6**2)", "2*sqrt(13)"), k("solve(Rational(3,2)*x-Rational(7,2), x)[0]", "7/3")]),
    v(R`Bờ sông là trục $Ox$, làng $A(0;3)$ và làng $B(6;5)$, đơn vị là ki-lô-mét. Đường ống ngắn nhất từ $A$ tới bờ sông rồi tới $B$ dài bao nhiêu?`, [
      [R`Lấy $A'(0;-3)$ đối xứng với $A$ qua $Ox$.`, "Đối xứng làm cho đoạn từ trạm bơm tới A bằng đoạn từ trạm bơm tới A'."],
      [R`Độ dài ngắn nhất là $A'B=\sqrt{6^2+8^2}=10$ km.`, "Đoạn thẳng nối A' với B là đường ngắn nhất giữa hai điểm đó."],
    ], "Đường ống ngắn nhất dài $10$ km.", [k("sqrt(6**2+8**2)", "10")]),
  ],
  drills: [
    d(R`Tìm tung độ của điểm đối xứng với $A(2;5)$ qua trục $Ox$.`, "Tung độ là $-5$.", "Đối xứng qua trục hoành giữ nguyên hoành độ và đổi dấu tung độ.", [k("-5+0", "-5")], 1, n(-5)),
    d(R`Cho $A(1;3)$ và $B(4;-1)$ nằm khác phía đối với $Ox$. Tìm giá trị nhỏ nhất của $MA+MB$ với $M$ trên $Ox$.`, "Giá trị nhỏ nhất là $5$.", R`Hai điểm khác phía nên không cần lấy đối xứng, giá trị nhỏ nhất là $AB=\sqrt{3^2+4^2}=5$.`, [k("sqrt(3**2+4**2)", "5")], 1, n(5)),
    d(R`Cho $A(1;1)$ và $B(4;3)$. Tìm giá trị nhỏ nhất của $MA+MB$ với $M$ trên $Ox$.`, "Giá trị nhỏ nhất là $5$.", R`Lấy $A'(1;-1)$, ta có $A'B=\sqrt{3^2+4^2}=5$.`, [k("sqrt(3**2+4**2)", "5")], 2, n(5)),
    d(R`Cho $A(0;2)$ và $B(6;4)$. Điểm $M$ trên $Ox$ làm $MA+MB$ nhỏ nhất có hoành độ bằng bao nhiêu?`, "Hoành độ của $M$ là $2$.", R`Đường thẳng qua $A'(0;-2)$ và $B(6;4)$ là $y=x-2$, cắt $Ox$ tại $x=2$.`, [k("solve(x-2, x)[0]", "2")], 2, n(2)),
    d(R`Cho $A(1;3)$ và $B(5;6)$ cùng nằm phía trên đường thẳng $y=x$. Giá trị nhỏ nhất của $MA+MB$ với $M$ trên đường thẳng $y=x$ là bao nhiêu?`, R`Giá trị nhỏ nhất là $\sqrt{29}$.`, R`Đối xứng qua đường $y=x$ thì đổi chỗ hai tọa độ, được $A'(3;1)$, và $A'B=\sqrt{2^2+5^2}=\sqrt{29}$.`, [k("sqrt(2**2+5**2)", "sqrt(29)")], 3, c([R`$5$`, R`$\sqrt{29}$`, R`$\sqrt{41}$`], 1)),
  ],
};

// ---------- Lớp 11 ----------

export const daySoThucTe11: GradeLesson = {
  id: "day-so-thuc-te-11",
  title: "Cấp số trong thực tế: lương, khấu hao và tăng trưởng",
  titleEn: "Sequences in real life: wages, depreciation and growth",
  summary: R`Một đại lượng mỗi kì tăng thêm cùng một lượng, như lương tăng $0{,}5$ triệu đồng mỗi năm, tạo thành cấp số cộng. Một đại lượng mỗi kì nhân với cùng một số, như chiếc máy mỗi năm còn $90\%$ giá trị hay dân số mỗi năm tăng $2\%$, tạo thành cấp số nhân. Nhận ra đúng loại cấp số là bước quan trọng nhất, sau đó chỉ cần dùng công thức số hạng tổng quát và tổng.`,
  examples: [
    v(R`Một chiếc máy giá $200$ triệu đồng, mỗi năm giá trị giảm $10\%$ so với năm trước. Sau $3$ năm máy còn giá trị bao nhiêu?`, [
      [R`Mỗi năm giá trị nhân với $0{,}9$, nên các giá trị lập cấp số nhân có công bội $q=0{,}9$.`, "Giảm mười phần trăm so với năm trước nghĩa là giữ lại chín mươi phần trăm giá trị năm trước."],
      [R`Sau $3$ năm giá trị là $200\cdot 0{,}9^3=145{,}8$ triệu đồng.`, "Mỗi năm nhân một lần, ba năm nhân ba lần với cùng công bội."],
    ], R`Sau $3$ năm máy còn $145{,}8$ triệu đồng.`, [k("200*Rational(9,10)**3", "729/5")]),
    v(R`Lương khởi điểm là $8$ triệu đồng một tháng, cứ mỗi năm lương tháng tăng thêm $0{,}5$ triệu đồng. Tính tổng số tiền lương nhận được trong $10$ năm đầu.`, [
      [R`Lương tháng các năm lập cấp số cộng $u_1=8$, $d=0{,}5$, nên $u_{10}=8+9\cdot 0{,}5=12{,}5$.`, "Mỗi năm tăng thêm cùng một lượng nên dùng cấp số cộng."],
      [R`Tổng lương tháng của $10$ năm là $\frac{10(8+12{,}5)}{2}=102{,}5$, nhân $12$ tháng được $1\,230$ triệu đồng.`, "Mỗi năm có mười hai tháng nhận cùng mức lương của năm đó."],
    ], R`Tổng lương $10$ năm đầu là $1\,230$ triệu đồng.`, [k("12*10*(8+8+9*Rational(1,2))/2", "1230")]),
  ],
  drills: [
    d(R`Một thành phố có $1$ triệu dân, mỗi năm dân số tăng $2\%$. Sau $2$ năm thành phố có bao nhiêu triệu dân?`, R`Sau $2$ năm có $1{,}0404$ triệu dân.`, R`Mỗi năm nhân với $1{,}02$, hai năm được $1{,}02^2=1{,}0404$.`, [k("Rational(102,100)**2", "10404/10000")], 1, n(1.0404)),
    d(R`Rạp hát có hàng ghế đầu $20$ ghế, mỗi hàng sau nhiều hơn hàng trước $3$ ghế. Hàng thứ $10$ có bao nhiêu ghế?`, "Hàng thứ $10$ có $47$ ghế.", R`Đây là cấp số cộng với $u_{10}=20+9\cdot 3=47$.`, [k("20+9*3", "47")], 1, n(47)),
    d(R`Thả một quả bóng từ độ cao $10$ m, mỗi lần chạm đất bóng nảy lên bằng nửa độ cao trước đó. Lần nảy thứ $4$ cao bao nhiêu mét?`, R`Lần nảy thứ $4$ cao $0{,}625$ m.`, R`Độ cao các lần nảy lập cấp số nhân với công bội $\frac{1}{2}$, lần thứ tư là $10\cdot\left(\frac{1}{2}\right)^4$.`, [k("10*Rational(1,2)**4", "5/8")], 2, n(0.625)),
    d(R`Một chiếc xe giá $500$ triệu đồng, mỗi năm còn $80\%$ giá trị năm trước. Sau ít nhất bao nhiêu năm giá trị xe dưới $300$ triệu đồng?`, "Sau ít nhất $3$ năm.", R`Sau $2$ năm xe còn $320$ triệu, sau $3$ năm còn $256$ triệu.`, [k("500*Rational(4,5)**2", "320"), k("500*Rational(4,5)**3", "256")], 2, n(3)),
    d(R`Hai cách trả lương khởi điểm đều là $10$ triệu đồng một tháng. Cách A mỗi năm tăng $1$ triệu, cách B mỗi năm tăng $8\%$. Xét lương tháng ở năm thứ $5$:`, "Ý a đúng, ý b sai, ý c đúng, ý d sai.", R`Cách A cho $10+4\cdot 1=14$ triệu, cách B cho $10\cdot 1{,}08^4\approx 13{,}6$ triệu, nên năm thứ năm cách A vẫn cao hơn.`, [k("10+4*1", "14"), k("floor(10*Rational(108,100)**4*10)/10", "136/10")], 3, t([
      R`Lương cách A ở năm thứ $5$ là $14$ triệu đồng.`,
      R`Lương cách B ở năm thứ $5$ là $14$ triệu đồng.`,
      "Lương theo cách B lập cấp số nhân.",
      R`Ở năm thứ $5$, cách B cho lương cao hơn cách A.`,
    ], [true, false, true, false])),
  ],
};

export const gocNghiengThucTe11: GradeLesson = {
  id: "goc-nghieng-thuc-te-11",
  title: "Góc nghiêng trong thực tế: dây cáp, tấm pin mặt trời và mái che",
  titleEn: "Angles of inclination in real life: cables, solar panels and roofs",
  summary: R`Góc giữa một sợi dây cáp và mặt đất là góc giữa dây và hình chiếu của nó trên mặt đất. Góc giữa tấm pin mặt trời và mặt đất là góc nhị diện, đo bằng góc giữa hai đường cùng vuông góc với mép chung. Trong cả hai trường hợp, ta đưa về một tam giác vuông có một cạnh là độ cao, rồi dùng sin, côsin hoặc tang.`,
  examples: [
    v(R`Cột ăng-ten cao $6$ m đứng thẳng. Dây cáp nối đỉnh cột tới một điểm trên mặt đất cách chân cột $6\sqrt{3}$ m. Tính góc giữa dây cáp và mặt đất.`, [
      [R`Hình chiếu của dây cáp trên mặt đất là đoạn từ chân cột tới chân dây, dài $6\sqrt{3}$ m.`, "Cột vuông góc với mặt đất nên đỉnh cột chiếu xuống đúng chân cột."],
      [R`Ta có $\tan\alpha=\frac{6}{6\sqrt{3}}=\frac{1}{\sqrt{3}}$, nên $\alpha=30^\circ$.`, "Trong tam giác vuông, tang bằng cạnh đối là chiều cao chia cạnh kề là hình chiếu."],
    ], R`Góc giữa dây cáp và mặt đất là $30^\circ$.`, [k("atan(6/(6*sqrt(3)))*180/pi", "30")]),
    v(R`Tấm pin mặt trời hình chữ nhật có cạnh nghiêng dài $2$ m, mép trên cao hơn mép dưới $1$ m, mép dưới nằm trên mặt đất. Tính góc giữa tấm pin và mặt đất.`, [
      [R`Cạnh nghiêng vuông góc với mép dưới, hình chiếu của nó trên mặt đất cũng vuông góc với mép dưới, nên góc giữa chúng là góc nhị diện cần tìm.`, "Góc nhị diện đo bằng góc giữa hai tia cùng vuông góc với cạnh chung, mỗi tia nằm trên một mặt."],
      [R`Ta có $\sin\varphi=\frac{1}{2}$, nên $\varphi=30^\circ$.`, "Cạnh nghiêng là cạnh huyền, độ cao một mét là cạnh đối của góc cần tìm."],
    ], R`Tấm pin nghiêng $30^\circ$ so với mặt đất.`, [k("asin(Rational(1,2))*180/pi", "30")]),
  ],
  drills: [
    d("Một con dốc lên cao $5$ m trên quãng nằm ngang dài $5$ m. Tính góc nghiêng của dốc.", R`Góc nghiêng là $45^\circ$.`, R`Ta có $\tan\alpha=\frac{5}{5}=1$.`, [k("atan(1)*180/pi", "45")], 1, n(45)),
    d(R`Chiếc thang dài $4$ m dựa vào tường thẳng đứng, đầu thang chạm tường ở độ cao $2\sqrt{3}$ m. Tính góc giữa thang và mặt đất.`, R`Góc là $60^\circ$.`, R`Ta có $\sin\alpha=\frac{2\sqrt{3}}{4}=\frac{\sqrt{3}}{2}$.`, [k("asin(2*sqrt(3)/4)*180/pi", "60")], 1, n(60)),
    d(R`Mái che hình chóp tứ giác đều có cạnh đáy $6$ m và chiều cao $3$ m. Tính góc giữa một mặt bên và mặt đáy.`, R`Góc là $45^\circ$.`, R`Đoạn từ tâm đáy tới trung điểm một cạnh đáy dài $3$ m, nên tang của góc bằng $\frac{3}{3}=1$.`, [k("atan(3/3)*180/pi", "45")], 2, n(45)),
    d(R`Đường cáp treo dài $200$ m nối chân núi với một đỉnh cao hơn chân núi $100$ m. Tính góc giữa đường cáp và mặt phẳng nằm ngang.`, R`Góc là $30^\circ$.`, R`Ta có $\sin\alpha=\frac{100}{200}=\frac{1}{2}$.`, [k("asin(Rational(100,200))*180/pi", "30")], 2, n(30)),
    d(R`Tấm pin có cạnh nghiêng dài $1{,}6$ m, nghiêng $30^\circ$ so với mặt đất và mép dưới đặt trên mặt đất. Mép trên cao bao nhiêu mét so với mặt đất?`, R`Mép trên cao $0{,}8$ m.`, R`Độ cao là cạnh đối góc $30^\circ$: $1{,}6\sin 30^\circ=0{,}8$.`, [k("Rational(16,10)*sin(pi/6)", "4/5")], 3, n(0.8)),
  ],
};

// ---------- Lớp 12 ----------

export const nguyenHamThucTe12: GradeLesson = {
  id: "nguyen-ham-thuc-te-12",
  title: "Tìm một đại lượng từ tốc độ thay đổi của nó",
  titleEn: "Recovering a quantity from its rate of change",
  summary: R`Nhiều khi ta biết một đại lượng thay đổi nhanh hay chậm thế nào, như nước chảy vào bể bao nhiêu lít mỗi phút, mà không biết trực tiếp đại lượng đó. Nếu $Q'(t)=r(t)$ thì $Q$ là một nguyên hàm của $r$, và lượng thay đổi từ lúc $a$ tới lúc $b$ là $Q(b)-Q(a)=\int_a^b r(t)\,dt$. Muốn biết giá trị cụ thể của $Q$ thì cộng thêm giá trị ban đầu.`,
  examples: [
    v(R`Nước chảy vào một bể với tốc độ $r(t)=2t+3$ lít mỗi phút, $t$ tính bằng phút. Trong $10$ phút đầu có bao nhiêu lít nước chảy vào bể?`, [
      [R`Lượng nước chảy vào là $\int_0^{10}(2t+3)\,dt=\left[t^2+3t\right]_0^{10}$.`, "Lượng thay đổi trong một khoảng thời gian bằng tích phân của tốc độ trên khoảng đó."],
      [R`Ta có $10^2+3\cdot 10-0=130$.`, "Thay cận trên rồi trừ giá trị tại cận dưới bằng không."],
    ], R`Trong $10$ phút đầu có $130$ lít nước chảy vào bể.`, [k("integrate(2*t+3, (t, 0, 10))", "130")]),
    v(R`Chi phí để làm thêm một sản phẩm khi đã làm $x$ sản phẩm là $C'(x)=40-0{,}02x$ nghìn đồng. Chi phí cố định là $500$ nghìn đồng. Tính tổng chi phí làm $100$ sản phẩm.`, [
      [R`Ta có $C(x)=40x-0{,}01x^2+C(0)$ với $C(0)=500$.`, "Chi phí là một nguyên hàm của chi phí biên, hằng số cộng chính là chi phí cố định."],
      [R`Vậy $C(100)=4\,000-100+500=4\,400$ nghìn đồng.`, "Thay số sản phẩm vào công thức chi phí vừa tìm."],
    ], R`Tổng chi phí là $4\,400$ nghìn đồng.`, [k("500+integrate(40-Rational(2,100)*x, (x, 0, 100))", "4400")]),
  ],
  drills: [
    d(R`Tốc độ thay đổi của một đại lượng là $r(t)=3t^2$. Đại lượng đó tăng thêm bao nhiêu từ $t=0$ đến $t=2$?`, "Đại lượng tăng thêm $8$.", R`Ta có $\int_0^2 3t^2\,dt=\left[t^3\right]_0^2=8$.`, [k("integrate(3*t**2, (t, 0, 2))", "8")], 1, n(8)),
    d(R`Dân số một xã tăng với tốc độ $P'(t)=0{,}2t+1$ nghìn người mỗi năm. Trong $10$ năm dân số tăng thêm bao nhiêu nghìn người?`, "Dân số tăng thêm $20$ nghìn người.", R`Ta có $\int_0^{10}(0{,}2t+1)\,dt=\left[0{,}1t^2+t\right]_0^{10}=20$.`, [k("integrate(Rational(2,10)*t+1, (t, 0, 10))", "20")], 1, n(20)),
    d(R`Bể đang có $50$ lít nước. Người ta bơm nước ra với tốc độ $4t$ lít mỗi phút. Sau $5$ phút bể còn bao nhiêu lít?`, "Bể còn $0$ lít, tức là vừa cạn.", R`Lượng nước bơm ra là $\int_0^5 4t\,dt=50$ lít, đúng bằng lượng nước ban đầu.`, [k("50-integrate(4*t, (t, 0, 5))", "0")], 2, n(0)),
    d(R`Doanh thu biên khi bán $x$ sản phẩm là $R'(x)=100-2x$ nghìn đồng, và $R(0)=0$. Tính doanh thu khi bán $20$ sản phẩm.`, R`Doanh thu là $1\,600$ nghìn đồng.`, R`Ta có $R(x)=100x-x^2$, nên $R(20)=2\,000-400=1\,600$.`, [k("integrate(100-2*x, (x, 0, 20))", "1600")], 2, n(1600)),
    d(R`Một vòi nước chảy với tốc độ $r(t)=6-t$ lít mỗi phút, chảy cho tới khi tốc độ bằng $0$. Vòi chảy ra tổng cộng bao nhiêu lít?`, "Vòi chảy ra $18$ lít.", R`Vòi dừng khi $6-t=0$, tức $t=6$, và $\int_0^6(6-t)\,dt=18$.`, [k("integrate(6-t, (t, 0, 6))", "18")], 3, c([R`$6$ lít`, R`$18$ lít`, R`$36$ lít`], 1)),
  ],
};

export const matCauThucTe12: GradeLesson = {
  id: "mat-cau-thuc-te-12",
  title: "Mặt cầu trong thực tế: vùng phủ sóng và quả bóng chạm tường",
  titleEn: "Spheres in real life: signal range and a ball touching the walls",
  summary: R`Một trạm phát sóng ở điểm $I$ phủ được mọi điểm cách $I$ không quá $R$; vùng đó là một khối cầu, và một điểm $M$ nhận được sóng khi $IM\le R$. Một quả bóng bán kính $r$ chạm sát một bức tường hay sàn nhà thì khoảng cách từ tâm bóng tới mặt phẳng đó đúng bằng $r$. Hai điều này biến bài toán đời sống thành bài toán khoảng cách quen thuộc trong không gian $Oxyz$.`,
  examples: [
    v(R`Trạm phát đặt tại $I(1;2;0)$, phủ sóng bán kính $5$ km. Ngôi nhà ở $M(4;6;0)$, đơn vị là ki-lô-mét. Nhà có nhận được sóng không?`, [
      [R`Ta có $IM=\sqrt{3^2+4^2+0^2}=5$.`, "Khoảng cách hai điểm trong không gian bằng căn của tổng bình phương hiệu các tọa độ."],
      [R`Vì $IM=5\le 5$ nên $M$ nằm trên mặt cầu biên của vùng phủ sóng.`, "Điểm trên mặt cầu vẫn thuộc khối cầu nên vẫn nhận được sóng."],
    ], "Ngôi nhà vừa đúng ở rìa vùng phủ sóng nên vẫn nhận được sóng.", [k("sqrt(3**2+4**2)", "5")]),
    v(R`Quả bóng bán kính $0{,}1$ m nằm ở góc phòng, chạm sàn $z=0$ và hai bức tường $x=0$, $y=0$. Tìm tâm bóng và khoảng cách từ tâm tới góc phòng $O$.`, [
      [R`Tâm cách mỗi mặt phẳng $0{,}1$ m và nằm trong phòng nên là $I(0{,}1;0{,}1;0{,}1)$.`, "Khoảng cách từ một điểm tới mặt phẳng tọa độ bằng giá trị tuyệt đối của tọa độ tương ứng."],
      [R`Ta có $OI=\sqrt{3\cdot 0{,}1^2}=0{,}1\sqrt{3}\approx 0{,}17$ m.`, "Tính khoảng cách từ gốc tọa độ tới tâm bằng công thức khoảng cách hai điểm."],
    ], R`Tâm bóng là $I(0{,}1;0{,}1;0{,}1)$, cách góc phòng $0{,}1\sqrt{3}$ m.`, [k("sqrt(3*Rational(1,10)**2)", "sqrt(3)/10")]),
  ],
  drills: [
    d(R`Mặt cầu có tâm $I(1;-2;3)$ và bán kính $4$. Tính khoảng cách từ $I$ tới $A(1;2;3)$ và cho biết $A$ có nằm trên mặt cầu không.`, R`Ta có $IA=4$, nên $A$ nằm trên mặt cầu.`, "Hai điểm chỉ khác nhau ở tung độ, chênh lệch bốn đơn vị, đúng bằng bán kính.", [k("sqrt(0**2+4**2+0**2)", "4")], 1, n(4)),
    d(R`Mặt cầu tâm $I(2;3;5)$ tiếp xúc với mặt phẳng $z=0$. Tính bán kính.`, "Bán kính bằng $5$.", "Bán kính bằng khoảng cách từ tâm tới mặt phẳng tiếp xúc, tức là cao độ của tâm.", [k("Abs(5)", "5")], 1, n(5)),
    d(R`Máy bay không người lái ở vị trí $(3;4;12)$, trạm điều khiển ở gốc $O$, tầm điều khiển $15$ đơn vị. Tính khoảng cách từ máy bay tới trạm.`, "Khoảng cách là $13$, vẫn trong tầm điều khiển.", R`Ta có $\sqrt{3^2+4^2+12^2}=\sqrt{169}=13<15$.`, [k("sqrt(3**2+4**2+12**2)", "13")], 2, n(13)),
    d(R`Mặt cầu $(x-1)^2+(y-2)^2+(z+1)^2=9$ cắt mặt phẳng $z=1$ theo một đường tròn. Bán kính đường tròn đó bằng bao nhiêu?`, R`Bán kính bằng $\sqrt{5}$.`, R`Tâm $I(1;2;-1)$ cách mặt phẳng $2$ đơn vị, nên bán kính đường tròn là $\sqrt{9-4}=\sqrt{5}$.`, [k("sqrt(9-2**2)", "sqrt(5)")], 2, c([R`$2$`, R`$\sqrt{5}$`, R`$3$`], 1)),
    d(R`Hai trạm phát đặt tại $A(0;0;0)$ phủ bán kính $3$ và $B(4;0;0)$ phủ bán kính $2$. Xét các ý sau:`, "Ý a đúng, ý b đúng, ý c sai, ý d đúng.", R`Ta có $AB=4<3+2$ nên hai vùng giao nhau; điểm $(3;0;0)$ cách $A$ là $3$ và cách $B$ là $1$, còn gốc $O$ cách $B$ là $4>2$.`, [k("sqrt(4**2)", "4"), k("Abs(3-4)", "1")], 3, t([
      R`Khoảng cách giữa hai trạm là $4$.`,
      R`Điểm $(3;0;0)$ nhận được sóng của cả hai trạm.`,
      R`Gốc $O$ nhận được sóng của trạm $B$.`,
      "Hai vùng phủ sóng có phần chung.",
    ], [true, true, false, true])),
  ],
};
