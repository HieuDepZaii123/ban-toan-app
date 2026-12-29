import type { TopicDang } from "./types.ts";

const R = String.raw;

export const vectorDang: TopicDang = {
  id: "vector",
  title: "Vectơ",
  dang: [
    {
      name: "Tổng, hiệu và tích với một số",
      nhanDang: "Cho hai vectơ trong mặt phẳng bằng tọa độ, hỏi tổng, hiệu hoặc một bội số.",
      phuongPhap: R`Với $\vec u=(x_1;y_1)$ và $\vec v=(x_2;y_2)$, tổng là $(x_1+x_2;y_1+y_2)$ và hiệu $\vec u-\vec v$ là $(x_1-x_2;y_1-y_2)$. Tích $k\vec u$ là $(kx_1;ky_1)$. Ba quy tắc này là định nghĩa theo tọa độ, nên mỗi tọa độ được tính riêng. Cộng độ dài hai vectơ chỉ bằng độ dài tổng khi hai vectơ cùng hướng.`,
      viDu: {
        prompt: R`Cho $\vec u=(2;1)$ và $\vec v=(1;-3)$. Tính $\vec u+\vec v$, $\vec u-\vec v$ và $3\vec u$.`,
        steps: [
          { claim: R`Tổng bằng $(3;-2)$ và hiệu bằng $(1;4)$.`, why: "Cộng hoặc trừ từng tọa độ. Hoành của tổng là $2+1$, tung của tổng là $1+(-3)$." },
          { claim: R`Tích $3\vec u$ bằng $(6;3)$.`, why: "Nhân cả hai tọa độ với cùng một số $3$. Thứ tự hoành, tung được giữ nguyên." },
        ],
        ket: R`Kết quả là $(3;-2)$, $(1;4)$ và $(6;3)$.`,
        checks: [
          { expr: "2+1", expect: "3" },
          { expr: "1+(-3)", expect: "-2" },
          { expr: "3*2", expect: "6" },
        ],
      },
      loi: "Cộng hai độ dài để được độ dài của tổng khi hai vectơ không cùng hướng.",
      luyen: {
        kind: "luyen",
        prompt: R`Tính $2(1;4)-(3;-1)$.`,
        think: "Nhân vectơ với $2$ trước, rồi trừ từng tọa độ của vectơ thứ hai.",
        answer: R`Đáp số là $(-1;9)$.`,
        steps: [
          { claim: R`Ta có $2(1;4)=(2;8)$.`, why: "Tích với số nhân cả hai tọa độ. Bước này đi trước phép trừ." },
          { claim: R`Hiệu bằng $(2-3;8-(-1))=(-1;9)$.`, why: "Trừ tung phải thành cộng vì trừ một số âm. Cả hai tọa độ đều đã được tính." },
        ],
        checks: [
          { expr: "2*1-3", expect: "-1" },
          { expr: "2*4-(-1)", expect: "9" },
        ],
      },
    },
    {
      name: "Phân tích một vectơ theo hai vectơ không cùng phương",
      nhanDang: "Viết một vectơ thành tổng hai bội của hai vectơ đã cho trong mặt phẳng.",
      phuongPhap: R`Nếu $\vec a$ và $\vec b$ không cùng phương thì có đúng một cặp số $x,y$ sao cho $\vec w=x\vec a+y\vec b$. Không cùng phương tương đương định thức tọa độ khác $0$, và đó là điều kiện cần và đủ để hệ hai phương trình có nghiệm duy nhất. Giải hệ theo từng tọa độ, rồi thay lại vào cả hai tọa độ.`,
      viDu: {
        prompt: R`Phân tích $\vec w=(3;1)$ theo $\vec a=(1;1)$ và $\vec b=(1;-1)$.`,
        steps: [
          { claim: R`Định thức $1\cdot(-1)-1\cdot 1=-2$ khác $0$.`, why: "Hai vectơ không cùng phương, nên phép phân tích tồn tại và duy nhất trong mặt phẳng." },
          { claim: R`Hệ $x+y=3$ và $x-y=1$ cho $x=2$, $y=1$.`, why: "Cộng hai phương trình được $2x=4$. Thay lại được $y=1$. Cặp này là nghiệm duy nhất." },
          { claim: R`Thử lại: $2(1;1)+1(1;-1)=(3;1)$.`, why: "Cả hoành và tung đều khớp vectơ cần phân tích. Nghiệm không bị loại." },
        ],
        ket: R`Ta có $(3;1)=2(1;1)+1(1;-1)$.`,
        checks: [
          { expr: "1*(-1)-1*1", expect: "-2" },
          { expr: "2*1+1*1", expect: "3" },
          { expr: "2*1+1*(-1)", expect: "1" },
        ],
      },
      loi: "Giải một tọa độ rồi không thử lại tọa độ còn lại.",
      luyen: {
        kind: "luyen",
        prompt: R`Tìm $x,y$ để $(4;0)=x(1;1)+y(1;-1)$.`,
        think: "Viết hệ $x+y=4$ và $x-y=0$. Hai vectơ cơ sở vẫn không cùng phương.",
        answer: R`Đáp số là $x=2$ và $y=2$.`,
        steps: [
          { claim: R`Hệ là $x+y=4$ và $x-y=0$.`, why: "Hoành là tổng hai hệ số, tung là hiệu hai hệ số vì tọa độ thứ hai của hai vectơ trái dấu." },
          { claim: R`Cộng từng vế được $2x=4$, nên $x=2$ và $y=2$.`, why: "Từ phương trình thứ hai, hai ẩn bằng nhau. Thay vào hoành được đúng $4$, vào tung được $0$." },
        ],
        checks: [
          { expr: "2+2", expect: "4" },
          { expr: "2-2", expect: "0" },
        ],
      },
    },
    {
      name: "Trung điểm và trọng tâm",
      nhanDang: "Cho hai hoặc ba điểm trong mặt phẳng, hỏi trung điểm của đoạn hoặc trọng tâm của tam giác.",
      phuongPhap: R`Trung điểm của $A(x_A;y_A)$ và $B(x_B;y_B)$ là $\left(\frac{x_A+x_B}{2};\frac{y_A+y_B}{2}\right)$. Trọng tâm của tam giác $ABC$ là trung bình cộng ba đỉnh, tức mỗi tọa độ chia cho $3$. Công thức trọng tâm cần đủ ba đỉnh. Trung điểm chỉ dùng hai đầu mút.`,
      viDu: {
        prompt: R`Tìm trung điểm của $A(1;3)$ và $B(5;7)$.`,
        steps: [
          { claim: R`Hoành trung điểm bằng $\frac{1+5}{2}=3$.`, why: "Trung điểm lấy trung bình cộng từng tọa độ. Phép này dùng đúng hai đầu mút." },
          { claim: R`Tung trung điểm bằng $\frac{3+7}{2}=5$.`, why: "Cùng quy tắc trên tung độ. Kết quả là một điểm, không phải một vectơ tự do thiếu gốc." },
        ],
        ket: R`Trung điểm là $M(3;5)$.`,
        checks: [
          { expr: "(1+5)/2", expect: "3" },
          { expr: "(3+7)/2", expect: "5" },
        ],
      },
      loi: "Chia tổng ba đỉnh cho $2$ khi đề hỏi trọng tâm.",
      luyen: {
        kind: "luyen",
        prompt: R`Tìm trọng tâm của tam giác có đỉnh $A(0;0)$, $B(6;0)$ và $C(0;6)$.`,
        think: "Cộng ba hoành rồi chia $3$. Làm độc lập với ba tung độ.",
        answer: R`Trọng tâm là $G(2;2)$.`,
        steps: [
          { claim: R`Hoành trọng tâm bằng $\frac{0+6+0}{3}=2$.`, why: "Công thức trọng tâm cộng cả ba đỉnh. Thiếu một đỉnh thì không còn là trọng tâm của tam giác." },
          { claim: R`Tung trọng tâm bằng $\frac{0+0+6}{3}=2$.`, why: "Ba tung độ được xử lý riêng. Điểm $G$ nằm trong mặt phẳng của ba đỉnh." },
        ],
        checks: [
          { expr: "(0+6+0)/3", expect: "2" },
          { expr: "(0+0+6)/3", expect: "2" },
        ],
      },
    },
    {
      name: "Tọa độ vectơ và độ dài",
      nhanDang: "Cho hai điểm trong mặt phẳng, hỏi tọa độ vectơ nối chúng hoặc độ dài đoạn thẳng.",
      phuongPhap: R`Vectơ $\overrightarrow{AB}$ có tọa độ bằng hiệu tọa độ đầu trừ gốc, tức $(x_B-x_A;y_B-y_A)$. Độ dài bằng căn bậc hai của tổng bình phương hai tọa độ, và căn này lấy giá trị không âm. Công thức chỉ có hai tọa độ vì vectơ đang xét nằm trong mặt phẳng.`,
      viDu: {
        prompt: R`Cho $A(1;0)$ và $B(3;4)$. Tính tọa độ $\overrightarrow{AB}$ và độ dài $AB$.`,
        steps: [
          { claim: R`Ta có $\overrightarrow{AB}=(2;4)$.`, why: "Trừ tọa độ điểm cuối cho điểm đầu. Đảo thứ tự sẽ ra vectơ ngược hướng." },
          { claim: R`Độ dài bằng $\sqrt{4+16}=\sqrt{20}=2\sqrt{5}$.`, why: "Căn của tổng bình phương lấy giá trị không âm. Thừa số chính phương $4$ được đưa ra ngoài căn." },
        ],
        ket: R`Vectơ bằng $(2;4)$ và đoạn thẳng dài $2\sqrt{5}$.`,
        checks: [
          { expr: "3-1", expect: "2" },
          { expr: "sqrt(4+16)", expect: "2*sqrt(5)" },
        ],
      },
      loi: "Lấy căn của hiệu hai tọa độ thay vì tổng các bình phương.",
      luyen: {
        kind: "luyen",
        prompt: R`Tính độ dài vectơ $\vec u=(6;8)$ trong mặt phẳng.`,
        think: "Bình phương từng tọa độ, cộng lại, rồi lấy căn không âm.",
        answer: R`Độ dài bằng $10$.`,
        steps: [
          { claim: R`Tổng bình phương bằng $36+64=100$.`, why: "Độ dài trong mặt phẳng chỉ cộng hai bình phương, theo đúng hai tọa độ đã cho." },
          { claim: R`Căn không âm của $100$ bằng $10$.`, why: "Nghiệm âm của phương trình $t^2=100$ không phải độ dài. Độ dài luôn lấy giá trị không âm." },
        ],
        checks: [{ expr: "sqrt(36+64)", expect: "10" }],
      },
    },
    {
      name: "Tích vô hướng và góc",
      nhanDang: "Cho hai vectơ khác vectơ không trong mặt phẳng, hỏi tích vô hướng hoặc côsin góc giữa chúng.",
      phuongPhap: R`Tích vô hướng là $x_1x_2+y_1y_2$. Khi cả hai vectơ khác $\vec 0$, $\cos(\vec u,\vec v)=\frac{\vec u\cdot\vec v}{|\vec u||\vec v|}$. Mẫu khác $0$ là điều kiện cần để viết côsin. Côsin tính ra phải thuộc $[-1;1]$. Nếu ra ngoài đoạn đó thì phép tính đã sai.`,
      viDu: {
        prompt: R`Cho $\vec u=(1;2)$ và $\vec v=(3;-1)$. Tính $\cos(\vec u,\vec v)$.`,
        steps: [
          { claim: R`Tích vô hướng bằng $3-2=1$.`, why: "Nhân từng cặp tọa độ rồi cộng. Kết quả này là một số, không phải một vectơ." },
          { claim: R`Hai độ dài là $\sqrt{5}$ và $\sqrt{10}$, đều khác $0$.`, why: "Cả hai vectơ khác vectơ không, nên được viết côsin. Đây là điều kiện cần của công thức." },
          { claim: R`Côsin bằng $\frac{1}{\sqrt{50}}=\frac{\sqrt{2}}{10}$.`, why: "Tích hai căn bằng $\\sqrt{50}$. Hữu tỉ hóa mẫu. Kết quả thuộc $(-1;1)$, nên là một côsin hợp lệ." },
        ],
        ket: R`Kết quả là $\cos(\vec u,\vec v)=\frac{\sqrt{2}}{10}$.`,
        checks: [
          { expr: "1*3+2*(-1)", expect: "1" },
          { expr: "1/sqrt(50)", expect: "sqrt(2)/10" },
        ],
      },
      loi: "Viết côsin khi một trong hai vectơ là vectơ không, vì khi đó mẫu bằng $0$.",
      luyen: {
        kind: "luyen",
        prompt: R`Tính tích vô hướng của $(1;2)$ và $(2;1)$.`,
        think: "Nhân hoành với hoành, tung với tung, rồi cộng hai tích.",
        answer: R`Tích vô hướng bằng $4$.`,
        steps: [
          { claim: R`Hai tích thành phần là $1\cdot 2$ và $2\cdot 1$.`, why: "Định nghĩa tích vô hướng trong mặt phẳng chỉ có hai số hạng này." },
          { claim: R`Tổng bằng $4$.`, why: "Cộng hai tích thành phần. Chưa cần chia cho độ dài vì đề chỉ hỏi tích vô hướng." },
        ],
        checks: [{ expr: "1*2+2*1", expect: "4" }],
      },
    },
    {
      name: "Hai vectơ vuông góc",
      nhanDang: "Bài tìm tham số để hai vectơ trong mặt phẳng vuông góc, hoặc kiểm tra một cặp đã vuông góc.",
      phuongPhap: R`Hai vectơ vuông góc khi và chỉ khi tích vô hướng bằng $0$. Điều kiện này là cần và đủ, kể cả khi một vectơ bằng $\vec 0$. Nếu đề đòi cả hai vectơ khác $\vec 0$ thì phải loại nghiệm làm một vectơ thành vectơ không. Cùng phương là tỉ lệ tọa độ, không phải điều kiện vuông góc.`,
      viDu: {
        prompt: R`Tìm $m$ để $\vec u=(2;3)$ vuông góc với $\vec v=(m;-2)$.`,
        steps: [
          { claim: R`Tích vô hướng bằng $2m-6$.`, why: "Nhân hoành với hoành và tung với tung. Tung của vectơ thứ hai là $-2$." },
          { claim: R`Vuông góc khi và chỉ khi $2m-6=0$, tức $m=3$.`, why: "Đây là điều kiện cần và đủ. Vectơ $(3;-2)$ khác vectơ không, nên không bị loại." },
        ],
        ket: R`Kết quả là $m=3$.`,
        checks: [{ expr: "2*3+3*(-2)", expect: "0" }],
      },
      loi: "Đặt tỉ số hai tọa độ bằng nhau rồi kết luận vuông góc. Đẳng thức tỉ số là điều kiện cùng phương.",
      luyen: {
        kind: "luyen",
        prompt: R`Tìm $m$ để $(m;m)$ vuông góc với $(1;-1)$, và vectơ $(m;m)$ khác vectơ không.`,
        think: "Tính tích vô hướng trước. Nếu tích ấy bằng $0$ với mọi $m$, hãy loại riêng giá trị làm vectơ thành vectơ không.",
        answer: R`Mọi $m$ khác $0$ đều được giữ. Giá trị $m=0$ bị loại vì $(0;0)$ là vectơ không.`,
        steps: [
          { claim: R`Tích vô hướng bằng $m\cdot 1+m\cdot(-1)=0$ với mọi $m$.`, why: "Hai số hạng triệt tiêu nhau. Điều kiện vuông góc đúng trên cả đường thẳng tham số, kể cả khi vectơ bằng vectơ không." },
          { claim: R`Vectơ $(m;m)$ bằng vectơ không khi và chỉ khi $m=0$, nên giá trị này bị loại.`, why: "Đề đòi vectơ khác vectơ không. Với mọi $m$ khác $0$, tích vô hướng vẫn bằng $0$ và vectơ còn lại khác vectơ không, nên những giá trị đó được giữ." },
        ],
        checks: [
          { expr: "3*1+3*(-1)", expect: "0" },
          { expr: "0**2+0**2", expect: "0" },
        ],
      },
    },
    {
      name: "Cùng phương, cùng hướng và bằng nhau",
      nhanDang: "Hỏi hai vectơ có cùng phương, có cùng hướng, hay bằng nhau.",
      phuongPhap: R`Với $\vec v\neq\vec 0$, hai vectơ cùng phương khi và chỉ khi có số thực $k$ sao cho $\vec u=k\vec v$. Theo tọa độ, điều này tương đương $x_1y_2-y_1x_2=0$. Cùng hướng khi số $k$ đó dương. Bằng nhau khi và chỉ khi $k=1$, tức hai vectơ có cùng tọa độ. Cùng phương với $k<0$ là ngược hướng.`,
      viDu: {
        prompt: R`Cho $\vec u=(2;4)$ và $\vec v=(1;2)$. Hai vectơ cùng phương, cùng hướng, hay bằng nhau?`,
        steps: [
          { claim: R`Ta có $(2;4)=2(1;2)$, và định thức $2\cdot 2-4\cdot 1=0$.`, why: "Có số $k=2$ để vectơ này là bội của vectơ kia. Định thức bằng $0$ xác nhận chúng cùng phương." },
          { claim: R`Vì $k=2>0$, hai vectơ cùng hướng, nhưng $k\neq 1$ nên chúng không bằng nhau.`, why: "Cùng hướng đòi hệ số dương. Bằng nhau đòi hệ số đúng bằng $1$, tức cùng độ dài và cùng hướng." },
        ],
        ket: R`Hai vectơ cùng phương và cùng hướng, nhưng không bằng nhau.`,
        checks: [
          { expr: "2*2-4*1", expect: "0" },
          { expr: "2*1", expect: "2" },
        ],
      },
      loi: "Thấy định thức bằng $0$ rồi kết luận hai vectơ bằng nhau, trong khi hệ số có thể khác $1$.",
      luyen: {
        kind: "luyen",
        prompt: R`Xét $\vec u=(-1;-2)$ và $\vec v=(2;4)$. Chúng cùng phương theo hướng nào?`,
        think: "Tìm $k$ sao cho $\\vec u=k\\vec v$. Dấu của $k$ phân biệt cùng hướng và ngược hướng.",
        answer: R`Hai vectơ cùng phương và ngược hướng, vì $k=-\frac{1}{2}<0$. Chúng không bằng nhau.`,
        steps: [
          { claim: R`Ta có $(-1;-2)=-\frac{1}{2}(2;4)$.`, why: R`Nhân $(2;4)$ với $-\frac{1}{2}$ ra đúng $(-1;-2)$. Định thức $-1\cdot 4-(-2)\cdot 2$ bằng $0$, nên chúng cùng phương.` },
          { claim: R`Hệ số âm nên hai vectơ ngược hướng, và hệ số khác $1$ nên chúng không bằng nhau.`, why: "Cùng hướng chỉ khi hệ số dương. Ở đây hướng của $\\vec u$ trái với hướng của $\\vec v$." },
        ],
        checks: [{ expr: "(-1)*4-(-2)*2", expect: "0" }],
      },
    },
    {
      name: "Quy tắc ba điểm và hình bình hành",
      nhanDang: "Cộng vectơ trên một đường gấp khúc, hoặc tìm đỉnh thứ tư của hình bình hành.",
      phuongPhap: R`Quy tắc ba điểm: $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$ với mọi bộ ba điểm. Trong hình bình hành $ABCD$, $\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}$ và các cạnh đối bằng nhau theo vectơ. Hai quy tắc này là đẳng thức vectơ, kiểm lại bằng cách cộng tọa độ.`,
      viDu: {
        prompt: R`Cho $A(0;0)$, $B(2;1)$ và $C(5;4)$. Kiểm tra $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$.`,
        steps: [
          { claim: R`Ta có $\overrightarrow{AB}=(2;1)$ và $\overrightarrow{BC}=(3;3)$.`, why: "Mỗi vectơ là hiệu tọa độ điểm cuối trừ điểm đầu. Điểm giữa $B$ xuất hiện ở cả hai vectơ." },
          { claim: R`Tổng bằng $(5;4)$, trùng $\overrightarrow{AC}$.`, why: "Quy tắc ba điểm. Cộng hoành $2+3$ và tung $1+3$ ra đúng hiệu tọa độ từ $A$ đến $C$." },
        ],
        ket: R`Đẳng thức $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$ đúng với bộ ba điểm này.`,
        checks: [
          { expr: "2+3", expect: "5" },
          { expr: "1+3", expect: "4" },
        ],
      },
      loi: "Cộng $\\overrightarrow{AB}+\\overrightarrow{AC}$ rồi gọi đó là quy tắc ba điểm. Quy tắc ba điểm nối đầu vectơ sau với cuối vectơ trước.",
      luyen: {
        kind: "luyen",
        prompt: R`Hình bình hành $ABCD$ có $A(0;0)$, $B(3;0)$ và $D(1;2)$. Tìm $C$.`,
        think: "Đường chéo $\\overrightarrow{AC}$ bằng tổng $\\overrightarrow{AB}$ và $\\overrightarrow{AD}$. Điểm $C$ là đầu mút của tổng đó khi gốc tại $A$.",
        answer: R`Đỉnh $C$ là $(4;2)$.`,
        steps: [
          { claim: R`Ta có $\overrightarrow{AB}=(3;0)$ và $\overrightarrow{AD}=(1;2)$.`, why: "Hai cạnh kề xuất phát từ $A$. Hình bình hành xác định đỉnh đối diện bằng tổng hai vectơ cạnh này." },
          { claim: R`Vậy $\overrightarrow{AC}=(4;2)$, nên $C(4;2)$.`, why: "Cộng từng tọa độ. Điểm $C$ cách $A$ đúng vectơ tổng, và $ABCD$ là hình bình hành theo quy tắc hình bình hành." },
        ],
        checks: [
          { expr: "3+1", expect: "4" },
          { expr: "0+2", expect: "2" },
        ],
      },
    },
    {
      name: "Chứng minh đẳng thức vectơ",
      nhanDang: "Đề yêu cầu chứng minh một đẳng thức đúng với mọi vectơ, không chỉ với một bộ số.",
      phuongPhap: R`Viết mỗi vectơ theo tọa độ tổng quát rồi so từng tọa độ. Đẳng thức vectơ đúng khi và chỉ khi mọi tọa độ tương ứng bằng nhau. Thử một bộ số chỉ là điều kiện cần. Muốn kết luận cho mọi vectơ thì phải thấy các tọa độ trùng nhau sau khi rút gọn, không phụ thuộc giá trị riêng của tọa độ.`,
      viDu: {
        prompt: R`Chứng minh $(\vec a+\vec b)+(\vec a-\vec b)=2\vec a$ với mọi vectơ trong mặt phẳng.`,
        steps: [
          { claim: R`Đặt $\vec a=(x_1;y_1)$ và $\vec b=(x_2;y_2)$. Vế trái có hoành $x_1+x_2+x_1-x_2$.`, why: "Cộng và trừ theo từng tọa độ. Các số hạng chứa $x_2$ đối nhau." },
          { claim: R`Hoành vế trái bằng $2x_1$, tung bằng $2y_1$, trùng $2\vec a$.`, why: "Rút gọn không còn $x_2$ và $y_2$. Vì hai tọa độ đều khớp và không phụ thuộc bộ số riêng, đẳng thức đúng với mọi vectơ." },
        ],
        ket: R`Đẳng thức đúng với mọi vectơ trong mặt phẳng.`,
        checks: [
          { expr: "(x1+x2)+(x1-x2)-2*x1", expect: "0" },
          { expr: "(y1+y2)+(y1-y2)-2*y1", expect: "0" },
        ],
      },
      loi: "Thay một bộ số thấy đúng rồi kết luận đẳng thức đúng với mọi vectơ.",
      luyen: {
        kind: "luyen",
        prompt: R`Chứng minh $(\vec a+\vec b)-(\vec a-\vec b)=2\vec b$.`,
        think: "Khai triển hiệu theo từng tọa độ. Các số hạng của $\\vec a$ phải triệt tiêu, còn lại hai lần tọa độ của $\\vec b$.",
        answer: R`Đẳng thức đúng với mọi vectơ, vì mỗi tọa độ của vế trái bằng hai lần tọa độ tương ứng của $\vec b$.`,
        steps: [
          { claim: R`Hoành vế trái là $(x_1+x_2)-(x_1-x_2)=2x_2$.`, why: "Trừ một hiệu thành cộng số đối. Số hạng $x_1$ mất, còn lại hai lần hoành của $\\vec b$." },
          { claim: R`Tung cũng bằng $2y_2$, nên vế trái bằng $2\vec b$.`, why: "Cùng phép rút gọn trên tung độ. Hai tọa độ khớp nên đẳng thức vectơ được chứng minh cho mọi bộ tọa độ." },
        ],
        checks: [{ expr: "(x1+x2)-(x1-x2)-2*x2", expect: "0" }],
      },
    },
    {
      name: "Ba điểm thẳng hàng và hai đường song song",
      nhanDang: "Hỏi ba điểm có thẳng hàng không, hoặc hai đoạn có song song không.",
      phuongPhap: R`Ba điểm $A,B,C$ thẳng hàng khi và chỉ khi $\overrightarrow{AB}$ và $\overrightarrow{AC}$ cùng phương, tức định thức tọa độ bằng $0$. Hai đường $AB$ và $CD$ song song khi và chỉ khi $\overrightarrow{AB}$ và $\overrightarrow{CD}$ cùng phương. Vectơ không không xác định một phương của đường thẳng, nên các điểm phải phân biệt khi kết luận thẳng hàng hoặc song song.`,
      viDu: {
        prompt: R`Các điểm $A(0;0)$, $B(2;2)$ và $C(5;5)$ có thẳng hàng không?`,
        steps: [
          { claim: R`Ta có $\overrightarrow{AB}=(2;2)$ và $\overrightarrow{AC}=(5;5)$.`, why: "Cả hai vectơ xuất phát từ $A$. Ba điểm phân biệt vì các hiệu tọa độ không đồng thời bằng không." },
          { claim: R`Định thức $2\cdot 5-2\cdot 5=0$, nên ba điểm thẳng hàng.`, why: "Định thức bằng $0$ là điều kiện cần và đủ để hai vectơ cùng phương. Cùng phương từ một điểm chung nghĩa là ba điểm nằm trên một đường thẳng." },
        ],
        ket: R`Ba điểm thẳng hàng.`,
        checks: [{ expr: "2*5-2*5", expect: "0" }],
      },
      loi: "Thấy hai vectơ có tích vô hướng bằng $0$ rồi kết luận song song. Tích vô hướng bằng $0$ là điều kiện vuông góc.",
      luyen: {
        kind: "luyen",
        prompt: R`Đoạn từ $(0;0)$ đến $(1;2)$ có song song với đoạn từ $(3;1)$ đến $(5;5)$ không?`,
        think: "Lập hai vectơ chỉ phương. Song song khi định thức tọa độ bằng $0$, và cả hai vectơ đều khác vectơ không.",
        answer: R`Hai đoạn song song.`,
        steps: [
          { claim: R`Hai vectơ chỉ phương là $(1;2)$ và $(2;4)$.`, why: "Hiệu tọa độ hai đầu mỗi đoạn. Cả hai khác vectơ không nên mỗi đoạn xác định một phương." },
          { claim: R`Định thức $1\cdot 4-2\cdot 2=0$, nên hai đoạn song song.`, why: "Vectơ thứ hai bằng $2$ lần vectơ thứ nhất. Cùng phương với hệ số khác $0$ là điều kiện cần và đủ của song song." },
        ],
        checks: [{ expr: "1*4-2*2", expect: "0" }],
      },
    },
    {
      name: "Điểm thỏa một đẳng thức vectơ",
      nhanDang: "Cho một đẳng thức có điểm chưa biết, tìm tọa độ điểm đó.",
      phuongPhap: R`Viết mọi vectơ trong đẳng thức theo hiệu tọa độ của điểm cần tìm. Đẳng thức vectơ tương đương một hệ theo từng tọa độ. Giải hệ, rồi thay lại để thử đúng đẳng thức ban đầu. Nếu hệ vô nghiệm thì không có điểm thỏa đề.`,
      viDu: {
        prompt: R`Cho $A(1;3)$ và $B(5;7)$. Tìm $M$ sao cho $\overrightarrow{MA}+\overrightarrow{MB}=\vec 0$.`,
        steps: [
          { claim: R`Đẳng thức tương đương $(1;3)+(5;7)-2M=\vec 0$.`, why: "Mỗi vectơ xuất phát từ $M$ là hiệu tọa độ đầu trừ tọa độ $M$. Cộng hai hiệu được tổng hai điểm trừ hai lần $M$." },
          { claim: R`Suy ra $M$ là trung điểm $\left(\frac{1+5}{2};\frac{3+7}{2}\right)=(3;5)$.`, why: "Chia tổng hai điểm cho $2$. Thay lại, hai vectơ từ trung điểm tới hai đầu là đối nhau, tổng bằng vectơ không." },
        ],
        ket: R`Điểm cần tìm là $M(3;5)$.`,
        checks: [
          { expr: "(1+5)/2", expect: "3" },
          { expr: "(3+7)/2", expect: "5" },
        ],
      },
      loi: "Giải một tọa độ của điểm rồi không thử lại tọa độ kia trong đẳng thức vectơ.",
      luyen: {
        kind: "luyen",
        prompt: R`Cho $A(0;0)$ và $B(3;0)$. Tìm $M$ trên trục hoành sao cho $\overrightarrow{AM}=2\overrightarrow{MB}$.`,
        think: "Đặt $M(x;0)$. Vectơ $\\overrightarrow{AM}=(x;0)$ và $\\overrightarrow{MB}=(3-x;0)$. Cân bằng hoành độ.",
        answer: R`Điểm cần tìm là $M(2;0)$.`,
        steps: [
          { claim: R`Phương trình hoành là $x=2(3-x)$.`, why: "Hai vectơ cùng nằm trên trục hoành, nên đẳng thức vectơ quy về một phương trình bậc nhất theo hoành độ." },
          { claim: R`Suy ra $3x=6$, tức $x=2$, và $M(2;0)$.`, why: "Nghiệm duy nhất. Thử lại: $\\overrightarrow{AM}=(2;0)$ và $2\\overrightarrow{MB}=2(1;0)=(2;0)$." },
        ],
        checks: [
          { expr: "2*(3-2)", expect: "2" },
          { expr: "2-0", expect: "2" },
        ],
      },
    },
    {
      name: "Tích vô hướng theo độ dài và côsin",
      nhanDang: "Biết độ dài hai vectơ và góc giữa chúng, hỏi tích vô hướng, chưa cho tọa độ.",
      phuongPhap: R`Theo định nghĩa, $\vec a\cdot\vec b=|\vec a||\vec b|\cos(\vec a,\vec b)$ khi đã có góc giữa hai vectơ. Với tam giác đều cạnh $a$, góc ở đỉnh bằng $60^\circ$ và $\cos 60^\circ=\frac{1}{2}$, nên $\overrightarrow{AB}\cdot\overrightarrow{AC}=\frac{a^2}{2}$. Công thức này cần góc giữa đúng hai vectơ. Góc ngoài hay góc kề bù làm đổi dấu côsin.`,
      viDu: {
        prompt: R`Tam giác $ABC$ đều, cạnh bằng $4$. Tính $\overrightarrow{AB}\cdot\overrightarrow{AC}$.`,
        steps: [
          { claim: R`Góc giữa hai vectơ là $60^\circ$, và $\cos 60^\circ=\frac{1}{2}$.`, why: "Hai vectơ cùng xuất phát từ $A$ trong tam giác đều. Góc ở $A$ là góc giữa chúng." },
          { claim: R`Tích vô hướng bằng $4\cdot 4\cdot\frac{1}{2}=8$, tức $\frac{4^2}{2}$.`, why: "Định nghĩa theo độ dài và côsin. Với cạnh $a$, kết quả tổng quát là $\\frac{a^2}{2}$." },
        ],
        ket: R`Tích vô hướng bằng $8$.`,
        checks: [
          { expr: "4*4*cos(pi/3)", expect: "8" },
          { expr: "4**2/2", expect: "8" },
        ],
      },
      loi: "Lấy côsin của góc đối diện cạnh đang xét, thay vì góc giữa hai vectơ xuất phát từ cùng một đỉnh.",
      luyen: {
        kind: "luyen",
        prompt: R`Hai vectơ có độ dài $3$ và $4$, góc giữa chúng bằng $90^\circ$. Tích vô hướng bằng bao nhiêu?`,
        think: "Côsin của góc vuông bằng $0$. Tích độ dài với côsin này phải bằng $0$.",
        answer: R`Tích vô hướng bằng $0$.`,
        steps: [
          { claim: R`Theo định nghĩa, tích bằng $3\cdot 4\cdot\cos 90^\circ$.`, why: "Độ dài và góc giữa là đủ dữ kiện của định nghĩa. Chưa cần tọa độ." },
          { claim: R`Vì $\cos 90^\circ=0$, tích vô hướng bằng $0$.`, why: "Hai vectơ vuông góc. Kết quả khớp điều kiện tích vô hướng bằng $0$." },
        ],
        checks: [{ expr: "3*4*cos(pi/2)", expect: "0" }],
      },
    },
    {
      name: "Tích vô hướng bằng cách phân tích trong hình",
      nhanDang: "Trong một hình đã có góc vuông hoặc đường cao, tách một vectơ rồi tính tích vô hướng.",
      phuongPhap: R`Nếu $\overrightarrow{AC}=\overrightarrow{AB'}+\overrightarrow{AH}$ với $\overrightarrow{AH}$ vuông góc $\overrightarrow{AB}$, thì $\overrightarrow{AB}\cdot\overrightarrow{AC}=\overrightarrow{AB}\cdot\overrightarrow{AB'}$. Thành phần vuông góc cho tích bằng $0$. Trong hình chữ nhật, đường chéo tách thành hai cạnh vuông góc nên tích của một cạnh với đường chéo bằng bình phương cạnh đó.`,
      viDu: {
        prompt: R`Hình chữ nhật $ABCD$ có $A(0;0)$, $B(3;0)$ và $D(0;2)$. Tính $\overrightarrow{AB}\cdot\overrightarrow{AC}$.`,
        steps: [
          { claim: R`Ta có $\overrightarrow{AC}=\overrightarrow{AB}+\overrightarrow{AD}$, và $\overrightarrow{AB}\cdot\overrightarrow{AD}=0$.`, why: "Quy tắc hình bình hành cho đường chéo. Hai cạnh kề của hình chữ nhật vuông góc, nên tích của chúng bằng $0$." },
          { claim: R`Vậy $\overrightarrow{AB}\cdot\overrightarrow{AC}=|\overrightarrow{AB}|^2=9$.`, why: "Chỉ còn tích của $\\overrightarrow{AB}$ với chính nó. Hoành $3$ bình phương lên thành $9$, tung của $\\overrightarrow{AB}$ bằng $0$." },
        ],
        ket: R`Tích vô hướng bằng $9$.`,
        checks: [{ expr: "3*3+0*2", expect: "9" }],
      },
      loi: "Cộng cả thành phần vuông góc vào tích vô hướng, dù thành phần đó cho tích bằng $0$.",
      luyen: {
        kind: "luyen",
        prompt: R`Tam giác đều cạnh $6$, đỉnh $A$ tại $(0;0)$ và $B$ tại $(6;0)$. Vectơ $\overrightarrow{AC}$ có hình chiếu vuông góc trên $AB$ dài $3$. Tính $\overrightarrow{AB}\cdot\overrightarrow{AC}$.`,
        think: "Tách $\\overrightarrow{AC}$ thành hình chiếu trên $AB$ và một vectơ vuông góc với $AB$. Chỉ hình chiếu còn lại trong tích vô hướng.",
        answer: R`Tích vô hướng bằng $18$, đúng bằng $\frac{6^2}{2}$.`,
        steps: [
          { claim: R`Hình chiếu của $\overrightarrow{AC}$ trên $AB$ là vectơ độ dài $3$, cùng hướng $AB$.`, why: "Trong tam giác đều, hình chiếu của cạnh lên cạnh kề dài bằng nửa cạnh. Góc $60^\\circ$ cho côsin $\\frac{1}{2}$." },
          { claim: R`Tích vô hướng bằng $6\cdot 3=18$.`, why: "Thành phần vuông góc với $AB$ không đóng góp. Kết quả trùng $\\frac{a^2}{2}$ với $a=6$." },
        ],
        checks: [{ expr: "6*3", expect: "18" }],
      },
    },
    {
      name: "Vectơ qua vectơ cơ sở: tọa độ là các hệ số",
      nhanDang: R`Đề cho vectơ dưới dạng $a\vec i+b\vec j$, hoặc hỏi vì sao cộng vectơ là cộng tọa độ, hoặc cần chuyển từ hình vẽ sang tọa độ.`,
      phuongPhap: R`Trong mặt phẳng $Oxy$, hai vectơ đơn vị $\vec i$ trên trục hoành và $\vec j$ trên trục tung dài $1$ và vuông góc nhau; chúng tạo thành một cơ sở. Vì $\vec i$, $\vec j$ không cùng phương, mỗi vectơ $\vec v$ viết được duy nhất thành $\vec v=a\vec i+b\vec j$, và cặp $(a;b)$ gọi là tọa độ của $\vec v$. Từ đó các phép toán đi theo hệ số: $(a\vec i+b\vec j)+(c\vec i+d\vec j)=(a+c)\vec i+(b+d)\vec j$, và $k(a\vec i+b\vec j)=ka\vec i+kb\vec j$. Độ dài là $\sqrt{a^2+b^2}$ theo định lí Pythagore. Trong không gian thêm $\vec k$ vuông góc với cả hai, và $\vec v=a\vec i+b\vec j+c\vec k$.`,
      viDu: {
        prompt: R`Cho $\vec u=3\vec i-2\vec j$ và $\vec v=-\vec i+4\vec j$. Tìm tọa độ và độ dài của $2\vec u+\vec v$.`,
        steps: [
          { claim: R`Ta có $2\vec u=6\vec i-4\vec j$, nên $2\vec u+\vec v=5\vec i+0\vec j$.`, why: "Nhân rồi cộng theo từng hệ số của cùng một vectơ cơ sở." },
          { claim: R`Vậy tọa độ là $(5;0)$ và độ dài bằng $\sqrt{25+0}=5$.`, why: "Hệ số theo i và j chính là hai tọa độ, độ dài theo định lí Pythagore." },
        ],
        ket: R`Vectơ $2\vec u+\vec v$ có tọa độ $(5;0)$ và độ dài $5$.`,
        checks: [{ expr: "2*Matrix([3,-2])+Matrix([-1,4])", expect: "Matrix([5,0])" }],
      },
      loi: "Cộng hệ số của i với hệ số của j, tức trộn hai hướng khác nhau.",
      ungDung: "Máy tính lưu vị trí, vận tốc và lực bằng các hệ số theo trục; ảnh, trò chơi và bản đồ đều dịch chuyển hình bằng cách cộng hệ số.",
      kyNang: "Chuyển một mũi tên hình học thành vài con số, và hiểu vì sao phép toán trên con số khớp với hình.",
      luyen: {
        kind: "luyen",
        prompt: R`Biểu diễn $\vec w=(7;1)$ theo $\vec a=(1;1)$ và $\vec b=(1;-1)$, hai vectơ không cùng phương.`,
        think: R`Đặt $\vec w=x\vec a+y\vec b$ và đồng nhất từng tọa độ.`,
        answer: R`Biểu diễn là $\vec w=4\vec a+3\vec b$.`,
        steps: [
          { claim: R`Ta có $x+y=7$ và $x-y=1$, nên $x=4$, $y=3$.`, why: "Hai vectơ không cùng phương cũng là một cơ sở, nên hệ có nghiệm duy nhất." },
          { claim: R`Kiểm lại $4(1;1)+3(1;-1)=(7;1)$.`, why: "Cộng theo từng tọa độ cho đúng vectơ ban đầu." },
        ],
        checks: [{ expr: "4*Matrix([1,1])+3*Matrix([1,-1])", expect: "Matrix([7,1])" }],
      },
    },
    {
      name: "Tâm tỉ cự của hai điểm",
      nhanDang: R`Đề có đẳng thức dạng $a\overrightarrow{IA}+b\overrightarrow{IB}=\vec 0$ với $a+b\neq 0$, hoặc hỏi điểm chia đoạn $AB$ theo một tỉ số.`,
      phuongPhap: R`Với hai số $a$, $b$ có $a+b\neq 0$, luôn có đúng một điểm $I$ thỏa $a\overrightarrow{IA}+b\overrightarrow{IB}=\vec 0$, gọi là tâm tỉ cự của $A$, $B$ với hệ số $a$, $b$. Chèn $\overrightarrow{IB}=\overrightarrow{IA}+\overrightarrow{AB}$ được $\overrightarrow{AI}=\frac{b}{a+b}\overrightarrow{AB}$, nên $I$ nằm trên đường thẳng $AB$ và $\frac{IA}{IB}=\frac{|b|}{|a|}$. Khi $a$, $b$ cùng dấu thì $I$ nằm trong đoạn $AB$, lệch về phía điểm có hệ số lớn hơn; khi trái dấu thì $I$ nằm ngoài đoạn. Theo tọa độ, $I=\frac{aA+bB}{a+b}$, tức trung bình có trọng số của hai điểm. Trung điểm là trường hợp $a=b$.`,
      viDu: {
        prompt: R`Cho $A(1;2)$ và $B(7;5)$. Tìm điểm $I$ sao cho $\overrightarrow{IA}+2\overrightarrow{IB}=\vec 0$.`,
        steps: [
          { claim: R`Ta có $I=\frac{1\cdot A+2\cdot B}{1+2}=\left(\frac{1+14}{3};\frac{2+10}{3}\right)=(5;4)$.`, why: "Tổng hệ số bằng $3$ khác không, nên tâm tỉ cự tồn tại và là trung bình có trọng số của hai điểm." },
          { claim: R`Thử lại: $\overrightarrow{IA}=(-4;-2)$ và $\overrightarrow{IB}=(2;1)$, nên $\overrightarrow{IA}+2\overrightarrow{IB}=\vec 0$.`, why: "Thay tọa độ vào đẳng thức ban đầu để chắc không nhầm thứ tự hệ số của hai điểm." },
        ],
        ket: R`Điểm cần tìm là $I(5;4)$, nằm trên đoạn $AB$ và gần $B$ hơn vì $IA=2IB$.`,
        checks: [
          { expr: "(Matrix([1,2])+2*Matrix([7,5]))/3", expect: "Matrix([5,4])" },
          { expr: "(Matrix([1,2])-Matrix([5,4]))+2*(Matrix([7,5])-Matrix([5,4]))", expect: "Matrix([0,0])" },
        ],
      },
      loi: R`Gắn hệ số nhầm điểm: điểm có hệ số lớn hơn kéo $I$ về phía nó, nên $I$ gần $B$ chứ không gần $A$.`,
      ungDung: "Tìm điểm cân bằng của một thanh có hai vật nặng khác nhau ở hai đầu, hoặc đặt kho hàng giữa hai cửa hàng theo lượng hàng mỗi nơi.",
      kyNang: "Nhìn một đẳng thức vectơ như một phép cân có trọng số, và đổi qua lại giữa vectơ, tỉ số độ dài và tọa độ.",
      luyen: {
        kind: "luyen",
        prompt: R`Cho $A(1;1)$ và $B(3;5)$. Tìm $I$ sao cho $2\overrightarrow{IA}-\overrightarrow{IB}=\vec 0$ và cho biết $I$ nằm trong hay ngoài đoạn $AB$.`,
        think: R`Tổng hệ số bằng $1$. Dùng $I=\frac{2A-B}{2-1}$ rồi xét dấu hai hệ số.`,
        answer: R`Điểm cần tìm là $I(-1;-3)$, nằm ngoài đoạn $AB$ về phía $A$.`,
        steps: [
          { claim: R`Ta có $I=2A-B=(2-3;2-5)=(-1;-3)$.`, why: "Tổng hệ số $2+(-1)=1$ khác không, nên chia cho $1$ và lấy trung bình có trọng số." },
          { claim: R`Hai hệ số trái dấu nên $I$ nằm ngoài đoạn $AB$, và $IB=2IA$ nên $I$ ở phía $A$.`, why: R`Thử lại: $\overrightarrow{IA}=(2;4)$, $\overrightarrow{IB}=(4;8)=2\overrightarrow{IA}$, đúng với đẳng thức đề cho.` },
        ],
        checks: [
          { expr: "2*Matrix([1,1])-Matrix([3,5])", expect: "Matrix([-1,-3])" },
          { expr: "2*(Matrix([1,1])-Matrix([-1,-3]))-(Matrix([3,5])-Matrix([-1,-3]))", expect: "Matrix([0,0])" },
        ],
      },
    },
    {
      name: "Tâm tỉ cự của ba điểm và tính chất thu gọn",
      nhanDang: R`Đề có tổng $a\overrightarrow{MA}+b\overrightarrow{MB}+c\overrightarrow{MC}$ với $M$ tùy ý, hoặc hỏi điểm $I$ thỏa $a\overrightarrow{IA}+b\overrightarrow{IB}+c\overrightarrow{IC}=\vec 0$.`,
      phuongPhap: R`Khi $a+b+c\neq 0$, có duy nhất điểm $I$ với $a\overrightarrow{IA}+b\overrightarrow{IB}+c\overrightarrow{IC}=\vec 0$, và $I=\frac{aA+bB+cC}{a+b+c}$. Tính chất quan trọng nhất là thu gọn: chèn điểm $I$ vào từng vectơ, $\overrightarrow{MA}=\overrightarrow{MI}+\overrightarrow{IA}$, rồi cộng lại được $a\overrightarrow{MA}+b\overrightarrow{MB}+c\overrightarrow{MC}=(a+b+c)\overrightarrow{MI}$ với mọi $M$. Ba vectơ biến thiên được thay bằng một vectơ duy nhất, nên mọi bài hỏi độ dài, cực trị hay tập hợp điểm của tổng ấy quy về khoảng cách $MI$. Trọng tâm tam giác là trường hợp $a=b=c=1$. Công cụ Vectơ trong Xưởng hình dựng được điểm thỏa các đẳng thức như vậy để bạn xem trực quan.`,
      viDu: {
        prompt: R`Cho $A(0;0)$, $B(6;0)$, $C(0;6)$. Tìm $I$ sao cho $\overrightarrow{IA}+2\overrightarrow{IB}+3\overrightarrow{IC}=\vec 0$, rồi thu gọn $\overrightarrow{MA}+2\overrightarrow{MB}+3\overrightarrow{MC}$.`,
        steps: [
          { claim: R`Ta có $I=\frac{A+2B+3C}{6}=\left(\frac{12}{6};\frac{18}{6}\right)=(2;3)$.`, why: "Tổng hệ số bằng $6$ khác không, nên chia tổng có trọng số của ba điểm cho $6$." },
          { claim: R`Với mọi $M$, $\overrightarrow{MA}+2\overrightarrow{MB}+3\overrightarrow{MC}=6\overrightarrow{MI}$.`, why: R`Chèn $I$ vào từng vectơ, phần $\overrightarrow{IA}+2\overrightarrow{IB}+3\overrightarrow{IC}$ bằng vectơ không và chỉ còn lại sáu lần $\overrightarrow{MI}$.` },
        ],
        ket: R`Điểm $I(2;3)$ và tổng thu gọn thành $6\overrightarrow{MI}$.`,
        checks: [
          { expr: "(Matrix([0,0])+2*Matrix([6,0])+3*Matrix([0,6]))/6", expect: "Matrix([2,3])" },
          { expr: "(Matrix([0,0])-Matrix([1,1]))+2*(Matrix([6,0])-Matrix([1,1]))+3*(Matrix([0,6])-Matrix([1,1]))-6*(Matrix([2,3])-Matrix([1,1]))", expect: "Matrix([0,0])" },
        ],
      },
      loi: R`Thu gọn thành $\overrightarrow{MI}$ mà quên nhân với tổng hệ số $a+b+c$.`,
      ungDung: "Khối tâm của một hệ vật: vật nặng hơn kéo khối tâm về phía mình, và người ta dùng điều này khi xếp hàng lên xe hay cân bằng cánh quạt.",
      kyNang: R`Thay nhiều đại lượng biến thiên bằng một đại lượng duy nhất, và biết chèn điểm khéo để thu gọn biểu thức.`,
      luyen: {
        kind: "luyen",
        prompt: R`Với $A(0;0)$, $B(6;0)$, $C(0;6)$, tìm $I$ sao cho $\overrightarrow{IA}+\overrightarrow{IB}+2\overrightarrow{IC}=\vec 0$.`,
        think: R`Tổng hệ số bằng $4$. Lấy $\frac{A+B+2C}{4}$.`,
        answer: R`Điểm cần tìm là $I\left(\frac{3}{2};3\right)$.`,
        steps: [
          { claim: R`Ta có $I=\frac{(0;0)+(6;0)+2(0;6)}{4}=\left(\frac{6}{4};\frac{12}{4}\right)$.`, why: "Nhân mỗi điểm với hệ số của nó, cộng lại rồi chia cho tổng hệ số bằng $4$." },
          { claim: R`Rút gọn được $I\left(\frac{3}{2};3\right)$.`, why: "Điểm $C$ có hệ số lớn nhất nên $I$ lệch về phía $C$ so với trọng tâm $(2;2)$." },
        ],
        checks: [{ expr: "(Matrix([0,0])+Matrix([6,0])+2*Matrix([0,6]))/4", expect: "Matrix([Rational(3,2),3])" }],
      },
    },
    {
      name: "Độ dài nhỏ nhất của một tổng vectơ",
      nhanDang: R`Điểm $M$ chạy trên một đường thẳng, đề hỏi giá trị nhỏ nhất của $\left|a\overrightarrow{MA}+b\overrightarrow{MB}+c\overrightarrow{MC}\right|$.`,
      phuongPhap: R`Tìm tâm tỉ cự $I$ rồi thu gọn: $\left|a\overrightarrow{MA}+b\overrightarrow{MB}+c\overrightarrow{MC}\right|=|a+b+c|\cdot MI$. Bài toán thành tìm điểm $M$ trên đường thẳng gần $I$ nhất, đó là hình chiếu vuông góc $H$ của $I$ lên đường thẳng. Giá trị nhỏ nhất bằng $|a+b+c|$ nhân khoảng cách từ $I$ tới đường thẳng.`,
      viDu: {
        prompt: R`Cho $A(0;0)$, $B(6;0)$, $C(0;6)$. Điểm $M$ chạy trên trục hoành. Tìm giá trị nhỏ nhất của $\left|\overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}\right|$.`,
        steps: [
          { claim: R`Trọng tâm là $G(2;2)$ và tổng bằng $3\overrightarrow{MG}$.`, why: R`Ba hệ số đều bằng $1$ nên tâm tỉ cự là trọng tâm, và tổng thu gọn thành ba lần $\overrightarrow{MG}$.` },
          { claim: R`Điểm $M$ gần $G$ nhất trên trục hoành là $H(2;0)$, khi đó $MG=2$.`, why: "Hình chiếu vuông góc cho đoạn ngắn nhất từ một điểm tới một đường thẳng." },
        ],
        ket: R`Giá trị nhỏ nhất bằng $3\cdot 2=6$, đạt khi $M(2;0)$.`,
        checks: [
          { expr: "3*sqrt((2-2)**2+(2-0)**2)", expect: "6" },
          { expr: "sqrt(((0-2)+(6-2)+(0-2))**2+((0-0)+(0-0)+(6-0))**2)", expect: "6" },
        ],
      },
      loi: "Đi tìm cực trị của từng vectơ riêng lẻ thay vì thu gọn tổng về một vectơ trước.",
      ungDung: "Chọn vị trí đặt trạm trên một con đường sao cho lực kéo tổng hợp của các dây cáp nhỏ nhất, hay đặt điểm giao hàng gần khối tâm các khách nhất.",
      kyNang: "Biến bài cực trị khó thành bài khoảng cách từ điểm tới đường thẳng, nhờ một bước thu gọn đúng.",
      luyen: {
        kind: "luyen",
        prompt: R`Cùng $A(0;0)$, $B(6;0)$, $C(0;6)$, điểm $M$ chạy trên trục tung. Tìm giá trị nhỏ nhất của $\left|\overrightarrow{MA}+2\overrightarrow{MB}+3\overrightarrow{MC}\right|$.`,
        think: R`Tâm tỉ cự là $I(2;3)$ và tổng bằng $6MI$. Hạ vuông góc từ $I$ xuống trục tung.`,
        answer: R`Giá trị nhỏ nhất bằng $12$, đạt khi $M(0;3)$.`,
        steps: [
          { claim: R`Tổng bằng $6\overrightarrow{MI}$ với $I(2;3)$.`, why: "Đây là tâm tỉ cự đã tìm ở dạng trước, tổng hệ số bằng $6$." },
          { claim: R`Hình chiếu của $I$ lên trục tung là $(0;3)$, cách $I$ một khoảng $2$, nên giá trị nhỏ nhất là $6\cdot 2=12$.`, why: "Khoảng cách từ $I$ tới trục tung bằng giá trị tuyệt đối hoành độ của $I$." },
        ],
        checks: [
          { expr: "6*2", expect: "12" },
          { expr: "sqrt(((0-0)+2*(6-0)+3*(0-0))**2+((0-3)+2*(0-3)+3*(6-3))**2)", expect: "12" },
        ],
      },
    },
    {
      name: "Tổng bình phương khoảng cách nhỏ nhất",
      nhanDang: R`Đề hỏi giá trị nhỏ nhất của $aMA^2+bMB^2+cMC^2$ với $a+b+c>0$, khi $M$ chạy trong mặt phẳng hoặc trên một đường.`,
      phuongPhap: R`Chèn tâm tỉ cự $I$: $MA^2=\left(\overrightarrow{MI}+\overrightarrow{IA}\right)^2=MI^2+2\overrightarrow{MI}\cdot\overrightarrow{IA}+IA^2$. Nhân với hệ số rồi cộng, các tích vô hướng triệt tiêu vì $a\overrightarrow{IA}+b\overrightarrow{IB}+c\overrightarrow{IC}=\vec 0$, còn lại $aMA^2+bMB^2+cMC^2=(a+b+c)MI^2+\left(aIA^2+bIB^2+cIC^2\right)$. Phần trong ngoặc là hằng số, nên biểu thức nhỏ nhất khi $MI$ nhỏ nhất: $M=I$ nếu $M$ tự do, hoặc $M$ là hình chiếu của $I$ nếu $M$ trên một đường thẳng.`,
      viDu: {
        prompt: R`Cho $A(0;0)$, $B(6;0)$, $C(0;6)$. Tìm giá trị nhỏ nhất của $MA^2+MB^2+MC^2$.`,
        steps: [
          { claim: R`Ta có $MA^2+MB^2+MC^2=3MG^2+GA^2+GB^2+GC^2$ với $G(2;2)$.`, why: "Các hệ số đều bằng $1$, tâm tỉ cự là trọng tâm, và tích vô hướng triệt tiêu vì tổng ba vectơ từ trọng tâm bằng không." },
          { claim: R`Ta có $GA^2=8$, $GB^2=20$, $GC^2=20$, nên phần hằng số bằng $48$.`, why: "Tính bình phương khoảng cách bằng tọa độ, không cần lấy căn vì đề hỏi bình phương." },
        ],
        ket: R`Giá trị nhỏ nhất bằng $48$, đạt khi $M$ trùng trọng tâm $G(2;2)$.`,
        checks: [
          { expr: "2**2+2**2+4**2+2**2+2**2+4**2", expect: "48" },
          { expr: "expand((x**2+y**2)+((x-6)**2+y**2)+(x**2+(y-6)**2)-3*((x-2)**2+(y-2)**2))", expect: "48" },
        ],
      },
      loi: R`Áp dụng khi $a+b+c<0$: lúc đó $(a+b+c)MI^2$ âm và biểu thức không có giá trị nhỏ nhất mà có giá trị lớn nhất.`,
      ungDung: "Đặt một trạm phát sóng sao cho tổng bình phương khoảng cách tới các khu dân cư nhỏ nhất, cùng ý tưởng với phương pháp bình phương nhỏ nhất trong thống kê.",
      kyNang: "Khai triển bình phương vô hướng có chủ đích để một phần triệt tiêu và phần còn lại tách thành biến cộng hằng số.",
      luyen: {
        kind: "luyen",
        prompt: R`Cho $A(0;0)$ và $B(3;0)$. Tìm giá trị nhỏ nhất của $MA^2+2MB^2$ và điểm đạt được.`,
        think: R`Tâm tỉ cự là $I=\frac{A+2B}{3}=(2;0)$. Phần hằng số là $IA^2+2IB^2$.`,
        answer: R`Giá trị nhỏ nhất bằng $6$, đạt khi $M(2;0)$.`,
        steps: [
          { claim: R`Ta có $MA^2+2MB^2=3MI^2+IA^2+2IB^2$ với $I(2;0)$.`, why: "Tổng hệ số $3$ dương nên biểu thức nhỏ nhất khi $M$ trùng tâm tỉ cự." },
          { claim: R`Phần hằng số bằng $4+2\cdot 1=6$.`, why: "Ta có $IA=2$ và $IB=1$, rồi nhân bình phương với đúng hệ số của từng điểm." },
        ],
        checks: [
          { expr: "expand((x**2+y**2)+2*((x-3)**2+y**2)-3*((x-2)**2+y**2))", expect: "6" },
        ],
      },
    },
    {
      name: "Tập hợp điểm và trường hợp tổng hệ số bằng không",
      nhanDang: R`Đề cho một đẳng thức độ dài giữa hai tổng vectơ theo $M$, hỏi tập hợp điểm $M$; hoặc tổng hệ số bằng $0$ nên không có tâm tỉ cự.`,
      phuongPhap: R`Nếu $a+b+c=0$ thì tổng $a\overrightarrow{MA}+b\overrightarrow{MB}+c\overrightarrow{MC}$ không phụ thuộc $M$: chèn một đỉnh cố định, chẳng hạn $\overrightarrow{MA}=\overrightarrow{MB}+\overrightarrow{BA}$, phần chứa $M$ có hệ số $a+b+c=0$ nên biến mất, còn lại một vectơ hằng $\vec u$. Với bài tập hợp điểm, thu gọn mỗi vế: vế có tổng hệ số khác không thành $|k|\cdot MI$, vế có tổng hệ số bằng không thành $|\vec u|$. Khi đó $MI=\frac{|\vec u|}{|k|}$ và tập hợp là đường tròn tâm $I$. Nếu cả hai vế đều có tâm tỉ cự thì $MI=MJ$ hoặc tỉ lệ, và tập hợp là đường trung trực hoặc một đường tròn.`,
      viDu: {
        prompt: R`Cho $A(0;0)$, $B(6;0)$, $C(0;6)$. Tìm tập hợp điểm $M$ thỏa $\left|\overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}\right|=\left|\overrightarrow{MA}-2\overrightarrow{MB}+\overrightarrow{MC}\right|$.`,
        steps: [
          { claim: R`Vế phải có tổng hệ số $0$ và bằng $\overrightarrow{BA}+\overrightarrow{BC}=(-12;6)$, dài $6\sqrt5$.`, why: R`Chèn $B$ vào $\overrightarrow{MA}$ và $\overrightarrow{MC}$, các phần chứa $M$ triệt tiêu nên vế phải là hằng số.` },
          { claim: R`Vế trái bằng $3MG$ với $G(2;2)$, nên $3MG=6\sqrt5$, tức $MG=2\sqrt5$.`, why: "Ba hệ số đều bằng $1$ nên vế trái thu gọn về trọng tâm, rồi chia hai vế cho $3$." },
        ],
        ket: R`Tập hợp điểm $M$ là đường tròn tâm $G(2;2)$, bán kính $2\sqrt5$.`,
        checks: [
          { expr: "sqrt(12**2+6**2)", expect: "6*sqrt(5)" },
          { expr: "6*sqrt(5)/3", expect: "2*sqrt(5)" },
        ],
      },
      loi: R`Cố tìm tâm tỉ cự khi tổng hệ số bằng $0$, dẫn tới chia cho không.`,
      ungDung: "Vùng phủ sóng hay quỹ đạo giữ khoảng cách cố định tới một khối tâm đều là đường tròn, và nhiều cơ cấu máy dùng đúng tính chất này.",
      kyNang: "Phân loại trước khi làm: nhìn tổng hệ số để biết vế nào là khoảng cách tới một điểm, vế nào là hằng số.",
      luyen: {
        kind: "luyen",
        prompt: R`Cho $A(0;0)$ và $B(4;0)$. Tìm tập hợp điểm $M$ thỏa $\left|\overrightarrow{MA}+\overrightarrow{MB}\right|=\left|\overrightarrow{MA}-\overrightarrow{MB}\right|$.`,
        think: R`Vế trái là $2MI$ với $I$ trung điểm $AB$. Vế phải là $\left|\overrightarrow{BA}\right|$.`,
        answer: R`Tập hợp là đường tròn đường kính $AB$, tâm $(2;0)$, bán kính $2$.`,
        steps: [
          { claim: R`Vế trái bằng $2MI$ với $I(2;0)$, vế phải bằng $AB=4$.`, why: R`Tổng hệ số vế trái bằng $2$, vế phải có tổng hệ số $0$ nên là vectơ hằng $\overrightarrow{BA}$.` },
          { claim: R`Suy ra $MI=2$, tức $M$ thuộc đường tròn tâm $I(2;0)$ bán kính $2$.`, why: "Bán kính bằng nửa $AB$, nên đây là đường tròn đường kính $AB$, đúng với góc $AMB$ vuông." },
        ],
        checks: [
          { expr: "4/2", expect: "2" },
          { expr: "(Matrix([0,0])+Matrix([4,0]))/2", expect: "Matrix([2,0])" },
        ],
      },
    },
    {
      name: "Chứng minh ba điểm thẳng hàng bằng vectơ cơ sở",
      nhanDang: "Bài hình không cho tọa độ, các điểm được dựng theo tỉ số trên cạnh, trung điểm hay trọng tâm, và đề yêu cầu chứng minh ba điểm thẳng hàng.",
      phuongPhap: R`Chọn hai vectơ không cùng phương làm cơ sở, thường là $\vec a=\overrightarrow{AB}$ và $\vec b=\overrightarrow{AC}$. Viết vị trí mọi điểm dựng được theo $\vec a$, $\vec b$ từ giả thiết. Với ba điểm $M$, $N$, $P$ cần chứng minh, tính $\overrightarrow{MN}=x\vec a+y\vec b$ và $\overrightarrow{MP}=x'\vec a+y'\vec b$. Vì cách viết theo cơ sở là duy nhất, hai vectơ cùng phương khi và chỉ khi hai cặp hệ số tỉ lệ, tức có số $k$ với $\overrightarrow{MP}=k\overrightarrow{MN}$. Hai vectơ chung điểm đầu $M$ lại cùng phương, nên ba điểm nằm trên một đường thẳng. Số $k$ còn cho biết tỉ số độ dài và điểm nào nằm giữa.`,
      viDu: {
        prompt: R`Cho tam giác $ABC$, $M$ là trung điểm $AB$, điểm $N$ thỏa $\overrightarrow{AN}=\frac{1}{3}\overrightarrow{AC}$, điểm $P$ thỏa $\overrightarrow{AP}=2\overrightarrow{AB}-\overrightarrow{AC}$. Chứng minh $M$, $N$, $P$ thẳng hàng.`,
        steps: [
          { claim: R`Đặt $\vec a=\overrightarrow{AB}$, $\vec b=\overrightarrow{AC}$. Khi đó $\overrightarrow{MN}=\overrightarrow{AN}-\overrightarrow{AM}=-\frac{1}{2}\vec a+\frac{1}{3}\vec b$.`, why: R`Hiệu hai vectơ cùng gốc $A$ cho vectơ nối hai điểm, và $\overrightarrow{AM}$ bằng nửa $\vec a$ vì $M$ là trung điểm.` },
          { claim: R`Tương tự $\overrightarrow{MP}=2\vec a-\vec b-\frac{1}{2}\vec a=\frac{3}{2}\vec a-\vec b=-3\overrightarrow{MN}$.`, why: R`Nhân $\overrightarrow{MN}$ với $-3$ được đúng hai hệ số $\frac{3}{2}$ và $-1$, nên hai vectơ cùng phương.` },
        ],
        ket: R`Ba điểm $M$, $N$, $P$ thẳng hàng, và $MP=3MN$ với $M$ nằm giữa $N$ và $P$.`,
        checks: [
          { expr: "-3*Matrix([-Rational(1,2),Rational(1,3)])", expect: "Matrix([Rational(3,2),-1])" },
          { expr: "Matrix([2,-1])-Matrix([Rational(1,2),0])", expect: "Matrix([Rational(3,2),-1])" },
        ],
      },
      loi: "Chọn hai vectơ cơ sở cùng phương, khi đó cách viết không duy nhất và so hệ số không còn đúng.",
      ungDung: "Kiểm tra ba cọc mốc, ba trụ đèn hay ba điểm đo có nằm trên một đường thẳng khi chỉ biết chúng được dựng theo tỉ lệ khoảng cách.",
      kyNang: "Đại số hóa một bài hình: chọn cơ sở, biểu diễn mọi điểm qua cơ sở, rồi so hệ số thay cho vẽ hình phụ.",
      luyen: {
        kind: "luyen",
        prompt: R`Cho tam giác $ABC$ có trọng tâm $G$, $I$ là trung điểm $AG$ và $K$ thỏa $\overrightarrow{AK}=\frac{1}{5}\overrightarrow{AC}$. Chứng minh $B$, $I$, $K$ thẳng hàng.`,
        think: R`Dùng $\overrightarrow{AG}=\frac{1}{3}(\vec a+\vec b)$, nên $\overrightarrow{AI}=\frac{1}{6}(\vec a+\vec b)$. Tính $\overrightarrow{BI}$ và $\overrightarrow{BK}$ rồi so hệ số.`,
        answer: R`Ba điểm $B$, $I$, $K$ thẳng hàng vì $\overrightarrow{BI}=\frac{5}{6}\overrightarrow{BK}$.`,
        steps: [
          { claim: R`Ta có $\overrightarrow{BI}=\frac{1}{6}\vec a+\frac{1}{6}\vec b-\vec a=-\frac{5}{6}\vec a+\frac{1}{6}\vec b$.`, why: R`Lấy vectơ từ $A$ tới $I$ trừ vectơ từ $A$ tới $B$, với $\overrightarrow{AI}$ bằng nửa $\overrightarrow{AG}$.` },
          { claim: R`Ta có $\overrightarrow{BK}=-\vec a+\frac{1}{5}\vec b$, và $\frac{5}{6}\overrightarrow{BK}=\overrightarrow{BI}$.`, why: R`Nhân $\overrightarrow{BK}$ với $\frac{5}{6}$ cho đúng hai hệ số của $\overrightarrow{BI}$, nên hai vectơ cùng phương.` },
        ],
        checks: [
          { expr: "Rational(5,6)*Matrix([-1,Rational(1,5)])", expect: "Matrix([-Rational(5,6),Rational(1,6)])" },
          { expr: "Rational(1,6)*Matrix([1,1])-Matrix([1,0])", expect: "Matrix([-Rational(5,6),Rational(1,6)])" },
        ],
      },
    },
    {
      name: "Chứng minh ba điểm thẳng hàng bằng tiên đề Euclid",
      nhanDang: "Bài hình thuần túy có nhiều đường song song, như đường trung bình hay hình bình hành, và đề yêu cầu chứng minh ba điểm thẳng hàng.",
      phuongPhap: R`Tiên đề Euclid về đường song song: qua một điểm nằm ngoài một đường thẳng chỉ có đúng một đường thẳng song song với đường thẳng đó. Để chứng minh $A$, $B$, $C$ thẳng hàng, chọn một điểm chung, chẳng hạn $A$, rồi chứng minh cả $AB$ và $AC$ cùng song song với một đường thẳng $d$ không đi qua $A$. Theo tiên đề, hai đường $AB$ và $AC$ phải trùng nhau, nên ba điểm thẳng hàng. Các nguồn song song hay dùng: đường trung bình của tam giác song song với cạnh thứ ba, cạnh đối của hình bình hành, hai góc so le trong hoặc đồng vị bằng nhau. Cách này cùng ý tưởng với cách vectơ: hai vectơ chung gốc cùng phương với một vectơ thứ ba thì chúng cùng phương với nhau.`,
      viDu: {
        prompt: R`Cho tam giác $ABC$. Dựng $D$ sao cho $ABCD$ là hình bình hành và $E$ sao cho $ACBE$ là hình bình hành. Chứng minh $D$, $A$, $E$ thẳng hàng.`,
        steps: [
          { claim: R`Vì $ABCD$ là hình bình hành nên $AD\parallel BC$, và vì $ACBE$ là hình bình hành nên $AE\parallel BC$.`, why: "Trong hình bình hành, hai cạnh đối song song. Điểm $A$ không thuộc đường $BC$ vì $ABC$ là tam giác." },
          { claim: R`Qua $A$ chỉ có một đường song song với $BC$, nên $AD$ và $AE$ trùng nhau.`, why: "Đây chính là tiên đề Euclid áp dụng cho điểm $A$ và đường thẳng $BC$." },
        ],
        ket: R`Ba điểm $D$, $A$, $E$ thẳng hàng, và $A$ là trung điểm $DE$ vì $AD=BC=AE$.`,
        checks: [
          { expr: "Matrix([0,0])+Matrix([1,3])-Matrix([4,0])", expect: "Matrix([-3,3])" },
          { expr: "(-3)*(-3)-3*3", expect: "0" },
        ],
      },
      loi: R`Chứng minh $AB\parallel d$ và $CD\parallel d$ với bốn điểm khác nhau rồi kết luận thẳng hàng; tiên đề chỉ dùng được khi hai đường cùng đi qua một điểm chung.`,
      ungDung: "Thợ xây căng dây hay dùng tia laser song song với một mép chuẩn để đặt nhiều điểm trên cùng một hàng thẳng, như hàng gạch hay hàng cột.",
      kyNang: "Lập luận chặt từ tiên đề, nhận ra điểm chung cần chọn, và gom nhiều kết quả song song thành một kết luận thẳng hàng.",
      luyen: {
        kind: "luyen",
        prompt: R`Cho tam giác $ABC$, $M$ và $N$ là trung điểm $AB$, $AC$. Lấy $H$ tùy ý trên cạnh $BC$ và $K$ là trung điểm $AH$. Chứng minh $M$, $N$, $K$ thẳng hàng.`,
        think: R`Chọn điểm chung $M$. Tìm hai đường trung bình đi qua $M$ cùng song song với $BC$.`,
        answer: R`Ba điểm $M$, $N$, $K$ thẳng hàng vì $MN$ và $MK$ cùng song song với $BC$.`,
        steps: [
          { claim: R`Đoạn $MN$ là đường trung bình của tam giác $ABC$ nên $MN\parallel BC$.`, why: "Đoạn nối trung điểm hai cạnh song song với cạnh thứ ba của tam giác." },
          { claim: R`Đoạn $MK$ là đường trung bình của tam giác $ABH$ nên $MK\parallel BH$, tức $MK\parallel BC$, và theo tiên đề Euclid $MN$ trùng $MK$.`, why: "Điểm $H$ nằm trên $BC$ nên đường $BH$ là đường $BC$. Qua $M$ chỉ có một đường song song với $BC$." },
        ],
        checks: [
          { expr: "Matrix([3,2])-Matrix([0,2])", expect: "Matrix([3,0])" },
          { expr: "3*0-0*1", expect: "0" },
        ],
      },
    },
    {
      name: "Hình bình hành qua vectơ: đường chéo, diện tích và hình đặc biệt",
      nhanDang: R`Đề cho hình bình hành bằng hai cạnh và góc xen giữa, hoặc bằng tọa độ ba đỉnh, rồi hỏi độ dài đường chéo, diện tích hay hình có đặc biệt không.`,
      phuongPhap: R`Đặt $\vec a=\overrightarrow{AB}$ và $\vec b=\overrightarrow{AD}$. Quy tắc hình bình hành cho $\overrightarrow{AC}=\vec a+\vec b$ và $\overrightarrow{DB}=\vec a-\vec b$. Bình phương vô hướng rồi cộng, trừ được $AC^2+BD^2=2\left(AB^2+AD^2\right)$ và $AC^2-BD^2=4\,\vec a\cdot\vec b$. Từ đó hình bình hành là hình chữ nhật khi $\vec a\cdot\vec b=0$, tương đương hai đường chéo bằng nhau, và là hình thoi khi $|\vec a|=|\vec b|$, tương đương $(\vec a+\vec b)\cdot(\vec a-\vec b)=0$, tức hai đường chéo vuông góc. Diện tích bằng $AB\cdot AD\cdot\sin A$, và với tọa độ $\vec a=(a_1;a_2)$, $\vec b=(b_1;b_2)$ thì diện tích bằng $|a_1b_2-a_2b_1|$.`,
      viDu: {
        prompt: R`Hình bình hành $ABCD$ có $AB=5$, $AD=3$ và $\hat A=60^\circ$. Tính hai đường chéo và diện tích.`,
        steps: [
          { claim: R`Ta có $\vec a\cdot\vec b=5\cdot 3\cdot\cos 60^\circ=\frac{15}{2}$, nên $AC^2=25+9+15=49$ và $BD^2=25+9-15=19$.`, why: R`Khai triển $(\vec a\pm\vec b)^2=a^2\pm 2\,\vec a\cdot\vec b+b^2$ cho cả hai đường chéo cùng lúc.` },
          { claim: R`Vậy $AC=7$, $BD=\sqrt{19}$, và diện tích bằng $5\cdot 3\cdot\sin 60^\circ=\frac{15\sqrt3}{2}$.`, why: R`Thử lại bằng đẳng thức đường chéo: $49+19=68=2(25+9)$, khớp với tổng hai bình phương cạnh nhân hai.` },
        ],
        ket: R`Hai đường chéo dài $7$ và $\sqrt{19}$, diện tích bằng $\frac{15\sqrt3}{2}$.`,
        checks: [
          { expr: "25+9+2*15*cos(pi/3)", expect: "49" },
          { expr: "25+9-2*15*cos(pi/3)", expect: "19" },
          { expr: "15*sin(pi/3)", expect: "15*sqrt(3)/2" },
        ],
      },
      loi: R`Dùng $BD^2=AB^2+AD^2+2\,\vec a\cdot\vec b$ cho đường chéo ngắn; đường chéo đối diện góc nhọn mang dấu trừ.`,
      ungDung: "Hai lực cùng tác dụng vào một vật được cộng theo quy tắc hình bình hành, và độ lớn của lực tổng hợp chính là độ dài đường chéo tính như trên.",
      kyNang: "Thấy một hình học quen thuộc dưới dạng hai vectơ, rồi đọc ra mọi tính chất bằng một vài phép tính vô hướng.",
      luyen: {
        kind: "luyen",
        prompt: R`Cho $A(0;0)$, $B(4;1)$, $D(1;3)$. Tìm đỉnh $C$ của hình bình hành $ABCD$ và tính diện tích.`,
        think: R`Dùng $\overrightarrow{AC}=\overrightarrow{AB}+\overrightarrow{AD}$, rồi công thức $|a_1b_2-a_2b_1|$.`,
        answer: R`Đỉnh $C(5;4)$ và diện tích bằng $11$.`,
        steps: [
          { claim: R`Ta có $C=A+\overrightarrow{AB}+\overrightarrow{AD}=(5;4)$.`, why: "Quy tắc hình bình hành: đường chéo từ $A$ bằng tổng hai cạnh xuất phát từ $A$." },
          { claim: R`Diện tích bằng $|4\cdot 3-1\cdot 1|=11$.`, why: R`Áp dụng công thức diện tích theo tọa độ với $\vec a=(4;1)$ và $\vec b=(1;3)$.` },
        ],
        checks: [
          { expr: "Matrix([4,1])+Matrix([1,3])", expect: "Matrix([5,4])" },
          { expr: "Abs(4*3-1*1)", expect: "11" },
        ],
      },
    },
  ],
  sangTao: [
    {
      kind: "thuc-te",
      sao: 4,
      prompt: R`Số liệu giả định. Ba cửa hàng ở $A(0;0)$, $B(6;0)$, $C(0;6)$ kilômét, mỗi ngày nhận lần lượt $1$, $2$, $3$ tấn hàng. Công ty muốn đặt kho ở điểm $M$ làm nhỏ nhất tổng $MA^2+2MB^2+3MC^2$. Tìm vị trí kho và giá trị nhỏ nhất.`,
      think: "Đây là tổng bình phương khoảng cách có trọng số. Tìm tâm tỉ cự với hệ số $1$, $2$, $3$, rồi dùng công thức tách thành biến cộng hằng số.",
      answer: "Kho đặt tại $(2;3)$ và giá trị nhỏ nhất bằng $102$ tấn nhân kilômét vuông.",
      steps: [
        { claim: R`Tâm tỉ cự là $I=\frac{A+2B+3C}{6}=(2;3)$.`, why: "Tổng hệ số bằng $6$ dương, nên tổng nhỏ nhất đạt đúng tại tâm tỉ cự." },
        { claim: R`Giá trị nhỏ nhất là $IA^2+2IB^2+3IC^2=13+2\cdot 25+3\cdot 13=102$.`, why: "Bình phương khoảng cách tính bằng tọa độ: $IA^2=4+9$, $IB^2=16+9$, $IC^2=4+9$. Diễn giải: đơn vị là tấn nhân kilômét vuông." },
      ],
      checks: [
        { expr: "(2**2+3**2)+2*((2-6)**2+3**2)+3*(2**2+(3-6)**2)", expect: "102" },
        { expr: "expand((x**2+y**2)+2*((x-6)**2+y**2)+3*(x**2+(y-6)**2)-6*((x-2)**2+(y-3)**2))", expect: "102" },
      ],
    },
    {
      kind: "thuc-te",
      sao: 4,
      prompt: R`Số liệu giả định. Vận tốc của thuyền đối với nước là $(3;0)$ kilômét mỗi giờ, vận tốc dòng nước là $(0;4)$ kilômét mỗi giờ. Tính vận tốc của thuyền đối với bờ, tốc độ tương ứng, và quãng đường thẳng sau $2$ giờ.`,
      think: "Cộng hai vận tốc theo từng tọa độ để được vận tốc đối với bờ. Tốc độ là độ dài vectơ đó. Sau hai giờ, nhân cả hai tọa độ với $2$ rồi lấy độ dài.",
      answer: "Vận tốc đối với bờ là $(3;4)$ kilômét mỗi giờ, tốc độ là $5$ kilômét mỗi giờ. Sau $2$ giờ thuyền đi được $10$ kilômét theo đường thẳng.",
      steps: [
        { claim: R`Vận tốc đối với bờ bằng $(3;4)$ kilômét mỗi giờ.`, why: "Cộng vận tốc thuyền đối với nước và vận tốc dòng nước. Cả hai đại lượng đều là vận tốc, đơn vị kilômét mỗi giờ." },
        { claim: R`Tốc độ bằng $\sqrt{9+16}=5$ kilômét mỗi giờ.`, why: "Tốc độ là độ dài của vectơ vận tốc. Hai thành phần vuông góc nên dùng quan hệ cạnh huyền." },
        { claim: R`Sau $2$ giờ, độ dời là $(6;8)$ và dài $10$ kilômét.`, why: "Nhân vận tốc với thời gian $2$ giờ. Diễn giải: đường thẳng nối điểm đầu và điểm cuối dài $10$ kilômét." },
      ],
      checks: [
        { expr: "sqrt(3**2+4**2)", expect: "5" },
        { expr: "sqrt(6**2+8**2)", expect: "10" },
      ],
    },
    {
      kind: "thuc-te",
      sao: 3,
      prompt: R`Số liệu giả định. Một lực phẳng $(3;4)$ niutơn tác dụng khi vật dời $(4;0)$ mét. Tính công của lực. Nếu thay bằng lực $(0;4)$ niutơn trên cùng độ dời đó thì công bằng bao nhiêu?`,
      think: "Công của lực không đổi là tích vô hướng của lực với độ dời. Tính hai trường hợp riêng, rồi so với điều kiện vuông góc.",
      answer: "Công của lực $(3;4)$ là $12$ J trên quãng dời $4$ mét. Lực $(0;4)$ vuông góc với độ dời nên công bằng $0$ J.",
      steps: [
        { claim: R`Công thứ nhất bằng $3\cdot 4+4\cdot 0=12$ J.`, why: "Lực tính bằng niutơn, độ dời tính bằng mét, tích vô hướng là công tính bằng J." },
        { claim: R`Công thứ hai bằng $0\cdot 4+4\cdot 0=0$ J.`, why: "Tích vô hướng bằng $0$ khi và chỉ khi lực vuông góc với độ dời. Diễn giải: lực này không sinh công trên quãng dời $4$ mét." },
      ],
      checks: [
        { expr: "3*4+4*0", expect: "12" },
        { expr: "0*4+4*0", expect: "0" },
      ],
    },
    {
      kind: "thuc-te",
      sao: 3,
      prompt: R`Số liệu giả định. Ba cột ở $A(0;0)$, $B(6;0)$ và $C(0;6)$, đơn vị mét. Tìm trọng tâm tam giác và khoảng cách từ cột $A$ đến trọng tâm.`,
      think: "Trọng tâm là trung bình cộng ba đỉnh. Khoảng cách từ gốc đến $(2;2)$ là độ dài vectơ đó.",
      answer: "Trọng tâm là $(2;2)$ mét. Khoảng cách từ cột $A$ đến trọng tâm là $2\\sqrt{2}$ mét.",
      steps: [
        { claim: R`Trọng tâm có tọa độ $\left(\frac{0+6+0}{3};\frac{0+0+6}{3}\right)=(2;2)$.`, why: "Mỗi tọa độ là trung bình cộng của ba cột. Đơn vị mét được giữ cho cả hoành và tung." },
        { claim: R`Khoảng cách bằng $\sqrt{2^2+2^2}=2\sqrt{2}$ mét.`, why: "Độ dài vectơ từ gốc tới trọng tâm. Diễn giải: điểm cân bằng của ba cột cách cột $A$ đúng $2\\sqrt{2}$ mét." },
      ],
      checks: [
        { expr: "(0+6+0)/3", expect: "2" },
        { expr: "sqrt(2**2+2**2)", expect: "2*sqrt(2)" },
      ],
    },
    {
      kind: "thuc-te",
      sao: 3,
      prompt: R`Số liệu giả định. Một người đi $3$ mét theo vectơ đơn vị $(1;0)$, rồi $4$ mét theo vectơ đơn vị $(0;1)$. Quãng đường gấp khúc và độ dài đoạn thẳng từ điểm đầu đến điểm cuối bằng bao nhiêu mét?`,
      think: "Quãng gấp khúc là tổng hai độ dài. Đoạn thẳng cuối là độ dài của tổng hai vectơ độ dời $(3;0)$ và $(0;4)$.",
      answer: "Quãng đường gấp khúc là $7$ mét. Đoạn thẳng từ điểm đầu đến điểm cuối dài $5$ mét.",
      steps: [
        { claim: R`Quãng gấp khúc bằng $3+4=7$ mét.`, why: "Hai chặng được đi nối tiếp, nên cộng độ dài từng chặng. Đơn vị là mét." },
        { claim: R`Vectơ tổng là $(3;4)$ và dài $\sqrt{9+16}=5$ mét.`, why: "Đoạn thẳng nối đầu và cuối là độ dài tổng hai độ dời vuông góc. Diễn giải: đường thẳng ngắn hơn quãng đã bước." },
      ],
      checks: [
        { expr: "3+4", expect: "7" },
        { expr: "sqrt(9+16)", expect: "5" },
      ],
    },
    {
      kind: "mo",
      sao: 3,
      prompt: R`Với hai vectơ trong mặt phẳng, khi nào độ dài của tổng bằng tổng hai độ dài? Hãy nêu điều kiện và một ví dụ.`,
      think: R`Khai triển $|\vec u+\vec v|^2$ và so với $(|\vec u|+|\vec v|)^2$. Phần còn lại nằm ở tích vô hướng.`,
      answer: R`Đẳng thức xảy ra khi và chỉ khi hai vectơ cùng hướng, kể cả trường hợp một vectơ bằng $\vec 0$. Ví dụ $(1;0)$ và $(2;0)$ cho cả hai vế bằng $3$.`,
      steps: [
        { claim: R`Bình phương hai vế lệch nhau ở số hạng $2|\vec u||\vec v|-2\vec u\cdot\vec v$.`, why: "Khai triển cả hai bình phương. Hiệu này không âm và bằng $0$ khi tích vô hướng đạt giá trị lớn nhất." },
        { claim: R`Tích vô hướng đạt $|\vec u||\vec v|$ khi và chỉ khi hai vectơ cùng hướng.`, why: "Đó là điều kiện cần và đủ. Ví dụ hai vectơ nằm trên cùng một tia làm đẳng thức xảy ra." },
      ],
      checks: [{ expr: "sqrt((1+2)**2+0)", expect: "3" }],
    },
    {
      kind: "phan-bien",
      sao: 3,
      prompt: R`Với vận tốc thuyền đối với nước $(3;0)$ và vận tốc dòng $(0;4)$, bạn A cộng $3+4$ rồi nói tốc độ đối với bờ là $7$. Hãy phản biện.`,
      think: "Cộng độ dài chỉ đúng khi hai vận tốc cùng hướng. Hãy tính độ dài của tổng vectơ.",
      answer: "Tốc độ đối với bờ là $5$ kilômét mỗi giờ. Phép cộng $3+4$ không phải độ dài của tổng hai vectơ vuông góc.",
      steps: [
        { claim: R`Hai vận tốc có tích vô hướng bằng $0$, nên chúng vuông góc.`, why: "Tích $3\\cdot 0+0\\cdot 4$ bằng $0$. Điều kiện vuông góc là cần và đủ, và cả hai vectơ đều khác vectơ không." },
        { claim: R`Độ dài tổng bằng $\sqrt{3^2+4^2}=5$, không bằng $7$.`, why: "Độ dài tổng nhỏ hơn tổng độ dài khi hai vectơ không cùng hướng. Bạn A đã dùng điều kiện cùng hướng dù điều kiện đó sai." },
      ],
      checks: [{ expr: "sqrt(9+16)", expect: "5" }],
    },
    {
      kind: "doc",
      sao: 2,
      prompt: R`Trên mặt phẳng tọa độ, điểm $A$ ở $(1;3)$ và điểm $B$ ở $(5;7)$. Hãy đọc trung điểm của đoạn $AB$.`,
      think: "Đọc hai cặp tọa độ, rồi lấy trung bình cộng từng tọa độ.",
      answer: R`Trung điểm là $(3;5)$.`,
      steps: [
        { claim: R`Hai đầu mút đọc được là $A(1;3)$ và $B(5;7)$.`, why: "Hoành đứng trước, tung đứng sau. Đọc ngược thứ tự sẽ đổi điểm." },
        { claim: R`Trung điểm là $\left(\frac{1+5}{2};\frac{3+7}{2}\right)=(3;5)$.`, why: "Công thức trung điểm của đúng hai điểm đã đọc. Không chia cho $3$ vì đây chưa phải trọng tâm." },
      ],
      checks: [
        { expr: "(1+5)/2", expect: "3" },
        { expr: "(3+7)/2", expect: "5" },
      ],
    },
    {
      kind: "uoc-luong",
      sao: 2,
      prompt: R`Ước lượng độ dài vectơ $(2;3)$ bằng cách chặn $\sqrt{13}$ giữa hai số nguyên liên tiếp.`,
      think: "So sánh $13$ với các bình phương nguyên. Căn là hàm tăng trên các số không âm.",
      answer: R`Vì $9<13<16$ nên $3<\sqrt{13}<4$. Độ dài vectơ $(2;3)$ nằm giữa $3$ và $4$.`,
      steps: [
        { claim: R`Ta có $3^2=9$ và $4^2=16$.`, why: "Hai bình phương nguyên kề nhau bao quanh $13$. Phép so sánh này là chính xác, chưa làm tròn căn." },
        { claim: R`Vì hàm căn tăng trên $[0;+\infty)$, ta có $3<\sqrt{13}<4$.`, why: "Chặn bình phương kéo được sang căn. Độ dài vectơ bằng đúng $\\sqrt{13}$, nên nằm trong khoảng này." },
      ],
      checks: [
        { expr: "3**2", expect: "9" },
        { expr: "4**2", expect: "16" },
        { expr: "2**2+3**2", expect: "13" },
      ],
    },
    {
      kind: "tu-ra-de",
      sao: 4,
      prompt: R`Bài xuất phát: $(2;3)$ vuông góc với $(m;-2)$ khi $m=3$. Hãy đổi giả thiết bằng cách thay vectơ thứ hai bởi $(m;-4)$, dự đoán $m$ có đổi không, rồi giải.`,
      think: "Tích vô hướng mới là $2m-12$. Cho bằng $0$ và kiểm tra vectơ khác vectơ không.",
      answer: R`Dự đoán $m$ đổi. Điều kiện mới cho $m=6$, và vectơ $(6;-4)$ khác vectơ không.`,
      steps: [
        { claim: R`Đổi tung từ $-2$ sang $-4$ làm tích vô hướng thành $2m+3\cdot(-4)=2m-12$.`, why: "Chỉ số hạng chứa tung thứ hai thay đổi. Dự đoán nghiệm của phương trình mới khác $3$." },
        { claim: R`Phương trình $2m-12=0$ cho $m=6$.`, why: "Điều kiện cần và đủ của vuông góc. Vectơ $(6;-4)$ có tung khác $0$ nên được giữ." },
      ],
      checks: [{ expr: "2*6+3*(-4)", expect: "0" }],
    },
  ],
};
