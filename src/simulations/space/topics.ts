import type { CardId } from "../../content/cards.ts";
import type { ConceptId } from "./concepts.ts";
import type { Lang } from "../../lib/math.ts";
import { points, task, workshop, type Frame, type Point } from "./model.ts";

export function topics(id: Exclude<CardId, ConceptId>, a: number, b: number, lang: Lang): Frame {
  const { frame, t, box, ball, path, face, rod } = workshop(lang);
  const pi = Math.PI;
  switch (id) {
    case "quadratic": {
      const height = (x: number) => (b * x * (2 * a - x)) / a;
      const jet = points(41, (i) => [(i * a) / 20, height((i * a) / 20), 0]);
      box(a, -0.24, 0, 2 * a + 1, 0.42, 2.2, "blue");
      path(jet, "jade", 0.09);
      rod([a, 0, 0], [a, height(a), 0], "gold", 0.045);
      ball([a, height(a), 0], 0.2);
      ball([1, height(1), 0], 0.18, "coral");
      return frame(
        t(
          "Độ cao của tia nước là $h(x)=\\frac{kx(2a-x)}{a}$ mét. Đỉnh ở trên thanh vàng. Điểm cam cách vòi 1 m theo phương ngang.",
          "Water height is $h(x)=\\frac{kx(2a-x)}{a}$ metres. Gold marks the peak. Orange is 1 m horizontally from the nozzle.",
        ),
        task(
          t("Tia nước đạt độ cao tối đa bao nhiêu mét?", "How high does the jet reach in metres?"),
          height(a),
          t("Thay x bằng nửa tầm xa a.", "Substitute half the range for x."),
          `${b} × ${a}`,
        ),
        task(
          t("Tại điểm cam, nước cao bao nhiêu mét?", "What is the height in metres at the orange point?"),
          height(1),
          t("Thay x bằng 1 trong công thức.", "Set x to 1 in the formula."),
          `${b} × (2 × ${a} − 1) : ${a}`,
        ),
      );
    }
    case "ineq": {
      const n = Math.floor((60 - b) / a);
      box(30, -1, 0, 60, 1.9, 8, "slate");
      box(b / 2, 2, 0, b, 4, 7, "gold");
      for (let i = 0; i < n; i++) box(b + a * (i + 0.5), 3, 0, a - 0.35, 6, 7);
      return frame(
        t(
          "Thanh đế tượng trưng cho 60 nghìn đồng. Phần vàng là phí cố định. Mỗi khối xanh là một kiện nguyên.",
          "The base represents 60 thousand VND. Gold is the flat fee. Each green block buys one parcel.",
        ),
        task(
          t("Gửi được nhiều nhất bao nhiêu kiện?", "How many parcels can you ship at most?"),
          n,
          t("Trừ phí trước rồi lấy phần nguyên của thương.", "Subtract the fee, divide and round down."),
          `${a} × ${n} + ${b} ≤ 60 < ${a} × ${n + 1} + ${b}`,
        ),
        task(
          t(
            "Cần thêm bao nhiêu nghìn đồng để gửi một kiện nữa?",
            "How many thousand VND more would cover one extra parcel?",
          ),
          a * (n + 1) + b - 60,
          t(
            "Tính chi phí nếu thêm một kiện rồi trừ ngân sách.",
            "Subtract the budget from the cost of one extra parcel.",
          ),
          `${a} × ${n + 1} + ${b} − 60`,
        ),
      );
    }
    case "exp": {
      for (let i = 0; i <= b; i++) {
        const count = a * 2 ** i;
        box(i * 1.25, count / 32, 0, 1, count / 16, 1, i === b ? "gold" : "jade");
        ball([i * 1.25, count / 16 + 0.09, 0], 0.09, "coral");
      }
      return frame(
        t(
          "Cột đầu là lúc bắt đầu. Cứ 20 phút, mỗi tế bào tách thành hai. Chiều cao cột biểu diễn số tế bào.",
          "The first bar is the starting population. Every 20 minutes each cell divides in two. Bar height counts cells.",
        ),
        task(
          t("Ở cột vàng có bao nhiêu tế bào?", "How many cells does the gold bar represent?"),
          a * 2 ** b,
          t("Nhân đôi sau mỗi chu kì.", "Double the count each cycle."),
          `${a} × 2^${b}`,
        ),
        task(
          t(
            "Từ lúc bắt đầu, mất bao nhiêu phút để đạt gấp 4 lần số tế bào ở cột vàng?",
            "How many minutes from the start to reach four times the gold count?",
          ),
          20 * (b + 2),
          t("Gấp bốn cần thêm hai lần phân đôi.", "Quadrupling takes two more doublings."),
          `20 × (${b} + 2)`,
        ),
      );
    }
    case "sequence": {
      for (let i = 0; i < b; i++) {
        const count = a + 2 * i;
        box(0, i * 0.25, -i, count, 0.2, 0.95, "slate");
        for (let j = 0; j < count; j++)
          box(j - (count - 1) / 2, 0.35 + i * 0.25, -i, 0.84, 0.48, 0.72, i === b - 1 ? "gold" : "jade");
      }
      return frame(
        t(
          "Mỗi hàng sau nhiều hơn hàng ngay trước 2 ghế. Hàng cuối màu vàng.",
          "Each row adds two seats. Gold marks the last row.",
        ),
        task(
          t("Hàng cuối có bao nhiêu ghế?", "How many seats are in the last row?"),
          a + 2 * (b - 1),
          t("Số lần tăng ít hơn số hàng một đơn vị.", "There is one fewer increase than rows."),
          `${a} + 2 × (${b} − 1)`,
        ),
        task(
          t("Có thể bán tối đa bao nhiêu vé, mỗi ghế một vé?", "How many tickets can be sold, one per seat?"),
          b * (a + b - 1),
          t(
            "Nhân số hàng với trung bình của hàng đầu và cuối.",
            "Multiply the number of rows by the mean of the first and last.",
          ),
          `${b} × (${a} + ${a + 2 * (b - 1)}) : 2`,
        ),
      );
    }
    case "trig": {
      const seat = (i: number): Point => [a * Math.cos((i * pi) / 6), a + 1 + a * Math.sin((i * pi) / 6), 0];
      const hub: Point = [0, a + 1, 0];
      box(0, -0.14, 0, 2 * a + 0.6, 0.28, 2, "slate");
      path([[-a * 0.6, 0, -0.3], hub, [a * 0.6, 0, -0.3]], "slate", a * 0.044);
      path(
        points(49, (i) => seat(i / 4)),
        "jade",
        a * 0.024,
      );
      for (let i = 0; i < 12; i++) {
        rod(hub, seat(i), i === b ? "gold" : "blue", a * (i === b ? 0.046 : 0.014));
        ball(seat(i), a * (i === b ? 0.13 : 0.065), i === b ? "gold" : "jade");
      }
      ball(hub, a * 0.088, "coral");
      return frame(
        t(
          `Tâm cách mặt đất ${a + 1} m. Cabin vàng đi từ điểm ngoài cùng bên phải, ngược chiều kim đồng hồ, đến góc ${b * 30}°.`,
          `The hub is ${a + 1} m above ground. The gold cabin moves counterclockwise from the rightmost point to ${b * 30}°.`,
        ),
        task(
          t("Cabin cao bao nhiêu mét so với mặt đất?", "How many metres above ground is the cabin?"),
          seat(b)[1],
          t("Cộng độ cao tâm với thành phần đứng của bán kính.", "Add the vertical component to the hub height."),
          `${a + 1} + ${a} × sin(${b * 30}°)`,
        ),
        task(
          t(
            "Cabin cách đường thẳng đứng qua tâm bao nhiêu mét?",
            "How far in metres is the cabin from the vertical centre line?",
          ),
          Math.abs(seat(b)[0]),
          t("Lấy độ lớn của thành phần ngang.", "Take the absolute horizontal component."),
          `|${a} × cos(${b * 30}°)|`,
        ),
      );
    }
    case "limit": {
      const left = a / 2 ** b;
      for (let i = 1; i <= b; i++) {
        const d = a / 2 ** i;
        box(a - 1.5 * d, 0.25, 0, d * 0.985, 0.5, 1.6, i % 2 ? "jade" : "blue");
      }
      box(a - left / 2, 0.25, 0, left, 0.5, 1.6, "gold");
      rod([a, 0, -1], [a, 0, 1], "coral", 0.07);
      return frame(
        t(
          "Mỗi chặng đi một nửa đường còn lại. Đoạn vàng là khoảng cách chưa đi tới vạch cam.",
          "Each move halves the distance left. Gold marks the gap to the orange finish.",
        ),
        task(
          t("Rô-bốt còn cách đích bao nhiêu mét?", "How many metres remain?"),
          left,
          t("Chia đôi khoảng cách ban đầu sau mỗi chặng.", "Halve the initial distance once per step."),
          `${a} : 2^${b}`,
        ),
        task(
          t(
            "Sau thêm một chặng, tổng đoạn đường đã đi là bao nhiêu mét?",
            "After one more step, how many metres in total has it travelled?",
          ),
          a - left / 2,
          t("Lấy toàn bộ quãng đường trừ phần còn lại mới.", "Subtract the new gap from the full distance."),
          `${a} − ${a} : 2^${b + 1}`,
        ),
      );
    }
    case "derivative": {
      const side = a - 2 * b;
      box(0, -0.06, 0, side, 0.12, side, "gold");
      for (const s of [-1, 1]) {
        box(0, b / 2, (s * side) / 2, side, b, 0.1, "jade");
        box((s * side) / 2, b / 2, 0, 0.1, b, side, "blue");
      }
      return frame(
        t(
          "Cắt bốn hình vuông cạnh x từ tấm bìa vuông cạnh L rồi gấp lên. Đáy vàng có cạnh $L-2x$.",
          "Cut four squares of side x from a sheet of side L and fold up the sides. The gold base has side $L-2x$.",
        ),
        task(
          t("Hộp chứa bao nhiêu xăng-ti-mét khối?", "What is the volume in cubic centimetres?"),
          b * side ** 2,
          t("Nhân diện tích đáy với chiều cao.", "Multiply base area by height."),
          `${b} × (${a} − 2 × ${b})²`,
        ),
        task(
          t(
            "Đạo hàm thể tích theo cạnh cắt tại giá trị đang chọn là bao nhiêu?",
            "What is the derivative of volume with respect to cut size here?",
          ),
          side * (a - 6 * b),
          t("Dùng quy tắc tích với $V=x(L-2x)^2$.", "Apply the product rule to $V=x(L-2x)^2$."),
          `(${a} − 2 × ${b}) × (${a} − 6 × ${b})`,
        ),
      );
    }
    case "survey": {
      const f = (x: number) => a * (x ** 3 - 3 * x);
      const edge = 2.5;
      const terrain = points(81, (i) => {
        const x = i / 16 - edge;
        return [x * 3, f(x), 0];
      });
      path(terrain, "jade", 0.125);
      for (const x of [-1, 1]) ball([3 * x, f(x), 0], 0.26);
      box(0, b, 0, 16, 0.08, 1.5, "blue");
      return frame(
        t(
          "Mặt cắt bờ có cao độ $f(x)=a(x^3-3x)$ mét. Dải xanh lam là mực nước. Hai chấm vàng là cực trị.",
          "The bank profile is $f(x)=a(x^3-3x)$ metres. Blue marks the water level and gold marks the turning points.",
        ),
        task(
          t(
            "Độ chênh giữa hai cực trị là bao nhiêu mét?",
            "What is the height difference between the turning points in metres?",
          ),
          4 * a,
          t("Tính cao độ tại x bằng −1 và 1.", "Evaluate the profile at −1 and 1."),
          `2 × ${a} − (−2 × ${a})`,
        ),
        task(
          t(
            "Đường bờ và mực nước gặp nhau tại bao nhiêu điểm phân biệt?",
            "How many distinct intersections are there?",
          ),
          Math.abs(b) < 2 * a ? 3 : Math.abs(b) === 2 * a ? 2 : 1,
          t(
            "So sánh mực nước với cả hai cực trị. Tiếp xúc chỉ tính một lần.",
            "Compare the level to both extrema. Count a tangency only once.",
          ),
          `|${b}| ${Math.abs(b) < 2 * a ? "<" : Math.abs(b) > 2 * a ? ">" : "="} ${2 * a}`,
        ),
      );
    }
    case "integral": {
      for (let i = 0; i < 8; i++) {
        const h = a + ((b - a) * (i + 0.5)) / 8;
        box(i + 0.5, h / 2, 0, 0.963, h, 1.75, i < 4 ? "jade" : "blue");
      }
      rod([0, a, 1], [8, b, 1], "gold", 0.08);
      return frame(
        t(
          "Lưu lượng thay đổi tuyến tính theo đường vàng. Mỗi cột lấy lưu lượng giữa một phút. Bốn cột xanh lục là nửa đầu.",
          "Flow varies linearly along the gold line. Each bar takes a one-minute midpoint value. Green covers the first half.",
        ),
        task(
          t("Bơm được tổng cộng bao nhiêu lít?", "How many litres are pumped in total?"),
          4 * (a + b),
          t(
            "Diện tích hình thang bằng thời gian nhân lưu lượng trung bình.",
            "Multiply duration by the mean of the endpoint rates.",
          ),
          `8 × (${a} + ${b}) : 2`,
        ),
        task(
          t("Trong 4 phút đầu bơm được bao nhiêu lít?", "How many litres in the first four minutes?"),
          3 * a + b,
          t("Tìm lưu lượng ở phút thứ tư trước.", "Find the rate at minute four first."),
          `4 × (${a} + (${a} + ${b}) : 2) : 2`,
        ),
      );
    }
    case "vector": {
      const start: Point = [0, 0, 0],
        turn: Point = [a, 0, 0],
        end: Point = [a, 0, -b];
      path([start, turn, end], "jade", 0.09);
      rod(start, end, "gold", 0.085);
      ball(start, 0.19, "blue");
      ball(turn, 0.16, "jade");
      ball(end, 0.22, "coral");
      return frame(
        t(
          "Đi theo đường xanh từ điểm xanh lam sang đông rồi lên bắc. Đường vàng là vectơ dịch chuyển tới điểm cam.",
          "Travel east then north along the green route from blue. Gold gives the displacement to orange.",
        ),
        task(
          t("Độ dài vectơ dịch chuyển bằng bao nhiêu km?", "What is the displacement magnitude in km?"),
          Math.hypot(a, b),
          t("Hai thành phần vuông góc nhau.", "The two components are perpendicular."),
          `√(${a}² + ${b}²)`,
        ),
        task(
          t("Đi thẳng thay vì đi theo hai chặng tiết kiệm bao nhiêu km?", "How many km does the direct route save?"),
          a + b - Math.hypot(a, b),
          t("Lấy tổng hai cạnh trừ đường chéo.", "Subtract the diagonal from the two legs."),
          `${a} + ${b} − √(${a}² + ${b}²)`,
        ),
      );
    }
    case "analytic": {
      const half = Math.sqrt(a * a - b * b);
      path(
        points(65, (i) => [a * Math.cos((pi * i) / 32), 0, a * Math.sin((pi * i) / 32)]),
        "jade",
        0.12,
      );
      path(
        [
          [0, 0, 0],
          [0, 0, b],
          [half, 0, b],
          [0, 0, 0],
        ],
        "slate",
        0.06,
      );
      rod([-half, 0, b], [half, 0, b], "gold", 0.14);
      ball([0, 0, 0], 0.2, "blue");
      for (const x of new Set([-half, half])) ball([x, 0, b], 0.24, "coral");
      return frame(
        t(
          "Đường cầu cách tâm một khoảng vuông góc đã biết. Khi tiếp xúc, hai đầu cầu trùng nhau.",
          "The bridge line is a given perpendicular distance from the centre. Its endpoints coincide at tangency.",
        ),
        task(
          t("Chiều dài phần cầu trên mặt hồ bằng bao nhiêu mét?", "How long is the bridge over the lake in metres?"),
          2 * half,
          t("Dùng Pythagore cho nửa dây cung.", "Use Pythagoras for the half-chord."),
          `2 × √(${a}² − ${b}²)`,
        ),
        task(
          t(
            "Dời cầu qua tâm thì phần trên hồ dài thêm mấy mét?",
            "How many metres longer would a bridge through the centre be?",
          ),
          2 * (a - half),
          t("So sánh với đường kính.", "Compare with the diameter."),
          `2 × (${a} − √(${a}² − ${b}²))`,
        ),
      );
    }
    case "triangle": {
      const apex: Point = [0, b, 0],
        r = a / 2;
      const corners: Point[] = [
        [-r, 0, -r],
        [r, 0, -r],
        [r, 0, r],
        [-r, 0, r],
      ];
      face(corners, "blue");
      for (let i = 0; i < 4; i++) {
        const u = corners[i]!,
          v = corners[(i + 1) % 4]!;
        if (i !== 2) face([u, v, apex], i === 0 ? "blue" : "jade");
        path([apex, u, v], "slate", 0.045);
      }
      rod([0, 0, 0], apex, "gold", 0.09);
      rod([0, 0, r], apex, "coral", 0.08);
      return frame(
        t(
          "Đỉnh ở trên tâm đáy vuông. Mở mặt trước để thấy đường cao vàng và đường cao mặt bên màu cam.",
          "The apex is over the square centre. The cutaway shows the gold vertical height and orange slant height.",
        ),
        task(
          t("Thể tích lều bằng bao nhiêu mét khối?", "What is the volume in cubic metres?"),
          (a * a * b) / 3,
          t("Lấy một phần ba tích diện tích đáy và chiều cao.", "Take one third of base area times height."),
          `${a}² × ${b} : 3`,
        ),
        task(
          t("Đường cao mặt bên dài bao nhiêu mét?", "What is the slant height in metres?"),
          Math.hypot(r, b),
          t("Hai cạnh góc vuông là chiều cao và nửa cạnh đáy.", "Use the vertical height and half a base edge."),
          `√(${b}² + (${a} : 2)²)`,
        ),
      );
    }
    case "combo": {
      const teams = points(a, (i) => [3 * Math.cos((2 * pi * i) / a), 0, 3 * Math.sin((2 * pi * i) / a)]);
      teams.forEach((p, i) => {
        ball(p, 0.22, i ? "jade" : "gold");
        for (const v of teams.slice(i + 1))
          for (let j = 0; j < b; j++) rod([p[0], j * 0.13, p[2]], [v[0], j * 0.13, v[2]], i ? "blue" : "gold", 0.033);
      });
      return frame(
        t(
          "Mỗi nút là một đội. Mỗi cặp gặp nhau một trận mỗi lượt. Các đường vàng thuộc một đội.",
          "Each node is a team. Every pair plays once per round. Gold lines belong to one team.",
        ),
        task(
          t("Cần tổ chức tổng cộng bao nhiêu trận?", "How many matches are needed in total?"),
          (a * (a - 1) * b) / 2,
          t("Chọn hai đội, bỏ thứ tự rồi nhân số lượt.", "Choose an unordered pair and multiply by rounds."),
          `${a} × (${a} − 1) × ${b} : 2`,
        ),
        task(
          t("Đội vàng chơi bao nhiêu trận?", "How many matches does the gold team play?"),
          (a - 1) * b,
          t("Mỗi đội gặp tất cả các đội khác.", "Each team plays every other team."),
          `(${a} − 1) × ${b}`,
        ),
      );
    }
    case "probability": {
      let hit = 0;
      for (let i = 1; i <= 6; i++)
        for (let j = 1; j <= 6; j++) {
          const yes = i >= a && i + j === b;
          if (yes) hit++;
          const h = i < a ? 0.1 : yes ? 1.1 : 0.48;
          box(i, h / 2, -j, 0.93, h, 0.93, i < a ? "mist" : yes ? "gold" : "jade");
        }
      return frame(
        t(
          "Mỗi ô là một cặp có thứ tự từ hai lần gieo độc lập. Xúc xắc đầu tăng từ trái sang phải. Ô xám bị loại, ô vàng thỏa tổng.",
          "Each cell is an ordered pair of independent rolls. The first die increases to the right. Grey is excluded. Gold meets the target.",
        ),
        task(
          t(
            `Biết mặt đầu ít nhất là ${a}, có bao nhiêu cặp còn có thể xảy ra?`,
            `Given a first roll of at least ${a}, how many pairs remain possible?`,
          ),
          6 * (7 - a),
          t("Nhân số cột còn lại với sáu.", "Multiply remaining columns by six."),
          `(7 − ${a}) × 6`,
        ),
        task(
          t(
            `Với điều kiện trên, xác suất được tổng ${b} bằng bao nhiêu phần trăm?`,
            `Under that condition, what percentage gives a sum of ${b}?`,
          ),
          (100 * hit) / (6 * (7 - a)),
          t(
            "Chia số ô vàng cho số ô không bị loại, rồi nhân 100.",
            "Divide gold cells by all eligible cells and multiply by 100.",
          ),
          `${hit} : ${6 * (7 - a)} × 100`,
        ),
      );
    }
    case "thong-ke": {
      for (let i = -2; i <= 2; i++) {
        const h = a + b * i;
        box(2 * i, h / 2, 0, 1.72, h, 2, i === 0 ? "gold" : "jade");
      }
      rod([-5, a, 1.2], [5, a, 1.2], "coral", 0.075);
      const values = [a - 2 * b, a - b, a, a + b, a + 2 * b];
      return frame(
        t(
          `Số sản phẩm trong 5 ngày là ${values.join(", ")}. Đường cam đi qua mức trung bình.`,
          `Five daily outputs are ${values.join(", ")}. Orange shows their mean.`,
        ),
        task(
          t("Trung bình mỗi ngày làm bao nhiêu sản phẩm?", "What is the mean daily output?"),
          a,
          t("Cộng năm số rồi chia cho năm.", "Sum all five values and divide by five."),
          `(${values.join(" + ")}) : 5`,
        ),
        task(
          t("Phương sai của cả 5 ngày là bao nhiêu (chia cho 5)?", "What is the population variance (divide by 5)?"),
          2 * b * b,
          t("Các độ lệch đối xứng quanh 0. Bình phương từng độ lệch.", "Square each deviation from the centre."),
          `(2 × ${2 * b}² + 2 × ${b}²) : 5`,
        ),
      );
    }
    case "linear-algebra": {
      const p: Point[] = [
        [0, 0, 0],
        [a, 0, 0],
        [a + b, 0, -2],
        [b, 0, -2],
      ];
      face(p, "jade");
      path([...p, p[0]!], "slate", 0.047);
      path(
        [
          [0, 0.1, 0],
          [1, 0.1, 0],
          [1, 0.1, -1],
          [0, 0.1, -1],
          [0, 0.1, 0],
        ],
        "gold",
        0.055,
      );
      ball(p[2]!, 0.12, "coral");
      return frame(
        t(
          "Viền vàng là ô đơn vị. Phép biến đổi $(x,y)\\mapsto(ax+by,2y)$ tạo hình bình hành xanh. Điểm cam là ảnh của $(1,1)$.",
          "Gold outlines the unit square. The map $(x,y)\\mapsto(ax+by,2y)$ produces the green parallelogram. Orange is the image of $(1,1)$.",
        ),
        task(
          t("Diện tích ô sau biến đổi là bao nhiêu?", "What is the transformed area?"),
          2 * a,
          t(
            "Dùng trị tuyệt đối của định thức. Phép trượt giữ diện tích.",
            "Use the absolute determinant. Shear preserves area.",
          ),
          `|${a} × 2 − ${b} × 0|`,
        ),
        task(
          t("Hoành độ của điểm cam là bao nhiêu?", "What is the x-coordinate of the orange point?"),
          a + b,
          t("Áp dụng hàng đầu của ma trận cho (1, 1).", "Apply the first matrix row to (1, 1)."),
          `${a} × 1 + ${b} × 1`,
        ),
      );
    }
    case "calculus-advanced": {
      const sample = (x: number, y: number): Point => [x, (x * x + y * y) / 5, -y];
      for (let i = -3; i < 3; i++)
        for (let j = -3; j < 3; j++) {
          const p = sample(i, j),
            q = sample(i + 1, j),
            r = sample(i + 1, j + 1),
            s = sample(i, j + 1);
          face([p, q, r, s], (i + j) % 2 ? "blue" : "jade");
          path([p, q, r, s, p], "mist", 0.015);
        }
      const pos = sample(a, b);
      ball(pos, 0.2, "gold");
      const step = 0.65;
      const plane = (x: number, y: number): Point => [a + x, pos[1] + (2 * a * x + 2 * b * y) / 5, -b - y];
      path(
        [plane(-step, -step), plane(step, -step), plane(step, step), plane(-step, step), plane(-step, -step)],
        "coral",
        0.04,
      );
      return frame(
        t(
          "Chấm vàng trên $f(x,y)=x^2+y^2$ có khung tiếp diện màu cam. Trục đứng được thu nhỏ 5 lần.",
          "Gold marks a point on $f(x,y)=x^2+y^2$. Orange outlines the tangent plane. Vertical scale is compressed by five.",
        ),
        task(
          t("Giá trị hàm số tại chấm vàng bằng bao nhiêu?", "What is the function value at the gold point?"),
          a * a + b * b,
          t("Tính tổng bình phương hai tọa độ.", "Add the squared coordinates."),
          `(${a})² + (${b})²`,
        ),
        task(
          t(
            "Đạo hàm theo hướng đơn vị $(\\frac{3}{5},\\frac{4}{5})$ bằng bao nhiêu?",
            "What is the directional derivative along the unit vector $(\\frac{3}{5},\\frac{4}{5})$?",
          ),
          (6 * a + 8 * b) / 5,
          t(
            "Lấy tích vô hướng của gradient $(2x,2y)$ và vectơ đơn vị.",
            "Dot the gradient $(2x,2y)$ with the unit vector.",
          ),
          `(6 × (${a}) + 8 × (${b})) : 5`,
        ),
      );
    }
    case "probability-advanced": {
      let ways = 1;
      for (let i = 0; i <= a; i++) {
        const h = (ways / 2 ** a) * 12;
        box(i * b, h / 2, 0, 0.8, h, 1.3, i === Math.floor(a / 2) ? "gold" : "jade");
        ways = (ways * (a - i)) / (i + 1);
      }
      return frame(
        t(
          "Tung độc lập một đồng xu cân đối. Mặt sấp được 0 điểm. Từ trái sang phải, số mặt ngửa tăng từ 0 đến hết số lần tung. Chiều cao tỉ lệ với xác suất.",
          "Flip a fair coin independently. Tails pays zero. Bars run from zero heads to all heads. Height is proportional to probability.",
        ),
        task(
          t("Kỳ vọng tổng điểm bằng bao nhiêu?", "What is the expected total score?"),
          (a * b) / 2,
          t("Mỗi lần tung nhận trung bình một nửa số điểm thưởng.", "Each flip earns half the reward on average."),
          `${a} × ${b} : 2`,
        ),
        task(
          t("Phương sai của tổng điểm bằng bao nhiêu?", "What is the variance of the total score?"),
          (a * b * b) / 4,
          t(
            "Số mặt ngửa có phương sai bằng một phần tư số lần tung. Nhân với bình phương mức thưởng.",
            "The count variance is a quarter of the flips. Multiply by the squared reward.",
          ),
          `${a} × ${b}² : 4`,
        ),
      );
    }
  }
}
