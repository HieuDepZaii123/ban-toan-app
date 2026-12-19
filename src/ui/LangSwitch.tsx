import { setLang } from "../lib/store.ts";
import { isEnglishPath } from "../lib/langPath.ts";
import { t } from "../lib/text.ts";
import { useRoute } from "../lib/useRoute.ts";
import { useLang } from "./useLang.ts";

export function LangSwitch({ className = "lang-switch" }: { className?: string }) {
  const lang = useLang();
  const { path, replaceEdition } = useRoute();
  const change = (next: "vi" | "en") => {
    if (next === lang) return;
    setLang(next);
    // The story has a shareable address in both languages. On other pages,
    // keep the current view unless the /en prefix would override the choice.
    if (isEnglishPath(path) || path === "/gioi-thieu" || path === "/khoa-hoc" || path.startsWith("/khoa-hoc/")) replaceEdition(next);
  };
  return (
    <div className={className} role="group" aria-label={t(lang, "Ngôn ngữ", "Language")}>
      <button type="button" aria-pressed={lang === "vi"} onClick={() => change("vi")}>Tiếng Việt</button>
      <button type="button" aria-pressed={lang === "en"} onClick={() => change("en")}>English</button>
    </div>
  );
}
