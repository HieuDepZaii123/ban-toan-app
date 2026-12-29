import { useEffect, useMemo, useState } from "react";
import { bankById, questionsFor } from "../classroom/bank.ts";
import { downloadBytes } from "../docs/download.ts";
import { gradeDangs } from "../grades/dangTable.ts";
import type { Lang } from "../lib/math.ts";
import { t } from "../lib/text.ts";
import { simulationFor, simulations, titleFor } from "../simulations/catalog.ts";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { BankPreview, GRAPH_PRESETS, ImageEditor, LibEditor, QuestionEditor, SimBuilder, TextEditor } from "./BlockEditors.tsx";
import { shareHash } from "./codec.ts";
import { MaterialView } from "./MaterialView.tsx";
import { cleanMaterial, emptyMaterial, LIMITS, newId, type Block, type Material } from "./model.ts";
import { AssignPanel } from "./Results.tsx";
import { loadLibrary, removeMaterial, saveLibrary, upsertMaterial, type Library } from "./store.ts";
import { materialToDoc } from "./toDoc.ts";
import type { Response } from "./grade.ts";
import { known } from "./util.ts";
import "./teach.css";


const KIND_NAMES: Record<Block["kind"] | "choice" | "tf" | "num", [string, string]> = {
  text: ["Đoạn chữ", "Text"],
  image: ["Ảnh", "Image"],
  q: ["Câu hỏi", "Question"],
  choice: ["Câu trắc nghiệm", "Multiple choice"],
  tf: ["Câu đúng/sai", "True/false"],
  num: ["Câu điền số", "Numeric answer"],
  bank: ["Câu có sẵn", "Bank question"],
  sim: ["Mô phỏng tự dựng", "Built simulation"],
  lib: ["Mô phỏng có sẵn", "Ready-made simulation"],
};

function blockName(block: Block, lang: Lang): string {
  const key = block.kind === "q" ? block.q.kind : block.kind;
  return KIND_NAMES[key][lang === "en" ? 1 : 0];
}

function newBlock(kind: "text" | "image" | "choice" | "tf" | "num" | "sim" | "lib"): Block {
  if (kind === "text") return { kind: "text", text: "" };
  if (kind === "image") return { kind: "image", src: "", caption: "" };
  if (kind === "choice") return { kind: "q", q: { kind: "choice", prompt: "", options: ["", "", "", ""], answer: 0, solution: "" } };
  if (kind === "tf") return { kind: "q", q: { kind: "tf", prompt: "", statements: ["", "", "", ""], answers: [true, false, true, false], solution: "" } };
  if (kind === "num") return { kind: "q", q: { kind: "num", prompt: "", answer: 0, tol: 0, solution: "" } };
  if (kind === "lib") return { kind: "lib", id: simulations[0]?.id ?? "coins" };
  return { kind: "sim", sim: GRAPH_PRESETS[0]!.sim, title: "" };
}

/** Một mẫu nhỏ để giáo viên thấy ngay mọi loại khối. */
function starter(lang: Lang): Material {
  const m = emptyMaterial();
  return {
    ...m,
    title: t(lang, "Phiếu: Hàm số bậc hai", "Worksheet: quadratic functions"),
    grade: 10,
    blocks: [
      { kind: "text", text: t(lang, "## Khởi động\nKéo các thanh trượt $a$, $b$, $c$ và quan sát parabol $y = ax^2 + bx + c$ thay đổi thế nào.", "## Warm-up\nMove the sliders $a$, $b$, $c$ and watch how the parabola $y = ax^2 + bx + c$ changes.") },
      { kind: "sim", title: t(lang, "Parabol có thanh trượt", "Parabola with sliders"), sim: GRAPH_PRESETS[0]!.sim, q: { kind: "num", prompt: t(lang, "Với $a = 1$, $b = -2$, $c = -3$, đỉnh parabol có hoành độ bằng bao nhiêu?", "With $a = 1$, $b = -2$, $c = -3$, what is the x-coordinate of the vertex?"), answer: 1, tol: 0, solution: "$x = -\\dfrac{b}{2a} = 1$." } },
      { kind: "q", q: { kind: "choice", prompt: t(lang, "Parabol $y = -x^2 + 4x$ có bề lõm", "The parabola $y = -x^2 + 4x$ opens"), options: [t(lang, "hướng xuống", "downward"), t(lang, "hướng lên", "upward"), t(lang, "sang phải", "to the right"), t(lang, "sang trái", "to the left")], answer: 0, solution: t(lang, "Hệ số $a = -1 < 0$ nên bề lõm hướng xuống.", "$a = -1 < 0$, so it opens downward.") } },
      { kind: "q", q: { kind: "tf", prompt: t(lang, "Cho hàm số $y = x^2 - 4x + 3$.", "Let $y = x^2 - 4x + 3$."), statements: [t(lang, "Đồ thị cắt trục tung tại điểm $(0; 3)$.", "The graph meets the y-axis at $(0, 3)$."), t(lang, "Đỉnh là $(2; -1)$.", "The vertex is $(2, -1)$."), t(lang, "Hàm số đồng biến trên $(-\\infty; 2)$.", "It increases on $(-\\infty, 2)$."), t(lang, "Phương trình $y = 0$ có hai nghiệm $1$ và $3$.", "$y = 0$ has roots $1$ and $3$.")], answers: [true, true, false, true], solution: t(lang, "$a > 0$ nên hàm số nghịch biến trên $(-\\infty; 2)$.", "$a > 0$, so it decreases on $(-\\infty, 2)$.") } },
    ],
  };
}

