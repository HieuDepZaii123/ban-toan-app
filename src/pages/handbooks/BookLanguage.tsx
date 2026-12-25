import { selectEdition, t, useEdition } from "./language.ts";

export function BookLanguage() {
  const lang = useEdition();
  return <label className="hb-language" lang={lang}>
    {t(lang, "Ngôn ngữ sổ tay", "Handbook language")}
    <select value={lang} onChange={event => selectEdition(event.target.value)}>
      <option lang="vi" value="vi">Tiếng Việt</option>
      <option lang="en" value="en">English</option>
      <option lang="ja" value="ja">日本語</option>
      <option lang="fr" value="fr">Français</option>
    </select>
  </label>;
}

