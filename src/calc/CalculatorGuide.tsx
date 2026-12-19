import { useRef } from "react";
import type { Lang } from "../lib/math.ts";
import type { CalcMode } from "./evaluate.ts";

type Props = {
  lang: Lang;
  mode: CalcMode;
  load: (expression: string) => void;
};

export function CalculatorGuide({lang, mode, load}: Props) {
  const guide = useRef<HTMLDetailsElement>(null);
  const say = (vi: string, en: string) => lang === "en" ? en : vi;
  const degrees = mode === "deg";
  const topics: { title: string; steps: string[]; examples?: [string,string][] }[] = [
    {
      title: say("Nhập biểu thức và tính tiếp", "Enter a calculation and continue"),
      steps: [
        say("Gõ bằng bàn phím hoặc bấm các phím trên màn hình. Nhấn = hoặc Enter để tính. Dùng ← để xóa một ký tự và Xóa để bắt đầu lại.", "Type or tap the keys. Press = or Enter to calculate. Use ← to delete one character or Clear to start over."),
        say("Viết 2*pi thay cho 2pi. Dùng dấu chấm trong số thập phân và dấu phẩy giữa các đối số. Chọn một đoạn rồi nhấn √ để lấy căn cả đoạn.", "Write 2*pi instead of 2pi. Use a decimal point and commas between arguments. Select part of the expression and tap √ to wrap it."),
        say("Sau khi tính được 14, nhập Ans*2 để được 28. Chọn một dòng Lịch sử để sửa và tính lại với Ans, ô nhớ và đơn vị góc hiện tại.", "After getting 14, enter Ans*2 to get 28. Select a History row to edit and recalculate using the current Ans, memory and angle unit."),
        say("Mũ kết hợp từ phải sang trái. -2^2 bằng −4, còn (-2)^2 bằng 4. Phím % chia cho 100. Để tăng 200 thêm 15%, nhân với (1+15%).", "Powers group from the right. -2^2 gives −4 and (-2)^2 gives 4. % divides by 100. To increase 200 by 15%, multiply by (1+15%)."),
      ],
      examples: [["2+3*4","14"],["2^3^2","512"],["200*(1+15%)","230"]],
    },
    {
      title: say("Góc, căn và logarit", "Angles, roots and logarithms"),
      steps: [
        say("Chọn DEG khi góc tính bằng độ hoặc RAD khi dùng radian. sin(30) ở DEG và sin(pi/6) ở RAD cùng cho 0.5. Ví dụ dưới đây theo chế độ đang chọn.", "Select DEG for degrees or RAD for radians. sin(30) in DEG and sin(pi/6) in RAD both give 0.5. These examples follow the current setting."),
        say("Trong Nhóm phím → Nâng cao, asin, acos và atan trả về góc. Dùng cbrt cho căn bậc ba và hypot cho cạnh huyền tam giác vuông.", "Under Keypad → Advanced, asin, acos and atan return angles. Use cbrt for cube roots and hypot for the hypotenuse of a right triangle."),
        say("ln dùng cơ số e, log dùng cơ số 10. Với logb(b,x), nhập cơ số b trước. Cần b > 0, b ≠ 1 và x > 0.", "ln uses base e and log uses base 10. In logb(b,x), enter the base first. Require b > 0, b ≠ 1 and x > 0."),
      ],
      examples: [[degrees ? "sin(30)" : "sin(pi/6)","0.5"],["cbrt(-27)","−3"],["hypot(3,4)","5"],["logb(2,8)","3"]],
    },
    {
      title: say("Số học và tổ hợp", "Numbers and counting"),
      steps: [
        say("Chọn 2 người trong 5 người. Dùng nCr nếu hai người cùng vai trò, nPr nếu chọn một đội trưởng và một đội phó. Cần số nguyên 0 ≤ r ≤ n.", "Pick 2 of 5 people. Use nCr for equal roles or nPr for a captain and a deputy. Use integers with 0 ≤ r ≤ n."),
        say("Nhập số rồi bấm n! để tính giai thừa từ 0! đến 170!. gcd tìm ƯCLN, lcm tìm BCNN và mod cho số dư không âm với số chia khác 0.", "Enter a number then tap n! for factorials from 0! to 170!. gcd gives the greatest common divisor, lcm the least common multiple and mod a nonnegative remainder for a nonzero divisor."),
      ],
      examples: [["nCr(5,2)","10"],["nPr(5,2)","20"],["5!","120"],["gcd(18,12)","6"],["mod(-7,3)","2"]],
    },
    {
      title: say("Thống kê và làm tròn", "Statistics and rounding"),
      steps: [
        say("Trong nhóm Thống kê, nhập danh sách cách nhau bằng dấu phẩy. sum tính tổng, mean tính trung bình, median tìm trung vị, min và max tìm hai đầu mút.", "Under Statistics, separate values with commas. Use sum for the total, mean for the average, median for the middle value, min and max for the extremes."),
        say("Chọn σ (sd) cho toàn bộ tổng thể hoặc s (stdev) cho mẫu từ hai giá trị. Phương sai tương ứng chia cho n hoặc n − 1 trước khi lấy căn.", "Choose σ (sd) for a population or s (stdev) for a sample of at least two values. Variance divides by n or n − 1 respectively before taking the square root."),
        say("Nhóm Làm tròn có floor để làm tròn xuống, ceil để làm tròn lên và round để lấy số nguyên gần nhất, khi hòa chọn số lớn hơn.", "Under Rounding, floor rounds down, ceil rounds up and round chooses the nearest integer, breaking ties upward."),
      ],
      examples: [["mean(2,4,9)","5"],["median(2,4,9)","4"],["sd(1,3)","1"],["stdev(1,2,3)","1"],["floor(-1.2)","−2"]],
    },
    {
      title: say("Lưu giá trị vào M, B, C, D", "Store values in M, B, C, D"),
      steps: [
        say("Tính 2 bằng phím =. Mở Bộ nhớ, chọn M và bấm Lưu Ans. Lặp lại với 1 và ô B. Thao tác này thay thế giá trị cũ trong từng ô.", "Calculate 2 with =. Open Memory, choose M and tap Store Ans. Repeat with 1 and B. This replaces each previous value."),
        say("Nhấn Chèn M hoặc gõ tên biến. Với hai ô trên, M*3+B cho 7. M+ và M− cộng hoặc trừ Ans vào ô đang chọn, kể cả khi đó là B, C hay D.", "Tap Insert M or type a variable. With these values, M*3+B gives 7. M+ and M− add or subtract Ans in the selected register, even B, C or D."),
        say("Xóa ô chỉ xóa biến đang chọn. Giá trị lưu trong trình duyệt trên thiết bị này. Ans giữ độ chính xác của kết quả trước khi làm tròn để hiển thị.", "Clear removes the selected register only. Values stay in this browser on this device. Ans keeps the numeric result before display rounding."),
      ],
    },
    {
      title: say("Vẽ đồ thị và đọc bảng giá trị", "Plot functions and read the table"),
      steps: [
        say("Bấm Vẽ đồ thị ↓. Nhập 2*x+1 vào f(x) và x^2 vào g(x). Nếu đã lưu M = 2 và B = 1, có thể dùng M*x+B. Nét liền là f, nét đứt là g.", "Tap Plot functions ↓. Enter 2*x+1 for f(x) and x^2 for g(x). If M = 2 and B = 1, use M*x+B instead. The solid line is f and the dashed line is g."),
        say("Ở khung mặc định, mở Bảng giá trị và chọn x = 2. Bạn sẽ thấy f(2) = 5 và g(2) = 4. Chạm vào đồ thị hoặc kéo thanh x để dò điểm khác.", "In the default view, open Value table and select x = 2. You will see f(2) = 5 and g(2) = 4. Tap the plot or move the x slider to trace another point."),
        say("Để lưu 5 mà không đổi hệ số, chọn ô C trong Bộ nhớ trước khi bấm f(x) → C tại x = 2. Nếu lưu vào biến đang dùng, đồ thị sẽ thay đổi theo.", "To save 5 without changing the coefficients, select C in Memory before tapping f(x) → C at x = 2. Storing into a variable used in the plot changes the curve."),
        say("Vẽ nhanh thay thế cả hai hàm. Thử a*x rồi kéo thanh a để đổi độ dốc. Dùng PNG để tải hình. Phép dò nghiệm và giao điểm là gần đúng, có thể bỏ sót tiếp điểm.", "A preset replaces both functions. Try a*x and move a to change the slope. Use PNG to download the plot. Approximate root and intersection searches can miss tangencies."),
      ],
    },
    {
      title: say("Đổi cơ số", "Convert number bases"),
      steps: [
        say("Mở Đổi cơ số bên dưới Lịch sử. Chọn Từ cơ số 10, Sang cơ số 2 và nhập 45 để nhận 101101. Chuyển đích sang 16 để nhận 2D.", "Open Base conversion below History. Set From base to 10 and To base to 2, then enter 45 to get 101101. Change the target to 16 to get 2D."),
        say("Chỉ nhập số nguyên không âm. Hệ 2 dùng 0 và 1, hệ 8 dùng 0 đến 7, hệ 16 dùng thêm A đến F.", "Use nonnegative integers only. Base 2 uses 0 and 1, base 8 uses 0 through 7, and base 16 also uses A through F."),
      ],
    },
    {
      title: say("Khi máy báo lỗi", "Troubleshooting"),
      steps: [
        say("Lỗi cú pháp thường do thiếu dấu * hoặc dấu đóng ngoặc. Chỉ dùng x và a trong phần đồ thị. Nếu ô nhớ trống, hãy lưu giá trị trước.", "For syntax errors, check for missing * or closing parentheses. Use x and a only in the plot. Store a value before using an empty register."),
        say("Không chia cho 0. sqrt cần số không âm, asin và acos cần đầu vào từ −1 đến 1. tan không xác định ở 90° + k·180° với k nguyên.", "Do not divide by zero. sqrt needs a nonnegative input, asin and acos need inputs from −1 to 1. tan is undefined at 90° + k·180° for integer k."),
        say("Nếu kết quả lượng giác khác dự kiến, kiểm tra DEG/RAD rồi nhấn = lại. Ngoài số nguyên an toàn, màn hình thường hiển thị tối đa 12 chữ số có nghĩa.", "For unexpected trig results, check DEG/RAD and press = again. Except for safe integers, the display normally shows up to 12 significant digits."),
      ],
    },
  ];

  return <details className="calc-help" ref={guide} style={{margin:"0 0 12px",maxWidth:"62ch",overflowWrap:"anywhere"}}>
    <summary>{say("Hướng dẫn sử dụng máy tính khoa học", "Scientific calculator guide")}</summary>
    <p>{say("Chọn một mục để xem hướng dẫn. Bấm ví dụ để thay biểu thức đang nhập, rồi nhấn = để tính.", "Open a topic. Tap an example to replace the current expression, then press = to calculate.")}</p>
    {topics.map(topic => <details key={topic.title} style={{borderTop:"1px solid var(--line)",paddingBlock:6}}>
      <summary>{topic.title}</summary>
      <ol style={{paddingInlineStart:"1.4em",lineHeight:1.6}}>
        {topic.steps.map(step => <li key={step} style={{marginBlock:8}}>{step}</li>)}
      </ol>
      <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
        {topic.examples?.map(([expr, result]) =>
          <button type="button" key={expr} className="text-btn" style={{minHeight:44}}
            onClick={() => {
              if (guide.current) guide.current.open = false;
              load(expr);
            }}>{expr} = {result}</button>)}
      </div>
    </details>)}
  </details>;
}
