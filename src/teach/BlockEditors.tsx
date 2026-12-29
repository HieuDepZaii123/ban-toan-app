import { useId, useState } from "react";
import { bankById } from "../classroom/bank.ts";
import { renderDoc } from "../docs/render.ts";
import type { Lang } from "../lib/math.ts";
import { t } from "../lib/text.ts";
import { simulations } from "../simulations/catalog.ts";
import { MathText } from "../ui/MathText.tsx";
import { readNumber } from "./grade.ts";
import { paramsUsed } from "./expr.ts";
import {
  CHANCE_SETUPS, LIMITS, TRIANGLE_LINES, TRIANGLE_MEASURES,
  type Block, type ChanceSim, type GraphSim, type NumberQ, type Param, type ParamName, type Question, type Sim, type TriangleSim,
} from "./model.ts";
import { SimView } from "./SimView.tsx";
import { num } from "./util.ts";

type Edit<T> = { value: T; onChange: (next: T) => void; lang: Lang };

/** Ô số: giữ chữ đang gõ, chỉ báo số mới khi đọc được (2,5; -3; 3/4). */
export function NumField({ label, value, onChange, lang }: { label: string; value: number; onChange: (next: number) => void; lang: Lang }) {
  const [text, setText] = useState(() => num(lang, value, 6));
  const bad = text.trim() !== "" && readNumber(text) === null;
  return (
    <label className="teach-field is-num">
      <span>{label}</span>
      <input
        inputMode="decimal"
        value={text}
        aria-invalid={bad}
        onChange={(event) => {
          setText(event.target.value);
          const read = readNumber(event.target.value);
          if (read !== null) onChange(read);
        }}
      />
    </label>
  );
}

