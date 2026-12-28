import { normalCdf } from "../../algo/index.ts";

export const lessons = {
  independence: {
    name: "Chi-square · Độc lập",
    question: "Tỉ lệ chọn A có khác nhau giữa hai khu vực?",
    nullHypothesis: "Khu vực và lựa chọn độc lập.",
    assumption: "Mỗi người chỉ trả lời một lần. Nhập số người, không nhập phần trăm.",
    labels: ["I · Chọn A", "I · Chọn B", "II · Chọn A", "II · Chọn B"],
    sample: [30, 20, 10, 40],
    alternative: "khu vực và lựa chọn có liên hệ",
  },
  fit: {
    name: "Chi-square · Độ phù hợp",
    question: "Ba màu có xuất hiện với xác suất bằng nhau?",
    nullHypothesis: "Mỗi màu có xác suất 1/3.",
    assumption: "Rút một viên rồi bỏ lại, trộn đều trước mỗi lần rút. Ghi số lần gặp từng màu.",
    labels: ["Đỏ", "Xanh", "Vàng"],
    sample: [16, 8, 6],
    alternative: "ít nhất một xác suất khác 1/3",
  },
  coin: {
    name: "Nhị thức chính xác",
    question: "Đồng xu có thiên về một mặt?",
    nullHypothesis: "Xác suất ngửa bằng 50%.",
    assumption: "Số lần tung được ấn định trước. Các lần tung độc lập và xác suất ngửa không đổi. Dùng được với mẫu nhỏ.",
    labels: ["Số lần ngửa", "Số lần sấp"],
    sample: [9, 1],
    alternative: "xác suất ngửa khác 50%",
  },
  mean: {
    name: "Z · Một trung bình",
    question: "Máy đóng gói có cho khối lượng trung bình khác mức công bố?",
    nullHypothesis: "Trung bình tổng thể bằng mức công bố.",
    assumption: "Dùng mẫu ngẫu nhiên độc lập từ tổng thể chuẩn với độ lệch chuẩn σ đã biết. Nếu chỉ biết độ lệch chuẩn mẫu, hãy cân nhắc kiểm định t.",
    labels: ["Số gói", "Trung bình mẫu (g)", "Mức công bố (g)", "σ tổng thể (g)"],
    sample: [36, 502, 500, 6],
    alternative: "trung bình khác mức công bố",
  },
};
export type Method = keyof typeof lessons;
export const fmt = (x: number) => x.toLocaleString("vi-VN", { maximumSignificantDigits: 6 });
const twoTails = (z: number) => z === 0 ? 1 : 2 * normalCdf(-Math.abs(z));

export function evaluate(method: Method, raw: string[]) {
  const values = raw.map(x => /^\d+([.,]\d+)?$/.test(x.trim()) ? Number(x.replace(",", ".")) : NaN);
  if (values.length !== lessons[method].sample.length || values.some((x, i) =>
    !Number.isFinite(x) || x > 1e9 || ((method !== "mean" || i === 0) && !Number.isInteger(x)))) {
    return "Nhập đủ các giá trị từ 0 đến một tỷ. Số đếm phải là số nguyên.";
  }
  const [a, b, c, d] = values as [number, number, number, number];
  const n = values.reduce((sum, x) => sum + x, 0);
  if (method === "mean") {
    if (!a || !d) return "Cần ít nhất một gói và σ dương.";
    const se = d / Math.sqrt(a);
    const z = (b - c) / se;
    if (!Number.isFinite(z)) return "σ quá nhỏ để tính chính xác. Hãy đổi đơn vị đo.";
    return { p: twoTails(z), stat: "z = " + fmt(z),
      steps: `Sai số chuẩn σ/√n = ${fmt(se)} g. Chênh lệch ${fmt(b - c)} g tương ứng ${fmt(z)} sai số chuẩn. Tính p ở cả hai đuôi của phân phối chuẩn.` };
  }
  if (!n) return "Cần ít nhất một quan sát.";
  if (method === "coin") {
    if (n > 1000) return "Bài thực hành hỗ trợ tối đa 1.000 lần tung.";
    // Under p = 1/2 the two tails are symmetric. Start at P(X = 0).
    let term = 2 ** -n, sum = term;
    const k = Math.min(a, b);
    for (let i = 1; i <= k; i++) {
      term *= (n - i + 1) / i;
      sum += term;
    }
    return { p: k === Math.floor(n / 2) ? 1 : 2 * sum, stat: `Ngửa ${a}/${n}`,
      steps: `Theo H₀, số lần ngửa trung bình là ${fmt(n / 2)}. Cộng xác suất của các kết quả cách mốc đó ít nhất ${fmt(Math.abs(a - n / 2))} lần về cả hai phía, mỗi kết quả chỉ tính một lần.` };
  }
  const fit = method === "fit";
  const expected = fit ? values.map(() => n / 3) :
    [a + b, c + d].flatMap(row => [a + c, b + d].map(col => row * col / n));
  if (expected.some(x => x === 0)) return "Mỗi hàng và cột phải có tổng dương.";
  if (expected.some(x => x < 5)) return "Có tần số kỳ vọng dưới 5. Bài này không dùng xấp xỉ χ² cho mẫu thưa." +
    (fit ? " Hãy cân nhắc kiểm định đa thức chính xác." : " Hãy cân nhắc kiểm định chính xác Fisher.");
  const terms = values.map((x, i) => (x - expected[i]!) ** 2 / expected[i]!);
  const chi = terms.reduce((s, x) => s + x, 0);
  // The upper tail is P(|Z| ≥ √x) for df=1 and exp(-x/2) for df=2.
  return { p: fit ? Math.exp(-chi / 2) : twoTails(Math.sqrt(chi)), stat: `χ² ≈ ${fmt(chi)} · df = ${fit ? 2 : 1}`,
    steps: (fit ? `Mỗi màu có kỳ vọng ${n}/3. Khi biết tổng, chỉ hai số đếm được tự do thay đổi.` :
      `Tỉ lệ chọn A ở hai khu vực là ${fmt(100 * a / (a + b))}% và ${fmt(100 * c / (c + d))}%. Kỳ vọng ô đầu là ${a+b} × ${a+c} / ${n}.`) +
      ` Cộng đóng góp từng ô theo thứ tự nhập, ta có χ² ≈ ${terms.map(fmt).join(" + ")}.`, expected, terms };
}
