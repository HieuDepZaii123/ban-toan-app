import type { Question } from "../types.ts";
import { texInt } from "./stem.ts";
import type { Stem, Vary } from "./types.ts";

const R = String.raw;
type Pair = [string, string];
type Task = {
  id: string;
  title: Pair;
  build: (n: number) => {
    options: [number, number, number, number];
    prompt: Pair;
    hint: Pair;
    steps: [Pair, Pair, Pair];
  };
};

// Generate a matching prompt, hint, answer and solution for each n from 2 to 6.
function practice(tasks: Task[]) {
  const vary: Vary[] = tasks.map(({ id, build }) => ({
    id,
    fixed: false,
    draw(rng) {
      const n = 2 + Math.floor(5 * rng());
      const { options: [a, b, c, d], prompt, hint, steps: [first, second, last] } = build(n);
      const choices: Stem["choices"] = [texInt(a), texInt(b), texInt(c), texInt(d)];
      return {
        params: { n },
        stem: {
          id, prompt: prompt[0], promptEn: prompt[1], choices, choicesEn: [...choices],
          hint: hint[0], hintEn: hint[1],
          steps: [first[0], second[0], last[0]],
          stepsEn: [first[1], second[1], last[1]],
        },
      };
    },
  }));
  const questions: Question[] = vary.map(spec => ({ ...spec.draw(() => 0).stem, answer: 0 }));
  const links = tasks.map(({ id, title }) => ({ id, title }));
  return { questions, vary, links };
}

