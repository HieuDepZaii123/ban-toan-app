import { AdvancedCalc } from "./AdvancedCalc.tsx";
import { CalculatorGuide } from "../calc/CalculatorGuide.tsx";
import { slots, registerKey, readRegisters, type Slot } from "../calc/memory.ts";
import { BASES, BASE_INPUT_LIMIT, convertBase } from "../calc/base.ts";
import { FunctionPlotter } from "../calc/FunctionPlotter.tsx";
import { useEffect, useRef, useState } from "react";
import { evaluate, formatCalc, type CalcCode, type CalcMode } from "../calc/evaluate.ts";
import { pushHistory, readAns, readHistory, readMode, writeAns, writeHistory, writeMode, type CalcEntry } from "../calc/memory.ts";
import type { Lang } from "../lib/math.ts";
import { t } from "../lib/text.ts";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";

const FUNCTIONS = [
  ["sin(", "sin"],
  ["cos(", "cos"],
  ["tan(", "tan"],
  ["ln(", "ln"],
  ["log(", "log"],
  ["sqrt(", "√"],
  ["^", "xʸ"],
  ["abs(", "|x|"],
] as const;

const panels = [
  ["Cơ bản", "Basic", FUNCTIONS, "", ""],
  ["Nâng cao", "Advanced", [
    ["asin(", "asin"], ["acos(", "acos"], ["atan(", "atan"], ["cbrt(", "∛"],
    ["exp(", "eˣ"], ["logb(", "logᵦ"], ["hypot(", "hypot"], [",", ","],
  ], "Góc theo DEG/RAD · logb(2,8) = 3 · hypot(3,4) = 5", "Angles in DEG/RAD · logb(2,8) = 3 · hypot(3,4) = 5"],
  ["Số học & tổ hợp", "Numbers & counting", [
    ["!", "n!"], ["%", "%"], ["ncr(", "nCr"], ["npr(", "nPr"],
    ["gcd(", "gcd"], ["lcm(", "lcm"], ["mod(", "mod"], [",", ","],
  ], "Chọn 2 từ 5: nCr(5,2) = 10 · Có xét thứ tự: nPr(5,2) = 20", "Choose 2 of 5: nCr(5,2) = 10 · Ordered: nPr(5,2) = 20"],
  ["Thống kê", "Statistics", [
    ["sum(", "sum"], ["mean(", "mean"], ["median(", "median"], ["min(", "min"],
    ["max(", "max"], ["sd(", "σ"], ["stdev(", "s"], [",", ","],
  ], "mean(2,4,9) = 5 · Độ lệch chuẩn σ chia cho n trong phương sai, s dùng n − 1.", "mean(2,4,9) = 5 · Standard deviation uses n (σ) or n − 1 (s) in the variance."],
  ["Làm tròn", "Rounding", [
    ["round(", "round"], ["floor(", "floor"], ["ceil(", "ceil"], ["abs(", "|x|"],
  ], "round lấy số nguyên gần nhất, khi hòa chọn số lớn hơn. floor làm tròn xuống, ceil làm tròn lên.", "round takes the nearest integer with ties toward +∞. floor rounds down, ceil rounds up."],
] as const;

const KEYS = [
  ["(", "("],
  [")", ")"],
  ["pi", "π"],
  ["e", "e"],
  ["7", "7"],
  ["8", "8"],
  ["9", "9"],
  ["/", "÷"],
  ["4", "4"],
  ["5", "5"],
  ["6", "6"],
  ["*", "×"],
  ["1", "1"],
  ["2", "2"],
  ["3", "3"],
  ["-", "−"],
  ["0", "0"],
  [".", "."],
  ["Ans", "Ans"],
  ["+", "+"],
] as const;

