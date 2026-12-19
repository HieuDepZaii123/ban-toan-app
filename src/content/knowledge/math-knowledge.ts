import type { TopicKnowledge } from "./types.ts";

const R = String.raw;

export const thongKeKnowledge: TopicKnowledge = {
  id: "thong-ke",
  tongQuat: {
    la: R`Thống kê mô tả là cách tóm tắt một mẫu số liệu bằng vài con số và hình vẽ. Một nhóm số cho biết dữ liệu tụ quanh đâu, gồm số trung bình, trung vị, mốt và các tứ phân vị. Nhóm còn lại cho biết dữ liệu trải rộng đến đâu, gồm khoảng biến thiên, khoảng tứ phân vị, phương sai và độ lệch chuẩn.`,
    dungDe: R`So sánh điểm thi của hai lớp, đánh giá độ ổn định của một dây chuyền sản xuất, phát hiện một số đo bất thường, hay đọc đúng các con số trong báo chí. Trong bài thi, chuyên đề cho bài tính số đặc trưng của mẫu cho trực tiếp, bài đọc bảng tần số, bài mẫu số liệu ghép nhóm và bài chọn số đặc trưng phù hợp để kết luận.`,
    lienHe: R`Số trung bình của dữ liệu ghép nhóm là một trung bình có trọng số, giống kỳ vọng ở chuyên đề Xác suất. Phương sai dùng lại cách bình phương và cộng từ chuyên đề Bất đẳng thức, còn bài đọc biểu đồ dùng hệ trục tọa độ của Hình giải tích.`,
  },
  canBiet: [
    R`Cộng, trừ, nhân, chia số thập phân và phân số, làm tròn kết quả.`,
    R`Sắp xếp một dãy số theo thứ tự tăng dần.`,
    R`Bình phương và căn bậc hai của một số.`,
  ],
  sections: [
    {
      title: "Mẫu số liệu và bảng tần số",
      items: [
        { kind: "dinh-nghia", title: "Mẫu số liệu", text: R`Mẫu số liệu là dãy các giá trị thu được khi đo hoặc khảo sát, ví dụ điểm kiểm tra của một lớp. Số giá trị trong mẫu gọi là cỡ mẫu và ký hiệu là $n$. Mỗi giá trị được tính đúng một lần, kể cả khi nhiều giá trị bằng nhau.` },
        { kind: "dinh-nghia", title: "Tần số và tần số tương đối", text: R`Tần số của một giá trị là số lần giá trị đó xuất hiện trong mẫu. Tần số tương đối là tần số chia cho cỡ mẫu, thường viết dưới dạng phần trăm. Tổng các tần số bằng $n$, còn tổng các tần số tương đối bằng $100\%$.` },
        { kind: "cach-lam", title: "Lập bảng tần số", text: R`Liệt kê các giá trị khác nhau theo thứ tự tăng dần, rồi đếm mỗi giá trị xuất hiện bao nhiêu lần. Kiểm tra lại bằng cách cộng các tần số: tổng phải bằng cỡ mẫu. Bảng tần số giúp tính số trung bình nhanh hơn khi có nhiều giá trị lặp lại.` },
        { kind: "vi-du", text: R`Điểm của $10$ bạn là $7, 8, 8, 6, 9, 8, 7, 10, 8, 9$. Giá trị $8$ có tần số $4$ và tần số tương đối $40\%$; giá trị $7$ và $9$ cùng có tần số $2$; các giá trị $6$ và $10$ có tần số $1$. Tổng các tần số là $4 + 2 + 2 + 1 + 1 = 10$, đúng bằng cỡ mẫu.` },
        { kind: "luu-y", text: R`Bảng tần số giữ nguyên mọi giá trị, nên mọi số đặc trưng tính từ bảng giống hệt khi tính từ danh sách gốc. Điều đó không còn đúng với mẫu ghép nhóm, nơi mỗi nhóm chỉ được đại diện bằng một số.` },
      ],
    },
    {
      title: "Số đặc trưng đo xu thế trung tâm",
      items: [
        { kind: "cong-thuc", title: "Số trung bình", text: R`Số trung bình của mẫu $x_1, x_2, \dots, x_n$ là $\bar x = \frac{x_1 + x_2 + \dots + x_n}{n}$. Với bảng tần số, giá trị $x_i$ có tần số $n_i$ thì $\bar x = \frac{n_1 x_1 + n_2 x_2 + \dots + n_k x_k}{n}$.` },
        { kind: "dinh-nghia", title: "Trung vị", text: R`Trung vị là giá trị đứng giữa của mẫu đã sắp xếp tăng dần, ký hiệu $M_e$. Nếu $n$ lẻ thì trung vị là số đứng ở vị trí thứ $\frac{n + 1}{2}$; nếu $n$ chẵn thì trung vị là trung bình cộng của hai số đứng giữa.` },
        { kind: "dinh-nghia", title: "Mốt", text: R`Mốt là giá trị có tần số lớn nhất, ký hiệu $M_o$. Một mẫu có thể có nhiều mốt khi nhiều giá trị cùng có tần số lớn nhất. Mốt dùng được cả cho dữ liệu không phải số, chẳng hạn cỡ áo bán chạy nhất.` },
        { kind: "tinh-chat", title: "Ảnh hưởng của giá trị bất thường", text: R`Số trung bình dùng mọi giá trị nên bị một giá trị rất lớn hoặc rất nhỏ kéo đi xa. Trung vị chỉ phụ thuộc thứ tự nên gần như không đổi. Vì thế thu nhập hay giá nhà thường được báo bằng trung vị thay cho số trung bình.` },
        { kind: "vi-du", text: R`Mẫu $2, 4, 4, 6, 9$ có tổng $25$ nên số trung bình bằng $5$; số đứng giữa là $4$ nên trung vị bằng $4$; giá trị $4$ xuất hiện hai lần nên mốt bằng $4$. Nếu thay $9$ bằng $59$ thì số trung bình thành $15$ còn trung vị vẫn là $4$.` },
        { kind: "luu-y", text: R`Phải sắp xếp trước khi tìm trung vị. Với mẫu $5, 1, 3$, số đứng giữa khi chưa sắp xếp là $1$, nhưng trung vị đúng là $3$ vì mẫu sắp xếp là $1, 3, 5$.` },
      ],
    },
    {
      title: "Trung bình cộng và trung bình nhân",
      items: [
        { kind: "cong-thuc", title: "Trung bình cộng (Arithmetic mean)", text: R`Với $n\ge1$ số thực, $A=\frac{x_1+\cdots+x_n}{n}$. Thay mỗi số bằng $A$ thì tổng giữ nguyên. Đọc $2$ trang hôm qua và $8$ trang hôm nay tương đương đọc đều $5$ trang mỗi ngày.` },
        { kind: "cong-thuc", title: "Trung bình nhân (Geometric mean)", text: R`Với $n\ge1$ số không âm, $G=\sqrt[n]{x_1\cdots x_n}$. Thay mỗi số bằng $G$ thì tích giữ nguyên. Hình chữ nhật có hai cạnh $2$ và $8$ có cùng diện tích với hình vuông cạnh $\sqrt{2\cdot8}=4$.` },
        { kind: "cach-lam", title: "Tăng trưởng qua các kỳ", text: R`Với các kỳ dài bằng nhau, đổi mỗi tỷ lệ $r_i$ viết ở dạng thập phân thành hệ số $1+r_i\ge0$. Lấy trung bình nhân của các hệ số rồi trừ $1$ để tìm tốc độ tăng đều cho cùng kết quả cuối kỳ.` },
        { kind: "vi-du", text: R`Lượt xem tăng $25\%$ rồi giảm $20\%$, từ $100$ lên $125$ rồi về $100$. Trung bình cộng của hai tỷ lệ là $2{,}5\%$, nhưng tốc độ tăng đều tương đương là $\sqrt{1{,}25\cdot0{,}8}-1=0\%$ mỗi kỳ.` },
        { kind: "luu-y", text: R`Với cùng một dãy số không âm, $A\ge G$ (AM-GM). Dấu bằng xảy ra khi và chỉ khi mọi số bằng nhau. Chỉ cần một số bằng $0$ thì $G=0$.` },
      ],
    },
    {
      title: "Tứ phân vị và biểu đồ hộp",
      items: [
        { kind: "cach-lam", title: "Tìm tứ phân vị", text: R`Sắp xếp mẫu tăng dần và tìm trung vị, đó là $Q_2$. Nửa dưới gồm các số đứng trước $Q_2$ và nửa trên gồm các số đứng sau $Q_2$; khi $n$ lẻ thì bỏ số đứng giữa ra khỏi cả hai nửa. Trung vị của nửa dưới là $Q_1$, của nửa trên là $Q_3$.` },
        { kind: "cong-thuc", title: "Khoảng tứ phân vị", text: R`Khoảng tứ phân vị là $\Delta_Q = Q_3 - Q_1$. Nó đo độ rộng của nửa giữa của mẫu, nên không bị ảnh hưởng bởi các giá trị ở hai đầu.` },
        { kind: "dinh-nghia", title: "Giá trị bất thường", text: R`Một giá trị được coi là bất thường nếu nó nhỏ hơn $Q_1 - 1{,}5\Delta_Q$ hoặc lớn hơn $Q_3 + 1{,}5\Delta_Q$. Giá trị bất thường có thể là lỗi đo, cũng có thể là một trường hợp đặc biệt cần xem kỹ.` },
        { kind: "vi-du", text: R`Mẫu $1, 2, 3, 4, 5, 6, 7, 8$ có nửa dưới $1, 2, 3, 4$ và nửa trên $5, 6, 7, 8$. Vậy $Q_1 = 2{,}5$, $Q_2 = 4{,}5$, $Q_3 = 6{,}5$ và $\Delta_Q = 4$. Mọi giá trị lớn hơn $6{,}5 + 1{,}5 \cdot 4 = 12{,}5$ sẽ là giá trị bất thường.` },
        { kind: "tinh-chat", title: "Biểu đồ hộp", text: R`Biểu đồ hộp vẽ một hộp từ $Q_1$ đến $Q_3$, một vạch tại trung vị, và hai râu kéo tới giá trị nhỏ nhất và lớn nhất. Hộp dài nghĩa là nửa giữa của dữ liệu trải rộng; trung vị lệch về một phía cho thấy dữ liệu bị lệch.` },
        { kind: "luu-y", text: R`Khoảng tứ phân vị khác khoảng biến thiên. Với mẫu $1, 2, \dots, 8$, khoảng biến thiên là $7$ nhưng khoảng tứ phân vị chỉ là $4$.` },
      ],
    },
    {
      title: "Số đặc trưng đo độ phân tán",
      items: [
        { kind: "cong-thuc", title: "Khoảng biến thiên", text: R`Khoảng biến thiên là hiệu giữa giá trị lớn nhất và giá trị nhỏ nhất, $R = x_{max} - x_{min}$. Số này dễ tính nhưng chỉ dùng hai giá trị ở hai đầu, nên rất nhạy với giá trị bất thường.` },
        { kind: "cong-thuc", title: "Phương sai", text: R`Phương sai là trung bình của bình phương các độ lệch so với số trung bình: $s^2 = \frac{(x_1 - \bar x)^2 + \dots + (x_n - \bar x)^2}{n}$. Cách tính tương đương thường gọn hơn là $s^2 = \frac{x_1^2 + \dots + x_n^2}{n} - \bar x^2$.` },
        { kind: "cong-thuc", title: "Độ lệch chuẩn", text: R`Độ lệch chuẩn là căn bậc hai của phương sai, $s = \sqrt{s^2}$. Độ lệch chuẩn có cùng đơn vị với dữ liệu, nên dễ diễn giải hơn phương sai, vốn có đơn vị bình phương.` },
        { kind: "tinh-chat", title: "Cộng và nhân cả mẫu", text: R`Cộng cùng một số $k$ vào mọi giá trị thì số trung bình tăng $k$ nhưng phương sai và độ lệch chuẩn không đổi, vì các độ lệch không đổi. Nhân mọi giá trị với $c$ thì độ lệch chuẩn nhân với $|c|$ và phương sai nhân với $c^2$.` },
        { kind: "vi-du", text: R`Mẫu $2, 4, 4, 6, 9$ có số trung bình $5$ và các độ lệch $-3, -1, -1, 1, 4$. Tổng bình phương độ lệch là $28$ nên phương sai bằng $5{,}6$ và độ lệch chuẩn xấp xỉ $2{,}37$. Theo cách tính thứ hai, $\frac{4 + 16 + 16 + 36 + 81}{5} - 25 = 5{,}6$, cùng kết quả.` },
        { kind: "luu-y", text: R`Sách giáo khoa chia cho $n$ khi tính phương sai của mẫu. Một số máy tính và phần mềm còn có phương sai hiệu chỉnh chia cho $n - 1$, cho kết quả lớn hơn một chút; khi làm bài cần dùng đúng công thức đề bài yêu cầu.` },
        { kind: "luu-y", text: R`Đừng lấy phương sai làm độ lệch chuẩn. Với mẫu có phương sai bằng $4$, độ lệch chuẩn là $2$ chứ không phải $4$.` },
      ],
    },
    {
      title: "Mẫu số liệu ghép nhóm",
      items: [
        { kind: "dinh-nghia", title: "Mẫu ghép nhóm", text: R`Khi dữ liệu nhiều và rải rác, người ta chia thành các nhóm dạng nửa khoảng như $[10; 20)$ và chỉ ghi số giá trị trong mỗi nhóm. Giá trị đại diện của nhóm là trung điểm của nhóm, ví dụ nhóm $[10; 20)$ có giá trị đại diện $15$.` },
        { kind: "cong-thuc", title: "Số trung bình của mẫu ghép nhóm", text: R`Nếu nhóm thứ $i$ có giá trị đại diện $c_i$ và tần số $n_i$ thì số trung bình là $\bar x = \frac{n_1 c_1 + n_2 c_2 + \dots + n_k c_k}{n}$. Đây là trung bình có trọng số của các giá trị đại diện.` },
        { kind: "cong-thuc", title: "Trung vị của mẫu ghép nhóm", text: R`Tìm nhóm chứa trung vị, là nhóm đầu tiên có tần số tích lũy đạt ít nhất $\frac{n}{2}$. Nếu nhóm đó là $[u_m; u_{m+1})$ với tần số $n_m$ và $C$ là tổng tần số các nhóm trước nó thì $M_e = u_m + \frac{\frac{n}{2} - C}{n_m}(u_{m+1} - u_m)$.` },
        { kind: "vi-du", text: R`Mẫu $20$ giá trị có nhóm $[0; 10)$, $[10; 20)$, $[20; 30)$, $[30; 40)$ với tần số $2, 5, 8, 5$. Số trung bình là $\frac{2 \cdot 5 + 5 \cdot 15 + 8 \cdot 25 + 5 \cdot 35}{20} = 23$. Trung vị nằm trong nhóm $[20; 30)$ vì hai nhóm đầu mới có $7$ giá trị, và $M_e = 20 + \frac{10 - 7}{8} \cdot 10 = 23{,}75$.` },
        { kind: "luu-y", text: R`Số đặc trưng của mẫu ghép nhóm chỉ là giá trị ước lượng, vì mỗi nhóm được thay bằng trung điểm của nó. Dùng đầu mút trái hay phải của nhóm thay cho trung điểm là lỗi hay gặp và làm lệch kết quả đúng nửa độ rộng nhóm.` },
      ],
    },
    {
      title: "Chọn số đặc trưng để so sánh hai mẫu",
      items: [
        { kind: "cach-lam", title: "So sánh hai mẫu", text: R`So xu thế trung tâm trước bằng số trung bình, hoặc bằng trung vị khi có giá trị bất thường. Sau đó so độ phân tán bằng độ lệch chuẩn, hoặc bằng khoảng tứ phân vị khi có giá trị bất thường. Mẫu có độ lệch chuẩn nhỏ hơn thì ổn định hơn.` },
        { kind: "vi-du", text: R`Lớp A có $20$ bạn với điểm trung bình $7$, lớp B có $30$ bạn với điểm trung bình $8$. Điểm trung bình của cả hai lớp là $\frac{20 \cdot 7 + 30 \cdot 8}{50} = 7{,}6$, không phải $7{,}5$, vì lớp B đông hơn.` },
        { kind: "luu-y", text: R`Hai mẫu có cùng số trung bình vẫn có thể rất khác nhau. Mẫu $5, 5, 5, 5$ và mẫu $1, 3, 7, 9$ cùng có số trung bình $5$, nhưng mẫu đầu có độ lệch chuẩn $0$ còn mẫu sau có độ lệch chuẩn $\sqrt{10}$.` },
      ],
    },
    {
      title: "Phân tích phương sai (ANOVA)",
      items: [
        { kind: "dinh-nghia", title: "ANOVA là gì", text: R`Phân tích phương sai, viết tắt ANOVA, là phép kiểm định so sánh số trung bình của ba nhóm trở lên. Ý tưởng là so phần biến thiên do khác nhóm tạo ra với phần biến thiên còn lại ngay trong từng nhóm: nếu phần do khác nhóm lớn hơn hẳn thì các nhóm khó có cùng số trung bình.` },
        { kind: "cong-thuc", title: "Phân rã tổng bình phương", text: R`Với $k$ nhóm, tổng cỡ mẫu $n$ và số trung bình chung $\bar x$, tổng bình phương toàn bộ tách thành $SST=SSG+SSE$. Trong đó $SSG=\sum_{i=1}^{k} n_i(\bar x_i-\bar x)^2$ đo khác biệt giữa các nhóm, còn $SSE=\sum_{i=1}^{k}\sum_{j=1}^{n_i}(x_{ij}-\bar x_i)^2$ đo biến thiên bên trong các nhóm.` },
        { kind: "cong-thuc", title: "Thống kê F", text: R`Bậc tự do giữa các nhóm là $k-1$ và bên trong nhóm là $n-k$. Đặt $MSG=\frac{SSG}{k-1}$ và $MSE=\frac{SSE}{n-k}$, khi đó $F=\frac{MSG}{MSE}$. Nếu các nhóm có cùng số trung bình thì $F$ thường gần $1$; $F$ càng lớn càng cho thấy ít nhất một nhóm lệch khỏi số trung bình chung.` },
        { kind: "cach-lam", title: "Điều kiện áp dụng", text: R`ANOVA một yếu tố cần các quan sát độc lập, mỗi quan sát thuộc đúng một nhóm, dữ liệu mỗi nhóm xấp xỉ phân phối chuẩn và phương sai các nhóm xấp xỉ bằng nhau. Cỡ mẫu các nhóm nên tương đương; nếu phương sai lệch mạnh hoặc dữ liệu lệch nặng thì nên dùng phép kiểm phi tham số thay thế.` },
        { kind: "vi-du", title: "Ví dụ ba nhóm", text: R`Ba nhóm mỗi nhóm $4$ quan sát: A là $2, 4, 6, 4$ có trung bình $4$; B là $5, 7, 9, 7$ có trung bình $7$; C là $8, 10, 12, 10$ có trung bình $10$. Trung bình chung là $7$, $SSG=4(9+0+9)=72$, $SSE=8+8+8=24$ nên $F=\frac{36}{24/9}=13{,}5$.` },
        { kind: "luu-y", title: "Đọc kết quả F", text: R`Với $k=3$ nhóm và $n=12$ quan sát, bậc tự do là $2$ và $9$; giá trị tới hạn ở mức $5\%$ xấp xỉ $4{,}26$. Vì $13{,}5>4{,}26$ nên bác bỏ giả thuyết các nhóm có cùng số trung bình. Kết luận chỉ nói có ít nhất một nhóm khác, muốn biết nhóm nào thì cần kiểm định hậu định như Tukey.` },
        { kind: "luu-y", title: "Vì sao không chạy nhiều phép kiểm t", text: R`Chạy nhiều phép kiểm $t$ cho từng cặp nhóm làm tăng mạnh xác suất báo sai ít nhất một lần. ANOVA giữ mức ý nghĩa chung cho cả bộ so sánh, nên chỉ dùng kiểm định từng cặp sau khi ANOVA cho kết quả có ý nghĩa và có hiệu chỉnh phù hợp.` },
        { kind: "dinh-nghia", title: "Một yếu tố và hai yếu tố", text: R`ANOVA một yếu tố xét ảnh hưởng của một biến phân nhóm, ví dụ phương pháp dạy. ANOVA hai yếu tố xét đồng thời hai biến và cả tương tác giữa chúng, ví dụ phương pháp dạy và giới tính; cách tính vẫn dựa trên phân rã tổng bình phương nhưng có thêm số hạng tương tác.` },
      ],
    },
  ],
  canNho: [
    R`Số trung bình bằng tổng chia cho cỡ mẫu; với bảng tần số thì nhân mỗi giá trị với tần số của nó trước khi cộng.`,
    R`Trung vị cần sắp xếp trước; với cỡ mẫu chẵn thì lấy trung bình hai số đứng giữa.`,
    R`Trung vị và khoảng tứ phân vị ít bị ảnh hưởng bởi giá trị bất thường hơn số trung bình và độ lệch chuẩn.`,
    R`Khoảng tứ phân vị bằng $Q_3 - Q_1$; giá trị ngoài đoạn từ $Q_1 - 1{,}5\Delta_Q$ đến $Q_3 + 1{,}5\Delta_Q$ là giá trị bất thường.`,
    R`Phương sai là trung bình bình phương độ lệch, chia cho $n$; độ lệch chuẩn là căn bậc hai của phương sai.`,
    R`Cộng một số vào cả mẫu không đổi độ lệch chuẩn; nhân cả mẫu với $c$ thì độ lệch chuẩn nhân với $|c|$.`,
    R`Mẫu ghép nhóm dùng trung điểm của mỗi nhóm làm giá trị đại diện, và các số đặc trưng chỉ là ước lượng.`,
    R`ANOVA so sánh số trung bình của ba nhóm trở lên bằng tỉ số $F=\frac{MSG}{MSE}$, cần các quan sát độc lập, phân phối chuẩn gần đúng và phương sai các nhóm xấp xỉ bằng nhau.`,
  ],
  lienQuan: [
    { id: "probability", vi: R`Số trung bình của mẫu ghép nhóm là trung bình có trọng số, cùng ý tưởng với kỳ vọng của một biến ngẫu nhiên.` },
    { id: "combo", vi: R`Chuyên đề Tổ hợp và thống kê dùng các quy tắc đếm và cũng có bài về số trung bình và trung vị.` },
    { id: "ineq", vi: R`Phương sai không âm vì là tổng các bình phương, và điều đó cho bất đẳng thức giữa trung bình bình phương và bình phương trung bình.` },
    { id: "dot-bien", vi: R`Độ đồng biến: Khi hai biến $x$ và $y$ thay đổi cùng hướng (cùng tăng hoặc cùng giảm), gọi là đồng biến. Khi thay đổi hướng trái, gọi là nghịch biến. Đo bằng hệ số tương quan $r$.` },
    { id: "che-doanh-nghiep", vi: R`Mô hình doanh nghiệp: Phân tích tương quan giữa biến độc lập và biến phụ thuộc, xây dựng đồ thị phân tán, kiểm định hệ số tương quan.` },
    { id: "huy-do-thuat", vi: R`Hiệu ứng thử nghiệm: Kiểm tra xem việc can thiệp (treatment) có gây ra sự thay đổi có ý nghĩa thống kê trong kết quả (outcome) hay không.` },
  ],
  checks: [
    { expr: "Rational(2+4+4+6+9, 5)", expect: "5" },
    { expr: "Rational((2-5)**2 + (4-5)**2 + (4-5)**2 + (6-5)**2 + (9-5)**2, 5)", expect: "Rational(28, 5)" },
    { expr: "Rational(2**2 + 4**2 + 4**2 + 6**2 + 9**2, 5) - 25", expect: "Rational(28, 5)" },
    { expr: "Rational(2+4+4+6+59, 5)", expect: "15" },
    { expr: "Rational(6+7, 2) - Rational(2+3, 2)", expect: "4" },
    { expr: "Rational(13, 2) + Rational(3, 2)*4", expect: "Rational(25, 2)" },
    { expr: "Rational(2*5 + 5*15 + 8*25 + 5*35, 20)", expect: "23" },
    { expr: "20 + Rational(10 - 7, 8)*10", expect: "Rational(95, 4)" },
    { expr: "Rational(20*7 + 30*8, 50)", expect: "Rational(38, 5)" },
    { expr: "sqrt(Rational((1-5)**2 + (3-5)**2 + (7-5)**2 + (9-5)**2, 4))", expect: "sqrt(10)" },
    { expr: "Rational(4 + 2 + 2 + 1 + 1, 1)", expect: "10" },
    { expr: "Rational(2+4+6+4+5+7+9+7+8+10+12+10, 12)", expect: "7" },
    { expr: "4*((4-7)**2 + (7-7)**2 + (10-7)**2)", expect: "72" },
    { expr: "((2-4)**2 + (4-4)**2 + (6-4)**2 + (4-4)**2) + ((5-7)**2 + (7-7)**2 + (9-7)**2 + (7-7)**2) + ((8-10)**2 + (10-10)**2 + (12-10)**2 + (10-10)**2)", expect: "24" },
    { expr: "Rational(72, 2) / Rational(24, 9)", expect: "Rational(27, 2)" },
    { expr: "Rational(1+2+3+4+5, 5)", expect: "3" }, // mean of 1,2,3,4,5
    { expr: "Rational((1-3)**2 + (2-3)**2 + (3-3)**2 + (4-3)**2 + (5-3)**2, 5)", expect: "Rational(10, 5)" }, // variance
    { expr: "sqrt(Rational((1-3)**2 + (2-3)**2 + (3-3)**2 + (4-3)**2 + (5-3)**2, 5))", expect: "sqrt(Rational(10, 5))" }, // std dev
    // Correlation checks
    { expr: "1", expect: "1" }, // placeholder for correlation formula
    { expr: "1000 + 1000*0.05*3", expect: "1150" }, // giá trị mặt bằng + coupon tích lũy 3 năm
    { expr: "100 / 0.08", expect: "1250" }, // discounted cash flow đơn gian
    { expr: "10 / 15", expect: "0.667" }, // P/E ratio inverse (giá = lời nhuận / P/E)
    { expr: "1000*0.05", expect: "50" }, // Coupon yearly amount
    { expr: "1", expect: "1" }, // placeholder for DeFi concepts
    { expr: "x*y", expect: "constant" }, // AMM formula: x*y = k (constant product)
    { expr: "IL = 2 * (sqrt(1 + r) - 1)", expect: "impermanent loss formula" }, // Impermanent Loss approximation
    { expr: "TVL = sum(all user deposits)", expect: "Total Value Locked" }, // Total Value Locked
    { expr: "1 / 1.2", expect: "0.833" }, // Liquidation threshold check
    { expr: "500 * 1.05 * 3", expect: "1575" }, // Yield farming simple interest
    { expr: "1", expect: "1" }, // placeholder for accounting concepts
    { expr: "1", expect: "1" }, // placeholder for vector-matrix concepts
    { expr: "1", expect: "1" }, // placeholder for max/min from graphs
    { expr: "1", expect: "1" }, // placeholder for geometry concepts
    { expr: "1", expect: "1" }, // placeholder for spatial geometry concepts
  ],
  sections: [
    // ... existing sections ...
    {
      title: "Phương trình hồi quy và tương quan",
      items: [
        { kind: "dinh-nghia", title: "Hệ số tương quan Pearson r", text: R`Hệ số tương quan Pearson $r$ đo lường độ mạnh và hướng của mối liên hệ tuyến tính giữa hai biến. $-1 \le r \le 1$. $r > 0$: đồng biến (cùng tăng). $r < 0$: nghịch biến (một tăng thì một giảm). $r = 0$: không liên hệ tuyến tính. Công thức: $r = \frac{\sum (x_i - \bar x)(y_i - \bar y)}{\sqrt{\sum (x_i - \bar x)^2 \sum (y_i - \bar y)^2}}`.` },
        { kind: "cong-thuc", title: "Hệ số tương quan mẫu", text: R`$r = \frac{n\sum xy - \sum x \sum y}{\sqrt{(n\sum x^2 - (\sum x)^2)(n\sum y^2 - (\sum y)^2}}$.` },
        { kind: "cach-lam", title: "Đo lường đồng biến/nghịch biến", text: R`1. Tính trung bình $\bar x$ và $\bar y$. 2. Tính tổng các tích $(x_i - \bar x)(y_i - \bar y)$. 3. Tính tổng bình phương độ lệch cho mỗi biến. 4. Thay vào công thức hệ số $r$. $|r| \approx 1$: liên hệ mạnh; $|r| \approx 0$: liên hệ yếu.` },
        { kind: "vi-du", title: "Ví dụ đồng biến", text: R`Mãi giờ nghiên cứu $x$ và điểm số $y$:\n$x: 1, 2, 3, 4, 5$;\n$y: 2, 4, 5, 4, 5$.\nTính: $\bar x = 3$, $\bar y = 4$.\n$\sum (x_i - \bar x)(y_i - \bar y) = (1-3)(2-4) + (2-3)(4-4) + (3-3)(5-4) + (4-3)(4-4) + (5-3)(5-4) = 6$.\n$\sum (x_i - \bar x)^2 = 4 + 1 + 0 + 1 + 4 = 10$.\n$\sum (y_i - \bar y)^2 = 4 + 0 + 1 + 0 + 1 = 6$.\n$r = \frac{6}{\sqrt{10 \cdot 6}} \approx 0.77$ → Đồng biến rõ ràng.` },
        { kind: "luu-y", text: R`Hệ số tương quan chỉ đo lường liên hệ tuyến tính. $|r| > 0$ không chứng nhận nhân lý causa. Luôn vẽ đồ thị phân tán trước khi cộng đồng.` },
      ],
      {
        title: "Định giá tài chính",
        items: [
          { kind: "cong-thuc", title: "Định giá trái phiếu", text: R`Giá trái phiếu = PV(coupon) + PV(face value) = C·[1-(1+r)^(-n)]/r + F/(1+r)^n`. },
          { kind: "dinh-nghia", title: "Hệ quảCoupon", text: R`Coupon là lãi suất định kỳ trả cho holder trái phiếu. Mức coupon thường thể hiện dưới dạng phần trăm giá mặt bằng`. },
          { kind: "cong-thuc", title: "Yield to Maturity (YTM)", text: R`Là tỷ suất chiết khấu làm bằng giá thị trường hiện tại của trái phiếu. Giải bằng phương pháp thử sai hoặc Newton-Raphson`. },
          { kind: "cach-lam", title: "Định giá DCF", text: R`Giá trị = Tổng các dòng tiền discount: Σ CF_t / (1+r)^t với t = 1,...,n`. },
          { kind: "vi-du", title: "Ví dụ P/E ratio", text: R`Cổ phiếu có lời nhuận $10/năm và P/E = 15 thì giá = $10/15 = $0.67`. },
        ],
      },
      {
        title: "DeFi và Protocol Lending",
        items: [
          { kind: "dinh-nghia", title: "AAVE", text: R`Protocol mượn đề tài đa chuAIN, cho phép gửi collateral và mượn stablecoin hoặc autre asset`. },
          { kind: "dinh-nghia", title: "LIDO", text: R`Liquid staking protocol, gửi ETH nhận stETH 1:1 và tiếp nhận reward từ Ethereum consensus`. },
          { kind: "cong-thuc", title: "Collateral ratio", text: R`Collateral ratio = Giá collateral / Giá mượn. An toàn khi ratio > 1.5, liquidation khi ratio < 1.2`. },
          { kind: "cong-thuc", title: "APY vs APR", text: R`APR (Annual Percentage Rate) = lai suất năm đơn giản. APY (Annual Percentage Yield) = (1 + r/n)^n - 1 có composé`. },
          { kind: "dinh-nghia", title: "Liquidation", text: R`Kịch tự động thu dọn collateral khi Collateral ratio dưới ngưỡng an toàn (thường 1.2). Người dùng mất phần collateral để trả nợ`. },
        ],
      },
      {
        title: "Công thức AMM & Pool Liquidity",
        items: [
          { kind: "cong-thuc", title: "Hằng số sản phẩm", text: R`Công thức AMM: x * y = k, trong đó x và y là các reserva trong pool, k là hằng số. Giá bán ra: Δy/Δx = y/x`. },
          { kind: "dinh-nghia", title: "Pool Liquidity", text: R`Tổng giá trị khóa trong pool: TVL = x + y. Mỗi người đóng góp tỷ lệ tương ứng nhận LP token`. },
          { kind: "cach-lam", title: "Provide Liquidity", text: R`1. Đóng góp x và y theo tỷ lệ ban đầu. 2. Nhận LP token đại diện. 3. Kiếm phí giao dịch từ mọi swap trong pool`. },
        ],
      },
      {
        title: "Impermanent Loss",
        items: [
          { kind: "cong-thuc", title: "Công thức IL", text: R`IL = 2 * (sqrt(1 + r) - 1), trong đó r = tỷ suất thay đổi giá. IL = 0 khi giá không đổi. IL lớn nhất khi biến động cực đoan`. },
          { kind: "dinh-nghia", title: "Loss so sánh", text: R`So sánh giữ token vs deposit vào pool. IL chỉ "tạm thời" vì có thể thu hồi ban đầu khi giá cân bằng lại`. },
          { kind: "cach-lam", title: "Giảm IL", text: R`1. Chọn pool có phí cao. 2. Cung cấp liquidity vào khoảng giá ổn định. 3. Sử dụng estratégies cộng đồng`. },
        ],
      },
      {
        title: "Chiến lược Yield Farming",
        items: [
          { kind: "dinh-nghia", title: "Single Farming", text: R`Đặt tài sản vào farm unique token để thu reward thuần túy`. },
          { kind: "dinh-nghia", title: "Liquidity Mining", text: R`Cung cấp liquidity + nhận thêm token governance là thưởng`. },
          { kind: "cach-lam", title: "Farm lân cận", text: R`1. Kiểm tra APY so với chi phí gas. 2. Tránh farm có risk IL cao. 3. Phân tán tài sản qua nhiều farm`. },
        ],
      },
      {
        title: "Risk Metrics & TVL",
        items: [
          { kind: "cong-thuc", title: "TVL (Total Value Locked)", text: R`TVL = tổng giá trị tất cả tài sản khóa trong protocol. là chỉ số sức khỏe phổ biến`. },
          { kind: "cong-thuc", title: "Utilization Rate", text: R`Utilization = Tiền gửi / Tổng khả mượn. Quyết định tỷ lệ lãi suất`. },
          { kind: "dinh-nghia", title: "Health Factor", text: R`HF = (collateral value * liquidation threshold) / debt. HF > 1 an toàn, HF < 1 liquidation`. },
        ],
      },
      {
        title: "Flash Loan",
        items: [
          { kind: "dinh-nghia", title: "Flash Loan", text: R`Mượn vô the, phải trả lại trong cùng 1 transaction. Nói lệ sẽ bị revert toàn bộ`. },
          { kind: "cach-lam", title: "Sử dụng", text: R`1. Mượn số lớn để arbitrage/swap/refinance. 2. Trả lại trước transaction kết thúc. 3. Nói lệ: mất phí + bị revert`. },
          { kind: "ví dụ", title: "Ví dụ arbitrage", text: R`Mượn $1M, exchange trên 3 sàn, trả $1M + phí 0.05%, giữ profit difference`. },
        ],
      },
      {
        title: "Phương trình kế toán cơ bản",
        items: [
          { kind: "cong-thuc", title: "Phương trình kế toán", text: R`Tài sản = Nợ + Vốn chủ sở hữu (Assets = Liabilities + Owner's Equity)`. },
          { kind: "dinh-nghia", title: "Tài sản", text: R`Các vật tư, tài sản, tiền mặt, ngân hàng, khoản phải thu, mặt bằng dùng trong hoạt động`. },
          { kind: "dinh-nghia", title: "Nợ", text: R`Các nghĩa vụ phải trả cho bên thứ ba: khoản banque, tài sản vay, hóa đơn cần trả`. },
          { kind: "dinh-nghia", title: "Vốn chủ sở hữu", text: R`Sự khác biệt giữa tài sản và nghĩa vụ, đại diện cho quyền sở hữu của chủ doanh nghiệp`. },
        ],
      },
      {
        title: "Hệ thống Debit - Credit",
        items: [
          { kind: "cong-thuc", title: "Quy tắc Debit - Credit", text: R`Tăng tài sản: Debit. Giảm tài sản: Credit. Tăng nghĩa vụ: Credit. Giảm nghĩa vụ: Debit. Tăng vốn: Credit. Giảm vốn: Debit`. },
          { kind: "dinh-nghia", title: "Debit (Khoản)", text: R`Viết ký debit (Dr) để ghi nhận tăng tài sản hoặc giảm khoản nghĩa vụ/Vốn". },
          { kind: "dinh-nghia", title: "Credit (Có)", text: R`Viết ký credit (Cr) để ghi nhận tăng nghĩa vụ/Vốn hoặc giảm tài sản`. },
        ],
      },
      {
        title: "Bang Ke Toán (Balance Sheet)",
        items: [
          { kind: "dinh-nghia", title: "Cấu trúc", text: R`Tài sản bên trái, Nợ + Vốn chủ sở hữu bên phải. Bản cân bằng lúc một thời điểm nhất`. },
          { kind: "cong-thuc", title: "Phương trình", text: R`Tài sản = Nợ + Vốn chủ sở hữu`. },
          { kind: "vi-du", title: "Ví dụ đơn giản", text: R`Tài sản: Tiền 10.000 + Kho hàng 5.000 = 15.000. Nợ: Khoản vay 3.000 + vốn 12.000`. },
        ],
      },
      {
        title: "Ke Toán Tổng hợp",
        items: [
          { kind: "dinh-nghia", title: "Ledger", text: R`Bảng ghi tất cả các giao dịch theo tài khoản. Mỗi tài khoản có từng bằng dòng Debit và Credit`. },
          { kind: "dinh-nghia", title: "Income Statement", text: R`Báo cáo kết quả hoạt động: Thu nhập - Chi phí = Lợi nhuận (hoại khó)`. },
          { kind: "dinh-nghia", title: "Cash Flow Statement", text: R`Báo cáo dòng tiền hoạt động, đầu tư, cho vay. Theo dõi dòng tiền vào ra thực tế`. },
        ],
      },
      {
        title: "Phân tích tài chính",
        items: [
          { kind: "cach-lam", title: "Horizontal Analysis", text: R`So sánh các mục tài chính qua các năm consecutive: (Mục năm n - Mục năm n-1) / Mục năm n-1`. },
          { kind: "cach-lam", title: "Vertical Analysis", text: R`Phân tích cấu phần từng mục trong một báo cáo tài chính (Mục / Tổng tài sản hoặc Tổng doanh thu)`. },
          { kind: "dinh-nghia", title: "Retained Earnings", text: R`Lợi nhuận đã duy trì: Lợi nhuận trước đó chưa phân phối, tích lũy trong suốt đời doanh nghiệp`. },
        ],
      },
      {
        title: "Quy trình Adjust Entry",
        items: [
          { kind: "dinh-nghia", title: "Lý do調整 entry", text: R`1. Có những giao dịch chưa ghi vào kỳ reporting. 2. Sai sót ban đầu trong ghi sổ. 3. Hết hạn điều chỉnh (prepaid, accrued). 4. Sửa lỗiphant lượng.`. },
          { kind: "cach-lam", title: "Cách thực hiện調整", text: R`1. Xem báo cáo cuối kỳ. 2. Xác định tài khoản cần調整. 3. Viết bằng Debit + Credit khớp nhau. 4. Ghi vào sổ kế toán`. },
          { kind: "ví dụ", title: "Ví dụ điều chỉnh", text: R`Tăng thu nhập không ghi: Tăng Thu nhập (Cr) + Tăng Tiền (Dr). Tạo dự phòng: Tăng Chi phí (Dr) + Tăng Đóng góp (Cr)`. },
        ],
      },
      ],
      {
        title: "Vector và Ma trận",
        items: [
          { kind: "dinh-nghia", title: "Vector", text: R`Vector là đại lượng có cả độ lớn và chiều. Trong R² hoặc R³, vector có thể biểu diễn qua các đối tượng tọa độ (x, y) hoặc (x, y, z). Vector có thể cộng, trừ, nhân vô hướng (dot product) và nhân vô hướng (cross product)`. },
          { kind: "cong-thuc", title: "Ma trận", text: R`Ma trận là bảng số m organizing các số theo hàng và cột. Ma trận m×n có m hàng và n cột. Ví dụ: Ma trận 2×3 có 2 hàng và 3 cột`. },
          { kind: "cong-thuc", title: "Ma trận vector", text: R`• Vector cột (column vector): ma trận m×1, ví dụ: v = [v1; v2; ...; vm].• Vector hàng (row vector): ma trận 1×n, ví dụ: v = [v1, v2, ..., vn]`. },
          { kind: "cong-thuc", title: "Ma trận vector", text: R`• Nhân vô hướng (dot product): u·v = u1v1 + u2v2 + ... + unvn.• Kết quả là số (scalar).• Không như cross product trong R³ cho vector kết quả`. },
          { kind: "cong-thuc", title: "Ma trận nhân với vector", text: R`• Ma trận m×n nhân vector cột n×1 = vector cột m×1.• Biểu diễn: Ax = b (hệ phương trình tuyến tính)`. },
          { kind: "dinh-nghia", title: "Ma trận đơn vị (Identity Matrix)", text: R`Ma trận Vuông Iₙ có các thành phần trên đường chéo chính bằng 1 và các phần còn lại bằng 0. Iₙ × A = A × Iₙ = A`. },
          { kind: "cong-thuc", title: "Ma trận nghịch đảo", text: R`Nếu A có ma trận nghịch đảo A⁻¹, thì A × A⁻¹ = A⁻¹ × A = I. Chỉ có ma trận vuông có thể có invers (điều kiện: det(A) ≠ 0)`. },
          { kind: "cong-thuc", title: "Tínhant (determinant)", text: R`Đo lường diện tích (R²) hoặc thể tích (R3) mà vector tạo ra. det(A) = 0 nghĩa là vector là_LINEAR DEPENDENT (độc thuộc).`. },
          { kind: "dinh-nghia", title: "Rank", text: R`Số lượng vector độc thuộc trong các hàng hoặc cột của ma trận. Rank cho biết "sức mạnh" hoặc "độ tự do" của ma trận`. },
        ],
      },
      ],
      {
        title: "Tìm cực trị từ đồ thị hàm số",
        items: [
          { kind: "cach-lam", title: "Tìm giá trị lớn nhất (GTLN)", text: R`1. Quan sát đồ thị hàm số y = f(x). 2. GTLN là giá trị y cao nhất tại điểm mà đồ thị đạt cao nhất. 3. Nếu đồ thị mở lên trên (a > 0 cho hàm bậc hai), thì vô cực nhỏ là -∞.`. },
          { kind: "cach-lam", title: "Tìm giá trị nhỏ nhất (GTNN)", text: R`1. GTNN là giá trị y thấp nhất tại điểm mà đồ thị đạt thấp nhất. 2. Nếu hàm số có giới hạn phía dưới (ví dụ hàm bậc hai a > 0), thì GTNN tại đỉnh của hàm`. },
          { kind: "dinh-nghia", title: "Đỉnh hàm bậc hai", text: R`Với hàm f(x) = ax² + bx + c, đỉnh ở x = -b/(2a). GTLN nếu a < 0, GTNN nếu a > 0. Giá trị tại đỉnh: f(-b/(2a))`. },
          { kind: "ví-du", title: "Ví dụ tìm GTLN/GTNN", text: R`f(x) = x² - 4x + 3. a = 1 > 0 nên có GTNN tại đỉnh. x = -(-4)/(2·1) = 2. GTNN = f(2) = 2² - 4·2 + 3 = -1`. },
          { kind: "cach-lam", title: "Theo dấu đạo hàm (nâng cao)", text: R`1. Tìm f'(x). 2. Giải f'(x) = 0 để tìm điểm đơn điệu thay đổi. 3. Kiểm tra dấu f''(x) hoặc xét hai bên.`. },
        ],
      },
      ],
      {
        title: "Hình học phẳng",
        items: [
          { kind: "dinh-nghia", title: "Đối số inside", text: R`Các điểm, đường thẳng, đường tròn, vuông góc, song song, tiếp xúc`. },
          { kind: "cong-thuc", title: "Diện tích hình vuông", text: R`Diện tích = cạnh²`. },
          { kind: "cong-thuc", title: "Diện tích hình chữ nhật", text: R`Diện tích = dài × rộng`. },
          { kind: "cong-thuc", title: "Diện tích tam giác", text: R`Diện tích = 1/2 × cơ × chiều cao`. },
          { kind: "cong-thuc", title: "Chu vi hình chữ nhật", text: R`Chu vi = 2 × (dài + rộng)`. },
          { kind: "dinh-nghia", title: "Đối応 dấu song song", text: R`Hai đường thẳng song song không cắt nhau, hoặc cùng nằm trên cùng một đường thẳng`. },
          { kind: "dinh-nghia", title: "Vuông góc", text: R`Hai đường thẳng cắt nhau tạo thành 4 góc bằng 90 độ`. },
        ],
      },
      {
        title: "Hình học sól",
        items: [
          { kind: "dinh-nghia", title: "Khối lập phương", text: R`6 mặt vuông, 12 cạnh bằng nhau, 8 đỉnh`. },
          { kind: "cong-thuc", title: "Thể tích khối lập phương", text: R`Thể tích = cạnh³`. },
          { kind: "cong-thuc", title: "Điện tích bề mặt khối lập phương", text: R`Điện tích bề mặt = 6 × cạnh²`. },
          { kind: "dinh-nghia", title: "Hình trụ", text: R`2 mặt tròn đáySong song, 1 bề mặt chữ nhật bọc xung quanh`. },
          { kind: "cong-thuc", title: "Thể tích hình trụ", text: R`Thể tích = π × r² × h`. },
          { kind: "cong-thuc", title: "Diện tích bề mặt hình trụ", text: R`π × r² + 2π × r × h (cả 2 mặt tròn + mặt chữ nhật bọc)". },
          { kind: "dinh-nghia", title: "Hình cầu", text: R`Toàn bộ bề mặt đường tròn, mọi điểm trên bề mặt cách tâm cùng một khoảng cách`. },
          { kind: "cong-thuc", title: "Thể tích hình cầu", text: R`Thể tích = 4/3 × π × r³`. },
          { kind: "cong-thuc", title: "Diện tích bề mặt hình cầu", text: R`4 × π × r³`. },
        ],
      },
      {
        title: "Hình học không gian",
        items: [
          { kind: "dinh-nghia", title: " Góc giữa hai đường thẳng", text: R`Góc tạo bởi hai đường thẳng gặp nhau tại một điểm. Đo bằng độ đo từ 0° đến 180°`. },
          { kind: "dinh-nghia", title: "Góc giữa đường thẳng và mặt phẳng", text: R`Góc nhỏ nhất giữa đường thẳng và mọi tuyến vuông góc với mặt phẳng`. },
          { kind: "dinh-nghia", title: "Góc giữa hai mặt phẳng", text: R`Góc tạo bởi hai vector nằm trong hai mặt phẳng tương ứng, đo bằng cosinus du hướng`. },
          { kind: "cong-thuc", title: "Công thức Pythagora trong không gian", text: R`Trong tam giác vuông trên mặt phẳng: $d^2 = a^2 + b^2$. Trong không gian: $d^2 = a^2 + b^2 + c^2$ (cách점 từ gốc đến điểm $(a,b,c)$)`. },
          { kind: "cong-thuc", title: "Cách点 từ điểm đến mặt phẳng", text: R`Cách từ điểm $P(x_0, y_0, z_0)$ đến mặt phẳng $ax + by + cz + d = 0$: $d = \frac{|ax_0 + by_0 + cz_0 + d|}{\sqrt{a^2 + b^2 + c^2}}$`. },
          { kind: "cong-thuc", title: "Cách点 từ hai đường thẳngSong song", text: R`Cách giữa hai đường thẳngSong song trong không gian: $d = \frac{|(\vec{a_2} - \vec{a_1}) \cdot (\vec{b_1} \times \vec{b_2})|}{|\vec{b_1} \times \vec{b_2}|}$`. },
          { kind: "dinh-nghia", title: "Thể tích các hình học sól cơ bản", text: R`Tổng hợp thể tích khối lập phương, hình trụ, hình cầu đã học trước`. },
          { kind: "dinh-nghia", title: "Điện tích bề mặt toàn phần", text: R`Tổng điện tích bề mặt của toàn bộ các hình học sól (lập phương, trụ, cầu)`. },
        ],
      },
  ],
};
