/**
 * The same skill in many problem statements: new numbers, new wording, new settings.
 * Each family keeps one method and one skill id; a seed picks the numbers and a framing picks the wording.
 * Framings 0–2 go into training. Framings 3–4 are never trained on and, with fresh seeds, make the
 * transfer set: if the tutor only memorised wording, it fails there.
 * Families can also write a typical wrong attempt, so the tutor learns to name the thinking cause.
 */
import { diagnose, explainDiagnosis, type CauseId } from "../../src/lib/errorCauses.ts";

export type Variant = { family: string; skill: string; framing: number; seed: number; prompt: string; answer: number; steps: string[]; check: string };
export type WrongVariant = { family: string; skill: string; seed: number; prompt: string; work: string; cause: CauseId };

/** Small deterministic generator, so every run writes the same data. */
export function rng(seed: number) {
  let s = (seed * 2654435761) >>> 0 || 1;
  const next = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  return { int: (a: number, b: number) => a + Math.floor(next() * (b - a + 1)), pick: <T>(xs: T[]) => xs[Math.floor(next() * xs.length)]! };
}

const vn = (n: number) => (Number.isInteger(n) ? String(n) : String(Number(n.toFixed(4)))).replace(".", ",");
const NAMES = ["An", "Bình", "Chi", "Dũng", "Hà", "Khoa", "Lan", "Minh", "Nga", "Phúc", "Quân", "Thảo", "Vy"];

type Family = {
  id: string;
  skill: string;
  make: (seed: number) => { framings: string[]; answer: number; steps: string[]; check: string; wrong?: { work: string; cause: CauseId } };
};

