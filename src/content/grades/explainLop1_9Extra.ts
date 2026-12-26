/** Giải thích viết riêng cho các bài lớp 1–9 bổ sung (chuyển từ PR #29). */
import type { Explain } from "./explain.ts";

const R = String.raw;

export const EXPLAIN_LOP1_9_EXTRA: Record<string, Explain> = {
  "so-11-20": {
    why: R`Mười đơn vị bó lại thành một chục, nên các số từ $11$ đến $19$ gồm $1$ chục và vài đơn vị lẻ. Khi đủ $10$ đơn vị lẻ thì bó thêm một chục nữa, nên sau $19$ là $20$ với $2$ chục.`,
    pit: R`Đọc ngược hai chữ số, như nhầm $14$ thành $41$. Chữ số bên trái chỉ số chục, chữ số bên phải chỉ số đơn vị.`,
  },
  "cong-tru-20": {
    why: R`Tách một số thành hai phần để ghép tròn $10$ thì nhẩm dễ hơn, và kết quả không đổi vì ta chỉ chia số đó ra rồi gộp lại. Phép trừ cũng vậy: bớt về $10$ trước rồi bớt phần còn lại.`,
    pit: R`Tách xong quên phần còn lại, như trừ $4$ rồi lại trừ $4$ nữa. Sau khi tách $6=4+2$, mỗi phần chỉ được dùng đúng một lần.`,
  },
  "khoi-hop-lap-phuong": {
    why: R`Khối hộp chữ nhật và khối lập phương đều có mặt trên, mặt dưới và bốn mặt xung quanh, nên có $6$ mặt. Khối lập phương đặc biệt hơn vì cả sáu mặt đều là hình vuông bằng nhau.`,
    pit: R`Nhầm hình phẳng với khối. Hình vuông chỉ vẽ được trên giấy, còn khối lập phương cầm được trên tay và có $6$ mặt.`,
  },
  "dai-ngan": {
    why: R`Đặt hai vật sát nhau với một đầu bằng nhau thì phần thừa ra chính là chỗ vật này dài hơn vật kia. Cùng đo bằng xentimét thì so sánh hai số cũng cho cùng kết quả.`,
    pit: R`Chọn nhầm phép tính. Vật cần tìm ngắn hơn vật đã biết thì trừ, dài hơn thì cộng; làm ngược lại sẽ ra kết quả vô lý.`,
  },
  "vi-tri": {
    why: R`Bên trái và bên phải phụ thuộc vào hướng người nhìn, còn trên và dưới thì theo chiều cao. Đếm thứ tự từ một đầu hàng rồi bớt đi thì biết có bao nhiêu vật ở phía bên kia.`,
    pit: R`Đếm nhầm cả vật đang xét. Vật đứng thứ $4$ tính từ bên trái thì bên trái nó chỉ có $3$ vật, không phải $4$ vật.`,
  },
  "duong-thang-cong": {
    why: R`Đường thẳng không đổi hướng, còn đường cong là đường không thẳng, có thể uốn ở nhiều chỗ, nên mỗi đường chỉ thuộc một trong hai loại. Vì thế số đường cong bằng tổng số đường trừ đi số đường thẳng.`,
    pit: R`Thấy đường nằm nghiêng là cho rằng nó cong. Đường nghiêng nhưng không bị uốn vẫn là đường thẳng.`,
  },
  "ba-diem-thang-hang": {
    why: R`Ba điểm thẳng hàng cùng nằm trên một đường thẳng, nên khi điểm giữa nằm giữa hai điểm kia thì hai đoạn nhỏ nối liền thành đoạn lớn. Vì vậy độ dài đoạn lớn bằng tổng độ dài hai đoạn nhỏ.`,
    pit: R`Trừ thay vì cộng khi tìm cả đoạn. Muốn tìm đoạn nối hai điểm ngoài cùng thì cộng; chỉ trừ khi đã biết cả đoạn và tìm một phần của nó.`,
  },
  "ngay-thang": {
    why: R`Ngày cuối tháng có số bằng số ngày của tháng, nên số ngày còn lại kể từ hôm nay là hiệu của hai số đó. Một tuần có $7$ ngày, nên sau mỗi $7$ ngày thì thứ trong tuần lại lặp lại.`,
    pit: R`Cho rằng tháng nào cũng có $30$ ngày. Hãy nhớ các tháng $4$, $6$, $9$, $11$ có $30$ ngày, tháng $2$ ít hơn, các tháng còn lại có $31$ ngày.`,
  },
  "hinh-chu-nhat-vuong": {
    why: R`Hình chữ nhật có bốn góc vuông nên hai cạnh đối đứng song song và dài bằng nhau. Khi cả bốn cạnh bằng nhau thì hình chữ nhật đó chính là hình vuông.`,
    pit: R`Cho rằng hình chữ nhật nào cũng có bốn cạnh bằng nhau. Chỉ các cạnh đối bằng nhau; bốn cạnh đều bằng nhau mới là hình vuông.`,
  },
  "gap-giam": {
    why: R`Gấp lên một số lần là cộng lặp lại số đó nhiều lần, nên là phép nhân. Giảm đi một số lần là chia số đó thành các phần bằng nhau, nên là phép chia.`,
    pit: R`Nhầm giảm đi một số lần với bớt đi một số đơn vị. Giảm đi $4$ lần là chia cho $4$, còn bớt đi $4$ mới là trừ $4$.`,
  },
  "nhiet-do": {
    why: R`Nhiệt kế đo mức nóng lạnh bằng số, số càng lớn thì vật càng nóng. Nóng lên thì số đo tăng nên cộng, lạnh đi thì số đo giảm nên trừ.`,
    pit: R`Chọn nhầm phép tính khi nhiệt độ thay đổi. Trời nóng thêm thì cộng, trời lạnh đi thì trừ; kết quả phải nóng hơn hoặc lạnh hơn lúc đầu cho đúng.`,
  },
};
