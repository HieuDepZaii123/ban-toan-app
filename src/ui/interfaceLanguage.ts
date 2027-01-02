import { useSyncExternalStore } from "react";
import { useLang } from "./useLang.ts";

export const languages = { vi: "Tiếng Việt", en: "English", fr: "Français", ja: "日本語" };
export type InterfaceLanguage = keyof typeof languages;

// Lessons and shareable URLs still have only two editions.
const key = "bt-interface-language";
let temporary: string | null | undefined;
function read() {
  if (temporary !== undefined) return temporary;
  try { return localStorage.getItem(key); } catch { return null; }
}
function subscribe(update: () => void) {
  window.addEventListener(key, update);
  window.addEventListener("storage", update);
  return () => {
    window.removeEventListener(key, update);
    window.removeEventListener("storage", update);
  };
}
export function saveInterfaceLanguage(next: InterfaceLanguage) {
  const value = next === "fr" || next === "ja" ? next : null;
  try {
    if (value) localStorage.setItem(key, value);
    else localStorage.removeItem(key);
    temporary = undefined;
  } catch { temporary = value; }
  window.dispatchEvent(new Event(key));
}
export function useInterfaceLanguage(): InterfaceLanguage {
  const edition = useLang();
  const choice = useSyncExternalStore(subscribe, read, () => null);
  return edition === "en" && (choice === "fr" || choice === "ja") ? choice : edition;
}

