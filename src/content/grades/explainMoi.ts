/** Giải thích viết riêng cho các bài bổ sung đợt tháng 12/2026 (lopMoi*.ts): vì sao quy tắc đúng và một lỗi hay gặp. */
import type { Explain } from "./explain.ts";

const R = String.raw;

export const EXPLAIN_MOI: Record<string, Explain> = {
  "thu-tu-10": {
    why: R`Khi đếm, mỗi lần ta chỉ thêm đúng một vật, nên số đếm tiếp theo luôn lớn hơn số trước một đơn vị. Vì thế muốn biết số liền sau thì thêm $1$, muốn biết số liền trước thì bớt $1$.`,
    pit: R`Nhầm chiều, lấy số liền trước của $5$ thành $6$. Liền trước là số đếm trước nên nhỏ hơn, liền sau là số đếm sau nên lớn hơn.`,
  },
  "o-trong-10": {
    why: R`Một tổng gồm hai phần ghép lại. Bỏ một phần ra khỏi tổng thì còn đúng phần kia, nên phần chưa biết bằng tổng trừ phần đã biết. Phép trừ cũng vậy: số đã bớt cộng số còn lại phải bằng số ban đầu.`,
    pit: R`Thấy dấu cộng liền cộng hai số có sẵn, như $3+\square=8$ lại điền $11$. Hãy thử lại: điền xong phải đọc lại phép tính xem có đúng không.`,
  },
  "sap-xep-20": {
    why: R`Một chục là mười đơn vị, nhiều hơn mọi số đơn vị lẻ từ $0$ đến $9$. Vì thế số nào nhiều chục hơn thì lớn hơn, và chỉ khi số chục bằng nhau mới cần so số đơn vị.`,
    pit: R`So chữ số hàng đơn vị trước, cho rằng $19>20$ vì $9>0$. Phải so hàng chục trước, $20$ có hai chục nên lớn hơn.`,
  },
  "thanh-phan-nhan-chia": {
    why: R`Phép nhân gộp các nhóm bằng nhau, phép chia tách một số thành các nhóm bằng nhau, nên hai phép này làm ngược việc của nhau. Lấy tích chia cho một thừa số là tách lại các nhóm, được thừa số kia.`,
    pit: R`Gọi nhầm số chia là số bị chia. Số bị chia là số lớn được đem đi chia, đứng trước dấu chia; số chia đứng sau dấu chia.`,
  },
  "tu-giac-2": {
    why: R`Bốn đoạn thẳng nối đầu nhau thành một vòng kín thì có bốn chỗ gặp nhau, đó là bốn đỉnh. Đi một vòng quanh hình là đi qua mỗi cạnh đúng một lần, nên tổng độ dài các cạnh bằng tổng bốn số đo.`,
    pit: R`Nghĩ rằng chỉ hình vuông, hình chữ nhật mới là tứ giác. Mọi hình có bốn cạnh khép kín đều là tứ giác, kể cả hình méo.`,
  },
  "tia-so-2": {
    why: R`Các vạch trên tia số cách đều nhau, nên mỗi bước sang phải đều thêm cùng một lượng. Bước một chục thì đi qua các số tròn chục, bước một trăm thì đi qua các số tròn trăm.`,
    pit: R`Nghĩ rằng $310$ là số tròn trăm vì có chữ số $0$. Số tròn trăm phải có cả hàng chục và hàng đơn vị đều là $0$.`,
  },
  "kha-nang-2": {
    why: R`Kết quả lấy ra chỉ có thể là những thứ đang có trong hộp. Nếu mọi thứ trong hộp đều thỏa điều cần có thì chắc chắn, nếu không thứ nào thỏa thì không thể, còn có cả hai loại thì chỉ là có thể.`,
    pit: R`Thấy hộp có nhiều bi đỏ liền nói chắc chắn lấy được bi đỏ. Chỉ cần còn một viên khác màu thì việc đó chỉ là có thể.`,
  },
  "lam-tron-4": {
    why: R`Số $38\,725$ nằm giữa $38\,000$ và $39\,000$, và gần $39\,000$ hơn vì đã vượt quá điểm giữa $38\,500$. Chữ số ngay sau hàng làm tròn cho biết số đó đã vượt nửa đường hay chưa.`,
    pit: R`Nhìn chữ số cuối cùng thay vì chữ số ngay sau hàng làm tròn. Làm tròn đến hàng nghìn thì chỉ xét chữ số hàng trăm.`,
  },
  "binh-hanh-thoi-4": {
    why: R`Đẩy nghiêng một hình chữ nhật thì các cạnh không đổi độ dài và vẫn song song từng cặp, nên được hình bình hành có cạnh đối bằng nhau. Nếu cả bốn cạnh vốn bằng nhau thì sau khi đẩy nghiêng ta được hình thoi.`,
    pit: R`Tính chu vi hình bình hành bằng cách cộng hai cạnh liền nhau rồi dừng lại. Phải nhân đôi, vì mỗi cạnh có một cạnh đối dài bằng nó.`,
  },
  "phan-so-cua-so-4": {
    why: R`Mẫu số cho biết chia cả lượng thành mấy phần bằng nhau, tử số cho biết lấy mấy phần. Chia trước để được một phần, nhân sau để được số phần cần lấy, nên kết quả bằng số đó nhân với phân số.`,
    pit: R`Lấy số đó nhân với mẫu số hoặc chia cho tử số. Phải chia cho mẫu số rồi nhân với tử số.`,
  },
  "hinh-ghep-5": {
    why: R`Diện tích là số ô vuông đơn vị phủ kín hình. Cắt hình ra nhiều mảnh không chồng lên nhau thì số ô vuông của cả hình bằng tổng số ô vuông các mảnh.`,
    pit: R`Cắt hình thành hai mảnh chồng lên nhau một phần rồi cộng, khiến phần chồng bị tính hai lần. Các mảnh phải ghép vừa khít, không chồng lên nhau.`,
  },
  "don-vi-the-tich-5": {
    why: R`Khối lập phương cạnh $1$ dm có mỗi cạnh dài $10$ cm, nên xếp được $10$ hàng, $10$ cột và $10$ tầng khối nhỏ cạnh $1$ cm. Vì thế $1$ dm³ gồm $10\times 10\times 10=1000$ cm³.`,
    pit: R`Đổi thể tích như đổi độ dài, nhân với $10$. Đơn vị thể tích liền nhau gấp nhau $1000$ lần vì có ba chiều.`,
  },
  "nhan-chia-thoi-gian-5": {
    why: R`Một giờ bằng sáu mươi phút chứ không phải một trăm phút, nên không thể viết số đo thời gian như số thập phân. Tính riêng từng đơn vị rồi đổi phút dư ra giờ thì kết quả không đổi.`,
    pit: R`Viết kết quả $6$ giờ $75$ phút mà không đổi. Số phút từ $60$ trở lên phải đổi ra giờ, như $75$ phút là $1$ giờ $15$ phút.`,
  },
};
