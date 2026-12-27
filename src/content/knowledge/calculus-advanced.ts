// Generated from content-rust/src/library. Run npm run content:generate.
import type { TopicKnowledge } from "./types.ts";

export const calculusAdvancedKnowledge: TopicKnowledge = {
  "id": "calculus-advanced",
  "tongQuat": {
    "la": "Giải tích nâng cao mở rộng các ý tưởng của giới hạn, đạo hàm và tích phân sang chuỗi vô hạn, hàm nhiều biến và tích phân bội. Trọng tâm là hiểu điều kiện hội tụ, cách đạo hàm theo từng biến và cách tính tích phân lặp trên miền phẳng hoặc không gian.",
    "dungDe": "Dùng để xét hội tụ chuỗi, xấp xỉ hàm, tính đạo hàm riêng, gradient, cực trị có điều kiện ở mức nhập môn và tính diện tích, thể tích bằng tích phân bội. Các công cụ này xuất hiện trong vật lý, tối ưu hóa và mô hình dữ liệu.",
    "lienHe": "Nối với Giới hạn, Đạo hàm và Tích phân ở chương trình phổ thông, với Đại số tuyến tính qua gradient và ma trận Jacobi, và với Xác suất nâng cao qua mật độ, kỳ vọng và tích phân trên miền liên tục."
  },
  "canBiet": [
    "Giới hạn dãy, đạo hàm và tích phân xác định của hàm một biến.",
    "Quy tắc đạo hàm cơ bản và công thức nguyên hàm thường gặp.",
    "Hàm số nhiều biến ở mức tọa độ và cách đọc miền tích phân đơn giản."
  ],
  "sections": [
    {
      "title": "Chuỗi số và hội tụ",
      "items": [
        {
          "kind": "dinh-nghia",
          "title": "Chuỗi vô hạn",
          "text": "Chuỗi $\\sum_{n=1}^{\\infty}a_n$ là giới hạn của dãy tổng riêng $S_N=\\sum_{n=1}^{N}a_n$ khi $N\\to\\infty$. Chuỗi hội tụ nếu giới hạn này tồn tại hữu hạn, ngược lại chuỗi phân kỳ."
        },
        {
          "kind": "dinh-ly",
          "title": "Điều kiện cần",
          "text": "Nếu chuỗi $\\sum a_n$ hội tụ thì $a_n\\to0$. Đây là điều kiện cần, không phải điều kiện đủ, nên không được dùng chiều ngược lại để kết luận hội tụ."
        },
        {
          "kind": "cong-thuc",
          "title": "Chuỗi hình học",
          "text": "Chuỗi $\\sum_{n=0}^{\\infty}r^n$ hội tụ khi $|r|<1$ và có tổng $\\frac{1}{1-r}$. Khi $|r|\\ge1$, chuỗi hình học phân kỳ."
        },
        {
          "kind": "luu-y",
          "title": "Số hạng tiến về 0",
          "text": "Điều kiện $a_n\\to0$ chưa đủ để chuỗi hội tụ. Chuỗi điều hòa $\\sum_{n=1}^{\\infty}\\frac{1}{n}$ có số hạng tiến về $0$ nhưng vẫn phân kỳ."
        },
        {
          "kind": "cach-lam",
          "title": "Quy trình kiểm tra",
          "text": "Kiểm tra trước điều kiện cần $a_n\\to0$. Nếu không thỏa thì phân kỳ ngay; nếu thỏa thì dùng tiêu chuẩn phù hợp như so sánh, tỉ số, căn hoặc nhận dạng chuỗi p."
        },
        {
          "kind": "vi-du",
          "text": "Chuỗi $\\sum_{n=0}^{\\infty}(1/3)^n$ có $r=1/3$ và $|r|<1$, nên hội tụ và có tổng $\\frac{1}{1-1/3}=\\frac{3}{2}$."
        }
      ]
    },
    {
      "title": "Chuỗi p và tiêu chuẩn cơ bản",
      "items": [
        {
          "kind": "dinh-nghia",
          "title": "Chuỗi p",
          "text": "Chuỗi p có dạng $\\sum_{n=1}^{\\infty}\\frac{1}{n^p}$ với $p$ là hằng số thực. Đây là họ chuỗi chuẩn dùng để so sánh tốc độ giảm của số hạng."
        },
        {
          "kind": "dinh-ly",
          "title": "Hội tụ của chuỗi p",
          "text": "Chuỗi $\\sum_{n=1}^{\\infty}\\frac{1}{n^p}$ hội tụ khi $p>1$ và phân kỳ khi $p\\le1$. Kết quả này thường được chứng minh bằng tiêu chuẩn tích phân."
        },
        {
          "kind": "tinh-chat",
          "title": "So sánh tốc độ",
          "text": "Khi $p$ càng lớn, số hạng $1/n^p$ giảm càng nhanh và chuỗi càng dễ hội tụ. Trường hợp biên $p=1$ cho chuỗi điều hòa phân kỳ."
        },
        {
          "kind": "luu-y",
          "title": "Đừng nhầm với hình học",
          "text": "Chuỗi p và chuỗi hình học có điều kiện hội tụ khác nhau. Với chuỗi p, nhìn vào lũy thừa của $n$; với chuỗi hình học, nhìn vào công bội $r$."
        },
        {
          "kind": "vi-du",
          "text": "Chuỗi $\\sum_{n=1}^{\\infty}\\frac{1}{n^2}$ là chuỗi p với $p=2>1$, nên hội tụ."
        }
      ]
    },
    {
      "title": "Đạo hàm riêng và gradient",
      "items": [
        {
          "kind": "dinh-nghia",
          "title": "Đạo hàm riêng",
          "text": "Trên mặt $z=f(x,y)$, cắt theo mặt phẳng $y=b$. Độ dốc của đường cắt tại $x=a$ là $f_x(a,b)=\\lim_{h\\to0}\\frac{f(a+h,b)-f(a,b)}{h}$ nếu giới hạn hữu hạn tồn tại. Giữ $x=a$ và thay đổi biến còn lại để tính $f_y(a,b)$."
        },
        {
          "kind": "cong-thuc",
          "title": "Gradient",
          "text": "Với $f$ khả vi tại $p$, đặt $\\nabla f(p)=(f_x(p),f_y(p))$. Theo vectơ đơn vị $u$, đạo hàm theo hướng là $D_u f(p)=\\nabla f(p)\\cdot u$. Nếu gradient khác không, hướng của nó cho tốc độ tăng lớn nhất $\\|\\nabla f(p)\\|$. Nếu gradient bằng không, mọi hướng có cùng tốc độ bậc nhất bằng không."
        },
        {
          "kind": "cach-lam",
          "title": "Tính đạo hàm riêng",
          "text": "Khi tính $\\frac{\\partial f}{\\partial x}$, coi $y$ như hằng số và áp dụng quy tắc đạo hàm một biến. Làm tương tự với $\\frac{\\partial f}{\\partial y}$ bằng cách coi $x$ là hằng."
        },
        {
          "kind": "luu-y",
          "title": "Đạo hàm riêng chưa đủ",
          "text": "Tồn tại đạo hàm riêng tại một điểm chưa bảo đảm hàm khả vi tại điểm đó. Khả vi là điều kiện mạnh hơn và cần xấp xỉ tuyến tính tốt theo mọi hướng."
        },
        {
          "kind": "vi-du",
          "text": "Với $f(x,y)=x^2y+3y^2$, ta có $\\frac{\\partial f}{\\partial x}=2xy$ và $\\frac{\\partial f}{\\partial y}=x^2+6y$. Tại $(1,2)$, giá trị $\\frac{\\partial f}{\\partial x}$ là $4$."
        },
        {
          "kind": "dinh-nghia",
          "title": "Đạo hàm toàn phần và ma trận Jacobi",
          "text": "Cho $F:\\mathbb R^n\\to\\mathbb R^m$. Khả vi tại $p$ nghĩa là có ánh xạ tuyến tính $L$ sao cho $F(p+h)=F(p)+Lh+r(h)$ với $\\|r(h)\\|/\\|h\\|\\to0$ khi $h\\to0$. Đạo hàm toàn phần là $L$, có ma trận $J_{ij}=\\partial F_i/\\partial x_j$ tại điểm đó. Mỗi hàng ứng với một đầu ra, mỗi cột ứng với một biến đầu vào."
        },
        {
          "kind": "cong-thuc",
          "title": "Đạo hàm dọc theo một đường đi",
          "text": "Nếu $f$ có các đạo hàm riêng liên tục trong lân cận thì hàm khả vi ở đó. Dọc đường khả vi $(x(t),y(t))$, quy tắc dây chuyền cho $\\frac{df}{dt}=f_x x'+f_y y'$. Cả hai đạo hàm riêng được tính tại điểm đang đi qua."
        },
        {
          "kind": "vi-du",
          "title": "Tự kiểm độ dốc theo hướng",
          "text": "Với $f=x^2+y^2$ tại $(1,2)$, đi theo vectơ $(3,4)$. Mỗi đơn vị quãng đường cho tốc độ tăng bao nhiêu? Chia vectơ cho độ dài $5$ rồi tính $(2,4)\\cdot(3/5,4/5)=22/5$. Nếu đi với vận tốc $(3,4)$ thì tốc độ thay đổi theo thời gian là $22$."
        }
      ]
    },
    {
      "title": "Tích phân bội",
      "items": [
        {
          "kind": "dinh-nghia",
          "title": "Tích phân kép",
          "text": "Tích phân kép $\\iint_D f(x,y)\\,dA$ mô tả tổng tích lũy của $f$ trên miền phẳng $D$. Khi $f=1$, giá trị tích phân là diện tích của miền."
        },
        {
          "kind": "dinh-ly",
          "title": "Fubini trên hình chữ nhật",
          "text": "Nếu $f$ liên tục trên hình chữ nhật $[a,b]\\times[c,d]$, ta có thể tính bằng tích phân lặp theo hai thứ tự: $\\int_a^b\\int_c^d f(x,y)\\,dy\\,dx=\\int_c^d\\int_a^b f(x,y)\\,dx\\,dy$."
        },
        {
          "kind": "cach-lam",
          "title": "Tính tích phân lặp",
          "text": "Tích phân theo biến trong trước, coi biến ngoài là hằng, rồi tích phân kết quả theo biến ngoài. Cần viết đúng cận theo từng biến."
        },
        {
          "kind": "luu-y",
          "title": "Cận tích phân",
          "text": "Đổi thứ tự tích phân đòi hỏi đổi lại cận cho đúng miền. Giữ nguyên cận cũ sau khi đổi thứ tự là lỗi thường gặp dẫn đến sai kết quả."
        },
        {
          "kind": "vi-du",
          "text": "Ta có $\\int_0^1\\int_0^2 1\\,dy\\,dx=\\int_0^1 2\\,dx=2$, đây là diện tích hình chữ nhật có chiều rộng $1$ và chiều cao $2$."
        }
      ]
    },
    {
      "title": "Ứng dụng và kiểm tra",
      "items": [
        {
          "kind": "tinh-chat",
          "title": "Tuyến tính của tích phân",
          "text": "Tích phân bội tuyến tính: $\\iint_D (af+bg)\\,dA=a\\iint_D f\\,dA+b\\iint_D g\\,dA$ khi các tích phân tồn tại. Tính chất này giúp tách hàm phức tạp thành các phần đơn giản. Khi chia miền thành các phần không chồng lấn, tích phân trên toàn miền bằng tổng tích phân trên từng phần."
        },
        {
          "kind": "cach-lam",
          "title": "Kiểm tra bằng trường hợp đặc biệt",
          "text": "Với hàm hằng, tích phân kép phải cho giá trị hàm nhân diện tích miền. Với đạo hàm riêng, thử một điểm cụ thể để kiểm tra dấu và hệ số. Với chuỗi, so sánh vài tổng riêng đầu giúp phát hiện sai sót tính toán."
        },
        {
          "kind": "luu-y",
          "title": "Miền xác định",
          "text": "Luôn kiểm tra miền hội tụ của chuỗi hoặc miền xác định của hàm nhiều biến trước khi áp dụng công thức. Một công thức đúng ngoài miền áp dụng sẽ cho kết luận sai. Nêu rõ điều kiện như $|r|<1$ hoặc cận tích phân trước khi tính."
        },
        {
          "kind": "vi-du",
          "text": "Với $f(x,y)=x^2+y^2$, gradient tại $(1,2)$ là $(2,4)$. Vectơ này chỉ hướng tăng nhanh nhất của $f$ tại điểm đang xét."
        }
      ]
    },
    {
      "title": "Dãy đa thức Taylor và chuỗi Taylor",
      "items": [
        {
          "kind": "dinh-nghia",
          "title": "Khớp giá trị và các đạo hàm",
          "text": "Nếu $f$ có đạo hàm đến cấp $n$ tại $a$, đặt $T_n(x)=\\sum_{k=0}^n\\frac{f^{(k)}(a)}{k!}(x-a)^k$. Đa thức này khớp giá trị và các đạo hàm đến cấp đã chọn tại tâm. Với $a=0$ ta gọi đó là đa thức Maclaurin."
        },
        {
          "kind": "dinh-ly",
          "title": "Chặn sai số bằng phần dư Lagrange",
          "text": "Nếu $f$ có đạo hàm liên tục đến cấp $n+1$ trên đoạn nối $a$ với $x$ và $|f^{(n+1)}|\\le M$ ở đó thì $|f(x)-T_n(x)|\\le M|x-a|^{n+1}/(n+1)!$. Muốn đạt độ chính xác cho trước, tăng bậc đến khi cận này đủ nhỏ nếu có thể."
        },
        {
          "kind": "luu-y",
          "title": "Điều kiện để chuỗi biểu diễn hàm",
          "text": "Với hàm trơn vô hạn quanh tâm, các đa thức $T_0,T_1,\\ldots$ là dãy tổng riêng của chuỗi Taylor. Tại mỗi điểm đang xét, chuỗi biểu diễn đúng hàm khi và chỉ khi $f(x)-T_n(x)\\to0$. Có đủ mọi đạo hàm vẫn chưa bảo đảm điều đó."
        },
        {
          "kind": "vi-du",
          "title": "Ước lượng hàm mũ có kiểm soát sai số",
          "text": "Mọi đạo hàm của $e^x$ tại $0$ đều bằng $1$, nên $T_2(x)=1+x+x^2/2$. Tại $x=1/10$ ta được $T_2(1/10)=221/200$. Trên đoạn từ tâm đến điểm này, $e^x<2$, nên sai số nhỏ hơn $2(1/10)^3/6=1/3000$."
        },
        {
          "kind": "tinh-chat",
          "title": "Chuỗi của hàm mũ",
          "text": "Với mỗi $x$ thực cố định, có thể lấy $M=e^{|x|}$ cho mọi bậc. Vì $|x|^{n+1}/(n+1)!\\to0$, phần dư tiến về không. Do đó $e^x=\\sum_{k=0}^{\\infty}x^k/k!$ trên toàn trục số."
        },
        {
          "kind": "vi-du",
          "title": "Tự kiểm với một tâm khác không",
          "text": "Tìm xấp xỉ bậc hai của $f(x)=\\ln x$ quanh $a=1$. Vì $\\ln1=0$, $f'(1)=1$ và $f''(1)=-1$, ta được $T_2(x)=(x-1)-(x-1)^2/2$. Khi $x=1{,}1$ thì $\\ln x\\approx0{,}095$. Biến nhỏ ở đây là khoảng lệch so với tâm."
        }
      ]
    },
    {
      "title": "Phương trình vi phân tuyến tính",
      "items": [
        {
          "kind": "dinh-nghia",
          "title": "Dạng tuyến tính cấp một",
          "text": "Trong $a(x)y'+b(x)y=c(x)$, ẩn là hàm $y$. Trên từng khoảng có $a(x)\\ne0$, chia cho hệ số này để được $y'+p(x)y=q(x)$. Hệ số chỉ phụ thuộc biến độc lập. Các số hạng như $y^2$ hay $yy'$ làm mất tính tuyến tính."
        },
        {
          "kind": "cach-lam",
          "title": "Dùng nhân tử tích phân",
          "text": "Nếu $p,q$ liên tục trên khoảng chứa $x_0$, đặt $\\mu(x)=e^{\\int_{x_0}^x p(t)\\,dt}>0$. Vì $\\mu'=p\\mu$, nhân hai vế với nhân tử này cho $(\\mu y)'=\\mu q$. Bây giờ có thể tích phân hai vế."
        },
        {
          "kind": "cong-thuc",
          "title": "Điều kiện ban đầu",
          "text": "Vì $\\mu(x_0)=1$, nghiệm duy nhất thỏa $y(x_0)=y_0$ là $y(x)=\\frac{y_0+\\int_{x_0}^x\\mu(t)q(t)\\,dt}{\\mu(x)}$. Không có điều kiện đầu thì giữ một hằng số tùy ý thay cho giá trị ban đầu."
        },
        {
          "kind": "vi-du",
          "title": "Nhiệt độ tiến về nhiệt độ phòng",
          "text": "Đo thời gian bằng phút và nhiệt độ bằng độ C. Giả sử $T'=-0{,}1(T-20)$ và $T(0)=80$. Nhân với $e^{0{,}1t}$ sau khi chuyển vế được $(e^{0{,}1t}T)'=2e^{0{,}1t}$. Tích phân cho $T(t)=20+60e^{-0{,}1t}$. Hiệu nhiệt độ giảm một nửa sau $10\\ln2$ phút."
        },
        {
          "kind": "vi-du",
          "title": "Tự kiểm bằng phép thế",
          "text": "Thay $t=0$ vào nghiệm thu được $20+60=80$. Lấy đạo hàm cho $T'=-6e^{-0{,}1t}$, đúng bằng $-0{,}1(T-20)$. Khi thời gian tăng vô hạn, số hạng mũ tiến về không nên nhiệt độ tiến về $20$ độ C."
        },
        {
          "kind": "cach-lam",
          "title": "Cấp hai thuần nhất với hệ số hằng thực",
          "text": "Với $y''+by'+cy=0$, thử $y=e^{rx}$ rồi giải $r^2+br+c=0$. Hai nghiệm thực phân biệt cho $y=Ae^{r_1x}+Be^{r_2x}$. Nghiệm kép cho $y=(A+Bx)e^{rx}$. Hai nghiệm $\\alpha\\pm i\\beta$ với $\\beta>0$ cho $y=e^{\\alpha x}(A\\cos\\beta x+B\\sin\\beta x)$. Xác định hai hằng số từ giá trị hàm và đạo hàm tại cùng một điểm."
        },
        {
          "kind": "vi-du",
          "title": "Nghiệm kép cần hai hàm độc lập",
          "text": "Giải $y''-2y'+y=0$ với $y(0)=0$ và $y'(0)=1$. Phương trình đặc trưng $(r-1)^2=0$ cho $y=(A+Bx)e^x$. Hai điều kiện cho $A=0$ và $A+B=1$, suy ra $y=xe^x$. Nếu chỉ giữ hàm mũ thì không thể thỏa cả hai điều kiện."
        }
      ]
    },
    {
      "title": "Tối ưu và quy hoạch có ràng buộc",
      "items": [
        {
          "kind": "dinh-nghia",
          "title": "Miền khả thi",
          "text": "Quy hoạch toán học chọn giá trị các biến quyết định để cực đại hoặc cực tiểu hàm mục tiêu $f$ trên miền thỏa tất cả ràng buộc. Nếu mục tiêu và ràng buộc đều tuyến tính theo biến thì đó là quy hoạch tuyến tính. Phải kiểm tra miền có điểm khả thi và giá trị tối ưu có đạt được hay không."
        },
        {
          "kind": "dinh-ly",
          "title": "Phương pháp nhân tử Lagrange",
          "text": "Giả sử $f,g$ có đạo hàm riêng liên tục gần một cực trị địa phương trên đường $g(x,y)=c$, không có ràng buộc khác đang hoạt động. Nếu $\\nabla g\\ne0$ tại đó thì $\\nabla f=\\lambda\\nabla g$ với một số thực $\\lambda$. Đạo hàm của mục tiêu dọc tiếp tuyến khả thi bằng không."
        },
        {
          "kind": "vi-du",
          "title": "Chia nguồn lực giữa hai công đoạn",
          "text": "Chia $12$ giờ cho hai công đoạn, $x+y=12$ với $x,y\\ge0$, để tối đa hóa chỉ số $f=xy$. Điều kiện $(y,x)=\\lambda(1,1)$ cho $x=y=6$. Thay biến được $f=x(12-x)=36-(x-6)^2\\le36$. Hai đầu mút cho $0$, nên chia đều đạt tối đa toàn cục."
        },
        {
          "kind": "vi-du",
          "title": "Quy hoạch tuyến tính trên một tam giác",
          "text": "Với $x,y\\ge0$ và $x+y\\le12$, tối đa hóa $P=3x+2y$. Dù $\\nabla P=(3,2)$ không bao giờ bằng không, ta có $P=3(x+y)-y\\le36$. Dấu bằng đạt tại $(12,0)$. Ở đây phương án tốt nhất nằm tại một đỉnh của miền khả thi."
        },
        {
          "kind": "luu-y",
          "title": "Tự kiểm khi nguồn lực bị giới hạn",
          "text": "Nếu công đoạn đầu chỉ được dùng $x\\le4$ giờ trong bài chia thời gian, phương án chia đều bị loại. Trên $[0,4]$ ta có $f'(x)=12-2x>0$, nên chọn $(4,8)$ và đạt $32$. Luôn xét thêm biên, góc và những điểm không thỏa điều kiện áp dụng nhân tử Lagrange."
        }
      ]
    }
  ],
  "canNho": [
    "Chuỗi hội tụ khi tổng riêng có giới hạn hữu hạn; $a_n\\to0$ chỉ là điều kiện cần.",
    "Chuỗi hình học $\\sum_{n=0}^{\\infty}r^n$ hội tụ khi $|r|<1$ và có tổng $\\frac{1}{1-r}$.",
    "Chuỗi p $\\sum_{n=1}^{\\infty}1/n^p$ hội tụ khi $p>1$ và phân kỳ khi $p\\le1$.",
    "Khi lấy đạo hàm riêng theo một biến, coi các biến còn lại là hằng.",
    "Với hàm khả vi, nếu gradient khác vectơ không thì nó chỉ hướng tăng nhanh nhất. Đạo hàm theo hướng đơn vị là hình chiếu có dấu của gradient lên hướng đó.",
    "Tích phân kép trên hình chữ nhật có thể đổi thứ tự khi điều kiện Fubini thỏa.",
    "Chuỗi Taylor biểu diễn hàm tại điểm xét khi phần dư tiến về không.",
    "Với phương trình tuyến tính cấp một, chuẩn hóa rồi tìm nhân tử tích phân và kiểm lại điều kiện đầu.",
    "Điều kiện Lagrange cho ứng viên. Muốn kết luận tối ưu toàn cục, cần xét toàn miền khả thi."
  ],
  "lienQuan": [
    {
      "id": "derivative",
      "vi": "Đạo hàm một biến là nền tảng để hiểu đạo hàm riêng và xấp xỉ tuyến tính."
    },
    {
      "id": "integral",
      "vi": "Tích phân xác định một biến mở rộng thành tích phân bội trên miền phẳng và không gian."
    },
    {
      "id": "limit",
      "vi": "Giới hạn là cơ sở để định nghĩa hội tụ chuỗi, đạo hàm riêng và tích phân."
    }
  ],
  "checks": [
    {
      "expr": "Rational(1, 1-Rational(1,3))",
      "expect": "Rational(3,2)"
    },
    {
      "expr": "Rational(1, 1-Rational(1,2))",
      "expect": "2"
    },
    {
      "expr": "Integer(2)*Integer(1)*Integer(2)",
      "expect": "4"
    },
    {
      "expr": "Integer(1)**2 + Integer(3)*Integer(2)**2",
      "expect": "13"
    },
    {
      "expr": "Integer(2)*Integer(1)",
      "expect": "2"
    },
    {
      "expr": "Integer(2)*Integer(2)",
      "expect": "4"
    },
    {
      "expr": "Integer(1)*Integer(2)",
      "expect": "2"
    },
    {
      "expr": "Rational(1,2) + Rational(1,2)",
      "expect": "1"
    },
    {
      "expr": "sqrt(3**2+4**2)",
      "expect": "5"
    },
    {
      "expr": "diff((1+3*t)**2+(2+4*t)**2,t).subs(t,0)",
      "expect": "22"
    },
    {
      "expr": "diff((1+3*t/5)**2+(2+4*t/5)**2,t).subs(t,0)",
      "expect": "Rational(22,5)"
    },
    {
      "expr": "series(exp(x),x,0,3).removeO()",
      "expect": "1+x+x**2/2"
    },
    {
      "expr": "series(exp(x),x,0,3).removeO().subs(x,Rational(1,10))",
      "expect": "Rational(221,200)"
    },
    {
      "expr": "2*Rational(1,10)**3/6",
      "expect": "Rational(1,3000)"
    },
    {
      "expr": "Abs(exp(Rational(1,10))-Rational(221,200)) < Rational(1,3000)",
      "expect": "True"
    },
    {
      "expr": "diff(20+60*exp(-t/10),t)",
      "expect": "-(20+60*exp(-t/10)-20)/10"
    },
    {
      "expr": "(20+60*exp(-t/10)).subs(t,0)",
      "expect": "80"
    },
    {
      "expr": "(20+60*exp(-t/10)).subs(t,10*log(2))",
      "expect": "50"
    },
    {
      "expr": "limit(20+60*exp(-t/10),t,oo)",
      "expect": "20"
    },
    {
      "expr": "solve(diff(x*(12-x),x),x)",
      "expect": "[6]"
    },
    {
      "expr": "expand(x*(12-x))",
      "expect": "36-(x-6)**2"
    },
    {
      "expr": "[(x*(12-x)).subs(x,0),(x*(12-x)).subs(x,6),(x*(12-x)).subs(x,12)]",
      "expect": "[0,36,0]"
    },
    {
      "expr": "3*12+2*0",
      "expect": "36"
    },
    {
      "expr": "4*(12-4)",
      "expect": "32"
    },
    {
      "expr": "series(log(x),x,1,3).removeO()",
      "expect": "(x-1)-(x-1)**2/2"
    },
    {
      "expr": "series(log(x),x,1,3).removeO().subs(x,Rational(11,10))",
      "expect": "Rational(19,200)"
    },
    {
      "expr": "diff(x*exp(x),x,2)-2*diff(x*exp(x),x)+x*exp(x)",
      "expect": "0"
    },
    {
      "expr": "(x*exp(x)).subs(x,0)",
      "expect": "0"
    },
    {
      "expr": "diff(x*exp(x),x).subs(x,0)",
      "expect": "1"
    }
  ]
};
