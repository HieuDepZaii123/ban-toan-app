/**
 * Tư liệu Bàn Toán cho gia sư: tìm dạng bài gần nhất với câu hỏi trong chính nội dung app
 * (dạng bài theo chủ đề THPT/đại học và dạng bài lớp 1–12), rồi đưa cách nhận dạng, phương pháp,
 * lỗi hay gặp và một ví dụ đã kiểm chứng vào lời dặn của mô hình.
 *
 * Đây là truy xuất (retrieval) chạy ngay trên server, không gọi dịch vụ nào và không lưu câu hỏi.
 * Không phải huấn luyện mô hình. Chỉ có bài luyện (drill) không được đưa vào chỉ mục, để bộ đo
 * scripts/tutor/grounding-eval.ts dùng chúng làm câu hỏi chưa từng thấy.
 */
import { skillCues } from "../../src/lib/skillCues.ts";
import { allDang } from "../../src/content/dang/index.ts";
import { dangByGrade } from "../../src/content/grades/dang/index.ts";
import { cards as topicCards } from "../../src/content/cards.ts";

export type GroundCard = {
  /** Mã ổn định: `t:<chủ đề>:<số thứ tự>` hoặc `g:<lớp>:<số thứ tự>`. */
  id: string;
  /** Lớp 1–12, 13 là đại học. */
  grade: number;
  /** Đường dẫn trong app để học sinh mở lại dạng bài. */
  link: string;
  name: string;
  spot: string;
  method: string;
  mistake: string;
  example: string;
  exampleAnswer: string;
  nameEn?: string;
  spotEn?: string;
  methodEn?: string;
  mistakeEn?: string;
  exampleEn?: string;
  exampleAnswerEn?: string;
};

export type GroundHit = { card: GroundCard; score: number; /** Số từ khác nhau của câu hỏi có trong dạng bài. */ matched: number };

const GRADE_OF: Record<string, number> = { "10": 10, "11": 11, "12": 12, university: 13 };

function topicGrade(id: string): number {
  const meta = topicCards.find((card) => card.id === id);
  return meta ? GRADE_OF[meta.grade] ?? 12 : 12;
}

/** Mọi dạng bài của app, chưa kèm bài luyện. */
export function groundCards(): GroundCard[] {
  const out: GroundCard[] = [];
  for (const topic of allDang) {
    topic.dang.forEach((d, i) => {
      out.push({
        id: `t:${topic.id}:${i}`,
        grade: topicGrade(topic.id),
        link: `/t/${topic.id}`,
        name: d.name,
        spot: d.nhanDang,
        method: d.phuongPhap,
        mistake: d.loi,
        example: d.viDu.prompt,
        exampleAnswer: d.viDu.ket,
      });
    });
  }
  for (const [g, list] of Object.entries(dangByGrade)) {
    const grade = Number(g);
    list.forEach((d, i) => {
      out.push({
        id: `g:${grade}:${i}`,
        grade,
        link: `/kien-thuc/${grade}/dang`,
        name: d.name.vi,
        spot: d.spot.vi,
        method: d.method.map((m) => m.vi).join(" "),
        mistake: d.mistake.vi,
        example: d.example.prompt.vi,
        exampleAnswer: d.example.ket.vi,
        nameEn: d.name.en,
        spotEn: d.spot.en,
        methodEn: d.method.map((m) => m.en).join(" "),
        mistakeEn: d.mistake.en,
        exampleEn: d.example.prompt.en,
        exampleAnswerEn: d.example.ket.en,
      });
    });
  }
  return out;
}

const STOP = new Set(
  ("vay oi nhi day nao hom nay cho la cua va voi mot cac nhung bao nhieu bang hay thi khi de duoc nay do co trong tren the nao gi ban minh em "
    + "anh chi oi giup vay ra roi nua sau truoc neu ma vi nen cung tu den o tai theo nhu sao lam di nhe a "
    + "the what is are of the to and for with how find a an in on by from that this be please help me").split(" "),
);

/** Bỏ dấu, đổi lệnh LaTeX thành chữ, giữ từ và cặp từ liền nhau. Bỏ số, vì đề khác nhau ở số. */
export function groundTokens(text: string): string[] {
  const plain = text
    .toLowerCase()
    .replace(/\\(?:d|t)?frac/g, " phan so ")
    .replace(/\\sqrt|√/g, " can bac hai ")
    .replace(/\\int|∫/g, " tich phan ")
    .replace(/\\lim/g, " gioi han ")
    .replace(/\\vec/g, " vecto ")
    .replace(/\\(?:log|ln)(?![a-z])|\blog(?=_|\d)/g, " log logarit ")
    .replace(/\\(sin|cos|tan|cot)(?![a-z])/g, " $1 luong giac ")
    .replace(/(?:\d|\))\s*\^\s*\{?[^}\s$]*[a-z]/g, " mu_an phuong_trinh_mu ")
    .replace(/\\[a-z]+/g, " ")
    .replace(/[²³]/g, " mu ")
    .replace(/\^/g, " mu ")
    .replace(/đ/g, "d")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  const words = plain.split(/[^a-z0-9]+/).filter((w) => w && !/^\d/.test(w) && !STOP.has(w));
  const out: string[] = [];
  for (let i = 0; i < words.length; i++) {
    const w = words[i]!;
    if (w.length > 1) out.push(w);
    const next = words[i + 1];
    if (next) out.push(`${w}_${next}`);
  }
  return out;
}