export const FAMILIES: Family[] = [
  {
    id: "linear", skill: "lop8/pt-bac-nhat",
    make: (seed) => {
      const r = rng(seed); const a = r.int(2, 9), x = r.int(-6, 12), b = r.int(1, 30), c = a * x + b; const who = r.pick(NAMES);
      return {
        framings: [
          `Giải phương trình ${a}x + ${b} = ${c}.`,
          `Tìm x biết ${a}x + ${b} = ${c}.`,
          `${who} mua ${a} quyển vở cùng giá và trả thêm ${b} nghìn đồng tiền bút, tổng cộng ${c} nghìn đồng. Mỗi quyển vở giá bao nhiêu nghìn đồng?`,
          `Một số nhân với ${a} rồi cộng ${b} thì được ${c}. Số đó là bao nhiêu?`,
          `Cho ${c} = ${b} + ${a}y. Tính y.`,
        ],
        answer: x,
        steps: [`Chuyển ${b} sang vế kia, đổi dấu: ${a}x = ${c} - ${b} = ${c - b}.`, `Chia hai vế cho ${a}: x = ${vn(x)}.`],
        check: `Thay lại: ${a}·${vn(x)} + ${b} = ${c}, đúng.`,
        wrong: { work: `${a}x + ${b} = ${c}\n${a}x = ${c} + ${b}\n${a}x = ${c + b}\nx = ${vn((c + b) / a)}`, cause: "nham-dau" },
      };
    },
  },
  {
    id: "quadratic-roots", skill: "quadratic/phuong-trinh-bac-hai-va-truong-hop-a-0",
    make: (seed) => {
      const r = rng(seed); const p = r.int(1, 9), q = r.int(p + 1, 12), s = p + q, m = p * q;
      return {
        framings: [
          `Giải phương trình x^2 - ${s}x + ${m} = 0. Nêu nghiệm lớn hơn.`,
          `Tìm nghiệm lớn nhất của x² − ${s}x + ${m} = 0.`,
          `Một mảnh vườn hình chữ nhật có nửa chu vi ${s} m và diện tích ${m} m². Chiều dài là bao nhiêu mét?`,
          `Hai số có tổng ${s} và tích ${m}. Số lớn hơn là bao nhiêu?`,
          `Với t thỏa t² + ${m} = ${s}t, tìm giá trị lớn nhất của t.`,
        ],
        answer: q,
        steps: [`Δ = ${s}² - 4·${m} = ${s * s - 4 * m}, √Δ = ${q - p}.`, `x = (${s} ± ${q - p})/2, nên x = ${q} hoặc x = ${p}.`, `Nghiệm lớn hơn là ${q}.`],
        check: `Thử lại: ${q}² - ${s}·${q} + ${m} = 0.`,
        wrong: { work: `Δ = ${s * s} - ${4 * m} = ${s * s - 4 * m}\nx = (${s} ± ${q - p})/2\nx = ${q} hoặc x = ${q}`, cause: "tinh-nham" },
      };
    },
  },
  {
    id: "vieta-sum", skill: "lop9/viete",
    make: (seed) => {
      const r = rng(seed); const p = r.int(1, 9), q = r.int(p + 1, 13), s = p + q, m = p * q;
      return {
        framings: [
          `Tính tổng các nghiệm của phương trình x^2 - ${s}x + ${m} = 0.`,
          `Không giải phương trình, cho biết tổng hai nghiệm của x² − ${s}x + ${m} = 0.`,
          `Phương trình x² − ${s}x + ${m} = 0 có hai nghiệm x₁, x₂. Tính x₁ + x₂.`,
          `Gọi a, b là hai nghiệm của ${m} − ${s}x + x² = 0. a + b bằng bao nhiêu?`,
          `Hai số là nghiệm của y² − ${s}y + ${m} = 0. Cộng hai số đó được bao nhiêu?`,
        ],
        answer: s,
        steps: [`Δ = ${s * s - 4 * m} > 0 nên có hai nghiệm.`, `Theo Vi-ét, tổng hai nghiệm bằng -b/a = ${s}.`],
        check: `Kiểm tra: hai nghiệm là ${p} và ${q}, cộng lại được ${s}.`,
        wrong: { work: `x = ${p} hoặc x = ${q}`, cause: "doc-de" },
      };
    },
  },
  {
    id: "parabola-min", skill: "quadratic/dinh-parabol-bang-cach-hoan-thanh-binh-phuong",
    make: (seed) => {
      const r = rng(seed); const h = r.int(-5, 6), k = r.int(-9, 12), b = -2 * h, c = h * h + k;
      const f = `x^2 ${b >= 0 ? "+" : "-"} ${Math.abs(b)}x ${c >= 0 ? "+" : "-"} ${Math.abs(c)}`;
      return {
        framings: [
          `Tìm giá trị nhỏ nhất của y = ${f}.`,
          `Hàm số y = ${f} đạt giá trị nhỏ nhất bằng bao nhiêu?`,
          `Chi phí (triệu đồng) khi sản xuất x lô hàng là C = ${f}. Chi phí thấp nhất có thể là bao nhiêu triệu đồng?`,
          `Tung độ đỉnh của parabol y = ${f} bằng bao nhiêu?`,
          `Cho f(t) = ${f.replace(/x/g, "t")}. Giá trị bé nhất của f là bao nhiêu?`,
        ],
        answer: k,
        steps: [`Hệ số a = 1 > 0 nên parabol quay lên, giá trị nhỏ nhất ở đỉnh.`, `Hoành độ đỉnh x = -b/(2a) = ${h}.`, `y(${h}) = ${k}.`],
        check: `Viết y = (x ${h >= 0 ? "-" : "+"} ${Math.abs(h)})² ${k >= 0 ? "+" : "-"} ${Math.abs(k)} ≥ ${k}.`,
      };
    },
  },
  {
    id: "percent", skill: "lop6/ti-so-phan-tram",
    make: (seed) => {
      const r = rng(seed); const price = r.int(4, 40) * 10, pct = r.pick([10, 15, 20, 25, 30, 40]), off = (price * pct) / 100;
      return {
        framings: [
          `Tính ${pct}% của ${price}.`,
          `${pct} phần trăm của ${price} là bao nhiêu?`,
          `Một chiếc áo giá ${price} nghìn đồng được giảm ${pct}%. Số tiền được giảm là bao nhiêu nghìn đồng?`,
          `Lớp có ${price} lượt mượn sách, trong đó ${pct}% là sách toán. Có bao nhiêu lượt mượn sách toán?`,
          `Lấy ${price} nhân với tỉ lệ ${pct}/100. Kết quả bằng mấy?`,
        ],
        answer: off,
        steps: [`${pct}% = ${pct}/100.`, `${price} · ${pct}/100 = ${vn(off)}.`],
        check: `10% của ${price} là ${vn(price / 10)}, nên ${pct}% là ${vn(price / 10)} · ${pct / 10} = ${vn(off)}.`,
      };
    },
  },
  {
    id: "speed", skill: "lop5/dang/chuyen-dong-deu-quang-duong-van-toc-thoi-gian",
    make: (seed) => {
      const r = rng(seed); const minutes = r.pick([30, 45, 90, 120, 150]), v = r.pick([8, 12, 16, 20, 40, 48, 60]), d = (v * minutes) / 60;
      return {
        framings: [
          `Một xe đi ${vn(d)} km trong ${minutes} phút. Tính vận tốc theo km/h.`,
          `Quãng đường ${vn(d)} km, thời gian ${minutes} phút. Vận tốc là bao nhiêu km/h?`,
          `${r.pick(NAMES)} đạp xe ${vn(d)} km hết ${minutes} phút. Hỏi trung bình mỗi giờ đi được bao nhiêu km?`,
          `Đi đều trong ${minutes} phút được ${vn(d)} km. Một giờ đi được bao nhiêu km?`,
          `Tính v (km/h) khi s = ${vn(d)} km và t = ${minutes} phút.`,
        ],
        answer: v,
        steps: [`Đổi ${minutes} phút = ${vn(minutes / 60)} giờ.`, `v = s : t = ${vn(d)} : ${vn(minutes / 60)} = ${v} km/h.`],
        check: `Trong ${vn(minutes / 60)} giờ với ${v} km/h thì đi được ${vn(d)} km.`,
        wrong: { work: `v = ${vn(d)} : ${minutes} = ${vn(d / minutes)} km/h`, cause: "don-vi" },
      };
    },
  },
  {
    id: "rectangle", skill: "lop3/dien-tich-3",
    make: (seed) => {
      const r = rng(seed); const a = r.int(4, 20), b = r.int(2, a - 1);
      return {
        framings: [
          `Tính chu vi hình chữ nhật dài ${a} cm, rộng ${b} cm.`,
          `Hình chữ nhật có chiều dài ${a} cm và chiều rộng ${b} cm. Chu vi bằng bao nhiêu xăng-ti-mét?`,
          `Cần bao nhiêu mét lưới để rào quanh một mảnh vườn hình chữ nhật dài ${a} m, rộng ${b} m?`,
          `Một khung ảnh hình chữ nhật cạnh ${a} cm và ${b} cm. Dán viền quanh khung thì cần dài bao nhiêu cm?`,
          `Đi một vòng quanh sân hình chữ nhật ${a} m × ${b} m thì đi được bao nhiêu mét?`,
        ],
        answer: 2 * (a + b),
        steps: [`Chu vi = (dài + rộng) · 2.`, `(${a} + ${b}) · 2 = ${2 * (a + b)}.`],
        check: `Cộng bốn cạnh: ${a} + ${b} + ${a} + ${b} = ${2 * (a + b)}.`,
        wrong: { work: `Diện tích = ${a} × ${b} = ${a * b} cm²`, cause: "doc-de" },
      };
    },
  },
  {
    id: "triangle-angle", skill: "lop7/tong-goc",
    make: (seed) => {
      const r = rng(seed); const A = r.int(30, 80), B = r.int(20, 150 - A);
      return {
        framings: [
          `Tam giác ABC có góc A = ${A}°, góc B = ${B}°. Tính góc C.`,
          `Một tam giác có hai góc ${A}° và ${B}°. Góc còn lại bằng bao nhiêu độ?`,
          `Mái nhà nhìn từ bên là một tam giác, hai góc ở chân mái là ${A}° và ${B}°. Góc ở đỉnh mái bằng bao nhiêu độ?`,
          `Biết tổng ba góc của tam giác, tìm góc thứ ba khi hai góc kia là ${A}° và ${B}°.`,
          `Trong ΔMNP, ∠M = ${A}°, ∠N = ${B}°. Tính ∠P.`,
        ],
        answer: 180 - A - B,
        steps: [`Tổng ba góc trong tam giác bằng 180°.`, `C = 180° - ${A}° - ${B}° = ${180 - A - B}°.`],
        check: `${A} + ${B} + ${180 - A - B} = 180.`,
      };
    },
  },
  {
    id: "pythagoras", skill: "lop8/dang/dinh-li-pythagore",
    make: (seed) => {
      const r = rng(seed); const [x, y, z] = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [7, 24, 25], [12, 16, 20]] as [number, number, number][]);
      return {
        framings: [
          `Tam giác vuông có hai cạnh góc vuông ${x} cm và ${y} cm. Tính cạnh huyền.`,
          `Cho tam giác ABC vuông tại A, AB = ${x}, AC = ${y}. Tính BC.`,
          `Một chiếc thang dựng vào tường, chân thang cách tường ${x} dm và đỉnh thang chạm tường ở độ cao ${y} dm. Thang dài bao nhiêu dm?`,
          `Từ nhà đi về hướng đông ${x} km rồi rẽ vuông góc về hướng bắc ${y} km. Lúc đó cách nhà bao nhiêu km theo đường thẳng?`,
          `Màn hình hình chữ nhật rộng ${x} inch, cao ${y} inch. Đường chéo dài bao nhiêu inch?`,
        ],
        answer: z,
        steps: [`Tam giác vuông nên dùng Pytago: cạnh huyền² = ${x}² + ${y}² = ${x * x + y * y}.`, `Cạnh huyền = √${x * x + y * y} = ${z}.`],
        check: `${z}² = ${z * z} = ${x * x} + ${y * y}.`,
      };
    },
  },
  {
    id: "law-of-cosines", skill: "lop10/dang/giai-tam-giac-bang-dinh-li-sin-va-cosin",
    make: (seed) => {
      const r = rng(seed); const [a, b, c] = r.pick([[3, 8, 7], [5, 8, 7], [5, 3, 7], [8, 15, 13], [7, 15, 13], [16, 21, 19]] as [number, number, number][]);
      return {
        framings: [
          `Tam giác có hai cạnh ${a} và ${b}, góc xen giữa 60°. Tính cạnh thứ ba.`,
          `Cho tam giác ABC có AB = ${a}, AC = ${b}, góc A = 60°. Tính BC.`,
          `Hai con đường thẳng xuất phát từ một ngã ba, tạo với nhau góc 60°. Xe thứ nhất đi ${a} km trên đường một, xe thứ hai đi ${b} km trên đường hai. Hai xe cách nhau bao nhiêu km theo đường chim bay?`,
          `Một mảnh đất tam giác có hai cạnh ${a} m và ${b} m, hợp với nhau góc 60°. Cạnh còn lại dài bao nhiêu mét?`,
          `Trong ΔPQR, PQ = ${a}, PR = ${b}, ∠P = 60°. Tìm QR.`,
        ],
        answer: c,
        steps: [`Góc xen giữa không vuông nên dùng định lý cosin: c² = ${a}² + ${b}² - 2·${a}·${b}·cos 60°.`, `c² = ${a * a + b * b} - ${a * b} = ${c * c}, nên c = ${c}.`],
        check: `${c}² = ${c * c} và ${a * a} + ${b * b} - ${a * b} = ${c * c}.`,
        wrong: { work: `Theo Pytago: c² = ${a}² + ${b}² = ${a * a + b * b}\nc = √${a * a + b * b}`, cause: "sai-chien-luoc" },
      };
    },
  },
  {
    id: "power-product", skill: "lop7/luy-thua-huu-ti",
    make: (seed) => {
      const r = rng(seed); const base = r.pick([2, 3, 5, 7, 10]), m = r.int(2, 6), n = r.int(2, 6);
      return {
        framings: [
          `Viết ${base}^${m} · ${base}^${n} dưới dạng một lũy thừa của ${base}. Số mũ là bao nhiêu?`,
          `Tìm k biết ${base}^${m} · ${base}^${n} = ${base}^k.`,
          `Một hộp có ${base}^${m} gói, mỗi gói có ${base}^${n} viên kẹo. Tổng số kẹo là ${base} mũ mấy?`,
          `Nhân ${base}^${n} với ${base}^${m} thì được ${base} lũy thừa bậc mấy?`,
          `Với a = ${base}, a^${m}·a^${n} = a^p. Tìm p.`,
        ],
        answer: m + n,
        steps: [`Nhân hai lũy thừa cùng cơ số thì giữ cơ số, cộng số mũ.`, `${m} + ${n} = ${m + n}.`],
        check: `Đếm thừa số: ${m} thừa số ${base} và ${n} thừa số ${base}, tổng ${m + n}.`,
        wrong: { work: `${base}^${m} · ${base}^${n} = ${base}^${m * n}`, cause: "tong-quat-sai" },
      };
    },
  },
  {
    id: "square-sum", skill: "lop8/binh-phuong-tong",
    make: (seed) => {
      const r = rng(seed); const a = r.int(2, 12);
      return {
        framings: [
          `Khai triển (x + ${a})^2. Hệ số của x là bao nhiêu?`,
          `Trong khai triển (x + ${a})², số hạng chứa x có hệ số bằng mấy?`,
          `Một hình vuông cạnh x được nới mỗi cạnh thêm ${a} cm. Diện tích tăng thêm ${a * a} cm² cộng với bao nhiêu lần x?`,
          `Viết (${a} + x)² thành đa thức. Hệ số của x bằng bao nhiêu?`,
          `Cho (t + ${a})² = t² + kt + ${a * a}. Tìm k.`,
        ],
        answer: 2 * a,
        steps: [`(x + ${a})² = x² + 2·${a}·x + ${a}².`, `Hệ số của x là 2·${a} = ${2 * a}.`],
        check: `Thử x = 1: (1 + ${a})² = ${(1 + a) ** 2} và 1 + ${2 * a} + ${a * a} = ${(1 + a) ** 2}.`,
        wrong: { work: `(x + ${a})^2 = x^2 + ${a * a}`, cause: "tong-quat-sai" },
      };
    },
  },
  {
    id: "arith-seq", skill: "sequence/cap-so-cong",
    make: (seed) => {
      const r = rng(seed); const u1 = r.int(1, 15), d = r.int(2, 9), n = r.int(6, 30); const who = r.pick(NAMES);
      return {
        framings: [
          `Cấp số cộng có u₁ = ${u1}, công sai d = ${d}. Tính u${n}.`,
          `Tìm số hạng thứ ${n} của cấp số cộng bắt đầu bằng ${u1} và mỗi lần tăng ${d}.`,
          `Ngày đầu ${who} đọc ${u1} trang sách, mỗi ngày sau đọc nhiều hơn ngày trước ${d} trang. Ngày thứ ${n} ${who} đọc bao nhiêu trang?`,
          `Dãy ${u1}, ${u1 + d}, ${u1 + 2 * d}, ... Số đứng ở vị trí thứ ${n} là bao nhiêu?`,
          `Cho a₁ = ${u1}, aₖ₊₁ = aₖ + ${d}. Tính a${n}.`,
        ],
        answer: u1 + (n - 1) * d,
        steps: [`uₙ = u₁ + (n - 1)d.`, `u${n} = ${u1} + ${n - 1}·${d} = ${u1 + (n - 1) * d}.`],
        check: `Từ u₁ đến u${n} có ${n - 1} bước, mỗi bước ${d}.`,
      };
    },
  },
  {
    id: "derivative-at", skill: "derivative/tiep-tuyen-tai-mot-diem",
    make: (seed) => {
      const r = rng(seed); const a = r.int(1, 5), b = r.int(-6, 6), x0 = r.int(-3, 3);
      const f = `${a}x^3 ${b >= 0 ? "+" : "-"} ${Math.abs(b)}x`;
      return {
        framings: [
          `Tính f'(${x0}) với f(x) = ${f}.`,
          `Cho y = ${f}. Đạo hàm tại x = ${x0} bằng bao nhiêu?`,
          `Vị trí của một vật là s(t) = ${f.replace(/x/g, "t")} (mét). Vận tốc tức thời tại t = ${x0} giây là bao nhiêu m/s?`,
          `Hệ số góc tiếp tuyến của đồ thị y = ${f} tại điểm có hoành độ ${x0} là bao nhiêu?`,
          `g(u) = ${f.replace(/x/g, "u")}. Tìm g'(${x0}).`,
        ],
        answer: 3 * a * x0 * x0 + b,
        steps: [`f'(x) = ${3 * a}x² ${b >= 0 ? "+" : "-"} ${Math.abs(b)}.`, `f'(${x0}) = ${3 * a}·${x0 * x0} ${b >= 0 ? "+" : "-"} ${Math.abs(b)} = ${3 * a * x0 * x0 + b}.`],
        check: `Đạo hàm là tốc độ thay đổi, nên dấu của nó cho biết hàm đang tăng hay giảm tại x = ${x0}.`,
      };
    },
  },
  {
    id: "sqrt-equation", skill: "lop10/quy-ve-bac-hai",
    make: (seed) => {
      const r = rng(seed); const x = r.int(3, 9), neg = r.int(1, x - 2), a = x * neg, k = x - neg; const kx = k === 1 ? "x" : `${k}x`;
      // x² = kx + a has roots x and -neg; only x satisfies √(kx + a) = x.
      return {
        framings: [
          `Giải phương trình √(${kx} + ${a}) = x.`,
          `Tìm x thỏa √(${kx} + ${a}) = x.`,
          `Cạnh x (cm) của một hình vuông thỏa mãn: diện tích bằng ${kx} + ${a}. Tính x.`,
          `Số dương nào bằng căn bậc hai của ${k} lần nó cộng ${a}?`,
          `Giải √(${a} + ${kx.replace("x", "t")}) = t.`,
        ],
        answer: x,
        steps: [`Điều kiện x ≥ 0. Bình phương: x² = ${kx} + ${a}, nên x² - ${kx} - ${a} = 0.`, `x = ${x} hoặc x = -${neg}. Loại -${neg} vì x ≥ 0.`],
        check: `√(${k}·${x} + ${a}) = √${x * x} = ${x}.`,
        wrong: { work: `${kx} + ${a} = x^2\nx^2 - ${kx} - ${a} = 0\nx = ${x} hoặc x = -${neg}`, cause: "quen-dieu-kien" },
      };
    },
  },
];

