import { useEffect, useState } from "react";
import type { Lang } from "../../lib/math.ts";
import type { EnDict } from "./en.ts";
import { loadGradeEn, loadKnowledgeEn } from "./load.ts";

/** The English dictionary for one grade, or null while it loads (and always null in Vietnamese). */
export function useGradeEn(grade: number | null, lang: Lang): EnDict | null {
  const [loaded, setLoaded] = useState<{ grade: number; dict: EnDict } | null>(null);
  useEffect(() => {
    if (lang !== "en" || grade === null) return;
    let live = true;
    void loadGradeEn(grade).then((dict) => {
      if (live && dict) setLoaded({ grade, dict });
    });
    return () => { live = false; };
  }, [grade, lang]);
  return lang === "en" && grade !== null && loaded?.grade === grade ? loaded.dict : null;
}

/** The English dictionary for one topic's knowledge pack. */
export function useKnowledgeEn(topicId: string, lang: Lang): EnDict | null {
  const [loaded, setLoaded] = useState<{ id: string; dict: EnDict } | null>(null);
  useEffect(() => {
    if (lang !== "en") return;
    let live = true;
    void loadKnowledgeEn(topicId).then((dict) => {
      if (live && dict) setLoaded({ id: topicId, dict });
    });
    return () => { live = false; };
  }, [topicId, lang]);
  return lang === "en" && loaded?.id === topicId ? loaded.dict : null;
}
