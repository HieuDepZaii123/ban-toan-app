import type { TopicKnowledge } from "../knowledge/types.ts";

const R = String.raw;

export const stochasticKnowledge: TopicKnowledge = {
  id: "stochastic",
  tongQuat: {
    la: R`Giải tích ngẫu nhiên (stochastic calculus) là phép tính vi phân và tích phân cho những đại lượng biến đổi theo thời gian một cách ngẫu nhiên. Nhân vật chính là chuyển động Brown, giới hạn của bước đi ngẫu nhiên khi bước rất nhỏ và rất dày. Từ đó môn học xây tích phân Itô, bổ đề Itô (quy tắc dây chuyền mới) và phương trình vi phân ngẫu nhiên.`,
    dungDe: R`Dùng để mô hình giá cổ phiếu và lãi suất, định giá quyền chọn bằng công thức Black–Scholes, đo rủi ro, mô tả hạt phấn hoa trôi trong nước, nhiễu trong mạch điện, sự lan của phân tử và các thuật toán học máy có thêm nhiễu như khuếch tán sinh ảnh.`,
    lienHe: R`Nối với Xác suất thống kê qua phân phối chuẩn, kì vọng, phương sai và định lí giới hạn trung tâm. Nối với Giải tích qua tổng Riemann, khai triển Taylor bậc hai và phương trình vi phân. Bổ đề Itô là khai triển Taylor giữ thêm một số hạng bậc hai mà giải tích thông thường bỏ đi.`,
  },
  tuDau: [
    R`Bạn đứng trên một vạch kẻ, mỗi giây tung đồng xu: ngửa thì bước sang phải, sấp thì bước sang trái. Sau $100$ giây bạn ở đâu? Không ai nói trước được, nhưng trung bình bạn vẫn ở chỗ cũ, còn khoảng cách điển hình tới chỗ cũ cỡ $\sqrt{100}=10$ bước chứ không phải $100$ bước. Các bước trái phải triệt tiêu nhau một phần, và phần còn lại lớn lên theo căn bậc hai của thời gian.`,
    R`Giờ cho mỗi bước ngắn lại và tung đồng xu dày hơn, nhưng giữ đúng quy tắc căn bậc hai: trong thời gian $t$ độ lệch điển hình vẫn là $\sqrt t$. Đường đi dần thành một đường liên tục rung rất mạnh ở mọi thang phóng to, gọi là chuyển động Brown. Nhà thực vật học Robert Brown đã thấy hạt phấn hoa trôi như vậy dưới kính hiển vi năm 1827, và Einstein giải thích nó năm 1905.`,
    R`Một đường rung mạnh như thế không có tiếp tuyến ở đâu cả, nên đạo hàm thông thường không dùng được. Điều lạ hơn: trên đoạn thời gian $\Delta t$, bước nhảy $\Delta B$ cỡ $\sqrt{\Delta t}$, nên bình phương của nó cỡ $\Delta t$ chứ không nhỏ không đáng kể. Cộng các bình phương này trên đoạn $[0;T]$ ra đúng $T$. Đây là chỗ giải tích ngẫu nhiên tách khỏi giải tích quen thuộc.`,
    R`Vì bình phương bước nhảy không bỏ được, quy tắc dây chuyền phải thêm một số hạng: đó là bổ đề Itô. Với nó ta giải được phương trình mô tả giá cổ phiếu, tính được giá trị trung bình và mức dao động của giá sau một năm, và hiểu vì sao công thức Black–Scholes có dạng như vậy. Mọi bước trong môn này chỉ dùng kì vọng, phương sai, phân phối chuẩn và khai triển Taylor bậc hai.`,
  ],
  kyHieu: [
    { kh: R`$B_t$`, doc: R`Vị trí của chuyển động Brown tại thời điểm $t$, bắt đầu từ $B_0=0$.` },
    { kh: R`$\Delta B$`, doc: R`Gia số $B_{t+\Delta t}-B_t$ trên một đoạn thời gian dài $\Delta t$; nó có phân phối chuẩn với phương sai $\Delta t$.` },
    { kh: R`$dB_t$`, doc: R`Gia số vô cùng nhỏ của chuyển động Brown, dùng trong cách viết vi phân; quy ước quan trọng là $(dB_t)^2=dt$.` },
    { kh: R`$N(0,t)$`, doc: R`Phân phối chuẩn có kì vọng $0$ và phương sai $t$, tức độ lệch chuẩn $\sqrt t$.` },
    { kh: R`$\mathcal{F}_t$`, doc: R`Toàn bộ thông tin đã quan sát được đến thời điểm $t$, ví dụ cả quỹ đạo $B_s$ với $s\le t$.` },
    { kh: R`$E[X\mid\mathcal{F}_s]$`, doc: R`Kì vọng có điều kiện: dự đoán tốt nhất về $X$ khi đã biết mọi thông tin đến thời điểm $s$.` },
    { kh: R`$\int_0^T H_t\,dB_t$`, doc: R`Tích phân Itô của quá trình $H$ theo chuyển động Brown: giới hạn của tổng $\sum H_{t_i}\Delta B_i$ lấy tại đầu trái mỗi đoạn.` },
    { kh: R`$[B]_T$`, doc: R`Biến phân bậc hai của $B$ trên $[0;T]$: giới hạn của tổng bình phương các gia số, bằng $T$.` },
    { kh: R`$\mu,\ \sigma$`, doc: R`Hệ số trôi (xu hướng trung bình mỗi đơn vị thời gian) và hệ số khuếch tán hay độ biến động (cường độ nhiễu).` },
  ],
  canBiet: [
    R`Phân phối chuẩn, kì vọng, phương sai và hiệp phương sai ở môn Xác suất thống kê.`,
    R`Biến ngẫu nhiên độc lập: kì vọng của tích bằng tích các kì vọng, phương sai của tổng bằng tổng các phương sai.`,
    R`Khai triển Taylor đến bậc hai, tổng Riemann và phương trình vi phân đơn giản như $y'=ay$.`,
  ],
  sections: [
    {
      title: "Từ bước đi ngẫu nhiên đến chuyển động Brown",
      items: [
        {
          kind: "dinh-nghia", title: "Bước đi ngẫu nhiên",
          text: R`Cho $X_1,X_2,\dots$ độc lập, mỗi biến nhận $+1$ hoặc $-1$ với xác suất $\frac12$. Dãy tổng $S_n=X_1+\dots+X_n$ với $S_0=0$ gọi là bước đi ngẫu nhiên đơn giản đối xứng.`,
          de: R`Mỗi giây bạn tung đồng xu rồi bước một bước sang phải hoặc sang trái. Con số $S_n$ là vị trí của bạn sau $n$ lần tung. Bạn không biết trước mình sẽ ở đâu, nhưng biết khá rõ mình thường cách chỗ xuất phát bao xa.`,
        },
        {
          kind: "cong-thuc", title: "Kì vọng và phương sai của bước đi",
          text: R`Bước đi ngẫu nhiên đơn giản có $E[S_n]=0$ và $\operatorname{Var}S_n=n$, nên độ lệch chuẩn của vị trí sau $n$ bước là $\sqrt n$.`,
          suy: [
            R`Mỗi bước có $E[X_i]=\frac12\cdot1+\frac12\cdot(-1)=0$. Theo tính tuyến tính của kì vọng, $E[S_n]=\sum E[X_i]=0$.`,
            R`Vì $X_i^2=1$ luôn đúng nên $E[X_i^2]=1$ và $\operatorname{Var}X_i=1-0^2=1$.`,
            R`Các bước độc lập nên phương sai của tổng bằng tổng các phương sai: $\operatorname{Var}S_n=n$. Lấy căn được độ lệch chuẩn $\sqrt n$.`,
          ],
        },
        {
          kind: "dinh-nghia", title: "Chuyển động Brown",
          text: R`Chuyển động Brown chuẩn (quá trình Wiener) là họ biến ngẫu nhiên $(B_t)_{t\ge0}$ thỏa bốn điều: $B_0=0$; các gia số trên những đoạn không chồng nhau thì độc lập; gia số $B_t-B_s$ với $s<t$ có phân phối $N(0,t-s)$; và quỹ đạo $t\mapsto B_t$ liên tục.`,
          de: R`Hãy hình dung bước đi ngẫu nhiên nhưng bước cực nhỏ và tung đồng xu cực dày, đến mức đường đi trông liền một nét. Đường ấy không có xu hướng đi lên hay đi xuống, quá khứ không giúp đoán bước tiếp theo, và trong khoảng thời gian dài $t$ nó thường lệch cỡ $\sqrt t$ khỏi chỗ cũ.`,
        },
        {
          kind: "tinh-chat", title: "Vì sao phải chia cho căn bậc hai",
          text: R`Chia thời gian thành các bước dài $\frac1n$ và co mỗi bước nhảy còn $\frac{1}{\sqrt n}$. Quá trình $W^{(n)}_t=\frac{1}{\sqrt n}S_{\lfloor nt\rfloor}$ có $\operatorname{Var}W^{(n)}_t\to t$ và theo định lí giới hạn trung tâm có phân phối tiến tới $N(0,t)$. Định lí Donsker nói cả quỹ đạo của $W^{(n)}$ tiến tới chuyển động Brown.`,
          suy: [
            R`Đến thời điểm $t$ có $\lfloor nt\rfloor$ bước, nên $\operatorname{Var}W^{(n)}_t=\frac{\lfloor nt\rfloor}{n}$. Vì $nt-1<\lfloor nt\rfloor\le nt$, tỉ số này tiến tới $t$ khi $n\to\infty$.`,
            R`Nếu co mỗi bước còn $\frac1n$ thay vì $\frac{1}{\sqrt n}$, phương sai sẽ là $\frac{\lfloor nt\rfloor}{n^2}\to0$ và đường đi dẹt về $0$. Nếu không co, phương sai $\lfloor nt\rfloor$ tiến ra vô cùng. Chỉ tỉ lệ $\frac{1}{\sqrt n}$ giữ được phương sai hữu hạn và khác $0$.`,
            R`Biến $S_{\lfloor nt\rfloor}$ là tổng của nhiều bước độc lập cùng phân phối, nên định lí giới hạn trung tâm cho $\frac{S_{\lfloor nt\rfloor}}{\sqrt{\lfloor nt\rfloor}}$ tiến tới $N(0,1)$. Nhân với $\sqrt{\lfloor nt\rfloor/n}\to\sqrt t$ được giới hạn $N(0,t)$.`,
          ],
        },
        {
          kind: "vi-du",
          text: R`Sau $100$ bước, $S_{100}$ có độ lệch chuẩn $\sqrt{100}=10$. Theo xấp xỉ chuẩn, khoảng $95\%$ số lần ta thấy $|S_{100}|\le20$. Với chuyển động Brown, $B_4$ có phân phối $N(0,4)$, độ lệch chuẩn $2$, nên $P(|B_4|\le4)\approx95\%$.`,
        },
        {
          kind: "luu-y", title: "Liên tục nhưng không trơn",
          text: R`Quỹ đạo Brown liên tục nhưng hầu chắc chắn không khả vi tại bất kì điểm nào. Thương $\frac{B_{t+h}-B_t}{h}$ có độ lệch chuẩn $\frac{1}{\sqrt h}$, tiến ra vô cùng khi $h\to0$, nên không có vận tốc nào để làm đạo hàm.`,
        },
      ],
    },
    {
      title: "Các tính chất cơ bản của chuyển động Brown",
      items: [
        {
          kind: "tinh-chat", title: "Hiệp phương sai",
          text: R`Với mọi $s,t\ge0$, $\operatorname{Cov}(B_s,B_t)=\min(s,t)$. Đặc biệt $\operatorname{Var}(B_t-B_s)=|t-s|$.`,
          suy: [
            R`Giả sử $s\le t$ và viết $B_t=B_s+(B_t-B_s)$. Gia số $B_t-B_s$ độc lập với $B_s=B_s-B_0$ vì hai đoạn $[0;s]$ và $[s;t]$ không chồng nhau.`,
            R`Do đó $E[B_sB_t]=E[B_s^2]+E[B_s]E[B_t-B_s]=s+0\cdot0=s$. Cả hai biến có kì vọng $0$, nên hiệp phương sai bằng $E[B_sB_t]=s=\min(s,t)$.`,
            R`Gia số $B_t-B_s$ có phân phối $N(0,t-s)$ theo định nghĩa, nên phương sai của nó là $t-s=|t-s|$ khi $s\le t$.`,
          ],
        },
        {
          kind: "dinh-nghia", title: "Martingale",
          text: R`Quá trình $M_t$ là martingale theo thông tin $\mathcal{F}_t$ nếu $E[|M_t|]<\infty$, $M_t$ chỉ phụ thuộc thông tin đến lúc $t$, và $E[M_t\mid\mathcal{F}_s]=M_s$ với mọi $s\le t$.`,
          de: R`Martingale là mô hình của một trò chơi công bằng. Biết hết mọi chuyện đã xảy ra đến hôm nay, dự đoán tốt nhất về số tiền của bạn ngày mai vẫn đúng bằng số tiền hôm nay. Trò chơi không nghiêng về phía bạn cũng không nghiêng về phía nhà cái.`,
        },
        {
          kind: "dinh-ly", title: "Hai martingale từ chuyển động Brown",
          text: R`Cả $B_t$ và $B_t^2-t$ đều là martingale. Như vậy $B_t$ là trò chơi công bằng, còn $B_t^2$ trung bình tăng đúng $1$ đơn vị sau mỗi đơn vị thời gian.`,
          suy: [
            R`Với $s\le t$, viết $B_t=B_s+D$ với $D=B_t-B_s$ độc lập với $\mathcal{F}_s$ và có $E[D]=0$, $E[D^2]=t-s$.`,
            R`Khi biết $\mathcal{F}_s$ thì $B_s$ là hằng số, còn $D$ không mang thông tin gì từ quá khứ. Vì vậy $E[B_t\mid\mathcal{F}_s]=B_s+E[D]=B_s$.`,
            R`Tương tự $B_t^2=B_s^2+2B_sD+D^2$, nên $E[B_t^2\mid\mathcal{F}_s]=B_s^2+2B_s\cdot0+(t-s)$. Trừ $t$ hai vế được $E[B_t^2-t\mid\mathcal{F}_s]=B_s^2-s$.`,
          ],
          suyKhac: [
            {
              cach: "Qua bước đi ngẫu nhiên rời rạc",
              buoc: [
                R`Với bước đi đơn giản, $E[S_{n+1}\mid S_0,\dots,S_n]=S_n+E[X_{n+1}]=S_n$, nên $S_n$ là martingale rời rạc.`,
                R`Bình phương: $S_{n+1}^2=S_n^2+2S_nX_{n+1}+1$, do đó $E[S_{n+1}^2\mid S_0,\dots,S_n]=S_n^2+1$. Vậy $S_n^2-n$ cũng là martingale.`,
                R`Thu nhỏ như ở định lí Donsker, $\frac{1}{n}S_{\lfloor nt\rfloor}^2-\frac{\lfloor nt\rfloor}{n}$ giữ tính martingale ở mỗi bước và tiến tới $B_t^2-t$. Tính chất martingale chuyển qua giới hạn khi các biến bị chặn trong trung bình bậc hai.`,
              ],
            },
          ],
        },
        {
          kind: "tinh-chat", title: "Tự đồng dạng",
          text: R`Với mọi $c>0$, quá trình $\frac{1}{\sqrt c}B_{ct}$ cũng là một chuyển động Brown chuẩn. Phóng to thời gian $c$ lần và thu nhỏ không gian $\sqrt c$ lần cho lại đúng loại đường cũ.`,
          suy: [
            R`Đặt $W_t=\frac{1}{\sqrt c}B_{ct}$. Ta có $W_0=0$, quỹ đạo liên tục, và các gia số của $W$ trên những đoạn không chồng nhau ứng với gia số của $B$ trên những đoạn không chồng nhau nên độc lập.`,
            R`Gia số $W_t-W_s=\frac{1}{\sqrt c}(B_{ct}-B_{cs})$ là chuẩn với kì vọng $0$ và phương sai $\frac{1}{c}(ct-cs)=t-s$. Bốn điều kiện của định nghĩa đều thỏa.`,
          ],
        },
        {
          kind: "vi-du",
          text: R`Hiệp phương sai $\operatorname{Cov}(B_2,B_5)=\min(2,5)=2$ và $\operatorname{Var}(B_5-B_2)=3$. Hệ số tương quan của $B_2$ và $B_5$ là $\frac{2}{\sqrt{2\cdot5}}=\frac{2}{\sqrt{10}}\approx0{,}632$. Biết $B_2=1$ thì dự đoán tốt nhất cho $B_5$ vẫn là $1$.`,
        },
        {
          kind: "luu-y",
          text: R`Martingale không có nghĩa là đứng yên. Chuyển động Brown dao động ngày càng rộng, phương sai tăng như $t$, nhưng giá trị kì vọng của nó luôn bằng giá trị hiện tại. Công bằng nói về giá trị trung bình, không nói về rủi ro.`,
        },
      ],
    },
    {
      title: "Biến phân bậc hai",
      items: [
        {
          kind: "dinh-ly", title: "Tổng bình phương các gia số",
          text: R`Chia $[0;T]$ thành $n$ đoạn bằng nhau dài $\Delta t=\frac Tn$ và đặt $Q_n=\sum_{i=0}^{n-1}(B_{t_{i+1}}-B_{t_i})^2$. Khi đó $E[Q_n]=T$ và $\operatorname{Var}Q_n=\frac{2T^2}{n}$, nên $Q_n\to T$ khi $n\to\infty$. Ta viết $[B]_T=T$.`,
          suy: [
            R`Mỗi gia số $\Delta B_i$ có phân phối $N(0,\Delta t)$, nên $E[(\Delta B_i)^2]=\Delta t$. Cộng $n$ số hạng được $E[Q_n]=n\Delta t=T$.`,
            R`Với $Z$ chuẩn tắc, $E[Z^4]=3$, nên $(\Delta B_i)^2=\Delta t\,Z^2$ có phương sai $\Delta t^2(3-1)=2\Delta t^2$.`,
            R`Các gia số độc lập nên $\operatorname{Var}Q_n=n\cdot2\Delta t^2=\frac{2T^2}{n}$. Theo bất đẳng thức Chebyshev, $P(|Q_n-T|\ge\varepsilon)\le\frac{2T^2}{n\varepsilon^2}\to0$.`,
          ],
          suyKhac: [
            {
              cach: "So với một hàm trơn",
              buoc: [
                R`Nếu $f$ có đạo hàm liên tục trên $[0;T]$ thì theo định lí giá trị trung bình, $|f(t_{i+1})-f(t_i)|\le K\Delta t$ với $K=\max|f'|$.`,
                R`Do đó $\sum(\Delta f_i)^2\le nK^2\Delta t^2=\frac{K^2T^2}{n}\to0$. Hàm trơn có biến phân bậc hai bằng $0$.`,
                R`Chuyển động Brown cho giới hạn $T>0$, nên nó không thể có đạo hàm liên tục. Bước nhảy cỡ $\sqrt{\Delta t}$ thay vì $\Delta t$ là nguồn gốc của sự khác biệt.`,
              ],
            },
          ],
        },
        {
          kind: "cong-thuc", title: "Bảng nhân Itô",
          text: R`Trong cách viết vi phân, $(dB_t)^2=dt$, $dB_t\,dt=0$ và $(dt)^2=0$. Bảng này cho biết số hạng nào giữ lại khi khai triển đến bậc hai.`,
          suy: [
            R`Quy tắc $(dB_t)^2=dt$ là cách viết gọn của định lí biến phân bậc hai: cộng các $(\Delta B_i)^2$ trên một đoạn cho đúng độ dài đoạn ấy.`,
            R`Tổng $\sum\Delta B_i\,\Delta t$ có độ lớn cỡ $n\cdot\sqrt{\Delta t}\cdot\Delta t=T\sqrt{\Delta t}\to0$, nên $dB_t\,dt=0$.`,
            R`Tổng $\sum(\Delta t)^2=n\Delta t^2=\frac{T^2}{n}\to0$, nên $(dt)^2=0$. Chỉ có $(dB_t)^2$ sống sót ở bậc hai.`,
          ],
        },
        {
          kind: "tinh-chat", title: "Độ dài quỹ đạo là vô hạn",
          text: R`Tổng $\sum_{i}|\Delta B_i|$ trên $[0;T]$ có kì vọng $\sqrt{\frac{2nT}{\pi}}$, tiến ra vô cùng khi $n\to\infty$. Quỹ đạo Brown trên mọi đoạn có độ dài vô hạn.`,
          suy: [
            R`Với $Z$ chuẩn tắc, $E|Z|=2\int_0^\infty z\frac{e^{-z^2/2}}{\sqrt{2\pi}}\,dz=\sqrt{\frac2\pi}$. Vì $\Delta B_i=\sqrt{\Delta t}\,Z$ nên $E|\Delta B_i|=\sqrt{\frac{2\Delta t}{\pi}}$.`,
            R`Cộng $n$ đoạn: $n\sqrt{\frac{2T}{\pi n}}=\sqrt{\frac{2nT}{\pi}}$, lớn dần như $\sqrt n$. Vì thế không thể định nghĩa $\int H\,dB$ như tích phân Riemann–Stieltjes thông thường.`,
          ],
        },
        {
          kind: "vi-du",
          text: R`Lấy $T=1$ và $n=100$ đoạn. Tổng bình phương $Q_{100}$ có kì vọng $1$ và phương sai $\frac{2}{100}=\frac{1}{50}$, độ lệch chuẩn $\frac{\sqrt2}{10}\approx0{,}141$. Với $n=10\,000$ đoạn, độ lệch chuẩn còn $\approx0{,}014$. Trong khi đó tổng các giá trị tuyệt đối có kì vọng $\sqrt{200/\pi}\approx7{,}98$ với $n=100$ và tăng gấp mười khi $n$ tăng gấp trăm.`,
        },
        {
          kind: "cach-lam", title: "Kiểm tra bằng mô phỏng",
          text: R`Sinh $n$ số chuẩn tắc $Z_i$, đặt $\Delta B_i=\sqrt{T/n}\,Z_i$ rồi tính hai tổng $\sum(\Delta B_i)^2$ và $\sum|\Delta B_i|$. Tăng $n$ và lặp lại nhiều lần với các hạt giống khác nhau: tổng thứ nhất dồn về $T$, tổng thứ hai cứ lớn mãi.`,
        },
        {
          kind: "luu-y",
          text: R`Biến phân bậc hai bằng $T$ không có nghĩa từng bình phương bằng $\Delta t$. Mỗi $(\Delta B_i)^2$ vẫn ngẫu nhiên; chỉ tổng của rất nhiều số hạng mới gần như không còn ngẫu nhiên, giống luật số lớn.`,
        },
      ],
    },
    {
      title: "Tích phân Itô",
      items: [
        {
          kind: "dinh-nghia", title: "Tích phân Itô",
          text: R`Với quá trình $H_t$ chỉ dùng thông tin đến lúc $t$ và $E\int_0^TH_t^2\,dt<\infty$, tích phân Itô là giới hạn trung bình bậc hai $\int_0^TH_t\,dB_t=\lim\sum_iH_{t_i}(B_{t_{i+1}}-B_{t_i})$ khi lưới chia mịn dần, với $H$ lấy tại đầu trái mỗi đoạn.`,
          de: R`Hãy nghĩ $H_t$ là số cổ phiếu bạn giữ, còn $\Delta B$ là mức giá thay đổi trong một khoảng ngắn. Bạn phải chọn số cổ phiếu trước khi biết giá sẽ đổi thế nào, nên ta lấy $H$ ở đầu mỗi khoảng. Tích phân Itô là tổng tiền lời lỗ của cả quá trình mua bán đó.`,
        },
        {
          kind: "tinh-chat", title: "Kì vọng bằng không",
          text: R`Tích phân Itô có kì vọng $0$: $E\left[\int_0^TH_t\,dB_t\right]=0$. Nói cách khác, không có chiến lược nào chỉ dựa vào quá khứ mà kiếm lời trung bình từ một trò chơi công bằng.`,
          suy: [
            R`Xét một số hạng $H_{t_i}\Delta B_i$. Giá trị $H_{t_i}$ chỉ phụ thuộc thông tin đến lúc $t_i$, còn $\Delta B_i$ độc lập với thông tin đó và có kì vọng $0$.`,
            R`Do đó $E[H_{t_i}\Delta B_i]=E[H_{t_i}]\cdot E[\Delta B_i]=0$. Cộng lại, mỗi tổng xấp xỉ có kì vọng $0$, và giới hạn trung bình bậc hai giữ nguyên kì vọng.`,
          ],
        },
        {
          kind: "dinh-ly", title: "Đẳng cự Itô",
          text: R`Phương sai của tích phân Itô bằng tích phân thông thường của kì vọng bình phương: $E\left[\left(\int_0^TH_t\,dB_t\right)^2\right]=E\int_0^TH_t^2\,dt$.`,
          suy: [
            R`Bình phương tổng xấp xỉ: $\left(\sum_iH_{t_i}\Delta B_i\right)^2=\sum_iH_{t_i}^2(\Delta B_i)^2+2\sum_{i<j}H_{t_i}H_{t_j}\Delta B_i\Delta B_j$.`,
            R`Với $i<j$, ba thừa số $H_{t_i}$, $H_{t_j}$, $\Delta B_i$ đều biết vào lúc $t_j$, còn $\Delta B_j$ độc lập với chúng và có kì vọng $0$. Vì vậy mọi số hạng chéo có kì vọng $0$.`,
            R`Ở số hạng chéo không còn, $H_{t_i}^2$ độc lập với $(\Delta B_i)^2$ nên $E[H_{t_i}^2(\Delta B_i)^2]=E[H_{t_i}^2]\Delta t$. Tổng $\sum E[H_{t_i}^2]\Delta t$ là tổng Riemann của $E\int_0^TH_t^2\,dt$.`,
          ],
          suyKhac: [
            {
              cach: "Qua bổ đề Itô và martingale",
              buoc: [
                R`Đặt $M_t=\int_0^tH_s\,dB_s$, tức $dM_t=H_t\,dB_t$. Áp dụng bổ đề Itô cho $f(x)=x^2$: $d(M_t^2)=2M_t\,dM_t+(dM_t)^2=2M_tH_t\,dB_t+H_t^2\,dt$.`,
                R`Lấy tích phân từ $0$ đến $T$ với $M_0=0$: $M_T^2=2\int_0^TM_tH_t\,dB_t+\int_0^TH_t^2\,dt$.`,
                R`Tích phân Itô ở vế phải có kì vọng $0$ khi lấy được kì vọng, nên $E[M_T^2]=E\int_0^TH_t^2\,dt$. Cách này cần bổ đề Itô ở phần sau, còn cách đầu chỉ dùng tổng xấp xỉ.`,
              ],
            },
          ],
        },
        {
          kind: "cong-thuc", title: "Tích phân của B theo chính nó",
          text: R`Với chuyển động Brown, $\int_0^TB_t\,dB_t=\frac{B_T^2-T}{2}$. Giải tích thông thường sẽ cho $\frac{B_T^2}{2}$; số hạng $-\frac T2$ là dấu vết của biến phân bậc hai.`,
          suy: [
            R`Với mỗi đoạn, đặt $b=B_{t_i}$ và $d=\Delta B_i$. Đẳng thức đại số $(b+d)^2-b^2=2bd+d^2$ cho $B_{t_i}\Delta B_i=\frac12\left(B_{t_{i+1}}^2-B_{t_i}^2\right)-\frac12(\Delta B_i)^2$.`,
            R`Cộng theo $i$: tổng thứ nhất co lại thành $\frac12(B_T^2-B_0^2)=\frac12B_T^2$, tổng thứ hai là $\frac12Q_n$.`,
            R`Khi lưới mịn dần, $Q_n\to T$ theo định lí biến phân bậc hai. Vậy tổng xấp xỉ tiến tới $\frac{B_T^2}{2}-\frac{T}{2}$.`,
          ],
        },
        {
          kind: "vi-du",
          text: R`Tích phân $I=\int_0^1t\,dB_t$ có kì vọng $0$ và theo đẳng cự Itô có phương sai $\int_0^1t^2\,dt=\frac13$, nên $I$ có phân phối $N\left(0,\frac13\right)$. Với $\int_0^1B_t\,dB_t$, kì vọng là $\frac{E[B_1^2]-1}{2}=0$, khớp với tính chất kì vọng bằng không.`,
        },
        {
          kind: "luu-y", title: "Đầu trái hay trung điểm",
          text: R`Chọn điểm lấy $H$ làm đổi kết quả. Nếu lấy $B$ tại trung điểm thời gian mỗi đoạn thì tổng $\sum B_{(t_i+t_{i+1})/2}\Delta B_i$ tiến tới $\frac{B_T^2}{2}$, không có số hạng $-\frac T2$. Đó là tích phân Stratonovich; nó tuân theo quy tắc dây chuyền cũ nhưng mất tính martingale.`,
        },
      ],
    },
    {
      title: "Bổ đề Itô",
      items: [
        {
          kind: "dinh-ly", title: "Bổ đề Itô cho hàm của B",
          text: R`Nếu $f$ có đạo hàm cấp hai liên tục thì $df(B_t)=f'(B_t)\,dB_t+\frac12f''(B_t)\,dt$. Viết dạng tích phân: $f(B_T)=f(B_0)+\int_0^Tf'(B_t)\,dB_t+\frac12\int_0^Tf''(B_t)\,dt$.`,
          suy: [
            R`Khai triển Taylor trên một đoạn nhỏ: $f(B_{t_{i+1}})-f(B_{t_i})=f'(B_{t_i})\Delta B_i+\frac12f''(B_{t_i})(\Delta B_i)^2+r_i$, với phần dư $r_i$ nhỏ hơn bậc hai.`,
            R`Cộng theo $i$, vế trái co lại thành $f(B_T)-f(B_0)$. Tổng $\sum f'(B_{t_i})\Delta B_i$ là tổng xấp xỉ của tích phân Itô $\int_0^Tf'(B_t)\,dB_t$.`,
            R`Trong tổng thứ hai, thay $(\Delta B_i)^2$ bằng $\Delta t$ như định lí biến phân bậc hai cho phép, được tổng Riemann của $\frac12\int_0^Tf''(B_t)\,dt$.`,
            R`Mỗi phần dư cỡ $|\Delta B_i|^3\approx\Delta t^{3/2}$, nên tổng các phần dư cỡ $n\Delta t^{3/2}=T\sqrt{\Delta t}\to0$. Còn lại đúng công thức của bổ đề.`,
          ],
          suyKhac: [
            {
              cach: "Kiểm bằng kì vọng với hàm mũ",
              buoc: [
                R`Lấy $f(x)=e^{\lambda x}$. Bổ đề cho $d\,e^{\lambda B_t}=\lambda e^{\lambda B_t}\,dB_t+\frac{\lambda^2}{2}e^{\lambda B_t}\,dt$.`,
                R`Lấy kì vọng, tích phân Itô biến mất, nên $m(t)=E[e^{\lambda B_t}]$ thỏa $m'(t)=\frac{\lambda^2}{2}m(t)$ với $m(0)=1$. Nghiệm là $m(t)=e^{\lambda^2t/2}$.`,
                R`Tính trực tiếp bằng mật độ chuẩn $N(0,t)$ cũng cho $E[e^{\lambda B_t}]=e^{\lambda^2t/2}$. Nếu bỏ số hạng $\frac12f''$, phương trình sẽ cho $m(t)=1$, sai với phép tính trực tiếp.`,
              ],
            },
          ],
        },
        {
          kind: "cong-thuc", title: "Bổ đề Itô tổng quát",
          text: R`Nếu $dX_t=\mu_t\,dt+\sigma_t\,dB_t$ và $f(t,x)$ đủ trơn thì $df(t,X_t)=\left(f_t+\mu_tf_x+\frac12\sigma_t^2f_{xx}\right)dt+\sigma_tf_x\,dB_t$, các đạo hàm riêng lấy tại $(t,X_t)$.`,
          suy: [
            R`Khai triển Taylor hai biến đến bậc hai: $df=f_t\,dt+f_x\,dX+\frac12f_{xx}(dX)^2+f_{tx}\,dt\,dX+\frac12f_{tt}(dt)^2$.`,
            R`Dùng bảng nhân Itô: $(dX)^2=\sigma_t^2(dB_t)^2+2\mu_t\sigma_t\,dt\,dB_t+\mu_t^2(dt)^2=\sigma_t^2\,dt$, còn $dt\,dX$ và $(dt)^2$ bằng $0$.`,
            R`Thay $dX=\mu_t\,dt+\sigma_t\,dB_t$ và $(dX)^2=\sigma_t^2\,dt$ rồi gom số hạng theo $dt$ và $dB_t$ được đúng công thức.`,
          ],
        },
        {
          kind: "vi-du",
          text: R`Với $f(x)=x^2$ có $f'=2x$ và $\frac12f''=1$, nên $d(B_t^2)=2B_t\,dB_t+dt$. Lấy tích phân từ $0$ đến $T$ được lại $\int_0^TB_t\,dB_t=\frac{B_T^2-T}{2}$. Với $f(x)=x^4$ thì $d(B_t^4)=4B_t^3\,dB_t+6B_t^2\,dt$, lấy kì vọng được $E[B_t^4]=\int_0^t6s\,ds=3t^2$.`,
        },
        {
          kind: "cach-lam", title: "Áp dụng bổ đề Itô",
          text: R`Viết quá trình dưới dạng $dX=\mu\,dt+\sigma\,dB$ và chọn hàm $f$ đúng đại lượng cần tìm. Tính ba đạo hàm $f_t$, $f_x$, $f_{xx}$, thay vào công thức và gom theo $dt$, $dB$. Muốn tìm kì vọng thì bỏ phần $dB$ rồi giải phương trình vi phân thông thường còn lại.`,
        },
        {
          kind: "luu-y",
          text: R`Lỗi hay gặp nhất là quên số hạng $\frac12\sigma^2f_{xx}\,dt$ vì quen quy tắc dây chuyền cũ. Lỗi thứ hai là thay $(dB_t)^2=dt$ nhưng quên rằng $(dX)^2$ chỉ giữ lại phần $\sigma^2\,dt$, phần $\mu$ không góp vào bậc hai.`,
        },
      ],
    },
    {
      title: "Phương trình vi phân ngẫu nhiên và mô hình giá",
      items: [
        {
          kind: "dinh-nghia", title: "Phương trình vi phân ngẫu nhiên",
          text: R`Một phương trình vi phân ngẫu nhiên có dạng $dX_t=\mu(t,X_t)\,dt+\sigma(t,X_t)\,dB_t$ với giá trị đầu $X_0$. Nghiệm là quá trình thỏa $X_t=X_0+\int_0^t\mu(s,X_s)\,ds+\int_0^t\sigma(s,X_s)\,dB_s$.`,
          de: R`Phần $\mu\,dt$ là xu hướng: nếu không có nhiễu thì đại lượng trôi đều theo hướng này. Phần $\sigma\,dB$ là những cú đẩy ngẫu nhiên, mạnh hay yếu tùy $\sigma$. Một phương trình như vậy mô tả một vật vừa có hướng đi vừa liên tục bị xô đẩy.`,
        },
        {
          kind: "cong-thuc", title: "Chuyển động Brown hình học",
          text: R`Phương trình $dS_t=\mu S_t\,dt+\sigma S_t\,dB_t$ với $S_0>0$ có nghiệm $S_t=S_0\exp\left(\left(\mu-\frac{\sigma^2}{2}\right)t+\sigma B_t\right)$. Đây là mô hình giá cổ phiếu trong công thức Black–Scholes.`,
          suy: [
            R`Đặt $Y_t=\ln S_t$ và áp dụng bổ đề Itô với $f(x)=\ln x$, $f'=\frac1x$, $f''=-\frac{1}{x^2}$, $\mu_t=\mu S_t$, $\sigma_t=\sigma S_t$.`,
            R`Ta được $dY_t=\left(\mu S_t\cdot\frac{1}{S_t}-\frac12\sigma^2S_t^2\cdot\frac{1}{S_t^2}\right)dt+\sigma S_t\cdot\frac{1}{S_t}\,dB_t=\left(\mu-\frac{\sigma^2}{2}\right)dt+\sigma\,dB_t$.`,
            R`Vế phải không còn phụ thuộc $Y$, nên lấy tích phân trực tiếp: $Y_t=\ln S_0+\left(\mu-\frac{\sigma^2}{2}\right)t+\sigma B_t$. Lấy mũ hai vế được nghiệm.`,
          ],
        },
        {
          kind: "tinh-chat", title: "Kì vọng và trung vị của giá",
          text: R`Với chuyển động Brown hình học, $E[S_t]=S_0e^{\mu t}$, còn trung vị của $S_t$ là $S_0e^{(\mu-\sigma^2/2)t}$, nhỏ hơn kì vọng. Giá trị trung bình bị kéo lên bởi một số ít đường tăng rất mạnh.`,
          suy: [
            R`Với $Z$ chuẩn tắc và số $a$, $E[e^{aZ}]=\int e^{az}\frac{e^{-z^2/2}}{\sqrt{2\pi}}\,dz=e^{a^2/2}$, do hoàn thành bình phương $az-\frac{z^2}{2}=\frac{a^2}{2}-\frac{(z-a)^2}{2}$.`,
            R`Vì $\sigma B_t$ cùng phân phối với $\sigma\sqrt t\,Z$ nên $E[e^{\sigma B_t}]=e^{\sigma^2t/2}$. Nhân với $S_0e^{(\mu-\sigma^2/2)t}$ được $E[S_t]=S_0e^{\mu t}$.`,
            R`Hàm mũ tăng nên trung vị của $S_t$ là ảnh của trung vị của $\sigma B_t$, tức $0$. Vậy trung vị là $S_0e^{(\mu-\sigma^2/2)t}$.`,
          ],
        },
        {
          kind: "vi-du",
          text: R`Một cổ phiếu có $S_0=100$, $\mu=0{,}05$ và $\sigma=0{,}2$ mỗi năm. Sau một năm, kì vọng của giá là $100e^{0{,}05}\approx105{,}13$, còn trung vị là $100e^{0{,}05-0{,}02}=100e^{0{,}03}\approx103{,}05$. Hơn nửa số kịch bản cho giá thấp hơn mức trung bình.`,
        },
        {
          kind: "cach-lam", title: "Mô phỏng Euler–Maruyama",
          text: R`Chia $[0;T]$ thành các bước $\Delta t$ và lặp $X_{k+1}=X_k+\mu(t_k,X_k)\Delta t+\sigma(t_k,X_k)\sqrt{\Delta t}\,Z_k$ với $Z_k$ chuẩn tắc độc lập. Chạy nhiều đường, rồi lấy trung bình và phương sai thực nghiệm tại thời điểm cuối để so với lời giải chính xác nếu có.`,
        },
        {
          kind: "cong-thuc", title: "Công thức Black–Scholes",
          text: R`Với lãi suất không rủi ro $r$, giá quyền chọn mua kiểu châu Âu giá thực hiện $K$, kì hạn $T$ là $C=S_0\Phi(d_1)-Ke^{-rT}\Phi(d_2)$, trong đó $d_1=\frac{\ln(S_0/K)+(r+\sigma^2/2)T}{\sigma\sqrt T}$ và $d_2=d_1-\sigma\sqrt T$.`,
          suy: [
            R`Lập luận phòng ngừa rủi ro cho thấy giá quyền chọn bằng kì vọng có chiết khấu $e^{-rT}E[(S_T-K)^+]$ khi trong mô hình giá thay $\mu$ bằng $r$. Khi đó $S_T=S_0e^{(r-\sigma^2/2)T+\sigma\sqrt TZ}$.`,
            R`Quyền chọn có lời khi $S_T>K$, tương đương $Z>-d_2$. Phần $Ke^{-rT}P(Z>-d_2)=Ke^{-rT}\Phi(d_2)$ là khoản trả $K$ được chiết khấu.`,
            R`Phần còn lại $e^{-rT}E[S_T\mathbf{1}_{\{Z>-d_2\}}]$ tính bằng cách hoàn thành bình phương như với $E[e^{aZ}]$: mật độ dời đi $\sigma\sqrt T$ và cho $S_0\Phi(d_2+\sigma\sqrt T)=S_0\Phi(d_1)$.`,
          ],
        },
        {
          kind: "luu-y",
          text: R`Mô hình giả định độ biến động $\sigma$ không đổi và giá thay đổi liên tục, trong khi giá thật có những cú nhảy và những giai đoạn biến động mạnh. Kết quả của mô hình là công cụ để hiểu và so sánh, không phải lời khuyên mua bán hay dự báo chắc chắn.`,
        },
      ],
    },
    {
      title: "Giải tích ngẫu nhiên khác giải tích thông thường ở đâu",
      items: [
        {
          kind: "tinh-chat", title: "Đối tượng: đường trơn và đường rung",
          text: R`Giải tích thông thường làm việc với hàm $x(t)$ trơn, biết trước, có đạo hàm $x'(t)$ ở mọi điểm. Giải tích ngẫu nhiên làm việc với quá trình $B_t$ mà mỗi lần chạy cho một quỹ đạo khác, liên tục nhưng không có đạo hàm ở điểm nào. Vì vậy câu trả lời không còn là một con số mà là một phân phối: kì vọng, phương sai, xác suất.`,
          suy: [
            R`Với hàm trơn, trên đoạn ngắn $\Delta t$ thì $\Delta x\approx x'(t)\Delta t$, tức thay đổi cỡ $\Delta t$.`,
            R`Với chuyển động Brown, $\Delta B\sim N(0,\Delta t)$ nên thay đổi điển hình cỡ $\sqrt{\Delta t}$, lớn hơn nhiều so với $\Delta t$ khi $\Delta t$ nhỏ.`,
            R`Tỉ số $\frac{\Delta B}{\Delta t}$ có độ lớn cỡ $\frac{1}{\sqrt{\Delta t}}$, tiến ra vô cùng, nên không có giới hạn để gọi là đạo hàm.`,
          ],
        },
        {
          kind: "tinh-chat", title: "Bình phương của bước nhỏ không bỏ được",
          text: R`Trong giải tích thông thường $(dx)^2=0$: tổng bình phương các thay đổi trên $[0;T]$ tiến về $0$. Trong giải tích ngẫu nhiên $(dB_t)^2=dt$: tổng bình phương các gia số tiến về $T$. Đây là gốc của mọi khác biệt còn lại.`,
          suy: [
            R`Với hàm trơn, $\sum(\Delta x_i)^2\approx\sum x'(t_i)^2(\Delta t)^2\le M^2\,T\,\Delta t\to0$.`,
            R`Với chuyển động Brown, mỗi $(\Delta B_i)^2$ có kì vọng $\Delta t$, nên tổng có kì vọng đúng bằng $T$.`,
            R`Phương sai của tổng là $\sum2(\Delta t)^2=2T\Delta t\to0$, nên tổng không chỉ có trung bình $T$ mà còn dồn sát về $T$.`,
          ],
        },
        {
          kind: "tinh-chat", title: "Quy tắc dây chuyền có thêm một số hạng",
          text: R`Giải tích thông thường cho $d\big(x^2\big)=2x\,dx$. Giải tích ngẫu nhiên cho $d\big(B_t^2\big)=2B_t\,dB_t+dt$. Tổng quát, Taylor bậc hai giữ lại $\frac12f''(B_t)(dB_t)^2=\frac12f''(B_t)\,dt$, đó là bổ đề Itô.`,
          suy: [
            R`Khai triển $f(x+\Delta x)-f(x)=f'(x)\Delta x+\frac12f''(x)(\Delta x)^2+\dots$ đúng cho cả hai loại.`,
            R`Với hàm trơn, số hạng $(\Delta x)^2$ cỡ $(\Delta t)^2$ nên bị bỏ khi cộng lại.`,
            R`Với chuyển động Brown, $(\Delta B)^2$ cỡ $\Delta t$ nên cộng lại thành $\frac12\int f''(B_t)\,dt$, không bỏ được.`,
          ],
        },
        {
          kind: "vi-du",
          text: R`So sánh hai tích phân giống hệt nhau về hình thức. Thông thường $\int_0^Tx\,dx=\frac{x(T)^2}{2}$ khi $x(0)=0$. Theo Itô, $\int_0^TB_t\,dB_t=\frac{B_T^2-T}{2}$. Lấy kì vọng: vế phải có $E\big[B_T^2\big]=T$ nên tích phân Itô có kì vọng $0$, đúng với tính chất trò chơi công bằng.`,
        },
        {
          kind: "tinh-chat", title: "Phương trình vi phân: một nghiệm hay một phân phối",
          text: R`Phương trình $y'=\mu y$ có nghiệm $y=y_0e^{\mu t}$. Phương trình ngẫu nhiên $dS_t=\mu S_t\,dt+\sigma S_t\,dB_t$ có nghiệm $S_t=S_0e^{(\mu-\sigma^2/2)t+\sigma B_t}$. Số hạng $-\frac{\sigma^2}{2}$ không có ở bài toán thông thường; nó làm trung vị của giá thấp hơn kì vọng $S_0e^{\mu t}$.`,
          suy: [
            R`Đặt $Y_t=\ln S_t$ và dùng bổ đề Itô với $f(s)=\ln s$, $f'(s)=\frac1s$, $f''(s)=-\frac{1}{s^2}$.`,
            R`Ta có $dY_t=\frac{dS_t}{S_t}-\frac12\frac{(dS_t)^2}{S_t^2}=\mu\,dt+\sigma\,dB_t-\frac12\sigma^2\,dt$.`,
            R`Lấy tích phân hai vế rồi mũ hóa được $S_t=S_0e^{(\mu-\sigma^2/2)t+\sigma B_t}$.`,
          ],
        },
        {
          kind: "luu-y", title: "Chọn điểm lấy giá trị đổi kết quả",
          text: R`Với hàm trơn, tổng Riemann lấy ở đầu trái, đầu phải hay trung điểm đều cho cùng tích phân. Với chuyển động Brown thì khác: đầu trái cho tích phân Itô, trung điểm cho tích phân Stratonovich, và hai kết quả chênh nhau $\frac T2$ trong ví dụ $\int B\,dB$. Tài chính dùng đầu trái vì quyết định mua bán chỉ được dựa trên thông tin đã có.`,
        },
      ],
    },
  ],
  canNho: [
    R`Bước đi ngẫu nhiên $n$ bước có kì vọng $0$ và độ lệch chuẩn $\sqrt n$; chuyển động Brown có $B_t\sim N(0,t)$.`,
    R`Gia số trên những đoạn không chồng nhau thì độc lập, và $\operatorname{Cov}(B_s,B_t)=\min(s,t)$.`,
    R`Chuyển động Brown và $B_t^2-t$ là martingale: trò chơi công bằng, dù dao động ngày càng rộng.`,
    R`Biến phân bậc hai: tổng bình phương các gia số trên $[0;T]$ tiến tới $T$, viết gọn $(dB_t)^2=dt$.`,
    R`Tích phân Itô lấy giá trị tại đầu trái mỗi đoạn, có kì vọng $0$ và phương sai $E\int_0^TH_t^2\,dt$.`,
    R`Bổ đề Itô: $df(B_t)=f'(B_t)\,dB_t+\frac12f''(B_t)\,dt$; số hạng $\frac12f''$ là điểm khác với quy tắc dây chuyền cũ.`,
    R`Chuyển động Brown hình học có nghiệm $S_t=S_0e^{(\mu-\sigma^2/2)t+\sigma B_t}$, kì vọng $S_0e^{\mu t}$ và trung vị $S_0e^{(\mu-\sigma^2/2)t}$.`,
    R`Mô phỏng bằng Euler–Maruyama: mỗi bước cộng $\mu\Delta t$ và $\sigma\sqrt{\Delta t}\,Z$ với $Z$ chuẩn tắc.`,
  ],
  lienQuan: [
    { id: "probability-advanced", vi: R`Phân phối chuẩn và định lí giới hạn trung tâm cho thấy vì sao bước đi ngẫu nhiên thu nhỏ trở thành chuyển động Brown.` },
    { id: "calculus-advanced", vi: R`Khai triển Taylor bậc hai và đạo hàm riêng là nguyên liệu của bổ đề Itô.` },
    { id: "integral", vi: R`Tích phân Itô được xây từ tổng giống tổng Riemann, nhưng điểm lấy giá trị phải là đầu trái mỗi đoạn.` },
    { id: "exp", vi: R`Hàm mũ và logarit xuất hiện trong nghiệm của chuyển động Brown hình học và trong lãi kép liên tục $e^{rT}$.` },
  ],
  checks: [
    { expr: "sqrt(100)", expect: "10" },
    { expr: "Rational(1,2)*1+Rational(1,2)*(-1)", expect: "0" },
    { expr: "Min(2,5)/sqrt(2*5)", expect: "2/sqrt(10)" },
    { expr: "integrate(z**4*exp(-z**2/2)/sqrt(2*pi), (z,-oo,oo))", expect: "3" },
    { expr: "2*integrate(z*exp(-z**2/2)/sqrt(2*pi), (z,0,oo))", expect: "sqrt(2)/sqrt(pi)" },
    { expr: "2*1**2/100", expect: "1/50" },
    { expr: "sqrt(Rational(2,100))", expect: "sqrt(2)/10" },
    { expr: "100*sqrt(2*Rational(1,100)/pi)", expect: "sqrt(200/pi)" },
    { expr: "expand((b+d)**2-b**2-(2*b*d+d**2))", expect: "0" },
    { expr: "integrate(t**2, (t,0,1))", expect: "1/3" },
    { expr: "integrate(6*u, (u,0,t))", expect: "3*t**2" },
    { expr: "diff(x**4,x,2)/2", expect: "6*x**2" },
    { expr: "simplify(diff(log(x),x)*x*m + diff(log(x),x,2)*(v*x)**2/2)", expect: "m - v**2/2" },
    { expr: "integrate(exp(z/5)*exp(-z**2/2)/sqrt(2*pi), (z,-oo,oo))", expect: "exp(Rational(1,50))" },
    { expr: "Rational(5,100)-Rational(2,10)**2/2", expect: "3/100" },
    { expr: "expand(a*z-z**2/2-(a**2/2-(z-a)**2/2))", expect: "0" },
    { expr: "diff(x**2, x)", expect: "2*x" },
    { expr: "diff(x**2, x) + diff(x**2, x, 2)/2", expect: "2*x + 1" },
    { expr: "integrate(x, (x, 0, X))", expect: "X**2/2" },
    { expr: "simplify(diff(log(s),s)*m*s + diff(log(s),s,2)*(v*s)**2/2)", expect: "m - v**2/2" },
    { expr: "limit(2*T*dt, dt, 0)", expect: "0" },
  ],
};
