/** Vì sao đúng và lỗi hay gặp của các bài bổ sung lớp 4, 5, 6 (lopNew04.ts, lopNew05.ts, lopNew06.ts). */
import type { NoteBook } from "./types.ts";
import { note } from "./types.ts";

const R = String.raw;

export const newG46Notes: NoteBook = {
  "4/chia-het-2-5": note(
    R`Mọi số tròn chục đều chia hết cho $2$ và cho $5$, vì $10=2\times 5$. Mỗi số bằng một số tròn chục cộng với chữ số tận cùng, nên chia hết hay không chỉ phụ thuộc vào chữ số tận cùng.`,
    R`Cho rằng số chia hết cho $5$ thì phải tận cùng là $0$. Số tận cùng là $5$ cũng chia hết cho $5$, chẳng hạn $25$ và $145$.`,
  ),
  "4/chia-het-9-3": note(
    R`Các số $10$, $100$, $1\,000$ chia cho $9$ đều dư $1$. Vì vậy số $2\,358$ chia cho $9$ có cùng số dư với tổng $2+3+5+8$. Do $3$ là ước của $9$ nên cách làm này dùng được cho cả $3$.`,
    R`Nghĩ rằng số chia hết cho $3$ thì cũng chia hết cho $9$. Số $12$ chia hết cho $3$ nhưng không chia hết cho $9$. Ngược lại, số chia hết cho $9$ thì luôn chia hết cho $3$.`,
  ),
  "4/bieu-thuc-chu-4": note(
    R`Chữ trong biểu thức là chỗ trống để điền một số. Thay chữ bằng số rồi làm các phép tính đúng thứ tự thì ra giá trị của biểu thức, nên một biểu thức dùng được cho rất nhiều trường hợp.`,
    R`Ghép số với chữ thành một số, như viết $3$ và $4$ thành $34$. Biểu thức $3\times n$ khi $n=4$ bằng $3\times 4=12$ chứ không phải $34$.`,
  ),
  "4/cong-thuc-chu-4": note(
    R`Chu vi là tổng độ dài các cạnh. Hình chữ nhật có hai cạnh dài và hai cạnh rộng nên chu vi là $a+b+a+b=(a+b)\times 2$. Hình vuông có bốn cạnh bằng nhau nên chu vi là $a\times 4$.`,
    R`Quên dấu ngoặc nên chỉ nhân chiều rộng với $2$. Phải cộng chiều dài với chiều rộng trước, rồi mới nhân với $2$.`,
  ),
  "4/kiem-dem-4": note(
    R`Mỗi lần làm chỉ cho đúng một kết quả, nên mỗi lần ta gạch đúng một vạch. Vì thế tổng số vạch của mọi kết quả phải bằng số lần đã làm, và đó là cách để kiểm tra bảng kiểm đếm.`,
    R`Gạch sót hoặc gạch trùng một lần nên tổng các vạch khác số lần làm. Ngoài ra, kết quả đã xuất hiện nhiều lần chưa chắc sẽ xuất hiện ở lần tiếp theo.`,
  ),
  "5/khai-niem-thap-phan": note(
    R`Mẫu số $10$, $100$, $1\,000$ cho biết một đơn vị được chia thành $10$, $100$, $1\,000$ phần bằng nhau. Số chữ số $0$ của mẫu bằng số chữ số sau dấu phẩy, nên viết phân số thập phân thành số thập phân chỉ là đặt dấu phẩy đúng chỗ.`,
    R`Viết $\frac{7}{100}$ thành $0{,}7$ vì chỉ để ý đến chữ số $7$. Mẫu có hai chữ số $0$ thì phần thập phân có hai chữ số, nên $\frac{7}{100}=0{,}07$.`,
  ),
  "5/hang-thap-phan": note(
    R`Mỗi hàng của số thập phân gấp $10$ lần hàng ở bên phải nó. Vì thế chữ số $3$ ở hàng phần mười có giá trị $\frac{3}{10}$ chứ không phải $3$, và mỗi số thập phân là tổng giá trị các chữ số của nó.`,
    R`Cho rằng $4{,}5$ khác $4{,}50$ vì có thêm một chữ số. Thêm hay bớt chữ số $0$ ở tận cùng phần thập phân thì giá trị không đổi, còn chữ số $0$ ở giữa thì không được bỏ.`,
  ),
  "5/hinh-tru-5": note(
    R`Cuộn một tờ giấy hình chữ nhật lại thì được mặt xung quanh của hình trụ. Chiều dài tờ giấy là chu vi đáy, chiều rộng tờ giấy là chiều cao của hình trụ.`,
    R`Lẫn bán kính với đường kính khi tính chu vi đáy. Chu vi bằng đường kính nhân $3{,}14$, hay bằng bán kính nhân $2$ nhân $3{,}14$.`,
  ),
  "5/hinh-cau-5": note(
    R`Mọi điểm trên mặt cầu cách tâm một khoảng bằng nhau, đó là bán kính. Đường thẳng qua tâm cắt mặt cầu ở hai điểm hai phía của tâm, mỗi điểm cách tâm một bán kính, nên đường kính dài gấp đôi bán kính.`,
    R`Lẫn hình cầu với hình tròn. Hình tròn nằm phẳng trên giấy, còn hình cầu là một khối; cắt hình cầu bằng một mặt phẳng thì mặt cắt mới là hình tròn.`,
  ),
  "6/tap-hop-6": note(
    R`Một tập hợp được xác định khi ta biết rõ mỗi đối tượng có thuộc nó hay không. Vì vậy mỗi phần tử chỉ liệt kê một lần, và đổi thứ tự liệt kê không làm tập hợp thay đổi.`,
    R`Viết lặp một phần tử rồi đếm cả hai lần. Các phần tử của một tập hợp khác nhau từng đôi một, nên $\{1;2;2;3\}$ chỉ có ba phần tử là $1$, $2$ và $3$.`,
  ),
  "6/ghi-so-6": note(
    R`Trong hệ thập phân, chữ số ở hàng bên trái có giá trị gấp $10$ lần chữ số đó ở hàng bên phải. Số La Mã ghi bằng các kí hiệu có giá trị cố định, cộng khi kí hiệu nhỏ đứng sau và trừ khi đứng trước, nên không cần chữ số $0$.`,
    R`Đọc nhầm IV thành $6$ hoặc VI thành $4$. Kí hiệu nhỏ đứng trước kí hiệu lớn thì trừ, như IV bằng $5-1=4$. Đứng sau thì cộng, như VI bằng $5+1=6$.`,
  ),
  "6/hinh-deu-ba-6": note(
    R`Nối tâm của lục giác đều với sáu đỉnh thì được sáu tam giác bằng nhau. Mỗi tam giác có hai cạnh là khoảng cách từ tâm đến đỉnh và một cạnh của lục giác, mà khoảng cách này bằng cạnh lục giác nên các tam giác đó là tam giác đều.`,
    R`Cho rằng đường chéo chính của lục giác đều bằng cạnh hoặc bằng ba lần cạnh. Đường chéo chính đi qua tâm nên bằng hai khoảng cách từ tâm tới đỉnh, tức hai lần cạnh.`,
  ),
  "6/hinh-thang-can-6": note(
    R`Hình thang cân có một trục đối xứng đi qua trung điểm hai đáy. Gấp theo trục đó thì hai cạnh bên trùng nhau và hai đường chéo trùng nhau, nên hai cạnh bên bằng nhau và hai đường chéo bằng nhau.`,
    R`Lấy cạnh bên làm chiều cao khi tính diện tích. Chiều cao là đoạn vuông góc với hai đáy và ngắn hơn cạnh bên, như cạnh bên $5$ cm nhưng chiều cao chỉ $4$ cm.`,
  ),
  "6/binh-hanh-thoi-6": note(
    R`Một đường chéo chia hình bình hành thành hai tam giác bằng nhau, nên các cạnh đối và các góc đối bằng nhau. Hình thoi có bốn cạnh bằng nhau nên mỗi đường chéo là trục đối xứng, và hai đường chéo vuông góc với nhau.`,
    R`Cho rằng đường chéo của hình bình hành nào cũng vuông góc. Chỉ hình thoi mới có hai đường chéo vuông góc; hình bình hành nói chung chỉ có hai đường chéo cắt nhau tại trung điểm.`,
  ),
  "6/doi-xung-tam-6": note(
    R`Đối xứng qua tâm $O$ đưa mỗi đỉnh sang một đỉnh đối diện, cách $O$ một khoảng như nhau. Các đỉnh phải ghép thành từng cặp nên số đỉnh là số chẵn, còn tam giác có $3$ đỉnh nên không thể có tâm đối xứng.`,
    R`Nhầm tâm đối xứng với trục đối xứng. Trục đối xứng là một đường thẳng để gấp, còn tâm đối xứng là một điểm để quay nửa vòng; hình thang cân có trục nhưng không có tâm đối xứng.`,
  ),
};
