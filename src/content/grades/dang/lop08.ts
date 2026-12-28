import type { GradeDang } from "./types.ts";
import { b } from "./types.ts";

const R = String.raw;

const lop08: GradeDang[] = [
  {
    name: b(
      R`Khai triển và tính nhanh bằng hằng đẳng thức`,
      R`Expanding and calculating fast with identities`,
    ),
    spot: b(
      R`Có bình phương của tổng hoặc hiệu, hiệu hai bình phương, hoặc số gần số tròn.`,
      R`A square of a sum or difference, a difference of squares, or a number near a round number.`,
    ),
    method: [
      b(
        R`Nhận ra dạng $(a\pm b)^2$, $a^2-b^2$, $(a\pm b)^3$.`,
        R`Recognise the form $(a\pm b)^2$, $a^2-b^2$, $(a\pm b)^3$.`,
      ),
      b(
        R`Thay đúng $a$, $b$ vào công thức rồi viết các số hạng, chú ý dấu.`,
        R`Put the right $a$ and $b$ in the formula and write the terms, watching signs.`,
      ),
    ],
    example: {
      prompt: b(
        R`Khai triển $(3x-2y)^2$ và tính nhanh $101\cdot 99$.`,
        R`Expand $(3x-2y)^2$ and calculate $101\cdot 99$ quickly.`,
      ),
      steps: [
        b(
          R`Với $a=3x$, $b=2y$: $(3x-2y)^2=9x^2-12xy+4y^2$.`,
          R`With $a=3x$, $b=2y$: $(3x-2y)^2=9x^2-12xy+4y^2$.`,
        ),
        b(
          R`Viết $101\cdot 99=(100+1)(100-1)=100^2-1=9999$.`,
          R`Write $101\cdot 99=(100+1)(100-1)=100^2-1=9999$.`,
        ),
      ],
      ket: b(
        R`Ta có $9x^2-12xy+4y^2$ và $9999$.`,
        R`We get $9x^2-12xy+4y^2$ and $9999$.`,
      ),
      checks: [
        { expr: "expand((3*x-2*y)**2)", expect: "9*x**2-12*x*y+4*y**2" },
        { expr: "101*99", expect: "9999" },
      ],
    },
    mistake: b(
      R`Viết $(a-b)^2=a^2-b^2$, thiếu số hạng giữa.`,
      R`Writing $(a-b)^2=a^2-b^2$, missing the middle term.`,
    ),
    drill: {
      prompt: b(R`Khai triển $(x+5)^2$.`, R`Expand $(x+5)^2$.`),
      answer: b(R`Bằng $x^2+10x+25$.`, R`It is $x^2+10x+25$.`),
      checks: [{ expr: "expand((x+5)**2)", expect: "x**2+10*x+25" }],
    },
  },
  {
    name: b(R`Phân tích đa thức thành nhân tử`, R`Factorising polynomials`),
    spot: b(
      R`Đề yêu cầu phân tích, rút gọn phân thức, hoặc giải phương trình tích.`,
      R`The problem asks to factorise, simplify a fraction, or solve a product equation.`,
    ),
    method: [
      b(
        R`Đặt nhân tử chung nếu có.`,
        R`Take out a common factor if there is one.`,
      ),
      b(
        R`Dùng hằng đẳng thức hoặc nhóm các hạng tử để có nhân tử chung mới.`,
        R`Use an identity or group terms to get a new common factor.`,
      ),
    ],
    example: {
      prompt: b(
        R`Phân tích $x^3-9x$ và $x^2-5x+6$.`,
        R`Factorise $x^3-9x$ and $x^2-5x+6$.`,
      ),
      steps: [
        b(
          R`Đặt $x$: $x^3-9x=x(x^2-9)=x(x-3)(x+3)$.`,
          R`Take out $x$: $x^3-9x=x(x^2-9)=x(x-3)(x+3)$.`,
        ),
        b(
          R`Tìm hai số có tổng $-5$ và tích $6$: $x^2-5x+6=(x-2)(x-3)$.`,
          R`Find two numbers with sum $-5$ and product $6$: $x^2-5x+6=(x-2)(x-3)$.`,
        ),
      ],
      ket: b(
        R`Ta có $x(x-3)(x+3)$ và $(x-2)(x-3)$.`,
        R`We get $x(x-3)(x+3)$ and $(x-2)(x-3)$.`,
      ),
      checks: [
        { expr: "expand(x*(x-3)*(x+3))", expect: "x**3-9*x" },
        { expr: "expand((x-2)*(x-3))", expect: "x**2-5*x+6" },
      ],
    },
    mistake: b(
      R`Đặt nhân tử chung mà quên số $1$ còn lại trong ngoặc.`,
      R`Taking out a common factor and forgetting the $1$ left in the brackets.`,
    ),
    drill: {
      prompt: b(R`Phân tích $4x^2-25$.`, R`Factorise $4x^2-25$.`),
      answer: b(R`Bằng $(2x-5)(2x+5)$.`, R`It is $(2x-5)(2x+5)$.`),
      checks: [{ expr: "expand((2*x-5)*(2*x+5))", expect: "4*x**2-25" }],
    },
  },
  {
    name: b(R`Rút gọn phân thức đại số`, R`Simplifying algebraic fractions`),
    spot: b(
      R`Phân thức có tử và mẫu là đa thức, thường kèm "với $x\neq\ldots$".`,
      R`A fraction of polynomials, often with a condition "for $x\neq\ldots$".`,
    ),
    method: [
      b(
        R`Tìm điều kiện: mẫu khác $0$.`,
        R`Find the condition: the denominator is not $0$.`,
      ),
      b(
        R`Phân tích tử và mẫu thành nhân tử rồi chia cho nhân tử chung.`,
        R`Factorise the numerator and denominator and cancel the common factor.`,
      ),
    ],
    example: {
      prompt: b(
        R`Rút gọn $\frac{x^2-4x+4}{x^2-4}$ với $x\neq\pm 2$.`,
        R`Simplify $\frac{x^2-4x+4}{x^2-4}$ for $x\neq\pm 2$.`,
      ),
      steps: [
        b(
          R`Tử là $(x-2)^2$ và mẫu là $(x-2)(x+2)$.`,
          R`The numerator is $(x-2)^2$ and the denominator is $(x-2)(x+2)$.`,
        ),
        b(
          R`Chia cho $x-2$, được $\frac{x-2}{x+2}$.`,
          R`Cancelling $x-2$ gives $\frac{x-2}{x+2}$.`,
        ),
      ],
      ket: b(
        R`Phân thức bằng $\frac{x-2}{x+2}$ với $x\neq\pm 2$.`,
        R`The fraction equals $\frac{x-2}{x+2}$ for $x\neq\pm 2$.`,
      ),
      checks: [
        { expr: "simplify((x**2-4*x+4)/(x**2-4))", expect: "(x-2)/(x+2)" },
      ],
    },
    mistake: b(
      R`Gạch bỏ số hạng thay vì gạch nhân tử.`,
      R`Crossing out terms instead of factors.`,
    ),
    drill: {
      prompt: b(
        R`Rút gọn $\frac{x^2-9}{x-3}$ với $x\neq 3$.`,
        R`Simplify $\frac{x^2-9}{x-3}$ for $x\neq 3$.`,
      ),
      answer: b(R`Bằng $x+3$.`, R`It is $x+3$.`),
      checks: [{ expr: "simplify((x**2-9)/(x-3))", expect: "x+3" }],
    },
  },
  {
    name: b(
      R`Cộng, trừ phân thức khác mẫu`,
      R`Adding and subtracting fractions with different denominators`,
    ),
    spot: b(
      R`Hai phân thức có mẫu khác nhau trong một phép cộng hoặc trừ.`,
      R`Two algebraic fractions with different denominators in a sum or difference.`,
    ),
    method: [
      b(
        R`Phân tích các mẫu và lấy mẫu chung gồm mọi nhân tử.`,
        R`Factorise the denominators and take a common denominator with every factor.`,
      ),
      b(
        R`Quy đồng, cộng trừ tử, rồi rút gọn kết quả.`,
        R`Bring to the common denominator, add or subtract the numerators, then simplify.`,
      ),
    ],
    example: {
      prompt: b(
        R`Tính $\frac{1}{x-1}+\frac{2}{x+1}$ với $x\neq\pm 1$.`,
        R`Work out $\frac{1}{x-1}+\frac{2}{x+1}$ for $x\neq\pm 1$.`,
      ),
      steps: [
        b(
          R`Mẫu chung là $(x-1)(x+1)$, nên $\frac{x+1+2(x-1)}{(x-1)(x+1)}$.`,
          R`The common denominator is $(x-1)(x+1)$, giving $\frac{x+1+2(x-1)}{(x-1)(x+1)}$.`,
        ),
        b(
          R`Gộp tử: $\frac{3x-1}{(x-1)(x+1)}$.`,
          R`Combine the numerator: $\frac{3x-1}{(x-1)(x+1)}$.`,
        ),
      ],
      ket: b(
        R`Kết quả là $\frac{3x-1}{x^2-1}$.`,
        R`The result is $\frac{3x-1}{x^2-1}$.`,
      ),
      checks: [
        { expr: "simplify(1/(x-1)+2/(x+1)-(3*x-1)/(x**2-1))", expect: "0" },
      ],
    },
    mistake: b(
      R`Cộng tử với tử và mẫu với mẫu.`,
      R`Adding numerators and denominators separately.`,
    ),
    drill: {
      prompt: b(
        R`Tính $\frac{1}{x}-\frac{1}{x+1}$ với $x\neq 0;\ -1$.`,
        R`Work out $\frac{1}{x}-\frac{1}{x+1}$ for $x\neq 0,-1$.`,
      ),
      answer: b(R`Bằng $\frac{1}{x(x+1)}$.`, R`It is $\frac{1}{x(x+1)}$.`),
      checks: [{ expr: "simplify(1/x-1/(x+1)-1/(x*(x+1)))", expect: "0" }],
    },
  },
  {
    name: b(
      R`Giải phương trình bậc nhất một ẩn`,
      R`Solving linear equations in one unknown`,
    ),
    spot: b(
      R`Phương trình có $x$ ở bậc nhất, có thể kèm ngoặc hoặc mẫu số.`,
      R`An equation with $x$ to the first power, possibly with brackets or denominators.`,
    ),
    method: [
      b(
        R`Khử mẫu bằng cách nhân hai vế với mẫu chung và phá ngoặc.`,
        R`Clear denominators by multiplying both sides by the common denominator and expand brackets.`,
      ),
      b(
        R`Chuyển các hạng tử chứa $x$ về một vế, rồi chia cho hệ số của $x$.`,
        R`Move the $x$ terms to one side, then divide by the coefficient of $x$.`,
      ),
    ],
    example: {
      prompt: b(
        R`Giải $\frac{2x-1}{3}-\frac{x+2}{2}=1$.`,
        R`Solve $\frac{2x-1}{3}-\frac{x+2}{2}=1$.`,
      ),
      steps: [
        b(
          R`Nhân hai vế với $6$: $2(2x-1)-3(x+2)=6$.`,
          R`Multiply both sides by $6$: $2(2x-1)-3(x+2)=6$.`,
        ),
        b(R`Thu gọn: $x-8=6$, nên $x=14$.`, R`Simplify: $x-8=6$, so $x=14$.`),
      ],
      ket: b(R`Nghiệm là $x=14$.`, R`The solution is $x=14$.`),
      checks: [{ expr: "solve((2*x-1)/3-(x+2)/2-1,x)[0]", expect: "14" }],
    },
    mistake: b(
      R`Nhân hai vế với mẫu chung nhưng quên nhân vế phải.`,
      R`Multiplying both sides by the common denominator but forgetting the right side.`,
    ),
    drill: {
      prompt: b(R`Giải $3(x-2)=2x+5$.`, R`Solve $3(x-2)=2x+5$.`),
      answer: b(R`Nghiệm $x=11$.`, R`The solution is $x=11$.`),
      checks: [{ expr: "solve(3*(x-2)-(2*x+5),x)[0]", expect: "11" }],
    },
  },
  {
    name: b(R`Hàm số bậc nhất và đồ thị`, R`Linear functions and their graphs`),
    spot: b(
      R`Đề cho đường thẳng $y=ax+b$, hai điểm thuộc đồ thị, hoặc song song, vuông góc.`,
      R`A line $y=ax+b$, two points on the graph, or parallel and perpendicular lines.`,
    ),
    method: [
      b(
        R`Thay tọa độ điểm vào $y=ax+b$ để có phương trình của $a$ và $b$.`,
        R`Substitute the point coordinates into $y=ax+b$ to get equations in $a$ and $b$.`,
      ),
      b(
        R`Hai đường thẳng song song thì cùng hệ số góc; giao điểm tìm bằng cách giải hệ.`,
        R`Parallel lines share the slope; find an intersection by solving the system.`,
      ),
    ],
    example: {
      prompt: b(
        R`Tìm hàm số $y=ax+b$ có đồ thị đi qua $A(1;5)$ và $B(3;11)$.`,
        R`Find the function $y=ax+b$ whose graph passes through $A(1,5)$ and $B(3,11)$.`,
      ),
      steps: [
        b(R`Ta có $a+b=5$ và $3a+b=11$.`, R`We have $a+b=5$ and $3a+b=11$.`),
        b(
          R`Trừ hai phương trình: $2a=6$, nên $a=3$ và $b=2$.`,
          R`Subtracting: $2a=6$, so $a=3$ and $b=2$.`,
        ),
      ],
      ket: b(R`Hàm số là $y=3x+2$.`, R`The function is $y=3x+2$.`),
      checks: [{ expr: "solve([a+b-5,3*a+b-11],[a,b])[a]", expect: "3" }],
    },
    mistake: b(R`Lấy $b$ làm hệ số góc.`, R`Taking $b$ as the slope.`),
    drill: {
      prompt: b(
        R`Đường thẳng $y=2x-3$ cắt trục hoành tại điểm có hoành độ bao nhiêu?`,
        R`Where does $y=2x-3$ meet the horizontal axis?`,
      ),
      answer: b(
        R`Hoành độ bằng $\frac{3}{2}$.`,
        R`The first coordinate is $\frac{3}{2}$.`,
      ),
      checks: [{ expr: "solve(2*x-3,x)[0]", expect: "Rational(3,2)" }],
    },
  },
  {
    name: b(
      R`Giải bài toán bằng cách lập phương trình`,
      R`Solving word problems with equations`,
    ),
    spot: b(
      R`Bài toán có lời văn: chuyển động, năng suất, tuổi, hình chữ nhật.`,
      R`A word problem on motion, work rate, ages or rectangles.`,
    ),
    method: [
      b(
        R`Chọn ẩn, đặt điều kiện, biểu diễn các đại lượng theo ẩn.`,
        R`Choose an unknown, state its condition, express the quantities in terms of it.`,
      ),
      b(
        R`Lập và giải phương trình, đối chiếu điều kiện rồi trả lời đúng câu hỏi.`,
        R`Form and solve the equation, check the condition and answer the question asked.`,
      ),
    ],
    example: {
      prompt: b(
        R`Hai người đi xe đạp ngược chiều từ hai nơi cách nhau $60$ km với vận tốc $12$ km/giờ và $18$ km/giờ. Sau bao lâu thì gặp nhau?`,
        R`Two cyclists ride towards each other from places $60$ km apart at $12$ km/h and $18$ km/h. When do they meet?`,
      ),
      steps: [
        b(
          R`Gọi thời gian gặp nhau là $t$ giờ với $t>0$; quãng đường là $12t$ và $18t$.`,
          R`Let the time be $t$ hours with $t>0$; the distances are $12t$ and $18t$.`,
        ),
        b(
          R`Phương trình: $12t+18t=60$, nên $t=2$.`,
          R`Equation: $12t+18t=60$, so $t=2$.`,
        ),
      ],
      ket: b(R`Hai người gặp nhau sau $2$ giờ.`, R`They meet after $2$ hours.`),
      checks: [{ expr: "solve(12*t+18*t-60,t)[0]", expect: "2" }],
    },
    mistake: b(
      R`Giải xong mà không đối chiếu điều kiện của ẩn.`,
      R`Solving without checking the condition on the unknown.`,
    ),
    drill: {
      prompt: b(
        R`Một số cộng với gấp ba của nó bằng $52$. Tìm số đó.`,
        R`A number plus three times itself is $52$. Find the number.`,
      ),
      answer: b(R`Số đó là $13$.`, R`The number is $13$.`),
      checks: [{ expr: "solve(x+3*x-52,x)[0]", expect: "13" }],
    },
  },
  {
    name: b(R`Định lí Pythagore`, R`Pythagoras' theorem`),
    spot: b(
      R`Tam giác vuông, thang dựa tường, đường chéo hình chữ nhật.`,
      R`A right triangle, a ladder against a wall, the diagonal of a rectangle.`,
    ),
    method: [
      b(
        R`Xác định cạnh huyền (đối diện góc vuông).`,
        R`Identify the hypotenuse (opposite the right angle).`,
      ),
      b(
        R`Viết $c^2=a^2+b^2$ rồi lấy căn không âm để tìm cạnh còn thiếu.`,
        R`Write $c^2=a^2+b^2$ and take the non-negative root to find the missing side.`,
      ),
    ],
    example: {
      prompt: b(
        R`Hình chữ nhật có hai cạnh $9$ cm và $12$ cm. Tính đường chéo.`,
        R`A rectangle has sides $9$ cm and $12$ cm. Find its diagonal.`,
      ),
      steps: [
        b(
          R`Đường chéo là cạnh huyền của tam giác vuông có hai cạnh góc vuông $9$ và $12$.`,
          R`The diagonal is the hypotenuse of a right triangle with legs $9$ and $12$.`,
        ),
        b(
          R`Bình phương: $9^2+12^2=81+144=225$, nên đường chéo là $15$ cm.`,
          R`Squares: $9^2+12^2=81+144=225$, so the diagonal is $15$ cm.`,
        ),
      ],
      ket: b(R`Đường chéo dài $15$ cm.`, R`The diagonal is $15$ cm long.`),
      checks: [{ expr: "sqrt(9**2+12**2)", expect: "15" }],
    },
    mistake: b(
      R`Cộng hai cạnh góc vuông rồi coi là cạnh huyền.`,
      R`Adding the two legs and calling the sum the hypotenuse.`,
    ),
    drill: {
      prompt: b(
        R`Tam giác vuông có cạnh huyền $17$ và một cạnh góc vuông $8$. Cạnh còn lại bằng bao nhiêu?`,
        R`A right triangle has hypotenuse $17$ and one leg $8$. What is the other leg?`,
      ),
      answer: b(R`Bằng $15$.`, R`It is $15$.`),
      checks: [{ expr: "sqrt(17**2-8**2)", expect: "15" }],
    },
  },
  {
    name: b(
      R`Định lí Thalès, đường trung bình và đường phân giác`,
      R`Thales' theorem, midlines and angle bisectors`,
    ),
    spot: b(
      R`Có đường thẳng song song với một cạnh, trung điểm hai cạnh, hoặc phân giác của một góc.`,
      R`A line parallel to a side, midpoints of two sides, or an angle bisector.`,
    ),
    method: [
      b(
        R`Đường thẳng song song một cạnh thì chia hai cạnh còn lại theo cùng tỉ số.`,
        R`A line parallel to one side divides the other two sides in the same ratio.`,
      ),
      b(
        R`Đường phân giác chia cạnh đối diện thành hai đoạn tỉ lệ với hai cạnh kề.`,
        R`An angle bisector divides the opposite side into parts proportional to the adjacent sides.`,
      ),
    ],
    example: {
      prompt: b(
        R`Tam giác $ABC$ có $AB=6$, $AC=9$. Phân giác $AD$ cắt $BC$ tại $D$ và $BC=10$. Tính $BD$.`,
        R`Triangle $ABC$ has $AB=6$, $AC=9$. The bisector $AD$ meets $BC$ at $D$ and $BC=10$. Find $BD$.`,
      ),
      steps: [
        b(
          R`Ta có $\frac{BD}{DC}=\frac{AB}{AC}=\frac{6}{9}=\frac{2}{3}$.`,
          R`We have $\frac{BD}{DC}=\frac{AB}{AC}=\frac{6}{9}=\frac{2}{3}$.`,
        ),
        b(
          R`Chia $10$ theo tỉ số $2:3$ được $BD=10\cdot\frac{2}{5}=4$.`,
          R`Dividing $10$ in the ratio $2:3$ gives $BD=10\cdot\frac{2}{5}=4$.`,
        ),
      ],
      ket: b(R`Độ dài $BD=4$.`, R`The length $BD=4$.`),
      checks: [{ expr: "10*Rational(2,5)", expect: "4" }],
    },
    mistake: b(
      R`Ghép sai cặp đoạn và cạnh tương ứng.`,
      R`Pairing the wrong segment with its side.`,
    ),
    drill: {
      prompt: b(
        R`Đường trung bình của tam giác song song với đáy dài $14$. Đường trung bình dài bao nhiêu?`,
        R`The midline of a triangle parallel to a base of length $14$. How long is the midline?`,
      ),
      answer: b(R`Dài $7$.`, R`It is $7$.`),
      checks: [{ expr: "14/2", expect: "7" }],
    },
  },
  {
    name: b(
      R`Diện tích hình bình hành, hình thoi và thể tích hình chóp đều`,
      R`Areas of parallelograms and rhombuses, and volume of regular pyramids`,
    ),
    spot: b(
      R`Có hình bình hành, hình thoi với đường chéo, hoặc hình chóp có đáy là đa giác đều.`,
      R`A parallelogram, a rhombus with diagonals, or a pyramid with a regular polygon base.`,
    ),
    method: [
      b(
        R`Hình bình hành: đáy nhân chiều cao; hình thoi: nửa tích hai đường chéo.`,
        R`Parallelogram: base times height; rhombus: half the product of the diagonals.`,
      ),
      b(
        R`Hình chóp đều: thể tích bằng một phần ba diện tích đáy nhân chiều cao.`,
        R`Regular pyramid: volume is one third of the base area times the height.`,
      ),
    ],
    example: {
      prompt: b(
        R`Hình chóp đều có đáy là hình vuông cạnh $6$ và chiều cao $5$. Tính thể tích.`,
        R`A regular pyramid has a square base of side $6$ and height $5$. Find its volume.`,
      ),
      steps: [
        b(
          R`Diện tích đáy là $6\cdot 6=36$.`,
          R`The base area is $6\cdot 6=36$.`,
        ),
        b(
          R`Thể tích là $\frac{1}{3}\cdot 36\cdot 5=60$.`,
          R`The volume is $\frac{1}{3}\cdot 36\cdot 5=60$.`,
        ),
      ],
      ket: b(R`Thể tích bằng $60$.`, R`The volume is $60$.`),
      checks: [{ expr: "Rational(1,3)*36*5", expect: "60" }],
    },
    mistake: b(
      R`Dùng cạnh bên hoặc trung đoạn làm chiều cao.`,
      R`Using a lateral edge or slant height as the height.`,
    ),
    drill: {
      prompt: b(
        R`Hình thoi có hai đường chéo $10$ và $24$. Tính diện tích.`,
        R`A rhombus has diagonals $10$ and $24$. Find its area.`,
      ),
      answer: b(R`Bằng $120$.`, R`It is $120$.`),
      checks: [{ expr: "Rational(1,2)*10*24", expect: "120" }],
    },
  },
  {
    name: b(
      R`Xác suất của biến cố khi các kết quả đồng khả năng`,
      R`Probability of an event with equally likely outcomes`,
    ),
    spot: b(
      R`Đề gieo xúc xắc, rút thẻ hoặc chọn ngẫu nhiên rồi hỏi xác suất của một biến cố.`,
      R`The problem rolls dice, draws cards or picks at random and asks for the probability of an event.`,
    ),
    method: [
      b(
        R`Đếm tổng số kết quả có thể và kiểm tra chúng có khả năng như nhau.`,
        R`Count all possible outcomes and check they are equally likely.`,
      ),
      b(
        R`Đếm số kết quả thuận lợi cho biến cố.`,
        R`Count the outcomes favourable to the event.`,
      ),
      b(
        R`Chia số kết quả thuận lợi cho tổng số kết quả có thể.`,
        R`Divide the favourable outcomes by all possible outcomes.`,
      ),
    ],
    example: {
      prompt: b(
        R`Rút ngẫu nhiên một thẻ từ $20$ thẻ đánh số từ $1$ đến $20$. Xác suất rút được số chia hết cho $5$ là bao nhiêu?`,
        R`Draw one card at random from $20$ cards numbered $1$ to $20$. What is the probability of a number divisible by $5$?`,
      ),
      steps: [
        b(
          R`Có $20$ kết quả có thể, đồng khả năng.`,
          R`There are $20$ possible outcomes, all equally likely.`,
        ),
        b(
          R`Các số chia hết cho $5$ là $5$, $10$, $15$, $20$, tức $4$ kết quả thuận lợi.`,
          R`The numbers divisible by $5$ are $5$, $10$, $15$, $20$, that is $4$ favourable outcomes.`,
        ),
        b(
          R`Vậy $P=\frac{4}{20}=\frac{1}{5}$.`,
          R`So $P=\frac{4}{20}=\frac{1}{5}$.`,
        ),
      ],
      ket: b(
        R`Xác suất là $\frac{1}{5}$.`,
        R`The probability is $\frac{1}{5}$.`,
      ),
      checks: [{ expr: "Rational(4,20)", expect: "Rational(1,5)" }],
    },
    mistake: b(
      R`Dùng công thức khi các kết quả không có khả năng như nhau.`,
      R`Using the formula when the outcomes are not equally likely.`,
    ),
    drill: {
      prompt: b(
        R`Gieo một xúc xắc cân đối. Xác suất ra mặt có số chấm chẵn là bao nhiêu?`,
        R`Roll a fair die. What is the probability of an even number of dots?`,
      ),
      answer: b(R`Bằng $\frac{1}{2}$.`, R`It is $\frac{1}{2}$.`),
      checks: [{ expr: "Rational(3,6)", expect: "Rational(1,2)" }],
    },
  },
  {
    name: b(R`Chia đa thức một biến`, R`Dividing polynomials in one variable`),
    spot: b(
      R`Đề cho đa thức $A$ chia cho đa thức $B$ có bậc nhỏ hơn, hỏi thương và dư, hoặc tìm tham số để phép chia hết.`,
      R`A polynomial $A$ is divided by a polynomial $B$ of lower degree, asking for quotient and remainder, or a parameter that makes it divide exactly.`,
    ),
    method: [
      b(
        R`Sắp xếp hai đa thức theo lũy thừa giảm dần của biến, viết thêm hạng tử hệ số $0$ nếu thiếu bậc.`,
        R`Arrange both polynomials in decreasing powers of the variable, writing a term with coefficient $0$ for any missing degree.`,
      ),
      b(
        R`Chia hạng tử bậc cao nhất của số bị chia cho hạng tử bậc cao nhất của số chia, nhân ngược rồi trừ, lặp lại đến khi bậc của dư nhỏ hơn bậc của số chia.`,
        R`Divide the leading term of the dividend by the leading term of the divisor, multiply back and subtract, and repeat until the remainder has lower degree than the divisor.`,
      ),
      b(
        R`Kiểm tra bằng đẳng thức $A=B\cdot Q+R$. Khi chia cho $x-a$, dư đúng bằng $A(a)$, nên chia hết khi và chỉ khi $A(a)=0$.`,
        R`Check with $A=B\cdot Q+R$. When dividing by $x-a$ the remainder equals $A(a)$, so it divides exactly if and only if $A(a)=0$.`,
      ),
    ],
    example: {
      prompt: b(
        R`Chia $2x^3-3x^2+4x-5$ cho $x-2$. Tìm $m$ để $x^3+mx-6$ chia hết cho $x-2$.`,
        R`Divide $2x^3-3x^2+4x-5$ by $x-2$. Find $m$ so that $x^3+mx-6$ is divisible by $x-2$.`,
      ),
      steps: [
        b(
          R`Lần lượt được các hạng tử của thương $2x^2$, rồi $x$, rồi $6$, nên thương là $2x^2+x+6$.`,
          R`The quotient terms come out as $2x^2$, then $x$, then $6$, so the quotient is $2x^2+x+6$.`,
        ),
        b(
          R`Dư bằng giá trị tại $x=2$: $2\cdot8-3\cdot4+4\cdot2-5=7$.`,
          R`The remainder is the value at $x=2$: $2\cdot8-3\cdot4+4\cdot2-5=7$.`,
        ),
        b(
          R`Chia hết khi $2^3+2m-6=0$, tức $m=-1$.`,
          R`It divides exactly when $2^3+2m-6=0$, so $m=-1$.`,
        ),
      ],
      ket: b(
        R`Thương $2x^2+x+6$, dư $7$; và $m=-1$.`,
        R`Quotient $2x^2+x+6$, remainder $7$; and $m=-1$.`,
      ),
      checks: [
        { expr: "div(2*x**3-3*x**2+4*x-5, x-2)[0]", expect: "2*x**2+x+6" },
        { expr: "div(2*x**3-3*x**2+4*x-5, x-2)[1]", expect: "7" },
        { expr: "solve(2**3+2*m-6, m)[0]", expect: "-1" },
      ],
    },
    mistake: b(
      R`Quên viết hạng tử bậc thiếu nên các cột lệch nhau, hoặc dừng chia khi dư vẫn còn bậc bằng bậc của số chia.`,
      R`Leaving out a missing degree so the columns slip, or stopping while the remainder still has the divisor's degree.`,
    ),
    drill: {
      prompt: b(
        R`Thực hiện phép chia $x^4-2x^2+3x-1$ cho $x^2+1$.`,
        R`Divide $x^4-2x^2+3x-1$ by $x^2+1$.`,
      ),
      answer: b(
        R`Thương $x^2-3$, dư $3x+2$.`,
        R`Quotient $x^2-3$, remainder $3x+2$.`,
      ),
      checks: [
        { expr: "div(x**4-2*x**2+3*x-1, x**2+1)[0]", expect: "x**2-3" },
        { expr: "div(x**4-2*x**2+3*x-1, x**2+1)[1]", expect: "3*x+2" },
      ],
    },
    use: b(
      R`Chia đều một khoản theo công thức, rút gọn biểu thức trong vật lý và tin học, và là nền cho việc tìm nghiệm của đa thức bậc cao ở lớp trên.`,
      R`Splitting an amount by a formula, simplifying expressions in physics and computing, and the basis for finding roots of higher-degree polynomials later.`,
    ),
    skill: b(
      R`Làm việc có thứ tự theo cột, tự kiểm tra bằng phép nhân ngược và dùng định lý dư để rút ngắn tính toán.`,
      R`Working column by column, checking by multiplying back and using the remainder theorem to shorten the work.`,
    ),
  },
  {
    name: b(R`Mẹo phân tích đa thức thành nhân tử`, R`Tricks for factorising polynomials`),
    spot: b(
      R`Đặt nhân tử chung và hằng đẳng thức không dùng được ngay; đa thức có ba hạng tử bậc hai, có dạng gần một bình phương, hoặc có bậc ba.`,
      R`Common factors and identities do not apply at once; the polynomial is a quadratic trinomial, close to a square, or cubic.`,
    ),
    method: [
      b(
        R`Tách hạng tử: với $x^2+bx+c$, tìm hai số có tích $c$ và tổng $b$ rồi tách $bx$ thành hai hạng tử để nhóm.`,
        R`Split a term: for $x^2+bx+c$, find two numbers with product $c$ and sum $b$, then split $bx$ into two terms and group.`,
      ),
      b(
        R`Thêm bớt cùng một hạng tử để tạo bình phương, rồi dùng hiệu hai bình phương.`,
        R`Add and subtract the same term to make a square, then use a difference of squares.`,
      ),
      b(
        R`Nhẩm nghiệm: thử các ước của hệ số tự do; nếu $P(a)=0$ thì $P(x)$ có nhân tử $x-a$, chia để hạ bậc.`,
        R`Guess a root: try divisors of the constant term; if $P(a)=0$ then $P(x)$ has the factor $x-a$, and dividing lowers the degree.`,
      ),
    ],
    example: {
      prompt: b(
        R`Phân tích $x^2-5x+6$, $x^4+4$ và $x^3-7x+6$ thành nhân tử.`,
        R`Factorise $x^2-5x+6$, $x^4+4$ and $x^3-7x+6$.`,
      ),
      steps: [
        b(
          R`Hai số có tích $6$, tổng $-5$ là $-2$ và $-3$: $x^2-5x+6=(x-2)(x-3)$.`,
          R`The numbers with product $6$ and sum $-5$ are $-2$ and $-3$: $x^2-5x+6=(x-2)(x-3)$.`,
        ),
        b(
          R`Thêm bớt $4x^2$: $x^4+4=(x^2+2)^2-(2x)^2=(x^2-2x+2)(x^2+2x+2)$.`,
          R`Add and subtract $4x^2$: $x^4+4=(x^2+2)^2-(2x)^2=(x^2-2x+2)(x^2+2x+2)$.`,
        ),
        b(
          R`Thử $x=1$ được $1-7+6=0$, chia cho $x-1$: $x^3-7x+6=(x-1)(x^2+x-6)=(x-1)(x-2)(x+3)$.`,
          R`Trying $x=1$ gives $1-7+6=0$; dividing by $x-1$: $x^3-7x+6=(x-1)(x^2+x-6)=(x-1)(x-2)(x+3)$.`,
        ),
      ],
      ket: b(
        R`Ba kết quả là $(x-2)(x-3)$, $(x^2-2x+2)(x^2+2x+2)$ và $(x-1)(x-2)(x+3)$.`,
        R`The three results are $(x-2)(x-3)$, $(x^2-2x+2)(x^2+2x+2)$ and $(x-1)(x-2)(x+3)$.`,
      ),
      checks: [
        { expr: "expand((x-2)*(x-3))", expect: "x**2-5*x+6" },
        { expr: "expand((x**2-2*x+2)*(x**2+2*x+2))", expect: "x**4+4" },
        { expr: "expand((x-1)*(x-2)*(x+3))", expect: "x**3-7*x+6" },
      ],
    },
    mistake: b(
      R`Thêm một hạng tử mà quên bớt đi, làm đa thức thay đổi; hoặc nhẩm nghiệm bằng số không phải ước của hệ số tự do.`,
      R`Adding a term without subtracting it, which changes the polynomial; or testing roots that do not divide the constant term.`,
    ),
    drill: {
      prompt: b(
        R`Phân tích $x^3+2x^2-5x-6$ thành nhân tử.`,
        R`Factorise $x^3+2x^2-5x-6$.`,
      ),
      answer: b(
        R`Bằng $(x+1)(x-2)(x+3)$.`,
        R`It is $(x+1)(x-2)(x+3)$.`,
      ),
      checks: [{ expr: "factor(x**3+2*x**2-5*x-6)", expect: "(x+1)*(x-2)*(x+3)" }],
    },
    use: b(
      R`Giải nhanh phương trình bậc cao, rút gọn phân thức trước khi tính, và tìm kích thước khi biết diện tích hay thể tích của hộp.`,
      R`Solving higher-degree equations quickly, simplifying fractions before computing, and finding dimensions from a known area or box volume.`,
    ),
    skill: b(
      R`Nhìn ra cấu trúc ẩn trong biểu thức, thử có hệ thống và luôn kiểm tra lại bằng cách khai triển.`,
      R`Spotting hidden structure in an expression, trying cases systematically and always checking by expanding.`,
    ),
  },
  {
    name: b(R`Hằng đẳng thức nhìn bằng hình`, R`Seeing the identities as pictures`),
    spot: b(
      R`Cần nhớ hoặc tự dựng lại một hằng đẳng thức, hoặc khai triển bình phương của tổng ba số, lập phương của tổng hai số.`,
      R`You need to remember or rebuild an identity, or expand the square of three terms or the cube of two terms.`,
    ),
    method: [
      b(
        R`Hình vuông cạnh $a+b$ cắt thành hình vuông $a^2$, hình vuông $b^2$ và hai hình chữ nhật $ab$, nên $(a+b)^2=a^2+2ab+b^2$.`,
        R`A square of side $a+b$ splits into a square $a^2$, a square $b^2$ and two rectangles $ab$, so $(a+b)^2=a^2+2ab+b^2$.`,
      ),
      b(
        R`Cắt hình vuông nhỏ $b^2$ khỏi hình vuông $a^2$ rồi ghép phần còn lại thành hình chữ nhật $(a+b)(a-b)$, nên $a^2-b^2=(a+b)(a-b)$.`,
        R`Cut a small square $b^2$ out of a square $a^2$ and rearrange the rest into a rectangle $(a+b)(a-b)$, so $a^2-b^2=(a+b)(a-b)$.`,
      ),
      b(
        R`Khối lập phương cạnh $a+b$ gồm $1$ khối $a^3$, $3$ khối $a^2b$, $3$ khối $ab^2$ và $1$ khối $b^3$; hệ số $1,3,3,1$ là một hàng của tam giác Pascal.`,
        R`A cube of side $a+b$ is $1$ block $a^3$, $3$ blocks $a^2b$, $3$ blocks $ab^2$ and $1$ block $b^3$; the coefficients $1,3,3,1$ are a row of Pascal's triangle.`,
      ),
    ],
    example: {
      prompt: b(
        R`Khai triển $(x+3)^3$ và tính nhanh $49^2$.`,
        R`Expand $(x+3)^3$ and compute $49^2$ quickly.`,
      ),
      steps: [
        b(
          R`Dùng hệ số $1,3,3,1$: $(x+3)^3=x^3+3\cdot x^2\cdot3+3\cdot x\cdot9+27=x^3+9x^2+27x+27$.`,
          R`Use the coefficients $1,3,3,1$: $(x+3)^3=x^3+3\cdot x^2\cdot3+3\cdot x\cdot9+27=x^3+9x^2+27x+27$.`,
        ),
        b(
          R`Hình vuông $50\times50$ bớt hai dải $50\times1$ và trả lại ô $1\times1$ bị bớt hai lần: $49^2=2500-100+1=2401$.`,
          R`A $50\times50$ square minus two strips $50\times1$, adding back the $1\times1$ corner removed twice: $49^2=2500-100+1=2401$.`,
        ),
      ],
      ket: b(
        R`Ta có $x^3+9x^2+27x+27$ và $2401$.`,
        R`We get $x^3+9x^2+27x+27$ and $2401$.`,
      ),
      checks: [
        { expr: "expand((x+3)**3)", expect: "x**3+9*x**2+27*x+27" },
        { expr: "2500-100+1", expect: "49**2" },
      ],
    },
    mistake: b(
      R`Nhớ công thức mà không nhớ hình nên quên số hạng $2ab$, hoặc viết hệ số lập phương là $1,2,2,1$.`,
      R`Remembering the formula without the picture, so dropping the $2ab$ term, or writing the cube coefficients as $1,2,2,1$.`,
    ),
    drill: {
      prompt: b(
        R`Hình vuông cạnh $x+y+2$ chia thành lưới $3\times3$. Dùng các mảnh để khai triển $(x+y+2)^2$.`,
        R`A square of side $x+y+2$ is split into a $3\times3$ grid. Use the pieces to expand $(x+y+2)^2$.`,
      ),
      answer: b(
        R`Bằng $x^2+y^2+4+2xy+4x+4y$.`,
        R`It is $x^2+y^2+4+2xy+4x+4y$.`,
      ),
      checks: [{ expr: "expand((x+y+2)**2)", expect: "x**2+y**2+4+2*x*y+4*x+4*y" }],
    },
    use: b(
      R`Tính nhẩm bình phương và tích các số gần số tròn, ước lượng diện tích khi mở rộng một mảnh đất hay một màn hình, và hiểu cách cộng lãi chồng lãi.`,
      R`Mental squares and products near round numbers, estimating area when enlarging a plot of land or a screen, and understanding how interest compounds.`,
    ),
    skill: b(
      R`Nối đại số với hình học, tự dựng lại công thức khi quên và nhận ra quy luật hệ số.`,
      R`Linking algebra with geometry, rebuilding a formula when you forget it and spotting the pattern in the coefficients.`,
    ),
  },
  {
    name: b(R`Ứng dụng thực tế của định lý Thalès`, R`Real-life uses of Thales' theorem`),
    spot: b(
      R`Cần đo một độ dài không đến gần được (cây cao, bề rộng sông, độ cao của dốc) nhưng dựng được hai đường song song và đo được các đoạn còn lại.`,
      R`A length cannot be reached (a tall tree, a river's width, the rise of a slope) but two parallel lines can be set up and the other segments measured.`,
    ),
    method: [
      b(
        R`Vẽ hình, chỉ ra hai đường thẳng song song, ví dụ tia nắng song song hoặc hai cọc cùng thẳng đứng.`,
        R`Draw the figure and point out the two parallel lines, for example parallel sun rays or two upright posts.`,
      ),
      b(
        R`Viết tỉ lệ theo định lý Thalès, đặt đoạn cần tìm là ẩn và giữ cùng đơn vị đo.`,
        R`Write the proportion from Thales' theorem, call the unknown segment a variable and keep the same units.`,
      ),
      b(
        R`Giải tỉ lệ thức rồi kiểm tra kết quả có hợp lý với thực tế không.`,
        R`Solve the proportion and check the answer is reasonable in real life.`,
      ),
    ],
    example: {
      prompt: b(
        R`Một cọc cao $1{,}5$ m có bóng dài $2$ m. Cùng lúc đó bóng của một cây dài $12$ m. Cây cao bao nhiêu?`,
        R`A post $1.5$ m tall casts a $2$ m shadow. At the same moment a tree's shadow is $12$ m long. How tall is the tree?`,
      ),
      steps: [
        b(
          R`Tia nắng song song, cọc và cây cùng thẳng đứng nên hai tam giác có các cạnh tương ứng tỉ lệ: $\frac{h}{1{,}5}=\frac{12}{2}$.`,
          R`Sun rays are parallel and both post and tree are upright, so corresponding sides are proportional: $\frac{h}{1.5}=\frac{12}{2}$.`,
        ),
        b(
          R`Suy ra chiều cao $h=1{,}5\cdot6=9$ m.`,
          R`So the height is $h=1.5\cdot6=9$ m.`,
        ),
      ],
      ket: b(R`Cây cao $9$ m.`, R`The tree is $9$ m tall.`),
      checks: [{ expr: "Rational(3,2)*12/2", expect: "9" }],
    },
    mistake: b(
      R`Ghép sai cặp đoạn tương ứng, ví dụ lấy chiều cao chia cho bóng ở hình này nhưng bóng chia cho chiều cao ở hình kia.`,
      R`Pairing the wrong segments, such as height over shadow in one figure but shadow over height in the other.`,
    ),
    drill: {
      prompt: b(
        R`Trên một con dốc thẳng, cứ đi $100$ m dọc dốc thì lên cao $8$ m. Đi $350$ m dọc dốc thì lên cao bao nhiêu?`,
        R`On a straight slope, every $100$ m along the slope rises $8$ m. How much does $350$ m along the slope rise?`,
      ),
      answer: b(R`Lên cao $28$ m.`, R`It rises $28$ m.`),
      checks: [{ expr: "8*350/Integer(100)", expect: "28" }],
    },
    use: b(
      R`Đo chiều cao cây, cột điện hay tòa nhà bằng bóng nắng, đo bề rộng sông mà không cần qua sông, phóng to thu nhỏ bản vẽ và chia một đoạn thẳng thành nhiều phần bằng nhau bằng thước kẻ.`,
      R`Measuring a tree, pole or building from its shadow, finding a river's width without crossing it, scaling drawings up or down and dividing a segment into equal parts with a ruler.`,
    ),
    skill: b(
      R`Chuyển tình huống thực tế thành hình vẽ, lập tỉ lệ thức đúng cặp và kiểm tra tính hợp lý của kết quả.`,
      R`Turning a real situation into a diagram, setting up a correctly paired proportion and checking that the answer is sensible.`,
    ),
  },
  {
    name: b(
      R`Tính chất và dấu hiệu nhận biết hình bình hành`,
      R`Properties of a parallelogram and how to recognise one`,
    ),
    spot: b(
      R`Đề cho một hình bình hành và hỏi cạnh, góc, đoạn trên đường chéo; hoặc yêu cầu chứng minh một tứ giác là hình bình hành, hình chữ nhật, hình thoi hay hình vuông.`,
      R`A parallelogram is given and sides, angles or diagonal pieces are asked for; or a quadrilateral must be proved to be a parallelogram, a rectangle, a rhombus or a square.`,
    ),
    method: [
      b(
        R`Tính chất: hai cặp cạnh đối bằng nhau, $AB=CD$ và $AD=BC$; các góc đối bằng nhau và hai góc kề một cạnh bù nhau, $\hat A+\hat B=180^\circ$; hai đường chéo cắt nhau tại trung điểm $O$ của mỗi đường, nên $O$ là tâm đối xứng. Tất cả suy ra từ hai cặp cạnh đối song song bằng cách kẻ một đường chéo và chứng minh hai tam giác bằng nhau.`,
        R`Properties: both pairs of opposite sides are equal, $AB=CD$ and $AD=BC$; opposite angles are equal and two angles next to one side are supplementary, $\hat A+\hat B=180^\circ$; the diagonals cut each other at the midpoint $O$ of each, so $O$ is a centre of symmetry. All of these follow from the two pairs of parallel sides by drawing a diagonal and proving two triangles equal.`,
      ),
      b(
        R`Năm dấu hiệu nhận biết: hai cặp cạnh đối song song; hai cặp cạnh đối bằng nhau; một cặp cạnh đối vừa song song vừa bằng nhau; hai cặp góc đối bằng nhau; hai đường chéo cắt nhau tại trung điểm mỗi đường. Có trung điểm thì dùng đường chéo, có tọa độ thì kiểm hai đường chéo cùng trung điểm.`,
        R`Five tests: both pairs of opposite sides parallel; both pairs of opposite sides equal; one pair of opposite sides both parallel and equal; both pairs of opposite angles equal; diagonals that cut each other at their midpoints. With midpoints use the diagonals, with coordinates check that both diagonals share a midpoint.`,
      ),
      b(
        R`Hình bình hành có một góc vuông hoặc hai đường chéo bằng nhau là hình chữ nhật. Hình bình hành có hai cạnh kề bằng nhau, hai đường chéo vuông góc hoặc một đường chéo là phân giác một góc là hình thoi.`,
        R`A parallelogram with one right angle or equal diagonals is a rectangle. A parallelogram with two equal adjacent sides, perpendicular diagonals or a diagonal bisecting an angle is a rhombus.`,
      ),
      b(
        R`Hình vừa là hình chữ nhật vừa là hình thoi là hình vuông. Luôn chứng minh là hình bình hành trước, rồi mới thêm điều kiện đặc biệt. Công cụ Tứ giác đặc biệt trong Xưởng hình cho bạn nhập vài số đo rồi xem hình cùng các số đo còn lại.`,
        R`A shape that is both a rectangle and a rhombus is a square. Always prove it is a parallelogram first, then add the special condition. The Special quadrilaterals tool in the Workshop lets you enter a few measurements and see the figure with the remaining ones.`,
      ),
    ],
    example: {
      prompt: b(
        R`Cho $A(0;0)$, $B(4;1)$, $C(5;5)$, $D(1;4)$. Chứng minh $ABCD$ là hình thoi. Hình này có là hình vuông không?`,
        R`Let $A(0;0)$, $B(4;1)$, $C(5;5)$, $D(1;4)$. Prove that $ABCD$ is a rhombus. Is it a square?`,
      ),
      steps: [
        b(
          R`Trung điểm $AC$ và trung điểm $BD$ cùng là $\left(\frac{5}{2};\frac{5}{2}\right)$, nên $ABCD$ là hình bình hành.`,
          R`The midpoints of $AC$ and $BD$ are both $\left(\frac{5}{2};\frac{5}{2}\right)$, so $ABCD$ is a parallelogram.`,
        ),
        b(
          R`Ta có $AB^2=16+1=17$ và $AD^2=1+16=17$, hai cạnh kề bằng nhau nên đây là hình thoi.`,
          R`We have $AB^2=16+1=17$ and $AD^2=1+16=17$; two adjacent sides are equal, so it is a rhombus.`,
        ),
        b(
          R`Hai đường chéo có $AC^2=50$ và $BD^2=9+9=18$ khác nhau, nên hình thoi này không là hình chữ nhật, cũng không là hình vuông.`,
          R`The diagonals have $AC^2=50$ and $BD^2=9+9=18$, which differ, so this rhombus is not a rectangle and not a square.`,
        ),
      ],
      ket: b(
        R`Tứ giác $ABCD$ là hình thoi nhưng không là hình vuông.`,
        R`Quadrilateral $ABCD$ is a rhombus but not a square.`,
      ),
      checks: [
        { expr: "Rational(0+5,2)-Rational(4+1,2)", expect: "0" },
        { expr: "(4**2+1**2)-(1**2+4**2)", expect: "0" },
        { expr: "5**2+5**2-((1-4)**2+(4-1)**2)", expect: "32" },
      ],
    },
    mistake: b(
      R`Thấy hai đường chéo vuông góc rồi kết luận ngay là hình thoi, quên kiểm trước rằng tứ giác là hình bình hành; một cánh diều cũng có hai đường chéo vuông góc. Cũng đừng cho rằng mọi hình bình hành có đường chéo bằng nhau.`,
      R`Seeing perpendicular diagonals and concluding a rhombus at once, forgetting to first check it is a parallelogram; a kite also has perpendicular diagonals. Nor should you assume every parallelogram has equal diagonals.`,
    ),
    drill: {
      prompt: b(
        R`Hình bình hành $ABCD$ có $\hat A-\hat B=40^\circ$ và chu vi $28$ cm với $AB=8$ cm. Tính bốn góc và cạnh $AD$.`,
        R`Parallelogram $ABCD$ has $\hat A-\hat B=40^\circ$ and perimeter $28$ cm with $AB=8$ cm. Find the four angles and side $AD$.`,
      ),
      answer: b(
        R`Các góc là $\hat A=\hat C=110^\circ$, $\hat B=\hat D=70^\circ$, và $AD=6$ cm.`,
        R`The angles are $\hat A=\hat C=110^\circ$, $\hat B=\hat D=70^\circ$, and $AD=6$ cm.`,
      ),
      checks: [
        { expr: "(180+40)/Integer(2)", expect: "110" },
        { expr: "(180-40)/Integer(2)", expect: "70" },
        { expr: "Integer(28)/2-8", expect: "6" },
      ],
    },
    use: b(
      R`Thợ xây kiểm khung cửa có vuông không bằng cách đo hai đường chéo; cơ cấu nâng song song như tay đèn bàn hay cửa xếp giữ mặt trên song song mặt dưới nhờ các cạnh đối luôn bằng nhau.`,
      R`Builders check whether a door frame is square by measuring its diagonals; parallel linkages such as desk lamp arms or folding gates keep the top parallel to the base because opposite sides stay equal.`,
    ),
    skill: b(
      R`Dựng lại mọi tính chất từ một định nghĩa, chọn đúng dấu hiệu theo dữ kiện, và lập luận theo bậc từ hình bình hành lên hình đặc biệt.`,
      R`Rebuilding every property from one definition, choosing the right test from the data, and reasoning step by step from a parallelogram up to a special shape.`,
    ),
  },
];

export default lop08;
