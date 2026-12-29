/**
 * Why a learner got a step wrong, sorted by the thinking behind it rather than "tính sai".
 *
 * The eight causes follow the error-analysis research most used in maths teaching:
 * - Newman (1977) breaks a written task into reading, comprehension, transformation (choosing the method),
 *   process skills and encoding (writing the answer). Here: doc-de, sai-chien-luoc, tinh-nham, nham-dau, don-vi.
 *   Newman, M. A. (1977). An analysis of sixth-grade pupils' errors on written mathematical tasks.
 *   Victorian Institute for Educational Research Bulletin, 39, 31–43.
 * - Radatz (1979) adds deficient prerequisite knowledge and applying irrelevant rules. Here: thieu-nen.
 *   Radatz, H. (1979). Error analysis in mathematics education. JRME, 10(3), 163–172.
 * - Matz (1982) explains algebra errors such as (a+b)² = a²+b² as a correct rule stretched past where it holds
 *   (linear extrapolation). Here: tong-quat-sai.
 *   Matz, M. (1982). Towards a process model for high school algebra errors. In Sleeman & Brown (Eds.),
 *   Intelligent Tutoring Systems, 25–50. Academic Press.
 * - Brown & Burton (1978) show that sign and borrowing errors are systematic "bugs" in a procedure, not noise,
 *   and Norman (1981) separates such slips from mistakes in understanding. Here: nham-dau versus tinh-nham.
 *   Brown, J. S., & Burton, R. R. (1978). Diagnostic models for procedural bugs in basic mathematical skills.
 *   Cognitive Science, 2(2), 155–192. Norman, D. A. (1981). Categorization of action slips. Psychological Review, 88(1), 1–15.
 * - Skipped domain checks and lost roots (quen-dieu-kien) are the non-equivalent transformations that the
 *   Vietnamese curriculum asks students to guard with "điều kiện" and "thử lại".
 * Each answer names the cause, gives one fix aimed at that cause and one question the learner can answer to
 * check themselves, since contrasting a wrong step with the right one helps more than the right one alone
 * (Durkin & Rittle-Johnson, 2012, Learning and Instruction, 22(3), 206–214).
 *
 * The detectors are deliberately narrow: they fire only on evidence in the learner's own lines and stay silent
 * otherwise, so the tutor can ask instead of guessing.
 */
import { close, evaluate } from "./mathEval.ts";

export type CauseId =
  | "doc-de"
  | "thieu-nen"
  | "tong-quat-sai"
  | "nham-dau"
  | "tinh-nham"
  | "quen-dieu-kien"
  | "sai-chien-luoc"
  | "don-vi";

export type Cause = { id: CauseId; vi: string; en: string; plainVi: string; plainEn: string; fixVi: string; fixEn: string };

export const CAUSES: Record<CauseId, Cause> = {
  "doc-de": {
    id: "doc-de", vi: "Đọc nhầm đề", en: "Misread the question",
    plainVi: "Cách làm có thể đúng, nhưng câu trả lời là cho một câu hỏi khác câu đề hỏi.",
    plainEn: "The method may be fine, but it answers a different question from the one asked.",
    fixVi: "Gạch chân đúng đại lượng đề hỏi, rồi viết câu trả lời cuối bằng chính đại lượng đó.",
    fixEn: "Underline exactly what is asked, then write the final answer as that quantity.",
  },
  "thieu-nen": {
    id: "thieu-nen", vi: "Thiếu kiến thức nền", en: "Missing prerequisite",
    plainVi: "Bài cần một khái niệm hoặc công thức học trước đó mà bạn chưa nắm chắc.",
    plainEn: "The problem needs an earlier idea or formula that is not secure yet.",
    fixVi: "Ôn lại đúng khái niệm nền đó bằng một ví dụ nhỏ, rồi quay lại bài.",
    fixEn: "Review that one earlier idea with a small example, then come back.",
  },
  "tong-quat-sai": {
    id: "tong-quat-sai", vi: "Áp quy tắc ra ngoài chỗ nó đúng", en: "Rule stretched too far",
    plainVi: "Bạn dùng một quy tắc đúng ở chỗ khác cho trường hợp nó không còn đúng.",
    plainEn: "A rule that works elsewhere was applied where it no longer holds.",
    fixVi: "Thử quy tắc bằng số nhỏ: nếu hai vế ra khác nhau thì quy tắc không dùng được ở đây.",
    fixEn: "Test the rule with small numbers: if the sides differ, the rule does not apply here.",
  },
  "nham-dau": {
    id: "nham-dau", vi: "Nhầm dấu khi biến đổi", en: "Sign slip in a step",
    plainVi: "Cách làm đúng, nhưng một dấu cộng, trừ bị giữ nguyên khi đáng ra phải đổi.",
    plainEn: "The method is right, but a plus or minus was kept when it should have changed.",
    fixVi: "Viết rõ phép cộng hay trừ ở cả hai vế, và đặt số âm trong ngoặc.",
    fixEn: "Write the addition or subtraction on both sides, and put negative numbers in brackets.",
  },
  "tinh-nham": {
    id: "tinh-nham", vi: "Tính nhầm", en: "Arithmetic slip",
    plainVi: "Cách làm đúng, chỉ một phép tính cho ra số sai.",
    plainEn: "The method is right; one calculation gives the wrong number.",
    fixVi: "Ước lượng kết quả trước, rồi tính lại chậm đúng phép tính đó.",
    fixEn: "Estimate the result first, then redo that one calculation slowly.",
  },
  "quen-dieu-kien": {
    id: "quen-dieu-kien", vi: "Bỏ qua điều kiện", en: "Skipped a condition",
    plainVi: "Một bước biến đổi làm mất nghiệm hoặc thêm nghiệm lạ vì chưa xét điều kiện.",
    plainEn: "A step lost a solution or added a false one because a condition was not checked.",
    fixVi: "Đặt điều kiện trước khi biến đổi, và thay từng nghiệm vào đề gốc để thử lại.",
    fixEn: "State the conditions before transforming, and substitute each solution back into the original.",
  },
  "sai-chien-luoc": {
    id: "sai-chien-luoc", vi: "Chọn sai cách làm", en: "Wrong method for this problem",
    plainVi: "Phương pháp bạn chọn chỉ dùng cho một dạng khác, nên không hợp với bài này.",
    plainEn: "The method chosen belongs to a different kind of problem.",
    fixVi: "Nhận dạng bài trước: đề có dấu hiệu gì, dạng nào có dấu hiệu đó, rồi mới chọn công thức.",
    fixEn: "Identify the problem type first from its signs, then choose the formula.",
  },
  "don-vi": {
    id: "don-vi", vi: "Sai đơn vị hoặc cách ghi kết quả", en: "Units or answer format",
    plainVi: "Các số được tính với những đơn vị khác nhau, hoặc kết quả ghi sai dạng.",
    plainEn: "Quantities in different units were combined, or the result is written in the wrong form.",
    fixVi: "Đổi mọi đại lượng về cùng một đơn vị trước khi tính, và ghi đơn vị ở mỗi dòng.",
    fixEn: "Convert everything to one unit before calculating, and write the unit on every line.",
  },
};

