import { useEffect, type ReactNode } from "react";
import { t } from "../lib/text.ts";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import { BusinessAnalysis } from "../finance/BusinessAnalysis.tsx";
import { Connections } from "../finance/Connections.tsx";
import { FinanceNav } from "../finance/FinanceNav.tsx";
import { GuideSections } from "../finance/GuideBlockView.tsx";
import { IncomeReader } from "../finance/IncomeReader.tsx";
import { LedgerSheet } from "../finance/LedgerSheet.tsx";
import { ProfitLab } from "../finance/ProfitLab.tsx";
import type { GuideSection } from "../finance/guide.ts";
import { statementsText } from "../finance/statementsText.ts";
import "../finance/finance.css";
import "../finance/statements.css";

export function StatementsPage() {
  const lang = useLang();
  const text = statementsText(lang);

  useEffect(() => {
    document.title = t(lang, "Đọc báo cáo tài chính · Bàn Toán", "Reading financial statements · Bàn Toán");
  }, [lang]);

  // The page loads lazily, so a link with #section must be followed after it renders.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView?.();
  }, []);

  const parts = [
    { id: "lai-lo", short: t(lang, "Lãi lỗ", "Profit"), title: t(lang, "Doanh thu, chi phí, lợi nhuận", "Revenue, cost and profit") },
    { id: "kqkd", short: t(lang, "Báo cáo kết quả", "Income statement"), title: t(lang, "Đọc báo cáo kết quả kinh doanh (income statement)", "How to read an income statement") },
    { id: "so-cai", short: t(lang, "Sổ cái và cân đối", "Ledger and balance"), title: t(lang, "Từ sổ cái đến bảng cân đối kế toán", "From the ledger to the balance sheet") },
    { id: "lien-ket", short: t(lang, "Ba báo cáo", "Three statements"), title: t(lang, "Ba báo cáo nối với nhau", "How the three statements connect") },
    { id: "von-luu-dong", short: t(lang, "Vốn lưu động", "Working capital"), title: t(lang, "Dòng tiền và chỉ số doanh nghiệp", "Business cash flow and ratios") },
  ] as const;
  const [money, income, ledger, links, business] = parts;

  return (
    <PageFrame
      kicker={t(lang, "Công cụ · Tài chính doanh nghiệp", "Tools · Business finance")}
      title={t(lang, "Đọc báo cáo tài chính", "Reading financial statements")}
      lead={t(lang, "Một quán cà phê nhỏ, một tháng, 15 bút toán: từ đó tách doanh thu, chi phí, lợi nhuận, đọc báo cáo kết quả kinh doanh và xem sổ cái biến thành bảng cân đối thế nào. Số liệu là giả định để học.", "One small coffee shop, one month, 15 entries: separate revenue, cost and profit, read the income statement and watch the ledger turn into a balance sheet. All figures are made up for learning.")}
    >
      <FinanceNav current="statements" lang={lang} />
      <div className="fs-page">
        <nav className="fs-toc" aria-label={t(lang, "Mục lục", "Contents")}>
          <ol>
            {parts.map((part, index) => (
              <li key={part.id}><a href={`#${part.id}`}><b>{index + 1}</b> {part.short}</a></li>
            ))}
          </ol>
        </nav>

        <Part id={money.id} title={`1. ${money.title}`} lead={t(lang, "Ba từ hay bị dùng lẫn với “tiền vào”, “tiền ra” và “tiền còn lại”. Lẫn một lần thôi là quán đông khách vẫn có thể hết tiền trả lương.", "Three words that get mixed up with money in, money out and money left. Mix them up once and a busy shop can still run out of cash for wages.")}>
          <Prose sections={text.money} />
          <ProfitLab lang={lang} />
          <Prose sections={text.margins} />
        </Part>

        <Part id={income.id} title={`2. ${income.title}`} lead={t(lang, "Báo cáo mở màn hoành tráng bằng doanh thu và kết thúc khiêm tốn bằng lãi sau thuế. Ở giữa là cả dàn nhân vật lần lượt đến xin tiền.", "It opens grandly with revenue and ends modestly with profit after tax. In between, a whole cast queues up asking for money.")}>
          <Prose sections={text.statementIntro} />
          <IncomeReader lang={lang} />
          <Prose sections={text.statementReading} />
        </Part>

        <Part id={ledger.id} title={`3. ${ledger.title}`} lead={t(lang, "Sổ cái là kho nguyên liệu, bảng cân đối là món đã bày ra đĩa. Từ năm tài chính bắt đầu 01/01/2026, Thông tư 99 gọi bảng này là “Báo cáo tình hình tài chính”.", "The ledger is the pantry; the balance sheet is the plated dish. For financial years starting on 1 January 2026 or later, Vietnam’s Circular 99 calls it the “statement of financial position”.")}>
          <Prose sections={text.ledgerIntro} />
          <LedgerSheet lang={lang} />
          <Prose sections={text.balanceProof} />
          <Prose sections={text.balanceReading} />
        </Part>

        <Part id={links.id} title={`4. ${links.title}`} lead={t(lang, "Ba góc máy quay cùng một sổ cái. Nếu chúng kể ba câu chuyện khác nhau thì người mất ngủ là kế toán.", "Three camera angles on one ledger. If they tell three different stories, someone in accounting is not sleeping tonight.")}>
          <Connections lang={lang} />
        </Part>
        <Part id={business.id} title={`5. ${business.title}`} lead={t(lang, "Có lãi chưa chắc có tiền: thử thay đổi công nợ và tồn kho.", "Profit does not guarantee cash: experiment with receivables, payables and inventory.")}>
          <BusinessAnalysis lang={lang} />
        </Part>
      </div>
    </PageFrame>
  );
}

function Part({ id, title, lead, children }: { id: string; title: string; lead: string; children: ReactNode }) {
  return (
    <section id={id} className="fs-section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      <p className="fs-sublead">{lead}</p>
      {children}
    </section>
  );
}

function Prose({ sections }: { sections: GuideSection[] }) {
  return (
    <div className="fs-card fs-prose">
      <GuideSections idPrefix="fs-" sections={sections} />
    </div>
  );
}
