import { useEffect, useState } from "react";
import { A } from "../lib/route.tsx";
import { useRoute } from "../lib/useRoute.ts";
import { t } from "../lib/text.ts";
import { openHash, encodeResult, MAX_NAME, type Opened } from "../teach/codec.ts";
import { scoreMaterial, type Response } from "../teach/grade.ts";
import { MaterialView } from "../teach/MaterialView.tsx";
import { newId, type Material } from "../teach/model.ts";
import { clearAttempt, loadAttempt, loadLibrary, saveAttempt, saveLibrary, upsertMaterial, type Attempt } from "../teach/store.ts";
import { bankAnswer, known, num } from "../teach/util.ts";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import "./classroom.css";

const readHash = () => (typeof location === "undefined" ? "" : location.hash);
const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/**
 * Trang mở tài liệu giáo viên tự soạn, từ đường dẫn chia sẻ hay đường dẫn giao bài. Tài liệu nằm
 * trong phần sau dấu # của đường dẫn; bài làm ở lại máy người làm.
 */
export function PhieuPage() {
  const lang = useLang();
  const [hash, setHash] = useState(readHash);
  const [opened, setOpened] = useState<Opened | null | "loading">("loading");
  useEffect(() => {
    const onHash = () => setHash(readHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  useEffect(() => {
    let live = true;
    setOpened("loading");
    void openHash(hash, known).then((read) => {
      if (live) setOpened(read);
    });
    return () => {
      live = false;
    };
  }, [hash]);
  const title = opened && opened !== "loading" ? opened.material.title : "";
  useEffect(() => {
    document.title = title ? `${title} · Bàn Toán` : t(lang, "Phiếu bài tập · Bàn Toán", "Worksheet · Bàn Toán");
  }, [title, lang]);

  if (opened === "loading") {
    return (
      <PageFrame kicker={t(lang, "Tài liệu thầy cô soạn", "Teacher-made material")} title={t(lang, "Đang mở…", "Opening…")}>
        <p role="status">{t(lang, "Đang đọc tài liệu trong đường dẫn.", "Reading the material in the link.")}</p>
      </PageFrame>
    );
  }
  if (!opened) {
    return (
      <PageFrame kicker={t(lang, "Tài liệu thầy cô soạn", "Teacher-made material")} title={t(lang, "Không mở được tài liệu", "This material won't open")}>
        <p>{t(lang, "Đường dẫn có thể bị cắt mất một đoạn khi chép. Hãy nhờ người gửi chép lại đường dẫn đầy đủ. Trình duyệt quá cũ cũng có thể không đọc được.", "The link may have been cut short when it was copied. Ask the sender for the full link again. A very old browser may also fail to read it.")}</p>
        <p><A className="practice-link" href="/soan-tai-lieu?tab=bai-giang">{t(lang, "Tự soạn một phiếu", "Make your own worksheet")}</A></p>
      </PageFrame>
    );
  }
  if (opened.mode === "share") return <Shared material={opened.material} />;
  return <Assigned key={opened.assignment} opened={opened} />;
}

function Shared({ material }: { material: Material }) {
  const lang = useLang();
  const { go } = useRoute();
  const [responses, setResponses] = useState<Record<number, Response>>({});
  const [total, setTotal] = useState<string>("");
  const copyToMine = () => {
    const library = loadLibrary(known);
    const id = library.materials.some((item) => item.id === material.id) ? newId() : material.id;
    if (!saveLibrary(upsertMaterial(library, { ...material, id, updated: Date.now() }))) {
      window.alert(t(lang, "Máy không lưu được, có thể vì đầy bộ nhớ.", "This device could not save, perhaps because storage is full."));
      return;
    }
    go("/soan-tai-lieu?tab=bai-giang");
  };
  const graded = scoreMaterial(material, [], bankAnswer).max;
  return (
    <PageFrame kicker={t(lang, "Tài liệu thầy cô soạn", "Teacher-made material")} title={material.title || t(lang, "Tài liệu", "Material")}>
      {material.grade ? <p className="lecture-note">{t(lang, `Lớp ${material.grade}`, `Grade ${material.grade}`)}</p> : null}
      <MaterialView material={material} responses={responses} onRespond={(gi, value) => setResponses((old) => ({ ...old, [gi]: value }))} feedback="self" />
      {graded ? (
        <p className="class-actions">
          <button type="button" className="primary" onClick={() => {
            const score = scoreMaterial(material, Array.from({ length: graded }, (_, i) => responses[i] ?? null), bankAnswer);
            setTotal(t(lang, `Bạn được ${num(lang, score.score)}/${score.max}, tức ${num(lang, score.ten)} điểm thang 10.`, `You scored ${num(lang, score.score)}/${score.max}, which is ${num(lang, score.ten)} out of 10.`));
          }}>{t(lang, "Xem điểm cả bài", "See my total")}</button>
          {total ? <span role="status">{total}</span> : null}
        </p>
      ) : null}
      <section className="class-privacy">
        <p>{t(lang, "Bài làm chỉ nằm trên máy này. Là giáo viên? Chép tài liệu về máy mình để sửa, in hoặc giao cho lớp.", "Your answers stay on this device. A teacher? Copy this material to your device to edit, print or assign it.")}</p>
        <p className="class-actions"><button type="button" onClick={copyToMine}>{t(lang, "Chép về máy để sửa", "Copy to edit")}</button></p>
      </section>
    </PageFrame>
  );
}

function Assigned({ opened }: { opened: Extract<Opened, { mode: "assign" }> }) {
  const lang = useLang();
  const { material, assignment, due, reveal } = opened;
  const graded = scoreMaterial(material, [], bankAnswer).max;
  const [attempt, setAttempt] = useState<Attempt | null>(() => loadAttempt(assignment));
  const [name, setName] = useState(attempt?.name ?? "");
  const [now, setNow] = useState(() => Date.now());
  const [note, setNote] = useState("");
  const done = !!attempt?.code;
  useEffect(() => {
    if (!attempt || done) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [attempt, done]);
  const store = (next: Attempt) => {
    setAttempt(next);
    saveAttempt(assignment, next);
  };
  const head = (
    <p className="lecture-note">
      {material.grade ? t(lang, `Lớp ${material.grade} · `, `Grade ${material.grade} · `) : ""}
      {t(lang, `${graded} câu`, `${graded} questions`)}
      {due ? t(lang, ` · hạn nộp ${due.split("-").reverse().join("/")}`, ` · due ${due}`) : ""}
    </p>
  );
  const kicker = t(lang, "Bài thầy cô giao", "Set by your teacher");
  const titleText = material.title || t(lang, "Phiếu bài tập", "Worksheet");

  if (!attempt) {
    const start = () => {
      const clean = name.trim();
      if (clean) store({ name: clean.slice(0, MAX_NAME), responses: {}, startedAt: Date.now() });
    };
    return (
      <PageFrame kicker={kicker} title={titleText}>
        {head}
        <form className="class-start tool-card" onSubmit={(event) => { event.preventDefault(); start(); }}>
          <label>
            <span>{t(lang, "Tên của bạn, như thầy cô dặn (tên gọi hoặc số thứ tự)", "Your name as your teacher asked (first name or class number)")}</span>
            <input value={name} maxLength={MAX_NAME} autoComplete="off" onChange={(event) => setName(event.target.value)} />
          </label>
          <button type="submit" className="primary" disabled={!name.trim()}>{t(lang, "Bắt đầu làm bài", "Start")}</button>
          <p className="lecture-note">{t(lang, "Bài làm chỉ lưu trên máy này. Bàn Toán không gửi tên hay bài làm của bạn đi đâu. Khi nộp, bạn nhận một mã để tự gửi cho thầy cô.", "Your work stays on this device. Bàn Toán sends your name and answers nowhere. When you submit you get a code to send to your teacher yourself.")}</p>
        </form>
      </PageFrame>
    );
  }

  const responses = attempt.responses as Record<number, Response>;
  const list = Array.from({ length: graded }, (_, i) => responses[i] ?? null);
  const answered = list.filter((value) => value !== null && value !== "" && !(typeof value === "string" && !/[ĐS]/.test(value))).length;
  const seconds = attempt.seconds ?? Math.max(0, Math.round((now - attempt.startedAt) / 1000));
  const submit = () => {
    const missing = graded - answered;
    if (missing > 0 && !window.confirm(t(lang, `Còn ${missing} câu chưa làm. Vẫn nộp bài?`, `${missing} questions are blank. Submit anyway?`))) return;
    const finished = Date.now();
    const used = Math.max(0, Math.round((finished - attempt.startedAt) / 1000));
    const code = encodeResult({ assignment, name: attempt.name, responses: list, seconds: used, at: finished });
    store({ ...attempt, code, seconds: used });
  };
  const copy = async () => {
    if (!attempt.code) return;
    try {
      await navigator.clipboard.writeText(attempt.code);
      setNote(t(lang, "Đã chép mã. Dán vào tin nhắn gửi thầy cô.", "Code copied. Paste it into a message to your teacher."));
    } catch {
      setNote(t(lang, "Trình duyệt không cho chép. Bạn hãy chọn mã bên dưới rồi chép tay.", "The browser blocked copying. Select the code below and copy it yourself."));
    }
  };
  const restart = () => {
    if (!window.confirm(t(lang, "Làm lại từ đầu? Mã cũ vẫn dùng được nếu bạn đã gửi.", "Start over? An old code you already sent still works."))) return;
    clearAttempt(assignment);
    setAttempt(null);
  };
  const score = reveal ? scoreMaterial(material, list, bankAnswer) : null;

  return (
    <PageFrame kicker={kicker} title={titleText}>
      {head}
      <div className="thpt-exambar" role="status">
        <b>{attempt.name}</b>
        <span>{t(lang, `Đã làm ${answered}/${graded}`, `Answered ${answered}/${graded}`)}</span>
        <span>{t(lang, `Thời gian ${clock(seconds)}`, `Time ${clock(seconds)}`)}</span>
      </div>
      {done ? (
        <section className="class-done tool-card" aria-labelledby="phieu-done">
          <h2 id="phieu-done">{t(lang, "Đã nộp. Gửi mã này cho thầy cô", "Submitted. Send this code to your teacher")}</h2>
          {score ? <p>{t(lang, `Bạn được ${num(lang, score.score)}/${score.max}, tức ${num(lang, score.ten)} điểm thang 10.`, `You scored ${num(lang, score.score)}/${score.max}, which is ${num(lang, score.ten)} out of 10.`)}</p> : null}
          <textarea className="class-code" readOnly rows={3} value={attempt.code} aria-label={t(lang, "Mã kết quả", "Result code")} onFocus={(event) => event.currentTarget.select()} />
          <p className="class-actions">
            <button type="button" className="primary" onClick={() => void copy()}>{t(lang, "Chép mã kết quả", "Copy the result code")}</button>
            <button type="button" onClick={restart}>{t(lang, "Làm lại từ đầu", "Start over")}</button>
          </p>
          {note ? <p role="status" className="class-note">{note}</p> : null}
        </section>
      ) : null}
      <MaterialView
        material={material}
        responses={responses}
        onRespond={done ? undefined : (gi, value) => store({ ...attempt, responses: { ...attempt.responses, [gi]: value } })}
        feedback={done && reveal ? "reveal" : "hidden"}
      />
      {!done ? (
        <p className="class-actions">
          <button type="button" className="primary" onClick={submit}>{t(lang, "Nộp bài và lấy mã", "Submit and get the code")}</button>
        </p>
      ) : null}
    </PageFrame>
  );
}
