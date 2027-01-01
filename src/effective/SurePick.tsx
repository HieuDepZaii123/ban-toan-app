import { t } from "../lib/text.ts";
import { useLang } from "../ui/useLang.ts";
import type { Sureness } from "./confidence.ts";

/** Trước khi chọn đáp án: «Chắc chắn» hay «Đang đoán». Không bắt buộc. */
export function SurePick({ value, onPick, disabled }: { value: Sureness | null; onPick: (next: Sureness | null) => void; disabled: boolean }) {
  const lang = useLang();
  return (
    <div className="sure-pick" role="group" aria-label={t(lang, "Bạn chắc đến đâu?", "How sure are you?")}>
      <span>{t(lang, "Trước khi chọn, bạn:", "Before choosing, you are:")}</span>
      {(["sure", "guess"] as const).map((item) => (
        <button key={item} type="button" className="text-btn" aria-pressed={value === item} disabled={disabled} onClick={() => onPick(value === item ? null : item)}>
          {item === "sure" ? t(lang, "Chắc chắn", "Sure") : t(lang, "Đang đoán", "Guessing")}
        </button>
      ))}
    </div>
  );
}
