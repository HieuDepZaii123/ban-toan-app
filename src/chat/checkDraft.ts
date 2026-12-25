import { ratEval } from "../../server/chat/schoolMath.ts";

// Check only complete, isolated numeric equalities. A partial match could
// mistake a unit conversion or a rounded approximation for an exact claim.
export function numericLine(raw:string){
  return raw.trim().replace(/^(?:vậy|do đó|suy ra|therefore|thus|so)[,:]?\s+/i,"").replace(/[.!]$/,"")
}

// Only compare a labelled answer with an explicit arithmetic question.
export function suspectSteps(draft:string,question="") {
  const errors:string[] = [];
  for (const raw of draft.split(/\r?\n/)) {
    const final=/^(?:đáp số|đáp án|kết quả|final answer|answer)\s*:\s*(-?\d+(?:\.\d+)?(?:\/\d+)?)$/i.exec(numericLine(raw))
    if(final){
      const expression=question.trim().replace(/^(?:tính|calculate)\s+/i,"").replace(/\s*(?:bằng (?:mấy|bao nhiêu))?[?!.]?$/i,"")
      if(expression.length<=120 && /^[0-9 +*/÷().×−-]+$/.test(expression) && !/\d\s+\d|\d\s*\(|\.\./.test(expression)){
        const a=ratEval(expression.replaceAll("×","*").replaceAll("−","-")),b=ratEval(final[1]!)
        if(a&&b&&a.cmp(b)!==0)errors.push(expression+" = "+final[1])
      }
    }
    const line=numericLine(raw).replace(/^[*+•]\s+/,"").replace(/^\\\[|\\\]$/g,"")
      // Only strip thousands separators in complete US dollar amounts.
      .replace(/\$[1-9]\d{0,2}(?:,\d{3})+(?:\.\d+)?(?![\d.,])/g, amount=>amount.replaceAll(",",""))
      .replace(/\$/g,"")
      .replace(/\\(?:times|cdot)|×/g,"*").replace(/\\div|÷/g,"÷").replace(/−/g,"-").trim();
    if(line.length>150 || !/^[0-9 +*/÷().=-]+$/.test(line) || /\d\s+\d|\.\.|\d\.\d*\.|\d\s*\(/.test(line)) continue;
    const parts=line.split("=");
    if(parts.length!==2 || !/^-?\d+(?:\.\d+)?$/.test(parts[1]!.trim())) continue;
    const a=ratEval(parts[0]!), b=ratEval(parts[1]!);
    if(!a || !b || a.n*b.d===b.n*a.d) continue;
    // A spaced hyphen can be a Markdown bullet or a unary minus.
    // Only warn if both readings contradict the stated result.
    if (/^-\s+/.test(line)) {
      const positive=ratEval(parts[0]!.slice(1));
      if (!positive || positive.n*b.d===b.n*positive.d) continue;
    }
    errors.push(line);
  }
  return errors;
}
