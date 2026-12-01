import type { TopicKnowledge } from "./types.ts";

const R = String.raw;

export const thongKeKnowledge: TopicKnowledge = {
  id: "thong-ke",
  tongQuat: {
    la: R`Thống kê mô tả tóm tắt một mẫu số liệu bằng vài con số và hình vẽ. Có hai nhóm số đặc trưng: nhóm đo xu thế trung tâm cho biết số liệu tập trung quanh đâu, và nhóm đo độ phân tán cho biết số liệu trải rộng tới mức nào.`,
    dungDe: R`So sánh điểm thi của hai lớp, đọc biểu đồ trên báo, phát hiện giá trị bất thường trong một bảng đo, và xem hai đại lượng có đi cùng nhau không. Trong bài thi, chuyên đề cho bài tính trung bình, trung vị, tứ phân vị, phương sai, độ lệch chuẩn, và bài với mẫu số liệu ghép nhóm.`,
    lienHe: R`Trung bình và phương sai của mẫu số liệu là bản quan sát được của kỳ vọng và phương sai trong chuyên đề Xác suất. Đếm và sắp xếp số liệu dùng các ý của chuyên đề Tổ hợp, còn hệ số tương quan đo mức độ các điểm nằm gần một đường thẳng.`,
  },
  canBiet: [
    R`Cộng, trừ, nhân, chia phân số và số thập phân.`,
    R`Bình phương và căn bậc hai của một số dương.`,
    R`Đọc bảng tần số và biểu đồ cột.`,
  ],
  sections: [
    {
      title: "Số đo xu thế trung tâm",
      items: [
        { kind: "dinh-nghia", title: "Mẫu số liệu", text: R`Mẫu số liệu là dãy các giá trị thu được khi đo hay điều tra, ví dụ điểm của các bạn trong lớp. Số giá trị của mẫu gọi là cỡ mẫu, thường kí hiệu là $n$.` },
        { kind: "cong-thuc", title: "Số trung bình", text: R`$\bar x=\frac{x_1+x_2+\dots+x_n}{n}$. Số trung bình cộng tất cả các giá trị rồi chia cho cỡ mẫu, nên mỗi giá trị đều góp phần vào kết quả.` },
        { kind: "cong-thuc", title: "Trung bình từ bảng tần số", text: R`Nếu giá trị $x_i$ xuất hiện $n_i$ lần thì $\bar x=\frac{n_1x_1+n_2x_2+\dots+n_kx_k}{n}$ với $n=n_1+\dots+n_k$. Mẫu số là tổng tần số, không phải số cột của bảng.` },
        { kind: "dinh-nghia", title: "Trung vị", text: R`Trung vị là giá trị đứng giữa khi mẫu đã xếp theo thứ tự không giảm. Nếu cỡ mẫu lẻ, trung vị là số ở chính giữa. Nếu cỡ mẫu chẵn, trung vị là trung bình cộng của hai số ở giữa.` },
        { kind: "dinh-nghia", title: "Mốt", text: R`Mốt là giá trị có tần số lớn nhất trong mẫu. Một mẫu có thể có nhiều mốt, và mốt là giá trị chứ không phải số lần xuất hiện của nó.` },
        { kind: "luu-y", title: "Giá trị ngoại lai kéo lệch trung bình", text: R`Một giá trị rất lớn hoặc rất nhỏ kéo số trung bình đi xa, còn trung vị gần như đứng yên. Vì thế khi số liệu có giá trị bất thường, như thu nhập của một nhóm có một người rất giàu, trung vị phản ánh mức điển hình tốt hơn.` },
        { kind: "vi-du", text: R`Dãy $3, 7, 5, 9$ có tổng $24$ nên trung bình là $\frac{24}{4}=6$. Xếp lại thành $3, 5, 7, 9$, hai số giữa là $5$ và $7$ nên trung vị là $\frac{5+7}{2}=6$.` },
        { kind: "vi-du", text: R`Dãy $4, 5, 5, 6, 30$ có trung bình $10$ nhưng trung vị là $5$. Bỏ giá trị $30$ đi thì trung bình còn $\frac{20}{4}=5$, còn trung vị vẫn là $5$.` },
      ],
    },
    {
      title: "Tứ phân vị và giá trị ngoại lai",
      items: [
        { kind: "dinh-nghia", title: "Tứ phân vị", text: R`Ba tứ phân vị chia mẫu đã xếp thành bốn phần có số giá trị gần bằng nhau. Tứ phân vị thứ hai $Q_2$ chính là trung vị, $Q_1$ là trung vị của nửa dưới và $Q_3$ là trung vị của nửa trên.` },
        { kind: "cach-lam", title: "Tìm các tứ phân vị", text: R`Xếp mẫu theo thứ tự không giảm rồi tìm trung vị $Q_2$. Nếu cỡ mẫu lẻ thì bỏ số ở giữa ra khỏi cả hai nửa. Lấy trung vị của nửa dưới được $Q_1$, của nửa trên được $Q_3$.` },
        { kind: "cong-thuc", title: "Khoảng tứ phân vị", text: R`$\Delta_Q=Q_3-Q_1$. Khoảng này chứa khoảng một nửa số liệu ở giữa, nên ít bị ảnh hưởng bởi những giá trị quá lớn hay quá nhỏ ở hai đầu.` },
        { kind: "cong-thuc", title: "Ngưỡng của giá trị ngoại lai", text: R`$x$ là giá trị ngoại lai nếu $x<Q_1-1{,}5\Delta_Q$ hoặc $x>Q_3+1{,}5\Delta_Q$. Giá trị ngoại lai nên được kiểm lại xem có phải do đo sai hay ghi nhầm không.` },
        { kind: "vi-du", text: R`Dãy $2, 4, 5, 7, 8, 10, 12, 15$ có cỡ mẫu $8$. Nửa dưới $2, 4, 5, 7$ cho $Q_1=4{,}5$; nửa trên $8, 10, 12, 15$ cho $Q_3=11$. Khoảng tứ phân vị là $6{,}5$, ngưỡng trên là $11+1{,}5\cdot 6{,}5=20{,}75$, nên $15$ không phải giá trị ngoại lai.` },
      ],
    },
    {
      title: "Số đo độ phân tán",
      items: [
        { kind: "dinh-nghia", title: "Khoảng biến thiên", text: R`Khoảng biến thiên là hiệu giữa giá trị lớn nhất và giá trị nhỏ nhất của mẫu. Số này dễ tính nhưng chỉ dùng hai giá trị ở hai đầu, nên rất nhạy với giá trị ngoại lai.` },
        { kind: "cong-thuc", title: "Phương sai", text: R`$s^2=\frac{(x_1-\bar x)^2+(x_2-\bar x)^2+\dots+(x_n-\bar x)^2}{n}$. Phương sai là trung bình của các bình phương độ lệch so với số trung bình.` },
        { kind: "tinh-chat", title: "Cách tính nhanh phương sai", text: R`$s^2=\overline{x^2}-\bar x^2$, tức trung bình của các bình phương trừ bình phương của trung bình. Cách này đỡ phải tính từng độ lệch khi số trung bình là số lẻ.` },
        { kind: "cong-thuc", title: "Độ lệch chuẩn", text: R`$s=\sqrt{s^2}$. Độ lệch chuẩn có cùng đơn vị với số liệu, nên dễ so sánh với số trung bình hơn phương sai.` },
        { kind: "luu-y", title: "Chia cho n hay n − 1", text: R`Sách giáo khoa phổ thông dùng phương sai chia cho cỡ mẫu $n$. Một số máy tính và phần mềm còn có phương sai hiệu chỉnh chia cho $n-1$, cho kết quả lớn hơn một chút. Đọc kỹ đề hỏi loại nào trước khi bấm máy.` },
        { kind: "vi-du", text: R`Dãy $2, 4, 4, 6, 8$ có trung bình $4{,}8$. Các bình phương độ lệch là $7{,}84$; $0{,}64$; $0{,}64$; $1{,}44$; $10{,}24$, tổng $20{,}8$. Phương sai là $\frac{20{,}8}{5}=4{,}16$ và độ lệch chuẩn khoảng $2{,}04$.` },
        { kind: "vi-du", text: R`Cũng dãy $2, 4, 4, 6, 8$, trung bình các bình phương là $\frac{4+16+16+36+64}{5}=27{,}2$. Trừ đi $4{,}8^2=23{,}04$ được $4{,}16$, khớp với cách tính từng độ lệch.` },
      ],
    },
    {
      title: "Biến đổi số liệu",
      items: [
        { kind: "tinh-chat", title: "Cộng cùng một số", text: R`Nếu mọi giá trị cộng thêm $c$ thì trung bình, trung vị và các tứ phân vị cùng tăng thêm $c$. Phương sai, độ lệch chuẩn, khoảng biến thiên và khoảng tứ phân vị không đổi, vì mọi khoảng cách giữa các giá trị được giữ nguyên.` },
        { kind: "tinh-chat", title: "Nhân với cùng một số", text: R`Nếu mọi giá trị nhân với $k$ thì trung bình và trung vị nhân $k$, phương sai nhân $k^2$, còn độ lệch chuẩn nhân $|k|$. Bình phương độ lệch làm hệ số $k$ xuất hiện hai lần.` },
        { kind: "luu-y", text: R`Hay nhầm rằng nhân với $k$ thì phương sai cũng chỉ nhân $k$. Thử với $k=2$: mọi độ lệch gấp đôi nên mọi bình phương độ lệch gấp bốn, phương sai gấp bốn.` },
        { kind: "vi-du", text: R`Một mẫu có trung bình $6$ và phương sai $4$. Đổi mỗi giá trị $x$ thành $3x+1$ thì trung bình mới là $3\cdot 6+1=19$, phương sai mới là $3^2\cdot 4=36$ và độ lệch chuẩn mới là $6$.` },
      ],
    },
    {
      title: "Mẫu số liệu ghép nhóm",
      items: [
        { kind: "dinh-nghia", title: "Nhóm và giá trị đại diện", text: R`Khi số liệu nhiều, ta chia thành các nhóm dạng nửa khoảng $[a_i; a_{i+1})$ và đếm tần số của mỗi nhóm. Giá trị đại diện của một nhóm là trung điểm $\frac{a_i+a_{i+1}}{2}$.` },
        { kind: "cong-thuc", title: "Trung bình của mẫu ghép nhóm", text: R`$\bar x=\frac{n_1c_1+n_2c_2+\dots+n_kc_k}{n}$ với $c_i$ là giá trị đại diện và $n_i$ là tần số của nhóm thứ $i$.` },
        { kind: "cong-thuc", title: "Trung vị của mẫu ghép nhóm", text: R`$M_e=a_m+\frac{\frac{n}{2}-C}{n_m}\cdot h$, với $[a_m; a_{m+1})$ là nhóm chứa trung vị, $n_m$ là tần số của nhóm đó, $C$ là tổng tần số các nhóm đứng trước và $h$ là độ dài nhóm.` },
        { kind: "luu-y", title: "Chỉ là giá trị xấp xỉ", text: R`Khi ghép nhóm, ta không còn biết từng giá trị cụ thể, nên trung bình và trung vị tính từ bảng ghép nhóm chỉ là xấp xỉ của số thật. Đề thường ghi rõ «giá trị đại diện» để báo điều này.` },
        { kind: "vi-du", text: R`Bảng thời gian tự học có các nhóm $[0;10)$, $[10;20)$, $[20;30)$, $[30;40)$ phút với tần số $4, 10, 5, 1$, cỡ mẫu $20$. Trung bình xấp xỉ $\frac{4\cdot 5+10\cdot 15+5\cdot 25+1\cdot 35}{20}=16{,}5$ phút. Nhóm chứa trung vị là $[10;20)$ nên $M_e=10+\frac{10-4}{10}\cdot 10=16$ phút.` },
      ],
    },
    {
      title: "Tương quan giữa hai đại lượng",
      items: [
        { kind: "dinh-nghia", title: "Hệ số tương quan", text: R`Với các cặp số liệu $(x_i; y_i)$, hệ số tương quan Pearson $r$ đo mức độ các điểm nằm gần một đường thẳng. Khi $r$ gần $1$, hai đại lượng cùng tăng; khi $r$ gần $-1$, đại lượng này tăng thì đại lượng kia giảm.` },
        { kind: "cong-thuc", title: "Công thức hệ số tương quan", text: R`$r=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sqrt{\sum(x_i-\bar x)^2\cdot\sum(y_i-\bar y)^2}}$. Tử số là tổng tích độ lệch, mẫu số làm cho $r$ không phụ thuộc vào đơn vị đo.` },
        { kind: "tinh-chat", title: "Miền giá trị", text: R`$-1\le r\le 1$. Giá trị $r=1$ hoặc $r=-1$ xảy ra đúng khi mọi điểm nằm trên một đường thẳng, và đổi vai $x$ với $y$ thì $r$ không đổi.` },
        { kind: "cach-lam", title: "Đọc hệ số tương quan", text: R`Xem dấu trước: dấu dương là cùng chiều, dấu âm là ngược chiều. Sau đó xem độ lớn: càng gần $1$ thì các điểm càng sát một đường thẳng, càng gần $0$ thì quan hệ tuyến tính càng yếu.` },
        { kind: "luu-y", title: "Tương quan không phải nhân quả", text: R`Hai đại lượng tương quan mạnh chưa chắc cái này gây ra cái kia. Số kem bán ra và số người đi bơi cùng tăng vào mùa hè, nhưng nguyên nhân chung là trời nóng.` },
        { kind: "vi-du", text: R`Với $x$ là $1, 2, 3, 4, 5$ và $y$ là $2, 3, 5, 6, 7$: tổng tích độ lệch là $13$, tổng bình phương độ lệch của $x$ là $10$ và của $y$ là $17{,}2$. Vậy $r=\frac{13}{\sqrt{172}}\approx 0{,}99$, quan hệ tuyến tính dương rất mạnh.` },
      ],
    },
  ],
  canNho: [
    R`Số trung bình: tổng các giá trị chia cho cỡ mẫu $n$.`,
    R`Trung vị: xếp tăng dần rồi lấy số giữa, hoặc trung bình hai số giữa khi $n$ chẵn.`,
    R`Mốt là giá trị có tần số lớn nhất, không phải bản thân tần số.`,
    R`Khoảng tứ phân vị: $\Delta_Q=Q_3-Q_1$; ngoại lai nằm ngoài $[Q_1-1{,}5\Delta_Q; Q_3+1{,}5\Delta_Q]$.`,
    R`Phương sai: $s^2=\frac{\sum(x_i-\bar x)^2}{n}=\overline{x^2}-\bar x^2$; độ lệch chuẩn $s=\sqrt{s^2}$.`,
    R`Cộng $c$ vào mọi giá trị: trung bình tăng $c$, phương sai giữ nguyên.`,
    R`Nhân $k$ vào mọi giá trị: trung bình nhân $k$, phương sai nhân $k^2$, độ lệch chuẩn nhân $|k|$.`,
    R`Hệ số tương quan luôn thỏa $-1\le r\le 1$ và không chứng minh quan hệ nhân quả.`,
  ],
  lienQuan: [
    { id: "probability", vi: R`Trung bình và phương sai của mẫu là phiên bản đo được của kỳ vọng và phương sai trong xác suất, và bảng tần số là cầu nối giữa hai chuyên đề.` },
    { id: "combo", vi: R`Chuyên đề Tổ hợp có trung bình và trung vị của dãy năm số, cùng cách đếm cần cho bảng tần số.` },
    { id: "ineq", vi: R`Bất đẳng thức giữa trung bình cộng và trung bình bình phương giải thích vì sao phương sai không bao giờ âm.` },
  ],
  checks: [
    { expr: "Rational(3+7+5+9,4)", expect: "6" },
    { expr: "Rational(5+7,2)", expect: "6" },
    { expr: "Rational(4+5+5+6+30,5)", expect: "10" },
    { expr: "Rational(4+5+5+6,4)", expect: "5" },
    { expr: "Rational(10+12,2)-Rational(4+5,2)", expect: "Rational(13,2)" },
    { expr: "11+Rational(3,2)*Rational(13,2)", expect: "Rational(83,4)" },
    { expr: "((2-Rational(24,5))**2+2*(4-Rational(24,5))**2+(6-Rational(24,5))**2+(8-Rational(24,5))**2)/5", expect: "Rational(104,25)" },
    { expr: "Rational(4+16+16+36+64,5)", expect: "Rational(136,5)" },
    { expr: "Rational(136,5)-Rational(24,5)**2", expect: "Rational(104,25)" },
    { expr: "floor(100*sqrt(Rational(104,25)))", expect: "203" },
    { expr: "3*6+1", expect: "19" },
    { expr: "3**2*4", expect: "36" },
    { expr: "Rational(4*5+10*15+5*25+1*35,20)", expect: "Rational(33,2)" },
    { expr: "10+Rational(10-4,10)*10", expect: "16" },
    { expr: "13/sqrt(10*Rational(86,5))", expect: "13/sqrt(172)" },
    { expr: "floor(100*13/sqrt(172))", expect: "99" },
  ],
};
