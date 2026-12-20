import {affine} from "./affine.ts";
import {cleanQuestion,compose} from "./compose.ts";
import {solveLocal} from "./localSolve.ts";
import {semantic} from "./semantic.ts";
import {expert} from "./experts.ts";
import {reason,route} from "./k12.ts";
import { studyCard } from "./studyCards.ts";
import { checkedEquation, findEquation, verifiedNote } from "./facts.ts";
import { replyLanguage, type TutorMode } from "./policy.ts";

type Turn = { role: "user" | "assistant"; content: string };
type Pair = [bigint, bigint];

function number(s: string): Pair {
  if (s.includes("/")) {
    const [a, b] = s.split("/");
    return [BigInt(a!), BigInt(b!)];
  }
  const [whole, tail = ""] = s.split(/[.,]/);
  return [BigInt(whole! + tail), 10n ** BigInt(tail.length)];
}

function simplified(n: bigint, d: bigint) {
  if (d < 0n) { n = -n; d = -d; }
  let a = n < 0n ? -n : n, b = d;
  while (b) [a, b] = [b, a % b];
  return d === a ? String(n / a) : `\\frac{${n / a}}{${d / a}}`;
}

// Only a complete binary expression. Never interpret ranges, dates or arbitrary code.
export function arithmetic(text: string, en: boolean) {
  const input = text.trim().replace(/^(?:tính|calculate|what is)\s*:?\s*/iu, "")
    .replace(/[?]$/, "").trim().replace(/^\$(.*)\$$/, "$1").replaceAll("−", "-");
  const match = /^([+-]?\d{1,15}(?:[.,/]\d{1,15})?)\s*([+*×·÷:-]|%\s*(?:của|of))\s*([+-]?\d{1,15}(?:[.,/]\d{1,15})?)$/iu.exec(input);
  if (!match) return null;
  const [a,b] = number(match[1]!);
  const [c,d] = number(match[3]!);
  const op = match[2]![0];
  const divide = op === ":" || op === "÷";
  if (!b || !d || (divide && !c)) {
    const hint = en ? "Division by zero is undefined. Which denominator or divisor is zero?" :
      "Phép chia cho 0 không xác định. Mẫu số hoặc số chia nào đang bằng 0?";
    return { hint, full: hint, note: "\nVerified numbers: division by zero. No defined result." };
  }
  const sum = op === "+" || op === "-";
  const percent = op === "%";
  const n = sum ? a*d + (op === "+" ? c*b : -c*b) : divide ? a*d : a*c;
  const den = sum ? b*d : divide ? b*c : percent ? 100n*b*d : b*d;
  const rule = sum ? (en ? "Use a common denominator and combine the signed numerators." : "Quy đồng rồi cộng hoặc trừ các tử số theo đúng dấu.") :
    divide ? (en ? "Multiply by the reciprocal of the nonzero divisor." : "Nhân với nghịch đảo của số chia khác 0.") :
      percent ? (en ? "Divide the percentage by 100, then multiply by the quantity." : "Chia số phần trăm cho 100 rồi nhân với lượng ban đầu.") :
        (en ? "Multiply numerators together and denominators together." : "Nhân các tử với nhau và các mẫu với nhau.");
  const work = sum ? `\\frac{${a}\\cdot ${d} ${op} (${c})\\cdot ${b}}{${b}\\cdot ${d}}` :
    `\\frac{${a}}{${percent ? 100n*b : b}}\\cdot\\frac{${divide ? d : c}}{${divide ? c : d}}`;
  const answer = simplified(n,den);
  const hint = rule + (en ? " What expression do you get before simplifying?" : " Trước khi rút gọn, bạn được biểu thức nào?");
  return { hint, answer, nextHint: rule + ` $${work}$.`, full: `1) ${rule}\n2) $${work}=\\frac{${n}}{${den}}$.\n${en ? "Answer" : "Đáp số"}: $${answer}$.`,
    note: `\nVerified numbers for the current expression only: $${work}=${answer}$. Respect the selected style. Keep the result private in hints.` };
}

const followup = /^(?:tiếp tục|gợi ý tiếp|giải thích lại|giải thích cách khác|next hint|explain again|explain another way|continue)[.!?]?$/iu;

