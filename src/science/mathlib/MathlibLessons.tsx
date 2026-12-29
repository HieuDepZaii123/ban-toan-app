import { useContext, useEffect, useRef, useState } from "react";
import { RouteContext } from "../../lib/routeContext.ts";
import { MathText } from "../../ui/MathText.tsx";
import { Exercise } from "../ScienceExercise.tsx";
import { CheckAnswer } from "../ProgrammingDesk.tsx";
import { leanDrills, leanExamples, tactics, type LeanExample } from "./lessons.ts";
import { leanWebHref } from "./leanWeb.ts";
import "../pyLibs/pyLibs.css";

type Lang = "vi" | "en";
const pick = (pair: readonly [string, string], lang: Lang) => (lang === "en" ? pair[1] : pair[0]);

/** Mathlib của Lean: viết mệnh đề và chứng minh để máy kiểm từng bước. */
export function MathlibLessons({ lang }: { lang: Lang }) {
  const en = lang === "en";
  const route = useContext(RouteContext);
  const wanted = route ? new URLSearchParams(route.search).get("thu-vien") === "mathlib" : false;
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    if (wanted) section.current?.scrollIntoView?.({ block: "start" });
  }, [wanted]);
  return (
    <section className="pylib" id="mathlib-lean" ref={section} aria-labelledby="mathlib-title">
      <h2 id="mathlib-title">{en ? "Mathlib: proofs a computer checks, in Lean" : "Mathlib: chứng minh để máy kiểm, viết bằng Lean"}</h2>
      <p>{en
        ? "Lean is a programming language for writing mathematical proofs. Mathlib is its maths library, built by mathematicians around the world. SymPy computes an answer; Lean checks a proof line by line and accepts it only if every step follows, so a wrong step can never slip through."
        : "Lean là ngôn ngữ lập trình để viết chứng minh toán học. Mathlib là thư viện toán của Lean do các nhà toán học khắp thế giới cùng xây dựng. SymPy tính ra đáp số, còn Lean đọc chứng minh từng dòng và chỉ chấp nhận khi mọi bước đều đúng, nên một bước sai không thể lọt qua."}</p>
      <p className="pylib-note">{en
        ? "Lean with Mathlib is too large to run inside this page. Every proof below is checked by Lean 4.24 with a fixed Mathlib version each time Bàn Toán is updated. To edit and run one yourself, open it on Lean 4 Web, the official Lean site, which uses the newest Mathlib; the first load takes a little while."
        : "Lean cùng Mathlib quá lớn để chạy ngay trong trang này. Mỗi lần Bàn Toán cập nhật, mọi chứng minh bên dưới đều được Lean 4.24 với một bản Mathlib cố định kiểm lại. Muốn tự sửa và chạy, hãy mở trên Lean 4 Web, trang chính thức của Lean, dùng bản Mathlib mới nhất; lần đầu mở sẽ hơi lâu."}</p>
      <h3>{en ? "Tactics you will meet" : "Các chiến thuật (tactic) sẽ gặp"}</h3>
      <dl className="pylib-facts">
        {tactics.map(item => <div key={item.name} style={{ display: "contents" }}>
          <dt><code>{item.name}</code></dt><dd><MathText text={pick(item.what, lang)} /></dd>
        </div>)}
      </dl>
      {leanExamples.map((example, i) => <LeanCard key={example.id} example={example} lang={lang} number={i + 1} />)}
      <h3>{en ? "Try it yourself" : "Tự luyện"}</h3>
      {leanDrills.map((drill, i) => (
        <div className="pylib-drill" key={drill.id}>
          <Exercise drill={drill} lang={lang} number={i + 1}>
            <CheckAnswer answer={drill.answer} />
          </Exercise>
        </div>
      ))}
    </section>
  );
}

function LeanCard({ example, lang, number }: { example: LeanExample; lang: Lang; number: number }) {
  const en = lang === "en";
  const [copied, setCopied] = useState(false);
  const titleId = "lean-ex-" + example.id;
  return (
    <section className="pylib-example" aria-labelledby={titleId}>
      <h4 id={titleId}>{number}. <MathText text={pick(example.title, lang)} /></h4>
      <p><MathText text={pick(example.note, lang)} /></p>
      <div className="pylib-output">
        <span>{en ? "Lean code, checked by Lean" : "Mã Lean, đã được Lean kiểm"}</span>
        <pre className="lean-code" tabIndex={0}><code>{example.code}</code></pre>
      </div>
      <div className="pylib-actions">
        <a className="prog-link" href={leanWebHref(example.code)} target="_blank" rel="noopener noreferrer">
          {en ? "Open on Lean 4 Web" : "Mở trên Lean 4 Web"}
        </a>
        <button type="button" className="prog-link" onClick={async () => {
          try { await navigator.clipboard.writeText(example.code); setCopied(true); } catch { setCopied(false); }
        }}>{copied ? (en ? "Code copied" : "Đã sao chép mã") : (en ? "Copy code" : "Sao chép mã")}</button>
      </div>
      <p className="pylib-lesson">{en ? "Same maths in Bàn Toán: " : "Cùng phần toán trong Bàn Toán: "}
        <a href={example.lesson.href}>{pick(example.lesson.label, lang)}</a></p>
    </section>
  );
}
