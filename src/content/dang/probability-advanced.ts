import type { TopicDang } from "./types.ts";

const R = String.raw;

export const probabilityAdvancedDang: TopicDang = {
  id: "probability-advanced",
  title: "Xác suất nâng cao",
  dang: [
    {
      name: "Tính kỳ vọng biến rời rạc",
      nhanDang: "Dạng bài cho bảng giá trị và xác suất của biến ngẫu nhiên rời rạc.",
      phuongPhap: "Tính $E[X]=\\sum xP(X=x)$ bằng cách nhân từng giá trị với xác suất rồi cộng.",
      viDu: {
        prompt: R`Biến $X$ nhận $0,1,2$ với xác suất $0{,}2;0{,}5;0{,}3$. Tính $E[X]$.`,
        steps: [
          { claim: R`Tính $E[X]=0\cdot0{,}2+1\cdot0{,}5+2\cdot0{,}3$.`, why: R`Mỗi số hạng là giá trị nhân với xác suất tương ứng.` },
          { claim: R`Kết quả bằng $1{,}1$.`, why: R`Tính tổng $0+0{,}5+0{,}6$ được $1{,}1$.` },
        ],
        ket: R`Kỳ vọng $E[X]$ bằng $1{,}1$.`,
        check: { expr: "0*Rational(1,5)+1*Rational(1,2)+2*Rational(3,10)", expect: "Rational(11,10)" },
      },
      loi: R`Lấy trung bình cộng các giá trị mà quên trọng số xác suất sẽ cho kết quả sai.`,
      luyen: {
        prompt: R`Biến $Y$ nhận $1,2,3$ với xác suất $0{,}2;0{,}3;0{,}5$. Tính $E[Y]$.`,
        think: R`Nhân từng giá trị với xác suất rồi cộng lại.`,
        answer: R`Kỳ vọng bằng $2{,}3$.`,
        steps: [
          { claim: R`Tính $E[Y]=1\cdot0{,}2+2\cdot0{,}3+3\cdot0{,}5$.`, why: R`Áp dụng công thức kỳ vọng cho biến rời rạc.` },
          { claim: R`Kết quả bằng $2{,}3$.`, why: R`Tính tổng $0{,}2+0{,}6+1{,}5$ được $2{,}3$.` },
        ],
        check: { expr: "1*Rational(1,5)+2*Rational(3,10)+3*Rational(1,2)", expect: "Rational(23,10)" },
        kind: "luyen",
      },
    },
    {
      name: "Tính phương sai từ kỳ vọng",
      nhanDang: "Dạng bài cho $E[X]$ và $E[X^2]$ hoặc cho bảng phân phối để tính phương sai.",
      phuongPhap: "Dùng công thức $\\operatorname{Var}(X)=E[X^2]-(E[X])^2$.",
      viDu: {
        prompt: R`Cho $E[X]=2$ và $E[X^2]=5$. Tính $\operatorname{Var}(X)$.`,
        steps: [
          { claim: R`Bình phương kỳ vọng cho $(E[X])^2=4$.`, why: R`Tính $2^2=4$.` },
          { claim: R`Theo công thức, $\operatorname{Var}(X)=5-4=1$.`, why: R`Lấy $E[X^2]$ trừ bình phương kỳ vọng.` },
        ],
        ket: R`Phương sai bằng $1$.`,
        check: { expr: "5-2**2", expect: "1" },
      },
      loi: R`Quên bình phương $E[X]$ hoặc trừ nhầm thứ tự là lỗi phổ biến.`,
      luyen: {
        prompt: R`Cho $E[X]=1$ và $E[X^2]=2$. Tính $\operatorname{Var}(X)$.`,
        think: R`Lấy moment bậc hai trừ bình phương kỳ vọng.`,
        answer: R`Phương sai bằng $1$.`,
        steps: [
          { claim: R`Bình phương kỳ vọng cho $(E[X])^2=1$.`, why: R`Tính $1^2=1$.` },
          { claim: R`Ta có $\operatorname{Var}(X)=1$.`, why: R`Tính $2-1=1$.` },
        ],
        check: { expr: "2-1**2", expect: "1" },
        kind: "luyen",
      },
    },
    {
      name: "Tính xác suất nhị thức",
      nhanDang: "Dạng bài có số phép thử cố định, hai kết quả, độc lập và cùng xác suất.",
      phuongPhap: "Dùng công thức $P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}$.",
      viDu: {
        prompt: R`Với $X\sim \operatorname{Bin}(4,0{,}5)$, tính $P(X=2)$.`,
        steps: [
          { claim: R`Có $\binom{4}{2}=6$ cách chọn vị trí thành công.`, why: R`Chọn 2 trong 4 phép thử là $C_4^2=6$.` },
          { claim: R`Nên $P(X=2)=6\cdot(0{,}5)^4=3/8$.`, why: R`Nhân hệ số tổ hợp với $p^2(1-p)^2=(0{,}5)^4$.` },
        ],
        ket: R`Xác suất bằng $\frac{3}{8}$.`,
        check: { expr: "binomial(4,2)*Rational(1,16)", expect: "Rational(3,8)" },
      },
      loi: R`Quên hệ số tổ hợp $\binom{n}{k}$ sẽ làm thiếu số trường hợp thuận lợi.`,
      luyen: {
        prompt: R`Với $X\sim \operatorname{Bin}(3,0{,}5)$, tính $P(X=1)$.`,
        think: R`Chọn 1 phép thử thành công trong 3 phép thử.`,
        answer: R`Xác suất bằng $\frac{3}{8}$.`,
        steps: [
          { claim: R`Có $\binom{3}{1}=3$ cách chọn vị trí thành công.`, why: R`Chọn 1 trong 3 phép thử là $C_3^1=3$.` },
          { claim: R`Nên $P(X=1)=3\cdot(0{,}5)^3=3/8$.`, why: R`Nhân $\binom{3}{1}$ với $p(1-p)^2=(0{,}5)^3$.` },
        ],
        check: { expr: "binomial(3,1)*Rational(1,8)", expect: "Rational(3,8)" },
        kind: "luyen",
      },
    },
    {
      name: "Kỳ vọng và phương sai của biến đổi tuyến tính",
      nhanDang: "Dạng bài cho $E[X]$, $\\operatorname{Var}(X)$ và một đại lượng mới $Y=aX+b$, như đổi đơn vị hay tính lương có thưởng.",
      phuongPhap: "Dùng $E[aX+b]=aE[X]+b$ và $\\operatorname{Var}(aX+b)=a^2\\operatorname{Var}(X)$. Hằng số $b$ chỉ dời giá trị nên không đổi độ phân tán.",
      viDu: {
        prompt: R`Biến $X$ có $E[X]=4$ và $\operatorname{Var}(X)=2$. Đặt $Y=3X-5$. Tính $E[Y]$ và $\operatorname{Var}(Y)$.`,
        steps: [
          { claim: R`Ta có $E[Y]=3\cdot4-5=7$.`, why: R`Kỳ vọng đi qua phép nhân và phép cộng hằng số.` },
          { claim: R`Ta có $\operatorname{Var}(Y)=3^2\cdot2=18$.`, why: R`Nhân với $3$ giãn mọi độ lệch $3$ lần, nên bình phương độ lệch gấp $9$ lần; trừ $5$ không đổi độ lệch.` },
        ],
        ket: R`Ta có $E[Y]=7$ và $\operatorname{Var}(Y)=18$.`,
        checks: [
          { expr: "3*4-5", expect: "7" },
          { expr: "3**2*2", expect: "18" },
        ],
      },
      loi: R`Viết $\operatorname{Var}(3X-5)=3\operatorname{Var}(X)-5$. Phương sai nhân với $a^2$ và bỏ qua hằng số $b$.`,
      ungDung: "Đổi điểm thang 10 sang thang 100, đổi độ C sang độ F, tính tổng thu nhập khi có phần cố định và phần theo sản phẩm.",
      kyNang: "Tách phần dời và phần co giãn của một đại lượng.",
      luyen: {
        prompt: R`Thu nhập một ngày là $Y=2X+1$ (trăm nghìn đồng), với $X$ là số đơn hàng, $E[X]=3$ và $\operatorname{Var}(X)=1{,}5$. Tính $E[Y]$ và $\operatorname{Var}(Y)$.`,
        think: R`Phần cố định $1$ chỉ làm dời kỳ vọng.`,
        answer: R`Ta có $E[Y]=7$ và $\operatorname{Var}(Y)=6$.`,
        steps: [
          { claim: R`Ta có $E[Y]=2\cdot3+1=7$.`, why: R`Áp dụng $E[aX+b]=aE[X]+b$.` },
          { claim: R`Ta có $\operatorname{Var}(Y)=2^2\cdot1{,}5=6$.`, why: R`Áp dụng $\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$.` },
        ],
        checks: [
          { expr: "2*3+1", expect: "7" },
          { expr: "2**2*Rational(3,2)", expect: "6" },
        ],
        kind: "thuc-te",
      },
    },
    {
      name: "Kỳ vọng và phương sai của phân phối nhị thức",
      nhanDang: "Dạng bài hỏi trung bình hoặc độ phân tán của số lần thành công trong $n$ phép thử độc lập cùng xác suất $p$.",
      phuongPhap: "Với $X\\sim\\operatorname{Bin}(n,p)$ thì $E[X]=np$ và $\\operatorname{Var}(X)=np(1-p)$. Không cần lập bảng phân phối.",
      viDu: {
        prompt: R`Một xạ thủ bắn trúng mỗi phát với xác suất $0{,}3$, độc lập. Bắn $20$ phát, gọi $X$ là số phát trúng. Tính $E[X]$ và $\operatorname{Var}(X)$.`,
        steps: [
          { claim: R`Ta có $X\sim\operatorname{Bin}(20;\,0{,}3)$.`, why: R`Có $20$ phép thử độc lập, hai kết quả, cùng xác suất trúng.` },
          { claim: R`Ta có $E[X]=20\cdot0{,}3=6$.`, why: R`Mỗi phát đóng góp trung bình $0{,}3$ phát trúng.` },
          { claim: R`Ta có $\operatorname{Var}(X)=20\cdot0{,}3\cdot0{,}7=4{,}2$.`, why: R`Phương sai của tổng các phép thử độc lập bằng tổng phương sai $p(1-p)$ của từng phép thử.` },
        ],
        ket: R`Ta có $E[X]=6$ và $\operatorname{Var}(X)=4{,}2$.`,
        checks: [
          { expr: "20*Rational(3,10)", expect: "6" },
          { expr: "20*Rational(3,10)*Rational(7,10)", expect: "Rational(21,5)" },
        ],
      },
      loi: R`Viết $\operatorname{Var}(X)=np$, quên nhân $1-p$. Phương sai luôn nhỏ hơn kỳ vọng khi $0<p<1$.`,
      ungDung: "Ước lượng số khách đến, số sản phẩm lỗi trong một lô, số câu đúng khi đoán.",
      kyNang: "Nhận ra mô hình nhị thức rồi dùng công thức thay vì liệt kê.",
      luyen: {
        prompt: R`Một lô có tỉ lệ lỗi $0{,}1$. Lấy ngẫu nhiên $50$ sản phẩm, coi các lần lấy độc lập. Tính kỳ vọng và phương sai số sản phẩm lỗi.`,
        think: R`Dùng $np$ và $np(1-p)$ với $n=50$, $p=0{,}1$.`,
        answer: R`Kỳ vọng bằng $5$ và phương sai bằng $4{,}5$.`,
        steps: [
          { claim: R`Ta có $E[X]=50\cdot0{,}1=5$.`, why: R`Áp dụng $E[X]=np$.` },
          { claim: R`Ta có $\operatorname{Var}(X)=50\cdot0{,}1\cdot0{,}9=4{,}5$.`, why: R`Áp dụng $\operatorname{Var}(X)=np(1-p)$.` },
        ],
        checks: [
          { expr: "50*Rational(1,10)", expect: "5" },
          { expr: "50*Rational(1,10)*Rational(9,10)", expect: "Rational(9,2)" },
        ],
        kind: "thuc-te",
      },
    },
    {
      name: "Chuẩn hóa và quy tắc 68–95–99,7",
      nhanDang: "Dạng bài cho $X\\sim N(\\mu,\\sigma^2)$ và hỏi xác suất $X$ nằm trong một khoảng cách $\\mu$ một, hai hay ba lần $\\sigma$.",
      phuongPhap: "Tính $z=\\frac{x-\\mu}{\\sigma}$. Khoảng $|z|\\le1$ chứa khoảng $68\\%$, $|z|\\le2$ chứa khoảng $95\\%$, $|z|\\le3$ chứa khoảng $99{,}7\\%$. Phần còn lại chia đều hai đuôi vì phân phối đối xứng.",
      viDu: {
        prompt: R`Chiều cao $X$ (cm) của học sinh một trường có $X\sim N(160;\,5^2)$. Ước lượng $P(X>170)$.`,
        steps: [
          { claim: R`Ta có $z=\frac{170-160}{5}=2$.`, why: R`Chuẩn hóa cho biết $170$ cm cách trung bình hai độ lệch chuẩn.` },
          { claim: R`Khoảng $|z|\le2$ chứa khoảng $95\%$, nên hai đuôi chiếm khoảng $5\%$.`, why: R`Đó là quy tắc 68–95–99,7.` },
          { claim: R`Ta có $P(X>170)\approx\frac{5\%}{2}=2{,}5\%$.`, why: R`Phân phối chuẩn đối xứng nên hai đuôi bằng nhau.` },
        ],
        ket: R`Khoảng $2{,}5\%$ học sinh cao hơn $170$ cm.`,
        checks: [
          { expr: "(170-160)/5", expect: "2" },
          { expr: "(1-Rational(95,100))/2", expect: "Rational(1,40)" },
        ],
      },
      loi: R`Lấy cả $5\%$ làm đáp số cho một đuôi. Phần ngoài khoảng gồm hai đuôi, mỗi đuôi một nửa.`,
      ungDung: "Đọc phổ điểm thi, kiểm soát kích thước sản phẩm, đặt ngưỡng cảnh báo cho số đo.",
      kyNang: "Đổi một giá trị sang số độ lệch chuẩn để so với mốc quen thuộc.",
      luyen: {
        prompt: R`Khối lượng gói bánh $X\sim N(50;\,2^2)$ gam. Ước lượng tỉ lệ gói có khối lượng từ $44$ đến $56$ gam.`,
        think: R`Hai mốc cách trung bình bao nhiêu độ lệch chuẩn?`,
        answer: R`Khoảng $99{,}7\%$ số gói.`,
        steps: [
          { claim: R`Ta có $z=\frac{56-50}{2}=3$ và $z=\frac{44-50}{2}=-3$.`, why: R`Chuẩn hóa hai đầu khoảng.` },
          { claim: R`Tỉ lệ cần tìm khoảng $99{,}7\%$.`, why: R`Khoảng $|z|\le3$ chứa khoảng $99{,}7\%$ phân phối chuẩn.` },
        ],
        checks: [
          { expr: "(56-50)/2", expect: "3" },
          { expr: "(44-50)/2", expect: "-3" },
        ],
        kind: "thuc-te",
      },
    },
    {
      name: "Sai số chuẩn và định lý giới hạn trung tâm",
      nhanDang: "Dạng bài hỏi về trung bình của một mẫu lớn: trung bình mẫu dao động bao nhiêu quanh trung bình tổng thể.",
      phuongPhap: "Với mẫu $n$ quan sát độc lập, $\\bar X$ có kỳ vọng $\\mu$ và độ lệch chuẩn $\\frac{\\sigma}{\\sqrt n}$, gọi là sai số chuẩn. Khi $n$ lớn, $\\bar X$ xấp xỉ chuẩn, nên chuẩn hóa bằng sai số chuẩn rồi dùng quy tắc 68–95–99,7.",
      viDu: {
        prompt: R`Thời gian phục vụ một khách có $\mu=70$ giây, $\sigma=12$ giây. Lấy mẫu $36$ khách độc lập. Ước lượng $P(\bar X>74)$.`,
        steps: [
          { claim: R`Sai số chuẩn là $\frac{12}{\sqrt{36}}=2$ giây.`, why: R`Lấy trung bình của $n$ giá trị độc lập làm độ lệch chuẩn giảm $\sqrt n$ lần.` },
          { claim: R`Ta có $z=\frac{74-70}{2}=2$.`, why: R`Chuẩn hóa trung bình mẫu bằng sai số chuẩn, không phải bằng $\sigma$.` },
          { claim: R`Ta có $P(\bar X>74)\approx2{,}5\%$.`, why: R`Theo định lý giới hạn trung tâm, $\bar X$ xấp xỉ chuẩn; một đuôi ngoài hai độ lệch chuẩn chiếm khoảng $2{,}5\%$.` },
        ],
        ket: R`Xác suất khoảng $2{,}5\%$.`,
        checks: [
          { expr: "12/sqrt(36)", expect: "2" },
          { expr: "(74-70)/(12/sqrt(36))", expect: "2" },
        ],
      },
      loi: R`Chia cho $\sigma$ thay vì $\frac{\sigma}{\sqrt n}$ khi chuẩn hóa trung bình mẫu, được $z=\frac{4}{12}$ và kết luận sai rằng chuyện này rất thường gặp.`,
      ungDung: "Thăm dò ý kiến, kiểm tra chất lượng theo lô, đo thời gian chờ trung bình.",
      kyNang: "Phân biệt độ phân tán của một cá thể với độ phân tán của trung bình nhiều cá thể.",
      luyen: {
        prompt: R`Điểm thi có $\sigma=10$. Lấy ngẫu nhiên $25$ bài độc lập. Trong khoảng nào quanh $\mu$ thì trung bình mẫu rơi vào với xác suất khoảng $95\%$?`,
        think: R`Tính sai số chuẩn rồi lấy hai lần.`,
        answer: R`Trong khoảng $\mu\pm4$ điểm.`,
        steps: [
          { claim: R`Sai số chuẩn là $\frac{10}{\sqrt{25}}=2$.`, why: R`Áp dụng $\frac{\sigma}{\sqrt n}$.` },
          { claim: R`Khoảng cần tìm là $\mu\pm2\cdot2=\mu\pm4$.`, why: R`Khoảng hai sai số chuẩn chứa khoảng $95\%$.` },
        ],
        checks: [
          { expr: "10/sqrt(25)", expect: "2" },
          { expr: "2*10/sqrt(25)", expect: "4" },
        ],
        kind: "thuc-te",
      },
    },
    {
      name: "Phương sai của tổng và hiệu hai biến độc lập",
      nhanDang: "Dạng bài ghép hai đại lượng ngẫu nhiên độc lập, như tổng thời gian hai công đoạn hay chênh lệch hai số đo.",
      phuongPhap: "Kỳ vọng cộng trừ bình thường. Với $X$, $Y$ độc lập, $\\operatorname{Var}(X+Y)=\\operatorname{Var}(X-Y)=\\operatorname{Var}(X)+\\operatorname{Var}(Y)$. Cộng phương sai rồi mới lấy căn, không cộng độ lệch chuẩn.",
      viDu: {
        prompt: R`Hai công đoạn độc lập có độ lệch chuẩn thời gian $3$ phút và $4$ phút. Tính độ lệch chuẩn của tổng thời gian.`,
        steps: [
          { claim: R`Ta có $\operatorname{Var}(X+Y)=3^2+4^2=25$.`, why: R`Với hai biến độc lập, phương sai của tổng bằng tổng phương sai.` },
          { claim: R`Độ lệch chuẩn của tổng là $\sqrt{25}=5$ phút.`, why: R`Độ lệch chuẩn là căn bậc hai của phương sai.` },
        ],
        ket: R`Độ lệch chuẩn của tổng thời gian là $5$ phút, nhỏ hơn $3+4=7$.`,
        checks: [
          { expr: "3**2+4**2", expect: "25" },
          { expr: "sqrt(3**2+4**2)", expect: "5" },
        ],
      },
      loi: R`Viết $\operatorname{Var}(X-Y)=\operatorname{Var}(X)-\operatorname{Var}(Y)$. Trừ một biến ngẫu nhiên vẫn thêm độ bất định, nên phương sai vẫn cộng.`,
      ungDung: "Ước lượng thời gian một chuỗi việc, sai số khi đo hiệu hai cân, rủi ro khi gộp hai khoản đầu tư độc lập.",
      kyNang: "Biết khi nào được cộng và cộng cái gì: cộng phương sai, không cộng độ lệch chuẩn.",
      luyen: {
        prompt: R`$X$ và $Y$ độc lập, $\operatorname{Var}(X)=4$, $\operatorname{Var}(Y)=9$. Tính $\operatorname{Var}(X-Y)$.`,
        think: R`Hiệu hai biến độc lập vẫn cộng phương sai.`,
        answer: R`Ta có $\operatorname{Var}(X-Y)=13$.`,
        steps: [
          { claim: R`Ta có $\operatorname{Var}(-Y)=(-1)^2\operatorname{Var}(Y)=9$.`, why: R`Nhân với $-1$ làm phương sai nhân với $(-1)^2=1$.` },
          { claim: R`Ta có $\operatorname{Var}(X-Y)=4+9=13$.`, why: R`Cộng phương sai của hai biến độc lập $X$ và $-Y$.` },
        ],
        checks: [
          { expr: "4+(-1)**2*9", expect: "13" },
        ],
        kind: "luyen",
      },
    },
    {
      name: "Chờ đến lần thành công đầu tiên",
      nhanDang: "Dạng bài lặp một phép thử độc lập cùng xác suất $p$ cho tới khi thành công, hỏi số lần thử.",
      phuongPhap: "Gọi $X$ là số lần thử đến lần thành công đầu. Khi đó $P(X=k)=(1-p)^{k-1}p$, $P(X>k)=(1-p)^k$ và $E[X]=\\frac1p$.",
      viDu: {
        prompt: R`Gieo một xúc xắc đều cho tới khi ra mặt $6$. Tính số lần gieo trung bình và xác suất lần đầu ra $6$ ở lần thứ $3$.`,
        steps: [
          { claim: R`Ta có $E[X]=\frac{1}{1/6}=6$ lần.`, why: R`Mỗi lần có $\frac16$ cơ hội, nên trung bình cần $6$ lần.` },
          { claim: R`Ta có $P(X=3)=\left(\frac56\right)^2\cdot\frac16=\frac{25}{216}$.`, why: R`Hai lần đầu không ra $6$, lần thứ ba ra $6$, các lần độc lập.` },
        ],
        ket: R`Trung bình $6$ lần, và $P(X=3)=\frac{25}{216}$.`,
        checks: [
          { expr: "1/Rational(1,6)", expect: "6" },
          { expr: "Rational(5,6)**2*Rational(1,6)", expect: "Rational(25,216)" },
        ],
      },
      loi: R`Nghĩ rằng sau nhiều lần thất bại thì lần sau dễ thành công hơn. Các lần thử độc lập nên xác suất mỗi lần vẫn là $p$.`,
      ungDung: "Số cuộc gọi đến khi có người nghe, số lần đăng nhập đến khi thành công, số hộp mở đến khi gặp quà.",
      kyNang: "Viết xác suất cho một chuỗi sự kiện độc lập và nhận ra trực giác sai về vận may.",
      luyen: {
        prompt: R`Mỗi cuộc gọi chào hàng thành công với xác suất $0{,}2$, độc lập. Tính số cuộc gọi trung bình đến lần thành công đầu và xác suất phải gọi hơn $3$ cuộc.`,
        think: R`Gọi hơn $3$ cuộc nghĩa là ba cuộc đầu đều thất bại.`,
        answer: R`Trung bình $5$ cuộc, và xác suất gọi hơn $3$ cuộc là $0{,}512$.`,
        steps: [
          { claim: R`Ta có $E[X]=\frac{1}{0{,}2}=5$.`, why: R`Áp dụng $E[X]=\frac1p$.` },
          { claim: R`Ta có $P(X>3)=0{,}8^3=0{,}512$.`, why: R`Ba cuộc đầu đều thất bại, mỗi cuộc với xác suất $0{,}8$.` },
        ],
        checks: [
          { expr: "1/Rational(1,5)", expect: "5" },
          { expr: "Rational(4,5)**3", expect: "Rational(64,125)" },
        ],
        kind: "thuc-te",
      },
    },
    {
      name: "Giá trị kỳ vọng của một quyết định",
      nhanDang: "Dạng bài có tiền thắng thua hoặc chi phí đi kèm xác suất: trò chơi, vé số, bảo hiểm, đầu tư.",
      phuongPhap: "Lập bảng lời lỗ ròng cho từng kết quả, nhân với xác suất rồi cộng. Kỳ vọng âm nghĩa là chơi lâu dài sẽ mất trung bình chừng ấy mỗi lần.",
      viDu: {
        prompt: R`Trả $10$ nghìn đồng để chơi một lượt. Thắng nhận $50$ nghìn đồng với xác suất $0{,}15$, thua không nhận gì. Tính lời lỗ kỳ vọng mỗi lượt.`,
        steps: [
          { claim: R`Lời ròng khi thắng là $40$, khi thua là $-10$ nghìn đồng.`, why: R`Trừ tiền vé khỏi tiền nhận được.` },
          { claim: R`Ta có $E=40\cdot0{,}15+(-10)\cdot0{,}85=-2{,}5$ nghìn đồng.`, why: R`Nhân lời ròng với xác suất rồi cộng.` },
        ],
        ket: R`Mỗi lượt người chơi mất trung bình $2{,}5$ nghìn đồng, nên trò chơi không công bằng.`,
        checks: [
          { expr: "40*Rational(15,100)+(-10)*Rational(85,100)", expect: "Rational(-5,2)" },
        ],
      },
      loi: R`Quên trừ tiền vé khỏi tiền thắng, tính $50\cdot0{,}15=7{,}5$ rồi kết luận có lời.`,
      ungDung: "Đánh giá vé số, khuyến mãi, bảo hiểm, quyết định có nên mua bảo hành mở rộng.",
      kyNang: "Biến một lựa chọn có rủi ro thành một con số để so sánh, và biết con số đó nói gì về lâu dài.",
      luyen: {
        prompt: R`Một công ty bán bảo hiểm phí $300$ nghìn đồng một năm. Xác suất phải bồi thường $20$ triệu đồng là $0{,}01$. Tính lãi kỳ vọng của công ty trên mỗi hợp đồng.`,
        think: R`Chi bồi thường kỳ vọng là $20\,000\cdot0{,}01$ nghìn đồng.`,
        answer: R`Công ty lãi trung bình $100$ nghìn đồng mỗi hợp đồng.`,
        steps: [
          { claim: R`Chi bồi thường kỳ vọng là $20\,000\cdot0{,}01=200$ nghìn đồng.`, why: R`Nhân khoản bồi thường với xác suất xảy ra.` },
          { claim: R`Lãi kỳ vọng là $300-200=100$ nghìn đồng.`, why: R`Lấy phí thu trừ chi kỳ vọng.` },
        ],
        checks: [
          { expr: "300-20000*Rational(1,100)", expect: "100" },
        ],
        kind: "thuc-te",
      },
    },
    {
      name: "Bất đẳng thức Chebyshev",
      nhanDang: "Dạng bài chỉ biết kỳ vọng và độ lệch chuẩn, không biết phân phối, nhưng cần chặn xác suất lệch xa.",
      phuongPhap: "Với mọi phân phối có phương sai, $P(|X-\\mu|\\ge k\\sigma)\\le\\frac{1}{k^2}$ khi $k>0$. Nghĩa là ít nhất $1-\\frac{1}{k^2}$ giá trị nằm trong $\\mu\\pm k\\sigma$.",
      viDu: {
        prompt: R`Số khách mỗi ngày có $\mu=50$ và $\sigma=5$, chưa rõ phân phối. Chặn trên $P(|X-50|\ge15)$.`,
        steps: [
          { claim: R`Ta có $15=3\sigma$ nên $k=3$.`, why: R`Đổi khoảng lệch sang số lần độ lệch chuẩn.` },
          { claim: R`Ta có $P(|X-50|\ge15)\le\frac{1}{3^2}=\frac19$.`, why: R`Áp dụng bất đẳng thức Chebyshev với $k=3$.` },
        ],
        ket: R`Xác suất lệch từ $15$ khách trở lên không quá $\frac19$.`,
        checks: [
          { expr: "15/5", expect: "3" },
          { expr: "1/Integer(3)**2", expect: "Rational(1,9)" },
        ],
      },
      loi: R`Dùng quy tắc 68–95–99,7 khi chưa biết phân phối là chuẩn. Chebyshev chặn yếu hơn nhưng đúng với mọi phân phối.`,
      ungDung: "Đặt ngưỡng tồn kho an toàn, cảnh báo số đo bất thường khi không có giả thiết về phân phối.",
      kyNang: "Rút ra kết luận chắc chắn từ ít thông tin, và biết giá phải trả là kết luận yếu hơn.",
      luyen: {
        prompt: R`Một đại lượng có $\mu=100$ và $\sigma=10$. Theo Chebyshev, ít nhất bao nhiêu phần trăm giá trị nằm trong khoảng từ $80$ đến $120$?`,
        think: R`Khoảng này là $\mu\pm2\sigma$.`,
        answer: R`Ít nhất $75\%$.`,
        steps: [
          { claim: R`Ta có $k=\frac{20}{10}=2$.`, why: R`Nửa độ rộng khoảng là $20$, bằng hai độ lệch chuẩn.` },
          { claim: R`Tỉ lệ trong khoảng ít nhất $1-\frac14=75\%$.`, why: R`Chebyshev cho phần ngoài khoảng không quá $\frac{1}{k^2}=\frac14$.` },
        ],
        checks: [
          { expr: "1-Rational(1,2**2)", expect: "Rational(3,4)" },
        ],
        kind: "luyen",
      },
    },
  ],
  sangTao: [
    {
      prompt: R`Số liệu giả định: một trò chơi cho $0,1,2$ điểm với xác suất $0{,}3;0{,}4;0{,}3$. Tính điểm kỳ vọng.`,
      think: R`Nhân điểm với xác suất rồi cộng.`,
      answer: R`Điểm kỳ vọng bằng 1 điểm.`,
      steps: [
        { claim: R`Tính $E[X]=0\cdot0{,}3+1\cdot0{,}4+2\cdot0{,}3$.`, why: R`Áp dụng công thức kỳ vọng cho bảng phân phối.` },
        { claim: R`Kết quả bằng $1$.`, why: R`Tính $0+0{,}4+0{,}6=1$.` },
      ],
      check: { expr: "0*Rational(3,10)+1*Rational(2,5)+2*Rational(3,10)", expect: "1" },
      kind: "thuc-te",
    },
    {
      prompt: R`Số liệu giả định: tỷ lệ sản phẩm đạt là $0{,}8$ trong 5 lần kiểm tra độc lập. Tính kỳ vọng số sản phẩm đạt.`,
      think: R`Đây là nhị thức nên dùng $E[X]=np$.`,
      answer: R`Kỳ vọng bằng 4 sản phẩm.`,
      steps: [
        { claim: R`Mô hình là $\operatorname{Bin}(5,0{,}8)$.`, why: R`Có 5 phép thử độc lập, mỗi phép có xác suất đạt $0{,}8$.` },
        { claim: R`Ta có $E[X]=4$.`, why: R`Áp dụng $np=5\cdot0{,}8=4$.` },
      ],
      check: { expr: "5*Rational(4,5)", expect: "4" },
      kind: "thuc-te",
    },
    {
      prompt: R`Số liệu giả định: biến $X$ có $E[X]=3$ và $E[X^2]=10$. Tính phương sai.`,
      think: R`Dùng công thức $E[X^2]-(E[X])^2$.`,
      answer: R`Phương sai bằng 1 đơn vị bình phương.`,
      steps: [
        { claim: R`Ta có $(E[X])^2=9$.`, why: R`Bình phương $3$ cho $9$.` },
        { claim: R`Phương sai bằng $1$.`, why: R`Tính $10-9=1$.` },
      ],
      check: { expr: "10-3**2", expect: "1" },
      kind: "thuc-te",
    },
    {
      prompt: R`Số liệu giả định: một bài kiểm tra có 2 câu đúng sai, đoán ngẫu nhiên. Tính xác suất đúng đúng 1 câu.`,
      think: R`Dùng nhị thức với $n=2,k=1,p=1/2$.`,
      answer: R`Xác suất bằng 1/2 lần.`,
      steps: [
        { claim: R`Có $\binom{2}{1}=2$ cách chọn câu đúng.`, why: R`Chọn 1 trong 2 câu là $C_2^1=2$.` },
        { claim: R`Xác suất bằng $1/2$.`, why: R`Tính $2\cdot(1/2)^2=2/4=1/2$.` },
      ],
      check: { expr: "binomial(2,1)*Rational(1,4)", expect: "Rational(1,2)" },
      kind: "thuc-te",
    },
    {
      prompt: R`Thay giả thiết phân phối $0,1,2$ bằng một phân phối có tham số $p$. Hãy tự ra một giá trị $p$ và dự đoán kỳ vọng.`,
      think: R`Chọn $P(X=0)=p,P(X=1)=1-p$ với $p=0{,}25$, khi đó $E[X]=0{,}75$.`,
      answer: R`Với $p=0{,}25$, kỳ vọng bằng $0{,}75$.`,
      steps: [
        { claim: R`Với Bernoulli, $E[X]=0\cdot p+1\cdot(1-p)=1-p$.`, why: R`Thay xác suất $p$ và $1-p$ vào công thức kỳ vọng.` },
        { claim: R`Với $p=0{,}25$ thì $E[X]=0{,}75$.`, why: R`Thay $p=0{,}25$ vào $1-p$ được $0{,}75$.` },
      ],
      check: { expr: "1-Rational(1,4)", expect: "Rational(3,4)" },
      kind: "tu-ra-de",
    },
  ],
};
