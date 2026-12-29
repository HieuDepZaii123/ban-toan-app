import { useContext, useEffect, useRef, useState } from "react";
import { RouteContext } from "../../lib/routeContext.ts";
import { MathText } from "../../ui/MathText.tsx";
import { Exercise } from "../ScienceExercise.tsx";
import { CheckAnswer } from "../ProgrammingDesk.tsx";
import { pyLibraries, type Pair, type PyExample, type PyLibrary } from "./libraries.ts";
import { pyLibTopics, type PyLibId } from "./pyLibIndex.ts";
import outputs from "./outputs.json";
import { CORE_MB, LIBRARY_MB } from "./sizes.ts";
import { isPythonWarm, isWarm, runPython, stopPython, type RunPhase, type RunResult } from "./pyRunner.ts";
import "./pyLibs.css";

type Lang = "vi" | "en";
type Stored = { stdout: string; figure?: string };
const stored = outputs as Record<string, Stored>;
const pick = (pair: Pair, lang: Lang) => (lang === "en" ? pair[1] : pair[0]);
const isLib = (id: string | null): id is PyLibId => pyLibTopics.some(item => item.id === id);
const PACKAGE_NAME: Record<string, string> = { numpy: "NumPy", sympy: "SymPy", pandas: "pandas", matplotlib: "Matplotlib", scipy: "SciPy" };

/** Các thư viện Python cho toán: math, NumPy, SymPy, pandas, Matplotlib, SciPy. */
export function PyLibraries({ lang }: { lang: Lang }) {
  const en = lang === "en";
  const route = useContext(RouteContext);
  const requested = route ? new URLSearchParams(route.search).get("thu-vien") : null;
  const [active, setActive] = useState<PyLibId>(isLib(requested) ? requested : "math");
  const section = useRef<HTMLElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Liên kết từ ô tìm kiếm mở thẳng thư viện cần xem.
    if (isLib(requested)) {
      setActive(requested);
      section.current?.scrollIntoView?.({ block: "start" });
    }
  }, [requested]);
  const library = pyLibraries.find(item => item.id === active)!;
  return (
    <section className="pylib" id="thu-vien-python" ref={section} aria-labelledby="pylib-title">
      <h2 id="pylib-title">{en ? "Python libraries for maths" : "Thư viện Python cho toán"}</h2>
      <p>{en
        ? "Programmers rarely write everything from scratch. These six libraries already know how to solve equations, differentiate, handle tables and draw graphs. Each example below is real Python: edit the code and press Run to execute it in your browser."
        : "Người lập trình hiếm khi tự viết mọi thứ từ đầu. Sáu thư viện dưới đây đã biết giải phương trình, tính đạo hàm, xử lý bảng số liệu và vẽ đồ thị. Mỗi ví dụ là mã Python thật: sửa mã rồi bấm Chạy để chạy ngay trong trình duyệt."}</p>
      <p className="pylib-note">{en
        ? `Nothing is downloaded until you press Run. The first run fetches Python itself (about ${CORE_MB} MB) plus the library you use; the browser keeps them for next time. Wi-Fi is best, and older phones may take a minute.`
        : `Trang chưa tải gì cho tới khi bạn bấm Chạy. Lần chạy đầu tải Python (khoảng ${CORE_MB} MB) và thư viện cần dùng; trình duyệt giữ lại cho lần sau. Nên dùng Wi-Fi, điện thoại đời cũ có thể mất khoảng một phút.`}</p>
      <div className="read-switch pylib-tabs" role="tablist" aria-label={en ? "Libraries" : "Thư viện"} ref={tabs}>
        {pyLibraries.map((item, i) => (
          <button type="button" role="tab" key={item.id} id={"pylib-tab-" + item.id} aria-selected={item.id === active}
            aria-controls="pylib-panel" tabIndex={item.id === active ? 0 : -1} onClick={() => setActive(item.id)}
            onKeyDown={event => {
              const n = pyLibraries.length;
              const target = { ArrowLeft: (i + n - 1) % n, ArrowRight: (i + 1) % n, Home: 0, End: n - 1 }[event.key];
              if (target === undefined) return;
              event.preventDefault();
              setActive(pyLibraries[target]!.id);
              tabs.current?.querySelectorAll("button")[target]?.focus();
            }}>{item.name}</button>
        ))}
      </div>
      <LibraryPanel key={library.id} library={library} lang={lang} />
    </section>
  );
}

function LibraryPanel({ library, lang }: { library: PyLibrary; lang: Lang }) {
  const en = lang === "en";
  return (
    <div className="pylib-panel" role="tabpanel" id="pylib-panel" aria-labelledby={"pylib-tab-" + library.id}>
      <h3>{library.name}</h3>
      <p><MathText text={pick(library.purpose, lang)} /></p>
      <dl className="pylib-facts">
        <dt>{en ? "Good for" : "Nên dùng khi"}</dt><dd><MathText text={pick(library.when, lang)} /></dd>
        <dt>{en ? "Not the right tool for" : "Không hợp khi"}</dt><dd><MathText text={pick(library.avoid, lang)} /></dd>
        <dt>{en ? "On your own computer" : "Trên máy tính của bạn"}</dt>
        <dd><code>{en && library.id === "math" ? "# Built into Python, nothing to install" : library.install}</code></dd>
      </dl>
      {library.examples.map((example, i) => (
        <Example key={example.id} example={example} library={library} lang={lang} number={i + 1} />
      ))}
      <h4>{en ? "Try it yourself" : "Tự luyện"}</h4>
      {library.drills.map((drill, i) => (
        <div className="pylib-drill" key={drill.id}>
          <Exercise drill={drill} lang={lang} number={i + 1}>
            <CheckAnswer answer={drill.answer} />
          </Exercise>
        </div>
      ))}
    </div>
  );
}

