import "./appLayout.css";
import type { ReactNode } from "react";
import { routePath } from "../lib/langPath.ts";
import { A } from "../lib/route.tsx";
import { useRoute } from "../lib/useRoute.ts";
import { AreaNav } from "./AreaNav.tsx";
import { BottomNav } from "./BottomNav.tsx";
import { Logo } from "./Logo.tsx";
import { Prefs } from "./Prefs.tsx";
import { QuickSearch } from "./QuickSearch.tsx";
import { uiText as t, useInterfaceLanguage } from "./interfaceLanguage.ts";

/**
 * Đầu trang chung cho mọi trang: logo | nhóm | Tùy chọn, Mục lục; hàng thứ hai mặc định là các trang
 * trong nhóm đang mở. Trang nào cần hàng riêng (tờ chuyên đề) thì truyền `sub`.
 * Trên điện thoại, các khu chuyển xuống thanh dưới đáy (BottomNav).
 * Nút Blog đứng cạnh Tìm kiếm để có đường bấm thẳng tới /blog ở mọi cỡ màn hình.
 */
export function SiteHeader({ sub }: { sub?: ReactNode }) {
  return (
    <>
    <header className="bar">
      <A className="brand" href="/"><Logo /> Bàn Toán</A>
      <AreaNav sub={sub} />
      <div className="bar-actions">
        <BlogLink />
        <QuickSearch />
        <Prefs />
      </div>
    </header>
    <BottomNav />
    </>
  );
}

function BlogLink() {
  const { path } = useRoute();
  const lang = useInterfaceLanguage();
  const here = routePath(path) === "/blog";
  return (
    <A className="head-btn blog-link" href="/blog" title={t(lang, "Đọc blog Bàn Toán", "Read the Bàn Toán blog")}
      aria-current={here ? "page" : undefined}>
      <svg className="head-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 4h10l4 4v12H5z" /><path d="M15 4v4h4M8.5 12h7M8.5 15.5h7" />
      </svg>
      <span>Blog</span>
    </A>
  );
}
