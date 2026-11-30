import type { Lesson, Question } from "./types.ts";

const R = String.raw;

/**
 * Thống kê mô tả theo chương trình GDPT 2018 (lớp 10–12): số đặc trưng đo xu thế trung tâm và độ phân tán,
 * mẫu số liệu ghép nhóm. Phương sai chia cho $n$ như sách giáo khoa. Mỗi câu có đáp án đúng đứng đầu;
 * ứng dụng tự xáo. Số liệu đổi mỗi lần làm (vary/thong-ke.ts), scripts/oracle.ts tính lại đáp án.
 */
export const thongKeLesson: Lesson = {
  basic: [
    {
      k: "mo",
      vi: R`Một mẫu số liệu được tóm tắt bằng hai loại số: số đo xu thế trung tâm (số trung bình, trung vị, mốt) cho biết dữ liệu tụ quanh đâu, và số đo độ phân tán (khoảng biến thiên, khoảng tứ phân vị, phương sai, độ lệch chuẩn) cho biết dữ liệu trải rộng bao nhiêu.`,
      en: R`A data set is summarised by two kinds of numbers: measures of centre (mean, median, mode) say where the data gather, and measures of spread (range, interquartile range, variance, standard deviation) say how widely they spread.`,
    },
    {
      k: "dinh",
      vi: R`Số trung bình $\bar x = \dfrac{x_1 + x_2 + \dots + x_n}{n}$. Trung vị $M_e$: sắp xếp tăng dần rồi lấy số đứng giữa khi $n$ lẻ, hoặc trung bình hai số đứng giữa khi $n$ chẵn. Mốt là giá trị xuất hiện nhiều nhất.`,
      en: R`The mean is $\bar x = \dfrac{x_1 + x_2 + \dots + x_n}{n}$. The median $M_e$: sort the data, then take the middle value when $n$ is odd, or the mean of the two middle values when $n$ is even. The mode is the most frequent value.`,
    },
    {
      k: "vd",
      vi: R`Mẫu $2, 4, 4, 6, 9$: tổng bằng $25$ nên $\bar x = \dfrac{25}{5} = 5$; số đứng giữa là $4$ nên $M_e = 4$; giá trị $4$ xuất hiện hai lần nên mốt là $4$.`,
      en: R`The data $2, 4, 4, 6, 9$: the sum is $25$, so $\bar x = \dfrac{25}{5} = 5$; the middle value is $4$, so $M_e = 4$; the value $4$ appears twice, so the mode is $4$.`,
    },
  ],
  exam: [
    {
      k: "dinh",
      vi: R`Phương sai $s^2 = \dfrac{1}{n}\left[(x_1 - \bar x)^2 + \dots + (x_n - \bar x)^2\right]$, độ lệch chuẩn $s = \sqrt{s^2}$. Tứ phân vị $Q_1, Q_2, Q_3$ chia mẫu đã sắp xếp thành bốn phần; khoảng tứ phân vị $\Delta_Q = Q_3 - Q_1$. Giá trị nhỏ hơn $Q_1 - 1{,}5\Delta_Q$ hoặc lớn hơn $Q_3 + 1{,}5\Delta_Q$ là giá trị bất thường.`,
      en: R`The variance is $s^2 = \dfrac{1}{n}\left[(x_1 - \bar x)^2 + \dots + (x_n - \bar x)^2\right]$ and the standard deviation is $s = \sqrt{s^2}$. The quartiles $Q_1, Q_2, Q_3$ split the sorted data into four parts; the interquartile range is $\Delta_Q = Q_3 - Q_1$. A value below $Q_1 - 1.5\Delta_Q$ or above $Q_3 + 1.5\Delta_Q$ is an outlier.`,
    },
    {
      k: "vd",
      vi: R`Mẫu $2, 4, 4, 6, 9$ có $\bar x = 5$. Các độ lệch là $-3, -1, -1, 1, 4$, bình phương là $9, 1, 1, 1, 16$, tổng $28$. Vậy $s^2 = \dfrac{28}{5} = 5{,}6$ và $s = \sqrt{5{,}6} \approx 2{,}37$.`,
      en: R`The data $2, 4, 4, 6, 9$ have $\bar x = 5$. The deviations are $-3, -1, -1, 1, 4$, their squares $9, 1, 1, 1, 16$, total $28$. So $s^2 = \dfrac{28}{5} = 5.6$ and $s = \sqrt{5.6} \approx 2.37$.`,
    },
    {
      k: "loi",
      vi: R`Lỗi hay gặp: tìm trung vị mà quên sắp xếp; chia cho $n - 1$ thay vì $n$ khi tính phương sai của mẫu; lấy phương sai làm độ lệch chuẩn. Phương sai có đơn vị bình phương, độ lệch chuẩn cùng đơn vị với dữ liệu.`,
      en: R`Common mistakes: finding the median without sorting; dividing by $n - 1$ instead of $n$ for the variance of the data; giving the variance as the standard deviation. The variance is in squared units; the standard deviation has the data's units.`,
    },
    {
      k: "kiem",
      vi: R`Tự kiểm tra: $\bar x$ và $M_e$ nằm giữa giá trị nhỏ nhất và lớn nhất; tổng các độ lệch $x_i - \bar x$ bằng $0$; $s^2 \ge 0$, và $s^2 = 0$ chỉ khi mọi giá trị bằng nhau. Cộng một số vào mọi giá trị không đổi $s$; nhân mọi giá trị với $k$ thì $s$ nhân với $|k|$.`,
      en: R`Checks: $\bar x$ and $M_e$ lie between the smallest and largest values; the deviations $x_i - \bar x$ add up to $0$; $s^2 \ge 0$, with $s^2 = 0$ only when all values are equal. Adding a number to every value leaves $s$ unchanged; multiplying every value by $k$ multiplies $s$ by $|k|$.`,
    },
  ],
};

