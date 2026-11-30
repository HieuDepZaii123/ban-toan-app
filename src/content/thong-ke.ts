import type { Lesson, Question } from "./types.ts";

const R = String.raw;

export const thongKeLesson: Lesson = {
  basic: [
    { k: "mo", vi: R`Thống kê mô tả là tập hợp các phương pháp thu thập, tổng hợp và trình bày dữ liệu số.`, en: R`Descriptive statistics is a collection of methods for collecting, organizing and presenting numerical data.` },
    { k: "dinh", vi: R`Trung bình cộng $\bar x = \dfrac{\sum x_i}{n}$: tổng các giá trị chia cho số phần tử. Phương sai quần thể $s^2 = \dfrac{\sum (x_i-\bar x)^2}{n}$.`, en: R`Arithmetic mean $\bar x = \dfrac{\sum x_i}{n}$: sum of values divided by number of elements. Population variance $s^2 = \dfrac{\sum (x_i-\bar x)^2}{n}$.` },
    { k: "vd", vi: R`Dãy $2, 4, 4, 6, 8$: $\bar x = 4{,}8$, tổng bình phương độ lệch $20{,}8$, nên $s^2 = 20{,}8/5 = 4{,}16$.`, en: R`List $2, 4, 4, 6, 8$: $\bar x = 4.8$, squared deviations add to $20.8$, so $s^2 = 20.8/5 = 4.16$.` },
  ],
  exam: [
    { k: "dinh", vi: R`Hệ số tương quan Pearson $r = \dfrac{\sum (x_i-\bar x)(y_i-\bar y)}{\sqrt{\sum (x_i-\bar x)^2 \sum (y_i-\bar y)^2}}$. Giá trị $r$ nằm giữa $-1$ và $1$.`, en: R`Pearson correlation coefficient $r = \dfrac{\sum (x_i-\bar x)(y_i-\bar y)}{\sqrt{\sum (x_i-\bar x)^2 \sum (y_i-\bar y)^2}}$. Value of $r$ is between $-1$ and $1$.` },
    { k: "vd", vi: R`Với $x = 1, 2, 3, 4, 5$ và $y = 2, 3, 5, 6, 7$: $r = \dfrac{13}{\sqrt{10\cdot 17{,}2}} \approx 0{,}99$, quan hệ tuyến tính dương rất mạnh.`, en: R`For $x = 1, 2, 3, 4, 5$ and $y = 2, 3, 5, 6, 7$: $r = \dfrac{13}{\sqrt{10\cdot 17.2}} \approx 0.99$, a very strong positive linear relationship.` },
    { k: "loi", vi: R`Phương sai quần thể chia cho $n$, phương sai mẫu chia cho $n-1$. Với $2, 4, 4, 6, 8$: chia $5$ được $4{,}16$, chia $4$ được $5{,}2$. Đọc kỹ đề hỏi loại nào.`, en: R`Population variance divides by $n$, sample variance by $n-1$. For $2, 4, 4, 6, 8$: dividing by $5$ gives $4.16$, by $4$ gives $5.2$. Read which one is asked.` },
    { k: "kiem", vi: R`Dãy $1, 2, 3$: $\bar x = 2$ và $s^2 = \dfrac{1 + 0 + 1}{3} = \dfrac{2}{3}$.`, en: R`List $1, 2, 3$: $\bar x = 2$ and $s^2 = \dfrac{1 + 0 + 1}{3} = \dfrac{2}{3}$.` },
  ],
};

