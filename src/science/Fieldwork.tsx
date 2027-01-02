import { useReading } from "../content/i18n/useReading.ts";
﻿import {
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { RouteContext } from "../lib/routeContext.ts";
import { MathText } from "../ui/MathText.tsx";
import { uiText as t, useInterfaceLanguage } from "../ui/interfaceLanguage.ts";
import { useLang } from "../ui/useLang.ts";
import type { ScienceId } from "./catalog.ts";
import {
  casesFor,
  levels,
  projectByTopic,
  sources,
  studySkills,
  tracks,
} from "./fieldwork/index.ts";
import type {
  CaseStudy,
  Checkpoint,
  Entry,
  Level,
  Pair,
  Project,
  Source,
  Track,
  TrackStudy,
} from "./fieldwork/index.ts";
import "./fieldwork.css";
import { ProjectRecord, type Mark } from "../journey/ProjectRecord.tsx";

const ORDER: readonly Level[] = ["basic", "exam", "adv"];

function pick(pair: Pair, lang: "vi" | "en") {
  return pair[lang === "en" ? 1 : 0];
}

function asTrack(id: string): Track | undefined {
  return (tracks as readonly string[]).includes(id) ? (id as Track) : undefined;
}

/** True when the typed value matches within tolerance; accepts decimals and a/b fractions. */
export function matchesCheckpoint(raw: string, value: number, tolerance = 0.001): boolean {
  const text = raw.trim().replace(/,/g, ".");
  if (!text) return false;
  const fraction = text.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(-?\d+(?:\.\d+)?)$/);
  if (fraction) {
    const denominator = Number(fraction[2]);
    if (!Number.isFinite(denominator) || denominator === 0) return false;
    const got = Number(fraction[1]) / denominator;
    return Math.abs(got - value) <= tolerance;
  }
  const got = Number(text);
  return Number.isFinite(got) && Math.abs(got - value) <= tolerance;
}

function formatValue(value: number, lang: string) {
  const rounded = Number.isInteger(value) ? value : Number(value.toPrecision(5));
  return rounded.toLocaleString(lang, { maximumFractionDigits: 5 });
}

function Sources({ ids, ui, label }: { ids: readonly Source[]; ui: ReturnType<typeof useInterfaceLanguage>; label?: string }) {
  const list = ids.map((id) => sources[id]);
  if (!list.length) return null;
  return (
    <div className="fieldwork-sources">
      <p><strong>{label ?? t(ui, "Nguồn tham chiếu", "References")}</strong></p>
      <ul>
        {list.map(([name, href]) => (
          <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{name}</a></li>
        ))}
      </ul>
    </div>
  );
}

