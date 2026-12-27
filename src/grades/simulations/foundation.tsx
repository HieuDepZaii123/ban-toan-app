import { lab, type Labs } from "./lab.tsx";
import { angle, bars, counters, face, places, polygon, rectangle, ruler, strip, text } from "./pictures.tsx";

import { Dot, Line } from "../../simulations/Marks.tsx";
import { clay, teal, series } from "../../simulations/plot.ts";

const sum = "Tổng|Sum",
  diff = "Hiệu|Difference",
  value = "Giá trị|Value",
  area = "Diện tích|Area";
const digit = "Chữ số|Digit",
  height = "Chiều cao|Height";
const roman = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
const romanNumeral = (n: number) => (
  <>
    {text(200, 65, roman[n]!, 30)}
    <g transform="translate(0 55) scale(1 .74)">{counters(n, 12, 6)}</g>
  </>
);
function triangleLines(h: number, mode: "median" | "angle" | "bisector" | "height") {
  // Isosceles base of length 8. y is measured from the base.
  const side = Math.hypot(4, h);
  const apex: [number, number] = [200, 210 - 19 * h];
  const y =
    mode === "median"
      ? h / 3
      : mode === "angle"
        ? (4 * h) / (4 + side)
        : mode === "bisector"
          ? (h * h - 16) / (2 * h)
          : 16 / h;
  const center: [number, number] = [200, 210 - 19 * y];
  return (
    <>
      <path d={"M124 210 L276 210 L200 " + apex[1] + " Z"} fill={teal} fillOpacity=".1" stroke={teal} strokeWidth={2} />
      <Line from={apex} to={[200, 210]} dash="5 4" />
      {[-1, 1].map((sign) => {
        const base: [number, number] = [200 + 76 * sign, 210];
        const mid: [number, number] = [200 - 38 * sign, 210 - 9.5 * h];
        const ratio = mode === "angle" ? 8 / (8 + side) : 32 / (side * side);
        const foot: [number, number] = [200 - 76 * sign * (1 - ratio), 210 - 19 * h * ratio];
        return (
          <Line
            key={sign}
            from={mode === "bisector" ? mid : base}
            to={mode === "bisector" ? center : mode === "median" ? mid : foot}
            color={clay}
          />
        );
      })}
      <Dot at={center} r={5} color={clay} />
      {text(200, 231, "8")}
    </>
  );
}
export const foundation: Labs = {
  "1/so-11-20": lab(
    "Số chấm|Dots",
    [11, 20, 12, 18],
    "Thêm vào 10|Beyond ten",
    (n) => n - 10,
    "# − 10",
    "Đếm hai hàng chấm, mỗi hàng có mười chỗ.|Count two rows of ten spaces.",
    (n) => counters(n, 20, 10),
  ),
  "1/cong-tru-20": lab(
    "Thêm|Add",
    [1, 8, 2, 6],
    sum,
    (n) => 12 + n,
    "12 + #",
    "Có 12 hạt. Thêm mấy hạt để được 18?|Start with 12 beads. How many make 18?",
    (_, v) => counters(v, 20, 10),
  ),
  "1/khoi-hop-lap-phuong": lab(
    "Số tầng|Layers",
    [1, 3, 1, 3],
    "Số tầng còn thiếu|Layers still needed",
    (n) => 3 - n,
    "3 − #",
    "Đáy có 3 hàng, mỗi hàng 3 khối. Xếp cao mấy tầng để thành khối lập phương?|Stack layers of 3 by 3 cubes. When is the stack a cube?",
    (n) => (
      <>
        {series(n).map((j) => (
          <g key={j} transform={"translate(0 " + -30 * j + ")"}>
            {series(3).map((i) => (
              <g key={i} transform={"translate(" + (139 + 30 * i) + " 169)"}>
                <rect width={30} height={30} stroke={teal} fill="white" />
                <path d="M0 0l36 -21h30L30 0Z M30 0l36 -21v30L30 30Z" stroke={teal} fill="#c4e9e1" />
                <path d="M12 -7h30v30 M24 -14h30v30" stroke={teal} fill="none" />
              </g>
            ))}
          </g>
        ))}
      </>
    ),
  ),
  "1/dai-ngan": lab(
    "Băng giấy A|Strip A",
    [2, 10, 3, 5],
    "Chênh lệch|Difference",
    (n) => Math.abs(n - 5),
    "|# − 5|",
    "So sánh băng A với băng B dài 5 ô. Khi nào bằng nhau?|Compare A with the five-square strip B. When are they equal?",
    (n) => (
      <>
        {strip(n, 10, 36)}
        {strip(5, 10, 147)}
      </>
    ),
  ),
  "1/vi-tri": lab(
    "Ô từ trái sang|Place from left",
    [1, 5, 2, 4],
    "Ô từ phải sang|Place from right",
    (n) => 6 - n,
    "6 − #",
    "Tìm chấm cam thứ hai từ phải sang.|Place the orange dot second from the right.",
    (n) => (
      <>
        {series(5).map((i) => (
          <Dot key={i} at={[80 + i * 60, 120]} r={17} color={n === i + 1 ? clay : teal} />
        ))}
      </>
    ),
  ),
  "2/duong-thang-cong": lab(
    "Độ nâng ở giữa|Midpoint rise",
    [0, 5, 3, 0],
    "Cao độ giữa|Midpoint height",
    (n) => n + 1,
    "1 + #",
    "Hạ điểm giữa đến khi đường cong thành đường thẳng.|Lower the middle until the curve becomes a straight line.",
    (n) => (
      <>
        <path d={"M40 190 Q200 " + (190 - 60 * n) + " 360 190"} stroke={teal} strokeWidth={4} fill="none" />
        <Dot at={[200, 190 - 30 * n]} color={clay} />
      </>
    ),
  ),
  "2/ba-diem-thang-hang": lab(
    "Hàng của B|Row of B",
    [1, 7, 2, 4],
    "Số hàng lệch|Rows apart",
    (n) => Math.abs(4 - n),
    "|4 − #|",
    "Đưa B lên đường thẳng AC.|Move B onto line AC.",
    (n) => (
      <>
        <Line from={[65, 125]} to={[335, 125]} />
        <Dot at={[65, 125]} />
        <Dot at={[335, 125]} />
        <Dot at={[200, 225 - 25 * n]} color={clay} />
        {text(65, 105, "A")}
        {text(335, 105, "C")}
        {text(200, 210 - 25 * n, "B")}
      </>
    ),
  ),
  "2/ngay-thang": lab(
    "Ngày trong tháng|Day of month",
    [1, 24, 3, 15],
    "Ngày sau một tuần|One week later",
    (n) => n + 7,
    "# + 7",
    "Chọn ngày từ 1 đến 24 trong tháng có 31 ngày. Cùng thứ tuần sau là ngày nào?|Try dates up to the 24th of a 31-day month. Which date is a week later?",
    (n) => (
      <>
        {series(31).map((i) => (
          <g key={i} transform={"translate(" + (65 + 45 * (i % 7)) + " " + (33 + 44 * Math.floor(i / 7)) + ")"}>
            {(i + 1 === n || i + 1 === n + 7) && <circle r="19" fill={i + 1 === n ? clay : teal} opacity=".36" />}
            {text(0, 6, i + 1)}
          </g>
        ))}
      </>
    ),
  ),
  "3/cong-tru-100000": lab(
    "Số cộng|Addend",
    [1000, 60000, 12000, 27000, 1000],
    sum,
    (n) => 35000 + n,
    "35000 + #",
    "Cộng từng nghìn vào 35 000. Khi nào chữ số hàng chục nghìn đổi?|Add thousands to 35,000. When does the ten-thousands digit change?",
    (_, v) => places(v),
  ),
  "3/bieu-thuc-3": lab(
    "Số hộp|Boxes",
    [1, 10, 2, 6],
    value,
    (n) => 8 + 4 * n,
    "8 + 4 × #",
    "Mỗi hộp có 4 bút, ngoài hộp có 8 bút. Tính phép nào trước?|Four pens per box and eight loose pens. Which operation comes first?",
    (n) => bars([8, 4 * n]),
  ),
  "3/nhan-chia-100000": lab(
    "Số nhóm|Groups",
    [1, 8, 2, 5],
    "Tích|Product",
    (n) => 12036 * n,
    "12036 × #",
    "Mỗi nhóm có 12 036 vật. Chia tích cho số nhóm để kiểm tra.|Each group contains 12,036 items. Divide back to check.",
    (_, y) => places(y),
  ),
  "3/gap-giam": lab(
    "Số lần|Factor",
    [1, 6, 2, 4],
    "Số sau khi gấp|New number",
    (n) => 7 * n,
    "7 × #",
    "Gấp 7 lên vài lần. Làm sao trở về 7?|Multiply seven. How can you return to seven?",
    (_, y) => bars([7, y]),
  ),
  "3/goc-vuong-3": lab(
    "Góc (°)|Angle (°)",
    [30, 150, 45, 90, 15],
    "Độ lệch góc vuông (°)|Gap from right angle (°)",
    (n) => Math.abs(n - 90),
    "|# − 90|",
    "Xoay tia màu để hai tia tạo thành góc vuông.|Turn the ray to make a right angle.",
    (n) => angle(n),
  ),
  "3/hinh-chu-nhat-vuong": lab(
    "Chiều rộng|Width",
    [1, 7, 2, 5],
    "Chu vi|Perimeter",
    (n) => 2 * (n + 5),
    "2 × (# + 5)",
    "Một cạnh dài 5. Khi nào hình chữ nhật thành hình vuông?|One side is 5. When does the rectangle become a square?",
    (n) => rectangle(n * 24, 120),
  ),
  "3/dien-tich-3": lab(
    "Số cột|Columns",
    [1, 9, 2, 6],
    area,
    (n) => 4 * n,
    "4 × #",
    "Đếm ô vuông trong hình chữ nhật có bốn hàng.|Count the unit squares in four rows.",
    (n) => (
      <>
        {series(n * 4).map((i) => (
          <rect
            key={i}
            x={200 - n * 16 + (i % n) * 32}
            y={60 + 32 * Math.floor(i / n)}
            width={32}
            height={32}
            fill={teal}
            fillOpacity={0.15}
            stroke={teal}
          />
        ))}
      </>
    ),
  ),
  "3/thoi-gian-3": lab(
    "Phút sau 8 giờ|Minutes after 8",
    [0, 55, 10, 45, 5],
    "Phút đến 9 giờ|Minutes to 9",
    (n) => 60 - n,
    "60 − #",
    "Đọc kim phút rồi tính còn bao lâu đến 9 giờ.|Read the minute hand. How long until nine?",
    (n) => face(8 + n / 60),
  ),
  "3/khoi-luong-3": lab(
    "Khối lượng (kg)|Mass (kg)",
    [1, 9, 2, 6],
    "Gam|Grams",
    (n) => 1000 * n,
    "# × 1000",
    "Mỗi túi 1 kg tương ứng với bao nhiêu gam?|How many grams does each 1 kg bag add?",
    (_, y) => places(y),
  ),
  "3/dung-tich-3": lab(
    "Số cốc 250 ml|250 ml cups",
    [1, 8, 2, 4],
    "Tổng (ml)|Total (ml)",
    (n) => 250 * n,
    "250 × #",
    "Cần mấy cốc để được một lít?|How many cups fill one litre?",
    (n) => strip(n, 8),
  ),
  "3/nhiet-do": lab(
    "Nhiệt độ (°C)|Temperature (°C)",
    [20, 40, 24, 32],
    "Tăng so với 20°C|Rise above 20°C",
    (n) => n - 20,
    "# − 20",
    "Đọc thang nhiệt độ và so với 20°C.|Read the scale and compare with 20°C.",
    (n) => ruler(n, 20, 40, 20),
  ),
  "3/on-cong-ba-chu": lab(
    "Số thứ hai|Second number",
    [125, 425, 150, 275, 25],
    sum,
    (n) => 325 + n,
    "325 + #",
    "Quan sát khi hàng chục chuyển sang hàng trăm.|Watch tens carry into hundreds.",
    (_, y) => places(y),
  ),
  "3/on-tru-ba-chu": lab(
    "Số trừ|Subtrahend",
    [120, 620, 150, 350, 10],
    diff,
    (n) => 832 - n,
    "832 − #",
    "Bớt từng chục khỏi 832. Chữ số nào đổi?|Subtract tens from 832. Which digits change?",
    (_, y) => places(y),
  ),
  "3/so-sanh-hieu": lab(
    "Sách kệ A|Books on shelf A",
    [12, 40, 18, 28],
    diff,
    (n) => n - 12,
    "# − 12",
    "Kệ B có 12 cuốn. Kệ A nhiều hơn bao nhiêu?|Shelf B has 12 books. How many more are on A?",
    (n) => bars([n, 12]),
  ),
  "3/tim-phan-con-lai": lab(
    "Đã tặng|Given away",
    [0, 30, 8, 20],
    "Còn lại|Remaining",
    (n) => 30 - n,
    "30 − #",
    "Bắt đầu với 30 viên bi. Đếm phần còn màu.|Start with 30 marbles. Count the coloured ones.",
    (_, y) => counters(y, 30, 10),
  ),
  "3/tien-viet-3": lab(
    "Số tờ 5.000 đồng|5,000 VND notes",
    [1, 10, 2, 7],
    "Tiền (đồng)|Money (VND)",
    (n) => 5000 * n,
    "5000 × #",
    "Ghép các tờ 5.000 đồng để trả đủ 35.000 đồng.|Make 35,000 VND with 5,000 VND notes.",
    (n) => counters(n),
  ),
  "3/hai-buoc-3": lab(
    "Bút mỗi hộp|Pens per box",
    [3, 12, 5, 9],
    "Bút còn lại|Pens left",
    (n) => 3 * n - 4,
    "3 × # − 4",
    "Có ba hộp bút như nhau. Dùng 4 bút thì còn mấy bút?|There are three equal boxes. How many pens remain after using four?",
    (n) => bars([3 * n, 4, 3 * n - 4]),
  ),
  "3/tong-hai-o-3": lab(
    "Ô B|Cell B",
    [1, 20, 4, 12],
    sum,
    (n) => 8 + n,
    "8 + #",
    "Đọc hai cột để tính tổng.|Read both columns and add.",
    (n) => bars([8, n]),
  ),
  "3/chenh-lech-so-lieu": lab(
    "Cột B|Column B",
    [0, 20, 5, 14],
    "Chênh lệch|Gap",
    (n) => Math.abs(n - 10),
    "|# − 10|",
    "So sánh hai cột khi B thấp hơn và cao hơn A.|Compare B below and above A.",
    (n) => bars([10, n]),
  ),
  "4/chia-het-2-5": lab(
    "Số tự nhiên|Natural number",
    [10, 30, 13, 20],
    "Số dư khi chia 10|Remainder modulo 10",
    (n) => n % 10,
    "# mod 10",
    "Tìm chữ số tận cùng để chia hết cho cả 2 và 5.|Which final digit gives divisibility by both 2 and 5?",
    (n) => places(n),
  ),
  "4/chia-het-9-3": lab(
    digit,
    [0, 9, 2, 6],
    "Tổng chữ số|Digit sum",
    (n) => 3 + n,
    "1 + 2 + #",
    "Thay chữ số hàng đơn vị của 12□ để chia hết cho 9.|Complete 12□ so the number is divisible by nine.",
    (n) => places(120 + n),
  ),
  "4/bieu-thuc-chu-4": lab(
    "Giá trị a|Value of a",
    [1, 12, 3, 8],
    value,
    (n) => 5 * n + 2,
    "5 × # + 2",
    "Thay a trong 5a + 2. Khi a tăng 1 thì kết quả tăng bao nhiêu?|Substitute a in 5a + 2. How much does a unit step add?",
  ),
  "4/cong-thuc-chu-4": lab(
    "Cạnh a|Side a",
    [1, 8, 2, 6],
    "Chu vi|Perimeter",
    (n) => 4 * n,
    "4 × #",
    "Dùng công thức P = 4a cho hình vuông.|Use P = 4a for the square.",
    (n) => rectangle(20 * n, 20 * n),
  ),
  "4/kiem-dem-4": lab(
    "Số lần xuất hiện|Occurrences",
    [1, 20, 4, 15],
    "Nhóm đủ 5|Full groups of five",
    (n) => Math.floor(n / 5),
    "⌊# ÷ 5⌋",
    "Kiểm đếm theo hàng, mỗi hàng năm chấm.|Count complete rows of five.",
    (n) => counters(n, 20),
  ),
  "5/khai-niem-thap-phan": lab(
    "Số phần mười|Tenths",
    [0, 10, 3, 7],
    "Số thập phân|Decimal",
    (n) => n / 10,
    "# ÷ 10",
    "Đọc phần tô màu dưới dạng số thập phân.|Read the coloured part as a decimal.",
    (n) => strip(n, 10),
  ),
  "5/hang-thap-phan": lab(
    digit,
    [0, 9, 2, 7],
    "Số thập phân|Decimal",
    (n) => 3.4 + n / 100,
    "3.4 + # ÷ 100",
    "Thay chữ số hàng phần trăm trong 3,4□.|Change the hundredths digit in 3.4□.",
    (n) => (
      <>
        {text(200, 70, "3 + 4/10 + " + n + "/100", 24)}
        {strip(n, 10, 125)}
      </>
    ),
  ),
  "5/hinh-tru-5": lab(
    "Chiều cao (cm)|Height (cm)",
    [2, 10, 4, 8],
    "So với đường kính 6 cm|Difference from diameter 6 cm",
    (n) => n - 6,
    "# − 6",
    "Thay chiều cao hình trụ. Hai đáy tròn thay đổi thế nào?|Vary cylinder height. Do the two circular bases change?",
    (n) => (
      <>
        <path d={"M146 195v-" + 16 * n + "h108v" + 16 * n} stroke={teal} fill={teal} fillOpacity=".12" />
        {[195, 195 - 16 * n].map((y) => (
          <ellipse key={y} cx={200} cy={y} rx={54} ry={18} stroke={teal} fill={teal} fillOpacity={0.2} />
        ))}
      </>
    ),
  ),
  "5/hinh-cau-5": lab(
    "Bán kính|Radius",
    [1, 9, 2, 5],
    "Đường kính|Diameter",
    (n) => 2 * n,
    "2 × #",
    "Kéo bán kính để quan sát đường kính qua tâm quả cầu.|Vary the radius and watch the diameter through the centre.",
    (n) => (
      <>
        <circle cx={200} cy={120} r={11 * n} fill={teal} fillOpacity={0.12} stroke={teal} />
        <ellipse cx={200} cy={120} rx={11 * n} ry={3 * n} fill="none" stroke={teal} />
        <Line from={[200 - 11 * n, 120]} to={[200 + 11 * n, 120]} color={clay} />
        <Dot at={[200, 120]} />
      </>
    ),
  ),
  "6/tap-hop-6": lab(
    "Cận trên n|Upper bound n",
    [2, 12, 5, 10],
    "Số phần tử chẵn|Even elements",
    (n) => Math.floor(n / 2),
    "⌊# ÷ 2⌋",
    "Liệt kê số chẵn trong tập {1, …, n}.|List the even numbers in {1, …, n}.",
    (n) => (
      <>
        {text(
          200,
          127,
          "{ " +
            series(Math.floor(n / 2))
              .map((i) => 2 * i + 2)
              .join(", ") +
            " }",
          22,
        )}
        {text(200, 185, "n = " + n)}
      </>
    ),
  ),
  "6/ghi-so-6": lab(
    "Số tự nhiên|Natural number",
    [1, 12, 3, 9],
    "Khoảng cách tới 10|Distance to ten",
    (n) => Math.abs(n - 10),
    "|# − 10|",
    "Đọc số La Mã. Vì sao IX viết I trước X?|Read the Roman numeral. Why does I precede X in IX?",
    romanNumeral,
  ),
  "6/hinh-deu-ba-6": lab(
    "Số cạnh|Sides",
    [3, 6, 3, 6],
    "Tổng góc trong (°)|Interior angle sum (°)",
    (n) => 180 * (n - 2),
    "(# − 2) × 180°",
    "So sánh các đa giác đều từ tam giác đến lục giác.|Compare regular polygons from a triangle to a hexagon.",
    (n) => polygon(n),
  ),
  "6/hinh-thang-can-6": lab(
    "Đáy nhỏ|Short base",
    [2, 10, 4, 8],
    area,
    (n) => 3 * (12 + n),
    "(12 + #) × 6 ÷ 2",
    "Giữ chiều cao 6 và đáy lớn 12. Hai cạnh bên còn bằng nhau không?|Fix height 6 and longer base 12. Do the legs stay equal?",
    (n) => (
      <path
        d={"M68 190H332L" + (200 + n * 11) + " 58H" + (200 - n * 11) + "Z"}
        fill={teal}
        fillOpacity={0.2}
        stroke={teal}
        strokeWidth={3}
      />
    ),
  ),
  "6/binh-hanh-thoi-6": lab(
    "Độ lệch ngang|Horizontal offset",
    [0, 8, 1, 6],
    "Cạnh bên|Side length",
    (n) => Math.hypot(n, 8),
    "√(#² + 8²)",
    "Đáy bằng 10 và chiều cao 8. Khi nào được hình thoi?|Base 10 and height 8. Which offset makes a rhombus?",
    (n) => rectangle(160, 128, 16 * n),
  ),
  "6/doi-xung-tam-6": lab(
    "Hoành độ A|A coordinate",
    [-5, 5, 1, -3],
    "Hoành độ A′|A′ coordinate",
    (n) => -n,
    "−1 × #",
    "Lấy đối xứng qua gốc 0. Trung điểm của A và A′ ở đâu?|Reflect about zero. Where is the midpoint?",
    (n) => ruler(n, -5, 5, -n),
  ),
  "7/cong-tru-da-thuc-7": lab(
    "x|x",
    [-4, 4, 1, 3],
    sum,
    (n) => 3 * n + 1,
    "(#² + 2 × #) + (−#² + # + 1)",
    "Cộng x² + 2x và −x² + x + 1. Bậc nào bị triệt tiêu?|Add x² + 2x and −x² + x + 1. Which degree cancels?",
  ),
  "7/nhan-da-thuc-7": lab(
    "x|x",
    [-4, 4, 1, 3],
    "Tích|Product",
    (n) => n * n - 4,
    "(# − 2)(# + 2)",
    "Đối chiếu tích với hiệu hai bình phương.|Compare the product with a difference of squares.",
  ),
  "7/chia-da-thuc-7": lab(
    "x|x",
    [3, 10, 4, 8],
    "Thương|Quotient",
    (n) => n + 2,
    "(#² − 4)/(# − 2)",
    "Chia x² − 4 cho x − 2 với x > 2.|Divide x² − 4 by x − 2 for x > 2.",
  ),
  "7/bdt-tam-giac-7": lab(
    "Cạnh thứ ba|Third side",
    [1, 10, 3, 8],
    "Tổng hai cạnh trừ cạnh thứ ba|Margin",
    (n) => 9 - n,
    "4 + 5 − #",
    "Ba cạnh 4, 5, x lập thành tam giác khi 1 < x < 9. Thử hai đầu mút.|Sides 4, 5 and x form a triangle for 1 < x < 9. Try both endpoints.",
    (n) => bars([4, 5, n]),
  ),
  "7/goc-canh-doi-7": lab(
    "Góc đỉnh (°)|Apex angle (°)",
    [30, 120, 45, 90, 15],
    "Góc đáy (°)|Base angle (°)",
    (n) => (180 - n) / 2,
    "(180 − #) ÷ 2",
    "Trong tam giác cân, khi nào cạnh đáy dài nhất?|When is the base the longest side of an isosceles triangle?",
    (n) => (
      <path
        d={
          "M200 30l" +
          170 * Math.sin((n * Math.PI) / 360) +
          " " +
          170 * Math.cos((n * Math.PI) / 360) +
          "h-" +
          340 * Math.sin((n * Math.PI) / 360) +
          "Z"
        }
        fill="none"
        stroke={teal}
        strokeWidth="3"
      />
    ),
  ),
  "7/vuong-goc-xien-7": lab(
    "Độ lệch|Offset",
    [0, 8, 4, 0],
    "Độ dài|Length",
    (n) => Math.hypot(6, n),
    "√(6² + #²)",
    "So sánh các đường xiên với đường vuông góc dài 6.|Compare oblique segments with the perpendicular of length 6.",
    (n) => (
      <>
        <Line from={[70, 190]} to={[340, 190]} />
        <Line from={[100, 40]} to={[100, 190]} dash="4 3" />
        <Line from={[100, 40]} to={[100 + 25 * n, 190]} color={clay} />
      </>
    ),
  ),
  "7/trung-tuyen-7": lab(
    height,
    [5, 10, 6, 9],
    "Khoảng cách trọng tâm đến đáy|Centroid height",
    (n) => n / 3,
    "# ÷ 3",
    "Kéo đỉnh tam giác cân và quan sát giao điểm ba trung tuyến.|Move the apex and track the intersection of the medians.",
    (n) => triangleLines(n, "median"),
  ),
  "7/phan-giac-3-duong-7": lab(
    height,
    [5, 10, 6, 9],
    "Bán kính nội tiếp|Inradius",
    (n) => (4 * n) / (4 + Math.hypot(n, 4)),
    "4 × #/(4 + √(16 + #²))",
    "Thay đổi chiều cao và quan sát tâm đường tròn nội tiếp.|Vary the height and track the incentre.",
    (n) => triangleLines(n, "angle"),
  ),
  "7/trung-truc-3-duong-7": lab(
    height,
    [5, 10, 6, 9],
    "Độ cao tâm ngoại tiếp|Circumcentre height",
    (n) => (n * n - 16) / (2 * n),
    "(#² − 16)/(2 × #)",
    "Tìm điểm cách đều ba đỉnh trên các đường trung trực.|Locate the point equidistant from the vertices on the perpendicular bisectors.",
    (n) => triangleLines(n, "bisector"),
  ),
  "7/duong-cao-3-duong-7": lab(
    height,
    [5, 10, 6, 8],
    "Độ cao trực tâm|Orthocentre height",
    (n) => 16 / n,
    "16 ÷ #",
    "Theo dõi giao điểm ba đường cao khi đỉnh lên cao.|Track the orthocentre as the apex rises.",
    (n) => triangleLines(n, "height"),
  ),
  "7/thu-thap-du-lieu-7": lab(
    "Phiếu chọn A|Votes for A",
    [0, 20, 4, 15],
    "Tần số tương đối A (%)|A frequency (%)",
    (n) => 5 * n,
    "100 × # ÷ 20",
    "Chia 20 phiếu vào hai nhóm A và B. Tỉ lệ chọn A thay đổi thế nào?|Sort 20 votes into A and B. How does the share of A change?",
    (n) => bars([n, 20 - n]),
  ),
};