export function TeachEditor() {
  const lang = useLang();
  const [library, setLibrary] = useState<Library>(() => loadLibrary(known));
  const [currentId, setCurrentId] = useState<string>(() => library.materials[0]?.id ?? "");
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(true);
  const [preview, setPreview] = useState(false);
  const [picker, setPicker] = useState(false);
  const [shareLink, setShareLink] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const material = library.materials.find((item) => item.id === currentId) ?? null;

  const commit = (next: Library) => {
    setLibrary(next);
    const ok = saveLibrary(next);
    setSaved(ok);
    if (!ok) setNote(t(lang, "Máy không lưu được, có thể vì đầy bộ nhớ (ảnh lớn). Hãy tải tệp về để giữ bản này.", "This device could not save, probably because storage is full (large images). Download the file to keep this version."));
  };
  const change = (next: Material) => {
    commit(upsertMaterial(library, { ...next, updated: Date.now() }));
    setShareLink("");
  };
  const setBlocks = (blocks: Block[]) => material && change({ ...material, blocks });
  const updateBlock = (at: number, block: Block) => material && setBlocks(material.blocks.map((item, i) => (i === at ? block : item)));
  const addBlocks = (blocks: Block[]) => material && setBlocks([...material.blocks, ...blocks].slice(0, LIMITS.blocks));
  const move = (at: number, by: number) => {
    if (!material) return;
    const blocks = [...material.blocks];
    const to = at + by;
    if (to < 0 || to >= blocks.length) return;
    [blocks[at], blocks[to]] = [blocks[to]!, blocks[at]!];
    setBlocks(blocks);
  };

  const startNew = (from?: Material) => {
    const next = from ?? emptyMaterial();
    commit(upsertMaterial(library, next));
    setCurrentId(next.id);
    setPreview(false);
    setShareLink("");
    setConfirmDelete(false);
  };

  const openFile = async (file: File) => {
    try {
      const raw: unknown = JSON.parse(await file.text());
      const read = cleanMaterial(raw, known.bank, known.lib);
      if (!read) throw new Error("bad");
      startNew({ ...read, id: library.materials.some((item) => item.id === read.id) ? newId() : read.id, updated: Date.now() });
      setNote(t(lang, `Đã mở "${read.title || "tài liệu"}".`, `Opened "${read.title || "material"}".`));
    } catch {
      setNote(t(lang, "Tệp này không phải tài liệu Bàn Toán.", "This file is not a Bàn Toán material."));
    }
  };

  const download = () => {
    if (!material) return;
    downloadBytes(new TextEncoder().encode(JSON.stringify(material, null, 1)), `${material.title || "tai-lieu"}.bantoan.json`, "application/json");
    setNote(t(lang, "Đã tải tệp. Mở lại bằng nút Mở tệp, trên máy này hay máy khác.", "File downloaded. Open it again with Open file, here or on another device."));
  };

  const exportAs = async (kind: "pdf" | "docx", withKey: boolean) => {
    if (!material) return;
    try {
      const source = materialToDoc(material, (id) => bankById.get(id), withKey, (id) => (simulationFor(id) ? titleFor(id as never, lang) : id));
      const { exportDoc } = await import("../docs/exportFile.ts");
      const name = withKey ? "dap-an" : "phieu";
      await exportDoc(kind, source, `ban-toan-${name}`);
      setNote(t(lang, `Đã tải ${kind.toUpperCase()}. Mô phỏng in ra thành hình tĩnh ở giá trị đang đặt.`, `${kind.toUpperCase()} downloaded. Simulations print as still figures at their current values.`));
    } catch {
      setNote(t(lang, "Không tạo được tệp.", "Could not make the file."));
    }
  };

  const makeShare = async () => {
    if (!material) return;
    const link = `${window.location.origin}/phieu${await shareHash(material)}`;
    setShareLink(link);
    try {
      await navigator.clipboard.writeText(link);
      setNote(t(lang, "Đã chép đường dẫn chia sẻ. Đường dẫn có cả đáp án, hợp cho đồng nghiệp hoặc cho học sinh tự ôn.", "Share link copied. It includes the answers, so it suits colleagues or self-study."));
    } catch {
      setNote(t(lang, "Đường dẫn ở ô bên dưới. Chọn rồi chép tay.", "The link is in the box below. Select it and copy it yourself."));
    }
  };

  if (!material) {
    return (
      <section className="teach-empty tool-card" aria-labelledby="teach-start">
        <h2 id="teach-start">{t(lang, "Soạn bài giảng, phiếu bài tập và mô phỏng", "Build lessons, worksheets and simulations")}</h2>
        <p>{t(lang, "Ghép đoạn chữ có công thức, ảnh, câu hỏi tự chấm, câu có sẵn của Bàn Toán và mô phỏng kéo thả. Xem như học sinh, in ra, chia sẻ đường dẫn hoặc giao cho lớp. Không cần tài khoản: mọi thứ lưu trên máy này và tải về được thành tệp.", "Combine text with formulas, images, self-marking questions, Bàn Toán bank questions and interactive simulations. Preview as a student, print, share a link or assign to a class. No account needed: everything stays on this device and can be downloaded as a file.")}</p>
        <p className="class-actions">
          <button type="button" className="primary" onClick={() => startNew(starter(lang))}>{t(lang, "Bắt đầu từ phiếu mẫu", "Start from a sample worksheet")}</button>
          <button type="button" onClick={() => startNew()}>{t(lang, "Trang trống", "Blank page")}</button>
          <OpenFile lang={lang} onFile={(file) => void openFile(file)} />
        </p>
        {note ? <p className="class-note" role="status">{note}</p> : null}
      </section>
    );
  }

  const gradedCount = material.blocks.filter((block) => block.kind === "q" || block.kind === "bank" || (block.kind === "sim" && block.q)).length;

  return (
    <div className="teach-editor">
      <div className="teach-bar tool-card">
        <label className="teach-field">
          <span>{t(lang, "Tài liệu trên máy này", "Materials on this device")}</span>
          <select value={material.id} onChange={(event) => { setCurrentId(event.target.value); setPreview(false); setShareLink(""); setConfirmDelete(false); }}>
            {library.materials.map((item) => <option key={item.id} value={item.id}>{item.title || t(lang, "(chưa đặt tên)", "(untitled)")}</option>)}
          </select>
        </label>
        <p className="class-actions">
          <button type="button" onClick={() => startNew()}>{t(lang, "Tài liệu mới", "New")}</button>
          <button type="button" onClick={() => startNew({ ...material, id: newId(), title: `${material.title} (${t(lang, "bản sao", "copy")})`.slice(0, LIMITS.title), updated: Date.now() })}>{t(lang, "Nhân bản", "Duplicate")}</button>
          <OpenFile lang={lang} onFile={(file) => void openFile(file)} />
          <button type="button" onClick={download}>{t(lang, "Tải tệp", "Download file")}</button>
          {confirmDelete ? (
            <span role="group" aria-label={t(lang, "Xác nhận xóa tài liệu", "Confirm deleting the material")} className="class-actions">
              <button type="button" className="danger" onClick={() => {
                const next = removeMaterial(library, material.id);
                commit(next);
                setCurrentId(next.materials[0]?.id ?? "");
                setConfirmDelete(false);
              }}>{t(lang, "Xóa hẳn", "Delete it")}</button>
              <button type="button" onClick={() => setConfirmDelete(false)}>{t(lang, "Giữ lại", "Keep")}</button>
            </span>
          ) : <button type="button" className="danger" onClick={() => setConfirmDelete(true)}>{t(lang, "Xóa tài liệu", "Delete")}</button>}
        </p>
        <p className="lecture-note" role="status">{note || (saved ? t(lang, "Tự lưu trên máy này sau mỗi lần sửa.", "Saved on this device after every change.") : t(lang, "Chưa lưu được.", "Not saved."))}</p>
      </div>

      <div className="teach-row">
        <label className="teach-field is-wide">
          <span>{t(lang, "Tên tài liệu", "Title")}</span>
          <input value={material.title} maxLength={LIMITS.title} onChange={(event) => change({ ...material, title: event.target.value })} />
        </label>
        <label className="teach-field">
          <span>{t(lang, "Lớp", "Grade")}</span>
          <select value={material.grade} onChange={(event) => change({ ...material, grade: Number(event.target.value) })}>
            <option value={0}>{t(lang, "Không ghi", "None")}</option>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((grade) => <option key={grade} value={grade}>{t(lang, `Lớp ${grade}`, `Grade ${grade}`)}</option>)}
          </select>
        </label>
      </div>

      <div className="read-switch" role="group" aria-label={t(lang, "Chế độ", "Mode")}>
        <button type="button" aria-pressed={!preview} onClick={() => setPreview(false)}>{t(lang, "Soạn", "Edit")}</button>
        <button type="button" aria-pressed={preview} onClick={() => setPreview(true)}>{t(lang, "Xem như học sinh", "Preview as a student")}</button>
      </div>

      {preview ? (
        <PreviewPane material={material} />
      ) : (
        <>
          <ol className="teach-blocks">
            {material.blocks.map((block, at) => (
              <li key={at} className="tool-card teach-block">
                <div className="teach-block-head">
                  <b>{at + 1}. {blockName(block, lang)}</b>
                  <span className="class-actions">
                    <button type="button" disabled={at === 0} aria-label={t(lang, `Đưa khối ${at + 1} lên`, `Move block ${at + 1} up`)} onClick={() => move(at, -1)}>↑</button>
                    <button type="button" disabled={at === material.blocks.length - 1} aria-label={t(lang, `Đưa khối ${at + 1} xuống`, `Move block ${at + 1} down`)} onClick={() => move(at, 1)}>↓</button>
                    <button type="button" className="danger" aria-label={t(lang, `Bỏ khối ${at + 1}`, `Remove block ${at + 1}`)} onClick={() => setBlocks(material.blocks.filter((_, i) => i !== at))}>{t(lang, "Bỏ", "Remove")}</button>
                  </span>
                </div>
                <BlockEditor block={block} onChange={(next) => updateBlock(at, next)} lang={lang} />
              </li>
            ))}
          </ol>
          {material.blocks.length === 0 ? <p className="lecture-note">{t(lang, "Chưa có khối nào. Thêm khối đầu tiên bên dưới.", "No blocks yet. Add the first one below.")}</p> : null}
          {material.blocks.length < LIMITS.blocks ? (
            <div className="teach-add tool-card">
              <b>{t(lang, "Thêm khối", "Add a block")}</b>
              <div className="chips">
                {(["text", "image", "choice", "tf", "num", "sim", "lib"] as const).map((kind) => (
                  <button key={kind} type="button" onClick={() => addBlocks([newBlock(kind)])}>{KIND_NAMES[kind][lang === "en" ? 1 : 0]}</button>
                ))}
                <button type="button" aria-expanded={picker} onClick={() => setPicker(!picker)}>{t(lang, "Câu có sẵn trong ngân hàng", "Questions from the bank")}</button>
              </div>
              {picker ? <BankPicker lang={lang} defaultGrade={material.grade || 6} onAdd={(ids) => { addBlocks(ids.map((id) => ({ kind: "bank", id }))); setPicker(false); }} /> : null}
            </div>
          ) : null}
        </>
      )}

      <section className="tool-card teach-share" aria-labelledby="teach-share">
        <h2 id="teach-share">{t(lang, "In, chia sẻ và giao bài", "Print, share and assign")}</h2>
        <p className="lecture-note">{t(lang, `${material.blocks.length} khối, ${gradedCount} câu được chấm.`, `${material.blocks.length} blocks, ${gradedCount} marked questions.`)}</p>
        <p className="class-actions">
          <button type="button" onClick={() => void exportAs("pdf", false)}>{t(lang, "Phiếu PDF", "Worksheet PDF")}</button>
          <button type="button" onClick={() => void exportAs("docx", false)}>{t(lang, "Phiếu Word", "Worksheet Word")}</button>
          <button type="button" onClick={() => void exportAs("pdf", true)}>{t(lang, "PDF kèm đáp án", "PDF with answers")}</button>
          <button type="button" disabled={material.blocks.length === 0} onClick={() => void makeShare()}>{t(lang, "Chép đường dẫn chia sẻ", "Copy a share link")}</button>
        </p>
        {shareLink ? <textarea className="class-link" readOnly rows={2} value={shareLink} aria-label={t(lang, "Đường dẫn chia sẻ", "Share link")} onFocus={(event) => event.currentTarget.select()} /> : null}
        <p className="lecture-note">{t(lang, "Đường dẫn chia sẻ có cả đáp án: người mở tự kiểm tra từng câu và có thể chép về máy mình để sửa. Để chấm điểm cả lớp, dùng Giao cho lớp bên dưới.", "A share link carries the answers: whoever opens it checks each question and can copy it to their own device to edit. To mark a whole class, use Assign to a class below.")}</p>
      </section>

      <AssignPanel material={material} library={library} onLibrary={commit} lang={lang} />
    </div>
  );
}

