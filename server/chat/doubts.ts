/**
 * Thắc mắc của người học: nhận ra kiểu câu hỏi («vì sao», «là gì», «để làm gì», «khi nào dùng»,
 * «khác gì», «sai ở đâu»), tìm thẻ giải thích trong nội dung Bàn Toán, và dặn gia sư trả lời bằng lý do
 * chứ không chỉ đáp số: «Không chỉ giải được bài toán, mà còn hiểu được Toán học».
 *
 * Khi không có mô hình (chế độ mẫu) hoặc mô hình lỗi, gia sư vẫn trả lời được thắc mắc bằng chính
 * thẻ giải thích của app, ghi rõ nguồn.
 */
import { Bm25, cut, groundTokens } from "./grounding.ts";
import { explainCards, type ExplainCard } from "./explainCards.ts";

export type DoubtType = "why" | "meaning" | "purpose" | "when" | "compare" | "wrong";

const PATTERNS: [DoubtType, RegExp][] = [
  ["wrong", /(sai (ở|o) (đâu|dau|chỗ nào|cho nao)|sai chỗ nào|sai cho nao|(mình|em|tôi|minh|toi) (làm|lam|giải|giai)[^?]{0,40}(đúng|dung|sai) (không|khong|chưa|chua)|bị sai|bi sai|where did i go wrong|what did i do wrong|is (my|this) (answer|working) (right|correct))/iu],
  ["compare", /(khác (gì|nhau)|khac (gi|nhau)|giống (gì|nhau)|giong (gi|nhau)|phân biệt|phan biet|difference between|differ from|vs\.?\s)/iu],
  ["why", /(vì sao|vi sao|tại sao|tai sao|sao lại|sao lai|do đâu|do dau|lý do|ly do|why\b|how come|cơ sở nào|co so nao|từ đâu ra|tu dau ra|ở đâu ra|o dau ra)/iu],
  ["purpose", /(để làm gì|de lam gi|học .{0,20}làm gì|hoc .{0,20}lam gi|ứng dụng|ung dung|ngoài đời|ngoai doi|thực tế dùng|what (is it|are they) (for|used for)|real life|in real world)/iu],
  ["when", /(khi nào|khi nao|lúc nào|luc nao|dùng khi|dung khi|trường hợp nào|truong hop nao|when (do|should|can) (i|we|you) use)/iu],
  ["meaning", /(là gì|la gi|nghĩa là|nghia la|có nghĩa|co nghia|hiểu (thế nào|là sao|như thế nào)|hieu (the nao|la sao)|định nghĩa|dinh nghia|what (is|are|does)\b|meaning of|what does .{1,40} mean|stand for)/iu],
];

/** Kiểu thắc mắc, hoặc null nếu tin nhắn là một bài cần giải hay chuyện khác. */
export function doubtType(text: string): DoubtType | null {
  for (const [type, re] of PATTERNS) if (re.test(text)) return type;
  return null;
}

const GUIDE_VI: Record<DoubtType, string> = {
  why: "Học sinh hỏi VÌ SAO. Nói ngay điều đó đúng nhờ đâu, rồi đi từng bước từ điều học sinh đã biết tới kết luận, mỗi bước một lý do. Nêu điều kiện để nó đúng và một phản ví dụ khi bỏ điều kiện.",
  meaning: "Học sinh hỏi LÀ GÌ / NGHĨA LÀ GÌ. Nói định nghĩa chính xác trước, rồi nói lại bằng lời đời thường, cho một ví dụ và một trường hợp không phải, và chỉ chỗ hay nhầm với khái niệm gần nó.",
  purpose: "Học sinh hỏi ĐỂ LÀM GÌ. Nêu một hai việc thật mà kiến thức này giúp làm được (ngoài đời, ở môn khác, ở bài học sau), kèm một ví dụ nhỏ; không bịa số liệu hay nghề nghiệp.",
  when: "Học sinh hỏi KHI NÀO DÙNG. Nêu dấu hiệu nhận ra, điều kiện bắt buộc, và một trường hợp trông giống nhưng không dùng được.",
  compare: "Học sinh hỏi KHÁC NHAU THẾ NÀO. Nêu điểm giống, điểm khác cốt lõi trong một hai câu, và một ví dụ mà hai khái niệm cho kết quả khác nhau.",
  wrong: "Học sinh hỏi MÌNH SAI Ở ĐÂU. Nếu chưa có bài làm thì xin bài làm. Có bài làm thì tìm bước sai đầu tiên, gọi tên hiểu nhầm đằng sau nó (không chỉ nói «tính sai»), giải thích vì sao quy tắc không áp dụng ở đó, viết lại đúng bước ấy rồi để học sinh làm tiếp.",
};

