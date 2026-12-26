import {numericLine,suspectSteps} from "./checkDraft.ts";
import { tokens } from "./features.ts";
import { writtenIdea, explain } from "./misconceptions.ts";
import model from "./localWeights.json";
import { tutorMath } from "../../server/chat/tutorMath.ts";
import {route, sequence, inspectChain, tips} from "./mathRoute.ts";
import {examTools} from "./examTools.ts";
import {methodSolve} from "./methodSolve.ts";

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
  if(args[2]==="check"){
    if(writtenIdea(text)==="denominators"){
      return (en?"This sum matches adding both denominators. ":"Tổng chưa đúng. Kết quả khớp với cách cộng cả hai mẫu số. ")+explain("denominators",en);
    }
    const review=inspectChain(numericLine(text));
    if(review)return review.ok ? (en?"These equalities hold.":"Các đẳng thức này đúng.") :
      (en?"First mismatch: ":"Sai từ bước ")+review.pair+(en?". Left side: ":". Vế trái bằng ")+review.value;
  }
  const checked=(reply:string)=>suspectSteps(reply,text).length
    ? (en?"I cannot verify this yet. The calculations conflict.":"Mình chưa kiểm chứng được bài này vì các phép tính mâu thuẫn.")
    : reply;
  const math = tutorMath(...args);
  if (math?.verified) return math.fallback;
  const topic=classify(text);
  if(!en && args[2]==="solve"){
    const verified=examTools(text)??sequence(text,topic)??methodSolve(text);
    if(verified)return checked(verified);
  }
  const exact = math?.fallback;
  if (exact) return checked(exact);
  const tip = tips[topic]?.[en ? 1 : 0];
  const clarify = en ? "I cannot verify this yet. Please provide the expression and what to find." : "Mình chưa kiểm chứng được bài này. Hãy ghi rõ biểu thức và đại lượng cần tìm.";
  return tip ? (en ? "General hint: " : "Gợi ý chung: ") + tip + "\n" + clarify : clarify;
}
