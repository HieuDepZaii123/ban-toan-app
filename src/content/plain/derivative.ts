import type { Pair, PlainConcept } from "./types.ts";

const R = String.raw;
const o = (vi: string, en: string): Pair => ({ vi, en });

export const derivativePlain: PlainConcept[] = [
  {
    id: "toc-do-tuc-thoi",
    name: o("Đạo hàm là tốc độ ngay lúc này", "The derivative is the rate right now"),
    idea: o(
      R`Đạo hàm cho biết một đại lượng đang thay đổi nhanh cỡ nào tại đúng một thời điểm. $f'(a)=3$ nghĩa là nếu nhích $x$ thêm một chút quanh $a$ thì $f$ thay đổi khoảng gấp $3$ lần cái nhích đó.`,
      R`The derivative tells you how fast a quantity is changing at one exact moment. $f'(a)=3$ means that if you nudge $x$ a little around $a$, then $f$ changes by about $3$ times that nudge.`,
    ),
    life: o(
      R`Kim đồng hồ tốc độ trên xe máy chỉ $40$ km/h dù bạn mới chạy được vài giây. Con số đó nói: nếu giữ nguyên nhịp này thì một giờ đi được $40$ km. Quãng đường là hàm $s(t)$, còn số trên đồng hồ chính là đạo hàm $s'(t)$.`,
      R`A scooter's speedometer reads $40$ km/h even though you have only been riding for a few seconds. It means: at this pace you would cover $40$ km in an hour. Distance is the function $s(t)$, and the number on the dial is its derivative $s'(t)$.`,
    ),
    use: [
      o("Xác định đại lượng nào thay đổi theo cái gì: quãng đường theo thời gian, lượng nước theo phút, chi phí theo số sản phẩm.", "Decide what changes with what: distance with time, water with minutes, cost with the number of items."),
      o("Viết hàm của đại lượng đó rồi lấy đạo hàm.", "Write that quantity as a function and take its derivative."),
      o("Thế đúng thời điểm đề hỏi vào đạo hàm, rồi ghi đơn vị: đơn vị của hàm chia cho đơn vị của biến.", "Put the moment the question asks about into the derivative, and give the unit: the function's unit per the variable's unit."),
    ],
    worked: {
      ask: o(
        R`Bơm nước vào bể, lượng nước sau $t$ phút là $V(t)=t^2+10t$ lít. Lúc $t=5$, nước đang vào bể nhanh bao nhiêu?`,
        R`Water is pumped into a tank, and after $t$ minutes it holds $V(t)=t^2+10t$ litres. At $t=5$, how fast is the water coming in?`,
      ),
      steps: [
        o(R`Tốc độ nước vào là đạo hàm: $V'(t)=2t+10$.`, R`The rate is the derivative: $V'(t)=2t+10$.`),
        o(R`Thế $t=5$: $V'(5)=2\cdot 5+10=20$.`, R`Put in $t=5$: $V'(5)=2\cdot 5+10=20$.`),
      ],
      answer: o("Nước đang vào khoảng 20 lít mỗi phút.", "The water is coming in at about 20 litres per minute."),
    },
    trap: o(
      R`Nhầm giá trị của hàm với tốc độ. Ở ví dụ trên $V(5)=75$ lít là lượng nước đã có trong bể, còn $V'(5)=20$ lít mỗi phút mới là nước đang vào nhanh cỡ nào.`,
      R`Mixing up the value with the rate. Above, $V(5)=75$ litres is how much water is already in the tank, while $V'(5)=20$ litres per minute is how fast it is coming in.`,
    ),
    check: {
      ask: o(
        R`Nhiệt độ một căn phòng sau $t$ giờ là $T(t)$ độ C, và $T'(2)=-3$. Câu nào đúng?`,
        R`A room is at $T(t)$ degrees C after $t$ hours, and $T'(2)=-3$. Which statement is true?`,
      ),
      options: [
        o("Lúc 2 giờ, nhiệt độ đang giảm khoảng 3 độ mỗi giờ", "At 2 hours the temperature is falling by about 3 degrees per hour"),
        o("Lúc 2 giờ, phòng có nhiệt độ âm 3 độ C", "At 2 hours the room is at minus 3 degrees C"),
        o("Sau 2 giờ, nhiệt độ đã giảm tổng cộng 3 độ", "Over the 2 hours the temperature has dropped 3 degrees in total"),
      ],
      answer: 0,
      why: o(
        R`Đạo hàm là tốc độ tại một thời điểm, dấu âm nghĩa là đang giảm. Nó không phải nhiệt độ lúc đó, cũng không phải tổng lượng đã thay đổi.`,
        R`A derivative is a rate at one moment, and the minus sign means falling. It is neither the temperature at that moment nor the total change so far.`,
      ),
    },
    checks: [
      { expr: "diff(t**2 + 10*t, t).subs(t, 5)", expect: "20" },
      { expr: "(t**2 + 10*t).subs(t, 5)", expect: "75" },
    ],
  },
  {
    id: "uoc-luong-nhanh",
    name: o("Đạo hàm giúp ước lượng nhanh", "The derivative gives quick estimates"),
    idea: o(
      R`Nhìn thật gần một điểm, đồ thị gần như một đường thẳng có độ dốc $f'(a)$. Vì vậy khi nhích $x$ thêm một lượng nhỏ $h$, giá trị của hàm thay đổi khoảng $f'(a)\cdot h$.`,
      R`Zoom in close to a point and the graph looks almost like a straight line with slope $f'(a)$. So when $x$ moves by a small amount $h$, the function changes by about $f'(a)\cdot h$.`,
    ),
    life: o(
      R`Một xưởng may tính chi phí làm $x$ chiếc áo là $C(x)$ nghìn đồng. Nếu $C'(100)=45$ thì may thêm chiếc áo thứ $101$ tốn thêm khoảng $45$ nghìn đồng. Người ta gọi đó là chi phí biên và dùng nó để quyết định có nên nhận thêm đơn hàng hay không.`,
      R`A clothing workshop spends $C(x)$ thousand dong to make $x$ shirts. If $C'(100)=45$, the $101$st shirt costs about $45$ thousand dong more. This is called the marginal cost, and it decides whether an extra order is worth taking.`,
    ),
    use: [
      o(R`Chọn một điểm $a$ gần chỗ cần tính, ở đó giá trị của hàm tính nhẩm được.`, R`Pick a point $a$ close to what you need, where the function is easy to work out.`),
      o(R`Tính đạo hàm tại điểm đó, $f'(a)$.`, R`Work out the derivative there, $f'(a)$.`),
      o(R`Dùng $f(a+h)\approx f(a)+f'(a)\,h$, chỉ với $h$ nhỏ.`, R`Use $f(a+h)\approx f(a)+f'(a)\,h$, only for small $h$.`),
    ],
    worked: {
      ask: o(R`Ước lượng $\sqrt{4{,}1}$ mà không dùng máy tính.`, R`Estimate $\sqrt{4.1}$ without a calculator.`),
      steps: [
        o(R`Lấy $f(x)=\sqrt{x}$, điểm dễ tính là $a=4$, bước nhích $h=0{,}1$.`, R`Take $f(x)=\sqrt{x}$, the easy point $a=4$, and the nudge $h=0.1$.`),
        o(R`$f'(x)=\dfrac{1}{2\sqrt{x}}$ nên $f'(4)=\dfrac{1}{4}$.`, R`$f'(x)=\dfrac{1}{2\sqrt{x}}$, so $f'(4)=\dfrac{1}{4}$.`),
        o(R`$\sqrt{4{,}1}\approx 2+\dfrac{1}{4}\cdot 0{,}1=2{,}025$.`, R`$\sqrt{4.1}\approx 2+\dfrac{1}{4}\cdot 0.1=2.025$.`),
      ],
      answer: o(
        R`Khoảng $2{,}025$. Máy tính cho $2{,}0248\ldots$, lệch chưa tới $0{,}001$.`,
        R`About $2.025$. A calculator gives $2.0248\ldots$, less than $0.001$ away.`,
      ),
    },
    trap: o(
      R`Dùng công thức khi bước nhích không còn nhỏ. Lấy $a=4$ để ước lượng $\sqrt{9}$ cho $2+\frac{1}{4}\cdot 5=3{,}25$, lệch xa so với đáp số đúng là $3$.`,
      R`Using the formula when the nudge is no longer small. Estimating $\sqrt{9}$ from $a=4$ gives $2+\frac{1}{4}\cdot 5=3.25$, far from the true value $3$.`,
    ),
    check: {
      ask: o(
        R`Chi phí biên $C'(50)=30$ nghìn đồng mỗi sản phẩm. Làm thêm từ $50$ lên $52$ sản phẩm thì tốn thêm khoảng bao nhiêu?`,
        R`The marginal cost is $C'(50)=30$ thousand dong per item. Going from $50$ to $52$ items costs about how much more?`,
      ),
      options: [o("60 nghìn đồng", "60 thousand dong"), o("30 nghìn đồng", "30 thousand dong"), o("1500 nghìn đồng", "1500 thousand dong")],
      answer: 0,
      why: o(
        R`Bước nhích là $h=2$ nên chi phí tăng khoảng $30\cdot 2=60$ nghìn. Con số $30$ chỉ là cho một sản phẩm, còn $1500=30\cdot 50$ là nhân nhầm với số đã làm.`,
        R`The nudge is $h=2$, so the cost rises by about $30\cdot 2=60$ thousand. The $30$ is for one item only, and $1500=30\cdot 50$ multiplies by the items already made.`,
      ),
    },
    checks: [
      { expr: "2 + Rational(1, 4)*Rational(1, 10)", expect: "Rational(81, 40)" },
      { expr: "floor(10000*sqrt(Rational(41, 10)))", expect: "20248" },
      { expr: "Rational(81, 40) - sqrt(Rational(41, 10)) < Rational(1, 1000)", expect: "True" },
      { expr: "diff(sqrt(x), x).subs(x, 4)", expect: "Rational(1, 4)" },
      { expr: "2 + Rational(1, 4)*5", expect: "Rational(13, 4)" },
      { expr: "30*2", expect: "60" },
    ],
  },
];