export const derivativePractice = practice([
  {
    id: "deriv-limit",
    title: ["Đạo hàm từ định nghĩa", "Derivative from first principles"],
    build: n => ({
      options: [2 * n - 3, 2 * n, 2 * n + 3, -3],
      prompt: [R`Với $f(x)=x^2-3x$, thương $\frac{f(${n}+h)-f(${n})}{h}$ tiến tới số nào khi $h\to0$?`,
          R`For $f(x)=x^2-3x$, what is the limit of $\frac{f(${n}+h)-f(${n})}{h}$ as $h\to0$?`],
      hint: [R`Khai triển tử số, rồi rút gọn khi $h\ne0$.`,
          R`Expand the numerator and cancel only for $h\ne0$.`],
      steps: [
        [R`Hiệu hai giá trị là $${n === 2 ? "" : 2 * n - 3}h+h^2$.`,
          R`The difference is $${n === 2 ? "" : 2 * n - 3}h+h^2$.`],
        [R`Chia cho $h\ne0$ được $${2 * n - 3}+h$.`,
          R`Dividing by $h\ne0$ gives $${2 * n - 3}+h$.`],
        [R`Cả hai phía đều cho $${2 * n - 3}$. Đó là hệ số góc tiếp tuyến tại $x=${n}$.`,
          R`Both sides give $${2 * n - 3}$, the tangent slope at $x=${n}$.`],
      ],
    }),
  },
  {
    id: "deriv-decay",
    title: ["Tín hiệu suy giảm", "Signal decay"],
    build: n => ({
      options: [-2 * n, 2 * n, n, -n],
      prompt: [R`Điện áp $U(t)=${n}e^{-2t}$ vôn, với $t\ge0$ tính bằng giây. Đạo hàm phải tại lúc bật mạch bằng bao nhiêu vôn mỗi giây?`,
          R`A circuit has voltage $U(t)=${n}e^{-2t}$ volts for $t\ge0$ seconds. What is the right derivative at switch-on in volts per second?`],
      hint: [R`Đạo hàm số mũ cũng góp một thừa số.`,
          R`Include the derivative of the exponent.`],
      steps: [
        [R`Đặt $u=-2t$ nên $u'=-2$.`,
          R`Set $u=-2t$, so $u'=-2$.`],
        [R`Theo quy tắc hàm hợp, $U'(t)=-${2 * n}e^{-2t}$.`,
          R`The chain rule gives $U'(t)=-${2 * n}e^{-2t}$.`],
        [R`Tại $t=0$, $e^0=1$. Kết quả $-${2 * n}$ V/s cho biết điện áp đang giảm.`,
          R`At $t=0$, $e^0=1$. The rate $-${2 * n}$ V/s means voltage is falling.`],
      ],
    }),
  },
  {
    id: "deriv-leibniz",
    title: ["Đạo hàm cấp cao của tích", "Higher product derivatives"],
    build: n => ({
      options: [n * (n - 1), n * n, n * (n + 1), 0],
      prompt: [R`Cho $f(x)=x^2e^x$. Dùng công thức Leibniz để tính $f^{(${n})}(0)$.`,
          R`For $f(x)=x^2e^x$, use the Leibniz rule to find $f^{(${n})}(0)$.`],
      hint: [R`Tại gốc, đạo hàm cấp nào của $x^2$ khác không?`,
          R`Which derivative of $x^2$ is nonzero at the origin?`],
      steps: [
        [R`Tại $0$, chỉ đạo hàm cấp hai của $x^2$ khác không, giá trị là $2$.`,
          R`At $0$, only the second derivative of $x^2$ is nonzero, with value $2$.`],
        [R`Chọn hai trong $${n}$ lần đạo hàm cho thừa số đa thức. Các lần còn lại giữ nguyên $e^x$.`,
          R`Choose two of the $${n}$ differentiations for the polynomial. The rest leave $e^x$ unchanged.`],
        [R`Vậy $f^{(${n})}(0)=2\binom{${n}}2 e^0=${n * (n - 1)}$.`,
          R`Thus $f^{(${n})}(0)=2\binom{${n}}2 e^0=${n * (n - 1)}$.`],
      ],
    }),
  },
  {
    id: "deriv-robot",
    title: ["Vận tốc của robot", "Robot velocity"],
    build: n => ({
      options: [2 * n, 3 * n * n, 4 * n, 0],
      prompt: [R`Robot chạy dọc một ray, tọa độ $s(t)=${4 * n}t-t^2$ mét. Vận tốc tức thời ở giây thứ $${n}$ là bao nhiêu m/s?`,
          R`A robot moves along a rail with position $s(t)=${4 * n}t-t^2$ metres. What is its instantaneous velocity in m/s at $t=${n}$ seconds?`],
      hint: [R`Phân biệt độ dốc tiếp tuyến với độ dốc cát tuyến.`,
          R`Distinguish the tangent slope from the secant slope.`],
      steps: [
        [R`Vận tốc bằng đạo hàm của tọa độ theo thời gian.`,
          R`Velocity is the derivative of position with respect to time.`],
        [R`Ta có $s'(t)=${4 * n}-2t$, nên $s'(${n})=${2 * n}$ m/s.`,
          R`We have $s'(t)=${4 * n}-2t$, so $s'(${n})=${2 * n}$ m/s.`],
        [R`Giá trị $s(${n})=${3 * n * n}$ mét là tọa độ. Đơn vị của nó không phải m/s.`,
          R`The value $s(${n})=${3 * n * n}$ metres is position. Its units are not m/s.`],
      ],
    }),
  },
  {
    id: "deriv-plan",
    title: ["Lập kế hoạch sản xuất", "Production planning"],
    build: n => ({
      options: [n + 4, n + 7, 0, n + 3],
      prompt: [R`Một xưởng làm tối đa $${n + 4}$ lô mỗi ngày. Lợi nhuận theo triệu đồng là $P(q)=${2 * (n + 7)}q-q^2$. Nên làm bao nhiêu lô nguyên mỗi ngày để lãi lớn nhất?`,
          R`A workshop can make up to $${n + 4}$ batches daily. Profit in millions of đồng is $P(q)=${2 * (n + 7)}q-q^2$. How many whole batches maximize daily profit?`],
      hint: [R`So sánh điểm dừng với giới hạn công suất.`,
          R`Compare the stationary point with the capacity limit.`],
      steps: [
        [R`Xét trước miền liên tục $0\le q\le ${n + 4}$.`,
          R`Start with the continuous interval $0\le q\le ${n + 4}$.`],
        [R`Vì $P'(q)=${2 * (n + 7)}-2q\ge6$, lợi nhuận tăng trên cả đoạn.`,
          R`Since $P'(q)=${2 * (n + 7)}-2q\ge6$, profit rises throughout the interval.`],
        [R`Chọn $${n + 4}$ lô. Điểm dừng $q=${n + 7}$ vượt công suất, còn đầu mút tối ưu đã là số nguyên.`,
          R`Choose $${n + 4}$ batches. The stationary point $q=${n + 7}$ exceeds capacity and the maximizing endpoint is already an integer.`],
      ],
    }),
  },
  {
    id: "deriv-fence",
    title: ["Rào vườn sát tường", "A garden against a wall"],
    build: n => ({
      options: [n, 2 * n, 4 * n, 3 * n],
      prompt: [R`Có $${4 * n}$ mét rào cho ba cạnh vườn hình chữ nhật sát một bức tường dài. Mỗi cạnh vuông góc với tường cần dài bao nhiêu mét để diện tích lớn nhất?`,
          R`You have $${4 * n}$ metres of fencing for three sides of a rectangular garden against a long wall. How long in metres should each side perpendicular to the wall be for maximum area?`],
      hint: [R`Cần hai đoạn rào bằng nhau theo chiều sâu.`,
          R`The two depth segments have equal length.`],
      steps: [
        [R`Gọi chiều sâu là $x$, với $0<x<${2 * n}$. Chiều ngang còn $${4 * n}-2x$.`,
          R`Let the depth be $x$, with $0<x<${2 * n}$. The width is $${4 * n}-2x$.`],
        [R`Diện tích $A=x(${4 * n}-2x)$ có đạo hàm $A'=${4 * n}-4x$.`,
          R`The area $A=x(${4 * n}-2x)$ has derivative $A'=${4 * n}-4x$.`],
        [R`Đạo hàm đổi từ dương sang âm ở $x=${n}$. Chọn chiều sâu $${n}$ mét, chiều ngang $${2 * n}$ mét.`,
          R`The derivative changes from positive to negative at $x=${n}$. Use a depth of $${n}$ metres and a width of $${2 * n}$ metres.`],
      ],
    }),
  },
]);

