import type { Lesson, Question } from "./types.ts";

const R = String.raw;

/**
 * Thống kê mô tả theo chương trình GDPT 2018 (lớp 10–12): số đặc trưng đo xu thế trung tâm và độ phân tán,
 * mẫu số liệu ghép nhóm. Phương sai chia cho $n$ như sách giáo khoa. Mỗi câu có đáp án đúng đứng đầu;
 * ứng dụng tự xáo. Số liệu đổi mỗi lần làm (vary/thong-ke.ts), tests/shared/oracle.ts tính lại đáp án.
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
    { k: "dinh", vi: R`Bảng tương quan Pearson $r = \dfrac{\sum (x_i-\bar x)(y_i-\bar y)}{\sqrt{\sum (x_i-\bar x)^2 \sum (y_i-\bar y)^2}}$. Giá trị $r$ nằm giữa $-1$ và $1$.`, en: R`Pearson correlation coefficient $r = \dfrac{\sum (x_i-\bar x)(y_i-\bar y)}{\sqrt{\sum (x_i-\bar x)^2 \sum (y_i-\bar y)^2}}$. Value of $r$ is between $-1$ and $1$.` },
    { k: "vd", vi: R`Từ bảng dưới đây, tính $r$ và diễn giải: cột $x$ và cột $y$ có quan hệ tuyến tính mạnh không?`, en: R`From the table below, calculate $r$ and interpret: do the $x$ and $y$ columns have a strong linear relationship?` },
    { k: "loi", vi: R`Đừng nhầm hệ số tương quan $r$ với hệ số góc của đường hồi quy: $|r|$ chỉ đo mức độ liên hệ tuyến tính, không cho biết $y$ tăng bao nhiêu khi $x$ tăng một đơn vị.`, en: R`Do not confuse the correlation coefficient $r$ with the slope of the regression line: $|r|$ measures the strength of a linear relationship, not how much $y$ changes when $x$ increases by one.` },
    { k: "kiem", vi: R`Tính sai số tuyệt đối và tương đối khi xấp xỉ giá trị.`, en: R`Calculate absolute and relative error when approximating a value.` },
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
    prompt: "Dãy 2, 4, 4, 6, 9. Tính phương sai quần thể.",
    promptEn: "List 2, 4, 4, 6, 9. Calculate population variance.",
    choices: [R`$5{,}6$`, R`$28$`, R`$7$`, R`$2$`],
    choicesEn: [R`$5.6$`, R`$28$`, R`$7$`, R`$2$`],
    answer: 0,
    hint: "Trung bình 5; bình phương độ lệch: 9; 1; 1; 1; 16; tổng 28 chia 5 được 5,6.",
    hintEn: "Mean 5; squared deviations: 9, 1, 1, 1, 16; sum 28 divided by 5 gives 5.6.",
    steps: [
      R`$\bar x = \dfrac{25}{5} = 5$. Độ lệch: $-3, -1, -1, 1, 4$.`,
      R`Tổng bình phương độ lệch: $9 + 1 + 1 + 1 + 16 = 28$, nên $s^2 = \dfrac{28}{5} = 5{,}6$.`,
      R`$28$ quên chia cho $n$. $7$ chia nhầm cho $n - 1 = 4$. $2$ là trung bình các độ lệch tuyệt đối, không phải phương sai.`,
    ],
    stepsEn: [
      R`Arithmetic mean $\bar x = (2+4+4+6+9)/5 = 25/5 = 5$. Deviations: $-3, -1, -1, 1, 4$.`,
      R`Squared deviations: $9 + 1 + 1 + 1 + 16 = 28$. Variance: $28/5 = 5.6$.`,
      R`$28$ forgets to divide by $n$. $7$ divides by $n - 1 = 4$. $2$ is the mean absolute deviation, not the variance.`,
    ],
  },
  {
    id: "thong-ke-do-lech-chuan",
    prompt: R`Mẫu số liệu: $2, 4, 4, 4, 5, 5, 7, 9$. Độ lệch chuẩn bằng bao nhiêu?`,
    promptEn: R`Data: $2, 4, 4, 4, 5, 5, 7, 9$. What is the standard deviation?`,
    choices: [R`$2$`, R`$4$`, R`$32$`, R`$\sqrt{\dfrac{32}{7}}$`],
    choicesEn: [R`$2$`, R`$4$`, R`$32$`, R`$\sqrt{\dfrac{32}{7}}$`],
    answer: 0,
    hint: R`Tính $\bar x$, tổng bình phương độ lệch rồi chia cho $n$ được phương sai; độ lệch chuẩn là căn bậc hai của phương sai.`,
    hintEn: R`Find $\bar x$ and the sum of squared deviations, divide by $n$ for the variance, then take its square root for the standard deviation.`,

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
    id: "thong-ke-thang-do",
    prompt: "Nhân mọi điểm của dãy $1,2,3,4,5$ với $3$. Phương sai quần thể mới bằng bao nhiêu?",
    promptEn: "Multiply every point in $1,2,3,4,5$ by $3$. What is the new population variance?",
    choices: [R`$18$`, R`$6$`, R`$2$`, R`$9$`],
    choicesEn: [R`$18$`, R`$6$`, R`$2$`, R`$9$`],
    answer: 0,
    hint: R`Phương sai gốc là $2$; khi nhân mọi điểm với $s$, phương sai mới là $s^2V$.`,
    hintEn: R`The original variance is $2$; when every point is multiplied by $s$, the new variance is $s^2V$.`,
    steps: [
      R`Dãy gốc có trung bình $3$ và phương sai quần thể $2$.`,
      R`Nhân với $s=3$ thì phương sai đổi thành $s^2V=3^2\cdot2=18$.`,
      R`Kiểm: dãy mới $3,6,9,12,15$ có trung bình $9$, tổng bình phương độ lệch $90$, chia $n=5$ được $18$.`,
    ],
    stepsEn: [
      R`The original list has mean $3$ and population variance $2$.`,
      R`Multiplying by $s=3$ changes variance to $s^2V=3^2\cdot2=18$.`,
      R`Check: new list $3,6,9,12,15$ has mean $9$, squared-deviation sum $90$, divided by $n=5$ gives $18$.`,
    ],
  },
];