export function CheckpointBox({ item, label, lang, onMark }: { onMark?: (mark?: Mark) => void; item: Checkpoint; label: string; lang: "vi" | "en" }) {
  const ui = useInterfaceLanguage();
  const inputId = useId();
  const statusId = useId();
  const [raw, setRaw] = useState("");
  const [status, setStatus] = useState<"idle" | "right" | "wrong">("idle");
  const [hint, setHint] = useState(false);
  const [solution, setSolution] = useState(false);
  const { translate } = useReading("sciencePractice");
  const unit = translate(pick(item.unit, lang));
  function submit(event: FormEvent) {
    event.preventDefault();
    const right = matchesCheckpoint(raw, item.value, item.tolerance);
    setStatus(right ? "right" : "wrong");
    onMark?.(raw.trim() ? { answer: raw.trim(), right } : undefined);
  }
  return (
    <div className="fieldwork-check" role="group" aria-label={label}>
      <p><strong>{label}.</strong> <MathText text={translate(pick(item.prompt, lang))} /></p>
      <form className="fieldwork-answer" onSubmit={submit}>
        <label htmlFor={inputId}>{t(ui, "Câu trả lời", "Your answer")}{unit ? ` (${unit})` : ""}
          <input
            id={inputId}
            value={raw}
            inputMode="decimal"
            autoComplete="off"
            aria-describedby={statusId}
            onChange={(event) => { setRaw(event.target.value); setStatus("idle"); onMark?.(); }}
          />
        </label>
        <button type="submit" className="text-btn">{t(ui, "Kiểm tra", "Check")}</button>
      </form>
      <div id={statusId} role="status" className="fieldwork-status" data-state={status}>
        {status === "right" && <p>{t(ui, "Chính xác.", "Correct.")}</p>}
        {status === "wrong" && <p>{t(ui, "Chưa đúng. Thử lại hoặc xem gợi ý.", "Not yet. Try again or open the hint.")}</p>}
      </div>
      <div className="read-switch">
        <button type="button" aria-expanded={hint} onClick={() => setHint(!hint)}>
          {hint ? t(ui, "Ẩn gợi ý", "Hide hint") : t(ui, "Xem gợi ý", "Show hint")}
        </button>
        <button type="button" aria-expanded={solution} onClick={() => setSolution(!solution)}>
          {solution ? t(ui, "Ẩn lời giải", "Hide solution") : t(ui, "Xem lời giải", "Show solution")}
        </button>
      </div>
      {hint && <p className="lecture-note"><MathText text={translate(pick(item.hint, lang))} /></p>}
      {solution && (
        <>
          <ol className="steps">
            {item.steps.map((step) => <li key={step[0]}><MathText text={translate(pick(step, lang))} /></li>)}
          </ol>
          <p><b>{t(ui, "Đáp số:", "Answer:")}</b> {formatValue(item.value, ui)}{unit ? ` ${unit}` : ""}</p>
        </>
      )}
    </div>
  );
}

function CaseView({
  entry,
  item,
  open,
  onToggle,
  lang,
}: {
  entry: Entry;
  item: CaseStudy;
  open: boolean;
  onToggle: () => void;
  lang: "vi" | "en";
}) {
  const ui = useInterfaceLanguage();
  const bodyId = useId();
  const facts: [string, Pair][] = [
    [t(ui, "Ý chính", "Key idea"), item.principle],
    [t(ui, "Quy tắc", "Rule"), item.rule],
    [t(ui, "Ví dụ", "Worked example"), item.example],
    [t(ui, "Cạm bẫy", "Common trap"), item.trap],
  ];
  return (
    <article className="fieldwork-case" id={`case-${entry.id}`}>
      <h4 className="fieldwork-case-title">
        <button
          type="button"
          className="fieldwork-case-toggle"
          aria-expanded={open}
          aria-controls={bodyId}
          onClick={onToggle}
        >
          <span className="fieldwork-caret" aria-hidden="true">{open ? "▾" : "▸"}</span>
          <MathText text={pick(entry.title, lang)} />
        </button>
      </h4>
      {open && (
        <div id={bodyId} className="fieldwork-case-body">
          <dl className="fieldwork-facts">
            {facts.map(([term, text]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd><MathText text={pick(text, lang)} /></dd>
              </div>
            ))}
          </dl>
          <CheckpointBox item={item.practice} label={t(ui, "Tự kiểm tra", "Checkpoint")} lang={lang} />
          {item.code && (
            <details className="fieldwork-code">
              <summary>{item.code.filename} · {t(ui, "kết quả in ra", "printed output")}: <code>{item.code.expected}</code></summary>
              <pre className="code-block">{item.code.body}</pre>
            </details>
          )}
          <Sources ids={item.sources} ui={ui} />
        </div>
      )}
    </article>
  );
}

function csvTable(csv: string) {
  return csv.trim().split(/\r?\n/).map((line) => line.split(",").map((cell) => cell.trim()));
}

