import { useSyncExternalStore } from "react";
import { useLang } from "../../ui/useLang.ts";
import type { Book } from "../../content/handbooks/types.ts";

export type Edition = "vi" | "en" | "ja" | "fr";
export const key = "bt.handbook.language";
const subscribe = (notify: () => void) => {
  window.addEventListener(key, notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener(key, notify);
    window.removeEventListener("storage", notify);
  };
};
let volatileChoice: string | null = null;
function preference() {
  try { return volatileChoice ?? localStorage.getItem(key); }
  catch { return volatileChoice; }
}
export function useEdition(): Edition {
  const lang = useLang();
  const choice = useSyncExternalStore(subscribe, preference, () => null);
  return choice === "ja" || choice === "fr" || choice === "vi" || choice === "en" ? choice : lang;
}
export const translations = import.meta.glob<Book>("../../content/handbooks/{fr,ja,en}/*.json", { import: "default" });
export function translatedBook(lang: Edition, slug: string) {
  return translations[`../../content/handbooks/${lang}/${slug}.json`];
}

const copy: Record<string, [string, string]> = {
  "Handbook language": ["ハンドブックの言語", "Langue du manuel"],
  "Topic handbooks": ["分野別ハンドブック", "Manuels thématiques"],
  "Topic handbooks · Bàn Toán": ["分野別ハンドブック · Bàn Toán", "Manuels thématiques · Bàn Toán"],
  "Derivations, conditions and worked examples for each formula.": ["公式ごとに導出、適用条件、例題の解き方を紹介します。", "Chaque formule est accompagnée de sa démonstration, de ses conditions d’application et d’un exemple résolu."],
  "formulas ·": ["公式 ·", "formules ·"],
  lessons: ["レッスン", "leçons"],
  "From the handbooks": ["関連するレッスン", "Dans les manuels"],
  "← Formula book": ["← 公式集", "← Formulaire"],
  "Opening handbook…": ["読み込み中…", "Ouverture du manuel…"],
  "The requested page is not in this handbook.": ["このページはありません。", "Cette page ne figure pas dans le manuel."],
  "Open contents": ["目次を開く", "Voir le sommaire"],
  "Handbook navigation": ["ハンドブック内の移動", "Navigation dans le manuel"],
  Contents: ["目次", "Sommaire"],
  Previous: ["前へ", "Précédent"],
  Next: ["次へ", "Suivant"],
  "Save PDF / print all": ["全編をPDFで保存・印刷", "Enregistrer en PDF / tout imprimer"],
  Topics: ["テーマ", "Thèmes"],
  References: ["参考文献", "Références"],
  Conditions: ["適用条件", "Conditions"],
  Proof: ["証明", "Démonstration"],
  Definition: ["定義", "Définition"],
  Theorem: ["定理", "Théorème"],
  Reasoning: ["考え方", "Raisonnement"],
  Model: ["モデル", "Modèle"],
  Example: ["例", "Exemple"],
  "Check yourself": ["確認問題", "À vous de jouer"],
  Hint: ["ヒント", "Indice"],
  Solution: ["解答", "Solution"],
  Reset: ["リセット", "Réinitialiser"],
  "Handbook not found.": ["ハンドブックが見つかりません。", "Manuel introuvable."],
  "Unable to load handbook.": ["読み込めませんでした。", "Impossible de charger le manuel."],
  "Showing the Vietnamese original while this translation is being prepared.": ["翻訳中のため、ベトナム語の原文を表示しています。", "La traduction est en cours. Le texte original s’affiche en vietnamien."],
};
export function t(lang: Edition, vi: string, en: string) {
  if (lang === "vi") return vi;
  if (lang === "en") return en;
  return copy[en]?.[lang === "ja" ? 0 : 1] ?? en;
}

export function selectEdition(value: string) {
  volatileChoice = value;
  try { localStorage.setItem(key, value); volatileChoice = null; }
  catch { /* Keep the selection in memory if storage is blocked. */ }
  window.dispatchEvent(new Event(key));
}
