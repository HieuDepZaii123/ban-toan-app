/**
 * Thư viện đề thi: mỗi lớp 1–12 có đề giữa kì, cuối kì của hai học kì và một đề kiểm tra cho từng chương;
 * lớp 9 có thêm đề ôn thi vào lớp 10; mỗi chủ đề THPT và đại học có một đề riêng.
 * Tệp này chỉ mô tả đề (tên, phạm vi, cấu trúc). Câu hỏi được rút trong build.ts từ những câu đã có đáp số kiểm bằng SymPy.
 */
import type { GradeBook } from "../content/grades/types.ts";

export type Titles = { vi: string; en: string; fr: string; ja: string };

/** Một phần của đề: loại câu, số câu muốn có và tổng điểm của phần. */
export type PartKind = "tn" | "ds" | "tln" | "tl";
export type PartSpec = { kind: PartKind; count: number; points: number };

export type ExamKind = "giua-hk1" | "cuoi-hk1" | "giua-hk2" | "cuoi-hk2" | "vao-10" | "chuong" | "chu-de";

export type ExamDef = {
  /** Đường dẫn con, duy nhất trong cùng một lớp hoặc trong nhóm chủ đề. */
  id: string;
  kind: ExamKind;
  grade: number | null;
  /** Chủ đề trong cards.ts, với đề theo chủ đề. */
  topic?: string;
  titles: Titles;
  minutes: number;
  /** Các chương trong phạm vi, dạng `lớp/id-chương`. */
  scope: string[];
  parts: PartSpec[];
  /** Đề theo đúng cấu trúc đề thi tốt nghiệp THPT từ 2025 (12 / 4 / 6). */
  bo2025?: true;
};

/** Mỗi đề có ba mã đề khác nhau. */
export const VARIANTS = 3;

/**
 * Chương học kì I và học kì II của lớp 10–12, theo thứ tự chương của bộ Kết nối tri thức.
 * Chương "Kiểm định giả thuyết" của lớp 12 nằm ngoài chương trình nên chỉ có đề kiểm tra chương.
 */
const THPT_TERMS: Record<number, [string[], string[]]> = {
  10: [
    ["menh-de", "bpt-hai-an", "luong-giac", "tam-giac-nc", "vecto", "vt-toa-do-10", "thong-ke", "thong-ke-nc"],
    ["ham-so-10", "ham-bac-hai", "bac-hai-nc", "toa-do", "duong-thang-nc", "duong-tron-nc", "conic-nc", "conic-ud", "to-hop", "hinh-khoi-10", "xs"],
  ],
  11: [
    ["luong-giac", "pt-lg-nc", "day-so", "day-so-nc", "tk-11", "dai-cuong-kg-11", "song-song-kg-11", "gioi-han"],
    ["mu-log", "mu-log-nc", "khong-gian", "goc-kg-11", "khoang-cach-11", "the-tich-kg-11", "xs-11", "dao-ham"],
  ],
  12: [
    ["khao-sat", "ung-dung-dh", "do-thi-ham", "tuong-giao-12", "vecto-kg-12", "vecto-ung-dung-12", "tk-12", "tk-12-nc"],
    [
      "tich-phan", "ky-thuat-tp", "tp-nang-cao", "tp-van-dung", "oxyz", "tich-co-huong", "pt-oxyz", "quan-he-oxyz", "dt-oxyz-nc",
      "dt-oxyz-kc", "mat-cau-vtt", "mat-cau-nc", "oxyz-tong-hop", "oxyz-van-dung-cao", "oxyz-thuc-te", "xs-12", "xs-12-nc", "xs-12-ud",
    ],
  ],
};

/** Hai học kì của một lớp. Lớp 1–9 chia đôi các chương theo thứ tự trong sách. */
export function termsOf(book: GradeBook): [string[], string[]] {
  const fixed = THPT_TERMS[book.grade];
  if (fixed) return fixed;
  const ids = book.chapters.map((chapter) => chapter.id);
  const half = Math.ceil(ids.length / 2);
  return [ids.slice(0, half), ids.slice(half)];
}

/** Đề giữa kì gồm nửa đầu các chương của học kì; đề cuối kì gồm cả học kì. */
function firstHalf(ids: readonly string[]): string[] {
  return ids.slice(0, Math.max(1, Math.ceil(ids.length / 2)));
}

