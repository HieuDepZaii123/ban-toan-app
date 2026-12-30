import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { NAV_GROUPS } from "./navLinks.ts";
import { useLang } from "./useLang.ts";

/** Gia sư gửi câu hỏi lên máy chủ chỉ khi bản dựng bật VITE_TUTOR_ONLINE (như trong ChatPanel); nếu không, nó chạy trên máy. */
const TUTOR_ONLINE = import.meta.env.VITE_TUTOR_ONLINE === "true";

/** Chân trang chung: tên, một dòng về dữ liệu, và các trang nhóm "Khác" (không có tab trên đầu trang). */
export function SiteFooter() {
  const lang = useLang();
  const more = NAV_GROUPS.find((group) => group.id === "more")?.pages ?? [];
  return (
    <footer className="site-foot">
      <p>
        <b>Bàn Toán</b>
        <span className="site-foot-tag">{t(lang, "Không chỉ giải được bài toán, mà còn hiểu được Toán học.", "Not just solving the problem, but understanding mathematics.")}</span>
        <span>{TUTOR_ONLINE
          ? t(lang, "Tiến độ nằm trên máy này; câu hỏi gửi trợ lý thì rời máy. Sau lần mở đầu, bàn vẫn dùng được khi mất mạng.", "Progress stays on this device; questions sent to the tutor leave it. After the first load, the desk works offline.")
          : t(lang, "Tiến độ và câu hỏi gửi gia sư đều nằm trên máy này. Sau lần mở đầu, bàn vẫn dùng được khi mất mạng.", "Your progress and the questions you ask the tutor stay on this device. After the first load, the desk works offline.")}</span>
      </p>
      <nav aria-label={t(lang, "Trang khác", "More pages")}>
        {more.map((page) => (
          <A key={page.id} href={page.href}>{t(lang, page.label, page.en)}</A>
        ))}
      </nav>
    </footer>
  );
}
