import type { Lang } from "../../lib/math.ts";
import type { BasicId } from "../catalog.ts";
import type { ConceptId } from "./concepts.ts";
import type { SliceId } from "./slices.ts";
<<<<<<< HEAD
import type { ViewId } from "./views.ts";
import { points, task, workshop, type Frame, type Point } from "./model.ts";

export function basics(id: Exclude<BasicId, ConceptId | SliceId | ViewId>, a: number, b: number, lang: Lang): Frame {
=======
import { points, task, workshop, type Frame, type Point } from "./model.ts";

export function basics(id: Exclude<BasicId, ConceptId | SliceId>, a: number, b: number, lang: Lang): Frame {
>>>>>>> origin/main
  const { frame, t, box, ball, path, face, rod } = workshop(lang);
  switch (id) {
    case "add": {
      box(2, -0.16, 0.6, 5.2, 0.28, 2.55, "slate");
      [a, b].forEach((count, row) => {
        for (let i = 0; i < count; i++) {
          ball([i, 0.42, row * 1.18], 0.45, row ? "gold" : "jade");
          rod([i, 0.8, row * 1.18], [i + 0.06, 1.04, row * 1.18], "slate");
        }
      });
      return frame(
        t("Mỗi hàng có năm chỗ. Hãy lấp đầy cả hai hàng.", "Each row holds five apples. Fill both rows."),
        task(
          t("Trong giỏ có tất cả bao nhiêu quả táo?", "How many apples are in the basket?"),
          a + b,
          t("Gộp hai hàng lại.", "Add both rows."),
          `${a} + ${b}`,
        ),
        task(
          t("Cần thêm mấy quả để có đủ 10 quả?", "How many more apples make ten?"),
          10 - a - b,
          t("Đếm chỗ trống của từng hàng.", "Count empty spaces in both rows."),
          `10 − (${a} + ${b})`,
        ),
      );
    }
    case "subtract": {
      for (let i = 0; i < a; i++) {
        const x = i % 5,
          z = Math.floor(i / 5);
        box(x, 0, z, 0.92, 0.1, 0.92, "mist");
        if (i < a - b) rod([x, 0.05, z], [x, 0.91, z], "jade", 0.37);
      }
      return frame(
        t("Ô trống là chỗ của cốc đã bán.", "An empty tile marks a cup sold."),
        task(
          t("Còn mấy cốc nước?", "How many cups remain?"),
          a - b,
          t("Bớt số cốc đã bán.", "Subtract the cups sold."),
          `${a} − ${b}`,
        ),
        task(
          t("Pha thêm 2 cốc thì có mấy cốc?", "How many cups after making two more?"),
          a - b + 2,
          t("Cộng thêm hai vào số còn lại.", "Add two to what remains."),
          `${a} − ${b} + 2`,
        ),
      );
    }
    case "multiply": {
      for (let i = 0; i < a; i++)
        for (let j = 0; j < b; j++) {
          box(j, 0.18, i, 0.82, 0.32, 0.75);
          box(j, 0.56, i - 0.32, 0.82, 0.56, 0.15, i === 0 ? "gold" : "blue");
        }
      return frame(
        t(
          "Mỗi hàng có số ghế như nhau. Hàng màu vàng dành cho khách mời.",
          "All rows have the same size. The gold row is reserved.",
        ),
        task(
          t("Hội trường có bao nhiêu ghế?", "How many seats are there?"),
          a * b,
          t("Nhân số hàng với số ghế một hàng.", "Multiply rows by seats per row."),
          `${a} × ${b}`,
        ),
        task(
          t("Còn bao nhiêu ghế cho học sinh?", "How many seats are left for students?"),
          (a - 1) * b,
          t("Bỏ hàng ghế dành riêng.", "Exclude the reserved row."),
          `(${a} − 1) × ${b}`,
        ),
      );
    }
    case "divide": {
      const k = Math.floor(a / b),
        r = a % b;
      for (let i = 0; i < b; i++) {
        box(i, 0, 0, 0.94, 0.14, 1, "slate");
        for (let j = 0; j < k; j++) rod([i, 0.11 + j * 0.32, 0], [i, 0.38 + j * 0.32, 0], "gold", 0.41);
      }
      for (let i = 0; i < r; i++) ball([i, 0.2, 1.2], 0.28, "coral");
      return frame(
        t(
          "Chia đều các bánh nguyên chiếc. Bánh dư màu cam đặt riêng.",
          "Distribute whole buns evenly. Orange buns are left over.",
        ),
        task(
          t("Mỗi khay nhận nhiều nhất mấy bánh?", "How many whole buns per tray at most?"),
          k,
          t("Tìm thương nguyên.", "Use the whole part of the quotient."),
          `${a} : ${b} = ${k} ${t("dư", "remainder")} ${r}`,
        ),
        task(
          t("Còn dư mấy bánh?", "How many buns remain?"),
          r,
          t("Lấy số bánh trừ đi số đã chia.", "Subtract all buns on trays."),
          `${a} − ${k} × ${b}`,
        ),
      );
    }
    case "mean": {
      const mid = (a + b) / 2;
      [a, b].forEach((v, i) => box(i * 3, v / 2, 0, 2.6, v, 2.6, i ? "blue" : "jade"));
      rod([-1.5, mid, 1.4], [4.5, mid, 1.4], "gold", 0.08);
      return frame(
        t(
          "Hai thùng giống nhau. Vạch vàng chỉ mực nước sau khi san đều.",
          "The tanks are identical. Gold marks the balanced level.",
        ),
        task(
          t("Sau khi san đều, mỗi thùng có bao nhiêu lít?", "How many litres per tank after balancing?"),
          mid,
          t("Chia tổng lượng nước cho hai.", "Divide the total by two."),
          `(${a} + ${b}) : 2`,
        ),
        task(
          t("Cần chuyển bao nhiêu lít từ thùng nhiều sang thùng ít?", "How many litres must change tanks?"),
          Math.abs(a - b) / 2,
          t("Mỗi lít chuyển đi làm chênh lệch giảm hai lít.", "Each litre moved reduces the difference by two."),
          `(${Math.max(a, b)} − ${Math.min(a, b)}) : 2`,
        ),
      );
    }
    case "discount": {
      const cut = (a * b) / 100;
      box((a - cut) / 2, 1, 0, a - cut, 2, 4);
      box(a - cut / 2, 1.55, 0, cut, 2, 4, "gold");
      return frame(
        t(
          "Thanh xanh là phần phải trả, phần vàng là số tiền được giảm. Tính theo nghìn đồng.",
          "Green is the price paid, gold is the saving. Use thousands of VND.",
        ),
        task(
          t("Một cuốn vở giảm bao nhiêu nghìn đồng?", "How much do you save on one notebook?"),
          cut,
          t("Tính phần trăm của giá gốc.", "Take the discount percentage of the original price."),
          `${a} × ${b} : 100`,
        ),
        task(
          t("Mua hai cuốn phải trả bao nhiêu nghìn đồng?", "How much do you pay for two notebooks?"),
          2 * (a - cut),
          t("Nhân đôi giá sau giảm.", "Double the discounted price."),
          `2 × ${a} × (100 − ${b}) : 100`,
        ),
      );
    }
    case "gcd": {
      let d = a,
        r = b;
      while (r) [d, r] = [r, d % r];
      for (let x = 0; x < a; x += d)
        for (let z = 0; z < b; z += d)
          box(x + d / 2, 0, z + d / 2, d - 0.06, 0.23, d - 0.06, (x + z) % (2 * d) ? "gold" : "jade");
      return frame(
        t(
          "Dùng gạch cùng cỡ, cạnh nguyên mét, không cắt viên nào. Bỏ qua mạch gạch.",
          "Use identical uncut square tiles with whole-metre sides. Ignore grout.",
        ),
        task(
          t("Cạnh viên gạch lớn nhất dài mấy mét?", "What is the largest tile side in metres?"),
          d,
          t("Tìm ước chung lớn nhất của hai kích thước.", "Find the greatest common divisor."),
          ` ${t("ƯCLN", "GCD")}(${a}, ${b})`,
        ),
        task(
          t("Cần bao nhiêu viên cỡ lớn nhất?", "How many of the largest tiles are needed?"),
          (a * b) / d ** 2,
          t("Chia diện tích sân cho diện tích một viên.", "Divide the yard area by one tile area."),
          `${a} × ${b} : ${d}²`,
        ),
      );
    }
    case "angles": {
      const left = Math.tan((a * Math.PI) / 180),
        right = Math.tan((b * Math.PI) / 180);
      const x = (6 * right) / (left + right),
        y = x * left;
      const ridge: Point = [x, y, 0];
      face([[0, 0, 0], ridge, [x, y, -3], [0, 0, -3]], "jade");
      face([[6, 0, 0], ridge, [x, y, -3], [6, 0, -3]], "blue");
      path([[0, 0, 0], ridge, [6, 0, 0], [0, 0, 0]], "gold", 0.08);
      rod(ridge, [x * 1.28, y * 1.28, 0], "coral");
      return frame(
        t(
          "Góc trái và phải đo từ đáy. Thanh cam nối dài cạnh bên trái qua đỉnh.",
          "Both angles start at the base. Orange extends the left slope past the ridge.",
        ),
        task(
          t("Góc trong ở đỉnh mái bằng bao nhiêu độ?", "What is the inside ridge angle in degrees?"),
          180 - a - b,
          t("Tổng ba góc tam giác là 180°.", "Triangle angles sum to 180°."),
          `180 − ${a} − ${b}`,
        ),
        task(
          t("Góc ngoài tại đỉnh mái bằng bao nhiêu độ?", "What is the exterior ridge angle in degrees?"),
          a + b,
          t("Cộng hai góc trong không kề góc ngoài.", "Add the two opposite interior angles."),
          `${a} + ${b}`,
        ),
      );
    }
    case "fractions": {
      for (let x = 0; x < 6; x++) for (let z = 0; z < b; z++) box(x, 0, z, 0.94, 0.35, 0.94, x < a ? "jade" : "mist");
      return frame(
        t(
          "Tô xanh cùng số cột ở tất cả các hàng. Bức tranh rộng sáu cột.",
          "Paint the same columns green in every row. The mosaic is six columns wide.",
        ),
        task(
          t("Có bao nhiêu ô xanh?", "How many tiles are green?"),
          a * b,
          t("Nhân số cột xanh với số hàng.", "Multiply green columns by rows."),
          `${a} × ${b}`,
        ),
        task(
          t("Còn bao nhiêu ô chưa tô?", "How many tiles are unpainted?"),
          (6 - a) * b,
          t("Tính số cột chưa tô trước.", "Find unpainted columns first."),
          `(6 − ${a}) × ${b}`,
        ),
      );
    }
    case "motion": {
      const dt = b / (a - 8),
        end = a * dt;
      [0, b].forEach((start, i) => {
        const z = (i - 0.5) * end * 0.12;
        box((start + end) / 2, 0, z, end - start, end * 0.025, end * 0.09, i ? "gold" : "jade");
        ball([start, end * 0.05, z], end * 0.038, i ? "gold" : "jade");
      });
      rod([end, -0.03, -end * 0.13], [end, -0.03, end * 0.13], "coral", end * 0.015);
      return frame(
        t(
          "Xe vàng chạy 8 km/h. Hai dải là quãng đường mỗi xe đi tới vạch gặp nhau.",
          "Gold travels at 8 km/h. Each strip runs from the starting point to the meeting line.",
        ),
        task(
          t("Xe sau đuổi kịp sau bao nhiêu giờ?", "How many hours until they meet?"),
          dt,
          t("Chia khoảng cách đầu cho hiệu vận tốc.", "Divide the lead by the relative speed."),
          `${b} : (${a} − 8)`,
        ),
        task(
          t("Xe sau đã đi bao nhiêu km khi gặp nhau?", "How far does the chaser travel in km?"),
          end,
          t("Nhân vận tốc xe sau với thời gian đuổi kịp.", "Multiply the chaser speed by time."),
          `${a} × ${b} : (${a} − 8)`,
        ),
      );
    }
    case "pythagoras": {
      box(-0.12, a / 2, 0, 0.22, a, 2, "blue");
      box(b / 2, -0.11, 0, b, 0.22, 2, "slate");
      for (const z of [-0.55, 0.55]) rod([0, a, z], [b, 0, z], "gold", 0.09);
      for (let i = 1; i < 9; i++)
        rod([(b * i) / 9, a * (1 - i / 9), -0.55], [(b * i) / 9, a * (1 - i / 9), 0.55], "jade", 0.065);
      return frame(
        t(
          "Tường vuông góc với sàn. Hai thanh vàng chạy suốt chiều dài thang.",
          "The wall is perpendicular to the floor. Each gold rail spans the ladder.",
        ),
        task(
          t("Thang dài bao nhiêu mét?", "How long is the ladder in metres?"),
          Math.hypot(a, b),
          t("Dùng định lý Pythagore cho cạnh huyền.", "Use Pythagoras for the hypotenuse."),
          `√(${a}² + ${b}²)`,
        ),
        task(
          t(
            "Tam giác giữa thang, sàn và tường có diện tích bao nhiêu mét vuông?",
            "What is the area of the triangle in square metres?",
          ),
          (a * b) / 2,
          t("Nhân đáy với chiều cao rồi chia đôi.", "Take half the product of base and height."),
          `${a} × ${b} : 2`,
        ),
      );
    }
    case "discriminant": {
      const h = b - a * a;
      path(
        points(49, (i) => {
          const u = (i - 24) / 8;
          return [a + u, u * u + h, 0];
        }),
        "jade",
        0.085,
      );
      box(a, -0.08, 0, 7, 0.12, 0.75, "slate");
      if (h <= 0) for (const x of new Set([a - Math.sqrt(-h), a + Math.sqrt(-h)])) ball([x, 0, 0], 0.18);
      return frame(
        t(`Ray có độ cao $y=x^2-2ax+b$. Mặt sàn ở $y=0$.`, `The rail follows $y=x^2-2ax+b$. The floor is at $y=0$.`),
        task(
          t(
            "Biệt thức của phương trình giao điểm bằng bao nhiêu?",
            "What is the discriminant of the intersection equation?",
          ),
          -4 * h,
          t("Hệ số của x là âm hai lần a.", "The linear coefficient is negative twice a."),
          `4 × (${a}² − ${b})`,
        ),
        task(
          t("Ray chạm hoặc cắt sàn tại mấy điểm phân biệt?", "How many distinct points touch the floor?"),
          h > 0 ? 0 : h === 0 ? 1 : 2,
          t("So sánh biệt thức với 0.", "Compare the discriminant with zero."),
          h > 0 ? "Δ < 0" : h === 0 ? "Δ = 0" : "Δ > 0",
        ),
      );
    }
  }
}
