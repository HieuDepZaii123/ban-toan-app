import "./bottomNav.css";
import { MOBILE_GROUPS } from "./navLinks.ts";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { routePath } from "../lib/langPath.ts";
import { A } from "../lib/route.tsx";
import { useRoute } from "../lib/useRoute.ts";
import { uiText as t, useInterfaceLanguage } from "./interfaceLanguage.ts";
import { NAV_GROUPS, locate } from "./navLinks.ts";

type GroupId = (typeof NAV_GROUPS)[number]["id"];

/** Bốn khu chính có tab riêng; các khu còn lại nằm trong ngăn Thêm. */
const MAIN: GroupId[] = [...MOBILE_GROUPS];

const SHORT: Partial<Record<GroupId, [string, string]>> = {
  practice: ["Luyện thi", "Practice"],
};

function Icon({ id }: { id: GroupId | "more" }) {
  const paths: Record<string, ReactNode> = {
    today: <><circle cx="12" cy="12" r="8" /><path d="M12 7v5l3 2" /></>,
    learn: <><path d="M4 6.5C6.5 5 9.5 5 12 6.5 14.5 5 17.5 5 20 6.5V18c-2.5-1.5-5.5-1.5-8 0-2.5-1.5-5.5-1.5-8 0z" /><path d="M12 6.5V18" /></>,
    practice: <><rect x="5" y="4" width="14" height="16" rx="2" /><path d="m8.5 12 2.5 2.5 4.5-5" /></>,
    explore: <><path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z" /><path d="M12 12 20 7.5M12 12 4 7.5M12 12v9" /></>,
    more: <><circle cx="6" cy="12" r="1.4" /><circle cx="12" cy="12" r="1.4" /><circle cx="18" cy="12" r="1.4" /></>,
  };
  return (
    <svg className="bottom-nav-icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[id] ?? paths.more}
    </svg>
  );
}

/**
 * Thanh điều hướng dưới đáy màn hình trên điện thoại: Hôm nay, Học, Luyện thi, Khám phá và Thêm.
 * Ngăn Thêm liệt kê Lớp học, Premium và các trang khác, nên không trang nào bị mất.
 * Trên màn hình rộng thanh này ẩn đi và thanh nhóm trên đầu trang vẫn như cũ.
 */
export function BottomNav() {
  const { path } = useRoute();
  const lang = useInterfaceLanguage();
  const here = locate(routePath(path));
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const extra = NAV_GROUPS.filter((group) => !MAIN.includes(group.id));
  const inExtra = here ? !MAIN.includes(here.group.id) : false;

  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    if (!open) return;
    sheet.current?.querySelector<HTMLElement>("a")?.focus();
    const close = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  // Gắn thẳng vào body: trang có hiệu ứng trượt khi mở, nên một thanh cố định nằm trong trang sẽ trượt theo.
  if (typeof document === "undefined") return null;
  return createPortal(
    <nav lang={lang} className="bottom-nav" aria-label={t(lang, "Khu chính", "Main sections")}>
      {open ? (
        <>
          <button type="button" className="bottom-nav-scrim" tabIndex={-1} aria-hidden="true" onClick={() => setOpen(false)} />
          <div ref={sheet} className="bottom-nav-sheet" id="bottom-nav-more">
            {extra.map((group) => (
              <section key={group.id} aria-label={t(lang, group.label, group.en)}>
                <h2>{t(lang, group.label, group.en)}</h2>
                <ul>
                  {group.pages.map((page) => (
                    <li key={page.id}>
                      <A href={page.href} onClick={() => setOpen(false)}
                        aria-current={here?.page.id === page.id ? "page" : undefined}>
                        {t(lang, page.label, page.en)}
                      </A>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </>
      ) : null}
      <ul className="bottom-nav-tabs">
        {MAIN.map((id) => {
          const group = NAV_GROUPS.find((item) => item.id === id);
          if (!group) return null;
          const [vi, en]: [string, string] = SHORT[id] ?? [group.label, group.en];
          return (
            <li key={id}>
              <A href={group.pages[0]?.href ?? "/"} aria-current={here?.group.id === id ? "true" : undefined}>
                <Icon id={id} />
                <span>{t(lang, vi, en)}</span>
              </A>
            </li>
          );
        })}
        <li>
          <button ref={toggle} type="button" aria-expanded={open} aria-controls="bottom-nav-more"
            data-current={inExtra || undefined} onClick={() => setOpen(!open)}>
            <Icon id="more" />
            <span>{t(lang, "Thêm", "More")}</span>
          </button>
        </li>
      </ul>
    </nav>,
    document.body,
  );
}
