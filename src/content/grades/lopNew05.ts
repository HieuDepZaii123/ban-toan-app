/** Bài bổ sung lớp 5: khái niệm số thập phân, hàng của số thập phân, hình trụ và hình cầu. */
import type { GradeChapter, GradeDrill, GradeLesson } from "./types.ts";
import { bai, buoc, chuong, luyen, vd } from "./types.ts";

const R = String.raw;

const num = (drill: GradeDrill, value: number): GradeDrill => ({ ...drill, ask: { kind: "number", value, tolerance: 0.001 } });
const pick = (drill: GradeDrill, options: string[], correct: number): GradeDrill => ({ ...drill, ask: { kind: "choice", options, correct } });
const tf = (drill: GradeDrill, statements: string[], truth: boolean[]): GradeDrill => ({ ...drill, ask: { kind: "truefalse", statements, truth } });

/** Hai bài đầu chương số thập phân. */
export const lop5KhaiNiemThapPhan: GradeLesson[] = [
  bai("khai-niem-thap-phan", "Khái niệm số thập phân",
    R`Phân số thập phân là phân số có mẫu số là $10$, $100$, $1\,000$. Ta viết gọn nó thành số thập phân, chẳng hạn $\frac{3}{10}=0{,}3$ và $\frac{25}{100}=0{,}25$. Số thập phân có phần nguyên ở bên trái dấu phẩy và phần thập phân ở bên phải dấu phẩy.`,
    [
      vd(R`Viết $\frac{7}{10}$ và $\frac{45}{100}$ thành số thập phân.`,
        [
          buoc(R`Mẫu số $10$ có một chữ số $0$ nên $\frac{7}{10}=0{,}7$ có một chữ số ở phần thập phân.`, R`Số chữ số $0$ của mẫu bằng số chữ số sau dấu phẩy.`),
          buoc(R`Mẫu số $100$ có hai chữ số $0$ nên $\frac{45}{100}=0{,}45$ có hai chữ số ở phần thập phân.`, R`Tử số $45$ có đủ hai chữ số để đặt vào hai hàng sau dấu phẩy.`),
        ],
        R`Ta có $\frac{7}{10}=0{,}7$ và $\frac{45}{100}=0{,}45$.`,
        [{ expr: "Rational(7,10)-Rational('0.7')", expect: "0" }, { expr: "Rational(45,100)", expect: "Rational('0.45')" }]),
      vd(R`Viết hỗn số $3\frac{4}{10}$ thành số thập phân, rồi nêu phần nguyên và phần thập phân.`,
        [
          buoc(R`Phần nguyên là $3$ và phân số $\frac{4}{10}=0{,}4$, nên $3\frac{4}{10}=3{,}4$.`, R`Hỗn số gồm phần nguyên cộng với một phân số thập phân bé hơn $1$.`),
          buoc(R`Trong số $3{,}4$, phần nguyên là $3$ và phần thập phân là $4$.`, R`Dấu phẩy ngăn cách phần nguyên ở bên trái với phần thập phân ở bên phải.`),
        ],
        R`Hỗn số $3\frac{4}{10}$ viết là $3{,}4$.`,
        [{ expr: "3+Rational(4,10)", expect: "Rational('3.4')" }]),
    ],
    [
      num(luyen(R`Viết $\frac{9}{10}$ thành số thập phân.`, R`Số thập phân là $0{,}9$.`, [{ expr: "Rational(9,10)", expect: "Rational('0.9')" }], R`Mẫu số $10$ nên phần thập phân có một chữ số, và $\frac{9}{10}=0{,}9$.`), 0.9),
      pick(luyen(R`Số thập phân $0{,}07$ viết thành phân số thập phân nào?`, R`Đó là $\frac{7}{100}$.`, [{ expr: "Rational('0.07')", expect: "Rational(7,100)" }], R`Số $0{,}07$ có hai chữ số ở phần thập phân nên mẫu số là $100$, và tử số là $7$.`), [R`$\frac{7}{10}$`, R`$\frac{7}{100}$`, R`$\frac{7}{1000}$`], 1),
      num(luyen(R`Viết $\frac{125}{1000}$ thành số thập phân.`, R`Số thập phân là $0{,}125$.`, [{ expr: "Rational(125,1000)", expect: "Rational('0.125')" }], R`Mẫu số $1\,000$ có ba chữ số $0$ nên phần thập phân có ba chữ số, tức $0{,}125$.`), 0.125),
      tf(luyen(R`Về số thập phân $6{,}08$. Xét tính đúng sai của từng ý.`, R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`, [{ expr: "6+Rational(8,100)", expect: "Rational('6.08')" }, { expr: "6+Rational(8,10)", expect: "Rational('6.8')" }, { expr: "Rational('6.08')-Rational('6.8')", expect: "Rational(-18,25)" }], R`Số $6{,}08$ gồm $6$ và $\frac{8}{100}$ nên bằng $6\frac{8}{100}$. Còn $6{,}8=6\frac{8}{10}$ lớn hơn, nên hai số không bằng nhau.`),
        [R`Phần nguyên của $6{,}08$ là $6$.`, R`Hai số $6{,}08$ và $6{,}8$ là cùng một số.`, R`Ta có $6{,}08=6\frac{8}{100}$.`, R`Ta có $6{,}08=6\frac{8}{10}$.`], [true, false, true, false]),
    ]),
  bai("hang-thap-phan", "Hàng của số thập phân",
    R`Bên phải dấu phẩy là hàng phần mười, hàng phần trăm, hàng phần nghìn. Mỗi hàng gấp $10$ lần hàng ở bên phải nó. Thêm hay bớt chữ số $0$ ở tận cùng phần thập phân thì giá trị số không đổi.`,
    [
      vd(R`Cho số $25{,}364$. Chữ số $6$ ở hàng nào và có giá trị bao nhiêu?`,
        [
          buoc(R`Sau dấu phẩy, chữ số $3$ ở hàng phần mười, chữ số $6$ ở hàng phần trăm, chữ số $4$ ở hàng phần nghìn.`, R`Các hàng sau dấu phẩy được đếm lần lượt từ trái sang phải.`),
          buoc(R`Chữ số $6$ ở hàng phần trăm nên giá trị là $\frac{6}{100}=0{,}06$.`, R`Giá trị của một chữ số bằng chữ số đó nhân với giá trị của hàng.`),
        ],
        R`Chữ số $6$ ở hàng phần trăm và có giá trị $0{,}06$.`,
        [{ expr: "Rational(6,100)", expect: "Rational('0.06')" }, { expr: "25+Rational(3,10)+Rational(6,100)+Rational(4,1000)", expect: "Rational('25.364')" }]),
      vd(R`Chứng tỏ $4{,}5=4{,}50$.`,
        [
          buoc(R`Ta có $4{,}5=4\frac{5}{10}$.`, R`Một chữ số ở phần thập phân ứng với mẫu số $10$.`),
          buoc(R`Nhân tử và mẫu của $\frac{5}{10}$ với $10$ được $\frac{50}{100}$, nên $4\frac{5}{10}=4\frac{50}{100}=4{,}50$.`, R`Nhân cả tử và mẫu với cùng một số thì giá trị phân số không đổi.`),
        ],
        R`Hai số $4{,}5$ và $4{,}50$ bằng nhau.`,
        [{ expr: "Rational(5,10)", expect: "Rational(50,100)" }, { expr: "Rational('4.50')", expect: "Rational('4.5')" }]),
    ],
    [
      pick(luyen(R`Trong số $3{,}471$, chữ số $7$ ở hàng nào?`, R`Chữ số $7$ ở hàng phần trăm.`, [{ expr: "Rational(7,100)", expect: "Rational('0.07')" }], R`Sau dấu phẩy, chữ số $4$ ở hàng phần mười, chữ số $7$ ở hàng phần trăm, chữ số $1$ ở hàng phần nghìn.`), ["Hàng phần mười.", "Hàng phần trăm.", "Hàng phần nghìn."], 1),
      num(luyen(R`Viết thành số thập phân: $5+\frac{2}{10}+\frac{9}{100}$.`, R`Số thập phân là $5{,}29$.`, [{ expr: "5+Rational(2,10)+Rational(9,100)", expect: "Rational('5.29')" }], R`Phần nguyên là $5$, có $2$ phần mười và $9$ phần trăm nên số đó là $5{,}29$.`), 5.29),
      num(luyen(R`Chữ số $8$ trong số $40{,}086$ có giá trị bằng bao nhiêu?`, R`Giá trị bằng $0{,}08$.`, [{ expr: "Rational(8,100)", expect: "Rational('0.08')" }], R`Hàng phần mười là chữ số $0$, nên chữ số $8$ ở hàng phần trăm và có giá trị $\frac{8}{100}=0{,}08$.`), 0.08),
      pick(luyen(R`Bạn Tú nói: "Số $12{,}305$ gồm $12$ đơn vị, $3$ phần mười và $5$ phần trăm." Bạn Tú sai ở đâu?`, R`Chữ số $5$ ở hàng phần nghìn, còn hàng phần trăm là chữ số $0$.`, [{ expr: "12+Rational(3,10)+Rational(0,100)+Rational(5,1000)", expect: "Rational('12.305')" }], R`Sau dấu phẩy là $3$ phần mười, $0$ phần trăm và $5$ phần nghìn, nên $12{,}305=12+\frac{3}{10}+\frac{5}{1000}$.`),
        [R`Chữ số $5$ ở hàng phần nghìn, còn hàng phần trăm là chữ số $0$.`, R`Chữ số $3$ ở hàng chục.`, R`Số $12$ không phải là phần nguyên.`], 0),
    ]),
];

export const lop5HinhKhoi: GradeChapter = chuong("hinh-khoi-5", "Hình trụ và hình cầu", [
  bai("hinh-tru-5", "Nhận biết hình trụ",
    R`Hình trụ có hai mặt đáy là hai hình tròn bằng nhau và một mặt xung quanh cong. Khoảng cách giữa hai đáy là chiều cao. Lon nước và hộp sữa là những vật có dạng hình trụ. Cắt mặt xung quanh rồi trải ra, ta được một hình chữ nhật.`,
    [
      vd(R`Một lon nước hình trụ có đáy là hình tròn bán kính $3$ cm. Đường kính đáy là bao nhiêu? Hai đáy so với nhau thế nào?`,
        [
          buoc(R`Đường kính gấp đôi bán kính: $3\times 2=6$ cm.`, R`Đường kính là đoạn thẳng đi qua tâm, gồm hai bán kính nối nhau.`),
          buoc(R`Hai đáy của hình trụ là hai hình tròn bằng nhau, nên đáy kia cũng có đường kính $6$ cm.`, R`Đây là đặc điểm nhận biết của hình trụ.`),
        ],
        R`Đường kính đáy là $6$ cm, và hai đáy bằng nhau.`,
        [{ expr: "3*2", expect: "6" }]),
      vd(R`Mặt xung quanh của một hình trụ có đáy bán kính $5$ cm được trải ra thành hình chữ nhật. Chiều dài hình chữ nhật đó bằng bao nhiêu? Lấy $3{,}14$ cho số pi.`,
        [
          buoc(R`Chiều dài hình chữ nhật chính là chu vi hình tròn đáy.`, R`Khi cuộn hình chữ nhật lại, cạnh dài ôm vừa một vòng quanh đáy.`),
          buoc(R`Chu vi đáy là $5\times 2\times 3{,}14=31{,}4$ cm.`, R`Chu vi hình tròn bằng đường kính nhân $3{,}14$, mà đường kính là $5\times 2$.`),
        ],
        R`Chiều dài hình chữ nhật là $31{,}4$ cm.`,
        [{ expr: "5*2*Rational('3.14')", expect: "Rational('31.4')" }]),
    ],
    [
      num(luyen(R`Hộp sữa hình trụ có đường kính đáy $8$ cm. Bán kính đáy là bao nhiêu xăng-ti-mét?`, R`Bán kính đáy là $4$ cm.`, [{ expr: "Rational(8,2)", expect: "4" }], R`Bán kính bằng một nửa đường kính, nên $8:2=4$.`), 4),
      num(luyen(R`Đáy của một hình trụ là hình tròn bán kính $2$ cm. Chu vi đáy bằng bao nhiêu xăng-ti-mét? Lấy $3{,}14$ cho số pi.`, R`Chu vi đáy bằng $12{,}56$ cm.`, [{ expr: "2*2*Rational('3.14')", expect: "Rational('12.56')" }], R`Chu vi là $2\times 2\times 3{,}14=12{,}56$.`), 12.56),
      num(luyen(R`Hộp hình trụ cao $15$ cm có đáy là hình tròn đường kính $6$ cm. Xếp $3$ hộp thành một hàng, đáy chạm đáy. Hàng đó dài bao nhiêu xăng-ti-mét?`, R`Hàng dài $45$ cm.`, [{ expr: "3*15", expect: "45" }], R`Xếp đáy chạm đáy thì chiều dài hàng bằng $3$ lần chiều cao, tức $3\times 15=45$.`), 45),
      tf(luyen(R`Về hình trụ. Xét tính đúng sai của từng ý.`, R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`, [{ expr: "3*2", expect: "6" }], R`Hình trụ có hai đáy là hai hình tròn bằng nhau. Mặt xung quanh là mặt cong nên ý b sai. Bán kính $3$ cm thì đường kính là $6$ cm. Lon nước có dạng hình trụ chứ không phải hình cầu.`),
        [R`Hình trụ có hai mặt đáy là hai hình tròn bằng nhau.`, R`Mặt xung quanh của hình trụ là một mặt phẳng.`, R`Đáy có bán kính $3$ cm thì đường kính đáy là $6$ cm.`, R`Lon nước ngọt có dạng hình cầu.`], [true, false, true, false]),
    ],
    { figure: "cylinder" }),
  bai("hinh-cau-5", "Nhận biết hình cầu",
    R`Hình cầu giống quả bóng. Mọi điểm trên mặt cầu cách tâm một khoảng bằng nhau, khoảng đó là bán kính. Đường kính đi qua tâm và dài gấp đôi bán kính. Cắt hình cầu bằng một mặt phẳng thì mặt cắt là hình tròn.`,
    [
      vd(R`Một quả bóng hình cầu có đường kính $24$ cm. Bán kính của nó là bao nhiêu?`,
        [
          buoc(R`Đường kính gồm hai bán kính nối nhau qua tâm.`, R`Đường kính đi qua tâm nên chia thành hai phần bằng nhau.`),
          buoc(R`Bán kính bằng $24:2=12$ cm.`, R`Muốn tìm bán kính thì lấy đường kính chia $2$.`),
        ],
        R`Bán kính quả bóng là $12$ cm.`,
        [{ expr: "Rational(24,2)", expect: "12" }]),
      vd(R`Một quả cầu đặt vừa khít trong hộp hình lập phương có cạnh $10$ cm. Bán kính quả cầu là bao nhiêu?`,
        [
          buoc(R`Quả cầu vừa khít nên chạm các mặt của hộp, do đó đường kính bằng cạnh hộp, tức $10$ cm.`, R`Hai điểm đối nhau của quả cầu chạm hai mặt đối diện của hộp.`),
          buoc(R`Bán kính là $10:2=5$ cm.`, R`Bán kính bằng một nửa đường kính.`),
        ],
        R`Bán kính quả cầu là $5$ cm.`,
        [{ expr: "Rational(10,2)", expect: "5" }]),
    ],
    [
      num(luyen(R`Quả cầu có bán kính $7$ cm. Đường kính của nó là bao nhiêu xăng-ti-mét?`, R`Đường kính là $14$ cm.`, [{ expr: "7*2", expect: "14" }], R`Đường kính gấp đôi bán kính, nên $7\times 2=14$.`), 14),
      num(luyen(R`Quả cầu có đường kính $30$ cm. Bán kính của nó là bao nhiêu xăng-ti-mét?`, R`Bán kính là $15$ cm.`, [{ expr: "Rational(30,2)", expect: "15" }], R`Bán kính bằng một nửa đường kính, nên $30:2=15$.`), 15),
      num(luyen(R`Xếp $3$ quả cầu cùng bán kính $5$ cm thành một hàng, quả nọ chạm quả kia, trong một hộp vừa khít. Hộp dài ít nhất bao nhiêu xăng-ti-mét?`, R`Hộp dài ít nhất $30$ cm.`, [{ expr: "3*5*2", expect: "30" }], R`Mỗi quả cầu chiếm một đường kính là $5\times 2=10$ cm. Ba quả chiếm $3\times 10=30$ cm.`), 30),
      pick(luyen(R`Bạn An nói: "Quả bóng có bán kính $9$ cm nên đường kính là $9:2=4{,}5$ cm." Bạn An sai ở đâu?`, R`Đường kính phải gấp đôi bán kính, tức $18$ cm.`, [{ expr: "9*2", expect: "18" }, { expr: "Rational(9,2)", expect: "Rational('4.5')" }], R`Đường kính bằng hai lần bán kính nên là $9\times 2=18$ cm. Bạn An đã chia đôi, đó là cách đổi từ đường kính sang bán kính.`),
        [R`Đường kính phải gấp đôi bán kính, tức $18$ cm.`, R`Đường kính phải bằng bán kính cộng $2$, tức $11$ cm.`, R`Quả bóng không có đường kính.`], 0),
    ],
    { figure: "sphere" }),
]);
