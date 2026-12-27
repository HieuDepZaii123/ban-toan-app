import { lab, type Labs } from "./lab.tsx";
import { angle, bars, circle, pie, rectangle } from "./pictures.tsx";
import { curve, planePoint } from "./graphs.tsx";
import { clay, teal, rad } from "../../simulations/plot.ts";
import { Line, Dot } from "../../simulations/Marks.tsx";

const x = "x|x",
  a = "Tham số a|Parameter a",
  d = "Khoảng cách|Distance",
  deg = "Góc (°)|Angle (°)",
  r = "Bán kính|Radius";
const n = "Số hạng thứ n|Index n",
  val = "Giá trị|Value",
  h = "Chiều cao|Height",
  area = "Diện tích|Area";
const cos = (t: number) => Math.cos(rad * t),
  sin = (t: number) => Math.sin(rad * t);
const vertex = (t: number) => (t - 2) ** 2;
const flight = (t: number) => t * (8 - t);
const ellipse = (a: number, b: number) => (
  <>
    <ellipse cx={200} cy={120} rx={14 * a} ry={14 * b} stroke={teal} fill="none" strokeWidth="3" />
    {[-1, 1].map((k) => (
      <Dot key={k} at={[200 + 14 * k * Math.sqrt(a * a - b * b), 120]} color={clay} />
    ))}
  </>
);
const amplitude = (t: number) => 3 * sin(t) + 4 * cos(t);
export const algebra: Labs = {
  "10/menh-de-luong-tu": lab(
    "Số tự nhiên n|Natural number n",
    [0, 8, 3, 0],
    "n² − n|n² − n",
    (t) => t * t - t,
    "#² − #",
    "Mệnh đề n² > n có đúng với mọi số tự nhiên? Tìm phản ví dụ.|Does n² > n hold for every natural number? Find a counterexample.",
  ),
  "10/tap-xac-dinh": lab(
    x,
    [2, 11, 6, 2],
    "f(x)|f(x)",
    (t) => Math.sqrt(t - 2),
    "√(# − 2)",
    "Tìm đầu mút miền xác định của √(x − 2). Vì sao không thể kéo sang trái nữa?|Find the left endpoint for √(x − 2). Why stop there?",
  ),
  "10/chan-le": lab(
    x,
    [-4, 4, 1, -3],
    "f(−x)|f(−x)",
    (t) => t * t,
    "(−1 × #)²",
    "So sánh f(x) = x² với f(−x) tại hai điểm đối xứng.|Compare f(x) = x² and f(−x) at mirrored points.",
    (t) => curve(t, (u) => u * u, [-5, 5], [-1, 18], undefined, true),
  ),
  "10/tinh-tien-do-thi": lab(
    "Độ dời a|Shift a",
    [-3, 3, 0, 2],
    "f(0)|f(0)",
    (t) => t * t,
    "(0 − #)²",
    "Tịnh tiến y = x² thành y = (x − a)². Quan sát đỉnh và tung độ tại 0.|Shift y = x² to y = (x − a)². Watch the vertex and y-intercept.",
    (t) =>
      curve(
        0,
        (u) => (u - t) ** 2,
        [-6, 6],
        [-1, 12],
        (u) => u * u,
      ),
  ),
  "10/don-dieu-bac-hai": lab(
    x,
    [-2, 6, 0, 2],
    "f(x)|f(x)",
    vertex,
    "(# − 2)²",
    "Hàm số chuyển từ giảm sang tăng ở đâu?|Where does the function switch from decreasing to increasing?",
    (t) => curve(t, vertex, [-3, 7], [-2, 18]),
  ),
  "10/bpt-tham-so": lab(
    a,
    [-5, 5, -3, 0],
    "Giá trị nhỏ nhất|Minimum",
    (t) => t,
    "0² + #",
    "Khi nào x² + a ≥ 0 với mọi x? Theo dõi đỉnh.|When is x² + a ≥ 0 for all x? Track the vertex.",
    (t) => curve(0, (u) => u * u + t, [-4, 4], [-6, 9]),
  ),
  "10/vdc-bac-hai-10": lab(
    a,
    [-4, 4, 1, 4],
    "Tổng bình phương hai nghiệm|Sum of squared roots",
    (t) => t * t + 2,
    "#² + 2",
    "Với x² − ax − 1 = 0, dùng tổng a và tích −1 của hai nghiệm.|For x² − ax − 1 = 0, use the root sum a and product −1.",
  ),
  "10/doanh-thu-b2": lab(
    "Giá bán p|Price p",
    [0, 20, 4, 10],
    "Doanh thu|Revenue",
    (t) => t * (20 - t),
    "# × (20 − #)",
    "Lượng bán bằng 20 − p. Tìm giá cho doanh thu lớn nhất.|Demand is 20 − p. Maximise revenue.",
    (t) => rectangle(9 * t, 9 * (20 - t)),
  ),
  "10/quy-dao-b2": lab(
    "Thời gian (s)|Time (s)",
    [0, 8, 1, 4, 0.25],
    h,
    flight,
    "# × (8 − #)",
    "Theo dõi đường bay và xác định thời điểm đạt đỉnh.|Follow the flight and find the peak time.",
    (t) => curve(t, flight, [0, 8], [-1, 18]),
  ),
  "10/dinh-li-cosin": lab(
    deg,
    [15, 165, 30, 90, 15],
    "Cạnh đối diện|Opposite side",
    (t) => Math.sqrt(25 - 24 * cos(t)),
    "√(3² + 4² − 24 cos(#°))",
    "Đổi góc xen giữa hai cạnh 3 và 4. Khi nào cạnh thứ ba dài 5?|Vary the angle between sides 3 and 4. When is the third side 5?",
    (t) => (
      <path
        d={"M170 195 H330 L" + (170 + 120 * cos(t)) + " " + (195 - 120 * sin(t)) + " Z"}
        fill="none"
        stroke={teal}
        strokeWidth="3"
      />
    ),
  ),
  "10/dien-tich-heron": lab(
    "Đáy b|Base b",
    [1, 9, 2, 6],
    area,
    (t) => (t * Math.sqrt(25 - (t * t) / 4)) / 2,
    "# × √(25 − #²/4)/2",
    "Hai cạnh cùng dài 5. Thử công thức Heron với nửa chu vi 5 + b/2.|Two sides are 5. Check Heron’s formula with semiperimeter 5 + b/2.",
    (t) => (
      <path
        d={"M" + (200 - 16 * t) + " 205h" + 32 * t + "L200 " + (205 - 32 * Math.sqrt(25 - (t * t) / 4)) + "Z"}
        fill="none"
        stroke={clay}
        strokeWidth={3}
      />
    ),
  ),
  "10/quy-tac-vecto-mp": lab(
    "Độ dời dọc|Vertical move",
    [0, 8, 2, 4],
    "Độ dài tổng|Resultant length",
    (t) => Math.hypot(3, t),
    "√(3² + #²)",
    "Đi ngang 3 rồi đi dọc. So sánh với đi thẳng.|Move 3 horizontally then move vertically. Compare with the direct route.",
    (t) => planePoint(3, t, 8),
  ),
  "10/trung-diem-trong-tam": lab(
    "Hoành độ C|x of C",
    [-3, 9, 1, 6],
    "Hoành độ trọng tâm|Centroid x",
    (t) => (3 + t) / 3,
    "(0 + 3 + #)/3",
    "A(0,0), B(3,0), C(x,6). Theo dõi trọng tâm.|Track the centroid of A(0,0), B(3,0), C(x,6).",
    (t) => (
      <>
        <path d={"M130 200 H205 L" + (130 + 25 * t) + " 50Z"} fill="none" stroke={teal} strokeWidth={3} />
        <Dot at={[155 + (25 * t) / 3, 150]} color={clay} />
      </>
    ),
  ),
  "10/goc-hai-vt": lab(
    deg,
    [0, 180, 30, 90, 15],
    "Tích vô hướng|Dot product",
    (t) => 6 * cos(t),
    "2 × 3 × cos(#°)",
    "Hai vectơ dài 2 và 3. Tìm góc để tích vô hướng bằng 0.|For lengths 2 and 3, find the angle giving zero dot product.",
    (t) => angle(t, true),
  ),
  "10/dk-song-song-vuong": lab(
    a,
    [-5, 5, 3, -2],
    "Tích vô hướng|Dot product",
    (t) => t + 2,
    "1 × # + 2 × 1",
    "Tìm a để (1,2) vuông góc với (a,1).|Find a making (1,2) perpendicular to (a,1).",
  ),
  "10/vi-tri-hai-dt": lab(
    a,
    [-3, 4, -1, 2],
    "Hiệu hệ số góc|Slope difference",
    (t) => t - 2,
    "# − 2",
    "So sánh y = ax + 1 và y = 2x. Khi nào song song?|When are y = ax + 1 and y = 2x parallel?",
    (t) =>
      curve(
        0,
        (u) => t * u + 1,
        [-4, 4],
        [-6, 6],
        (u) => 2 * u,
      ),
  ),
  "10/goc-hai-dt": lab(
    "Hệ số góc|Slope",
    [0, 4, 0.5, 1, 0.25],
    "Góc với Ox (°)|Inclination (°)",
    (t) => Math.atan(t) / rad,
    "arctan(#) × 180/π",
    "So sánh độ dốc của đường thẳng với góc tạo bởi trục ngang.|Relate slope to the angle with the horizontal.",
    (t) => angle(Math.atan(t) / rad),
  ),
  "10/kc-hai-song-song": lab(
    "Hằng số c|Constant c",
    [-10, 10, -3, 5],
    d,
    (t) => Math.abs(t) / 5,
    "|#|/√(3²+4²)",
    "So sánh 3x + 4y = c với đường song song qua gốc.|Compare 3x + 4y = c with its parallel through the origin.",
    (t) =>
      curve(
        0,
        (u) => t / 4 - 0.75 * u,
        [-5, 5],
        [-5, 5],
        (u) => -0.75 * u,
      ),
  ),
  "10/lap-pt-dt": lab(
    "Hệ số góc m|Slope m",
    [-3, 3, -1, 2],
    "Tung độ tại x = 3|Value at x = 3",
    (t) => 3 * t + 1,
    "3 × # + 1",
    "Xoay đường thẳng qua (0,1) để đi qua (3,7).|Turn a line through (0,1) until it contains (3,7).",
    (t) => curve(3, (u) => t * u + 1, [-4, 4], [-11, 11]),
  ),
  "10/vtt-dt-tron": lab(
    d,
    [0, 8, 1, 5],
    "d − R|d − R",
    (t) => t - 5,
    "# − 5",
    "Dời đường thẳng tới khi vừa chạm đường tròn bán kính 5.|Move the line until it touches the circle of radius 5.",
    (t) => (
      <>
        {circle(65)}
        <Line from={[42, 124 - 13 * t]} to={[358, 124 - 13 * t]} color={clay} />
      </>
    ),
  ),
  "10/tiep-tuyen-tron": lab(
    "Khoảng cách đến tâm|Distance to centre",
    [5, 13, 6, 13],
    "Đoạn tiếp tuyến|Tangent length",
    (t) => Math.sqrt(t * t - 25),
    "√(#² − 5²)",
    "Từ điểm ngoài, kẻ tiếp tuyến tới đường tròn bán kính 5.|Draw a tangent from an external point to a circle of radius 5.",
    (t, v) => (
      <>
        <circle cx={115} cy={140} r={85} fill="none" stroke={teal} />
        <Line from={[115 + 17 * t, 140]} to={[115 + 425 / t, 140 - (85 * v) / t]} color={clay} />
      </>
    ),
  ),
  "10/hai-duong-tron": lab(
    "Khoảng cách hai tâm|Centre distance",
    [1, 10, 3, 7],
    "d − (R + r)|d − (R + r)",
    (t) => t - 7,
    "# − (4 + 3)",
    "Dời hai đường tròn bán kính 4 và 3 đến vị trí tiếp xúc ngoài.|Move circles of radii 4 and 3 to external tangency.",
    (t) => (
      <>
        <circle cx={107} cy={124} r={72} fill="none" stroke={teal} />
        <circle cx={107 + 18 * t} cy={124} r={54} fill="none" stroke={clay} />
      </>
    ),
  ),
  "10/duong-tron-3-diem": lab(
    r,
    [1, 9, 3, 7],
    "Hằng số tự do|Constant term",
    (t) => -t * t,
    "−1 × #²",
    "Đường tròn qua (r,0), (0,r), (−r,0) có dạng x² + y² + c = 0. Tìm c.|Find c in x² + y² + c = 0 through (r,0), (0,r), (−r,0).",
    (t) => (
      <>
        {circle(10 * t)}
        {[0, 90, 180].map((i) => (
          <Dot key={i} at={[180 + 10 * t * cos(i), 124 - 10 * t * sin(i)]} color={clay} />
        ))}
      </>
    ),
  ),
  "10/elip-tieu-diem": lab(
    "Bán trục lớn a|Semi-major axis a",
    [4, 10, 4, 5],
    "Khoảng cách từ tâm tới tiêu điểm|Focal offset",
    (t) => Math.sqrt(t * t - 9),
    "√(#² − 3²)",
    "Giữ b = 3. Hai tiêu điểm dịch chuyển thế nào?|Keep b = 3. Where do the foci move?",
    (t) => ellipse(t, 3),
  ),
  "10/hypebol-tieu-diem": lab(
    "Bán trục b|Semi-axis b",
    [1, 9, 2, 4],
    "Khoảng cách từ tâm tới tiêu điểm|Focal offset",
    (t) => Math.hypot(t, 3),
    "√(3² + #²)",
    "Với x²/9 − y²/b² = 1, so sánh tiêu điểm với đỉnh.|For x²/9 − y²/b² = 1, compare a focus with the vertex.",
  ),
  "10/parabol-chuan": lab(
    "Hệ số k|Coefficient k",
    [1, 12, 4, 8],
    "Tiêu cự từ đỉnh|Vertex to focus",
    (t) => t / 4,
    "# ÷ 4",
    "Với y² = kx, theo dõi tiêu điểm F(k/4,0).|Track focus F(k/4,0) of y² = kx.",
    (t) => (
      <>
        <path
          d={"M" + (120 + 500 / t) + " 20 Q" + (120 - 500 / t) + " 120 " + (120 + 500 / t) + " 220"}
          stroke={teal}
          fill="none"
          strokeWidth={3}
        />
        <Dot at={[120 + t * 5, 120]} color={clay} />
        <Line from={[120 - t * 5, 20]} to={[120 - t * 5, 220]} dash="4 4" />
      </>
    ),
  ),
  "10/lap-pt-conic": lab(
    "Bán trục nhỏ b|Semi-minor axis b",
    [1, 6, 2, 5],
    "Mẫu số dưới y²|Denominator of y²",
    (t) => t * t,
    "#²",
    "Viết phương trình elip tâm O với bán trục lớn bằng 7.|Write the ellipse centred at O with semi-major axis 7.",
    (t) => ellipse(7, t),
  ),
  "10/ung-dung-conic": lab(
    "Độ sâu (cm)|Depth (cm)",
    [5, 25, 8, 20],
    "Tiêu cự (cm)|Focal length (cm)",
    (t) => 400 / t,
    "80²/(16 × #)",
    "Chảo parabol đường kính 80 cm. Đặt đầu thu cách đỉnh bao xa?|Where should the receiver sit on an 80 cm parabolic dish?",
  ),
  "10/so-gan-dung-quy-tron": lab(
    "Giá trị đo|Reading",
    [10, 10.9, 10.2, 10.5, 0.1],
    "Sai số tuyệt đối|Absolute error",
    (t) => Math.abs(t - Math.round(t)),
    "|# − round(#)|",
    "Làm tròn đến hàng đơn vị. Khi nào sai số lớn nhất?|Round to the nearest integer. When is the error largest?",
  ),
  "10/so-trung-binh": lab(
    "Điểm thứ ba|Third score",
    [0, 10, 3, 9],
    "Điểm trung bình|Mean score",
    (t) => (12 + t) / 3,
    "(5 + 7 + #)/3",
    "Giữ hai điểm 5 và 7. Điểm cuối tác động thế nào?|Fix scores 5 and 7. How does the last score affect the mean?",
    (t) => bars([5, 7, t]),
  ),
  "10/so-ngoai-le": lab(
    "Quan sát x|Observation x",
    [6, 16, 8, 12],
    "Độ lệch so với ngưỡng|Gap from fence",
    (t) => t - 10,
    "# − (7 + 1.5 × (7 − 5))",
    "Với Q₁ = 5, Q₃ = 7, khi nào x vượt ngưỡng trên?|For Q₁ = 5 and Q₃ = 7, when does x cross the upper fence?",
    (t) => bars([5, 7, 10, t], ["Q₁", "Q₃", "F", "x"]),
  ),
  "10/vdc-xs-10": lab(
    "Số lần tung|Tosses",
    [1, 8, 2, 4],
    "P(ít nhất một mặt ngửa)|P(at least one head)",
    (t) => 1 - 2 ** -t,
    "1 − (1/2)^#",
    "Dùng biến cố đối khi tung đồng xu cân đối độc lập.|Use the complement for independent fair coin tosses.",
    (_, y) => pie(y),
  ),
  "11/pt-asin-bcos": lab(
    deg,
    [0, 360, 30, 90, 15],
    val,
    amplitude,
    "3 sin(#°) + 4 cos(#°)",
    "Tìm góc để 3 sin x + 4 cos x = 3.|Find an angle satisfying 3 sin x + 4 cos x = 3.",
    (t) => curve(t, amplitude, [0, 360], [-6, 6], () => 3),
  ),
  "11/pt-bac-hai-lg": lab(
    deg,
    [0, 180, 45, 30, 15],
    val,
    (t) => 2 * sin(t) ** 2 - sin(t),
    "2 sin²(#°) − sin(#°)",
    "Đặt u = sin x. Hai giá trị u nào cho 2u² − u = 0?|Set u = sin x. Which two values solve 2u² − u = 0?",
  ),
  "11/nghiem-trong-khoang": lab(
    "Cận phải (°)|Upper end (°)",
    [0, 720, 90, 540, 30],
    "Số nghiệm|Solutions",
    (t) => Math.floor(t / 180) + 1,
    "⌊#/180⌋ + 1",
    "Đếm nghiệm sin x = 0 trong đoạn từ 0 đến cận phải, kể cả hai đầu.|Count sin x = 0 solutions from zero to the endpoint, inclusive.",
  ),
  "11/gtln-lg": lab(
    deg,
    [0, 360, 30, 90, 15],
    val,
    (t) => 2 + 3 * sin(t),
    "2 + 3 sin(#°)",
    "Tìm cực đại của 2 + 3 sin x trong một chu kỳ.|Find the maximum of 2 + 3 sin x over one period.",
    (t) => curve(t, (u) => 2 + 3 * sin(u), [0, 360], [-2, 6]),
  ),
  "11/day-so-tq": lab(
    n,
    [1, 12, 2, 8],
    "uₙ|uₙ",
    (t) => 2 * t + 1,
    "2 × # + 1",
    "Bắt đầu từ 3 và cộng 2 mỗi bước. So với công thức tổng quát.|Start at 3 and add 2 per step. Check the explicit formula.",
  ),
  "11/tong-cap-so": lab(
    n,
    [1, 12, 2, 5],
    "Tổng Sₙ|Sum Sₙ",
    (t) => (t * (t + 1)) / 2,
    "# × (# + 1)/2",
    "Ghép số đầu và cuối để tính 1 + 2 + … + n.|Pair the ends to sum 1 + 2 + … + n.",
  ),
  "11/pt-mu-an-phu": lab(
    x,
    [-2, 3, 0, 2, 0.25],
    val,
    (t) => (2 ** t - 2) * (2 ** t - 4),
    "4^# − 6 × 2^# + 8",
    "Đặt u = 2ˣ để giải u² − 6u + 8 = 0. Tìm cả hai nghiệm x.|Use u = 2ˣ in u² − 6u + 8 = 0. Find both x values.",
  ),
  "11/bpt-log-dk": lab(
    x,
    [2, 17, 3, 9],
    "log₂(x − 1)|log₂(x − 1)",
    (t) => Math.log2(t - 1),
    "log₂(# − 1)",
    "Vì sao cần x > 1? Khi nào log₂(x − 1) ≥ 3?|Why require x > 1? When is log₂(x − 1) ≥ 3?",
  ),
  "11/ung-dung-mu-log": lab(
    "Số năm|Years",
    [0, 15, 2, 10],
    "Triệu đồng|Million VND",
    (t) => 10 * 1.05 ** t,
    "10 × 1.05^#",
    "Gửi 10 triệu với lãi kép 5% mỗi năm, không nộp thêm. Theo dõi số dư.|Track 10 million VND at 5% annual compound interest with no further deposits.",
  ),
  "11/so-sanh-mu-log": lab(
    x,
    [1, 12, 3, 8],
    "Hiệu|Difference",
    (t) => Math.log2(t) - 3,
    "log₂(#) − 3",
    "So sánh log₂ x với 3 bằng cách so sánh x với 2³.|Compare log₂ x with 3 by comparing x with 2³.",
  ),
};
