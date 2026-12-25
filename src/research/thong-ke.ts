import type { Study } from "./types.ts";

const R = String.raw;
const BASE = [1, 2, 3, 4, 5] as const;

function mean(values: readonly number[]): number {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

/** The figure and notebook always transform the original five values, never a previous trial. */
export function transformedSample(scale: number, shift: number) {
  const values = BASE.map((x) => scale * x + shift);
  const center = mean(values);
  const variance = mean(values.map((x) => (x - center) ** 2));
  return { values, mean: center, variance, sd: Math.sqrt(variance) };
}

/** Hai phép kiểm cho thống kê mô tả: tịnh tiến không đổi phương sai, đổi thang đo làm phương sai đổi bình phương. */
export const statsStudies: Study[] = [
  {
    id: "thong-ke-r-shift",
    topic: "thong-ke",
    title: "Tịnh tiến không đổi phương sai",
    titleEn: "Translation preserves variance",
    question: R`Cộng cùng số $k$ vào mọi điểm của dãy $1,2,3,4,5$. Trung bình và phương sai quần thể biến đổi thế nào?`,
    questionEn: R`Add the same number $k$ to every point in $1,2,3,4,5$. How do the arithmetic mean and population variance change?`,
    hint: R`Kéo $k$. Ghi $k$, trung bình và phương sai. Độ lệch từng điểm tới trung bình không đổi.`,
    hintEn: R`Drag $k$. Record $k$, the mean, and variance. Each point's deviation from the mean is unchanged.`,
    block: R`Chọn số $k$ hữu hạn.`,
    blockEn: R`Choose a finite shift $k$.`,
    preset: { k: 0 },
    controls: ["k"],
    guesses: [
      { id: "both", vi: R`Cả trung bình và phương sai đều tăng $k$.`, en: R`Both the mean and variance increase by $k$.` },
      { id: "shift-mean", vi: R`Chỉ trung bình đổi thành trung bình cũ $+k$; phương sai không đổi.`, en: R`Only the mean changes, to old mean $+k$; variance is unchanged.` },
      { id: "scale", vi: R`Phương sai đổi thành $k$ lần phương sai cũ.`, en: R`Variance changes to $k$ times the old variance.` },
    ],
    answerId: "shift-mean",
    columns: [
      { key: "k", vi: R`$k$`, en: R`$k$` },
      { key: "mean", vi: R`trung bình`, en: R`mean` },
      { key: "variance", vi: R`phương sai quần thể`, en: R`population variance` },
    ],
    plotX: "k",
    plotY: "mean",
    measure: ({ k }) => {
      if (k === undefined || !Number.isFinite(k)) return null;
      const { mean, variance } = transformedSample(1, k);
      return { k, mean, variance };
    },
    formula: (k) => k + 3,
    tol: 1e-9,
    samples: [{ k: -4 }, { k: -2 }, { k: 0 }, { k: 2 }, { k: 4 }],
    result: R`$\bar x'=\bar x+k$, nên với dãy gốc $1,\dots,5$ có $\bar x=3$ thì $\bar x'=k+3$. Phương sai $V$ không đổi; ở đây $V=2$.`,
    resultEn: R`$\bar x'=\bar x+k$, so with original list $1,\dots,5$ and $\bar x=3$, $\bar x'=k+3$. Variance $V$ is unchanged; here $V=2$.`,
    follow: R`Nếu trừ cùng $k$ khỏi mọi điểm, kết luận có đổi không?`,
    followEn: R`If the same $k$ is subtracted from every point, does the conclusion change?`,
  },
  {
    id: "thong-ke-r-scale",
    topic: "thong-ke",
    title: "Thang đo và phương sai",
    titleEn: "Scale and variance",
    question: R`Nhân mọi điểm của dãy $1,2,3,4,5$ với $s$. Trung bình, phương sai quần thể và độ lệch chuẩn biến đổi thế nào?`,
    questionEn: R`Multiply every point in $1,2,3,4,5$ by $s$. How do the mean, population variance, and standard deviation change?`,
    hint: R`Kéo $s$, kể cả âm. Ghi $s$, trung bình, phương sai và độ lệch chuẩn. So sánh với $s^2$.`,
    hintEn: R`Drag $s$, including negative values. Record $s$, mean, variance, and standard deviation. Compare with $s^2$.`,
    block: R`Cần số điểm $n>0$ và $s$ hữu hạn; ở đây cố định $n=5$.`,
    blockEn: R`The number of points must satisfy $n>0$ and $s$ must be finite; here $n=5$ is fixed.`,
    preset: { s: 1 },
    controls: ["s"],
    guesses: [
      { id: "linear", vi: R`Phương sai đổi tỷ lệ với $s$.`, en: R`Variance scales linearly with $s$.` },
      { id: "square", vi: R`Phương sai đổi tỷ lệ với $s^2$; độ lệch chuẩn đổi tỷ lệ với $|s|$.`, en: R`Variance scales with $s^2$; standard deviation scales with $|s|$.` },
      { id: "same", vi: R`Phương sai không đổi.`, en: R`Variance is unchanged.` },
    ],
    answerId: "square",
    columns: [
      { key: "s", vi: R`$s$`, en: R`$s$` },
      { key: "mean", vi: R`trung bình`, en: R`mean` },
      { key: "variance", vi: R`phương sai quần thể`, en: R`population variance` },
      { key: "sd", vi: R`độ lệch chuẩn`, en: R`standard deviation` },
    ],
    plotX: "s",
    plotY: "variance",
    measure: ({ s }) => {
      if (s === undefined || !Number.isFinite(s)) return null;
      const { mean, variance, sd } = transformedSample(s, 0);
      return { s, mean, variance, sd };
    },
    formula: (s) => 2 * s * s,
    tol: 1e-9,
    samples: [{ s: -2 }, { s: -1 }, { s: -0.5 }, { s: 0 }, { s: 0.5 }, { s: 1 }, { s: 2 }],
    result: R`$\bar x'=s\bar x=3s$. Phương sai $V'=s^2V$; với dãy gốc $1,\dots,5$, $V=2$ nên $V'=2s^2$. Độ lệch chuẩn $\sqrt{V'}=|s|\sqrt V=\sqrt2\,|s|$.`,
    resultEn: R`$\bar x'=s\bar x=3s$. Variance $V'=s^2V$; with original list $1,\dots,5$, $V=2$, so $V'=2s^2$. Standard deviation $\sqrt{V'}=|s|\sqrt V=\sqrt2\,|s|$.`,
    follow: R`Độ lệch chuẩn đổi tỷ lệ với $|s|$ hay với $s^2$?`,
    followEn: R`Does standard deviation scale with $|s|$ or with $s^2$?`,
  },
];