export const CAUSE_IDS = Object.keys(CAUSES) as CauseId[];

export type Diagnosis = {
  cause: CauseId;
  rule: string;
  /** The learner's own line that shows the error. */
  line: string;
  /** What went wrong at that line, in plain words. */
  whyVi: string;
  whyEn: string;
  /** One question the learner can answer to test themselves. */
  checkVi: string;
  checkEn: string;
  /** Words to look up the lesson to review. */
  lesson: string;
  confidence: "high" | "medium";
};

export type Attempt = { q: string; work: string };

/** Unify how learners type maths: unicode signs, LaTeX, decimal commas, roots and logs. */
export function mathText(raw: string): string {
  let s = raw.normalize("NFC").toLowerCase();
  s = s.replace(/\$/g, "").replace(/\\left|\\right/g, "")
    .replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g, "($1)/($2)")
    .replace(/\\sqrt\{([^{}]+)\}/g, "sqrt($1)")
    .replace(/\\(cdot|times)/g, "*").replace(/\\(le|leq)/g, "<=").replace(/\\(ge|geq)/g, ">=")
    .replace(/\\(ln|log|sin|cos|tan)/g, "$1").replace(/\\pi/g, "π");
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (m) => "^" + [...m].map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)).join(""))
    .replace(/[−–]/g, "-").replace(/[×·⋅∙]/g, "*").replace(/÷/g, "/")
    .replace(/≥/g, ">=").replace(/≤/g, "<=").replace(/≠/g, "!=").replace(/°/g, "");
  s = s.replace(/(\d)\s*:\s*(\d)/g, "$1/$2").replace(/(\d),(\d)/g, "$1.$2");
  s = s.replace(/√\s*\(/g, "sqrt(").replace(/√\s*([0-9.]+|[a-z])/g, "sqrt($1)");
  s = s.replace(/\b(log\d?|ln|lg|sin|cos|tan)\s+([0-9.]+|[a-zπ])(?![0-9a-z(])/g, "$1($2)");
  s = s.replace(/\b(sin|cos|tan)([0-9.]+)/g, "$1($2)");
  s = s.replace(/\b(log\d)([0-9.]+)\b/g, "$1($2)");
  return s;
}

const compact = (s: string) => s.replace(/\s+/g, "");
const MATH_WORDS = new Set(["sqrt", "log", "ln", "lg", "sin", "cos", "tan"]);
/** Drop the words in front of the maths on a line, as in "Giải x + 7 = 12" or "Chia hai vế: x = 3". */
function leadingWords(l: string): string {
  let out = l.trim();
  for (;;) {
    const m = /^([a-zà-ỹđ]{2,}|[a-zà-ỹđ]*[à-ỹđ][a-zà-ỹđ]*)(?:\s+|:\s*)(?=\S)/u.exec(out);
    if (!m || MATH_WORDS.has(m[1]!) || /^log\d$/.test(m[1]!)) return out;
    out = out.slice(m[0].length);
  }
}
const lines = (s: string) => mathText(s).split(/\n|;|(?<=[.])\s+(?=[a-zđ])/).map((l) => compact(leadingWords(l))).filter(Boolean);

/** Values a line gives for one variable, as in "x = 2 hoặc x = -1". */
function roots(text: string, v = "x"): number[] {
  const out: number[] = [];
  const re = new RegExp(`(?:^|[^a-z'])${v}(?:_?\\d)?=(-?[0-9.]+(?:/[0-9.]+)?)(?![0-9.*^a-z(])`, "g");
  for (const m of compact(mathText(text).replace(/\n/g, ";").replace(/hoặc|hay|và|\bor\b|\band\b|,\s/g, ";")).matchAll(re)) {
    const n = evaluate(m[1]!);
    if (Number.isFinite(n) && !out.some((o) => close(o, n))) out.push(n);
  }
  return out;
}

/** Split a top-level sum into its terms. */
function terms(s: string): string[] {
  const out: string[] = [];
  let depth = 0, cur = "";
  for (let i = 0; i < s.length; i++) {
    const c = s[i]!;
    if (c === "(") depth++;
    if (c === ")") depth--;
    if ((c === "+" || c === "-") && depth === 0 && i > 0 && !"^*/(".includes(s[i - 1]!)) { out.push(cur); cur = c === "-" ? "-" : ""; continue; }
    cur += c;
  }
  if (cur) out.push(cur);
  return out.filter(Boolean);
}

const numeric = (s: string) => /^[0-9.+\-*/^()]+$/.test(s) && /\d/.test(s);
const stripUnit = (s: string) => s.replace(/(mm|cm|dm|km|m|kg|g|ml|l|lít|giây|phút|giờ|h|đ|đồng|%)(\^[23])?$/u, "");
const fmt = (n: number) => (Number.isInteger(n) ? String(n) : String(Number(n.toFixed(4)))).replace(".", ",");

type Hit = Omit<Diagnosis, "confidence"> & { confidence?: Diagnosis["confidence"] };
type Detector = (a: { q: string; work: string; ls: string[]; text: string; qText: string; qEq?: string }) => Hit | undefined;

/** The equation or inequality stated in the question, if there is one. */
function questionEquation(q: string): string | undefined {
  const s = compact(mathText(q).replace(/^[\s\S]*?(giải|tìm\s*x\s*biết|solve)\s*(bất)?\s*(phương trình|pt)?\s*:?/u, "")).replace(/[.?!]+$/, "");
  return /[=<>]/.test(s) && /[a-z]/.test(s) && !/[à-ỹ]/u.test(s) ? s : undefined;
}

const overgeneralised: Detector = ({ ls, qEq }) => {
  for (const l of ls) {
    let m = /\(([^()]+?)([+-])([^()]+?)\)\^([23])=([^=]+)/.exec(l);
    if (m) {
      const rhs = m[5]!.replace(/[a-z]*$/, (w) => (w === "x" || w.length === 1 ? w : ""));
      if (terms(rhs).length === 2 && !close(evaluate(`(${m[1]}${m[2]}${m[3]})^${m[4]}`, 1.7, "a"), evaluate(rhs, 1.7, "a"))) {
        return { cause: "tong-quat-sai", rule: "binh-phuong-tong", line: l, lesson: "hằng đẳng thức bình phương của một tổng",
          whyVi: `Lũy thừa không phân phối qua dấu ${m[2]}: (A ${m[2]} B)^${m[4]} không bằng A^${m[4]} ${m[2]} B^${m[4]}, còn thiếu các tích chéo.`,
          whyEn: `A power does not distribute over ${m[2]}: (A ${m[2]} B)^${m[4]} is not A^${m[4]} ${m[2]} B^${m[4]}; the cross terms are missing.`,
          checkVi: "Thử A = 1, B = 1: (1 + 1)² bằng mấy, còn 1² + 1² bằng mấy? Vậy (A + B)² còn thiếu số hạng nào?",
          checkEn: "Try A = 1, B = 1: what is (1 + 1)², and what is 1² + 1²? So which term is missing from (A + B)²?" };
      }
    }
    m = /sqrt\(([^()]+)\+([^()]+)\)=sqrt\(\1\)\+sqrt\(\2\)/.exec(l);
    if (m) return { cause: "tong-quat-sai", rule: "can-cua-tong", line: l, lesson: "căn bậc hai tính chất",
      whyVi: "Căn của một tổng không bằng tổng các căn: √(A + B) khác √A + √B. Chỉ có √(A·B) = √A·√B khi A, B không âm.",
      whyEn: "The root of a sum is not the sum of roots: √(A + B) ≠ √A + √B. Only √(A·B) = √A·√B for non-negative A, B.",
      checkVi: "Tính √(9 + 16) bằng cách cộng trong căn trước. Kết quả có bằng 3 + 4 không?",
      checkEn: "Work out √(9 + 16) by adding inside first. Is it equal to 3 + 4?" };
    m = /(log\d?|ln|lg)\(([^()]+)\+([^()]+)\)=\1\(\2\)\+\1\(\3\)/.exec(l);
    if (m) return { cause: "tong-quat-sai", rule: "log-cua-tong", line: l, lesson: "logarit của một tích",
      whyVi: "Logarit biến tích thành tổng: log(A·B) = log A + log B. Logarit của một tổng thì không tách được như vậy.",
      whyEn: "A logarithm turns a product into a sum: log(A·B) = log A + log B. The log of a sum does not split that way.",
      checkVi: "Với log₂: log₂(4 + 4) = log₂ 8 bằng mấy, còn log₂ 4 + log₂ 4 bằng mấy?",
      checkEn: "In base 2: what is log₂(4 + 4) = log₂ 8, and what is log₂ 4 + log₂ 4?" };
    m = /(sin|cos|tan)\(([^()]+)\+([^()]+)\)=\1\(\2\)\+\1\(\3\)/.exec(l);
    if (m) return { cause: "tong-quat-sai", rule: "luong-giac-cua-tong", line: l, lesson: "công thức cộng lượng giác",
      whyVi: `${m[1]} không phải phép nhân với một số, nên ${m[1]}(a + b) khác ${m[1]} a + ${m[1]} b. Phải dùng công thức cộng.`,
      whyEn: `${m[1]} is not multiplication by a number, so ${m[1]}(a + b) ≠ ${m[1]} a + ${m[1]} b. Use the addition formula.`,
      checkVi: "sin 90° bằng mấy? Còn sin 30° + sin 60° bằng mấy?",
      checkEn: "What is sin 90°? And what is sin 30° + sin 60°?" };
    m = /^1\/\(([^()]+)\+([^()]+)\)=1\/\(?\1\)?\+1\/\(?\2\)?/.exec(l);
    if (m) return { cause: "tong-quat-sai", rule: "nghich-dao-tong", line: l, lesson: "Cộng, trừ và nhân phân số",
      whyVi: "Nghịch đảo của một tổng không bằng tổng các nghịch đảo: 1/(A + B) khác 1/A + 1/B.",
      whyEn: "The reciprocal of a sum is not the sum of reciprocals: 1/(A + B) ≠ 1/A + 1/B.",
      checkVi: "1/(1 + 1) bằng mấy? Còn 1/1 + 1/1 bằng mấy?", checkEn: "What is 1/(1 + 1)? And 1/1 + 1/1?" };
    m = /\(([a-z])([+-])([^()]+)\)\/\(\1([+-])([^()]+)\)=\(?([^()=]+)\)?\/\(?([^()=]+)\)?$/.exec(l);
    if (m && compact(m[6]!) === compact(m[2] === "-" ? `-${m[3]}` : m[3]!) ) return { cause: "tong-quat-sai", rule: "rut-gon-so-hang", line: l, lesson: "rút gọn phân thức",
      whyVi: "Chỉ rút gọn được thừa số chung của cả tử và mẫu. Ở đây x là một số hạng trong tổng, không phải thừa số, nên không gạch được.",
      whyEn: "Only a common factor of the whole numerator and denominator cancels. Here x is a term of a sum, not a factor.",
      checkVi: "Thay x = 1: hai vế có bằng nhau không?", checkEn: "Put x = 1: are the two sides equal?" };
    m = /([a-z0-9]+)\^(\d+)\*\1\^(\d+)=\1\^\(?(\d+)\)?/.exec(l);
    if (m && Number(m[4]) === Number(m[2]) * Number(m[3]) && Number(m[4]) !== Number(m[2]) + Number(m[3])) return { cause: "tong-quat-sai", rule: "nhan-luy-thua", line: l, lesson: "lũy thừa nhân hai lũy thừa cùng cơ số",
      whyVi: "Nhân hai lũy thừa cùng cơ số thì cộng số mũ: aᵐ·aⁿ = aᵐ⁺ⁿ. Nhân số mũ là quy tắc của (aᵐ)ⁿ.",
      whyEn: "Multiplying powers of the same base adds the exponents: aᵐ·aⁿ = aᵐ⁺ⁿ. Multiplying exponents is the rule for (aᵐ)ⁿ.",
      checkVi: "Viết 2²·2³ thành tích các số 2. Có bao nhiêu số 2?", checkEn: "Write 2²·2³ as a product of 2s. How many 2s are there?" };
    m = /\(([a-z0-9]+)\^(\d+)\)\^(\d+)=\1\^\(?(\d+)\)?/.exec(l);
    if (m && Number(m[4]) === Number(m[2]) + Number(m[3]) && Number(m[4]) !== Number(m[2]) * Number(m[3])) return { cause: "tong-quat-sai", rule: "luy-thua-cua-luy-thua", line: l, lesson: "lũy thừa của lũy thừa",
      whyVi: "Lũy thừa của một lũy thừa thì nhân số mũ: (aᵐ)ⁿ = aᵐⁿ. Cộng số mũ là quy tắc của aᵐ·aⁿ.",
      whyEn: "A power of a power multiplies the exponents: (aᵐ)ⁿ = aᵐⁿ. Adding is the rule for aᵐ·aⁿ.",
      checkVi: "(a²)³ là a² nhân với chính nó mấy lần? Vậy có bao nhiêu thừa số a?", checkEn: "(a²)³ is a² times itself how many times? How many factors of a?" };
  }
  const seq = qEq && ls[0] !== qEq ? [qEq, ...ls] : ls;
  for (let i = 0; i + 1 < seq.length; i++) {
    const a = /^-(\d*\.?\d*)([a-z])(<=|>=|<|>)(.+)$/.exec(seq[i]!);
    const b = a ? new RegExp(`^${a[2]}(<=|>=|<|>)`).exec(seq[i + 1]!) : null;
    if (a && b && a[3] === b[1]) return { cause: "tong-quat-sai", rule: "doi-chieu-bat-dang-thuc", line: seq[i + 1]!, lesson: "bất phương trình bậc nhất nhân chia số âm",
      whyVi: "Chia hai vế cho một số âm thì phải đổi chiều bất đẳng thức. Quy tắc giữ nguyên chiều chỉ đúng với phương trình hoặc số dương.",
      whyEn: "Dividing both sides by a negative number flips the inequality. Keeping the sign is the rule for equations or positive numbers.",
      checkVi: "Thử một số trong đáp án của bạn vào bất phương trình ban đầu. Nó có thỏa mãn không?",
      checkEn: "Put a number from your answer into the original inequality. Does it satisfy it?" };
  }
  return undefined;
};

const signSlip: Detector = ({ ls: work, qText, qEq }) => {
  const ls = qEq && work[0] !== qEq ? [qEq, ...work] : work;
  for (let i = 0; i + 1 < ls.length; i++) {
    const a = /^(\d*)([a-z])([+-])(\d+(?:\.\d+)?)=(-?\d+(?:\.\d+)?)$/.exec(ls[i]!);
    if (!a) continue;
    const next = new RegExp(`^${a[1]}${a[2]}=(.+)$`).exec(ls[i + 1]!);
    if (!next) continue;
    const v = evaluate(next[1]!.split("=")[0]!);
    const k = Number(a[4]), c = Number(a[5]), s = a[3] === "+" ? 1 : -1;
    if (close(v, c + s * k) && !close(v, c - s * k)) return { cause: "nham-dau", rule: "chuyen-ve", line: ls[i + 1]!, lesson: "chuyển vế đổi dấu phương trình bậc nhất",
      whyVi: `Chuyển ${a[3]}${a[4]} sang vế kia là cộng số đối của nó vào cả hai vế, nên dấu phải đổi thành ${s > 0 ? "-" : "+"}${a[4]}.`,
      whyEn: `Moving ${a[3]}${a[4]} across means adding its opposite to both sides, so it becomes ${s > 0 ? "-" : "+"}${a[4]}.`,
      checkVi: "Thay đáp số của bạn vào phương trình ban đầu. Hai vế có bằng nhau không?",
      checkEn: "Put your answer back into the original equation. Are the sides equal?" };
  }
  for (const l of ls) {
    let m = /-\(([a-z0-9]+)([+-])([a-z0-9]+)\)=.*?-\1\2\3(?![a-z0-9^.])/.exec(l);
    if (m) return { cause: "nham-dau", rule: "bo-ngoac-dau-tru", line: l, lesson: "Phép tính với số hữu tỉ",
      whyVi: `Bỏ ngoặc có dấu trừ đằng trước thì đổi dấu mọi số hạng trong ngoặc: -(A ${m[2]} B) = -A ${m[2] === "+" ? "-" : "+"} B.`,
      whyEn: `Removing brackets after a minus changes every sign inside: -(A ${m[2]} B) = -A ${m[2] === "+" ? "-" : "+"} B.`,
      checkVi: "Thay một số cho biến, ví dụ 1, vào biểu thức trước và sau khi bỏ ngoặc. Hai kết quả có bằng nhau không?",
      checkEn: "Put a number such as 1 into the expression before and after removing brackets. Do they match?" };
    m = /-\(-(\d+(?:\.\d+)?)\)\^2=(\d+(?:\.\d+)?)/.exec(l);
    if (m) return { cause: "nham-dau", rule: "tru-binh-phuong", line: l, lesson: "thứ tự thực hiện phép tính lũy thừa",
      whyVi: "Trong -x², phép bình phương làm trước, dấu trừ làm sau. Với x = -3: (-3)² = 9, rồi thêm dấu trừ được -9.",
      whyEn: "In -x² the square comes first, then the minus. With x = -3: (-3)² = 9, then the minus gives -9.",
      checkVi: "-x² có bao giờ là số dương không?", checkEn: "Can -x² ever be positive?" };
    m = /\(-(\d+(?:\.\d+)?)\)\^(\d+)=-(\d+(?:\.\d+)?)/.exec(l);
    if (m && Number(m[2]) % 2 === 0) return { cause: "nham-dau", rule: "so-am-mu-chan", line: l, lesson: "lũy thừa của số âm",
      whyVi: "Số âm nâng lên lũy thừa chẵn cho số dương, vì mỗi cặp dấu trừ nhân lại thành dấu cộng.",
      whyEn: "A negative number to an even power is positive: each pair of minus signs multiplies to plus.",
      checkVi: "(-2)·(-2) bằng mấy? Vậy (-2)⁴ có dấu gì?", checkEn: "What is (-2)·(-2)? So what sign does (-2)⁴ have?" };
  }
  if (/đạo hàm|derivative/.test(qText)) {
    const q = compact(qText);
    for (const t of q.matchAll(/-(\d*)x\^(\d+)/g)) {
      const k = Number(t[1] || 1) * Number(t[2]);
      const w = ls.find((l) => /^y'=|^f'\(x\)=/.test(l));
      if (w && new RegExp(`(?:^|[=+])${k}x`).test(w) && !new RegExp(`-${k}x`).test(w)) return { cause: "nham-dau", rule: "dao-ham-dau", line: w, lesson: "đạo hàm của hàm đa thức",
        whyVi: `Hệ số -${t[1] || 1} đi theo cả số hạng khi lấy đạo hàm, nên đạo hàm của -${t[1] || ""}x^${t[2]} mang dấu trừ.`,
        whyEn: `The coefficient -${t[1] || 1} stays with the term, so the derivative of -${t[1] || ""}x^${t[2]} keeps the minus.`,
        checkVi: "Đồ thị của số hạng đó đi lên hay đi xuống khi x lớn? Đạo hàm của bạn có cùng dấu đó không?",
        checkEn: "Does that term go up or down for large x? Does your derivative have that sign?" };
    }
  }
  return undefined;
};

const lostRoot: Detector = ({ ls, text, work }) => {
  const found = roots(work);
  const dividedByX = /chia (hai|2|cả hai) vế cho ([a-z])\b/.exec(text);
  for (let i = 0; i < ls.length; i++) {
    const l = ls[i]!;
    const prod = /^(\d*)([a-z])\^2=(\d*)\2$/.exec(l) || /^(\d*)([a-z])\(([^()]+)\)=(\d*)\2$/.exec(l);
    const later = ls.slice(i + 1).join(" ");
    if ((prod || dividedByX) && found.length > 0 && !found.some((r) => close(r, 0)) && !/=0|\(.*\)\(.*\)/.test(later)) {
      return { cause: "quen-dieu-kien", rule: "chia-cho-bien", line: dividedByX ? (ls.find((x) => x.includes("chia")) ?? l) : (ls[i + 1] ?? l), lesson: "phương trình tích đặt nhân tử chung",
        whyVi: "Chia hai vế cho x chỉ đúng khi x khác 0, nên bạn đã bỏ mất trường hợp x = 0. Hãy chuyển hết về một vế rồi đặt x làm nhân tử chung.",
        whyEn: "Dividing by x only works when x ≠ 0, so the case x = 0 was lost. Move everything to one side and factor out x.",
        checkVi: "Thay x = 0 vào phương trình ban đầu. Hai vế có bằng nhau không?",
        checkEn: "Put x = 0 into the original equation. Are the sides equal?" };
    }
    const sq = /^(\d+(?:\.\d+)?)=([a-z])\^2$|^([a-z])\^2=(\d+(?:\.\d+)?)$/.exec(l);
    if (sq && found.length === 1 && found[0]! > 0 && Number(sq[1] ?? sq[4]) > 0) {
      return { cause: "quen-dieu-kien", rule: "thieu-nghiem-am", line: ls[i + 1] ?? l, lesson: "Số thực và căn bậc hai số học",
        whyVi: "x² = a với a > 0 có hai nghiệm, x = √a và x = -√a, vì số âm bình phương lên cũng dương.",
        whyEn: "x² = a with a > 0 has two solutions, √a and -√a, because a negative number squared is positive too.",
        checkVi: `Thử x = -${fmt(found[0]!)} vào phương trình ban đầu. Nó có đúng không?`,
        checkEn: `Try x = -${fmt(found[0]!)} in the original equation. Does it work?` };
    }
  }
  return undefined;
};

const arithmetic: Detector = ({ ls }) => {
  for (const l of ls) {
    const pm = /\(([0-9.]+)±([0-9.]+)\)\/([0-9.]+)/.exec(l);
    if (pm) {
      const a = Number(pm[1]), b = Number(pm[2]), c = Number(pm[3]);
      const want = [(a + b) / c, (a - b) / c];
      const idx = ls.indexOf(l);
      const got = roots(ls.slice(idx).join("\n"));
      if (got.length > 0 && want.some((w) => !got.some((g) => close(g, w))) && !got.every((g) => want.some((w) => close(w, g))) || (got.length === 1 && !close(want[0]!, want[1]!))) {
        return { cause: "tinh-nham", rule: "cong-thuc-nghiem", line: ls.slice(idx).find((x) => /x=/.test(x) && x !== l) ?? l, lesson: "công thức nghiệm phương trình bậc hai",
          whyVi: `Dấu ± cho hai giá trị khác nhau: (${fmt(a)} + ${fmt(b)})/${fmt(c)} = ${fmt(want[0]!)} và (${fmt(a)} - ${fmt(b)})/${fmt(c)} = ${fmt(want[1]!)}.`,
          whyEn: `± gives two different values: (${fmt(a)} + ${fmt(b)})/${fmt(c)} = ${fmt(want[0]!)} and (${fmt(a)} - ${fmt(b)})/${fmt(c)} = ${fmt(want[1]!)}.`,
          checkVi: "Tổng hai nghiệm phải bằng -b/a. Hai nghiệm của bạn có tổng bằng mấy?",
          checkEn: "The two roots must add up to -b/a. What do yours add up to?" };
      }
    }
    const parts = l.split(/=/).map(stripUnit);
    for (let i = 0; i + 1 < parts.length; i++) {
      const a = parts[i]!, b = parts[i + 1]!;
      if (!numeric(a) || !numeric(b)) continue;
      const va = evaluate(a), vb = evaluate(b);
      if (Number.isFinite(va) && Number.isFinite(vb) && !close(va, vb)) {
        return { cause: "tinh-nham", rule: "phep-tinh", line: l, lesson: "thứ tự thực hiện phép tính",
          whyVi: `${a.replace(/\*/g, "·").replace(/\./g, ",")} bằng ${fmt(va)}, không phải ${fmt(vb)}. Cách làm vẫn đúng, chỉ phép tính này sai.`,
          whyEn: `${a.replace(/\*/g, "·")} is ${fmt(va)}, not ${fmt(vb)}. The method is fine; only this calculation is off.`,
          checkVi: "Ước lượng trước: kết quả phải cỡ bao nhiêu? Số của bạn có gần cỡ đó không?",
          checkEn: "Estimate first: roughly what size should the result be? Is yours close?" };
      }
    }
  }
  return undefined;
};

/** Substitute each claimed root into the original equation; a root that fails or leaves the domain is extraneous. */
const extraneous: Detector = ({ q, work, text, ls }) => {
  const eq = /(?:giải|solve)?\s*(?:phương trình|pt)?\s*:?\s*([^=\n]*[a-z][^=\n]*)=([^=\n]+)$/m.exec(mathText(q).replace(/^.*?(giải|solve)/, ""));
  if (!eq) return undefined;
  const lhs = compact(eq[1]!), rhs = compact(eq[2]!).replace(/[.?]$/, "");
  if (!/sqrt|log|ln|\/\(?[^)]*x/.test(lhs + rhs)) return undefined;
  if (/điều kiện|đk|dk|thử lại|loại|nhận|x(>=|>|!=)/.test(text)) return undefined;
  const found = roots(work);
  const bad = found.find((r) => { const a = evaluate(lhs, r), b = evaluate(rhs, r); return !Number.isFinite(a) || !Number.isFinite(b) || !close(a, b); });
  if (bad === undefined) return undefined;
  const domain = /sqrt/.test(lhs + rhs) ? "căn" : /log|ln/.test(lhs + rhs) ? "log" : "mẫu";
  return { cause: "quen-dieu-kien", rule: domain === "căn" ? "nghiem-la-can" : domain === "log" ? "dieu-kien-log" : "mau-khac-0",
    line: ls[ls.length - 1] ?? "", lesson: domain === "căn" ? "Phương trình quy về phương trình bậc hai" : domain === "log" ? "điều kiện xác định logarit" : "điều kiện mẫu khác 0 phương trình chứa ẩn ở mẫu",
    whyVi: domain === "căn"
      ? `Bình phương hai vế có thể thêm nghiệm lạ. x = ${fmt(bad)} không thỏa đề gốc, vì căn bậc hai không bao giờ âm.`
      : domain === "log" ? `Logarit chỉ có nghĩa khi biểu thức bên trong dương. Với x = ${fmt(bad)}, một biểu thức trong log không dương.`
      : `Mẫu số phải khác 0. Với x = ${fmt(bad)}, mẫu bằng 0 nên đề gốc không xác định.`,
    whyEn: domain === "căn"
      ? `Squaring both sides can add a false solution. x = ${fmt(bad)} fails the original, since a square root is never negative.`
      : domain === "log" ? `A logarithm needs a positive argument. With x = ${fmt(bad)}, one argument is not positive.`
      : `A denominator must not be 0. With x = ${fmt(bad)} it is 0, so the original is undefined.`,
    checkVi: `Thay x = ${fmt(bad)} vào đề gốc. Vế trái tính ra được không, và có bằng vế phải không?`,
    checkEn: `Put x = ${fmt(bad)} into the original. Is the left side defined, and does it equal the right?` };
};

const UNITS: Record<string, [string, number]> = {
  mm: ["len", 0.001], cm: ["len", 0.01], dm: ["len", 0.1], m: ["len", 1], km: ["len", 1000],
  g: ["mass", 1], kg: ["mass", 1000], tấn: ["mass", 1e6],
  giây: ["time", 1], phút: ["time", 60], giờ: ["time", 3600], h: ["time", 3600],
  ml: ["vol", 0.001], lít: ["vol", 1],
};
const UNIT_RE = /(\d+(?:\.\d+)?|một|hai|ba)?\s*(mm|cm|dm|km|kg|tấn|giây|phút|giờ|ml|lít|m|g|h)(?![a-zà-ỹ0-9])/gu;
const WORDNUM: Record<string, number> = { một: 1, hai: 2, ba: 3 };

const units: Detector = ({ q, work, ls }) => {
  const qs = mathText(q);
  const pct = /phần trăm|%/.test(qs) && /(\d+(?:\.\d+)?)%/.exec(compact(mathText(work)));
  if (pct && Number(pct[1]) < 1) return { cause: "don-vi", rule: "phan-tram", line: ls.find((l) => l.includes("%")) ?? "", lesson: "tỉ số phần trăm",
    whyVi: `Đổi ra phần trăm là nhân với 100: ${fmt(Number(pct[1]))} = ${fmt(Number(pct[1]) * 100)}%.`,
    whyEn: `Writing as a percentage multiplies by 100: ${fmt(Number(pct[1]))} = ${fmt(Number(pct[1]) * 100)}%.`,
    checkVi: "0,5 là một nửa. Một nửa là bao nhiêu phần trăm?", checkEn: "0.5 is one half. What percentage is one half?" };
  const given: { n?: number; unit: string; fam: string; f: number }[] = [];
  for (const m of qs.matchAll(UNIT_RE)) {
    const u = UNITS[m[2]!];
    if (!u) continue;
    given.push({ n: m[1] ? (WORDNUM[m[1]] ?? Number(m[1])) : undefined, unit: m[2]!, fam: u[0], f: u[1] });
  }
  const byFam = new Map<string, typeof given>();
  for (const g of given) byFam.set(g.fam, [...(byFam.get(g.fam) ?? []), g]);
  const nums = [...compact(mathText(work)).matchAll(/\d+(?:\.\d+)?/g)].map((m) => Number(m[0]));
  for (const [, gs] of byFam) {
    const kinds = new Set(gs.map((g) => g.f));
    if (kinds.size < 2) continue;
    const stated = /(\d+(?:\.\d+)?)\s*(mm|cm|dm|km|kg|tấn|giây|phút|giờ|ml|lít|m|g|h)\s*=\s*(\d+(?:\.\d+)?)\s*(mm|cm|dm|km|kg|tấn|giây|phút|giờ|ml|lít|m|g|h)(?![a-z])/u.exec(mathText(work));
    if (/đổi/.test(mathText(work)) || (stated && stated[2] !== stated[4])) continue;
    const factors = [...kinds].flatMap((a) => [...kinds].filter((b) => b !== a).map((b) => a / b));
    const converted = gs.some((g) => g.n !== undefined && factors.some((f) => nums.some((n) => close(n, g.n! * f))));
    if (converted) continue;
    const [a, b] = [gs[0]!, gs.find((g) => g.f !== gs[0]!.f)!];
    return { cause: "don-vi", rule: "khac-don-vi", line: ls[0] ?? "", lesson: "đổi đơn vị đo",
      whyVi: `Đề cho cả ${a.unit} và ${b.unit}. Các số được tính cùng nhau khi chưa đổi về một đơn vị.`,
      whyEn: `The question uses both ${a.unit} and ${b.unit}. The numbers were combined before converting to one unit.`,
      checkVi: `1 ${a.f > b.f ? a.unit : b.unit} bằng bao nhiêu ${a.f > b.f ? b.unit : a.unit}? Đổi xong, tính lại thì kết quả có hợp lý hơn không?`,
      checkEn: `How many ${a.f > b.f ? b.unit : a.unit} are in 1 ${a.f > b.f ? a.unit : b.unit}? After converting, does the result look more sensible?`,
      confidence: "medium" };
  }
  return undefined;
};

const misread: Detector = ({ q, work, ls }) => {
  const qs = mathText(q), ws = mathText(work);
  const asked = /(tổng|tích)\s*(các|hai)?\s*nghiệm|bao nhiêu nghiệm|mấy nghiệm|số nghiệm/.exec(qs);
  if (asked && roots(work).length > 0 && !/tổng|tích|vi-?ét|nghiệm\s*(là|bằng)\s*\d|có\s*\d+\s*nghiệm|\d+\s*nghiệm/.test(ws)) {
    const what = asked[1] === "tổng" ? "tổng các nghiệm" : asked[1] === "tích" ? "tích các nghiệm" : "số nghiệm";
    return { cause: "doc-de", rule: "hoi-dai-luong-khac", line: ls[ls.length - 1] ?? "", lesson: what === "số nghiệm" ? "Số nghiệm theo biệt thức" : "Định lí Vi-ét",
      whyVi: `Bạn đã tìm đúng việc cần làm trước, nhưng đề hỏi ${what}, không hỏi từng nghiệm là bao nhiêu.`,
      whyEn: `You found the roots, but the question asks for the ${what === "số nghiệm" ? "number of roots" : what === "tổng các nghiệm" ? "sum of the roots" : "product of the roots"}, not the roots themselves.`,
      checkVi: `Đọc lại câu hỏi: dòng trả lời cuối của bạn có phải là ${what} không?`,
      checkEn: "Read the question again: is your last line the quantity it asks for?" };
  }
  const rd = /(đường kính|bán kính)\s*(?:là|bằng)?\s*(\d+(?:\.\d+)?)[^.]*\.\s*(?:hãy\s*)?(?:tính|tìm)\s*(đường kính|bán kính)/.exec(qs);
  if (rd && rd[1] !== rd[3]) {
    const first = /-?\d+(?:\.\d+)?/.exec(compact(ws));
    if (first && close(Number(first[0]), Number(rd[2]))) return { cause: "doc-de", rule: "ban-kinh-duong-kinh", line: ls[0] ?? "", lesson: "đường tròn bán kính đường kính",
      whyVi: `Đề cho ${rd[1]} và hỏi ${rd[3]}. Đường kính gấp đôi bán kính, nên hai số này không bằng nhau.`,
      whyEn: `The question gives the ${rd[1] === "bán kính" ? "radius" : "diameter"} and asks for the ${rd[3] === "bán kính" ? "radius" : "diameter"}. A diameter is twice the radius.`,
      checkVi: "Vẽ đường tròn và một đường kính. Đường kính gồm mấy bán kính?",
      checkEn: "Draw a circle and a diameter. How many radii make one diameter?" };
  }
  const area = /(?:tính|tìm)\s*(chu vi|diện tích|thể tích)/.exec(qs)?.[1];
  if (area) {
    const used = /chu vi/.test(ws) ? "chu vi" : /diện tích|\^2/.test(ws) ? "diện tích" : undefined;
    if (used && used !== area && !ws.includes(area)) return { cause: "doc-de", rule: "chu-vi-dien-tich", line: ls[0] ?? "", lesson: area === "chu vi" ? "chu vi hình chữ nhật" : "diện tích hình chữ nhật hình vuông",
      whyVi: `Đề hỏi ${area}, nhưng bạn tính ${used}. Chu vi là độ dài đường bao quanh, diện tích là phần mặt bên trong.`,
      whyEn: `The question asks for the ${area === "chu vi" ? "perimeter" : "area"}, but you worked out the ${used === "chu vi" ? "perimeter" : "area"}.`,
      checkVi: "Đơn vị của chu vi là cm hay cm²? Còn của diện tích?", checkEn: "Is a perimeter measured in cm or cm²? And an area?" };
  }
  if (/giá trị (nhỏ nhất|lớn nhất)/.test(qs) && /tại\s*x/.test(ws) && !/(giá trị (nhỏ nhất|lớn nhất)|min|max|y)\s*(là|bằng|=)\s*-?\d/.test(ws.replace(/\s+/g, " "))) {
    return { cause: "doc-de", rule: "gia-tri-va-diem", line: ls[ls.length - 1] ?? "", lesson: "giá trị nhỏ nhất của hàm số bậc hai đỉnh parabol",
      whyVi: "Bạn đã tìm ra x làm hàm đạt cực trị, nhưng đề hỏi giá trị của y tại đó.",
      whyEn: "You found the x where the extreme happens, but the question asks for the value of y there.",
      checkVi: "Thay x đó vào hàm số. y bằng bao nhiêu?", checkEn: "Put that x into the function. What is y?" };
  }
  return undefined;
};

const strategy: Detector = ({ q, work, ls, text }) => {
  const qs = compact(mathText(q));
  const deg = Math.max(0, ...[...qs.matchAll(/x\^(\d+)/g)].map((m) => Number(m[1])));
  if (/δ|delta|Δ/iu.test(work) && deg > 2 && !/đặt|t=|t\^2/.test(text)) return { cause: "sai-chien-luoc", rule: "delta-khong-bac-hai", line: ls.find((l) => /δ|delta|Δ/iu.test(l)) ?? "", lesson: deg === 4 ? "Phương trình quy về phương trình bậc hai" : "Lập phương và hiệu, tổng hai lập phương",
    whyVi: `Δ chỉ dùng cho phương trình bậc hai, còn đây là phương trình bậc ${deg}.${deg === 4 ? " Hãy đặt t = x² để đưa về bậc hai theo t." : " Hãy phân tích thành nhân tử."}`,
    whyEn: `Δ is only for quadratics; this equation has degree ${deg}.${deg === 4 ? " Put t = x² to get a quadratic in t." : " Factorise instead."}`,
    checkVi: "Bậc của phương trình là số mũ lớn nhất của x. Ở đề này số mũ đó là mấy?",
    checkEn: "The degree is the largest power of x. What is it here?" };
  if (/py?ta?go|pitago|pythagor/u.test(text) && !/vuông|90/.test(mathText(q))) return { cause: "sai-chien-luoc", rule: "pytago-tam-giac-thuong", line: ls.find((l) => /py?ta?go|pitago|pythagor/u.test(l)) ?? "", lesson: "Định lý cosin",
    whyVi: "Định lý Pytago chỉ đúng cho tam giác vuông. Tam giác này biết hai cạnh và góc xen giữa khác 90°, nên dùng định lý cosin.",
    whyEn: "Pythagoras only holds in a right triangle. With two sides and a non-right included angle, use the law of cosines.",
    checkVi: "Góc xen giữa hai cạnh đã biết có bằng 90° không? Nếu không, công thức nào có góc đó?",
    checkEn: "Is the angle between the two known sides 90°? If not, which formula uses that angle?" };
  if (/∫|tích phân|nguyên hàm/u.test(q) && /x\*?(e\^x|sin|cos|ln)/.test(qs) && /x\^2\/2/.test(compact(mathText(work))) && !/từng phần|u=|dv/.test(text)) return { cause: "sai-chien-luoc", rule: "tich-phan-tich", line: ls[0] ?? "", lesson: "Tích phân từng phần",
    whyVi: "Nguyên hàm của một tích không bằng tích các nguyên hàm. Tích x với e^x, sin x hay cos x cần tích phân từng phần.",
    whyEn: "The antiderivative of a product is not the product of antiderivatives. x times e^x, sin x or cos x needs integration by parts.",
    checkVi: "Lấy đạo hàm kết quả của bạn. Có ra lại biểu thức dưới dấu tích phân không?",
    checkEn: "Differentiate your answer. Do you get the integrand back?" };
  return undefined;
};

const prerequisite: Detector = ({ work, q }) => {
  const m = /(không|chưa|ko|k)\s+(biết|hiểu|nhớ|học|rõ)(?=\s|$|[.,!?])[^.?!\n]*|quên\s+(cách|công thức)[^.?!\n]*/u.exec(work.normalize("NFC").toLowerCase());
  if (!m) return undefined;
  return { cause: "thieu-nen", rule: "chua-nam-khai-niem", line: m[0], lesson: m[0].replace(/^(không|chưa|ko|k)\s+(biết|hiểu|nhớ|học|rõ)|^quên\s+/u, "").trim() || q,
    whyVi: "Bạn dừng ở một khái niệm học trước đó, không phải vì bài này khó hơn sức bạn.",
    whyEn: "You stopped at an earlier idea, not because this problem is beyond you.",
    checkVi: "Đọc định nghĩa đó, rồi tự cho một ví dụ nhỏ nhất bạn nghĩ ra. Ví dụ đó có đúng định nghĩa không?",
    checkEn: "Read that definition, then make up the smallest example you can. Does it fit?" };
};

const DETECTORS: Detector[] = [prerequisite, overgeneralised, signSlip, lostRoot, arithmetic, extraneous, units, misread, strategy];

/** Find the first wrong step and the thinking cause behind it, or nothing when the evidence is not clear. */
const ASK_TAIL = /[\s,.;:]*(?:thì|vậy|nhưng)?\s*(?:em|mình|tôi|con)?\s*(?:làm\s*)?(?:bị\s*)?(?:sai ở đâu|sai chỗ nào|sai gì|có đúng không|đúng không|đúng chưa|sai không|ạ|vậy|where did i go wrong|is (?:this|that|it) right|what did i do wrong)[\s?!.]*$/iu;

export function diagnose(a: Attempt): Diagnosis | null {
  let work = a.work.trim();
  for (let i = 0; i < 3 && ASK_TAIL.test(work); i++) work = work.replace(ASK_TAIL, "").trim();
  if (!work) return null;
  const ctx = { q: a.q, work, ls: lines(work), text: mathText(`${work}`), qText: mathText(a.q), qEq: a.q !== a.work ? questionEquation(a.q) : undefined };
  for (const d of DETECTORS) {
    const hit = d(ctx);
    if (hit) return { confidence: "high", ...hit };
  }
  return null;
}

/** The learner asks where their own working went wrong. */
export function asksWhyWrong(text: string): boolean {
  return /(sai (ở|o) (đâu|dau|chỗ nào|cho nao)|sai chỗ nào|sai cho nao|(mình|em|tôi|minh|toi) (làm|lam|giải|giai)[^?]{0,40}(đúng|dung|sai) (không|khong|chưa|chua)|bị sai|bi sai|vì sao (em|mình) sai|tại sao (em|mình) sai|where did i go wrong|what did i do wrong|why is (my|this) (answer|working) wrong|is (my|this) (answer|working) (right|correct))/iu.test(text)
    || /[=<>][^?]{0,60}(có )?(đúng|sai) (không|chưa)\s*(ạ|vậy|nhỉ)?\s*\?*\s*$/iu.test(text.trim());
}

/** Split one chat message into the problem and the learner's working when both are in it. */
export function splitAttempt(message: string, previous?: string): Attempt {
  const m = /^([\s\S]*?)(?:\n|\.|:)\s*(?:bài làm|em làm|mình làm|lời giải của em|em giải|cách làm của em|my working|my work|i did)\s*:?\s*([\s\S]+)$/iu.exec(message);
  if (m && m[2]!.trim()) return { q: m[1]!.replace(/^(đề|đề bài)\s*:?/iu, "").trim(), work: m[2]!.trim() };
  const [first, ...rest] = message.trim().split(/\n+/);
  if (rest.length > 0 && /^\s*(đề\s*:?\s*)?(giải|tính|tìm|khai triển|rút gọn|bỏ ngoặc|đổi|phân tích|chứng minh|cho|một|hình|phương trình|bất phương trình|expand|solve|simplify|calculate|compute|find)/iu.test(first!)) {
    return { q: first!.replace(/^\s*đề\s*:?\s*/iu, ""), work: rest.join("\n") };
  }
  if (previous && /=|<|>/.test(message)) return { q: previous, work: message };
  return { q: message, work: message };
}

/** A wrong multiple-choice pick, read through the same causes. */
export function diagnoseChoice(prompt: string, chosen: string, answer: string): Diagnosis | null {
  const d = diagnose({ q: prompt, work: chosen });
  if (d) return d;
  const c = evaluate(compact(mathText(chosen)).replace(/[a-z]+$/, "")), r = evaluate(compact(mathText(answer)).replace(/[a-z]+$/, ""));
  if (!Number.isFinite(c) || !Number.isFinite(r) || close(c, r)) return null;
  const base = { line: chosen, lesson: prompt, confidence: "medium" as const };
  if (close(c, -r)) return { ...base, cause: "nham-dau", rule: "dap-an-doi-dau",
    whyVi: "Đáp án bạn chọn chỉ khác đáp án đúng ở dấu, nên nhiều khả năng một dấu trừ bị bỏ sót ở giữa bài.",
    whyEn: "Your pick differs from the answer only in sign, so a minus was probably lost along the way.",
    checkVi: "Dò lại các bước có số âm hoặc dấu trừ trước ngoặc. Bước nào đổi dấu?", checkEn: "Go back over steps with negatives or a minus before brackets. Which one changes the sign?" };
  if ([60, 100, 1000, 3600].some((f) => close(c, r * f) || close(c * f, r))) return { ...base, cause: "don-vi", rule: "dap-an-lech-don-vi",
    whyVi: "Đáp án bạn chọn lệch đáp án đúng đúng một hệ số đổi đơn vị (10, 60, 100 hoặc 1000), nên nhiều khả năng một đơn vị chưa được đổi.",
    whyEn: "Your pick is off by exactly a unit factor (10, 60, 100 or 1000), so a unit was probably not converted.",
    checkVi: "Đề dùng những đơn vị nào? Đã đổi hết về một đơn vị chưa?", checkEn: "Which units does the question use? Were they all converted to one?" };
  if (/bán kính|đường kính/.test(prompt) && (close(c, r * 2) || close(c * 2, r))) return { ...base, cause: "doc-de", rule: "ban-kinh-duong-kinh",
    whyVi: "Đáp án bạn chọn gấp đôi hoặc bằng nửa đáp án đúng, dễ là do nhầm bán kính với đường kính.",
    whyEn: "Your pick is double or half the answer, which often means radius and diameter got swapped.",
    checkVi: "Đề cho bán kính hay đường kính, và hỏi cái nào?", checkEn: "Does the question give the radius or the diameter, and which does it ask for?" };
  return null;
}

/** A compact line written back the way people type maths. */
export function prettyLine(l: string): string {
  return l.replace(/sqrt\(/g, "√(").replace(/\^2(?![0-9])/g, "²").replace(/\^3(?![0-9])/g, "³").replace(/\*/g, "·")
    .replace(/(\d)\.(\d)/g, "$1,$2").replace(/(<=|>=|!=|=|<|>)/g, " $1 ").replace(/(hoặc|hay|và)/g, " $1 ")
    .replace(/(?<=[0-9a-z)²³])([+-])(?=[0-9a-z(√])/g, " $1 ").replace(/,(?=[a-z])/g, ", ").replace(/\s+/g, " ").replace(/[.]$/, "").trim();
}

/** The answer a learner reads: the step, the cause in plain words, one fix, one self-check, and where to review. */
export function explainDiagnosis(d: Diagnosis, opts: { en?: boolean; lesson?: { title: string; link: string } } = {}): string {
  const c = CAUSES[d.cause];
  const en = opts.en === true;
  // A medium-confidence finding is offered as a likely cause, not stated as fact.
  const sure = d.confidence === "high";
  const out = [
    en ? `The first step that ${sure ? "goes" : "may go"} wrong is: ${prettyLine(d.line)}` : `Bước ${sure ? "" : "có thể "}sai đầu tiên: ${prettyLine(d.line)}`,
    sure
      ? (en ? `Cause: ${c.en}. ${d.whyEn}` : `Nguyên nhân: ${c.vi}. ${d.whyVi}`)
      : (en ? `Likely cause: ${c.en}. ${d.whyEn} If that is not it, tell me how you got this line.` : `Có thể bạn sai do: ${c.vi}. ${d.whyVi} Nếu không phải vậy, bạn kể mình nghe vì sao ra dòng này nhé.`),
    en ? `How to fix it: ${c.fixEn}` : `Cách sửa: ${c.fixVi}`,
  ];
  if (opts.lesson) out.push(en ? `Review: «${opts.lesson.title}» at ${opts.lesson.link}.` : `Ôn lại: «${opts.lesson.title}» ở ${opts.lesson.link}.`);
  out.push(en ? "Your practice misses are kept in the Miss book at /so-loi." : "Các câu sai khi luyện được lưu trong Sổ lỗi ở /so-loi.");
  out.push(en ? `Check yourself: ${d.checkEn}` : `Tự kiểm tra: ${d.checkVi}`);
  return out.join("\n\n");
}

/** For the model: the eight causes, so an answer that no detector can pin down still names one. */
export function causeGuide(en: boolean): string {
  const list = CAUSE_IDS.map((id) => `- ${en ? CAUSES[id].en : CAUSES[id].vi}: ${en ? CAUSES[id].plainEn : CAUSES[id].plainVi}`).join("\n");
  return en
    ? `\n\nWhen the learner's work has an error, find the first wrong step and name its cause from this list, in plain words:\n${list}\nThen give one fix aimed at that cause and end with one question the learner can answer to check themselves. If the cause is unclear, say which two are likely and ask one question to tell them apart. Mention that practice misses are kept in the Miss book.`
    : `\n\nKhi bài làm có lỗi, tìm bước sai đầu tiên và gọi tên nguyên nhân theo một trong các nhóm sau, bằng lời dễ hiểu:\n${list}\nRồi đưa một cách sửa nhắm đúng nguyên nhân đó, và kết bằng một câu hỏi để học sinh tự kiểm tra. Nếu chưa chắc nguyên nhân, nói hai nhóm có khả năng nhất và hỏi một câu để phân biệt. Nhắc rằng các câu sai khi luyện được lưu trong Sổ lỗi.`;
}