const TERM_TITLES: Record<"giua-hk1" | "cuoi-hk1" | "giua-hk2" | "cuoi-hk2", (grade: number) => Titles> = {
  "giua-hk1": (g) => ({ vi: `Đề kiểm tra giữa học kì I · Lớp ${g}`, en: `Mid-term test, term 1 · Grade ${g}`, fr: `Contrôle de mi-semestre 1 · Classe ${g}`, ja: `${g}年 前期中間テスト` }),
  "cuoi-hk1": (g) => ({ vi: `Đề kiểm tra cuối học kì I · Lớp ${g}`, en: `End-of-term test, term 1 · Grade ${g}`, fr: `Contrôle de fin de semestre 1 · Classe ${g}`, ja: `${g}年 前期期末テスト` }),
  "giua-hk2": (g) => ({ vi: `Đề kiểm tra giữa học kì II · Lớp ${g}`, en: `Mid-term test, term 2 · Grade ${g}`, fr: `Contrôle de mi-semestre 2 · Classe ${g}`, ja: `${g}年 後期中間テスト` }),
  "cuoi-hk2": (g) => ({ vi: `Đề kiểm tra cuối học kì II · Lớp ${g}`, en: `End-of-term test, term 2 · Grade ${g}`, fr: `Contrôle de fin de semestre 2 · Classe ${g}`, ja: `${g}年 後期期末テスト` }),
};

/** Thời gian làm bài quen thuộc: tiểu học 40 phút, THCS 60 và 90 phút, THPT 90 phút. */
function minutesFor(grade: number, end: boolean): number {
  if (grade <= 5) return 40;
  if (grade <= 9) return end ? 90 : 60;
  return 90;
}

/** Cấu trúc đề định kì: tiểu học và THCS có trắc nghiệm và tự luận; THPT theo cấu trúc 2025. */
function termParts(grade: number, end: boolean): PartSpec[] {
  if (grade >= 10) return [{ kind: "tn", count: 12, points: 3 }, { kind: "ds", count: 4, points: 4 }, { kind: "tln", count: 6, points: 3 }];
  if (grade <= 5) return [{ kind: "tn", count: 8, points: 6 }, { kind: "tl", count: end ? 4 : 2, points: 4 }];
  return [{ kind: "tn", count: 12, points: 6 }, { kind: "tl", count: 4, points: 4 }];
}

/** Đề kiểm tra một chương, 45 phút: sáu câu trắc nghiệm và hai câu tự luận. */
const CHAPTER_PARTS: PartSpec[] = [{ kind: "tn", count: 6, points: 6 }, { kind: "tl", count: 2, points: 4 }];

/** Đề ôn thi vào lớp 10: phần trắc nghiệm ngắn và phần tự luận dài, 120 phút, cả năm lớp 9. */
const VAO_10_PARTS: PartSpec[] = [{ kind: "tn", count: 12, points: 3 }, { kind: "tl", count: 7, points: 7 }];

export function gradeExams(book: GradeBook): ExamDef[] {
  const g = book.grade;
  const [one, two] = termsOf(book);
  const known = new Set(book.chapters.map((chapter) => chapter.id));
  const scoped = (ids: readonly string[]) => ids.filter((id) => known.has(id)).map((id) => `${g}/${id}`);
  const term = (kind: keyof typeof TERM_TITLES, ids: readonly string[], end: boolean): ExamDef => ({
    id: kind,
    kind,
    grade: g,
    titles: TERM_TITLES[kind](g),
    minutes: minutesFor(g, end),
    scope: scoped(ids),
    parts: termParts(g, end),
    ...(g >= 10 ? { bo2025: true as const } : {}),
  });
  const out: ExamDef[] = [
    term("giua-hk1", firstHalf(one), false),
    term("cuoi-hk1", one, true),
    term("giua-hk2", firstHalf(two), false),
    term("cuoi-hk2", two, true),
  ];
  if (g === 9) {
    out.push({
      id: "vao-10",
      kind: "vao-10",
      grade: 9,
      titles: { vi: "Đề ôn thi vào lớp 10", en: "Grade 10 entrance practice exam", fr: "Examen blanc d’entrée en seconde", ja: "高校入試 模擬試験" },
      minutes: 120,
      scope: book.chapters.map((chapter) => `9/${chapter.id}`),
      parts: VAO_10_PARTS,
    });
  }
  for (const chapter of book.chapters) {
    const en = chapter.titleEn ?? chapter.title;
    out.push({
      id: `chuong-${chapter.id}`,
      kind: "chuong",
      grade: g,
      titles: {
        vi: `Đề kiểm tra chương: ${chapter.title}`,
        en: `Chapter test: ${en}`,
        fr: `Contrôle du chapitre : ${en}`,
        ja: `単元テスト：${en}`,
      },
      minutes: 45,
      scope: [`${g}/${chapter.id}`],
      parts: CHAPTER_PARTS,
    });
  }
  return out;
}