function OpenFile({ lang, onFile }: { lang: Lang; onFile: (file: File) => void }) {
  return (
    <label className="teach-file">
      <span>{t(lang, "Mở tệp", "Open file")}</span>
      <input type="file" accept=".json,application/json" onChange={(event) => {
        const file = event.target.files?.[0];
        if (file) onFile(file);
        event.target.value = "";
      }} />
    </label>
  );
}

function BlockEditor({ block, onChange, lang }: { block: Block; onChange: (next: Block) => void; lang: Lang }) {
  if (block.kind === "text") return <TextEditor value={block.text} onChange={(text) => onChange({ kind: "text", text })} lang={lang} />;
  if (block.kind === "image") return <ImageEditor value={block} onChange={(next) => onChange({ kind: "image", ...next })} lang={lang} />;
  if (block.kind === "q") return <QuestionEditor value={block.q} onChange={(q) => onChange({ kind: "q", q })} lang={lang} />;
  if (block.kind === "bank") return <BankPreview id={block.id} lang={lang} />;
  if (block.kind === "lib") return <LibEditor value={block.id} onChange={(id) => onChange({ kind: "lib", id })} lang={lang} />;
  return <SimBuilder value={block} onChange={onChange} lang={lang} />;
}

function PreviewPane({ material }: { material: Material }) {
  const [responses, setResponses] = useState<Record<number, Response>>({});
  return <MaterialView material={material} responses={responses} onRespond={(gi, value) => setResponses((old) => ({ ...old, [gi]: value }))} feedback="self" />;
}

