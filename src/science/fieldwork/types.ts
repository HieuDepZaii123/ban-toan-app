import type { ScienceId } from "../catalog.ts";
import type { Source } from "./sources.ts";

export type Pair = readonly [vi: string, en: string];
export type Track = "ke-toan" | "du-lieu" | "may-hoc" | "dinh-luong" | "thuat-toan" | "lap-trinh-web";
export type Level = "basic" | "exam" | "adv";
export type Entry = { id: string; topic: Track; level: Level; title: Pair; keywords: string };
export type Checkpoint = {
  prompt: Pair;
  unit: Pair;
  value: number;
  tolerance?: number;
  decimalPlaces?: number;
  hint: Pair;
  steps: Pair[];
};
export type Example = {
  filename: string;
  body: string;
  expected: string;
};
export type CaseStudy = {
  principle: Pair;
  rule: Pair;
  example: Pair;
  trap: Pair;
  practice: Checkpoint;
  sources: Source[];
  code?: Example;
};
export type ProjectBrief = { title: Pair; skills: Pair; minutes: number };
export type Project = {
  question: Pair;
  context: Pair;
  csv: string;
  headers: Pair[];
  tasks: [Pair, Pair, Pair];
  checks: [Checkpoint, Checkpoint];
  product: Pair;
  extend: Pair;
  sources: Source[];
  python: string;
};
export type Section = "bai-hoc" | "thuc-hanh" | "du-an" | "ky-nang";
export type Destination = { topic: ScienceId; section: Section; lesson?: string };

export const levels = {
  basic: ["Cơ bản", "Foundations"],
  exam: ["Vận dụng", "Application"],
  adv: ["Nâng cao", "Advanced"],
} as const;
export const sections = {
  "bai-hoc": ["Bài học", "Lessons"],
  "thuc-hanh": ["Chuyên sâu", "Case studies"],
  "du-an": ["Dự án", "Project"],
  "ky-nang": ["Kỹ năng học", "Study skills"],
} as const;
