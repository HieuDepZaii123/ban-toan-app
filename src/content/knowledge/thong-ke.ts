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
  ],
};
