import { problem, type Extension } from "./types.ts";

export const analysis = {
  "limit": {
    title: ["Từ sai số đến số bước cần tính", "From an error tolerance to a step count"],
    reasoning: ["Muốn dùng số gần đúng $u_n$ thay cho giới hạn $L$, cần khống chế $|u_n-L|$. Với dãy có sai số giảm, giải bất đẳng thức sai số cho ta mốc mà từ đó mọi số hạng đều đủ gần.", "To use $u_n$ in place of its limit $L$, bound $|u_n-L|$. If the error decreases, solving the error inequality gives a point beyond which every term is close enough."],
    example: ["Với $u_n=2+3/n$, sai số nhỏ hơn 0,1 khi $3/n<0.1$, tức $n>30$. Bắt đầu từ số hạng 31 thì đạt yêu cầu.", "For $u_n=2+3/n$, an error below 0.1 requires $3/n<0.1$, hence $n>30$. Every term from 31 onwards qualifies."],
    caution: ["Ở $n=30$ sai số đúng bằng 0,1. Phân biệt “nhỏ hơn” với “không vượt quá”.", "At $n=30$ the error equals 0.1. Check whether equality is allowed."],
    exercises: [
      problem(81, ["Với $u_n=5-4/n$, tìm số nguyên dương $n$ nhỏ nhất có sai số dưới 0,05 so với 5.", "For $u_n=5-4/n$, find the first positive index with error below 0.05 from 5."],
        ["Giải bất đẳng thức nghiêm.", "Use a strict inequality."], "$4/n<0.05\\iff n>80$, $n_{min}=81$."),
      problem(10, ["Tìm $n$ nguyên dương nhỏ nhất để $2/n^2$ không vượt quá 0,02.", "Find the least positive integer $n$ for which $2/n^2$ is at most 0.02."],
        ["Có thể lấy dấu bằng.", "Equality is allowed."], "$n^2\\ge100$, $n_{min}=10$."),
    ],
  },
  "derivative": {
    title: ["Ước lượng sai số khi đo diện tích", "Estimating area error from measurement error"],
    reasoning: ["Đạo hàm cho độ nhạy của kết quả theo số đo. Với hình vuông cạnh $x$, thay đổi cạnh một lượng $h$ làm diện tích thay đổi $2xh+h^2$. Tiếp tuyến chỉ giữ phần $2xh$.", "A derivative measures sensitivity to an input. Changing a square’s side $x$ by $h$ changes its area by $2xh+h^2$. The tangent approximation keeps only $2xh$."],
    example: ["Cạnh tăng từ 10 cm lên 10,1 cm. Ước lượng cho 2 cm², còn mức tăng thật là 2,01 cm². Phần chênh đúng bằng $h^2$.", "Increasing a side from 10 cm to 10.1 cm predicts an increase of 2 cm². The true increase is 2.01 cm². The gap equals $h^2$."],
    caution: ["Đạo hàm có đơn vị diện tích trên độ dài. Phải nhân với độ thay đổi của cạnh trước khi kết luận.", "The derivative has units of area per length. Multiply by the side change to predict the area change."],
    exercises: [
      problem(-3, ["Cạnh 15 cm giảm 0,1 cm. Tính độ thay đổi có dấu của diện tích theo xấp xỉ tuyến tính (cm²).", "A 15 cm side shrinks by 0.1 cm. Estimate the signed area change in cm² using linearization."],
        ["Dùng $h=-0.1$.", "Use $h=-0.1$."], "$2\\cdot 15\\cdot (-0.1)=-3$."),
      problem(0.04, ["Nếu cạnh tăng 0,2 cm thì sai số tuyệt đối của xấp xỉ trên bằng bao nhiêu cm²?", "If the side increases by 0.2 cm, what is the absolute error in the linear approximation in cm²?"],
        ["Xét phần đã bị bỏ đi.", "Inspect the discarded term."], "$|h^2|=0.2^2=0.04$."),
    ],
  },
  "survey": {
    title: ["Đếm nghiệm khi đường ngang di chuyển", "Counting roots as a horizontal line moves"],
    reasoning: ["Xét $f(x)=x^3-3x$. Vì $f'(x)=3(x^2-1)$, hàm tăng đến $x=-1$, giảm đến $x=1$ rồi tăng. Mỗi nhánh đơn điệu nghiêm ngặt cắt đường $y=m$ nhiều nhất một lần.", "For $f(x)=x^3-3x$, the derivative $3(x^2-1)$ gives a rise to $x=-1$, a fall to $x=1$ and another rise. Each strictly monotone branch meets $y=m$ at most once."],
    example: ["Hai cực trị có giá trị 2 và −2. Khi $-2<m<2$, tính liên tục và hai đầu tiến tới vô cực trái dấu đảm bảo mỗi nhánh có một giao điểm.", "The extreme values are 2 and −2. For $-2<m<2$, continuity and the opposite infinite tails guarantee one intersection on each branch."],
    caution: ["Tại mức cực trị, hai nhánh chung một điểm. Chỉ đếm điểm đó một lần khi hỏi nghiệm phân biệt.", "At an extremal level two branches share one point. Count it once when counting distinct roots."],
    exercises: [
      problem(2, ["$x^3-3x=2$ có mấy nghiệm thực phân biệt?", "How many distinct real roots does $x^3-3x=2$ have?"],
        ["Một nghiệm là điểm tiếp xúc.", "One root is a tangency."], "$(x+1)^2(x-2)=0$, $x\\in\\{-1,2\\}$."),
      problem(3, ["Có bao nhiêu số nguyên $m$ để $x^3-3x=m$ có ba nghiệm phân biệt?", "How many integers $m$ give three distinct real roots of $x^3-3x=m$?"],
        ["Loại hai mức biên.", "Exclude the two endpoints."], "$-2<m<2$, $m\\in\\{-1,0,1\\}$."),
    ],
  },
  "integral": {
    title: ["Khi vật quay đầu", "When motion reverses"],
    reasoning: ["Tích phân vận tốc cho độ dời vì các chuyển động ngược chiều bù trừ nhau. Muốn tính quãng đường, tích phân tốc độ $|v(t)|$. Tách khoảng tại các lần vận tốc đổi dấu.", "Integrating velocity gives displacement because opposite directions cancel. For distance, integrate speed $|v(t)|$. Split at velocity sign changes."],
    example: ["Với $v(t)=2t-4$ m/s từ 0 đến 5 s, vật quay đầu ở 2 s. Hai tam giác trên đồ thị vận tốc có diện tích 4 và 9. Độ dời là $-4+9=5$ m, quãng đường là $4+9=13$ m.", "With $v(t)=2t-4$ m/s from 0 to 5 s, the object turns at 2 s. The velocity graph forms triangles of area 4 and 9. Displacement is $-4+9=5$ m and distance is $4+9=13$ m."],
    caution: ["Một nghiệm của vận tốc có thể chỉ là lúc dừng tức thời. Chẳng hạn $(t-1)^2$ không đổi dấu.", "Zero velocity can be a momentary stop. For instance $(t-1)^2$ never changes sign."],
    exercises: [
      problem(4, ["Với $v(t)=t-2$ m/s, vật đi bao nhiêu mét từ 0 đến 4 s?", "For $v(t)=t-2$ m/s, how far does the object travel from 0 to 4 s in metres?"],
        ["Cộng diện tích hai tam giác.", "Add both triangle areas."], "$2\\cdot (2\\cdot 2/2)=4$."),
      problem(2, ["Cùng vận tốc $v(t)=t-2$, vật xuất phát tại $x=2$ m. Tọa độ sau 4 s là bao nhiêu mét?", "With $v(t)=t-2$ and starting coordinate $x=2$ m, what is the position in metres after 4 s?"],
        ["Dùng độ dời có dấu.", "Use signed displacement."], "$x(4)=2-2+2=2$."),
    ],
  },
  "calculus-advanced": {
    title: ["Tốc độ thay đổi theo một hướng", "Rates along a direction"],
    reasoning: ["Với $f$ khả vi tại $P$, đi theo đường $P+t u$ và dùng quy tắc dây chuyền cho $D_u f(P)=\\nabla f(P)\\cdot u$. Khi $u$ là vectơ đơn vị, kết quả đo thay đổi trên mỗi đơn vị đường đi.", "For $f$ differentiable at $P$, follow $P+t u$ and apply the chain rule to obtain $D_u f(P)=\\nabla f(P)\\cdot u$. A unit vector gives change per unit distance."],
    example: ["Mặt $f=x^2+2y$ tại $(1,0)$ có gradient $(2,2)$. Đi theo hướng $(3,4)$, chia cho 5 rồi lấy tích vô hướng được $14/5$.", "For $f=x^2+2y$ at $(1,0)$ the gradient is $(2,2)$. In direction $(3,4)$ divide by 5 and take the dot product to get $14/5$."],
    caution: ["Nhân đôi vectơ chỉ phương làm tốc độ theo tham số tăng gấp đôi nhưng giữ nguyên hướng đi.", "Doubling a direction vector doubles the rate per parameter unit while preserving direction."],
    exercises: [
      problem(5, ["Gradient bằng $(3,4)$. Độ dốc lớn nhất theo hướng đơn vị là bao nhiêu?", "For gradient $(3,4)$, what is the maximum unit-direction slope?"],
        ["Lấy hướng cùng chiều gradient.", "Move along the gradient."], "$\\max D_u f=\\sqrt{3^2+4^2}=5$."),
      problem(0, ["Gradient bằng $(3,4)$. Tính đạo hàm theo hướng $(4,-3)$ đã chuẩn hóa.", "For gradient $(3,4)$, find the derivative in the normalized direction of $(4,-3)$."],
        ["Hai vectơ vuông góc.", "The vectors are perpendicular."], "$(3\\cdot 4-4\\cdot 3)/5=0$."),
    ],
  },
  "calculus": {
    title: ["Thử giới hạn theo nhiều đường", "Testing a limit along paths"],
    reasoning: ["Nếu giới hạn hai biến tồn tại thì mọi đường tiến đến cùng điểm trong miền xác định đều cho cùng kết quả. Chỉ cần hai đường cho hai số khác nhau để bác bỏ giới hạn.", "If a two-variable limit exists, every admissible path to the point must yield the same result. Two different values suffice to disprove existence."],
    example: ["Với $f=xy/(x^2+y^2)$ khi tiến về gốc, đường $y=0$ cho 0. Đường $y=x$ cho $x^2/(2x^2)=1/2$. Vì thế giới hạn không tồn tại.", "For $f=xy/(x^2+y^2)$ near the origin, $y=0$ gives 0. Along $y=x$ we get $x^2/(2x^2)=1/2$. Thus the limit does not exist."],
    caution: ["Ngay cả khi mọi đường thẳng cho cùng kết quả, vẫn cần xét các đường cong hoặc tìm một chặn chung.", "Even agreement along all lines leaves open what happens on curves. Look for a uniform bound."],
    exercises: [
      problem(0, ["Với $g=x^2y/(x^4+y^2)$, giới hạn dọc $y=x$ tại gốc bằng bao nhiêu?", "For $g=x^2y/(x^4+y^2)$, find the limit along $y=x$ at the origin."],
        ["Rút gọn cho $x^2$ khi $x\\ne0$.", "Cancel $x^2$ away from zero."], "$x^3/(x^4+x^2)=x/(x^2+1)\\to0$."),
      problem(0.5, ["Cũng với $g=x^2y/(x^4+y^2)$, giới hạn dọc $y=x^2$ tại gốc bằng bao nhiêu?", "For the same $g=x^2y/(x^4+y^2)$, find the limit along $y=x^2$ at the origin."],
        ["Hai hạng ở mẫu bằng nhau.", "Both denominator terms agree."], "$x^4/(x^4+x^4)=1/2$."),
    ],
  },
} satisfies Record<string, Extension>;
