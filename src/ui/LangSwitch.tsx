import { setLang } from "../lib/store.ts";
import { isEnglishPath } from "../lib/langPath.ts";
import { languages, saveInterfaceLanguage, type InterfaceLanguage, uiText as t, useInterfaceLanguage } from "./interfaceLanguage.ts";
import { useRoute } from "../lib/useRoute.ts";

export function LangSwitch({ className = "lang-switch" }: { className?: string }) {
  const lang = useInterfaceLanguage();
  const { path, replaceEdition } = useRoute();
  const change = (next: InterfaceLanguage) => {
    if (next === lang) return;
    saveInterfaceLanguage(next);
    const edition = next === "vi" ? "vi" : "en";
    setLang(edition);
    // The story has a shareable address in both languages. On other pages,
    // keep the current view unless the /en prefix would override the choice.
    if (isEnglishPath(path) || path === "/gioi-thieu" || path === "/khoa-hoc" || path.startsWith("/khoa-hoc/")) replaceEdition(edition);
  };
  return (
    <div className={className} role="group" aria-label={t(lang, "Ngôn ngữ", "Language")}>
      {(Object.keys(languages) as InterfaceLanguage[]).map(code => (
        <button key={code} type="button" lang={code} aria-pressed={lang === code} onClick={() => change(code)}>
          {languages[code]}
        </button>
      ))}
      {(lang === "fr" || lang === "ja") && (
        <small lang={lang} role="status">
          {lang === "fr" ? "Les cours non traduits sont affichés en anglais." : "未翻訳の教材は英語で表示されます。"}
        </small>
      )}
    </div>
  );
}