const GUIDE_EN: Record<DoubtType, string> = {
  why: "The student asks WHY. Say at once what makes it true, then reason step by step from what they already know, one reason per step. State the conditions and give a counterexample when a condition is dropped.",
  meaning: "The student asks WHAT IT MEANS. Give the precise definition, then the same idea in everyday words, one example and one non-example, and the concept it is usually confused with.",
  purpose: "The student asks WHAT IT IS FOR. Name one or two real uses (daily life, other subjects, later lessons) with a small example; never invent figures.",
  when: "The student asks WHEN TO USE IT. Give the signs that point to it, the required conditions, and a look-alike case where it does not apply.",
  compare: "The student asks HOW TWO THINGS DIFFER. Give what is shared, the core difference in a sentence or two, and an example where they give different results.",
  wrong: "The student asks WHERE THEY WENT WRONG. Ask for their working if it is missing. Otherwise find the first wrong step, name the misunderstanding behind it (not just 'calculation error'), explain why the rule fails there, rewrite that one step and let them continue.",
};

/** Lời dặn chung cho mọi thắc mắc, theo câu định vị «Không chỉ giải được bài toán, mà còn hiểu được Toán học». */
export function doubtGuide(type: DoubtType, en: boolean): string {
  return en
    ? `\n\nLearner's question (not a problem to solve). Bàn Toán's aim: not only solving the problem but understanding the mathematics. Answer the question itself in the first sentence. ${GUIDE_EN[type]} Use one small concrete example. End with one short question the student can answer to check their understanding. Do not give the final answer of homework they are working on.`
    : `\n\nĐây là thắc mắc của người học, không phải đề cần giải. Mục tiêu của Bàn Toán: không chỉ giải được bài toán, mà còn hiểu được Toán học. Câu đầu trả lời thẳng điều được hỏi. ${GUIDE_VI[type]} Dùng một ví dụ nhỏ có số cụ thể. Kết thúc bằng một câu hỏi ngắn để học sinh tự kiểm tra mình đã hiểu. Không lộ đáp số bài tập học sinh đang làm.`;
}

let cached: Promise<{ cards: ExplainCard[]; bm: Bm25 }> | undefined;

function documentOf(card: ExplainCard): string[] {
  const parts = [card.title, card.title, card.title, card.text, card.text, card.plain ?? "", ...card.reasons.slice(0, 4), ...card.mistakes.slice(0, 2), card.use ?? ""];
  return parts.flatMap(groundTokens);
}

function index() {
  cached ??= explainCards().then((cards) => ({ cards, bm: new Bm25(cards.map(documentOf)) }));
  return cached;
}

export type ExplainHit = { card: ExplainCard; score: number; matched: number; /** Số từ của câu hỏi có trong tên thẻ. */ inTitle: number };

/** Đủ giống: khớp ít nhất hai từ của câu hỏi (hoặc mọi từ, nếu câu chỉ có một từ nội dung) và điểm đủ cao. */
export function explainGrounded(question: string, hit: ExplainHit): boolean {
  const words = new Set(groundTokens(stripAsk(question)).filter((t) => !t.includes("_")));
  return hit.score >= 5 && hit.matched >= Math.min(2, Math.max(1, words.size));
}

/** Bỏ từ hỏi khỏi câu, để «vì sao», «là gì» không kéo điểm về các thẻ có chữ đó. */
function stripAsk(text: string): string {
  return text.replace(/vì sao|vi sao|tại sao|tai sao|là gì|la gi|nghĩa là|để làm gì|khi nào|khác gì|khác nhau|sai ở đâu|why|what is|what does|mean/giu, " ");
}

/** Xếp hạng thẻ giải thích theo BM25; ưu tiên thẻ cùng lớp hoặc lớp kề khi biết lớp. */
export async function retrieveExplain(text: string, grade?: number, limit = 3): Promise<ExplainHit[]> {
  const query = groundTokens(stripAsk(text));
  if (!query.length) return [];
  const { cards, bm } = await index();
  return bm.search(query).map(({ i, score, matched }) => {
    const card = cards[i]!;
    const near = grade && card.grade && Math.abs(card.grade - grade) <= 1;
    const title = new Set(groundTokens(card.title));
    const inTitle = query.filter((t) => title.has(t)).length;
    return { card, matched, inTitle, score: score * (near ? 1.25 : 1) * (1 + 0.15 * inTitle) };
  }).sort((a, b) => b.score - a.score).slice(0, limit);
}