function BankPicker({ lang, defaultGrade, onAdd }: { lang: Lang; defaultGrade: number; onAdd: (ids: string[]) => void }) {
  const [grade, setGrade] = useState(defaultGrade);
  const [dang, setDang] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [limit, setLimit] = useState(12);
  const options = gradeDangs(grade);
  const pool = useMemo(() => questionsFor(grade, dang ? [dang] : []), [grade, dang]);
  useEffect(() => setLimit(12), [grade, dang]);
  return (
    <div className="teach-picker">
      <div className="teach-row">
        <label className="teach-field">
          <span>{t(lang, "Lớp", "Grade")}</span>
          <select value={grade} onChange={(event) => { setGrade(Number(event.target.value)); setDang(""); }}>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((g) => <option key={g} value={g}>{t(lang, `Lớp ${g}`, `Grade ${g}`)}</option>)}
          </select>
        </label>
        <label className="teach-field is-wide">
          <span>{t(lang, "Dạng bài", "Question type")}</span>
          <select value={dang} onChange={(event) => setDang(event.target.value)}>
            <option value="">{t(lang, "Mọi dạng", "All types")}</option>
            {options.map((item) => <option key={item.id} value={item.id}>{lang === "en" ? item.en : item.vi}</option>)}
          </select>
        </label>
      </div>
      <p className="lecture-note">{t(lang, `${pool.length} câu. Chọn câu muốn thêm.`, `${pool.length} questions. Pick the ones to add.`)}</p>
      <ul className="teach-pool">
        {pool.slice(0, limit).map((item) => (
          <li key={item.id}>
            <label className="class-check">
              <input type="checkbox" checked={picked.includes(item.id)} onChange={() => setPicked(picked.includes(item.id) ? picked.filter((id) => id !== item.id) : [...picked, item.id])} />
              <span><MathText text={item.prompt} /></span>
            </label>
          </li>
        ))}
      </ul>
      {pool.length > limit ? <button type="button" className="text-btn" onClick={() => setLimit(limit + 24)}>{t(lang, "Xem thêm câu", "Show more")}</button> : null}
      <p className="class-actions">
        <button type="button" className="primary" disabled={!picked.length} onClick={() => onAdd(picked)}>{t(lang, `Thêm ${picked.length} câu`, `Add ${picked.length}`)}</button>
      </p>
    </div>
  );
}

