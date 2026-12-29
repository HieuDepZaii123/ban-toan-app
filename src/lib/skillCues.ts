/**
 * Recognise the skill from the structure of a problem, not its wording, so a story problem, a renamed
 * variable or a swapped equation finds the same method as the textbook phrasing.
 * Returns the textbook words for each skill whose structural signs are present; retrieval adds them to
 * the query. Every cue is a sign a teacher would use to name the problem type.
 */
import { mathText } from "./errorCauses.ts";

type Cue = { words: string; test: (s: string, flat: string) => boolean };

const VAR = "[a-z]";
const has = (re: RegExp) => (s: string) => re.test(s);

const CUES: Cue[] = [
  { words: "phương trình bậc nhất một ẩn ax + b = c", test: (_s, f) => new RegExp(`(^|[^a-z^0-9])\\d*${VAR}[+-]\\d+=\\d+|\\d+=\\d+[+-]\\d*${VAR}(?![a-z^(])|\\d+[+-]\\d*${VAR}=\\d+`).test(f) && !/\^2|²/.test(f) },
  { words: "phương trình bậc nhất một ẩn", test: has(/(một|1) số (nhân|gấp)[^.?]*(cộng|trừ|thêm|bớt)[^.?]*(được|bằng)|cùng giá[^.?]*(tổng cộng|hết|trả)/u) },
  { words: "phương trình bậc hai nghiệm công thức nghiệm delta", test: (_s, f) => /[a-z]\^2[^=]*[a-z][^=]*=0|[a-z]\^2[+-]\d+=\d*[a-z]|\d+[+-]\d*[a-z]\^?2?[+-]?[a-z]\^2=0/.test(f) },
  { words: "định lí vi-ét tổng và tích hai nghiệm", test: has(/tổng (hai|các) (nghiệm|số)|tích (hai|các) nghiệm|x₁ ?\+ ?x₂|x1 ?\+ ?x2|(tổng|cộng)[^.?]{0,30}(và|,)[^.?]{0,10}tích|có tổng[^.?]*tích|là (hai )?nghiệm[^.?]*(cộng|tổng)/u) },
  { words: "đỉnh parabol giá trị nhỏ nhất của hàm số bậc hai", test: (s, f) => /[a-z]\^2/.test(f) && /(nhỏ|bé|thấp) nhất|lớn nhất|cao nhất|tung độ đỉnh|đỉnh/.test(s) },
  { words: "tỉ số phần trăm của một số", test: has(/%|phần trăm|giảm giá|chiết khấu|lãi suất/u) },
  { words: "chuyển động đều quãng đường vận tốc thời gian", test: (s) => /(km|m)\b/.test(s) && /(phút|giờ|giây|\bh\b)/.test(s) && /(vận tốc|km\/h|mỗi giờ|một giờ|đi|chạy|đạp|bay)/.test(s) },
  { words: "chu vi hình chữ nhật", test: has(/chu vi|rào quanh|viền quanh|vòng quanh|một vòng|bao quanh|dán viền/u) },
  { words: "tổng ba góc trong tam giác bằng 180 độ", test: (s) => /(tam giác|δ|△)/u.test(s) && /(góc|∠)/u.test(s) && (s.match(/\d+\s*(°|độ)?/g) ?? []).length >= 2 && !/cạnh|ab ?=|ac ?=|dài/.test(s) },
  { words: "định lí pythagore tam giác vuông cạnh huyền", test: (s) => /(vuông|vuông góc|rẽ vuông|cạnh huyền|đường chéo|thang dựng)/u.test(s) && !/60|120|45 ?(°|độ)|góc (xen|hợp)/u.test(s) },
  { words: "định lí cosin giải tam giác hai cạnh và góc xen giữa", test: (s) => /(tam giác|δ|hai cạnh|hai con đường|mảnh đất)/u.test(s) && /góc[^.?]{0,25}\b(60|120|30|45|135|150)\b|\b(60|120|30|45|135|150)\s*(°|độ)|góc (xen|hợp|tạo)|hợp với nhau (một )?góc/u.test(s) && !/vuông tại/.test(s) },
  { words: "lũy thừa nhân hai lũy thừa cùng cơ số cộng số mũ", test: (_s, f) => /(\d+|[a-z])\^\d+\*?\(?(\d+|[a-z])\^\d+|mũ mấy|lũy thừa bậc mấy|=\d+\^[a-z]|=[a-z]\^[a-z]/.test(f) },
  { words: "hằng đẳng thức bình phương của một tổng khai triển", test: (_s, f) => /\([a-z]?[+-]?\d*[a-z]?[+-]\d*[a-z]?\)\^2/.test(f) || /nới[^.?]*cạnh|cạnh[^.?]*thêm/u.test(f) },
  { words: "cấp số cộng số hạng tổng quát công sai", test: has(/cấp số cộng|công sai|mỗi (ngày|tháng|lần|phút|tuần) (sau )?(\S+ )?(nhiều hơn|thêm|tăng)|nhiều hơn (ngày|lần) trước|a[₁1]\s*=.*a[ₖk]\s*₊?\+?\s*[₁1]|\d+,\s*\d+,\s*\d+,\s*(\.\.\.|…)/u) },
  { words: "đạo hàm tại một điểm hệ số góc tiếp tuyến", test: has(/f'|g'|y'|đạo hàm|hệ số góc tiếp tuyến|vận tốc tức thời/u) },
  { words: "phương trình chứa căn điều kiện bình phương hai vế", test: (s, f) => /sqrt\([^)]*[a-z]/.test(f) || /căn bậc hai của[^.?]*(nó|x)/u.test(s) || (/diện tích bằng/.test(s) && /[a-z] ?\+ ?\d/.test(s)) },
];

export function skillCues(question: string): string[] {
  // Keep the degree sign: mathText drops it for calculation, but here it marks an angle.
  const s = mathText(question.replace(/°/g, " độ"));
  const flat = s.replace(/\s+/g, "").replace(/·|×/g, "*");
  return CUES.filter((c) => c.test(s, flat)).map((c) => c.words);
}
