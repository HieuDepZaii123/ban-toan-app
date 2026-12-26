/** Bài bổ sung lớp 4: dấu hiệu chia hết, biểu thức chứa chữ, kiểm đếm số lần lặp lại. */
import type { GradeChapter, GradeDrill, GradeLesson } from "./types.ts";
import { bai, buoc, chuong, luyen, vd } from "./types.ts";

const R = String.raw;

const num = (drill: GradeDrill, value: number): GradeDrill => ({ ...drill, ask: { kind: "number", value, tolerance: 0.001 } });
const pick = (drill: GradeDrill, options: string[], correct: number): GradeDrill => ({ ...drill, ask: { kind: "choice", options, correct } });
const tf = (drill: GradeDrill, statements: string[], truth: boolean[]): GradeDrill => ({ ...drill, ask: { kind: "truefalse", statements, truth } });

export const lop4ChiaHet: GradeChapter = chuong("chia-het-4", "Dấu hiệu chia hết", [
  bai("chia-het-2-5", "Dấu hiệu chia hết cho 2 và 5",
    R`Số có chữ số tận cùng là $0$, $2$, $4$, $6$, $8$ thì chia hết cho $2$. Số có chữ số tận cùng là $0$ hoặc $5$ thì chia hết cho $5$. Số có chữ số tận cùng là $0$ thì chia hết cho cả $2$ và $5$.`,
    [
      vd(R`Trong các số $3\,560$, $4\,175$ và $2\,918$, số nào chia hết cho $2$, số nào chia hết cho $5$?`,
        [
          buoc(R`Nhìn chữ số tận cùng: $3\,560$ tận cùng là $0$, $4\,175$ tận cùng là $5$, $2\,918$ tận cùng là $8$.`, R`Chỉ cần xét chữ số tận cùng để biết chia hết cho $2$ hay cho $5$.`),
          buoc(R`Số $3\,560$ chia hết cho cả $2$ và $5$, số $4\,175$ chỉ chia hết cho $5$, số $2\,918$ chỉ chia hết cho $2$.`, R`Tận cùng $0$ hợp cả hai dấu hiệu, tận cùng $5$ là số lẻ, tận cùng $8$ không phải $0$ hay $5$.`),
        ],
        R`Số $3\,560$ và $2\,918$ chia hết cho $2$. Số $3\,560$ và $4\,175$ chia hết cho $5$.`,
        [{ expr: "Mod(3560,10)", expect: "0" }, { expr: "Mod(4175,2)", expect: "1" }, { expr: "Mod(2918,5)", expect: "3" }]),
      vd(R`Viết chữ số thích hợp vào ô trống để số $47\square$ chia hết cho cả $2$ và $5$.`,
        [
          buoc(R`Chia hết cho $2$ thì tận cùng là $0$, $2$, $4$, $6$ hoặc $8$. Chia hết cho $5$ thì tận cùng là $0$ hoặc $5$.`, R`Số phải thỏa cả hai dấu hiệu cùng lúc.`),
          buoc(R`Chữ số nằm trong cả hai nhóm chỉ có $0$, nên ô trống là $0$ và số đó là $470$.`, R`Kiểm tra: $470:10=47$ nên $470$ chia hết cho $2$ và $5$.`),
        ],
        R`Ô trống là chữ số $0$, ta được số $470$.`,
        [{ expr: "Mod(470,10)", expect: "0" }]),
    ],
    [
      num(luyen(R`Trong các số $345$, $128$ và $706$, số nào chia hết cho $5$?`, R`Số $345$ chia hết cho $5$.`, [{ expr: "Mod(345,5)", expect: "0" }, { expr: "Mod(128,5)", expect: "3" }], R`Chỉ số $345$ có chữ số tận cùng là $5$, còn $128$ và $706$ tận cùng là $8$ và $6$.`), 345),
      pick(luyen(R`Số $1\,360$ có chia hết cho cả $2$ và $5$ không?`, R`Có, vì chữ số tận cùng là $0$.`, [{ expr: "Mod(1360,10)", expect: "0" }], R`Chữ số tận cùng là $0$ nên số đó chia hết cho $2$ và chia hết cho $5$.`), ["Có.", "Không."], 0),
      num(luyen(R`Số lớn nhất có ba chữ số chia hết cho $5$ là số nào?`, R`Đó là số $995$.`, [{ expr: "Mod(995,5)", expect: "0" }, { expr: "Mod(996,5)", expect: "1" }], R`Số $999$ tận cùng là $9$ nên không chia hết cho $5$. Lùi về số nhỏ hơn có tận cùng là $5$ thì được $995$.`), 995),
      tf(luyen(R`Về dấu hiệu chia hết cho $2$ và $5$. Xét tính đúng sai của từng ý.`, R`Ý a đúng, ý b sai, ý c sai, ý d đúng.`, [{ expr: "Mod(124,2)", expect: "0" }, { expr: "Mod(25,2)", expect: "1" }, { expr: "Mod(25,5)", expect: "0" }, { expr: "Mod(1230,10)", expect: "0" }], R`Số $124$ tận cùng là $4$ nên chia hết cho $2$. Số $25$ tận cùng là $5$ là số lẻ và vẫn chia hết cho $5$. Số $1\,230$ tận cùng là $0$ nên chia hết cho cả $2$ và $5$.`),
        [R`Số có chữ số tận cùng là $4$ thì chia hết cho $2$.`, R`Số có chữ số tận cùng là $5$ thì chia hết cho $2$.`, R`Số chia hết cho $5$ thì chữ số tận cùng phải là $0$.`, R`Số $1\,230$ chia hết cho cả $2$ và $5$.`], [true, false, false, true]),
    ]),
  bai("chia-het-9-3", "Dấu hiệu chia hết cho 9 và 3",
    R`Số có tổng các chữ số chia hết cho $9$ thì chia hết cho $9$. Số có tổng các chữ số chia hết cho $3$ thì chia hết cho $3$. Số chia hết cho $9$ thì cũng chia hết cho $3$, nhưng số chia hết cho $3$ thì chưa chắc chia hết cho $9$.`,
    [
      vd(R`Số $2\,358$ có chia hết cho $9$ không? Có chia hết cho $3$ không?`,
        [
          buoc(R`Tính tổng các chữ số: $2+3+5+8=18$.`, R`Dấu hiệu chia hết cho $9$ và $3$ dùng tổng các chữ số, không dùng chữ số tận cùng.`),
          buoc(R`Vì $18$ chia hết cho $9$ nên $2\,358$ chia hết cho $9$, và cũng chia hết cho $3$.`, R`Số chia hết cho $9$ thì chia hết cho $3$, vì $9$ chia hết cho $3$.`),
        ],
        R`Số $2\,358$ chia hết cho cả $9$ và $3$.`,
        [{ expr: "Mod(2+3+5+8,9)", expect: "0" }, { expr: "Mod(2358,9)", expect: "0" }]),
      vd(R`Số $4\,125$ có chia hết cho $3$ không? Có chia hết cho $9$ không?`,
        [
          buoc(R`Tổng các chữ số là $4+1+2+5=12$.`, R`Cộng các chữ số của số đã cho để dùng dấu hiệu.`),
          buoc(R`Số $12$ chia hết cho $3$ nhưng không chia hết cho $9$, nên $4\,125$ chia hết cho $3$ và không chia hết cho $9$.`, R`Muốn chia hết cho $9$ thì tổng các chữ số phải chia hết cho $9$.`),
        ],
        R`Số $4\,125$ chia hết cho $3$ nhưng không chia hết cho $9$.`,
        [{ expr: "Mod(4+1+2+5,3)", expect: "0" }, { expr: "Mod(4125,9)", expect: "3" }]),
    ],
    [
      pick(luyen(R`Số $513$ có chia hết cho $9$ không?`, R`Có, vì tổng các chữ số là $9$.`, [{ expr: "Mod(5+1+3,9)", expect: "0" }, { expr: "Mod(513,9)", expect: "0" }], R`Ta có $5+1+3=9$ và $9$ chia hết cho $9$ nên số $513$ chia hết cho $9$.`), ["Có.", "Không."], 0),
      num(luyen(R`Trong các số $231$, $452$ và $719$, số nào chia hết cho $3$?`, R`Số $231$ chia hết cho $3$.`, [{ expr: "Mod(2+3+1,3)", expect: "0" }, { expr: "Mod(452,3)", expect: "2" }, { expr: "Mod(719,3)", expect: "2" }], R`Tổng các chữ số của $231$ là $6$, chia hết cho $3$. Tổng của $452$ là $11$ và của $719$ là $17$, đều không chia hết cho $3$.`), 231),
      num(luyen(R`Viết chữ số thích hợp vào ô trống để số $73\square$ chia hết cho $9$.`, R`Chữ số cần điền là $8$.`, [{ expr: "Mod(7+3+8,9)", expect: "0" }, { expr: "Mod(738,9)", expect: "0" }], R`Tổng hai chữ số đã có là $7+3=10$. Cần thêm chữ số để tổng bằng $18$, nên chữ số đó là $8$ và số cần tìm là $738$.`), 8),
      pick(luyen(R`Bạn Lan nói: "Số $1\,236$ có tổng các chữ số là $12$, mà $12$ chia hết cho $3$ nên $1\,236$ chia hết cho $9$." Bạn Lan sai ở đâu?`, R`Tổng $12$ chỉ chia hết cho $3$, nên $1\,236$ chỉ chia hết cho $3$.`, [{ expr: "Mod(1+2+3+6,9)", expect: "3" }, { expr: "Mod(1236,3)", expect: "0" }], R`Tổng $12$ chia cho $9$ dư $3$, nên số $1\,236$ không chia hết cho $9$. Nó chỉ chia hết cho $3$.`),
        [R`Tổng các chữ số tính sai, phải là $13$.`, R`Tổng $12$ chỉ chia hết cho $3$ chứ không chia hết cho $9$, nên số chỉ chia hết cho $3$.`, R`Số chia hết cho $3$ thì không chia hết cho số nào khác.`], 1),
    ]),
]);

