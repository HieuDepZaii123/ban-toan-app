/** Lớp 11 và 12, phần chi tiết thứ ba: vectơ (chuyển sang lớp 12 theo chương trình 2018), góc, khoảng cách và quan hệ trong không gian. */
import type { GradeChapter } from "./types.ts";
import { bai, buoc, chuong, luyen, vd } from "./types.ts";

const R = String.raw;

export const lop11GocVuongGoc: GradeChapter = chuong("goc-vuong-goc-11", "Góc và quan hệ vuông góc trong không gian", [
  bai("goc-hai-dt-cheo", "Góc giữa hai đường thẳng chéo nhau",
    R`Góc giữa hai đường thẳng chéo nhau là góc giữa hai đường thẳng cắt nhau, lần lượt song song với chúng. Với các vectơ chỉ phương $\vec u$ và $\vec v$ thì $\cos\varphi=\frac{|\vec u\cdot\vec v|}{|\vec u|\,|\vec v|}$ và $0^\circ\le\varphi\le90^\circ$.`,
    [
      vd(R`Hình lập phương $ABCD.A'B'C'D'$ có cạnh $1$. Tính góc giữa $AC$ và $A'D$.`,
        [
          buoc(R`Chọn $A$ làm gốc: $\overrightarrow{AC}=(1;\ 1;\ 0)$ và $\overrightarrow{A'D}=(0;\ 1;\ -1)$.`, R`Lấy tọa độ điểm cuối trừ điểm đầu.`),
          buoc(R`Tích vô hướng là $1$ và hai độ dài đều bằng $\sqrt2$ nên $\cos\varphi=\frac12$ và $\varphi=60^\circ$.`, R`Dùng công thức với trị tuyệt đối.`),
        ],
        R`Góc giữa $AC$ và $A'D$ bằng $60^\circ$.`,
        [{ expr: "acos(Abs(1*0+1*1+0*(-1))/(sqrt(2)*sqrt(2)))*180/pi", expect: "60" }]),
      vd(R`Hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB=3$, $AD=4$, $AA'=12$. Tính $\cos$ của góc giữa $BD'$ và $AC$.`,
        [
          buoc(R`Ta có $\overrightarrow{BD'}=(-3;\ 4;\ 12)$ có độ dài $13$, và $\overrightarrow{AC}=(3;\ 4;\ 0)$ có độ dài $5$.`, R`Đặt hệ trục tại $A$ rồi tính độ dài từng vectơ.`),
          buoc(R`Tích vô hướng là $-9+16+0=7$ nên $\cos\varphi=\frac{7}{13\cdot5}=\frac{7}{65}$.`, R`Lấy trị tuyệt đối của tích vô hướng.`),
        ],
        R`Giá trị $\cos\varphi=\frac{7}{65}$.`,
        [{ expr: "Abs(-3*3+4*4+12*0)/(13*5)", expect: "Rational(7,65)" }]),
    ],
    [
      luyen(R`Hình lập phương $ABCD.A'B'C'D'$ có cạnh $1$. Tính góc giữa $AB'$ và $CD'$ theo đơn vị độ.`, R`Góc bằng $90$ độ.`, [{ expr: "acos(Abs(1*(-1)+0*0+1*1)/(sqrt(2)*sqrt(2)))*180/pi", expect: "90" }], R`Ta có $\overrightarrow{AB'}=(1;\ 0;\ 1)$ và $\overrightarrow{CD'}=(-1;\ 0;\ 1)$ có tích vô hướng $-1+1=0$.`),
      { ...luyen(R`Trong tứ diện đều $ABCD$, góc giữa hai cạnh đối $AB$ và $CD$ bằng bao nhiêu?`, R`Bằng $90^\circ$.`, [{ expr: "Matrix([0,-2,-2]).dot(Matrix([0,-2,2]))", expect: "0" }], R`Với tọa độ tứ diện đều, $\overrightarrow{AB}\cdot\overrightarrow{CD}=0$ nên hai cạnh đối vuông góc.`), ask: { kind: "choice", options: ["$0^\\circ$", "$60^\\circ$", "$90^\\circ$"], correct: 2 } },
      luyen(R`Hình hộp đứng có đáy là hình vuông cạnh $1$ và $AA'=\sqrt2$. Tính góc giữa $BD'$ và $AA'$ theo đơn vị độ.`, R`Góc bằng $45$ độ.`, [{ expr: "acos(Abs(sqrt(2)*sqrt(2))/(2*sqrt(2)))*180/pi", expect: "45" }], R`Ta có $\overrightarrow{BD'}=(-1;\ 1;\ \sqrt2)$ dài $2$ và $\overrightarrow{AA'}=(0;\ 0;\ \sqrt2)$, nên $\cos\varphi=\frac{2}{2\sqrt2}=\frac{\sqrt2}{2}$.`),
    ],
    { topicId: "triangle" }),
  bai("goc-duong-mat-11", "Góc giữa đường thẳng và mặt phẳng: hình chiếu vuông góc",
    R`Góc giữa đường thẳng $d$ cắt mặt phẳng $(P)$ là góc giữa $d$ và hình chiếu vuông góc của $d$ lên $(P)$. Nếu $A\in d$ có khoảng cách $h$ đến $(P)$ và $d$ cắt $(P)$ tại $B$ thì $\sin\varphi=\frac{h}{AB}$. Với $SA\perp(ABC)$ thì góc giữa $SB$ và $(ABC)$ là góc $SBA$, có $\tan=\frac{SA}{AB}$.`,
    [
      vd(R`Hình chóp $S.ABC$ có $SA\perp(ABC)$, $SA=3$ và $AB=3$. Tính góc giữa $SB$ và $(ABC)$.`,
        [
          buoc(R`Hình chiếu của $SB$ lên $(ABC)$ là $AB$, nên góc cần tìm là góc $SBA$.`, R`Vì $SA$ vuông góc mặt phẳng nên $A$ là hình chiếu của $S$ lên mặt phẳng đó.`),
          buoc(R`Trong tam giác vuông $SAB$ có $\tan SBA=\frac{3}{3}=1$ nên góc bằng $45^\circ$.`, R`Tang của góc bằng cạnh đối chia cạnh kề trong tam giác vuông.`),
        ],
        R`Góc giữa $SB$ và $(ABC)$ bằng $45^\circ$.`,
        [{ expr: "atan(3/3)*180/pi", expect: "45" }]),
      vd(R`Điểm $A$ cách mặt phẳng $(P)$ một khoảng $3$, đường thẳng $AB$ cắt $(P)$ tại $B$ và $AB=6$. Tính góc giữa $AB$ và $(P)$.`,
        [
          buoc(R`Hạ $AH\perp(P)$ thì $AH=3$ và góc cần tìm là góc $ABH$.`, R`Điểm $H$ là hình chiếu của $A$ lên $(P)$ nên $AH$ vuông góc với mặt phẳng.`),
          buoc(R`Trong tam giác vuông $AHB$ có $\sin ABH=\frac{3}{6}=\frac12$ nên góc bằng $30^\circ$.`, R`Cạnh đối chia cạnh huyền.`),
        ],
        R`Góc giữa $AB$ và $(P)$ bằng $30^\circ$.`,
        [{ expr: "asin(Rational(3,6))*180/pi", expect: "30" }]),
    ],
    [
      luyen(R`Hình chóp $S.ABCD$ có đáy là hình vuông cạnh $1$, $SA\perp(ABCD)$ và $SA=\sqrt2$. Tính góc giữa $SC$ và $(ABCD)$ theo đơn vị độ.`, R`Góc bằng $45$ độ.`, [{ expr: "atan(sqrt(2)/sqrt(2))*180/pi", expect: "45" }], R`Hình chiếu của $SC$ là $AC=\sqrt2$ nên $\tan SCA=\frac{\sqrt2}{\sqrt2}=1$.`),
      luyen(R`Hình chóp $S.ABC$ có $SA\perp(ABC)$, $SA=2$ và $AB=2\sqrt3$. Tính góc giữa $SB$ và $(ABC)$ theo đơn vị độ.`, R`Góc bằng $30$ độ.`, [{ expr: "atan(2/(2*sqrt(3)))*180/pi", expect: "30" }], R`Ta có $\tan SBA=\frac{2}{2\sqrt3}=\frac{1}{\sqrt3}$ nên góc bằng $30^\circ$.`),
      luyen(R`Điểm $A$ cách mặt phẳng $(P)$ một khoảng $4$ và $AB=4\sqrt2$ với $B\in(P)$. Tính góc giữa $AB$ và $(P)$ theo đơn vị độ.`, R`Góc bằng $45$ độ.`, [{ expr: "asin(4/(4*sqrt(2)))*180/pi", expect: "45" }], R`Ta có $\sin\varphi=\frac{4}{4\sqrt2}=\frac{\sqrt2}{2}$ nên $\varphi=45^\circ$.`),
    ],
    { topicId: "triangle" }),
  bai("goc-nhi-dien-11", "Hai mặt phẳng vuông góc và góc nhị diện",
    R`Hai mặt phẳng vuông góc khi một mặt phẳng chứa một đường thẳng vuông góc với mặt phẳng kia. Góc giữa hai mặt phẳng cắt nhau là góc giữa hai đường thẳng nằm trong hai mặt, cùng vuông góc với giao tuyến tại một điểm. Với $SA\perp(ABCD)$, góc giữa $(SBC)$ và $(ABCD)$ có $\tan=\frac{SA}{AB}$ khi $BC\perp AB$.`,
    [
      vd(R`Hình chóp $S.ABCD$ có đáy là hình vuông cạnh $2$, $SA\perp(ABCD)$, $SA=2$. Tính góc giữa $(SBC)$ và $(ABCD)$.`,
        [
          buoc(R`Giao tuyến là $BC$, và $BC\perp AB$, $BC\perp SB$ (vì $BC\perp(SAB)$).`, R`Vì $BC$ vuông góc với $AB$ và $SA$ nên $BC$ vuông góc với mặt phẳng $(SAB)$.`),
          buoc(R`Góc giữa hai mặt phẳng là góc $SBA$ với $\tan SBA=\frac{SA}{AB}=\frac22=1$, tức $45^\circ$.`, R`Trong tam giác vuông $SAB$.`),
        ],
        R`Góc giữa hai mặt phẳng bằng $45^\circ$.`,
        [{ expr: "atan(2/2)*180/pi", expect: "45" }]),
      vd(R`Lăng trụ đứng $ABC.A'B'C'$ có đáy là tam giác đều cạnh $2$ và $AA'=\sqrt3$. Tính góc giữa $(A'BC)$ và $(ABC)$.`,
        [
          buoc(R`Gọi $M$ là trung điểm $BC$, thì $AM\perp BC$ và $A'M\perp BC$ nên góc cần tìm là góc $A'MA$.`, R`Giao tuyến là $BC$, và đường cao $AM=\sqrt3$.`),
          buoc(R`Ta có $\tan A'MA=\frac{AA'}{AM}=\frac{\sqrt3}{\sqrt3}=1$ nên góc bằng $45^\circ$.`, R`Trong tam giác vuông $A'AM$.`),
        ],
        R`Góc giữa hai mặt phẳng bằng $45^\circ$.`,
        [{ expr: "atan(sqrt(3)/sqrt(3))*180/pi", expect: "45" }]),
    ],
    [
      luyen(R`Hình chóp $S.ABCD$ có đáy là hình vuông cạnh $\sqrt3$, $SA\perp(ABCD)$ và $SA=1$. Tính góc giữa $(SBC)$ và $(ABCD)$ theo đơn vị độ.`, R`Góc bằng $30$ độ.`, [{ expr: "atan(1/sqrt(3))*180/pi", expect: "30" }], R`Ta có $\tan SBA=\frac{SA}{AB}=\frac{1}{\sqrt3}$ nên góc bằng $30^\circ$.`),
      { ...luyen(R`Cho $SA\perp(ABCD)$. Mặt phẳng $(SAB)$ có vuông góc với $(ABCD)$ không?`, R`Có, vì $(SAB)$ chứa $SA$ vuông góc với $(ABCD)$.`, [{ expr: "Matrix([0,0,1]).dot(Matrix([1,0,0]))", expect: "0" }], R`Hai mặt phẳng vuông góc khi một mặt chứa đường thẳng vuông góc với mặt kia.`), ask: { kind: "choice", options: ["Có, vì $(SAB)$ chứa $SA$ vuông góc với $(ABCD)$.", "Không, vì chưa biết góc.", "Chỉ vuông góc khi đáy là hình vuông."], correct: 0 } },
      luyen(R`Điểm $A$ cách mặt phẳng $(P)$ khoảng $2$ và cách giao tuyến của hai mặt phẳng khoảng $4$. Tính góc nhị diện theo đơn vị độ.`, R`Góc bằng $30$ độ.`, [{ expr: "asin(Rational(2,4))*180/pi", expect: "30" }], R`Ta có $\sin\varphi=\frac{2}{4}=\frac12$ nên $\varphi=30^\circ$.`),
    ],
    { topicId: "triangle" }),
]);

