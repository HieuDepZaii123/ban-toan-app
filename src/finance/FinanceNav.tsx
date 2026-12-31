import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import type { FinanceLang } from "./cashflow.ts";

/** Switches between the two personal-finance tools. */
export function FinanceNav({ current, lang }: { current: "cashflow" | "statements"; lang: FinanceLang }) {
  const items = [
    { id: "cashflow", href: "/quan-ly-tai-chinh", label: t(lang, "Sổ dòng tiền", "Cash-flow ledger") },
    { id: "statements", href: "/bao-cao-tai-chinh", label: t(lang, "Lãi lỗ và bảng cân đối", "Profit and balance sheet") },
  ] as const;
  return (
    <nav className="cf-tabs" aria-label={t(lang, "Công cụ tài chính", "Finance tools")}>
      {items.map(item => (
        <A key={item.id} href={item.href} className="cf-tab" aria-current={current === item.id ? "page" : undefined}>
          {item.label}
        </A>
      ))}
    </nav>
  );
}