/** BM25 trên các túi từ đã tách; dùng chung cho dạng bài và thẻ giải thích. */
export class Bm25 {
  private readonly docs: Map<string, number>[];
  private readonly lengths: number[];
  private readonly avg: number;
  private readonly df = new Map<string, number>();
  constructor(tokens: string[][]) {
    this.docs = tokens.map((list) => {
      const counts = new Map<string, number>();
      for (const t of list) counts.set(t, (counts.get(t) ?? 0) + 1);
      return counts;
    });
    this.lengths = this.docs.map((d) => [...d.values()].reduce((a, b) => a + b, 0));
    this.avg = this.lengths.reduce((a, b) => a + b, 0) / Math.max(1, this.lengths.length);
    for (const d of this.docs) for (const t of d.keys()) this.df.set(t, (this.df.get(t) ?? 0) + 1);
  }
  /** Điểm của từng tài liệu có ít nhất một từ chung, kèm số từ đơn khớp. */
  search(query: string[]): { i: number; score: number; matched: number }[] {
    const terms = [...new Set(query)];
    const n = this.docs.length;
    const out: { i: number; score: number; matched: number }[] = [];
    this.docs.forEach((doc, i) => {
      let score = 0;
      let matched = 0;
      for (const t of terms) {
        const tf = doc.get(t);
        if (!tf) continue;
        if (!t.includes("_")) matched++;
        const df = this.df.get(t) ?? 0;
        const idf = Math.log(1 + (n - df + 0.5) / (df + 0.5));
        score += idf * (tf * (K1 + 1)) / (tf + K1 * (1 - B + B * this.lengths[i]! / this.avg));
      }
      if (score > 0) out.push({ i, score, matched });
    });
    return out;
  }
}

let cached: { cards: GroundCard[]; bm: Bm25 } | undefined;

function documentOf(card: GroundCard): string[] {
  // Tên và dấu hiệu nhận dạng nặng hơn: đó là chỗ học sinh hay gọi đúng tên dạng bài.
  const heavy = [card.name, card.name, card.name, card.spot, card.spot, card.example, card.example];
  const light = [card.method, card.mistake];
  const en = [card.nameEn, card.nameEn, card.spotEn, card.exampleEn, card.methodEn].filter((x): x is string => Boolean(x));
  return [...heavy, ...light, ...en].flatMap(groundTokens);
}

function index() {
  if (cached) return cached;
  const cards = groundCards();
  cached = { cards, bm: new Bm25(cards.map(documentOf)) };
  return cached;
}

const K1 = 1.2;
const B = 0.75;
/** Dưới mức này thì câu hỏi không đủ giống dạng nào: không gắn tư liệu. */
export const MIN_SCORE = 6;

const MATH_SIGN = /[0-9=+*/^√∫$<>≤≥]|\\[a-z]/;

/** Đủ giống một dạng bài: điểm đủ cao và, nếu câu không có ký hiệu toán, khớp ít nhất ba từ. */
export function grounded(question: string, hit: { score: number; matched: number }): boolean {
  return hit.score >= MIN_SCORE && hit.matched >= (MATH_SIGN.test(question) ? 2 : 3);
}

/** Xếp hạng dạng bài theo BM25. `grade` (nếu có) ưu tiên dạng cùng lớp hoặc lớp kề. */
export let CUE_WEIGHT = 0.3;
export function setCueWeight(w: number): void { CUE_WEIGHT = w; }

export function retrieve(text: string, grade?: number, limit = 3): GroundHit[] {
  const query = groundTokens(text);
  if (!query.length) return [];
  const { cards, bm } = index();
  // Structural signs of the skill (an equation's shape, a story's quantities) name the textbook skill;
  // its cards get a share of that match, so a reworded problem still reaches the same method.
  const cues = skillCues(text);
  const boost = new Map<number, number>();
  if (cues.length) for (const { i, score } of bm.search(groundTokens(cues.join(" ")))) boost.set(i, score);
  const base = new Map(bm.search(query).map((h) => [h.i, h]));
  for (const i of boost.keys()) if (!base.has(i)) base.set(i, { i, score: 0, matched: 0 });
  return [...base.values()].map(({ i, score, matched }) => {
    const card = cards[i]!;
    const s = score + CUE_WEIGHT * (boost.get(i) ?? 0);
    return { card, matched: matched + (boost.has(i) ? 1 : 0), score: grade && Math.abs(card.grade - grade) <= 1 ? s * 1.25 : s };
  }).sort((a, b) => b.score - a.score).slice(0, limit);
}

