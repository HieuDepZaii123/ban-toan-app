/**
 * Cấp Đại học: bài khởi động cho mỗi chủ đề có `grade: "university"` trong cards.ts (cùng id).
 * Trang /dai-hoc là mục lục: tên và mô tả lấy từ thẻ chủ đề, rồi ý chính, một bài tự giải và lời giải.
 * Số liệu kiểm trong tests/content/university.test.ts.
 */
export type UniTopic = {
  id: string;
  title: string;
  titleEn: string;
  blurb: string;
  blurbEn: string;
  lines: string[];
  linesEn: string[];
  drill: string;
  drillEn: string;
  answer: string;
  answerEn: string;
  steps: string[];
  stepsEn: string[];
};


import { UNI_TOPICS } from "./university.generated.ts";
export { UNI_TOPICS };
