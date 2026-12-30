import {numericLine,suspectSteps} from "./checkDraft.ts";
import { tokens } from "./features.ts";
import model from "./localWeights.json";
import { tutorMath } from "../../server/chat/tutorMath.ts";
import {route, sequence, inspectChain, tips} from "./mathRoute.ts";
import {examTools} from "./examTools.ts";
import {methodSolve} from "./methodSolve.ts";
import {schoolTutor, checkSchoolSteps} from "./schoolTutor.ts";
import {naturalReply} from "./naturalQuestion.ts";

export function classify(text: string) {
  const topic = route(text).topic;
  if (topic >= 0) return topic;
  const scores = model.tips.map(() => 0);
  const weights: Record<string, number[]> = model.weights;
  for (const k of tokens(text)) {
    if (Object.hasOwn(weights, k)) weights[k]?.forEach((w,i) => { scores[i] = scores[i]! + w; });
  }
  const best = Math.max(...scores);
  const confidence = 1 / scores.reduce((s,x)=>s+Math.exp(x-best),0);
  return confidence >= 0.75 ? scores.indexOf(best) : -1;
}

export function localReply(...args: Parameters<typeof tutorMath>) {
  const text = args[0].at(-1)?.content ?? "";
  const en = args[1] === "en";
  if(args[1]==="vi"){
    const natural=naturalReply(args[0],args[2]);
    if(natural)return natural;
  }
  if(args[2]==="check"){
    const feedback=!en && checkSchoolSteps(text);
    if(feedback)return feedback;
    const review=inspectChain(numericLine(text));
    if(review)return review.ok ? (en?"These equalities hold.":"Các đẳng thức này đúng.") :
      (en?"First mismatch: ":"Sai từ bước ")+review.pair+(en?". Left side: ":". Vế trái bằng ")+review.value;
  }
  const checked=(reply:string)=>suspectSteps(reply,text).length
    ? (en?"I cannot verify this yet. The calculations conflict.":"Mình chưa kiểm chứng được bài này vì các phép tính mâu thuẫn.")
    : reply;
  const math = tutorMath(...args);
  if (math?.verified) return math.fallback;
  if(!en && args[2]!=="check"){
    const response=schoolTutor(text,args[2]==="hint");
    if(response)return response;
  }
  if (!math?.fallback && args[2] !== "check" && /(?:\bhpt\b|\bh[ệe]\s+(?:pt|phương trình|phuong trinh)\b)/iu.test(text) && text.includes("=")) {
    return en ? "I couldn't parse the system. For two linear equations in x and y, separate them with a semicolon. Include any extra conditions." :
      "Mình chưa đọc được đầy đủ hệ này. Nếu là hệ hai phương trình bậc nhất theo x và y, hãy ngăn cách chúng bằng dấu chấm phẩy và giữ nguyên các điều kiện bổ sung.";
  }
  const topic=classify(text);
  if(!en && args[2]==="solve"){
    const verified=examTools(text)??sequence(text,topic)??methodSolve(text);
    if(verified)return checked(verified);
  }
  const exact = math?.fallback;
  if (exact) return checked(exact);
  if(!en && /tam giác/i.test(text) && /diện tích/i.test(text))
    return "Hãy nêu đáy và chiều cao tương ứng hoặc các dữ kiện đã biết để chọn công thức diện tích tam giác.";
  const candidate=tips[topic]?.[en ? 1 : 0];
  const tip = candidate && /logarit|logarithm/i.test(candidate) && !/log|ln\b/i.test(text) ? undefined : candidate;
  const clarify = en ? "I cannot verify this yet. Please provide the expression and what to find." : "Mình chưa kiểm chứng được bài này. Hãy ghi rõ biểu thức và đại lượng cần tìm.";
  return tip ? (en ? "General hint: " : "Gợi ý chung: ") + tip + "\n" + clarify : clarify;
}