export const thongKeQuestions: Question[] = [
  {
    id: "thong-ke-trung-binh",
    prompt: "Dãy 3, 7, 5, 9. Tính trung bình cộng.",
    promptEn: "List 3, 7, 5, 9. Calculate the arithmetic mean.",
    choices: [R`$\dfrac{24}{4}=6$`, R`$\dfrac{24}{3}=8$`, R`$\dfrac{24}{5}=4{,}8$`, R`$\dfrac{24}{2}=12$`],
    choicesEn: [R`$\dfrac{24}{4}=6$`, R`$\dfrac{24}{3}=8$`, R`$\dfrac{24}{5}=4{,}8$`, R`$\dfrac{24}{2}=12$`],
    answer: 0,
    hint: "Tổng 3+7+5+9=24, có 4 số, trung bình 6.",
    hintEn: "Sum 3+7+5+9=24, 4 numbers, mean 6.",
    steps: [
      R`Tính tổng: 3+7+5+9=24.`,
      R`Chia cho số phần tử: 24/4=6.`,
      R`Kiểm tra lại: 4 lần 6 bằng 24, nên đáp số đúng.`,
    ],
    stepsEn: [
      R`Calculate sum: 3+7+5+9=24.`,
      R`Divide by number of elements: 24/4=6.`,
      R`Check: 4 times 6 equals 24, so the result is correct.`,
    ],
  },
  {
    id: "thong-ke-phuong-sai",
    prompt: "Dãy 2, 4, 4, 6, 8. Tính phương sai quần thể.",
    promptEn: "List 2, 4, 4, 6, 8. Calculate population variance.",
    choices: [R`$8/3$`, R`$104/25$`, R`$8/5$`, R`$4$`],
    choicesEn: [R`$8/3$`, R`$104/25$`, R`$8/5$`, R`$4$`],
    answer: 1,
    hint: "Trung bình 4,8; bình phương độ lệch: 7,84; 0,64; 0,64; 1,44; 10,24; tổng 20,8 chia 5 được 4,16 = 104/25.",
    hintEn: "Mean 4.8; squared deviations: 7.84, 0.64, 0.64, 1.44, 10.24; sum 20.8 divided by 5 gives 4.16 = 104/25.",
    steps: [
      R`Trung bình $\bar x = (2+4+4+6+8)/5 = 24/5 = 4{,}8$.`,
      R`Bình phương độ lệch: $(2-4{,}8)^2=7{,}84$, $(4-4{,}8)^2=0{,}64$, $(4-4{,}8)^2=0{,}64$, $(6-4{,}8)^2=1{,}44$, $(8-4{,}8)^2=10{,}24$.`,
      R`Tổng bình phương $20{,}8$, chia cho $5$: phương sai $4{,}16 = 104/25$.`,
    ],
    stepsEn: [
      R`Arithmetic mean $\bar x = (2+4+4+6+8)/5 = 24/5 = 4.8$.`,
      R`Squared deviations: $(2-4.8)^2=7.84$, $(4-4.8)^2=0.64$, $(4-4.8)^2=0.64$, $(6-4.8)^2=1.44$, $(8-4.8)^2=10.24$.`,
      R`Sum of squared deviations is $20.8$. Variance: $20.8/5 = 4.16 = 104/25$.`,
    ],
  },
  {
    id: "thong-ke-tuong-quan",
    prompt: "Cho bảng dữ liệu: $x$ lần lượt là $1, 2, 3, 4, 5$ và $y$ lần lượt là $2, 3, 5, 6, 7$. Tính hệ số tương quan Pearson $r$.",
    promptEn: "Given the table: $x$ is $1, 2, 3, 4, 5$ and $y$ is $2, 3, 5, 6, 7$. Calculate Pearson correlation coefficient $r$.",
    choices: [R`$r \approx 0{,}99$`, R`$r \approx 0{,}85$`, R`$r \approx -0{,}99$`, R`$r \approx -0{,}85$`],
    choicesEn: [R`$r \approx 0{,}99$`, R`$r \approx 0{,}85$`, R`$r \approx -0{,}99$`, R`$r \approx -0{,}85$`],
    answer: 0,
    hint: R`Sử dụng công thức $r = \dfrac{\sum (x_i-\bar x)(y_i-\bar y)}{\sqrt{\sum (x_i-\bar x)^2 \sum (y_i-\bar y)^2}}$.`,
    hintEn: R`Use the formula $r = \dfrac{\sum (x_i-\bar x)(y_i-\bar y)}{\sqrt{\sum (x_i-\bar x)^2 \sum (y_i-\bar y)^2}}$.`,
    steps: [
      R`Trung bình $\bar x = 3$ và $\bar y = 4{,}6$.`,
      R`Tổng tích độ lệch: $13$; tổng bình phương: $\sum (x_i-\bar x)^2 = 10$ và $\sum (y_i-\bar y)^2 = 17{,}2$.`,
      R`Thay vào công thức: $r = \dfrac{13}{\sqrt{172}} \approx 0{,}99$, cho thấy quan hệ tuyến tính rất mạnh theo chiều dương.`,
    ],
    stepsEn: [
      R`Means $\bar x = 3$ and $\bar y = 4.6$.`,
      R`Sum of deviation products: $13$; sums of squares: $\sum (x_i-\bar x)^2 = 10$ and $\sum (y_i-\bar y)^2 = 17.2$.`,
      R`Substitute: $r = \dfrac{13}{\sqrt{172}} \approx 0.99$, indicating a very strong positive linear relationship.`,
    ],
  },
  {
    id: "thong-ke-co-truc",
    prompt: "Hệ trục tọa độ Oxy dùng để biểu diễn dữ liệu hai biến số $(x; y)$. Điểm $(3; 5)$ cách đường thẳng $y = 2x + 1$ đúng bao nhiêu?",
    promptEn: "The Oxy coordinate system is used to represent two-variable data $(x; y)$. How far is point $(3; 5)$ from the line $y = 2x + 1$?",
    choices: [R`$\dfrac{2\sqrt{5}}{5}$`, R`$\dfrac{4\sqrt{5}}{5}$`, R`$\dfrac{6\sqrt{5}}{5}$`, R`$\dfrac{8\sqrt{5}}{5}$`],
    choicesEn: [R`$\dfrac{2\sqrt{5}}{5}$`, R`$\dfrac{4\sqrt{5}}{5}$`, R`$\dfrac{6\sqrt{5}}{5}$`, R`$\dfrac{8\sqrt{5}}{5}$`],
    answer: 0,
    hint: R`Công thức khoảng cách từ điểm $(x_0; y_0)$ tới đường thẳng $Ax + By + C = 0$ là $\dfrac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}$.`,
    hintEn: R`The formula for distance from point $(x_0; y_0)$ to line $Ax + By + C = 0$ is $\dfrac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}$.`,
    steps: [
      R`Viết đường thẳng thành dạng chung: $2x - y + 1 = 0$, nên $A=2$, $B=-1$, $C=1$.`,
      R`Thay điểm $(3; 5)$ vào: $|2\cdot 3 + (-1)\cdot 5 + 1| = |6 - 5 + 1| = 2$.`,
      R`Khoảng cách $= \dfrac{2}{\sqrt{2^2 + (-1)^2}} = \dfrac{2}{\sqrt{5}} = \dfrac{2\sqrt{5}}{5}$.`,
    ],
    stepsEn: [
      R`Write the line in general form: $2x - y + 1 = 0$, so $A=2$, $B=-1$, $C=1$.`,
      R`Substitute point $(3; 5)$: $|2\cdot 3 + (-1)\cdot 5 + 1| = |6 - 5 + 1| = 2$.`,
      R`Distance $= \dfrac{2}{\sqrt{2^2 + (-1)^2}} = \dfrac{2}{\sqrt{5}} = \dfrac{2\sqrt{5}}{5}$.`,
    ],
  },
];