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
  "chia-het-2-5": {
    why: R`Mọi số tròn chục đều chia hết cho $2$ và cho $5$, vì $10=2\times 5$. Mỗi số bằng một số tròn chục cộng với chữ số tận cùng, nên chia hết hay không chỉ phụ thuộc vào chữ số tận cùng.`,
    pit: R`Cho rằng số chia hết cho $5$ thì phải tận cùng là $0$. Số tận cùng là $5$ cũng chia hết cho $5$, chẳng hạn $25$ và $145$.`,
  },
  "chia-het-9-3": {
    why: R`Các số $10$, $100$, $1\,000$ chia cho $9$ đều dư $1$. Vì vậy số $2\,358$ chia cho $9$ có cùng số dư với tổng $2+3+5+8$. Do $3$ là ước của $9$ nên cách làm này dùng được cho cả $3$.`,
    pit: R`Nghĩ rằng số chia hết cho $3$ thì cũng chia hết cho $9$. Số $12$ chia hết cho $3$ nhưng không chia hết cho $9$. Ngược lại, số chia hết cho $9$ thì luôn chia hết cho $3$.`,
  },
  "bieu-thuc-chu-4": {
    why: R`Chữ trong biểu thức là chỗ trống để điền một số. Thay chữ bằng số rồi làm các phép tính đúng thứ tự thì ra giá trị của biểu thức, nên một biểu thức dùng được cho rất nhiều trường hợp.`,
    pit: R`Ghép số với chữ thành một số, như viết $3$ và $4$ thành $34$. Biểu thức $3\times n$ khi $n=4$ bằng $3\times 4=12$ chứ không phải $34$.`,
  },
  "cong-thuc-chu-4": {
    why: R`Chu vi là tổng độ dài các cạnh. Hình chữ nhật có hai cạnh dài và hai cạnh rộng nên chu vi là $a+b+a+b=(a+b)\times 2$. Hình vuông có bốn cạnh bằng nhau nên chu vi là $a\times 4$.`,
    pit: R`Quên dấu ngoặc nên chỉ nhân chiều rộng với $2$. Phải cộng chiều dài với chiều rộng trước, rồi mới nhân với $2$.`,
  },
  "kiem-dem-4": {
    why: R`Mỗi lần làm chỉ cho đúng một kết quả, nên mỗi lần ta gạch đúng một vạch. Vì thế tổng số vạch của mọi kết quả phải bằng số lần đã làm, và đó là cách để kiểm tra bảng kiểm đếm.`,
    pit: R`Gạch sót hoặc gạch trùng một lần nên tổng các vạch khác số lần làm. Ngoài ra, kết quả đã xuất hiện nhiều lần chưa chắc sẽ xuất hiện ở lần tiếp theo.`,
  },
  "khai-niem-thap-phan": {
    why: R`Mẫu số $10$, $100$, $1\,000$ cho biết một đơn vị được chia thành $10$, $100$, $1\,000$ phần bằng nhau. Số chữ số $0$ của mẫu bằng số chữ số sau dấu phẩy, nên viết phân số thập phân thành số thập phân chỉ là đặt dấu phẩy đúng chỗ.`,
    pit: R`Viết $\frac{7}{100}$ thành $0{,}7$ vì chỉ để ý đến chữ số $7$. Mẫu có hai chữ số $0$ thì phần thập phân có hai chữ số, nên $\frac{7}{100}=0{,}07$.`,
  },
  "hang-thap-phan": {
    why: R`Mỗi hàng của số thập phân gấp $10$ lần hàng ở bên phải nó. Vì thế chữ số $3$ ở hàng phần mười có giá trị $\frac{3}{10}$ chứ không phải $3$, và mỗi số thập phân là tổng giá trị các chữ số của nó.`,
    pit: R`Cho rằng $4{,}5$ khác $4{,}50$ vì có thêm một chữ số. Thêm hay bớt chữ số $0$ ở tận cùng phần thập phân thì giá trị không đổi, còn chữ số $0$ ở giữa thì không được bỏ.`,
  },
  "hinh-tru-5": {
    why: R`Cuộn một tờ giấy hình chữ nhật lại thì được mặt xung quanh của hình trụ. Chiều dài tờ giấy là chu vi đáy, chiều rộng tờ giấy là chiều cao của hình trụ.`,
    pit: R`Lẫn bán kính với đường kính khi tính chu vi đáy. Chu vi bằng đường kính nhân $3{,}14$, hay bằng bán kính nhân $2$ nhân $3{,}14$.`,
  },
  "hinh-cau-5": {
    why: R`Mọi điểm trên mặt cầu cách tâm một khoảng bằng nhau, đó là bán kính. Đường thẳng qua tâm cắt mặt cầu ở hai điểm hai phía của tâm, mỗi điểm cách tâm một bán kính, nên đường kính dài gấp đôi bán kính.`,
    pit: R`Lẫn hình cầu với hình tròn. Hình tròn nằm phẳng trên giấy, còn hình cầu là một khối; cắt hình cầu bằng một mặt phẳng thì mặt cắt mới là hình tròn.`,
  },
  "tap-hop-6": {
    why: R`Một tập hợp được xác định khi ta biết rõ mỗi đối tượng có thuộc nó hay không. Vì vậy mỗi phần tử chỉ liệt kê một lần, và đổi thứ tự liệt kê không làm tập hợp thay đổi.`,
    pit: R`Viết lặp một phần tử rồi đếm cả hai lần. Các phần tử của một tập hợp khác nhau từng đôi một, nên $\{1;2;2;3\}$ chỉ có ba phần tử là $1$, $2$ và $3$.`,
  },
  "ghi-so-6": {
    why: R`Trong hệ thập phân, chữ số ở hàng bên trái có giá trị gấp $10$ lần chữ số đó ở hàng bên phải. Số La Mã ghi bằng các kí hiệu có giá trị cố định, cộng khi kí hiệu nhỏ đứng sau và trừ khi đứng trước, nên không cần chữ số $0$.`,
    pit: R`Đọc nhầm IV thành $6$ hoặc VI thành $4$. Kí hiệu nhỏ đứng trước kí hiệu lớn thì trừ, như IV bằng $5-1=4$. Đứng sau thì cộng, như VI bằng $5+1=6$.`,
  },
  "hinh-deu-ba-6": {
    why: R`Nối tâm của lục giác đều với sáu đỉnh thì được sáu tam giác bằng nhau. Mỗi tam giác có hai cạnh là khoảng cách từ tâm đến đỉnh và một cạnh của lục giác, mà khoảng cách này bằng cạnh lục giác nên các tam giác đó là tam giác đều.`,
    pit: R`Cho rằng đường chéo chính của lục giác đều bằng cạnh hoặc bằng ba lần cạnh. Đường chéo chính đi qua tâm nên bằng hai khoảng cách từ tâm tới đỉnh, tức hai lần cạnh.`,
  },
  "hinh-thang-can-6": {
    why: R`Hình thang cân có một trục đối xứng đi qua trung điểm hai đáy. Gấp theo trục đó thì hai cạnh bên trùng nhau và hai đường chéo trùng nhau, nên hai cạnh bên bằng nhau và hai đường chéo bằng nhau.`,
    pit: R`Lấy cạnh bên làm chiều cao khi tính diện tích. Chiều cao là đoạn vuông góc với hai đáy và ngắn hơn cạnh bên, như cạnh bên $5$ cm nhưng chiều cao chỉ $4$ cm.`,
  },
  "binh-hanh-thoi-6": {
    why: R`Một đường chéo chia hình bình hành thành hai tam giác bằng nhau, nên các cạnh đối và các góc đối bằng nhau. Hình thoi có bốn cạnh bằng nhau nên mỗi đường chéo là trục đối xứng, và hai đường chéo vuông góc với nhau.`,
    pit: R`Cho rằng đường chéo của hình bình hành nào cũng vuông góc. Chỉ hình thoi mới có hai đường chéo vuông góc; hình bình hành nói chung chỉ có hai đường chéo cắt nhau tại trung điểm.`,
  },
  "doi-xung-tam-6": {
    why: R`Đối xứng qua tâm $O$ đưa mỗi đỉnh sang một đỉnh đối diện, cách $O$ một khoảng như nhau. Các đỉnh phải ghép thành từng cặp nên số đỉnh là số chẵn, còn tam giác có $3$ đỉnh nên không thể có tâm đối xứng.`,
    pit: R`Nhầm tâm đối xứng với trục đối xứng. Trục đối xứng là một đường thẳng để gấp, còn tâm đối xứng là một điểm để quay nửa vòng; hình thang cân có trục nhưng không có tâm đối xứng.`,
  },
  "so-0": {
    why: R`Đếm số đồ vật trong một cái hộp rỗng thì không có gì để đếm, nên cần một số riêng cho trường hợp đó. Thêm một nhóm rỗng vào không làm nhóm kia nhiều lên.`,
    pit: R`Cho rằng $0$ không phải là một số. Số $0$ vẫn là một số, dùng để nói rằng không có gì.`,
  },
  "tach-gop": {
    why: R`Chia một nhóm đồ vật ra hai phần không làm mất đi vật nào. Vì thế hai phần gộp lại luôn bằng cả nhóm, và đây là gốc của cả phép cộng lẫn phép trừ.`,
    pit: R`Chỉ nhớ một cách tách. Số $5$ tách được thành $4$ và $1$, cũng tách được thành $3$ và $2$.`,
  },
  "toan-them": {
    why: R`Thêm vào là gộp hai nhóm thành một nhóm lớn hơn, và gộp nhóm chính là phép cộng. Vì thế đề nói thêm, tặng thêm hay mua thêm thì mình cộng.`,
    pit: R`Thấy hai số trong đề là vội trừ. Phải đọc xem đồ vật nhiều lên hay ít đi: nhiều lên thì cộng, ít đi mới trừ.`,
  },
  "toan-bot": {
    why: R`Bớt đi là lấy một phần ra khỏi nhóm, và lấy ra thì phần còn lại ít hơn ban đầu. Phép trừ cho đúng số đồ vật còn lại, và cộng lại phần đã bớt thì được số ban đầu.`,
    pit: R`Cộng hai số trong đề thay vì trừ. Hãy hỏi xem đồ vật bị lấy đi hay thêm vào, rồi mới chọn phép tính.`,
  },
  "cong-tru-1000": {
    why: R`Số có ba chữ số vẫn chỉ gồm trăm, chục và đơn vị. Cộng hay trừ từng hàng, rồi đổi mười đơn vị thành một chục, mười chục thành một trăm khi cần.`,
    pit: R`Đặt số có hai chữ số lệch sang trái khi cộng với số có ba chữ số. Chữ số hàng đơn vị phải thẳng cột với hàng đơn vị.`,
  },
  "kg-lit": {
    why: R`Đơn vị đo là một lượng mẫu mọi người thống nhất dùng chung. Vật nặng mấy kilôgam nghĩa là nặng bằng ngần ấy quả cân một kilôgam.`,
    pit: R`Cộng số kilôgam với số lít. Hai đơn vị đo hai thứ khác nhau nên không cộng với nhau được.`,
  },
  "gio-phut": {
    why: R`Kim phút đi hết một vòng mặt đồng hồ là $60$ phút, và mặt đồng hồ chia thành $12$ số. Từ số này sang số kế tiếp, kim phút đi $60:12=5$ phút.`,
    pit: R`Thấy kim phút chỉ số $6$ thì đọc là $6$ phút. Số $6$ trên mặt đồng hồ ứng với $30$ phút.`,
  },
  "hinh-khoi": {
    why: R`Tên gọi của hình và khối dựa trên đặc điểm đếm được và nhìn được: số cạnh, số đỉnh, mặt phẳng hay mặt cong. Xoay hình hay đổi kích thước không làm đổi các đặc điểm ấy.`,
    pit: R`Chỉ gọi hình vuông và hình chữ nhật là hình tứ giác. Mọi hình khép kín có bốn cạnh thẳng đều là hình tứ giác, kể cả khi méo.`,
  },
  "bieu-do-tranh": {
    why: R`Mỗi hình vẽ ứng với đúng một đồ vật, nên hàng dài hơn là hàng có nhiều đồ vật hơn. Nhìn độ dài các hàng là so sánh được ngay, chưa cần đếm.`,
    pit: R`Vẽ các hình to nhỏ khác nhau hoặc không thẳng cột. Khi đó hàng dài hơn chưa chắc có nhiều hình hơn.`,
  },
  "nhieu-hon": {
    why: R`Hai nhóm xếp thành từng đôi thì phần thừa ra của nhóm lớn chính là hiệu hai số. Vì vậy hỏi nhiều hơn bao nhiêu thì lấy số lớn trừ số bé.`,
    pit: R`Thấy từ ít hơn là trừ ngay. Khi đề cho số bé và hỏi số lớn thì phải cộng, vì số lớn bằng số bé cộng phần chênh lệch.`,
  },
  "bang-nhan-3-9": {
    why: R`Bảng nhân nào cũng dựng được từ phép cộng lặp. Không cần nhớ rời từng dòng: từ một tích đã biết, thêm hoặc bớt một lần thừa số là ra tích bên cạnh.`,
    pit: R`Nhầm $6\times 8$ với $7\times 8$ vì hai kết quả $48$ và $56$ đứng gần nhau. Kiểm tra bằng cách thêm một lần $8$ vào $48$.`,
  },
  "rut-ve-don-vi": {
    why: R`Các đơn vị giống nhau thì có giá trị bằng nhau, nên chia tổng cho số đơn vị cho giá trị của một đơn vị. Nhiều đơn vị hơn thì giá trị gấp lên cùng số lần đó, nên nhân lên.`,
    pit: R`Chỉ làm một phép tính rồi dừng. Cần chia để biết giá trị của một đơn vị trước, rồi mới nhân với số đơn vị mới.`,
  },
  "quy-dong": {
    why: R`Chia mỗi phần của hình thành các phần nhỏ bằng nhau thì số phần lấy và tổng số phần cùng gấp lên, lượng được lấy không đổi. Rút gọn là làm ngược lại, gộp các phần nhỏ thành phần lớn.`,
    pit: R`Chỉ nhân mẫu mà quên nhân tử. Khi đó phân số mới nhỏ hơn phân số ban đầu.`,
  },
  "cong-tru-phan-so": {
    why: R`Phân số cùng mẫu là các phần to bằng nhau, nên cộng chúng giống như cộng số quả táo. Nhân với $\frac{3}{4}$ là lấy ba phần tư của một lượng: mẫu nhân lên vì chia nhỏ thêm, tử nhân lên vì lấy nhiều phần.`,
    pit: R`Cộng tử với tử và mẫu với mẫu. Tổng $\frac{1}{2}+\frac{1}{3}$ là $\frac{5}{6}$, không phải $\frac{2}{5}$.`,
  },
  "nhan-hai-chu-so": {
    why: R`Nhân với $23$ là lấy $23$ lần, gồm $3$ lần và $20$ lần. Tính riêng từng phần rồi cộng lại, đó là tính chất phân phối của phép nhân đối với phép cộng.`,
    pit: R`Viết tích riêng thứ hai thẳng cột với tích riêng thứ nhất. Tích riêng thứ hai là số chục nên phải lùi sang trái một cột.`,
  },
  "chia-hai-chu-so": {
    why: R`Phép chia hỏi số chia được lấy bao nhiêu lần thì vừa bằng số bị chia. Chia từng phần từ hàng cao xuống hàng thấp là trả lời câu hỏi đó theo từng chục, rồi từng đơn vị.`,
    pit: R`Quên viết chữ số $0$ vào thương khi phần vừa hạ nhỏ hơn số chia. Với $240:12$, thương là $20$ chứ không phải $2$.`,
  },
  "tinh-chat": {
    why: R`Xếp các chấm tròn thành $3$ hàng, mỗi hàng $5$ chấm. Đếm theo hàng được $3\times 5$, đếm theo cột được $5\times 3$, và số chấm vẫn như cũ. Tách mỗi hàng thành hai đoạn thì thấy tính chất phân phối.`,
    pit: R`Dùng tính chất giao hoán cho phép trừ và phép chia. Hiệu $8-3$ khác $3-8$, thương $8:2$ khác $2:8$.`,
  },
  "tong-hieu-4": {
    why: R`Vẽ hai đoạn thẳng, đoạn dài hơn đoạn ngắn đúng bằng hiệu. Cắt bỏ phần hơn thì còn hai đoạn bằng số bé, nên tổng trừ hiệu bằng hai lần số bé.`,
    pit: R`Chia đôi tổng rồi coi đó là một trong hai số. Chia đôi tổng chỉ cho số nằm chính giữa hai số cần tìm.`,
  },
  "yen-ta-tan": {
    why: R`Các đơn vị đo khối lượng xếp theo bậc mười, giống các hàng của số tự nhiên. Mỗi đơn vị gấp $10$ lần đơn vị bé hơn liền sau nó.`,
    pit: R`Nhầm một tạ là $1000$ kilôgam. Tạ là $100$ kilôgam, tấn mới là $1000$ kilôgam.`,
  },
  "giay-the-ki": {
    why: R`Thế kỉ thứ nhất bắt đầu từ năm $1$, không có năm $0$. Vì vậy mỗi thế kỉ kết thúc ở một năm tròn trăm, và năm tròn trăm thuộc về thế kỉ cũ.`,
    pit: R`Lấy hai chữ số đầu của năm làm số thế kỉ. Năm $1945$ thuộc thế kỉ thứ $20$, không phải thế kỉ thứ $19$.`,
  },
  "dien-tich-4": {
    why: R`Hình vuông cạnh $1$ đềximét có cạnh dài $10$ xentimét, nên chia được thành $10$ hàng, mỗi hàng $10$ ô vuông cạnh $1$ xentimét. Vì thế hai đơn vị diện tích liền nhau gấp nhau $100$ lần, không phải $10$ lần.`,
    pit: R`Đổi đơn vị diện tích theo bậc $10$ như đơn vị độ dài. Một mét bằng $10$ đềximét, nhưng một mét vuông bằng $100$ đềximét vuông.`,
  },
  "cong-tru-thap-phan": {
    why: R`Dấu phẩy thẳng cột bảo đảm đơn vị cộng với đơn vị, phần mười cộng với phần mười. Đó vẫn là quy tắc cộng từng hàng của số tự nhiên, mở rộng sang bên phải dấu phẩy.`,
    pit: R`Căn thẳng theo chữ số cuối cùng thay vì theo dấu phẩy. Khi đó $3{,}45+1{,}8$ bị tính thành $3{,}63$.`,
  },
  "chia-thap-phan": {
    why: R`Thương cho biết số bị chia gấp mấy lần số chia. Gấp cả hai số lên cùng một số lần thì tỉ lệ giữa chúng không đổi, nên thương giữ nguyên.`,
    pit: R`Chỉ dời dấu phẩy của số chia mà quên dời ở số bị chia. Phải nhân cả hai số với cùng $10$ hoặc $100$.`,
  },
  "tong-ti": {
    why: R`Tỉ số cho biết hai số được ghép từ những phần bằng nhau, số này mấy phần và số kia mấy phần. Tổng hai số chính là giá trị của tất cả các phần đó gộp lại.`,
    pit: R`Lấy tổng chia cho mẫu số của tỉ số. Phải chia cho tổng số phần, tức tử cộng mẫu.`,
  },
  "hieu-ti": {
    why: R`Hai số gồm các phần bằng nhau, nên phần hơn của số lớn cũng là một số nguyên phần. Hiệu hai số chính là giá trị của những phần hơn đó.`,
    pit: R`Chia hiệu cho tổng số phần như bài tổng và tỉ. Bài cho hiệu thì chia cho hiệu số phần.`,
  },
  "chuyen-dong-2": {
    why: R`Hai vật đi ngược chiều thì mỗi giờ khoảng cách giữa chúng giảm đi tổng hai vận tốc. Đi cùng chiều thì khoảng cách giảm đi hiệu hai vận tốc, nên thời gian gặp nhau là khoảng cách chia cho tổng hoặc hiệu đó.`,
    pit: R`Dùng tổng hai vận tốc cho hai xe cùng chiều, hoặc hiệu cho hai xe ngược chiều. Hãy vẽ sơ đồ để xem hai xe đang lại gần hay đuổi nhau.`,
  },
  "lai-lo": {
    why: R`Phần trăm so sánh một số với giá vốn, nên giá vốn là $100\%$. Lãi $25\%$ nghĩa là giá bán bằng $125\%$ giá vốn.`,
    pit: R`So sánh tiền lãi với giá bán thay vì giá vốn. Đề nói lãi so với giá vốn thì phải chia cho giá vốn.`,
  },
  "cong-tru-phan-so-6": {
    why: R`Mẫu số cho biết đơn vị được chia thành mấy phần bằng nhau. Chỉ khi các phần to bằng nhau, tức cùng mẫu, thì cộng số phần mới có nghĩa.`,
    pit: R`Chọn mẫu chung quá lớn rồi quên rút gọn. Với hai mẫu $6$ và $4$, mẫu chung nhỏ nhất là $12$, không cần dùng $24$.`,
  },
  "nhan-chia-phan-so-6": {
    why: R`Nhân với $\frac{1}{n}$ là chia thành $n$ phần bằng nhau rồi lấy một phần. Phép chia là phép ngược của phép nhân, nên chia cho $\frac{a}{b}$ là nhân với $\frac{b}{a}$, vì hai số này có tích bằng $1$.`,
    pit: R`Đảo ngược cả hai phân số khi chia. Chỉ đảo phân số đứng sau dấu chia.`,
  },
  "tinh-nhanh": {
    why: R`Các tính chất giao hoán, kết hợp và phân phối luôn đúng với mọi số, nên đổi thứ tự hoặc nhóm lại không làm thay đổi kết quả. Ta chỉ chọn cách nhóm sao cho phép tính ra số tròn.`,
    pit: R`Đặt thừa số chung sai, chẳng hạn $45\cdot99+45$ thành $45\cdot99$. Số hạng cuối $45$ chính là $45\cdot1$, nên nhóm lại là $45\cdot(99+1)$.`,
  },
  "cong-tru-da-thuc-7": {
    why: R`Mỗi hạng tử có dạng $ax^n$, nên hai hạng tử cùng số mũ là $ax^n$ và $bx^n$. Đặt $x^n$ làm thừa số chung, ta có $ax^n+bx^n=(a+b)x^n$, nghĩa là chỉ cộng hệ số.`,
    pit: R`Quên đổi dấu mọi hạng tử trong ngoặc khi trừ đa thức. Dấu trừ trước ngoặc làm $-(x-4)$ thành $-x+4$ chứ không phải $-x-4$.`,
  },
  "nhan-da-thuc-7": {
    why: R`Phép nhân phân phối đối với phép cộng: $(a+b)\cdot C=a\cdot C+b\cdot C$. Áp dụng liên tiếp cho từng hạng tử của đa thức thứ nhất, ta phải nhân nó với cả đa thức thứ hai.`,
    pit: R`Chỉ nhân hạng tử đầu với hạng tử đầu và hạng tử cuối với hạng tử cuối, bỏ sót các tích chéo. Tích $(x+2)(x+3)$ có bốn tích riêng, không phải hai.`,
  },
  "chia-da-thuc-7": {
    why: R`Phép chia là phép ngược của phép nhân: $A:B=Q$ khi $A=B\cdot Q$. Vì thế sau mỗi phép chia, thương nhân với số chia phải trả lại đúng số bị chia.`,
    pit: R`Quên chia một hạng tử cho đơn thức, hoặc trừ sai dấu khi lấy số bị chia trừ tích riêng. Sau khi chia nên nhân thương với số chia để kiểm tra.`,
  },
  "bdt-tam-giac-7": {
    why: R`Đường thẳng là đường ngắn nhất nối hai điểm. Đi thẳng từ $B$ đến $C$ ngắn hơn đi vòng qua $A$, nên $BC<AB+AC$.`,
    pit: R`Chỉ so sánh hai cạnh ngắn với nhau, hoặc nhận cả trường hợp bằng nhau. Nếu tổng hai cạnh bằng cạnh còn lại thì ba điểm thẳng hàng, không có tam giác.`,
  },
  "goc-canh-doi-7": {
    why: R`Giả sử $AC>AB$. Lấy $D$ trên cạnh $AC$ sao cho $AD=AB$, thì tam giác $ABD$ cân nên $\widehat{ABD}=\widehat{ADB}$. Góc $ADB$ là góc ngoài của tam giác $BDC$ nên lớn hơn góc $C$, suy ra $\widehat{B}>\widehat{C}$.`,
    pit: R`Nhầm cạnh lớn nhất với cạnh kề góc lớn nhất. Cạnh lớn nhất nằm đối diện với góc lớn nhất, tức là không đi qua đỉnh của góc đó.`,
  },
  "vuong-goc-xien-7": {
    why: R`Trong tam giác $AHB$ vuông tại $H$, hai góc còn lại đều nhọn nên góc vuông là góc lớn nhất. Cạnh đối diện góc lớn nhất là cạnh lớn nhất, suy ra $AB>AH$.`,
    pit: R`Cho rằng đường xiên nào cũng ngắn hơn hoặc bằng đường vuông góc. Đoạn $AH$ vuông góc với $d$ mới là đoạn ngắn nhất, vì mọi đường xiên đều dài hơn nó.`,
  },
  "trung-tuyen-7": {
    why: R`Ba trung tuyến chia tam giác thành sáu tam giác nhỏ có diện tích bằng nhau. Phần từ đỉnh đến $G$ chứa hai tam giác, phần từ $G$ đến trung điểm chứa một tam giác, và các tam giác này cùng chiều cao, nên tỉ lệ hai đoạn là $2:1$.`,
    pit: R`Lấy $\frac{2}{3}$ của đoạn từ trọng tâm đến trung điểm, hoặc lấy $\frac{2}{3}$ từ phía trung điểm. Tỉ lệ $\frac{2}{3}$ luôn tính trên cả đường trung tuyến và đo từ đỉnh.`,
  },
  "phan-giac-3-duong-7": {
    why: R`Điểm nằm trên tia phân giác của một góc thì cách đều hai cạnh của góc. Giao điểm $I$ của hai đường phân giác cách đều ba cạnh, nên $I$ cũng nằm trên đường phân giác thứ ba.`,
    pit: R`Nhầm điểm cách đều ba cạnh với điểm cách đều ba đỉnh. Giao ba đường phân giác cách đều ba cạnh, còn điểm cách đều ba đỉnh là giao ba đường trung trực.`,
  },
  "trung-truc-3-duong-7": {
    why: R`Gọi $I$ là trung điểm của $AB$ và $M$ nằm trên trung trực của $AB$. Hai tam giác vuông $MIA$ và $MIB$ có chung $MI$ và $IA=IB$, nên bằng nhau, suy ra $MA=MB$.`,
    pit: R`Nhầm giao ba đường trung trực với giao ba đường phân giác. Điểm cách đều ba đỉnh nằm trên các đường trung trực, còn điểm cách đều ba cạnh nằm trên các đường phân giác.`,
  },
  "duong-cao-3-duong-7": {
    why: R`Qua mỗi đỉnh kẻ đường thẳng song song với cạnh đối diện, ta được một tam giác lớn hơn. Ba đường cao của tam giác ban đầu là ba đường trung trực của tam giác lớn đó, mà ba đường trung trực cùng đi qua một điểm nên ba đường cao cũng vậy.`,
    pit: R`Cho rằng đường cao luôn nằm trong tam giác. Với tam giác tù có hai đường cao nằm ngoài tam giác, và đường cao chỉ trùng với trung tuyến khi tam giác cân tại đỉnh đó.`,
  },
  "thu-thap-du-lieu-7": {
    why: R`Muốn kết luận đúng về cả nhóm, dữ liệu phải lấy từ các đối tượng đại diện cho nhóm đó. Mỗi đối tượng chỉ ghi vào một nhóm, nên tổng các phần phải bằng số đối tượng được khảo sát.`,
    pit: R`Khảo sát một nhóm quá nhỏ hoặc toàn những bạn giống nhau rồi kết luận cho cả trường. Nên cộng lại các số trong bảng để kiểm tra có khớp với tổng số đối tượng hay không.`,
  },
  "don-thuc-nhieu-bien": {
    why: R`Đơn thức là một tích, nên có thể đổi chỗ và nhóm các thừa số: nhân hệ số với hệ số, và nhân các lũy thừa cùng cơ số bằng cách cộng số mũ. Cộng trừ chỉ làm được với các đơn thức đồng dạng, vì khi đó đặt được phần biến chung ra ngoài: $3x^2y+5x^2y=(3+5)x^2y$.`,
    pit: R`Gộp hai đơn thức không đồng dạng, chẳng hạn viết $x^2y+xy^2=2x^2y^2$. Chỉ gộp được khi phần biến giống hệt nhau. Khi nhân, hay nhầm cộng hệ số hoặc nhân số mũ.`,
  },
  "da-thuc-nhieu-bien": {
    why: R`Đa thức là tổng các đơn thức, nên các quy tắc quen thuộc của số vẫn dùng được: giao hoán, kết hợp và bỏ ngoặc. Trừ một đa thức là cộng với đa thức đối của nó, tức là đổi dấu mọi hạng tử trong ngoặc.`,
    pit: R`Chỉ đổi dấu hạng tử đầu tiên khi bỏ ngoặc có dấu trừ đứng trước. Chẳng hạn $-(x-3)=-x+3$, không phải $-x-3$.`,
  },
  "nhan-da-thuc": {
    why: R`Nhân đa thức dựa vào tính chất phân phối $a(b+c)=ab+ac$. Nhân hai đa thức là dùng tính chất này hai lần, nên phải có mọi tích của một hạng tử với một hạng tử. Chia cho đơn thức là phép ngược của nhân, nên chia được từng hạng tử.`,
    pit: R`Bỏ sót các tích chéo khi nhân hai đa thức, hoặc sai dấu khi nhân với một hạng tử âm. Cần đếm đủ số tích: hai đa thức có $m$ và $n$ hạng tử thì có $m\cdot n$ tích.`,
  },
  "pt-cong-tru": {
    why: R`Phân thức cũng là phân số mà tử và mẫu là đa thức, nên chỉ cộng trừ được khi cùng mẫu. Quy đồng là nhân cả tử và mẫu với cùng một đa thức khác $0$, nên không làm đổi giá trị của phân thức.`,
    pit: R`Cộng cả tử lẫn mẫu, chẳng hạn $\frac{1}{x}+\frac{1}{y}=\frac{2}{x+y}$, hoặc quên đổi dấu mọi hạng tử của tử khi trừ.`,
  },
  "pt-nhan-chia": {
    why: R`Phân thức nhân và chia theo đúng quy tắc của phân số vì chúng là phân số có tử và mẫu là đa thức. Chia cho một phân thức bằng nhân với nghịch đảo của nó, vì $\frac{A}{B}\cdot\frac{B}{A}=1$.`,
    pit: R`Quên điều kiện: ngoài các mẫu, phân thức đứng sau dấu chia cũng phải khác $0$. Hay gạch nhầm các hạng tử trong một tổng, như gạch $x$ trong $\frac{x+2}{x}$, thay vì chỉ gạch nhân tử chung.`,
  },
  "hinh-thang-can": {
    why: R`Hai góc kề một đáy bằng nhau làm hình thang đối xứng qua đường trung trực của hai đáy. Phép đối xứng này đưa cạnh bên này sang cạnh bên kia và đường chéo này sang đường chéo kia, nên chúng bằng nhau.`,
    pit: R`Nghĩ rằng hình thang có hai cạnh bên bằng nhau thì là hình thang cân. Hình bình hành cũng có hai cạnh bên bằng nhau nhưng các góc kề đáy không bằng nhau.`,
  },
  "hinh-thoi-dau-hieu": {
    why: R`Trong hình bình hành, hai đường chéo cắt nhau tại trung điểm. Nếu chúng vuông góc thì mỗi đường chéo là đường trung trực của đường chéo kia, nên $AB=AD$. Hình bình hành có hai cạnh kề bằng nhau thì cả bốn cạnh bằng nhau, tức là hình thoi.`,
    pit: R`Kết luận một tứ giác là hình thoi chỉ vì hai đường chéo vuông góc. Phải có thêm điều kiện đó là hình bình hành, tức là hai đường chéo cắt nhau tại trung điểm mỗi đường.`,
  },
  "hinh-vuong-dau-hieu": {
    why: R`Hình vuông thỏa cả điều kiện của hình chữ nhật (bốn góc vuông) và của hình thoi (bốn cạnh bằng nhau). Vì vậy một hình chữ nhật chỉ cần thêm hai cạnh kề bằng nhau, và một hình thoi chỉ cần thêm một góc vuông, là thành hình vuông.`,
    pit: R`Nhầm hai đường chéo vuông góc là dấu hiệu của hình vuông. Tính chất này mọi hình thoi đều có nên chưa đủ; cần thêm một góc vuông hoặc hai đường chéo bằng nhau.`,
  },
  "dd-gg": {
    why: R`Hai góc bằng nhau thì góc thứ ba cũng bằng nhau vì tổng ba góc của tam giác là $180^\circ$. Khi cả ba góc bằng nhau thì hai tam giác có cùng hình dạng, chỉ khác kích thước, nên các cạnh tương ứng tỉ lệ.`,
    pit: R`Viết sai thứ tự các đỉnh nên lập sai tỉ số. Các đỉnh tương ứng là những đỉnh có góc bằng nhau, và các cạnh tương ứng là những cạnh đối diện với các góc bằng nhau.`,
  },
  "dd-cgc": {
    why: R`Hai cạnh kề một góc cùng với góc đó xác định hoàn toàn hình dạng của tam giác. Nếu hai cạnh tỉ lệ và góc xen giữa bằng nhau thì cạnh thứ ba cũng tỉ lệ với cùng tỉ số, nên hai tam giác đồng dạng.`,
    pit: R`Dùng góc không xen giữa hai cạnh đã cho. Với hai cạnh tỉ lệ và một góc không xen giữa bằng nhau thì chưa kết luận được hai tam giác đồng dạng.`,
  },
  "dd-ccc": {
    why: R`Ba cạnh tỉ lệ nghĩa là tam giác này là bản phóng to hoặc thu nhỏ của tam giác kia theo một tỉ số cố định. Khi đó hình dạng giữ nguyên nên các góc tương ứng bằng nhau, và hai tam giác đồng dạng.`,
    pit: R`Chỉ kiểm tra hai cặp cạnh rồi kết luận, hoặc ghép các cạnh không tương ứng. Nên sắp các cạnh của mỗi tam giác theo thứ tự từ nhỏ đến lớn rồi mới lập tỉ số, và phải đủ cả ba cặp.`,
  },
  "dd-ung-dung": {
    why: R`Tia nắng mặt trời coi như song song nên cùng một lúc, các vật thẳng đứng và bóng của chúng tạo thành các tam giác vuông có góc nhọn bằng nhau. Các tam giác đó đồng dạng nên chiều cao tỉ lệ với độ dài bóng.`,
    pit: R`Lập tỉ lệ sai cặp cạnh tương ứng, chẳng hạn nhân chiều cao với bóng thay vì lập tỉ số. Chiều cao phải so với chiều cao và bóng phải so với bóng.`,
  },
  "bieu-do-cot-kep": {
    why: R`Hai cột cạnh nhau cùng đo theo một trục nên so sánh trực tiếp bằng chiều cao. Mỗi giá trị đọc từ đỉnh cột trên trục tung, nên tổng, hiệu và tỉ lệ đều được tính từ chính các số này.`,
    pit: R`Chỉ so sánh một cột rồi kết luận cho cả nhóm, hoặc đọc sai giá trị vì không nhìn đơn vị và chia vạch trên trục.`,
  },
  "bieu-do-doan-thang": {
    why: R`Mỗi điểm cho giá trị tại một mốc thời gian, đoạn nối hai điểm liên tiếp cho thấy xu hướng giữa hai mốc. Hiệu hai giá trị liên tiếp là mức tăng hoặc giảm, và đoạn càng dốc thì thay đổi càng nhanh.`,
    pit: R`Tính phần trăm tăng giảm so với giá trị sau thay vì giá trị trước. Chẳng hạn từ $50$ lên $60$ là tăng $\frac{10}{50}=20\%$, không phải $\frac{10}{60}$.`,
  },
  "bieu-do-hinh-quat": {
    why: R`Cả hình tròn ứng với toàn bộ dữ liệu, nên các phần trăm cộng lại bằng $100\%$ và các góc ở tâm cộng lại bằng $360^\circ$. Góc của mỗi hình quạt tỉ lệ thuận với phần trăm của nó.`,
    pit: R`Đọc hình quạt như số lượng thay vì tỉ lệ, rồi so sánh hai biểu đồ có tổng khác nhau. Cũng hay quên $1\%$ ứng với $3{,}6^\circ$ chứ không phải $1^\circ$.`,
  },
  "chon-bieu-do": {
    why: R`Độ cao cột giúp so sánh, hướng đoạn thẳng cho thấy xu hướng, góc hình quạt cho thấy tỉ lệ trong tổng. Chọn đúng biểu đồ thì điều muốn nói hiện ra rõ và ít gây hiểu nhầm.`,
    pit: R`Chọn biểu đồ theo vẻ đẹp thay vì mục đích, chẳng hạn dùng hình quạt cho số liệu theo thời gian, hoặc nối đoạn thẳng giữa các nhóm rời rạc, vì đoạn nối khi đó không có ý nghĩa.`,
  },
  "doi-dinh": {
    why: R`Hai góc đối đỉnh cùng kề bù với một góc thứ ba. Cả hai đều bằng $180^\circ$ trừ đi góc đó, nên chúng bằng nhau.`,
    pit: R`Gọi hai góc bằng nhau có chung đỉnh là đối đỉnh. Các cạnh phải làm thành hai cặp tia đối nhau thì mới là góc đối đỉnh.`,
  },
  "song-song-7": {
    why: R`Qua một điểm nằm ngoài một đường thẳng chỉ có đúng một đường thẳng song song với đường thẳng đó. Vì chỉ có một đường như vậy, góc mà nó tạo với cát tuyến bị cố định và bằng đúng góc so le trong.`,
    pit: R`Dùng tính chất góc so le trong bằng nhau khi chưa biết hai đường thẳng song song. Tính chất ấy chỉ đúng sau khi đã có song song.`,
  },
  "luy-thua-huu-ti": {
    why: R`Lũy thừa là phép nhân lặp, nên nhân hai lũy thừa cùng cơ số là cộng số lượng thừa số, tức cộng số mũ. Chia thì bớt thừa số, tức trừ số mũ.`,
    pit: R`Nhân số mũ khi nhân hai lũy thừa cùng cơ số. Với $2^3\cdot2^2$ là cộng số mũ được $2^5$, không phải $2^6$.`,
  },
  "chia-ti-le": {
    why: R`Các phần tỉ lệ với $a$, $b$, $c$ nghĩa là chúng bằng $ka$, $kb$, $kc$ với cùng một hệ số $k$. Cộng lại được $k(a+b+c)$ bằng tổng, từ đó tìm được $k$.`,
    pit: R`Lấy tổng chia cho số các tỉ số mà không cộng các tỉ số. Phải chia cho $a+b+c$, tức tổng các phần.`,
  },
  "lap-pt": {
    why: R`Phương trình là câu văn của đề bài được viết lại bằng kí hiệu. Mỗi mối quan hệ như tổng, hiệu, gấp mấy lần trở thành một phép tính trên ẩn, nên giải phương trình là giải đề bài.`,
    pit: R`Giải xong phương trình rồi dừng. Còn phải đối chiếu điều kiện của ẩn và trả lời đúng đại lượng đề hỏi.`,
  },
  "thales": {
    why: R`Chia cạnh $AB$ thành các đoạn bằng nhau rồi kẻ qua các điểm chia những đường thẳng song song với $BC$. Các đường này cũng chia cạnh $AC$ thành các đoạn bằng nhau, nên tỉ số số đoạn trên hai cạnh là như nhau.`,
    pit: R`Lập hai tỉ số lệch nhau: một bên lấy đoạn trên so với cả cạnh, bên kia lấy đoạn trên so với đoạn dưới. Hai tỉ số phải được lập theo cùng một cách.`,
  },
  "duong-trung-binh": {
    why: R`Vì $\frac{AM}{AB}=\frac{AN}{AC}=\frac{1}{2}$ nên theo định lí Thalès đảo, $MN$ song song với $BC$. Tam giác $AMN$ đồng dạng với tam giác $ABC$ theo tỉ số $\frac{1}{2}$, nên $MN$ bằng nửa $BC$.`,
    pit: R`Nhầm đường trung bình với đường trung tuyến. Đường trung tuyến nối một đỉnh với trung điểm cạnh đối diện, đường trung bình nối hai trung điểm.`,
  },
  "phan-giac": {
    why: R`Qua $B$ kẻ đường thẳng song song với $AD$, cắt đường thẳng $AC$ tại $E$. Tam giác $ABE$ cân tại $A$ nên $AE=AB$, và định lí Thalès cho $\frac{DB}{DC}=\frac{AE}{AC}=\frac{AB}{AC}$.`,
    pit: R`Ghép sai cặp cạnh. Đoạn $DB$ đi với cạnh $AB$, đoạn $DC$ đi với cạnh $AC$.`,
  },
  "xs-ti-so": {
    why: R`Các kết quả đồng khả năng chia đều toàn bộ khả năng, mỗi kết quả nhận một phần bằng nhau. Biến cố gồm bao nhiêu kết quả thì nhận bấy nhiêu phần.`,
    pit: R`Quên kiểm tra các kết quả có đồng khả năng không. Một con xúc xắc bị lệch thì không dùng được công thức này.`,
  },
  "xs-thuc-nghiem-8": {
    why: R`Mỗi lần thử có kết quả ngẫu nhiên, nhưng qua rất nhiều lần thử thì tỉ lệ xuất hiện của một biến cố ổn định dần. Giá trị mà tỉ lệ ấy tiến gần tới chính là xác suất của biến cố.`,
    pit: R`Chờ đợi xác suất thực nghiệm bằng đúng xác suất lí thuyết. Hai số chỉ gần nhau, và gần hơn khi số lần thử lớn.`,
  },
  "truc-can-mau": {
    why: R`Nhân cả tử và mẫu với cùng một số khác $0$ thì giá trị phân thức không đổi. Chọn số đó là biểu thức liên hợp của mẫu thì mẫu trở thành hiệu hai bình phương $a-b$, không còn căn.`,
    pit: R`Chỉ nhân mẫu mà quên nhân tử, hoặc nhân với $\sqrt{a}+\sqrt{b}$ khi mẫu cũng là $\sqrt{a}+\sqrt{b}$. Phải nhân với biểu thức có dấu ngược lại.`,
  },
  "vi-tri-dt-dtron": {
    why: R`Mọi điểm của đường tròn cách tâm đúng $R$. Điểm gần tâm nhất trên đường thẳng cách tâm $d$, nên đường thẳng có điểm chung với đường tròn khi $d\le R$, và chạm đúng một điểm khi $d=R$.`,
    pit: R`Lấy khoảng cách từ tâm đến một điểm bất kì trên đường thẳng làm $d$. Khoảng cách $d$ phải là độ dài đường vuông góc kẻ từ tâm đến đường thẳng.`,
  },
  "vi-tri-hai-dtron": {
    why: R`Một điểm chung của hai đường tròn cách $O$ là $R$ và cách $O'$ là $r$, nên ba điểm $O$, $O'$ và điểm đó lập thành tam giác hoặc thẳng hàng. Bất đẳng thức tam giác cho $R-r\le d\le R+r$, và dấu bằng xảy ra khi tiếp xúc.`,
    pit: R`Xếp lẫn tiếp xúc trong với tiếp xúc ngoài. Tiếp xúc ngoài dùng tổng hai bán kính, tiếp xúc trong dùng hiệu hai bán kính.`,
  },
  "ngoai-noi-tiep-tg": {
    why: R`Điểm cách đều hai đầu một đoạn thẳng nằm trên trung trực của đoạn đó, nên tâm ngoại tiếp cách đều ba đỉnh là giao ba trung trực. Điểm cách đều hai cạnh của một góc nằm trên phân giác, nên tâm nội tiếp là giao ba phân giác.`,
    pit: R`Lẫn hai đường tròn: tâm ngoại tiếp ứng với đường trung trực, còn tâm nội tiếp ứng với đường phân giác. Cũng đừng lẫn $R$ và $r$ của tam giác đều.`,
  },
  "da-giac-deu": {
    why: R`Đa giác đều có mọi cạnh bằng nhau nên các đỉnh chia đường tròn ngoại tiếp thành các cung bằng nhau, mỗi cung ứng với $\frac{360^\circ}{n}$. Tổng các góc của đa giác $n$ cạnh là $(n-2)\cdot 180^\circ$, chia đều cho $n$ góc.`,
    pit: R`Cho rằng cạnh bằng nhau là đủ để đa giác đều. Hình thoi có bốn cạnh bằng nhau nhưng các góc không bằng nhau, nên không phải hình đều.`,
  },
  "phep-quay": {
    why: R`Phép quay chỉ xoay mặt phẳng quanh tâm mà không kéo giãn, nên khoảng cách giữa hai điểm bất kì không đổi. Vì thế hình ảnh luôn bằng hình gốc và đa giác đều trùng với chính nó khi quay đúng một góc ở tâm.`,
    pit: R`Nhầm chiều quay hoặc đếm sai số đỉnh đi qua. Phải chia góc quay cho góc ở tâm của một cạnh để biết đỉnh đi qua mấy vị trí.`,
  },
  "pt-tich": {
    why: R`Một tích bằng $0$ thì ít nhất một thừa số bằng $0$, vì tích của hai số khác $0$ thì khác $0$. Do đó chỉ cần cho từng thừa số bằng $0$ rồi giải riêng.`,
    pit: R`Chia hai vế cho $x$ nên mất nghiệm $x=0$. Với $x^2-5x=0$ phải đặt nhân tử chung $x(x-5)=0$, không được chia.`,
  },
  "pt-mau": {
    why: R`Phân thức chỉ có nghĩa khi mẫu khác $0$, nên điều kiện được tìm trước. Khử mẫu có thể sinh ra nghiệm làm mẫu bằng $0$, nên mọi nghiệm phải được đối chiếu với điều kiện.`,
    pit: R`Giải xong và nhận luôn nghiệm mà không đối chiếu điều kiện. Nghiệm làm mẫu bằng $0$ là nghiệm ngoại lai và phải bị loại.`,
  },
  "can-bac-ba": {
    why: R`Hàm số $y=x^3$ luôn tăng và nhận mọi giá trị thực. Vì thế với mỗi số $a$ có đúng một số $x$ thỏa $x^3=a$, kể cả khi $a$ âm.`,
    pit: R`Cho rằng số âm không có căn bậc ba, giống như căn bậc hai. Căn bậc ba của số âm tồn tại và là số âm.`,
  },
  "tu-giac-noi-tiep": {
    why: R`Hai góc đối của tứ giác nội tiếp là hai góc nội tiếp chắn hai cung ghép lại thành cả đường tròn $360^\circ$. Mỗi góc bằng nửa số đo cung bị chắn, nên tổng hai góc bằng $180^\circ$.`,
    pit: R`Cho rằng tứ giác nào cũng nội tiếp được. Hình bình hành không phải hình chữ nhật có hai góc đối bằng nhau và khác $90^\circ$, nên không nội tiếp.`,
  },
  "do-dai-cung": {
    why: R`Cả đường tròn ứng với $360^\circ$ và có chu vi $2\pi R$. Cung $n^\circ$ chiếm $\frac{n}{360}$ đường tròn, nên độ dài cung và diện tích hình quạt lần lượt bằng $\frac{n}{360}$ của chu vi và của diện tích hình tròn.`,
    pit: R`Dùng mẫu $360$ cho độ dài cung. Công thức độ dài cung đã rút gọn số $2$ nên có mẫu $180$, còn diện tích hình quạt có mẫu $360$.`,
  },
  "khong-gian-mau-9": {
    why: R`Liệt kê đầy đủ không gian mẫu bảo đảm không bỏ sót và không đếm trùng kết quả nào. Khi mọi kết quả đồng khả năng, chỉ cần đếm là tính được xác suất.`,
    pit: R`Coi SN và NS là một kết quả. Hai đồng xu phân biệt nên đó là hai kết quả khác nhau của không gian mẫu.`,
  },
  "lai-suat": {
    why: R`Mỗi kỳ, số tiền được nhân với cùng một hệ số $1+r$, vì lãi của kỳ trước cũng sinh lãi. Nhân $n$ lần liên tiếp cho lũy thừa bậc $n$ của hệ số đó.`,
    pit: R`Cộng lãi theo lãi đơn: $100+10+10=120$ thay vì $121$. Lãi kép tính trên cả tiền lãi đã có, nên phải nhân với $1{,}1$ từng kỳ.`,
  },
  "dong-nuoc": {
    why: R`Dòng nước chảy theo chiều xuôi nên giúp ca nô nhanh thêm, và cản khi ngược dòng. Cộng hai phương trình thì vận tốc dòng nước mất đi, còn trừ hai phương trình thì vận tốc riêng mất đi.`,
    pit: R`Dùng vận tốc riêng cho cả hai chiều. Xuôi dòng phải cộng vận tốc dòng nước, ngược dòng phải trừ, nên hai vận tốc thực khác nhau.`,
  },
  "on10-rut-gon": {
    why: R`Rút gọn chỉ đổi cách viết, không đổi giá trị, khi mọi bước chia đều chia cho số khác $0$. Vì vậy phải viết điều kiện xác định trước tiên: nó cho biết được phép chia cho những gì.`,
    pit: R`Tìm được $x$ rồi quên đối chiếu với điều kiện xác định. Giá trị làm mẫu bằng $0$ hoặc làm số dưới căn âm phải bị loại.`,
  },
  "on10-vi-et": {
    why: R`Nếu $x_1$, $x_2$ là hai nghiệm thì $x^2+bx+c=(x-x_1)(x-x_2)$. Nhân vế phải ra và so hệ số, ta được tổng hai nghiệm bằng $-b$ và tích bằng $c$.`,
    pit: R`Giải ra $m$ mà không đối chiếu điều kiện $\Delta\ge 0$, nhận cả giá trị làm phương trình vô nghiệm.`,
  },
  "on10-lap-he": {
    why: R`Mỗi câu trong đề mô tả một quan hệ giữa các đại lượng. Viết quan hệ đó bằng ẩn là chuyển câu chữ thành phương trình, nên nghiệm của hệ chính là các đại lượng cần tìm.`,
    pit: R`Quên điều kiện của ẩn và đơn vị, hoặc trả lời sai đại lượng: đề hỏi vận tốc dòng nước nhưng lại trả lời vận tốc ca nô.`,
  },
  "on10-hinh": {
    why: R`Một tứ giác nội tiếp khi bốn đỉnh cùng cách đều một điểm. Hai góc vuông cùng nhìn một đoạn thẳng thì hai đỉnh đó nằm trên đường tròn nhận đoạn ấy làm đường kính, vì góc nội tiếp chắn nửa đường tròn là góc vuông.`,
    pit: R`Vẽ hình đặc biệt, như tam giác cân hay vuông, rồi dùng tính chất của hình đặc biệt đó cho trường hợp tổng quát.`,
  },
};
