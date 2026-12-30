import "./tutorLayout.css";
import { DocumentReview } from "./DocumentReview.tsx";
import { acceptedDocuments, isDocument } from "./documentReader.ts";
import { localReply } from "./localTutor.ts";
import { safetyReply, shareableTurns } from "./safety.ts";
import { useEffect, useRef, useState } from "react";
import { routePath } from "../lib/langPath.ts";
import { A } from "../lib/route.tsx";
import { useRoute } from "../lib/useRoute.ts";
import { t } from "../lib/text.ts";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { ChatText } from "./ChatText.tsx";
import { mockTutor } from "./mock.ts";
import { deviceId } from "../lib/device.ts";
import { parentModeOn, useParentMode } from "../parent/parentMode.ts";
import { canUseCamera, thumbnail } from "./photo.ts";
import { saveImage } from "./saveImage.ts";
import { PhotoStudio, type StudioStart } from "./PhotoStudio.tsx";
import { usePremium } from "../premium/license.ts";
import { track } from "../lib/usage.ts";
import { appliedExamples } from "./appliedExamples.ts";
import { TOPIC_QUICK, topicById } from "./tutorCopy.ts";
import { useSlice } from "../lib/store.ts";
import { skills, topics, type Skill } from "./adaptiveTasks.ts";
import { nextStep, roadmap, similarSkill } from "./learningPath.ts";
import { coach, commands, defaults, loadProfile, recommend, storageKey, type Round, type Profile, type Action } from "./personalCoach.ts";

type Turn = { role: "user" | "assistant"; content: string; private?: boolean };
type TutorMode = "hint" | "solve" | "check";
type ChatState = {
  transcription?: string;
  reply?: string;
  text?: string;
  message?: string;
  mode?: "live" | "demo" | "math";
  remaining?: number;
  limit?: number;
  premium?: boolean;
  error?: string;
};

const offline = import.meta.env.VITE_TUTOR_ONLINE !== "true";
const HISTORY = offline ? "ban-toan-chat-private" : "ban-toan-chat";
const SESSION = "ban-toan-chat-session";
const LICENSE = "ban-toan-license";
const URL_KEY = "bt-ask-url";
const MOCK_KEY = "bt-ask-mock";
/** The server-connection panel (sample mode, custom API URL) is a developer tool, not for students. */
const DEV_TOOLS = import.meta.env.DEV;
const LOCAL_LIMIT = 8;

const QUICK = ["Phân số là gì?", "Giải 2x + 3 = 11", "Đạo hàm là gì?"];
const QUICK_EN = ["What is a fraction?", "Solve 2x + 3 = 11", "What is a derivative?"];

function sheetId(path: string): string {
  if (!path.startsWith("/t/")) return "";
  try {
    return decodeURIComponent(path.slice(3).split("/")[0] ?? "");
  } catch {
    return "";
  }
}

function sessionId(): string {
  const saved = sessionStorage.getItem(SESSION);
  if (saved) return saved;
  const next = crypto.randomUUID();
  sessionStorage.setItem(SESSION, next);
  return next;
}

