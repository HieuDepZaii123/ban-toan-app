import { spaceTitles } from "./space/titles.ts";
import { cards, type CardId } from "../content/cards.ts";
import type { Lang } from "../lib/math.ts";

export type Label = [vi: string, en: string];

// Only the names and destinations belong in the search bundle. Pictures load on demand.
const foundations = {
  add: ["Gộp hai nhóm trong phạm vi 10", "Adding two groups up to 10", "1/cong-10"],
  subtract: ["Bớt đi bao nhiêu?", "How many are left?", "1/tru-10"],
  multiply: ["Xếp hàng để nhân", "Multiplication in rows", "2/bang-nhan"],
  divide: ["Chia đều và tìm số dư", "Equal groups and remainders", "3/chia-du"],
  mean: ["Chia đều để tìm trung bình", "Balancing the mean", "4/trung-binh-4"],
  discount: ["Giá sau khi giảm", "The price after a discount", "5/giam-gia"],
  gcd: ["Lát nền bằng ô vuông", "Tiling a rectangle with squares", "6/ucln"],
  angles: ["Ba góc của tam giác", "Angles in a triangle", "7/tong-goc"],
  fractions: ["Chia nhỏ để thấy phân số bằng nhau", "Equivalent fractions in strips", "4/phan-bang"],
  motion: ["Cuộc đua đuổi bắt", "Catching a moving cyclist", "5/chuyen-dong"],
  pythagoras: ["Ba hình vuông và định lý Pythagore", "Three squares and Pythagoras", "8/pitago"],
  discriminant: ["Biệt thức Δ và giao điểm với trục hoành", "Discriminant and x-intercepts", "9/delta"],
  growth: ["Gửi tiết kiệm: lãi đơn và lãi kép", "Savings: simple and compound interest", "11/ham-mu"],
  secant: ["Từ vận tốc trung bình đến vận tốc tức thời", "From average speed to instant speed", "11/dinh-nghia-dh"],
  coins: ["Tung đồng xu thật nhiều lần", "Flipping a coin many times", "11/doc-lap"],
  riemann: ["Xếp hình chữ nhật để đo quãng đường", "Rectangles that add up to a distance", "12/nguyen-ham"],
  bayes: ["Xét nghiệm dương tính có chắc là bệnh?", "Does a positive test mean you are ill?", "12/bayes"],
  sectors: ["Cắt hình tròn thành hình quạt để thấy πr²", "Cutting a disc into sectors to see πr²", "5/hinh-tron-5"],
  cylinder: ["Hình trụ từ các lát hình quạt", "A cylinder from wedge slices", "9/tru"],
  sphere: ["Thể tích hình cầu từ các lát tròn", "The volume of a ball from thin discs", "9/non-cau"],
  compose: ["Hàm hợp qua trị tuyệt đối, bình phương, mũ, căn và sin", "Composing with absolute value, square, exponential, root and sine", "12/tuong-giao"],
  limits: ["Giới hạn, tiệm cận và khả vi khác nhau thế nào", "How limit, asymptote and differentiability differ", "11/gh-ham"],
  differential: ["Vi phân: thay đồ thị bằng tiếp tuyến", "The differential: replace the graph by its tangent", "11/cap-hai"],
  basis: ["Vectơ từ các vectơ cơ sở i, j, k", "Vectors built from the basis i, j, k", "10/toa-do-vt"],
} satisfies Record<string, [string, string, string]>;

export type BasicId = keyof typeof foundations;
export type SimulationId = BasicId | CardId;

