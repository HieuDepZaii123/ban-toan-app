import type { Drill } from "../dang/types.ts";

/**
 * Một hướng giải tổng quát cho một lớp bài nâng cao: dấu hiệu nhận ra, các bước làm theo thứ tự,
 * ứng dụng thực tế, kỹ năng rèn được, và các bài nâng cao giải đúng theo các bước đó.
 */
export type HuongGiai = {
  name: string;
  dauHieu: string;
  buoc: string[];
  bay: string;
  /** Nơi lớp bài này xuất hiện ngoài đời. */
  ungDung: string;
  /** Kỹ năng người học rèn được khi làm lớp bài này. */
  kyNang: string;
  bai: Drill[];
};

export type TopicNangCao = {
  id: string;
  huong: HuongGiai[];
};