type Live = { phase: RunPhase } | { result: RunResult } | null;

function Example({ example, library, lang, number }: { example: PyExample; library: PyLibrary; lang: Lang; number: number }) {
  const en = lang === "en";
  const [code, setCode] = useState(example.code);
  const [live, setLive] = useState<Live>(null);
  const [copied, setCopied] = useState(false);
  const busy = live !== null && "phase" in live;
  const saved = stored[example.id]!;
  const extra = LIBRARY_MB[library.id];
  // Python đã tải thì chỉ còn phần thư viện; thư viện đã nạp thì không tải gì nữa.
  const warm = isPythonWarm();
  const download = isWarm(library.packages) ? 0 : (warm ? 0 : CORE_MB) + extra;
  const result = live && "result" in live ? live.result : null;

  async function run() {
    setLive({ phase: "running" });
    const answer = await runPython(code, library.packages, phase => setLive({ phase }));
    setLive({ result: answer });
  }
  const phaseText = (phase: RunPhase) => phase === "python"
    ? (en ? "Loading Python…" : "Đang tải Python…")
    : phase === "packages"
      ? (en ? "Loading " : "Đang tải ") + library.packages.map(name => PACKAGE_NAME[name] ?? name).join(", ") + "…"
      : (en ? "Running…" : "Đang chạy…");
  const titleId = "pylib-ex-" + example.id;
  return (
    <section className="pylib-example" aria-labelledby={titleId}>
      <h4 id={titleId}>{number}. {pick(example.title, lang)}</h4>
      <p><MathText text={pick(example.note, lang)} /></p>
      <div className="pylib-code">
        <label className="pylib-code-label" htmlFor={"code-" + example.id}>{en ? "Python code, editable" : "Mã Python, sửa được"}</label>
        <textarea id={"code-" + example.id} value={code} spellCheck={false} autoCapitalize="off" autoCorrect="off"
          rows={Math.min(18, code.split("\n").length + 1)} onChange={e => setCode(e.currentTarget.value)} />
        <div className="pylib-actions">
          {busy
            ? <button type="button" onClick={() => { stopPython(); setLive({ result: { ok: false, error: "stop" } }); }}>{en ? "Stop" : "Dừng"}</button>
            : <button type="button" className="pylib-run" onClick={run}>
              {en ? "Run" : "Chạy"}{download > 0 && <>{" "}<small>{warm
                ? (en ? `(about ${download} MB more)` : `(tải thêm khoảng ${download} MB)`)
                : (en ? `(first time about ${download} MB)` : `(lần đầu tải khoảng ${download} MB)`)}</small></>}
            </button>}
          <button type="button" className="prog-link" disabled={code === example.code}
            onClick={() => { setCode(example.code); setLive(null); }}>{en ? "Restore code" : "Khôi phục mã"}</button>
          <button type="button" className="prog-link" onClick={async () => {
            try { await navigator.clipboard.writeText(code); setCopied(true); } catch { setCopied(false); }
          }}>{copied ? (en ? "Code copied" : "Đã sao chép mã") : (en ? "Copy code" : "Sao chép mã")}</button>
        </div>
      </div>
      <div className="pylib-output" aria-live="polite">
        {busy && <p role="status">{phaseText(live.phase)}</p>}
        {!busy && !result && <>
          <span>{en ? "Output (run beforehand)" : "Kết quả (đã chạy sẵn)"}</span>
          <pre><samp>{saved.stdout}</samp></pre>
          {saved.figure && <img src={"/hinh-python/" + saved.figure} loading="lazy" width={340} height={220}
            alt={en ? "Figure drawn by this code" : "Hình do đoạn mã này vẽ"} />}
        </>}
        {result && <LiveResult result={result} lang={lang} />}
      </div>
      <p className="pylib-lesson">{en ? "Same maths in Bàn Toán: " : "Cùng phần toán trong Bàn Toán: "}
        <a href={example.lesson.href}>{pick(example.lesson.label, lang)}</a></p>
    </section>
  );
}

function LiveResult({ result, lang }: { result: RunResult; lang: Lang }) {
  const en = lang === "en";
  if (!result.ok) {
    const text = result.error === "stop"
      ? (en ? "Stopped. Press Run to start Python again." : "Đã dừng. Bấm Chạy để khởi động lại Python.")
      : (en ? "Python could not load. Check the connection and try again." : "Chưa tải được Python. Hãy kiểm tra kết nối mạng rồi thử lại.");
    return <p role="status" className="pylib-error">{text}</p>;
  }
  return <>
    <span>{en ? "Output of your run" : "Kết quả vừa chạy"}</span>
    {(result.stdout || !result.error) && <pre><samp>{result.stdout || (en ? "(nothing printed)" : "(không in gì)")}</samp></pre>}
    {result.clipped && <p className="pylib-error">{en ? "Output was cut short." : "Kết quả quá dài nên đã bị cắt bớt."}</p>}
    {result.error && <pre className="pylib-error"><samp>{result.error}</samp></pre>}
    {result.figures.map((png, i) => <img key={i} src={"data:image/png;base64," + png}
      alt={(en ? "Figure " : "Hình ") + (i + 1)} />)}
  </>;
}
