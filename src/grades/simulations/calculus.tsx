import { lab, type Labs } from "./lab.tsx";
import { bars, pie, rectangle } from "./pictures.tsx";
import { curve } from "./graphs.tsx";
const x = "x|x",
  a = "Tham số a|Parameter a",
  m = "Hệ số m|Parameter m";
const area = "Diện tích|Area",
  volume = "Thể tích|Volume",
  p = "Xác suất|Probability",
  val = "Giá trị tích phân|Integral";
const end = "Cận trên b|Upper limit b",
  delta = "Độ lệch d|Deviation d";
const square = (v: number) => v * v;
const cubic = (v: number) => v ** 3 - 3 * v;
const derivative = "Đạo hàm|Derivative";
const pA = "P(A) (%)|P(A) (%)";
export const calculus: Labs = {
  "12/toi-uu": lab(
    "Cạnh đáy x|Base edge x",
    [0, 10, 2, 6.5, 0.5],
    volume,
    (t) => t * t * (10 - t),
    "#² × (10 − #)",
    "Đáy hộp là hình vuông cạnh x, chiều cao 10 − x. So sánh thể tích khi x gần 20/3.|The box has square base x and height 10 − x. Compare volumes near x = 20/3.",
  ),
  "12/tham-so-dd": lab(
    m,
    [-5, 5, -3, 0],
    "Đạo hàm nhỏ nhất|Least derivative",
    (t) => t,
    "3 × 0² + #",
    "Với f(x) = x³ + mx, tìm m để f′(x) ≥ 0 mọi x.|For f(x) = x³ + mx, find m giving f′(x) ≥ 0 everywhere.",
    (t) => curve(0, (u) => 3 * u * u + t, [-3, 3], [-6, 10]),
  ),
  "12/boi-cuc-tri": lab(
    x,
    [-2, 3, -1, 1, 0.25],
    derivative,
    (t) => t * t * (t - 1),
    "#² × (# − 1)",
    "Đạo hàm x²(x − 1) đổi dấu ở nghiệm nào? So sánh nghiệm đơn và nghiệm kép.|At which zero does the derivative x²(x − 1) change sign? Compare multiplicities.",
    (t) => curve(t, (u) => u * u * (u - 1), [-2, 3], [-13, 20]),
  ),
  "12/vdc-gtln-tham-so": lab(
    a,
    [-2, 6, 0, 2],
    "Giá trị lớn nhất|Maximum",
    (t) => Math.max(t * t, (4 - t) ** 2),
    "max{#², (4 − #)²}",
    "Tìm giá trị lớn nhất của (x − a)² trên [0,4] bằng hai đầu mút.|Use the endpoints to maximise (x − a)² on [0,4].",
    (t) => bars([t * t, (4 - t) ** 2], ["x = 0", "x = 4"]),
  ),
  "12/nhan-dang-do-thi": lab(
    x,
    [-2, 2, 0, 1, 0.25],
    "f(x)|f(x)",
    cubic,
    "#³ − 3 × #",
    "Nhận dạng hai điểm cực trị của x³ − 3x.|Identify the two turning points of x³ − 3x.",
    (t) => curve(t, cubic, [-2.2, 2.2], [-3, 3]),
  ),
  "12/tham-so-cuc-tri": lab(
    a,
    [-4, 4, -1, 3],
    "Biệt thức của f′|Discriminant of f′",
    (t) => 36 * t,
    "0² − 4 × 3 × (−3 × #)",
    "Với f(x) = x³ − 3ax, khi nào đạo hàm có hai nghiệm phân biệt?|When does the derivative of x³ − 3ax have two distinct roots?",
    (t) => curve(0, (u) => 3 * (u * u - t), [-3, 3], [-14, 16]),
  ),
  "12/tiep-tuyen-hs": lab(
    x,
    [-3, 3, -1, 2, 0.25],
    "Hệ số góc|Tangent slope",
    (t) => 2 * t,
    "2 × #",
    "Di chuyển tiếp điểm trên y = x². Theo dõi tiếp tuyến.|Move the contact point along y = x² and track the tangent.",
    (t) => curve(t, square, [-4, 4], [-5, 12], (u) => 2 * t * u - t * t),
  ),
  "12/giao-do-thi-duong-thang": lab(
    x,
    [-3, 4, 1, 2, 0.25],
    "Hiệu tung độ|Vertical difference",
    (t) => t * t - t - 2,
    "#² − (# + 2)",
    "Tìm hai giao điểm của y = x² và y = x + 2.|Find both intersections of y = x² and y = x + 2.",
    (t) => curve(t, square, [-3, 4], [-2, 17], (u) => u + 2),
  ),
  "12/tuong-giao-tham-so": lab(
    a,
    [-4, 5, 2, 0],
    "Số giao điểm|Intersections",
    (t) => (t < 0 ? 0 : t === 0 ? 1 : 2),
    (t, { t: tr }) => tr("Số nghiệm thực phân biệt của x² = ", "Distinct real roots of x² = ") + t + " → N",
    "Dời y = a qua đỉnh parabol y = x². Đếm giao điểm.|Slide y = a across the vertex of y = x². Count intersections.",
    (t) => curve(0, square, [-4, 4], [-5, 8], () => t),
  ),
  "12/tiep-xuc-hai-do-thi": lab(
    a,
    [-5, 3, 2, -1],
    "Biệt thức|Discriminant",
    (t) => 4 + 4 * t,
    "4 + 4 × #",
    "Đổi a để đường thẳng y = 2x + a tiếp xúc parabol y = x².|Adjust a so y = 2x + a is tangent to y = x².",
    (t) => curve(1, square, [-4, 4], [-6, 10], (u) => 2 * u + t),
  ),
  "12/doi-bien-tp": lab(
    end,
    [0, 4, 1, 3, 0.25],
    val,
    (t) => (t * t + 1) ** 2 / 2 - 0.5,
    "((#² + 1)² − 1)/2",
    "Đặt u = x² + 1 khi tích phân 2x(x² + 1) từ 0 đến b.|Use u = x² + 1 to integrate 2x(x² + 1) from 0 to b.",
  ),
  "12/tung-phan-bai": lab(
    end,
    [0, 3, 1, 2, 0.25],
    val,
    (t) => (t - 1) * Math.exp(t) + 1,
    "(# − 1) × e^# + 1",
    "Tính tích phân x eˣ từ 0 đến b bằng từng phần. Quan sát khi b = 1.|Integrate x eˣ from 0 to b by parts. Check b = 1.",
  ),
  "12/van-toc-qd": lab(
    "Thời gian (s)|Time (s)",
    [0, 6, 1, 4, 0.25],
    "Quãng đường (m)|Distance (m)",
    (t) => (t <= 2 ? 2 * t - (t * t) / 2 : 2 + (t - 2) ** 2 / 2),
    (t, { f }) => (t <= 2 ? "2 × " + f(t) + " − " + f(t) + "²/2" : "2 + (" + f(t) + " − 2)²/2"),
    "Vận tốc v(t) = t − 2 m/s. Vì sao quãng đường vẫn tăng sau khi đổi chiều?|Velocity is t − 2 m/s. Why does distance still increase after turning?",
  ),
  "12/tp-tuyet-doi": lab(
    end,
    [0, 5, 1, 3, 0.25],
    val,
    (t) => (t * t) / 2,
    "#²/2",
    "Tích phân |x| từ 0 đến b là diện tích tam giác. Nếu lấy từ −b đến b thì sao?|Integrate |x| from 0 to b as a triangle. What about −b to b?",
    (t) => (
      <path
        d={"M40 210 h" + 36 * t + "v-" + 36 * t + "Z"}
        fill="var(--accent)"
        fillOpacity=".3"
        stroke="var(--accent)"
      />
    ),
  ),
  "12/tp-chan-le": lab(
    "Nửa độ dài b|Half-width b",
    [0, 4, 1, 3, 0.25],
    val,
    (t) => (2 * t ** 3) / 3,
    "2 × #³/3",
    "Tích phân x³ + x² trên [−b,b]. Vì sao chỉ còn phần chẵn?|Integrate x³ + x² over [−b,b]. Why does only the even part remain?",
  ),
  "12/dt-hai-do-thi": lab(
    end,
    [0, 1, 0.2, 1, 0.1],
    area,
    (t) => (t * t) / 2 - t ** 3 / 3,
    "#²/2 − #³/3",
    "Tìm diện tích giữa y = x và y = x² từ 0 đến b ≤ 1.|Find the area between y = x and y = x² from 0 to b ≤ 1.",
    (t) => curve(t, square, [0, 1], [0, 1], (u) => u),
  ),
  "12/tp-huu-ti": lab(
    end,
    [1, 8, 2, 4, 0.25],
    val,
    (t) => Math.log(t),
    "ln(#)",
    "Tính tích phân 1/x từ 1 đến b. So sánh b = 2 và b = 4.|Integrate 1/x from 1 to b. Compare b = 2 and b = 4.",
  ),
  "12/vdc-tp-tham-so": lab(
    "Đường cắt x = a|Cut x = a",
    [0, 5, 1, 3.5, 0.1],
    "Phần diện tích trái (%)|Left share (%)",
    (t) => 4 * t * t,
    "100 × #²/25",
    "Dời đường cắt dưới y = x trên [0,5] để gần chia đôi diện tích nhất.|Move the cut under y = x on [0,5] as close as possible to equal areas.",
    (_, y) => pie(y / 100),
  ),
  "12/ung-dung-tp-12": lab(
    "Chiều cao h (m)|Height h (m)",
    [1, 8, 2, 5],
    "Diện tích (m²)|Area (m²)",
    (t) => 4 * t,
    "2 × 6 × #/3",
    "Cổng parabol rộng 6 m. So sánh diện tích với hình chữ nhật bao ngoài.|A parabolic arch spans 6 m. Compare its area with the bounding rectangle.",
    (t) => (
      <>
        {rectangle(180, 20 * t)}
        <path
          d={"M110 " + (123 + 10 * t) + " q90 -" + 40 * t + " 180 0"}
          fill="none"
          stroke="var(--clay)"
          strokeWidth={3}
        />
      </>
    ),
  ),
  "12/trung-vi-nhom": lab(
    "Tần số nhóm đầu|First frequency",
    [2, 9, 4, 8],
    "Trung vị ước lượng|Estimated median",
    (t) => 10 + (10 - t),
    "10 + (10 − #) × 10/10",
    "Ba nhóm độ rộng 10 từ 0 đến 30, tần số lần lượt là n, 10 và 10 − n. Nội suy trong nhóm giữa.|Three classes of width 10 from 0 to 30 have counts n, 10 and 10 − n. Interpolate in the middle class.",
    (t) => bars([t, 10, 10 - t], ["0–10", "10–20", "20–30"]),
  ),
  "12/phuong-sai-ngan": lab(
    delta,
    [0, 5, 1, 3],
    "Phương sai|Variance",
    (t) => (2 * t * t) / 3,
    "((5 − #)² + 25 + (5 + #)²)/3 − 25",
    "Tính trung bình bình phương trừ bình phương trung bình cho 5 − d, 5, 5 + d.|Subtract squared mean from mean square for 5 − d, 5, 5 + d.",
    (t) => bars([5 - t, 5, 5 + t]),
  ),
  "12/so-sanh-hai-mau": lab(
    delta,
    [0, 5, 1, 2],
    "Chênh lệch phương sai|Variance difference",
    (t) => t * t - 4,
    "#² − 2²",
    "So sánh hai mẫu (5 − d, 5 + d) và (3,7) cùng trung bình.|Compare equal-mean samples (5 − d, 5 + d) and (3,7).",
    (t) => bars([5 - t, 5 + t, 3, 7], ["A₁", "A₂", "B₁", "B₂"]),
  ),
  "12/bien-doi-mau": lab(
    "Hệ số k|Scale k",
    [-4, 4, 1, 3],
    "Phương sai mới|New variance",
    (t) => 2 * t * t,
    "2 × #²",
    "Phương sai ban đầu là 2. Khi thay x bằng kx + 7, thành phần nào ảnh hưởng?|Variance starts at 2. Which part of kx + 7 affects it?",
  ),
  "12/ung-dung-tk-12": lab(
    "Độ lệch máy B (g)|Machine B deviation (g)",
    [0, 5, 4, 1],
    "Chênh lệch độ lệch chuẩn (g)|SD difference (g)",
    (t) => t - 2,
    "# − 2",
    "Hai máy có số gói đều nhau ở hai nhóm đối xứng quanh 100 g. Trung điểm nhóm cách 100 g lần lượt 2 g và d g. Máy nào ổn định hơn?|Both machines have equal counts in two classes centred 2 g or d g either side of 100 g. Which is steadier?",
    (t) => bars([2, t]),
  ),
  "12/cay-xac-suat": lab(
    "Bi đỏ trong 10 viên|Red balls out of ten",
    [2, 9, 3, 6],
    "P(đỏ, đỏ)|P(red, red)",
    (t) => (t * (t - 1)) / 90,
    "#/10 × (# − 1)/9",
    "Rút hai lần không hoàn lại. Vì sao nhánh đỏ lần hai bớt một viên?|Draw twice without replacement. Why does the second red branch lose one ball?",
    (_, y) => pie(y),
  ),
  "12/cong-thuc-nhan": lab(
    "P(B ∣ A) (%)|P(B ∣ A) (%)",
    [0, 100, 25, 80, 5],
    "P(A ∩ B)|P(A ∩ B)",
    (t) => 0.006 * t,
    "0.6 × #/100",
    "Biết P(A) = 0,6. Nhân hai xác suất trên cùng một nhánh.|Given P(A) = 0.6, multiply the probabilities along one branch.",
    (_, y) => pie(y),
  ),
  "12/doc-lap-12": lab(
    pA,
    [0, 100, 20, 60, 5],
    "P(A ∩ B)|P(A ∩ B)",
    (t) => 0.005 * t,
    "#/100 × 0.5",
    "A và B độc lập, P(B) = 0,5. So sánh xác suất giao với P(A).|A and B are independent with P(B) = 0.5. Compare their intersection with P(A).",
    (_, y) => pie(y),
  ),
  "12/bayes-cay": lab(
    "Tỉ trọng A (%)|Prior A (%)",
    [5, 95, 50, 20, 5],
    "P(A ∣ đạt)|P(A ∣ pass)",
    (t) => (4 * t) / (100 + 3 * t),
    "4 × #/(100 + 3 × #)",
    "Trong 100 bạn, 80% nhóm A và 20% nhóm B đạt. Hai cột đếm số đạt. Một bạn đạt thuộc A với xác suất nào?|Of 100 learners, 80% of A and 20% of B pass. The bars count passes. What fraction of those passing are in A?",
    (t) => bars([0.8 * t, 0.2 * (100 - t)]),
  ),
  "12/ung-dung-xs-12": lab(
    "Sản lượng máy A (%)|Output from A (%)",
    [0, 100, 20, 75, 5],
    p,
    (t) => 0.04 - 0.0003 * t,
    "0.01 × #/100 + 0.04 × (1 − #/100)",
    "Tỉ lệ lỗi hai máy là 1% và 4%. Dự đoán xác suất lấy phải sản phẩm lỗi.|Defect rates are 1% and 4%. Predict the overall probability of a defect.",
    (t) => bars([t, 4 * (100 - t)], ["A/10⁴", "B/10⁴"]),
  ),
};
