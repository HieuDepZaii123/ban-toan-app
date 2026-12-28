import { useEffect, useRef, useState } from "react";
import { A } from "../lib/route.tsx";
import { useRoute } from "../lib/useRoute.ts";
import { fold } from "../lib/text.ts";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import "./blog.css";
import { extra } from "./readings.ts";

type Item = {
  id: string;
  title: string;
  body: string;
  target: string;
  mine: boolean;
  author: string;
  stamp: number;
};
type Feed = { items: Item[]; post: Item | null; more: boolean; me: string };
type Translate = (vi: string, en: string) => string;
const link = (id: string) => "/blog?bai=" + encodeURIComponent(id);

function readings(t: Translate) {
  return [
    ...extra.map((p) => ({ id: p.id, title: t(...p.title), body: t(...p.body) })),
    {
      id: "hop-va-giao",
      title: t("Hai danh sách có 50 lượt đăng ký. Sao chỉ cần 42 thẻ tên?", "Fifty sign-ups but only 42 name tags?"),
      body: t(
        "Sáng khai mạc hội chợ trường, bạn phụ trách in thẻ tên. Có 28 bạn đăng ký gian truyện tranh, 22 bạn đăng ký gian cờ vua. Cô giáo dặn mỗi người chỉ nhận một thẻ, kể cả khi tham gia cả hai gian. Bạn định in 50 chiếc thì phát hiện 8 cái tên xuất hiện ở cả hai danh sách.\n\nGọi A là tập hợp những bạn đăng ký truyện tranh, B là tập hợp những bạn đăng ký cờ vua. Phần giao A ∩ B gồm những bạn có tên ở cả hai bên. Phần hợp A ∪ B gồm tất cả những bạn có tên ở ít nhất một bên.\n\nKhi cộng 28 + 22, bạn đã đếm mỗi người trong phần giao hai lần. Trừ đi một lượt đếm thừa cho mỗi người, ta cần 28 + 22 − 8 = 42 thẻ. Kiểm lại theo từng nhóm, có 20 bạn chỉ chọn truyện, 14 bạn chỉ chọn cờ và 8 bạn chọn cả hai.\n\nNếu lớp có 48 bạn và hai danh sách đều chỉ gồm thành viên lớp, bao nhiêu bạn không đăng ký gian nào trong hai gian này?",
        "You are printing name tags for the school fair. There are 28 names on the comics list and 22 on the chess list. Everyone gets one tag, even if they join both booths. Just before printing 50 tags, you spot 8 names on both lists.\n\nLet A be the set of comics volunteers and B the set of chess volunteers. Their intersection A ∩ B contains everyone on both lists. Their union A ∪ B contains everyone on at least one list.\n\nAdding 28 and 22 counts each person in the intersection twice. Subtract one extra count per person and you need 28 + 22 − 8 = 42 tags. You can check by counting 20 comics-only volunteers, 14 chess-only volunteers and 8 who do both.\n\nIf all the volunteers belong to a class of 48, how many classmates signed up for neither booth?",
      ),
      answer: t(
        "Trong 48 bạn có 42 bạn thuộc A ∪ B. Còn 48 − 42 = 6 bạn đứng ngoài cả hai tập hợp.",
        "The union contains 42 of the 48 classmates. That leaves 48 − 42 = 6 outside both sets.",
      ),
    },
    {
      id: "boi-chung-nho-nhat",
      title: t("Hai chuyến tàu đồ chơi gặp lại nhau lúc nào?", "When will the toy trains meet again?"),
      body: t(
        "Hai đoàn tàu chạy trên hai đường ray vòng tròn riêng biệt. Cả hai rời ga lúc 9 giờ đúng. Tàu đỏ cứ 12 phút đi qua ga một lần, tàu xanh cứ 18 phút một lần. Bạn muốn quay cảnh cả hai cùng qua ga. Phải chờ bao lâu?\n\nSau lúc xuất phát, tàu đỏ về ga ở phút 12, 24, 36, 48… Tàu xanh về ở phút 18, 36, 54… Số 36 là thời gian chờ dương ngắn nhất có mặt trong cả hai dãy.\n\nTa gọi 36 là bội chung nhỏ nhất của 12 và 18. Một bội chung phải chia hết cho cả hai số. Từ “nhỏ nhất” ở đây chỉ xét các bội chung dương. Nếu tính cả 0, ta chỉ quay được cảnh vừa bỏ lỡ.\n\nĐến 9 giờ 36 phút, tàu đỏ đã chạy 3 vòng, tàu xanh chạy 2 vòng. Giả sử hai tàu vẫn chạy đều như vậy, nếu bạn đến ga lúc 9 giờ 40 phút thì lần tới có thể quay cảnh ấy là mấy giờ?",
        "Two toy trains run on separate loops. Both leave the station at 9:00. The red train passes the station every 12 minutes and the blue one every 18 minutes. How long until you can film them passing together?\n\nAfter departure, the red train returns at minutes 12, 24, 36, 48… The blue train returns at minutes 18, 36, 54… The first positive time on both lists is 36.\n\nWe call 36 the least common multiple of 12 and 18. A common multiple is divisible by both numbers. Here “least” means the smallest positive one. Counting zero would give you the shot you just missed.\n\nAt 9:36 the red train has done three laps and the blue train two. If they keep running on schedule and you reach the station at 9:40, when is your next chance to film them together?",
      ),
      answer: t(
        "Hai tàu cùng qua ga sau mỗi 36 phút. Lần kế tiếp là 9 giờ 36 phút cộng 36 phút, tức 10 giờ 12 phút. Từ lúc đến ga bạn phải chờ 32 phút.",
        "They pass together every 36 minutes. Add 36 minutes to 9:36 to get 10:12. You wait 32 minutes from arrival.",
      ),
    },
    {
      id: "to-hop-chinh-hop",
      title: t("Chọn hai người dẫn chương trình. Đổi chỗ có tính là cách mới?", "Two hosts, one stage. Does swapping them count?"),
      body: t(
        "Có 5 bạn tình nguyện dẫn chương trình. Ban đầu, cô chỉ cần tên hai bạn để in lên áp phích. Sau đó, cô hỏi thêm ai sẽ khai mạc, ai sẽ bế mạc. Cùng là chọn hai người, vì sao câu hỏi thứ hai có gấp đôi số cách?\n\nHãy đếm khi đã phân vai. Có 5 lựa chọn cho người khai mạc. Mỗi lựa chọn để lại 4 người có thể bế mạc, vì một bạn chỉ nhận một vai. Tổng cộng có 5 × 4 = 20 cách. Đây là chỉnh hợp chập 2 của 5 phần tử, tức chọn 2 trong 5 và có phân biệt thứ tự.\n\nTrên áp phích, cặp An và Bình vẫn là cùng một đội dù ai lên sân khấu trước. Mỗi đội đã được đếm đúng hai lần trong 20 cách phân vai. Chia cho 2, ta được 10 đội. Đây là tổ hợp chập 2 của 5 phần tử.\n\nVẫn với 5 bạn ấy, nếu cần chọn 3 bạn cùng lên sân khấu nhận hoa, không phân vai, có bao nhiêu nhóm? Thử đếm bằng cách nhìn xuống hàng ghế khán giả.",
        "Five students volunteer to host the school fair. First the teacher needs two names for a poster. Then she asks who will open the show and who will close it. Why does the second question have twice as many answers?\n\nAssign the roles first. There are 5 choices for the opening host, leaving 4 choices for the closing host because nobody takes both roles. That gives 5 × 4 = 20 assignments. This is a permutation of 2 out of 5, an ordered selection.\n\nOn the poster, An and Bình make the same team whoever goes first. Each team appears exactly twice among the 20 assignments. Divide by 2 to get 10 teams. This is a combination of 2 out of 5.\n\nNow choose 3 of the same 5 students to receive flowers together, with no separate roles. How many groups are possible? Try looking at the audience instead of the stage.",
      ),
      answer: t(
        "Mỗi nhóm 3 bạn trên sân khấu xác định đúng một cặp 2 bạn ngồi lại và ngược lại. Có 10 cách chọn cặp ngồi lại nên cũng có 10 nhóm nhận hoa.",
        "Each group of 3 on stage leaves exactly one pair in the audience, and each pair determines the group on stage. There are 10 possible pairs, so there are 10 groups.",
      ),
    },
    {
      id: "ky-vong",
      title: t("Vòng quay chỉ có 0 hoặc 10 điểm. Vì sao kỳ vọng lại là 2?", "The wheel pays 0 or 10 points. How can its expected value be 2?"),
      body: t(
        "Ở gian trò chơi, vòng quay có 5 ô với cơ hội trúng như nhau. Một ô hình ngôi sao cho 10 điểm, bốn ô còn lại cho 0 điểm. Trên bảng ghi “Trung bình 2 điểm mỗi lượt”. Bạn nhìn mãi vẫn chẳng thấy ô 2 điểm đâu.\n\nKỳ vọng là trung bình có trọng số của các kết quả có thể xảy ra. Trọng số ở đây là xác suất. Gọi X là số điểm của một lượt, ta có E(X) = 10 × 1/5 + 0 × 4/5 = 2 điểm.\n\nNếu nhiều người quay độc lập trong cùng điều kiện, điểm trung bình mỗi lượt có xu hướng gần 2 khi số lượt đủ lớn. Riêng trong 5 lượt đầu, bạn hoàn toàn có thể trắng tay. Xác suất ấy bằng (4/5)⁵ ≈ 32,77%, gần một phần ba.\n\nBan tổ chức muốn giữ kỳ vọng ở mức 2 điểm nhưng cho người chơi cảm giác khác. Họ đổi thành hai ô thưởng bằng nhau và ba ô 0 điểm. Mỗi ô thưởng nên ghi mấy điểm?",
        "A game wheel has 5 equally likely sections. One star pays 10 points and the other four pay zero. A sign promises an average of 2 points per spin. You look closely. Where is the 2-point section?\n\nExpected value is a weighted average of the possible outcomes. The weights are their probabilities. If X is the score on one spin, E(X) = 10 × 1/5 + 0 × 4/5 = 2 points.\n\nOver many independent spins under the same conditions, the average score per spin tends towards 2. You could still score nothing on your first five spins. The chance is (4/5)⁵ ≈ 32.77%, nearly one in three.\n\nThe organisers want to keep the same expected score but change the game. They add a second winning section, so two sections pay the same prize and three pay zero. How many points should each winning section pay?",
      ),
      answer: t(
        "Gọi phần thưởng là x điểm. Từ x × 2/5 = 2, ta được x = 5. Cơ hội có điểm tăng từ 1/5 lên 2/5, còn số điểm mỗi lần trúng giảm một nửa.",
        "Let the prize be x points. Solving x × 2/5 = 2 gives x = 5. The chance of scoring doubles from 1/5 to 2/5 while the prize is halved.",
      ),
    },
    {
      id: "tuong-quan",
      title: t("Bán thêm nước chanh có làm quầy quạt giấy đông khách?", "Does selling more lemonade bring customers to the paper fan stall?"),
      body: t(
        "Trong ba buổi hội chợ giả định, quầy nước chanh bán được lần lượt 20, 40 và 60 ly. Quầy bên cạnh bán được 10, 20 và 30 chiếc quạt giấy. Thấy vậy, bạn phụ trách quạt đề nghị tặng phiếu giảm giá nước chanh để bán thêm quạt.\n\nHai dãy số quả thật đi cùng nhau rất sát. Gọi x là số ly và y là số quạt. Cả ba cặp số đều nằm trên đường thẳng y = x/2. Hệ số tương quan Pearson r đo chiều và mức độ liên hệ tuyến tính giữa hai đại lượng. Với ba cặp số này, r = 1, mức tương quan tuyến tính dương hoàn hảo.\n\nNhưng trời nóng hơn có thể khiến khách vừa khát vừa muốn quạt mát. Số khách tới hội chợ cũng có thể tăng qua từng buổi. Chỉ ba cặp số ấy chưa cho biết chuyện gì sẽ xảy ra nếu ta chủ động giảm giá nước chanh.\n\nGiả sử buổi đầu có 100 khách, buổi hai có 200 và buổi ba có 300. Tính trên mỗi 100 khách, hai quầy có bán được nhiều hơn qua từng buổi không?",
        "At three imaginary fair sessions the lemonade stall sells 20, 40 and 60 cups. The next stall sells 10, 20 and 30 paper fans. The fan seller proposes handing out lemonade coupons to boost fan sales.\n\nThe figures do move together closely. Let x be cups sold and y be fans sold. All three points lie on the line y = x/2. Pearson’s correlation coefficient r measures the direction and strength of a linear relationship. For these three pairs, r = 1, a perfect positive linear correlation.\n\nHotter weather could make visitors both thirsty and eager to cool down. Attendance might also have risen each day. These three pairs alone cannot tell us what would happen if we deliberately cut the price of lemonade.\n\nSuppose attendance was 100, 200 and 300 respectively. Did either stall sell more per 100 visitors over time?",
      ),
      answer: t(
        "Cả ba buổi đều bán 20 ly và 10 quạt trên mỗi 100 khách. Tổng số bán tăng cùng lượng khách, còn số bán trên mỗi 100 khách giữ nguyên. Dữ liệu này chưa chứng minh phiếu giảm giá có tác dụng.",
        "Every session saw 20 cups and 10 fans sold per 100 visitors. Totals grew with attendance while sales per 100 stayed flat. These data do not establish that coupons would work.",
      ),
    },
    {
      id: "tich-phan-la-gi",
      title: t("Vòi nước chảy lúc nhanh lúc chậm. Tích phân đếm lít thế nào?", "How does an integral count litres when the flow keeps changing?"),
      body: t(
        "Sau hội chợ, bạn mở vòi để hứng nước rửa dụng cụ. Trong 4 phút đầu, lưu lượng tăng đều từ 0 lên 8 lít mỗi phút. Thùng ban đầu rỗng, không rò rỉ và đủ lớn. Hết phút thứ tư, bạn hứng được bao nhiêu lít?\n\nNếu lấy 8 × 4 = 32 lít, ta đã tính như thể vòi chảy mạnh nhất ngay từ đầu. Hãy vẽ thời gian trên trục ngang và lưu lượng trên trục đứng. Đường biểu diễn là đoạn thẳng từ (0, 0) đến (4, 8). Phần dưới đoạn thẳng là tam giác có diện tích bằng một nửa hình chữ nhật vừa tính, tức 16 lít.\n\nVì sao diện tích lại ra lít? Trong một khoảng thời gian rất ngắn, lấy lưu lượng ở đầu khoảng nhân với số phút sẽ xấp xỉ lượng nước nhận được. Cộng các phần ấy rồi cho độ dài khoảng lớn nhất tiến về 0, ta được tích phân xác định của lưu lượng. Đơn vị cũng khớp vì lít mỗi phút nhân với phút cho ra lít.\n\nNếu từ phút thứ 4 đến phút thứ 6, lưu lượng giảm đều từ 8 về 0, tổng lượng nước sau cả 6 phút là bao nhiêu?",
        "After the fair you fill a tub to wash the equipment. Over the first 4 minutes the flow rises at a constant rate from 0 to 8 litres per minute. The tub starts empty, has plenty of room and does not leak. How much water have you collected after 4 minutes?\n\nMultiplying 8 by 4 gives 32 litres, as if the tap had been running at full flow all along. Plot time horizontally and flow vertically. The graph is a line segment from (0, 0) to (4, 8). The triangle underneath covers half the rectangle we just calculated, giving 16 litres.\n\nWhy does area give litres? Over a short time interval, the flow at the start multiplied by the minutes elapsed approximates the water collected. Add these estimates and let the longest interval shrink to zero. The limit is the definite integral of the flow rate. The units work too. Litres per minute times minutes gives litres.\n\nFrom minute 4 to minute 6 the flow falls at a constant rate from 8 to zero. How much water is in the tub after all 6 minutes?",
      ),
      answer: t(
        "Hai phút cuối góp thêm một tam giác có diện tích 2 × 8 ÷ 2 = 8 lít. Tổng cộng là 16 + 8 = 24 lít. Lưu lượng giảm nhưng nước vẫn chảy vào thùng.",
        "The final triangle adds 2 × 8 ÷ 2 = 8 litres. The total is 16 + 8 = 24 litres. The flow slows down but water still enters the tub.",
      ),
    },
    {
      id: "diem-phan-tram",
      title: t("Từ 40% lên 50% là tăng 10 hay 25?", "From 40% to 50% — an increase of 10 or 25?"),
      body: t(
        "Trong 200 bạn được hỏi, số bạn thích đọc truyện tranh tăng từ 80 lên 100 sau hội sách. Minh bảo tỉ lệ tăng 10 điểm phần trăm. Lan bảo tỉ lệ tăng 25%. Lần này cả hai cùng đúng.\n\nĐiểm phần trăm dùng để đo khoảng cách giữa hai tỉ lệ đã viết dưới dạng phần trăm. Từ 40% lên 50%, ta lấy 50 trừ 40, được 10 điểm phần trăm.\n\nCòn khi hỏi mức tăng bằng bao nhiêu phần trăm so với ban đầu, ta phải chọn mốc so sánh. Có thêm 20 bạn so với 80 bạn ban đầu. Lấy 20 chia 80, ta được 0,25, tức 25%. Vì tổng số người được hỏi giữ nguyên, tỉ lệ yêu thích cũng tăng tương đối 25%.\n\nNếu tháng sau tỉ lệ lại từ 50% về 40%, mức giảm có phải cũng là 25% không?",
        "In a group of 200 students, the number who like comics rises from 80 to 100 after a book fair. Minh says the share rose by 10 percentage points. Lan says it rose by 25%. Both are right.\n\nPercentage points measure the gap between two percentages. Going from 40% to 50% gives a difference of 10 percentage points.\n\nA relative increase depends on the starting value. There are 20 more fans than the original 80, so the increase is 20/80 = 0.25, or 25%. Since the group size stayed the same, the share of fans also rose by 25% relative to its initial value.\n\nIf the share falls from 50% back to 40% next month, is that a 25% drop?",
      ),
      answer: t(
        "Vẫn giảm 10 điểm phần trăm, nhưng mốc ban đầu bây giờ là 50%. Mức giảm tương đối là (50 − 40)/50 = 20%.",
        "The drop is 10 percentage points. The starting value is now 50%, so the relative decrease is (50 − 40)/50 = 20%.",
      ),
    },
    {
      id: "vecto-do-dich-chuyen",
      title: t("Đi 7 ô mà chỉ cách chỗ cũ 5 ô. Vectơ kể gì?", "Seven steps, only five squares away. What does a vector tell us?"),
      body: t(
        "Trên bản đồ ô vuông, bạn đi 3 ô sang phải rồi 4 ô lên trên để đến tiệm bánh. Bạn đã đi 7 ô. Con chim bay thẳng từ điểm xuất phát đến tiệm chỉ cần bay một đoạn dài 5 cạnh ô. Ai tính sai?\n\nChọn chiều sang phải là chiều dương của trục x, chiều lên trên là chiều dương của trục y. Lấy cạnh ô làm đơn vị. Vectơ độ dịch chuyển (3, 4) ghi lại vị trí cuối lệch so với vị trí đầu bao nhiêu theo từng trục. Bạn có thể hình dung nó là mũi tên nối thẳng từ chỗ xuất phát đến tiệm bánh.\n\nMũi tên ấy có hướng và độ dài. Hai cạnh vuông góc dài 3 và 4 nên theo định lí Pythagore, độ dài mũi tên là √(3² + 4²) = 5. Nếu đổi thứ tự hai chặng đi, bạn vẫn có cùng vectơ độ dịch chuyển.\n\nBạn quay về đúng đường cũ. Tính cả chuyến, quãng đường và vectơ độ dịch chuyển bằng bao nhiêu?",
        "On a square grid you walk 3 squares right and 4 up to the bakery. You walk 7 units. A bird flying straight from your starting point to the bakery travels just 5. Who made a mistake?\n\nTake right as positive x and up as positive y. Use the side of a square as one unit. The displacement vector (3, 4) records how far the end is from the start along each axis. Picture an arrow pointing straight from your starting point to the bakery.\n\nThe arrow has a direction and a length. The two perpendicular legs measure 3 and 4, so by the Pythagorean theorem the arrow has length √(3² + 4²) = 5. Switching the order of your two moves gives the same displacement vector.\n\nYou retrace your steps home. What are the total distance and displacement vector for the round trip?",
      ),
      answer: t(
        "Quãng đường là 7 + 7 = 14 đơn vị. Vectơ lượt về là (−3, −4). Cộng với (3, 4) ta được vectơ không (0, 0), vì điểm đầu và điểm cuối trùng nhau.",
        "The distance is 7 + 7 = 14 units. The return vector (−3, −4) added to (3, 4) gives the zero vector (0, 0). You end where you started.",
      ),
    },
    {
      id: "logarit-la-gi",
      title: t("Logarit và trò đoán số sau 5 câu hỏi", "Logarithms and a five-question guessing game"),
      body: t(
        "Mình nghĩ một số nguyên từ 1 đến 32. Bạn chỉ được hỏi những câu mà mình trả lời “có” hoặc “không”. Nếu hỏi “Có phải số 17 không?”, một tiếng “không” vẫn để lại 31 khả năng.\n\nThử hỏi “Số đó có lớn hơn 16 không?”. Dù câu trả lời là gì, bạn chỉ còn 16 số để xét. Cứ chia đôi nhóm còn lại, số khả năng giảm từ 32 xuống 16, 8, 4, 2 rồi 1. Đúng 5 lần chia đôi.\n\nĐọc ngược quá trình ấy, ta có 2⁵ = 32. Logarit cơ số 2 của 32 là số mũ cần đặt lên 2 để được 32. Ta viết log₂(32) = 5. Tổng quát hơn, logₐ(x) = y nghĩa là aʸ = x, với a > 0, a ≠ 1 và x > 0.\n\nNếu mình được chọn thêm số 33, bạn cần ít nhất bao nhiêu câu hỏi để chắc chắn đoán đúng, kể cả khi mình chọn số khó nhất?",
        "I pick an integer from 1 to 32. You can only ask yes-or-no questions. Ask “Is it 17?” and a single “no” still leaves 31 possibilities.\n\nTry “Is it greater than 16?” Either answer leaves 16 numbers. Keep halving the remaining group and the count drops from 32 to 16, 8, 4, 2 and finally 1. That takes five splits.\n\nRead the process backwards and you get 2⁵ = 32. The base-2 logarithm of 32 is the exponent you put on 2 to get 32. We write log₂(32) = 5. More generally, logₐ(x) = y means aʸ = x, where a > 0, a ≠ 1 and x > 0.\n\nIf I can also choose 33, how many questions do you need to guarantee success in the worst case?",
      ),
      answer: t(
        "Năm câu chỉ tạo được tối đa 2⁵ = 32 chuỗi câu trả lời, nên không thể phân biệt đủ 33 số. Sáu câu là đủ. Hỏi trước “Có phải 33 không?”, nếu không thì dùng 5 câu cho 32 số còn lại.",
        "Five questions give at most 2⁵ = 32 answer sequences, too few for 33 choices. Six suffice. Ask whether it is 33, then use five questions for the other 32 if needed.",
      ),
    },
    {
      id: "doc-lap-xung-khac",
      title: t("Độc lập và xung khắc khác nhau thế nào?", "Independent or mutually exclusive?"),
      body: t(
        "Gieo một con xúc xắc cân đối. An thắng nếu ra số chẵn, Bình thắng nếu ra số lớn hơn 4. Biết Bình thắng, bạn có nên đổi dự đoán về cơ hội thắng của An?\n\nTrước khi nghe tin, An thắng ở 3 trong 6 mặt. Khi biết Bình thắng, chỉ còn hai mặt 5 và 6, mỗi mặt có cơ hội như nhau. An thắng ở một trong hai mặt đó. Xác suất vẫn là 1/2. Hai biến cố này độc lập vì biết một biến cố xảy ra không làm thay đổi xác suất của biến cố kia.\n\nGiờ đổi luật cho Bình thắng khi ra số lẻ. Lần này, biết Bình thắng thì chắc chắn An thua. Hai biến cố xung khắc vì chúng không thể cùng xảy ra.\n\nCó một cách kiểm tra nhanh. Với hai biến cố độc lập, xác suất cả hai cùng xảy ra bằng tích hai xác suất riêng. Trong luật đầu, tích là (1/2) × (1/3) = 1/6, đúng bằng xác suất ra mặt 6.\n\nNếu Bình thắng khi ra số lớn hơn 3, còn An vẫn cần số chẵn, hai biến cố này thuộc loại nào?",
        "Roll a fair die. An wins on an even number and Bình wins on a number greater than 4. If Bình wins, should you revise An’s chances?\n\nAn initially wins on 3 of 6 faces. Given that Bình wins, only 5 and 6 remain, equally likely. An wins on one of them. The probability is still 1/2. These events are independent because learning that one occurred leaves the probability of the other unchanged.\n\nNow let Bình win on odd numbers. Knowing that Bình won means An definitely lost. These events are mutually exclusive because they cannot happen together.\n\nFor independent events, the probability of both occurring equals the product of their individual probabilities. Under the first rule, (1/2) × (1/3) = 1/6, exactly the chance of rolling a 6.\n\nWhat if Bình wins on numbers greater than 3 while An still needs an even number?",
      ),
      answer: t(
        "Cả hai cùng thắng khi ra 4 hoặc 6 nên không xung khắc. Biết Bình thắng, cơ hội của An là 2/3 thay vì 1/2 nên cũng không độc lập.",
        "Both win on 4 or 6, so the events are not mutually exclusive. Given that Bình wins, An’s chance rises from 1/2 to 2/3, so they are dependent.",
      ),
    },
    {
      id: "do-lech-chuan",
      title: t("Cùng chờ trung bình 5 phút, sao một tuyến xe khó đoán hơn?", "Same five-minute average, different waits"),
      body: t(
        "Bạn ghi lại thời gian chờ xe trong ba buổi sáng. Tuyến A mất 4, 5 và 6 phút. Tuyến B mất 1, 5 và 9 phút. Cả hai cùng trung bình 5 phút. Nhưng nếu hôm nay chỉ có 7 phút để chờ, hẳn bạn muốn xem thêm ngoài con số trung bình.\n\nĐộ lệch chuẩn đo mức phân tán của các giá trị quanh trung bình. Ta thử tính cho đúng ba lần quan sát của tuyến A. Trừ mỗi số đi 5, ta được −1, 0 và 1. Cộng thẳng thì hai phía triệt tiêu nhau. Bình phương từng độ lệch, ta được 1, 0 và 1.\n\nTrung bình của ba bình phương là 2/3 phút². Đó là phương sai của bộ dữ liệu này. Lấy căn bậc hai để trở về đơn vị phút, ta được độ lệch chuẩn √(2/3) ≈ 0,82 phút.\n\nVới tuyến B, các độ lệch là −4, 0 và 4. Độ lệch chuẩn bằng √(32/3) ≈ 3,27 phút, gấp đúng 4 lần tuyến A. Ta đang mô tả ba buổi đã ghi, chưa đủ để kết luận về mọi chuyến xe sau này.\n\nNếu mỗi lần chờ của tuyến A đều dài thêm 2 phút, trung bình và độ lệch chuẩn thay đổi thế nào?",
        "You record three morning waits. Route A takes 4, 5 and 6 minutes. Route B takes 1, 5 and 9 minutes. Both average 5 minutes. If you have just 7 minutes to spare, you may want to look beyond the average.\n\nStandard deviation measures how spread out the values are around their mean. Consider the three recorded waits for A as the full set we want to describe. Subtract 5 from each to get −1, 0 and 1. Adding them cancels the opposite signs. Squaring each gives 1, 0 and 1.\n\nTheir mean is 2/3 square minutes. This is the variance of the data set. Taking the square root brings us back to minutes. The standard deviation is √(2/3) ≈ 0.82 minutes.\n\nFor B the deviations are −4, 0 and 4. Its standard deviation is √(32/3) ≈ 3.27 minutes, exactly four times A’s. These figures describe three mornings and cannot establish what all future trips will be like.\n\nIf every recorded wait for A increases by 2 minutes, what happens to the mean and standard deviation?",
      ),
      answer: t(
        "Ba số mới là 6, 7 và 8 phút. Trung bình tăng lên 7 phút. Các độ lệch vẫn là −1, 0 và 1 nên độ lệch chuẩn giữ nguyên.",
        "The waits become 6, 7 and 8 minutes. The mean rises to 7 minutes. The deviations remain −1, 0 and 1, so the standard deviation stays the same.",
      ),
    },
    {
      id: "phan-vi-du",
      title: t("Phản ví dụ là gì mà một số có thể thắng cả trăm phép thử?", "How can one counterexample beat a hundred tests?"),
      body: t(
        "Một bạn tuyên bố “Bình phương một số thực luôn lớn hơn hoặc bằng chính nó”. Thử 2, 3, 10 hay 100 đều thấy đúng. Thử cả −5 cũng đúng vì 25 lớn hơn −5.\n\nBây giờ thử 1/2. Bình phương lên chỉ còn 1/4, nhỏ hơn 1/2. Thế là câu khẳng định có chữ “luôn” đã sai. Giá trị 1/2 gọi là một phản ví dụ. Nó thỏa giả thiết của lời khẳng định nhưng làm kết luận sai.\n\nĐiều thú vị là phản ví dụ còn chỉ đường cho ta sửa câu nói. Muốn biết lúc nào x² ≥ x, hãy chuyển vế và viết thành x(x − 1) ≥ 0. Khi 0 < x < 1, hai thừa số trái dấu nên tích âm. Khi x ≤ 0 hoặc x ≥ 1, tích không âm. Tại 0 và 1, hai vế bằng nhau.\n\nGiờ bạn ấy sửa thành “Bình phương một số nguyên luôn lớn hơn hoặc bằng chính nó”. Liệu ta còn tìm được phản ví dụ nào không?",
        "A friend claims that squaring any real number always gives at least the original number. Try 2, 3, 10 or 100 and it works. Even −5 works because 25 is greater than −5.\n\nNow try 1/2. Its square is 1/4, smaller than 1/2. That single case defeats the word “always”. We call 1/2 a counterexample. It satisfies the assumptions but makes the conclusion false.\n\nThe counterexample also helps repair the claim. To see when x² ≥ x, rewrite it as x(x − 1) ≥ 0. Between 0 and 1 the factors have opposite signs, so the product is negative. For x ≤ 0 or x ≥ 1 the product is nonnegative. At 0 and 1 we have equality.\n\nYour friend now claims that squaring any integer gives at least the original number. Can you still find a counterexample?",
      ),
      answer: t(
        "Không. Mọi số nguyên đều thuộc một trong hai miền x ≤ 0 hoặc x ≥ 1. Khoảng duy nhất khiến bất đẳng thức sai là (0, 1), và trong đó không có số nguyên nào.",
        "No. Every integer satisfies either x ≤ 0 or x ≥ 1. The only interval where the inequality fails is (0, 1), which contains no integers.",
      ),
    },
    {
      id: "bien-va-an",
      title: t("Biến, ẩn và nghiệm khác nhau ở đâu?", "Variables, unknowns and solutions"),
      body: t(
        "Một cuốn vở giá 8 nghìn đồng. Bạn lấy x cuốn, thu ngân tính 8x nghìn đồng. Chữ x đang làm công việc gì?\n\nKhi bạn thử lấy 2, 3 rồi 5 cuốn, x lần lượt nhận các giá trị khác nhau. Ta gọi x là biến. Số 8 đứng trước x cho biết mỗi cuốn góp thêm bao nhiêu vào tổng tiền. Trong biểu thức 8x, số 8 là hệ số của x.\n\nGiờ bạn nhặt được hóa đơn chỉ ghi tổng tiền vở là 40 nghìn đồng. Câu hỏi đổi thành “Đã mua mấy cuốn?”. Trong phương trình 8x = 40, x đóng vai trò ẩn, tức đại lượng cần tìm. Giá trị x = 5 là nghiệm vì thay vào ta có 8 × 5 = 40.\n\nNếu hóa đơn ghi 42 nghìn đồng thì sao? Hãy nhớ cửa hàng chỉ bán nguyên cuốn.",
        "Each notebook costs 8 thousand đồng. For x notebooks the cashier charges 8x thousand đồng. What job is x doing?\n\nAs you try 2, 3 and then 5 notebooks, x takes different values. It is a variable. The 8 multiplying x tells you how much each notebook adds to the bill. It is the coefficient of x.\n\nNow you find a receipt for 40 thousand đồng, all spent on notebooks. How many were bought? In 8x = 40, x plays the role of the unknown, the quantity you want to find. The value x = 5 is a solution because 8 × 5 = 40.\n\nWhat if the receipt says 42 thousand đồng? The shop only sells whole notebooks.",
      ),
      answer: t(
        "42 ÷ 8 = 5,25. Phương trình có nghiệm thực nhưng không có nghiệm nguyên, nên hóa đơn ấy không thể chỉ gồm vở giá 8 nghìn đồng.",
        "42 ÷ 8 = 5.25. The equation has a real solution but no integer solution, so the bill cannot consist solely of these notebooks.",
      ),
    },
    {
      id: "ham-so-la-gi",
      title: t("Hàm số qua một chiếc máy bán nước", "Functions at the vending machine"),
      body: t(
        "Bạn bấm A1, máy nhả nước cam. Bấm B2, vẫn là nước cam. Máy có làm sai quy tắc của hàm số không?\n\nHãy xét máy đang đủ hàng, với bảng mã cố định. Đầu vào là mã hợp lệ, đầu ra là loại nước được giao. Hàm số là quy tắc gán cho mỗi đầu vào trong miền xác định đúng một đầu ra. Miền xác định ở đây là tất cả mã mà máy chấp nhận.\n\nHai mã cùng cho nước cam vẫn ổn. Điều gây rắc rối là cùng mã A1, trong cùng điều kiện, lúc cho nước cam, lúc cho trà. Khi ấy, chỉ biết mã chưa đủ để xác định loại nước.\n\nTrên trục số cũng vậy. Hàm f(x) = x² cho cả f(−3) và f(3) bằng 9. Nếu đi ngược lại, chỉ biết bình phương bằng 9, liệu bạn có tìm được duy nhất số ban đầu?",
        "Press A1 and you get orange juice. Press B2 and you also get orange juice. Has the machine broken a rule of functions?\n\nAssume the machine is fully stocked and its menu is fixed. The input is a valid code and the output is the type of drink. A function assigns exactly one output to each input in its domain. Here the domain is the set of accepted codes.\n\nTwo codes can give the same juice. Trouble starts if A1 sometimes gives juice and sometimes tea under the same conditions. The code alone would no longer determine the drink.\n\nFor f(x) = x², both f(−3) and f(3) equal 9. Can you recover a unique input if all you know is that its square is 9?",
      ),
      answer: t(
        "Trên tập số thực có hai khả năng, −3 và 3. Nếu đầu vào chỉ gồm các số không âm thì còn duy nhất 3.",
        "Over the reals, both −3 and 3 work. Restrict the input to nonnegative numbers and only 3 remains.",
      ),
    },
    {
      id: "tri-tuyet-doi",
      title: t("Giá trị tuyệt đối có phải cứ bỏ dấu trừ là xong?", "What does absolute value measure?"),
      body: t(
        "Trên một con đường thẳng, lấy cổng trường làm mốc 0. Đi về phía đông là chiều dương. Lan ở vị trí −300 m, còn Minh ở vị trí 300 m. Ai gần trường hơn?\n\nCả hai đều cách trường 300 m. Dấu của tọa độ cho biết phía nào, còn giá trị tuyệt đối cho biết khoảng cách đến mốc 0. Ta viết |−300| = |300| = 300.\n\nNếu muốn biết hai bạn cách nhau bao xa, hãy lấy hiệu hai tọa độ rồi mới tính giá trị tuyệt đối. Ta được |−300 − 300| = 600 m. Nếu tính giá trị tuyệt đối từng tọa độ trước rồi trừ, kết quả 0 chỉ cho biết hai bạn cách trường xa như nhau.\n\nMột quầy sách ở vị trí −100 m. Những vị trí nào trên con đường cách quầy đúng 250 m?",
        "On a straight road the school gate is at zero. East is positive. Lan is at −300 m and Minh is at 300 m. Who is closer to school?\n\nBoth are 300 m away. The sign tells you which side they are on. The absolute value measures distance from zero. We write |−300| = |300| = 300.\n\nTo find the distance between them, subtract the coordinates first. Then take the absolute value. That gives |−300 − 300| = 600 m. Taking the absolute values first and subtracting gives zero, which only tells you they are equally far from school.\n\nA bookstall is at −100 m. Which points on the road are exactly 250 m from it?",
      ),
      answer: t(
        "Từ −100 đi 250 m về mỗi phía, ta được −350 m và 150 m. Cả hai đều thỏa |x + 100| = 250 khi x tính bằng mét.",
        "Move 250 m each way from −100. Both −350 m and 150 m satisfy |x + 100| = 250 with x in metres.",
      ),
    },
    {
      id: "can-va-du",
      title: t("Điều kiện cần, điều kiện đủ và chiếc vé vào rạp", "Necessary and sufficient conditions at the cinema"),
      body: t(
        "Giả sử rạp chỉ cho bạn vào khi bạn có vé hợp lệ và đã đủ 13 tuổi. Ai đáp ứng cả hai yêu cầu đều được vào. Bạn cầm vé trong tay. Thế đã chắc được xem phim chưa?\n\nCó vé là điều kiện cần để được vào. Thiếu vé thì chắc chắn bị chặn. Nhưng vé riêng lẻ chưa đủ, vì người cầm vé có thể mới 12 tuổi.\n\nMột điều kiện đủ bảo đảm kết quả xảy ra. Chẳng hạn, có vé hợp lệ và đã đủ 16 tuổi là đủ để vào rạp này. Mốc 16 lại không cần thiết, vì bạn 14 tuổi có vé vẫn được vào.\n\nTrong toán học, hãy thử đọc câu “Nếu một số nguyên chia hết cho 4 thì nó chia hết cho 2”. Chia hết cho 4 là điều kiện đủ để chia hết cho 2. Chiều ngược lại vướng ngay số 6.\n\nMuốn một số nguyên chia hết cho 6, điều kiện nào vừa cần vừa đủ nếu chỉ dùng hai phép thử chia hết cho 2 và cho 3?",
        "A cinema admits everyone who has a valid ticket and is at least 13, and nobody else. You have a ticket. Are you guaranteed a seat?\n\nA valid ticket is necessary for admission. Without one you cannot enter. A ticket alone is insufficient because its holder might be 12.\n\nA sufficient condition guarantees the result. Having a valid ticket and being at least 16 is sufficient here. That age threshold is unnecessary because a 14-year-old with a ticket can enter too.\n\nIn maths, divisibility by 4 is sufficient for an integer to be divisible by 2. The reverse fails. Just try 6.\n\nUsing only the tests for divisibility by 2 and by 3, what condition is both necessary and sufficient for an integer to be divisible by 6?",
      ),
      answer: t(
        "Số đó phải chia hết cho cả 2 và 3. Mọi bội của 6 đều đạt hai yêu cầu. Ngược lại, bội chung nhỏ nhất của 2 và 3 là 6 nên mọi bội chung đều chia hết cho 6.",
        "It must be divisible by both 2 and 3. Every multiple of 6 passes both tests. Conversely, their least common multiple is 6, so every common multiple is divisible by 6.",
      ),
    },
    {
      id: "gioi-han-la-gi",
      title: t("Giới hạn ở một điểm bị khuyết", "A limit at a missing point"),
      body: t(
        "Bạn nhập (x² − 1)/(x − 1) vào máy tính. Thử x = 0,99 thì được 1,99. Thử x = 1,01 thì được 2,01. Đến đúng x = 1, máy báo lỗi. Vậy số 2 xuất hiện từ đâu?\n\nGiới hạn mô tả giá trị mà đầu ra tiến gần tùy ý khi đầu vào đủ gần điểm đang xét, với đầu vào khác điểm đó. Ở đây, mẫu bằng 0 tại x = 1 nên ta chỉ xét x khác 1.\n\nTách x² − 1 thành (x − 1)(x + 1) rồi rút gọn, ta được f(x) = x + 1 với x ≠ 1. Bây giờ có thể thấy chính xác vì sao giới hạn bằng 2. Khoảng cách từ f(x) đến 2 bằng |x + 1 − 2| = |x − 1|. Muốn sai lệch nhỏ hơn một phần triệu, chỉ cần chọn x cách 1 ít hơn một phần triệu và khác 1.\n\nNếu ta điền giá trị 7 vào đúng chỗ khuyết, giới hạn có đổi không?",
        "Enter (x² − 1)/(x − 1) into a calculator. At x = 0.99 you get 1.99. At x = 1.01 you get 2.01. At exactly 1 the calculator complains. Where does the 2 come from?\n\nA limit describes a value the output can be made arbitrarily close to by taking the input sufficiently close to the point, while excluding the point itself. Here the denominator vanishes at 1.\n\nFactor x² − 1 as (x − 1)(x + 1). Cancelling gives f(x) = x + 1 for x ≠ 1. Now we can see exactly why the limit is 2. The distance from f(x) to 2 is |x + 1 − 2| = |x − 1|. To get within one millionth of 2, take x within one millionth of 1 but different from 1.\n\nIf we fill the hole with the value 7, does the limit change?",
      ),
      answer: t(
        "Giới hạn vẫn là 2 vì các giá trị xung quanh giữ nguyên. Hàm mới có giá trị 7 tại 1 nên gián đoạn ở đó. Điền 2 mới làm hàm liên tục.",
        "The limit stays at 2 because the surrounding values are unchanged. The new function is discontinuous at 1 if its value there is 7. Filling the hole with 2 makes it continuous.",
      ),
    },
    {
      id: "dao-ham-la-gi",
      title: t("Đạo hàm đo gì trong một khoảnh khắc?", "What can a derivative measure in an instant?"),
      body: t(
        "Một chiếc xe đồ chơi chạy thẳng. Sau t giây, quãng đường xe đi được là s(t) = t² mét, với t ≥ 0. Đúng giây thứ 3, xe chạy nhanh bao nhiêu?\n\nTừ giây thứ 3 đến giây thứ 4, xe đi thêm 16 − 9 = 7 m. Tốc độ trung bình trong giây ấy là 7 m/s. Nếu chỉ nhìn 0,1 giây tiếp theo kể từ mốc 3, ta được (3,1² − 3²)/0,1 = 6,1 m/s.\n\nĐể biết điều gì xảy ra khi khoảng thời gian thu nhỏ dần, gọi độ thay đổi thời gian là h giây. Với h khác 0 và đủ gần 0, ta có [(3 + h)² − 3²]/h = (6h + h²)/h = 6 + h. Dù xét từ trước hay sau mốc 3 giây, khi h tiến về 0, kết quả tiến về 6.\n\nGiới hạn này gọi là đạo hàm của s tại 3, viết s′(3) = 6. Nó cho biết tốc độ thay đổi tức thời của quãng đường, ở đây là 6 m/s. Ta không hề chia cho 0, kể cả khi chiếc xe rất vội.\n\nNếu vẫn dùng mô hình ấy, tốc độ ở giây thứ 5 bằng bao nhiêu?",
        "A toy car moves along a straight track. After t seconds it has travelled s(t) = t² metres, for t ≥ 0. How fast is it moving exactly three seconds after the start?\n\nFrom 3 to 4 seconds it covers 16 − 9 = 7 m, averaging 7 m/s. Look at just the first 0.1 seconds after the 3-second mark and the average becomes (3.1² − 3²)/0.1 = 6.1 m/s.\n\nLet h be the change in time in seconds. For nonzero h close to zero, [(3 + h)² − 3²]/h = (6h + h²)/h = 6 + h. Whether we look just before or just after the 3-second mark, the result approaches 6 as h approaches zero.\n\nThis limit is the derivative of s at 3, written s′(3) = 6. It gives the instantaneous rate of change of distance, here 6 m/s. Even in a hurry, we never divide by zero.\n\nUnder the same model, how fast is the car moving at 5 seconds?",
      ),
      answer: t(
        "Với h ≠ 0 đủ gần 0, [(5 + h)² − 25]/h = 10 + h. Khi h tiến về 0, ta được s′(5) = 10, tức 10 m/s.",
        "For nonzero h near zero, [(5 + h)² − 25]/h = 10 + h. As h approaches zero we get s′(5) = 10, or 10 m/s.",
      ),
    },
    {
      id: "pizza",
      title: t("Hai chiếc pizza 20 cm có bằng một chiếc 30 cm?", "A pair of 20 cm pizzas or one 30 cm pizza?"),
      body: t(
        "Quán hết bánh 30 cm. Nhân viên đề nghị đổi cho bạn hai chiếc 20 cm, cùng giá. Nghe cũng hời, vì 20 cộng 20 là 40 cơ mà.\n\nCứ coi bánh tròn, dày như nhau và tính cả viền. Số ghi trên thực đơn là đường kính. Hai bánh nhỏ có tổng diện tích 2 × π × 10² = 200π cm². Một bánh lớn có diện tích π × 15² = 225π cm².\n\nChia 225π cho 200π, ta được 1,125. Vậy chiếc lớn cho bạn thêm 12,5% diện tích so với cả hai chiếc nhỏ. Lý do nằm ở số mũ 2 trong công thức S = πr². Khi đường kính tăng gấp rưỡi, diện tích tăng gấp 2,25 lần.\n\nNhưng nếu bạn mê viền phô mai thì khoan chọn. Hai bánh nhỏ có tổng chu vi 40π cm, còn bánh lớn chỉ có 30π cm.\n\nNếu mỗi chiếc đều có viền rộng 1 cm, phần phủ nhân của bên nào rộng hơn và hơn bao nhiêu?",
        "The shop has run out of 30 cm pizzas. You can have two 20 cm pizzas for the same price. Sounds generous. After all, 20 plus 20 makes 40.\n\nAssume round pizzas of equal thickness and count the crust. The menu lists diameters. The two small pizzas cover 2 × π × 10² = 200π cm². The large one covers π × 15² = 225π cm².\n\nSince 225π divided by 200π is 1.125, the large pizza gives you 12.5% more area than the two small ones combined. The exponent in A = πr² explains why. Multiplying the diameter by 1.5 multiplies the area by 2.25.\n\nLove stuffed crust? The small pizzas have a combined circumference of 40π cm, compared with just 30π cm for the large one.\n\nIf each pizza has a 1 cm rim, which order gives you more space for toppings, and by how much?",
      ),
    },
    {
      id: "toc-do",
      title: t("Đi 30 km/h, về 60 km/h. Sao trung bình chỉ được 40?", "Out at 30 km/h, back at 60. Why is the average only 40?"),
      body: t(
        "Bạn đạp xe 12 km lên dốc với tốc độ 30 km/h rồi quay về đúng đường cũ với tốc độ 60 km/h. Bỏ qua thời gian nghỉ, bạn đoán đồng hồ sẽ báo tốc độ trung bình bao nhiêu?\n\nLượt đi mất 12/30 giờ, tức 24 phút. Lượt về mất 12/60 giờ, tức 12 phút. Cả chuyến dài 24 km và mất 36 phút, hay 0,6 giờ. Tốc độ trung bình là 24/0,6 = 40 km/h.\n\nCon số 45 km/h sẽ đúng nếu bạn đi ở mỗi tốc độ trong cùng một khoảng thời gian. Ở đây, cứ ba phút trên xe thì tính trung bình bạn dành hai phút ở tốc độ thấp. Đoạn leo dốc có nhiều “phiếu bầu” hơn.\n\nGiờ thử đặt mục tiêu trung bình 60 km/h cho cả chuyến. Bạn có đúng 24 phút để đi 24 km. Tiếc là lúc vừa lên đến đỉnh, bạn đã tiêu hết cả 24 phút. Dù xuống dốc nhanh đến đâu với tốc độ hữu hạn, bạn vẫn trễ.\n\nNếu hạ mục tiêu xuống 48 km/h, lượt về phải đi với tốc độ bao nhiêu?",
        "You cycle 12 km uphill at 30 km/h and return along the same road at 60 km/h. With no breaks, what average speed will your computer report?\n\nThe climb takes 12/30 hours, or 24 minutes. The descent takes 12/60 hours, or 12 minutes. You cover 24 km in 36 minutes, which is 0.6 hours. Your average speed is 24/0.6 = 40 km/h.\n\nAn average of 45 km/h would work if you spent equal time at each speed. Here you spend two of every three minutes at the slower speed. The climb gets twice as many votes.\n\nNow aim for 60 km/h overall. That leaves you 24 minutes for 24 km. By the time you reach the top, all 24 minutes are gone. No finite speed on the descent can save the day.\n\nWhat return speed would give you an overall average of 48 km/h?",
      ),
    },
    {
      id: "sinh-nhat",
      title: t("Lớp chỉ có 23 người mà đã dễ trùng sinh nhật?", "Why are shared birthdays likely in a class of just 23?"),
      body: t(
        "Hãy viết ngày và tháng sinh của 23 bạn lên bảng. Bạn cược rằng có ít nhất hai bạn trùng sinh nhật hay tất cả đều khác nhau? Với một mô hình đơn giản, cửa trùng nhỉnh hơn một chút.\n\nTa bỏ qua ngày 29/2 và giả sử ngày sinh của mỗi người độc lập, phân bố đều trên 365 ngày. Thử tính xác suất cả lớp không trùng ngày nào. Bạn đầu tiên sinh ngày nào cũng được. Bạn thứ hai có 364 ngày để chọn mà không trùng với bạn đầu. Nếu hai bạn đầu khác ngày, bạn thứ ba còn 363 lựa chọn. Đến bạn thứ 23, đã có 22 ngày bị chiếm.\n\nNhân các xác suất có điều kiện, ta được P(không trùng) = (364/365) × (363/365) × … × (343/365) ≈ 0,4927. Lấy 1 trừ đi kết quả ấy, xác suất có ít nhất một cặp trùng là khoảng 50,73%.\n\nĐiểm dễ nhầm là ta chấp nhận bất kỳ cặp nào trong 23 × 22 / 2 = 253 cặp. Nếu chỉ tìm người trùng sinh nhật với riêng bạn thì chỉ còn 22 người để so.\n\nTrong trường hợp thứ hai, bạn sẽ tính xác suất không ai trùng sinh nhật với mình bằng phép lũy thừa nào?",
        "Write the birthdays of 23 classmates on the board, leaving out birth years. Would you bet on a shared birthday or on every date being different? In a simple model, a match has a slight edge.\n\nIgnore February 29 and assume birthdays are independent and equally likely on all 365 days. Work out the chance of no match. The first person can have any date. The second has 364 safe dates. If the first two dates differ, the third has 363 choices. By person 23, 22 dates are taken.\n\nMultiplying the conditional probabilities gives P(no match) = (364/365) × (363/365) × … × (343/365) ≈ 0.4927. Subtract from 1 to get about 50.73% for at least one match.\n\nAny of the 23 × 22 / 2 = 253 pairs can win the bet. If you want someone to share your own birthday, you have only 22 people to compare with.\n\nWhat power would give the probability that none of those 22 people shares your birthday?",
      ),
    },
    {
      id: "so-chin",
      title: t("Vì sao cộng các chữ số lại biết số đó chia hết cho 9?", "Why does adding the digits reveal divisibility by 9?"),
      body: t(
        "Một bạn tính 47 × 36 = 1 682. Bạn có thể phát hiện sai trong vài giây mà chưa cần nhân lại. Vì 36 chia hết cho 9 nên tích cũng phải chia hết cho 9. Nhưng 1 + 6 + 8 + 2 = 17.\n\nVì sao phép cộng nhỏ ấy lại kiểm tra được cả số lớn? Hãy tách 1 682 theo từng hàng. Ta có 1 682 = 1 × (999 + 1) + 6 × (99 + 1) + 8 × (9 + 1) + 2. Bỏ các phần chia hết cho 9, ta còn đúng tổng các chữ số.\n\nLập luận này dùng được cho mọi số nguyên không âm viết trong hệ thập phân. Với mỗi k nguyên dương, 10ᵏ − 1 là một dãy k chữ số 9, nên chia hết cho 9. Vì vậy một số và tổng chữ số của nó luôn có cùng số dư khi chia cho 9.\n\nTích đúng là 1 692. Nhưng viết nhầm thành 1 962 thì phép thử vẫn cho qua vì tổng chữ số không đổi. Phép thử bắt được một số lỗi, chứ chưa đủ để xác nhận đáp án.\n\nBạn có thể dùng cách tách hàng tương tự để giải thích dấu hiệu chia hết cho 3 không?",
        "A friend writes 47 × 36 = 1,682. You can spot the mistake before doing the multiplication. Since 36 is divisible by 9, the product must be too. But 1 + 6 + 8 + 2 = 17.\n\nWhy does a tiny sum tell us about the whole number? Expand by place value. We have 1,682 = 1 × (999 + 1) + 6 × (99 + 1) + 8 × (9 + 1) + 2. Set aside the multiples of 9 and the digit sum remains.\n\nThis works for every nonnegative integer in decimal notation. For each positive integer k, the number 10ᵏ − 1 consists of k nines and is divisible by 9. A number and its digit sum therefore leave the same remainder on division by 9.\n\nThe correct product is 1,692. Writing 1,962 would still pass the test because the digit sum stays the same. Passing the test cannot certify a correct answer.\n\nCan you use the same place-value argument to explain the divisibility test for 3?",
      ),
    },
    {
      id: "day-quanh-dat",
      title: t("Nối thêm 1 mét dây quanh Trái Đất, một con mèo có chui qua được?", "One extra metre of rope around Earth. Could a cat squeeze under?"),
      body: t(
        "Tưởng tượng Trái Đất là một quả cầu nhẵn và có một sợi dây không co giãn ôm sát đường xích đạo. Ta nối thêm đúng 1 m rồi dùng giá đỡ nâng dây lên đều, sao cho vòng dây vẫn tròn và đồng tâm với xích đạo.\n\nTrước khi tính, thử đoán khe hở sẽ gần bằng độ dày một tờ giấy, một ngón tay hay một gang tay.\n\nGọi R là bán kính ban đầu và h là độ cao cần tìm, cùng tính bằng mét. Chu vi mới trừ chu vi cũ bằng 2π(R + h) − 2πR = 2πh. Vì dây dài thêm 1 m nên h = 1/(2π) m ≈ 15,9 cm.\n\nBán kính R biến mất khỏi phép tính. Làm thí nghiệm tương tự với một quả bóng bàn cũng cho khe hở ấy. Còn chuyện con mèo có chui lọt hay không thì phải đo thêm con mèo. Toán học đã làm xong phần của mình.\n\nNếu muốn nâng đều vòng dây lên 1 m, bạn phải nối thêm bao nhiêu mét dây?",
        "Imagine Earth as a smooth sphere with a snug, nonstretching rope around the equator. Add exactly 1 m of rope. Use supports to raise it evenly so that the new circle shares the equator’s centre and plane.\n\nBefore calculating, would you guess a gap closer to the thickness of a sheet of paper, a finger or a handspan?\n\nLet R be the original radius and h the gap, both in metres. The difference in circumferences is 2π(R + h) − 2πR = 2πh. Since we added 1 m, the gap is h = 1/(2π) m ≈ 15.9 cm.\n\nThe radius R drops out. Try the same experiment with a table tennis ball and you get exactly the same gap. As for the cat, we need one more measurement. Mathematics has done its part.\n\nHow much rope would you need to add to raise the entire circle by 1 m?",
      ),
    },
    {
      id: "xuc-xac",
      title: t(
        "Đã có một mặt 6. Cơ hội được hai mặt 6 là bao nhiêu?",
        "At least one six. What are the odds of two?",
      ),
      body: t(
        "Gieo độc lập hai xúc xắc cân đối, một đỏ và một xanh. Bạn chỉ biết ít nhất một con ra 6. Có phải xác suất cả hai ra 6 là 1/6?\n\nHãy đếm các cặp theo thứ tự đỏ, xanh. Có 6 cặp bắt đầu bằng 6 và 6 cặp kết thúc bằng 6. Cặp (6, 6) đã được đếm hai lần, nên còn 6 + 6 − 1 = 11 cặp đồng khả năng. Chỉ một cặp có hai mặt 6. Xác suất là 1/11.\n\nNếu biết chính con đỏ ra 6, chỉ còn 6 cặp. Khi ấy kết quả là 1/6. Bạn thử đổi điều kiện thành “ít nhất một mặt chẵn” và tính xác suất cả hai đều chẵn nhé.",
        "Roll a fair red die and a fair blue die independently. You only know that at least one shows six. Is the chance of two sixes 1/6?\n\nSix ordered pairs start with six and six end with six. We counted (6, 6) twice, leaving 11 equally likely pairs. Only one gives two sixes, so the answer is 1/11.\n\nKnowing the red die shows six leaves just six pairs, giving 1/6. What is the chance both are even given at least one even result?",
      ),
    },
    {
      id: "so-le",
      title: t(
        "Vì sao cộng các số lẻ lại ra một hình vuông?",
        "Why do consecutive odd numbers make a square?",
      ),
      body: t(
        "Xếp 9 viên gạch thành hình vuông 3 × 3. Để mở rộng thành 4 × 4, thêm một hàng 3 viên, một cột 3 viên và một viên ở góc. Lớp viền mới có 7 viên.\n\nVới số nguyên n ≥ 1, từ cạnh n − 1 lên cạnh n cần thêm 2(n − 1) + 1 = 2n − 1 viên. Xếp lần lượt các lớp từ một viên ở giữa, ta được 1 + 3 + … + (2n − 1) = n².\n\nBạn có thể dùng cách xếp này để tính nhanh tổng từ 11 đến 29, chỉ lấy số lẻ, bằng hiệu hai số chính phương không?",
        "Arrange nine tiles in a 3 × 3 square. To make a 4 × 4 square, add a row of three, a column of three and a corner tile. That is seven more tiles.\n\nFor every integer n ≥ 1 the next border has 2(n − 1) + 1 = 2n − 1 tiles. Starting with one tile, the layers give 1 + 3 + … + (2n − 1) = n².\n\nCan you add the odd numbers from 11 to 29 by subtracting two squares?",
      ),
    },
    {
      id: "trung-vi",
      title: t(
        "Một lần kẹt xe làm thay đổi số trung bình thế nào?",
        "How does one traffic jam affect the mean?",
      ),
      body: t(
        "Ví dụ, thời gian đến trường trong năm ngày là 12, 13, 14, 16 và 45 phút. Trung bình là 100/5 = 20 phút. Vậy mà có bốn ngày bạn đi nhanh hơn con số ấy.\n\nTrung vị là giá trị đứng giữa sau khi sắp xếp, ở đây là 14 phút. Nếu chuyến đi dài nhất tăng từ 45 lên 60 phút, trung bình tăng thêm 3 phút còn trung vị giữ nguyên.\n\nĐể mô tả một ngày điển hình, bạn có thể chọn trung vị. Để tính tổng thời gian cả tuần, dùng trung bình nhân số ngày. Nếu cần đến đúng giờ cả năm ngày, bạn còn muốn biết điều gì?",
        "Suppose five trips to school take 12, 13, 14, 16 and 45 minutes. The mean is 100/5 = 20 minutes, yet four trips were quicker.\n\nThe median is the middle value in sorted order, here 14 minutes. Changing 45 to 60 raises the mean by three minutes while the median stays put.\n\nThe median describes a typical day. The mean times five gives the total. What else would you want to know to arrive on time every day?",
      ),
    },
    {
      id: "leo-nui",
      title: t("Đi lên rồi đi xuống: có lúc nào bạn ở đúng chỗ cũ, đúng giờ cũ?", "Up one day, down the next: same place at the same time?"),
      body: t(
        "Hôm nay bạn leo núi theo một con đường, xuất phát lúc 7 giờ và đến đỉnh lúc 17 giờ. Hôm sau bạn xuống đúng con đường ấy, cũng từ 7 đến 17 giờ, nhanh chậm tùy ý. Có chắc chắn tồn tại một thời điểm mà hai ngày bạn đứng ở cùng một chỗ không?\n\nGọi L > 0 là chiều dài đường, u(t) và x(t) là khoảng cách tính từ chân núi ở ngày đi lên và ngày đi xuống. Đặt d(t) = u(t) − x(t). Ta có d(7) = 0 − L < 0 và d(17) = L − 0 > 0. Vị trí của bạn thay đổi liên tục nên d liên tục trên [7; 17]. Theo định lí giá trị trung gian, có t nằm giữa 7 và 17 để d(t) = 0.\n\nĐịnh lí cho biết thời điểm ấy tồn tại, nhưng không cho biết đó là mấy giờ. Nếu được phép dịch chuyển tức thời, kết luận còn đúng không? Vì sao?",
        "You climb a path from 7:00 to 17:00. The next day you walk down the same path, also from 7:00 to 17:00, at any pace. Must there be a time when you stand at the same spot on both days?\n\nLet L > 0 be the path length, u(t) and x(t) the distance from the foot on the way up and on the way down, and d(t) = u(t) − x(t). Then d(7) = 0 − L < 0 and d(17) = L − 0 > 0. Your position changes continuously, so d is continuous on [7, 17]. By the intermediate value theorem, d(t) = 0 for some t between 7 and 17.\n\nThe theorem says the moment exists, not when it is. Would this still hold if you could teleport? Why?",
      ),
    },
    {
      id: "luat-72",
      title: t("Quy tắc 72: nhẩm nhanh bao lâu thì tiền gấp đôi", "The rule of 72: how long until money doubles?"),
      body: t(
        "Giả sử một khoản tiền sinh lãi kép r > 0 mỗi năm, lãi suất không đổi, không rút và chưa tính thuế, phí. Sau n năm, số tiền nhân lên (1 + r)ⁿ lần. Muốn gấp đôi thì (1 + r)ⁿ = 2, tức là n = ln 2 / ln(1 + r).\n\nQuy tắc 72 ước lượng n ≈ 72 / (lãi suất tính theo %). Với 8%, quy tắc cho 9 năm, còn công thức cho khoảng 9,01 năm. Ví dụ 100 triệu đồng sau 9 năm thành khoảng 199,9 triệu. Nếu chỉ nhập lãi vào cuối mỗi năm, phải đợi hết năm thứ 10 mới đạt ít nhất 200 triệu.\n\nĐây chỉ là phép xấp xỉ. Với 2%, quy tắc cho 36 năm, giá trị đúng khoảng 35 năm. Với 20%, quy tắc cho 3,6 năm, giá trị đúng khoảng 3,8 năm. Nếu lạm phát là 4% mỗi năm, sau bao lâu sức mua của một khoản tiền để yên còn một nửa?",
        "Suppose money earns compound interest at a fixed yearly rate r > 0, with no withdrawals, taxes or fees. After n years it has grown by (1 + r)ⁿ. Doubling means (1 + r)ⁿ = 2, so n = ln 2 / ln(1 + r).\n\nThe rule of 72 estimates n ≈ 72 / (rate in percent). At 8% it gives 9 years, while the formula gives about 9.01. For instance, 100 grows to about 199.9 after 9 years. With interest credited only at year-end, the balance first reaches at least 200 at the end of year 10.\n\nIt is only an approximation. At 2% it gives 36 years against a true value near 35. At 20% it gives 3.6 years against about 3.8. With 4% inflation a year, how long until idle money loses half its buying power?",
      ),
    },
    {
      id: "hang-rao",
      title: t("40 m lưới, một bức tường: rào vườn thế nào cho rộng nhất?", "40 m of fencing and one wall: what is the largest garden?"),
      body: t(
        "Bạn có 40 m lưới để rào một mảnh vườn hình chữ nhật áp vào một bức tường đủ dài, nên chỉ cần rào ba cạnh. Gọi x (mét) là mỗi cạnh vuông góc với tường. Cạnh song song là 40 − 2x, với 0 < x < 20. Diện tích là S = x(40 − 2x).\n\nHai số dương 2x và 40 − 2x có tổng 40. Theo bất đẳng thức AM–GM, 2x(40 − 2x) ≤ 20² = 400, nên S ≤ 200. Dấu bằng xảy ra khi 2x = 40 − 2x, tức x = 10. Vườn tốt nhất rộng 10 m, dài 20 m, diện tích 200 m².\n\nĐáp án không phải hình vuông, vì bức tường đã rào giúp một cạnh. Nếu phải rào cả bốn cạnh bằng 40 m lưới, diện tích lớn nhất là bao nhiêu?",
        "You have 40 m of fencing for a rectangular garden against a long wall, so only three sides need fencing. Let x (metres) be each side perpendicular to the wall. The parallel side is 40 − 2x with 0 < x < 20, and the area is S = x(40 − 2x).\n\nThe positive numbers 2x and 40 − 2x add to 40. By AM–GM, 2x(40 − 2x) ≤ 20² = 400, so S ≤ 200. Equality holds when 2x = 40 − 2x, that is x = 10. The best garden is 10 m by 20 m, with area 200 m².\n\nIt is not a square because the wall covers one side for free. If all four sides needed fencing, what would the largest area be?",
      ),
    },
    {
      id: "xet-nghiem-bayes",
      title: t(
        "Xét nghiệm chính xác 90%: vì sao dương tính vẫn chỉ khoảng 8% khả năng mắc bệnh?",
        "A 90% accurate test: why is a positive result only about 8%?",
      ),
      body: t(
        "Phòng khám có xét nghiệm nhanh cho một căn bệnh hiếm gặp. Trong 1.000 người đến xét nghiệm, trung bình chỉ có 10 người mắc bệnh. Xét nghiệm phát hiện đúng 90% người mắc bệnh, nhưng cũng báo dương tính với 10% người khỏe mạnh. Bạn nhận kết quả dương tính. Khả năng bạn thực sự mắc bệnh là bao nhiêu?\n\nHãy thử với 1.000 người như trên. Trong 10 người bệnh, có 9 người nhận kết quả dương tính. Trong 990 người khỏe mạnh, có 99 người dương tính giả. Tổng cộng có 108 người dương tính, nhưng chỉ 9 người trong số đó thực sự mắc bệnh. Tỉ lệ là 9/108 = 1/12 ≈ 8,3%.\n\nGọi A là biến cố mắc bệnh và B là biến cố có kết quả dương tính. Xác suất có điều kiện P(A | B) là khả năng A xảy ra khi đã biết B xảy ra. Công thức Bayes viết P(A | B) = P(B | A) × P(A) / P(B). Ở đây P(B | A) = 0,9, P(A) = 0,01, còn P(B) = 0,9 × 0,01 + 0,1 × 0,99 = 0,108, nên P(A | B) = 0,009/0,108 ≈ 8,3%.\n\nCon số 90% là tỉ lệ dương tính trong nhóm đã biết mắc bệnh, không phải tỉ lệ mắc bệnh trong nhóm dương tính. Vì bệnh hiếm, phần lớn người dương tính lại đến từ nhóm khỏe mạnh đông gấp nhiều lần. Đó là lí do các bác sĩ thường xác nhận bằng xét nghiệm thứ hai.\n\nGiả sử làm lại đúng xét nghiệm đó lần nữa, hai lần độc lập, cùng độ chính xác 90% và tỉ lệ dương tính giả 10%. Lần thứ hai vẫn dương tính. Khi đó khả năng mắc bệnh là bao nhiêu?",
        "A clinic offers a rapid test for a rare condition. Out of 1,000 people tested, on average only 10 have the condition. The test catches 90% of people who have it, but also returns positive for 10% of healthy people. You test positive. What is the chance you actually have the condition?\n\nTry 1,000 people. Of the 10 who are ill, 9 test positive. Of the 990 who are healthy, 99 test positive falsely. That makes 108 positive results, but only 9 belong to people who are ill. The share is 9/108 = 1/12 ≈ 8.3%.\n\nLet A be the event of having the condition and B the event of testing positive. The conditional probability P(A | B) is the chance of A once we know B happened. Bayes' formula gives P(A | B) = P(B | A) × P(A) / P(B). Here P(B | A) = 0.9, P(A) = 0.01 and P(B) = 0.9 × 0.01 + 0.1 × 0.99 = 0.108, so P(A | B) = 0.009/0.108 ≈ 8.3%.\n\nThe 90% figure is the share of positive tests among people known to be ill, not the share of ill people among positive tests. Because the condition is rare, most positive results come from the much larger healthy group. That is why doctors usually confirm with a second test.\n\nSuppose the same test is repeated independently, with the same 90% detection rate and 10% false-positive rate, and the second result is positive too. What is the chance of being ill now?",
      ),
      answer: t(
        "Sau lần đầu, xác suất mắc bệnh là 1/12. Dùng 1/12 làm xác suất ban đầu mới: P = (0,9 × 1/12) / (0,9 × 1/12 + 0,1 × 11/12) = 0,9/2 = 45%. Kiểm lại trên 1.000 người: sau lần dương tính đầu có 108 người, trong đó 9 người bệnh và 99 người khỏe. Lần hai có khoảng 8,1 người bệnh và 9,9 người khỏe dương tính, nên 8,1/18 = 45%. Hai lần dương tính độc lập nâng khả năng từ khoảng 8,3% lên 45%, nhưng vẫn chưa đủ để khẳng định.",
        "After the first positive, the probability is 1/12. Use that as the new prior: P = (0.9 × 1/12) / (0.9 × 1/12 + 0.1 × 11/12) = 0.9/2 = 45%. Check with 1,000 people: the 108 first positives include 9 ill and 99 healthy people. About 8.1 of the ill and 9.9 of the healthy test positive again, giving 8.1/18 = 45%. Two independent positives raise the chance from about 8.3% to 45%, still short of certainty.",
      ),
    },
    {
      id: "gap-giay-mat-trang",
      title: t("Gấp đôi một tờ giấy 42 lần, bạn chạm tới Mặt Trăng?", "Fold a sheet of paper 42 times. Do you reach the Moon?"),
      body: t(
        "Một tờ giấy thường dày khoảng 0,1 mm. Bạn gấp đôi nó liên tiếp 42 lần, mỗi lần gấp đúng vào giữa. Tất nhiên giấy thật không chịu nổi 42 lần gấp, nhưng cứ thử xem bề dày tăng thế nào.\n\nMỗi lần gấp đôi làm bề dày nhân 2. Sau n lần, bề dày là 0,1 × 2ⁿ mm. Với n = 10, ta được 102,4 mm, tức khoảng 10 cm. Con số còn nhỏ nên dễ khiến ta đoán 42 lần chỉ dày cỡ vài mét.\n\nNhưng 2⁴⁰ đã bằng 1.099.511.627.776, xấp xỉ 1,1 nghìn tỉ. Sau 30 lần gấp, bề dày là 0,1 × 2³⁰ mm ≈ 107 km, đã vượt độ cao 100 km thường được xem là ranh giới không gian. Sau 42 lần, bề dày là 0,1 × 2⁴² mm ≈ 439.805 km. Khoảng cách trung bình từ Trái Đất đến Mặt Trăng khoảng 384.400 km.\n\nSự khác biệt nằm ở tốc độ tăng. Tăng tuyến tính cộng thêm một lượng cố định mỗi bước; tăng theo hàm mũ nhân cùng một hệ số mỗi bước. Về lâu dài, hàm mũ vượt qua mọi đường thẳng, dù những bước đầu trông rất chậm.\n\nNếu ban đầu là một tờ giấy dày 0,2 mm, cần gấp đôi ít nhất bao nhiêu lần để vượt khoảng cách trung bình Trái Đất – Mặt Trăng? Vì sao đáp án không phải là 40 × 2 = 80 lần?",
        "A sheet of paper is about 0.1 mm thick. You fold it in half 42 times in a row, each fold exactly in the middle. Real paper would never tolerate 42 folds, but imagine how the thickness grows.\n\nEvery fold doubles the thickness. After n folds it is 0.1 × 2ⁿ mm. At n = 10 that gives 102.4 mm, roughly 10 cm. The number still looks small, so it is tempting to guess that 42 folds end at a few metres.\n\nYet 2⁴⁰ is 1,099,511,627,776, about 1.1 trillion. After 30 folds the thickness is 0.1 × 2³⁰ mm ≈ 107 km, already past the 100 km line commonly used as the edge of space. After 42 folds it is 0.1 × 2⁴² mm ≈ 439,805 km. The average distance from Earth to the Moon is about 384,400 km.\n\nThe difference is in the speed of growth. Linear growth adds the same amount each step. Exponential growth multiplies by the same factor each step. In the long run it overtakes every straight line, even when the first steps look slow.\n\nIf the sheet were 0.2 mm thick, how many folds would it take to pass the average Earth–Moon distance? Why is the answer not 40 × 2 = 80 folds?",
      ),
      answer: t(
        "Với n lần gấp, bề dày là 0,2 × 2ⁿ mm. Sau 40 lần: 0,2 × 2⁴⁰ mm ≈ 219.902 km, chưa tới. Sau 41 lần: ≈ 439.805 km, đã vượt 384.400 km. Đáp án là 41 lần. Không thể nhân đôi số lần gấp khi nhân đôi bề dày ban đầu, vì 2ⁿ không tỉ lệ thuận với n; tăng gấp đôi bề dày chỉ cộng thêm đúng một lần gấp.",
        "After n folds the thickness is 0.2 × 2ⁿ mm. At 40 folds it is about 219,902 km, not enough. At 41 folds it is about 439,805 km, beyond 384,400 km. So the answer is 41 folds. Doubling the starting thickness does not double the number of folds, because 2ⁿ does not grow in proportion to n; doubling the thickness adds just one fold.",
      ),
    },
    {
      id: "backtest-trend-dao-chieu",
      title: t(
        "Backtest chiến lược trend và đảo chiều: 72 phiên cuối có đủ để tin?",
        "Backtesting trend and reversal strategies: is the final 72-session sample enough?",
      ),
      body: t(
        "Để trả lời câu hỏi “chiến lược này có thắng thị trường không?”, nhóm Bàn Toán chạy lại hai quy tắc giao dịch đơn giản trên bộ dữ liệu dạy học của phòng thí nghiệm: 380 phiên theo ngày, từ 02/01/2024 đến 16/06/2025. Đây là dữ liệu mô phỏng cố định, không phải giá thật của một mã chứng khoán hay tiền mã hóa.\n\nCả hai chiến lược chỉ ở trạng thái nắm giữ hoặc cầm tiền, không vay, không bán khống. Chiến lược trend mua khi giá đóng cửa hơn trung bình 10 phiên; chiến lược đảo chiều mua khi giá đóng cửa dưới trung bình 20 phiên. Lệnh vào ở giá mở cửa phiên kế tiếp. Chi phí mỗi chiều gồm phí và trượt giá: 10 điểm cơ bản cho trend, 12 điểm cơ bản cho đảo chiều. Sau 20 phiên khởi động, 360 phiên còn lại chia theo thời gian thành 216 phiên phát triển, 72 phiên kiểm tra lựa chọn và 72 phiên kiểm tra cuối.\n\nKết quả của trend: ở mẫu phát triển, lãi ròng 13,03% so với mua và giữ 11,04%; nhưng chi phí lên 346,36 đơn vị vì có 17 vòng mua bán. Ở mẫu kiểm tra lựa chọn, trend lỗ 3,87% trong khi mua và giữ lãi 9,61%, kém 13,48 điểm phần trăm. Đến 72 phiên cuối, trend lỗ 1,84% còn mua và giữ lỗ 9,28%, nhờ hơn 7,44 điểm phần trăm và mức giảm sâu nhất chỉ 5,95% so với 15,37%. Riêng mẫu cuối đạt cả bốn điều kiện mô tả, nhưng khoảng tin cậy bootstrap 90% cho chênh lệch lợi suất trung bình mỗi phiên là [−0,077; +0,313] điểm phần trăm, tức chứa cả 0. Đổi cửa sổ trung bình sang 5 hoặc 20 phiên, trend vẫn thua ở mẫu kiểm tra lựa chọn.\n\nChiến lược đảo chiều kém mua và giữ ở hai mẫu đầu, lần lượt 17,21 và 6,05 điểm phần trăm. Ở mẫu cuối, nó chỉ hơn 0,95 điểm phần trăm trước khi nhân đôi chi phí; sau khi nhân đôi chi phí, chênh lệch thành −0,10 điểm phần trăm. Mức giảm sâu nhất của đảo chiều ở mẫu này là 13,44%, vượt giới hạn 5%.\n\nKết luận: trên dữ liệu này chưa có bằng chứng vững chắc rằng một quy tắc trung bình động đơn giản tạo được lợi thế ổn định sau chi phí. Một mẫu kiểm tra đẹp có thể chỉ phản ánh giai đoạn thị trường đó. Báo cáo đầy đủ có bảng số liệu, biểu đồ vốn, kiểm định bootstrap và phần giới hạn phương pháp.\n\nNếu chỉ được xem 72 phiên kiểm tra cuối của trend, bạn có triển khai chiến lược không? Cần thêm bằng chứng nào trước khi quyết định?",
        "To ask whether a strategy beats the market, we re-ran two simple rules on the lab's teaching dataset: 380 daily sessions from 2 January 2024 to 16 June 2025. The prices are a fixed simulation, not real quotes for any stock or cryptocurrency.\n\nBoth strategies are long or in cash, with no borrowing or short selling. The trend rule buys when the close is above its 10-session average; the reversal rule buys when the close is below its 20-session average. Orders fill at the next session's open. Per-side costs include fees and slippage: 10 basis points for trend and 12 for reversal. After a 20-session warm-up, the remaining 360 sessions split chronologically into 216 development, 72 validation and 72 final test sessions.\n\nTrend earned 13.03% in development against 11.04% for buy-and-hold, but paid 346.36 in costs over 17 round trips. In validation it lost 3.87% while buy-and-hold gained 9.61%, a gap of 13.48 percentage points. In the final 72 sessions it lost 1.84% against a 9.28% loss for buy-and-hold, a gain of 7.44 points with a worst drawdown of 5.95% versus 15.37%. Only the final sample met all four descriptive checks, yet the 90% bootstrap interval for the mean daily gap is [−0.077, +0.313] percentage points, which includes zero. Changing the average to 5 or 20 sessions still leaves trend behind in validation.\n\nThe reversal rule trailed buy-and-hold in the first two samples by 17.21 and 6.05 percentage points. In the final sample it edged ahead by only 0.95 points before costs doubled; with doubled costs the gap turned into a 0.10-point shortfall, and its 13.44% drawdown exceeded the 5% limit.\n\nConclusion: in this dataset there is no robust evidence that a simple moving-average rule earns a stable edge after costs. A flattering test sample may just reflect one market regime. The full report gives the tables, equity curves, bootstrap details and limitations.\n\nIf you had seen only trend's final 72 sessions, would you deploy it? What further evidence would you demand?",
      ),
      answer: t(
        "Không nên chỉ dựa vào 72 phiên cuối. Mẫu đó có ít phiên và chỉ 5 vòng giao dịch; kết quả tốt đến từ việc tránh được một phần giai đoạn giảm, chứ chưa chứng minh quy tắc có lợi thế lặp lại. Cần dữ liệu thật đã điều chỉnh cổ tức và chia tách, kiểm tra tuần tự theo thời gian, thử nhiều chế độ chi phí và biến động, báo cáo mọi biến thể đã thử, và một giai đoạn mới chưa từng dùng để chốt quy tắc. Khoảng tin cậy chứa 0 và việc thua ở mẫu kiểm tra lựa chọn là hai dấu hiệu cảnh báo rõ nhất.",
        "Not from those 72 sessions alone. The sample is short and contains only five round trips. Its gain came from avoiding part of a decline, which does not prove the rule has a repeatable edge. You would want real data adjusted for splits and dividends, a walk-forward or sequential test, several cost and volatility regimes, every variant tried reported, and a fresh period never used to choose the rule. The confidence interval containing zero and the validation loss are the two clearest warnings.",
      ),
    },
  ].map((p) => ({ ...p, stamp: 0, mine: false, target: "", author: "Bàn Toán" }));
}

