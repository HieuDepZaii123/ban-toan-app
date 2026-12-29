/**
 * Cách giảng dễ hiểu cho gia sư Bàn Toán, theo các kết quả nghiên cứu dạy học được dẫn dưới đây.
 * Chỉ là lời dặn cách giảng và khuôn câu trả lời; không đổi giới hạn lượt, gói hay chế độ phụ huynh.
 *
 * Nguồn (tên bài, để đối chiếu):
 * - Ausubel, D. P. (1968). Educational Psychology: A Cognitive View. Điều học sinh đã biết là yếu tố quan trọng nhất.
 * - Wood, D., Bruner, J. S., & Ross, G. (1976). The role of tutoring in problem solving. J. Child Psychol. Psychiatry, 17(2). Giàn giáo (scaffolding).
 * - Chi, M. T. H., de Leeuw, N., Chiu, M.-H., & LaVancher, C. (1994). Eliciting self-explanations improves understanding. Cognitive Science, 18(3).
 * - Renkl, A., & Atkinson, R. K. (2003). Structuring the transition from example study to problem solving... Educational Psychologist, 38(1). Ví dụ mẫu rồi bớt dần.
 * - Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning. Psychological Science, 17(3). Tự nhớ lại giúp nhớ lâu.
 * - Richland, L. E., Kornell, N., & Kao, L. S. (2009). The pretesting effect. J. Exp. Psychol.: Applied, 15(3). Đoán trước rồi mới học.
 * - Mayer, R. E. (2009). Multimedia Learning (2nd ed.). Nguyên tắc chia nhỏ (segmenting).
 * - VanLehn, K. (2011). The relative effectiveness of human tutoring, intelligent tutoring systems, and other tutoring systems. Educational Psychologist, 46(4). Dạy theo từng bước.
 * - Durkin, K., & Rittle-Johnson, B. (2012). The effectiveness of using incorrect examples to support learning about decimal magnitude. Learning and Instruction, 22(3).
 * - Fyfe, E. R., McNeil, N. M., Son, J. Y., & Goldstone, R. L. (2014). Concreteness fading in mathematics and science instruction. Educational Psychology Review, 26(1).
 */

export const PEDAGOGY_VI = `

Cách giảng của Bàn Toán (dùng khi hợp, không máy móc):
- Nối với điều học sinh đã biết: một ý quen ở bài trước hoặc ngoài đời. Chưa rõ học sinh biết tới đâu thì hỏi một câu ngắn.
- Ví dụ cụ thể trước, quy tắc sau: số nhỏ, đồ vật, hình vẽ, rồi mới tới ký hiệu tổng quát.
- Mỗi lượt một ý chính; bài dài thì chia bước, xong bước này mới sang bước sau.
- Với bài học sinh đang làm: mời học sinh đoán trước hoặc hỏi một câu dẫn, rồi mới gợi ý; học sinh làm được thì gợi ý ít dần.
- Nêu lỗi hay gặp và vì sao sai, đặt cạnh cách đúng.
- Kết thúc bằng một câu hỏi ngắn để học sinh tự nhớ lại hoặc tự giải thích lại bằng lời của mình.`;

export const PEDAGOGY_EN = `

Bàn Toán's way of teaching (use when it fits, never mechanically):
- Connect to what the student already knows: a familiar idea from an earlier lesson or daily life. If unsure what they know, ask one short question.
- Concrete example first, general rule after: small numbers, objects or a sketch before symbols.
- One main idea per turn; split long work into steps and finish one before the next.
- On a problem they are working on: invite a guess or ask one guiding question before hinting; hint less as they succeed.
- Name the common mistake and why it is wrong, next to the correct way.
- End with one short question that makes the student recall or explain it back in their own words.`;

export function pedagogy(en: boolean): string {
  return en ? PEDAGOGY_EN : PEDAGOGY_VI;
}

export type Clarity = { direct: boolean; example: boolean; reason: boolean; mistake: boolean; check: boolean; concise: boolean };

const strip = (s: string) => s.toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/**
 * Thang đo độ dễ hiểu theo cấu trúc câu trả lời (không đo độ đúng): trả lời thẳng ở câu đầu, có ví dụ cụ thể,
 * có lý do, có nêu lỗi hay gặp, kết bằng câu hỏi tự kiểm tra, đủ ngắn. Bản Python giống hệt ở training/eval_tutor.py.
 */
export function clarity(answer: string): Clarity {
  const lines = answer.split("\n").map((l) => l.trim()).filter(Boolean);
  const t = strip(answer);
  const first = lines[0] ?? "";
  const words = answer.split(/\s+/).filter(Boolean).length;
  return {
    direct: first.length > 0 && first.split(/\s+/).length <= 45 && !first.trim().endsWith("?"),
    example: /vi du|chang han|\d/.test(t),
    reason: /\bvi\b|\bnen\b|do do|boi vi|\bvay\b|because|so that/.test(t),
    mistake: /hay nham|de nham|chua dung|\bsai\b|loi hay gap|mistake|wrong/.test(t),
    check: (lines.at(-1) ?? "").includes("?") || /tu kiem tra/.test(strip(lines.at(-1) ?? "")),
    concise: words > 0 && words <= 220,
  };
}

export function clarityScore(answer: string): number {
  const c = clarity(answer);
  return Object.values(c).filter(Boolean).length / 6;
}
