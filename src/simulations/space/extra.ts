/**
 * Bài vận dụng thứ ba cho chế độ 3D của mỗi mô phỏng: một tình huống đời thường dùng cùng hai số liệu trên thanh trượt.
 * Đáp số được tính từ a và b; frame.test.ts đối chiếu với công thức viết riêng ở mọi vị trí thanh trượt.
 */
import type { Lang } from "../../lib/math.ts";
import type { SimulationId } from "../catalog.ts";
import { task, type Task } from "./model.ts";

type Pair = [vi: string, en: string];
type Extra = {
  prompt: Pair;
  hint: Pair;
  value: (a: number, b: number) => number;
  work: (a: number, b: number) => string;
};

const deg = (x: number) => (x * 180) / Math.PI;

export const extras: Record<SimulationId, Extra> = {
  add: {
    prompt: [
      "Chia đều số táo trong giỏ cho 2 bạn thì còn lẻ mấy quả?",
      "Sharing the apples equally between 2 friends, how many are left over?",
    ],
    hint: [
      "Lấy số dư khi chia tổng số táo cho 2.",
      "Take the remainder when the total is divided by 2.",
    ],
    value: (a, b) => (a + b) % 2,
    work: (a, b) => `(${a} + ${b}) mod 2`,
  },
  subtract: {
    prompt: [
      "Mỗi cốc bán 5 nghìn đồng. Đã thu được bao nhiêu nghìn đồng?",
      "Each cup sells for 5 thousand VND. How many thousand VND have been taken?",
    ],
    hint: [
      "Nhân số cốc đã bán với giá một cốc.",
      "Multiply the cups sold by the price of one cup.",
    ],
    value: (_a, b) => 5 * b,
    work: (_a, b) => `${b} × 5`,
  },
  multiply: {
    prompt: [
      "Mỗi vé học sinh 20 nghìn đồng. Bán hết ghế học sinh thì thu bao nhiêu nghìn đồng?",
      "A student ticket costs 20 thousand VND. Selling every student seat brings in how many thousand VND?",
    ],
    hint: [
      "Đếm ghế học sinh trước, rồi nhân với 20.",
      "Count the student seats first, then multiply by 20.",
    ],
    value: (a, b) => 20 * (a - 1) * b,
    work: (a, b) => `20 × (${a} − 1) × ${b}`,
  },
  divide: {
    prompt: [
      "Muốn mỗi khay có thêm đúng 1 bánh nữa thì cần làm thêm mấy bánh?",
      "To give every tray exactly one more cake, how many more cakes are needed?",
    ],
    hint: [
      "Tính số bánh cần cho mỗi khay nhiều hơn 1 chiếc, rồi trừ số bánh đang có.",
      "Work out the cakes for one more per tray, then subtract what you have.",
    ],
    value: (a, b) => b * (Math.floor(a / b) + 1) - a,
    work: (a, b) => `${b} × (${Math.floor(a / b)} + 1) − ${a}`,
  },
  mean: {
    prompt: [
      "Đổ cả hai thùng vào một bồn lớn thì bồn chứa bao nhiêu lít?",
      "Pouring both containers into one big tank, how many litres does it hold?",
    ],
    hint: [
      "Cộng lượng nước của hai thùng.",
      "Add the water in both containers.",
    ],
    value: (a, b) => a + b,
    work: (a, b) => `${a} + ${b}`,
  },
  discount: {
    prompt: [
      "Mua ba cuốn thì tiết kiệm được bao nhiêu nghìn đồng so với giá gốc?",
      "Buying three, how many thousand VND do you save on the full price?",
    ],
    hint: [
      "Nhân số tiền giảm của một cuốn với 3.",
      "Multiply the saving on one book by 3.",
    ],
    value: (a, b) => (3 * a * b) / 100,
    work: (a, b) => `3 × ${a} × ${b} : 100`,
  },
  gcd: {
    prompt: [
      "Nếu dùng gạch cạnh 1 m thì cần bao nhiêu viên?",
      "Using 1 m tiles, how many tiles are needed?",
    ],
    hint: [
      "Mỗi viên phủ đúng 1 mét vuông.",
      "Each tile covers exactly one square metre.",
    ],
    value: (a, b) => a * b,
    work: (a, b) => `${a} × ${b}`,
  },
  angles: {
    prompt: [
      "Góc ngoài tại chân mái bên trái bằng bao nhiêu độ?",
      "What is the exterior angle at the left foot of the roof, in degrees?",
    ],
    hint: [
      "Góc ngoài và góc trong kề nhau có tổng 180°.",
      "An exterior angle and its interior angle add up to 180°.",
    ],
    value: (a) => 180 - a,
    work: (a) => `180 − ${a}`,
  },
  fractions: {
    prompt: [
      "Phần tô xanh chiếm bao nhiêu phần trăm bức tranh?",
      "What percentage of the picture is painted green?",
    ],
    hint: [
      "Mỗi hàng tô cùng số cột trên 6 cột.",
      "Every row paints the same number of the 6 columns.",
    ],
    value: (a) => (100 * a) / 6,
    work: (a) => `${a} : 6 × 100`,
  },
  motion: {
    prompt: [
      "Lúc hai xe gặp nhau, xe vàng đã đi bao nhiêu km?",
      "When the two meet, how many km has the yellow vehicle covered?",
    ],
    hint: [
      "Xe vàng chạy 8 km/h trong đúng thời gian đuổi kịp.",
      "The yellow vehicle runs at 8 km/h for the whole catch-up time.",
    ],
    value: (a, b) => (8 * b) / (a - 8),
    work: (a, b) => `8 × ${b} : (${a} − 8)`,
  },
  pythagoras: {
    prompt: [
      "Chu vi tam giác giữa thang, sàn và tường là bao nhiêu mét?",
      "What is the perimeter of the triangle formed by the ladder, floor and wall, in metres?",
    ],
    hint: [
      "Cộng độ cao, khoảng ngang và chiều dài thang.",
      "Add the height, the horizontal gap and the ladder length.",
    ],
    value: (a, b) => a + b + Math.sqrt(a * a + b * b),
    work: (a, b) => `${a} + ${b} + √(${a}² + ${b}²)`,
  },
  discriminant: {
    prompt: [
      "Điểm thấp nhất của ray có độ cao bao nhiêu so với sàn?",
      "How high above the floor is the lowest point of the rail?",
    ],
    hint: [
      "Đỉnh parabol nằm tại x = a.",
      "The vertex of the parabola is at x = a.",
    ],
    value: (a, b) => b - a * a,
    work: (a, b) => `${b} − ${a}²`,
  },
  growth: {
    prompt: [
      "Sau năm đầu tiên, tiền lãi nhận được là bao nhiêu triệu đồng?",
      "After the first year, how many million VND of interest have you earned?",
    ],
    hint: [
      "Năm đầu lãi đơn và lãi kép bằng nhau.",
      "In the first year simple and compound interest are equal.",
    ],
    value: (a) => (10 * a) / 100,
    work: (a) => `10 × ${a}%`,
  },
  secant: {
    prompt: [
      "Trong khoảng thời gian h, xe đi thêm được bao nhiêu mét?",
      "During the gap h, how many more metres does the car travel?",
    ],
    hint: [
      "Lấy quãng đường tại a + h trừ quãng đường tại a.",
      "Subtract the distance at a from the distance at a + h.",
    ],
    value: (a, b) => (a + b / 10) ** 2 - a * a,
    work: (a, b) => `(${a} + ${b / 10})² − ${a}²`,
  },
  coins: {
    prompt: [
      "Kỳ vọng số mặt sấp là bao nhiêu?",
      "What is the expected number of tails?",
    ],
    hint: [
      "Nhân số lần tung với xác suất sấp.",
      "Multiply the flips by the chance of tails.",
    ],
    value: (a, b) => b * (10 - a),
    work: (a, b) => `${10 * b} × ${(10 - a) / 10}`,
  },
  riemann: {
    prompt: [
      "Ở cuối thời gian b, vận tốc là bao nhiêu m/s?",
      "At the end of the time b, what is the speed in m/s?",
    ],
    hint: ["Thay t = b vào v = t².", "Substitute t = b into v = t²."],
    value: (_a, b) => b * b,
    work: (_a, b) => `${b}²`,
  },
<<<<<<< HEAD
  compose: {
    prompt: [
      "Tại x = 2, g(f(x)) bằng bao nhiêu?",
      "What is g(f(x)) at x = 2?",
    ],
    hint: ["Tính f(2) = 2 trước, rồi đưa vào g.", "Work out f(2) = 2 first, then feed it into g."],
    value: (_a, b) => [2, 4, 4][b - 1]!,
    work: () => "g(f(2)) = g(2)",
  },
  limits: {
    prompt: [
      "Độ dốc phải lớn hơn độ dốc trái bao nhiêu? Nếu hiệu này không dần về 0 khi h nhỏ đi, hàm không khả vi tại 0.",
      "By how much does the right slope exceed the left one? If this gap does not shrink to 0 with h, the function is not differentiable at 0.",
    ],
    hint: ["Lấy độ dốc phải trừ độ dốc trái.", "Subtract the left slope from the right one."],
    value: (a, b) => [2, 2 * (b / 10), 2 / Math.sqrt(b / 10)][a - 1]!,
    work: (_a, b) => `(f(${b / 10}) − f(0)) : ${b / 10} − (f(0) − f(−${b / 10})) : ${b / 10}`,
  },
  differential: {
    prompt: [
      "Một tấm thép vuông cạnh x mét nở thêm dx mét. Phần diện tích ở góc mà vi phân bỏ qua là bao nhiêu mét vuông?",
      "A square steel plate of side x metres expands by dx metres. How many square metres does the differential leave out at the corner?",
    ],
    hint: ["Phần đó là Δy − dy, đúng bằng một ô vuông cạnh dx.", "That part is Δy − dy, exactly a small square of side dx."],
    value: (_a, b) => (b / 10) ** 2,
    work: (_a, b) => `${b / 10}²`,
  },
  basis: {
    prompt: [
      "Vectơ đối của v có hệ số theo i bằng bao nhiêu?",
      "What is the coefficient of i in the opposite vector of v?",
    ],
    hint: ["Vectơ đối đổi dấu mọi hệ số.", "The opposite vector flips the sign of every coefficient."],
    value: (a) => -a,
    work: (a) => `−(${a})`,
  },
=======
>>>>>>> origin/main
  sectors: {
    prompt: [
      "Viền quanh một mặt bàn tròn bán kính r dm cần một dải nhựa dài bao nhiêu dm?",
      "How many dm of trim go round a round table top of radius r dm?",
    ],
    hint: ["Chu vi hình tròn bằng 2πr.", "The circumference is 2πr."],
    value: (_a, b) => 2 * Math.PI * b,
    work: (_a, b) => `2 × π × ${b}`,
  },
  cylinder: {
    prompt: [
      "Một bể hình trụ như thế, tính bằng mét, chứa được bao nhiêu lít nước? Một mét khối là 1000 lít.",
      "A tank of this shape, measured in metres, holds how many litres? One cubic metre is 1000 litres.",
    ],
    hint: ["Tính πr²h theo mét khối rồi nhân 1000.", "Work out πr²h in cubic metres, then multiply by 1000."],
    value: (_a, b) => 1000 * Math.PI * 4 * b,
    work: (_a, b) => `1000 × π × 2² × ${b}`,
  },
  sphere: {
    prompt: [
      "May vỏ một quả bóng bán kính r dm cần bao nhiêu dm vuông da?",
      "How many square dm of leather cover a ball of radius r dm?",
    ],
    hint: ["Diện tích mặt cầu bằng 4πr².", "A sphere's surface area is 4πr²."],
    value: (_a, b) => 4 * Math.PI * b * b,
    work: (_a, b) => `4 × π × ${b}²`,
  },
  bayes: {
    prompt: [
      "Tổng cộng có bao nhiêu người nhận kết quả dương tính?",
      "How many people receive a positive result in total?",
    ],
    hint: [
      "Cộng dương tính thật với dương tính giả.",
      "Add the true positives and the false positives.",
    ],
    value: (a, b) => 90 * a + (100 - a) * (10 - b),
    work: (a, b) => `${90 * a} + (10000 − ${100 * a}) × ${10 - b}%`,
  },
  quadratic: {
    prompt: [
      "Tia nước rơi xuống đất cách vòi bao nhiêu mét?",
      "How far from the nozzle does the water land, in metres?",
    ],
    hint: ["Đỉnh nằm ở giữa tầm xa.", "The peak sits halfway along the range."],
    value: (a) => 2 * a,
    work: (a) => `2 × ${a}`,
  },
  ineq: {
    prompt: [
      "Gửi nhiều kiện nhất có thể thì tổng chi phí là bao nhiêu nghìn đồng?",
      "Sending as many parcels as possible, what is the total cost in thousand VND?",
    ],
    hint: [
      "Nhân số kiện với giá mỗi kiện rồi cộng phí cố định.",
      "Multiply the parcels by the price each, then add the fixed fee.",
    ],
    value: (a, b) => Math.floor((60 - b) / a) * a + b,
    work: (a, b) => `${Math.floor((60 - b) / a)} × ${a} + ${b}`,
  },
  exp: {
    prompt: [
      "Sau thêm một lần phân đôi nữa thì có bao nhiêu tế bào?",
      "After one more doubling, how many cells are there?",
    ],
    hint: [
      "Nhân số tế bào ở cột vàng với 2.",
      "Multiply the cells in the gold column by 2.",
    ],
    value: (a, b) => a * 2 ** (b + 1),
    work: (a, b) => `${a} × 2^${b + 1}`,
  },
  sequence: {
    prompt: [
      "Mỗi vé 50 nghìn đồng. Bán hết vé thì thu bao nhiêu nghìn đồng?",
      "Each ticket costs 50 thousand VND. Selling every ticket brings in how many thousand VND?",
    ],
    hint: [
      "Đếm tổng số ghế rồi nhân với 50.",
      "Count all the seats, then multiply by 50.",
    ],
    value: (a, b) => 50 * b * (a + b - 1),
    work: (a, b) => `50 × ${b} × (${a} + ${a + 2 * (b - 1)}) : 2`,
  },
  trig: {
    prompt: [
      "Cabin lên cao nhất cách mặt đất bao nhiêu mét?",
      "At its highest, how far above the ground is a cabin, in metres?",
    ],
    hint: [
      "Cộng độ cao của tâm với bán kính.",
      "Add the height of the centre and the radius.",
    ],
    value: (a) => 1 + 2 * a,
    work: (a) => `${a + 1} + ${a}`,
  },
  limit: {
    prompt: [
      "Sau chặng đầu tiên, rô-bốt đã đi bao nhiêu mét?",
      "After the first leg, how many metres has the robot covered?",
    ],
    hint: [
      "Chặng đầu đi một nửa quãng đường.",
      "The first leg covers half the distance.",
    ],
    value: (a) => a / 2,
    work: (a) => `${a} : 2`,
  },
  derivative: {
    prompt: [
      "Đáy hộp có diện tích bao nhiêu xăng-ti-mét vuông?",
      "What is the area of the box's base, in square centimetres?",
    ],
    hint: [
      "Đáy là hình vuông cạnh L − 2x.",
      "The base is a square with side L − 2x.",
    ],
    value: (a, b) => (a - 2 * b) ** 2,
    work: (a, b) => `(${a} − 2 × ${b})²`,
  },
  survey: {
    prompt: [
      "Điểm cao nhất của đoạn bờ (cực đại) cao bao nhiêu mét?",
      "How high is the highest point of the bank (the local maximum), in metres?",
    ],
    hint: ["Cực đại nằm tại x = −1.", "The local maximum is at x = −1."],
    value: (a) => 2 * a,
    work: (a) => `${a} × ((−1)³ − 3 × (−1))`,
  },
  integral: {
    prompt: [
      "Lưu lượng ở giữa thời gian bơm là bao nhiêu lít mỗi phút?",
      "What is the flow halfway through the pumping, in litres per minute?",
    ],
    hint: [
      "Lưu lượng tăng đều nên lấy trung bình hai đầu.",
      "The flow changes evenly, so average the two ends.",
    ],
    value: (a, b) => (a + b) / 2,
    work: (a, b) => `(${a} + ${b}) : 2`,
  },
  vector: {
    prompt: [
      "Vectơ dịch chuyển lệch khỏi hướng đông bao nhiêu độ?",
      "By how many degrees does the displacement turn away from east?",
    ],
    hint: [
      "tan của góc bằng quãng bắc chia quãng đông.",
      "The tangent of the angle is north divided by east.",
    ],
    value: (a, b) => deg(Math.atan2(b, a)),
    work: (a, b) => `arctan(${b} : ${a})`,
  },
  analytic: {
    prompt: [
      "Cầu cách bờ hồ gần nhất bao nhiêu mét, đo dọc theo đường qua tâm?",
      "Along the line through the centre, how far is the bridge from the nearest shore, in metres?",
    ],
    hint: [
      "Lấy bán kính trừ khoảng cách từ tâm tới cầu.",
      "Subtract the bridge's distance from the centre from the radius.",
    ],
    value: (a, b) => a - b,
    work: (a, b) => `${a} − ${b}`,
  },
  triangle: {
    prompt: [
      "Tấm bạt trải kín đáy lều có diện tích bao nhiêu mét vuông?",
      "What area of groundsheet covers the floor of the tent, in square metres?",
    ],
    hint: ["Đáy lều là hình vuông.", "The floor of the tent is a square."],
    value: (a) => a * a,
    work: (a) => `${a}²`,
  },
  combo: {
    prompt: [
      "Nếu có thêm một đội tham gia thì phải tổ chức thêm bao nhiêu trận?",
      "If one more team joins, how many extra matches are needed?",
    ],
    hint: [
      "Đội mới gặp mỗi đội cũ một trận mỗi lượt.",
      "The new team meets each old team once per round.",
    ],
    value: (a, b) => a * b,
    work: (a, b) => `${a} × ${b}`,
  },
  probability: {
    prompt: [
      "Với điều kiện đó, có bao nhiêu cặp cho đúng tổng cần đạt?",
      "Under that condition, how many pairs give exactly the target total?",
    ],
    hint: ["Đếm các ô vàng.", "Count the gold squares."],
    value: (a, b) => {
      let n = 0;
      for (let k = a; k <= 6; k++) if (b - k >= 1 && b - k <= 6) n++;
      return n;
    },
    work: (a, b) => `#{(k; ${b} − k): ${a} ≤ k ≤ 6}`,
  },
  "thong-ke": {
    prompt: [
      "Ngày làm nhiều nhất hơn ngày làm ít nhất bao nhiêu sản phẩm?",
      "How many more products were made on the best day than on the worst day?",
    ],
    hint: [
      "Lấy giá trị lớn nhất trừ giá trị nhỏ nhất.",
      "Subtract the smallest value from the largest.",
    ],
    value: (_a, b) => 4 * b,
    work: (a, b) => `(${a} + 2 × ${b}) − (${a} − 2 × ${b})`,
  },
  "linear-algebra": {
    prompt: [
      "Ảnh của điểm (2; 1) có hoành độ bằng bao nhiêu?",
      "What is the x-coordinate of the image of (2, 1)?",
    ],
    hint: [
      "Hoành độ ảnh là a · x + b · y.",
      "The image's x-coordinate is a · x + b · y.",
    ],
    value: (a, b) => 2 * a + b,
    work: (a, b) => `${a} × 2 + ${b} × 1`,
  },
  "calculus-advanced": {
    prompt: [
      "Độ dài vectơ gradient tại chấm vàng bằng bao nhiêu?",
      "How long is the gradient vector at the gold dot?",
    ],
    hint: [
      "Gradient của x² + y² là (2x; 2y).",
      "The gradient of x² + y² is (2x, 2y).",
    ],
    value: (a, b) => 2 * Math.sqrt(a * a + b * b),
    work: (a, b) => `√((2 × ${a})² + (2 × ${b})²)`,
  },
  "probability-advanced": {
    prompt: [
      "Tổng điểm lớn nhất có thể đạt là bao nhiêu?",
      "What is the largest possible total score?",
    ],
    hint: ["Mọi lần tung đều ra mặt ngửa.", "Every flip lands heads."],
    value: (a, b) => a * b,
    work: (a, b) => `${a} × ${b}`,
  },
  distributions: {
    prompt: [
      "Độ lệch chuẩn của số lần thành công là bao nhiêu?",
      "What is the standard deviation of the number of successes?",
    ],
    hint: [
      "Lấy căn bậc hai của phương sai.",
      "Take the square root of the variance.",
    ],
    value: (a, b) => Math.sqrt(a * (b / 10) * (1 - b / 10)),
    work: (a, b) => `√(${a} × ${b / 10} × ${(10 - b) / 10})`,
  },
};

export function extraTask(
  id: SimulationId,
  a: number,
  b: number,
  lang: Lang,
): Task {
  const item = extras[id];
  const i = lang === "vi" ? 0 : 1;
  return task(item.prompt[i], item.value(a, b), item.hint[i], item.work(a, b));
}