// Section indices refer to the untranslated knowledge packs. Both editions share the same order.
export const topicSimulations = {
  quadratic: ["Ghép hình bình phương của tổng", "Building the square of a sum", 6],
  ineq: ["Nhân hai vế với số âm", "Multiplying an inequality by a negative", 0],
  exp: ["Căn có trả lại số ban đầu?", "Does a root undo a power?", 7],
  sequence: ["Tổng riêng của cấp số nhân", "Geometric partial sums", 4],
  trig: ["Biên độ và chu kì sóng sin", "Amplitude and period of a sine wave", 4],
  limit: ["Khi nào dãy nằm trong dải ε?", "When does a sequence stay inside ε?", 0],
  derivative: ["Cắt giấy, gấp hộp, tìm cực đại", "Cut, fold and maximise a box", 5],
  survey: ["Một đường ngang, mấy nghiệm?", "How many roots on a horizontal line?", 4],
  integral: ["Độ dời và quãng đường", "Displacement and distance", 4],
  vector: ["Hình chiếu của vectơ", "Projecting a vector", 2],
  analytic: ["Dây cung và tiếp tuyến", "Chords and tangents", 1],
  triangle: ["Góc nội tiếp cùng chắn một cung", "Inscribed angles on the same arc", 2],
  combo: ["Hệ số trong tam giác Pascal", "Coefficients in Pascal’s triangle", 2],
  probability: ["Gieo hai xúc xắc có điều kiện", "Rolling two dice with a condition", 2],
  "thong-ke": ["Cùng trung bình, khác độ phân tán", "Same mean, different spread", 5],
  "linear-algebra": ["Ma trận biến đổi hình vuông", "Transform a square with a matrix", 1],
  "calculus-advanced": ["Gradient trên bản đồ đường mức", "Gradient on a contour map", 2],
  "probability-advanced": ["Phân phối của trung bình mẫu", "The distribution of sample means", 4],
  distributions: ["Mô phỏng phân phối thường gặp", "Simulating common distributions", 2],
} satisfies Record<CardId, [string, string, number]>;

type Entry = { id: SimulationId; title: Label; lesson: string; subject: Label; group: Label };

export const simulations: Entry[] = [
  ...(Object.keys(foundations) as BasicId[]).map((id): Entry => {
    const [vi, en, slug] = foundations[id];
    const grade = Number(slug.split("/")[0]);
    return {
      id, title: [vi, en], lesson: `/kien-thuc/${slug}`,
      subject: [`Lớp ${grade}`, `Grade ${grade}`],
      group: grade < 6 ? ["Tiểu học", "Primary"] : grade < 10 ? ["THCS", "Lower secondary"] : ["THPT", "Upper secondary"],
    };
  }),
  ...cards.map((card): Entry => {
    const [vi, en] = topicSimulations[card.id];
    return {
      id: card.id, title: [vi, en], lesson: `/t/${card.id}`,
      subject: [card.title, card.titleEn],
      group: card.grade === "university" ? ["Đại học", "University"] : ["Chuyên đề", "Topics"],
    };
  }),
];

export function simulationFor(id: string) {
  return simulations.find((item) => item.id === id);
}

export function simulationHref(id: SimulationId): string {
  return `${simulationFor(id)!.lesson}?tab=mo-phong`;
}

export function titleFor(id: SimulationId, lang: Lang, search = ""): string {
  const space = new URLSearchParams(search).get("view") === "3d";
  return (space ? spaceTitles[id] : simulationFor(id)!.title)[lang === "vi" ? 0 : 1];
}

// A grade lesson may use one specific experiment without importing the full topic.
const linkedLessons: Partial<Record<string, CardId>> = {
  "6/xs-thuc-nghiem": "probability",
  "8/binh-phuong-tong": "quadratic",
  "9/rut-gon-can": "exp",
  "9/bpt-am": "ineq",
  "9/goc-noi-tiep": "triangle",
  "10/tich-vh": "vector",
  "10/duong-tron": "analytic",
  "10/nhi-thuc": "combo",
  "10/to-hop-bai": "combo",
  "10/liet-ke": "probability",
  "11/do-thi-lg": "trig",
  "11/gh-day": "sequence",
  "11/tb-nhom": "thong-ke",
  "12/gtln": "derivative",
  "12/tich-phan-bai": "integral",
  "12/dien-tich": "integral",
  "12/lech-chuan": "thong-ke",
  "12/co-dieu-kien": "probability",
};

export function gradeSimulation(grade: number, lesson: string): SimulationId | undefined {
  const slug = `${grade}/${lesson}`;
  return linkedLessons[slug] ?? simulations.find((item) => item.lesson === `/kien-thuc/${slug}`)?.id;
}