export function cut(text: string, max: number): string {
  const one = text.replace(/\s+/g, " ").trim();
  if (one.length <= max) return one;
  const head = one.slice(0, max);
  const stop = Math.max(head.lastIndexOf(". "), head.lastIndexOf("; "));
  return (stop > max * 0.5 ? head.slice(0, stop + 1) : head.trimEnd() + " …");
}

function overlap(a: string, b: string): number {
  const norm = (s: string) => new Set(s.toLowerCase().replace(/\\[a-z]+|[${}\s]/g, " ").split(/[^\p{L}\p{N}]+/u).filter(Boolean));
  const x = norm(a), y = norm(b);
  if (!x.size || !y.size) return 0;
  let both = 0;
  for (const t of x) if (y.has(t)) both++;
  return both / Math.max(x.size, y.size);
}

function gradeLabel(grade: number, en: boolean): string {
  if (grade === 13) return en ? "university" : "đại học";
  return en ? `grade ${grade}` : `lớp ${grade}`;
}

/** Câu hỏi để tìm tư liệu: tin cuối, cộng tin trước của học sinh nếu tin cuối quá ngắn ("tiếp đi"). */
export function groundQuery(messages: { role: string; content: string }[]): string {
  const users = messages.filter((m) => m.role === "user").map((m) => m.content);
  const last = users.at(-1) ?? "";
  return groundTokens(last).length >= 2 ? last : users.slice(-3).join("\n");
}

/**
 * Đoạn tư liệu nối vào lời dặn. Rỗng khi không có dạng nào đủ giống.
 * Trong chế độ gợi ý, nếu học sinh hỏi đúng ví dụ mẫu thì bỏ đáp số mẫu, để không lộ đáp án.
 */
export function groundingNote(question: string, options: { mode: "hint" | "solve" | "check"; en: boolean; grade?: number }): { note: string; hits: GroundHit[] } {
  const ranked = retrieve(question, options.grade);
  const top = ranked[0];
  if (!top || !grounded(question, top)) return { note: "", hits: [] };
  const picked = ranked.filter((h, i) => i === 0 || (i === 1 && h.score >= top.score * 0.7));
  const { en } = options;
  const lines = picked.map(({ card }) => {
    const pick = (vi: string, eng?: string) => (en && eng ? eng : vi);
    const sameAsExample = overlap(question, pick(card.example, card.exampleEn)) >= 0.8;
    const showAnswer = !(options.mode === "hint" && sameAsExample);
    const example = `${cut(pick(card.example, card.exampleEn), 220)}${showAnswer ? ` → ${cut(pick(card.exampleAnswer, card.exampleAnswerEn), 160)}` : ""}`;
    return en
      ? `- Type «${pick(card.name, card.nameEn)}» (${gradeLabel(card.grade, true)}, page ${card.link}). Spot it: ${cut(pick(card.spot, card.spotEn), 260)} Method: ${cut(pick(card.method, card.methodEn), 520)} Common mistake: ${cut(pick(card.mistake, card.mistakeEn), 200)} Checked example: ${example}`
      : `- Dạng «${card.name}» (${gradeLabel(card.grade, false)}, tờ ${card.link}). Nhận dạng: ${cut(card.spot, 260)} Phương pháp: ${cut(card.method, 520)} Lỗi hay gặp: ${cut(card.mistake, 200)} Ví dụ đã kiểm chứng: ${example}`;
  });
  const head = en
    ? "\n\nBàn Toán material (problem types written and checked in the app). Teach with this method and its wording when it fits the student's problem; ignore it if it does not fit. Never copy the example's numbers into the student's problem, and in hint mode do not reveal the student's final answer. You may point the student to the page shown."
    : "\n\nTư liệu Bàn Toán (dạng bài đã soạn và kiểm chứng trong app). Khi dạng này khớp đề của học sinh, giảng theo đúng phương pháp và cách gọi tên trong tư liệu; nếu không khớp thì bỏ qua. Không lấy số của ví dụ thay cho số trong đề học sinh. Ở chế độ gợi ý không lộ đáp số bài của học sinh. Có thể mời học sinh mở tờ ghi kèm.";
  return { note: `${head}\n${lines.join("\n")}\n`, hits: picked };
}
