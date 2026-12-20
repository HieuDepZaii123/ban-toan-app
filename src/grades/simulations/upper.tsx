import { lab, type Labs } from "./lab.tsx";
import { angle, bars, pie, polygon, ruler, text } from "./pictures.tsx";
import { box, curve, planePoint, venn } from "./graphs.tsx";
import { clay, rad, series, teal } from "../../simulations/plot.ts";
import { Dot, Line } from "../../simulations/Marks.tsx";

const x = "x|x";
const angleInput = "Góc (°)|Angle (°)";
const y = "y|y";
const p = "Xác suất|Probability";
const n = "Số hạng thứ n|Term index n";
const count = "Số cách|Ways";
const overlap = "Số phần tử chung|Overlap";
const distance = "Khoảng cách|Distance";
const sin = (u: number) => Math.sin(u * rad);
const cos = (u: number) => Math.cos(u * rad);
const sq = (u: number) => u * u;
const cubic = (u: number) => u ** 3 - 3 * u;

export const upper: Labs = {
  "10/menh-de-bai": lab(
    "Số tự nhiên n|Natural number n",
    [1, 12, 5, 8],
    "Số dư|Remainder",
    (u) => u % 2,
    "# mod 2",
    "Kiểm tra mệnh đề “n chia hết cho 2”. Số dư nào khiến nó đúng?|Test the statement “n is divisible by 2”. Which remainder makes it true?",
    (u) => (
      <>
        {series(u).map((i) => (
          <Dot key={i} at={[111 + Math.floor(i / 2) * 35, 87 + (i % 2) * 35]} r={13} color={i % 2 ? clay : teal} />
        ))}
        {text(200, 190, u + " mod 2 = " + (u % 2))}
      </>
    ),
  ),
  "10/phep-tap": lab(
    overlap,
    [0, 10, 2, 7],
    "Số phần tử hợp|Union size",
    (u) => 20 - u,
    "10 + 10 − #",
    "Mỗi tập có 10 phần tử. Đếm phần chung một lần trong hợp.|Each set contains 10 elements. Count the overlap only once.",
    (u) => venn(u),
  ),
  "10/bpt-hai": lab(
    x,
    [0, 8, 2, 5],
    "x + y|x + y",
    (u) => u + 3,
    "# + 3",
    "Giữ y = 3. Di chuyển điểm để kiểm tra x + y ≤ 8 trong góc phần tư thứ nhất.|Fix y = 3. Test x + y ≤ 8 in the first quadrant.",
    (u) => planePoint(u, 3, 8, true),
  ),
  "10/he-bpt": lab(
    x,
    [0, 10, 2, 7],
    "y lớn nhất|Largest y",
    (u) => 10 - u,
    "10 − #",
    "Chọn điểm cao nhất thỏa x ≥ 0, y ≥ 0, x + y ≤ 10 tại mỗi x.|Find the highest point satisfying x ≥ 0, y ≥ 0 and x + y ≤ 10 for each x.",
    (u, v) => planePoint(u, v, 10, true),
  ),
  "10/do-thi": lab(
    "Hoành độ đỉnh h|Vertex coordinate h",
    [-3, 3, -1, 0],
    "f(0)|f(0)",
    (u) => u * u - 1,
    "#² − 1",
    "Tịnh tiến đồ thị y = (x − h)² − 1 rồi đọc tung độ tại x = 0.|Translate y = (x − h)² − 1 and read its y-intercept.",
    (u) => curve(0, (t) => (t - u) ** 2 - 1, [-5, 5], [-2, 10]),
  ),
  "10/dau-tam-thuc": lab(
    x,
    [-4, 4, -3, 0],
    "f(x)|f(x)",
    (u) => u * u - 4,
    "#² − 4",
    "Hai nghiệm −2 và 2 chia trục thành ba khoảng. Kiểm tra dấu trên từng khoảng.|Test the sign on either side of the roots −2 and 2 and between them.",
    (u) => curve(u, (t) => t * t - 4, [-4, 4], [-5, 13]),
  ),
  "10/bpt-bac-hai": lab(
    x,
    [-3, 5, -2, 1],
    "f(x)|f(x)",
    (u) => (u + 1) * (u - 3),
    "(# + 1)(# − 3)",
    "Tìm miền (x + 1)(x − 3) ≤ 0 bằng vị trí dưới trục hoành.|Find where (x + 1)(x − 3) ≤ 0 using the x-axis.",
    (u) => curve(u, (t) => (t + 1) * (t - 3), [-3, 5], [-5, 13]),
  ),
  "10/quy-ve-bac-hai": lab(
    x,
    [0, 6, 1, 3],
    "x² − x − 6|x² − x − 6",
    (u) => u * u - u - 6,
    "#² − # − 6",
    "Giải √(x + 6) = x. Chỉ nhận nghiệm không âm sau khi bình phương.|Solve √(x + 6) = x. Keep only nonnegative roots after squaring.",
    (u) =>
      curve(
        u,
        (t) => Math.sqrt(t + 6),
        [0, 6],
        [0, 7],
        (t) => t,
      ),
  ),
  "10/gtlg": lab(
    angleInput,
    [0, 180, 30, 120, 15],
    "Cosin|Cosine",
    cos,
    "cos(#°)",
    "Hoành độ trên nửa đường tròn đơn vị đổi dấu ở đâu?|Where does the horizontal coordinate of the unit semicircle change sign?",
    (u) => angle(u, true),
  ),
  "10/dinh-li-sin": lab(
    "Góc A (°)|Angle A (°)",
    [15, 150, 30, 90, 15],
    "Cạnh a|Side a",
    (u) => 10 * sin(u),
    "10 sin(#°)",
    "Đường tròn ngoại tiếp có bán kính 5. So sánh dây cung ứng với hai góc bù nhau.|The circumradius is 5. Compare the chords for supplementary angles.",
    (u) => (
      <>
        <circle cx="200" cy="123" r="99" stroke={teal} fill="none" strokeWidth={2} />
        <Line
          from={[200 - 99 * sin(u), 123 - 99 * cos(u)]}
          to={[200 + 99 * sin(u), 123 - 99 * cos(u)]}
          color={clay}
          width={4}
        />
      </>
    ),
  ),
  "10/giai-tam-giac": lab(
    angleInput,
    [15, 165, 60, 90, 15],
    "Cạnh đối diện|Opposite side",
    (u) => Math.sqrt(25 - 24 * cos(u)),
    "√(25 − 24 cos(#°))",
    "Hai cạnh dài 3 và 4. Dùng định lí cosin khi thay đổi góc xen giữa.|Keep sides 3 and 4. Vary the included angle and apply the cosine rule.",
    (u) => (
      <path
        d={`M170 196h168L${170 + 126 * cos(u)} ${196 - 126 * sin(u)}Z`}
        stroke={teal}
        strokeWidth={3}
        fill={clay}
        fillOpacity=".14"
      />
    ),
  ),
  "10/tong-hieu": lab(
    "Hệ số k|Multiplier k",
    [0, 4, 1, 3],
    "Độ dài vectơ tổng|Resultant length",
    (u) => Math.hypot(2 * u, 3),
    "√((2 × #)² + 3²)",
    "Cộng k(2,0) với (0,3). Quan sát độ dài và hướng thay đổi.|Add k(2,0) to (0,3). Track magnitude and direction.",
    (u) => planePoint(2 * u, 3, 8),
  ),
  "10/duong-thang": lab(
    "Hệ số góc m|Slope m",
    [-3, 3, 2, -1],
    "y tại x = 2|y at x = 2",
    (u) => 2 * u + 2,
    "2 × # + 2",
    "Xoay đường thẳng y = mx + 2 quanh điểm cố định (0,2).|Rotate the line y = mx + 2 around (0,2).",
    (u) => curve(2, (t) => u * t + 2, [-4, 4], [-7, 11]),
  ),
  "10/ba-conic": lab(
    "Bán trục ngang a|Horizontal semiaxis a",
    [2, 6, 3, 5, 0.5],
    "Tiêu cự 2c|Focal distance 2c",
    (u) => 2 * Math.sqrt(u * u - 4),
    "2√(#² − 4)",
    "Giữ b = 2 của elip. Hai tiêu điểm di chuyển thế nào khi a tăng?|Keep the ellipse’s b = 2. Watch the foci as a increases.",
    (u, v) => (
      <>
        <ellipse cx="200" cy="124" rx={28 * u} ry="56" stroke={teal} fill="none" strokeWidth="3" />
        <Dot at={[200 - v * 14, 124]} />
        <Dot at={[200 + v * 14, 124]} />
      </>
    ),
  ),
  "10/quy-tac": lab(
    "Số áo|Shirts",
    [1, 8, 2, 6],
    count,
    (u) => 3 * u,
    "# × 3",
    "Có ba quần. Mỗi áo ghép được với bao nhiêu quần?|There are three pairs of trousers. Count the outfits for each shirt.",
    (u) => (
      <>
        {series(3 * u).map((i) => (
          <Dot key={i} at={[60 + Math.floor(i / 3) * 40, 60 + (i % 3) * 60]} r={12} color={i % 3 === 1 ? teal : clay} />
        ))}
      </>
    ),
  ),
  "10/hoan-vi": lab(
    "Số người|People",
    [2, 9, 3, 7],
    count,
    (u) => u * (u - 1),
    "# × (# − 1)",
    "Chọn hai người khác nhau làm đội trưởng và đội phó. Thứ tự quan trọng.|Choose a captain and a deputy. The order matters.",
  ),
  "10/hinh-hop-10": lab(
    "Chiều cao|Height",
    [1, 6, 2, 5],
    "Đường chéo|Space diagonal",
    (u) => Math.sqrt(25 + u * u),
    "√(3² + 4² + #²)",
    "Đáy hộp có kích thước 3 × 4. Ghép hai tam giác vuông để tính đường chéo.|Use two right triangles in a box with a 3 × 4 base to find its diagonal.",
    (u) => box(20 * u),
  ),
  "10/da-dien-10": lab(
    "Số cạnh đáy n|Base sides n",
    [3, 9, 4, 7],
    "Số cạnh lăng trụ|Prism edges",
    (u) => 3 * u,
    "2 × # + #",
    "Hai đáy như hình có 2n cạnh. Thêm n cạnh bên. Kiểm tra V − E + F = 2.|Two bases like this have 2n edges. Add n lateral edges. Check V − E + F = 2.",
    (u) => polygon(u),
  ),
  "10/sai-so": lab(
    "Số gần đúng|Approximation",
    [3, 3.3, 3.1, 3.14, 0.01],
    "Sai số tuyệt đối|Absolute error",
    (u) => Math.abs(Math.PI - u),
    "|π − #|",
    "Tìm số có hai chữ số thập phân gần π nhất.|Find the closest two-decimal approximation to π.",
    (u) => ruler(u, 3, 3.3, Math.PI),
  ),
  "10/trung-vi": lab(
    "Dữ liệu x|Observation x",
    [0, 10, 1, 6],
    "Trung vị|Median",
    (u) => Math.min(8, Math.max(3, u)),
    "median(1, 3, #, 8, 9)",
    "Sắp xếp 1, 3, x, 8, 9. Khi nào số ở giữa chính là x?|Sort 1, 3, x, 8, 9. When is x the middle value?",
    (u) =>
      bars(
        [1, 3, u, 8, 9].sort((a, b) => a - b),
        ["1", "2", "3", "4", "5"],
      ),
  ),
  "10/phuong-sai": lab(
    "Độ lệch d|Offset d",
    [0, 6, 1, 4],
    "Phương sai|Variance",
    (u) => (2 * u * u) / 3,
    "2 × #²/3",
    "Xét bộ 6 − d, 6, 6 + d. Vì sao trung bình giữ nguyên?|Consider 6 − d, 6, 6 + d. Why is the mean unchanged?",
    (u) => bars([6 - u, 6, 6 + u]),
  ),
  "10/bien-co-doi": lab(
    "P(A) (%)|P(A) (%)",
    [0, 100, 30, 85, 5],
    "P(Ā) (%)|P(Ā) (%)",
    (u) => 100 - u,
    "100 − #",
    "Phần cam là A. Biến cố đối gồm phần còn lại.|Orange represents A. The rest is its complement.",
    (u) => pie(u / 100),
  ),

  "11/goc-lg": lab(
    angleInput,
    [-360, 360, 30, 270, 15],
    "Sin|Sine",
    sin,
    "sin(#°)",
    "Quay theo hai chiều. Tìm các góc cùng tung độ trên đường tròn đơn vị.|Turn both ways. Find angles with the same vertical coordinate.",
    (u) => angle(u, true),
  ),
  "11/cong-thuc": lab(
    angleInput,
    [0, 180, 30, 45, 15],
    "Sin góc đôi|Double-angle sine",
    (u) => sin(2 * u),
    "2 sin(#°) cos(#°)",
    "Theo dõi sin(2x) khi x tăng từ 0° đến 180°.|Follow sin(2x) as x moves from 0° to 180°.",
    (u) => curve(u, (t) => sin(2 * t), [0, 180], [-1.2, 1.2]),
  ),
  "11/pt-lg": lab(
    angleInput,
    [0, 360, 60, 150, 15],
    "Sin|Sine",
    sin,
    "sin(#°)",
    "Tìm các giao điểm của y = sin x và y = 1/2 trong một vòng.|Find where y = sin x intersects y = 1/2 in one turn.",
    (u) => curve(u, sin, [0, 360], [-1.2, 1.2], () => 0.5),
  ),
  "11/cap-so": lab(
    n,
    [1, 8, 2, 5],
    "Số hạng cấp số nhân|Geometric term",
    (u) => 2 ** (u - 1),
    "2^(# − 1)",
    "Hai dãy bắt đầu từ 1. A cộng 2 mỗi bước, B nhân 2. Khi nào B vượt A?|Both start at 1. A adds 2 while B doubles. When does B overtake A?",
    (u, v) => bars([2 * u - 1, v]),
  ),
  "11/don-dieu": lab(
    n,
    [1, 20, 3, 10],
    "uₙ|uₙ",
    (u) => 1 - 1 / u,
    "1 − 1/#",
    "Dãy tăng nhưng không vượt 1. Khoảng cách đến 1 thay đổi ra sao?|This sequence increases but stays below 1. What happens to the gap?",
  ),
  "11/gh-ham": lab(
    x,
    [1, 3, 1.2, 2, 0.1],
    "Giá trị gần điểm khuyết|Extended value",
    (u) => u + 2,
    "# + 2",
    "Với x khác 2, (x² − 4)/(x − 2) = x + 2. Tại 2, chấm cho biết giới hạn.|For x ≠ 2, (x² − 4)/(x − 2) = x + 2. At 2 the dot marks the limit.",
    (u) => curve(u, (t) => t + 2, [1, 3], [2, 6]),
  ),
  "11/lien-tuc": lab(
    "f(1)|f(1)",
    [-1, 5, 4, 2],
    "Độ lệch khỏi giới hạn|Gap from limit",
    (u) => Math.abs(u - 2),
    "|# − 2|",
    "Giữ f(x) = x + 1 với x khác 1. Đặt chấm cam để nối liền đồ thị.|Keep f(x) = x + 1 away from 1. Place the orange point to restore continuity.",
    (u) => (
      <>
        <Line from={[56, 196]} to={[344, 52]} />
        <circle cx="200" cy="124" r="7" fill="var(--plot-bg)" stroke={teal} />
        <Dot at={[200, 124 - 28 * (u - 2)]} color={clay} r={6} />
      </>
    ),
  ),
  "11/phep-tinh-log": lab(
    "Số mũ k|Exponent k",
    [0, 7, 2, 5],
    "log₂(4 × 2ᵏ)|log₂(4 × 2ᵏ)",
    (u) => 2 + u,
    "log₂(4 × 2^#)",
    "So sánh logarit của tích với tổng hai logarit.|Compare the logarithm of a product with the sum of logarithms.",
  ),
  "11/ham-mu": lab(
    x,
    [-3, 3, 1, 2, 0.5],
    y,
    (u) => 2 ** u,
    "2^#",
    "Đọc x và y trên y = 2ˣ. Đảo vai trò hai tọa độ để tìm log₂ y.|Read x and y on y = 2ˣ. Reverse the coordinates to find log₂ y.",
    (u) => curve(u, (t) => 2 ** t, [-3, 3], [-1, 9]),
  ),
  "11/pt-log": lab(
    x,
    [1, 16, 2, 8],
    "log₂ x|log₂ x",
    Math.log2,
    "log₂(#)",
    "Giải log₂ x = 3 từ giao điểm với đường ngang.|Solve log₂ x = 3 at the intersection with the horizontal line.",
    (u) => curve(u, Math.log2, [1, 16], [-1, 5], () => 3),
  ),
  "11/dinh-nghia-dh": lab(
    "Bước h|Step h",
    [0.1, 2, 1.5, 0.1, 0.1],
    "Hệ số góc cát tuyến|Secant slope",
    (u) => 2 + u,
    "((1 + #)² − 1)/#",
    "Cho h tiến về 0. Cát tuyến qua (1,1) tiến tới tiếp tuyến nào?|Move h toward 0. Which tangent does the secant through (1,1) approach?",
    (u) => curve(1 + u, sq, [-1, 4], [-2, 10], (t) => 1 + (2 + u) * (t - 1)),
  ),
  "11/tich-thuong": lab(
    x,
    [-2, 2, 0, 1, 0.25],
    "Đạo hàm|Derivative",
    (u) => 3 * u * u + 1,
    "(#² + 1) + 2 × #²",
    "Xét f(x) = x(x² + 1). Kiểm tra quy tắc tích qua độ dốc tiếp tuyến.|Study f(x) = x(x² + 1). Check the product rule against the tangent.",
    (u, v) =>
      curve(
        u,
        (t) => t ** 3 + t,
        [-2, 2],
        [-11, 11],
        (t) => u ** 3 + u + v * (t - u),
      ),
  ),
  "11/dh-lg-mu": lab(
    "x (rad)|x (rad)",
    [-3, 3, 1, 0, 0.25],
    "Độ dốc|Slope",
    Math.cos,
    "cos(#)",
    "Di chuyển tiếp điểm trên y = sin x. Độ dốc thay đổi như thế nào?|Move along y = sin x and track the slope.",
    (u, v) => curve(u, Math.sin, [-3, 3], [-2, 2], (t) => Math.sin(u) + v * (t - u)),
  ),
  "11/cap-hai": lab(
    x,
    [-2, 2, -1, 0, 0.25],
    "f″(x)|f″(x)",
    (u) => 6 * u,
    "6 × #",
    "Dịch tiếp tuyến trên đồ thị x³. Chỗ nào đạo hàm cấp hai đổi dấu?|Slide the tangent along x³. Where does the second derivative change sign?",
    (u) =>
      curve(
        u,
        (t) => t ** 3,
        [-2, 2],
        [-9, 9],
        (t) => u ** 3 + 3 * u * u * (t - u),
      ),
  ),
  "11/song-song": lab(
    "Khoảng cách hai đáy|Base separation",
    [1, 6, 3, 5],
    "Khoảng cách hai mặt phẳng|Plane separation",
    (u) => u,
    "#",
    "Nâng mặt trên của hộp. Các cạnh tương ứng vẫn song song.|Lift the top of the box. Corresponding edges remain parallel.",
    (u) => box(u * 20),
  ),
  "11/vuong-goc": lab(
    "Chiều cao|Altitude",
    [1, 6, 3, 5],
    "Độ dài đường xiên|Slant length",
    (u) => Math.hypot(u, 4),
    "√(#² + 4²)",
    "Đường cao vuông góc với đáy. So sánh với đường xiên có hình chiếu dài 4.|The altitude is perpendicular to the base. Compare it with a segment whose projection is 4.",
    (u) => box(u * 20, true),
  ),
  "11/goc-kc": lab(
    "Góc nhị diện (°)|Dihedral angle (°)",
    [0, 90, 30, 60, 5],
    distance,
    (u) => 6 * sin(u),
    "6 sin(#°)",
    "Xem mặt cắt vuông góc với giao tuyến. Điểm trên tia nghiêng cách đỉnh 6.|Use a perpendicular cross-section. The point on the sloping ray is 6 from the vertex.",
    (u) => angle(u, true),
  ),
  "11/the-tich-11": lab(
    "Chiều cao|Height",
    [1, 6, 3, 5],
    "Thể tích chóp|Pyramid volume",
    (u) => 4 * u,
    "12 × #/3",
    "Đáy có diện tích 12. So sánh với lăng trụ cùng đáy và chiều cao.|Base area is 12. Compare with a prism of equal base and height.",
    (u) => box(20 * u, true),
  ),
  "11/tu-phan-vi-11": lab(
    "Tần số nhóm giữa|Middle frequency",
    [4, 16, 8, 12],
    "Q₁|Q₁",
    (u) => ((u + 16) * 10) / 32,
    "10 × (# + 16)/(4 × 8)",
    "Ba lớp rộng 10 từ 0 đến 30 có tần số 8, x, 8. Nội suy Q₁ ở lớp đầu.|Three bins of width 10 from 0 to 30 have counts 8, x, 8. Interpolate Q₁ in the first bin.",
    (u) => bars([8, u, 8], ["0–10", "10–20", "20–30"]),
  ),
  "11/hop-giao": lab(
    overlap,
    [0, 10, 3, 8],
    "P(A ∩ B)|P(A ∩ B)",
    (u) => u / 20,
    "#/20",
    "Có 20 kết quả đồng khả năng. Mỗi biến cố có 10 kết quả. Đọc số ở phần giao.|There are 20 equally likely outcomes. Each event has 10. Read the intersection.",
    (u) => venn(u),
  ),
  "11/quy-tac-cong": lab(
    overlap,
    [0, 10, 2, 6],
    "P(A ∪ B)|P(A ∪ B)",
    (u) => 1 - u / 20,
    "1/2 + 1/2 − #/20",
    "Mỗi tập có 10 trong 20 kết quả đồng khả năng. Vì sao phải trừ phần giao?|Each event has 10 of 20 equally likely outcomes. Why subtract the overlap?",
    (u) => venn(u),
  ),
  "11/doc-lap": lab(
    "P(B) (%)|P(B) (%)",
    [0, 100, 30, 80, 10],
    "P(A ∩ B) (%)|P(A ∩ B) (%)",
    (u) => u / 2,
    "0.5 × #",
    "A và B độc lập, P(A) = 0,5. Tính khả năng cả hai cùng xảy ra.|A and B are independent and P(A) = 0.5. Find the chance of both.",
    (_, v) => pie(v / 100),
  ),

  "12/cuc-tri": lab(
    x,
    [-2, 2, 0.5, 1, 0.25],
    "f′(x)|f′(x)",
    (u) => 3 * u * u - 3,
    "3 × #² − 3",
    "Tìm hai điểm có tiếp tuyến ngang trên đồ thị x³ − 3x. Kiểm tra dấu đạo hàm hai bên.|Find both horizontal tangents of x³ − 3x. Check the derivative on both sides.",
    (u, v) => curve(u, cubic, [-2, 2], [-4, 4], (t) => cubic(u) + v * (t - u)),
  ),
  "12/tiem-can": lab(
    x,
    [0.2, 5, 2, 0.4, 0.2],
    y,
    (u) => 1 / u,
    "1/#",
    "Đi từ phải tới gần 0 trên nhánh y = 1/x. Khoảng cách tới trục tung thay đổi thế nào?|Approach 0 from the right along y = 1/x. Watch the distance to the vertical axis.",
    (u) => curve(u, (t) => 1 / t, [0.1, 5], [-0.5, 6]),
  ),
  "12/bbt": lab(
    x,
    [-2, 2, -1, 1, 0.25],
    "f(x)|f(x)",
    cubic,
    "#³ − 3 × #",
    "Dò từ trái sang phải. Đối chiếu các khoảng tăng giảm của x³ − 3x.|Trace x³ − 3x from left to right. Identify rising and falling intervals.",
    (u) => curve(u, cubic, [-2, 2], [-3, 3]),
  ),
  "12/nguyen-ham": lab(
    "Hằng số C|Constant C",
    [-4, 4, 0, 3],
    "F(1)|F(1)",
    (u) => 1 + u,
    "1² + #",
    "Các nguyên hàm x² + C của 2x chỉ khác nhau một phép tịnh tiến đứng.|Antiderivatives x² + C of 2x differ only by vertical translation.",
    (u) => curve(1, (t) => t * t + u, [-3, 3], [-5, 13], sq),
  ),
  "12/the-tich-tp": lab(
    "Cận trên b|Upper bound b",
    [1, 5, 2, 4, 0.5],
    "Thể tích|Volume",
    (u) => (Math.PI * u ** 3) / 3,
    "π × #³/3",
    "Quay miền dưới y = x từ 0 đến b quanh Ox. Các lát tròn tạo hình nón.|Rotate the area under y = x from 0 to b around the x-axis. Circular slices form a cone.",
    (u) => (
      <>
        {series(13).map((i) => {
          const r = u * i * 1.45;
          return (
            <ellipse key={i} cx={50 + r * 3} cy="124" rx={r * 0.32} ry={r} fill={teal} fillOpacity=".06" stroke={teal} />
          );
        })}
      </>
    ),
  ),
  "12/vecto-kg": lab(
    "Tọa độ z|Coordinate z",
    [-6, 6, 0, 5],
    "Độ dài|Magnitude",
    (u) => Math.sqrt(25 + u * u),
    "√(3² + 4² + #²)",
    "Vectơ (3,4,z) có hình chiếu dài 5 trên Oxy. So sánh hai giá trị đối nhau của z.|The projection of (3,4,z) on Oxy has length 5. Compare opposite values of z.",
  ),
  "12/mat-phang": lab(
    "Hệ số d|Constant d",
    [-6, 6, 2, -4],
    distance,
    (u) => Math.abs(u) / 3,
    "|#|/3",
    "Tịnh tiến mặt phẳng x + 2y + 2z + d = 0. Theo dõi khoảng cách đến O.|Translate the plane x + 2y + 2z + d = 0. Track its distance from the origin.",
  ),
  "12/duong-cau": lab(
    "Khoảng cách tới tâm|Distance from centre",
    [0, 5, 1, 4, 0.5],
    "Độ dài dây|Chord length",
    (u) => 2 * Math.sqrt(25 - u * u),
    "2√(25 − #²)",
    "Trong mặt cắt qua tâm cầu bán kính 5, khi nào đường thẳng tiếp xúc với cầu?|In a central section of a sphere of radius 5, when does the line become tangent?",
    (u, v) => (
      <>
        <circle cx="200" cy="124" r="90" stroke={teal} fill="none" strokeWidth="3" />
        <Line from={[45, 124 - u * 18]} to={[355, 124 - u * 18]} color={clay} />
        <Dot at={[200 - v * 9, 124 - u * 18]} />
        <Dot at={[200 + v * 9, 124 - u * 18]} />
      </>
    ),
  ),
  "12/goc-kc-12": lab(
    "Tọa độ z|Coordinate z",
    [-5, 5, 2, 0],
    distance,
    (u) => Math.abs(u - 3),
    "|# − 3|",
    "Chiếu điểm (1,2,z) vuông góc lên mặt phẳng z = 3. Đọc khoảng cách theo trục Oz.|Project (1,2,z) onto the plane z = 3. Read the distance along Oz.",
    (u) => ruler(u, -5, 5, 3),
  ),
  "12/khoang-12": lab(
    "Độ rộng lớp|Class width",
    [1, 10, 3, 7],
    "Khoảng tứ phân vị|Interquartile range",
    (u) => 2 * u,
    "3 × # − #",
    "Bốn lớp liên tiếp từ 0 có cùng tần số. Q₁ và Q₃ nằm ở hai biên lớp nào?|Four adjacent bins starting at zero have equal counts. Locate Q₁ and Q₃ at bin boundaries.",
    (u) => ruler(u, 0, 40, 3 * u),
  ),
  "12/z-test": lab(
    "Trung bình mẫu|Sample mean",
    [44, 56, 51, 54],
    "z|z",
    (u) => (u - 50) / 2,
    "(# − 50)/(10/√25)",
    "Giả sử μ₀ = 50, σ = 10 và n = 25. Dịch trung bình mẫu và theo dõi z.|Use μ₀ = 50, σ = 10 and n = 25. Shift the sample mean and track z.",
    (_, v) => curve(v, (t) => Math.exp((-t * t) / 2) / Math.sqrt(2 * Math.PI), [-4, 4], [0, 0.5]),
  ),
  "12/t-test": lab(
    "Trung bình mẫu|Sample mean",
    [44, 56, 49, 53],
    "t (15 bậc tự do)|t (15 df)",
    (u) => (u - 50) / 1.5,
    "(# − 50)/(6/√16)",
    "Dùng độ lệch chuẩn mẫu s = 6, n = 16 và μ₀ = 50. Khi nào t đổi dấu?|Use sample standard deviation s = 6, n = 16 and μ₀ = 50. When does t change sign?",
    (_, v) => ruler(v, -5, 5),
  ),
  "12/f-test": lab(
    "Phương sai mẫu A|Sample variance A",
    [1, 24, 6, 16],
    "F|F",
    (u) => u / 8,
    "#/8",
    "Chia phương sai mẫu A cho phương sai mẫu B cố định bằng 8. Khi nào F = 1?|Divide variance A by the fixed sample variance B = 8. When is F = 1?",
    (u) => bars([u, 8]),
  ),
  "12/toan-phan": lab(
    "Tỉ trọng A (%)|Share of A (%)",
    [0, 100, 20, 75, 5],
    p,
    (u) => 0.2 + 0.006 * u,
    "0.8 × #/100 + 0.2 × (1 − #/100)",
    "Tỉ lệ đạt ở nhóm A là 80%, nhóm B là 20%. Dự đoán tỉ lệ đạt chung.|Pass rates are 80% in A and 20% in B. Predict the overall rate.",
    (_, v) => pie(v),
  ),
  "12/bayes": lab(
    "Tỉ trọng A (%)|Prior A (%)",
    [5, 95, 50, 20, 5],
    "P(A ∣ đạt)|P(A ∣ pass)",
    (u) => (4 * u) / (100 + 3 * u),
    "4 × #/(100 + 3 × #)",
    "Trong 100 bạn, 80% nhóm A và 20% nhóm B đạt. Hai cột đếm số đạt. Một bạn đạt thuộc A với xác suất nào?|Of 100 learners, 80% of A and 20% of B pass. The bars count passes. What fraction of those passing are in A?",
    (u) => bars([0.8 * u, 0.2 * (100 - u)]),
  ),
};
