import { sdOfList } from "../lib/stats.ts";
import { num } from "./num.ts";
import type { Study } from "./types.ts";

const R = String.raw;
const KEYS = ["v1", "v2", "v3", "v4", "v5"] as const;
const PRESET = { scene: 1, v1: 2, v2: 4, v3: 4, v4: 6, v5: 9, k: 0, c: 1 };

function baseOf(params: Record<string, number>): number[] {
  return KEYS.map((key) => num(params, key, PRESET[key]));
}

/** Rounded to 4 decimals so a recorded row reads cleanly; the test allows the same tolerance. */
const r4 = (x: number): number => Math.round(x * 1e4) / 1e4;

/** Thống kê mô tả: cộng và nhân mọi giá trị trong Phòng thí nghiệm, đo độ lệch chuẩn của mẫu mới. */
export const statsStudies: Study[] = [
  {
    id: "tk-r-shift",
    topic: "thong-ke",
    title: "Cộng cùng một số vào mọi giá trị",
    titleEn: "Adding the same number to every value",
    question: R`Cộng cùng một số $k$ vào mọi giá trị của mẫu. Độ lệch chuẩn của mẫu mới thay đổi thế nào theo $k$?`,
    questionEn: R`Add the same number $k$ to every value. How does the standard deviation of the new data change with $k$?`,
    hint: R`Ở cảnh Độ phân tán, giữ $c = 1$, kéo $k$ rồi bấm Ghi. Ghi ít nhất năm giá trị $k$ khác nhau.`,
    hintEn: R`In the Spread scene, keep $c = 1$, drag $k$ and press Record. Record at least five different $k$.`,
    block: R`Giữ hệ số nhân $c = 1$ để chỉ có phép cộng.`,
    blockEn: R`Keep the multiplier at $c = 1$ so only the addition changes.`,
    preset: PRESET,
    guesses: [
      { id: "same", vi: R`Độ lệch chuẩn không đổi.`, en: R`The standard deviation stays the same.` },
      { id: "plus", vi: R`Độ lệch chuẩn tăng thêm đúng $k$.`, en: R`The standard deviation grows by exactly $k$.` },
      { id: "times", vi: R`Độ lệch chuẩn gấp $|k|$ lần.`, en: R`The standard deviation is multiplied by $|k|$.` },
    ],
    answerId: "same",
    columns: [
      { key: "k", vi: R`$k$`, en: R`$k$` },
      { key: "mean", vi: R`$\bar x$`, en: R`$\bar x$` },
      { key: "s", vi: R`$s$`, en: R`$s$` },
    ],
    plotX: "k",
    plotY: "s",
    measure: (params) => {
      if (num(params, "c", 1) !== 1) return null;
      const k = Math.round(num(params, "k"));
      const data = baseOf(params).map((x) => x + k);
      let total = 0;
      for (const x of data) total += x;
      return { k, mean: r4(total / data.length), s: r4(sdOfList(data)) };
    },
    formula: (_k, params) => r4(sdOfList(baseOf(params))),
    tol: 1e-4,
    samples: [{ k: -5 }, { k: -2 }, { k: 0 }, { k: 3 }, { k: 5 }],
    result: R`Mỗi giá trị và số trung bình cùng tăng $k$, nên mọi độ lệch $(x_i + k) - (\bar x + k) = x_i - \bar x$ giữ nguyên. Phương sai và độ lệch chuẩn vì thế không đổi; chỉ số trung bình dời theo $k$.`,
    resultEn: R`Every value and the mean grow by $k$, so each deviation $(x_i + k) - (\bar x + k) = x_i - \bar x$ is unchanged. The variance and the standard deviation therefore stay the same; only the mean moves by $k$.`,
    follow: R`Còn trung vị và khoảng tứ phân vị thì sao khi cộng $k$?`,
    followEn: R`What happens to the median and the interquartile range when you add $k$?`,
  },
  {
    id: "tk-r-scale",
    topic: "thong-ke",
    title: "Nhân mọi giá trị với cùng một số",
    titleEn: "Multiplying every value by the same number",
    question: R`Nhân mọi giá trị của mẫu với cùng một số $c > 0$. Độ lệch chuẩn của mẫu mới thay đổi thế nào theo $c$?`,
    questionEn: R`Multiply every value by the same number $c > 0$. How does the standard deviation of the new data change with $c$?`,
    hint: R`Ở cảnh Độ phân tán, giữ $k = 0$, kéo $c$ rồi bấm Ghi. So cột $s$ với độ lệch chuẩn khi $c = 1$.`,
    hintEn: R`In the Spread scene, keep $k = 0$, drag $c$ and press Record. Compare the $s$ column with the value at $c = 1$.`,
    block: R`Giữ $k = 0$ để chỉ có phép nhân.`,
    blockEn: R`Keep $k = 0$ so only the multiplication changes.`,
    preset: PRESET,
    guesses: [
      { id: "times-c", vi: R`Độ lệch chuẩn gấp $c$ lần.`, en: R`The standard deviation is multiplied by $c$.` },
      { id: "times-c2", vi: R`Độ lệch chuẩn gấp $c^2$ lần.`, en: R`The standard deviation is multiplied by $c^2$.` },
      { id: "same", vi: R`Độ lệch chuẩn không đổi.`, en: R`The standard deviation stays the same.` },
    ],
    answerId: "times-c",
    columns: [
      { key: "c", vi: R`$c$`, en: R`$c$` },
      { key: "s", vi: R`$s$`, en: R`$s$` },
      { key: "v", vi: R`$s^2$`, en: R`$s^2$` },
    ],
    plotX: "c",
    plotY: "s",
    measure: (params) => {
      if (Math.round(num(params, "k")) !== 0) return null;
      const c = num(params, "c", 1);
      if (c <= 0) return null;
      const data = baseOf(params).map((x) => c * x);
      const s = sdOfList(data);
      return { c, s: r4(s), v: r4(s * s) };
    },
    formula: (c, params) => r4(c * sdOfList(baseOf(params))),
    tol: 1e-3,
    samples: [{ c: 0.5 }, { c: 1 }, { c: 1.5 }, { c: 2 }, { c: 3 }],
    result: R`Mỗi độ lệch nhân với $c$, nên tổng bình phương độ lệch nhân $c^2$: phương sai gấp $c^2$ lần, còn độ lệch chuẩn $s = \sqrt{s^2}$ gấp $c$ lần (với $c > 0$). Độ lệch chuẩn cùng đơn vị với dữ liệu, nên đổi đơn vị từ mét sang xentimét thì $s$ gấp $100$ lần.`,
    resultEn: R`Each deviation is multiplied by $c$, so the sum of squared deviations is multiplied by $c^2$: the variance grows $c^2$ times and the standard deviation $s = \sqrt{s^2}$ grows $c$ times (for $c > 0$). The standard deviation has the data's units, so changing metres to centimetres multiplies $s$ by $100$.`,
    follow: R`Nếu nhân với một số âm, chẳng hạn $c = -2$, thì độ lệch chuẩn gấp bao nhiêu lần?`,
    followEn: R`If you multiply by a negative number, say $c = -2$, by how much does the standard deviation change?`,
  },
];
