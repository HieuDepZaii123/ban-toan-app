import { setLang } from "../lib/store.ts";
import { isEnglishPath, routePath } from "../lib/langPath.ts";
import { t } from "../lib/text.ts";
import { useRoute } from "../lib/useRoute.ts";
import { useLang } from "./useLang.ts";

/** Switching edition also moves between /en and the Vietnamese route, so the URL matches the page. */
function editionPath(path: string, next: "vi" | "en"): string {
  const base = routePath(path);
  return next === "en" ? (base === "/" ? "/en" : `/en${base}`) : base;
}

export function LangSwitch() {
  const lang = useLang();
  const { path, go } = useRoute();
  const change = (next: "vi" | "en") => {
    if (next === lang) return;
    setLang(next);
    if (next === "en") go(path);
    else if (isEnglishPath(path)) window.location.assign(editionPath(path, "vi"));
  };
  return (
    <div className="lang-switch" role="group" aria-label={t(lang, "Ngôn ngữ", "Language")}>
      <button type="button" aria-pressed={lang === "vi"} onClick={() => change("vi")}>Tiếng Việt</button>
      <button type="button" aria-pressed={lang === "en"} onClick={() => change("en")}>English</button>
    </div>
  );
}
