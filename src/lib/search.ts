import { cards, streamName, type CardId } from "../content/cards.ts";
import { formulaGroups } from "../content/formulaBook.ts";
import { GRADES, loadGradeBook } from "../content/grades/load.ts";
import { methodsData } from "../methods/catalog.ts";
import { sciences } from "../science/catalog.ts";
import { programHref, programTopics } from "../science/programmingIndex.ts";
import { NAV_GROUPS } from "../ui/navLinks.ts";
import { simulations, simulationHref } from "../simulations/catalog.ts";
import type { Lang } from "./math.ts";
import { fold } from "./text.ts";

export const SEARCH_GROUPS = [
  { kind: "topic", vi: "Chuyên đề", en: "Topics" },
  { kind: "simulation", vi: "Mô phỏng", en: "Simulations" },
  { kind: "formula", vi: "Công thức", en: "Formulas" },
  { kind: "lesson", vi: "Bài học theo lớp", en: "Grade lessons" },
  { kind: "method", vi: "Phương pháp giải", en: "Methods" },
  { kind: "science", vi: "Khoa học", en: "Science" },
  { kind: "page", vi: "Trang", en: "Pages" },
] as const;

export type SearchKind = (typeof SEARCH_GROUPS)[number]["kind"];

export const SEARCH_SUGGESTIONS = [
  { vi: "Đạo hàm", en: "Derivative" },
  { vi: "Tích phân", en: "Integral" },
  { vi: "Xác suất", en: "Probability" },
  { vi: "Thống kê", en: "Statistics" },
  { vi: "Cauchy", en: "Cauchy" },
] as const;

export type SearchResult = {
  id: string;
  kind: SearchKind;
  title: string;
  titleEn?: string;
  detail: string;
  detailEn?: string;
  href: string;
  score: number;
};

type SearchDoc = Omit<SearchResult, "score"> & {
  titleHay: string;
  hay: string;
  weight: number;
};

const FORMULA_GROUP_EN: Record<string, string> = {
  "Đại số": "Algebra",
  "Lượng giác": "Trigonometry",
  "Giải tích": "Calculus",
  "Hình học": "Geometry",
  "Tổ hợp và xác suất": "Combinatorics and probability",
};

// Include names used inside a lesson without loading every full lesson into quick search.
const TOPIC_KEYWORDS: Partial<Record<CardId, string>> = {
  ineq: "Cauchy Cô-si Cosi Cauchy-Schwarz inequality AM-GM AMGM",
};

