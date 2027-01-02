import { problem, type Extension } from "./types.ts";

export const algebra = {
  quadratic: {
    title: ["Khôi phục parabol từ bảng số", "Recover a parabola from a table"],
    reasoning: [
      "Với $f(x)=ax^2+bx+c$, lấy hiệu hai giá trị cách nhau $h$ được $2ahx+ah^2+bh$. Lấy hiệu lần nữa với cùng bước, các hạng không chứa $x$ triệt tiêu. Hiệu bậc hai bằng $2ah^2$.",
      "For $f(x)=ax^2+bx+c$, subtract values one step $h$ apart to get $2ahx+ah^2+bh$. Difference again with the same step. The constant terms cancel, leaving $2ah^2$."],
    example: [
      "Tại $x=0,1,2$, ta đọc được $3,6,13$. Hai hiệu là 3 và 7 nên $2a=4$. Vì $c=3$ và $a+b+c=6$, ta có $f(x)=2x^2+x+3$.",
      "At $x=0,1,2$ the readings are $3,6,13$. The differences are 3 and 7, so $2a=4$. Since $c=3$ and $a+b+c=6$, we get $f(x)=2x^2+x+3$."],
    caution: ["Chỉ dùng công thức trên khi các hoành độ cách đều. Ba điểm xác định mô hình nhưng chưa chứng minh dữ liệu sau đó tuân theo mô hình.", "Use equal steps. Three points determine the model but cannot guarantee it will fit future data."],
    exercises: [
      problem(3, ["Một hàm bậc hai có giá trị 1, 5, 15 tại 0, 1, 2. Tìm $a$.", "A quadratic takes values 1, 5, 15 at 0, 1, 2. Find $a$."], ["Trừ hai hiệu liên tiếp.", "Subtract the two successive differences."], "$2a=(15-5)-(5-1)=6$, $a=3$."),
      problem(-2, ["Tại 0, 2, 4, hàm bậc hai nhận 5, 9, −3. Tìm $a$.", "At 0, 2, 4 a quadratic takes values 5, 9, −3. Find $a$."], ["Bước bằng 2 nên chia hiệu bậc hai cho 8.", "The step is 2. Divide the second difference by 8."], "$a=(-12-4)/(2\\cdot 2^2)=-2$."),
    ],
  },
  ineq: {
    title: ["Cái giá của sự mất cân bằng", "Quantifying the cost of imbalance"],
    reasoning: [
      "Hai cạnh hình chữ nhật có tổng $2m$. Viết chúng thành $m+d$ và $m-d$. Diện tích bằng $m^2-d^2$, nên so với hình vuông cùng chu vi, phần diện tích mất đi đúng bằng $d^2$.",
      "Two sides of a rectangle sum to $2m$. Write them as $m+d$ and $m-d$. Its area is $m^2-d^2$, so the loss against a square of equal perimeter is exactly $d^2$."],
    example: ["Chu vi 40 m cho $m=10$. Hai cạnh 13 m và 7 m có $d=3$. Diện tích 91 m² kém mức tối đa 9 m².", "With perimeter 40 m, $m=10$. Sides 13 m and 7 m give $d=3$. The area of 91 m² falls 9 m² short of the maximum."],
    caution: ["Độ lệch $d$ chỉ bằng nửa hiệu hai cạnh. Muốn đạt dấu bằng, hình vuông phải thỏa mọi ràng buộc.", "The offset $d$ is half the side difference. Equality requires the square to satisfy all constraints."],
    exercises: [
      problem(16, ["Hai cạnh lệch 8 m. So với hình vuông cùng chu vi, mất bao nhiêu m²?", "The sides differ by 8 m. How many square metres are lost against the equal-perimeter square?"], ["Tìm nửa hiệu.", "Find half the difference."], "$d=8/2=4$, $d^2=16$."),
      problem(96, ["Chu vi 40 m, một cạnh ít nhất 12 m. Diện tích lớn nhất (m²)?", "Perimeter 40 m, one side at least 12 m. Maximum area in m²?"], ["Chọn độ lệch nhỏ nhất được phép.", "Choose the smallest feasible offset."], "$d_{min}=12-10=2$, $S_{max}=100-4=96$."),
    ],
  },
  exp: {
    title: ["Hai lần thay đổi có triệt tiêu nhau?", "Do two changes cancel out?"],
    reasoning: [
      "Với giá trị dương, mỗi lần thay đổi nhân giá trị cũ với một hệ số dương. Logarit biến tích thành tổng. Muốn trở về ban đầu thì tổng logarit các hệ số phải bằng 0.",
      "Each change multiplies a positive value by a positive factor. Logarithms turn products into sums. Returning to the initial value requires the sum of log factors to be zero."],
    example: ["Giảm 20% còn hệ số 0,8. Hệ số phục hồi là $1/0.8=1.25$, tức tăng 25%. Quả vậy $\\ln(0.8)+\\ln(1.25)=0$.", "A 20% fall leaves a factor of 0.8. Recovery requires $1/0.8=1.25$, a 25% gain. Indeed $\\ln(0.8)+\\ln(1.25)=0$."],
    caution: ["Hai tỉ lệ dùng hai giá trị gốc khác nhau. Mất 100% thì không còn cơ số dương để tính tỉ số phục hồi.", "The percentages have different bases. After a 100% loss there is no positive starting value for a recovery ratio."],
    exercises: [
      problem(60, ["Tăng 20% rồi giảm 50%. Còn bao nhiêu phần trăm ban đầu?", "After a 20% gain and a 50% fall, what percentage remains?"], ["Nhân các hệ số.", "Multiply the factors."], "$100\\cdot 1.2\\cdot 0.5=60$."),
      problem(3, ["Sau khi giảm 87,5%, cần nhân đôi mấy lần để phục hồi?", "After an 87.5% loss, how many doublings restore the original?"], ["Giải $0.125\\cdot 2^n=1$.", "Solve $0.125\\cdot 2^n=1$."], "$2^n=8$, $n=\\log_2 8=3$."),
    ],
  },
  sequence: {
    title: ["Dời gốc để tìm trạng thái cân bằng", "Shift the origin to find equilibrium"],
    reasoning: [
      "Với $u_{n+1}=qu_n+b$ và $q\\ne1$, tìm $L=qL+b$. Trừ hai đẳng thức được $u_{n+1}-L=q(u_n-L)$. Khoảng lệch có dấu tạo thành cấp số nhân.",
      "For $u_{n+1}=qu_n+b$ with $q\\ne1$, solve $L=qL+b$. Subtract to get $u_{n+1}-L=q(u_n-L)$. The signed deviations form a geometric sequence."],
    example: ["Mỗi giờ bể giữ 80% nước rồi nhận 6 lít. Mức cân bằng là 30 lít. Từ 10 lít, sau hai giờ có $30-20\\cdot 0.8^2=17.2$ lít.", "A tank retains 80% of its water each hour, then receives 6 litres. Equilibrium is 30 litres. Starting at 10, after two hours it holds $30-20\\cdot 0.8^2=17.2$ litres."],
    caution: ["Có điểm cố định chưa chắc hội tụ. Với $q=-1$, độ lệch khác 0 cứ đổi dấu mà giữ độ lớn.", "A fixed point does not ensure convergence. When $q=-1$, a nonzero deviation merely alternates signs."],
    exercises: [
      problem(16, ["Tìm điểm cố định của $u_{n+1}=0.75u_n+4$.", "Find the fixed point of $u_{n+1}=0.75u_n+4$."], ["Đặt hai số hạng bằng nhau.", "Set successive terms equal."], "$0.25L=4$, $L=16$."),
      problem(7, ["Cho $u_0=0$, $u_{n+1}=u_n/2+4$. Tính $u_3$.", "Given $u_0=0$, $u_{n+1}=u_n/2+4$, find $u_3$."], ["Độ lệch so với 8 giảm một nửa mỗi bước.", "The deviation from 8 halves each step."], "$u_3=8+(0-8)/2^3=7$."),
    ],
  },
  trig: {
    title: ["Hai dao động cùng tần số", "Combining oscillations of equal frequency"],
    reasoning: [
      "Khai triển $R\\sin(x+\\varphi)$ cho hệ số của $\\sin x$ và $\\cos x$ lần lượt là $R\\cos \\varphi$ và $R\\sin \\varphi$. Bình phương rồi cộng cho $R^2=a^2+b^2$ khi hai hệ số là $a,b$.",
      "Expand $R\\sin(x+\\varphi)$. The coefficients of $\\sin x$ and $\\cos x$ are $R\\cos \\varphi$ and $R\\sin \\varphi$. If these are $a,b$, squaring and adding gives $R^2=a^2+b^2$."],
    example: ["Với $3\\sin x-4\\cos x$, chọn $\\cos \\varphi=3/5$ và $\\sin \\varphi=-4/5$. Biểu thức đạt 5 khi $x+\\varphi=\\pi/2$.", "For $3\\sin x-4\\cos x$, choose $\\cos \\varphi=3/5$ and $\\sin \\varphi=-4/5$. The expression reaches 5 when $x+\\varphi=\\pi/2$."],
    caution: ["Nếu giới hạn miền của $x$, pha đạt đỉnh có thể nằm ngoài miền. Hai tần số khác nhau cũng không ghép được theo cách này.", "A restricted domain may exclude the peak phase. Different frequencies cannot be combined this way either."],
    exercises: [
      problem(13, ["Tìm biên độ của $5\\sin x+12\\cos x$.", "Find the amplitude of $5\\sin x+12\\cos x$."], ["Tính độ dài vectơ hệ số.", "Take the length of the coefficient vector."], "$R=\\sqrt{25+144}=13$."),
      problem(3, ["Giá trị lớn nhất của $3\\sin x-4\\cos x$ trên $[0,\\pi/2]$?", "Maximum of $3\\sin x-4\\cos x$ on $[0,\\pi/2]$?"], ["Trên đoạn này, sin tăng còn cos giảm.", "Sine increases and cosine decreases here."], "$3\\sin x-4\\cos x\\le3\\cdot 1-4\\cdot 0=3$ ($x=\\pi/2$)."),
    ],
  },
} satisfies Record<string, Extension>;