/** Đề theo chủ đề THPT: 45 phút, ba phần như đề 2025 nhưng ngắn hơn. */
export const TOPIC_PARTS: PartSpec[] = [{ kind: "tn", count: 8, points: 4 }, { kind: "ds", count: 2, points: 3 }, { kind: "tln", count: 4, points: 3 }];

/** Đề chủ đề đại học: sáu câu nhiều lựa chọn, hai câu Đúng/Sai, bốn câu trả lời ngắn. */
export const UNI_PARTS: PartSpec[] = [{ kind: "tn", count: 6, points: 3 }, { kind: "ds", count: 2, points: 3 }, { kind: "tln", count: 4, points: 4 }];

export type TopicCard = { id: string; name: string; nameEn: string; grade: string };

/** Tên chủ đề bằng tiếng Pháp và tiếng Nhật, cho tên đề. */
const TOPIC_NAMES: Record<string, { fr: string; ja: string }> = {
  quadratic: { fr: "Fonctions du second degré", ja: "二次関数" },
  ineq: { fr: "Inégalités", ja: "不等式" },
  exp: { fr: "Exponentielles et logarithmes", ja: "指数と対数" },
  sequence: { fr: "Suites", ja: "数列" },
  trig: { fr: "Trigonométrie", ja: "三角関数" },
  limit: { fr: "Limites", ja: "極限" },
  derivative: { fr: "Dérivées", ja: "微分" },
  survey: { fr: "Étude de fonctions", ja: "関数の増減とグラフ" },
  integral: { fr: "Intégrales", ja: "積分" },
  vector: { fr: "Vecteurs et matrices", ja: "ベクトルと行列" },
  analytic: { fr: "Géométrie analytique", ja: "座標幾何" },
  triangle: { fr: "Géométrie plane et dans l’espace", ja: "平面図形と空間図形" },
  combo: { fr: "Dénombrement et statistiques", ja: "場合の数と統計" },
  probability: { fr: "Probabilités", ja: "確率" },
  "thong-ke": { fr: "Statistique descriptive", ja: "記述統計" },
  "linear-algebra": { fr: "Algèbre linéaire", ja: "線形代数" },
  "calculus-advanced": { fr: "Analyse avancée", ja: "発展解析" },
  "probability-advanced": { fr: "Probabilités avancées", ja: "発展確率" },
  distributions: { fr: "Lois usuelles", ja: "代表的な確率分布" },
};

export function topicTitles(card: TopicCard): Titles {
  const extra = TOPIC_NAMES[card.id] ?? { fr: card.nameEn, ja: card.nameEn };
  return {
    vi: `Đề kiểm tra chủ đề: ${card.name}`,
    en: `Topic test: ${card.nameEn}`,
    fr: `Contrôle thématique : ${extra.fr}`,
    ja: `テーマ別テスト：${extra.ja}`,
  };
}

/**
 * Đề theo chủ đề: với chủ đề THPT, phạm vi là các chương có bài học nối sang chủ đề đó;
 * với chủ đề đại học, phạm vi là bộ câu viết tay trong handwritten.ts.
 */
export function topicExam(card: TopicCard, books: readonly GradeBook[]): ExamDef {
  if (card.grade === "university") return { id: card.id, kind: "chu-de", grade: null, topic: card.id, titles: topicTitles(card), minutes: 45, scope: [`u/${card.id}`], parts: UNI_PARTS };
  const scope: string[] = [];
  for (const book of books) {
    for (const chapter of book.chapters) {
      if (chapter.lessons.some((lesson) => lesson.topicId === card.id)) scope.push(`${book.grade}/${chapter.id}`);
    }
  }
  // Câu viết tay bổ sung của chủ đề (nếu có) đứng cùng phạm vi với các chương.
  scope.push(`u/${card.id}`);
  return { id: card.id, kind: "chu-de", grade: null, topic: card.id, titles: topicTitles(card), minutes: 45, scope, parts: TOPIC_PARTS };
}

/** Đường dẫn của một đề. */
export function examHref(def: ExamDef, variant = 1): string {
  const base = def.kind === "chu-de" ? `/de-thi/chu-de/${def.id}` : `/de-thi/lop-${def.grade}/${def.id}`;
  return variant > 1 ? `${base}/de-${variant}` : base;
}

export function titleIn(titles: Titles, lang: string): string {
  if (lang === "en") return titles.en;
  if (lang === "fr") return titles.fr;
  if (lang === "ja") return titles.ja;
  return titles.vi;
}
