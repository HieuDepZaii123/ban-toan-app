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
  ["wrong", /(sai (ở|o) (đâu|dau|chỗ nào|cho nao)|sai chỗ nào|sai cho nao|(mình|em|tôi|minh|toi) (làm|lam|giải|giai)[^?]{0,40}(đúng|dung|sai) (không|khong|chưa|chua)|bị sai|bi sai|where did i go wrong|what did i do wrong|is (my|this) (answer|working) (right|correct)|[=<>][^?]{0,60}(có )?(đúng|sai) (không|chưa)\s*(ạ|vậy|nhỉ)?\s*\?*\s*$)/iu],
  // «khác nhau», «phân biệt» also mean "distinct" in a problem (ba chữ số khác nhau, nghiệm phân biệt), so ask for a comparison.
  ["compare", /(khác (gì|nhau (thế nào|như thế nào|ra sao|chỗ nào|điểm nào|ở (đâu|điểm nào|chỗ nào)|gì))|khác [^?.]{1,30} (thế nào|ra sao|chỗ nào|ở đâu)|khac (gi|nhau (the nao|ra sao|o dau))|giống (gì|nhau (thế nào|ở))|giong (gi|nhau)|giống và khác|phân biệt (giữa|thế nào|như thế nào|giúp|hộ|cho)|phan biet (giua|the nao)|difference between|differ from|vs\.?\s)/iu],
  ["why", /(vì sao|vi sao|tại sao|tai sao|sao lại|sao lai|do đâu|do dau|lý do|ly do|why\b|how come|cơ sở nào|co so nao|từ đâu ra|tu dau ra|ở đâu ra|o dau ra)/iu],
  ["purpose", /(để làm gì|de lam gi|học .{0,20}làm gì|hoc .{0,20}lam gi|ứng dụng|ung dung|ngoài đời|ngoai doi|thực tế dùng|what (is it|are they) (for|used for)|real life|in real world)/iu],
  ["when", /(khi nào|khi nao|lúc nào|luc nao|dùng khi|dung khi|trường hợp nào|truong hop nao|when (do|should|can) (i|we|you) use)/iu],
  ["meaning", /(là gì|la gi|nghĩa là|nghia la|có nghĩa|co nghia|hiểu (thế nào|là sao|như thế nào)|hieu (the nao|la sao)|định nghĩa|dinh nghia|what (is|are|does)\b|meaning of|what does .{1,40} mean|stand for)/iu],
];

/** Kiểu thắc mắc, hoặc null nếu tin nhắn là một bài cần giải hay chuyện khác. */
/** A task on a concrete expression or set of numbers, as in "Tiệm cận ngang của $y=…$ là gì?": a problem, not a doubt. */
const CONCRETE = /\$[^$]*(\d|=)[^$]*\$|[a-z]\s*=\s*-?\d|\d\s*[+\-*/^=]\s*\d/iu;
const TASK = /(^|\s)(tính|tinh|giải|giai|tìm|tim|có bao nhiêu|bằng bao nhiêu|có mấy|bao nhiêu|chứng minh|rút gọn|khai triển|calculate|compute|solve|find|how many)(\s|$)/iu;