function TextArea({ label, value, onChange, rows = 3, max, hint }: { label: string; value: string; onChange: (next: string) => void; rows?: number; max: number; hint?: string }) {
  return (
    <label className="teach-field">
      <span>{label}</span>
      <textarea rows={rows} value={value} maxLength={max} placeholder={hint} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

export function TextEditor({ value, onChange, lang }: Edit<string>) {
  return (
    <div className="teach-edit">
      <TextArea
        label={t(lang, "Nội dung", "Text")}
        value={value}
        onChange={onChange}
        rows={6}
        max={LIMITS.text}
        hint={t(lang, "# Tiêu đề\nGõ như trang Văn bản in: **đậm**, *nghiêng*, - danh sách, công thức $a^2+b^2=c^2$, hình [[Hình: tam giác ABC vuông tại A]].", "# Heading\nType as in the print editor: **bold**, *italic*, - lists, formulas $a^2+b^2=c^2$, figures [[Hình: tam giác ABC vuông tại A]].")}
      />
      {value.trim() ? <div className="doc-sheet teach-mini" aria-label={t(lang, "Bản xem đoạn chữ", "Text preview")} dangerouslySetInnerHTML={{ __html: renderDoc(value) }} /> : null}
    </div>
  );
}

/** Thu nhỏ ảnh trên máy trước khi cất, để thư viện và đường dẫn không quá nặng. */
async function shrinkImage(file: File): Promise<string | null> {
  if (!/^image\/(png|jpeg|webp|gif)$/.test(file.type)) return null;
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("image"));
      img.src = url;
    });
    for (const [side, quality] of [[1000, 0.82], [800, 0.72], [600, 0.62], [420, 0.55]] as const) {
      const scale = Math.min(1, side / Math.max(img.naturalWidth, img.naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
      const ctx = canvas.getContext("2d");
      if (!ctx) return null;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const data = canvas.toDataURL("image/jpeg", quality);
      if (data.length <= LIMITS.imageChars * 0.6) return data;
    }
    return null;
  } catch {
    return null;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function ImageEditor({ value, onChange, lang }: Edit<{ src: string; caption: string }>) {
  const [note, setNote] = useState("");
  return (
    <div className="teach-edit">
      <label className="teach-field">
        <span>{t(lang, "Chọn ảnh trên máy (ảnh được thu nhỏ, không gửi đi đâu)", "Pick an image on this device (it is shrunk here and sent nowhere)")}</span>
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          onChange={async (event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            const src = await shrinkImage(file);
            if (src) {
              onChange({ ...value, src });
              setNote("");
            } else setNote(t(lang, "Không đọc được ảnh này. Thử ảnh PNG hoặc JPG khác.", "Could not read this image. Try another PNG or JPG."));
          }}
        />
      </label>
      {note ? <p className="doc-figure-error" role="status">{note}</p> : null}
      {value.src ? <img className="teach-thumb" src={value.src} alt={value.caption || t(lang, "Ảnh đã chọn", "Picked image")} /> : null}
      <label className="teach-field">
        <span>{t(lang, "Chú thích (cũng là chữ thay thế cho người dùng trình đọc màn hình)", "Caption (also the alt text for screen readers)")}</span>
        <input value={value.caption} maxLength={LIMITS.caption} onChange={(event) => onChange({ ...value, caption: event.target.value })} />
      </label>
    </div>
  );
}

export function QuestionEditor({ value, onChange, lang }: Edit<Question>) {
  const q = value;
  const group = useId();
  const prompt = <TextArea label={t(lang, "Đề bài ($...$ cho công thức)", "Question ($...$ for formulas)")} value={q.prompt} max={LIMITS.prompt} onChange={(prompt) => onChange({ ...q, prompt })} />;
  const solution = <TextArea label={t(lang, "Lời giải (hiện khi kiểm tra hoặc sau khi nộp nếu bạn cho xem)", "Solution (shown on check, or after submitting if you allow it)")} value={q.solution} max={LIMITS.solution} onChange={(solution) => onChange({ ...q, solution })} />;
  if (q.kind === "choice") {
    return (
      <div className="teach-edit">
        {prompt}
        <fieldset className="teach-options">
          <legend>{t(lang, "Phương án (chọn ô đáp án đúng)", "Options (tick the right one)")}</legend>
          {q.options.map((option, at) => (
            <div key={at} className="teach-option">
              <input type="radio" name={group} checked={q.answer === at} aria-label={t(lang, `Phương án ${String.fromCharCode(65 + at)} là đáp án`, `Option ${String.fromCharCode(65 + at)} is the answer`)} onChange={() => onChange({ ...q, answer: at })} />
              <b>{String.fromCharCode(65 + at)}</b>
              <input value={option} maxLength={LIMITS.option} aria-label={t(lang, `Phương án ${String.fromCharCode(65 + at)}`, `Option ${String.fromCharCode(65 + at)}`)} onChange={(event) => onChange({ ...q, options: q.options.map((item, i) => (i === at ? event.target.value : item)) })} />
              {q.options.length > 2 ? (
                <button type="button" className="text-btn" aria-label={t(lang, `Bỏ phương án ${String.fromCharCode(65 + at)}`, `Remove option ${String.fromCharCode(65 + at)}`)} onClick={() => {
                  const options = q.options.filter((_, i) => i !== at);
                  onChange({ ...q, options, answer: q.answer === at ? 0 : q.answer > at ? q.answer - 1 : q.answer });
                }}>×</button>
              ) : null}
            </div>
          ))}
          {q.options.length < LIMITS.options ? <button type="button" className="text-btn" onClick={() => onChange({ ...q, options: [...q.options, ""] })}>{t(lang, "Thêm phương án", "Add an option")}</button> : null}
        </fieldset>
        {solution}
      </div>
    );
  }
  if (q.kind === "tf") {
    return (
      <div className="teach-edit">
        {prompt}
        <fieldset className="teach-options">
          <legend>{t(lang, "Các ý (tối đa 4) và đáp án", "Statements (up to 4) and answers")}</legend>
          {q.statements.map((statement, at) => (
            <div key={at} className="teach-option">
              <b>{String.fromCharCode(97 + at)})</b>
              <input value={statement} maxLength={LIMITS.option} aria-label={t(lang, `Ý ${String.fromCharCode(97 + at)}`, `Statement ${String.fromCharCode(97 + at)}`)} onChange={(event) => onChange({ ...q, statements: q.statements.map((item, i) => (i === at ? event.target.value : item)) })} />
              <select value={q.answers[at] ? "1" : "0"} aria-label={t(lang, `Đáp án ý ${String.fromCharCode(97 + at)}`, `Answer for ${String.fromCharCode(97 + at)}`)} onChange={(event) => onChange({ ...q, answers: q.answers.map((item, i) => (i === at ? event.target.value === "1" : item)) })}>
                <option value="1">{t(lang, "Đúng", "True")}</option>
                <option value="0">{t(lang, "Sai", "False")}</option>
              </select>
              {q.statements.length > 1 ? <button type="button" className="text-btn" aria-label={t(lang, `Bỏ ý ${String.fromCharCode(97 + at)}`, `Remove ${String.fromCharCode(97 + at)}`)} onClick={() => onChange({ ...q, statements: q.statements.filter((_, i) => i !== at), answers: q.answers.filter((_, i) => i !== at) })}>×</button> : null}
            </div>
          ))}
          {q.statements.length < LIMITS.statements ? <button type="button" className="text-btn" onClick={() => onChange({ ...q, statements: [...q.statements, ""], answers: [...q.answers, true] })}>{t(lang, "Thêm ý", "Add a statement")}</button> : null}
          <p className="lecture-note">{t(lang, "Đủ 4 ý thì chấm như đề THPT: đúng 1 ý 0,1; 2 ý 0,25; 3 ý 0,5; 4 ý 1 điểm.", "With 4 statements it is marked like the national exam: 1 right 0.1, 2 right 0.25, 3 right 0.5, all 4 one point.")}</p>
        </fieldset>
        {solution}
      </div>
    );
  }
  return (
    <div className="teach-edit">
      {prompt}
      <NumberAnswer value={q} onChange={(next) => onChange(next)} lang={lang} />
      {solution}
    </div>
  );
}

function NumberAnswer({ value, onChange, lang }: Edit<NumberQ>) {
  return (
    <div className="teach-row">
      <NumField label={t(lang, "Đáp số đúng", "Right answer")} value={value.answer} lang={lang} onChange={(answer) => onChange({ ...value, answer })} />
      <NumField label={t(lang, "Sai số cho phép (0 là phải đúng hẳn)", "Allowed error (0 means exact)")} value={value.tol} lang={lang} onChange={(tol) => onChange({ ...value, tol: Math.max(0, tol) })} />
    </div>
  );
}

export function BankPreview({ id, lang }: { id: string; lang: Lang }) {
  const question = bankById.get(id);
  if (!question) return <p className="lecture-note">{t(lang, "Câu này không còn trong ngân hàng.", "This question is no longer in the bank.")}</p>;
  return (
    <div className="teach-edit">
      <p className="lecture-note">{t(lang, `Câu có sẵn, lớp ${question.grade}. Đáp án và lời giải lấy từ ngân hàng Bàn Toán.`, `Bank question, grade ${question.grade}. Answer and solution come from the Bàn Toán bank.`)}</p>
      <p><MathText text={question.prompt} /></p>
      <ol type="A" className="teach-bank-choices">{question.choices.map((choice, at) => <li key={at} className={at === question.answer ? "is-right" : ""}><MathText text={choice} /></li>)}</ol>
    </div>
  );
}

export function LibEditor({ value, onChange, lang }: Edit<string>) {
  const groups = [...new Set(simulations.map((item) => item.group[0]))];
  return (
    <div className="teach-edit">
      <label className="teach-field">
        <span>{t(lang, "Mô phỏng có sẵn của Bàn Toán", "A ready-made Bàn Toán simulation")}</span>
        <select value={value} onChange={(event) => onChange(event.target.value)}>
          {groups.map((group) => (
            <optgroup key={group} label={group}>
              {simulations.filter((item) => item.group[0] === group).map((item) => (
                <option key={item.id} value={item.id}>{item.subject[lang === "en" ? 1 : 0]} · {item.title[lang === "en" ? 1 : 0]}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      <p className="lecture-note">{t(lang, "Học sinh dùng đúng mô phỏng này, có thanh trượt và thử thách như trong bài học.", "Students get this exact simulation, with its sliders and challenges as in the lesson.")}</p>
    </div>
  );
}

// ---------- Dựng mô phỏng ----------

export const GRAPH_PRESETS: Array<{ vi: string; en: string; sim: GraphSim }> = [
  { vi: "Parabol y = ax² + bx + c", en: "Parabola y = ax² + bx + c", sim: { type: "graph", exprs: ["ax^2 + bx + c"], params: [{ name: "a", min: -3, max: 3, step: 0.5, value: 1 }, { name: "b", min: -5, max: 5, step: 0.5, value: -2 }, { name: "c", min: -5, max: 5, step: 0.5, value: -3 }], view: [-5, 5, -6, 6] } },
  { vi: "Đường thẳng y = ax + b", en: "Line y = ax + b", sim: { type: "graph", exprs: ["ax + b"], params: [{ name: "a", min: -4, max: 4, step: 0.5, value: 1 }, { name: "b", min: -5, max: 5, step: 0.5, value: 0 }], view: [-5, 5, -5, 5] } },
  { vi: "Hàm sin y = a·sin(bx + c)", en: "Sine y = a·sin(bx + c)", sim: { type: "graph", exprs: ["a sin(bx + c)"], params: [{ name: "a", min: 0, max: 3, step: 0.1, value: 1 }, { name: "b", min: 0.5, max: 4, step: 0.1, value: 1 }, { name: "c", min: -3.2, max: 3.2, step: 0.1, value: 0 }], view: [-7, 7, -3.5, 3.5] } },
  { vi: "Hàm mũ y = a^x", en: "Exponential y = a^x", sim: { type: "graph", exprs: ["a^x"], params: [{ name: "a", min: 0.2, max: 4, step: 0.1, value: 2 }], view: [-4, 4, -1, 8] } },
  { vi: "Tham số m: y = x³ − 3x và y = m", en: "Parameter m: y = x³ − 3x and y = m", sim: { type: "graph", exprs: ["x^3 - 3x", "m"], params: [{ name: "m", min: -4, max: 4, step: 0.1, value: 0 }], view: [-3, 3, -5, 5] } },
];

export const DEFAULT_TRIANGLE_SIM: TriangleSim = { type: "triangle", points: [[2, 2], [8, 2], [4, 7]], lines: ["median"], measures: ["sides", "angles"], drag: true, grid: true };
export const DEFAULT_CHANCE_SIM: ChanceSim = { type: "chance", setup: "dice2", rule: "eq", k: 7, red: 3, blue: 2, draws: 1, theory: true };

const LINE_NAMES: Record<TriangleSim["lines"][number], [string, string]> = {
  median: ["Ba trung tuyến", "Medians"],
  altitude: ["Ba đường cao", "Altitudes"],
  bisector: ["Ba phân giác", "Angle bisectors"],
  perp: ["Ba trung trực", "Perpendicular bisectors"],
  circum: ["Đường tròn ngoại tiếp", "Circumcircle"],
  incircle: ["Đường tròn nội tiếp", "Incircle"],
  midline: ["Ba đường trung bình", "Midlines"],
};
const MEASURE_NAMES: Record<TriangleSim["measures"][number], [string, string]> = {
  sides: ["Độ dài ba cạnh", "Side lengths"],
  angles: ["Số đo ba góc", "Angles"],
  area: ["Diện tích", "Area"],
  perimeter: ["Chu vi", "Perimeter"],
};
const SETUP_NAMES: Record<ChanceSim["setup"], [string, string]> = {
  coin: ["Tung đồng xu", "Coin"],
  die: ["Một con xúc xắc", "One die"],
  dice2: ["Hai con xúc xắc", "Two dice"],
  urn: ["Rút bi trong hộp", "Balls from a box"],
};

function toggle<T>(items: readonly T[], item: T): T[] {
  return items.includes(item) ? items.filter((x) => x !== item) : [...items, item];
}

function GraphBuilder({ value, onChange, lang }: Edit<GraphSim>) {
  const used = paramsUsed(value.exprs);
  const paramOf = (name: ParamName): Param => value.params.find((p) => p.name === name) ?? { name, min: -5, max: 5, step: 0.1, value: 1 };
  const setParam = (next: Param) => onChange({ ...value, params: used.map((name) => (name === next.name ? next : paramOf(name))) });
  const setExprs = (exprs: string[]) => {
    const names = paramsUsed(exprs);
    onChange({ ...value, exprs, params: names.map((name) => value.params.find((p) => p.name === name) ?? { name, min: -5, max: 5, step: 0.1, value: 1 }) });
  };
  const view = value.view;
  const setView = (at: number, v: number) => onChange({ ...value, view: view.map((item, i) => (i === at ? v : item)) as GraphSim["view"] });
  return (
    <div className="teach-edit">
      <div className="chips" role="group" aria-label={t(lang, "Mẫu đồ thị", "Graph templates")}>
        {GRAPH_PRESETS.map((preset) => (
          <button key={preset.vi} type="button" onClick={() => onChange(preset.sim)}>{lang === "en" ? preset.en : preset.vi}</button>
        ))}
      </div>
      {value.exprs.map((expr, at) => (
        <div key={at} className="teach-option">
          <label className="teach-field">
            <span>{t(lang, `Hàm số ${at + 1}: y =`, `Function ${at + 1}: y =`)}</span>
            <input value={expr} maxLength={LIMITS.expr} spellCheck={false} onChange={(event) => setExprs(value.exprs.map((item, i) => (i === at ? event.target.value : item)))} />
          </label>
          {value.exprs.length > 1 ? <button type="button" className="text-btn" aria-label={t(lang, `Bỏ hàm số ${at + 1}`, `Remove function ${at + 1}`)} onClick={() => setExprs(value.exprs.filter((_, i) => i !== at))}>×</button> : null}
        </div>
      ))}
      {value.exprs.length < LIMITS.exprs ? <button type="button" className="text-btn" onClick={() => setExprs([...value.exprs, "x"])}>{t(lang, "Thêm hàm số", "Add a function")}</button> : null}
      <p className="lecture-note">{t(lang, "Biến là x. Tham số kéo được là a, b, c, d, m. Viết như trên giấy: 2x^2 - 3x + 1, a sin(bx), sqrt(x), abs(x), e^x, pi.", "The variable is x. Slider parameters are a, b, c, d, m. Write as on paper: 2x^2 - 3x + 1, a sin(bx), sqrt(x), abs(x), e^x, pi.")}</p>
      {used.map((name) => {
        const p = paramOf(name);
        return (
          <fieldset key={`${name}-${value.exprs.join("|")}`} className="teach-row">
            <legend>{t(lang, `Thanh trượt ${name}`, `Slider ${name}`)}</legend>
            <NumField label={t(lang, "Nhỏ nhất", "Min")} value={p.min} lang={lang} onChange={(min) => setParam({ ...p, min, value: Math.max(min, p.value) })} />
            <NumField label={t(lang, "Lớn nhất", "Max")} value={p.max} lang={lang} onChange={(max) => setParam({ ...p, max, value: Math.min(max, p.value) })} />
            <NumField label={t(lang, "Bước", "Step")} value={p.step} lang={lang} onChange={(step) => step > 0 && setParam({ ...p, step })} />
            <NumField label={t(lang, "Lúc đầu", "Start")} value={p.value} lang={lang} onChange={(v) => setParam({ ...p, value: Math.min(p.max, Math.max(p.min, v)) })} />
          </fieldset>
        );
      })}
      <fieldset className="teach-row" key={`view-${value.exprs.join("|")}`}>
        <legend>{t(lang, "Khung nhìn", "View")}</legend>
        <NumField label="x min" value={view[0]} lang={lang} onChange={(v) => setView(0, v)} />
        <NumField label="x max" value={view[1]} lang={lang} onChange={(v) => setView(1, v)} />
        <NumField label="y min" value={view[2]} lang={lang} onChange={(v) => setView(2, v)} />
        <NumField label="y max" value={view[3]} lang={lang} onChange={(v) => setView(3, v)} />
      </fieldset>
    </div>
  );
}

function TriangleBuilder({ value, onChange, lang }: Edit<TriangleSim>) {
  return (
    <div className="teach-edit">
      <fieldset className="chips">
        <legend>{t(lang, "Dựng thêm", "Also draw")}</legend>
        {TRIANGLE_LINES.map((name) => (
          <button key={name} type="button" aria-pressed={value.lines.includes(name)} onClick={() => onChange({ ...value, lines: toggle(value.lines, name) })}>{LINE_NAMES[name][lang === "en" ? 1 : 0]}</button>
        ))}
      </fieldset>
      <fieldset className="chips">
        <legend>{t(lang, "Hiện số đo", "Show measurements")}</legend>
        {TRIANGLE_MEASURES.map((name) => (
          <button key={name} type="button" aria-pressed={value.measures.includes(name)} onClick={() => onChange({ ...value, measures: toggle(value.measures, name) })}>{MEASURE_NAMES[name][lang === "en" ? 1 : 0]}</button>
        ))}
      </fieldset>
      <label className="class-check"><input type="checkbox" checked={value.drag} onChange={(event) => onChange({ ...value, drag: event.target.checked })} /><span>{t(lang, "Học sinh kéo được các đỉnh", "Students can drag the corners")}</span></label>
      <label className="class-check"><input type="checkbox" checked={value.grid} onChange={(event) => onChange({ ...value, grid: event.target.checked })} /><span>{t(lang, "Hiện lưới, đỉnh bám nửa ô", "Show the grid, corners snap to half squares")}</span></label>
      <p className="lecture-note">{t(lang, "Kéo đỉnh trong hình bên dưới để đặt vị trí ban đầu.", "Drag the corners in the figure below to set where they start.")}</p>
    </div>
  );
}

function ChanceBuilder({ value, onChange, lang }: Edit<ChanceSim>) {
  const rules: Array<[ChanceSim["rule"], string, string]> = value.setup === "die"
    ? [["eq", "Ra đúng mặt k", "Exactly k"], ["even", "Ra mặt chẵn", "Even face"], ["ge", "Ra mặt từ k trở lên", "k or more"]]
    : value.setup === "dice2"
      ? [["eq", "Tổng bằng k", "Total equals k"], ["ge", "Tổng từ k trở lên", "Total k or more"], ["double", "Hai mặt giống nhau", "A double"]]
      : [];
  const needsK = (value.setup === "die" && value.rule !== "even") || (value.setup === "dice2" && value.rule !== "double");
  return (
    <div className="teach-edit">
      <div className="teach-row">
        <label className="teach-field">
          <span>{t(lang, "Thí nghiệm", "Experiment")}</span>
          <select value={value.setup} onChange={(event) => {
            const setup = event.target.value as ChanceSim["setup"];
            onChange({ ...value, setup, rule: "eq", k: setup === "dice2" ? 7 : 6 });
          }}>
            {CHANCE_SETUPS.map((setup) => <option key={setup} value={setup}>{SETUP_NAMES[setup][lang === "en" ? 1 : 0]}</option>)}
          </select>
        </label>
        {rules.length ? (
          <label className="teach-field">
            <span>{t(lang, "Biến cố", "Event")}</span>
            <select value={value.rule} onChange={(event) => onChange({ ...value, rule: event.target.value as ChanceSim["rule"] })}>
              {rules.map(([id, vi, en]) => <option key={id} value={id}>{lang === "en" ? en : vi}</option>)}
            </select>
          </label>
        ) : null}
        {needsK ? (
          <label className="teach-field is-num">
            <span>k</span>
            <input type="number" min={value.setup === "dice2" ? 2 : 1} max={value.setup === "dice2" ? 12 : 6} value={value.k} onChange={(event) => onChange({ ...value, k: Number(event.target.value) || value.k })} />
          </label>
        ) : null}
        {value.setup === "urn" ? (
          <>
            <label className="teach-field is-num"><span>{t(lang, "Bi đỏ", "Red")}</span><input type="number" min={0} max={20} value={value.red} onChange={(event) => onChange({ ...value, red: Math.max(0, Math.min(20, Number(event.target.value) || 0)) })} /></label>
            <label className="teach-field is-num"><span>{t(lang, "Bi xanh", "Blue")}</span><input type="number" min={0} max={20} value={value.blue} onChange={(event) => onChange({ ...value, blue: Math.max(0, Math.min(20, Number(event.target.value) || 0)) })} /></label>
            <label className="teach-field">
              <span>{t(lang, "Rút", "Draw")}</span>
              <select value={value.draws} onChange={(event) => onChange({ ...value, draws: event.target.value === "2" ? 2 : 1 })}>
                <option value="1">{t(lang, "1 viên (biến cố: bi đỏ)", "1 ball (event: red)")}</option>
                <option value="2">{t(lang, "2 viên không hoàn lại (biến cố: cả hai đỏ)", "2 balls, no replacement (event: both red)")}</option>
              </select>
            </label>
          </>
        ) : null}
      </div>
      <label className="class-check"><input type="checkbox" checked={value.theory} onChange={(event) => onChange({ ...value, theory: event.target.checked })} /><span>{t(lang, "Hiện xác suất lý thuyết (tắt khi muốn học sinh tự tính)", "Show the exact probability (turn off if students should work it out)")}</span></label>
    </div>
  );
}

/** Trình dựng mô phỏng: chọn mẫu, đặt tham số, xem ngay, rồi đặt câu hỏi kèm đáp số nếu muốn chấm. */
export function SimBuilder({ value, onChange, lang }: Edit<Extract<Block, { kind: "sim" }>>) {
  const sim = value.sim;
  const setSim = (next: Sim) => onChange({ ...value, sim: next });
  const templates: Array<[Sim["type"], string, string, Sim]> = [
    ["graph", "Đồ thị có thanh trượt", "Graph with sliders", GRAPH_PRESETS[0]!.sim],
    ["triangle", "Dựng hình tam giác", "Triangle construction", DEFAULT_TRIANGLE_SIM],
    ["chance", "Thí nghiệm xác suất", "Probability experiment", DEFAULT_CHANCE_SIM],
  ];
  return (
    <div className="teach-edit">
      <div className="chips" role="group" aria-label={t(lang, "Mẫu mô phỏng", "Simulation template")}>
        {templates.map(([type, vi, en, start]) => (
          <button key={type} type="button" aria-pressed={sim.type === type} onClick={() => sim.type !== type && setSim(start)}>{lang === "en" ? en : vi}</button>
        ))}
      </div>
      <label className="teach-field">
        <span>{t(lang, "Tên mô phỏng", "Simulation title")}</span>
        <input value={value.title} maxLength={LIMITS.caption} onChange={(event) => onChange({ ...value, title: event.target.value })} />
      </label>
      {sim.type === "graph" ? <GraphBuilder value={sim} onChange={setSim} lang={lang} /> : null}
      {sim.type === "triangle" ? <TriangleBuilder value={sim} onChange={setSim} lang={lang} /> : null}
      {sim.type === "chance" ? <ChanceBuilder value={sim} onChange={setSim} lang={lang} /> : null}
      <div className="teach-live" aria-label={t(lang, "Xem thử mô phỏng", "Simulation preview")}>
        <SimView sim={sim} onSim={sim.type === "triangle" ? setSim : undefined} />
      </div>
      <label className="class-check">
        <input
          type="checkbox"
          checked={!!value.q}
          onChange={(event) => {
            if (event.target.checked) onChange({ ...value, q: { kind: "num", prompt: "", answer: 0, tol: 0, solution: "" } });
            else onChange({ kind: "sim", sim: value.sim, title: value.title });
          }}
        />
        <span>{t(lang, "Kèm câu hỏi điền số để chấm", "Add a numeric question to mark")}</span>
      </label>
      {value.q ? <QuestionEditor value={value.q} lang={lang} onChange={(q) => q.kind === "num" && onChange({ ...value, q })} /> : null}
    </div>
  );
}
