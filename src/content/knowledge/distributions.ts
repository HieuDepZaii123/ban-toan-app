import type { TopicKnowledge } from "./types.ts";

const R = String.raw;

export const distributionsKnowledge: TopicKnowledge = {
  id: "distributions",
  tongQuat: {
    la: R`Năm phân phối thường gặp gồm nhị thức, Poisson, chuẩn, đều và mũ. Mô phỏng bằng trình sinh ngẫu nhiên có hạt giống giúp quan sát tần suất tiến gần xác suất lý thuyết khi tăng số lượt lặp.`,
    dungDe: R`Dùng để mô hình số thành công trong n phép thử, số sự kiện trong khoảng thời gian, sai số đo, kết quả đồng khả năng trên một đoạn và thời gian chờ giữa các sự kiện.`,
    lienHe: R`Nối với Xác suất nâng cao qua biến ngẫu nhiên và kỳ vọng, với Thống kê mô tả qua trung bình và phương sai mẫu.`,
  },
  tuDau: [
    R`Mỗi sáng bạn đếm số tin nhắn nhận được trong giờ đầu tiên, và mỗi ngày con số một khác. Không đoán trước được hôm nay bao nhiêu, nhưng sau vài tuần bạn biết khá rõ con số nào hay gặp, con số nào hiếm. Bảng cho biết mỗi giá trị hay gặp đến đâu gọi là phân phối của đại lượng ấy.`,
    R`Nhiều hiện tượng rất khác nhau lại có cùng một kiểu phân phối. Đếm số lần thành công trong một số lượt cố định cho phân phối nhị thức. Đếm sự kiện hiếm trong một khoảng thời gian cho phân phối Poisson. Đo thời gian chờ đến sự kiện tiếp theo cho phân phối mũ, còn cộng nhiều sai số nhỏ cho phân phối chuẩn.`,
    R`Biết kiểu phân phối thì chỉ cần một hai con số để mô tả cả bảng: n và p cho nhị thức, tốc độ cho Poisson và mũ, trung bình và độ lệch chuẩn cho chuẩn. Từ đó ta tính được xác suất của mọi khoảng giá trị mà không phải chờ quan sát thêm.`,
    R`Các phân phối còn nối với nhau. Nhị thức với rất nhiều lượt và xác suất nhỏ trở thành Poisson, nhị thức với nhiều lượt và xác suất vừa phải trông giống đường chuẩn. Mô phỏng với hạt giống cố định giúp bạn tự kiểm chứng những mối nối đó trên máy.`,
  ],
  kyHieu: [
    {
      kh: R`$B(n,p)$`,
      doc: R`Phân phối nhị thức: số lần thành công trong n phép thử độc lập, mỗi lần thành công với xác suất p.`,
    },
    {
      kh: R`$\binom nk$`,
      doc: R`Số cách chọn k phần tử từ n phần tử, không kể thứ tự.`,
    },
    {
      kh: R`$\lambda$`,
      doc: R`Tham số Poisson, đọc là «lam-đa»: số sự kiện trung bình trong khoảng đang xét.`,
    },
    {
      kh: R`$N(\mu,\sigma^2)$`,
      doc: R`Phân phối chuẩn có trung bình $\mu$ và phương sai $\sigma^2$; tham số thứ hai là phương sai, không phải độ lệch chuẩn.`,
    },
    {
      kh: R`$U(a,b)$`,
      doc: R`Phân phối đều trên đoạn từ a đến b: mọi đoạn con dài bằng nhau có cùng xác suất.`,
    },
    {
      kh: R`$r$`,
      doc: R`Tốc độ của quá trình đến: số lượt trung bình trong một đơn vị thời gian; thời gian chờ trung bình là $\frac1r$.`,
    },
    {
      kh: R`$\Phi(z)$`,
      doc: R`Hàm phân phối chuẩn tắc: xác suất để biến chuẩn tắc không vượt quá z.`,
    },
    {
      kh: R`$\bar X$`,
      doc: R`Trung bình của N quan sát; độ lệch chuẩn của nó là sai số chuẩn $\frac{\sigma}{\sqrt N}$.`,
    },
  ],
  canBiet: [
    R`Phép thử Bernoulli độc lập và xác suất thành công p.`,
    R`Kỳ vọng E(X) và phương sai Var(X) của biến ngẫu nhiên.`,
    R`Histogram tần số và cách đọc tần suất tương đối.`,
  ],
  sections: [
    {
      title: R`Các phân phối rời rạc`,
      items: [
        {
          kind: "dinh-nghia",
          title: R`Nhị thức`,
          text: R`Số thành công X trong n phép thử Bernoulli độc lập, cùng xác suất p, có E(X)=np và Var(X)=np(1−p).`,
          de: R`Bạn ném bóng vào rổ 10 lần, mỗi lần trúng với cùng một khả năng và lần này không ảnh hưởng lần khác. Số lần trúng là một biến nhị thức. Trung bình bạn trúng np lần, và số lần trúng thường dao động quanh đó.`,
        },
        {
          kind: "dinh-nghia",
          title: R`Poisson`,
          text: R`Poisson(λ) mô hình số sự kiện trong khoảng cố định khi chúng xảy ra độc lập với cường độ λ. E(X)=Var(X)=λ.`,
          de: R`Số tin nhắn bạn nhận trong một giờ, số xe qua một ngã tư trong một phút: những sự kiện ấy đến lẻ tẻ, không hẹn trước và không phụ thuộc nhau. Poisson mô tả số sự kiện như vậy chỉ bằng một con số, là số sự kiện trung bình trong khoảng thời gian đang xét.`,
        },
        {
          kind: "cong-thuc",
          title: R`Xác suất nhị thức`,
          text: R`Nếu X có phân phối nhị thức với n phép thử và xác suất thành công p thì $P(X=k)=\binom nk p^k(1-p)^{n-k}$ với $k=0,1,\dots,n$. Tổng các xác suất này bằng $(p+1-p)^n=1$ theo nhị thức Newton.`,
          suy: [
            R`Một dãy kết quả cụ thể có đúng k lần thành công ở những vị trí đã chọn và $n-k$ lần thất bại ở các vị trí còn lại. Các phép thử độc lập nên xác suất của dãy ấy là $p^k(1-p)^{n-k}$.`,
            R`Số cách chọn k vị trí thành công trong n lượt là $\binom nk$, và mọi dãy như vậy có cùng xác suất. Các dãy đôi một xung khắc nên cộng lại được $\binom nk p^k(1-p)^{n-k}$.`,
          ],
        },
        {
          kind: "cong-thuc",
          title: R`Xác suất Poisson`,
          text: R`Nếu X có phân phối Poisson với tham số $\lambda>0$ thì $P(X=k)=\frac{e^{-\lambda}\lambda^k}{k!}$ với mọi số nguyên $k\ge0$. Các xác suất có tổng bằng 1 vì $\sum_{k\ge0}\frac{\lambda^k}{k!}=e^{\lambda}$.`,
          suy: [
            R`Theo khai triển Taylor của hàm mũ, $e^{\lambda}=\sum_{k\ge0}\frac{\lambda^k}{k!}$. Nhân hai vế với $e^{-\lambda}$ được $\sum_{k\ge0}\frac{e^{-\lambda}\lambda^k}{k!}=1$, nên các số này đúng là một phân phối xác suất.`,
            R`Kỳ vọng: $E(X)=\sum_{k\ge1}k\frac{e^{-\lambda}\lambda^k}{k!}=\lambda\sum_{k\ge1}\frac{e^{-\lambda}\lambda^{k-1}}{(k-1)!}=\lambda$, vì tổng sau cùng lại là tổng các xác suất Poisson.`,
            R`Tương tự $E(X(X-1))=\lambda^2$, nên $\operatorname{Var}(X)=E(X^2)-(E(X))^2=\lambda^2+\lambda-\lambda^2=\lambda$. Kỳ vọng và phương sai bằng nhau.`,
          ],
        },
        {
          kind: "dinh-ly",
          title: R`Poisson là giới hạn của nhị thức`,
          text: R`Cho $\lambda>0$ cố định và $p=\frac{\lambda}{n}$. Với mỗi số nguyên $k\ge0$ cố định, $\binom nk p^k(1-p)^{n-k}\to\frac{e^{-\lambda}\lambda^k}{k!}$ khi $n\to\infty$. Vì vậy Poisson mô hình tốt số sự kiện hiếm trong rất nhiều cơ hội độc lập.`,
          suy: [
            R`Viết $\binom nk p^k=\frac{n(n-1)\cdots(n-k+1)}{n^k}\cdot\frac{\lambda^k}{k!}$. Phân số đầu là tích của k thừa số $\frac{n-j}{n}$, mỗi thừa số tiến tới 1.`,
            R`Thừa số còn lại là $\left(1-\frac{\lambda}{n}\right)^{n-k}=\left(1-\frac{\lambda}{n}\right)^{n}\left(1-\frac{\lambda}{n}\right)^{-k}$. Theo giới hạn cơ bản của hàm mũ, thừa số đầu tiến tới $e^{-\lambda}$, thừa số sau tiến tới 1.`,
            R`Nhân các giới hạn lại được $\frac{e^{-\lambda}\lambda^k}{k!}$. Kỳ vọng $np=\lambda$ giữ nguyên trong suốt quá trình, còn phương sai $np(1-p)=\lambda\left(1-\frac{\lambda}{n}\right)$ tiến tới $\lambda$.`,
          ],
          suyKhac: [
            {
              cach: R`Bằng hàm sinh xác suất`,
              buoc: [
                R`Hàm sinh của biến đếm X là $G(s)=E(s^X)$. Một phép thử Bernoulli có $G(s)=1-p+ps$, và tổng n phép thử độc lập có $G(s)=(1-p+ps)^n=\left(1+\frac{\lambda(s-1)}{n}\right)^n$.`,
                R`Khi $n\to\infty$, biểu thức này tiến tới $e^{\lambda(s-1)}$ theo giới hạn $\left(1+\frac xn\right)^n\to e^x$.`,
                R`Hàm sinh của Poisson là $\sum_k\frac{e^{-\lambda}\lambda^k}{k!}s^k=e^{-\lambda}e^{\lambda s}=e^{\lambda(s-1)}$. Hàm sinh xác định phân phối, nên các xác suất nhị thức tiến tới các xác suất Poisson.`,
              ],
            },
          ],
        },
        {
          kind: "vi-du",
          text: R`Với n=10 và p=0,5, kỳ vọng bằng 5 và phương sai bằng 2,5. Sau 500 lượt, hãy so sánh hai đại lượng này với trung bình và phương sai thực nghiệm.`,
        },
        {
          kind: "vi-du",
          text: R`Một trang web ghi nhận trung bình 2 lỗi mỗi ngày theo mô hình Poisson. Xác suất một ngày không có lỗi là $e^{-2}\approx0{,}135$ và có đúng một lỗi là $2e^{-2}\approx0{,}271$. Vậy xác suất có nhiều nhất một lỗi là $3e^{-2}\approx0{,}406$.`,
        },
      ],
    },
    {
      title: R`Các phân phối liên tục`,
      items: [
        {
          kind: "dinh-nghia",
          title: R`Chuẩn`,
          text: R`N(μ, σ²) có mật độ đối xứng quanh μ, E(X)=μ và Var(X)=σ². Quy tắc 68–95–99,7 mô tả xác suất trong một, hai, ba độ lệch chuẩn.`,
          de: R`Chiều cao của học sinh cùng tuổi, sai số khi cân một vật: phần lớn giá trị nằm gần trung bình, càng ra xa càng hiếm, và lệch lên hay lệch xuống đều như nhau. Đồ thị mật độ khi đó có hình quả chuông, gọi là phân phối chuẩn.`,
        },
        {
          kind: "dinh-nghia",
          title: R`Đều và mũ`,
          text: R`U(a,b) có E(X)=(a+b)/2 và Var(X)=(b−a)²/12. Exponential(rate) có E(X)=1/rate và Var(X)=1/rate².`,
          de: R`Chọn ngẫu nhiên một thời điểm trong khoảng 10 phút thì mọi đoạn dài bằng nhau có khả năng như nhau: đó là phân phối đều. Thời gian chờ đến khi có cuộc gọi tiếp theo, khi cuộc gọi đến ngẫu nhiên đều đặn, thường theo phân phối mũ: chờ ngắn hay gặp, chờ rất lâu thì hiếm.`,
        },
        {
          kind: "luu-y",
          title: R`Hạt giống`,
          text: R`Cùng hạt giống cho cùng dãy mẫu, giúp kiểm chứng lại kết quả. Đổi hạt giống chỉ đổi dãy mẫu, không đổi phân phối lý thuyết.`,
        },
        {
          kind: "cong-thuc",
          title: R`Kỳ vọng của phân phối mũ`,
          text: R`Thời gian chờ mũ với tốc độ $r>0$ có mật độ $f(t)=re^{-rt}$ khi $t\ge0$ và kỳ vọng $E(T)=\int_0^\infty t\cdot re^{-rt}\,dt=\frac1r$. Tốc độ 6 lượt mỗi giờ cho thời gian chờ trung bình $\frac16$ giờ, tức 10 phút.`,
          suy: [
            R`Tích phân từng phần với $u=t$ và $dv=re^{-rt}dt$, ta có $v=-e^{-rt}$. Khi đó $\int_0^\infty t\cdot re^{-rt}\,dt=\left[-te^{-rt}\right]_0^\infty+\int_0^\infty e^{-rt}\,dt$.`,
            R`Số hạng trong ngoặc bằng 0 ở cả hai cận vì $te^{-rt}\to0$ khi $t\to\infty$. Tích phân còn lại bằng $\left[-\frac1re^{-rt}\right]_0^\infty=\frac1r$.`,
          ],
        },
        {
          kind: "tinh-chat",
          title: R`Tính không nhớ`,
          text: R`Với thời gian chờ mũ T, $P(T>s+t\mid T>s)=P(T>t)$ với mọi $s,t\ge0$. Đã chờ s phút mà chưa có lượt nào thì thời gian còn phải chờ vẫn có cùng phân phối như lúc bắt đầu.`,
          suy: [
            R`Theo định nghĩa xác suất có điều kiện, $P(T>s+t\mid T>s)=\frac{P(T>s+t)}{P(T>s)}$, vì biến cố $T>s+t$ nằm trong biến cố $T>s$.`,
            R`Thay $P(T>x)=e^{-rx}$ được $\frac{e^{-r(s+t)}}{e^{-rs}}=e^{-rt}=P(T>t)$. Kết quả không phụ thuộc s, nghĩa là thời gian đã chờ không để lại dấu vết.`,
          ],
          suyKhac: [
            {
              cach: R`Xấp xỉ bằng các phép thử nhỏ`,
              buoc: [
                R`Chia thời gian thành các khoảng rất ngắn dài h, mỗi khoảng có lượt đến với xác suất xấp xỉ $rh$, độc lập với nhau. Chờ quá t nghĩa là khoảng $\frac th$ phép thử liên tiếp đều thất bại.`,
                R`Xác suất đó là $(1-rh)^{t/h}\to e^{-rt}$ khi $h\to0$. Vì các phép thử độc lập, những lần thất bại đã qua không làm thay đổi xác suất của các phép thử sắp tới, nên quá khứ không ảnh hưởng thời gian chờ còn lại.`,
              ],
            },
          ],
        },
        {
          kind: "vi-du",
          text: R`Cuộc gọi đến tổng đài theo mô hình Poisson với 6 cuộc mỗi giờ. Thời gian đến cuộc gọi tiếp theo trung bình là 10 phút và xác suất chờ quá 20 phút bằng $e^{-2}\approx0{,}135$. Nếu đã chờ 15 phút thì xác suất phải chờ thêm hơn 20 phút nữa vẫn là $e^{-2}$.`,
        },
      ],
    },
    {
      title: R`Đối chiếu mô phỏng với lý thuyết`,
      items: [
        {
          kind: "cach-lam",
          title: R`Đọc histogram`,
          text: R`Khi chiều cao cột biểu thị số lần xuất hiện, chia số đó cho tổng số lượt để tìm tần suất tương đối. Trên biểu đồ mật độ, hãy đọc diện tích của cột.`,
        },
        {
          kind: "cong-thuc",
          title: R`Sai số chuẩn của trung bình mẫu`,
          text: R`Với N quan sát độc lập cùng phân phối có phương sai hữu hạn, độ lệch chuẩn của trung bình mẫu bằng √Var(X)/√N. Tăng gấp bốn số quan sát sẽ giảm một nửa sai số chuẩn.`,
          suy: [
            R`Trung bình mẫu là $\bar X=\frac{X_1+\dots+X_N}{N}$. Các quan sát độc lập nên phương sai của tổng bằng tổng các phương sai, tức $N\operatorname{Var}(X)$.`,
            R`Chia tổng cho N thì phương sai chia cho $N^2$, nên $\operatorname{Var}(\bar X)=\frac{\operatorname{Var}(X)}{N}$. Lấy căn được độ lệch chuẩn $\frac{\sqrt{\operatorname{Var}(X)}}{\sqrt N}$.`,
            R`Thay N bằng 4N thì mẫu số $\sqrt N$ tăng gấp đôi, nên sai số chuẩn giảm một nửa. Muốn giảm sai số còn một phần mười thì cần gấp 100 lần số quan sát.`,
          ],
        },
        {
          kind: "luu-y",
          text: R`Khi tăng số lượt, sai lệch có thể lớn hơn ở một lần chạy cụ thể. Hội tụ không có nghĩa là khoảng cách đến giá trị lý thuyết giảm sau từng lượt. Hãy so sánh nhiều lần chạy độc lập thay vì chọn kết quả gần nhất.`,
        },
        {
          kind: "vi-du",
          text: R`Gieo một xúc xắc cân đối 400 lần. Phương sai của một lần gieo là $\frac{35}{12}$ nên sai số chuẩn của trung bình là $\frac{\sqrt{35/12}}{20}\approx0{,}085$. Khoảng 95 phần trăm số lần chạy sẽ cho trung bình nằm trong $3{,}5\pm0{,}17$.`,
        },
      ],
    },
    {
      title: R`Chọn mô hình từ cách thu thập dữ liệu`,
      items: [
        {
          kind: "cach-lam",
          text: R`Trước khi chọn công thức, hãy mô tả một quan sát và ghi đơn vị của nó. Số khách đến trong một giờ là biến đếm. Khoảng thời gian từ lúc mở cửa đến khi gặp khách đầu tiên là biến liên tục dù cả hai được ghi tại cùng một quầy.`,
        },
        {
          kind: "luu-y",
          text: R`Rút thẻ không hoàn lại làm thay đổi thành phần hộp. Xác suất ở lượt thứ hai phụ thuộc vào màu vừa rút. Nếu biết số thẻ từng màu, hãy dùng phân phối siêu bội để đếm số thẻ cùng màu trong mẫu ngẫu nhiên không hoàn lại.`,
        },
        {
          kind: "cong-thuc",
          text: R`Trong n phép thử độc lập cùng xác suất thành công p, xác suất không lần nào thành công là $(1-p)^n$. Biến cố đối cho xác suất thành công ít nhất một lần bằng $1-(1-p)^n$. Công thức vẫn đúng khi p bằng không hoặc một và n là số nguyên dương.`,
          suy: [
            R`Xác suất một lượt thất bại là $1-p$. Các lượt độc lập nên xác suất cả n lượt đều thất bại là tích của n thừa số bằng nhau, tức $(1-p)^n$.`,
            R`Biến cố có ít nhất một lần thành công là biến cố đối của biến cố không lần nào thành công. Xác suất của nó là $1-(1-p)^n$.`,
          ],
          suyKhac: [
            {
              cach: R`Cộng theo lần thành công đầu tiên`,
              buoc: [
                R`Gọi j là lượt đầu tiên thành công. Lượt ấy thành công và $j-1$ lượt trước đều thất bại, nên xác suất là $(1-p)^{j-1}p$.`,
                R`Các trường hợp $j=1,\dots,n$ xung khắc nên xác suất có ít nhất một lần thành công là $p\sum_{j=1}^{n}(1-p)^{j-1}$.`,
                R`Đây là tổng cấp số nhân với công bội $1-p$, bằng $p\cdot\frac{1-(1-p)^n}{p}=1-(1-p)^n$ khi $p>0$. Khi $p=0$ cả hai vế đều bằng 0.`,
              ],
            },
          ],
        },
        {
          kind: "vi-du",
          text: R`Tung ba lần độc lập một đồng xu cân đối. Trong tám dãy kết quả đồng khả năng, chỉ dãy gồm toàn mặt sấp không có mặt ngửa. Xác suất có ít nhất một mặt ngửa bằng $7/8$. Muốn có đúng một mặt ngửa thì chỉ có ba dãy phù hợp.`,
        },
        {
          kind: "cong-thuc",
          text: R`Khi các lượt đến tuân theo quá trình Poisson đồng nhất với tốc độ r trên một đơn vị thời gian, số lượt trong khoảng dài t có tham số $rt$. Kỳ vọng và phương sai của số lượt đều bằng tham số này. Cần đo t theo đúng đơn vị của tốc độ.`,
          suy: [
            R`Chia khoảng dài t thành nhiều khoảng con dài h. Trong quá trình Poisson với tốc độ r, mỗi khoảng con có một lượt đến với xác suất xấp xỉ $rh$, và các khoảng con độc lập.`,
            R`Số lượt trong khoảng t gần như nhị thức với $\frac th$ phép thử và xác suất $rh$, có kỳ vọng $\frac th\cdot rh=rt$. Khi h nhỏ dần, nhị thức tiến tới Poisson với tham số $rt$, và kỳ vọng bằng phương sai bằng $rt$.`,
          ],
        },
        {
          kind: "vi-du",
          text: R`Một quầy có trung bình 6 lượt khách mỗi giờ theo mô hình Poisson đồng nhất. Trong 20 phút, số lượt kỳ vọng là 2. Xác suất không có khách trong khoảng ấy bằng $e^{-2}$. Kỳ vọng bằng hai không bắt buộc quầy phải đón đúng hai người.`,
        },
        {
          kind: "luu-y",
          text: R`Khi có giờ cao điểm, tốc độ trung bình cả ngày có thể che mất khác biệt giữa các khung giờ. Hãy kiểm tra số lượt theo từng khoảng dài bằng nhau trước khi áp dụng cùng một tốc độ cho mọi thời điểm.`,
        },
      ],
    },
    {
      title: R`Từ mật độ đến xác suất trên một khoảng`,
      items: [
        {
          kind: "dinh-nghia",
          text: R`Mật độ mô tả mức tập trung của xác suất quanh một điểm. Với biến có mật độ, xác suất tại một điểm riêng lẻ bằng không. Muốn tính xác suất đo được một giá trị sau khi làm tròn, hãy xét cả khoảng làm tròn về giá trị đó.`,
          de: R`Khi đo chiều dài bằng thước thật mịn, xác suất được đúng 12,000000 cm gần như bằng 0. Câu hỏi có nghĩa là chiều dài nằm trong một khoảng nào đó. Mật độ cao ở đâu thì giá trị rơi vào khoảng quanh đó thường xuyên hơn.`,
        },
        {
          kind: "cong-thuc",
          text: R`Với phân phối đều liên tục trên đoạn từ a đến b và a nhỏ hơn b, xác suất thuộc đoạn con từ c đến d là $(d-c)/(b-a)$. Nếu khoảng hỏi vượt ra ngoài miền giá trị thì trước hết phải lấy phần giao với đoạn ban đầu.`,
          suy: [
            R`Mật độ của phân phối đều trên đoạn từ a đến b là hằng số $\frac{1}{b-a}$, để tổng diện tích dưới mật độ bằng 1.`,
            R`Xác suất thuộc đoạn con từ c đến d là diện tích hình chữ nhật có đáy $d-c$ và chiều cao $\frac{1}{b-a}$, tức $\frac{d-c}{b-a}$.`,
          ],
        },
        {
          kind: "vi-du",
          text: R`Thời gian chờ phân phối đều từ 0 đến 10 phút. Khoảng từ 8 đến 12 phút chỉ giao miền giá trị ở đoạn từ 8 đến 10. Độ dài phần giao là 2 phút nên xác suất bằng $1/5$. Việc lấy cả bốn phút sẽ làm kết quả lớn gấp đôi.`,
        },
        {
          kind: "cach-lam",
          text: R`Với biến chuẩn có độ lệch chuẩn dương, trừ trung bình khỏi từng đầu mút rồi chia cho độ lệch chuẩn. Tra hàm phân phối chuẩn tắc tại hai giá trị mới. Lấy kết quả ở cận trên trừ kết quả ở cận dưới.`,
        },
        {
          kind: "luu-y",
          text: R`Trong ký hiệu chuẩn dùng phương sai làm tham số thứ hai, phải lấy căn bậc hai của tham số đó trước khi chuẩn hóa. Có thể kiểm tra bằng đơn vị vì độ lệch chuẩn cùng đơn vị với biến quan sát còn phương sai mang đơn vị bình phương.`,
        },
        {
          kind: "vi-du",
          text: R`Một biến chuẩn có trung bình 5 và phương sai 4 nên độ lệch chuẩn bằng 2. Hai cận 3 và 7 đổi thành âm một và một. Diện tích ở giữa xấp xỉ 68,27 phần trăm, không phải xác suất của riêng giá trị trung bình.`,
        },
        {
          kind: "cong-thuc",
          text: R`Với thời gian chờ mũ có tốc độ r dương, xác suất chờ lâu hơn t bằng $e^{-rt}$ khi t không âm. Nếu chuyển từ giờ sang phút, số đo thời gian nhân với sáu mươi còn tốc độ phải chia cho sáu mươi để tích không đổi.`,
          suy: [
            R`Thời gian chờ mũ có mật độ $re^{-rt}$ với t không âm. Xác suất chờ lâu hơn t là diện tích dưới mật độ từ t đến vô cùng: $\int_t^\infty re^{-rx}\,dx$.`,
            R`Một nguyên hàm của $re^{-rx}$ là $-e^{-rx}$, nên tích phân bằng $0-(-e^{-rt})=e^{-rt}$. Khi đổi đơn vị, tích $rt$ không đổi nên xác suất không đổi.`,
          ],
        },
        {
          kind: "luu-y",
          text: R`Tham số tốc độ và thời gian chờ trung bình là nghịch đảo của nhau. Đọc kỹ quy ước của công cụ mô phỏng trước khi nhập số liệu. Nhập thời gian trung bình vào ô tốc độ có thể làm đảo ngược cả xu hướng dự đoán.`,
        },
      ],
    },
    {
      title: R`Từ nhị thức đến phân phối chuẩn`,
      items: [
        {
          kind: "dinh-ly",
          title: R`Xấp xỉ chuẩn của nhị thức`,
          text: R`Nếu X có phân phối nhị thức với p cố định trong khoảng từ 0 đến 1 thì biến chuẩn hóa $\frac{X-np}{\sqrt{np(1-p)}}$ có phân phối tiến tới chuẩn tắc khi n tăng. Đây là định lí de Moivre–Laplace, trường hợp riêng của định lí giới hạn trung tâm.`,
          suy: [
            R`Viết $X=B_1+\dots+B_n$ với $B_i$ là các biến Bernoulli độc lập, mỗi biến có kỳ vọng p và phương sai $p(1-p)$. Tổng có kỳ vọng $np$ và phương sai $np(1-p)$.`,
            R`Trừ kỳ vọng rồi chia độ lệch chuẩn cho ta một biến có kỳ vọng 0 và phương sai 1. Định lí giới hạn trung tâm áp dụng cho tổng các biến độc lập cùng phân phối có phương sai hữu hạn, nên biến chuẩn hóa tiến tới chuẩn tắc.`,
          ],
          suyKhac: [
            {
              cach: R`Bằng tỉ số hai xác suất liên tiếp`,
              buoc: [
                R`Với $q=1-p$, tỉ số $\frac{P(X=k+1)}{P(X=k)}=\frac{n-k}{k+1}\cdot\frac pq$. Đặt $k=np+x\sqrt{npq}$, tỉ số này xấp xỉ $1-\frac{x}{\sqrt{npq}}$ khi n lớn.`,
                R`Lấy logarit và cộng các tỉ số từ đỉnh $np$ ra tới k, ta được $\ln\frac{P(X=k)}{P(X=np)}\approx-\sum\frac{x_j}{\sqrt{npq}}\approx-\frac{x^2}{2}$, vì tổng ấy là tổng Riemann của $\int_0^x u\,du$.`,
                R`Vậy các xác suất nhị thức gần đúng tỉ lệ với $e^{-x^2/2}$, đúng là hình dạng đường cong chuẩn. Hệ số chuẩn hóa được chọn để tổng các xác suất bằng 1.`,
              ],
            },
          ],
        },
        {
          kind: "cach-lam",
          title: R`Hiệu chỉnh liên tục`,
          text: R`Để tính $P(X\le k)$ cho X nhị thức bằng phân phối chuẩn, dùng cận $k+0{,}5$ thay cho k, vì mỗi giá trị nguyên ứng với một cột rộng 1 đơn vị. Sau đó trừ $np$, chia cho $\sqrt{np(1-p)}$ và tra hàm phân phối chuẩn tắc.`,
        },
        {
          kind: "vi-du",
          text: R`Tung đồng xu cân đối 100 lần. Số mặt ngửa có kỳ vọng 50 và độ lệch chuẩn 5. Với hiệu chỉnh liên tục, $P(X\le55)\approx\Phi\left(\frac{55{,}5-50}{5}\right)=\Phi(1{,}1)\approx0{,}864$, rất sát giá trị tính đúng bằng công thức nhị thức, khoảng 0,864.`,
        },
        {
          kind: "luu-y",
          text: R`Xấp xỉ chuẩn kém khi p rất gần 0 hoặc 1 vì phân phối khi đó lệch hẳn về một phía. Một quy tắc thực hành là cần cả $np$ và $n(1-p)$ ít nhất bằng 5. Khi $np$ nhỏ còn n lớn, hãy dùng Poisson thay cho chuẩn.`,
        },
      ],
    },
  ],
  canNho: [
    R`Biến đếm nhận giá trị nguyên không âm.`,
    R`Khi lấy mẫu không hoàn lại, cần kiểm tra sự phụ thuộc.`,
    R`Tốc độ và thời gian phải dùng đơn vị tương ứng.`,
    R`Độ lệch chuẩn là căn bậc hai của phương sai.`,
    R`Nhị thức đếm số lần thành công trong số phép thử cố định.`,
    R`Với phân phối liên tục, xác suất trên một khoảng là diện tích dưới đường mật độ.`,
    R`Nhị thức có $P(X=k)=\binom nk p^k(1-p)^{n-k}$, Poisson có $P(X=k)=\frac{e^{-\lambda}\lambda^k}{k!}$ với kỳ vọng và phương sai đều bằng $\lambda$.`,
    R`Với n lớn, nhị thức gần Poisson khi $np$ nhỏ và gần chuẩn khi cả $np$ và $n(1-p)$ đều ít nhất bằng 5.`,
  ],
  lienQuan: [
    {
      id: "probability",
      vi: R`Biến cố đối giúp tính xác suất ít nhất một lần.`,
    },
    {
      id: "probability-advanced",
      vi: R`Kỳ vọng và phương sai mô tả vị trí và độ phân tán.`,
    },
  ],
  checks: [
    {
      expr: "10/2",
      expect: "5",
    },
    {
      expr: "10/4",
      expect: "5/2",
    },
    {
      expr: "1-(1/2)**3",
      expect: "7/8",
    },
    {
      expr: "6*20/60",
      expect: "2",
    },
    {
      expr: "exp(-6/3)",
      expect: "exp(-2)",
    },
    {
      expr: "(10-8)/10",
      expect: "1/5",
    },
    {
      expr: "sqrt(4)",
      expect: "2",
    },
    {
      expr: "(3-5)/2",
      expect: "-1",
    },
    {
      expr: "(7-5)/2",
      expect: "1",
    },
    {
      expr: "12*(1/2)*(1-1/2)",
      expect: "3",
    },
    {
      expr: "binomial(10,3)*Rational(1,2)**10",
      expect: "15/128",
    },
    {
      expr: "exp(-2)*(1+2)",
      expect: "3*exp(-2)",
    },
    {
      expr: "summation(k*exp(-L)*L**k/factorial(k), (k, 0, oo))",
      expect: "L",
    },
    {
      expr: "limit(n*(n-1)/2*(2/n)**2*(1-2/n)**(n-2), n, oo)",
      expect: "2*exp(-2)",
    },
    {
      expr: "integrate(t*6*exp(-6*t), (t, 0, oo))",
      expect: "1/6",
    },
    {
      expr: "simplify(exp(-r*(s+t))/exp(-r*s))",
      expect: "exp(-r*t)",
    },
    {
      expr: "6*Rational(20,60)",
      expect: "2",
    },
    {
      expr: "sqrt(Rational(35,12))/20",
      expect: "sqrt(105)/120",
    },
    {
      expr: "(Rational(111,2)-50)/5",
      expect: "11/10",
    },
    {
      expr: "summation(Rational(1,2)*Rational(1,2)**(j-1), (j, 1, 3))",
      expect: "7/8",
    },
  ],
};
