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
  "ucln-bcnn-thuc-te-6": {
    why: R`Chia đều mỗi loại đồ vào một số phần thì số phần phải là ước của số đồ mỗi loại, tức là ước chung. Hai việc lặp lại cùng diễn ra ở những thời điểm là bội của cả hai chu kì, tức là bội chung, và lần gần nhất là bội chung nhỏ nhất.`,
    pit: R`Dùng nhầm khái niệm: hỏi "sau bao lâu lại cùng" mà đi tìm ước chung lớn nhất. Câu hỏi chia thành nhiều phần nhất dùng ước chung lớn nhất, câu hỏi lặp lại cùng lúc dùng bội chung nhỏ nhất.`,
  },
  "tim-so-biet-phan-6": {
    why: R`Gọi số cần tìm là $x$ thì $x\cdot\frac{m}{n}=a$. Muốn tìm thừa số chưa biết, ta lấy tích chia cho thừa số kia, nên $x=a:\frac{m}{n}$.`,
    pit: R`Lấy $a$ nhân với phân số như bài tìm phân số của một số. Biết phần, tìm cả thì phải chia; kết quả phải lớn hơn $a$ khi phân số nhỏ hơn $1$.`,
  },
  "lam-tron-so-thuc-7": {
    why: R`Số cần làm tròn nằm giữa hai mốc liền nhau của hàng làm tròn, và ta chọn mốc gần hơn. Chữ số ngay sau hàng đó cho biết số đã vượt quá điểm giữa hai mốc hay chưa, nên sai số không quá nửa đơn vị của hàng.`,
    pit: R`Làm tròn dần từng chữ số từ phải sang trái, như $2{,}2449$ làm tròn thành $2{,}245$ rồi $2{,}25$. Phải làm tròn một lần, xét đúng chữ số ngay sau hàng cần làm tròn, được $2{,}24$.`,
  },
  "tam-giac-vuong-bang-nhau-7": {
    why: R`Hai tam giác vuông đã có góc vuông bằng nhau. Biết thêm hai cạnh góc vuông là trường hợp cạnh góc cạnh, biết một cạnh và góc nhọn kề là trường hợp góc cạnh góc, còn biết cạnh huyền và một góc nhọn thì góc nhọn còn lại cũng bằng nhau nên lại là góc cạnh góc.`,
    pit: R`Cho rằng hai tam giác vuông có hai góc nhọn bằng nhau là bằng nhau. Cần ít nhất một cặp cạnh bằng nhau, vì tam giác lớn và tam giác nhỏ có thể cùng các góc.`,
  },
  "mat-phang-toa-do-8": {
    why: R`Hai trục vuông góc chia mặt phẳng thành lưới ô vuông, nên mỗi điểm được xác định đúng bằng một cặp số: đi ngang bao nhiêu và đi dọc bao nhiêu từ gốc. Đồ thị hàm số là tập hợp các điểm có tung độ bằng giá trị của hàm số tại hoành độ, nên thay số vào là kiểm tra được.`,
    pit: R`Đổi chỗ hoành độ và tung độ, như đọc $M(-3;4)$ thành điểm có hoành độ $4$. Số đứng trước luôn là hoành độ, đọc trên trục nằm ngang.`,
  },
  "phan-tram-mua-ban-8": {
    why: R`Mỗi lần giảm giá nhân giá hiện tại với một số nhỏ hơn $1$, như $0{,}8$ rồi $0{,}9$. Giảm hai lần là nhân với $0{,}8\cdot 0{,}9=0{,}72$, tức là giảm $28\%$, ít hơn $30\%$ vì lần thứ hai tính trên giá đã nhỏ hơn.`,
    pit: R`Cộng hai mức giảm, cho rằng giảm $20\%$ rồi $10\%$ là giảm $30\%$. Mỗi lần phải tính trên giá mới.`,
  },
  "lap-pt-bac-hai-9": {
    why: R`Khi các đại lượng trong bài được biểu diễn đúng theo ẩn, phương trình lập được là một cách viết khác của điều kiện đề bài. Vì vậy nghiệm của phương trình chứa mọi giá trị có thể, nhưng còn phải kiểm tra điều kiện thực tế của ẩn.`,
    pit: R`Giữ cả hai nghiệm của phương trình bậc hai làm đáp số, kể cả nghiệm âm hay nghiệm làm độ dài, vận tốc vô nghĩa. Luôn đối chiếu với điều kiện đặt ra ở bước chọn ẩn.`,
  },
  "ung-dung-lg-9": {
    why: R`Mắt người đo, chân vật và đỉnh vật tạo thành tam giác vuông khi vật đứng thẳng trên mặt đất phẳng. Tỉ số lượng giác của một góc nhọn chỉ phụ thuộc vào góc, nên biết một cạnh và góc nâng là tính được các cạnh còn lại.`,
    pit: R`Dùng sin thay cho tang khi biết khoảng cách trên mặt đất. Khoảng cách trên mặt đất là cạnh kề, chiều cao là cạnh đối, nên dùng tang; quên cộng chiều cao tầm mắt cũng là lỗi hay gặp.`,
  },
  "do-dac-thuc-te-10": {
    why: R`Một tam giác được xác định khi biết một cạnh và hai góc, hoặc hai cạnh và góc xen giữa. Định lí sin và định lí côsin chính là các công thức tính phần còn lại từ những dữ kiện ấy, nên chỉ cần đo ở những chỗ đi tới được.`,
    pit: R`Dùng góc đo được ở $A$ làm góc đối diện cạnh $AC$. Cạnh $AC$ đối diện góc ở $B$, nên phải ghép đúng cạnh với sin của góc đối diện nó.`,
  },
  "duong-di-ngan-nhat-10": {
    why: R`Phép đối xứng qua đường thẳng $d$ giữ nguyên khoảng cách, nên mọi điểm $M$ trên $d$ có $MA=MA'$. Tổng $MA'+MB$ là độ dài một đường gấp khúc nối $A'$ với $B$, luôn không nhỏ hơn đoạn thẳng $A'B$.`,
    pit: R`Lấy đối xứng cả khi hai điểm đã ở khác phía của $d$. Khi đó đoạn $AB$ đã cắt $d$, nên giá trị nhỏ nhất là $AB$ luôn.`,
  },
  "day-so-thuc-te-11": {
    why: R`Cộng thêm cùng một lượng mỗi kì thì hiệu hai số hạng liên tiếp không đổi, đó là cấp số cộng. Nhân với cùng một số mỗi kì thì thương hai số hạng liên tiếp không đổi, đó là cấp số nhân, và tăng hay giảm theo phần trăm thuộc loại này.`,
    pit: R`Coi giảm $10\%$ mỗi năm là mỗi năm trừ đi cùng một số tiền. Mỗi năm giảm $10\%$ của giá trị năm trước nên số tiền giảm nhỏ dần, phải nhân với $0{,}9$ chứ không trừ.`,
  },
  "goc-nghieng-thuc-te-11": {
    why: R`Góc giữa đường thẳng và mặt phẳng là góc nhỏ nhất mà đường đó tạo với các đường trong mặt phẳng, và đạt được với hình chiếu của nó. Hạ đường vuông góc từ một điểm của vật xuống mặt đất thì được tam giác vuông chứa đúng góc đó.`,
    pit: R`Lấy góc giữa dây cáp với cột thay cho góc với mặt đất. Hai góc này phụ nhau, nên phải xác định đúng cạnh nằm trên mặt đất trước khi tính.`,
  },
  "nguyen-ham-thuc-te-12": {
    why: R`Nếu $Q'=r$ thì $Q$ là một nguyên hàm của $r$, và theo công thức Newton–Leibniz $\int_a^b r(t)\,dt=Q(b)-Q(a)$. Tích phân của tốc độ vì thế cho đúng lượng đã thay đổi, còn giá trị ban đầu cho biết hằng số cộng.`,
    pit: R`Quên cộng giá trị ban đầu, như chi phí cố định, khi được hỏi giá trị của đại lượng chứ không phải lượng thay đổi.`,
  },
  "mat-cau-thuc-te-12": {
    why: R`Mặt cầu tâm $I$ bán kính $R$ gồm các điểm cách $I$ đúng $R$, còn khối cầu gồm các điểm cách $I$ không quá $R$. Một mặt phẳng tiếp xúc mặt cầu khi khoảng cách từ tâm tới mặt phẳng bằng bán kính.`,
    pit: R`So sánh bình phương khoảng cách với bán kính thay vì bình phương bán kính, như so $IM^2=25$ với $R=5$. Phải so cùng một loại: $IM$ với $R$, hoặc $IM^2$ với $R^2$.`,
  },
};
