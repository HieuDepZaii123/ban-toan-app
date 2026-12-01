import type { NoteBook } from "./types.ts";
import { note } from "./types.ts";

const R = String.raw;

/** Lời giải thích cho các bài lớp 10 và 11 chi tiết (lop1011extra.ts). */
export const thpt1011Notes: NoteBook = {
  "10/tap-xac-dinh": note(
    R`Phép chia cho $0$ và căn bậc hai của số âm không có nghĩa trong số thực, nên mỗi biểu thức đặt ra một điều kiện cho $x$. Tập xác định là phần chung của mọi điều kiện đó.`,
    R`Quên rằng biểu thức dưới căn ở mẫu phải dương chứ không chỉ không âm, nên nhận nhầm giá trị làm mẫu bằng $0$.`,
  ),
  "10/chan-le": note(
    R`Thay $x$ bằng $-x$ là phép đối xứng qua trục tung. Nếu giá trị không đổi thì đồ thị đối xứng qua trục tung, còn nếu đổi dấu thì đồ thị đối xứng qua gốc tọa độ.`,
    R`Kết luận từ một giá trị cụ thể. Một cặp giá trị chỉ đủ để loại tính chất, còn để khẳng định phải chứng minh cho mọi $x$ và kiểm tra tập xác định đối xứng.`,
  ),
  "10/tinh-tien-do-thi": note(
    R`Điểm $(x;\ y)$ thuộc đồ thị mới $y=f(x-b)$ khi $(x-b;\ y)$ thuộc đồ thị cũ, nên mọi điểm dịch sang phải $b$ đơn vị. Cộng $a$ vào $f$ làm mọi tung độ tăng $a$.`,
    R`Nhầm chiều của phép tịnh tiến ngang: $f(x+1)$ dịch sang trái chứ không sang phải, vì dấu trong ngoặc ngược với chiều dịch.`,
  ),
  "10/don-dieu-bac-hai": note(
    R`Parabol đối xứng qua đường thẳng đi qua đỉnh nên chiều biến thiên đổi ở hoành độ đỉnh. Với $a>0$ đỉnh là điểm thấp nhất, nên hai bên đỉnh giá trị đều tăng khi ra xa đỉnh.`,
    R`Nhầm dấu của hoành độ đỉnh $-\frac{b}{2a}$, hoặc quên xét dấu của $a$ khi kết luận đồng biến hay nghịch biến.`,
  ),
  "10/toa-do-vt": note(
    R`Vectơ chỉ phụ thuộc hiệu của hai điểm, nên lấy tọa độ điểm cuối trừ điểm đầu. Các phép cộng và nhân với số được làm trên từng tọa độ độc lập.`,
    R`Nhầm $\overrightarrow{AB}$ với $\overrightarrow{BA}$ nên ra tọa độ đối nhau, hoặc cộng độ dài hai vectơ thay vì cộng tọa độ khi tính độ dài của tổng.`,
  ),
  "10/trung-diem-trong-tam": note(
    R`Trung điểm là điểm chia đoạn thành hai phần bằng nhau nên tọa độ là trung bình cộng. Trọng tâm cân bằng ba điểm nên tọa độ là trung bình cộng của ba tọa độ.`,
    R`Nhầm thứ tự khi tìm đầu mút còn lại từ trung điểm: phải lấy $B=2M-A$ chứ không phải $M-A$, và không dùng công thức chia $2$ cho trọng tâm.`,
  ),
  "10/goc-hai-vt": note(
    R`Tích vô hướng đo mức hai vectơ cùng hướng: bằng tích hai độ dài nhân với $\cos\varphi$. Biết tích vô hướng và độ dài thì suy ra góc, và tích vô hướng bằng $0$ nghĩa là góc vuông.`,
    R`Quên chia cho tích hai độ dài khi tính $\cos\varphi$, hoặc quên căn bậc hai khi tính độ dài.`,
  ),
  "10/dk-song-song-vuong": note(
    R`Hai vectơ cùng phương khi các tọa độ tỉ lệ, tức định thức $x_1y_2-x_2y_1$ bằng $0$. Vuông góc khi tích vô hướng bằng $0$, nên hai điều kiện dùng hai biểu thức khác nhau.`,
    R`Nhầm điều kiện cùng phương với điều kiện vuông góc, vì cả hai đều dẫn tới một biểu thức bằng $0$ nhưng biểu thức khác nhau.`,
  ),
  "11/pt-asin-bcos": note(
    R`Khai triển $\sin(x+\alpha)=\sin x\cos\alpha+\cos x\sin\alpha$ cho thấy $a\sin x+b\cos x=\sqrt{a^2+b^2}\sin(x+\alpha)$. Giá trị lớn nhất của vế trái là $\sqrt{a^2+b^2}$, nên $c$ không được vượt quá số đó.`,
    R`Quên kiểm tra điều kiện $c^2\le a^2+b^2$ rồi vẫn giải. Khi $c^2>a^2+b^2$ phương trình vô nghiệm dù phép biến đổi vẫn làm được.`,
  ),
  "11/pt-bac-hai-lg": note(
    R`Mọi giá trị của $\sin x$ và $\cos x$ nằm trong $[-1;\ 1]$, nên chỉ nghiệm $t$ trong đoạn này mới ứng với một giá trị $x$ nào đó.`,
    R`Giữ lại nghiệm $t$ nằm ngoài $[-1;\ 1]$ rồi giải $\sin x=t$, hoặc quên giải tiếp phương trình lượng giác cơ bản sau khi tìm $t$.`,
  ),
  "11/nghiem-trong-khoang": note(
    R`Mỗi lần $k$ tăng $1$ thì nghiệm tăng một chu kỳ, nên chỉ vài giá trị của $k$ đưa nghiệm vào đúng khoảng. Thử các $k$ liền kề rồi dừng khi nghiệm vượt ra ngoài khoảng.`,
    R`Chỉ lấy một họ nghiệm mà bỏ họ thứ hai, hoặc lấy nghiệm nằm đúng đầu mút khi khoảng là khoảng mở.`,
  ),
  "11/gtln-lg": note(
    R`Biểu thức $a\sin x+b\cos x$ là tích vô hướng của hai vectơ, và theo bất đẳng thức Cauchy–Schwarz trị tuyệt đối của nó không vượt quá tích hai độ dài. Dấu bằng đạt được ở một giá trị $x$ nào đó.`,
    R`Cho rằng giá trị lớn nhất là $|a|+|b|$, vì hai hàm $\sin x$ và $\cos x$ không đạt giá trị lớn nhất cùng lúc.`,
  ),
  "11/pt-mu-an-phu": note(
    R`Viết $a^{2x}=(a^x)^2$ đưa phương trình về bậc hai theo $t=a^x$. Vì lũy thừa của cơ số dương luôn dương nên nghiệm $t\le0$ không ứng với giá trị $x$ nào.`,
    R`Giữ lại nghiệm $t$ âm rồi giải $a^x=t$ ra vô nghĩa, hoặc dừng lại ở $t$ mà quên tìm $x$.`,
  ),
  "11/bpt-log-dk": note(
    R`Logarit chỉ xác định cho số dương, nên điều kiện đi trước mọi phép biến đổi. Hàm logarit đồng biến khi cơ số lớn hơn $1$ nên bỏ logarit không đổi chiều dấu.`,
    R`Bỏ qua điều kiện xác định, hoặc quên đổi chiều bất đẳng thức khi cơ số nằm giữa $0$ và $1$.`,
  ),
  "11/ung-dung-mu-log": note(
    R`Lấy logarit hai vế biến bất phương trình mũ thành bất phương trình bậc nhất theo $n$, và hàm logarit đồng biến nên giữ nguyên chiều. Số kỳ là số nguyên nên phải làm tròn lên.`,
    R`Làm tròn xuống hoặc làm tròn gần nhất, nên số tiền thực tế chưa đạt mục tiêu ở kỳ vừa tìm được.`,
  ),
  "11/so-sanh-mu-log": note(
    R`Hàm mũ và logarit cùng cơ số là hai hàm ngược nhau và cùng chiều biến thiên. Biết chiều biến thiên thì so sánh hai giá trị bằng cách so sánh hai đối số.`,
    R`Quên rằng cơ số nằm giữa $0$ và $1$ làm đổi chiều so sánh, hoặc nhầm $\log_ab$ với $\log_ba$.`,
  ),
  "10/vi-tri-hai-dt": note(
    R`Hai đường thẳng có pháp tuyến không cùng phương thì cắt nhau đúng một điểm. Khi hai pháp tuyến cùng phương, hai đường hoặc không có điểm chung hoặc trùng nhau, và một điểm thử phân biệt hai trường hợp.`,
    R`Kết luận song song chỉ vì định thức bằng $0$ mà quên kiểm tra trùng nhau, hoặc nhân sai hệ số khi so sánh tỉ lệ ba hệ số.`,
  ),
  "10/goc-hai-dt": note(
    R`Góc giữa hai đường thẳng bằng góc giữa hai pháp tuyến hoặc bù với nó. Lấy trị tuyệt đối của tích vô hướng để luôn được góc không tù.`,
    R`Bỏ trị tuyệt đối nên ra góc tù cho hai đường thẳng, hoặc dùng chỉ phương của một đường và pháp tuyến của đường kia.`,
  ),
  "10/kc-hai-song-song": note(
    R`Khoảng cách giữa hai đường song song bằng khoảng cách từ một điểm bất kì của đường này đến đường kia. Khi cùng hệ số $a$ và $b$, điều đó rút gọn thành hiệu hai hằng số chia cho độ dài pháp tuyến.`,
    R`Dùng công thức khi hai phương trình chưa có cùng hệ số $a$, $b$, chẳng hạn $x+y-2=0$ và $2x+2y+3=0$. Phải đưa về cùng hệ số trước.`,
  ),
  "10/lap-pt-dt": note(
    R`Đường song song giữ nguyên pháp tuyến, nên chỉ còn hằng số chưa biết và một điểm đủ để tìm nó. Đường vuông góc dùng chỉ phương của đường kia làm pháp tuyến.`,
    R`Nhầm pháp tuyến với chỉ phương khi viết đường vuông góc, hoặc quên đổi dấu hằng số khi chuyển từ dạng $a(x-x_0)+b(y-y_0)=0$ sang $ax+by+c=0$.`,
  ),
  "10/so-trung-binh": note(
    R`Số trung bình là tổng chia cho cỡ mẫu, và mỗi giá trị lặp lại được tính bằng tần số của nó. Biết số trung bình và cỡ mẫu thì suy ra tổng, rồi tìm được giá trị thêm hoặc bớt.`,
    R`Chia cho số giá trị khác nhau thay vì cỡ mẫu, hoặc khi thêm một giá trị vẫn dùng cỡ mẫu cũ để tính trung bình mới.`,
  ),
  "10/so-ngoai-le": note(
    R`Khoảng tứ phân vị chứa nửa số liệu ở giữa, nên các giá trị cách xa nó hơn một lần rưỡi bề rộng ấy là bất thường so với phần lớn mẫu. Ta dùng tứ phân vị vì chúng ít bị ảnh hưởng bởi chính các giá trị cực đoan.`,
    R`Tính cận bằng độ lệch chuẩn thay vì khoảng tứ phân vị, hoặc cho rằng giá trị ngoại lệ luôn là dữ liệu sai nên có thể bỏ ngay.`,
  ),
  "11/phep-chieu-ss": note(
    R`Phép chiếu song song biến các đường song song thành đường song song và giữ tỉ số trên mỗi đường, nên giữ trung điểm. Nó không giữ độ dài hay góc vì các đường chiếu nghiêng so với mặt phẳng.`,
    R`Cho rằng hình chiếu của góc vuông vẫn vuông, hoặc của đoạn bằng nhau trên hai đường không song song vẫn bằng nhau. Chỉ tỉ số trên cùng đường hoặc đường song song được giữ.`,
  ),
  "11/hinh-hop-11": note(
    R`Đường chéo đáy và chiều cao là hai cạnh góc vuông của một tam giác vuông có đường chéo hình hộp là cạnh huyền. Áp dụng Pi-ta-go hai lần cho công thức $\sqrt{a^2+b^2+c^2}$.`,
    R`Dùng công thức đường chéo hình lập phương $a\sqrt3$ cho hình hộp chữ nhật không đều, hoặc tính diện tích toàn phần thiếu hệ số $2$.`,
  ),
  "12/quy-tac-vecto-kg": note(
    R`Mỗi quy tắc cộng chỉ là cách đi từ điểm đầu đến điểm cuối qua các điểm trung gian, và kết quả không phụ thuộc đường đi. Hình hộp có ba cạnh xuất phát từ một đỉnh, nên tổng ba vectơ đó là đường chéo qua đỉnh ấy.`,
    R`Cộng hai vectơ mà điểm cuối vectơ đầu không trùng điểm đầu vectơ sau, hoặc dùng quy tắc hình hộp cho ba vectơ không cùng xuất phát từ một đỉnh.`,
  ),
  "12/phan-tich-vecto": note(
    R`Ba cạnh của hình hộp là ba vectơ không đồng phẳng nên làm cơ sở, và mọi vectơ đi từ đỉnh này đến đỉnh khác là một đường đi dọc cạnh. Đổi chiều một cạnh đổi dấu hệ số tương ứng.`,
    R`Quên đổi dấu khi đi ngược chiều cạnh, như viết $\overrightarrow{BA}=\vec a$, hoặc bỏ sót hệ số $\frac12$ khi đi tới trung điểm.`,
  ),
  "12/tich-vo-huong-hinh": note(
    R`Tích vô hướng đo mức hai vectơ cùng hướng, bằng tích hai độ dài nhân $\cos\varphi$. Bình phương độ dài của tổng khai triển như bình phương một tổng, và số hạng giữa chính là tích vô hướng.`,
    R`Lấy góc của hai đoạn thẳng thay cho góc của hai vectơ. Khi hai vectơ không cùng điểm đầu phải tịnh tiến về cùng một điểm trước.`,
  ),
  "12/dong-phang-3-vecto": note(
    R`Nếu $\vec c=m\vec a+n\vec b$ thì $\vec c$ nằm trong mặt phẳng của $\vec a$ và $\vec b$, nên ba vectơ cùng nằm trong một mặt phẳng. Ngược lại ba cạnh của hình hộp không đồng phẳng.`,
    R`Dùng điều kiện $\vec c=m\vec a+n\vec b$ khi $\vec a$ và $\vec b$ cùng phương rồi không tìm được $m$, $n$, dù ba vectơ vẫn đồng phẳng. Điều kiện này chỉ dùng khi $\vec a$ và $\vec b$ không cùng phương.`,
  ),
  "11/goc-hai-dt-cheo": note(
    R`Góc giữa hai đường thẳng chỉ phụ thuộc phương của chúng, nên tịnh tiến một đường thẳng cắt đường kia mà không đổi góc. Dùng vectơ chỉ phương cho công thức gọn và không cần dựng hình.`,
    R`Bỏ trị tuyệt đối nên ra góc tù, hoặc lấy góc giữa hai vectơ nối các đỉnh thay cho góc giữa hai đường thẳng.`,
  ),
  "11/goc-duong-mat-11": note(
    R`Hình chiếu vuông góc của đường thẳng lên mặt phẳng là đường thẳng gần nhất với nó, nên góc giữa đường và hình chiếu là góc nhỏ nhất giữa đường và mặt. Tam giác vuông tạo bởi đường, hình chiếu và đường vuông góc cho tỉ số lượng giác.`,
    R`Dùng cos thay cho sin khi biết khoảng cách từ điểm đến mặt phẳng, hoặc lấy góc giữa đường và đường vuông góc với mặt phẳng.`,
  ),
  "11/goc-nhi-dien-11": note(
    R`Đường thẳng trong mỗi mặt vuông góc với giao tuyến tại cùng một điểm cho góc phẳng của nhị diện. Nếu đường vuông góc với mặt phẳng kia nằm trong mặt thứ nhất thì hai mặt vuông góc nhau.`,
    R`Lấy góc giữa hai cạnh bất kì của hai mặt thay vì góc giữa hai đường cùng vuông góc với giao tuyến.`,
  ),
  "11/kc-diem-duong": note(
    R`Hai cách tính diện tích tam giác, nửa tích hai cạnh góc vuông và nửa đáy nhân đường cao, bằng nhau nên đường cao bằng tích hai cạnh góc vuông chia cạnh huyền. Khoảng cách luôn đo theo đường vuông góc.`,
    R`Lấy độ dài một cạnh nghiêng thay cho đường vuông góc, hoặc quên chia cho cạnh huyền khi dùng công thức đường cao.`,
  ),
  "11/kc-song-song-kg": note(
    R`Mọi điểm của đường thẳng song song với mặt phẳng cách mặt phẳng một khoảng như nhau, và mọi điểm của mặt phẳng này cách mặt phẳng song song với nó một khoảng như nhau. Vì vậy chỉ cần chọn điểm thuận tiện.`,
    R`Chọn điểm rồi tính khoảng cách đến một mặt phẳng không phải mặt phẳng cần tìm, hoặc không chứng minh được hạ vuông góc xuống đúng mặt phẳng.`,
  ),
  "11/kc-cheo-nhau": note(
    R`Hai đường chéo nhau có đúng một đoạn vuông góc chung, và nó bằng khoảng cách giữa đường này và mặt phẳng chứa đường kia song song với nó. Khi một đường vuông góc mặt phẳng chứa đường kia, chiếu đường đó thành một điểm.`,
    R`Lấy khoảng cách giữa hai điểm bất kì của hai đường thay cho độ dài đoạn vuông góc chung, hoặc quên chiếu về cùng một mặt phẳng.`,
  ),
  "11/thales-kg": note(
    R`Các mặt phẳng song song cắt hai đường thẳng tạo ra các tam giác đồng dạng, nên các cặp đoạn tương ứng cùng tỉ lệ. Chọn đúng cặp đoạn tương ứng, đo từ cùng một phía.`,
    R`Viết sai thứ tự đoạn thẳng trong tỉ lệ thức, chẳng hạn $\frac{SM}{MA}$ thay cho $\frac{SM}{SA}$ khi tính $MN$.`,
  ),
  "11/thiet-dien-ss": note(
    R`Mặt phẳng song song với đáy cắt hình chóp thành hình đồng dạng với đáy, và hình chóp nhỏ đồng dạng với hình chóp lớn. Độ dài nhân $k$, diện tích nhân $k^2$ và thể tích nhân $k^3$.`,
    R`Dùng $k$ thay cho $k^2$ khi tính diện tích, hoặc quên rằng tỉ số $k$ được tính từ đỉnh chứ không từ đáy.`,
  ),
  "11/vi-tri-tuong-doi-kg": note(
    R`Trong không gian hai đường thẳng không có điểm chung vẫn có thể không song song, vì chúng có thể không cùng nằm trong một mặt phẳng. Chỉ khi đồng phẳng mới chia thành cắt nhau hoặc song song.`,
    R`Cho rằng hai đường không cắt nhau thì song song, như trong hình phẳng. Phải kiểm tra thêm hai đường có cùng nằm trong một mặt phẳng hay không.`,
  ),
  "11/giao-tuyen": note(
    R`Hai điểm phân biệt xác định một đường thẳng, nên hai điểm chung của hai mặt phẳng xác định giao tuyến. Khi hai mặt phẳng chứa hai đường song song, giao tuyến không thể cắt chúng nên phải song song với chúng.`,
    R`Tìm được một điểm chung rồi vội vẽ giao tuyến, hoặc nhầm hai đường chéo của hình thang với hai đường chéo của hình bình hành khi tìm điểm chung.`,
  ),
  "11/thiet-dien": note(
    R`Mỗi mặt của khối cắt mặt phẳng theo một đoạn thẳng, nên thiết diện là đa giác có số cạnh không vượt quá số mặt của khối. Mặt phẳng song song với đáy giữ nguyên hình dạng và chỉ đổi tỉ lệ.`,
    R`Quên nối các điểm cùng nằm trên một mặt, hoặc tính diện tích thiết diện song song với đáy bằng tỉ số $k$ thay cho $k^2$.`,
  ),
  "11/hinh-chop-deu": note(
    R`Chân đường cao trùng tâm đáy đều nên khoảng cách từ chân đường cao đến mọi đỉnh đáy bằng nhau. Do đó mọi cạnh bên bằng nhau và tam giác vuông $SOA$ cho chiều cao qua cạnh bên.`,
    R`Nhầm trung đoạn, đường cao của mặt bên, với cạnh bên, hoặc dùng cạnh đáy thay cho nửa đường chéo khi tính chiều cao của hình chóp tứ giác đều.`,
  ),
  "11/song-song": note(
    R`Đường thẳng song song với một đường của mặt phẳng không thể cắt mặt phẳng, vì giao điểm sẽ phải nằm trên đường của mặt phẳng mà nó không cắt. Vì vậy chỉ cần một đường của mặt phẳng.`,
    R`Quên kiểm tra đường thẳng không nằm trong mặt phẳng. Đường nằm trong mặt phẳng song song với nhiều đường của nó nhưng không gọi là song song với mặt phẳng.`,
  ),
  "11/vuong-goc": note(
    R`Đường vuông góc với mặt phẳng thì vuông góc với mọi đường của mặt phẳng đi qua chân của nó, và định lí ba đường vuông góc mở rộng điều đó cho mọi đường trong mặt phẳng. Vì vậy chỉ cần hai đường cắt nhau.`,
    R`Chỉ chứng minh vuông góc với một đường của mặt phẳng rồi kết luận sớm. Cần hai đường cắt nhau, không phải hai đường song song.`,
  ),
  "10/elip-tieu-diem": note(
    R`Elip là tập hợp các điểm có tổng khoảng cách đến hai tiêu điểm bằng $2a$, nên hệ thức $c^2=a^2-b^2$ cho biết tiêu điểm nằm gần tâm hơn đỉnh và tâm sai luôn nhỏ hơn $1$.`,
    R`Dùng $c^2=a^2+b^2$ như hypebol, hoặc quên kiểm tra mẫu nào lớn hơn nên đặt tiêu điểm sai trục.`,
  ),
  "10/hypebol-tieu-diem": note(
    R`Hypebol là tập hợp các điểm có hiệu khoảng cách đến hai tiêu điểm bằng $2a$ về giá trị tuyệt đối, nên $c$ lớn hơn $a$ và tâm sai luôn lớn hơn $1$. Hai tiệm cận là hai đường mà nhánh hypebol tiến sát khi đi ra xa.`,
    R`Dùng dấu trừ trong $c^2=a^2+b^2$, hoặc lấy hệ số góc tiệm cận là $\frac{a}{b}$ thay cho $\frac{b}{a}$.`,
  ),
  "10/parabol-chuan": note(
    R`Parabol là tập hợp các điểm cách đều tiêu điểm và đường chuẩn, nên khoảng cách đến tiêu điểm đổi thành khoảng cách đến một đường thẳng, dễ tính hơn nhiều.`,
    R`Nhầm $p$ với $2p$ khi đọc phương trình, hoặc đặt tiêu điểm trên trục hoành cho parabol $x^2=2py$.`,
  ),
  "10/lap-pt-conic": note(
    R`Mỗi phương trình chính tắc chỉ có hai số cần tìm, nên hai điều kiện độc lập là đủ; tâm sai và tiệm cận chỉ giúp đổi điều kiện về $a$, $b$ hoặc $c$.`,
    R`Quên rằng $a$ là bán trục chứ không phải độ dài cả trục, nên trục lớn $10$ cho $a=5$ chứ không phải $a=10$.`,
  ),
  "10/vtt-dt-tron": note(
    R`Khoảng cách từ tâm đến đường thẳng cho biết đường thẳng cách tâm bao xa, nên so sánh nó với bán kính là đủ để biết đường thẳng không cắt, tiếp xúc hay cắt đường tròn; nửa dây cung, khoảng cách và bán kính tạo thành một tam giác vuông.`,
    R`So khoảng cách với đường kính thay cho bán kính, hoặc quên trị tuyệt đối ở tử số của công thức khoảng cách.`,
  ),
  "10/tiep-tuyen-tron": note(
    R`Tiếp tuyến vuông góc với bán kính tại tiếp điểm nên pháp tuyến của nó cho sẵn; với điểm ngoài đường tròn, điều kiện tiếp xúc thành một phương trình theo hệ số góc có tối đa hai nghiệm.`,
    R`Quên đường thẳng đứng khi dùng hệ số góc, hoặc chỉ lấy nghiệm dương nên mất một trong hai tiếp tuyến.`,
  ),
  "10/hai-duong-tron": note(
    R`Hai đường tròn chạm nhau khi khoảng cách hai tâm bằng tổng hoặc hiệu hai bán kính, nên vị trí tương đối được quyết định bởi việc so một số với hai mốc.`,
    R`Dùng tổng hai bán kính cho trường hợp tiếp xúc trong, hoặc quên rằng hai đường tròn cùng bán kính khác nhau không thể tiếp xúc trong.`,
  ),
  "11/ty-so-the-tich": note(
    R`Thể tích khối chóp tam giác bằng một phần sáu giá trị tuyệt đối của tích hỗn tạp ba vectơ cạnh từ đỉnh, nên khi ba vectơ nhân với ba tỉ số thì thể tích nhân với tích ba tỉ số; mọi chóp đáy tứ giác chia được thành các chóp tam giác.`,
    R`Lấy tỉ số cạnh tính từ đáy thay vì từ đỉnh $S$, hoặc dùng công thức tích ba tỉ số khi hai khối không chung đỉnh.`,
  ),
  "10/duong-tron-3-diem": note(
    R`Dạng khai triển có ba số tự do, và một đường tròn được xác định bởi ba điểm, nên ba phép thế cho đúng ba phương trình cần thiết; điều kiện $a^2+b^2-c>0$ chỉ bảo đảm bán kính là số thực dương.`,
    R`Đọc tâm là $(-a;\ -b)$ vì thấy dấu trừ, hoặc quên kiểm tra $a^2+b^2-c$ dương trước khi gọi đó là đường tròn.`,
  ),
  "10/dien-tich-heron": note(
    R`Mọi công thức đều biểu diễn cùng một diện tích theo cách khác nhau, nên một bài thường cần một công thức để tìm $S$ và công thức khác để đổi $S$ thành $r$ hoặc $R$; định lí côsin cho góc mà công thức Heron không cho.`,
    R`Dùng chu vi thay cho nửa chu vi trong công thức Heron, hoặc tính góc đối diện nhầm cạnh trong định lí côsin.`,
  ),
  "10/bpt-tham-so": note(
    R`Parabol quay lên mà không cắt trục hoành thì nằm hẳn trên trục, parabol quay xuống mà không vượt qua trục thì nằm hẳn dưới trục, nên dấu của $a$ và dấu của $\Delta$ quyết định bất phương trình có đúng với mọi $x$ hay không.`,
    R`Quên trường hợp $a=0$, hoặc dùng $\Delta<0$ khi bất phương trình không ngặt và dấu bằng được phép xảy ra.`,
  ),
  "10/menh-de-luong-tu": note(
    R`Một phản ví dụ đủ để bác bỏ mệnh đề "với mọi", còn một ví dụ đủ để chứng minh mệnh đề "tồn tại"; sự bất đối xứng này là lý do phủ định đổi chỗ hai lượng từ.`,
    R`Chỉ phủ định phần bên trong mà giữ nguyên lượng từ, hoặc cho rằng mệnh đề kéo theo sai khi mệnh đề đảo của nó sai.`,
  ),
  "10/dinh-li-cosin": note(
    R`Định lí côsin là định lí Pi-ta-go cộng thêm một số hạng phụ thuộc góc, cho biết tam giác lệch khỏi tam giác vuông bao nhiêu; công thức trung tuyến suy ra từ việc áp dụng nó hai lần.`,
    R`Dùng góc không xen giữa hai cạnh đã cho, hoặc quên dấu trừ trước $2bc\cos A$ khi góc tù.`,
  ),
  "10/quy-tac-vecto-mp": note(
    R`Mỗi quy tắc nói rằng các vectơ nối đuôi nhau cộng lại bằng vectơ từ đuôi đầu tiên đến đầu cuối cùng, nên một tổng dài rút gọn được bằng cách nối các điểm liên tiếp; hệ thức trung điểm và trọng tâm cùng ý này.`,
    R`Nối các vectơ không nối đuôi nhau, hoặc đảo thứ tự ở quy tắc hiệu và ra $\overrightarrow{BC}$ thay cho $\overrightarrow{CB}$.`,
  ),
  "10/so-gan-dung-quy-tron": note(
    R`Quy tròn làm số lệch nhiều nhất nửa đơn vị của hàng giữ lại, nên nửa đơn vị đó là độ chính xác; sai số tương đối so độ bất định này với độ lớn của chính số đó.`,
    R`Lấy cả đơn vị của hàng làm độ chính xác thay cho nửa đơn vị, hoặc chia độ chính xác cho số đúng thay cho số gần đúng.`,
  ),
  "10/ung-dung-conic": note(
    R`Mọi ứng dụng đều quy về đọc một số đo thành tọa độ rồi dùng phương trình chính tắc, nên ý nghĩa vật lý, tiêu điểm là nơi tín hiệu hội tụ, đến thẳng từ hình học của đường conic.`,
    R`Đặt đỉnh parabol sai chỗ làm độ sâu và nửa bề rộng đổi vai trò, hoặc lấy cả bề rộng miệng thay cho nửa bề rộng.`,
  ),
  "10/vdc-bac-hai-10": note(
    R`Mọi biểu thức đối xứng của hai nghiệm chỉ phụ thuộc tổng và tích, nên điều kiện về nghiệm thành phương trình theo tham số mà không cần giải phương trình bậc hai; biệt thức cho biết nghiệm có tồn tại hay không.`,
    R`Quên kiểm tra biệt thức không âm sau khi giải ra tham số, hoặc chỉ yêu cầu tổng dương cho hai nghiệm dương.`,
  ),
  "11/vdc-hinh-kg-11": note(
    R`Cả ba đại lượng nằm trong cùng một tam giác vuông nhỏ gồm đường cao, đoạn trong đáy và cạnh bên, nên một hình vẽ cho cả thể tích, góc và khoảng cách.`,
    R`Dùng cả đường chéo thay cho nửa đường chéo trong tam giác vuông, hoặc đọc góc giữa hai mặt từ cặp đường thẳng sai.`,
  ),
  "11/ung-dung-kg-11": note(
    R`Câu hỏi thực tế về mái nhà hay dây neo thực chất là câu hỏi về một tam giác vuông ẩn trong hình, nên việc chính là tìm tam giác đó và gọi đúng hai cạnh góc vuông.`,
    R`Dùng chiều cao của khối chóp thay cho trung đoạn khi tính diện tích mặt bên, hoặc dùng cả cạnh đáy thay cho nửa cạnh đáy.`,
  ),
  "10/vdc-xs-10": note(
    R`Đếm biến cố đối thường ngắn hơn nhiều so với đếm chính biến cố, nhất là khi đề nói "ít nhất một"; quy tắc phần bù biến một phân tích nhiều trường hợp thành một phép trừ.`,
    R`Đếm có thứ tự ở tử số mà không thứ tự ở mẫu số, hoặc dùng công thức khi các kết quả không đồng khả năng.`,
  ),
  "11/day-so-tq": note(
    R`Dãy số chỉ là danh sách các số được đánh chỉ số bởi $n$, nên mọi tính chất của nó đến từ việc so sánh các số hạng liên tiếp; dấu của hiệu cho biết ngay dãy tăng hay giảm.`,
    R`Đoán công thức tổng quát từ quá ít số hạng mà không kiểm lại bằng công thức truy hồi, hoặc kết luận dãy tăng chỉ từ hai số hạng đầu.`,
  ),
  "11/tong-cap-so": note(
    R`Tổng cấp số cộng bằng số số hạng nhân với trung bình của số hạng đầu và cuối vì các số hạng ghép đối xứng; tổng cấp số nhân có được bằng cách nhân tổng với công bội rồi trừ đi.`,
    R`Dùng công thức cấp số cộng cho dãy nhân với một tỉ số không đổi, hoặc quên công thức tổng cấp số nhân cần công bội khác $1$.`,
  ),
};
