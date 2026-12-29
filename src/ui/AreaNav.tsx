import { useState, type ReactNode } from "react";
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
  const [expanded,setExpanded]=useState(false);
  const top = NAV_GROUPS.filter((group) => group.top);
  return (
    <>
      <nav lang={lang} className="area-nav" aria-label={t(lang, "Khu vực", "Sections")}>
        {top.map((group) => (
          <A onClick={()=>setExpanded(false)} key={group.id} href={group.pages[0]?.href ?? "/"} aria-current={here?.group.id === group.id ? "true" : undefined}>
            {t(lang, group.label, group.en)}
          </A>
        ))}
      </nav>
      {sub !== undefined ? sub : here && here.group.pages.length > 1 ? (
        <nav lang={lang} className="sub-nav section-pages" data-open={expanded}
          onKeyDown={event=>{
            if(event.key==="Escape" && expanded){
              setExpanded(false);
              event.currentTarget.querySelector("button")?.focus();
            }
          }} aria-label={lang === "fr" || lang === "ja" ? t(lang, here.group.label, here.group.en) : t(lang, `Trong mục ${here.group.label}`, `In ${here.group.en}`)}>
          <button type="button" className="section-toggle" aria-expanded={expanded}
            onClick={()=>setExpanded(!expanded)}>
            <span>{here.group.label === here.page.label ? null : <>{t(lang,here.group.label,here.group.en)} / </>}<strong>{t(lang,here.page.label,here.page.en)}</strong></span>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="m4 7 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
          </button>
          {here.group.pages.map((page) => (
            <A onClick={()=>setExpanded(false)} key={page.id} href={page.href} aria-current={here.page.id === page.id ? "page" : undefined}>
              {t(lang, page.label, page.en)}
            </A>
          ))}
        </nav>
      ) : null}
    </>
  );
}