export const thongKeQuestions: Question[] = [
  {
    id: "thong-ke-trung-binh",
    prompt: R`Mẫu số liệu: $3, 7, 5, 9$. Số trung bình bằng bao nhiêu?`,
    promptEn: R`Data: $3, 7, 5, 9$. What is the mean?`,
    choices: [R`$6$`, R`$24$`, R`$\dfrac{24}{3}$`, R`$9$`],
    choicesEn: [R`$6$`, R`$24$`, R`$\dfrac{24}{3}$`, R`$9$`],
    answer: 0,
    hint: R`Cộng các giá trị rồi chia cho số giá trị.`,
    hintEn: R`Add the values, then divide by how many there are.`,
    steps: [
      R`Tổng: $3 + 7 + 5 + 9 = 24$.`,
      R`Có $4$ giá trị, nên $\bar x = \dfrac{24}{4} = 6$.`,
      R`$24$ là tổng, chưa chia. $\dfrac{24}{3}$ chia nhầm cho $3$. $9$ là giá trị lớn nhất.`,
    ],
    stepsEn: [
      R`Sum: $3 + 7 + 5 + 9 = 24$.`,
      R`There are $4$ values, so $\bar x = \dfrac{24}{4} = 6$.`,
      R`$24$ is the sum before dividing. $\dfrac{24}{3}$ divides by $3$ by mistake. $9$ is the largest value.`,
    ],
  },
  {
    id: "thong-ke-trung-vi",
    prompt: R`Mẫu số liệu: $7, 2, 9, 4, 6, 3$. Trung vị bằng bao nhiêu?`,
    promptEn: R`Data: $7, 2, 9, 4, 6, 3$. What is the median?`,
    choices: [R`$5$`, R`$6{,}5$`, R`$4$`, R`$6$`],
    choicesEn: [R`$5$`, R`$6.5$`, R`$4$`, R`$6$`],
    answer: 0,
    hint: R`Sắp xếp tăng dần trước. Có $6$ giá trị nên trung vị là trung bình hai số đứng giữa.`,
    hintEn: R`Sort first. There are $6$ values, so the median is the mean of the two middle ones.`,
    steps: [
      R`Sắp xếp: $2, 3, 4, 6, 7, 9$.`,
      R`Hai số đứng giữa là $4$ và $6$, nên $M_e = \dfrac{4 + 6}{2} = 5$.`,
      R`$6{,}5$ lấy hai số giữa khi chưa sắp xếp. $4$ và $6$ chỉ là một trong hai số giữa.`,
    ],
    stepsEn: [
      R`Sorted: $2, 3, 4, 6, 7, 9$.`,
      R`The two middle values are $4$ and $6$, so $M_e = \dfrac{4 + 6}{2} = 5$.`,
      R`$6.5$ takes the middle pair before sorting. $4$ and $6$ are only one of the two middle values.`,
    ],
  },
  {
    id: "thong-ke-phuong-sai",
    prompt: R`Mẫu số liệu: $2, 4, 4, 6, 9$. Phương sai bằng bao nhiêu?`,
    promptEn: R`Data: $2, 4, 4, 6, 9$. What is the variance?`,
    choices: [R`$5{,}6$`, R`$28$`, R`$7$`, R`$2$`],
    choicesEn: [R`$5.6$`, R`$28$`, R`$7$`, R`$2$`],
    answer: 0,
    hint: R`Tìm $\bar x$, cộng bình phương các độ lệch, rồi chia cho $n$.`,
    hintEn: R`Find $\bar x$, add the squared deviations, then divide by $n$.`,
    steps: [
      R`$\bar x = \dfrac{25}{5} = 5$. Độ lệch: $-3, -1, -1, 1, 4$.`,
      R`Tổng bình phương độ lệch: $9 + 1 + 1 + 1 + 16 = 28$, nên $s^2 = \dfrac{28}{5} = 5{,}6$.`,
      R`$28$ quên chia cho $n$. $7$ chia nhầm cho $n - 1 = 4$. $2$ là trung bình các độ lệch tuyệt đối, không phải phương sai.`,
    ],
    stepsEn: [
      R`$\bar x = \dfrac{25}{5} = 5$. Deviations: $-3, -1, -1, 1, 4$.`,
      R`The squared deviations add up to $9 + 1 + 1 + 1 + 16 = 28$, so $s^2 = \dfrac{28}{5} = 5.6$.`,
      R`$28$ forgets to divide by $n$. $7$ divides by $n - 1 = 4$. $2$ is the mean absolute deviation, not the variance.`,
    ],
  },
  {
    id: "thong-ke-do-lech",
    prompt: R`Mẫu số liệu: $2, 4, 4, 4, 5, 5, 7, 9$. Độ lệch chuẩn bằng bao nhiêu?`,
    promptEn: R`Data: $2, 4, 4, 4, 5, 5, 7, 9$. What is the standard deviation?`,
    choices: [R`$2$`, R`$4$`, R`$32$`, R`$\sqrt{\dfrac{32}{7}}$`],
    choicesEn: [R`$2$`, R`$4$`, R`$32$`, R`$\sqrt{\dfrac{32}{7}}$`],
    answer: 0,
    hint: R`Tính phương sai trước, rồi lấy căn bậc hai.`,
    hintEn: R`Find the variance first, then take the square root.`,
    steps: [
      R`$\bar x = \dfrac{40}{8} = 5$. Tổng bình phương độ lệch: $9 + 1 + 1 + 1 + 0 + 0 + 4 + 16 = 32$.`,
      R`$s^2 = \dfrac{32}{8} = 4$, nên $s = \sqrt{4} = 2$.`,
      R`$4$ là phương sai, chưa lấy căn. $32$ quên chia cho $n$. $\sqrt{\dfrac{32}{7}}$ chia nhầm cho $n - 1$.`,
    ],
    stepsEn: [
      R`$\bar x = \dfrac{40}{8} = 5$. The squared deviations add up to $9 + 1 + 1 + 1 + 0 + 0 + 4 + 16 = 32$.`,
      R`$s^2 = \dfrac{32}{8} = 4$, so $s = \sqrt{4} = 2$.`,
      R`$4$ is the variance, before the square root. $32$ forgets to divide by $n$. $\sqrt{\dfrac{32}{7}}$ divides by $n - 1$.`,
    ],
  },
  {
    id: "thong-ke-tu-phan-vi",
    prompt: R`Mẫu số liệu đã sắp xếp: $1, 3, 5, 6, 8, 10, 12, 15$. Khoảng tứ phân vị $\Delta_Q$ bằng bao nhiêu?`,
    promptEn: R`Sorted data: $1, 3, 5, 6, 8, 10, 12, 15$. What is the interquartile range $\Delta_Q$?`,
    choices: [R`$7$`, R`$14$`, R`$11$`, R`$4$`],
    choicesEn: [R`$7$`, R`$14$`, R`$11$`, R`$4$`],
    answer: 0,
    hint: R`$Q_1$ là trung vị của nửa dưới, $Q_3$ là trung vị của nửa trên, rồi lấy $Q_3 - Q_1$.`,
    hintEn: R`$Q_1$ is the median of the lower half, $Q_3$ of the upper half; then take $Q_3 - Q_1$.`,
    steps: [
      R`Nửa dưới $1, 3, 5, 6$ có trung vị $Q_1 = \dfrac{3 + 5}{2} = 4$. Nửa trên $8, 10, 12, 15$ có $Q_3 = \dfrac{10 + 12}{2} = 11$.`,
      R`$\Delta_Q = Q_3 - Q_1 = 11 - 4 = 7$.`,
      R`$14$ là khoảng biến thiên $15 - 1$. $11$ là $Q_3$ và $4$ là $Q_1$, chưa lấy hiệu.`,
    ],
    stepsEn: [
      R`The lower half $1, 3, 5, 6$ has median $Q_1 = \dfrac{3 + 5}{2} = 4$. The upper half $8, 10, 12, 15$ has $Q_3 = \dfrac{10 + 12}{2} = 11$.`,
      R`$\Delta_Q = Q_3 - Q_1 = 11 - 4 = 7$.`,
      R`$14$ is the range $15 - 1$. $11$ is $Q_3$ and $4$ is $Q_1$, before subtracting.`,
    ],
  },
  {
    id: "thong-ke-ghep-nhom",
    prompt: R`Mẫu ghép nhóm có $20$ giá trị: nhóm $[0; 10)$ có $2$, nhóm $[10; 20)$ có $5$, nhóm $[20; 30)$ có $8$, nhóm $[30; 40)$ có $5$. Số trung bình bằng bao nhiêu?`,
    promptEn: R`Grouped data with $20$ values: $[0; 10)$ has $2$, $[10; 20)$ has $5$, $[20; 30)$ has $8$, $[30; 40)$ has $5$. What is the mean?`,
    choices: [R`$23$`, R`$18$`, R`$28$`, R`$5$`],
    choicesEn: [R`$23$`, R`$18$`, R`$28$`, R`$5$`],
    answer: 0,
    hint: R`Mỗi nhóm lấy giá trị đại diện là trung điểm: $5, 15, 25, 35$.`,
    hintEn: R`Each group is represented by its midpoint: $5, 15, 25, 35$.`,
    steps: [
      R`Giá trị đại diện các nhóm: $5, 15, 25, 35$.`,
      R`$\bar x = \dfrac{2 \cdot 5 + 5 \cdot 15 + 8 \cdot 25 + 5 \cdot 35}{20} = \dfrac{460}{20} = 23$.`,
      R`$18$ dùng đầu mút trái mỗi nhóm, $28$ dùng đầu mút phải. $5$ là trung bình của các tần số $\dfrac{20}{4}$.`,
    ],
    stepsEn: [
      R`The group midpoints are $5, 15, 25, 35$.`,
      R`$\bar x = \dfrac{2 \cdot 5 + 5 \cdot 15 + 8 \cdot 25 + 5 \cdot 35}{20} = \dfrac{460}{20} = 23$.`,
      R`$18$ uses each group's left end, $28$ its right end. $5$ is the mean of the frequencies, $\dfrac{20}{4}$.`,
    ],
  },
];
