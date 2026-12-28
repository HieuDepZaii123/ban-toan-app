import { useCallback, useEffect, useMemo, useState } from "react";
import { useInterfaceLanguage } from "../../ui/interfaceLanguage.ts";
import type { EnDict } from "./en.ts";

export function useReading(file: string, english: EnDict | null = null) {
  const language = useInterfaceLanguage();
  const key = language + "/" + file;
  const [original, setOriginal] = useState("");
  const [loaded, setLoaded] = useState<{ key: string; data: EnDict }>();
  useEffect(() => {
    if (!file || (language !== "fr" && language !== "ja")) return;
    let active = true;
    const source = language === "fr" ? import(`./fr/${file}.json`) : import(`./ja/${file}.json`);
    const supplement = file === "grade-3"
      ? language === "fr" ? import("./supplements/fr-3.json") : import("./supplements/ja-3.json")
      : Promise.resolve({ default: {} });
    void Promise.all([source, supplement]).then(([core, extra]) => {
      const data = { ...extra.default, ...core.default };
      if (active) setLoaded({ key, data });
    }).catch(() => {
      if (active) setLoaded({ key, data: {} });
    });
    return () => { active = false; };
  }, [file, key, language]);
  const comparing = original === key;
  const data = loaded?.key === key && !comparing ? loaded.data : null;
  const dict = useMemo(() => english && data ? { ...english, ...data } : english, [english, data]);
  const translate = useCallback((s: string) => data && Object.hasOwn(data, s) ? data[s] ?? s : s, [data]);
  return { language, dict, translate, comparing, toggle: () => setOriginal(comparing ? "" : key) };
}