export function doubtType(text: string): DoubtType | null {
  for (const [type, re] of PATTERNS) {
    if (!re.test(text)) continue;
    if (type !== "why" && type !== "wrong" && CONCRETE.test(text) && (TASK.test(text) || type === "meaning")) return null;
    return type;
  }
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

export const SOURCE_VI: Record<ExplainCard["source"], string> = {
  bai: "bài học", "kien-thuc": "kiến thức chuyên đề", "vi-sao": "Vì sao công thức đúng", "dinh-ly": "định lý", "khoa-hoc": "chuyên đề khoa học",
};

function renderCard(card: ExplainCard): string {
  const parts = [`- «${card.title}» (${SOURCE_VI[card.source]}, tờ ${card.link}). Điều cần hiểu: ${cut(card.text, 320)}`];
  if (card.plain) parts.push(`Nói dễ hiểu: ${cut(card.plain, 240)}`);
  if (card.reasons.length) parts.push(`Vì sao: ${card.reasons.slice(0, 4).map((r) => cut(r, 220)).join(" ")}`);
  if (card.mistakes.length) parts.push(`Hay nhầm: ${cut(card.mistakes[0]!, 220)}`);
  if (card.use) parts.push(`Dùng để: ${cut(card.use, 200)}`);
  if (card.example) parts.push(`Ví dụ cụ thể: ${cut(card.example, 240)}`);
  if (card.check) parts.push(`Câu tự kiểm tra của app: ${cut(card.check, 160)}`);
  return parts.join(" ");
}

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

/**
 * Câu trả lời theo cách giảng của Bàn Toán (server/chat/pedagogy.ts): trả lời thẳng, ví dụ cụ thể, lý do từng bước,
 * lỗi hay gặp, rồi một câu tự kiểm tra. Dùng cho câu trả lời không cần mô hình và cho dữ liệu huấn luyện.
 */
export function teachAnswer(card: ExplainCard, type: DoubtType, limit = 220): string {
  const head = type === "meaning" && card.plain ? `${cut(card.text, 260)} Nói dễ hiểu: ${cut(card.plain, 200)}` : cut(card.text, 260);
  const parts = [head];
  if (type === "purpose" && card.use) parts.push(`Dùng để: ${cut(card.use, 220)}`);
  if (card.example) parts.push(`Ví dụ: ${cut(card.example, 240)}`);
  const tail = [
    card.mistakes[0] ? `Hay nhầm: ${cut(card.mistakes[0], 200)}` : "",
    `Nguồn: «${card.title}» trong Bàn Toán, xem ở ${card.link}.`,
    card.check ? `Tự kiểm tra: ${cut(card.check, 180)}` : "Tự kiểm tra: bạn thử giải thích lại bằng lời của mình vì sao điều trên đúng?",
  ].filter(Boolean);
  const reasons: string[] = [];
  for (const r of card.reasons.slice(0, 3)) {
    const next = [...parts, `Vì sao:\n${[...reasons, r].map((x, i) => `${i + 1}. ${cut(x, 200)}`).join("\n")}`, ...tail].join("\n\n");
    if (reasons.length && words(next) > limit) break;
    reasons.push(r);
  }
  if (reasons.length) parts.push(`Vì sao:\n${reasons.map((x, i) => `${i + 1}. ${cut(x, 200)}`).join("\n")}`);
  let out = [...parts, ...tail];
  // Quá dài thì bỏ ví dụ trước, rồi phần nói dễ hiểu, để giữ câu trả lời, lý do và câu tự kiểm tra.
  if (words(out.join(" ")) > limit) out = out.filter((p) => !p.startsWith("Ví dụ:"));
  return out.join("\n\n");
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
  const reply = await offlineDoubtReply(question, options);
  return reply?.text ?? null;
}

/**
 * Như trên, nhưng nói rõ mức chắc chắn. «answer»: câu hỏi khớp rõ một thẻ, trả lời đầy đủ. «unsure»: chỉ khớp lỏng,
 * nên không giảng như thể chắc, mà nói thẳng là chưa chắc và chỉ bài gần nhất để học sinh tự xem hoặc hỏi lại.
 * Trả lời đúng chủ đề nhưng sai khía cạnh (hỏi «là gì» mà nhận một mẹo giải) còn hại hơn không trả lời.
 */
export async function offlineDoubtReply(question: string, options: { en: boolean; grade?: number }): Promise<{ kind: "answer" | "unsure"; text: string; card: ExplainCard } | null> {
  if (options.en || /bàn toán|ban toan|premium|\bplus\b|gói|tài khoản|đăng nhập/iu.test(question)) return null;
  const type = doubtType(question);
  if (!type || type === "wrong") return null;
  const ranked = await retrieveExplain(question, options.grade, 2);
  const [top, second] = ranked;
  if (!top || !explainGrounded(question, top) || top.score < 8 || top.inTitle < 1) return null;
  if (clearMatch(question, top, second)) return { kind: "answer", text: teachAnswer(top.card, type), card: top.card };
  return { kind: "unsure", text: unsureAnswer(top.card), card: top.card };
}

/**
 * Khớp rõ: mọi từ nội dung của câu hỏi có trong tên hoặc phần chính của thẻ, phần lớn cụm hai từ cũng vậy,
 * và thẻ đứng đầu bỏ xa thẻ thứ hai (không phải hai thẻ gần ngang nhau mà chọn đại một).
 */
/** Từ đệm trong câu hỏi («sao lại phải…», «có đúng không») không nói câu hỏi về khái niệm nào. */
const FILLER = new Set(["phai", "khong", "lai", "dung", "chac", "duoc", "luon", "ra", "the", "nao", "vay", "oi", "em", "minh", "nhu", "hon", "co", "thi", "ma"]);

export function clearMatch(question: string, top: ExplainHit, second?: ExplainHit): boolean {
  const query = groundTokens(stripAsk(question)).filter((t) => !t.split("_").some((w) => FILLER.has(w)));
  const head = new Set(groundTokens(`${top.card.title} ${top.card.text} ${top.card.plain ?? ""}`));
  const uni = [...new Set(query.filter((t) => !t.includes("_")))];
  const bi = [...new Set(query.filter((t) => t.includes("_")))];
  const uniCover = uni.length ? uni.filter((t) => head.has(t)).length / uni.length : 0;
  const biCover = bi.length ? bi.filter((t) => head.has(t)).length / bi.length : 1;
  const gap = second ? top.score / second.score : Infinity;
  return uniCover === 1 && biCover >= 0.6 && gap >= 1.15;
}

function unsureAnswer(card: ExplainCard): string {
  return [
    "Mình chưa chắc đã hiểu đúng ý câu hỏi, nên chưa giảng để tránh nói sai.",
    `Phần gần nhất trong Bàn Toán là «${card.title}», xem ở ${card.link}. Ý chính của phần đó: ${cut(card.text, 200)}`,
    "Nếu chưa đúng điều bạn hỏi, bạn ghi rõ hơn tên khái niệm hoặc chép một ví dụ, mình sẽ tìm lại.",
  ].join("\n\n");
}
