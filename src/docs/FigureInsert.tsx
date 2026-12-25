import { useState } from "react";
import { t } from "../lib/text.ts";
import { useLang } from "../ui/useLang.ts";
import { FIGURE_EXAMPLES, figureFrom, figureLine } from "./figures/index.ts";

/**
 * Ô chèn hình: gõ mô tả tiếng Việt, xem hình ngay, rồi chèn dòng [[Hình: ...]] vào bản soạn.
 * Hình do Bàn Toán tự vẽ trên máy, không gửi mô tả đi đâu và không tốn phí.
 */
export function FigureInsert({ onInsert, onClose }: { onInsert: (line: string) => void; onClose: () => void }) {
  const lang = useLang();
  const [description, setDescription] = useState(FIGURE_EXAMPLES[0]!);
  const made = figureFrom(description);
  return (
    <section className="doc-figure-panel tool-card" aria-labelledby="doc-figure-title">
      <h2 id="doc-figure-title">{t(lang, "Chèn hình vẽ", "Insert a figure")}</h2>
      <p className="lecture-note">{t(
        lang,
        "Mô tả hình bằng tiếng Việt. Bàn Toán tự vẽ trên máy, đúng số đo bạn ghi, không tốn phí và không gửi mô tả đi đâu.",
        "Describe the figure in Vietnamese. Bàn Toán draws it on this device, true to the measurements you give, at no cost and without sending the description anywhere.",
      )}</p>
      <label className="doc-figure-input">
        <span>{t(lang, "Mô tả hình", "Figure description")}</span>
        <textarea rows={2} value={description} maxLength={240} onChange={(event) => setDescription(event.target.value)} />
      </label>
      <div className="chips" role="group" aria-label={t(lang, "Mẫu mô tả", "Example descriptions")}>
        {FIGURE_EXAMPLES.map((example) => (
          <button key={example} type="button" aria-pressed={description === example} onClick={() => setDescription(example)}>{example}</button>
        ))}
      </div>
      {made.ok ? (
        <figure className="doc-figure" aria-live="polite" dangerouslySetInnerHTML={{ __html: made.figure.svg }} />
      ) : (
        <p className="doc-figure-error" role="status">{made.message}</p>
      )}
      <p className="doc-figure-actions">
        <button type="button" className="text-btn" disabled={!made.ok} onClick={() => onInsert(figureLine(description))}>{t(lang, "Chèn vào bản soạn", "Insert into the draft")}</button>
        <button type="button" className="text-btn" onClick={onClose}>{t(lang, "Đóng", "Close")}</button>
      </p>
    </section>
  );
}