export const integralPractice = practice([
  {
    id: "int-cross",
    title: ["Diện tích khi đổi dấu", "Area across a crossing"],
    build: n => ({
      options: [n, 0, 2 * n, -n],
      prompt: [R`Miền giữa $y=${n}x$ và trục hoành từ $x=-1$ đến $x=1$ có diện tích bao nhiêu đơn vị vuông?`,
          R`What is the area in square units between $y=${n}x$ and the horizontal axis from $x=-1$ to $x=1$?`],
      hint: [R`Hai phần nằm ở hai phía trục hoành. Diện tích của chúng có triệt tiêu nhau không?`,
          R`The two parts lie on opposite sides of the axis. Should their areas cancel?`],
      steps: [
        [R`Đường thẳng cắt trục tại $x=0$ nên diện tích là $\int_{-1}^1\lvert ${n}x\rvert\,dx$.`,
          R`The line crosses at $x=0$, so the area is $\int_{-1}^1\lvert ${n}x\rvert\,dx$.`],
        [R`Hai nửa đối xứng qua gốc. Diện tích bằng $2\int_0^1 ${n}x\,dx=${n}$.`,
          R`The two halves are symmetric about the origin. The area is $2\int_0^1 ${n}x\,dx=${n}$.`],
        [R`Tích phân có dấu bằng $0$ nhưng hai tam giác có tổng diện tích $${n}$ đơn vị vuông.`,
          R`The signed integral is $0$ but the triangles together cover $${n}$ square units.`],
      ],
    }),
  },
  {
    id: "int-hopper",
    title: ["Dung tích phễu", "Hopper capacity"],
    build: n => ({
      options: [16 * n, 24 * n, 48 * n, 8 * n],
      prompt: [R`Một phễu cao $2$ dm có diện tích thiết diện ngang $A(h)=${6 * n}h^2$ dm$^2$ ở độ cao $h$ dm tính từ đáy. Phễu đầy chứa bao nhiêu lít?`,
          R`A hopper is $2$ dm tall. Its horizontal cross section at height $h$ dm from the bottom has area $A(h)=${6 * n}h^2$ dm$^2$. How many litres does it hold?`],
      hint: [R`Cộng thể tích các lát ngang, mỗi lát có bề dày rất nhỏ.`,
          R`Sum thin horizontal slices of the hopper.`],
      steps: [
        [R`Dung tích bằng $V=\int_0^2 ${6 * n}h^2\,dh$.`,
          R`The volume is $V=\int_0^2 ${6 * n}h^2\,dh$.`],
        [R`Một nguyên hàm là $${2 * n}h^3$, cho $V=${2 * n}\cdot 2^3=${16 * n}$ dm$^3$.`,
          R`An antiderivative is $${2 * n}h^3$, giving $V=${2 * n}\cdot 2^3=${16 * n}$ dm$^3$.`],
        [R`Vì $1$ dm$^3$ bằng một lít, phễu chứa $${16 * n}$ lít. Dùng diện tích miệng cho mọi lát sẽ tính thừa.`,
          R`One cubic decimetre is one litre, so capacity is $${16 * n}$ litres. Using the top area throughout would overestimate it.`],
      ],
    }),
  },
  {
    id: "int-pipe",
    title: ["Thể tích vật liệu ống", "Pipe material"],
    build: n => ({
      options: [4 * n + 2, 2, 2 * (n + 1) ** 2, 2 * n * n],
      prompt: [R`Ống trụ rỗng dài $2$ cm có bán kính ngoài $${n + 1}$ cm và trong $${n}$ cm. Thể tích vật liệu bằng $k\pi$ cm$^3$. Tìm $k$.`,
          R`A hollow pipe is $2$ cm long with outer radius $${n + 1}$ cm and inner radius $${n}$ cm. The material volume is $k\pi$ cm$^3$. Find $k$.`],
      hint: [R`Trừ diện tích hai đĩa tròn trước khi cộng các lát cắt.`,
          R`Subtract the disk areas before adding slices.`],
      steps: [
        [R`Mỗi thiết diện vuông góc trục có diện tích $\pi(${n + 1}^2-${n}^2)=${2 * n + 1}\pi$.`,
          R`Each perpendicular slice has area $\pi(${n + 1}^2-${n}^2)=${2 * n + 1}\pi$.`],
        [R`Thể tích là $\int_0^2 ${2 * n + 1}\pi\,dx=${4 * n + 2}\pi$ cm$^3$.`,
          R`The volume is $\int_0^2 ${2 * n + 1}\pi\,dx=${4 * n + 2}\pi$ cm$^3$.`],
        [R`Vậy $k=${4 * n + 2}$. Bình phương hiệu hai bán kính sẽ bỏ mất phần lớn vật liệu.`,
          R`Hence $k=${4 * n + 2}$. Squaring the difference of radii would miss most of the material.`],
      ],
    }),
  },
  {
    id: "int-pump",
    title: ["Bơm nước vào bể", "Filling a tank"],
    build: n => ({
      options: [6 * n + 9, 6 * n, 6 * n + 18, 2 * n + 6],
      prompt: [R`Bể đủ lớn, không rò rỉ. Máy bơm cấp $Q(t)=${2 * n}+2t$ lít/phút từ phút $0$ đến phút $3$. Lượng nước tăng bao nhiêu lít?`,
          R`A large tank has no leaks. A pump supplies $Q(t)=${2 * n}+2t$ litres per minute from minute $0$ to minute $3$. How many litres are added?`],
      hint: [R`Xét phần diện tích dưới đồ thị lưu lượng theo thời gian.`,
          R`Consider the area under the flow-rate graph.`],
      steps: [
        [R`Lượng nước thêm là $\int_0^3(${2 * n}+2t)\,dt$.`,
          R`The amount added is $\int_0^3(${2 * n}+2t)\,dt$.`],
        [R`Thay cận vào $${2 * n}t+t^2$ được $${6 * n}+9=${6 * n + 9}$ lít.`,
          R`Evaluating $${2 * n}t+t^2$ at the bounds gives $${6 * n}+9=${6 * n + 9}$ litres.`],
        [R`Lưu lượng tăng đều nên cũng có thể lấy trung bình hai đầu nhân với ba phút.`,
          R`Since flow rises linearly, the average of the two endpoint rates times three minutes gives the same answer.`],
      ],
    }),
  },
  {
    id: "int-bounds",
    title: ["Hai cận chuyển động", "Moving limits"],
    build: n => ({
      options: [3 * n, n, 4 * n, 2 * n],
      prompt: [R`Với $J(x)=\int_x^{2x}t\,dt$, tính $J'(${n})$.`,
          R`For $J(x)=\int_x^{2x}t\,dt$, find $J'(${n})$.`],
      hint: [R`Nhớ tốc độ thay đổi của từng cận và dấu của cận dưới.`,
          R`Track both endpoint speeds and the sign at the lower limit.`],
      steps: [
        [R`Cận trên đóng góp $(2x)\cdot2=4x$.`,
          R`The upper endpoint contributes $(2x)\cdot2=4x$.`],
        [R`Trừ phần của cận dưới là $x\cdot1$, được $J'(x)=3x$.`,
          R`Subtract the lower contribution $x\cdot1$ to get $J'(x)=3x$.`],
        [R`Thay $x=${n}$ được $${3 * n}$. Kiểm lại bằng cách lấy đạo hàm của $J(x)=3x^2/2$.`,
          R`Substitution at $x=${n}$ gives $${3 * n}$. Check by differentiating $J(x)=3x^2/2$.`],
      ],
    }),
  },
  {
    id: "int-kernel",
    title: ["Tham số trong tích phân", "A parameter in the integrand"],
    build: n => ({
      options: [3 * n * n, 2 * n * n, n * n, 4 * n * n],
      prompt: [R`Cho $I(x)=\int_0^x 2xt\,dt$. Tính $I'(${n})$ khi cả cận trên và biểu thức dưới dấu tích phân đều phụ thuộc $x$.`,
          R`Let $I(x)=\int_0^x 2xt\,dt$. Find $I'(${n})$ when both the upper bound and integrand depend on $x$.`],
      hint: [R`Trong quy tắc Leibniz, còn một tích phân của đạo hàm riêng.`,
          R`The Leibniz rule also includes an integral of the partial derivative.`],
      steps: [
        [R`Hàm dưới dấu tích phân là đa thức nên áp dụng được quy tắc Leibniz. Cận trên cho $2x^2$.`,
          R`The integrand is polynomial, so the Leibniz rule applies. The upper limit contributes $2x^2$.`],
        [R`Đạo hàm riêng theo $x$ là $2t$, đóng góp $\int_0^x2t\,dt=x^2$.`,
          R`The partial derivative in $x$ is $2t$, contributing $\int_0^x2t\,dt=x^2$.`],
        [R`Cộng lại được $I'(x)=3x^2$, suy ra $I'(${n})=${3 * n * n}$.`,
          R`The sum gives $I'(x)=3x^2$, hence $I'(${n})=${3 * n * n}$.`],
      ],
    }),
  },
]);