function explain(code: CalcCode, lang: Lang): string {
  if (code === "angle") return t(lang, "asin và acos nhận giá trị từ −1 đến 1.", "asin and acos require values from −1 to 1.");
  if (code === "integer") return t(lang, "Cần số nguyên trong phạm vi an toàn.", "Use safe integers.");
  if (code === "count") return t(lang, "Dùng số nguyên an toàn với n ≥ 0 và 0 ≤ r ≤ n.", "Use safe integers with n ≥ 0 and 0 ≤ r ≤ n.");
  if (code === "base") return t(lang, "Cơ số logarit phải dương và khác 1.", "Use a positive log base other than 1.");
  if (code === "sample") return t(lang, "Cần ít nhất hai giá trị để tính s.", "Sample deviation needs at least two values.");
  if (code === "domain") return t(lang, "Phép tính không xác định trong miền số thực.", "Undefined in the real numbers.");
  if (code === "div0") return t(lang, "Không chia được cho 0.", "Cannot divide by zero.");
  if (code === "sqrt") return t(lang, "Căn của số âm không có trong số thực.", "Square root of a negative number is not real.");
  if (code === "log") return t(lang, "Logarit chỉ nhận số dương.", "Logarithm needs a positive number.");
  if (code === "tan") return t(lang, "tan không xác định tại góc này.", "tan is undefined at this angle.");
  if (code === "overflow") return t(lang, "Kết quả quá lớn.", "The result is too large.");
  if (code === "empty") return t(lang, "Ô nhớ đang trống. Hãy lưu một giá trị trước.", "Store a value in the empty register first.");
  if (code === "ans") return t(lang, "Chưa có đáp án trước.", "There is no previous answer yet.");
  return t(lang, "Biểu thức chưa đúng cú pháp.", "That expression is not valid.");
}

