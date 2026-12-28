/** Bản tiếng Anh của các bài mới lớp 8 (lopNew08.ts). */
import type { LessonEn } from "./types.ts";

const R = String.raw;

export const g8NewEn: Record<string, LessonEn> = {
  "thu-thap-phan-loai": {
    s: R`Data are pieces of collected information. Qualitative data are not numbers, such as colours or favourite subjects; quantitative data are numbers, such as heights or test scores. To draw a conclusion about a whole large group from a small sample, the sample must be large enough and represent the whole group.`,
    w: R`A conclusion about a large group is reliable only when the sample is large enough and every part of the group has a chance to be chosen. Classifying data helps us choose the right calculation and the right way to display it.`,
    p: R`Surveying only a group of friends or people with the same interest and then concluding for everyone. People also mistake labels such as shirt numbers or exam numbers for real numerical data: adding them together means nothing.`,
    ex: [
      [R`Lan records four kinds of data: (1) shirt colour; (2) height; (3) test score; (4) favourite subject. How many kinds are quantitative data?`, [
        [R`Shirt colour and favourite subject are names, not numbers to compute with, so they are qualitative data.`, R`Qualitative data describe a feature or a type and are not measured by numbers.`],
        [R`Height and test score are measurements or scores that can be compared and averaged, so they are quantitative data. There are $2$ kinds.`, R`Quantitative data are numbers, so calculations can be done with them.`],
      ], R`There are $2$ kinds of quantitative data.`],
      [R`A survey of $40$ students about how they get to school found: $8$ walk, $14$ cycle, $12$ take the bus, and the rest are driven by parents. Find the number driven by parents and the percentage who cycle.`, [
        [R`The number driven by parents is $40-(8+14+12)=6$.`, R`Subtract the three known groups from the total number of students.`],
        [R`The percentage who cycle is $\frac{14}{40}=0.35$, that is, $35\%$.`, R`The percentage is the size of the group divided by the total, times $100\%$.`],
      ], R`There are $6$ students driven by parents, and $35\%$ of the students cycle.`],
    ],
    dr: [
      [R`A survey of $30$ students about pets found $12$ have a dog, $10$ have a cat, and the rest have another kind of pet. How many students have another kind of pet?`, R`There are $8$ students with another kind of pet.`, R`The number is the total minus the two known groups: $30-12-10=8$.`],
      [R`The numbers of books borrowed from Monday to Friday are $12,\ 9,\ 15,\ 8,\ 16$. Find the total number borrowed in the week.`, R`The total number borrowed is $60$.`, R`Add the five values: $12+9+15+8+16=60$.`],
      [R`Grade $8$ has $250$ students. In a random sample of $50$ students, $18$ like football. Estimate how many students in the whole grade like football.`, R`About $90$ students like football.`, R`The proportion in the sample is $\frac{18}{50}$, so we estimate $250\cdot\frac{18}{50}=90$ students in the whole grade.`],
      [R`A school has $500$ students. To find the most popular dish in the canteen, Hoa asks only $10$ students in the cooking club. What is wrong with this method?`, R`The sample is not representative, because it is a group with the same interest and is too small.`, R`The sample of $10$ students is only $2\%$ of the school and all of them like cooking, so the result may differ from the whole school.`, [], [R`The sample is not representative, because it is a group with the same interest and is too small.`, R`The sample is too large to compute.`, R`There is nothing wrong, because any number of students is enough.`]],
    ],
  },
};