export const lop11KhoangCachKg: GradeChapter = chuong("khoang-cach-11", "Khoảng cách trong không gian", [
  bai("kc-diem-duong", "Khoảng cách từ một điểm đến một đường thẳng",
    R`Khoảng cách từ điểm $M$ đến đường thẳng $d$ là độ dài đoạn $MH$ với $H$ là chân đường vuông góc hạ từ $M$ xuống $d$. Trong tam giác vuông tại $A$ có đường cao $AH$ thì $AH=\frac{AB\cdot AC}{BC}$. Tổng quát $d(M;\ d)=\frac{2S}{AB}$, với $A$, $B$ là hai điểm của $d$ và $S$ là diện tích tam giác $MAB$.`,
    [
      vd(R`Hình chóp $S.ABC$ có $SA\perp(ABC)$, $SA=3$, $AB=4$ và $AB\perp SA$. Tính khoảng cách từ $A$ đến $SB$.`,
        [
          buoc(R`Tam giác $SAB$ vuông tại $A$ có $SB=\sqrt{9+16}=5$.`, R`Dùng định lí Pi-ta-go cho tam giác vuông $SAB$.`),
          buoc(R`Đường cao $AH=\frac{SA\cdot AB}{SB}=\frac{12}{5}$.`, R`Công thức đường cao trong tam giác vuông.`),
        ],
        R`Khoảng cách bằng $\frac{12}{5}$.`,
        [{ expr: "Rational(3*4,5)", expect: "Rational(12,5)" }]),
      vd(R`Hình lập phương cạnh $1$. Tính khoảng cách từ $A$ đến đường thẳng $BD'$.`,
        [
          buoc(R`Chọn $A$ làm gốc: $\overrightarrow{BA}=(-1;\ 0;\ 0)$ và $\overrightarrow{BD'}=(-1;\ 1;\ 1)$ có độ dài $\sqrt3$.`, R`Lập vectơ từ một điểm của đường thẳng đến $A$ và vectơ chỉ phương.`),
          buoc(R`Tích có hướng có độ dài $\sqrt2$ nên khoảng cách là $\frac{\sqrt2}{\sqrt3}=\frac{\sqrt6}{3}$.`, R`Khoảng cách bằng độ dài tích có hướng chia cho độ dài chỉ phương.`),
        ],
        R`Khoảng cách bằng $\frac{\sqrt6}{3}$.`,
        [{ expr: "Matrix([-1,0,0]).cross(Matrix([-1,1,1])).norm()/Matrix([-1,1,1]).norm()", expect: "sqrt(6)/3" }]),
    ],
    [
      luyen(R`Tam giác $SAB$ vuông tại $A$ có $SA=5$ và $AB=12$. Tính khoảng cách từ $A$ đến $SB$.`, R`Khoảng cách bằng $\frac{60}{13}$.`, [{ expr: "Rational(5*12,13)", expect: "Rational(60,13)" }], R`Ta có $SB=13$ nên $AH=\frac{5\cdot12}{13}=\frac{60}{13}$.`),
      luyen(R`Tính khoảng cách từ gốc $O$ đến đường thẳng qua $A(3;\ 0;\ 0)$ và $B(0;\ 4;\ 0)$.`, R`Khoảng cách bằng $\frac{12}{5}$.`, [{ expr: "Matrix([3,0,0]).cross(Matrix([0,4,0])).norm()/Matrix([-3,4,0]).norm()", expect: "Rational(12,5)" }], R`Tam giác $OAB$ vuông tại $O$ có $AB=5$ nên khoảng cách là $\frac{3\cdot4}{5}$.`),
      luyen(R`Tam giác $ABC$ đều cạnh $2$. Tính khoảng cách từ $A$ đến $BC$.`, R`Khoảng cách bằng $\sqrt3$.`, [{ expr: "sqrt(2**2-1**2)", expect: "sqrt(3)" }], R`Đường cao hạ từ $A$ cũng là trung tuyến nên có độ dài $\sqrt{4-1}=\sqrt3$.`),
    ],
    { topicId: "triangle" }),
  bai("kc-song-song-kg", "Khoảng cách giữa đường thẳng và mặt phẳng song song, giữa hai mặt phẳng song song",
    R`Khoảng cách giữa đường thẳng $d$ và mặt phẳng $(P)$ song song bằng khoảng cách từ một điểm bất kì của $d$ đến $(P)$. Khoảng cách giữa hai mặt phẳng song song bằng khoảng cách từ một điểm bất kì của mặt này đến mặt kia. Cả hai đều quy về khoảng cách từ điểm đến mặt phẳng.`,
    [
      vd(R`Hình chóp $S.ABCD$ có đáy là hình vuông cạnh $2$, $SA\perp(ABCD)$ và $SA=2$. Tính khoảng cách giữa $AB$ và $(SCD)$.`,
        [
          buoc(R`Vì $AB$ song song với $CD$ nên song song với $(SCD)$, và khoảng cách bằng $d(A;\ (SCD))$.`, R`Chọn điểm $A$ trên $AB$ cho dễ tính.`),
          buoc(R`Hạ $AH\perp SD$ thì $AH=\frac{SA\cdot AD}{SD}=\frac{2\cdot2}{2\sqrt2}=\sqrt2$.`, R`Vì $CD\perp(SAD)$ nên đường cao $AH$ của tam giác $SAD$ cũng vuông góc với $(SCD)$.`),
        ],
        R`Khoảng cách bằng $\sqrt2$.`,
        [{ expr: "2*2/sqrt(2**2+2**2)", expect: "sqrt(2)" }]),
      vd(R`Tính khoảng cách giữa hai mặt phẳng song song $2x+y+2z+1=0$ và $2x+y+2z-8=0$.`,
        [
          buoc(R`Hai mặt có cùng pháp tuyến $(2;\ 1;\ 2)$ có độ dài $3$.`, R`Điều kiện để dùng công thức khoảng cách giữa hai mặt song song.`),
          buoc(R`Khoảng cách là $\frac{|-8-1|}{3}=3$.`, R`Lấy hiệu hai hằng số chia cho độ dài pháp tuyến.`),
        ],
        R`Khoảng cách bằng $3$.`,
        [{ expr: "Abs(-8-1)/sqrt(2**2+1+2**2)", expect: "3" }]),
    ],
    [
      luyen(R`Hình chóp $S.ABCD$ có đáy là hình vuông cạnh $3$, $SA\perp(ABCD)$ và $SA=4$. Tính khoảng cách giữa $AB$ và $(SCD)$.`, R`Khoảng cách bằng $\frac{12}{5}$.`, [{ expr: "4*3/sqrt(4**2+3**2)", expect: "Rational(12,5)" }], R`Khoảng cách bằng $AH=\frac{SA\cdot AD}{SD}=\frac{4\cdot3}{5}=\frac{12}{5}$.`),
      luyen(R`Tính khoảng cách giữa hai mặt phẳng song song $x+y+z-6=0$ và $x+y+z+3=0$.`, R`Khoảng cách bằng $3\sqrt3$.`, [{ expr: "Abs(3-(-6))/sqrt(3)", expect: "3*sqrt(3)" }], R`Hai mặt có cùng pháp tuyến độ dài $\sqrt3$ nên khoảng cách là $\frac{|3-(-6)|}{\sqrt3}=3\sqrt3$.`),
      luyen(R`Lăng trụ đứng $ABC.A'B'C'$ có đáy là tam giác đều cạnh $4$. Tính khoảng cách giữa $AA'$ và mặt phẳng $(BCC'B')$.`, R`Khoảng cách bằng $2\sqrt3$.`, [{ expr: "sqrt(4**2-2**2)", expect: "2*sqrt(3)" }], R`Khoảng cách bằng đường cao hạ từ $A$ xuống $BC$ của tam giác đều cạnh $4$, tức $\sqrt{16-4}=2\sqrt3$.`),
    ],
    { topicId: "triangle" }),
  bai("kc-cheo-nhau", "Khoảng cách giữa hai đường thẳng chéo nhau",
    R`Khoảng cách giữa hai đường thẳng chéo nhau $a$ và $b$ là độ dài đoạn vuông góc chung. Cách làm thường dùng: dựng mặt phẳng chứa $b$ và song song với $a$, rồi khoảng cách cần tìm bằng khoảng cách từ một điểm của $a$ đến mặt phẳng đó. Nếu $a$ vuông góc với một mặt phẳng chứa $b$ thì chiếu $a$ thành một điểm và đưa về khoảng cách từ điểm đến đường thẳng.`,
    [
      vd(R`Hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB=6$, $AD=8$. Tính khoảng cách giữa $AA'$ và $BD$.`,
        [
          buoc(R`Vì $AA'\perp(ABCD)$ nên đoạn vuông góc chung nằm trong $(ABCD)$ và là khoảng cách từ $A$ đến $BD$.`, R`Chiếu $AA'$ lên $(ABCD)$ thành điểm $A$.`),
          buoc(R`Tam giác $ABD$ vuông tại $A$ có $BD=10$ nên $d=\frac{6\cdot8}{10}=\frac{24}{5}$.`, R`Đường cao trong tam giác vuông.`),
        ],
        R`Khoảng cách bằng $\frac{24}{5}$.`,
        [{ expr: "Rational(6*8,10)", expect: "Rational(24,5)" }]),
      vd(R`Hình lập phương cạnh $1$. Tính khoảng cách giữa $AA'$ và $BD$.`,
        [
          buoc(R`Cũng chiếu $AA'$ lên $(ABCD)$ thành điểm $A$, nên $d=d(A;\ BD)$.`, R`Vì $AA'$ vuông góc mặt phẳng đáy nên hình chiếu của nó là một điểm.`),
          buoc(R`Tam giác $ABD$ vuông cân tại $A$ cạnh $1$ nên $d=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}$.`, R`Đường cao ứng với cạnh huyền bằng một nửa cạnh huyền.`),
        ],
        R`Khoảng cách bằng $\frac{\sqrt2}{2}$.`,
        [{ expr: "1/sqrt(2)", expect: "sqrt(2)/2" }]),
    ],
    [
      luyen(R`Hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB=5$, $AD=12$. Tính khoảng cách giữa $CC'$ và $BD$.`, R`Khoảng cách bằng $\frac{60}{13}$.`, [{ expr: "Rational(5*12,13)", expect: "Rational(60,13)" }], R`Khoảng cách bằng $d(C;\ BD)$ với $BD=13$ nên $d=\frac{5\cdot12}{13}=\frac{60}{13}$.`),
      luyen(R`Hình lập phương cạnh $2$. Tính khoảng cách giữa $AA'$ và $BD$.`, R`Khoảng cách bằng $\sqrt2$.`, [{ expr: "2/sqrt(2)", expect: "sqrt(2)" }], R`Khoảng cách bằng $d(A;\ BD)=\frac{2}{\sqrt2}=\sqrt2$.`),
      luyen(R`Tứ diện $OABC$ có $OA$, $OB$, $OC$ đôi một vuông góc, $OB=9$ và $OC=12$. Tính khoảng cách giữa $OA$ và $BC$.`, R`Khoảng cách bằng $\frac{36}{5}$.`, [{ expr: "Rational(9*12,15)", expect: "Rational(36,5)" }], R`Vì $OA\perp(OBC)$ nên khoảng cách bằng $d(O;\ BC)=\frac{9\cdot12}{15}=\frac{36}{5}$ với $BC=15$.`),
    ],
    { topicId: "triangle" }),
]);

