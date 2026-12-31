import { coachPlan } from "./coachPlan.ts";
import { lineThroughPoints } from "./lineThroughPoints.ts";
import { checkLinearAnswer, linearInequality, linearSystem } from "./linearTutor.ts";
import { verifiedEquation, type Certificate } from "./verifiedEquation.ts";
import { wordMath } from "./wordMath.ts";
import { trigSigns } from "./trigSigns.ts";
import { polyTutor } from "../../src/chat/polyTutor.ts";
import { autoGeo, geometryRequest } from "../../src/workshop/autoGeo.ts";
import { schoolMath } from "./schoolMath.ts";
import { appliedProblem } from "./applied.ts";
import { studyCard } from "./studyCards.ts";
import { checkedEquation, findEquation, verifiedNote } from "./facts.ts";
import { replyLanguage, type TutorMode } from "./policy.ts";
import { answerOf, matchChoice, splitChoices, stemToTask } from "./examFormat.ts";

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

export function tutorMath(messages: Turn[], language: unknown, mode: TutorMode, activity: unknown): TutorReply {
  const last = messages.at(-1)!.content;
  const next = followup.test(last);
  const problem = next ? messages.slice(0,-1).reverse().find(m => m.role === "user" && !followup.test(m.content))?.content ?? "" : last;
  const choice = multipleChoice(messages, problem, language, mode, activity);
  if (choice) return choice;
  return solveTurn(messages, last, next, problem, language, mode, activity);
}

type TutorReply = { fallback: string; note: string; verified?: boolean; certificate?: Certificate };

/**
 * Câu trắc nghiệm A–D theo dạng đề tốt nghiệp: giải phần đề như một câu hỏi thường,
 * rồi chỉ ra phương án trùng với đáp số đã kiểm. Gợi ý thì không lộ phương án.
 */
function multipleChoice(messages: Turn[], problem: string, language: unknown, mode: TutorMode, activity: unknown): TutorReply | null {
  const split = splitChoices(problem);
  if (!split) return null;
  const task = stemToTask(split.stem);
  const inner = tutorMath(messages.map(m => m.role === "user" && m.content === problem ? { ...m, content: task } : m), language, mode, activity);
  if (!inner.fallback) return null;
  const solved = mode === "solve" ? inner.fallback : tutorMath([{ role: "user", content: task }], language, "solve", "ask").fallback;
  const answer = answerOf(solved);
  const letter = answer && matchChoice(answer, split.choices);
  // Unsure which option it is: answer as if there were no options rather than guess.
  if (!letter) return null;
  const en = replyLanguage(problem) === "en" || (language === "en" && !/[à-ỹđ]/iu.test(problem));
  const tail = mode === "solve"
    ? (en ? `\nCompare with the options: the answer matches ${letter}. Choose ${letter}.` : `\nĐối chiếu với các phương án: đáp số trùng với phương án ${letter}. Chọn ${letter}.`)
    : (en ? "\nOnce you have a result, compare it with the four options." : "\nCó kết quả rồi thì so với bốn phương án A, B, C, D.");
  return { ...inner, fallback: inner.fallback + tail, note: inner.note + `\nVerified option for this multiple-choice question: ${letter}. Keep it private in hints.` };
}