export const TRAIN_FRAMINGS = [0, 1, 2];
export const HELD_FRAMINGS = [3, 4];

export function variants(seeds: number[], framings: number[]): Variant[] {
  const out: Variant[] = [];
  for (const f of FAMILIES) for (const seed of seeds) {
    const v = f.make(seed);
    for (const framing of framings) out.push({ family: f.id, skill: f.skill, framing, seed, prompt: v.framings[framing]!, answer: v.answer, steps: v.steps, check: v.check });
  }
  return out;
}

/** Wrong attempts whose cause the rules can name; a family's attempt is kept only when the rules agree with its label. */
export function wrongVariants(seeds: number[]): (WrongVariant & { answer: string })[] {
  const out: (WrongVariant & { answer: string })[] = [];
  for (const f of FAMILIES) for (const seed of seeds) {
    const v = f.make(seed);
    if (!v.wrong) continue;
    const prompt = v.framings[0]!;
    const d = diagnose({ q: prompt, work: v.wrong.work });
    if (!d || d.cause !== v.wrong.cause) continue;
    out.push({ family: f.id, skill: f.skill, seed, prompt, work: v.wrong.work, cause: v.wrong.cause, answer: explainDiagnosis(d) });
  }
  return out;
}

export const TRAIN_SEEDS = Array.from({ length: 24 }, (_, i) => i + 1);
export const TRANSFER_SEEDS = Array.from({ length: 4 }, (_, i) => 9001 + i);