export const lop4BieuThucChu: GradeChapter = chuong("bieu-thuc-chu-4", "Biểu thức chứa chữ", [
  bai("bieu-thuc-chu-4", "Biểu thức chứa chữ",
    R`Biểu thức chứa chữ là biểu thức có chữ đứng thay cho số, ví dụ $a+4$ hoặc $3\times n$. Khi chữ nhận một giá trị cụ thể, ta thay chữ bằng số rồi tính. Kết quả là giá trị của biểu thức khi chữ có giá trị đó.`,
    [
      vd(R`Nam có $a$ quyển vở, mẹ mua thêm $4$ quyển. Viết biểu thức chỉ số vở của Nam, rồi tính khi $a=6$.`,
        [
          buoc(R`Số vở lúc sau là $a+4$ quyển.`, R`Có $a$ quyển và thêm $4$ quyển nên làm phép cộng.`),
          buoc(R`Với $a=6$ thì $a+4=6+4=10$.`, R`Thay chữ $a$ bằng số $6$ rồi làm phép tính.`),
        ],
        R`Biểu thức là $a+4$ và khi $a=6$ thì Nam có $10$ quyển vở.`,
        [{ expr: "(a+4).subs(a,6)", expect: "10" }]),
      vd(R`Tính giá trị của biểu thức $3\times n-5$ khi $n=4$ và khi $n=7$.`,
        [
          buoc(R`Với $n=4$: $3\times 4-5=12-5=7$.`, R`Nhân trước, trừ sau, vì phép nhân làm trước phép trừ.`),
          buoc(R`Với $n=7$: $3\times 7-5=21-5=16$.`, R`Mỗi giá trị khác của $n$ cho một giá trị khác của biểu thức.`),
        ],
        R`Khi $n=4$ biểu thức bằng $7$, khi $n=7$ biểu thức bằng $16$.`,
        [{ expr: "(3*n-5).subs(n,4)", expect: "7" }, { expr: "(3*n-5).subs(n,7)", expect: "16" }]),
    ],
    [
      num(luyen(R`Tính giá trị của biểu thức $a+9$ khi $a=8$.`, R`Giá trị bằng $17$.`, [{ expr: "(a+9).subs(a,8)", expect: "17" }], R`Thay $a$ bằng $8$ ta được $8+9=17$.`), 17),
      pick(luyen(R`Mỗi hộp có $m$ cái bút. Có $4$ hộp như vậy. Biểu thức nào chỉ số bút của $4$ hộp?`, R`Biểu thức là $4\times m$.`, [{ expr: "(4*m).subs(m,5)", expect: "20" }], R`Mỗi hộp có $m$ cái, bốn hộp như nhau nên lấy $4\times m$. Chẳng hạn $m=5$ thì có $20$ cái bút.`), [R`$m+4$`, R`$4\times m$`, R`$m:4$`], 1),
      num(luyen(R`Tính giá trị của biểu thức $2\times a+b$ khi $a=5$ và $b=3$.`, R`Giá trị bằng $13$.`, [{ expr: "(2*a+b).subs([(a,5),(b,3)])", expect: "13" }], R`Thay số được $2\times 5+3$. Nhân trước: $10+3=13$.`), 13),
      tf(luyen(R`Với $a=3$ và $b=5$, xét tính đúng sai của từng ý.`, R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`, [{ expr: "(a+b).subs([(a,3),(b,5)])", expect: "8" }, { expr: "(a*b).subs([(a,3),(b,5)])", expect: "15" }, { expr: "(b-a).subs([(a,3),(b,5)])", expect: "2" }, { expr: "(b*a-a).subs([(a,3),(b,5)])", expect: "12" }], R`Ta có $a+b=8$, $a\times b=15$ nên ý b sai. Hiệu $b-a=2$. Còn $b\times a-a=15-3=12$ chứ không phải $10$.`),
        [R`Biểu thức $a+b$ có giá trị là $8$.`, R`Biểu thức $a\times b$ có giá trị là $8$.`, R`Biểu thức $b-a$ có giá trị là $2$.`, R`Biểu thức $b\times a-a$ có giá trị là $10$.`], [true, false, true, false]),
    ]),
  bai("cong-thuc-chu-4", "Dùng chữ viết công thức",
    R`Ta dùng chữ để viết một quy tắc đúng cho mọi trường hợp. Chu vi hình vuông có cạnh $a$ là $P=a\times 4$. Chu vi hình chữ nhật có chiều dài $a$ và chiều rộng $b$ là $P=(a+b)\times 2$. Muốn tính, ta thay chữ bằng số đo cụ thể.`,
    [
      vd(R`Tính chu vi hình vuông có cạnh $6$ cm.`,
        [
          buoc(R`Công thức chu vi hình vuông là $P=a\times 4$.`, R`Hình vuông có bốn cạnh bằng nhau nên chu vi là cạnh nhân $4$.`),
          buoc(R`Thay $a=6$ vào công thức: $P=6\times 4=24$ cm.`, R`Thay chữ bằng số đo rồi làm phép nhân.`),
        ],
        R`Chu vi hình vuông là $24$ cm.`,
        [{ expr: "(a*4).subs(a,6)", expect: "24" }]),
      vd(R`Tính chu vi hình chữ nhật có chiều dài $9$ m và chiều rộng $5$ m.`,
        [
          buoc(R`Công thức chu vi hình chữ nhật là $P=(a+b)\times 2$.`, R`Chu vi là tổng bốn cạnh, gồm hai chiều dài và hai chiều rộng.`),
          buoc(R`Thay $a=9$ và $b=5$: $P=(9+5)\times 2=14\times 2=28$ m.`, R`Tính trong ngoặc trước, rồi mới nhân với $2$.`),
        ],
        R`Chu vi hình chữ nhật là $28$ m.`,
        [{ expr: "((a+b)*2).subs([(a,9),(b,5)])", expect: "28" }]),
    ],
    [
      num(luyen(R`Tính chu vi hình vuông có cạnh $8$ cm.`, R`Chu vi bằng $32$ cm.`, [{ expr: "(a*4).subs(a,8)", expect: "32" }], R`Dùng công thức $P=a\times 4$ với $a=8$ ta được $8\times 4=32$.`), 32),
      num(luyen(R`Tính chu vi hình chữ nhật có chiều dài $12$ cm và chiều rộng $8$ cm.`, R`Chu vi bằng $40$ cm.`, [{ expr: "((a+b)*2).subs([(a,12),(b,8)])", expect: "40" }], R`Cộng chiều dài với chiều rộng được $20$, rồi nhân $2$ được $40$.`), 40),
      num(luyen(R`Hình vuông có chu vi $36$ m. Cạnh hình vuông dài bao nhiêu mét?`, R`Cạnh dài $9$ m.`, [{ expr: "Rational(36,4)", expect: "9" }], R`Chu vi là cạnh nhân $4$ nên cạnh bằng chu vi chia $4$, tức $36:4=9$.`), 9),
      pick(luyen(R`Bạn Minh tính chu vi hình chữ nhật dài $10$ cm, rộng $6$ cm bằng $10+6\times 2=22$ cm. Cách tính đó sai ở đâu?`, R`Phải cộng trước rồi nhân với $2$, chu vi đúng là $32$ cm.`, [{ expr: "(10+6)*2", expect: "32" }, { expr: "10+6*2", expect: "22" }], R`Phép nhân làm trước nên $10+6\times 2$ chỉ nhân chiều rộng với $2$. Cần đặt ngoặc: $(10+6)\times 2=32$.`),
        [R`Phải nhân $10$ với $2$ rồi mới cộng $6$.`, R`Phải cộng chiều dài với chiều rộng trước rồi nhân với $2$, được $32$ cm.`, R`Chu vi là $10\times 6=60$ cm.`], 1),
    ]),
]);

export const lop4KiemDem: GradeLesson = bai("kiem-dem-4", "Kiểm đếm số lần lặp lại",
  R`Khi làm một việc nhiều lần, như tung đồng xu hay gieo xúc xắc, ta ghi lại kết quả mỗi lần bằng một vạch kiểm đếm. Cứ năm vạch gom thành một nhóm cho dễ đếm. Đếm số vạch của từng kết quả để biết nó lặp lại bao nhiêu lần.`,
  [
    vd(R`Hà tung một đồng xu $10$ lần và ghi kết quả: S, N, N, S, N, N, S, N, S, N (S là sấp, N là ngửa). Mỗi mặt xuất hiện mấy lần?`,
      [
        buoc(R`Đếm mặt sấp (S): các lần thứ $1$, $4$, $7$, $9$ nên có $4$ lần.`, R`Gạch một vạch cho mỗi lần xuất hiện rồi đếm các vạch.`),
        buoc(R`Số lần mặt ngửa là $10-4=6$ lần.`, R`Mỗi lần tung ra đúng một mặt, nên số lần hai mặt cộng lại bằng $10$.`),
      ],
      R`Mặt sấp xuất hiện $4$ lần, mặt ngửa xuất hiện $6$ lần.`,
      [{ expr: "10-4", expect: "6" }]),
    vd(R`Gieo một con xúc xắc $12$ lần được các mặt: $3$, $5$, $1$, $3$, $6$, $3$, $2$, $5$, $3$, $4$, $1$, $3$. Mặt nào xuất hiện nhiều nhất và mấy lần?`,
      [
        buoc(R`Kiểm đếm: mặt $3$ có $5$ lần, mặt $5$ có $2$ lần, mặt $1$ có $2$ lần, các mặt $2$, $4$, $6$ mỗi mặt $1$ lần.`, R`Đọc từng lần gieo và gạch vào dòng của mặt đó.`),
        buoc(R`Kiểm tra: $5+2+2+1+1+1=12$ đúng bằng số lần gieo.`, R`Tổng các lần kiểm đếm phải bằng số lần đã làm, nếu khác thì đếm sót hoặc trùng.`),
      ],
      R`Mặt $3$ xuất hiện nhiều nhất, với $5$ lần.`,
      [{ expr: "5+2+2+1+1+1", expect: "12" }]),
  ],
  [
    num(luyen(R`Mai lấy bóng $8$ lần, mỗi lần có trả lại. Kết quả: Đ, X, Đ, Đ, X, Đ, X, Đ (Đ là đỏ, X là xanh). Bóng đỏ được lấy mấy lần?`, R`Bóng đỏ được lấy $5$ lần.`, [{ expr: "8-3", expect: "5" }], R`Bóng xanh (X) xuất hiện $3$ lần, nên bóng đỏ xuất hiện $8-3=5$ lần.`), 5),
    num(luyen(R`Trong bảng kiểm đếm, quả cam có hai nhóm năm vạch và thêm $3$ vạch lẻ. Có bao nhiêu quả cam?`, R`Có $13$ quả cam.`, [{ expr: "2*5+3", expect: "13" }], R`Mỗi nhóm có $5$ vạch nên hai nhóm là $2\times 5=10$ vạch, thêm $3$ vạch lẻ được $13$.`), 13),
    num(luyen(R`Gieo xúc xắc $20$ lần. Mặt $1$ được $3$ lần, mặt $2$ được $4$ lần, mặt $3$ được $2$ lần, mặt $4$ được $5$ lần, mặt $5$ được $3$ lần. Mặt $6$ được mấy lần?`, R`Mặt $6$ được $3$ lần.`, [{ expr: "20-(3+4+2+5+3)", expect: "3" }], R`Năm mặt đầu có $3+4+2+5+3=17$ lần. Số lần còn lại của mặt $6$ là $20-17=3$.`), 3),
    tf(luyen(R`Hà tung đồng xu $10$ lần, được ngửa $7$ lần. Xét tính đúng sai của từng ý.`, R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`, [{ expr: "10-7", expect: "3" }, { expr: "7-3", expect: "4" }], R`Mặt sấp xuất hiện $10-7=3$ lần và ngửa nhiều hơn sấp $7-3=4$ lần. Kết quả những lần đã tung không cho biết chắc chắn lần sau ra mặt nào.`),
      [R`Mặt sấp xuất hiện $3$ lần.`, R`Lần tung tiếp theo chắc chắn ra mặt sấp.`, R`Mặt ngửa xuất hiện nhiều hơn mặt sấp $4$ lần.`, R`Tung thêm $10$ lần nữa thì chắc chắn ngửa lại $7$ lần.`], [true, false, true, false]),
  ],
  { dataNote: "Số liệu giả định." });