export function tutorMath(messages: Turn[], language: unknown, mode: TutorMode, activity: unknown) {
  const last = messages.at(-1)!.content;
  const next = followup.test(last);
  const originalQuestion = next ? messages.slice(0,-1).reverse().find(m => m.role === "user" && !followup.test(m.content))?.content ?? "" : last;
  const problem = cleanQuestion(originalQuestion);
  if(!next && (mode==="solve" || (mode==="hint" && (!activity || activity==="ask" || activity==="guide")))){
    const composed=compose(problem);
    if(composed)return {note:"",fallback:mode==="solve"?composed.full:composed.hint};
  }
  const en = /\p{L}/u.test(problem.replace(/x|\\d?frac|\\cdot/gi, "")) ? replyLanguage(problem) === "en" : language === "en";
  if (!next && (mode==="solve" || (mode==="hint" && (!activity || activity==="ask" || activity==="guide")))) {
    const multi=solveLocal(problem,language==="en"||en);
    if(multi)return {note:"",fallback:mode==="solve"?multi.full:multi.hint,expertId:100};
    const skill=(language!=="en"?expert(problem):null)??semantic(problem,language==="en" || (en && /\b(the|find|compute|what|given|of|is|are)\b/i.test(problem)));
    if(skill)return {note:"",fallback:mode==="solve"?skill.full:skill.hint,expertId:skill.i};
  }
  if ((!en || (language==="vi" && /^imo /i.test(problem))) && !next && (mode==="solve" || (mode==="hint" && (!activity || activity==="ask" || activity==="guide")))) {
    const result=reason(problem);
    if(result){
      const fallback=mode==="solve"?result.full:result.hint;
      return {note:"Local calculation: "+fallback,fallback};
    }
  }
  if(mode==="check"){
    const review=solveLocal(problem,language==="en"||en);
    if(review?.task==="domain")return {note:"",fallback:review.full};
  }
  const previous = messages.at(-2);
  const prior = previous?.role === "assistant" ? previous.content : "";
  if (mode === "hint" && (!activity || ["guide", "ask", "lesson", "practice"].includes(typeof activity === "string" ? activity : ""))) {
    const card = studyCard(last, prior, en, activity);
    if (card) return { note: "", fallback: card };
    const guess = /^(?:x\s*=\s*)?([+-]?\d{1,15}(?:[.,/]\d{1,15})?)$/i.exec(last.replaceAll("−","-"));
    const history = messages.slice(0,-2).reverse().filter(t => t.role === "user" && !followup.test(t.content));
    const triple = /^([+-]?\d{1,8})\s*[,;]\s*([+-]?\d{1,8})\s*[,;]\s*([+-]?\d{1,8})$/;
    const coefficients = triple.exec(last.replaceAll("−","-"));
    const original = prior && history.find((t,i) => i === history.length - 1 ||
      (!triple.test(t.content.replaceAll("−","-")) && !/^(?:x\s*=\s*)?[+−-]?\d+(?:[.,/]\d+)?$/i.test(t.content)));
    if (activity === "guide" && coefficients && original) {
      const eq = findEquation(original.content);
      if (eq?.a.n) {
        const correct = [eq.a,eq.b,eq.c].every((v,i) => v.n === Number(coefficients[i+1])*v.d);
        return { note: "", fallback: correct
          ? (en ? "Correct. What is $b^2-4ac$?" : "Đúng rồi. Bạn tính được $b^2-4ac$ bằng bao nhiêu?")
          : (en ? "Check the signs after collecting terms. Enter a, b, c in order." : "Kiểm tra dấu sau khi chuyển vế. Nhập lần lượt a, b, c.") };
      }
    }
    if (original && guess && activity === "guide") {
      const calculation = arithmetic(original.content, en);
      if (calculation?.answer && !/^x/i.test(last)) {
        const [n,d] = number(guess[1]!);
        if (!d) return { note: "", fallback: en ? "A denominator cannot be zero." : "Mẫu số phải khác 0." };
        const correct = simplified(n,d) === calculation.answer;
        return { note: calculation.note, fallback: correct
          ? (en ? "The value is correct. Can you explain your calculation?" : "Giá trị đúng rồi. Bạn giải thích cách tính được không?")
          : (en ? "Check your calculation. " : "Kiểm tra lại phép tính nhé. ") + calculation.nextHint };
      }
      const equation = findEquation(original.content);
      if (equation?.a.n && !/^x/i.test(last) && prior.includes("b^2-4ac")) {
        const {a,b,c} = equation;
        const [n,d] = number(guess[1]!);
        const delta = BigInt(b.n)**2n * BigInt(a.d*c.d) - 4n*BigInt(a.n*c.n)*BigInt(b.d*b.d);
        const correct = d !== 0n && n*BigInt(a.d*c.d*b.d*b.d) === d*delta;
        return { note: "", fallback: correct
          ? (en ? "Correct. Use the sign of the discriminant to count real roots. If there is a root, enter x = …" : "Đúng rồi. Xét dấu biệt thức để đếm số nghiệm thực. Nếu có nghiệm, hãy nhập x = …")
          : (en ? "Check $b^2-4ac$ again. Square b including its sign." : "Tính lại $b^2-4ac$. Nhớ bình phương cả dấu của b.") };
      }
      if (equation && (!equation.a.n || /^x/i.test(last))) {
        const [n,d] = number(guess[1]!);
        if (!d) return { note: "", fallback: en ? "A denominator cannot be zero." : "Mẫu số phải khác 0." };
        const {a,b,c} = equation;
        const residual = BigInt(a.n)*n*n*BigInt(b.d*c.d) + BigInt(b.n)*n*d*BigInt(a.d*c.d) + BigInt(c.n)*d*d*BigInt(a.d*b.d);
        const correct = residual === 0n;
        const feedback = correct
          ? (en ? "This value satisfies the original equation." : "Giá trị này thỏa mãn phương trình ban đầu.") +
            (a.n ? (en ? " Have you found all real roots?" : " Bạn đã xét hết các nghiệm thực chưa?") : (en ? " How did you isolate x?" : " Bạn đã tách x bằng cách nào?"))
          : (en ? "This value does not satisfy the equation. Substitute it and compare the two sides." : "Giá trị này chưa thỏa mãn phương trình. Hãy thay vào đề và so sánh hai vế.");
        return { note: "\nExact substitution check for the proposed x only: " + (correct ? "satisfies" : "does not satisfy") + " the earlier equation. Review the reasoning separately.", fallback: feedback };
      }
    }
  }
  const eq = checkedEquation(problem, en);
  const calc = eq ? null : arithmetic(problem, en);
  const note = eq ? verifiedNote(problem) : calc?.note ?? "";
  if (mode === "check" || (mode === "hint" && activity && activity !== "guide" && activity !== "ask")) return { note: "", fallback: "" };
  if (calc) return { note, fallback: mode === "solve" ? calc.full : next ? calc.nextHint ?? calc.hint : calc.hint };
  if(!eq && !next && mode==="solve"){const plan=affine(problem);if(plan)return {note:"",fallback:plan.full};}
  if (!eq && !en && !next && mode==="solve" && route(problem)) return {note:"Possible topic only, verify independently: "+route(problem),fallback:""};
  if (!eq) return { note, fallback: "" };
  if (mode === "solve") return { note, fallback: eq.facts };
  const cue = eq.quadratic
    ? next ? (en ? "Keep the sign of b in parentheses. What is $b^2-4ac$?" : "Giữ dấu của b trong ngoặc. Bạn tính được $b^2-4ac$ bằng bao nhiêu?")
      : (en ? "Identify the coefficients $a,b,c$, including their signs. Enter a, b, c in order." : "Xác định ba hệ số $a,b,c$, kể cả dấu. Nhập lần lượt a, b, c.")
    : next ? (en ? "Divide both sides by the nonzero coefficient of x. How would you check your result?" : "Chia hai vế cho hệ số khác 0 của x. Bạn kiểm tra kết quả thế nào?")
      : (en ? "Move the constant to the other side, then divide by the coefficient of x. What is x?" : "Chuyển hằng số sang vế phải rồi chia hai vế cho hệ số của x. Bạn tìm được x bằng bao nhiêu?");
  return { note, fallback: `${en ? "Collect terms" : "Chuyển vế và thu gọn"} $${eq.standard}$.\n${cue}` };
}





