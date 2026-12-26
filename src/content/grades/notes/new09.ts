import type { NoteBook } from "./types.ts";
import { note } from "./types.ts";

const R = String.raw;

/** Lời giải thích cho các bài bổ sung lớp 9 (lopNew09.ts). */
export const new09Notes: NoteBook = {
  "9/truc-can-mau": note(
    R`Nhân cả tử và mẫu với cùng một số khác $0$ thì giá trị phân thức không đổi. Chọn số đó là biểu thức liên hợp của mẫu thì mẫu trở thành hiệu hai bình phương $a-b$, không còn căn.`,
    R`Chỉ nhân mẫu mà quên nhân tử, hoặc nhân với $\sqrt{a}+\sqrt{b}$ khi mẫu cũng là $\sqrt{a}+\sqrt{b}$. Phải nhân với biểu thức có dấu ngược lại.`,
  ),
  "9/vi-tri-dt-dtron": note(
    R`Mọi điểm của đường tròn cách tâm đúng $R$. Điểm gần tâm nhất trên đường thẳng cách tâm $d$, nên đường thẳng có điểm chung với đường tròn khi $d\le R$, và chạm đúng một điểm khi $d=R$.`,
    R`Lấy khoảng cách từ tâm đến một điểm bất kì trên đường thẳng làm $d$. Khoảng cách $d$ phải là độ dài đường vuông góc kẻ từ tâm đến đường thẳng.`,
  ),
  "9/vi-tri-hai-dtron": note(
    R`Một điểm chung của hai đường tròn cách $O$ là $R$ và cách $O'$ là $r$, nên ba điểm $O$, $O'$ và điểm đó lập thành tam giác hoặc thẳng hàng. Bất đẳng thức tam giác cho $R-r\le d\le R+r$, và dấu bằng xảy ra khi tiếp xúc.`,
    R`Xếp lẫn tiếp xúc trong với tiếp xúc ngoài. Tiếp xúc ngoài dùng tổng hai bán kính, tiếp xúc trong dùng hiệu hai bán kính.`,
  ),
  "9/ngoai-noi-tiep-tg": note(
    R`Điểm cách đều hai đầu một đoạn thẳng nằm trên trung trực của đoạn đó, nên tâm ngoại tiếp cách đều ba đỉnh là giao ba trung trực. Điểm cách đều hai cạnh của một góc nằm trên phân giác, nên tâm nội tiếp là giao ba phân giác.`,
    R`Lẫn hai đường tròn: tâm ngoại tiếp ứng với đường trung trực, còn tâm nội tiếp ứng với đường phân giác. Cũng đừng lẫn $R$ và $r$ của tam giác đều.`,
  ),
  "9/da-giac-deu": note(
    R`Đa giác đều có mọi cạnh bằng nhau nên các đỉnh chia đường tròn ngoại tiếp thành các cung bằng nhau, mỗi cung ứng với $\frac{360^\circ}{n}$. Tổng các góc của đa giác $n$ cạnh là $(n-2)\cdot 180^\circ$, chia đều cho $n$ góc.`,
    R`Cho rằng cạnh bằng nhau là đủ để đa giác đều. Hình thoi có bốn cạnh bằng nhau nhưng các góc không bằng nhau, nên không phải hình đều.`,
  ),
  "9/phep-quay": note(
    R`Phép quay chỉ xoay mặt phẳng quanh tâm mà không kéo giãn, nên khoảng cách giữa hai điểm bất kì không đổi. Vì thế hình ảnh luôn bằng hình gốc và đa giác đều trùng với chính nó khi quay đúng một góc ở tâm.`,
    R`Nhầm chiều quay hoặc đếm sai số đỉnh đi qua. Phải chia góc quay cho góc ở tâm của một cạnh để biết đỉnh đi qua mấy vị trí.`,
  ),
};
