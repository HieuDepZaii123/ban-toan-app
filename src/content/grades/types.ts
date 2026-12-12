/** Kiến thức lớp 1–12 theo chương trình GDPT 2018. */

export type FigureKind = 
  | "count" | "segment" | "angle" | "triangle" | "rect" | "circle" | "bar"
  | "pie" | "percent-bar" | "mixed-number" | "area-model" | "number-line" | "right-triangle" | "vector-plane" | "parallel-lines"
  | "clock" | "calendar" | "ruler" | "multiplication-model" | "map-scale" | "motion-graph" | "proportion" | "feasible-region" | "sine-curve" | "integral-area"
  | "basic-shapes" | "pythagorean" | "parabola" | "symmetry"
  | "cube"       // khối lập phương (cube)
  | "prism"      // prisma chóp/lăng
  | "pyramid"    // hình chóp
  | "sphere"     // cầu tròn
  | "cylinder"   // hình trụ
  | "cone"       // hình nón
  | "cone-truncated" // hình nón chóp (truncated cone)
  | "pyramid-truncated" // lăng trụ chóp截断 (truncated pyramid)
  | "graph-quadratic" // đồ thị hàm bậc hai (quadratic graph)
  | "graph-exponential" // đồ thị hàm mũ (exponential graph)
  | "graph-absolute"  // đồ thị hàm giá trị tuyệt đối (absolute value graph)
  | "word-problem"   // bài tập ngữ cảnh (word problem)
  | "proof-step"     // bước chứng minh (proof step)
  | "inequality"     // không đẳng thức (inequality)
  | "sequence"       // cấp số lượng (sequence)
  | "logic"          // bài toán lý/logic
  | "statistics"     // thống kê (statistics)
  | "trapezoid"      // hình thang (trapezoid)

export type GradeCheck = { expr: string; expect: string };

type GradeStep = { claim: string; why: string };

export type GradeExample = {
  prompt: string;
  steps: GradeStep[];
  ket: string;
  checks: GradeCheck[];
};

export type AskNumber = { kind: "number"; value: number; tolerance?: number };
type AskChoice = { kind: "choice"; options: string[]; correct: number };
export type AskReducedFraction = { kind: "reducedFraction"; numerator: number; denominator: number };
export type GradeAsk = AskNumber | AskChoice | AskReducedFraction;

export type GradeWidget = "fraction" | "line" | "linear" | "quadratic" | "area" | "circle" | "unit-circle";

export type GradeDrill = {
  prompt: string;
  answer: string;
  /** Một câu lý do của đáp án luyện tập. */
  why?: string;
  checks: GradeCheck[];
  /** 1 dễ, 2 vừa, 3 nâng cao. */
  stars?: number;
  hints?: string[];
  ask?: GradeAsk;
};

export type GradeLesson = {
  id: string;
  title: string;
  /** English title, shown when the site language is English. */
  titleEn?: string;
  summary: string;
  /** Vì sao quy tắc trong bài đúng. */
  whyTrue?: string;
  /** Một lỗi học sinh hay mắc. */
  pitfalls?: string;
  /** Ghi khi số liệu trong bài là giả định. */
  dataNote?: string;
  figure?: FigureKind;
  widget?: GradeWidget;
  examples: GradeExample[];
  drills: GradeDrill[];
  /** Chuyên đề THPT đã có, nếu bài này nối sang đó. */
  topicId?: string;
};

type GradeChapter = { id: string; title: string; titleEn?: string; lessons: GradeLesson[] };

type GradeBand = "tieu-hoc" | "thcs" | "thpt";

export type GradeBook = {
  grade: number;
  band: GradeBand;
  title: string;
  /** English version of the one-line book description. */
  titleEn?: string;
  chapters: GradeChapter[];
};

export function buoc(claim: string, why: string): GradeStep {
  return { claim, why };
}

export function vd(prompt: string, steps: GradeStep[], ket: string, checks: GradeCheck[]): GradeExample {
  return { prompt, steps, ket, checks };
}

export function luyen(prompt: string, answer: string, checks: GradeCheck[], why?: string): GradeDrill {
  return { prompt, answer, checks, why };
}

export function bai(
  id: string,
  title: string,
  summary: string,
  examples: GradeExample[],
  drills: GradeDrill[],
  extra?: { titleEn?: string; figure?: FigureKind; topicId?: string; whyTrue?: string; pitfalls?: string; dataNote?: string; widget?: GradeWidget },
): GradeLesson {
  return {
    id, title, summary, examples, drills,
    ...(extra?.titleEn ? { titleEn: extra.titleEn } : {}),
    figure: extra?.figure, topicId: extra?.topicId, whyTrue: extra?.whyTrue,
    pitfalls: extra?.pitfalls, dataNote: extra?.dataNote, widget: extra?.widget,
  };
}

export function chuong(id: string, title: string, lessons: GradeLesson[], titleEn?: string): GradeChapter {
  return { id, title, lessons, ...(titleEn ? { titleEn } : {}) };
}
