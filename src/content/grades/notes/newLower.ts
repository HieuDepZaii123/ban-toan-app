import type { NoteBook } from "./types.ts";
import { note } from "./types.ts";

const R = String.raw;

/** Lời giải thích cho các bài mới lớp 1–3 (lopNew01.ts, lopNew02.ts, lopNew03.ts). */
export const newLowerNotes: NoteBook = {
  "1/so-11-20": note(
    R`Mười đơn vị bó lại thành một chục, nên các số từ $11$ đến $19$ gồm $1$ chục và vài đơn vị lẻ. Khi đủ $10$ đơn vị lẻ thì bó thêm một chục nữa, nên sau $19$ là $20$ với $2$ chục.`,
    R`Đọc ngược hai chữ số, như nhầm $14$ thành $41$. Chữ số bên trái chỉ số chục, chữ số bên phải chỉ số đơn vị.`,
  ),
  "1/cong-tru-20": note(
    R`Tách một số thành hai phần để ghép tròn $10$ thì nhẩm dễ hơn, và kết quả không đổi vì ta chỉ chia số đó ra rồi gộp lại. Phép trừ cũng vậy: bớt về $10$ trước rồi bớt phần còn lại.`,
    R`Tách xong quên phần còn lại, như trừ $4$ rồi lại trừ $4$ nữa. Sau khi tách $6=4+2$, mỗi phần chỉ được dùng đúng một lần.`,
  ),
  "1/khoi-hop-lap-phuong": note(
    R`Khối hộp chữ nhật và khối lập phương đều có mặt trên, mặt dưới và bốn mặt xung quanh, nên có $6$ mặt. Khối lập phương đặc biệt hơn vì cả sáu mặt đều là hình vuông bằng nhau.`,
    R`Nhầm hình phẳng với khối. Hình vuông chỉ vẽ được trên giấy, còn khối lập phương cầm được trên tay và có $6$ mặt.`,
  ),
  "1/dai-ngan": note(
    R`Đặt hai vật sát nhau với một đầu bằng nhau thì phần thừa ra chính là chỗ vật này dài hơn vật kia. Cùng đo bằng xentimét thì so sánh hai số cũng cho cùng kết quả.`,
    R`Chọn nhầm phép tính. Vật cần tìm ngắn hơn vật đã biết thì trừ, dài hơn thì cộng; làm ngược lại sẽ ra kết quả vô lý.`,
  ),
  "1/vi-tri": note(
    R`Bên trái và bên phải phụ thuộc vào hướng người nhìn, còn trên và dưới thì theo chiều cao. Đếm thứ tự từ một đầu hàng rồi bớt đi thì biết có bao nhiêu vật ở phía bên kia.`,
    R`Đếm nhầm cả vật đang xét. Vật đứng thứ $4$ tính từ bên trái thì bên trái nó chỉ có $3$ vật, không phải $4$ vật.`,
  ),
  "2/duong-thang-cong": note(
    R`Đường thẳng không đổi hướng, còn đường cong là đường không thẳng, có thể uốn ở nhiều chỗ, nên mỗi đường chỉ thuộc một trong hai loại. Vì thế số đường cong bằng tổng số đường trừ đi số đường thẳng.`,
    R`Thấy đường nằm nghiêng là cho rằng nó cong. Đường nghiêng nhưng không bị uốn vẫn là đường thẳng.`,
  ),
  "2/ba-diem-thang-hang": note(
    R`Ba điểm thẳng hàng cùng nằm trên một đường thẳng, nên khi điểm giữa nằm giữa hai điểm kia thì hai đoạn nhỏ nối liền thành đoạn lớn. Vì vậy độ dài đoạn lớn bằng tổng độ dài hai đoạn nhỏ.`,
    R`Trừ thay vì cộng khi tìm cả đoạn. Muốn tìm đoạn nối hai điểm ngoài cùng thì cộng; chỉ trừ khi đã biết cả đoạn và tìm một phần của nó.`,
  ),
  "2/ngay-thang": note(
    R`Ngày cuối tháng có số bằng số ngày của tháng, nên số ngày còn lại kể từ hôm nay là hiệu của hai số đó. Một tuần có $7$ ngày, nên sau mỗi $7$ ngày thì thứ trong tuần lại lặp lại.`,
    R`Cho rằng tháng nào cũng có $30$ ngày. Hãy nhớ các tháng $4$, $6$, $9$, $11$ có $30$ ngày, tháng $2$ ít hơn, các tháng còn lại có $31$ ngày.`,
  ),
  "3/goc-vuong": note(
    R`Ê ke có một góc vuông chuẩn, nên đặt góc cần thử lên đó là so sánh trực tiếp hai góc. Khít là bằng nhau, còn hở hay chờm ra nghĩa là góc không vuông.`,
    R`Đoán bằng mắt rồi kết luận. Góc hơi nhọn hay hơi tù vẫn trông gần giống góc vuông, nên phải dùng ê ke để kiểm tra.`,
  ),
  "3/hinh-chu-nhat-vuong": note(
    R`Hình chữ nhật có bốn góc vuông nên hai cạnh đối đứng song song và dài bằng nhau. Khi cả bốn cạnh bằng nhau thì hình chữ nhật đó chính là hình vuông.`,
    R`Cho rằng hình chữ nhật nào cũng có bốn cạnh bằng nhau. Chỉ các cạnh đối bằng nhau; bốn cạnh đều bằng nhau mới là hình vuông.`,
  ),
  "3/gap-giam": note(
    R`Gấp lên một số lần là cộng lặp lại số đó nhiều lần, nên là phép nhân. Giảm đi một số lần là chia số đó thành các phần bằng nhau, nên là phép chia.`,
    R`Nhầm giảm đi một số lần với bớt đi một số đơn vị. Giảm đi $4$ lần là chia cho $4$, còn bớt đi $4$ mới là trừ $4$.`,
  ),
  "3/bieu-thuc": note(
    R`Quy ước nhân, chia làm trước cộng, trừ vì nhân là cộng lặp lại, nên cả nhóm nhân đi liền với nhau. Dấu ngoặc cho biết phần nào phải gộp lại làm đầu tiên.`,
    R`Lúc nào cũng làm từ trái sang phải. Có nhân hoặc chia thì làm trước, dù chúng đứng sau phép cộng hay phép trừ.`,
  ),
  "3/nhiet-do": note(
    R`Nhiệt kế đo mức nóng lạnh bằng số, số càng lớn thì vật càng nóng. Nóng lên thì số đo tăng nên cộng, lạnh đi thì số đo giảm nên trừ.`,
    R`Chọn nhầm phép tính khi nhiệt độ thay đổi. Trời nóng thêm thì cộng, trời lạnh đi thì trừ; kết quả phải nóng hơn hoặc lạnh hơn lúc đầu cho đúng.`,
  ),
};