export const lop11TyLeKg: GradeChapter = chuong("ty-le-kg-11", "Định lí Ta-lét và thiết diện song song", [
  bai("thales-kg", "Định lí Ta-lét trong không gian",
    R`Ba mặt phẳng song song chắn trên hai đường thẳng bất kì những đoạn thẳng tương ứng tỉ lệ. Trong tam giác $SAB$, nếu $M\in SA$, $N\in SB$ và $MN\parallel AB$ thì $\frac{SM}{SA}=\frac{SN}{SB}=\frac{MN}{AB}$.`,
    [
      vd(R`Ba mặt phẳng song song cắt đường thẳng $d$ tại $A$, $B$, $C$ và cắt $d'$ tại $A'$, $B'$, $C'$. Biết $AB=2$, $BC=3$ và $A'B'=4$. Tính $B'C'$.`,
        [
          buoc(R`Theo định lí Ta-lét, $\frac{AB}{BC}=\frac{A'B'}{B'C'}$.`, R`Các đoạn tương ứng trên hai đường thẳng tỉ lệ.`),
          buoc(R`Do đó $B'C'=\frac{A'B'\cdot BC}{AB}=\frac{4\cdot3}{2}=6$.`, R`Rút $B'C'$ từ tỉ lệ thức.`),
        ],
        R`Độ dài $B'C'$ bằng $6$.`,
        [{ expr: "4*3/2", expect: "6" }]),
      vd(R`Trong tam giác $SAB$ có $M\in SA$, $N\in SB$, $MN\parallel AB$, $\frac{SM}{SA}=\frac13$ và $AB=9$. Tính $MN$.`,
        [
          buoc(R`Do $MN\parallel AB$ nên $\frac{MN}{AB}=\frac{SM}{SA}=\frac13$.`, R`Hai tam giác $SMN$ và $SAB$ đồng dạng.`),
          buoc(R`Vậy $MN=\frac13\cdot9=3$.`, R`Nhân tỉ số $\frac13$ với độ dài $AB=9$ của cạnh đáy.`),
        ],
        R`Độ dài $MN$ bằng $3$.`,
        [{ expr: "9*Rational(1,3)", expect: "3" }]),
    ],
    [
      luyen(R`Ba mặt phẳng song song cắt đường thẳng $d$ tại $A$, $B$, $C$ với $AB=3$, $BC=5$ và cắt $d'$ tại $A'$, $B'$, $C'$ với $A'C'=24$. Tính $A'B'$.`, R`Độ dài $A'B'$ bằng $9$.`, [{ expr: "24*Rational(3,8)", expect: "9" }], R`Ta có $\frac{A'B'}{A'C'}=\frac{AB}{AC}=\frac38$ nên $A'B'=24\cdot\frac38=9$.`),
      luyen(R`Trong tam giác $SAB$, $MN\parallel AB$ với $M\in SA$, $N\in SB$, $\frac{SM}{SA}=\frac25$ và $AB=10$. Tính $MN$.`, R`Độ dài $MN$ bằng $4$.`, [{ expr: "10*Rational(2,5)", expect: "4" }], R`Ta có $MN=\frac25\cdot10=4$.`),
      luyen(R`Trong tam giác $SAB$, $MN\parallel AB$ với $SM=4$, $MA=2$ và $MN=8$. Tính $AB$.`, R`Độ dài $AB$ bằng $12$.`, [{ expr: "8*6/4", expect: "12" }], R`Ta có $SA=6$ nên $AB=MN\cdot\frac{SA}{SM}=8\cdot\frac64=12$.`),
    ],
    { topicId: "triangle" }),
  bai("thiet-dien-ss", "Thiết diện song song với đáy và tỉ số diện tích, thể tích",
    R`Mặt phẳng song song với mặt đáy của hình chóp cắt các cạnh bên theo cùng tỉ số $k=\frac{SM}{SA}$ và cho thiết diện đồng dạng với đáy với tỉ số $k$. Khi đó diện tích thiết diện bằng $k^2$ lần diện tích đáy, và thể tích khối chóp nhỏ bằng $k^3$ lần thể tích khối chóp lớn.`,
    [
      vd(R`Hình chóp $S.ABCD$ có đáy là hình vuông cạnh $6$. Một mặt phẳng song song với đáy cắt $SA$ tại $M$ với $\frac{SM}{SA}=\frac13$. Tính diện tích thiết diện.`,
        [
          buoc(R`Thiết diện là hình vuông có cạnh $6\cdot\frac13=2$.`, R`Thiết diện đồng dạng với đáy theo tỉ số $\frac13$.`),
          buoc(R`Diện tích là $2^2=4$.`, R`Bình phương cạnh hình vuông.`),
        ],
        R`Diện tích thiết diện bằng $4$.`,
        [{ expr: "(6*Rational(1,3))**2", expect: "4" }]),
      vd(R`Một mặt phẳng song song với đáy cắt hình chóp cho thiết diện có diện tích $16$, còn đáy có diện tích $36$. Tìm tỉ số $k$.`,
        [
          buoc(R`Tỉ số diện tích là $k^2=\frac{16}{36}=\frac49$.`, R`Diện tích tỉ lệ với bình phương tỉ số đồng dạng.`),
          buoc(R`Do đó $k=\frac23$.`, R`Lấy căn bậc hai dương của $\frac49$ vì tỉ số đồng dạng không âm.`),
        ],
        R`Tỉ số bằng $\frac23$.`,
        [{ expr: "sqrt(Rational(16,36))", expect: "Rational(2,3)" }]),
    ],
    [
      luyen(R`Đáy hình chóp có diện tích $20$ và tỉ số đồng dạng của thiết diện song song đáy là $\frac12$. Tính diện tích thiết diện.`, R`Diện tích bằng $5$.`, [{ expr: "20*Rational(1,2)**2", expect: "5" }], R`Diện tích bằng $k^2\cdot20=\frac14\cdot20=5$.`),
      luyen(R`Đáy hình chóp $S.ABC$ có diện tích $27$ và thiết diện song song đáy có diện tích $12$. Tìm tỉ số $\frac{SM}{SA}$.`, R`Tỉ số bằng $\frac23$.`, [{ expr: "sqrt(Rational(12,27))", expect: "Rational(2,3)" }], R`Ta có $k^2=\frac{12}{27}=\frac49$ nên $k=\frac23$.`),
      luyen(R`Khối chóp có thể tích $54$. Mặt phẳng song song đáy cắt cạnh bên theo tỉ số $\frac13$ tính từ đỉnh. Tính thể tích khối chóp nhỏ.`, R`Thể tích bằng $2$.`, [{ expr: "54*Rational(1,3)**3", expect: "2" }], R`Thể tích nhỏ bằng $k^3\cdot54=\frac{54}{27}=2$.`),
    ],
    { topicId: "triangle" }),
]);
