import type { ScienceId } from "../catalog.ts";
import { entries } from "./entries.ts";
import { cases as accounting } from "./cases-ke-toan.ts";
import { cases as data } from "./cases-du-lieu.ts";
import { cases as machineLearning } from "./cases-may-hoc.ts";
import { cases as quantitative } from "./cases-dinh-luong.ts";
import { cases as algorithms } from "./cases-thuat-toan.ts";
import { cases as web } from "./cases-lap-trinh-web.ts";
import { projects as business } from "./projects-business.ts";
import { projects as computing } from "./projects-computing.ts";
import { projects as dev } from "./projects-dev.ts";
import { projects as finance } from "./projects-finance.ts";
import { projects as nature } from "./projects-nature.ts";
import { studySkills } from "./studySkills.ts";
import { sources } from "./sources.ts";
import { levels, sections } from "./types.ts";
import type { CaseStudy, Entry, Level, Pair, Project, Track } from "./types.ts";

export { entries, studySkills, sources, levels, sections };
export type { CaseStudy, Checkpoint, Entry, Example, Level, Pair, Project, Section, Track } from "./types.ts";
export type { Source } from "./sources.ts";
export type { StudyMethod, StudySkills, TrackStudy } from "./studySkills.ts";

export const tracks = [
  "ke-toan",
  "du-lieu",
  "may-hoc",
  "dinh-luong",
  "thuat-toan",
  "lap-trinh-web",
] as const satisfies readonly Track[];

export const levelOrder: readonly Level[] = ["basic", "exam", "adv"];

export const trackTitles: Record<Track, Pair> = {
  "ke-toan": ["Toán trong kế toán", "Maths in accounting"],
  "du-lieu": ["Phân tích dữ liệu", "Data analysis"],
  "may-hoc": ["Toán trong học máy", "Maths in machine learning"],
  "dinh-luong": ["Phân tích định lượng", "Quantitative analysis"],
  "thuat-toan": ["Thuật toán và cấu trúc dữ liệu", "Algorithms and data structures"],
  "lap-trinh-web": ["Lập trình web và thực hành phát triển phần mềm", "Web development and software practice"],
};

export const caseStudies: Record<string, CaseStudy> = {
  ...accounting,
  ...data,
  ...machineLearning,
  ...quantitative,
  ...algorithms,
  ...web,
};

export const projectByTopic: Partial<Record<ScienceId, Project>> = {
  ...business,
  ...computing,
  ...dev,
  ...finance,
  ...nature,
};

export const caseEntries: readonly { entry: Entry; study: CaseStudy }[] = entries.map((entry) => {
  const study = caseStudies[entry.id];
  if (!study) throw new Error("Missing case study for " + entry.id);
  return { entry, study };
});

export function casesFor(topic: Track): readonly { entry: Entry; study: CaseStudy }[] {
  return caseEntries.filter((item) => item.entry.topic === topic);
}

export function findCase(id: string) {
  return caseEntries.find((item) => item.entry.id === id);
}

export function projectFor(topic: ScienceId): Project | undefined {
  return projectByTopic[topic];
}

export const projectTopics = Object.keys(projectByTopic) as ScienceId[];