export const calculusAdvancedPractice = practice([
  {
    id: "ca-heat",
    title: ["Đạo hàm riêng của nhiệt độ", "Temperature along one axis"],
    build: n => ({
      options: [4 * n, n * n + 1, 2 * n, -4 * n],
      prompt: [R`Trên một tấm kim loại, nhiệt độ tính bằng độ C là $T(x,y)=x^2y+y$ với tọa độ tính bằng mét. Tại $(${n},2)$, tốc độ biến thiên theo chiều dương trục hoành bằng bao nhiêu độ C mỗi mét?`,
          R`A plate has temperature $T(x,y)=x^2y+y$ in degrees Celsius, with coordinates in metres. At $(${n},2)$, what is the rate per metre along the positive horizontal axis?`],
      hint: [R`Cố định tung độ của điểm đo.`,
          R`Hold the vertical coordinate fixed.`],
      steps: [
        [R`Trên đường $y=2$, nhiệt độ là $T(x,2)=2x^2+2$.`,
          R`Along $y=2$, temperature is $T(x,2)=2x^2+2$.`],
        [R`Đạo hàm theo $x$ trên đường này là $4x$.`,
          R`The derivative along this line is $4x$.`],
        [R`Tại $x=${n}$, nhiệt độ tăng tức thời $${4 * n}$ độ C mỗi mét theo hướng đã chọn.`,
          R`At $x=${n}$, temperature increases locally by $${4 * n}$ degrees Celsius per metre in that direction.`],
      ],
    }),
  },
  {
    id: "ca-direction",
    title: ["Độ dốc theo đường đi", "Directional slope"],
    build: n => ({
      options: [3 * n + 4, 5 * (3 * n + 4), 3 * n, 4 * n + 3],
      prompt: [R`Mặt phẳng có độ cao $z=${5 * n}x+5y$ cm, với $x,y$ tính bằng mét. Đi theo hướng $(3,4)$ trên bản đồ, độ cao tăng bao nhiêu cm mỗi mét ngang?`,
          R`A plane has height $z=${5 * n}x+5y$ cm with $x,y$ in metres. Moving in direction $(3,4)$ on the map, how many cm of height are gained per horizontal metre?`],
      hint: [R`Chuẩn hóa hướng di chuyển trước khi lấy tích vô hướng.`,
          R`Normalize the travel direction before taking the dot product.`],
      steps: [
        [R`Gradient của độ cao là $(${5 * n},5)$.`,
          R`The height gradient is $(${5 * n},5)$.`],
        [R`Vì $\sqrt{3^2+4^2}=5$, vectơ đơn vị là $(3/5,4/5)$.`,
          R`Since $\sqrt{3^2+4^2}=5$, the unit vector is $(3/5,4/5)$.`],
        [R`Tích vô hướng bằng $${5 * n}\cdot3/5+5\cdot4/5=${3 * n + 4}$ cm trên mỗi mét ngang.`,
          R`The dot product is $${5 * n}\cdot3/5+5\cdot4/5=${3 * n + 4}$ cm per horizontal metre.`],
      ],
    }),
  },
  {
    id: "ca-chain",
    title: ["Biến thiên đồng thời", "Simultaneous changes"],
    build: n => ({
      options: [2 * n + 3, 2 * n, 3, 2 * n + 6],
      prompt: [R`Hai cạnh hình chữ nhật có chiều dài $x(t)=${n}+t$ và $y(t)=3+2t$ mét. Diện tích đang tăng bao nhiêu mét vuông mỗi giây tại $t=0$?`,
          R`A rectangle has side lengths $x(t)=${n}+t$ and $y(t)=3+2t$ metres. How fast is its area growing in square metres per second at $t=0$?`],
      hint: [R`Cả hai cạnh đều đang thay đổi.`,
          R`Both sides are changing.`],
      steps: [
        [R`Với $A=xy$, hai đạo hàm riêng là $A_x=y$ và $A_y=x$.`,
          R`For $A=xy$ the partial derivatives are $A_x=y$ and $A_y=x$.`],
        [R`Quy tắc dây chuyền cho $A'=yx'+xy'$ với $x'=1$, $y'=2$.`,
          R`The chain rule gives $A'=yx'+xy'$ with $x'=1$ and $y'=2$.`],
        [R`Vậy $A'(0)=3+2\cdot ${n}=${2 * n + 3}$ mét vuông mỗi giây.`,
          R`Thus $A'(0)=3+2\cdot ${n}=${2 * n + 3}$ square metres per second.`],
      ],
    }),
  },
  {
    id: "ca-taylor",
    title: ["Đa thức Taylor bậc hai", "Quadratic Taylor polynomial"],
    build: n => ({
      options: [2 * n * n + 2 * n + 1, 2 * n * n + 2 * n, 2 * n * n + 2 * n + 2, 2 * n * n + 1],
      prompt: [R`Dùng đa thức Maclaurin bậc hai của $e^x$ để xấp xỉ $e^{1/${n}}$. Viết kết quả dưới dạng $k/${2 * n * n}$, không rút gọn. Tìm $k$.`,
          R`Use the quadratic Maclaurin polynomial for $e^x$ to approximate $e^{1/${n}}$. Write the approximation as $k/${2 * n * n}$ without reducing. Find $k$.`],
      hint: [R`Giữ cả số hạng có hệ số $1/2!$.`,
          R`Include the term with coefficient $1/2!$.`],
      steps: [
        [R`Tại $x=0$, hàm $e^x$ và mọi đạo hàm của nó đều bằng $1$. Do đó $T_2(x)=1+x+x^2/2$.`,
          R`All derivatives at zero equal one, so $T_2(x)=1+x+x^2/2$.`],
        [R`Thay $x=1/${n}$ được $1+1/${n}+1/${2 * n * n}$.`,
          R`At $x=1/${n}$ this gives $1+1/${n}+1/${2 * n * n}$.`],
        [R`Tử số là $${2 * n * n}+${2 * n}+1=${2 * n * n + 2 * n + 1}$. Đây là giá trị của đa thức sau khi nhân với mẫu, không phải giá trị chính xác của hàm mũ nhân với mẫu.`,
          R`The numerator is $${2 * n * n}+${2 * n}+1=${2 * n * n + 2 * n + 1}$. It belongs to the polynomial approximation, not the exact exponential.`],
      ],
    }),
  },
  {
    id: "ca-sensor",
    title: ["Hiệu chuẩn cảm biến", "Sensor calibration"],
    build: n => ({
      options: [100 + n, 100 + 2 * n, 100 - n, 100],
      prompt: [R`Cảm biến cho tín hiệu $S(u)=100\sqrt{1+u}$ mV. Dùng xấp xỉ tuyến tính tại $u=0$ để ước lượng tín hiệu khi $u=${2 * n}/100$. Kết quả là bao nhiêu mV?`,
          R`A sensor gives $S(u)=100\sqrt{1+u}$ mV. Use linearization at $u=0$ to estimate the signal at $u=${2 * n}/100$ in mV.`],
      hint: [R`Dùng tiếp tuyến tại điểm chuẩn, không làm tròn giá trị căn.`,
          R`Use the tangent at the reference point rather than rounding the square root.`],
      steps: [
        [R`Gần gốc, $1+u>0$ và $S(0)=100$.`,
          R`Near zero, $1+u>0$ and $S(0)=100$.`],
        [R`Từ $S'(u)=50/\sqrt{1+u}$ suy ra $S'(0)=50$.`,
          R`From $S'(u)=50/\sqrt{1+u}$ we get $S'(0)=50$.`],
        [R`Xấp xỉ bậc nhất cho $S(u)\approx100+50u=${100 + n}$ mV. Đồ thị lõm xuống nên tiếp tuyến cho giá trị hơi cao.`,
          R`The linear estimate is $S(u)\approx100+50u=${100 + n}$ mV. The curve is concave down, so the tangent slightly overestimates.`],
      ],
    }),
  },
  {
    id: "ca-cooling",
    title: ["Nhiệt độ khi để nguội", "Cooling over time"],
    build: n => ({
      options: [20 + 2 * n, 20 + 4 * n, 2 * n, 20 + 8 * n],
      prompt: [R`Nhiệt độ phòng là $20$ độ C. Một cốc nước ban đầu ở $${20 + 8 * n}$ độ C, tuân theo $T'=-(\ln 2)(T-20)/10$ với thời gian tính bằng phút. Nhiệt độ sau $20$ phút bằng bao nhiêu độ C?`,
          R`A room is at $20$ degrees Celsius. Water starts at $${20 + 8 * n}$ degrees and obeys $T'=-(\ln 2)(T-20)/10$ with time in minutes. What is the temperature in Celsius after $20$ minutes?`],
      hint: [R`Đại lượng giảm một nửa sau mỗi mười phút là độ chênh so với phòng.`,
          R`It is the difference from room temperature that halves every ten minutes.`],
      steps: [
        [R`Đặt $D=T-20$. Khi đó $D'=-(\ln 2)D/10$ và $D(0)=${8 * n}$.`,
          R`Set $D=T-20$. Then $D'=-(\ln 2)D/10$ and $D(0)=${8 * n}$.`],
        [R`Nghiệm là $D(t)=${8 * n}\cdot 2^{-t/10}$ nên $D(20)=${2 * n}$.`,
          R`The solution is $D(t)=${8 * n}\cdot 2^{-t/10}$, so $D(20)=${2 * n}$.`],
        [R`Cộng lại nhiệt độ phòng được $T(20)=${20 + 2 * n}$ độ C.`,
          R`Add room temperature back to obtain $T(20)=${20 + 2 * n}$ degrees Celsius.`],
      ],
    }),
  },
  {
    id: "ca-repeated",
    title: ["Phương trình có nghiệm kép", "A repeated characteristic root"],
    build: n => ({
      options: [n, -n, n + 1, 0],
      prompt: [R`Giải $y''-2y'+y=0$ với $y(0)=0$ và $y'(0)=${n}$. Nếu $y(1)=ke$ thì $k$ bằng bao nhiêu?`,
          R`Solve $y''-2y'+y=0$ with $y(0)=0$ and $y'(0)=${n}$. If $y(1)=ke$, what is $k$?`],
      hint: [R`Nghiệm kép đòi hỏi thêm một nghiệm độc lập chứa thừa số $x$.`,
          R`A repeated root needs a second independent solution with a factor of $x$.`],
      steps: [
        [R`Phương trình đặc trưng $(r-1)^2=0$ cho $y=(A+Bx)e^x$.`,
          R`The characteristic equation $(r-1)^2=0$ gives $y=(A+Bx)e^x$.`],
        [R`Điều kiện đầu cho $A=0$ và $A+B=${n}$, nên $B=${n}$.`,
          R`The initial values give $A=0$ and $A+B=${n}$, so $B=${n}$.`],
        [R`Suy ra $y(1)=${n}e$ và $k=${n}$.`,
          R`It follows that $y(1)=${n}e$ and $k=${n}$.`],
      ],
    }),
  },
  {
    id: "ca-allocation",
    title: ["Chia thời gian chạy máy", "Machine scheduling"],
    build: n => ({
      options: [n, n + 2, n + 4, 0],
      prompt: [R`Chia $${2 * n + 4}$ giờ máy cho hai công đoạn có thời lượng $x,y\ge0$. Công đoạn đầu chỉ được tối đa $${n}$ giờ. Muốn chỉ số $xy$ lớn nhất, nên dành bao nhiêu giờ cho công đoạn đầu?`,
          R`Split $${2 * n + 4}$ machine hours between two stages of durations $x,y\ge0$. The first stage can use at most $${n}$ hours. How many hours should it receive to maximize $xy$?`],
      hint: [R`Thay $y$ bằng thời gian còn lại, rồi kiểm tra ràng buộc của $x$.`,
          R`Replace $y$ by the remaining time, then check the bound on $x$.`],
      steps: [
        [R`Hàm mục tiêu là $F(x)=x(${2 * n + 4}-x)$ trên $[0,${n}]$.`,
          R`The objective is $F(x)=x(${2 * n + 4}-x)$ on $[0,${n}]$.`],
        [R`Điểm dừng $x=${n + 2}$ nằm ngoài miền. Trong miền, $F'=${2 * n + 4}-2x\ge4$.`,
          R`The stationary point $x=${n + 2}$ is infeasible. On the feasible interval, $F'=${2 * n + 4}-2x\ge4$.`],
        [R`Hàm tăng nên chọn $x=${n}$ giờ, còn $y=${n + 4}$ giờ. Chỉ số lớn nhất là $${n * (n + 4)}$.`,
          R`The function increases, so use $x=${n}$ hours and leave $y=${n + 4}$ hours. The maximum score is $${n * (n + 4)}$.`],
      ],
    }),
  },
]);