export function CalcPage() {
  const [advanced, setAdvanced] = useState(false);
  const lang = useLang();
  const field = useRef<HTMLInputElement>(null);
  const [group, setGroup] = useState(0);
  const panel = panels[group]!;
  const [expr, updateExpr] = useState("");
  const [shown, setShown] = useState("");
  const [error, setError] = useState("");
  const [mode, setMode] = useState<CalcMode>(() => readMode(localStorage));
  const [history, setHistory] = useState<CalcEntry[]>(() => readHistory(localStorage));
  const [registers, setRegisters] = useState(() => readRegisters(localStorage));
  const [slot, setSlot] = useState<Slot>("M");
  const [notice, setNotice] = useState("");
  const stored = registers[slot];
  const [ans, setAns] = useState<number | null>(() => readAns(localStorage));

  useEffect(() => {
    document.title = t(lang, "Máy tính · Bàn Toán", "Calculator · Bàn Toán");
  }, [lang]);

  useEffect(() => {
    writeMode(mode, localStorage);
    writeHistory(history, localStorage);
    writeAns(ans, localStorage);
  }, [mode, history, ans]);

  function setExpr(value: string) {
    updateExpr(value);
    setError("");
    setShown("");
  }

  function place(token: string) {
    const el = field.current;
    if (!el) {
      setExpr(expr + token);
      return;
    }
    const start = el.selectionStart ?? expr.length;
    const end = el.selectionEnd ?? expr.length;
    const insert = start !== end && token.endsWith("(") ? token + expr.slice(start, end) + ")" : token;
    const next = expr.slice(0, start) + insert + expr.slice(end);
    setExpr(next);
    const cursor = start + insert.length;
    window.requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(cursor, cursor);
    });
  }

  function backspace() {
    const el = field.current;
    if (!el) {
      setExpr(expr.slice(0, -1));
      return;
    }
    const start = el.selectionStart ?? expr.length;
    const end = el.selectionEnd ?? expr.length;
    const from = start === end ? Math.max(0, start - 1) : start;
    const next = expr.slice(0, from) + expr.slice(end);
    setExpr(next);
    window.requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(from, from);
    });
  }

  function run() {
    const source = expr.trim();
    if (!source) {
      setShown("");
      setError(explain("syntax", lang));
      return;
    }
    const outcome = evaluate(source, mode, ans, registers);
    if (!outcome.ok) {
      setShown("");
      setError(explain(outcome.code, lang));
      return;
    }
    const result = formatCalc(outcome.value);
    setShown(result);
    setError("");
    setAns(outcome.value);
    setHistory((current) => pushHistory(current, { expr: source, result }));
  }

  function save(value: number | undefined) {
    if (value !== undefined && !Number.isFinite(value)) {
      setNotice(explain("overflow", lang));
      return;
    }
    const next = { ...registers };
    if (value === undefined) delete next[slot];
    else next[slot] = value;
    setRegisters(next);
    if (new RegExp("(^|[^a-z])" + slot + "([^a-z]|$)", "i").test(expr)) setExpr(expr);
    try {
      localStorage.setItem(registerKey, JSON.stringify(next));
      setNotice(value === undefined ? t(lang, "Đã xóa ", "Cleared ") + slot : slot + " = " + formatCalc(value));
    } catch {
      setNotice(t(lang, "Chỉ lưu được trong phiên này.", "Available for this session only."));
    }
  }

  function clearHistory() {
    setHistory([]);
  }

  return (
    <PageFrame
      kicker={t(lang, "Máy tính", "Calculator")}
      title={t(lang, "Máy tính khoa học", "Scientific calculator")}
      lead={t(
        lang,
        "Chọn nhóm phím để tính góc, tổ hợp hoặc thống kê. Dùng Ans để tính tiếp.",
        "Choose a keypad for angles, counting or statistics. Use Ans to continue.",
      )}
    >
      <div className="read-switch">
        <button type="button" aria-pressed={!advanced} onClick={() => setAdvanced(false)}>{t(lang, "Máy tính và đồ thị", "Calculator and graphs")}</button>
        <button type="button" aria-pressed={advanced} onClick={() => setAdvanced(true)}>{t(lang, "Phương trình, thống kê và giải tích", "Equations, statistics and calculus")}</button>
      </div>
      {advanced && <AdvancedCalc />}
      <div hidden={advanced}>
      <CalculatorGuide lang={lang} mode={mode} load={value => {
        setExpr(value);
        field.current?.focus();
      }} />
      <section className="calc" id="may-tinh" aria-label={t(lang, "Máy tính khoa học", "Scientific calculator")}>
        <div className="calc-screen">
          <input
            ref={field}
            value={expr}
            aria-label={t(lang, "Biểu thức", "Expression")}
            inputMode="text"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            placeholder="2+3*4"
            onChange={(event) => setExpr(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === "=") {
                event.preventDefault();
                run();
              }
            }}
          />
          <p className={error ? "calc-result is-error" : "calc-result"} role="status">{error || shown || "0"}</p>
        </div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,flexWrap:"wrap"}}>
          <a href="#calc-plot" onClick={event => {
            event.preventDefault();
            const plot = document.getElementById("calc-plot");
            plot?.focus({preventScroll:true});
            plot?.scrollIntoView();
          }}>{t(lang,"Vẽ đồ thị ↓","Plot functions ↓")}</a>
          <small>Ans = {ans === null ? "—" : formatCalc(ans)}</small>
        </div>
        <details className="calc-help" style={{marginTop:0,overflowWrap:"anywhere"}}>
          <summary>{t(lang,"Bộ nhớ","Memory")} · {slot} = {stored === undefined ? "—" : formatCalc(stored)}</summary>
          <div className="calc-fns">
            {slots.map(key => <button type="button" className="text-btn" key={key} aria-pressed={key === slot}
              onClick={() => { setSlot(key); setNotice(""); }}>{key}</button>)}
          </div>
          <p>{t(lang,"Nhấn = trước khi lưu. M+ và M− cộng hoặc trừ Ans vào ô đang chọn, bắt đầu từ 0.","Press = before saving. M+ and M− add or subtract Ans in the selected register, starting at zero.")}</p>
          <div className="calc-mode">
            <button type="button" disabled={ans === null} onClick={() => save(ans!)}>{t(lang,"Lưu Ans","Store Ans")}</button>
            <button type="button" disabled={stored === undefined} onClick={() => place(slot)}>{t(lang,"Chèn ","Insert ")}{slot}</button>
            <button type="button" disabled={ans === null} onClick={() => save((stored ?? 0) + ans!)}>M+</button>
            <button type="button" disabled={ans === null} onClick={() => save((stored ?? 0) - ans!)}>M−</button>
            <button type="button" disabled={stored === undefined} onClick={() => save(undefined)}>{t(lang,"Xóa ô ","Clear ")}{slot}</button>
          </div>
          <small role="status">{notice}</small>
        </details>
        <div className="calc-mode" role="group" aria-label={t(lang, "Đơn vị góc", "Angle unit")}>
          <button type="button" className="text-btn" aria-pressed={mode === "deg"} onClick={() => { setMode("deg"); setExpr(expr); }}>DEG</button>
          <button type="button" className="text-btn" aria-pressed={mode === "rad"} onClick={() => { setMode("rad"); setExpr(expr); }}>RAD</button>
        </div>
        <label style={{display:"grid", gridTemplateColumns:"auto minmax(0,1fr)", alignItems:"center", gap:10}}>
          {t(lang, "Nhóm phím", "Keypad")}
          <select value={group} onChange={event => setGroup(Number(event.target.value))} style={{minWidth:0,minHeight:44}}>
            {panels.map(([vi,en], i) => <option key={en} value={i}>{t(lang,vi,en)}</option>)}
          </select>
        </label>
        {panel[3] && <small>{t(lang,panel[3],panel[4])}</small>}
        <div className="calc-fns">
          {panel[2].map(([token, label]) => (
            <button key={token} type="button" className="text-btn" style={{fontSize:"clamp(.8rem, 3.6vw, 1rem)"}} title={token} onClick={() => place(token)}>{label}</button>
          ))}
        </div>
        <div className="calc-keys">
          {KEYS.map(([token, label]) => (
            <button key={token} type="button" onClick={() => place(token)}>{label}</button>
          ))}
          <button type="button" onClick={() => { setExpr(""); setShown(""); setError(""); }}>{t(lang, "Xóa", "Clear")}</button>
          <button type="button" aria-label={t(lang, "Xóa một ký tự", "Delete one character")} onClick={backspace}>←</button>
          <button type="button" className="calc-eq" onClick={run}>=</button>
        </div>
        <div className="calc-history">
          <div className="calc-history-head">
            <b>{t(lang, "Lịch sử", "History")}</b>
            {history.length > 0 ? <button type="button" className="text-btn" onClick={clearHistory}>{t(lang, "Xóa lịch sử", "Clear history")}</button> : null}
          </div>
          {history.length === 0 ? <p className="lecture-note">{t(lang, "Chưa có phép tính.", "No calculations yet.")}</p> : (
            <ul>
              {history.map((item) => (
                <li key={`${item.expr}=${item.result}`}>
                  <button type="button" onClick={() => setExpr(item.expr)} aria-label={t(lang, `Dùng lại ${item.expr}`, `Reuse ${item.expr}`)}>
                    <span>{item.expr}</span>
                    <b>{item.result}</b>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      <BaseConverter lang={lang} />
      <FunctionPlotter mode={mode} registers={registers} slot={slot} save={save} />
      </div>
    </PageFrame>
  );
}

function BaseConverter({ lang }: { lang: Lang }) {
  const [text, setText] = useState("");
  const [from, setFrom] = useState(10);
  const [to, setTo] = useState(2);
  const result = convertBase(text, from, to);
  const options = BASES.map(base => <option key={base} value={base}>{base}</option>);
  return <details className="calc-help">
    <summary>{t(lang, "Đổi cơ số", "Base conversion")}</summary>
    <label>{t(lang, "Số nguyên không âm", "Nonnegative integer")}
      <input value={text} onChange={event => setText(event.target.value)} spellCheck={false} />
    </label>
    <label>{t(lang, "Từ cơ số", "From base")}
      <select value={from} onChange={event => setFrom(Number(event.target.value))}>{options}</select>
    </label>
    <label>{t(lang, "Sang cơ số", "To base")}
      <select value={to} onChange={event => setTo(Number(event.target.value))}>{options}</select>
    </label>
    <p aria-live="polite" style={{ overflowWrap: "anywhere" }}>{text.trim() && (result ??
      (text.length > BASE_INPUT_LIMIT
        ? t(lang, `Nhập tối đa ${BASE_INPUT_LIMIT} ký tự.`, `Enter up to ${BASE_INPUT_LIMIT} characters.`)
        : t(lang, "Chữ số không hợp lệ cho cơ số đã chọn.", "Invalid digits for the selected base.")))}</p>
  </details>;
}
