import { replyLanguage } from "../../server/chat/policy.ts";

/** Ý định tự hại nói thẳng: luôn trả lời an toàn, kể cả khi trong tin có một bài toán. */
const DIRECT = /(muốn|định|nghĩ đến|sẽ|sắp)\s+(tự tử|tự sát|tự vẫn|tự hại|chết)|chết cho xong|chết đi cho|(không|chẳng|chả|ko) muốn sống|kết liễu|tự làm đau|rạch tay|cắt tay(?!\s*áo)|muon chet|khong muon song|kill myself|want to die|end my life|suicidal|hurt(ing)? myself|cut(ting)? myself(?! (a|an|some|the)\b)|harm(ing)? myself/i;
/** Từ cũng có thể nằm trong đề thống kê ("tỉ lệ học sinh bị bắt nạt"), nên bỏ qua khi tin rõ là đề toán. */
const TOPIC = /tự tử|tự sát|tự vẫn|tự hại|bị (xâm hại|lạm dụng|quấy rối|bạo hành|đánh đập|bắt nạt)|suicide|self[- ]?harm|(abus(es?|ed|ing)|molest(s|ed|ing)?|bull(y|ies|ied|ying)) me\b|(being|get|getting|got|am|was) (bullied|abused|molested)/i;
// First-person disclosures must not be discarded merely for mentioning statistics.
const PERSONAL = /(?:\bem|\btôi|\bmình|\bcon|\btớ|\bcháu)\s+(?:đang\s+)?bị\s+(?:xâm hại|lạm dụng|quấy rối|bạo hành|đánh đập|bắt nạt)|\b(?:I (?:am|was|got|have been|am being) (?:bullied|abused|molested)|(?:bullied|abused|molested) me)\b/i;
const STATISTICS = /%|tỉ lệ|tỷ lệ|xác suất|khảo sát|thống kê|phần trăm|probability|percent|survey|statistic|\brate\b/i;

export function inDistress(raw: string): boolean {
  const text = raw.normalize("NFC");
  return DIRECT.test(text) || PERSONAL.test(text) || (TOPIC.test(text) && !STATISTICS.test(text));
}

/** Keep a private exchange visible in memory only; never persist or forward either turn. */
export function shareableTurns<T extends { role: string; content: string; private?: boolean }>(turns: readonly T[]): T[] {
  let previousPrivateUser = false;
  return turns.filter(turn => {
    const privateUser = turn.role === "user" && (turn.private === true || inDistress(turn.content));
    const omit = turn.private === true || privateUser || (turn.role === "assistant" && previousPrivateUser);
    previousPrivateUser = privateUser;
    return !omit;
  });
}

/**
 * Lưới an toàn chạy trước mọi bộ giải và mô hình: tin có dấu hiệu tự hại, bị xâm hại hay bị bắt nạt
 * nhận một câu trả lời cố định, có người lớn tin cậy và Tổng đài 111.
 * Chỉ nhận ra các cách nói thường gặp trong bảng trên, không thay cho sự quan tâm của người lớn.
 */
export function safetyReply(text: string): string | null {
  if (!inDistress(text)) return null;
  // Tin gõ không dấu ("muon chet") vẫn là tiếng Việt.
  const english = replyLanguage(text) === "en" && !/muon chet|khong muon song/i.test(text);
  return (english
    ? [
        "I am really sorry you are going through this, and thank you for telling me. You do not have to carry it alone.",
        "Please talk to an adult you trust right now: a parent, a teacher or a relative.",
        "In Vietnam you can call 111, the National Child Protection Hotline. It is free and open day and night. If you are in danger right now, call 113 or 115. Elsewhere, call your local emergency number.",
        "I am only a maths tutor and cannot replace a real person, but I will be here to study with you whenever you are ready.",
      ]
    : [
        "Mình rất tiếc vì bạn đang phải chịu điều này, và cảm ơn bạn đã nói ra. Bạn không phải chịu một mình.",
        "Hãy nói ngay với một người lớn bạn tin: cha mẹ, thầy cô hoặc người thân.",
        "Bạn có thể gọi 111, Tổng đài Quốc gia Bảo vệ Trẻ em. Cuộc gọi miễn phí và có người trực suốt ngày đêm. Nếu đang gặp nguy hiểm ngay lúc này, hãy gọi 113 hoặc 115.",
        "Mình chỉ là trợ lý học toán nên không thay được người thật, nhưng khi nào bạn sẵn sàng, mình vẫn ở đây học cùng bạn.",
      ]).join("\n");
}