export default function Blog() {
  const { search } = useRoute();
  const id = new URLSearchParams(search).get("bai") || "";
  return <Board key={id} id={id} />;
}

function Board({ id }: { id: string }) {
  const lang = useLang();
  const t: Translate = (vi, en) => (lang === "en" ? en : vi);
  const { go } = useRoute();
  const [feed, setFeed] = useState<Feed>();
  const [failure, fail] = useState(0);
  const [notice, say] = useState("");
  const [query, filter] = useState("");
  const [writing, write] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [target, reply] = useState<Item>();
  const [busy, setBusy] = useState(false);
  const [pages, show] = useState<string[]>([]);
  const [version, reload] = useState(0);
  const box = useRef<HTMLTextAreaElement>(null);
  const endpoint = "/api/blog?id=" + encodeURIComponent(id) + "&before=" + (pages.at(-1) ?? "");
  const seeds = readings(t);
  const post = seeds.find((p) => p.id === id) ?? feed?.post;
  const items = feed?.items ?? [];
  const last = items.at(-1);
  function changePage(next: string[]) {
    show(next);
    setFeed(undefined);
    window.scrollTo(0, 0);
  }
  const author = (p: Item) =>
    p.stamp ? (p.mine ? t("Bạn", "You") : t("Bạn đọc", "Reader")) + " · " + p.author : p.author;
  const stamp = (p: Item) =>
    p.stamp
      ? " · " +
        new Date(Number(p.stamp)).toLocaleString(lang === "en" ? "en-GB" : "vi-VN", {
          dateStyle: "short",
          timeStyle: "short",
        })
      : "";
  useEffect(() => {
    const controller = new AbortController();
    let running = false;
    const load = async () => {
      if (running) return;
      running = true;
      try {
        const res = await fetch(endpoint, { cache: "no-store", signal: controller.signal });
        if (!res.ok) throw res.status;
        const value = await res.json();
        if (!Array.isArray(value.items)) throw 503;
        if (!controller.signal.aborted) {
          setFeed(value);
          fail(0);
        }
      } catch (e) {
        if (!controller.signal.aborted) {
          if (e === 404) setFeed(undefined);
          fail(typeof e === "number" ? e : 503);
        }
      } finally {
        running = false;
      }
    };
    void load();
    const timer = setInterval(
      () => {
        if (!document.hidden) void load();
      },
      id ? 10000 : 30000,
    );
    return () => {
      controller.abort();
      clearInterval(timer);
    };
  }, [endpoint, version, id]);

  async function send(action: string, item?: Item) {
    if (busy) return;
    if (
      action === "remove" &&
      !confirm(
        t(
          "Xóa nội dung này? Xóa bài sẽ xóa cả cuộc thảo luận.",
          "Delete this? Deleting a post removes its discussion too.",
        ),
      )
    )
      return;
    setBusy(true);
    say("");
    try {
      const res = await fetch("/api/blog?id=" + encodeURIComponent(item?.title ? "" : id), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          action === "publish" ? { action, title, body, target: target?.id } : { action, id: item?.id },
        ),
      });
      if (!res.ok) throw res.status;
      const value = await res.json();
      if (action === "publish") {
        setBody("");
        setTitle("");
        reply(undefined);
        if (!id) {
          go(link(value.id));
          return;
        }
        show([]);
        say(t("Đã gửi bình luận.", "Comment sent."));
      } else if (action === "report") say(t("Đã đánh dấu để quản trị viên xem xét.", "Flagged for review."));
      else if (item?.title) {
        go("/blog");
        return;
      } else if (item?.id === target?.id) reply(undefined);
      reload((n) => n + 1);
    } catch (e) {
      say(
        e === 429
          ? t("Bạn gửi quá nhanh. Thử lại sau một phút.", "Please wait a minute before posting again.")
          : t(
              "Chưa thực hiện được. Kiểm tra kết nối, cookie và bài đang trả lời.",
              "Could not complete the action. Check your connection, cookies and reply target.",
            ),
      );
    } finally {
      setBusy(false);
    }
  }
  const tools = (p: Item) =>
    p.stamp > 0 && (
      <button disabled={busy} onClick={() => void send(p.mine ? "remove" : "report", p)}>
        {p.mine ? t("Xóa", "Delete") : t("Báo cáo", "Report")}
      </button>
    );
  const form = (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void send("publish");
      }}
    >
      {!id && (
        <label>
          {t("Tiêu đề", "Title")}
          <input
            disabled={busy}
            required
            maxLength={120}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
      )}
      {target && (
        <aside>
          {t("Trả lời", "Reply to")} {author(target)} · {target.body.slice(0, 65)}{" "}
          <button type="button" onClick={() => reply(undefined)}>
            {t("Hủy", "Cancel")}
          </button>
        </aside>
      )}
      <label>
        {id ? t("Bình luận", "Comment") : t("Nội dung bài viết", "Post text")}
        <textarea
          disabled={busy}
          ref={box}
          required
          maxLength={id ? 1200 : 6000}
          rows={id ? 3 : 9}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder={t("Chia sẻ cách làm hoặc đặt câu hỏi…", "Share a method or ask a question…")}
        />
      </label>
      <small>
        {t(
          "Nội dung công khai. Đừng ghi thông tin cá nhân. Dùng trình duyệt này để xóa bài.",
          "Public discussion. Leave out personal details. Use this browser to delete your posts.",
        )}{" "}
        {feed && " · " + feed.me}
      </small>
      <div className="blogbar">
        <button
          className="bloggo"
          disabled={busy || !feed || !!failure || !body.trim() || (!id && !title.trim())}
        >
          {id ? t("Gửi bình luận", "Send comment") : t("Đăng bài", "Publish")}
        </button>
        {!id && (
          <button type="button" onClick={() => write(false)}>
            {t("Đóng", "Close")}
          </button>
        )}
      </div>
    </form>
  );
  const list = [...items, ...(pages.length ? [] : seeds)].filter((p) =>
    fold(p.title + " " + p.body).includes(fold(query.trim())),
  );
  return (
    <PageFrame kicker={t("Học · Cộng đồng", "Learn · Community")} title={post?.title ?? "Blog Bàn Toán"}>
      <div className="btblog">
        {id ? (
          <div className="blogbar">
            <A href="/blog">← Blog</A>
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(location.href);
                  say(t("Đã sao chép liên kết.", "Link copied."));
                } catch {
                  say(location.href);
                }
              }}
            >
              {t("Sao chép liên kết", "Copy link")}
            </button>
            {post && tools(post)}
          </div>
        ) : (
          <div className="blogbar">
            <input
              type="search"
              aria-label={t("Tìm bài", "Search posts")}
              placeholder={t("Tìm trong bài đã tải…", "Search loaded posts…")}
              value={query}
              onChange={(e) => filter(e.target.value)}
            />
            <button className="bloggo" onClick={() => write(!writing)}>
              {t("+ Viết bài", "+ Write a post")}
            </button>
          </div>
        )}
        {failure !== 0 && (
          <aside role="alert">
            {failure === 404
              ? t("Bài không tồn tại hoặc đã bị xóa.", "Post not found or removed.")
              : t(
                  "Chưa kết nối được với cộng đồng. Bạn vẫn đọc được bài có sẵn.",
                  "Community unavailable. Built-in posts are still available.",
                )}{" "}
            <button onClick={() => reload((n) => n + 1)}>{t("Thử lại", "Retry")}</button>
          </aside>
        )}
        {!feed && !failure && <p>{t("Đang tải…", "Loading…")}</p>}
        {!id && writing && form}
        {!id &&
          list.map((p) => (
            <article key={p.id}>
              <small>
                {author(p)}
                {stamp(p)}
              </small>
              <h2>
                <A href={link(p.id)}>{p.title}</A>
              </h2>
              <p>
                {p.body.split("\n")[0]?.slice(0, 160)}
                {(p.body.split("\n")[0]?.length ?? 0) > 160 ? "…" : ""}
              </p>
            </article>
          ))}
        {!id && !list.length && <p>{t("Không tìm thấy bài phù hợp.", "No matching posts.")}</p>}
        {id && post && (
          <>
            <article>
              <small>
                {author(post)}
                {stamp(post)}
              </small>
              <p>{post.body}</p>
              {"answer" in post && typeof post.answer === "string" && (
                <details>
                  <summary style={{ cursor: "pointer" }}>{t("Xem lời giải", "Show solution")}</summary>
                  <p>{post.answer}</p>
                </details>
              )}
            </article>
            <h2>{t("Trò chuyện", "Discussion")}</h2>
            <small>
              {t("Mới nhất ở trên · Tự cập nhật mỗi 10 giây", "Newest first · Updates every 10 seconds")}
            </small>
            {form}
          </>
        )}
        <div role="status">{notice}</div>
        {id &&
          items.map((p) => {
            const parent = items.find((x) => x.id === p.target);
            return (
              <article key={p.id}>
                <small>
                  {author(p)}
                  {stamp(p)}
                </small>
                {p.target && (
                  <blockquote>
                    {parent
                      ? author(parent) + " · " + parent.body.slice(0, 120)
                      : t("Bình luận trước không có trong danh sách.", "Earlier comment unavailable.")}
                  </blockquote>
                )}
                <p>{p.body}</p>
                <div className="blogbar">
                  <button
                    onClick={() => {
                      reply(p);
                      box.current?.focus();
                    }}
                  >
                    {t("Trả lời", "Reply")}
                  </button>
                  {tools(p)}
                </div>
              </article>
            );
          })}
        <div className="blogbar">
          {pages.length > 0 && (
            <button onClick={() => changePage(pages.slice(0, -1))}>{t("Mới hơn", "Newer")}</button>
          )}
          {feed?.more && last && (
            <button onClick={() => changePage([...pages, last.stamp + ":" + last.id])}>
              {t("Cũ hơn", "Older")}
            </button>
          )}
        </div>
      </div>
    </PageFrame>
  );
}
