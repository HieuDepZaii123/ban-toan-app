/** Bài bổ sung lớp 6: tập hợp, cách ghi số, các hình phẳng thường gặp và đối xứng tâm. */
import type { GradeChapter, GradeDrill, GradeLesson } from "./types.ts";
import { bai, buoc, chuong, luyen, vd } from "./types.ts";

const R = String.raw;

const num = (drill: GradeDrill, value: number): GradeDrill => ({ ...drill, ask: { kind: "number", value, tolerance: 0.001 } });
const pick = (drill: GradeDrill, options: string[], correct: number): GradeDrill => ({ ...drill, ask: { kind: "choice", options, correct } });
const tf = (drill: GradeDrill, statements: string[], truth: boolean[]): GradeDrill => ({ ...drill, ask: { kind: "truefalse", statements, truth } });

export const lop6TapHop: GradeChapter = chuong("tap-hop-6", "Tập hợp và cách ghi số", [
  bai("tap-hop-6", "Tập hợp và phần tử của tập hợp",
    R`Tập hợp là một nhóm các đối tượng xác định, mỗi đối tượng là một phần tử. Ta viết tập hợp bằng cách liệt kê các phần tử trong ngoặc nhọn, ngăn cách bằng dấu chấm phẩy, như $A=\{1;2;3\}$. Viết $2\in A$ đọc là $2$ thuộc $A$, viết $5\notin A$ đọc là $5$ không thuộc $A$.`,
    [
      vd(R`Viết tập hợp $A$ các số tự nhiên nhỏ hơn $5$ bằng cách liệt kê. Tập hợp $A$ có bao nhiêu phần tử?`,
        [
          buoc(R`Các số tự nhiên nhỏ hơn $5$ là $0$, $1$, $2$, $3$, $4$, nên $A=\{0;1;2;3;4\}$.`, R`Số tự nhiên bắt đầu từ $0$, nên $0$ cũng là một phần tử của $A$.`),
          buoc(R`Đếm các phần tử từ $0$ đến $4$ được $4-0+1=5$ phần tử.`, R`Từ $a$ đến $b$ có $b-a+1$ số tự nhiên liên tiếp.`),
        ],
        R`Tập hợp $A=\{0;1;2;3;4\}$ có $5$ phần tử.`,
        [{ expr: "4-0+1", expect: "5" }]),
      vd(R`Cho $B=\{2;4;6;8\}$. Điền kí hiệu $\in$ hoặc $\notin$ vào chỗ trống: $6\ldots B$ và $5\ldots B$.`,
        [
          buoc(R`Số $6$ có trong danh sách các phần tử của $B$, nên $6\in B$.`, R`Kí hiệu $\in$ dùng khi đối tượng là một phần tử của tập hợp.`),
          buoc(R`Số $5$ không có trong danh sách, nên $5\notin B$.`, R`Kí hiệu $\notin$ dùng khi đối tượng không là phần tử của tập hợp.`),
        ],
        R`Ta có $6\in B$ và $5\notin B$.`,
        [{ expr: "FiniteSet(2,4,6,8).contains(6)", expect: "True" }, { expr: "FiniteSet(2,4,6,8).contains(5)", expect: "False" }]),
    ],
    [
      num(luyen(R`Tập hợp các số tự nhiên lẻ nhỏ hơn $10$ có bao nhiêu phần tử?`, R`Có $5$ phần tử.`, [{ expr: "Rational(9-1,2)+1", expect: "5" }], R`Tập hợp đó là $\{1;3;5;7;9\}$, gồm $5$ số lẻ.`), 5),
      pick(luyen(R`Cho $D=\{1;3;5;7\}$. Khẳng định nào đúng?`, R`Khẳng định đúng là $5\in D$.`, [{ expr: "FiniteSet(1,3,5,7).contains(5)", expect: "True" }], R`Số $5$ có trong $D$ nên $5\in D$. Số $3$ có trong $D$ và số $4$ không có trong $D$.`), [R`$3\notin D$`, R`$5\in D$`, R`$4\in D$`], 1),
      num(luyen(R`Tập hợp $E=\{x\in\mathbb{N}\mid 2<x\le 9\}$ có bao nhiêu phần tử?`, R`Có $7$ phần tử.`, [{ expr: "Sum(1,(k,3,9)).doit()", expect: "7" }], R`Các phần tử là $3$, $4$, $5$, $6$, $7$, $8$, $9$. Số $2$ không thuộc $E$ vì $x$ phải lớn hơn $2$.`), 7),
      tf(luyen(R`Cho $A=\{0;2;4;6\}$. Xét tính đúng sai của từng ý.`, R`Ý a đúng, ý b đúng, ý c sai, ý d sai.`, [{ expr: "FiniteSet(0,2,4,6).contains(2)", expect: "True" }, { expr: "FiniteSet(0,2,4,6).contains(3)", expect: "False" }, { expr: "Rational(6-0,2)+1", expect: "4" }], R`Tập hợp $A$ có $4$ phần tử là $0$, $2$, $4$ và $6$ nên ý c sai. Số $0$ là một phần tử của $A$ nên $0\notin A$ là sai.`),
        [R`Ta có $2\in A$.`, R`Ta có $3\notin A$.`, R`Tập hợp $A$ có $3$ phần tử.`, R`Ta có $0\notin A$.`], [true, true, false, false]),
    ]),
  bai("ghi-so-6", "Cách ghi số tự nhiên và số La Mã",
    R`Trong hệ thập phân, giá trị của chữ số phụ thuộc vào hàng, chẳng hạn $\overline{abc}=a\cdot 100+b\cdot 10+c$. Số La Mã dùng các kí hiệu I là $1$, V là $5$, X là $10$. Kí hiệu nhỏ đứng sau kí hiệu lớn thì cộng, đứng trước thì trừ, nên VI bằng $6$ và IV bằng $4$.`,
    [
      vd(R`Viết số $5\,207$ thành tổng giá trị các hàng.`,
        [
          buoc(R`Số $5\,207$ có $5$ nghìn, $2$ trăm, $0$ chục và $7$ đơn vị.`, R`Đọc từng chữ số theo hàng của nó, kể cả hàng chục có chữ số $0$.`),
          buoc(R`Do đó $5\,207=5\cdot 1\,000+2\cdot 100+0\cdot 10+7$.`, R`Mỗi chữ số nhân với giá trị hàng của nó, rồi cộng lại.`),
        ],
        R`Ta có $5\,207=5\cdot 1\,000+2\cdot 100+0\cdot 10+7$.`,
        [{ expr: "5*1000+2*100+0*10+7", expect: "5207" }]),
      vd(R`Đọc số La Mã XXIV và viết số $19$ bằng số La Mã.`,
        [
          buoc(R`XXIV gồm XX là $20$ và IV là $5-1=4$, nên XXIV bằng $20+4=24$.`, R`Kí hiệu I đứng trước V thì trừ, các kí hiệu X giống nhau thì cộng.`),
          buoc(R`Ta có $19=10+9$, mà $9=10-1$ viết là IX, nên $19$ viết là XIX.`, R`X đứng trước IX thì cộng, I đứng trước X thì trừ.`),
        ],
        R`XXIV bằng $24$ và số $19$ viết là XIX.`,
        [{ expr: "10+10+(5-1)", expect: "24" }, { expr: "10+(10-1)", expect: "19" }]),
    ],
    [
      pick(luyen(R`Số $14$ viết bằng số La Mã như thế nào?`, R`Số $14$ viết là XIV.`, [{ expr: "10+(5-1)", expect: "14" }], R`Ta có $14=10+4$, mà $4$ viết là IV, nên $14$ viết là XIV.`), ["XIV.", "XVI.", "IVX."], 0),
      num(luyen(R`Số La Mã XXVII có giá trị bằng bao nhiêu?`, R`Giá trị bằng $27$.`, [{ expr: "10+10+5+1+1", expect: "27" }], R`Hai kí hiệu X là $20$, kí hiệu V là $5$, hai kí hiệu I là $2$, và $20+5+2=27$.`), 27),
      num(luyen(R`Từ ba chữ số $0$, $4$, $7$, mỗi chữ số dùng một lần, lập số có ba chữ số lớn nhất. Đó là số nào?`, R`Đó là số $740$.`, [{ expr: "7*100+4*10+0", expect: "740" }], R`Chữ số lớn nhất đặt ở hàng trăm, rồi đến chữ số lớn nhì ở hàng chục, nên số lớn nhất là $740$.`), 740),
      tf(luyen(R`Về số La Mã. Xét tính đúng sai của từng ý.`, R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`, [{ expr: "5-1", expect: "4" }, { expr: "10+(10-1)", expect: "19" }, { expr: "10+10+10", expect: "30" }], R`IV bằng $5-1=4$ chứ không bằng $6$. XIX bằng $10+9=19$ và XXX bằng $30$. Số $4$ viết là IV, không viết IIII.`),
        [R`IV bằng $6$.`, R`XIX bằng $19$.`, R`Số $30$ viết là XXX.`, R`Theo quy tắc trong sách giáo khoa, cách viết đúng của số $4$ là IIII.`], [false, true, true, false]),
    ]),
]);

export const lop6HinhPhang: GradeChapter = chuong("hinh-phang-6", "Các hình phẳng thường gặp", [
  bai("hinh-deu-ba-6", "Tam giác đều, hình vuông và lục giác đều",
    R`Tam giác đều có ba cạnh bằng nhau và ba góc bằng nhau. Hình vuông có bốn cạnh bằng nhau, bốn góc vuông, hai đường chéo bằng nhau và cắt nhau tại trung điểm của mỗi đường. Lục giác đều có sáu cạnh bằng nhau, sáu góc bằng nhau; ba đường chéo chính cắt nhau tại tâm và chia nó thành sáu tam giác đều.`,
    [
      vd(R`Hình vuông $ABCD$ có hai đường chéo cắt nhau tại $O$ và $AC=12$ cm. Tính $BD$, $OA$ và $OB$.`,
        [
          buoc(R`Hai đường chéo của hình vuông bằng nhau, nên $BD=AC=12$ cm.`, R`Đây là tính chất của hình vuông về hai đường chéo.`),
          buoc(R`Hai đường chéo cắt nhau tại trung điểm, nên $OA=OB=12:2=6$ cm.`, R`Giao điểm là trung điểm của mỗi đường chéo, nên mỗi nửa dài bằng nhau.`),
        ],
        R`Ta có $BD=12$ cm và $OA=OB=6$ cm.`,
        [{ expr: "Rational(12,2)", expect: "6" }]),
      vd(R`Lục giác đều $ABCDEF$ có tâm $O$ và cạnh $5$ cm. Tính độ dài đường chéo chính $AD$.`,
        [
          buoc(R`Tam giác $OAB$ là tam giác đều nên $OA=AB=5$ cm.`, R`Ba đường chéo chính chia lục giác đều thành sáu tam giác đều.`),
          buoc(R`Đường chéo $AD$ đi qua $O$ nên $AD=OA+OD=5+5=10$ cm.`, R`Điểm $O$ nằm giữa $A$ và $D$, và $OD$ cũng bằng cạnh lục giác.`),
        ],
        R`Đường chéo chính $AD$ dài $10$ cm.`,
        [{ expr: "5+5", expect: "10" }, { expr: "2*5", expect: "10" }]),
    ],
    [
      num(luyen(R`Hình vuông có hai đường chéo cắt nhau tại $O$ và đường chéo $AC$ dài $14$ cm. Độ dài $OB$ bằng bao nhiêu xăng-ti-mét?`, R`Độ dài $OB$ bằng $7$ cm.`, [{ expr: "Rational(14,2)", expect: "7" }], R`Hai đường chéo bằng nhau nên $BD=14$ cm, và $O$ là trung điểm nên $OB=14:2=7$.`), 7),
      num(luyen(R`Lục giác đều có tâm $O$ và cạnh $5$ cm. Nối $O$ với hai đỉnh liền kề $A$, $B$. Chu vi tam giác $OAB$ bằng bao nhiêu xăng-ti-mét?`, R`Chu vi bằng $15$ cm.`, [{ expr: "3*5", expect: "15" }], R`Tam giác $OAB$ là tam giác đều cạnh $5$ cm nên chu vi là $3\cdot 5=15$.`), 15),
      num(luyen(R`Lục giác đều có cạnh $4$ cm. Tổng độ dài ba đường chéo chính bằng bao nhiêu xăng-ti-mét?`, R`Tổng bằng $24$ cm.`, [{ expr: "3*(2*4)", expect: "24" }], R`Mỗi đường chéo chính dài $2\cdot 4=8$ cm, nên ba đường chéo dài $3\cdot 8=24$ cm.`), 24),
      tf(luyen(R`Về các hình đều. Xét tính đúng sai của từng ý.`, R`Ý a đúng, ý b đúng, ý c sai, ý d sai.`, [{ expr: "6*3", expect: "18" }, { expr: "2*3", expect: "6" }], R`Lục giác đều cạnh $3$ cm có chu vi $6\cdot 3=18$ cm chứ không phải $9$ cm. Ba đường chéo chính chia lục giác thành $6$ tam giác đều, không phải $3$.`),
        [R`Lục giác đều có sáu cạnh bằng nhau.`, R`Hình vuông có hai đường chéo bằng nhau.`, R`Lục giác đều cạnh $3$ cm có chu vi $9$ cm.`, R`Ba đường chéo chính chia lục giác đều thành $3$ tam giác đều.`], [true, true, false, false]),
    ]),
  bai("hinh-thang-can-6", "Hình thang cân",
    R`Hình thang cân có hai cạnh đáy song song, hai cạnh bên bằng nhau và hai đường chéo bằng nhau. Chu vi là tổng bốn cạnh. Diện tích bằng nửa tích của tổng hai đáy với chiều cao. Chiều cao là đoạn vuông góc với hai đáy.`,
    [
      vd(R`Hình thang cân $ABCD$ có đáy $AB=6$ cm, đáy $CD=12$ cm và cạnh bên $5$ cm. Tính chu vi.`,
        [
          buoc(R`Hai cạnh bên bằng nhau nên $AD=BC=5$ cm.`, R`Hình thang cân có hai cạnh bên bằng nhau.`),
          buoc(R`Chu vi là $6+12+5+5=28$ cm.`, R`Chu vi bằng tổng độ dài bốn cạnh.`),
        ],
        R`Chu vi hình thang cân là $28$ cm.`,
        [{ expr: "6+12+5+5", expect: "28" }]),
      vd(R`Cũng hình thang cân đó có chiều cao $4$ cm. Tính diện tích.`,
        [
          buoc(R`Tổng hai đáy là $6+12=18$ cm.`, R`Công thức diện tích dùng tổng hai đáy, không dùng cạnh bên.`),
          buoc(R`Diện tích là $18\cdot 4:2=36$ xăng-ti-mét vuông.`, R`Diện tích bằng tổng hai đáy nhân chiều cao rồi chia $2$.`),
        ],
        R`Diện tích hình thang cân là $36$ xăng-ti-mét vuông.`,
        [{ expr: "Rational((6+12)*4,2)", expect: "36" }]),
    ],
    [
      num(luyen(R`Hình thang cân có hai đáy $8$ cm và $14$ cm, cạnh bên $5$ cm. Chu vi bằng bao nhiêu xăng-ti-mét?`, R`Chu vi bằng $32$ cm.`, [{ expr: "8+14+5+5", expect: "32" }], R`Hai cạnh bên đều dài $5$ cm nên chu vi là $8+14+5+5=32$.`), 32),
      num(luyen(R`Hình thang cân có hai đáy $10$ cm và $6$ cm, chiều cao $5$ cm. Diện tích bằng bao nhiêu xăng-ti-mét vuông?`, R`Diện tích bằng $40$ xăng-ti-mét vuông.`, [{ expr: "Rational((10+6)*5,2)", expect: "40" }], R`Tổng hai đáy là $16$, nhân chiều cao $5$ được $80$, chia $2$ được $40$.`), 40),
      num(luyen(R`Hình thang cân có chu vi $40$ cm và hai đáy dài $12$ cm và $18$ cm. Mỗi cạnh bên dài bao nhiêu xăng-ti-mét?`, R`Mỗi cạnh bên dài $5$ cm.`, [{ expr: "Rational(40-12-18,2)", expect: "5" }], R`Hai đáy dài $12+18=30$ cm. Hai cạnh bên bằng nhau và dài $40-30=10$ cm, nên mỗi cạnh dài $5$ cm.`), 5),
      pick(luyen(R`Bạn Lan tính diện tích hình thang cân có hai đáy $4$ cm, $10$ cm và chiều cao $3$ cm là $(4+10)\cdot 3=42$ xăng-ti-mét vuông. Bạn Lan sai ở đâu?`, R`Bạn Lan quên chia $2$, diện tích đúng là $21$ xăng-ti-mét vuông.`, [{ expr: "(4+10)*3", expect: "42" }, { expr: "Rational((4+10)*3,2)", expect: "21" }], R`Công thức là nửa tích của tổng hai đáy với chiều cao, nên phải chia $42$ cho $2$ được $21$.`),
        [R`Bạn Lan quên chia $2$, diện tích đúng là $21$ xăng-ti-mét vuông.`, R`Bạn Lan phải cộng thêm hai cạnh bên.`, R`Bạn Lan phải lấy $4\cdot 10\cdot 3=120$.`], 0),
    ],
    { figure: "trapezoid" }),
  bai("binh-hanh-thoi-6", "Tính chất của hình bình hành và hình thoi",
    R`Hình bình hành có các cạnh đối song song và bằng nhau, các góc đối bằng nhau, và hai đường chéo cắt nhau tại trung điểm của mỗi đường. Hình thoi là hình bình hành có bốn cạnh bằng nhau, và hai đường chéo của nó vuông góc với nhau. Diện tích hình thoi bằng nửa tích hai đường chéo.`,
    [
      vd(R`Hình bình hành $ABCD$ có hai đường chéo cắt nhau tại $O$, $AC=16$ cm và $BD=10$ cm. Tính $OA$ và $OB$.`,
        [
          buoc(R`Hai đường chéo của hình bình hành cắt nhau tại trung điểm của mỗi đường.`, R`Đây là tính chất của hình bình hành về hai đường chéo.`),
          buoc(R`Vậy $OA=16:2=8$ cm và $OB=10:2=5$ cm.`, R`Trung điểm chia mỗi đường chéo thành hai phần bằng nhau.`),
        ],
        R`Ta có $OA=8$ cm và $OB=5$ cm.`,
        [{ expr: "Rational(16,2)", expect: "8" }, { expr: "Rational(10,2)", expect: "5" }]),
      vd(R`Hình thoi $ABCD$ có $AB=13$ cm, đường chéo $AC=24$ cm và $BD=10$ cm. Tính chu vi và diện tích.`,
        [
          buoc(R`Bốn cạnh bằng nhau nên chu vi là $4\cdot 13=52$ cm.`, R`Hình thoi có bốn cạnh bằng nhau.`),
          buoc(R`Diện tích là $24\cdot 10:2=120$ xăng-ti-mét vuông.`, R`Diện tích hình thoi bằng nửa tích hai đường chéo.`),
        ],
        R`Chu vi hình thoi là $52$ cm và diện tích là $120$ xăng-ti-mét vuông.`,
        [{ expr: "4*13", expect: "52" }, { expr: "Rational(24*10,2)", expect: "120" }]),
    ],
    [
      num(luyen(R`Hình bình hành $ABCD$ có hai đường chéo cắt nhau tại $O$ và $AC=18$ cm. Độ dài $OA$ bằng bao nhiêu xăng-ti-mét?`, R`Độ dài $OA$ bằng $9$ cm.`, [{ expr: "Rational(18,2)", expect: "9" }], R`Điểm $O$ là trung điểm của $AC$ nên $OA=18:2=9$.`), 9),
      num(luyen(R`Hình bình hành $ABCD$ có $AB=7$ cm và $BC=4$ cm. Tổng $CD+DA$ bằng bao nhiêu xăng-ti-mét?`, R`Tổng bằng $11$ cm.`, [{ expr: "7+4", expect: "11" }], R`Các cạnh đối bằng nhau nên $CD=AB=7$ cm và $DA=BC=4$ cm, nên tổng là $7+4=11$.`), 11),
      num(luyen(R`Hình bình hành $ABCD$ có chu vi $40$ cm và $AB=12$ cm. Độ dài $BC$ bằng bao nhiêu xăng-ti-mét?`, R`Độ dài $BC$ bằng $8$ cm.`, [{ expr: "Rational(40,2)-12", expect: "8" }], R`Nửa chu vi là $AB+BC=20$ cm, nên $BC=20-12=8$.`), 8),
      tf(luyen(R`Về hình bình hành và hình thoi. Xét tính đúng sai của từng ý.`, R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`, [{ expr: "(6+4)*2", expect: "20" }], R`Hình thoi là hình bình hành có bốn cạnh bằng nhau. Hai đường chéo của hình bình hành chỉ vuông góc khi nó là hình thoi. Hình bình hành có hai cạnh liên tiếp $6$ cm và $4$ cm thì chu vi là $(6+4)\cdot 2=20$ cm.`),
        [R`Hình thoi là hình bình hành có bốn cạnh bằng nhau.`, R`Hai đường chéo của hình bình hành luôn vuông góc với nhau.`, R`Hai đường chéo của hình thoi cắt nhau tại trung điểm của mỗi đường.`, R`Hình bình hành có hai cạnh liên tiếp $6$ cm và $4$ cm thì chu vi là $10$ cm.`], [true, false, true, false]),
    ]),
]);

