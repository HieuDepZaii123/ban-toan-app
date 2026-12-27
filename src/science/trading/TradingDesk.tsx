import { useState } from "react";
import { Exercise } from "../ScienceExercise.tsx";
import type { ScienceLayer } from "../lessons.ts";
import { tradingUnits } from "./curriculum.ts";
import { references, type Level, type Tr } from "./reading.ts";
import { BookLab } from "./BookLab.tsx";
import { EventLab } from "./EventLab.tsx";
import { StrategyLab } from "./StrategyLab.tsx";
import "./trading.css";

type Props = {
  level: Level;
  choose: (level: Level) => void;
  lang: "vi" | "en";
  locale: string;
  translate: (english: string) => string;
  drills: ScienceLayer["drill"][];
};

export function TradingDesk({ level, choose, lang, locale, translate, drills }: Props) {
  const [expanded, setExpanded] = useState(true);
  const t: Tr = (vi, en) => lang === "vi" ? vi : translate(en);
  const names = {
    basic: t("Dòng lệnh và broker", "Order flow and brokers"),
    exam: t("Phân tích và tin tức", "Analysis and news"),
    adv: t("Backtest và Monte Carlo", "Backtest and Monte Carlo"),
  };
  return <section className="trade" aria-labelledby="trade-title">
    <header className="trade-head">
      <div>
        <div className="trade-eyebrow">{t("Thực hành tài chính", "Finance workshop")} / BTX</div>
        <h2 id="trade-title">{t("Giao dịch bằng vốn ảo", "Trading with virtual capital")}</h2>
      </div>
      <button type="button" aria-expanded={expanded} aria-controls="trade-material" onClick={() => setExpanded(!expanded)}>
        {expanded ? t("Thu gọn", "Collapse") : t("Mở thực hành", "Open workshop")}
      </button>
    </header>
    <p className="trade-note">{t("Dữ liệu mẫu là giả lập. Bài học không kết nối tài khoản thật, không gửi lệnh ra thị trường và không đưa ra khuyến nghị đầu tư.",
      "Sample data are synthetic. This workshop has no live account connection, sends no market orders and provides no investment recommendations.")}</p>
    <div id="trade-material" hidden={!expanded}>
      <nav aria-label={t("Các phần thực hành tài chính", "Finance workshop sections")} className="trade-nav">
        {(["basic", "exam", "adv"] as const).map((key, i) =>
          <button type="button" key={key} aria-pressed={key === level} onClick={() => choose(key)}><span>0{i + 1}</span> {names[key]}</button>)}
      </nav>
      <div key={level} className="trade-lessons">
        {tradingUnits[level].map((item, i) => {
          const index = drills.findIndex(drill => drill.tradingId === item.id);
          const drill = drills[index];
          return <details key={item.id}>
            <summary>{level !== "adv" && <span>{i + 1}. </span>}{t(...item.title)}</summary>
            <div className="trade-copy">
              {item.read.map((pair, n) => <p key={n}>{t(...pair)}</p>)}
              <p className="trade-example"><strong>{t("Ví dụ", "Example")}</strong> · {t(...item.example)}</p>
              <p className="trade-warning"><strong>{t("Dễ nhầm", "Watch for")}</strong> · {t(...item.caution)}</p>
              {drill && <Exercise drill={drill} lang={lang} number={index + 2} />}
              <div className="trade-sources"><b>{t("Đọc thêm", "Further reading")}</b>
                {item.sources.map(key => <a key={key} href={references[key][1]} rel="noopener noreferrer" target="_blank">{references[key][0]} ↗</a>)}
              </div>
            </div>
          </details>;
        })}
      </div>
      {level === "basic" && <BookLab t={t} locale={locale} />}
      {level === "exam" && <EventLab t={t} locale={locale} />}
      <StrategyLab t={t} locale={locale} active={level === "adv"} />
    </div>
  </section>;
}
