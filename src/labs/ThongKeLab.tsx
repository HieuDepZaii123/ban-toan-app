import { useMemo, useState } from "react";
import { tkInit, tkRange } from "../content/params.ts";
import { decimalComma } from "../lib/format.ts";
import { t } from "../lib/text.ts";
import { Live } from "../ui/Live.tsx";
import { MathText } from "../ui/MathText.tsx";
import { Slider } from "../ui/Slider.tsx";
import { useLang } from "../ui/useLang.ts";
import { useLessonState } from "./lessonState.ts";

const BASE = [2, 4, 4, 6, 8] as const;

/** Trung bình, phương sai quần thể và độ lệch chuẩn. */
function spread(xs: readonly number[]): { mean: number; variance: number; sd: number } | null {
  if (xs.length === 0) return null;
  const mean = xs.reduce((sum, x) => sum + x, 0) / xs.length;
  const variance = xs.reduce((sum, x) => sum + (x - mean) ** 2, 0) / xs.length;
  return { mean, variance, sd: Math.sqrt(variance) };
}

/**
 * Thống kê mô tả: dãy 2, 4, 4, 6, 8 biến thành k·x + c. Kéo c thì cả dãy dời, phương sai đứng yên;
 * kéo k thì dãy giãn ra, phương sai nhân k². Bên dưới là ô tự nhập dữ liệu.
 */
export function ThongKeLab() {
  const lang = useLang();
  const { values, patch } = useLessonState("thong-ke", tkInit, tkRange);
  const c = values.c ?? 0;
  const k = values.k ?? 1;
  const moved = BASE.map((x) => k * x + c);
  const before = spread(BASE);
  const after = spread(moved);
  const show = (value: number) => decimalComma(Number(value.toFixed(2)), lang);
  /** Inside $…$ a bare comma gets operator spacing; {,} keeps 4,16 tight. */
  const tex = (value: number) => show(value).replace(",", "{,}");

  const lo = Math.min(...BASE, ...moved) - 1;
  const hi = Math.max(...BASE, ...moved) + 1;
  const xOf = (value: number) => 20 + ((value - lo) / (hi - lo)) * 360;

  const [typed, setTyped] = useState("2, 4, 4, 6, 8");
  const own = useMemo(() => spread(typed.split(/[;\s]+|,\s+/).map((part) => Number(part.replace(",", "."))).filter(Number.isFinite)), [typed]);

  const live = after
    ? t(lang, `Trung bình ${show(after.mean)}, phương sai ${show(after.variance)}.`, `Mean ${show(after.mean)}, variance ${show(after.variance)}.`)
    : "";

  return (
    <div className="stage tk-lab">
      <svg viewBox="0 0 400 110" className="tk-line" role="img" aria-label={live}>
        <line x1="20" y1="40" x2="380" y2="40" className="axis" />
        <line x1="20" y1="85" x2="380" y2="85" className="axis" />
        {BASE.map((x, index) => (
          <circle key={`a${index}`} cx={xOf(x)} cy={40 - (index === 2 ? 9 : 0)} r="5" className="tk-old" />
        ))}
        {moved.map((x, index) => (
          <circle key={`b${index}`} cx={xOf(x)} cy={85 - (index === 2 ? 9 : 0)} r="5" className="tk-new" />
        ))}
        {before ? <line x1={xOf(before.mean)} y1="22" x2={xOf(before.mean)} y2="50" className="tk-mean" /> : null}
        {after ? <line x1={xOf(after.mean)} y1="67" x2={xOf(after.mean)} y2="95" className="tk-mean" /> : null}
        <text x="20" y="16" className="tk-label">{t(lang, "Dãy gốc", "Original")}</text>
        <text x="20" y="62" className="tk-label">{`${show(k)}·x ${c < 0 ? "−" : "+"} ${show(Math.abs(c))}`}</text>
      </svg>
      <Slider label="c" min={-5} max={5} step={1} value={c} onChange={(next) => patch({ c: next })} />
      <Slider label="k" min={0.5} max={3} step={0.5} value={k} onChange={(next) => patch({ k: next })} />
      {after && before ? (
        <p className="note">
          <MathText
            text={t(
              lang,
              `Gốc: $\\bar x = ${tex(before.mean)}$, $s^2 = ${tex(before.variance)}$. Mới: $\\bar x = ${tex(after.mean)}$, $s^2 = ${tex(after.variance)}$, $s = ${tex(after.sd)}$.`,
              `Original: $\\bar x = ${tex(before.mean)}$, $s^2 = ${tex(before.variance)}$. New: $\\bar x = ${tex(after.mean)}$, $s^2 = ${tex(after.variance)}$, $s = ${tex(after.sd)}$.`,
            )}
          />
        </p>
      ) : null}
      <Live text={live} />
      <label className="tk-own">
        {t(lang, "Tự nhập dữ liệu, cách nhau bằng dấu chấm phẩy hoặc khoảng trắng", "Your own data, separated by semicolons or spaces")}
        <input value={typed} onChange={(event) => setTyped(event.target.value)} />
      </label>
      {own ? (
        <p className="note">
          {t(lang, "Trung bình", "Mean")} <strong>{show(own.mean)}</strong> · {t(lang, "phương sai", "variance")} <strong>{show(own.variance)}</strong> · {t(lang, "độ lệch chuẩn", "std. deviation")} <strong>{show(own.sd)}</strong>
        </p>
      ) : (
        <p className="note">{t(lang, "Nhập ít nhất một số.", "Enter at least one number.")}</p>
      )}
    </div>
  );
}
