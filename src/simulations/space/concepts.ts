/**
 * Mô hình 3D và hai bài vận dụng cho sáu mô phỏng main có mà PR #29 chưa có:
 * lãi kép, cát tuyến, tổng Riemann, tung đồng xu, Bayes và phân phối nhị thức.
 */
import type { Lang } from "../../lib/math.ts";
import { points, task, workshop, type Frame } from "./model.ts";

export const conceptIds = ["growth", "secant", "riemann", "coins", "bayes", "distributions"] as const;
export type ConceptId = (typeof conceptIds)[number];

export function isConcept(id: string): id is ConceptId {
  return (conceptIds as readonly string[]).includes(id);
}

export function concepts(id: ConceptId, a: number, b: number, lang: Lang): Frame {
  const { frame, t, box, ball, path, face, rod } = workshop(lang);
  switch (id) {
    case "growth": {
      const r = a / 100;
      const compound = 10 * (1 + r) ** b;
      const simple = 10 * (1 + r * b);
      for (let n = 0; n <= b; n++) {
        const c = 10 * (1 + r) ** n, s = 10 * (1 + r * n);
        box(n * 0.9, s / 8, -0.45, 0.5, s / 4, 0.5, "jade");
        box(n * 0.9, c / 8, 0.45, 0.5, c / 4, 0.5, n === b ? "gold" : "blue");
      }
      return frame(
        t(
          "Gửi 10 triệu đồng. Mỗi cặp cột là một năm: cột xanh lá theo lãi đơn, cột xanh dương theo lãi kép. Cột vàng là năm cuối.",
          "Save 10 million VND. Each pair of columns is one year: green for simple interest, blue for compound interest. Gold is the final year.",
        ),
        task(
          t("Sau số năm đã chọn, tiền lãi kép cho tổng cộng bao nhiêu triệu đồng?", "After the chosen years, how many million VND does compound interest give in total?"),
          compound,
          t("Nhân 10 với (1 + r) lũy thừa số năm.", "Multiply 10 by (1 + r) raised to the number of years."),
          `10 × (1 + ${a}%)^${b}`,
        ),
        task(
          t("Lãi kép hơn lãi đơn bao nhiêu triệu đồng?", "How many million VND more does compound interest give than simple interest?"),
          compound - simple,
          t("Lãi đơn là 10 · (1 + r · n). Lấy lãi kép trừ đi.", "Simple interest gives 10 · (1 + r · n). Subtract it from compound."),
          `10 × (1 + ${a}%)^${b} − 10 × (1 + ${a}% × ${b})`,
        ),
      );
    }
    case "secant": {
      const h = b / 10;
      const curve = points(41, (i) => {
        const x = (i * (a + 1.5)) / 40;
        return [x, (x * x) / 4, 0];
      });
      path(curve, "jade", 0.06);
      box((a + 1.5) / 2, -0.12, 0, a + 2, 0.2, 1.6, "slate");
      ball([a, (a * a) / 4, 0], 0.16, "gold");
      ball([a + h, ((a + h) * (a + h)) / 4, 0], 0.16, "coral");
      rod([a - 0.6, ((a * a) / 4) - 0.6 * (2 * a + h) / 4, 0], [a + h + 0.6, (((a + h) * (a + h)) / 4) + 0.6 * (2 * a + h) / 4, 0], "blue", 0.04);
      return frame(
        t(
          "Xe đi được s = t² mét sau t giây. Điểm vàng ở thời điểm a, điểm cam ở thời điểm a + h, thanh xanh là cát tuyến nối hai điểm.",
          "A car covers s = t² metres after t seconds. Gold marks time a, orange marks time a + h, and the blue bar is the secant through them.",
        ),
        task(
          t("Vận tốc trung bình giữa hai thời điểm là bao nhiêu m/s?", "What is the average speed between the two times, in m/s?"),
          2 * a + h,
          t("Lấy quãng đường chênh lệch chia cho h.", "Divide the change in distance by h."),
          `((${a} + ${h})² − ${a}²) : ${h}`,
        ),
        task(
          t("Vận tốc trung bình lớn hơn vận tốc tức thời tại a bao nhiêu m/s?", "By how many m/s does the average speed exceed the instant speed at a?"),
          h,
          t("Vận tốc tức thời tại a là 2a.", "The instant speed at a is 2a."),
          `(2 × ${a} + ${h}) − 2 × ${a}`,
        ),
      );
    }
    case "riemann": {
      const w = b / a;
      let sum = 0;
      for (let i = 0; i < a; i++) {
        const mid = (i + 0.5) * w, height = mid * mid;
        sum += w * height;
        box(mid, height / 2, 0, w * 0.92, Math.max(height, 0.02), 1.2, i % 2 ? "jade" : "blue");
      }
      path(points(41, (i) => [(i * b) / 40, ((i * b) / 40) ** 2, 0.7]), "gold", 0.05);
      return frame(
        t(
          "Vận tốc là v = t² m/s trong b giây đầu. Mỗi khối có chiều cao bằng vận tốc ở giữa khoảng thời gian của nó, đường vàng là đồ thị vận tốc.",
          "Speed is v = t² m/s for the first b seconds. Each block is as tall as the speed at the middle of its time slot, and the gold line is the speed graph.",
        ),
        task(
          t("Tổng diện tích các khối, tức quãng đường ước lượng, bằng bao nhiêu mét?", "What is the total area of the blocks, the estimated distance, in metres?"),
          sum,
          t("Cộng chiều rộng nhân chiều cao của từng khối.", "Add width times height for every block."),
          `Σ ${w.toFixed(2)} × (${t("điểm giữa", "midpoint")})²`,
        ),
        task(
          t("Ước lượng thấp hơn quãng đường đúng bao nhiêu phần trăm?", "By what percentage is the estimate below the exact distance?"),
          (100 * (b ** 3 / 3 - sum)) / (b ** 3 / 3),
          t(
            "Quãng đường đúng là b³ : 3. Lấy phần chênh lệch chia cho quãng đường đúng rồi nhân 100.",
            "The exact distance is b³ : 3. Divide the gap by the exact distance and multiply by 100.",
          ),
          `(${b}³ : 3 − ${t("ước lượng", "estimate")}) : (${b}³ : 3) × 100`,
        ),
      );
    }
    case "coins": {
      const p = a / 10, n = 10 * b;
      const heads = n * p;
      box(0, heads / 20, 0, 1, heads / 10, 1, "gold");
      box(1.6, (n - heads) / 20, 0, 1, (n - heads) / 10, 1, "slate");
      for (let i = 0; i < Math.min(b, 10); i++) ball([3.2, 0.12 + i * 0.26, 0], 0.22, i % 2 ? "gold" : "coral");
      face([[-0.8, 0, -0.8], [4, 0, -0.8], [4, 0, 0.8], [-0.8, 0, 0.8]], "mist");
      return frame(
        t(
          "Tung đồng xu nhiều lần độc lập. Cột vàng là số mặt ngửa trung bình, cột xám là số mặt sấp trung bình.",
          "Flip a coin many times independently. The gold column is the average number of heads, the grey one the average number of tails.",
        ),
        task(
          t("Kỳ vọng số mặt ngửa là bao nhiêu?", "What is the expected number of heads?"),
          heads,
          t("Nhân số lần tung với xác suất ngửa.", "Multiply the number of flips by the chance of heads."),
          `${n} × ${p}`,
        ),
        task(
          t("Độ lệch chuẩn của số mặt ngửa là bao nhiêu?", "What is the standard deviation of the number of heads?"),
          Math.sqrt(n * p * (1 - p)),
          t("Lấy căn của n · p · (1 − p).", "Take the square root of n · p · (1 − p)."),
          `√(${n} × ${p} × ${(10 - a) / 10})`,
        ),
      );
    }
    case "bayes": {
      // 10 000 người để mọi số người đều nguyên: 90a dương tính thật, (100 − a)(10 − b) dương tính giả.
      const ill = 100 * a, truePositive = 90 * a;
      const falsePositive = (100 - a) * (10 - b);
      box(0, truePositive / 400, 0, 1, truePositive / 200, 1, "coral");
      box(1.5, falsePositive / 400, 0, 1, falsePositive / 200, 1, "blue");
      box(3, ill / 400, 0, 1, ill / 200, 1, "slate");
      rod([-0.6, 0, 0.8], [3.6, 0, 0.8], "mist", 0.03);
      return frame(
        t(
          "Xét 10.000 người. Cột cam là người bệnh có kết quả dương tính, cột xanh là người khỏe nhưng dương tính, cột xám là tất cả người bệnh. Xét nghiệm phát hiện đúng 90% người bệnh.",
          "Take 10,000 people. Orange is ill people who test positive, blue is healthy people who test positive, grey is everyone who is ill. The test catches 90% of ill people.",
        ),
        task(
          t("Có bao nhiêu người khỏe nhưng dương tính?", "How many healthy people test positive?"),
          falsePositive,
          t("Người khỏe nhân với (100% − độ đặc hiệu).", "Multiply the healthy people by (100% − specificity)."),
          `(10000 − ${ill}) × ${10 - b}%`,
        ),
        task(
          t("Một người dương tính thì xác suất người đó bệnh là bao nhiêu phần trăm?", "If someone tests positive, what is the percentage chance they are ill?"),
          (100 * truePositive) / (truePositive + falsePositive),
          t("Chia số dương tính thật cho tổng số người dương tính.", "Divide the true positives by everyone who tests positive."),
          `${truePositive} : (${truePositive} + ${falsePositive})`,
        ),
      );
    }
    case "distributions": {
      const p = b / 10;
      let ways = 1;
      for (let k = 0; k <= a; k++) {
        const prob = ways * p ** k * (1 - p) ** (a - k);
        box(k * 0.9, prob * 5, 0, 0.7, Math.max(prob * 10, 0.02), 0.9, Math.abs(k - a * p) < 0.5 ? "gold" : "jade");
        ways = (ways * (a - k)) / (k + 1);
      }
      return frame(
        t(
          "Làm n phép thử độc lập, mỗi phép thử thành công với xác suất p. Từ trái sang phải, số lần thành công tăng từ 0 đến n. Chiều cao tỉ lệ với xác suất, cột vàng gần kỳ vọng nhất.",
          "Run n independent trials, each succeeding with chance p. Bars run from zero successes to n. Height is proportional to probability, and gold is closest to the expectation.",
        ),
        task(
          t("Kỳ vọng số lần thành công là bao nhiêu?", "What is the expected number of successes?"),
          a * p,
          t("Nhân số phép thử với xác suất thành công.", "Multiply the trials by the chance of success."),
          `${a} × ${p}`,
        ),
        task(
          t("Phương sai của số lần thành công là bao nhiêu?", "What is the variance of the number of successes?"),
          a * p * (1 - p),
          t("Dùng n · p · (1 − p).", "Use n · p · (1 − p)."),
          `${a} × ${p} × ${(10 - b) / 10}`,
        ),
      );
    }
  }
}
