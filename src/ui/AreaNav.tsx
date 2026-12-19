import type { ReactNode } from "react";
import { routePath } from "../lib/langPath.ts";
import { A } from "../lib/route.tsx";
import { uiText as t, useInterfaceLanguage } from "./interfaceLanguage.ts";
import { useRoute } from "../lib/useRoute.ts";
import { NAV_GROUPS, locate } from "./navLinks.ts";

/** Tab nhóm trên thanh đầu trang và hàng trang con của nhóm đang mở (hoặc hàng `sub` do trang truyền vào). */
export function AreaNav({ sub }: { sub?: ReactNode }) {
  const { path } = useRoute();
  const lang = useInterfaceLanguage();
  const here = locate(routePath(path));
  const top = NAV_GROUPS.filter((group) => group.top);
  return (
    <>
      <nav lang={lang} className="area-nav" aria-label={t(lang, "Khu vực", "Sections")}>
        {top.map((group) => (
          <A key={group.id} href={group.pages[0]?.href ?? "/"} aria-current={here?.group.id === group.id ? "true" : undefined}>
            {t(lang, group.label, group.en)}
          </A>
        ))}
      </nav>
      {sub !== undefined ? sub : here && here.group.pages.length > 1 ? (
        <nav lang={lang} className="sub-nav" aria-label={lang === "fr" || lang === "ja" ? t(lang, here.group.label, here.group.en) : t(lang, `Trong mục ${here.group.label}`, `In ${here.group.en}`)}>
          {here.group.pages.map((page) => (
            <A key={page.id} href={page.href} aria-current={here.page.id === page.id ? "page" : undefined}>
              {t(lang, page.label, page.en)}
            </A>
          ))}
        </nav>
      ) : null}
    </>
  );
}