/** Folded text used for both indexing and queries: no accents, no punctuation noise. */
function clean(value: string): string {
  return fold(value)
    .replace(/[^\p{L}\p{N}\s]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function doc(base: Omit<SearchDoc, "titleHay" | "hay">, titleParts: string[], hayParts: string[]): SearchDoc {
  return {
    ...base,
    titleHay: clean(titleParts.join(" ")),
    hay: clean(hayParts.join(" ")),
  };
}

function staticDocs(): SearchDoc[] {
  const docs: SearchDoc[] = [];

  for (const sim of simulations) {
    docs.push(doc({
      id: `simulation:${sim.id}`, kind: "simulation", title: sim.title[0], titleEn: sim.title[1],
      detail: `Mô phỏng · ${sim.subject[0]}`, detailEn: `Simulation · ${sim.subject[1]}`,
      href: simulationHref(sim.id), weight: 1.7,
    }, sim.title, [...sim.subject, ...sim.group, "mô phỏng thí nghiệm simulation simulations interactive"]));
  }

  for (const topic of cards) {
    docs.push(
      doc(
        {
          id: `topic:${topic.id}`,
          kind: "topic",
          title: topic.title,
          titleEn: topic.titleEn,
          detail: topic.blurb,
          detailEn: topic.blurbEn,
          href: `/t/${topic.id}`,
          weight: 3,
        },
        [topic.title, topic.titleEn, TOPIC_KEYWORDS[topic.id] ?? ""],
        [
          topic.blurb,
          topic.blurbEn,
          TOPIC_KEYWORDS[topic.id] ?? "",
          streamName(topic.stream, "vi"),
          streamName(topic.stream, "en"),
          topic.grade === "university" ? "Đại học" : `Lớp ${topic.grade}`,
          topic.grade === "university" ? "University" : `Grade ${topic.grade}`,
        ],
      ),
    );
  }

  for (const group of formulaGroups) {
    for (const item of group.items) {
      docs.push(
        doc(
          {
            id: `formula:${group.title}:${item.name}`,
            kind: "formula",
            title: item.name,
            titleEn: item.nameEn ?? item.name,
            detail: `${group.title}: ${item.note ?? item.tex}`,
            detailEn: `${FORMULA_GROUP_EN[group.title] ?? group.title}: ${item.noteEn ?? item.tex}`,
            href: `/so-cong-thuc?q=${encodeURIComponent(item.name)}`,
            weight: 2.4,
          },
          [item.name, item.nameEn ?? "", group.title, FORMULA_GROUP_EN[group.title] ?? ""],
          [item.note ?? "", item.noteEn ?? "", item.tex],
        ),
      );
    }
  }

  for (const science of sciences) {
    docs.push(
      doc(
        {
          id: `science:${science.id}`,
          kind: "science",
          title: science.title,
          titleEn: science.titleEn,
          detail: science.blurb,
          detailEn: science.blurbEn,
          href: `/khoa-hoc/${science.id}`,
          weight: 2.2,
        },
        [science.title, science.titleEn, science.id === "python" ? "Python lập trình toán maths programming" : ""],
        [science.title, science.titleEn, science.blurb, science.blurbEn],
      ),
    );
  }

  for (const topic of programTopics) {
    docs.push(doc({
      id: `science:python:${topic.id}`,
      kind: "science",
      title: topic.vi,
      titleEn: topic.en,
      detail: "Toán trong lập trình · Python",
      detailEn: "Maths in programming · Python",
      href: programHref(topic.id),
      weight: 1.8,
    }, [topic.vi, topic.en], ["Python", topic.tags]));
  }

  for (const method of methodsData.methods) {
    docs.push(
      doc(
        {
          id: `method:${method.id}`,
          kind: "method",
          title: method.title,
          titleEn: method.titleEn,
          detail: method.blurb,
          href: `/phuong-phap/${method.id}`,
          weight: 2,
        },
        [method.title, method.titleEn],
        [
          method.blurb,
          ...method.spot,
          ...method.thinking,
          ...method.care,
          ...method.formulas,
          ...method.mistakes,
          ...method.examples.map((example) => `${example.title} ${example.prompt} ${example.result}`),
        ],
      ),
    );
  }

  for (const group of NAV_GROUPS) {
    for (const page of group.pages) {
      if (page.href === "/") continue;
      docs.push(
        doc(
          {
            id: `page:${page.id}`,
            kind: "page",
            title: page.label,
            titleEn: page.en,
            detail: group.label,
            detailEn: group.en,
            href: page.href,
            weight: 1,
          },
          [page.label, page.en],
          [page.label, page.en, page.id, group.label, group.en],
        ),
      );
    }
  }

  return docs;
}

async function lessonDocs(): Promise<SearchDoc[]> {
  const books = await Promise.all(GRADES.map((grade) => loadGradeBook(grade)));
  return books.flatMap((book) =>
    book
      ? book.chapters.flatMap((chapter) =>
          chapter.lessons.map((lesson) =>
            doc(
              {
                id: `lesson:${book.grade}:${lesson.id}`,
                kind: "lesson",
                title: lesson.title,
                titleEn: lesson.titleEn,
                detail: lesson.summary,
                detailEn: lesson.titleEn ? chapter.titleEn ?? chapter.title : undefined,
                href: `/kien-thuc/${book.grade}/${lesson.id}`,
                weight: 1.6,
              },
              [lesson.title, lesson.titleEn ?? "", chapter.title, chapter.titleEn ?? ""],
              [
                lesson.title,
                lesson.titleEn ?? "",
                chapter.title,
                chapter.titleEn ?? "",
                `Lớp ${book.grade}`,
                `Grade ${book.grade}`,
                lesson.summary,
                lesson.whyTrue ?? "",
                lesson.pitfalls ?? "",
                ...lesson.examples.map((example) => example.prompt),
              ],
            ),
          ),
        )
      : [],
  );
}

let docsPromise: Promise<SearchDoc[]> | null = null;

function allDocs(): Promise<SearchDoc[]> {
  if (!docsPromise) {
    docsPromise = lessonDocs()
      .then((lessons) => [...staticDocs(), ...lessons])
      .catch((error: unknown) => {
        docsPromise = null;
        throw error;
      });
  }
  return docsPromise;
}

const KIND_ORDER: Record<SearchKind, number> = {
  topic: 0,
  simulation: 6,
  formula: 1,
  lesson: 2,
  method: 3,
  science: 4,
  page: 5,
};

function scoreDoc(item: SearchDoc, phrase: string, terms: string[]): number {
  if (terms.length === 0) return 0;
  const title = item.titleHay;
  const body = `${title} ${item.hay}`;
  let score = 0;
  if (title.includes(phrase)) score += 60;
  if (body.includes(phrase)) score += 20;
  for (const term of terms) {
    if (title.includes(term)) score += 12;
    else if (body.includes(term)) score += 4;
    else return 0;
  }
  return Math.round(score * item.weight);
}

/** Search every topic, formula, grade lesson, method, science sheet and page, ranked by title match. */
export async function searchSite(query: string, _lang: Lang, limit = 20): Promise<SearchResult[]> {
  const phrase = clean(query);
  if (!phrase) return [];
  const terms = phrase.split(" ").filter(Boolean);
  const docs = await allDocs();
  const scored = docs
    .map((item) => ({ item, score: scoreDoc(item, phrase, terms) }))
    .filter((row) => row.score > 0);
  scored.sort(
    (a, b) =>
      b.score - a.score ||
      KIND_ORDER[a.item.kind] - KIND_ORDER[b.item.kind] ||
      a.item.title.localeCompare(b.item.title),
  );
  return scored.slice(0, limit).map(({ item, score }) => ({
    id: item.id,
    kind: item.kind,
    title: item.title,
    titleEn: item.titleEn,
    detail: item.detail,
    detailEn: item.detailEn,
    href: item.href,
    score,
  }));
}

export function groupLabel(kind: SearchKind, lang: Lang): string {
  const group = SEARCH_GROUPS.find((item) => item.kind === kind);
  return group ? (lang === "en" ? group.en : group.vi) : kind;
}

export function resultTitle(result: Pick<SearchResult, "title" | "titleEn">, lang: Lang): string {
  return lang === "en" ? result.titleEn ?? result.title : result.title;
}

export function resultDetail(result: Pick<SearchResult, "detail" | "detailEn">, lang: Lang): string {
  return lang === "en" ? result.detailEn ?? result.detail : result.detail;
}
