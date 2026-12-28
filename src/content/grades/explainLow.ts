// Generated from content-rust/src/library. Run npm run content:generate.
import type { Explain } from "./explain.ts";

export const EXPLAIN_LOW: Record<string, Explain> = {
  "dem-10": {
    "why": "Mỗi lần đếm tiếp là thêm đúng một vật vào nhóm. Vì vậy số đứng sau luôn hơn số đứng trước một đơn vị.",
    "pit": "Đếm một vật hai lần hoặc bỏ sót một vật. Chạm vào từng vật khi đếm và chỉ đếm mỗi vật một lần."
  },
  "so-sanh": {
    "why": "Đi tiếp trên dãy đếm là thêm vật vào nhóm. Số đứng sau đã được thêm nhiều lần hơn, nên lớn hơn.",
    "pit": "Nhầm chiều dấu $>$ và $<$. Đầu nhọn của dấu luôn chỉ về số bé hơn."
  },
  "cong-10": {
    "why": "Gộp hai nhóm rồi đếm tất cả thì được tổng. Đếm nhóm nào trước cũng ra cùng một số.",
    "pit": "Đếm lại cả số đầu tiên khi đếm tiếp. Bắt đầu từ số lớn hơn rồi đếm thêm số vật của nhóm kia."
  },
  "tru-10": {
    "why": "Bớt đi một nhóm rồi đếm phần còn lại. Gộp lại phần đã bớt thì phải ra đúng số ban đầu.",
    "pit": "Lấy số bé trừ số lớn. Trong phạm vi lớp 1, số bị trừ luôn là số lớn hơn và đứng trước dấu trừ."
  },
  "chuc": {
    "why": "Mười đơn vị gom lại thành một chục. Chữ số bên trái đếm số chục, chữ số bên phải đếm số đơn vị lẻ.",
    "pit": "Đọc ngược hai chữ số, ví dụ coi $34$ là $4$ chục và $3$ đơn vị. Chữ số hàng chục luôn đứng bên trái."
  },
  "so-sanh-chuc": {
    "why": "Một chục bằng mười đơn vị, nhiều hơn mọi số đơn vị lẻ từ $0$ đến $9$. Vì vậy hơn một chục là đủ để lớn hơn.",
    "pit": "So sánh hàng đơn vị trước, rồi kết luận $29>31$ vì $9>1$. Phải so hàng chục trước."
  },
  "cong-khong-nho": {
    "why": "Chục cộng với chục, đơn vị cộng với đơn vị. Khi hàng đơn vị không vượt quá $9$ thì không có chục mới để nhớ.",
    "pit": "Đặt hai số lệch cột, cộng chữ số hàng chục với chữ số hàng đơn vị. Viết các hàng thẳng cột với nhau."
  },
  "tru-khong-nho": {
    "why": "Chục trừ chục, đơn vị trừ đơn vị. Khi hàng đơn vị đủ để trừ thì không cần mượn một chục.",
    "pit": "Lấy chữ số nhỏ trừ chữ số lớn ở một hàng mà không để ý số nào bị trừ. Luôn lấy chữ số của số bị trừ trừ đi."
  },
  "hinh-quen": {
    "why": "Mỗi hình được nhận ra bằng số cạnh của nó. Hình tròn không có cạnh thẳng nào.",
    "pit": "Gọi mọi hình có bốn cạnh là hình vuông. Hình vuông có bốn cạnh bằng nhau, hình chữ nhật thì không cần."
  },
  "do-cm": {
    "why": "Hai số đo cùng một đơn vị xentimét thì cộng hoặc trừ trực tiếp được, giống như cộng trừ số.",
    "pit": "Đặt đầu vật lệch khỏi vạch $0$ của thước, nên đọc dư hoặc thiếu. Luôn đặt một đầu vật đúng vạch $0$."
  },
  "xem-gio": {
    "why": "Kim giờ đi từ số này sang số kế tiếp đúng trong một giờ. Từ $2$ giờ đến $5$ giờ kim giờ đi qua ba khoảng.",
    "pit": "Đọc nhầm kim phút thành kim giờ. Kim giờ là kim ngắn, kim phút là kim dài."
  },
  "xem-lich": {
    "why": "Các ngày trong tháng được đếm liên tiếp. Phần đã qua cộng phần còn lại bằng số ngày của cả tháng.",
    "pit": "Cho mọi tháng đều có $30$ ngày. Xem lịch để biết tháng đó có $28$, $29$, $30$ hay $31$ ngày."
  },
  "cong-nho": {
    "why": "Mười đơn vị gộp lại thành một chục. Vì vậy khi tổng hàng đơn vị từ $10$ trở lên thì một chục được chuyển sang hàng chục.",
    "pit": "Quên cộng số nhớ vào hàng chục. Ghi số nhớ nhỏ phía trên hàng chục ngay khi cộng xong hàng đơn vị."
  },
  "tru-nho": {
    "why": "Mượn một chục là đổi một chục thành mười đơn vị. Giá trị của số bị trừ không đổi, chỉ cách viết thay đổi.",
    "pit": "Mượn rồi nhưng quên bớt một ở hàng chục. Hàng chục của số bị trừ phải giảm đi một sau khi cho mượn."
  },
  "bang-nhan": {
    "why": "Phép nhân gọn cách viết phép cộng lặp lại: $5\\times 4$ là cộng bốn số $5$. Vì vậy bảng nhân lập được bằng cách cộng thêm.",
    "pit": "Nhầm phép nhân với phép cộng, viết $5\\times 4=9$. Nhân là cộng lặp lại, không phải cộng hai số."
  },
  "bang-chia": {
    "why": "Chia là tìm thừa số còn thiếu trong một phép nhân. Vì $4\\times 5=20$ nên $20:4=5$.",
    "pit": "Đảo vị trí số bị chia và số chia. Số bị chia là số được chia ra, luôn đứng trước dấu hai chấm."
  },
  "tram": {
    "why": "Mười chục gom lại thành một trăm. Mỗi chữ số có giá trị theo hàng nó đứng.",
    "pit": "Quên viết chữ số $0$ ở hàng không có giá trị, như viết $2$ trăm $6$ đơn vị thành $26$ thay vì $206$."
  },
  "so-sanh-tram": {
    "why": "Một trăm lớn hơn mọi số chỉ gồm chục và đơn vị. Vì vậy hàng trăm quyết định trước.",
    "pit": "So sánh chữ số đầu tiên của hai số có số chữ số khác nhau. Số có nhiều chữ số hơn thì lớn hơn."
  },
  "gap-khuc": {
    "why": "Đi dọc đường gấp khúc là đi lần lượt qua từng đoạn. Quãng đi được bằng tổng độ dài các đoạn.",
    "pit": "Đo khoảng cách thẳng giữa hai đầu mút thay vì cộng các đoạn. Đường gấp khúc dài hơn đoạn thẳng nối hai đầu."
  },
  "met-cm": {
    "why": "Một mét chứa đúng một trăm xentimét. Đổi sang đơn vị nhỏ hơn thì số đo lớn hơn, nên nhân với $100$.",
    "pit": "Nhân khi phải chia. Đổi từ xentimét ra mét thì số đo nhỏ đi, nên chia cho $100$."
  },
  "so-lon-hon": {
    "why": "Với hai số có hai chữ số, một chục hơn chín đơn vị. Vì vậy chữ số hàng chục quyết định thứ tự nếu hai hàng chục khác nhau.",
    "pit": "Nếu hai hàng chục bằng nhau, cần so sánh tiếp hàng đơn vị trước khi kết luận."
  },
  "kien-tra-dang-nhap": {
    "why": "Miệng rộng của dấu so sánh quay về số lớn hơn. Hai số có cùng giá trị được nối bằng dấu bằng.",
    "pit": "Đọc lại từ trái sang phải sau khi điền dấu. Khi đổi chỗ hai số khác nhau, phải đổi chiều dấu."
  },
  "on-cong-ba-chu": {
    "why": "Khi cộng theo cột, ta cộng các chữ số cùng hàng. Cứ mười đơn vị ở một hàng thì đổi thành một đơn vị của hàng kế bên trái.",
    "pit": "Viết thẳng hàng trăm, chục và đơn vị. Nếu một hàng có tổng từ mười trở lên, nhớ cộng phần đã đổi vào hàng kế tiếp."
  },
  "tong-hai-o-3": {
    "why": "Hai ô ghi số cây của hai tổ khác nhau. Cộng số cây trong hai ô sẽ cho biết cả hai tổ trồng được bao nhiêu cây.",
    "pit": "Đọc tên tổ và đơn vị trước khi chọn hai ô. Tránh cộng thêm ô tổng vì ô đó đã tính cả hai tổ."
  },
  "doc-100000": {
    "why": "Mỗi hàng lớn gấp mười hàng bên phải nó. Đọc theo nhóm từ trái sang phải cho biết giá trị của từng chữ số.",
    "pit": "Bỏ quên chữ số $0$ ở giữa, như viết ba mươi nghìn không trăm linh năm thành $3005$."
  },
  "lam-tron-3": {
    "why": "Làm tròn đến số tròn gần nhất. Nếu chữ số ngay bên phải từ $5$ trở lên, ta đã đến hoặc qua điểm giữa nên làm tròn lên.",
    "pit": "Nhìn chữ số của chính hàng làm tròn thay vì chữ số ngay bên phải nó."
  },
  "so-la-ma": {
    "why": "Viết số La Mã theo từng phần cộng lại. Chữ nhỏ đứng trước chữ lớn được trừ để viết gọn, như $IV=5-1$.",
    "pit": "Viết bốn chữ giống nhau liền nhau, như $IIII$. Số $4$ viết là $IV$, số $9$ viết là $IX$."
  },
  "nhan-hai-chu": {
    "why": "Nhân một số có hai chữ số là nhân lần lượt phần chục và phần đơn vị, rồi cộng hai tích lại.",
    "pit": "Quên cộng số nhớ sau khi nhân hàng chục. Ghi số nhớ lên trên và cộng ngay khi nhân xong hàng chục."
  },
  "chia-du": {
    "why": "Chia có dư là chia đều càng nhiều càng tốt. Phần còn lại không đủ chia thêm một lần nữa nên nhỏ hơn số chia.",
    "pit": "Để số dư lớn hơn hoặc bằng số chia. Khi đó thương còn tăng thêm được ít nhất một."
  },
  "phan-nho": {
    "why": "Chia một số thành các phần bằng nhau rồi lấy một phần. Số phần bằng nhau chính là số chia.",
    "pit": "Đừng nhân với ba để tìm một phần ba. Chia $12$ thành ba phần bằng nhau, mỗi phần có $4$ đơn vị."
  },
  "phan-lon": {
    "why": "Càng chia thành nhiều phần bằng nhau thì mỗi phần càng nhỏ. Một phần chín của một số là số đó chia cho chín.",
    "pit": "Khi chia cùng một chiếc bánh thành các phần bằng nhau, chia chín phần thì mỗi phần nhỏ hơn khi chia năm phần."
  },
  "don-vi-do": {
    "why": "Một mét bằng mười đềximét. Mỗi đềximét lại bằng mười xentimét nên một mét bằng một trăm xentimét.",
    "pit": "Cộng hai số đo khác đơn vị mà không đổi trước, như cộng mét với xentimét."
  },
  "chu-vi-3": {
    "why": "Đi hết một vòng quanh hình chữ nhật là đi qua hai cạnh dài và hai cạnh ngắn. Nửa vòng gồm một dài một rộng.",
    "pit": "Nhân chiều dài với chiều rộng sẽ ra diện tích. Để tính chu vi, cộng độ dài bốn cạnh theo công thức $(a+b)\\times 2$."
  },
  "trung-diem": {
    "why": "Trung điểm cắt đoạn thẳng thành hai đoạn bằng nhau. Hai đoạn bằng nhau ghép lại đủ cả đoạn, nên mỗi đoạn bằng một nửa.",
    "pit": "Chọn một điểm nằm trên đoạn nhưng không cách đều hai đầu. Trung điểm phải cách đều hai đầu mút."
  },
  "hinh-tron-3": {
    "why": "Đường kính đi qua tâm, gồm hai bán kính nối liền nhau. Vì vậy đường kính dài gấp đôi bán kính.",
    "pit": "Nhầm đường kính với bán kính. Bán kính đi từ tâm ra đường tròn, đường kính đi xuyên qua tâm."
  },
  "bang-so-lieu": {
    "why": "Mỗi ô của bảng ghi một số liệu riêng. Cộng đủ các ô của một hàng hoặc một cột thì được tổng của hàng hoặc cột đó.",
    "pit": "Đọc nhầm hàng hoặc cột. Dò theo tên hàng và tên cột tới đúng ô cần đọc."
  },
  "chan-chan": {
    "why": "Một việc chắc chắn khi không còn kết quả nào ngược lại, và không thể khi không có kết quả nào thuận.",
    "pit": "Một việc hay xảy ra vẫn có thể không xảy ra. Chỉ cần có một trường hợp ngoại lệ thì sự việc ấy chưa chắc chắn."
  },
  "so-kha-nang": {
    "why": "Khi mỗi viên đều có cơ hội được rút như nhau, việc có nhiều viên thuận hơn thì có nhiều cách xảy ra hơn.",
    "pit": "Kết luận việc nhiều khả năng hơn chắc chắn sẽ xảy ra. Nhiều khả năng hơn vẫn chỉ là có thể."
  },
  "doc-trieu": {
    "why": "Các chữ số được chia thành lớp, mỗi lớp ba hàng. Đọc từng lớp kèm tên lớp thì đọc được số lớn.",
    "pit": "Tách nhóm ba chữ số từ trái sang phải. Phải tách từ hàng đơn vị, tức từ phải sang trái."
  },
  "so-sanh-trieu": {
    "why": "Một đơn vị của lớp lớn hơn lớn hơn mọi giá trị của các lớp nhỏ hơn cộng lại. Vì vậy lớp lớn nhất khác nhau quyết định.",
    "pit": "So sánh hai số có số chữ số khác nhau bằng chữ số đầu. Số có nhiều chữ số hơn thì lớn hơn."
  },
  "phan-bang": {
    "why": "Nhân tử và mẫu với cùng một số là chia mỗi phần thành nhiều phần nhỏ hơn. Lượng được lấy không thay đổi.",
    "pit": "Chỉ nhân tử hoặc chỉ nhân mẫu. Phải nhân cả tử và mẫu với cùng một số khác không."
  },
  "so-sanh-phan-4": {
    "why": "Cùng mẫu nghĩa là các phần có cùng kích cỡ, nên lấy nhiều phần hơn thì được nhiều hơn. Chia cho một phân số là hỏi chứa được bao nhiêu phần như thế.",
    "pit": "Đảo phân số bị chia thay vì phân số chia. Chỉ đảo phân số đứng sau dấu chia."
  },
  "goc-4": {
    "why": "Góc vuông bằng $90^\\circ$ và góc bẹt bằng $180^\\circ$ là hai mốc. Mỗi góc được xếp loại theo vị trí của nó so với hai mốc đó.",
    "pit": "Đọc số đo trên vòng ngoài thay vì vòng trong của thước đo góc. Chọn vòng có vạch không trùng với cạnh thứ nhất."
  },
  "vuong-song": {
    "why": "Hai cạnh đối của hình bình hành bằng nhau. Vì vậy chu vi bằng hai lần tổng hai cạnh kề nhau.",
    "pit": "Cho rằng hai đường thẳng không cắt nhau trên hình vẽ là song song. Có thể kéo dài chúng thì cắt nhau."
  },
  "trung-binh-4": {
    "why": "Trung bình cộng là chia đều tổng cho mọi giá trị. Nếu mọi giá trị đều bằng trung bình thì tổng vẫn như cũ.",
    "pit": "Chia cho số các giá trị khác nhau thay vì số các giá trị. Giá trị lặp lại vẫn được đếm mỗi lần."
  },
  "bieu-do-cot-4": {
    "why": "Mỗi cột cao đúng bằng số liệu của nhóm đó theo vạch chia. Vì vậy so độ cao là so số liệu.",
    "pit": "Đọc độ cao cột mà không xem mỗi vạch chia ứng với bao nhiêu. Đọc thang chia trên trục trước."
  },
  "nhan-thap-phan": {
    "why": "Mỗi chữ số sau dấu phẩy là một lần chia cho $10$. Nhân hai số thập phân thì số lần chia cho $10$ cộng lại.",
    "pit": "Đặt dấu phẩy của tích thẳng với dấu phẩy của một thừa số. Đếm tổng số chữ số sau dấu phẩy của cả hai thừa số."
  },
  "lam-tron": {
    "why": "Chữ số phần trăm từ $5$ trở lên nghĩa là số đã qua nửa khoảng tới số tròn phần mười kế tiếp, nên gần số đó hơn.",
    "pit": "Làm tròn hai lần liên tiếp, từ phần nghìn lên phần trăm rồi lên phần mười. Chỉ nhìn chữ số ngay sau hàng làm tròn."
  },
  "mot-phan-tram": {
    "why": "Phần trăm là phân số có mẫu $100$. Tìm $p\\%$ của một số là chia số đó thành một trăm phần rồi lấy $p$ phần.",
    "pit": "Nhầm hai bài toán ngược nhau: tìm $p\\%$ của một số thì nhân, còn biết $p\\%$ của số là bao nhiêu thì chia."
  },
  "doi-phan-tram": {
    "why": "Phần trăm là số phần trên một trăm phần. Viết phân số với mẫu $100$ thì tử chính là số phần trăm.",
    "pit": "Viết $\\frac{1}{4}=4\\%$. Phải đổi về mẫu $100$ trước: $\\frac{1}{4}=\\frac{25}{100}=25\\%$."
  },
  "tam-giac-thang": {
    "why": "Hai tam giác giống nhau ghép thành một hình bình hành có cùng đáy và chiều cao. Hình thang ghép với hình thang ngược chiều cũng vậy.",
    "pit": "Quên chia đôi khi tính diện tích tam giác. Đáy nhân chiều cao là diện tích hình bình hành gấp đôi."
  },
  "hinh-tron-5": {
    "why": "Chu vi mọi hình tròn đều bằng đường kính nhân cùng một số, lấy gần đúng là $3{,}14$. Diện tích dùng bán kính nhân bán kính nhân số đó.",
    "pit": "Thay đường kính vào chỗ bán kính khi tính diện tích, ra kết quả gấp bốn lần. Lấy bán kính bằng nửa đường kính trước."
  },
  "hop": {
    "why": "Xếp các khối lập phương đơn vị thành một lớp phủ kín đáy, rồi chồng nhiều lớp đến đủ chiều cao. Số khối bằng dài nhân rộng nhân cao.",
    "pit": "Dùng ba số đo khác đơn vị. Đổi cả ba về cùng một đơn vị trước khi nhân."
  },
  "lap-phuong": {
    "why": "Hình lập phương là hình hộp có ba kích thước bằng nhau. Sáu mặt của nó là sáu hình vuông bằng nhau.",
    "pit": "Nhầm thể tích với diện tích toàn phần. Thể tích nhân cạnh ba lần, diện tích toàn phần là sáu lần diện tích một mặt."
  },
  "ti-so-5": {
    "why": "Hai tỉ số bằng nhau là hai phân số bằng nhau. Quy đồng hai phân số thì tử bằng nhau đúng khi $a\\times d=b\\times c$.",
    "pit": "Đảo thứ tự, viết tỉ số của $a$ và $b$ thành $b:a$. Số được nhắc trước đứng trước dấu hai chấm."
  },
  "ban-do": {
    "why": "Mọi khoảng cách thật đều được thu nhỏ cùng một số lần. Nhân độ dài trên bản đồ với số lần đó thì được độ dài thật.",
    "pit": "Quên đổi đơn vị sau khi nhân. Kết quả đang ở xentimét, đổi ra kilômét thì chia cho $100\\,000$."
  },
  "chuyen-dong": {
    "why": "Đi đều nghĩa là mỗi giờ đi được cùng một quãng bằng vận tốc. Số giờ nhân quãng mỗi giờ bằng cả quãng đường.",
    "pit": "Dùng vận tốc theo kilômét mỗi giờ với thời gian tính bằng phút. Đổi thời gian ra giờ trước."
  },
  "doi-gio": {
    "why": "Mỗi giờ có $60$ phút. Số giờ nhân $60$ là số phút của phần giờ, rồi cộng thêm số phút lẻ.",
    "pit": "Coi $1{,}5$ giờ là $1$ giờ $50$ phút. Thực ra $0{,}5$ giờ là $30$ phút."
  },
  "khoang-gio": {
    "why": "Khoảng thời gian là phần nằm giữa hai mốc. Trừ mốc đầu khỏi mốc cuối sau khi cả hai cùng đơn vị.",
    "pit": "Trừ số phút như số thập phân, mượn $100$ thay vì $60$. Khi mượn một giờ thì được $60$ phút."
  },
  "quat-5": {
    "why": "Cả hình tròn là cả nhóm. Một phần của nhóm thì chiếm đúng phần đó của $360^\\circ$.",
    "pit": "Lấy số phần trăm làm số đo góc, như $25\\%$ thành $25^\\circ$. Phải nhân với $360^\\circ$: $25\\%$ là $90^\\circ$."
  },
  "doc-quat": {
    "why": "Quạt chiếm bao nhiêu phần của $360^\\circ$ thì nhóm đó chiếm bấy nhiêu phần của cả nhóm số liệu.",
    "pit": "Chia cho $100$ thay vì $360$ khi đề cho số đo góc. Số đo góc so với $360^\\circ$, phần trăm mới so với $100$."
  },
  "thu-tu-tinh": {
    "why": "Nhân là cách viết gọn của một phép cộng lặp, nên nó được gộp lại thành một số trước. Ví dụ $2+3\\times 4$ là $2$ cộng với ba số $4$.",
    "pit": "Tính từ trái sang phải bất kể phép tính, như $2+3\\times 4=20$. Nhân trước cộng sau cho $14$."
  },
  "luy-thua": {
    "why": "Lũy thừa là cách viết gọn tích của nhiều thừa số bằng nhau. Số mũ đếm số thừa số, nên $2^5$ có năm thừa số $2$.",
    "pit": "Nhân cơ số với số mũ, như $2^5=10$. Đúng là $2^5=2\\cdot2\\cdot2\\cdot2\\cdot2=32$."
  },
  "ucln": {
    "why": "Một ước chung phải xuất hiện trong phân tích của cả hai số, nên ước chung lớn nhất lấy các thừa số chung với số mũ nhỏ nhất. Bội chung nhỏ nhất lấy mọi thừa số với số mũ lớn nhất.",
    "pit": "Lấy tích hai số làm bội chung nhỏ nhất. Tích đó là một bội chung nhưng chỉ nhỏ nhất khi hai số không có ước chung lớn hơn một."
  },
  "so-nguyen-to": {
    "why": "Một hợp số có ước nằm giữa một và chính nó, nên tách được thành tích hai số nhỏ hơn. Tách mãi thì đến các số nguyên tố.",
    "pit": "Cho rằng $1$ là số nguyên tố. Số $1$ chỉ có một ước dương nên không phải số nguyên tố, cũng không phải hợp số."
  },
  "cong-tru-nguyen": {
    "why": "Trên trục số, cộng một số âm là đi về bên trái. Tích hai số âm dương vì đổi dấu hai lần thì quay về dấu dương.",
    "pit": "Cho rằng tích hai số âm là số âm, như $(-2)\\cdot(-3)=-6$. Hai thừa số cùng dấu thì tích dương: $6$."
  },
  "tri-tuyet-doi": {
    "why": "Trị tuyệt đối đo khoảng cách tới số không. Khoảng cách không bao giờ âm, nên trị tuyệt đối không âm.",
    "pit": "So sánh số âm theo trị tuyệt đối, kết luận $-7>-3$. Trên trục số, $-7$ nằm bên trái $-3$ nên nhỏ hơn."
  },
  "phan-am": {
    "why": "Phân số âm nằm đối xứng với phân số dương qua số không. Cộng một phân số âm là đi về bên trái một đoạn bằng trị tuyệt đối của nó.",
    "pit": "Đặt dấu trừ ở cả tử và mẫu rồi giữ kết quả âm. Ví dụ $\\frac{-2}{-3}$ là một phân số dương."
  },
  "hon-so": {
    "why": "Hỗn số là tổng của phần nguyên và phần phân số. Đổi phần nguyên sang cùng mẫu rồi cộng thì được một phân số.",
    "pit": "Đổi $2\\frac{1}{3}$ thành $\\frac{2\\cdot 1}{3}$. Đúng là $\\frac{2\\cdot 3+1}{3}=\\frac{7}{3}$."
  },
  "thap-phan-am": {
    "why": "Số thập phân âm cũng là số đối của một số thập phân dương. Vì vậy các quy tắc dấu của số nguyên vẫn dùng được.",
    "pit": "So sánh $-0{,}5$ và $-0{,}3$ theo phần thập phân, kết luận $-0{,}5$ lớn hơn. Trên trục số, $-0{,}5$ ở bên trái nên nhỏ hơn."
  },
  "uoc-luong": {
    "why": "Làm tròn mỗi số chỉ thay đổi nó một chút, nên kết quả trên số đã làm tròn chỉ lệch một chút khỏi kết quả đúng.",
    "pit": "Dùng kết quả ước lượng làm đáp số đúng. Ước lượng chỉ để kiểm tra xem đáp số có hợp lý hay không."
  },
  "ti-so-phan-tram": {
    "why": "Phần trăm là phân số có mẫu $100$. Nhân $\\frac{a}{b}$ với $100\\%$ là viết lại tỉ số đó với mẫu $100$.",
    "pit": "Chia ngược, tính $\\frac{b}{a}$ thay vì $\\frac{a}{b}$. Số được so sánh đứng ở tử, số làm mốc đứng ở mẫu."
  },
  "so-sanh-ti-so": {
    "why": "Hai tỉ số có mẫu khác nhau khó so trực tiếp. Đổi cả hai về phần trăm là đưa về cùng mẫu một trăm.",
    "pit": "So sánh hai số lượng thay vì hai tỉ số. Nhóm có số lượng lớn hơn chưa chắc có tỉ lệ lớn hơn."
  },
  "so-do-goc": {
    "why": "Hai góc kề nhau ghép lại không chồng lên nhau, nên số đo của góc lớn bằng tổng số đo hai góc nhỏ.",
    "pit": "Cộng số đo của hai góc không kề nhau. Chỉ cộng khi hai góc có chung đỉnh, chung một cạnh và nằm hai bên cạnh đó."
  },
  "hinh-deu": {
    "why": "Một trục đối xứng gấp hình trùng khít lên chính nó. Hình đều có nhiều cách gấp như vậy vì mọi cạnh và mọi góc bằng nhau.",
    "pit": "Cho rằng đường chéo của hình chữ nhật là trục đối xứng. Gấp theo đường chéo thì hai nửa không trùng nhau."
  },
  "diem-duong": {
    "why": "Đường thẳng kéo dài mãi về hai phía, tia chỉ về một phía, đoạn thẳng dừng ở hai đầu. Gốc của tia là chỗ nó bắt đầu.",
    "pit": "Coi tia $Ox$ và tia $xO$ là một. Tia được gọi tên bằng gốc đứng trước, nên phải viết đúng thứ tự."
  },
  "hinh-hop-6": {
    "why": "Hình lập phương có sáu mặt là sáu hình vuông bằng nhau. Diện tích toàn phần bằng sáu lần diện tích một mặt.",
    "pit": "Đếm mỗi cạnh nhiều lần khi đếm theo từng mặt. Mỗi cạnh nằm trên đúng hai mặt."
  },
  "thu-thap": {
    "why": "Mỗi quan sát được ghi đúng một lần vào một nhóm. Vì vậy cộng các lần đếm của mọi nhóm thì được cỡ mẫu.",
    "pit": "Ghi trùng hoặc bỏ sót một quan sát. Kiểm tra lại: tổng các lần đếm phải bằng số quan sát."
  },
  "bieu-dien-6": {
    "why": "Mỗi cột biểu diễn số lần của một giá trị. Cộng độ cao các cột thì đếm lại được mọi lần đã ghi.",
    "pit": "Đọc cột nào cao nhất là giá trị lớn nhất. Cột cao nhất là giá trị gặp nhiều lần nhất, không phải giá trị lớn nhất."
  },
  "xs-thuc-nghiem": {
    "why": "Mỗi lần thử ghi lại việc đó có xảy ra hay không. Tỉ lệ số lần xảy ra cho biết việc đó thường xảy ra đến đâu.",
    "pit": "Coi xác suất thực nghiệm từ vài lần thử là giá trị cố định. Thử thêm thì con số này có thể thay đổi."
  },
  "doi-the": {
    "why": "Số thẻ đã dùng và số thẻ còn lại gộp thành số thẻ lúc đầu.",
    "pit": "Thẻ đã đổi quà không thể dùng thêm lần nữa."
  },
  "tiet-kiem": {
    "why": "Tiền đã có cộng với phần còn thiếu vừa bằng giá sách.",
    "pit": "Phần còn thiếu khác với toàn bộ giá sách."
  },
  "tien-thua": {
    "why": "Tiền mua hàng và tiền thừa cộng lại bằng số tiền đã đưa.",
    "pit": "Chỉ trừ giá một món sẽ làm tiền thừa nhiều hơn thực tế."
  },
  "chia-quy": {
    "why": "Mẫu số cho biết số phần bằng nhau của cả quỹ. Tử số đếm số phần được chọn.",
    "pit": "Mỗi phần phải có cùng giá trị. Mẫu số phải lớn hơn không trong bài này."
  },
  "giam-gia": {
    "why": "Giá gốc gồm phần được giảm và phần phải trả. Hai phần cộng lại bằng 100% giá gốc.",
    "pit": "Đọc kỹ đề hỏi số tiền giảm hay số tiền phải trả."
  },
  "don-gia": {
    "why": "Nhân đơn giá với khối lượng ban đầu sẽ thu lại giá gói.",
    "pit": "Gói có giá thấp hơn vẫn có thể đắt hơn tính trên mỗi ki-lô-gam."
  },
  "gom-the": {
    "why": "Hai nhóm thẻ riêng biệt gộp lại có số thẻ bằng tổng của hai nhóm.",
    "pit": "Chỉ đếm mỗi thẻ một lần khi gộp."
  },
  "gio-hang": {
    "why": "Tổng tiền gồm giá của cả hai món khi không có phụ phí hay giảm giá.",
    "pit": "Đọc kỹ giá từng món và dùng cùng đơn vị tiền."
  },
  "chia-deu": {
    "why": "Cộng các phần bằng nhau sẽ thu lại toàn bộ tiền vật liệu.",
    "pit": "Chia cho số người cùng góp, kể cả người đã ứng tiền."
  },
  "doanh-thu-quay": {
    "why": "Khi giá không đổi, mỗi cuốn bán thêm làm doanh thu tăng đúng bằng giá một cuốn.",
    "pit": "Chỉ tính số cuốn đã bán, không tính hàng còn trên kệ."
  },
  "ti-le-chi": {
    "why": "Chia khoản chi cho tổng quỹ dương rồi nhân với 100 để biểu diễn theo phần trăm.",
    "pit": "Mẫu số là quỹ ban đầu, không phải số tiền còn lại."
  },
  "so-du-quy": {
    "why": "Một khoản chi làm số dư giảm đúng bằng số tiền đã chi.",
    "pit": "Thay đổi âm cho biết quỹ giảm, chưa đủ để kết luận số dư cuối kỳ âm."
  },
  "hoc-may-1": {
    "why": "Bớt số thẻ ghi 0 khỏi cả nhóm. Mỗi thẻ còn lại đều ghi số 1.",
    "pit": "Đừng cộng các số 0 để đếm thẻ ghi 0. Hãy chạm vào từng thẻ."
  },
  "hoc-may-2": {
    "why": "Đếm các thẻ từ 1 đến mốc trước. Lấy tổng số thẻ trừ số thẻ bên trái.",
    "pit": "Thẻ đúng bằng mốc vẫn nằm bên trái."
  },
  "hoc-may-3": {
    "why": "Trừ vị trí nhỏ khỏi vị trí lớn cho từng nhà. So sánh hai khoảng cách rồi chọn số nhỏ hơn.",
    "pit": "Nhà có số nhỏ hơn chưa chắc gần hơn."
  },
  "hoc-may-4": {
    "why": "Cộng cả ba vị trí trong cùng nhóm. Chia tổng cho đúng số điểm đã cộng.",
    "pit": "Đừng lấy trung bình của riêng hai điểm ngoài cùng."
  },
  "hoc-may-5": {
    "why": "Lấy số lần đúng chia cho tổng số lần thử. Nhân tỉ số với 100 để đổi sang phần trăm.",
    "pit": "Đừng chỉ đếm những lần máy đoán đúng nhãn dương."
  },
  "hoc-may-6": {
    "why": "Viết nhiệt độ thật trước dấu trừ. Trừ số âm tương đương cộng số đối của nó.",
    "pit": "Lấy khoảng cách sẽ làm mất dấu của phần dư."
  },
  "hoc-may-tiep-1": {
    "why": "Ghép mỗi phiếu vàng với đúng một phiếu xanh. Mỗi đôi bỏ đi một phiếu mỗi bên nên số hơn kém vẫn giữ nguyên.",
    "pit": "Số phiếu chênh lệch có thể nhỏ hơn số phiếu xanh."
  },
  "hoc-may-tiep-2": {
    "why": "Đếm số ô của một hàng rồi cộng lại cho đủ số hàng. Phép nhân viết gọn phép cộng các nhóm bằng nhau.",
    "pit": "Đếm cả ô tối vì chúng cũng là một phần của ảnh."
  },
  "hoc-may-tiep-3": {
    "why": "Từ số hình đã chọn, bớt đi số hình chó. Hai nhóm không trùng nhau và gộp lại vừa đủ số hình đã chọn.",
    "pit": "Một hình ở xa hơn không được bỏ thêm phiếu dù trông rất giống."
  },
  "hoc-may-tiep-4": {
    "why": "Nhân trung bình cũ với 3 để lấy tổng cũ. Chia tổng mới cho 4 vì bốn điểm có vai trò ngang nhau.",
    "pit": "Lấy trung bình của tâm cũ và điểm mới sẽ cho riêng điểm mới quá nhiều trọng lượng."
  },
  "hoc-may-tiep-5": {
    "why": "Lấy số lần dự đoán trừ số lần đúng để tìm số lần sai. Chia số sai cho tổng số lần rồi nhân 100.",
    "pit": "Mẫu số phải gồm cả những lần đúng."
  },
  "hoc-may-tiep-6": {
    "why": "Viết số bên phải trước dấu trừ. Dấu âm cho biết bên trái có nhiều ô sáng hơn. Hai tổng bằng nhau cho kết quả 0.",
    "pit": "Kết quả 0 vẫn có thể đi cùng một cột giữa rất sáng."
  },
  "cong-tru-100000": {
    "why": "Mỗi hàng bên trái có giá trị gấp mười lần hàng bên phải. Vì thế mười đơn vị có thể đổi thành một chục khi cộng hoặc trừ.",
    "pit": "Đặt thẳng các hàng rồi tính từ phải sang trái. Sau khi mượn một chục, nhớ bớt một ở hàng chục."
  },
  "bieu-thuc-3": {
    "why": "Trong phép tính $24+6\\times 3$, tích cho biết số đồ vật trong ba nhóm bằng nhau. Tính số đó trước rồi mới cộng thêm $24$.",
    "pit": "Tìm dấu ngoặc trước. Nếu không có dấu ngoặc, làm nhân và chia trước cộng và trừ."
  },
  "nhan-chia-100000": {
    "why": "Có thể tách số theo từng hàng rồi nhân từng phần với cùng một số. Cộng các phần lại cho đúng kết quả của phép nhân.",
    "pit": "Khi chia, sau khi thương đã có chữ số đầu tiên, nếu hạ một chữ số mà vẫn chưa đủ chia thì viết $0$ vào thương rồi mới hạ tiếp."
  },
  "dien-tich-3": {
    "why": "Mỗi hàng ô vuông có số ô bằng số đo chiều dài. Số hàng bằng số đo chiều rộng nên nhân hai số đo sẽ đếm đủ các ô.",
    "pit": "Đổi hai cạnh về cùng đơn vị trước khi tính. Diện tích đo bằng đơn vị vuông, còn chu vi đo bằng đơn vị độ dài."
  },
  "thoi-gian-3": {
    "why": "Chia khoảng thời gian thành hai đoạn ở mốc giờ tròn rồi cộng số phút của từng đoạn sẽ cho thời gian đã trôi qua.",
    "pit": "Một giờ có sáu mươi phút. Khi qua giờ mới, đếm đến mốc giờ tròn rồi đếm tiếp."
  },
  "khoi-luong-3": {
    "why": "Một kilôgam bằng một nghìn gam. Đổi từng túi sang gam giúp ta cộng các khối lượng theo cùng một đơn vị.",
    "pit": "Đọc kĩ đơn vị trên từng túi. Hai kilôgam là hai nghìn gam trước khi cộng thêm số gam của túi kia."
  },
  "dung-tich-3": {
    "why": "Một lít bằng một nghìn mililít. Lấy số mililít ban đầu trừ số đã rót ra sẽ được lượng nước còn lại.",
    "pit": "Cần đổi lít sang mililít trước khi trừ và ghi đúng đơn vị mà đề bài hỏi."
  },
  "goc-vuong-3": {
    "why": "Đặt đỉnh góc vuông của ê ke vào đỉnh góc cần kiểm tra. Nếu hai cạnh tương ứng trùng nhau thì góc đó là góc vuông.",
    "pit": "Xoay ê ke để một cạnh trùng trước rồi kiểm tra cạnh kia. Góc vuông vẫn giữ nguyên khi xoay hình."
  },
  "on-tru-ba-chu": {
    "why": "Trừ theo từng hàng cho biết còn bao nhiêu trăm, chục và đơn vị. Cộng hiệu với số trừ sẽ được số ban đầu.",
    "pit": "Nếu hàng đơn vị không đủ để trừ, đổi một chục thành mười đơn vị rồi giảm hàng chục đi một."
  },
  "so-sanh-hieu": {
    "why": "Bỏ đi phần bằng nhau của hai nhóm thì phần dư ở nhóm lớn chính là phần chênh lệch.",
    "pit": "Xác định số lớn và số bé. Lấy số lớn trừ số bé rồi thử lại bằng phép cộng."
  },
  "tim-phan-con-lai": {
    "why": "Số quả ban đầu gồm số đã bán và số còn trong giỏ. Bớt số đã bán sẽ được số còn lại.",
    "pit": "Đọc xem đề hỏi số ban đầu hay số còn lại. Cộng số còn lại với số đã bán để tự kiểm tra."
  },
  "tien-viet-3": {
    "why": "Tiền đưa bằng tổng tiền mua hàng cộng tiền trả lại. Vì vậy cần tính tiền của tất cả các món trước khi tìm tiền thừa.",
    "pit": "Kiểm tra xem đã tính đủ từng món chưa. Ghi các giá tiền cùng đơn vị đồng trước khi cộng."
  },
  "hai-buoc-3": {
    "why": "Sau mỗi lần thêm hoặc bớt, số sách trong thư viện thay đổi. Kết quả của bước đầu là số sách để dùng ở bước sau.",
    "pit": "Ghi rõ số sách sau khi nhận thêm rồi mới trừ số cho mượn. Đọc lại câu hỏi trước khi ghi đáp số."
  },
  "chenh-lech-so-lieu": {
    "why": "Hiệu của hai số liệu cho biết nhóm lớn hơn có thêm bao nhiêu so với nhóm bé hơn.",
    "pit": "Đối chiếu đúng hàng và cột trong bảng. Khi hỏi chênh lệch, lấy số lớn trừ số bé."
  }
};
