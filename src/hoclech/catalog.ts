import raw from "./paths.json" with { type: "json" };

type Worked = { prompt: string; steps: string[]; result: string };
type Practice = { prompt: string; steps: string[]; answer: string };
type VerifyRow = { where: string; lhs: string; rhs: string };

/** Một cầu nối: điều người học đã giỏi ở môn khác, rồi ý toán mang cùng hình dạng. */
export type Bridge = {
  id: string;
  title: string;
  know: string;
  math: string;
  aside?: string;
  example: Worked;
  practice: Practice;
  link: { href: string; label: string };
  verify: VerifyRow[];
};

export type StrongPath = {
  id: string;
  subject: string;
  subjectEn: string;
  title: string;
  titleEn: string;
  blurb: string;
  blurbEn: string;
  opener: string;
  bridges: Bridge[];
};

type HocLechFile = {
  title: string;
  titleEn: string;
  lead: string;
  leadEn: string;
  gentle: string[];
  gentleEn: string[];
  paths: StrongPath[];
};

export const hocLech = raw as HocLechFile;

export function pathById(id: string): StrongPath | undefined {
  return hocLech.paths.find((item) => item.id === id);
}