function solveTurn(messages: Turn[], last: string, next: boolean, problem: string, language: unknown, mode: TutorMode, activity: unknown): TutorReply {
  const en = /\p{L}/u.test(problem.replace(/x|\\d?frac|\\cdot/gi, "")) ? replyLanguage(problem) === "en" : language === "en";
  const previous = messages.at(-2);
  const prior = previous?.role === "assistant" ? previous.content : "";
  const linearEnglish = (source: string) =>
    /\b(?:giai|tim nghiem|tim tap nghiem|he phuong trinh|bat phuong trinh|hpt|bpt)\b/i.test(source) ? false :
    /\p{L}/u.test(source.replace(/\\[a-z]+|[xy]|cases/gi, "")) ? replyLanguage(source) === "en" : language === "en";
  // Stay with the original exercise across retries only if our previous
  // feedback was generated for that exact attempt and exercise.
  function linearTask() {
    let source: string | undefined;
    for (let i=0; i<messages.length-1; i++) {
      const turn=messages[i]!;
      if(turn.role!=="user" || followup.test(turn.content))continue;
      const reply=messages[i+1];
      if(source && reply?.role==="assistant" && reply.content &&
        checkLinearAnswer(source,turn.content,linearEnglish(source))===reply.content)continue;
      source=turn.content;
    }
    return source;
  }
  if (mode === "check" || (mode === "hint" && activity === "guide" && prior)) {
    const inline = last.trim().split(/\s*(?:;|\n)\s*(?:đáp số|kết quả|answer)\s*:\s*/iu);
    const source = inline.length === 2 ? inline[0] : prior && !next ? linearTask() : undefined;
    if (source && inline.length <= 2) {
      const feedback = checkLinearAnswer(source, inline.at(-1)!, linearEnglish(source));
      if (feedback) return {fallback:feedback, note:"", verified:true};
    }
  }
  if (mode === "solve" || (mode === "hint" && (!activity || activity === "guide" || activity === "ask"))) {
    const task = problem;
    const plan = language==="en" ? undefined : coachPlan(task);
    if(plan) return {fallback:mode==="solve" ? plan.reason+"\nĐáp số: "+plan.answer : plan.hints[next && prior!==plan.hints[1] ? 1 : 0]!,note:"",verified:true};
    const line = lineThroughPoints(task, mode === "hint");
    if (line) return { fallback: line, note: "", verified: true };
    const linearSource = next ? linearTask() ?? task : task;
    const linear = linearInequality(linearSource, linearEnglish(linearSource), mode === "hint", next) ??
      linearSystem(linearSource, linearEnglish(linearSource), mode === "hint", next);
    if (linear) return { fallback: linear, note: "", verified: true };
    let certificate: Certificate | undefined;
    const exact = verifiedEquation(problem, language === "en", mode === "hint", next, data => { certificate = data; });
    if (exact) return { fallback: exact, note: "", verified: true, certificate };
    const polynomial = polyTutor(problem, en, mode);
    if (polynomial) return { fallback: polynomial, note: "\nPolynomial reference for this mode only. " + polynomial };
    const signs = trigSigns(problem, en, mode === "hint", next);
    if (signs) return { fallback: signs, note: "\nUnit circle reference for this mode only. " + signs };
    if (geometryRequest(problem)) {
      const proof = autoGeo(problem);
      if (proof.proved) {
        const fallback = mode === "solve" ? proof.steps.map((s,i)=>`${i+1}. ${s}`).join("\n")
          : next ? proof.steps[1]!
          : proof.refs.includes(79) ? "Hãy tìm hai điểm phân biệt cùng thuộc cả hai mặt phẳng."
          : proof.refs.includes(60) ? "Hãy viết ba tỉ số chia cạnh theo cùng một chiều quanh tam giác rồi xét tích của chúng."
          : proof.refs.includes(63) ? "Lấy tâm ngoại tiếp làm gốc. Hãy so sánh vectơ vị trí của trực tâm và trọng tâm."
          : proof.refs.includes(80)||proof.refs.includes(81) ? "Tìm các hướng song song với mặt phẳng, rồi kiểm tra một điểm có nằm ngoài mặt phẳng đó không."
          : proof.refs.includes(82) ? "Hãy tìm hai đường cắt nhau trong mặt phẳng và kiểm tra hai tích vô hướng."
          : proof.refs.includes(43) ? "Hãy tìm hai góc vuông cùng chắn một đoạn thẳng. Trung điểm đoạn đó có tính chất gì?"
          : proof.refs.includes(46) ? "Hãy nối tâm với hai tiếp điểm rồi so sánh hai tam giác vuông."
          : proof.refs.includes(32) ? "Hãy tìm hai đường cao của tam giác và xác định giao điểm của chúng."
          : "Hãy chọn một gốc tọa độ và viết các giả thiết bằng vectơ vị trí. " +
            (problem.match(/⊥|vuông góc/i) ? "Thử đưa điều kiện vuông góc về tích vô hướng bằng 0." : "Thử biểu diễn các điểm dựng theo các điểm gốc.");
        return {note:"\nLocal geometry reference for the selected mode only.\n"+fallback,fallback};
      }
    }
    const applied = checkedEquation(problem, en) ? undefined :
      appliedProblem(problem) ?? (arithmetic(problem, en) ? undefined : schoolMath(problem) ?? wordMath(problem));
    if (applied) {
      const fallback = mode === "solve" ? applied.full : next ? applied.cue : applied.hint;
      return { note: "\nLocal word problem reference for this turn only. Respect the selected mode." + verifiedNote(problem) + "\n" + fallback, fallback };
    }
    const attempt = /^([+−-]?\d{1,13}(?:[.,]\d{1,6})?)\s*(km|m|cm|l|lít|ml|hộp|viên|đồng|vnd|usd|boxes|tiles)?$/iu;
    const guess = attempt.exec(last.trim());
    if (mode === "hint" && prior && guess) {
      const original = messages.slice(0,-2).reverse().find(m => m.role === "user" && !followup.test(m.content) && !attempt.test(m.content.trim()));
      const task = original && appliedProblem(original.content);
      if (task && task.value !== null) {
        const unit = (s: string) => s.toLowerCase().replace("đồng","vnd").replace("lít","l");
        const wrongUnit = guess[2] && unit(guess[2]) !== unit(task.unit);
        const correct = Number(guess[1]!.replace(",",".").replace("−","-")) === task.value;
        const feedback = wrongUnit
          ? (task.en ? "Convert your answer to " : "Hãy đổi kết quả sang ") + task.unit + "."
          : correct ? (task.en ? "Correct numerical value. Explain your calculation in " : "Giá trị đúng rồi. Hãy giải thích cách tính theo đơn vị ") + task.unit + "."
          : (task.en ? "Check the calculation. " : "Kiểm tra lại phép tính. ") + task.cue;
        return { note: "\nFeedback on the proposed final quantity only: " + feedback, fallback: feedback };
      }
    }
  }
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
  if (!eq) return { note, fallback: "" };
  if (mode === "solve") return { note, fallback: eq.facts };
  const cue = eq.quadratic
    ? next ? (en ? "Keep the sign of b in parentheses. What is $b^2-4ac$?" : "Giữ dấu của b trong ngoặc. Bạn tính được $b^2-4ac$ bằng bao nhiêu?")
      : (en ? "Identify the coefficients $a,b,c$, including their signs. Enter a, b, c in order." : "Xác định ba hệ số $a,b,c$, kể cả dấu. Nhập lần lượt a, b, c.")
    : next ? (en ? "Divide both sides by the nonzero coefficient of x. How would you check your result?" : "Chia hai vế cho hệ số khác 0 của x. Bạn kiểm tra kết quả thế nào?")
      : (en ? "Move the constant to the other side, then divide by the coefficient of x. What is x?" : "Chuyển hằng số sang vế phải rồi chia hai vế cho hệ số của x. Bạn tìm được x bằng bao nhiêu?");
  return { note, fallback: `${en ? "Collect terms" : "Chuyển vế và thu gọn"} $${eq.standard}$.\n${cue}` };
}