const labels: Record<string, [string, string]> = {
  // Câu định vị thương hiệu, tách hai nửa như trên trang chủ.
  "Learn to think, analyse": ["Apprendre à réfléchir, à analyser", "数学を通して考え、分析し、"],
  "and solve problems with maths.": ["et à résoudre des problèmes avec les mathématiques.", "問題を解決する力を身につける。"],
  "Learn to think, analyse and solve problems with maths.": ["Apprendre à réfléchir, à analyser et à résoudre des problèmes avec les mathématiques.", "数学を通して考え、分析し、問題を解決する力を身につける。"],
  "Areas alongside maths.": ["Les sciences et les maths", "数学とつながる分野"],
  "From programming, data, physics, chemistry and biology to statistics, finance, accounting, everyday life and machine learning. Each area offers three levels of study, case studies, an applied project and study skills.": [
    "Explore la programmation, les données, la physique, la chimie, la biologie, les statistiques, la finance, la comptabilité, la vie quotidienne ou l’apprentissage automatique. Chaque domaine propose trois niveaux d’étude, des études de cas, un projet appliqué et des méthodes d’apprentissage.",
    "プログラミング、データ、物理、化学、生物、統計、金融、会計、日々の暮らし、機械学習を取り上げます。どの分野も三つのレベルに加えて、ケーススタディ、実践プロジェクト、学習のしかたを学べます。",
  ],
  "Skip to content": ["Aller au contenu", "本文へ"], "Science · Bàn Toán": ["Sciences · Bàn Toán", "科学 · Bàn Toán"],
  "← Science areas": ["← Domaines scientifiques", "← 科学の分野"], "Back to Science": ["Retour aux sciences", "科学に戻る"],
  "This area is not on the desk.": ["Ce domaine est introuvable.", "この分野は見つかりません。"],
  "Choose an exercise": ["Choisir un exercice", "問題を選ぶ"], "Solved": ["Résolu", "正解済み"],
  "Apply it": ["Mise en pratique", "応用問題"], "Choose an answer.": ["Choisis une réponse.", "答えを選んでください。"],
  "Try the algorithm": ["Essayer l’algorithme", "アルゴリズムを試す"], Reset: ["Réinitialiser", "リセット"],
  "Back to example": ["Revenir à l’exemple", "例に戻る"], "Try it": ["Essayer", "試してみよう"],
  Simulation: ["Simulation", "シミュレーション"], Step: ["Étape", "手順"], First: ["Début", "最初"], Last: ["Fin", "最後"],
  "Previous step": ["Étape précédente", "前の手順"], "Following step": ["Étape suivante", "次の手順"],
  "Simulation step": ["Étape de la simulation", "シミュレーションの手順"],
  Copied: ["Copié", "コピー済み"], Copy: ["Copier", "コピー"], "Save .py": ["Enregistrer le fichier .py", ".py を保存"],
  "Select the code to copy or save the .py file.": ["Sélectionne le code pour le copier ou enregistre le fichier .py.", "コードを選んでコピーするか、.py ファイルを保存しましょう。"],
  "Python code": ["Code Python", "Python コード"], "Final output": ["Résultat final", "最終結果"],
  "Enter a number or a fraction with a nonzero denominator, such as 3/4.": ["Entre un nombre ou une fraction dont le dénominateur est différent de zéro, comme 3/4.", "数か、3/4 のように分母がゼロでない分数を入力しましょう。"],
  "Correct!": ["Bravo !", "正解！"], "Not quite. Try again or open the hint below.": ["Essaie encore ou lis l’indice ci-dessous.", "もう一度試すか、下のヒントを見てみよう。"],
  "Your answer": ["Ta réponse", "あなたの答え"], "Number or fraction": ["Nombre ou fraction", "数または分数"],
  "The story of this topic": ["L’histoire de ce thème", "この単元の物語"],
  "Overview and details": ["Vue d’ensemble et détails", "概要と詳しい説明"],
  "Opening this knowledge section…": ["Ouverture du cours…", "教材を開いています…"],
  "What it is.": ["Définition", "どんなもの？"], "What it is for.": ["Utilité", "何に使う？"],
  "Where it connects.": ["Liens avec les autres notions", "ほかの単元とのつながり"],
  "Prerequisites:": ["À savoir avant de commencer", "先に知っておくこと"],
  Remember: ["À retenir", "覚えておこう"], "Related topics": ["Thèmes associés", "関連する単元"],
  Definition: ["Définition", "定義"], Theorem: ["Théorème", "定理"], Formula: ["Formule", "公式"],
  Property: ["Propriété", "性質"], Method: ["Méthode", "解き方"], Note: ["Remarque", "注意"], Example: ["Exemple", "例"],
  "Probability and statistics handbook (Vietnamese)": ["Guide de probabilités et de statistique (en vietnamien)", "確率・統計の手引き（ベトナム語）"],
  "Why divide by n − 1? (Vietnamese)": ["Pourquoi diviser par n − 1 ? (en vietnamien)", "なぜ n − 1 で割るの？（ベトナム語）"],
  "ANOVA and degrees of freedom (Vietnamese)": ["Analyse de variance et degrés de liberté (en vietnamien)", "分散分析と自由度（ベトナム語）"],
  "F-test assumptions (Vietnamese)": ["Conditions du test F (en vietnamien)", "F検定の前提（ベトナム語）"],
  "Lesson level": ["Niveau du cours", "学習レベル"], Foundations: ["Bases", "基礎"], "Exam practice": ["Préparation aux examens", "試験対策"],
  Advanced: ["Approfondissement", "発展"], "Explore machine learning": ["Explorer l’apprentissage automatique", "機械学習を学ぶ"],
  "Mathematical foundations": ["Bases mathématiques", "数学の基礎"], "Answer:": ["Réponse", "答え"],
  Hint: ["Indice", "ヒント"], "Next step": ["Étape suivante", "次のステップ"], Solution: ["Solution", "解説"], "Hide solution": ["Masquer la solution", "解説を隠す"],
  "Why does this work?": ["Pourquoi ça marche ?", "どうしてこうなるの？"], "Watch out. ": ["Attention ! ", "注意　"],
  "Start studying": ["Commencer", "学習を始める"], "Continue studying": ["Reprendre", "学習を続ける"],
  "Marked correct": ["Réponses correctes", "正解"], "Self-reviewed": ["Autoévaluation", "自分で確認済み"],
  "I checked my work": ["J’ai vérifié ma réponse", "答え合わせをしました"],
  "Try it first, then reveal the answer to check your work.": ["Essaie, puis affiche la réponse pour vérifier ton travail.", "まず解いてから、答えを見て確かめよう。"],
  "Lesson complete. Progress saved.": ["Leçon terminée. Progression enregistrée.", "レッスンが終わり、進み具合を保存しました。"],
  "Lesson complete. Progress is available only for this visit.": ["Leçon terminée. La progression sera perdue si tu fermes cette page.", "レッスンが終わりました。進み具合はこのページを開いている間だけ残ります。"],
  "All lessons in this grade are complete.": ["Toutes les leçons de cette classe sont terminées.", "この学年のレッスンがすべて終わりました。"],
  "Previous lesson": ["Leçon précédente", "前のレッスン"], "Next lesson": ["Leçon suivante", "次のレッスン"],
  "Programming lessons": ["Cours de programmation", "プログラミングのレッスン"], "Lesson navigation": ["Parcourir les leçons", "レッスンの移動"],
  Summary: ["En bref", "まとめ"], "Why it works": ["Pourquoi ça marche", "どうしてかな"],
  "Common mistake": ["Piège à éviter", "まちがえやすい ところ"], Simulate: ["Essayer", "ためす"],
  "Why:": ["Pourquoi ?", "わけ"], "Conclusion.": ["Conclusion", "まとめ"], Score: ["Score", "てんすう"],
  "Show the answer": ["Voir la réponse", "こたえを みる"], "Hide the answer": ["Cacher la réponse", "こたえを かくす"],
  "Hint:": ["Indice", "ヒント"], "Answer.": ["Réponse", "こたえ"], Check: ["Vérifier", "たしかめる"],
  "Not quite. Try again.": ["Essaie encore.", "もう一度やってみよう。"],
  "Correct.": ["Bravo !", "せいかい！"], "Not yet. Read a hint and try again.": ["Lis un indice et réessaie.", "ヒントを みて もういちど。"],
  "All grades": ["Toutes les classes", "すべての学年"], "Quick practice": ["Exercice rapide", "れんしゅう"],
  "Opening the book…": ["Ouverture du livre…", "ほんを ひらいています…"], Done: ["Terminé", "おわり"],
  "Chapter research project": ["Projet du chapitre", "この章の研究課題"], "Links to an existing topic": ["Thème associé", "関連する単元"],
  "2018 curriculum": ["Programme de 2018", "2018年の教育課程"], "Primary 1–5": ["Primaire 1–5", "1～5年生"],
  "Lower secondary 6–9": ["Secondaire 6–9", "6～9年生"], "Upper secondary 10–12": ["Secondaire 10–12", "10～12年生"],
  Settings: ["Paramètres", "設定"], Menu: ["Menu", "メニュー"],
  Appearance: ["Apparence", "外観"], Day: ["Jour", "昼間"],
  "Warm night": ["Nuit douce", "暖色の夜間モード"], "Auto after 21:00": ["Auto après 21 h", "21時以降は自動"],
  "Text size": ["Taille du texte", "文字の大きさ"], Standard: ["Normale", "標準"],
  Large: ["Grande", "大きい"], "Extra large": ["Très grande", "特大"],
  "Backup and restore": ["Sauvegarde et restauration", "バックアップと復元"],
  "Reduce motion": ["Réduire les animations", "動きを減らす"],
  "Download for offline study": ["Télécharger pour réviser hors ligne", "オフラインで学ぶためにダウンロード"],
  "Automatic": ["Automatique", "自動"], "Always": ["Toujours", "いつも"], "Never": ["Jamais", "しない"],
  "Automatic: skips the download on mobile data or with Data Saver on.": ["Automatique : rien n’est téléchargé sur les données mobiles ou avec l’économiseur de données.", "自動：モバイルデータやデータセーバーのときはダウンロードしません。"],
  "The offline copy downloads once, up to about 23 MB.": ["La copie hors ligne se télécharge une fois, environ 23 Mo au plus.", "オフライン用データは一度だけダウンロードします（最大約23MB）。"],
  "Lessons still open online. Any copy saved on this device is removed.": ["Les leçons restent accessibles en ligne. La copie enregistrée sur cet appareil est supprimée.", "レッスンはオンラインで開けます。この端末に保存したデータは消えます。"],
  "Add Bàn Toán to the home screen": ["Ajouter Bàn Toán à l’écran d’accueil", "Bàn Toán をホーム画面に追加"],
  "Rain sound": ["Bruit de pluie", "雨音"], "Rain volume": ["Volume de la pluie", "雨音の音量"],
  Language: ["Langue", "言語"], Close: ["Fermer", "閉じる"], "Close menu": ["Fermer le menu", "メニューを閉じる"],
  "Study music": ["Musique pour étudier", "勉強用BGM"], Sections: ["Rubriques", "カテゴリー"],
  "Main sections": ["Rubriques principales", "メインメニュー"],
  Learn: ["Apprendre", "学習"], Practice: ["Exercices", "演習"], Tools: ["Outils", "ツール"],
  Today: ["Aujourd’hui", "今日"], Explore: ["Explorer", "探究"], Classroom: ["Classe", "クラス"],
  Premium: ["Premium", "プレミアム"], Upgrade: ["Mettre à niveau", "アップグレード"], Plans: ["Formules", "プラン"], Account: ["Compte", "アカウント"], More: ["Plus", "その他"], Topics: ["Thèmes", "単元"],
  "Grades 1–12": ["Classes 1 à 12", "1～12年生"], University: ["Université", "大学"],
  Formulas: ["Formules", "公式集"], Methods: ["Méthodes", "解法"], "Study notes": ["Fiches de révision", "復習資料"],
  Science: ["Sciences", "科学"], Research: ["Recherche", "研究"], "Mixed drill": ["Exercices variés", "総合演習"],
  "Grades 1–9": ["Classes 1 à 9", "1～9年生"], "Grades 10–12": ["Classes 10 à 12", "10～12年生"],
  "2025 mock exam": ["Examen blanc 2025", "2025年模試"], "Mistake review": ["Revoir ses erreurs", "間違いの復習"], "Study plan": ["Plan de révision", "学習計画"],
  "Mark my working": ["Corriger ma solution", "解答の採点"], "Miss book": ["Carnet d’erreurs", "間違いノート"],
  Assess: ["Évaluation", "実力診断"], Documents: ["Documents", "資料作成"], Workshop: ["Atelier", "図形工房"],
  Calculator: ["Calculatrice", "電卓"], "Personal finance": ["Finances personnelles", "家計管理"],
  "Financial statements": ["États financiers", "財務諸表"],
  About: ["À propos", "サイト紹介"], "Refer a friend": ["Inviter un ami", "友達を招待"],
  Parents: ["Parents", "保護者向け"], Assignments: ["Devoirs", "課題"], Policy: ["Politique", "ポリシー"],
  Search: ["Rechercher", "検索"], "Search (press / or Ctrl+K)": ["Rechercher (/ ou Ctrl+K)", "検索（/ または Ctrl+K）"],
  "Find a topic, formula, lesson…": ["Thème, formule, cours…", "単元・公式・授業を検索…"],
  Clear: ["Effacer", "クリア"], "Popular searches": ["Recherches fréquentes", "よく検索される語句"],
  "Searching…": ["Recherche en cours…", "検索中…"], "All results": ["Tous les résultats", "すべての検索結果"],
  "↑↓ to choose · Enter to open · Esc to close": ["↑↓ choisir · Entrée ouvrir · Échap fermer", "↑↓ 選択 · Enter 開く · Esc 閉じる"],
  References: ["Références", "参考文献"], Source: ["Source", "出典"],
  "Not yet. Try again or open the hint.": ["Pas encore. Réessaie ou ouvre l’indice.", "まだです。もう一度試すか、ヒントを開こう。"],
  "Show hint": ["Afficher l’indice", "ヒントを見る"], "Hide hint": ["Masquer l’indice", "ヒントを閉じる"],
  "Show solution": ["Voir la solution", "解答を見る"],
  "Key idea": ["Idée clé", "ポイント"], Rule: ["Règle", "ルール"], "Worked example": ["Exemple guidé", "例題"],
  "Common trap": ["Piège fréquent", "よくあるまちがい"], Checkpoint: ["Point de contrôle", "確認問題"],
  "printed output": ["sortie imprimée", "出力結果"], "Applied project": ["Projet appliqué", "実践プロジェクト"],
  "Download CSV data": ["Télécharger les données CSV", "CSVデータをダウンロード"],
  "Project data table": ["Tableau de données du projet", "プロジェクトのデータ表"],
  "Project data": ["Données du projet", "プロジェクトのデータ"],
  "Raw CSV to copy": ["CSV brut à copier", "コピー用の元CSV"], Tasks: ["Étapes", "作業手順"],
  Deliverable: ["Livrable", "提出物"], Extension: ["Pour aller plus loin", "発展"],
  "Python cross-check": ["Vérification en Python", "Pythonで答え合わせ"],
  "The code assumes `rows` holds the CSV rows read with csv.DictReader. Its printed output matches the two checkpoint answers.": [
    "Le code suppose que `rows` contient les lignes du CSV lues avec csv.DictReader. La sortie imprimée correspond aux deux réponses des points de contrôle.",
    "コードは、`rows` に csv.DictReader で読み込んだ CSV の行が入っていることを前提にしています。出力結果は二つの確認問題の答えと一致します。",
  ],
  "Tips for this area": ["Conseils pour ce domaine", "この分野のコツ"], Do: ["À faire", "やること"],
  Avoid: ["À éviter", "避けること"], "Self-check": ["Auto-vérification", "自己チェック"],
  "Case studies: real-world decisions": ["Études de cas : décisions réelles", "ケーススタディ：現実の判断"],
  "Each case gives the key idea, rule, worked example, common trap and a checkpoint. Open a case by its title.": [
    "Chaque cas donne l’idée clé, la règle, un exemple guidé, un piège fréquent et un point de contrôle. Ouvre un cas par son titre.",
    "各ケースには、ポイント、ルール、例題、よくあるまちがい、確認問題があります。タイトルを押して開きましょう。",
  ],
  "Evidence-based methods, a session template and a 7-day plan": [
    "Méthodes fondées sur la recherche, modèle de séance et plan sur 7 jours",
    "裏づけのある学習法、1回分の進め方、7日間プラン",
  ],
};
export function uiText(lang: InterfaceLanguage, vi: string, en: string) {
  if (lang === "vi") return vi;
  if (lang === "en") return en;
  const i = lang === "fr" ? 0 : 1;
  if (labels[en]) return labels[en][i];
  const n = en.match(/\d+(?:\/\d+)?/)?.[0];
  if (!n) return en;
  switch (en.replace(n, "#")) {
    case "Grade #": return i ? n + "年生" : "Classe " + n;
    case "Grade # progress": return i ? n + "年生の進みぐあい" : "Progression en classe " + n;
    case "# lessons done": return i ? n + " レッスン おわり" : n + " leçons terminées";
    case "Back to grade # lessons": return i ? n + "年生の もくじへ" : "Retour aux leçons de la classe " + n;
    case "Example #": return i ? "れい " + n : "Exemple " + n;
    case "Show step #": return i ? "ステップ " + n + " を みる" : "Voir l’étape " + n;
    case "Hint #": return i ? "ヒント " + n : "Indice " + n;
    case "Exercise #":
    case "Exercise #.": return i ? "もんだい " + n : "Exercice " + n;
    case "Answer to exercise #": return i ? "もんだい " + n + " の こたえ" : "Réponse à l’exercice " + n;
    case "Enter the answer to exercise #": return i ? "もんだい " + n + " の こたえを かこう" : "Écris la réponse à l’exercice " + n;
    case "Choose a conclusion for exercise #": return i ? "もんだい " + n + " の こたえを えらぼう" : "Choisis la réponse à l’exercice " + n;
    default: return en;
  }
}
