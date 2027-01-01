import type { Pair, PlainConcept } from "./types.ts";

const R = String.raw;
const o = (vi: string, en: string): Pair => ({ vi, en });

export const integralPlain: PlainConcept[] = [
  {
    id: "nguyen-ham",
    name: o("Nguyên hàm: biết tốc độ, tìm lại đại lượng", "Antiderivatives: from the rate back to the amount"),
    idea: o(
      R`Đạo hàm đi từ một đại lượng ra tốc độ thay đổi của nó. Nguyên hàm đi ngược lại: biết tốc độ, tìm lại chính đại lượng. Vì đạo hàm của một hằng số bằng $0$, kết quả luôn kèm thêm $+C$.`,
      R`A derivative goes from a quantity to its rate of change. An antiderivative goes back: from the rate to the quantity itself. Since the derivative of a constant is $0$, the answer always carries a $+C$.`,
    ),
    life: o(
      R`Ứng dụng giao hàng chỉ ghi lại vận tốc của người giao hàng theo từng giây. Muốn biết họ đã đi được bao xa thì phải gom vận tốc ngược lại thành quãng đường. Hằng số $C$ là vị trí lúc bắt đầu, cần thêm một dữ kiện mới biết được.`,
      R`A delivery app only logs the rider's speed second by second. To know how far they have gone, you turn the speed back into distance. The constant $C$ is where they started, and you need one extra fact to pin it down.`,
    ),
    use: [
      o("Nhận ra đề cho tốc độ (vận tốc, lưu lượng, tốc độ tăng dân số) mà lại hỏi lượng.", "Notice that the problem gives a rate (speed, flow, growth rate) but asks for an amount."),
      o(R`Tìm nguyên hàm theo bảng, ví dụ $\int x^n\,dx=\dfrac{x^{n+1}}{n+1}+C$ với $n\neq -1$.`, R`Find the antiderivative from the table, for example $\int x^n\,dx=\dfrac{x^{n+1}}{n+1}+C$ for $n\neq -1$.`),
      o(R`Dùng dữ kiện ban đầu, như vị trí lúc $t=0$, để tìm $C$.`, R`Use the starting fact, such as the position at $t=0$, to find $C$.`),
    ],
    worked: {
      ask: o(
        R`Một xe máy tăng tốc với vận tốc $v(t)=2t+3$ mét mỗi giây, lúc $t=0$ đang ở vạch xuất phát. Sau $4$ giây xe đi được bao xa?`,
        R`A scooter speeds up with velocity $v(t)=2t+3$ metres per second and is at the start line at $t=0$. How far has it gone after $4$ seconds?`,
      ),
      steps: [
        o(R`Quãng đường là nguyên hàm của vận tốc: $s(t)=t^2+3t+C$.`, R`Distance is an antiderivative of velocity: $s(t)=t^2+3t+C$.`),
        o(R`Lúc đầu ở vạch xuất phát nên $s(0)=0$, suy ra $C=0$.`, R`It starts at the line, so $s(0)=0$ and $C=0$.`),
        o(R`$s(4)=16+12=28$.`, R`$s(4)=16+12=28$.`),
      ],
      answer: o("Xe đi được 28 mét.", "The scooter has gone 28 metres."),
    },
    trap: o(
      R`Lấy đạo hàm thay vì nguyên hàm, hoặc quên $+C$. Có cách kiểm rất nhanh: lấy đạo hàm kết quả, phải ra đúng hàm ban đầu. Ví dụ $\int 2t\,dt=t^2+C$, vì $(t^2)'=2t$.`,
      R`Differentiating instead of integrating, or forgetting $+C$. There is a fast check: differentiate your answer and you must get back the original function. For example $\int 2t\,dt=t^2+C$, because $(t^2)'=2t$.`,
    ),
    check: {
      ask: o(R`Họ nguyên hàm của $3x^2$ là gì?`, R`What is the family of antiderivatives of $3x^2$?`),
      options: [o(R`$x^3+C$`, R`$x^3+C$`), o(R`$6x+C$`, R`$6x+C$`), o(R`$3x^3+C$`, R`$3x^3+C$`)],
      answer: 0,
      why: o(
        R`Đạo hàm của $x^3$ là $3x^2$, đúng hàm đề cho. $6x$ là đạo hàm của $3x^2$ chứ không phải nguyên hàm, còn đạo hàm của $3x^3$ là $9x^2$.`,
        R`The derivative of $x^3$ is $3x^2$, exactly the given function. $6x$ is the derivative of $3x^2$, not an antiderivative, and the derivative of $3x^3$ is $9x^2$.`,
      ),
    },
    checks: [
      { expr: "integrate(2*t + 3, (t, 0, 4))", expect: "28" },
      { expr: "diff(x**3, x)", expect: "3*x**2" },
      { expr: "diff(3*x**3, x)", expect: "9*x**2" },
    ],
  },
  {
    id: "tich-phan-cong-don",
    name: o("Tích phân: cộng dồn từng mẩu nhỏ", "The integral adds up tiny pieces"),
    idea: o(
      R`$\int_a^b f(x)\,dx$ là tổng của rất nhiều mẩu nhỏ, mỗi mẩu bằng giá trị của hàm nhân với một khoảng rất ngắn. Trên đồ thị, nó là diện tích có dấu dưới đường cong từ $a$ đến $b$. Tính bằng $F(b)-F(a)$, với $F$ là một nguyên hàm của $f$.`,
      R`$\int_a^b f(x)\,dx$ is the sum of very many tiny pieces, each the function's value times a very short step. On the graph it is the signed area under the curve from $a$ to $b$. You compute it as $F(b)-F(a)$, where $F$ is an antiderivative of $f$.`,
    ),
    life: o(
      R`Vòi nước chảy vào bể với lưu lượng thay đổi theo thời gian. Lượng nước vào bể là: chia thời gian thành từng giây, mỗi giây lấy lưu lượng nhân thời gian, rồi cộng hết lại. Số điện trên hóa đơn cũng vậy: công suất dùng điện thay đổi cả ngày, số kWh là tích phân của công suất theo thời gian.`,
      R`A tap fills a tank at a flow that changes over time. The water added is: cut the time into seconds, multiply the flow by each second, and add everything up. An electricity bill works the same way: the power you draw changes all day, and the kWh total is the integral of power over time.`,
    ),
    use: [
      o("Xác định hàm tốc độ và khoảng cần cộng dồn: cận dưới, cận trên.", "Identify the rate function and the span to add over: the lower and upper limits."),
      o(R`Tìm một nguyên hàm $F$, không cần viết $+C$.`, R`Find one antiderivative $F$; there is no need for $+C$.`),
      o(R`Lấy $F(b)-F(a)$ và ghi đơn vị: đơn vị của hàm nhân với đơn vị của biến.`, R`Take $F(b)-F(a)$ and give the unit: the function's unit times the variable's unit.`),
    ],
    worked: {
      ask: o(
        R`Lưu lượng nước vào bể là $r(t)=6t$ lít mỗi phút. Từ phút thứ $1$ đến phút thứ $3$, bể nhận thêm bao nhiêu nước?`,
        R`Water flows into a tank at $r(t)=6t$ litres per minute. How much water arrives between minute $1$ and minute $3$?`,
      ),
      steps: [
        o(R`Một nguyên hàm của $6t$ là $F(t)=3t^2$.`, R`One antiderivative of $6t$ is $F(t)=3t^2$.`),
        o(R`$\int_1^3 6t\,dt=F(3)-F(1)=27-3=24$.`, R`$\int_1^3 6t\,dt=F(3)-F(1)=27-3=24$.`),
      ],
      answer: o("Bể nhận thêm 24 lít.", "The tank gains 24 litres."),
    },
    trap: o(
      R`Quên rằng tích phân là diện tích có dấu: phần đồ thị nằm dưới trục hoành được tính âm. $\int_0^{2\pi}\sin x\,dx=0$ dù vùng tô giữa đồ thị và trục hoành có diện tích $4$. Muốn diện tích thật thì lấy tích phân của $|f(x)|$.`,
      R`Forgetting that the integral is a signed area: parts of the graph below the x-axis count as negative. $\int_0^{2\pi}\sin x\,dx=0$ even though the region between the graph and the axis has area $4$. For the real area, integrate $|f(x)|$.`,
    ),
    check: {
      ask: o(R`$\int_0^2 3x^2\,dx$ bằng bao nhiêu?`, R`What is $\int_0^2 3x^2\,dx$?`),
      options: [o("8", "8"), o("12", "12"), o("24", "24")],
      answer: 0,
      why: o(
        R`Nguyên hàm là $x^3$, nên kết quả là $2^3-0^3=8$. Số $12$ là thế cận vào chính hàm $3x^2$, còn $24$ là quên chia cho $3$ khi tìm nguyên hàm.`,
        R`The antiderivative is $x^3$, so the answer is $2^3-0^3=8$. The $12$ comes from putting the limit into $3x^2$ itself, and $24$ from forgetting to divide by $3$.`,
      ),
    },
    checks: [
      { expr: "integrate(6*t, (t, 1, 3))", expect: "24" },
      { expr: "integrate(sin(x), (x, 0, 2*pi))", expect: "0" },
      { expr: "2*integrate(sin(x), (x, 0, pi))", expect: "4" },
      { expr: "integrate(3*x**2, (x, 0, 2))", expect: "8" },
      { expr: "(3*x**2).subs(x, 2)", expect: "12" },
      { expr: "(3*x**3).subs(x, 2)", expect: "24" },
    ],
  },
];
