import { cards, streamName, type CardId } from "../content/cards.ts";
import { formulaGroups } from "../content/formulaBook.ts";
import { GRADES, loadGradeBook } from "../content/grades/load.ts";
import { methodsData } from "../methods/catalog.ts";
import { sciences } from "../science/catalog.ts";
import { entries as fieldworkEntries } from "../science/fieldwork/entries.ts";
import { projectIndex } from "../science/fieldwork/projectIndex.ts";
import { studySkills } from "../science/fieldwork/studySkills.ts";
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
        [topic.title, topic.titleEn],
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

  const scienceById = new Map(sciences.map((item) => [item.id, item]));

  for (const entry of fieldworkEntries) {
    const topic = scienceById.get(entry.topic);
    docs.push(doc({
      id: `science:case:${entry.id}`,
      kind: "science",
      title: entry.title[0],
      titleEn: entry.title[1],
      detail: `Tình huống thực tế · ${topic?.title ?? entry.topic}`,
      detailEn: `Case study · ${topic?.titleEn ?? entry.topic}`,
      href: `/khoa-hoc/${entry.topic}?case=${entry.id}`,
      weight: 1.7,
    }, [entry.title[0], entry.title[1]], [
      entry.title[0], entry.title[1], entry.keywords,
      topic?.title ?? "", topic?.titleEn ?? "",
      "tình huống thực tế chuyên sâu case study checkpoint",
    ]));
  }

  for (const item of projectIndex) {
    const topic = scienceById.get(item.topic);
    docs.push(doc({
      id: `science:project:${item.topic}`,
      kind: "science",
      title: item.title[0],
      titleEn: item.title[1],
      detail: `Dự án thực hành · ${topic?.title ?? item.topic}`,
      detailEn: `Applied project · ${topic?.titleEn ?? item.topic}`,
      href: `/khoa-hoc/${item.topic}?du-an=1`,
      weight: 1.75,
    }, [item.title[0], item.title[1]], [
      item.title[0], item.title[1], item.tags,
      topic?.title ?? "", topic?.titleEn ?? "",
      "dự án thực hành project dữ liệu csv",
    ]));
  }

  for (const method of studySkills.methods) {
    docs.push(doc({
      id: `science:study:${method.id}`,
      kind: "science",
      title: method.title[0],
      titleEn: method.title[1],
      detail: "Kỹ năng học hiệu quả",
      detailEn: "Effective study skills",
      href: "/khoa-hoc?phan=ky-nang",
      weight: 1.5,
    }, [method.title[0], method.title[1]], [
      method.title[0], method.title[1], method.why[0], method.why[1],
      ...method.how.flat(), method.evidence[0], method.evidence[1],
      "kỹ năng học phương pháp học hiệu quả study skills learning how to learn",
    ]));
  }

  for (const block of [studySkills.session, studySkills.week]) {
    const id = block === studySkills.session ? "session" : "week";
    docs.push(doc({
      id: `science:study:${id}`,
      kind: "science",
      title: block.title[0],
      titleEn: block.title[1],
      detail: id === "session" ? "Mẫu buổi tự học" : "Lịch tự học bảy ngày",
      detailEn: id === "session" ? "Study session template" : "Seven-day study plan",
      href: "/khoa-hoc?phan=ky-nang",
      weight: 1.45,
    }, [block.title[0], block.title[1]], [
      block.title[0], block.title[1], block.intro[0], block.intro[1],
      ...block.steps.flat(), "kỹ năng học lịch học mẫu buổi học study plan schedule",
    ]));
  }

  for (const [track, tips] of Object.entries(studySkills.tracks)) {
    const topic = sciences.find((item) => item.id === track);
    const titleVi = `Kỹ năng học: ${topic?.title ?? track}`;
    const titleEn = `Study skills: ${topic?.titleEn ?? track}`;
    docs.push(doc({
      id: `science:study:track:${track}`,
      kind: "science",
      title: titleVi,
      titleEn,
      detail: "Mẹo học riêng theo mảng",
      detailEn: "Study tips for this area",
      href: `/khoa-hoc/${track}?phan=ky-nang`,
      weight: 1.5,
    }, [titleVi, titleEn], [
      titleVi, titleEn, topic?.title ?? "", topic?.titleEn ?? "",
      tips.do[0], tips.do[1], tips.avoid[0], tips.avoid[1], tips.check[0], tips.check[1],
      "kỹ năng học mẹo học study skills tips",
    ]));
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
