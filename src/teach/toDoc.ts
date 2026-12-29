import { figureFrom } from "../docs/figures/index.ts";
import { describeChance } from "./chance.ts";
import { paramValues, substitute } from "./expr.ts";
import type { Block, Material, Question, Sim } from "./model.ts";
import { measure } from "./triangle.ts";

/** Câu có sẵn trong ngân hàng, như trang in cần: đề, bốn phương án và đáp án gốc. */
export type BankLookup = (id: string) => { prompt: string; choices: readonly string[]; answer: number } | undefined;

const round = (value: number) => String(Math.round(value * 100) / 100).replace(".", ",");
const letter = (at: number) => String.fromCharCode(65 + at);
const oneLine = (text: string) => text.replace(/\s*\n\s*/g, " ").trim();

function figureOrText(description: string, fallback: string): string {
  return figureFrom(description).ok ? `[[Hình: ${description}]]` : fallback;
}

function simLines(sim: Sim): string[] {
  if (sim.type === "graph") {
    const values = paramValues(sim.params);
    const [xMin, xMax] = sim.view;
    const params = sim.params.length ? ` (${sim.params.map((p) => `${p.name} = ${round(p.value)}`).join(", ")})` : "";
    return sim.exprs.map((expr) => {
      const plain = substitute(expr, values);
      return figureOrText(`đồ thị y = ${plain} trên [${round(xMin)}; ${round(xMax)}]`, `Đồ thị $y = ${expr}$${params}.`);
    });
  }
  if (sim.type === "triangle") {
    const m = measure(sim.points);
    const extras = [sim.lines.includes("circum") ? "đường tròn ngoại tiếp" : "", sim.lines.includes("incircle") ? "đường tròn nội tiếp" : ""].filter(Boolean).join(", ");
    const description = `tam giác ABC, AB = ${round(m.c)}, BC = ${round(m.a)}, CA = ${round(m.b)}${extras ? `, ${extras}` : ""}`;
    return [figureOrText(description, `Tam giác ABC với AB = ${round(m.c)}, BC = ${round(m.a)}, CA = ${round(m.b)}.`)];
  }
  const text = describeChance(sim);
  return [`Thí nghiệm: ${text.setup[0]}. Biến cố: ${text.event[0].toLowerCase()}.`];
}

function questionLines(q: Question, number: number): string[] {
  const head = `**Câu ${number}.** ${oneLine(q.prompt)}`;
  if (q.kind === "choice") return [head, ...q.options.map((option, at) => `${letter(at)}. ${oneLine(option)}`)];
  if (q.kind === "tf") return [head, ...q.statements.map((item, at) => `${String.fromCharCode(97 + at)}) ${oneLine(item)} (Đúng / Sai)`)];
  return [head, "Đáp số: ..........."];
}

function answerLine(q: Question, number: number): string {
  if (q.kind === "choice") return `Câu ${number}: ${letter(q.answer)}`;
  if (q.kind === "tf") return `Câu ${number}: ${q.answers.map((item, at) => `${String.fromCharCode(97 + at)}) ${item ? "Đ" : "S"}`).join(", ")}`;
  return `Câu ${number}: ${round(q.answer)}${q.tol ? ` (sai số ${round(q.tol)})` : ""}`;
}

/**
 * Bản soạn dạng chữ của trang Văn bản in, để xuất PDF hay Word bằng đúng bộ xuất tệp đang có.
 * Mô phỏng thành hình vẽ tĩnh ở giá trị đang đặt. Đáp án đứng ở cuối khi `withKey`.
 */
export function materialToDoc(material: Material, bank: BankLookup, withKey: boolean, libTitle: (id: string) => string = (id) => id): string {
  const out: string[] = [];
  if (material.title) out.push(`# ${oneLine(material.title)}`);
  if (material.grade) out.push(`Lớp ${material.grade}`);
  const key: string[] = [];
  let number = 0;
  const push = (lines: string[]) => out.push(lines.join("\n"));
  material.blocks.forEach((block: Block) => {
    if (block.kind === "text") {
      if (block.text.trim()) out.push(block.text.trim());
      return;
    }
    if (block.kind === "image") {
      out.push(`*(Ảnh${block.caption ? `: ${oneLine(block.caption)}` : ""})*`);
      return;
    }
    if (block.kind === "lib") {
      out.push(`*(Mô phỏng trên Bàn Toán: ${libTitle(block.id)})*`);
      return;
    }
    if (block.kind === "sim") {
      if (block.title) out.push(`## ${oneLine(block.title)}`);
      push(simLines(block.sim));
      if (block.q) {
        number += 1;
        push(questionLines(block.q, number));
        key.push(answerLine(block.q, number));
      }
      return;
    }
    if (block.kind === "q") {
      number += 1;
      push(questionLines(block.q, number));
      key.push(answerLine(block.q, number));
      return;
    }
    const item = bank(block.id);
    if (!item) return;
    number += 1;
    push([`**Câu ${number}.** ${oneLine(item.prompt)}`, ...item.choices.map((choice, at) => `${letter(at)}. ${oneLine(choice)}`)]);
    key.push(`Câu ${number}: ${letter(item.answer)}`);
  });
  if (withKey && key.length) out.push(["## Đáp án", ...key.map((line) => `- ${line}`)].join("\n"));
  return out.join("\n\n");
}
