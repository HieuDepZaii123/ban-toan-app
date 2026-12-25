/**
 * Câu trắc nghiệm theo dạng đề thi tốt nghiệp THPT: tách đề và bốn phương án A–D,
 * đưa phần đề về dạng mà gia sư dự phòng đã giải được, rồi đối chiếu đáp số với từng phương án.
 */
export type Letter = "A" | "B" | "C" | "D";
export type Choice = { letter: Letter; text: string };

const LETTERS: Letter[] = ["A", "B", "C", "D"];

export function splitChoices(text: string): { stem: string; choices: Choice[] } | null {
  if (text.length > 1200) return null;
  const marks: { letter: Letter; at: number; end: number }[] = [];
  let from = 0;
  for (const letter of LETTERS) {
    const re = new RegExp(`(?:^|\\s)${letter}\\s*[.)]\\s+`, "g");
    re.lastIndex = from;
    const m = re.exec(text);
    if (!m) return null;
    marks.push({ letter, at: m.index, end: m.index + m[0].length });
    from = m.index + m[0].length;
  }
  const stem = text.slice(0, marks[0]!.at).trim();
  if (!stem) return null;
  const choices = marks.map((mark, i) => ({
    letter: mark.letter,
    text: text.slice(mark.end, marks[i + 1]?.at ?? text.length).trim().replace(/[.;,]$/, "").trim(),
  }));
  if (choices.some((c) => !c.text)) return null;
  return { stem, choices };
}

/** Đưa câu dẫn trắc nghiệm ("Nghiệm của phương trình … là") về một yêu cầu trực tiếp. */
export function stemToTask(stem: string): string {
  let s = stem.replace(/^câu\s*\d+\s*[.:)]\s*/iu, "").replace(/\s+/g, " ").trim();
  s = s.replace(/\s*(?:là|bằng|có giá trị là|có đáp số là)\s*[:.]?\s*$/iu, "").replace(/[:?]$/, "").trim();
  s = s.replace(/^(?:tập\s+)?nghiệm\s+của\s+phương\s+trình\s+/iu, "Giải phương trình ");
  s = s.replace(/^phương\s+trình\s+(.+?)\s+có\s+(?:tập\s+)?nghiệm$/iu, "Giải phương trình $1");
  s = s.replace(/^(?:tính\s+)?đạo\s+hàm\s+của\s+(?:hàm\s+số\s+)?/iu, "Tính đạo hàm của ");
  s = s.replace(/^(?:một\s+)?nguyên\s+hàm\s+của\s+(?:hàm\s+số\s+)?(?:f\(x\)\s*=\s*)?/iu, "Tìm nguyên hàm của ");
  s = s.replace(/^(?:giá\s+trị\s+của\s+)?(?:biểu\s+thức\s+)/iu, "Tính ");
  s = s.replace(/^giá\s+trị\s+của\s+/iu, "Tính ");
  return s;
}

function plain(s: string): string {
  return s
    .replace(/\$/g, "")
    .replace(/\\left|\\right|\\,|\\;|\\!/g, "")
    .replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g, "($1)/($2)")
    .replace(/\^\{([^{}]+)\}/g, "^$1")
    .replace(/\\cdot|·|×/g, "*")
    .replace(/[−–]/g, "-")
    .replace(/\s+/g, "")
    .replace(/,(?=\d)/g, ".")
    .replace(/\(([\w.]+)\)/g, "$1")
    .replace(/\+C(?:,C\\in\\mathbbR)?$/i, "+C")
    .replace(/^(?:[a-z]_?\d?|f'\(x\)|y'|F\(x\))=/i, "")
    .toLowerCase();
}

/** Các số trong một chuỗi, kể cả phân số a/b và \frac{a}{b}, dưới dạng giá trị thực. */
function numbers(s: string): number[] {
  const t = plain(s);
  const out: number[] = [];
  for (const m of t.matchAll(/(-?\d+(?:\.\d+)?)(?:\/(\d+(?:\.\d+)?))?/g)) {
    out.push(m[2] ? Number(m[1]) / Number(m[2]) : Number(m[1]));
  }
  return out;
}

/** Đáp số đọc được từ lời giải của gia sư dự phòng. */
export function answerOf(reply: string): { text: string; roots?: number[] } | null {
  const roots = /x_1\s*=\s*([^$,]+)\$?,?\s*\$?x_2\s*=\s*([^$,]+)/.exec(reply);
  if (roots) return { text: `${roots[1]}; ${roots[2]}`, roots: [...numbers(roots[1]!), ...numbers(roots[2]!)] };
  const final = /(?:Đáp số|Answer):\s*\$?([^$\n]+)\$?/.exec(reply)?.[1]
    ?? /\$x\s*=\s*([^$]+)\$/.exec(reply)?.[1]
    ?? /\$(?:f'\(x\)|y')\s*=\s*([^$]+)\$/.exec(reply)?.[1]
    ?? /\$F\(x\)\s*=\s*([^$]+)\$/.exec(reply)?.[1];
  return final ? { text: final.trim() } : null;
}

function sameSet(a: number[], b: number[]): boolean {
  if (!a.length || a.length !== b.length) return false;
  const x = [...a].sort((p, q) => p - q), y = [...b].sort((p, q) => p - q);
  return x.every((v, i) => Math.abs(v - y[i]!) < 1e-9);
}

export function matchChoice(answer: { text: string; roots?: number[] }, choices: Choice[]): Letter | null {
  const hits = choices.filter((c) => {
    if (answer.roots) return sameSet(answer.roots, numbers(c.text));
    const a = plain(answer.text).replace(/\+c$/, ""), b = plain(c.text).replace(/\+c$/, "");
    if (a === b) return true;
    if (/[a-wyz]|x/.test(a.replace(/\d/g, ""))) return false;
    const n = numbers(a), m = numbers(b);
    return n.length === 1 && m.length === 1 && Math.abs(n[0]! - m[0]!) < 1e-9;
  });
  return hits.length === 1 ? hits[0]!.letter : null;
}