function dayKey(): string {
  const now = new Date();
  return `bt-ask-${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
}

function usedToday(): number {
  try { return Number(localStorage.getItem(dayKey())) || 0; } catch { return 0; }
}

function bumpToday(): void {
  try { localStorage.setItem(dayKey(), String(usedToday() + 1)); } catch { /* ignore */ }
}

function loadHistory(): Turn[] {
  try {
    const raw = localStorage.getItem(HISTORY) || sessionStorage.getItem(HISTORY) || "[]";
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return shareableTurns(parsed.flatMap((item) => {
      if (!item || typeof item !== "object") return [];
      const row = item as { role?: string; content?: string };
      if ((row.role !== "user" && row.role !== "assistant") || typeof row.content !== "string") return [];
      const role: Turn["role"] = row.role === "assistant" ? "assistant" : "user";
      return [{ role, content: row.content }];
    })).slice(-12);
  } catch {
    return [];
  }
}

export function ChatPanel({ onClose, question }: { onClose: () => void; question?: {text:string;guide?:boolean} | undefined }) {
  const lang = useLang();
  const { path } = useRoute();
  const studying = topicById(sheetId(routePath(path)));
  const examples = studying && lang === "vi" ? TOPIC_QUICK[studying.id] : (lang === "en" ? QUICK_EN : QUICK);
  const [turns, setTurns] = useState<Turn[]>(loadHistory);
  const [questionDraft, setQuestionDraft] = useState("");
  const [practiceDraft, setPracticeDraft] = useState("");
  const [review,setReview]=useState<{image:string;checked:string|null}|null>(null);
  const reviewing=!!review;
  const pending=!!review && (review.checked!==questionDraft || !questionDraft.trim() || questionDraft.length>1500);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const [premiumAsk, setPremiumAsk] = useState(false);
  const [meta, setMeta] = useState<ChatState>({});
  const [url, setUrl] = useState(() => {
    if (!DEV_TOOLS) return "";
    try { return localStorage.getItem(URL_KEY) || ""; } catch { return ""; }
  });
  const [mock, setMock] = useState(() => {
    if (!DEV_TOOLS) return false;
    try { return localStorage.getItem(MOCK_KEY) === "1"; } catch { return false; }
  });
  const [localLeft, setLocalLeft] = useState(() => Math.max(0, LOCAL_LIMIT - usedToday()));
  const [tutorMode, setTutorMode] = useState<TutorMode>("hint");
  const [activity, setActivity] = useState("ask");
  const activities = [
    ["ask", "Trả lời câu hỏi", "Questions and answers"],
    ["guide", "Cùng giải từng bước", "Guide me step by step"],
    ["practice", "Luyện bài tương tự", "Guided practice"],
    ["lesson", "Giảng bài", "Teach a lesson"],
    ["assess", "Đánh giá khả năng", "Assess understanding"],
    ["plan", "Lộ trình phù hợp", "Personal study plan"],
  ] as const;
  const selected = activities.find(a => a[0] === activity)!;
  const quick = activity === "guide" ? ["3x − 7 = 8", "x² − 5x + 6 = 0", "2/3 + 1/4"]
    : activity === "ask" ? examples
    : skills.map(key=>topics[key][lang==="en"?1:0]);
  const [saved]=useState(loadProfile);
  const [profile,setProfile]=useState<Profile>(saved??defaults);
  const {grade,goal,minutes,style}=profile;
  const [remember,setRemember]=useState(!!saved);
  const [storageIssue,setStorageIssue]=useState(false);
  const [round,setRound]=useState<Round>();
  const [session,setSession]=useState<Turn[]>([]);
  const learning=offline && activity!=="ask" && activity!=="guide" && !review;
  const draft=learning?practiceDraft:questionDraft;
  const setDraft=learning?setPracticeDraft:setQuestionDraft;
  const visible=learning?session:turns;
  const wrong=useSlice(data=>data.wrong);
  const suggestion=recommend(profile,studying?.id,wrong,lang==="en");
  const suggested=topics[suggestion.skill][lang==="en"?1:0];
  useEffect(()=>{
    function onStorage(event:StorageEvent){
      if(event.key!==null && event.key!==storageKey)return;
      if(event.storageArea && event.storageArea!==localStorage)return;
      // A second tab may have removed consent. Never write the old profile back.
      if(event.newValue===null){
        setRemember(false);
        setProfile(defaults);
        setPracticeDraft("");
        setSession([]);
        setRound(undefined);
      }
    }
    window.addEventListener("storage",onStorage);
    return ()=>window.removeEventListener("storage",onStorage);
  },[]);
  function updateProfile(p:Profile,keep=remember){
    setProfile(p);
    try {
      if(keep)localStorage.setItem(storageKey,JSON.stringify({...p,v:1}));
      else if(remember)localStorage.removeItem(storageKey);
      setRemember(keep);
      setStorageIssue(false);
    }catch{
      setStorageIssue(true);
    }
  }
  function changeActivity(key:string){
    setActivity(key);
    setPracticeDraft("");
    setRound(undefined);
    setSession([]);
    setNote("");
  }
  function practice(input:string,key=activity){
    const response=coach(profile,round,input,key,lang==="en");
    if(!response){
      setNote(t(lang,"Cho buổi học này, hãy chọn một chủ đề trong Bài mẫu. Với đề riêng, chọn Trả lời câu hỏi.","Choose a topic from Examples for this session. For your own problem, choose Questions and answers."));
      return;
    }
    updateProfile(response.profile);
    setRound(response.round);
    setSession(items=>[...items,{role:"user" as const,content:input},{role:"assistant" as const,content:response.reply}].slice(-12));
    setNote("");
    setPracticeDraft("");
    box.current?.focus();
  }
  function practiseSkill(skill:Skill){
    changeActivity("practice");
    pickMode("hint");
    practice(topics[skill][lang==="en"?1:0],"practice");
  }
  const upcoming=nextStep(profile.tracks);
  const similar=similarSkill([...turns].reverse().map(turn=>turn.role==="user"?turn.content:"").find(text=>/\d/.test(text))??"");
  const actions:Action[]=round?.stage==="open"?["hint"]:["next"];
  const canSummarize=round?.stage==="open" && round.completed===round.target;
  if(round?.stage==="open" && round.misses)actions.push("next");
  if(round && round.stage!=="plan" && !canSummarize){
    if(round.level>1)actions.push("easier");
    if(round.level<3)actions.push("harder");
  }
  const [photo, setPhoto] = useState<string | null>(null);
  const [studio, setStudio] = useState<StudioStart | null>(null);
  /** Small copies of photos sent this session, shown in the log (not saved: photos stay off the device's storage). */
  const [shots, setShots] = useState<Map<Turn, { small: string; full: string }>>(() => new Map());
  const [dragging, setDragging] = useState(false);
  const premiumState = usePremium();
  const [modelFile, setModelFile] = useState<File|null>(null);
  const [generate, setGenerate] = useState(false);
  const isPremium = premiumState.kind === "active" || meta.premium === true;
  const parentOn = useParentMode();
  const picker = useRef<HTMLInputElement>(null);
  const documentPicker = useRef<HTMLInputElement>(null);
  const [attachment,setAttachment] = useState<{file:File;id:number}|null>(null);
  function attachDocument(file:File) {
    setAttachment(old=>({file,id:(old?.id ?? 0)+1}));
  }
  /** The device's own camera app, for browsers without a live camera view. */
  const snap = useRef<HTMLInputElement>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  useEffect(()=>{if(reviewing)box.current?.focus()},[reviewing]);
  const scroller = useRef<HTMLDivElement>(null);

  const [lastQuestion,setLastQuestion]=useState<typeof question>();
  if(question!==lastQuestion){
    setLastQuestion(question);
    if(question){
      setQuestionDraft(old=>old.includes(question.text) ? old : [old,question.text].filter(Boolean).join("\n"));
      if(question.guide || learning){
        setTutorMode("hint");
        changeActivity(question.guide?"guide":"ask");
      }
    }
  }
  useEffect(()=>{box.current?.focus();},[question]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (studio) setStudio(null);
      else onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, studio]);

  useEffect(() => {
    try { localStorage.setItem(HISTORY, JSON.stringify(shareableTurns(turns))); } catch { /* ignore */ }
  }, [turns, busy]);
  useEffect(()=>{
    scroller.current?.scrollTo({top:scroller.current.scrollHeight});
  },[visible,busy,note]);

  function premiumOnly(): void {
    setPremiumAsk(true);
    setNote("");
  }

  function pickMode(next: TutorMode): void {
    if (next === "solve" && parentOn) {
      setNote(t(lang, "Chế độ phụ huynh đang bật: lời giải đầy đủ bị khóa. Dùng Kiểm tra bài làm.", "Parent mode is on: full solutions are locked. Use Check my work."));
      return;
    }
    if (next !== "hint" && !isPremium) return premiumOnly();
    setTutorMode(next);
    if (next !== "hint") changeActivity("ask");
    setNote("");
  }

  /** Open a chosen, pasted or dropped picture in the studio for cropping. */
  function openPhoto(file: Blob | undefined | null): void {
    if(review)return;
    if(learning){
      setNote(t(lang,"Để hỏi bằng ảnh, chọn Trả lời câu hỏi.","Choose Questions and answers to ask about a photo."));
      return;
    }
    if (busy) return;
    if (!file) return;
    if (!offline && !isPremium) return premiumOnly();
    if (!file.type.startsWith("image/")) return setNote(t(lang, "Chỉ nhận tệp ảnh (JPG, PNG…).", "Only image files (JPG, PNG…)."));
    setNote("");
    setStudio({ kind: "file", file });
  }

  function openCamera(): void {
    if(review)return;
    if (!offline && !isPremium) return premiumOnly();
    setNote("");
    if (canUseCamera()) setStudio({ kind: "camera" });
    else snap.current?.click();
  }

  function imageIn(items: DataTransferItemList | undefined): File | null {
    for (const item of Array.from(items ?? [])) {
      if (item.kind === "file" && item.type.startsWith("image/")) return item.getAsFile();
    }
    return null;
  }

  async function send(text?: string): Promise<void> {
    const typed = (text ?? draft).trim();
    const attached = text === undefined ? photo : null;
    const content = typed || (attached ? t(lang, "Đề bài trong ảnh.", "The problem is in the photo.") : "");
    if (!content || busy) return;
    // Tin có dấu hiệu tự hại hay bị xâm hại được trả lời ngay trên máy: không gửi đi đâu, không tính lượt.
    const safe = safetyReply(typed);
    if (safe) {
      (learning ? setSession : setTurns)((current) => [...current, { role: "user" as const, content: typed, private: true }, { role: "assistant" as const, content: safe, private: true }].slice(-12));
      if (text === undefined) setDraft("");
      setNote("");
      return;
    }
    if (pending || (review && text!==undefined)) return;
    if(learning)return practice(content);
    const localMode = !offline && (mock || url.trim() !== "");
    if (localMode && usedToday() >= LOCAL_LIMIT) {
      setNote(t(lang, `Hết ${LOCAL_LIMIT} tin mẫu hôm nay. Mai tiếp, hoặc bỏ chế độ mẫu để dùng máy chủ.`, `The ${LOCAL_LIMIT} sample messages for today are used.`));
      return;
    }
    const next = [...shareableTurns(turns), { role: "user" as const, content }].slice(-12);
    const sentMode: TutorMode = text === undefined ? tutorMode : "hint";
    track({ event: "feature", feature: attached ? "photo" : sentMode === "hint" ? "tutor" : "tutor-full", tier: premiumState.kind === "active" ? premiumState.tier : "free" });
    const label = attached ? t(lang, "(kèm ảnh) ", "(photo attached) ") : "";
    const asked: Turn = { role: "user", content: label + content };
    setTurns([...turns, asked].slice(-12));
    if (attached) {
      void thumbnail(attached).then((small) => {
        if (small) setShots((current) => new Map(current).set(asked, { small, full: attached }));
      });
    }
    if (text === undefined) setDraft("");
    if (attached) setPhoto(null);
    setBusy(true);
    setNote("");
    try {
      let reply = "";
      if (offline) {
        reply = localReply(next, lang, sentMode, activity);
        // Bộ giải chưa kiểm chứng được: đọc bài làm sai hoặc trả lời thắc mắc bằng thẻ giải thích, vẫn ngay trên máy.
        if (!attached && /chưa kiểm chứng được|cannot verify this yet/i.test(reply)) {
          const better = await import("./deviceTutor.ts")
            .then((deep) => deep.deeperReply(next, { en: lang === "en", mode: sentMode, grade: grade ? Number(grade) : undefined }))
            .catch(() => null);
          if (better) reply = better;
        }
        if (generate && /chưa kiểm chứng được|cannot verify this yet/i.test(reply)) {
          try {
            reply = await (await import("./generateLocal.ts")).generate(content, lang === "en", sentMode, modelFile);
          } catch {
            setNote(t(lang,"Chưa chạy được AI trên máy. Kiểm tra tệp mô hình và dung lượng còn trống.","The on-device AI did not run. Check the model file and free memory."));
          }
        }
      } else if (mock) {
        bumpToday();
        reply = mockTutor(content, studying?.id);
        setMeta({ mode: "demo" });
      } else if (url.trim()) {
        bumpToday();
        const res = await fetch(url.trim(), {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ messages: next }),
        });
        const body = await res.json() as ChatState;
        reply = body.reply || body.text || body.message || "";
        setMeta({ mode: "live" });
      } else {
        const license = localStorage.getItem(LICENSE) ?? "";
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "content-type": "application/json", "x-ban-toan-session": sessionId() },
          body: JSON.stringify({
            messages: next,
            license,
            topic: studying?.id ?? "",
            device: deviceId(),
            mode: sentMode,
            language: lang,
            activity,
            learner: { grade: grade ? Number(grade) : undefined, goal, minutes, style },
            parent: parentModeOn(),
            ...(attached ? { image: attached } : {}),
          }),
        });
        const body = await res.json() as ChatState;
        setMeta(body);
        if(attached && body.transcription){
          setNote(body.reply??"");setReview({image:attached,checked:null});
          setDraft(old=>[body.transcription,old].filter(Boolean).join("\n"));
        }
        reply = body.reply || "";
        if (!reply) setNote(body.message || t(lang, "Trợ lý chưa trả lời được.", "The tutor did not answer."));
      }
      if (!reply && text === undefined) setDraft(current => current || typed);
      if (reply) {
        if(review)setReview(null);
        const answer: Turn = { role: "assistant", content: reply };
        setTurns((current) => [...current, answer].slice(-12));
      }
    } catch {
      if (text === undefined) setDraft(current => current || typed);
      setNote(t(lang, "Không nối được trợ lý. Thử lại.", "The tutor did not connect. Try again."));
    } finally {
      setLocalLeft(Math.max(0, LOCAL_LIMIT - usedToday()));
      setBusy(false);
    }
  }

  const known = typeof meta.remaining === "number" && typeof meta.limit === "number";
  const outOfQuestions = known && meta.remaining === 0 && !meta.premium;
  const quota = known
    ? meta.premium
      ? t(lang, `Plus: còn ${meta.remaining} câu hỏi hôm nay.`, `Plus: ${meta.remaining} questions left today.`)
      : outOfQuestions
        ? t(lang, "Hết 8 câu hỏi miễn phí hôm nay. Mai hỏi tiếp, hoặc Plus được 40 câu mỗi ngày.", "Your 8 free questions for today are used. Come back tomorrow, or Plus gives 40 a day.")
        : t(lang, `Còn ${meta.remaining} câu hỏi miễn phí hôm nay.`, `${meta.remaining} free questions left today.`)
    : t(lang, "8 câu hỏi miễn phí mỗi ngày, Plus 40.", "8 free questions a day, Plus 40.");

  return (
    <section
      className={`chat-panel${dragging ? " is-dropping" : ""}`}
      role="dialog"
      data-review={review ? "true" : undefined}
      aria-label={t(lang, "Trợ lý toán", "Math tutor")}
      onDragOver={(event) => {
        if (!Array.from(event.dataTransfer.types).includes("Files")) return;
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false);
      }}
      onDrop={(event) => {
        if (!Array.from(event.dataTransfer.types).includes("Files")) return;
        event.preventDefault();
        setDragging(false);
        const file = event.dataTransfer.files[0];
        if (isDocument(file)) {
          if (!busy && !review && !learning && !photo && file) attachDocument(file);
          return;
        }
        openPhoto(imageIn(event.dataTransfer.items) ?? file);
      }}
    >
      <header className="chat-head">
        <h2>{review?t(lang,"Đối chiếu đề","Review problem"):t(lang, "Hỏi toán", "Ask maths")}</h2>
        <button type="button" className="text-btn" onClick={onClose}>{t(lang, "Đóng", "Close")}</button>
      </header>
      {!review && <>
      {offline ? <p className="chat-quota">{t(lang, "Gia sư trên máy · Văn bản và ảnh in · Không gửi câu hỏi ra ngoài", "On-device tutor · Text and printed images · Questions stay here")}</p> : <p className="chat-quota">
        {quota}{" "}
        {mock || url.trim() ? <span>{t(lang, `Mẫu trên máy: còn ${localLeft}/${LOCAL_LIMIT}.`, `On this device: ${localLeft}/${LOCAL_LIMIT} left.`)} </span> : null}
        {meta.premium ? null : <A href="/nang-cap" className={outOfQuestions ? "pay-btn" : undefined}>{outOfQuestions ? t(lang, "Xem Plus", "See Plus") : t(lang, "Nâng cấp", "Upgrade")}</A>}
      </p>}
      {studying ? <p className="chat-context">{t(lang, `Đang học: ${studying.title}`, `Studying: ${studying.title}`)}</p> : null}
      <details className="chat-learning">
        <summary>{activity === "ask" ? t(lang, "Gia sư cá nhân · chọn cách học", "Personal tutor · choose how to learn") : t(lang, selected[1], selected[2])}</summary>
        <label>{t(lang, "Cách học", "Learning activity")}
          <select value={activity} disabled={busy} onChange={(event) => { changeActivity(event.target.value); pickMode("hint"); }}>
            {activities.map(([key, vi, en]) => <option key={key} value={key}>{t(lang, vi, en)}</option>)}
          </select>
        </label>
        <label>{t(lang, "Lớp", "Grade")}
          <select value={grade} disabled={busy} onChange={(event) => updateProfile({...profile,grade:event.target.value})}>
            <option value="">{t(lang, "Chưa chọn", "Not selected")}</option>
            {Array.from({ length: 12 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}
          </select>
        </label>
        <label>{t(lang, "Mục tiêu", "Goal")}
          <select value={goal} disabled={busy} onChange={(event) => updateProfile({...profile,goal:event.target.value})}>
            <option value="foundation">{t(lang, "Củng cố nền tảng", "Build foundations")}</option>
            <option value="practice">{t(lang, "Luyện tập", "Practice")}</option>
            <option value="exam">{t(lang, "Ôn thi", "Prepare for an exam")}</option>
          </select>
        </label>
        <label>{t(lang, "Phút mỗi buổi", "Minutes per session")}
          <select value={minutes} disabled={busy} onChange={(event) => updateProfile({...profile,minutes:Number(event.target.value)})}>
            {[15, 30, 45, 60].map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </label>
        <label>{t(lang,"Cách giải thích","Explanation style")}
          <select value={style} disabled={busy} onChange={e=>updateProfile({...profile,style:e.target.value})}>
            <option value="guided">{t(lang,"Gợi mở từng bước","Step by step")}</option>
            <option value="brief">{t(lang,"Ngắn gọn","Brief")}</option>
            <option value="example">{t(lang,"Ví dụ trước","Example first")}</option>
          </select>
        </label>
        <label className="coach-save"><input type="checkbox" checked={remember} disabled={busy}
          onChange={e=>updateProfile(profile,e.target.checked)}/>
          {t(lang,"Ghi nhớ trên thiết bị này","Remember on this device")}
        </label>
        <p>{offline?t(lang,"Lưu tùy chọn và kết quả gần đây theo chủ đề. Bỏ chọn để xóa bản lưu. Lượt luyện riêng không vào lịch sử chat. Thay đổi áp dụng cho bài mới.","Stores preferences and recent results per topic. Uncheck to remove saved data. Practice stays out of chat history. Changes apply to new tasks."):
          t(lang,"Chỉ lưu tùy chọn. Bỏ chọn để xóa bản lưu. Các lựa chọn được gửi cùng câu hỏi.","Saves preferences. Uncheck to remove them. Preferences are sent with your question.")}</p>
        {offline && <div className="coach-start">
          <p>{suggestion.why} · {minutes} {t(lang,"phút","min")}</p>
          <button type="button" className="pay-btn" disabled={busy||!!practiceDraft.trim()||!!photo} onClick={e=>{
            e.currentTarget.closest("details")?.removeAttribute("open");
            const key=learning?activity:"practice";
            changeActivity(key);
            pickMode("hint");
            practice(suggested,key);
          }}>{learning? t(lang,"Bắt đầu","Start"):t(lang,"Luyện ngay","Practise now")} · {suggested}</button>
          <details>
            <summary>{t(lang,"Lộ trình kiến thức","Knowledge roadmap")}</summary>
            <p>{upcoming?t(lang,"Nên học tiếp: ","Suggested next: ")+topics[upcoming][lang==="en"?1:0]:t(lang,"Hãy tự thử các bài khó hơn.","Try harder problems.")}</p>
            <ul>{roadmap(profile.tracks,lang==="en").map(row=><li key={row.skill}>
              <button type="button" className="text-btn" disabled={busy||!!practiceDraft.trim()||!!photo} onClick={e=>{
                e.currentTarget.closest("details.chat-learning")?.removeAttribute("open");
                practiseSkill(row.skill);
              }}>{row.title}</button> · {row.label}{row.needs?t(lang," · cần: "," · needs: ")+row.needs:""}
            </li>)}</ul>
          </details>
          {Object.keys(profile.tracks).length>0 && <details>
            <summary>{t(lang,"Tiến độ theo chủ đề","Progress by topic")}</summary>
            <p>{t(lang,"Đúng lần đầu, không xin thêm gợi ý. Tính tối đa 6 bài gần nhất mỗi chủ đề.","First-try successes without extra hints, over up to six recent tasks per topic.")}</p>
            {skills.map(skill=>{
              const row=profile.tracks[skill];
              return row && <p key={skill}>{topics[skill][lang==="en"?1:0]} · {t(lang,"Mức","Level")} {row.level} · {row.recent.length?row.recent.replace(/0/g,"").length+"/"+row.recent.length:t(lang,"Chưa chấm","Not scored")}</p>;
            })}
          </details>}
        </div>}
      {offline && <details>
        <summary>{t(lang,"AI chạy ngay trên máy (thử nghiệm)","AI on your device (experimental)")}</summary>
        <label><input type="checkbox" disabled={busy} checked={generate} onChange={e=>setGenerate(e.target.checked)}/>
          {t(lang,"Thử khi bộ giải chưa có đáp án. Có thể chậm và sai.","Try on unsolved questions. May be slow or incorrect.")}</label>
        <p>{t(lang,"Cần chọn một tệp mô hình AI (đuôi .gguf) đã tải sẵn từ nguồn bạn tin cậy.","Choose an AI model file (.gguf) that you downloaded from a source you trust.")}</p>
        <input type="file" accept=".gguf" disabled={busy} aria-label={t(lang,"Tệp mô hình AI","AI model file")} onChange={e=>setModelFile(e.target.files?.[0]??null)}/>
      </details>}
      </details>
      {storageIssue && <p role="alert" className="chat-note">{t(lang,"Không cập nhật được bộ nhớ trình duyệt. Bản lưu cũ có thể vẫn còn.","Browser storage could not be updated. Previous data may remain.")}</p>}
      <div className="chat-log" ref={scroller} aria-live="polite">
        {learning && !session.length ? <p className="chat-note">{t(lang,"Chọn chủ đề trong Bài mẫu hoặc nhập tên chủ đề. Mức đề xuất chỉ dựa trên bài luyện, không phải điểm năng lực.","Pick a topic in Examples or type its name. Suggested levels guide practice and are not ability scores.")}</p> : visible.length === 0 ? (
          <p className="chat-note">{offline ? t(lang, "Nhập đề toán hoặc công thức. ", "Enter a problem or formula. ") : t(lang, "Câu hỏi được gửi tới nhà cung cấp AI bên ngoài. ", "Questions go to an external AI provider. ")}<A href="/chinh-sach">{t(lang, "Chính sách", "Policy")}</A></p>
        ) : null}
        {visible.map((turn, index) => (
          <article key={`${learning}-${turn.role}-${index}-${turn.content.slice(0,32)}`} className={`chat-turn is-${turn.role}`}>
            <b>{turn.role === "user" ? t(lang, "Bạn", "You") : t(lang, "Trợ lý", "Tutor")}</b>
            {shots.get(turn) ? <>
              <img className="chat-shot" src={shots.get(turn)!.small} alt={t(lang, "Ảnh đề bài đã gửi", "Photo you sent")} />
              <button type="button" className="text-btn" onClick={() => saveImage(shots.get(turn)!.full, "de-bai")}>{t(lang, "Tải ảnh về", "Save image")}</button>
            </> : null}
            <Bubble role={turn.role} content={turn.content} />
            {turn.role === "assistant" && index === visible.length - 1 ? (
              learning && round ? <div className="coach-actions">{actions.map(action=>{
                const label=round.stage==="plan"?t(lang,"Bắt đầu","Start"):
                  action==="next" && canSummarize?t(lang,"Xem tổng kết","See summary"):commands[action][lang==="en"?1:0];
                return <button className="text-btn" type="button" key={action} disabled={busy||!!draft.trim()} onClick={()=>practice(label)}>
                  {label}
                </button>;
              })}</div> :
                <>
                  <FollowUps content={turn.content} fallbackId={studying?.id} busy={busy} onAsk={(item) => void send(item)} />
                  {offline && similar ? <button type="button" className="text-btn" disabled={busy||!!practiceDraft.trim()} onClick={()=>practiseSkill(similar)}>
                    {t(lang,"Bài tương tự","Similar exercise")} · {topics[similar][lang==="en"?1:0]}
                  </button> : null}
                </>
            ) : null}
          </article>
        ))}
        {busy ? <p className="chat-typing">{t(lang, "Đang soạn…", "Typing…")}</p> : null}
        {meta.mode === "math" ? <p className="chat-note">{t(lang, "AI chưa sẵn sàng. Bàn Toán đang dùng bài mẫu và phép tính có sẵn.", "AI unavailable. Using built-in lessons and calculations.")}</p> : null}
        {meta.mode === "demo" ? <p className="chat-note">{t(lang, "Đang dùng câu trả lời mẫu; chưa đánh giá hay cá nhân hóa bằng AI.", "Sample replies only; AI assessment and personalization are not active.")}</p> : null}
        {note ? <p className="chat-note" role="status">{note}</p> : null}
        {premiumAsk ? (
          <p className="chat-note" role="status">
            {t(lang, "Lời giải đầy đủ, kiểm tra bài làm và ảnh đề là Plus. ", "Full solutions, checking work and problem photos are Plus. ")}
            <A href="/nang-cap">{t(lang, "Xem Plus", "See Plus")}</A>
          </p>
        ) : null}
      </div>
      <details className="tutor-samples">
        <summary>{t(lang,"Bài mẫu và câu hỏi nhanh","Examples and quick questions")}</summary>
      <div className="quick-row">
        {quick.map((item) => (
          <button key={item} type="button" className="text-btn" disabled={busy || !!draft.trim() || !!photo} onClick={(event) => { event.currentTarget.closest("details")?.removeAttribute("open"); setDraft(item); box.current?.focus(); }}>{item}</button>
        ))}
      </div>
        {(activity === "ask" || activity === "guide") && <label>
          {t(lang, "Bài thực tế · chọn rồi sửa số liệu", "Word problems · pick and edit the numbers")}
          <select value="" disabled={busy || !!draft.trim() || !!photo}
            onChange={event => { event.currentTarget.closest("details")?.removeAttribute("open"); setDraft(event.currentTarget.value); box.current?.focus(); }}>
            <option value="">{t(lang, "Chọn dạng bài", "Choose a problem")}</option>
            {Object.values(appliedExamples).map(example =>
              <option key={example.en[0]} value={example[lang][1]}>{example[lang][0]}</option>)}
          </select>
        </label>}
      </details>
      <div className="chat-modes" role="radiogroup" aria-label={t(lang, "Kiểu trả lời", "Answer style")}>
        {([
          ["hint", t(lang, "Gợi ý", "Hints")],
          ["solve", t(lang, "Lời giải đầy đủ", "Full solution")],
          ["check", t(lang, "Kiểm tra bài làm", "Check my work")],
        ] as const).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="radio"
            tabIndex={id===tutorMode?0:-1}
            onKeyDown={e=>{
              const delta=["ArrowRight","ArrowDown"].includes(e.key)?1:["ArrowLeft","ArrowUp"].includes(e.key)?-1:0;
              if(!delta && e.key!=="Home" && e.key!=="End")return;
              e.preventDefault();
              const buttons=Array.from(e.currentTarget.parentElement!.querySelectorAll("button"));
              const index=e.key==="Home"?0:e.key==="End"?buttons.length-1:(buttons.indexOf(e.currentTarget)+delta+buttons.length)%buttons.length;
              buttons[index]?.focus();
              buttons[index]?.click();
            }}
            aria-checked={tutorMode === id}
            className={`chat-mode${tutorMode === id ? " is-on" : ""}`}
            disabled={busy}
            onClick={() => pickMode(id)}
          >
            {label}
            {id === "solve" && parentOn
              ? <span className="chat-lock"> · {t(lang, "khóa", "locked")}</span>
              : id !== "hint" && !isPremium ? <span className="chat-lock"> · Plus</span> : null}
          </button>
        ))}
      </div>
      </>}
      {photo ? (
        <div className="chat-photo">
          <img src={photo} alt={t(lang, "Ảnh đề bài sẽ gửi", "Photo to send")} />
          <span className="chat-photo-copy">
            <small>{t(lang, "Ảnh sẽ gửi kèm. Ghi thêm câu hỏi nếu muốn, rồi bấm Gửi.", "The photo goes with your message. Add a question if you like, then press Send.")}</small>
            <span>
              <button type="button" className="text-btn" onClick={() => void fetch(photo).then((res) => res.blob()).then((blob) => setStudio({ kind: "file", file: blob }))}>{t(lang, "Sửa", "Edit")}</button>
              <button type="button" className="text-btn" onClick={() => setPhoto(null)}>{t(lang, "Bỏ ảnh", "Remove photo")}</button>
              <button type="button" className="text-btn" onClick={() => saveImage(photo, "de-bai")}>{t(lang, "Tải ảnh về", "Save image")}</button>
            </span>
          </span>
        </div>
      ) : null}
      {studio ? (
        <PhotoStudio
          start={studio}
          onClose={() => setStudio(null)}
          onDone={(url) => {
            setStudio(null);
            if (offline) {
              setBusy(true);
              setNote(t(lang,"Đang đọc chữ trên máy…","Reading locally…"));
              void import("./readPrint.ts").then(m => m.readPrint(url)).then(({text:value,uncertain}) => {
                if (!value) throw Error("blank");
                setDraft(old => [old,value].filter(Boolean).join("\n"));
                setReview({image:url,checked:null});
                setNote(uncertain ? t(lang,"Ảnh khó đọc. Hãy đối chiếu từng số và dấu với ảnh gốc.","Low confidence. Compare each digit and sign to the original.") : t(lang,"Kiểm tra số, dấu và số mũ trước khi gửi.","Review digits, signs and exponents before sending."));
              }).catch(() => setNote(t(lang,"Chưa đọc được. Hãy thử ảnh in rõ hơn.","Try a clearer printed image."))).finally(() => setBusy(false));
            } else setPhoto(url);
            box.current?.focus();
          }}
        />
      ) : null}
      <input
        ref={picker}
        type="file"
        accept="image/*"
        hidden
        onChange={(event) => {
          openPhoto(event.target.files?.[0]);
          event.target.value = "";
        }}
      />
      <input
        ref={snap}
        type="file"
        accept="image/*"
        capture="environment"
        hidden
        onChange={(event) => {
          openPhoto(event.target.files?.[0]);
          event.target.value = "";
        }}
      />
      {!review && !learning && <div className="chat-photo-row">
        <button
          type="button"
          className="text-btn chat-photo-btn"
          disabled={busy}
          title={offline || isPremium ? t(lang, "Chụp ảnh đề bài bằng máy ảnh", "Take a photo of the problem with the camera") : t(lang, "Chụp ảnh đề bài (Plus)", "Photo of a problem (Plus)")}
          onClick={openCamera}
        >
          <CameraIcon /> {t(lang, "Chụp ảnh", "Take photo")}
        </button>
        <button
          type="button"
          className="text-btn chat-photo-btn"
          disabled={busy}
          title={offline || isPremium ? t(lang, "Chọn ảnh đề bài có sẵn", "Choose a saved photo of the problem") : t(lang, "Ảnh đề bài (Plus)", "Photo of a problem (Plus)")}
          onClick={() => (offline || isPremium ? picker.current?.click() : premiumOnly())}
        >
          {t(lang, "Chọn ảnh", "Choose photo")}
        </button>
        {offline || isPremium ? null : <span className="chat-lock">Plus</span>}
        {!photo && <>
          <input hidden ref={documentPicker} type="file" accept={acceptedDocuments} onChange={e=>{
            const file=e.currentTarget.files?.[0];
            if (file) attachDocument(file);
            e.currentTarget.value="";
          }}/>
          <button type="button" className="text-btn chat-photo-btn" disabled={busy} onClick={()=>documentPicker.current?.click()}>
            {t(lang,"Tải PDF, Word","Upload PDF, Word")}
          </button>
        </>}
        <small className="chat-photo-hint">{t(lang, "hoặc dán (Ctrl+V), kéo ảnh vào đây", "or paste (Ctrl+V) or drop a picture here")}</small>
      </div>}
      {photo && !offline && tutorMode==="solve" && <small>{t(lang,"Đọc ảnh và gửi đề đã xác nhận dùng hai lượt hỏi.","Reading the photo and sending the checked text use two requests.")}</small>}
      {attachment && !photo && !review && !learning && <DocumentReview key={attachment.id} file={attachment.file} lang={lang} draft={draft} busy={busy}
        close={()=>setAttachment(null)} insert={value=>{setDraft(value);setAttachment(null);box.current?.focus();}}/>}
      {review && <div className="chat-photo-review">
        <strong>{t(lang,"Ảnh gốc","Original image")}</strong>
        {note && <p role="status">{note}</p>}
        <img src={review.image} alt={t(lang,"Ảnh đề gốc","Original problem")} style={{width:"100%",maxHeight:"25vh",objectFit:"contain"}} />
        <button type="button" className="text-btn" onClick={()=>saveImage(review.image,"de-bai")}>{t(lang,"Tải ảnh về","Save image")}</button>
        <p role="status" id="review-signs">{t(lang,"So sánh = và ≠, < và ≤, dấu âm, số mũ, ⊥ và ∥. Sửa đề bên dưới nếu cần.","Compare = and ≠, < and ≤, minus signs, powers, ⊥ and ∥. Edit the text below if needed.")}</p>
        {draft.length>1500 && <p role="alert">{t(lang,"Rút gọn còn 1.500 ký tự.","Shorten to 1,500 characters.")}</p>}
      </div>}
      <form className="chat-form" onSubmit={(event) => { event.preventDefault(); void send(); }}>
        <label className={review?"review-title":"sr"} htmlFor="chat-q">{t(lang, "Câu hỏi toán", "Math question")}</label>
        <textarea
          id="chat-q"
          aria-describedby={review?"review-signs":undefined}
          ref={box}
          rows={review?4:2}
          value={draft}
          maxLength={1500}
          placeholder={tutorMode === "check"
            ? t(lang, "Dán đề bài rồi bài làm của bạn, mỗi bước một dòng", "Paste the problem, then your working, one step per line")
            : tutorMode === "solve" ? t(lang, "Nhập đề bài và điều kiện để nhận lời giải", "Enter the problem and its conditions")
            : activity === "guide" ? t(lang, "Nhập đề hoặc bước bạn vừa làm", "Enter a problem or your latest step")
            : learning && round?.stage==="open"?t(lang,"Nhập số hoặc phân số","Enter a number or fraction")
            : activity !== "ask" ? t(lang, "Chủ đề muốn học hoặc câu trả lời của bạn", "Topic to study or your attempt")
            : t(lang, "Hỏi vì sao hoặc nhập một bài toán…", "Ask why or enter a maths problem…")}
          onChange={(event) => {setDraft(event.target.value);if(review)setReview({...review,checked:null})}}
          onPaste={(event) => {
            const pasted = imageIn(event.clipboardData.items);
            if (!pasted) return;
            event.preventDefault();
            openPhoto(pasted);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              void send();
            }
          }}
        />
        {review && <>
        <label className="chat-check">
          <input type="checkbox" disabled={busy||!draft.trim()||draft.length>1500} checked={!pending}
            onChange={e=>setReview({...review,checked:e.target.checked?draft:null})}/>
          {t(lang,"Tôi đã đối chiếu đề và ký hiệu với ảnh","I checked the problem and symbols against the image")}
        </label>
        </>}
        <button className="pay-btn" type="submit" disabled={busy || pending || (draft.trim() === "" && !photo)}>{review?t(lang,"Gửi đề đã kiểm tra","Send reviewed text"):t(lang, "Gửi", "Send")}</button>
        {review && <button type="button" disabled={busy} className="text-btn" onClick={()=>{setReview(null);setDraft("");setNote("")}}>{t(lang,"Hủy bản đọc","Discard transcription")}</button>}
      </form>
      {draft.includes("$") ? (
        <p className="chat-preview" aria-label={t(lang, "Xem công thức", "Formula preview")}><MathText text={draft} /></p>
      ) : null}
      {!offline && DEV_TOOLS ? <details className="chat-config">
        <summary>{t(lang, "Kết nối máy chủ", "Server connection")}</summary>
        <label className="chat-check">
          <input
            type="checkbox"
            checked={mock}
            onChange={(event) => {
              setMock(event.target.checked);
              try { localStorage.setItem(MOCK_KEY, event.target.checked ? "1" : "0"); } catch { /* ignore */ }
            }}
          />
          {t(lang, "Chế độ mẫu trên máy", "Sample mode on this device")}
        </label>
        <label>
          {t(lang, "URL API (POST JSON, không khóa)", "API URL (POST JSON, no key)")}
          <input
            type="url"
            value={url}
            placeholder="https://…/api/chat"
            onChange={(event) => {
              setUrl(event.target.value);
              try { localStorage.setItem(URL_KEY, event.target.value.trim()); } catch { /* ignore */ }
            }}
          />
        </label>
        <p className="lecture-note">{t(lang, "Khóa API để ở máy chủ. Ô này chỉ nhận địa chỉ.", "The API key stays on the server. This field is only an address.")}</p>
      </details> : null}
    </section>
  );
}

function Bubble({ role, content }: { role: Turn["role"]; content: string }) {
  const lang = useLang();
  const lines = content.split("\n").filter((line) => line.trim().length > 0);
  const steps = lines.filter((line) => /^\d+[.)]/.test(line.trim()));
  const [open, setOpen] = useState<boolean[]>(() => steps.map(() => false));
  const [copied, setCopied] = useState(false);
  if (role === "user") return <ChatText text={content} />;
  const intro = lines.filter((line) => !/^\d+[.)]/.test(line.trim())).join("\n");
  const allOpen = open.length > 0 && open.every(Boolean);

  async function copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      {intro ? <ChatText text={intro} /> : null}
      {steps.map((step, index) => (
        <details
          key={step}
          className="chat-step"
          open={open[index]}
          onToggle={(event) => {
            const next = event.currentTarget.open;
            setOpen((current) => current[index] === next ? current : current.map((value, place) => (place === index ? next : value)));
          }}
        >
          <summary>{t(lang, `Bước ${index + 1}`, `Step ${index + 1}`)}</summary>
          <ChatText text={step.replace(/^\d+[.)]\s*/, "")} />
        </details>
      ))}
      <div className="chat-tools">
        <button type="button" className="text-btn" onClick={() => void copy()}>{copied ? t(lang, "Đã chép", "Copied") : t(lang, "Chép", "Copy")}</button>
        {steps.length > 1 ? (
          <button type="button" className="text-btn" onClick={() => setOpen(steps.map(() => !allOpen))}>
            {allOpen ? t(lang, "Gộp hết", "Collapse") : t(lang, "Mở hết", "Expand")}
          </button>
        ) : null}
      </div>
    </>
  );
}

function FollowUps({ content, fallbackId, busy, onAsk }: { content: string; fallbackId?: string; busy: boolean; onAsk: (text: string) => void }) {
  const lang = useLang();
  const found = /\/t\/([a-z0-9-]+)/.exec(content);
  const topic = topicById(found?.[1] ?? fallbackId ?? "");
  return (
    <div className="quick-row">
      <button type="button" className="text-btn" disabled={busy} onClick={() => onAsk(t(lang, "Gợi ý tiếp", "Next hint"))}>{t(lang, "Gợi ý tiếp", "Next hint")}</button>
      {topic ? <A className="text-btn" href={`/t/${topic.id}`}>{t(lang, "Mở tờ", "Open sheet")}</A> : null}
      <button type="button" className="text-btn" disabled={busy} onClick={() => onAsk(t(lang, "Giải thích cách khác", "Explain another way"))}>{t(lang, "Cách khác", "Another way")}</button>
    </div>
  );
}

function CameraIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
      <circle cx="12" cy="13" r="3.5" />
    </svg>
  );
}