const SOURCE_VI: Record<ExplainCard["source"], string> = {
  bai: "bài học", "kien-thuc": "kiến thức chuyên đề", "vi-sao": "Vì sao công thức đúng", "dinh-ly": "định lý", "khoa-hoc": "chuyên đề khoa học",
};

function renderCard(card: ExplainCard): string {
  const parts = [`- «${card.title}» (${SOURCE_VI[card.source]}, tờ ${card.link}). Điều cần hiểu: ${cut(card.text, 320)}`];
  if (card.plain) parts.push(`Nói dễ hiểu: ${cut(card.plain, 240)}`);
  if (card.reasons.length) parts.push(`Vì sao: ${card.reasons.slice(0, 4).map((r) => cut(r, 220)).join(" ")}`);
  if (card.mistakes.length) parts.push(`Hay nhầm: ${cut(card.mistakes[0]!, 220)}`);
  if (card.use) parts.push(`Dùng để: ${cut(card.use, 200)}`);
  return parts.join(" ");
}

export type DoubtNote = { note: string; type: DoubtType | null; hits: ExplainHit[] };

/**
 * Đoạn nối vào lời dặn: kiểu thắc mắc và cách trả lời, cùng một hai thẻ giải thích gần nhất.
 * Với tin nhắn không phải thắc mắc, chỉ gắn một thẻ khi nó khớp rất rõ.
 */
export async function doubtNote(question: string, options: { en: boolean; grade?: number }): Promise<DoubtNote> {
  const type = doubtType(question);
  const ranked = await retrieveExplain(question, options.grade);
  const top = ranked[0];
  const ok = top && explainGrounded(question, top);
  const picked = !ok ? [] : type
    ? ranked.filter((h, i) => i === 0 || (i < 3 && h.score >= top.score * 0.75)).slice(0, 2)
    : top.score >= 14 ? [top] : [];
  const guide = type ? doubtGuide(type, options.en) : "";
  if (!picked.length) return { note: guide, type, hits: [] };
  const head = options.en
    ? "\nBàn Toán explanations (written and checked in the app, in Vietnamese). Base the reasoning on them when they fit; ignore them if they do not. You may point the student to the page shown."
    : "\nGiải thích trong Bàn Toán (đã soạn và kiểm chứng trong app). Khi khớp với thắc mắc, dựa vào lý do trong đó và gọi đúng tên như app; không khớp thì bỏ qua. Có thể mời học sinh mở tờ ghi kèm.";
  return { note: `${guide}${head}\n${picked.map(({ card }) => renderCard(card)).join("\n")}\n`, type, hits: picked };
}

/**
 * Trả lời thắc mắc không cần mô hình, bằng thẻ giải thích khớp nhất. Null nếu không phải thắc mắc,
 * là câu tiếng Anh (thẻ viết bằng tiếng Việt), hoặc không thẻ nào khớp đủ rõ.
 */
export async function offlineDoubtAnswer(question: string, options: { en: boolean; grade?: number }): Promise<string | null> {
  if (options.en || /bàn toán|ban toan|premium|\bplus\b|gói|tài khoản|đăng nhập/iu.test(question)) return null;
  const type = doubtType(question);
  if (!type || type === "wrong") return null;
  const [top] = await retrieveExplain(question, options.grade, 1);
  if (!top || !explainGrounded(question, top) || top.score < 8 || top.inTitle < 1) return null;
  const { card } = top;
  const lines = [`Trong Bàn Toán, phần gần nhất với câu hỏi của bạn là ${SOURCE_VI[card.source]} «${card.title}».`];
  lines.push(type === "meaning" && card.plain ? `${cut(card.text, 300)} Nói dễ hiểu: ${cut(card.plain, 240)}` : cut(card.text, 300));
  if (type === "purpose" && card.use) lines.push(`Dùng để: ${cut(card.use, 260)}`);
  if (card.reasons.length) lines.push(`Vì sao: ${card.reasons.slice(0, 3).map((r) => cut(r, 240)).join(" ")}`);
  if (card.mistakes.length) lines.push(`Hay nhầm: ${cut(card.mistakes[0]!, 240)}`);
  lines.push(`Xem đủ ở ${card.link}. Nếu chưa đúng ý bạn hỏi, bạn nói rõ thêm một chút nhé. Bạn thử nói lại bằng lời của mình vì sao điều này đúng?`);
  return lines.join("\n");
}
