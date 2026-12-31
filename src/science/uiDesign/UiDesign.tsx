import { Fragment, useId, useState, type ReactNode } from "react";
import "../personalFinance/personalFinance.css";
import "./uiDesign.css";
import { WebAppLesson } from "./WebAppLesson.tsx";
import { DevOpsLesson } from "./DevOpsLesson.tsx";
import { WebProject } from "./WebProject.tsx";
import { AiEngineer } from "./AiEngineer.tsx";
import { colorRoles, uiTranslator, type UiCopyKey, type UiLang } from "./copy.ts";
import {
  COLORS,
  COLOR_KEYS,
  CONTRAST_PAIRS,
  H1_CLAMP,
  RADII,
  colorHex,
  contrastRatio,
  h1Size,
  readableTextOn,
  relativeLuminance,
  targetLevel,
  wcagLevel,
  type ColorKey,
  type UiTheme,
  type WcagLevel,
} from "./tokens.ts";

const LANG_INDEX: Record<UiLang, 0 | 1 | 2 | 3> = { vi: 0, en: 1, fr: 2, ja: 3 };
const CHECK_KEYS: readonly UiCopyKey[] = ["check1", "check2", "check3", "check4", "check5", "check6", "check7"];

/** Render `code` spans from backticks in the copy, e.g. `src/styles.css`. */
function rich(text: string): ReactNode[] {
  return text.split("`").map((part, index) =>
    index % 2 === 1 ? <code key={index}>{part}</code> : <Fragment key={index}>{part}</Fragment>,
  );
}