export const lop6DoiXungTam: GradeLesson = bai("doi-xung-tam-6", "Đối xứng tâm",
  R`Hai điểm $A$ và $A'$ đối xứng nhau qua điểm $O$ nếu $O$ là trung điểm của đoạn $AA'$. Hình có tâm đối xứng $O$ nếu mỗi điểm của hình có điểm đối xứng qua $O$ cũng thuộc hình. Hình bình hành, hình chữ nhật, hình thoi, hình vuông, lục giác đều và hình tròn có tâm đối xứng.`,
  [
    vd(R`Điểm $A$ cách tâm $O$ là $4$ cm. Điểm $A'$ đối xứng với $A$ qua $O$. Tính $OA'$ và $AA'$.`,
      [
        buoc(R`Điểm $O$ là trung điểm của $AA'$ nên $OA'=OA=4$ cm.`, R`Trung điểm cách đều hai đầu đoạn thẳng.`),
        buoc(R`Ba điểm $A$, $O$, $A'$ thẳng hàng với $O$ ở giữa, nên $AA'=4+4=8$ cm.`, R`Độ dài cả đoạn bằng tổng hai nửa.`),
      ],
      R`Ta có $OA'=4$ cm và $AA'=8$ cm.`,
      [{ expr: "4*2", expect: "8" }]),
    vd(R`Hình bình hành $ABCD$ có $AC=14$ cm, $O$ là giao điểm của hai đường chéo. Điểm nào đối xứng với $A$ qua $O$? Tính $OC$.`,
      [
        buoc(R`Giao điểm $O$ là trung điểm của $AC$, nên $C$ là điểm đối xứng với $A$ qua $O$.`, R`Hai đường chéo của hình bình hành cắt nhau tại trung điểm của mỗi đường.`),
        buoc(R`Do đó $OC=OA=14:2=7$ cm.`, R`Hai điểm đối xứng qua $O$ cách $O$ một khoảng bằng nhau.`),
      ],
      R`Điểm đối xứng với $A$ là $C$ và $OC=7$ cm.`,
      [{ expr: "Rational(14,2)", expect: "7" }]),
  ],
  [
    num(luyen(R`Điểm $M$ cách tâm $O$ là $6$ cm. Điểm $M'$ đối xứng với $M$ qua $O$. Độ dài $MM'$ bằng bao nhiêu xăng-ti-mét?`, R`Độ dài $MM'$ bằng $12$ cm.`, [{ expr: "6*2", expect: "12" }], R`Ta có $OM'=OM=6$ cm và $O$ nằm giữa $M$ và $M'$, nên $MM'=6+6=12$.`), 12),
    num(luyen(R`Điểm $B$ đối xứng với điểm $A$ qua $O$ và $AB=18$ cm. Độ dài $OA$ bằng bao nhiêu xăng-ti-mét?`, R`Độ dài $OA$ bằng $9$ cm.`, [{ expr: "Rational(18,2)", expect: "9" }], R`Điểm $O$ là trung điểm của $AB$ nên $OA=18:2=9$.`), 9),
    pick(luyen(R`Hình nào sau đây không có tâm đối xứng?`, R`Tam giác đều không có tâm đối xứng.`, [{ expr: "Mod(3,2)", expect: "1" }], R`Các đỉnh phải ghép thành từng cặp đối xứng qua tâm. Tam giác có $3$ đỉnh, là số lẻ, nên không ghép hết được.`), ["Hình chữ nhật.", "Hình thoi.", "Tam giác đều."], 2),
    tf(luyen(R`Về đối xứng tâm. Xét tính đúng sai của từng ý.`, R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`, [{ expr: "Mod(3,2)", expect: "1" }, { expr: "Mod(6,2)", expect: "0" }], R`Hình tròn có tâm đối xứng là tâm của nó. Tam giác đều có $3$ đỉnh nên không có tâm đối xứng. Lục giác đều có $6$ đỉnh ghép thành $3$ cặp qua tâm. Hình thang cân có trục đối xứng nhưng không có tâm đối xứng.`),
      [R`Hình tròn có tâm đối xứng là tâm của nó.`, R`Tam giác đều có tâm đối xứng.`, R`Lục giác đều có tâm đối xứng là giao điểm ba đường chéo chính.`, R`Hình thang cân có tâm đối xứng.`], [true, false, true, false]),
  ]);