function ProjectView({ id, project, lang }: { id: ScienceId; project: Project; lang: "vi" | "en" }) {
  const ui = useInterfaceLanguage();
  const [marks, setMarks] = useState<(Mark | undefined)[]>([]);
  const rows = csvTable(project.csv);
  const head = rows[0] ?? [];
  const body = rows.slice(1);
  const csvHref = "data:text/csv;charset=utf-8," + encodeURIComponent(project.csv);
  return (
    <section className="fieldwork-project" aria-label={t(ui, "Dự án thực hành", "Applied project")}>
      <h3><MathText text={pick(project.question, lang)} /></h3>
      <p><MathText text={pick(project.context, lang)} /></p>
      <div className="fieldwork-table-actions">
        <a className="text-btn" href={csvHref} download={`du-an-${id}.csv`}>
          {t(ui, "Tải dữ liệu CSV", "Download CSV data")}
        </a>
      </div>
      <div className="fieldwork-table" role="region" aria-label={t(ui, "Bảng dữ liệu dự án", "Project data table")} tabIndex={0}>
        <table>
          <caption>{t(ui, "Dữ liệu dự án", "Project data")}</caption>
          <thead>
            <tr>
              {head.map((cell, index) => {
                const label = project.headers[index];
                return <th key={index} scope="col">{pick(label ?? [cell, cell], lang)}</th>;
              })}
            </tr>
          </thead>
          <tbody>
            {body.map((row, index) => (
              <tr key={index}>
                {row.map((cell, column) => <td key={column}>{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <details className="fieldwork-code">
        <summary>{t(ui, "CSV gốc để sao chép", "Raw CSV to copy")}</summary>
        <pre className="code-block">{project.csv}</pre>
      </details>
      <h4>{t(ui, "Các bước thực hiện", "Tasks")}</h4>
      <ol className="fieldwork-tasks">
        {project.tasks.map((task) => <li key={task[0]}><MathText text={pick(task, lang)} /></li>)}
      </ol>
      {project.checks.map((check, index) => (
        <CheckpointBox
          key={check.prompt[0]}
          item={check}
          onMark={mark => setMarks(old => project.checks.map((_, i) => index === i ? mark : old[i]))}
          label={`${t(ui, "Kiểm tra", "Check")} ${index + 1}`}
          lang={lang}
        />
      ))}
      <ProjectRecord id={id} lang={lang} checks={project.checks} marks={marks} />
      <dl className="fieldwork-facts">
        <div>
          <dt>{t(ui, "Sản phẩm", "Deliverable")}</dt>
          <dd><MathText text={pick(project.product, lang)} /></dd>
        </div>
        <div>
          <dt>{t(ui, "Mở rộng", "Extension")}</dt>
          <dd><MathText text={pick(project.extend, lang)} /></dd>
        </div>
      </dl>
      <details className="fieldwork-code">
        <summary>{t(ui, "Đối chiếu bằng Python", "Python cross-check")}</summary>
        <p className="lecture-note">
          {t(
            ui,
            "Đoạn mã giả định `rows` là các dòng CSV đã đọc bằng csv.DictReader. Kết quả in ra trùng với hai đáp số kiểm tra.",
            "The code assumes `rows` holds the CSV rows read with csv.DictReader. Its printed output matches the two checkpoint answers.",
          )}
        </p>
        <pre className="code-block">{project.python}</pre>
      </details>
      <Sources ids={project.sources} ui={ui} />
    </section>
  );
}

export function StudySkillsPanel({ topic, lang, heading = true }: { topic?: Track; lang: "vi" | "en"; heading?: boolean }) {
  const ui = useInterfaceLanguage();
  const uid = useId().replace(/:/g, "");
  const tips: TrackStudy | undefined = topic ? studySkills.tracks[topic] : undefined;
  return (
    <section className="fieldwork-skills" aria-labelledby={heading ? `fw-skills-${uid}` : undefined}>
      {heading && <h2 id={`fw-skills-${uid}`}>{pick(studySkills.title, lang)}</h2>}
      <p className="fieldwork-lead"><MathText text={pick(studySkills.intro, lang)} /></p>
      <div className="fieldwork-methods">
        {studySkills.methods.map((method) => (
          <article className="fieldwork-method" key={method.id}>
            <h3>{pick(method.title, lang)}</h3>
            <p><MathText text={pick(method.why, lang)} /></p>
            <ol>
              {method.how.map((step) => <li key={step[0]}><MathText text={pick(step, lang)} /></li>)}
            </ol>
            <p className="lecture-note"><MathText text={pick(method.evidence, lang)} /></p>
            <Sources ids={method.sources} ui={ui} label={t(ui, "Nguồn", "Source")} />
          </article>
        ))}
      </div>
      {tips && (
        <section className="fieldwork-tip" aria-labelledby={`fw-tip-${uid}`}>
          <h3 id={`fw-tip-${uid}`}>{t(ui, "Mẹo riêng cho mảng này", "Tips for this area")}</h3>
          <dl className="fieldwork-facts">
            <div>
              <dt>{t(ui, "Nên làm", "Do")}</dt>
              <dd><MathText text={pick(tips.do, lang)} /></dd>
            </div>
            <div>
              <dt>{t(ui, "Tránh", "Avoid")}</dt>
              <dd><MathText text={pick(tips.avoid, lang)} /></dd>
            </div>
            <div>
              <dt>{t(ui, "Tự kiểm tra", "Self-check")}</dt>
              <dd><MathText text={pick(tips.check, lang)} /></dd>
            </div>
          </dl>
        </section>
      )}
      <div className="fieldwork-templates">
        {[studySkills.session, studySkills.week].map((block) => (
          <article className="fieldwork-template" key={block.title[0]}>
            <h3>{pick(block.title, lang)}</h3>
            <p><MathText text={pick(block.intro, lang)} /></p>
            <ol>
              {block.steps.map((step) => <li key={step[0]}><MathText text={pick(step, lang)} /></li>)}
            </ol>
          </article>
        ))}
      </div>
      <p className="lecture-note fieldwork-limits"><MathText text={pick(studySkills.limits, lang)} /></p>
    </section>
  );
}

export function ScienceFieldwork({ id }: { id: ScienceId }) {
  const lang = useLang();
  const ui = useInterfaceLanguage();
  const route = useContext(RouteContext);
  const topic = asTrack(id);
  const project = projectByTopic[id];
  const cases = topic ? casesFor(topic) : [];
  const hasCases = cases.length > 0;
  const [localOpen, setLocalOpen] = useState<OpenSection | null>(null);
  const [localCase, setLocalCase] = useState<string | null>(null);
  const params = route ? new URLSearchParams(route.search) : null;
  const requestedCase = params?.get("case") ?? null;
  const routeCase = requestedCase && cases.some(({ entry }) => entry.id === requestedCase) ? requestedCase : null;
  const routeOpen: OpenSection | null = !params
    ? null
    : routeCase || params.get("chuyen-sau") === "1"
      ? (hasCases ? "cases" : null)
      : params.get("du-an") === "1"
        ? "project"
        : params.get("phan") === "ky-nang"
          ? "skills"
          : null;
  const openSection = route ? routeOpen : localOpen;
  const openCase = route
    ? routeCase
    : localCase && cases.some(({ entry }) => entry.id === localCase)
      ? localCase
      : null;
  const uid = useId().replace(/:/g, "");
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const search = typeof window === "undefined" ? "" : window.location.search;
    const query = new URLSearchParams(search);
    if (query.has("case") || query.has("chuyen-sau") || query.has("du-an") || query.has("phan")) {
      rootRef.current?.scrollIntoView?.({ block: "start" });
    }
  }, [id]);

  function hrefFor(section: OpenSection | null, caseId: string | null) {
    const query = new URLSearchParams(route?.search ?? "");
    query.delete("case");
    query.delete("chuyen-sau");
    query.delete("du-an");
    query.delete("phan");
    if (section === "cases") {
      if (caseId) query.set("case", caseId);
      else query.set("chuyen-sau", "1");
    } else if (section === "project") {
      query.set("du-an", "1");
    } else if (section === "skills") {
      query.set("phan", "ky-nang");
    }
    const text = query.toString();
    return `/khoa-hoc/${id}${text ? `?${text}` : ""}`;
  }

  function toggleSection(section: OpenSection) {
    const next = openSection === section ? null : section;
    if (route) {
      route.go(hrefFor(next, next === "cases" ? openCase : null), "replace");
    } else {
      setLocalOpen(next);
      if (next !== "cases") setLocalCase(null);
    }
  }

  function toggleCase(caseId: string) {
    const next = openCase === caseId ? null : caseId;
    if (route) {
      route.go(hrefFor("cases", next), "replace");
    } else {
      setLocalOpen("cases");
      setLocalCase(next);
    }
  }

  return (
    <div className="fieldwork" ref={rootRef}>
      {hasCases && (
        <section className={"fieldwork-section" + (openSection === "cases" ? " is-open" : "")}>
          <h2 className="fieldwork-heading">
            <button
              type="button"
              className="fieldwork-disclosure"
              aria-expanded={openSection === "cases"}
              aria-controls={`fw-cases-${uid}`}
              onClick={() => toggleSection("cases")}
            >
              <span className="fieldwork-caret" aria-hidden="true">{openSection === "cases" ? "▾" : "▸"}</span>
              <span>{t(ui, "Chuyên sâu: tình huống thực tế", "Case studies: real-world decisions")}</span>
              <span className="fieldwork-count">{cases.length}</span>
            </button>
          </h2>
          {openSection === "cases" && (
            <div id={`fw-cases-${uid}`} className="fieldwork-disclosure-body">
              <p className="lecture-note">
                {t(
                  ui,
                  "Mỗi tình huống gồm ý chính, quy tắc, ví dụ, cạm bẫy và một câu tự kiểm tra. Bấm vào tên tình huống để mở.",
                  "Each case gives the key idea, rule, worked example, common trap and a checkpoint. Open a case by its title.",
                )}
              </p>
              {ORDER.map((level) => {
                const group = cases.filter(({ entry }) => entry.level === level);
                if (!group.length) return null;
                return (
                  <div className="fieldwork-level" key={level}>
                    <h3>{pick(levels[level], lang)}</h3>
                    {group.map(({ entry, study }) => (
                      <CaseView
                        key={entry.id}
                        entry={entry}
                        item={study}
                        open={openCase === entry.id}
                        onToggle={() => toggleCase(entry.id)}
                        lang={lang}
                      />
                    ))}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}
      {project && (
        <section className={"fieldwork-section" + (openSection === "project" ? " is-open" : "")}>
          <h2 className="fieldwork-heading">
            <button
              type="button"
              id="du-an"
              className="fieldwork-disclosure topic-anchor"
              aria-expanded={openSection === "project"}
              aria-controls={`fw-project-${uid}`}
              onClick={() => toggleSection("project")}
            >
              <span className="fieldwork-caret" aria-hidden="true">{openSection === "project" ? "▾" : "▸"}</span>
              <span>{t(ui, "Dự án thực hành", "Applied project")}</span>
              <span className="fieldwork-preview"><MathText text={pick(project.question, lang)} /></span>
            </button>
          </h2>
          {openSection === "project" && (
            <div id={`fw-project-${uid}`} className="fieldwork-disclosure-body">
              <ProjectView key={id} id={id} project={project} lang={lang} />
            </div>
          )}
        </section>
      )}
      <section className={"fieldwork-section" + (openSection === "skills" ? " is-open" : "")}>
        <h2 className="fieldwork-heading">
          <button
            type="button"
            className="fieldwork-disclosure"
            aria-expanded={openSection === "skills"}
            aria-controls={`fw-skills-${uid}`}
            onClick={() => toggleSection("skills")}
          >
            <span className="fieldwork-caret" aria-hidden="true">{openSection === "skills" ? "▾" : "▸"}</span>
            <span>{pick(studySkills.title, lang)}</span>
            <span className="fieldwork-preview">
              {t(
                ui,
                "Phương pháp học dựa trên bằng chứng, mẫu buổi học và lịch 7 ngày",
                "Evidence-based methods, a session template and a 7-day plan",
              )}
            </span>
          </button>
        </h2>
        {openSection === "skills" && (
          <div id={`fw-skills-${uid}`} className="fieldwork-disclosure-body">
            <StudySkillsPanel topic={topic} lang={lang} heading={false} />
          </div>
        )}
      </section>
    </div>
  );
}

type OpenSection = "cases" | "project" | "skills";