/** A living style guide for Bàn Toán, built from the real tokens in src/styles.css. */
export function UiDesign({ lang }: { lang: UiLang }) {
  const uid = useId();
  const t = uiTranslator(lang);
  const langIndex = LANG_INDEX[lang];
  const fmt = (x: number, digits = 2) => x.toLocaleString(lang, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const loose = (x: number, digits = 1) => x.toLocaleString(lang, { maximumFractionDigits: digits });

  const [theme, setTheme] = useState<UiTheme>("day");
  const [fg, setFg] = useState<ColorKey>("accent");
  const [bg, setBg] = useState<ColorKey>("sheet");
  const [viewport, setViewport] = useState(1200);
  const [target, setTarget] = useState(44);
  const [pressed, setPressed] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [motionKey, setMotionKey] = useState(0);

  const fgHex = colorHex(fg, theme);
  const bgHex = colorHex(bg, theme);
  const ratio = contrastRatio(fgHex, bgHex);
  const lumFg = relativeLuminance(fgHex);
  const lumBg = relativeLuminance(bgHex);
  const lighter = Math.max(lumFg, lumBg);
  const darker = Math.min(lumFg, lumBg);
  const checks: ReadonlyArray<{ key: UiCopyKey; pass: boolean }> = [
    { key: "checkAaNormal", pass: ratio >= 4.5 },
    { key: "checkAaaNormal", pass: ratio >= 7 },
    { key: "checkAaLarge", pass: ratio >= 3 },
    { key: "checkAaaLarge", pass: ratio >= 4.5 },
    { key: "checkUi", pass: ratio >= 3 },
  ];

  const audit = CONTRAST_PAIRS.map((pair) => ({
    ...pair,
    day: contrastRatio(colorHex(pair.fg, "day"), colorHex(pair.bg, "day")),
    night: contrastRatio(colorHex(pair.fg, "night"), colorHex(pair.bg, "night")),
  }));
  const minRatio = Math.min(...audit.flatMap((row) => [row.day, row.night]));
  const levelLabel = (level: WcagLevel): string =>
    level === "AA large" ? t("levelLarge") : level === "fail" ? t("failLabel") : level;

  const h1px = h1Size(viewport);
  const preferred = (H1_CLAMP.preferredVw / 100) * viewport;

  const targetStatus = targetLevel(target) === "AAA"
    ? t("targetStatusAaa", { px: target })
    : targetLevel(target) === "AA"
      ? t("targetStatusAa", { px: target })
      : t("targetStatusFail", { px: target });

  const swapColours = () => {
    setFg(bg);
    setBg(fg);
  };

  return (
    <section className="pf uid" aria-labelledby={`${uid}-title`}>
      <h3 id={`${uid}-title`}>{t("title")}</h3>
      <p className="uid-lead">{rich(t("intro"))}</p>

      <div className={`uid-board uid-theme ${theme === "day" ? "uid-day" : "uid-night"}`} data-testid="uid-board" data-theme-preview={theme}>
        <div className="uid-bar">
          <strong>{t("themeGroup")}</strong>
          <div className="uid-seg" role="group" aria-label={t("themeGroup")}>
            <button type="button" aria-pressed={theme === "day"} onClick={() => setTheme("day")}>{t("themeDay")}</button>
            <button type="button" aria-pressed={theme === "night"} onClick={() => setTheme("night")}>{t("themeNight")}</button>
          </div>
        </div>

        <section className="uid-sec" aria-labelledby={`${uid}-colors`}>
          <h4 id={`${uid}-colors`}>{t("colorsTitle")}</h4>
          <p>{t("colorsLead")}</p>
          <ul className="uid-swatches">
            {COLOR_KEYS.map((key) => {
              const hex = colorHex(key, theme);
              return (
                <li key={key} className="uid-swatch">
                  <div className="uid-chip" style={{ background: hex, color: readableTextOn(hex) }}>
                    <span>{hex.toUpperCase()}</span>
                  </div>
                  <div className="uid-swatch-name">
                    <code>{COLORS[key].cssVar}</code>
                    <span>{colorRoles[key][langIndex]}</span>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="uid-insight">{t("colorInsight")}</p>
        </section>

        <section className="uid-sec" aria-labelledby={`${uid}-contrast`}>
          <h4 id={`${uid}-contrast`}>{t("contrastTitle")}</h4>
          <p>{t("contrastLead")}</p>
          <ol className="uid-formula">
            <li>{t("step1")}</li>
            <li>{t("step2")}</li>
            <li>{t("step3")}</li>
          </ol>
          <ul className="uid-thresholds">
            <li>{t("thAaNormal")}</li>
            <li>{t("thAaLarge")}</li>
            <li>{t("thAaaNormal")}</li>
            <li>{t("thUi")}</li>
          </ul>

          <div className="uid-contrast">
            <div className="uid-panel">
              <div className="uid-select-row">
                <label htmlFor={`${uid}-fg`}>{t("fgLabel")}
                  <select id={`${uid}-fg`} aria-label={t("fgLabel")} value={fg} onChange={(event) => setFg(event.currentTarget.value as ColorKey)}>
                    {COLOR_KEYS.map((key) => <option key={key} value={key}>{COLORS[key].cssVar}</option>)}
                  </select>
                </label>
                <label htmlFor={`${uid}-bg`}>{t("bgLabel")}
                  <select id={`${uid}-bg`} aria-label={t("bgLabel")} value={bg} onChange={(event) => setBg(event.currentTarget.value as ColorKey)}>
                    {COLOR_KEYS.map((key) => <option key={key} value={key}>{COLORS[key].cssVar}</option>)}
                  </select>
                </label>
              </div>
              <button type="button" className="uid-btn-ghost" onClick={swapColours}>{t("swapLabel")}</button>
              <strong className="uid-ratio" data-testid="uid-ratio">{fmt(ratio)}:1</strong>
              <dl className="uid-kv">
                <div>
                  <dt>{t("luminanceLabel")} · {COLORS[fg].cssVar}</dt>
                  <dd>{fmt(lumFg, 4)}</dd>
                </div>
                <div>
                  <dt>{t("luminanceLabel")} · {COLORS[bg].cssVar}</dt>
                  <dd>{fmt(lumBg, 4)}</dd>
                </div>
                <div>
                  <dt>{t("calculationLabel")}</dt>
                  <dd>({fmt(lighter + 0.05, 4)} ÷ {fmt(darker + 0.05, 4)})</dd>
                </div>
              </dl>
            </div>

            <div className="uid-panel">
              <strong>{t("verdictLabel")}</strong>
              <ul className="uid-pills" aria-label={t("ratioLabel")}>
                {checks.map((check) => (
                  <li key={check.key} className={`uid-pill ${check.pass ? "is-pass" : "is-fail"}`}>
                    <span aria-hidden="true">{check.pass ? "✓" : "✗"}</span>
                    {t(check.key)} · {check.pass ? t("passLabel") : t("failLabel")}
                  </li>
                ))}
              </ul>
              <p className="uid-muted">{t("checksNote")}</p>
            </div>
          </div>

          <div className="uid-table-wrap" tabIndex={0} role="region" aria-label={t("auditTitle")}>
            <table>
              <caption>{t("auditTitle")}</caption>
              <thead>
                <tr>
                  <th scope="col">{t("auditPair")}</th>
                  <th scope="col" className="num">{t("auditDay")}</th>
                  <th scope="col" className="num">{t("auditNight")}</th>
                </tr>
              </thead>
              <tbody>
                {audit.map((row) => (
                  <tr key={`${row.fg}-${row.bg}`}>
                    <td>
                      <span className="uid-pair">
                        <code>{COLORS[row.fg].cssVar}</code> / <code>{COLORS[row.bg].cssVar}</code>
                      </span>
                    </td>
                    <td className="num">
                      {fmt(row.day)}<span className="uid-level">{levelLabel(wcagLevel(row.day))}</span>
                    </td>
                    <td className="num">
                      {fmt(row.night)}<span className="uid-level">{levelLabel(wcagLevel(row.night))}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="uid-muted">{t("auditNote", { count: CONTRAST_PAIRS.length, ratio: fmt(minRatio) })}</p>
        </section>

        <section className="uid-sec" aria-labelledby={`${uid}-type`}>
          <h4 id={`${uid}-type`}>{t("typeTitle")}</h4>
          <p>{t("typeLead")}</p>
          <ul className="uid-thresholds">
            <li>{t("typeFact1")}</li>
            <li>{t("typeFact2")}</li>
            <li>{t("typeFact3")}</li>
            <li>{t("typeFact4")}</li>
          </ul>
          <div className="uid-type-grid">
            <div className="uid-panel">
              <label className="uid-range" htmlFor={`${uid}-vw`}>
                <span>{t("viewportLabel")} · <b>{viewport}px</b></span>
                <input id={`${uid}-vw`} type="range" min={320} max={1440} step={1} value={viewport}
                  onChange={(event) => setViewport(event.currentTarget.valueAsNumber)} />
              </label>
              <div className="uid-readout" aria-live="polite">
                <strong data-testid="uid-h1">{t("h1At", { px: loose(h1px) })}</strong>
                <span>{t("clampMin")}</span>
                <span>{t("clampMid", { v: loose(preferred) })}</span>
                <span>{t("clampMax")}</span>
              </div>
              <p className="uid-muted">{t("clampExplain")}</p>
            </div>
            <div className="uid-type-sample" aria-hidden="true">
              <p className="uid-h1-demo" style={{ fontSize: `${h1px}px` }}>{t("typeSampleH1")}</p>
              <p className="uid-body-demo">{t("typeSampleBody")}</p>
              <p className="uid-label-demo">{t("typeSampleLabel")}</p>
            </div>
          </div>
        </section>

        <section className="uid-sec" aria-labelledby={`${uid}-space`}>
          <h4 id={`${uid}-space`}>{t("spaceTitle")}</h4>
          <p>{t("spaceLead")}</p>
          <ul className="uid-radii">
            {RADII.map((radius) => (
              <li key={radius}>
                <span className="uid-radius" style={{ borderRadius: `${radius}px` }} aria-hidden="true" />
                <span>{radius}px</span>
              </li>
            ))}
          </ul>
          <p className="uid-muted">{t("radiiNote")}</p>
          <div className="uid-target-grid">
            <div className="uid-panel">
              <label className="uid-range" htmlFor={`${uid}-target`}>
                <span>{t("targetLabel")} · <b>{target}px</b></span>
                <input id={`${uid}-target`} type="range" min={16} max={64} step={1} value={target}
                  onChange={(event) => setTarget(event.currentTarget.valueAsNumber)} />
              </label>
              <ul className="uid-thresholds">
                <li>{t("targetAa")}</li>
                <li>{t("targetAaa")}</li>
              </ul>
              <p className="uid-muted" aria-live="polite" data-testid="uid-target-status">{targetStatus}</p>
            </div>
            <div className="uid-target-stage" aria-hidden="true">
              <div className="uid-target-col">
                <span className="uid-target-box" style={{ width: `${target}px`, height: `${target}px` }}>
                  <span className="uid-target-dot" />
                </span>
                <small>{target}px</small>
              </div>
              <div className="uid-target-col">
                <span className="uid-target-box uid-target-ref">44</span>
                <small>Bàn Toán · 44px</small>
              </div>
            </div>
          </div>
          <p className="uid-muted">{rich(t("targetNote"))}</p>
        </section>

        <section className="uid-sec" aria-labelledby={`${uid}-states`}>
          <h4 id={`${uid}-states`}>{t("statesTitle")}</h4>
          <p>{t("statesLead")}</p>
          <div className="uid-states">
            <button className="pay-btn" type="button">{t("statePrimary")}</button>
            <div className="read-switch" role="group" aria-label={t("statesGroup")}>
              <button type="button" aria-pressed={pressed} onClick={() => setPressed((value) => !value)}>
                {pressed ? t("stateOn") : t("stateOff")}
              </button>
            </div>
            <button className="pay-btn" type="button" disabled>{t("stateDisabled")}</button>
          </div>
          <p className="uid-muted">{t("focusNote")}</p>

          <div className={`uid-motion ${reduced ? "uid-reduced" : ""}`} data-testid="uid-motion">
            <div className="uid-motion-stage" role="img" aria-label={t("motionStageLabel")}>
              <span className="uid-motion-card" key={motionKey}>{t("motionCard")}</span>
            </div>
            <div className="uid-states">
              <button className="pay-btn" type="button" onClick={() => setMotionKey((value) => value + 1)}>
                {t("motionReplay")}
              </button>
              <label className="uid-checkline">
                <input type="checkbox" checked={reduced} onChange={(event) => setReduced(event.currentTarget.checked)} />
                {t("motionReduced")}
              </label>
            </div>
          </div>
          <p className="uid-muted">{t("motionNote")}</p>
        </section>

        <section className="uid-sec" aria-labelledby={`${uid}-check`}>
          <h4 id={`${uid}-check`}>{t("checkTitle")}</h4>
          <ol className="uid-checklist">
            {CHECK_KEYS.map((key) => <li key={key}>{rich(t(key))}</li>)}
          </ol>
          <details className="uid-quiz">
            <summary>{t("quizTitle")}</summary>
            <p>{t("quizQ")}</p>
            <p className="uid-muted">{t("quizHint")}</p>
            <details>
              <summary>{t("solution")}</summary>
              <p>{t("quizA")}</p>
            </details>
          </details>
          <p className="uid-takeaway">{t("takeaway")}</p>
        </section>
        <WebAppLesson lang={lang} />
        <DevOpsLesson lang={lang} />
        <WebProject key={lang} lang={lang} />
        <AiEngineer lang={lang} />
      </div>

      <p className="uid-source">{rich(t("sourceNote"))}</p>
    </section>
  );
}
