use super::{Node, Node::*};

pub(super) static EXPLAIN_HIGH: Node = Object(&[
    ("huu-ti-bai", Object(&[
        ("why", Text("Mỗi số hữu tỉ là một phân số có tử và mẫu nguyên. Phép tính trên phân số quy về phép tính trên số nguyên, nên các quy tắc dấu vẫn giữ nguyên.")),
        ("pit", Text("Cộng tử với tử và mẫu với mẫu, như $\\frac{1}{2}+\\frac{1}{3}=\\frac{2}{5}$. Phải quy đồng mẫu trước khi cộng.")),
    ])),
    ("so-thuc", Object(&[
        ("why", Text("Căn bậc hai số học được định nghĩa là số không âm. Vì vậy $\\sqrt{9}$ chỉ bằng $3$, dù $(-3)^2$ cũng bằng $9$.")),
        ("pit", Text("Viết $\\sqrt{9}=\\pm 3$. Căn bậc hai số học chỉ lấy giá trị không âm, còn $x^2=9$ mới có hai nghiệm $\\pm 3$.")),
    ])),
    ("ti-le-thuc", Object(&[
        ("why", Text("Nhân cả hai vế của $\\frac{a}{b}=\\frac{c}{d}$ với $bd$, khác $0$, thì được $ad=bc$. Làm ngược lại cũng được, nên hai điều tương đương.")),
        ("pit", Text("Nhân thẳng hàng thay vì nhân chéo, viết $ac=bd$. Đúng là tích hai ngoại tỉ bằng tích hai trung tỉ: $ad=bc$.")),
    ])),
    ("dai-luong-ti-le", Object(&[
        ("why", Text("Tỉ lệ thuận giữ thương không đổi, nên một đại lượng tăng bao nhiêu lần thì đại lượng kia tăng bấy nhiêu lần. Tỉ lệ nghịch giữ tích không đổi, nên một tăng thì một giảm cùng số lần.")),
        ("pit", Text("Coi mọi cặp cùng tăng là tỉ lệ thuận. Phải kiểm tra thương có thật sự không đổi hay không.")),
    ])),
    ("gia-tri-bt", Object(&[
        ("why", Text("Biểu thức chỉ là phép tính có chỗ trống. Thay số vào từng chữ thì được một dãy tính bình thường.")),
        ("pit", Text("Thay số âm mà không đặt trong ngoặc, như tính $x^2$ tại $x=-3$ thành $-3^2=-9$. Đúng là $(-3)^2=9$.")),
    ])),
    ("da-thuc", Object(&[
        ("why", Text("Các đơn thức cùng số mũ là cùng một loại, như cùng đơn vị đo, nên cộng được hệ số. Nhân phân phối bảo đảm mỗi số hạng gặp mỗi số hạng đúng một lần.")),
        ("pit", Text("Cộng cả số mũ khi cộng đa thức, như $x^2+x^2=x^4$. Đúng là $2x^2$; chỉ khi nhân mới cộng số mũ.")),
    ])),
    ("tong-goc", Object(&[
        ("why", Text("Kẻ qua một đỉnh đường thẳng song song với cạnh đối diện. Ba góc của tam giác trở thành ba góc nằm liền nhau trên đường thẳng, tức góc bẹt $180^\\circ$.")),
        ("pit", Text("Trừ một góc khỏi $180^\\circ$ rồi dừng, quên góc thứ hai đã biết. Phải trừ tổng cả hai góc.")),
    ])),
    ("bang-nhau", Object(&[
        ("why", Text("Ba cạnh đã biết thì tam giác chỉ dựng được theo một hình dạng. Vì vậy hai tam giác có ba cặp cạnh bằng nhau thì trùng khít nhau.")),
        ("pit", Text("Ghép sai cặp đỉnh tương ứng khi viết tên hai tam giác bằng nhau. Thứ tự đỉnh phải khớp với các cạnh bằng nhau.")),
    ])),
    ("can-deu", Object(&[
        ("why", Text("Gấp tam giác cân theo đường cao từ đỉnh thì hai nửa trùng nhau, nên hai góc đáy bằng nhau. Tam giác đều cân theo cả ba cách, nên ba góc bằng nhau và bằng một phần ba của tổng.")),
        ("pit", Text("Nhầm góc ở đỉnh với góc ở đáy. Hai góc bằng nhau là hai góc kề với cạnh đáy.")),
    ])),
    ("doan-thang", Object(&[
        ("why", Text("Mỗi điểm ghi số liệu tại một mốc thời gian. Đoạn nối hai điểm cho thấy số liệu thay đổi thế nào giữa hai mốc đó.")),
        ("pit", Text("Đọc giá trị ở giữa một đoạn như số liệu đã đo. Chỉ các điểm đầu mút là số liệu thật.")),
    ])),
    ("quat-tron", Object(&[
        ("why", Text("Cả nhóm ứng với cả hình tròn. Một phần của nhóm thì chiếm đúng phần đó của $360^\\circ$.")),
        ("pit", Text("Dùng số đo góc như số phần trăm. Góc $90^\\circ$ ứng với $25\\%$, không phải $90\\%$.")),
    ])),
    ("xs-bien-co", Object(&[
        ("why", Text("Khi mọi kết quả có cùng cơ hội, mỗi kết quả chiếm một phần bằng nhau. Biến cố gồm bao nhiêu kết quả thì chiếm bấy nhiêu phần.")),
        ("pit", Text("Dùng công thức khi các kết quả không đồng khả năng, như coi thắng, hòa, thua là ba kết quả như nhau.")),
    ])),
    ("hop-lap-phuong-7", Object(&[
        ("why", Text("Mặt xung quanh trải phẳng thành một hình chữ nhật có chiều dài bằng chu vi đáy và chiều rộng bằng chiều cao.")),
        ("pit", Text("Tính diện tích xung quanh mà cộng thêm hai đáy. Diện tích toàn phần mới gồm cả hai đáy.")),
    ])),
    ("lang-tru-dung-7", Object(&[
        ("why", Text("Các mặt bên trải phẳng thành một hình chữ nhật dài bằng chu vi đáy. Thể tích là xếp các lớp bằng đáy chồng lên đến hết chiều cao.")),
        ("pit", Text("Lấy cạnh bên xiên làm chiều cao. Ở lăng trụ đứng, chiều cao chính là cạnh bên vuông góc với đáy.")),
    ])),
    ("binh-phuong-tong", Object(&[
        ("why", Text("Khai triển $(a+b)(a+b)$ thì mỗi số hạng nhân với mỗi số hạng: $a^2$, $ab$, $ba$ và $b^2$. Hai tích $ab$ gộp thành $2ab$.")),
        ("pit", Text("Viết $(a+b)^2=a^2+b^2$, quên hạng tử $2ab$. Thử $a=b=1$: vế trái bằng $4$, vế phải bằng $2$.")),
    ])),
    ("hieu-binh", Object(&[
        ("why", Text("Nhân $(a+b)^2$ thêm một lần với $(a+b)$ thì được khai triển lập phương. Nhân phân phối hai vế của $a^3+b^3$ cũng kiểm lại được ngay.")),
        ("pit", Text("Nhầm dấu trong $a^3-b^3=(a-b)(a^2+ab+b^2)$. Ngoặc sau mang dấu cộng ở hạng tử $ab$.")),
    ])),
    ("phan-tich", Object(&[
        ("why", Text("Phân tích là làm ngược phép nhân phân phối. Nhân các nhân tử lại thì phải ra đúng đa thức ban đầu.")),
        ("pit", Text("Dừng khi một nhân tử còn tách được, như để $x^2-4$ trong kết quả. Viết tiếp thành $(x-2)(x+2)$.")),
    ])),
    ("phan-thuc", Object(&[
        ("why", Text("Chia tử và mẫu cho cùng một nhân tử khác không thì giá trị phân thức không đổi, giống rút gọn phân số.")),
        ("pit", Text("Rút gọn số hạng thay vì nhân tử, như gạch $x$ trong $\\frac{x+1}{x}$. Chỉ gạch được nhân tử chung của cả tử và mẫu.")),
    ])),
    ("pt-bac-nhat", Object(&[
        ("why", Text("Chuyển $b$ sang vế phải rồi chia hai vế cho $a$, khác $0$. Mỗi bước giữ nguyên tập nghiệm.")),
        ("pit", Text("Chuyển vế mà không đổi dấu, như từ $2x+3=0$ viết $2x=3$. Đúng là $2x=-3$.")),
    ])),
    ("ham-bac-nhat", Object(&[
        ("why", Text("Khi $x$ tăng thêm $1$ thì $a(x+1)+b$ hơn $ax+b$ đúng $a$. Độ tăng không đổi nên đồ thị là đường thẳng.")),
        ("pit", Text("Lấy $b$ làm hệ số góc. Hệ số góc là $a$, đứng trước $x$; còn $b$ là tung độ gốc.")),
    ])),
    ("ti-so-dong-dang", Object(&[
        ("why", Text("Hai tam giác đồng dạng là cùng một hình dạng được phóng to hoặc thu nhỏ. Mọi độ dài đều nhân với cùng một số.")),
        ("pit", Text("Ghép cạnh không tương ứng khi lập tỉ số. Cạnh tương ứng là cạnh đối diện các góc bằng nhau.")),
    ])),
    ("pitago", Object(&[
        ("why", Text("Ghép bốn tam giác vuông bằng nhau trong một hình vuông lớn theo hai cách. Phần còn trống ở cách thứ nhất là hình vuông dựng trên cạnh huyền, ở cách thứ hai là hai hình vuông dựng trên hai cạnh góc vuông.")),
        ("pit", Text("Cộng bình phương rồi quên lấy căn, hoặc lấy căn từng cạnh. Với $3$ và $4$, cạnh huyền là $\\sqrt{9+16}=5$, không phải $7$.")),
    ])),
    ("binh-hanh", Object(&[
        ("why", Text("Cắt một tam giác ở một đầu hình bình hành rồi ghép sang đầu kia thì được hình chữ nhật cùng đáy và cùng chiều cao.")),
        ("pit", Text("Lấy cạnh bên làm chiều cao. Chiều cao phải vuông góc với đáy.")),
    ])),
    ("chop-deu", Object(&[
        ("why", Text("Ba hình chóp bằng nhau ghép lại được một lăng trụ cùng đáy và cùng chiều cao. Vì vậy thể tích hình chóp bằng một phần ba thể tích lăng trụ.")),
        ("pit", Text("Quên hệ số $\\frac{1}{3}$, tính thể tích hình chóp như lăng trụ.")),
    ])),
    ("chop-tu-giac-deu", Object(&[
        ("why", Text("Mỗi mặt bên là một tam giác có đáy là một cạnh đáy và chiều cao là trung đoạn. Cộng các tam giác đó thì được nửa chu vi nhân trung đoạn.")),
        ("pit", Text("Dùng chiều cao của hình chóp thay cho trung đoạn. Trung đoạn là chiều cao của mặt bên, dài hơn chiều cao hình chóp.")),
    ])),
    ("rut-gon-can", Object(&[
        ("why", Text("Với $b\\ge 0$, $\\sqrt{a^2 b}=\\sqrt{a^2}\\cdot\\sqrt{b}$. Căn số học của $a^2$ là số không âm có bình phương bằng $a^2$, tức là $|a|$. Vì vậy $\\sqrt{a^2 b}=|a|\\sqrt{b}$.")),
        ("pit", Text("Viết $\\sqrt{(-3)^2\\cdot 2}=-3\\sqrt{2}$ là sai: vế trái không âm mà vế phải âm. Đúng là $|-3|\\sqrt{2}=3\\sqrt{2}$.")),
    ])),
    ("nhan-can", Object(&[
        ("why", Text("Hai vế đều không âm, và bình phương của $\\sqrt{a}\\cdot\\sqrt{b}$ bằng $ab$. Số không âm có bình phương bằng $ab$ chính là $\\sqrt{ab}$.")),
        ("pit", Text("Dùng công thức khi có số âm, như $\\sqrt{-2}\\cdot\\sqrt{-8}=\\sqrt{16}$. Căn của số âm không xác định trong tập số thực.")),
    ])),
    ("y-ax2", Object(&[
        ("why", Text("Bình phương $x^2$ không âm và bằng $0$ chỉ khi $x=0$. Nhân với $a$ dương thì giữ dấu, nhân với $a$ âm thì đổi dấu.")),
        ("pit", Text("Tính $-x^2$ tại $x=-3$ thành $9$. Bình phương trước rồi mới lấy dấu trừ: $-(-3)^2=-9$.")),
    ])),
    ("doi-xung", Object(&[
        ("why", Text("Thay $x$ bằng $-x$ thì $(-x)^2=x^2$, nên tung độ không đổi. Hai điểm đối xứng qua trục tung cùng nằm trên đồ thị.")),
        ("pit", Text("Cho rằng tại $x=-2$ tung độ đổi dấu. Bình phương xóa dấu của $x$, nên tung độ giống tại $x=2$.")),
    ])),
    ("he-hai-an", Object(&[
        ("why", Text("Cộng hai đẳng thức đúng thì được một đẳng thức đúng. Khi hệ số của một ẩn đối nhau, ẩn đó biến mất sau khi cộng.")),
        ("pit", Text("Trừ hai phương trình nhưng chỉ đổi dấu số hạng đầu của phương trình bị trừ. Phải đổi dấu mọi số hạng, kể cả vế phải.")),
    ])),
    ("he-the", Object(&[
        ("why", Text("Phương trình đã rút cho biết một ẩn bằng một biểu thức của ẩn kia. Thay vào phương trình còn lại thì chỉ còn một ẩn.")),
        ("pit", Text("Thế ngược vào chính phương trình vừa dùng để rút. Khi đó chỉ được một đẳng thức luôn đúng, không tìm được nghiệm.")),
    ])),
    ("delta", Object(&[
        ("why", Text("Biến đổi $ax^2+bx+c=0$ thành $\\left(x+\\frac{b}{2a}\\right)^2=\\frac{\\Delta}{4a^2}$. Vế phải âm thì vô nghiệm, bằng không thì một nghiệm kép, dương thì lấy căn được hai nghiệm.")),
        ("pit", Text("Quên dấu của $c$ khi tính biệt thức. Với $x^2+2x-3=0$, viết $\\Delta=4-12$ là sai; đúng là $\\Delta=4+12=16$.")),
    ])),
    ("viete", Object(&[
        ("why", Text("Nếu hai nghiệm là $x_1;\\ x_2$ thì $x^2+bx+c=(x-x_1)(x-x_2)=x^2-(x_1+x_2)x+x_1x_2$. So sánh hệ số thì tổng bằng $-b$ và tích bằng $c$.")),
        ("pit", Text("Lấy tổng hai nghiệm bằng $b$, quên dấu trừ. Với $x^2-5x+6=0$, tổng là $5$, không phải $-5$.")),
    ])),
    ("bpt-mot-an", Object(&[
        ("why", Text("Chia hai vế cho $a$ dương thì thứ tự giữa hai vế giữ nguyên. Vì vậy $ax+b>0$ tương đương $x>-\\frac{b}{a}$.")),
        ("pit", Text("Đưa vào tập nghiệm của bất phương trình chặt cả giá trị làm hai vế bằng nhau. Dấu $>$ loại điểm đó.")),
    ])),
    ("bpt-am", Object(&[
        ("why", Text("Nhân với số âm là đổi dấu cả hai vế, nên số lớn hơn trở thành số nhỏ hơn. Ví dụ $3>2$ nhưng $-3<-2$.")),
        ("pit", Text("Chia cho $-2$ mà giữ chiều, từ $-2x>4$ viết $x>-2$. Đúng là $x<-2$.")),
    ])),
    ("ti-so-lg", Object(&[
        ("why", Text("Mọi tam giác vuông có cùng một góc nhọn đều đồng dạng. Vì vậy tỉ số giữa hai cạnh chỉ phụ thuộc góc, không phụ thuộc kích cỡ tam giác.")),
        ("pit", Text("Nhầm cạnh đối với cạnh kề. Cạnh đối không chạm vào góc đang xét, cạnh kề chạm vào góc nhưng không phải cạnh huyền.")),
    ])),
    ("canh-lg", Object(&[
        ("why", Text("Từ $\\sin\\alpha=\\frac{\\text{đối}}{\\text{huyền}}$, nhân hai vế với cạnh huyền thì được cạnh đối. Côsin và tang làm tương tự.")),
        ("pit", Text("Chia cạnh huyền cho $\\sin\\alpha$ thay vì nhân. Cạnh góc vuông luôn ngắn hơn cạnh huyền, nên kết quả phải nhỏ hơn.")),
    ])),
    ("tiep-tuyen", Object(&[
        ("why", Text("Mọi điểm khác của tiếp tuyến nằm ngoài đường tròn, nên tiếp điểm là điểm gần tâm nhất. Đoạn ngắn nhất từ tâm tới đường thẳng là đoạn vuông góc.")),
        ("pit", Text("Coi đoạn từ điểm ngoài tới tâm là tiếp tuyến. Tiếp tuyến dừng ở tiếp điểm, và tam giác tạo với bán kính vuông tại tiếp điểm.")),
    ])),
    ("goc-noi-tiep", Object(&[
        ("why", Text("Nối đỉnh góc nội tiếp qua tâm thì được hai tam giác cân. Góc ngoài của mỗi tam giác cân bằng hai lần góc ở đáy, nên góc ở tâm gấp đôi góc nội tiếp.")),
        ("pit", Text("Lấy góc nội tiếp bằng góc ở tâm. Góc nội tiếp chỉ bằng một nửa góc ở tâm cùng chắn cung.")),
    ])),
    ("tru", Object(&[
        ("why", Text("Hình trụ là các lớp hình tròn bằng nhau chồng lên nhau. Diện tích một lớp nhân với chiều cao là thể tích.")),
        ("pit", Text("Thay đường kính vào chỗ $r$, ra thể tích gấp bốn lần. Lấy bán kính bằng nửa đường kính trước.")),
    ])),
    ("non-cau", Object(&[
        ("why", Text("Đổ đầy nước vào hình nón ba lần thì vừa đầy hình trụ cùng đáy và cùng chiều cao. Thể tích hình cầu được suy ra từ cùng ý tưởng cắt lớp.")),
        ("pit", Text("Quên hệ số $\\frac{1}{3}$ ở hình nón, hoặc lập phương đường kính thay vì bán kính ở hình cầu.")),
    ])),
    ("hinh-cau-9", Object(&[
        ("why", Text("Mặt xung quanh của hình nón trải phẳng thành một hình quạt bán kính bằng đường sinh. Diện tích hình quạt đó bằng $\\pi rl$.")),
        ("pit", Text("Dùng chiều cao thay cho đường sinh trong $\\pi rl$. Đường sinh nối đỉnh với một điểm trên đường tròn đáy.")),
    ])),
    ("tan-so-tuong-doi", Object(&[
        ("why", Text("Tần số tương đối cho biết một giá trị chiếm bao nhiêu phần của cả mẫu. Chia cho cỡ mẫu để so sánh được các mẫu có cỡ khác nhau.")),
        ("pit", Text("Chia tần số cho số giá trị khác nhau thay vì cỡ mẫu. Cỡ mẫu đếm mọi quan sát, kể cả quan sát lặp lại.")),
    ])),
    ("tong-tuong-doi", Object(&[
        ("why", Text("Các nhóm đủ và không chồng nhau thì mỗi quan sát thuộc đúng một nhóm. Cộng các phần của mọi nhóm thì được cả mẫu, tức bằng một.")),
        ("pit", Text("Cộng tần số tương đối của các nhóm chồng nhau rồi thấy tổng vượt một. Mỗi quan sát chỉ được đếm ở một nhóm.")),
    ])),
    ("menh-de-bai", Object(&[
        ("why", Text("Một khẳng định về một sự việc cụ thể thì hoặc khớp hoặc không khớp với sự việc đó. Phủ định đổi đúng thành sai và ngược lại.")),
        ("pit", Text("Coi câu hỏi hoặc câu cảm thán là mệnh đề. Chỉ câu khẳng định có tính đúng sai mới là mệnh đề.")),
    ])),
    ("phep-tap", Object(&[
        ("why", Text("Cộng $n(A)$ với $n(B)$ thì mỗi phần tử của phần giao được đếm hai lần. Trừ $n(A\\cap B)$ một lần thì mỗi phần tử được đếm đúng một lần.")),
        ("pit", Text("Lấy $n(A\\cup B)=n(A)+n(B)$ khi hai tập có phần tử chung. Phải trừ phần đếm trùng.")),
    ])),
    ("bpt-hai", Object(&[
        ("why", Text("Đường thẳng biên chia mặt phẳng thành hai phía. Ở mỗi phía biểu thức chỉ mang một dấu, nên thử một điểm là biết cả phía đó.")),
        ("pit", Text("Thử điểm gốc $O$ khi đường biên đi qua $O$. Khi đó phải chọn một điểm thử khác.")),
    ])),
    ("he-bpt", Object(&[
        ("why", Text("Một điểm thỏa hệ khi nó thỏa từng bất phương trình. Vì vậy miền nghiệm là phần chung của các miền riêng.")),
        ("pit", Text("Lấy giao điểm của hai đường biên làm đỉnh mà không thử các bất phương trình còn lại. Điểm đó có thể nằm ngoài miền nghiệm.")),
    ])),
    ("do-thi", Object(&[
        ("why", Text("Viết $ax^2+bx+c=a\\left(x+\\frac{b}{2a}\\right)^2-\\frac{\\Delta}{4a}$. Bình phương nhỏ nhất bằng $0$ tại $x=-\\frac{b}{2a}$, nên đỉnh nằm ở đó.")),
        ("pit", Text("Lấy hoành độ đỉnh bằng $-\\frac{b}{a}$ hoặc $\\frac{b}{2a}$. Đúng là $-\\frac{b}{2a}$.")),
    ])),
    ("dau-tam-thuc", Object(&[
        ("why", Text("Với hai nghiệm, $ax^2+bx+c=a(x-x_1)(x-x_2)$. Ở ngoài hai nghiệm hai thừa số cùng dấu nên tích mang dấu của $a$; ở giữa chúng trái dấu.")),
        ("pit", Text("Cho rằng tam thức luôn dương ở giữa hai nghiệm. Dấu ở giữa ngược với dấu của $a$.")),
    ])),
    ("bpt-bac-hai", Object(&[
        ("why", Text("Bảng dấu cho biết tam thức dương hay âm trên mỗi khoảng. Tập nghiệm gồm đúng những khoảng có dấu như đề yêu cầu.")),
        ("pit", Text("Quên các nghiệm của tam thức khi bất phương trình có dấu $\\ge$ hoặc $\\le$. Hai nghiệm đó làm tam thức bằng $0$ nên thỏa.")),
    ])),
    ("quy-ve-bac-hai", Object(&[
        ("why", Text("Bình phương hai vế giữ mọi nghiệm cũ nhưng có thể thêm nghiệm lạ, vì $A^2=B^2$ cũng đúng khi $A=-B$. Thử lại để loại nghiệm lạ.")),
        ("pit", Text("Bình phương xong rồi nhận mọi nghiệm mà không thử lại. Nghiệm làm vế không chứa căn âm phải bị loại.")),
    ])),
    ("gtlg", Object(&[
        ("why", Text("Trên nửa đường tròn đơn vị, góc $\\alpha$ và $180^\\circ-\\alpha$ đối xứng qua trục tung. Hai điểm có cùng tung độ và hoành độ trái dấu.")),
        ("pit", Text("Cho rằng $\\cos 120^\\circ$ dương. Góc tù có côsin âm: $\\cos 120^\\circ=-\\frac{1}{2}$.")),
    ])),
    ("dinh-li-sin", Object(&[
        ("why", Text("Mỗi cạnh là một dây cung của đường tròn ngoại tiếp. Góc nội tiếp chắn dây đó bằng góc đối diện, nên cạnh bằng $2R$ nhân sin của góc đối diện.")),
        ("pit", Text("Ghép một cạnh với sin của góc kề nó. Mỗi cạnh phải đi với góc đối diện.")),
    ])),
    ("giai-tam-giac", Object(&[
        ("why", Text("Hai cạnh và góc xen giữa cố định thì cạnh thứ ba cũng cố định. Định lí côsin cho độ dài đó, và chiều cao ứng với một cạnh là cạnh kia nhân sin góc xen giữa.")),
        ("pit", Text("Dùng góc không xen giữa hai cạnh đã cho trong công thức diện tích hoặc định lí côsin.")),
    ])),
    ("tong-hieu", Object(&[
        ("why", Text("Một vectơ gồm độ dời theo hai trục. Cộng hai độ dời thì cộng riêng từng trục, nhân với một số thì kéo dài mỗi trục cùng số lần.")),
        ("pit", Text("Cộng hoành độ với tung độ. Chỉ cộng các tọa độ cùng vị trí: $x$ với $x$, $y$ với $y$.")),
    ])),
    ("tich-vh", Object(&[
        ("why", Text("Theo định lí côsin, $|\\vec u-\\vec v|^2=|\\vec u|^2+|\\vec v|^2-2|\\vec u||\\vec v|\\cos\\theta$. Khai triển theo tọa độ thì phần giữa chính là $2(x_1x_2+y_1y_2)$.")),
        ("pit", Text("Lấy tích vô hướng là một vectơ $(x_1x_2;y_1y_2)$. Kết quả là một số: $x_1x_2+y_1y_2$.")),
    ])),
    ("duong-thang", Object(&[
        ("why", Text("Mọi điểm $M$ của đường thẳng tạo với $M_0$ một vectơ vuông góc với $\\vec n$. Viết điều kiện tích vô hướng bằng $0$ thì được phương trình tổng quát.")),
        ("pit", Text("Lấy $(a;b)$ làm vectơ chỉ phương. Đó là pháp tuyến; một chỉ phương là $(-b;a)$ hoặc $(b;-a)$.")),
    ])),
    ("duong-tron", Object(&[
        ("why", Text("Một điểm nằm trên đường tròn khi khoảng cách tới tâm bằng bán kính. Viết khoảng cách bằng công thức tọa độ rồi bình phương thì được phương trình.")),
        ("pit", Text("Đọc tâm sai dấu, như tâm của $(x+2)^2+(y-1)^2=9$ là $(2;1)$. Đúng là $(-2;1)$, và bán kính là $3$.")),
    ])),
    ("ba-conic", Object(&[
        ("why", Text("Mỗi đường được định nghĩa bằng khoảng cách: elip có tổng khoảng cách tới hai tiêu điểm không đổi, hypebol có hiệu không đổi, parabol cách đều tiêu điểm và đường chuẩn.")),
        ("pit", Text("Lấy tiêu điểm parabol $y^2=2px$ tại $(p;0)$. Đúng là $\\left(\\frac{p}{2};0\\right)$.")),
    ])),
    ("quy-tac", Object(&[
        ("why", Text("Mỗi cách làm bước đầu đi kèm mọi cách làm bước sau, nên số cách nhân lại. Các cách loại trừ nhau thì không đi kèm nhau, nên cộng.")),
        ("pit", Text("Cộng số cách của các bước nối tiếp. Khi mọi bước đều phải làm thì nhân.")),
    ])),
    ("hoan-vi", Object(&[
        ("why", Text("Vị trí đầu có $n$ cách chọn, vị trí sau còn $n-1$ cách, và cứ thế giảm dần. Nhân các số đó lại thì được số cách xếp có thứ tự.")),
        ("pit", Text("Dùng chỉnh hợp khi thứ tự không quan trọng, như chọn $2$ bạn đi trực. Khi đó dùng tổ hợp.")),
    ])),
    ("to-hop-bai", Object(&[
        ("why", Text("Mỗi nhóm $k$ phần tử xếp được $k!$ thứ tự khác nhau. Chia số chỉnh hợp cho $k!$ thì mỗi nhóm chỉ được đếm một lần.")),
        ("pit", Text("Dùng tổ hợp khi các vị trí khác nhau, như chọn lớp trưởng và lớp phó. Hai vai khác nhau thì thứ tự có ý nghĩa.")),
    ])),
    ("nhi-thuc", Object(&[
        ("why", Text("Khai triển $(a+b)^n$ là chọn $a$ hoặc $b$ ở mỗi thừa số. Số cách chọn $b$ ở đúng $k$ thừa số là $C_n^k$.")),
        ("pit", Text("Quên lũy thừa hệ số đi kèm, như lấy hệ số của $x^2$ trong $(2x+1)^3$ là $C_3^2$. Phải nhân thêm $2^2$: kết quả là $12$.")),
    ])),
    ("hinh-hop-10", Object(&[
        ("why", Text("Sáu mặt của khối hộp chia thành ba cặp mặt đối bằng nhau. Vì vậy diện tích toàn phần bằng hai lần tổng ba mặt kề nhau.")),
        ("pit", Text("Cộng ba mặt kề nhau rồi quên nhân hai. Mỗi mặt có một mặt đối bằng nó.")),
    ])),
    ("da-dien-10", Object(&[
        ("why", Text("Bỏ dần từng mặt hoặc từng cạnh của đa diện lồi, đại lượng $V-E+F$ không đổi. Đến khi chỉ còn một tam giác cộng mặt ngoài, giá trị đó bằng $2$.")),
        ("pit", Text("Đếm mỗi cạnh hai lần khi đếm theo từng mặt. Mỗi cạnh nằm trên đúng hai mặt, nên chia tổng cho hai.")),
    ])),
    ("sai-so", Object(&[
        ("why", Text("Sai số tuyệt đối đo độ lệch theo đơn vị của đại lượng. Sai số tương đối chia cho độ lớn của số đúng, nên so sánh được các phép đo có độ lớn khác nhau.")),
        ("pit", Text("Chia cho số gần đúng thay vì số đúng khi tính sai số tương đối, hoặc quên lấy trị tuyệt đối.")),
    ])),
    ("trung-vi", Object(&[
        ("why", Text("Trung vị đứng giữa dãy đã sắp xếp, nên một nửa số liệu không lớn hơn nó và một nửa không nhỏ hơn nó. Giá trị rất lớn hay rất nhỏ không kéo nó đi.")),
        ("pit", Text("Lấy số đứng giữa khi dãy chưa sắp xếp. Phải sắp dãy tăng trước.")),
    ])),
    ("phuong-sai", Object(&[
        ("why", Text("Mỗi độ lệch cho biết một giá trị cách trung bình bao xa. Bình phương bỏ dấu để độ lệch hai phía không triệt tiêu nhau, rồi lấy trung bình.")),
        ("pit", Text("Lấy phương sai làm độ lệch chuẩn. Độ lệch chuẩn là căn bậc hai của phương sai, cùng đơn vị với số liệu.")),
    ])),
    ("liet-ke", Object(&[
        ("why", Text("Liệt kê đủ thì thấy rõ mọi kết quả đồng khả năng. Đếm kết quả thuận lợi trên danh sách đó là đếm đúng.")),
        ("pit", Text("Coi sấp ngửa và ngửa sấp là một kết quả. Với hai đồng xu khác nhau, đó là hai kết quả riêng.")),
    ])),
    ("bien-co-doi", Object(&[
        ("why", Text("Mỗi kết quả thuộc đúng một trong hai biến cố $A$ và $\\overline A$. Hai xác suất cộng lại bằng xác suất của cả không gian mẫu, tức bằng $1$.")),
        ("pit", Text("Lấy phủ định của “có ít nhất một” là “tất cả”. Phủ định đúng là “không có cái nào”.")),
    ])),
    ("goc-lg", Object(&[
        ("why", Text("Quay thêm một vòng $2\\pi$ thì điểm trên đường tròn đơn vị trở về đúng chỗ cũ. Vì vậy tọa độ của nó, tức sin và côsin, không đổi.")),
        ("pit", Text("Đổi độ sang radian bằng cách nhân với $180$. Đúng là nhân với $\\frac{\\pi}{180}$.")),
    ])),
    ("cong-thuc", Object(&[
        ("why", Text("Quay một điểm trên đường tròn đơn vị góc $a$ rồi thêm góc $b$, so tọa độ hai cách thì được công thức cộng. Cho $b=a$ thì được công thức nhân đôi.")),
        ("pit", Text("Viết $\\sin(a+b)=\\sin a+\\sin b$. Thử $a=b=\\frac{\\pi}{2}$: vế trái bằng $0$, vế phải bằng $2$.")),
    ])),
    ("do-thi-lg", Object(&[
        ("why", Text("Sin là tung độ của một điểm trên đường tròn bán kính $1$, nên nằm giữa $-1$ và $1$. Nhân với $a>0$ thì giãn khoảng đó thành $[-a;a]$.")),
        ("pit", Text("Cho rằng $y=2\\sin x$ có chu kỳ $\\pi$. Hệ số đứng trước sin đổi biên độ, không đổi chu kỳ.")),
    ])),
    ("pt-lg", Object(&[
        ("why", Text("Trên đường tròn đơn vị, một tung độ $m$ ứng với hai điểm đối xứng qua trục tung, tức góc $\\alpha$ và $\\pi-\\alpha$. Quay thêm bội của $2\\pi$ thì về đúng các điểm đó.")),
        ("pit", Text("Chỉ ghi họ nghiệm $x=\\alpha+k\\cdot 2\\pi$ cho phương trình sin, bỏ họ $x=\\pi-\\alpha+k\\cdot 2\\pi$.")),
    ])),
    ("cap-so", Object(&[
        ("why", Text("Viết tổng cấp số cộng xuôi và ngược rồi cộng hai dòng, mỗi cặp bằng $u_1+u_n$. Với cấp số nhân, lấy $S_n$ trừ $qS_n$ thì các số hạng giữa triệt tiêu.")),
        ("pit", Text("Dùng $u_n=u_1+nd$. Từ số hạng đầu đến số hạng thứ $n$ chỉ có $n-1$ bước, nên $u_n=u_1+(n-1)d$.")),
    ])),
    ("don-dieu", Object(&[
        ("why", Text("Xét hiệu $u_{n+1}-u_n$: luôn dương thì dãy tăng, luôn âm thì dãy giảm. Một dãy bị chặn khi mọi số hạng nằm trong một đoạn cố định.")),
        ("pit", Text("Kết luận dãy tăng chỉ từ vài số hạng đầu. Phải chứng minh hiệu dương với mọi số nguyên dương.")),
    ])),
    ("gh-day", Object(&[
        ("why", Text("Tổng riêng $S_n=u_1\\frac{1-q^n}{1-q}$. Khi $|q|<1$, $q^n$ tiến tới $0$, nên $S_n$ tiến tới $\\frac{u_1}{1-q}$.")),
        ("pit", Text("Dùng công thức tổng vô hạn khi $|q|\\ge 1$. Khi đó tổng riêng không tiến tới một số hữu hạn.")),
    ])),
    ("gh-ham", Object(&[
        ("why", Text("Giới hạn chỉ xét các giá trị gần điểm đang xét, không xét chính điểm đó. Vì vậy rút gọn nhân tử gây ra mẫu bằng không vẫn giữ nguyên giới hạn.")),
        ("pit", Text("Thấy dạng $\\frac{0}{0}$ rồi kết luận giới hạn bằng $0$ hoặc không tồn tại. Phải rút gọn trước khi thế số.")),
    ])),
    ("lien-tuc", Object(&[
        ("why", Text("Liên tục nghĩa là giá trị hàm không nhảy: các giá trị gần điểm đó tiến tới đúng giá trị tại điểm đó.")),
        ("pit", Text("Chỉ kiểm tra hàm có xác định tại điểm. Phải kiểm tra thêm giới hạn tồn tại và bằng giá trị hàm.")),
    ])),
    ("phep-tinh-log", Object(&[
        ("why", Text("Logarit là số mũ cần tìm: $\\log_a b=c$ nghĩa là $a^c=b$. Vì vậy $\\log_a(a^n)=n$, và tích lũy thừa cùng cơ số thì cộng số mũ.")),
        ("pit", Text("Viết $\\log_a(b+c)=\\log_a b+\\log_a c$. Công thức cộng chỉ đúng với tích: $\\log_a(bc)=\\log_a b+\\log_a c$.")),
    ])),
    ("ham-mu", Object(&[
        ("why", Text("Với $a>1$, mỗi lần $x$ tăng thì $a^x$ được nhân thêm một số lớn hơn $1$, nên tăng. Hàm logarit làm ngược hàm mũ nên cũng tăng.")),
        ("pit", Text("Quên điều kiện $x>0$ của $\\log_a x$. Logarit của số âm hoặc của $0$ không xác định.")),
    ])),
    ("pt-log", Object(&[
        ("why", Text("Hàm đồng biến giữ thứ tự: số lớn hơn cho giá trị lớn hơn. Vì vậy so hai lũy thừa cùng cơ số lớn hơn một là so hai số mũ.")),
        ("pit", Text("Giữ chiều bất phương trình khi cơ số nằm giữa không và một. Khi đó hàm nghịch biến nên phải đổi chiều.")),
    ])),
    ("dinh-nghia-dh", Object(&[
        ("why", Text("Thương sai phân là độ dốc của cát tuyến qua hai điểm trên đồ thị. Khi hai điểm sát lại nhau, cát tuyến tiến tới tiếp tuyến.")),
        ("pit", Text("Thế $h=0$ trực tiếp vào thương, ra $\\frac{0}{0}$. Phải rút gọn $h$ trước rồi mới cho $h$ tiến tới $0$.")),
    ])),
    ("tich-thuong", Object(&[
        ("why", Text("Khi $x$ đổi một chút, tích $uv$ đổi vì $u$ đổi và vì $v$ đổi, nên có hai phần $u'v$ và $uv'$. Hàm hợp đổi theo tỉ lệ của hàm trong nhân với tỉ lệ của hàm ngoài.")),
        ("pit", Text("Lấy đạo hàm của tích bằng tích các đạo hàm, $(uv)'=u'v'$. Thử $u=v=x$: vế trái là $2x$, vế phải là $1$.")),
    ])),
    ("dh-lg-mu", Object(&[
        ("why", Text("Độ dốc của đồ thị $\\sin x$ tại mỗi điểm bằng $\\cos x$, có thể đọc từ đường tròn đơn vị. Hàm $e^x$ được chọn đúng sao cho độ dốc bằng chính giá trị hàm.")),
        ("pit", Text("Viết đạo hàm của $\\cos x$ là $\\sin x$, quên dấu trừ. Đúng là $-\\sin x$.")),
    ])),
    ("cap-hai", Object(&[
        ("why", Text("Tiếp tuyến đi qua điểm $(x_0;f(x_0))$ và có hệ số góc $f'(x_0)$. Phương trình đường thẳng qua một điểm với hệ số góc cho trước chính là công thức đó.")),
        ("pit", Text("Dùng $f'(x)$ thay vì số $f'(x_0)$ làm hệ số góc. Hệ số góc phải là một số.")),
    ])),
    ("song-song", Object(&[
        ("why", Text("Nếu đường thẳng cắt mặt phẳng, nó cũng phải cắt đường song song với nó nằm trong mặt phẳng. Điều đó trái giả thiết, nên chúng song song.")),
        ("pit", Text("Kết luận đường thẳng song song với mặt phẳng khi chỉ biết nó song song với một đường không nằm trong mặt phẳng.")),
    ])),
    ("vuong-goc", Object(&[
        ("why", Text("Hai đường cắt nhau trong mặt phẳng xác định mặt phẳng đó. Vuông góc với cả hai thì vuông góc với mọi đường của mặt phẳng.")),
        ("pit", Text("Chỉ kiểm tra vuông góc với một đường trong mặt phẳng, hoặc với hai đường song song. Cần hai đường cắt nhau.")),
    ])),
    ("goc-kc", Object(&[
        ("why", Text("Hai đường cùng vuông góc với giao tuyến cho biết hai mặt phẳng mở ra bao nhiêu. Chọn điểm khác trên giao tuyến thì được góc bằng như cũ.")),
        ("pit", Text("Lấy góc giữa hai đường bất kì trong hai mặt. Cả hai đường phải vuông góc với giao tuyến tại cùng một điểm.")),
    ])),
    ("the-tich-11", Object(&[
        ("why", Text("Một lăng trụ cắt được thành ba hình chóp có thể tích bằng nhau. Vì vậy hình chóp có thể tích bằng một phần ba lăng trụ cùng đáy và cùng chiều cao.")),
        ("pit", Text("Lấy cạnh bên xiên làm chiều cao của hình chóp. Chiều cao là đoạn từ đỉnh vuông góc xuống mặt đáy.")),
    ])),
    ("tb-nhom", Object(&[
        ("why", Text("Không biết từng giá trị trong nhóm, nên coi chúng đều bằng giá trị đại diện ở giữa nhóm. Khi đó tổng của nhóm bằng giá trị đại diện nhân tần số.")),
        ("pit", Text("Dùng đầu mút của nhóm thay cho giá trị đại diện. Giá trị đại diện là trung điểm của nhóm.")),
    ])),
    ("tu-phan-vi-11", Object(&[
        ("why", Text("Tần số tích lũy đếm số giá trị không vượt quá mút phải của nhóm. Nhóm đầu tiên đạt một phần tư cỡ mẫu chứa vị trí của tứ phân vị thứ nhất.")),
        ("pit", Text("Lấy nhóm có tần số lớn nhất làm nhóm chứa trung vị. Đó là nhóm chứa mốt; nhóm chứa trung vị tìm bằng tần số tích lũy.")),
    ])),
    ("hop-giao", Object(&[
        ("why", Text("Hợp gom mọi kết quả thuận cho ít nhất một biến cố. Giao chỉ giữ những kết quả thuận cho cả hai.")),
        ("pit", Text("Đọc nhầm từ nối trong đề. Chữ “hoặc” và “ít nhất một” chỉ biến cố hợp; chữ “và” và “cả hai” chỉ biến cố giao.")),
    ])),
    ("quy-tac-cong", Object(&[
        ("why", Text("Cộng $P(A)$ với $P(B)$ thì phần giao được tính hai lần. Trừ $P(A\\cap B)$ một lần để bù lại.")),
        ("pit", Text("Cộng hai xác suất khi hai biến cố có thể cùng xảy ra, rồi được kết quả lớn hơn một.")),
    ])),
    ("doc-lap", Object(&[
        ("why", Text("Độc lập nghĩa là biết một biến cố xảy ra không làm thay đổi cơ hội của biến cố kia. Vì vậy phần chung bằng tích hai xác suất.")),
        ("pit", Text("Nhân xác suất của hai biến cố phụ thuộc, như rút hai lá bài không hoàn lại. Lá đầu làm thay đổi xác suất của lá sau.")),
    ])),
    ("cuc-tri", Object(&[
        ("why", Text("Tại điểm cực đại, hàm đi lên rồi đi xuống, nên đạo hàm đổi từ dương sang âm. Chỉ có $f'=0$ mà không đổi dấu thì hàm vẫn đi một chiều.")),
        ("pit", Text("Kết luận mọi điểm có $f'(x)=0$ là cực trị. Với $f(x)=x^3$, $f'(0)=0$ nhưng hàm vẫn đồng biến.")),
    ])),
    ("gtln", Object(&[
        ("why", Text("Trên một đoạn, hàm liên tục chỉ đạt lớn nhất hoặc nhỏ nhất tại điểm đạo hàm bằng không hoặc tại hai đầu mút. So các giá trị đó là đủ.")),
        ("pit", Text("Quên tính giá trị tại hai đầu mút, hoặc dùng điểm đạo hàm bằng không nằm ngoài đoạn.")),
    ])),
    ("tiem-can", Object(&[
        ("why", Text("Tiệm cận là đường mà đồ thị tiến sát mãi mà không cần chạm. Giới hạn đo đúng việc tiến sát đó.")),
        ("pit", Text("Lấy mọi nghiệm của mẫu làm tiệm cận đứng. Nếu tử cũng bằng $0$ tại đó và rút gọn được, có thể không có tiệm cận.")),
    ])),
    ("bbt", Object(&[
        ("why", Text("Dấu của đạo hàm cho biết hàm đi lên hay đi xuống trên mỗi khoảng. Ghép các khoảng lại thì thấy hình dạng đồ thị.")),
        ("pit", Text("Xét dấu đạo hàm bằng một điểm ở ngoài khoảng đang xét. Chọn điểm thử nằm trong đúng khoảng đó.")),
    ])),
    ("nguyen-ham", Object(&[
        ("why", Text("Đạo hàm của một hằng số bằng $0$. Vì vậy thêm hằng số $C$ vào một nguyên hàm vẫn được một nguyên hàm.")),
        ("pit", Text("Quên hằng số $C$ khi viết họ nguyên hàm, hoặc tính nguyên hàm của $x^n$ là $x^{n+1}$ mà quên chia cho $n+1$.")),
    ])),
    ("tich-phan-bai", Object(&[
        ("why", Text("Tích phân cộng dồn các phần thay đổi nhỏ của $F$ trên đoạn. Cộng dồn sự thay đổi thì được hiệu giữa giá trị cuối và giá trị đầu.")),
        ("pit", Text("Tính $F(a)-F(b)$ thay vì $F(b)-F(a)$. Cận trên đứng trước trong hiệu.")),
    ])),
    ("dien-tich", Object(&[
        ("why", Text("Cắt hình phẳng thành các dải rất mỏng thẳng đứng. Mỗi dải gần là hình chữ nhật cao bằng giá trị hàm, và tích phân cộng diện tích các dải.")),
        ("pit", Text("Lấy tích phân khi hàm âm trên một phần đoạn, để phần âm trừ mất phần dương. Diện tích dùng $|f(x)|$.")),
    ])),
    ("the-tich-tp", Object(&[
        ("why", Text("Cắt khối theo các lát vuông góc với trục hoành. Mỗi lát là một hình tròn bán kính $f(x)$, diện tích $\\pi f(x)^2$, và tích phân cộng các lát.")),
        ("pit", Text("Quên bình phương $f(x)$ hoặc quên hệ số $\\pi$. Diện tích mỗi lát là $\\pi\\bigl(f(x)\\bigr)^2$.")),
    ])),
    ("vecto-kg", Object(&[
        ("why", Text("Độ dài là đường chéo của một hình hộp có ba cạnh là ba tọa độ. Dùng định lí Pythagore hai lần thì được căn của tổng ba bình phương.")),
        ("pit", Text("Quên tọa độ thứ ba, tính như vectơ trong mặt phẳng.")),
    ])),
    ("mat-phang", Object(&[
        ("why", Text("Điểm $M$ thuộc mặt phẳng khi vectơ từ $M_0$ tới $M$ vuông góc với pháp tuyến. Tích vô hướng bằng $0$ viết ra chính là phương trình.")),
        ("pit", Text("Viết sai dấu khi thế $M_0$, như với $x_0=-2$ viết $a(x-2)$. Đúng là $a(x+2)$.")),
    ])),
    ("duong-cau", Object(&[
        ("why", Text("Đi từ $M_0$ theo vectơ chỉ phương một đoạn $t$ lần thì đến mọi điểm của đường thẳng. Mặt cầu là mọi điểm có khoảng cách tới tâm bằng $R$.")),
        ("pit", Text("Lấy tọa độ của một điểm làm vectơ chỉ phương. Chỉ phương là vectơ nối hai điểm trên đường, không phải một điểm.")),
    ])),
    ("goc-kc-12", Object(&[
        ("why", Text("Công thức côsin của góc là định nghĩa tích vô hướng viết ngược lại. Khoảng cách tới mặt phẳng là độ dài hình chiếu lên pháp tuyến.")),
        ("pit", Text("Quên trị tuyệt đối khi tính khoảng cách, hoặc quên chia cho độ dài pháp tuyến.")),
    ])),
    ("khoang-12", Object(&[
        ("why", Text("Trong nhóm chứa tứ phân vị, coi các giá trị rải đều. Phần còn thiếu để đạt mốc được lấy theo tỉ lệ trên độ dài nhóm.")),
        ("pit", Text("Dùng $N$ là tần số tích lũy đến hết nhóm chứa mốc. Phải dùng tần số tích lũy trước nhóm đó.")),
    ])),
    ("lech-chuan", Object(&[
        ("why", Text("Mỗi giá trị đại diện lặp lại đúng bằng tần số của nhóm. Vì vậy mỗi bình phương độ lệch được nhân với tần số trước khi lấy trung bình.")),
        ("pit", Text("Quên nhân tần số với bình phương độ lệch, coi mỗi nhóm như một giá trị.")),
    ])),
    ("co-dieu-kien", Object(&[
        ("why", Text("Biết $B$ đã xảy ra thì không gian mẫu thu lại còn $B$. Trong đó chỉ phần $A\\cap B$ là thuận cho $A$.")),
        ("pit", Text("Lấy mẫu là $1$ thay vì $P(B)$, tức lấy $P(A\\cap B)$ làm đáp số.")),
    ])),
    ("toan-phan", Object(&[
        ("why", Text("Mỗi lần $A$ xảy ra thì đi qua đúng một trong hai nhánh $B$ hoặc $\\overline B$. Cộng xác suất của hai nhánh thì được $P(A)$.")),
        ("pit", Text("Quên nhân với xác suất của nhánh, như cộng $P(A\\mid B)$ với $P(A\\mid\\overline B)$.")),
    ])),
    ("bayes", Object(&[
        ("why", Text("Viết $P(A\\cap B)$ theo hai cách: $P(A\\mid B)P(B)$ và $P(B\\mid A)P(A)$. Cho hai biểu thức bằng nhau rồi chia cho $P(A)$.")),
        ("pit", Text("Nhầm $P(B\\mid A)$ với $P(A\\mid B)$. Xác suất dương tính khi có bệnh khác xác suất có bệnh khi dương tính.")),
    ])),
    ("z-test", Object(&[
        ("why", Text("Trung bình mẫu có phân phối xấp xỉ chuẩn quanh $\\mu_0$ với độ lệch $\\sigma/\\sqrt n$. Chia khoảng lệch cho độ lệch đó thì được $z$ chuẩn hóa, so được với ngưỡng $1,96$ của mức $5\\%$.")),
        ("pit", Text("Dùng $z$ khi chưa biết $\\sigma$ và mẫu nhỏ, hoặc quên rằng kiểm định hai phía dùng $\\alpha/2$ mỗi đuôi. Mẫu nhỏ phải chuyển sang kiểm định $t$.")),
    ])),
    ("t-test", Object(&[
        ("why", Text("Phương sai tổng thể chưa biết nên được thay bằng phương sai mẫu, làm thống kê dao động rộng hơn. Phân phối $t$ với $n-1$ bậc tự do mô tả đúng phần dao động thêm đó.")),
        ("pit", Text("Tra bảng với bậc tự do sai hoặc dùng ngưỡng $1,96$ cho mẫu nhỏ. Với $df=15$ và mức $5\\%$ hai phía, ngưỡng đúng là $2,131$.")),
    ])),
    ("f-test", Object(&[
        ("why", Text("Nếu hai tổng thể cùng phương sai thì $s_1^2/s_2^2$ xấp xỉ $1$. Bình phương của một thống kê $t$ cũng chính là một thống kê $F$ có tử và mẫu mỗi bên một bậc tự do.")),
        ("pit", Text("Đặt phương sai nhỏ ở tử rồi so với bảng một phía, hoặc coi $F$ lớn là bằng chứng hai trung bình khác nhau. $F$ so sánh phương sai, không so sánh trung bình.")),
    ])),
    ("nang-suat-in", Object(&[
        ("why", Text("Tổng số giờ máy cần cho đơn hàng không đổi. Hai máy chạy một giờ làm được bằng một máy chạy hai giờ.")),
        ("pit", Text("Nếu máy phải chờ nhau hoặc mất thời gian chuẩn bị, quy tắc này có thể không còn đúng.")),
    ])),
    ("chi-phi-in", Object(&[
        ("why", Text("Trừ phí cố định khỏi tổng tiền sẽ còn chi phí in. Chia phần này cho đơn giá dương để tìm số tờ.")),
        ("pit", Text("Phí thiết kế chỉ tính một lần. Nếu kết quả không nguyên thì không có số tờ phù hợp chính xác.")),
    ])),
    ("hoa-von", Object(&[
        ("why", Text("Mỗi sản phẩm bán ra giúp bù một phần chi phí cố định bằng giá bán trừ chi phí biến đổi của sản phẩm đó.")),
        ("pit", Text("Khi chi phí cố định dương, giá bán phải cao hơn chi phí biến đổi mỗi món mới có thể hòa vốn. Nếu thương không nguyên, làm tròn lên chỉ cho mức bán tối thiểu để không lỗ.")),
    ])),
    ("gia-ti-le", Object(&[
        ("why", Text("Chia tổng tiền cho số sản phẩm dương luôn cho cùng một đơn giá.")),
        ("pit", Text("Nếu cửa hàng giảm giá theo số lượng thì cần kiểm tra lại đơn giá.")),
    ])),
    ("so-sanh-goi", Object(&[
        ("why", Text("Khoản chênh lệch phí ban đầu được bù dần bằng phần tiết kiệm mỗi giờ.")),
        ("pit", Text("Chỉ xét thời gian thuê dương. Nếu đơn giá giờ bằng nhau thì không chia cho hiệu hai đơn giá.")),
    ])),
    ("he-gia-ve", Object(&[
        ("why", Text("Nếu tạm tính tất cả theo giá thấp, mỗi vé giá cao làm tổng tiền tăng đúng bằng chênh lệch hai giá.")),
        ("pit", Text("Hai giá phải khác nhau. Số vé mỗi loại phải là số nguyên không âm và tổng bằng số vé đã bán.")),
    ])),
    ("hoc-may-7", Object(&[
        ("why", Text("Chỉ đếm tài liệu liên quan trong kết quả. Chia cho số tài liệu liên quan trong toàn kho rồi nhân 100.")),
        ("pit", Text("Chia cho 10 sẽ cho độ chính xác truy xuất, một chỉ số khác.")),
    ])),
    ("hoc-may-8", Object(&[
        ("why", Text("Thay đầu vào bằng 4 rồi nhân với hệ số góc. Cộng hệ số tự do sau phép nhân.")),
        ("pit", Text("Không nhân cả hệ số tự do với đầu vào.")),
    ])),
    ("hoc-may-9", Object(&[
        ("why", Text("Tính hiệu giữa giá trị thật và dự đoán. Bình phương toàn bộ hiệu vừa tính.")),
        ("pit", Text("Bình phương của hiệu khác hiệu hai bình phương nói chung.")),
    ])),
    ("hoc-may-10", Object(&[
        ("why", Text("Đếm số mẫu B bằng cách lấy 10 trừ số mẫu A. Hai thứ tự AB và BA có xác suất bằng nhau nên cần nhân đôi.")),
        ("pit", Text("Khi so sánh phép chia, cần tính trọng số theo kích thước lá.")),
    ])),
    ("hoc-may-11", Object(&[
        ("why", Text("Lấy phần dư ban đầu làm số hạng ở bước 0. Mỗi cây chia đôi phần dư nên sau $n$ cây ta chia cho $2^n$.")),
        ("pit", Text("Hệ số giảm cố định chỉ đúng theo giả thiết của bài.")),
    ])),
    ("hoc-may-12", Object(&[
        ("why", Text("Tính đạo hàm tại điểm hiện tại bằng $2(w-c)$. Trừ một phần tư đạo hàm để đi về phía cực tiểu.")),
        ("pit", Text("Đạo hàm âm làm $w$ tăng. Giảm lỗi huấn luyện chưa đảm bảo giảm lỗi xác thực.")),
    ])),
    ("hoc-may-tiep-7", Object(&[
        ("why", Text("Khoanh nhóm đã lấy rồi đếm tài liệu đúng trong nhóm. Lấy số đúng chia số đã lấy rồi nhân 100. Ở đây số đã lấy luôn dương.")),
        ("pit", Text("Nếu chưa lấy tài liệu nào, phép chia này không xác định.")),
    ])),
    ("hoc-may-tiep-8", Object(&[
        ("why", Text("Trừ 1 trước, sau đó so sánh với 0. Chọn số lớn hơn giữa 0 và hiệu vừa tính, hoặc 0 khi hai số bằng nhau.")),
        ("pit", Text("Đừng đổi số âm thành số đối của nó. Đó là thao tác lấy giá trị tuyệt đối.")),
    ])),
    ("hoc-may-tiep-9", Object(&[
        ("why", Text("Bình phương từng số trước khi cộng. Có hai dự đoán nên chia tổng bình phương cho 2.")),
        ("pit", Text("Bình phương của trung bình có thể bằng 0 dù cả hai dự đoán đều sai.")),
    ])),
    ("hoc-may-tiep-10", Object(&[
        ("why", Text("Hãy coi giá trị thứ hai xuất hiện ba lần và giá trị đầu xuất hiện một lần. Giá trị thứ hai đóng góp ba phần, giá trị đầu đóng góp một phần.")),
        ("pit", Text("Đầu ra phải nằm giữa hai giá trị, kể cả hai đầu mút.")),
    ])),
    ("hoc-may-tiep-11", Object(&[
        ("why", Text("Với số dương $a$, $\\exp(\\ln a)=a$. Chia giá trị mũ thứ nhất cho tổng cả hai rồi nhân 100.")),
        ("pit", Text("Không chia trực tiếp hai logarit. Cả hai có thể bằng 0 mà Softmax vẫn xác định.")),
    ])),
    ("hoc-may-tiep-12", Object(&[
        ("why", Text("Đếm số thư có từ khóa riêng trong mỗi nhóm. Chia số thư rác khớp cho tổng số thư khớp dương. Nhân cả tử và mẫu với 10 để bỏ số thập phân.")),
        ("pit", Text("80% là xác suất thấy từ khóa khi biết thư rác. Đảo điều kiện có thể thay đổi kết quả.")),
    ])),
]);
