/**
 * Bài viết có sẵn của Bàn Toán: câu chuyện lịch sử toán học gắn với nội dung trong app và bài
 * phân tích dạng đề, lỗi hay gặp. Văn bản thuần, đoạn cách nhau một dòng trống; số liệu được kiểm
 * trong readings.test.ts. Blog.tsx đặt các bài này lên đầu danh sách. Bài của bạn đọc đi qua /api/blog, không nằm ở đây.
 */
import { economics } from "./economics.ts";
import { essays } from "./essays.ts";
import { guides } from "./guides.ts";
import { quantResearch } from "./quantResearch.ts";

type Pair = [vi: string, en: string];
export type Reading = { id: string; title: Pair; body: Pair };

/** Bài mới, hiện trước các bài cũ. Bài làm quen với app (guides.ts), nghiên cứu định lượng (quantResearch.ts), bài luận (essays.ts), rồi bài kinh tế (economics.ts). */
export const extra: Reading[] = [
  ...guides,
  ...quantResearch,
  ...essays,
  ...economics,
  {
    id: "bi-mat-qua-kenh-nghe-len",
    title: ["Hai người lạ làm sao chung một bí mật khi có người nghe lén?", "How can two strangers share a secret while someone listens in?"],
    body: [
      "Năm 1976, Whitfield Diffie và Martin Hellman công bố một ý tưởng nghe như phép thuật: hai người chưa từng gặp nhau có thể thống nhất một khóa bí mật qua một kênh mà ai cũng nghe được.\n\nCách làm dùng lũy thừa theo mô-đun. Cả hai công khai số nguyên tố p = 23 và cơ số g = 5. An giữ bí mật a = 6 và gửi 5⁶ mod 23 = 8. Bình giữ bí mật b = 15 và gửi 5¹⁵ mod 23 = 19. An tính 19⁶ mod 23, Bình tính 8¹⁵ mod 23, và cả hai đều ra 2. Kẻ nghe lén thấy 23, 5, 8, 19 nhưng muốn có 2 thì phải giải bài toán logarit rời rạc, rất khó khi các số dài hàng trăm chữ số.\n\nMột năm sau, năm 1977, Rivest, Shamir và Adleman công bố hệ RSA dựa trên việc phân tích một số lớn ra thừa số nguyên tố là rất chậm. Về sau người ta còn biết rằng Clifford Cocks ở cơ quan tình báo Anh đã nghĩ ra ý tưởng tương tự từ năm 1973, nhưng mãi đến năm 1997 mới được công bố. Bạn có thể tự thử với số nhỏ trong chuyên đề An ninh mạng ở môn Thuật toán.",
      "In 1976 Whitfield Diffie and Martin Hellman published an idea that sounds like magic: two people who have never met can agree on a secret key over a channel anyone can hear.\n\nIt uses powers modulo a prime. Both publish the prime p = 23 and the base g = 5. An keeps a = 6 secret and sends 5⁶ mod 23 = 8. Binh keeps b = 15 secret and sends 5¹⁵ mod 23 = 19. An computes 19⁶ mod 23, Binh computes 8¹⁵ mod 23, and both get 2. An eavesdropper sees 23, 5, 8 and 19, but to get 2 must solve a discrete logarithm, which is very hard when the numbers have hundreds of digits.\n\nA year later, in 1977, Rivest, Shamir and Adleman published RSA, which rests on how slow it is to factor a large number into primes. It later emerged that Clifford Cocks at British intelligence had found a similar idea in 1973, though it was only made public in 1997. You can try it with small numbers in the Cybersecurity topics under Algorithms.",
    ],
  },
  {
    id: "al-kindi-dem-chu",
    title: ["Phá mật mã bằng cách đếm chữ: phát minh của Al-Kindi", "Breaking codes by counting letters: Al-Kindi's discovery"],
    body: [
      "Mật mã Caesar thay mỗi chữ bằng chữ đứng sau nó vài vị trí. Trong nhiều thế kỉ, các mật mã thay chữ như thế được coi là khó phá. Vào thế kỉ thứ chín, nhà bác học Al-Kindi ở Baghdad viết một chuyên luận mô tả cách phá chúng, và đó là mô tả sớm nhất về phân tích tần suất mà ta còn biết.\n\nÝ tưởng rất đơn giản: trong một ngôn ngữ, có chữ xuất hiện nhiều, có chữ hiếm. Trong tiếng Anh, E chiếm khoảng 12,7% số chữ cái. Nếu bản mã có chữ H xuất hiện nhiều nhất, rất có thể H là ảnh của E, nên khóa dịch là 7 − 4 = 3, và KHOOR được giải thành HELLO.\n\nBài học vẫn đúng đến hôm nay: một cách mã hóa an toàn không được để lộ quy luật thống kê của bản rõ. Bạn có thể gõ một câu tiếng Anh vào phòng thử Caesar ở môn Thuật toán để xem biểu đồ tần suất tự đoán ra khóa.",
      "The Caesar cipher replaces each letter with one a few places further along. For centuries such substitution ciphers were thought hard to break. In the ninth century the Baghdad scholar Al-Kindi wrote a treatise describing how to break them, the earliest known account of frequency analysis.\n\nThe idea is simple: in any language some letters are common and some rare. In English, E makes up about 12.7% of letters. If H is the most common letter in a ciphertext, H is probably the image of E, so the shift is 7 − 4 = 3 and KHOOR decodes to HELLO.\n\nThe lesson still holds: secure encryption must not leak the statistical patterns of the plaintext. Type an English sentence into the Caesar lab under Algorithms and watch the frequency chart guess the key.",
    ],
  },
  {
    id: "modigliani-miller",
    title: ["Vay thêm nợ có làm công ty đáng giá hơn không? Câu chuyện Modigliani–Miller", "Does borrowing make a company worth more? The Modigliani–Miller story"],
    body: [
      "Năm 1958, hai nhà kinh tế Franco Modigliani và Merton Miller đưa ra một kết luận gây tranh cãi: trong một thị trường lí tưởng, không thuế, không chi phí phá sản, giá trị doanh nghiệp không phụ thuộc vào việc nó vay nhiều hay ít.\n\nLập luận của họ dựa trên đòn bẩy tự tạo. Hai công ty giống hệt nhau, mỗi năm lãi trước thuế và lãi vay 150. Công ty U không nợ, vốn cổ phần 1000. Công ty L nợ 500 với lãi 10%. Nhà đầu tư muốn dòng tiền như 10% cổ phần L có thể mua 10% cổ phần U giá 100 rồi tự vay 50: bỏ ra 50, nhận 15 − 5 = 10 mỗi năm, y như cầm cổ phần L. Vì hai cách cho cùng dòng tiền nên phải cùng giá.\n\nKhi có thuế, lãi vay được trừ trước thuế nên nợ tạo ra lá chắn thuế, và câu chuyện thay đổi. Modigliani nhận giải Nobel kinh tế năm 1985, Miller năm 1990. Các phép tính chi tiết có trong mục Cấu trúc vốn ở phần Khoa học.",
      "In 1958 the economists Franco Modigliani and Merton Miller reached a controversial conclusion: in an ideal market with no taxes and no bankruptcy costs, a firm's value does not depend on how much it borrows.\n\nTheir argument rests on homemade leverage. Two identical firms each earn 150 a year before interest and taxes. Firm U has no debt and equity of 1000. Firm L owes 500 at 10%. An investor who wants the cash flow of 10% of L's shares can buy 10% of U for 100 and borrow 50 personally: putting in 50 and receiving 15 − 5 = 10 a year, exactly like holding L. Two ways to get the same cash flow must cost the same.\n\nWith taxes, interest is deducted before tax, so debt creates a tax shield and the story changes. Modigliani won the Nobel Prize in economics in 1985 and Miller in 1990. The detailed calculations are in the Capital structure section under Science.",
    ],
  },
  {
    id: "eratosthenes-do-trai-dat",
    title: ["Đo Trái Đất bằng một cây gậy và một cái giếng", "Measuring the Earth with a stick and a well"],
    body: [
      "Hơn hai nghìn năm trước, Eratosthenes, thủ thư của thư viện Alexandria, nghe kể rằng ở thành Syene, vào trưa ngày hạ chí, ánh nắng chiếu thẳng xuống đáy giếng. Cùng lúc ấy ở Alexandria, một cây gậy cắm thẳng đứng vẫn có bóng.\n\nÔng đo được góc lệch của tia nắng ở Alexandria khoảng 7,2 độ, tức 1/50 vòng tròn, vì 360 : 50 = 7,2. Theo các nguồn cổ, khoảng cách giữa hai thành là 5000 stadion. Nếu tia nắng song song và Trái Đất tròn, thì chu vi Trái Đất gấp 50 lần khoảng cách đó: 50 × 5000 = 250 000 stadion.\n\nKhông ai biết chắc một stadion dài bao nhiêu mét, nên sai số của ông vẫn còn được bàn cãi, nhưng ý tưởng thì rất đẹp: chỉ cần góc so le trong, tỉ lệ và một cây gậy. Ông cũng là người nghĩ ra cách sàng số nguyên tố mà học sinh lớp 6 vẫn học.",
      "More than two thousand years ago Eratosthenes, librarian at Alexandria, heard that in the city of Syene at noon on the summer solstice, sunlight shone straight down a well. At the same moment in Alexandria an upright stick still cast a shadow.\n\nHe found the sun's rays in Alexandria were tilted about 7.2 degrees, which is 1/50 of a full circle, since 360 : 50 = 7.2. Ancient sources put the distance between the cities at 5000 stadia. If the rays are parallel and the Earth is round, its circumference is 50 times that distance: 50 × 5000 = 250 000 stadia.\n\nNobody knows exactly how long a stadion was, so his error is still debated, but the idea is beautiful: alternate angles, a ratio and one stick. He also invented the prime sieve that grade 6 students still learn.",
    ],
  },
  {
    id: "so-khong",
    title: ["Số 0 đến từ đâu?", "Where did zero come from?"],
    body: [
      "Người La Mã viết số mà không có số 0, và nhiều nền văn minh cổ chỉ dùng một khoảng trống hay một kí hiệu giữ chỗ để báo một hàng trống. Coi 0 là một con số thật, có thể cộng trừ nhân chia, là một bước rất lớn.\n\nNăm 628, nhà toán học Ấn Độ Brahmagupta viết ra các quy tắc tính với số 0: một số cộng 0 vẫn bằng chính nó, một số nhân 0 bằng 0. Hệ ghi số mười chữ số có số 0 sau đó truyền sang thế giới Ả Rập, rồi sang châu Âu, và trở thành cách viết số mà ta dùng mỗi ngày.\n\nChỉ có một việc Brahmagupta chưa giải quyết ổn: chia cho 0. Ngày nay ta nói phép chia cho 0 không xác định. Bạn thử giải thích vì sao bằng phép nhân ngược: nếu 5 : 0 bằng một số k nào đó thì k × 0 phải bằng 5.",
      "The Romans wrote numbers with no zero, and many ancient civilisations used only a gap or a placeholder mark for an empty place. Treating 0 as a real number that can be added, subtracted, multiplied and divided was a huge step.\n\nIn 628 the Indian mathematician Brahmagupta wrote down rules for calculating with zero: a number plus 0 is itself, and a number times 0 is 0. The ten-digit system with zero then passed to the Arab world and on to Europe, becoming the way we write numbers every day.\n\nOne thing Brahmagupta did not settle well was dividing by 0. Today we say division by 0 is undefined. Try to explain why using multiplication backwards: if 5 : 0 were some number k, then k × 0 would have to equal 5.",
    ],
  },
  {
    id: "phan-tich-tuong-giao",
    title: ["Phân tích dạng đề: tìm m để phương trình f(x) = m có đúng ba nghiệm", "Exam analysis: find m so that f(x) = m has exactly three solutions"],
    body: [
      "Đây là dạng đề rất hay gặp trong đề thi tốt nghiệp. Ý tưởng cốt lõi: số nghiệm của f(x) = m bằng số giao điểm của đồ thị y = f(x) với đường thẳng nằm ngang y = m. Vì vậy ta không giải phương trình mà đọc bảng biến thiên.\n\nVí dụ f(x) = x³ − 3x. Ta có f'(x) = 3x² − 3 = 0 khi x = −1 hoặc x = 1. Giá trị cực đại f(−1) = 2, giá trị cực tiểu f(1) = −2. Đường ngang y = m cắt đồ thị tại ba điểm khi nó nằm giữa hai giá trị này: −2 < m < 2. Khi m = 2 hoặc m = −2, đường ngang tiếp xúc tại đỉnh nên chỉ còn hai nghiệm.\n\nLỗi hay gặp nhất là lấy luôn dấu bằng, viết −2 ≤ m ≤ 2. Lỗi thứ hai là quên xét giới hạn ở hai đầu khi hàm có tiệm cận. Mẹo: luôn vẽ nhanh bảng biến thiên rồi kéo một cây thước nằm ngang từ dưới lên, đếm số điểm cắt ở từng vùng.",
      "This is one of the most common question types on the graduation exam. The key idea: the number of solutions of f(x) = m equals the number of points where the graph y = f(x) meets the horizontal line y = m. So instead of solving, read the variation table.\n\nTake f(x) = x³ − 3x. Then f'(x) = 3x² − 3 = 0 at x = −1 or x = 1. The local maximum is f(−1) = 2 and the local minimum is f(1) = −2. The line y = m crosses the graph three times when it lies strictly between these values: −2 < m < 2. At m = 2 or m = −2 the line just touches a turning point, leaving two solutions.\n\nThe most common mistake is including the endpoints, writing −2 ≤ m ≤ 2. The second is forgetting the behaviour at the ends when the function has asymptotes. Tip: sketch the variation table, slide a ruler upward horizontally and count crossings in each band.",
    ],
  },
  {
    id: "ba-cach-tinh-tich-phan",
    title: ["Phân tích: gặp một tích phân, chọn đổi biến hay từng phần?", "Analysis: substitution or integration by parts?"],
    body: [
      "Học sinh hay lúng túng không biết bắt đầu từ đâu. Một quy tắc nhỏ giúp chọn nhanh: nếu trong biểu thức có một hàm và đạo hàm của phần bên trong nó đứng cạnh nhau thì đổi biến; nếu là tích của một đa thức với hàm mũ, lượng giác hoặc logarit thì từng phần.\n\nSo sánh hai ví dụ trông rất giống nhau. Với tích phân từ 0 đến 1 của 2x·e^(x²), phần bên trong là x² và đạo hàm của nó là 2x đứng ngay đó, nên đặt t = x² và được e − 1. Với tích phân từ 0 đến 1 của x·eˣ, không có đạo hàm nào đứng sẵn, nên dùng từng phần với u = x, dv = eˣdx và được đúng 1.\n\nLỗi hay gặp khi đổi biến là quên đổi cận; khi từng phần là chọn u sai khiến tích phân mới khó hơn tích phân cũ. Mẹo chọn u theo thứ tự: logarit, đa thức, lượng giác, mũ, chọn loại đứng trước làm u.",
      "Students often freeze, unsure where to start. A small rule helps: if a function sits next to the derivative of its inside, substitute; if it is a polynomial times an exponential, trigonometric or logarithmic function, integrate by parts.\n\nCompare two examples that look alike. For the integral from 0 to 1 of 2x·e^(x²), the inside is x² and its derivative 2x is right there, so set t = x² and get e − 1. For the integral from 0 to 1 of x·eˣ, no derivative is waiting, so use parts with u = x, dv = eˣdx and get exactly 1.\n\nThe common slip with substitution is forgetting to change the limits; with parts it is choosing u badly so the new integral is harder than the old one. A rule of thumb for u: logarithm, polynomial, trigonometric, exponential, picking whichever comes first.",
    ],
  },
  {
    id: "loi-phuong-trinh-logarit",
    title: ["Phân tích: những lỗi hay gặp khi giải phương trình logarit", "Analysis: common mistakes with logarithmic equations"],
    body: [
      "Phương trình logarit thường mất điểm không phải vì khó mà vì quên điều kiện. Ví dụ log₂x + log₂(x − 2) = 3. Gộp lại được log₂[x(x − 2)] = 3, tức x(x − 2) = 8, nên x² − 2x − 8 = 0 và có hai nghiệm x = 4, x = −2.\n\nNhưng logarit chỉ có nghĩa khi biểu thức bên trong dương: cần x > 0 và x − 2 > 0, tức x > 2. Vậy chỉ nhận x = 4. Nếu viết điều kiện ngay từ đầu, bạn sẽ không bao giờ ghi nhầm cả hai nghiệm.\n\nLỗi thứ hai là dùng log(x²) = 2log x khi x có thể âm; đúng ra phải là 2log|x|. Lỗi thứ ba là cộng hai logarit khác cơ số. Thói quen tốt: dòng đầu tiên của lời giải luôn là điều kiện xác định, dòng cuối luôn là đối chiếu nghiệm với điều kiện.",
      "Logarithmic equations usually cost marks not because they are hard but because the conditions are forgotten. Take log₂x + log₂(x − 2) = 3. Combining gives log₂[x(x − 2)] = 3, so x(x − 2) = 8, x² − 2x − 8 = 0, with roots x = 4 and x = −2.\n\nBut a logarithm only makes sense for a positive argument: we need x > 0 and x − 2 > 0, that is x > 2. So only x = 4 is accepted. Write the condition first and you will never keep both roots by mistake.\n\nThe second slip is using log(x²) = 2log x when x might be negative; it should be 2log|x|. The third is adding logarithms with different bases. A good habit: the first line of a solution is always the domain condition, and the last line always checks the roots against it.",
    ],
  },
  {
    id: "tang-giam-phan-tram",
    title: ["Phân tích: tăng 10% rồi giảm 10% có về lại giá cũ không?", "Analysis: up 10% then down 10%, are you back where you started?"],
    body: [
      "Một chiếc áo giá 200 nghìn đồng tăng giá 10% thành 220 nghìn. Sau đó cửa hàng giảm 10% và nhiều người nghĩ giá trở về 200 nghìn. Thực ra 10% của 220 là 22, nên giá mới là 198 nghìn.\n\nLí do là hai lần 10% tính trên hai số khác nhau. Gộp lại, giá được nhân với 1,1 rồi nhân với 0,9, tức nhân với 0,99, nên giảm 1% so với ban đầu. Đổi thứ tự, giảm trước tăng sau, kết quả vẫn là 0,99.\n\nDạng này hay xuất hiện trong đề về lãi suất, tăng trưởng dân số và giá cổ phiếu. Quy tắc nhớ: phần trăm nối tiếp thì nhân các hệ số chứ không cộng các phần trăm. Bạn thử tính: tăng 50% rồi giảm 50% thì còn bao nhiêu phần trăm giá cũ?",
      "A shirt costs 200 thousand dong and rises 10% to 220 thousand. The shop then cuts 10% and many people think it is back to 200. In fact 10% of 220 is 22, so the new price is 198 thousand.\n\nThe two 10%s are taken of different amounts. Together the price is multiplied by 1.1 and then by 0.9, that is by 0.99, so it ends 1% lower. Swap the order, down first then up, and you still get 0.99.\n\nThis appears in questions on interest, population growth and share prices. Rule to remember: successive percentages multiply their factors; they do not add. Try it: up 50% then down 50% leaves what percentage of the original price?",
    ],
  },
];
