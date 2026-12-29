export type SkillLesson = {
  id: string;
  title: string;
  titleEn?: string;
  /** Số câu luyện của bài. */
  drills: number;
  /** Câu chấm tự động: chỉ số câu × 10 + độ khó 1–3. */
  auto: number[];
};

export type SkillConcept = {
  /** "<lớp>.<mã chương>" */
  id: string;
  grade: number;
  title: string;
  titleEn?: string;
  lessons: SkillLesson[];
};
