/**
 * Câu đố của ngày: mỗi câu là một chuyện nhỏ có một đáp số. Người học tự đoán, gõ số, xem gợi ý
 * nếu cần, rồi đọc "Vì sao" để thấy ý toán phía sau. Mọi đáp số được kiểm lại độc lập bằng SymPy
 * trong scripts/curious_sympy.py.
 */
export type Bi = { vi: string; en: string };

export type Puzzle = {
  id: string;
  title: Bi;
  /** Câu chuyện và câu hỏi. */
  ask: Bi;
  /** Đáp số đúng. */
  answer: number;
  /** Sai số chấp nhận (mặc định 0, tức phải đúng). */
  tol?: number;
  /** Đơn vị in sau ô trả lời. */
  unit?: Bi;
  hint: Bi;
  /** Lời giải ngắn, nói ra ý toán làm câu đố bất ngờ. */
  why: Bi;
  /** Bài trong app nói kỹ hơn về ý này. */
  href: string;
  more: Bi;
};

export const PUZZLES: Puzzle[] = [
  {
    id: "oc-sen",
    title: { vi: "Ốc sên leo giếng", en: "The snail in the well" },
    ask: {
      vi: "Một con ốc sên ở đáy giếng sâu 10 m. Ban ngày nó leo lên 3 m, ban đêm tụt xuống 2 m. Đến ngày thứ mấy thì nó lên tới miệng giếng?",
      en: "A snail sits at the bottom of a 10 m well. Each day it climbs 3 m, each night it slides back 2 m. On which day does it reach the top?",
    },
    answer: 8,
    unit: { vi: "ngày", en: "days" },
    hint: { vi: "Đừng chia 10 cho 1 vội. Ngày cuối cùng nó có tụt lại không?", en: "Don't just divide 10 by 1. Does it slide back on the last day?" },
    why: {
      vi: "Sau 7 ngày đêm nó ở độ cao 7 m. Ngày thứ 8 nó leo thêm 3 m là chạm 10 m, nên không còn đêm để tụt. Cách nghĩ \"mỗi ngày được 1 m\" chỉ đúng khi chưa tới đích.",
      en: "After 7 days and nights it is at 7 m. On day 8 it climbs 3 m and reaches 10 m, so there is no night to slide. \"One metre a day\" only holds before the finish.",
    },
    href: "/t/sequence",
    more: { vi: "Dãy số", en: "Sequences" },
  },
  {
    id: "beo-tam",
    title: { vi: "Bèo phủ ao", en: "Duckweed on the pond" },
    ask: {
      vi: "Bèo trên ao mỗi ngày phủ thêm gấp đôi diện tích hôm trước. Đến ngày thứ 30 thì bèo phủ kín ao. Bèo phủ được nửa ao vào ngày thứ mấy?",
      en: "Duckweed on a pond doubles its area every day. On day 30 it covers the whole pond. On which day did it cover half the pond?",
    },
    answer: 29,
    hint: { vi: "Nghĩ ngược lại từ ngày 30.", en: "Work backwards from day 30." },
    why: {
      vi: "Gấp đôi nửa ao là kín ao, nên nửa ao là ngày 29, chỉ một ngày trước khi kín. Tăng theo cấp số nhân trông chậm rất lâu rồi bùng lên ở cuối.",
      en: "Doubling half the pond fills it, so half was day 29, one day before. Exponential growth looks slow for a long time, then explodes at the end.",
    },
    href: "/t/exp",
    more: { vi: "Hàm mũ và lôgarit", en: "Exponentials and logs" },
  },
  {
    id: "gauss",
    title: { vi: "Phép cộng của cậu bé Gauss", en: "Young Gauss's sum" },
    ask: {
      vi: "Thầy giáo bảo cả lớp cộng tất cả các số từ 1 đến 100. Cậu bé Gauss làm xong chỉ sau một phút. Tổng bằng bao nhiêu?",
      en: "A teacher asked the class to add every number from 1 to 100. Young Gauss finished in a minute. What is the total?",
    },
    answer: 5050,
    hint: { vi: "Ghép 1 với 100, 2 với 99, 3 với 98... Mỗi cặp bằng bao nhiêu?", en: "Pair 1 with 100, 2 with 99, 3 with 98... What does each pair add to?" },
    why: {
      vi: "Có 50 cặp, mỗi cặp bằng 101, nên tổng là 50 · 101 = 5050. Đây chính là công thức tổng cấp số cộng: số số hạng nhân trung bình của số đầu và số cuối.",
      en: "There are 50 pairs of 101, so the total is 50 · 101 = 5050. This is the arithmetic series formula: the number of terms times the average of the first and last.",
    },
    href: "/t/sequence",
    more: { vi: "Cấp số cộng", en: "Arithmetic sequences" },
  },
  {
    id: "bat-tay",
    title: { vi: "Mười người bắt tay", en: "Ten handshakes" },
    ask: {
      vi: "Mười người gặp nhau, mỗi người bắt tay mỗi người khác đúng một lần. Có tất cả bao nhiêu cái bắt tay?",
      en: "Ten people meet and each shakes hands with every other person once. How many handshakes are there?",
    },
    answer: 45,
    hint: { vi: "Mỗi người bắt 9 cái. Nhưng một cái bắt tay có hai người.", en: "Each person shakes 9 hands. But each handshake involves two people." },
    why: {
      vi: "10 · 9 = 90 đếm mỗi cái bắt tay hai lần, nên còn 45. Đây là số cách chọn 2 người từ 10, tức C(10, 2).",
      en: "10 · 9 = 90 counts each handshake twice, so there are 45. That is the number of ways to choose 2 people from 10, C(10, 2).",
    },
    href: "/t/combo",
    more: { vi: "Tổ hợp", en: "Combinations" },
  },
  {
    id: "dong-ho-315",
    title: { vi: "Đồng hồ lúc 3 giờ 15", en: "The clock at 3:15" },
    ask: {
      vi: "Lúc 3 giờ 15 phút, kim giờ và kim phút tạo với nhau một góc bao nhiêu độ? (Nhiều người trả lời 0 độ.)",
      en: "At 3:15, what angle in degrees is there between the hour hand and the minute hand? (Many people say 0.)",
    },
    answer: 7.5,
    tol: 0.01,
    unit: { vi: "độ", en: "degrees" },
    hint: { vi: "Trong 15 phút, kim giờ có đứng yên ở số 3 không?", en: "In those 15 minutes, does the hour hand stay on the 3?" },
    why: {
      vi: "Kim giờ đi 30 độ mỗi giờ, nên trong 15 phút nó đi thêm 7,5 độ qua số 3. Kim phút chỉ đúng số 3, nên góc là 7,5 độ.",
      en: "The hour hand turns 30 degrees an hour, so in 15 minutes it moves 7.5 degrees past the 3. The minute hand points at the 3, so the angle is 7.5 degrees.",
    },
    href: "/t/trig",
    more: { vi: "Góc và lượng giác", en: "Angles and trigonometry" },
  },
  {
    id: "gay-bong",
    title: { vi: "Cây gậy và quả bóng", en: "The bat and the ball" },
    ask: {
      vi: "Một cây gậy và một quả bóng giá tổng cộng 110 nghìn đồng. Cây gậy đắt hơn quả bóng 100 nghìn. Quả bóng giá bao nhiêu nghìn?",
      en: "A bat and a ball cost 110 thousand đồng in total. The bat costs 100 thousand more than the ball. How many thousand does the ball cost?",
    },
    answer: 5,
    unit: { vi: "nghìn đồng", en: "thousand đồng" },
    hint: { vi: "Nếu bóng giá 10 nghìn thì gậy giá bao nhiêu? Tổng có ra 110 không?", en: "If the ball costs 10, what does the bat cost? Is the total 110?" },
    why: {
      vi: "Gọi giá bóng là x. Gậy là x + 100, nên 2x + 100 = 110 và x = 5. Câu trả lời 10 đến rất nhanh, nhưng 10 + 110 = 120. Viết phương trình giúp ta không tin vội vào trực giác.",
      en: "Let the ball cost x. The bat is x + 100, so 2x + 100 = 110 and x = 5. The answer 10 comes fast, but 10 + 110 = 120. Writing an equation stops us trusting the first guess.",
    },
    href: "/kien-thuc",
    more: { vi: "Phương trình bậc nhất", en: "Linear equations" },
  },
  {
    id: "may-may",
    title: { vi: "Năm cái máy", en: "Five machines" },
    ask: {
      vi: "5 cái máy làm xong 5 sản phẩm trong 5 phút. Hỏi 100 cái máy làm xong 100 sản phẩm trong bao nhiêu phút?",
      en: "5 machines make 5 items in 5 minutes. How many minutes do 100 machines take to make 100 items?",
    },
    answer: 5,
    unit: { vi: "phút", en: "minutes" },
    hint: { vi: "Một cái máy làm một sản phẩm mất bao lâu?", en: "How long does one machine take for one item?" },
    why: {
      vi: "Mỗi máy làm 1 sản phẩm trong 5 phút. 100 máy chạy cùng lúc thì làm 100 sản phẩm cũng trong 5 phút. Ý chính là tìm đại lượng không đổi: tốc độ của một máy.",
      en: "Each machine makes 1 item in 5 minutes. 100 machines working at once make 100 items in the same 5 minutes. The key is finding what stays fixed: one machine's rate.",
    },
    href: "/kien-thuc",
    more: { vi: "Tỉ lệ", en: "Proportion" },
  },
  {
    id: "giai-thua-100",
    title: { vi: "Số 0 ở cuối 100!", en: "Zeros at the end of 100!" },
    ask: {
      vi: "100! là tích 1 · 2 · 3 · ... · 100, một số có 158 chữ số. Nó kết thúc bằng bao nhiêu chữ số 0?",
      en: "100! is the product 1 · 2 · 3 · ... · 100, a number with 158 digits. How many zeros does it end with?",
    },
    answer: 24,
    unit: { vi: "chữ số 0", en: "zeros" },
    hint: { vi: "Mỗi số 0 cuối cần một cặp 2 và 5. Số 5 hiếm hơn. Đừng quên 25, 50, 75, 100.", en: "Each final zero needs a 2 and a 5. Fives are rarer. Don't forget 25, 50, 75 and 100." },
    why: {
      vi: "Có 20 bội của 5 đến 100, và 4 số trong đó (25, 50, 75, 100) góp thêm một thừa số 5 nữa. Tổng cộng 24 thừa số 5, nên có 24 chữ số 0.",
      en: "There are 20 multiples of 5 up to 100, and 4 of them (25, 50, 75, 100) add another factor of 5. That is 24 fives, so 24 zeros.",
    },
    href: "/kien-thuc",
    more: { vi: "Ước và bội", en: "Factors and multiples" },
  },
  {
    id: "van-toc-tb",
    title: { vi: "Lên dốc, xuống dốc", en: "Up the hill, down the hill" },
    ask: {
      vi: "Bạn đạp xe lên một con dốc với vận tốc 30 km/h, rồi xuống lại đúng con dốc đó với 60 km/h. Vận tốc trung bình cả đi lẫn về là bao nhiêu km/h?",
      en: "You ride up a hill at 30 km/h and back down the same hill at 60 km/h. What is your average speed for the round trip in km/h?",
    },
    answer: 40,
    unit: { vi: "km/h", en: "km/h" },
    hint: { vi: "Thử với con dốc dài 60 km. Mỗi lượt mất bao nhiêu giờ?", en: "Try a 60 km hill. How many hours does each way take?" },
    why: {
      vi: "Với dốc 60 km: lên mất 2 giờ, xuống mất 1 giờ, đi 120 km trong 3 giờ, tức 40 km/h chứ không phải 45. Thời gian chạy chậm dài hơn nên kéo trung bình xuống. Đây là trung bình điều hòa.",
      en: "With a 60 km hill: 2 hours up, 1 hour down, 120 km in 3 hours, so 40 km/h, not 45. The slow leg lasts longer and pulls the average down. This is the harmonic mean.",
    },
    href: "/t/ineq",
    more: { vi: "Các loại trung bình", en: "Kinds of mean" },
  },
  {
    id: "gap-giay-10",
    title: { vi: "Gấp tờ giấy 10 lần", en: "Fold a sheet 10 times" },
    ask: {
      vi: "Một tờ giấy dày 0,1 mm. Nếu gấp đôi được 10 lần liên tiếp, xấp giấy dày bao nhiêu mm?",
      en: "A sheet of paper is 0.1 mm thick. If you could fold it in half 10 times, how thick would the stack be in mm?",
    },
    answer: 102.4,
    tol: 0.01,
    unit: { vi: "mm", en: "mm" },
    hint: { vi: "Mỗi lần gấp, độ dày nhân 2. Mười lần là nhân với 2^10.", en: "Each fold doubles the thickness. Ten folds multiply by 2^10." },
    why: {
      vi: "0,1 · 2^10 = 0,1 · 1024 = 102,4 mm, dày hơn một cuốn sách. Gấp 42 lần thì xấp giấy vượt khoảng cách tới Mặt Trăng. Hãy thử ở mục Đoán rồi kéo bên dưới.",
      en: "0.1 · 2^10 = 0.1 · 1024 = 102.4 mm, thicker than a book. With 42 folds the stack would pass the Moon. Try it in Guess, then slide below.",
    },
    href: "/t/exp",
    more: { vi: "Hàm mũ", en: "Exponentials" },
  },
  {
    id: "o-vuong-ban-co",
    title: { vi: "Hình vuông trên bàn cờ", en: "Squares on a chessboard" },
    ask: {
      vi: "Bàn cờ vua có 64 ô. Nếu đếm mọi hình vuông, kể cả hình 2 × 2, 3 × 3, ... đến cả bàn cờ 8 × 8, thì có tất cả bao nhiêu hình vuông?",
      en: "A chessboard has 64 squares. If you count every square, including 2 × 2, 3 × 3, ... up to the whole 8 × 8 board, how many squares are there?",
    },
    answer: 204,
    unit: { vi: "hình vuông", en: "squares" },
    hint: { vi: "Hình vuông 7 × 7 đặt được ở bao nhiêu chỗ? 2 theo chiều ngang, 2 theo chiều dọc.", en: "How many places fit a 7 × 7 square? 2 across and 2 down." },
    why: {
      vi: "Hình k × k đặt được (9 − k)² chỗ. Cộng lại: 64 + 49 + 36 + 25 + 16 + 9 + 4 + 1 = 204, tổng các số chính phương từ 1 đến 64.",
      en: "A k × k square fits in (9 − k)² places. Adding up: 64 + 49 + 36 + 25 + 16 + 9 + 4 + 1 = 204, the sum of the squares from 1 to 64.",
    },
    href: "/t/combo",
    more: { vi: "Đếm", en: "Counting" },
  },
  {
    id: "duong-cheo",
    title: { vi: "Đường chéo của thập giác", en: "Diagonals of a decagon" },
    ask: {
      vi: "Một đa giác lồi có 10 cạnh có bao nhiêu đường chéo?",
      en: "How many diagonals does a convex polygon with 10 sides have?",
    },
    answer: 35,
    unit: { vi: "đường chéo", en: "diagonals" },
    hint: { vi: "Từ mỗi đỉnh kẻ được đường chéo tới mấy đỉnh? Mỗi đường chéo bị đếm mấy lần?", en: "From each vertex, how many diagonals start? How often is each one counted?" },
    why: {
      vi: "Mỗi đỉnh nối được với 7 đỉnh không kề nó, nên 10 · 7 = 70, nhưng mỗi đường chéo đếm hai lần, còn 35. Công thức chung là n(n − 3)/2.",
      en: "Each vertex joins 7 non-neighbouring vertices, so 10 · 7 = 70, but each diagonal is counted twice, leaving 35. In general n(n − 3)/2.",
    },
    href: "/t/combo",
    more: { vi: "Tổ hợp", en: "Combinations" },
  },
  {
    id: "dong-xu-3",
    title: { vi: "Ba lần tung đồng xu", en: "Three coin tosses" },
    ask: {
      vi: "Tung một đồng xu cân đối 3 lần. Xác suất được ít nhất một lần mặt ngửa là bao nhiêu phần trăm?",
      en: "Toss a fair coin 3 times. What is the chance, in percent, of at least one head?",
    },
    answer: 87.5,
    tol: 0.01,
    unit: { vi: "%", en: "%" },
    hint: { vi: "Dễ hơn nếu tính trường hợp ngược lại: không có mặt ngửa nào.", en: "It is easier to find the opposite: no heads at all." },
    why: {
      vi: "Cả ba lần đều sấp có xác suất 1/8. Vậy ít nhất một lần ngửa là 1 − 1/8 = 7/8 = 87,5%. Mẹo \"tính phần bù\" giúp rất nhiều bài \"ít nhất một\".",
      en: "All three tails has chance 1/8. So at least one head is 1 − 1/8 = 7/8 = 87.5%. The complement trick cracks many \"at least one\" problems.",
    },
    href: "/t/probability",
    more: { vi: "Xác suất", en: "Probability" },
  },
  {
    id: "hai-xuc-xac",
    title: { vi: "Tổng hai xúc xắc", en: "Two dice" },
    ask: {
      vi: "Tung hai con xúc xắc rồi cộng số chấm. Tổng nào xuất hiện nhiều nhất?",
      en: "Roll two dice and add the spots. Which total comes up most often?",
    },
    answer: 7,
    hint: { vi: "Đếm xem mỗi tổng có bao nhiêu cách. Tổng 2 chỉ có một cách: 1 và 1.", en: "Count the ways to make each total. 2 has only one way: 1 and 1." },
    why: {
      vi: "Tổng 7 có 6 cách: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1), nhiều hơn mọi tổng khác. Vì vậy trong 36 kết quả, 7 xuất hiện với xác suất 1/6.",
      en: "7 has 6 ways: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1), more than any other total. So among the 36 outcomes, 7 has chance 1/6.",
    },
    href: "/t/probability",
    more: { vi: "Xác suất", en: "Probability" },
  },
  {
    id: "bong-nay",
    title: { vi: "Quả bóng nảy mãi", en: "The bouncing ball" },
    ask: {
      vi: "Thả một quả bóng từ độ cao 10 m. Mỗi lần chạm đất nó nảy lên bằng nửa độ cao trước đó. Nếu cứ nảy mãi, tổng quãng đường quả bóng đi được (lên và xuống) là bao nhiêu mét?",
      en: "Drop a ball from 10 m. Each bounce rises half as high as before. If it bounces forever, how far does it travel in total, up and down, in metres?",
    },
    answer: 30,
    tol: 0.01,
    unit: { vi: "m", en: "m" },
    hint: { vi: "Lần rơi đầu 10 m. Sau đó mỗi lần nảy có một lượt lên và một lượt xuống: 5 + 5, 2,5 + 2,5, ...", en: "The first drop is 10 m. Then each bounce goes up and down: 5 + 5, 2.5 + 2.5, ..." },
    why: {
      vi: "Quãng đường là 10 + 2(5 + 2,5 + 1,25 + ...) = 10 + 2 · 10 = 30 m. Vô số lần nảy nhưng tổng vẫn hữu hạn, vì đó là cấp số nhân lùi vô hạn.",
      en: "The distance is 10 + 2(5 + 2.5 + 1.25 + ...) = 10 + 2 · 10 = 30 m. Infinitely many bounces, yet a finite total: an infinite geometric series.",
    },
    href: "/t/limit",
    more: { vi: "Giới hạn và cấp số nhân", en: "Limits and geometric series" },
  },
  {
    id: "tich-lon-nhat",
    title: { vi: "Tích lớn nhất", en: "The largest product" },
    ask: {
      vi: "Hai số thực có tổng bằng 20. Tích của chúng lớn nhất là bao nhiêu?",
      en: "Two real numbers add up to 20. What is the largest their product can be?",
    },
    answer: 100,
    hint: { vi: "Thử 19 · 1, 15 · 5, 12 · 8, 11 · 9. Tích tăng khi hai số gần nhau hơn.", en: "Try 19 · 1, 15 · 5, 12 · 8, 11 · 9. The product grows as the numbers get closer." },
    why: {
      vi: "x(20 − x) là một parabol úp, đỉnh tại x = 10, cho tích 100. Bất đẳng thức Cô-si nói cùng điều đó: với tổng cố định, tích lớn nhất khi hai số bằng nhau.",
      en: "x(20 − x) is a downward parabola with vertex at x = 10, giving 100. The AM-GM inequality says the same: for a fixed sum, the product is largest when the numbers are equal.",
    },
    href: "/t/quadratic",
    more: { vi: "Hàm số bậc hai", en: "Quadratic functions" },
  },
  {
    id: "hang-rao",
    title: { vi: "Quây vườn bằng 40 m rào", en: "Fencing with 40 m" },
    ask: {
      vi: "Bạn có 40 m lưới để quây một mảnh vườn hình chữ nhật. Diện tích lớn nhất quây được là bao nhiêu mét vuông?",
      en: "You have 40 m of fencing for a rectangular garden. What is the largest area you can fence, in square metres?",
    },
    answer: 100,
    unit: { vi: "m²", en: "m²" },
    hint: { vi: "Chiều dài cộng chiều rộng luôn bằng 20 m.", en: "Length plus width is always 20 m." },
    why: {
      vi: "Dài + rộng = 20, nên diện tích là x(20 − x), lớn nhất khi x = 10: hình vuông 10 × 10 = 100 m². Trong mọi hình chữ nhật cùng chu vi, hình vuông rộng nhất.",
      en: "Length + width = 20, so the area is x(20 − x), largest at x = 10: a 10 × 10 square of 100 m². Of all rectangles with the same perimeter, the square is largest.",
    },
    href: "/t/quadratic",
    more: { vi: "Hàm số bậc hai", en: "Quadratic functions" },
  },
  {
    id: "cai-thang",
    title: { vi: "Cái thang dựa tường", en: "The ladder on the wall" },
    ask: {
      vi: "Một cái thang dài 5 m dựa vào tường, chân thang cách chân tường 3 m. Đầu thang cao bao nhiêu mét?",
      en: "A 5 m ladder leans on a wall with its foot 3 m from the wall. How high up the wall does it reach, in metres?",
    },
    answer: 4,
    tol: 0.001,
    unit: { vi: "m", en: "m" },
    hint: { vi: "Tường, mặt đất và cái thang tạo thành một tam giác vuông.", en: "The wall, the ground and the ladder make a right triangle." },
    why: {
      vi: "Theo định lý Py-ta-go: 3² + h² = 5², nên h² = 16 và h = 4. Bộ ba 3, 4, 5 là tam giác vuông nhỏ nhất có cạnh nguyên, thợ xây dùng nó để dựng góc vuông.",
      en: "By Pythagoras: 3² + h² = 5², so h² = 16 and h = 4. 3, 4, 5 is the smallest right triangle with whole sides, and builders use it to set right angles.",
    },
    href: "/t/triangle",
    more: { vi: "Hệ thức trong tam giác", en: "Triangle relations" },
  },
  {
    id: "dan-so-7-nam",
    title: { vi: "Tăng 10% mỗi năm", en: "Growing 10% a year" },
    ask: {
      vi: "Một khoản tiết kiệm tăng 10% mỗi năm và lãi được cộng dồn. Sau 7 năm, số tiền gấp khoảng bao nhiêu lần ban đầu? (Ghi hai chữ số sau dấu phẩy.)",
      en: "Savings grow 10% a year with interest compounded. After 7 years, about how many times the start is it? (Give two decimal places.)",
    },
    answer: 1.95,
    tol: 0.01,
    unit: { vi: "lần", en: "times" },
    hint: { vi: "Mỗi năm nhân với 1,1. Bảy năm là 1,1^7, không phải 1 + 7 · 0,1.", en: "Each year multiplies by 1.1. Seven years is 1.1^7, not 1 + 7 · 0.1." },
    why: {
      vi: "1,1^7 ≈ 1,95, gần gấp đôi, nhiều hơn mức 1,7 nếu chỉ cộng 10% mỗi năm. Người làm tài chính có \"quy tắc 72\": tăng r% mỗi năm thì khoảng 72/r năm gấp đôi, ở đây 72/10 ≈ 7.",
      en: "1.1^7 ≈ 1.95, nearly double, more than the 1.7 from adding 10% each year. Bankers use the \"rule of 72\": at r% a year money doubles in about 72/r years, here 72/10 ≈ 7.",
    },
    href: "/t/exp",
    more: { vi: "Hàm mũ và lãi kép", en: "Exponentials and compound interest" },
  },
  {
    id: "kim-trung-nhau",
    title: { vi: "Khi hai kim trùng nhau", en: "When the hands meet" },
    ask: {
      vi: "Lúc 12 giờ, kim giờ và kim phút trùng nhau. Sau bao nhiêu phút chúng trùng nhau lần tiếp theo? (Ghi một chữ số sau dấu phẩy.)",
      en: "At 12 o'clock the two hands overlap. After how many minutes do they overlap again? (Give one decimal place.)",
    },
    answer: 720 / 11,
    tol: 0.06,
    unit: { vi: "phút", en: "minutes" },
    hint: { vi: "Kim phút đi 6 độ mỗi phút, kim giờ đi 0,5 độ mỗi phút. Kim phút phải đuổi kịp hơn một vòng.", en: "The minute hand turns 6 degrees a minute, the hour hand 0.5. The minute hand must gain a full lap." },
    why: {
      vi: "Kim phút nhanh hơn 5,5 độ mỗi phút và cần hơn kim giờ 360 độ, nên mất 360/5,5 = 720/11 ≈ 65,5 phút, tức khoảng 1 giờ 5 phút 27 giây, không phải đúng 1 giờ 5 phút.",
      en: "The minute hand gains 5.5 degrees a minute and needs a 360-degree lead, so it takes 360/5.5 = 720/11 ≈ 65.5 minutes, about 1:05:27, not exactly 1:05.",
    },
    href: "/kien-thuc",
    more: { vi: "Toán chuyển động", en: "Motion problems" },
  },
  {
    id: "cat-banh",
    title: { vi: "Cắt bánh bằng 4 nhát", en: "Four cuts of a cake" },
    ask: {
      vi: "Cắt một chiếc bánh tròn phẳng bằng 4 nhát dao thẳng (không xếp chồng các miếng). Nhiều nhất được bao nhiêu miếng?",
      en: "Cut a flat round cake with 4 straight cuts (no stacking the pieces). What is the largest number of pieces?",
    },
    answer: 11,
    unit: { vi: "miếng", en: "pieces" },
    hint: { vi: "Nhát thứ k cắt qua mọi nhát trước thì tạo thêm k miếng mới.", en: "If cut number k crosses every earlier cut, it makes k new pieces." },
    why: {
      vi: "Số miếng là 1 + 1 + 2 + 3 + 4 = 11. Câu trả lời 8 (cắt qua tâm) bỏ lỡ cách cho các nhát cắt nhau ở nhiều điểm khác nhau. Công thức chung là n(n + 1)/2 + 1.",
      en: "The pieces number 1 + 1 + 2 + 3 + 4 = 11. The answer 8 (all through the centre) misses letting the cuts cross at different points. In general n(n + 1)/2 + 1.",
    },
    href: "/t/sequence",
    more: { vi: "Dãy số", en: "Sequences" },
  },
  {
    id: "tat-trong-toi",
    title: { vi: "Tất trong phòng tối", en: "Socks in the dark" },
    ask: {
      vi: "Trong ngăn kéo có 6 chiếc tất đỏ và 6 chiếc tất xanh lẫn lộn. Phòng tối om. Cần lấy ít nhất bao nhiêu chiếc để chắc chắn có hai chiếc cùng màu?",
      en: "A drawer holds 6 red socks and 6 blue socks, mixed up. The room is dark. What is the fewest socks you must take to be sure of two of the same colour?",
    },
    answer: 3,
    unit: { vi: "chiếc", en: "socks" },
    hint: { vi: "Hai chiếc đầu tệ nhất là khác màu nhau. Chiếc thứ ba thì sao?", en: "At worst the first two differ. What about the third?" },
    why: {
      vi: "Chỉ có 2 màu, nên trong 3 chiếc chắc chắn có 2 chiếc cùng màu. Đây là nguyên lý Đi-rích-lê: nhốt 3 con thỏ vào 2 chuồng thì có chuồng chứa ít nhất 2 con.",
      en: "There are only 2 colours, so any 3 socks include 2 of one colour. This is the pigeonhole principle: 3 pigeons in 2 holes means a hole holds at least 2.",
    },
    href: "/t/combo",
    more: { vi: "Tổ hợp và đếm", en: "Counting" },
  },
  {
    id: "fibonacci",
    title: { vi: "Dãy của những chú thỏ", en: "The rabbits' sequence" },
    ask: {
      vi: "Số tiếp theo của dãy 1, 1, 2, 3, 5, 8, 13, ... là số nào? Dãy này xuất hiện trong số cánh hoa và vòng xoắn của quả thông.",
      en: "What comes next in 1, 1, 2, 3, 5, 8, 13, ...? This sequence shows up in petal counts and pine cone spirals.",
    },
    answer: 21,
    hint: { vi: "Nhìn mỗi số với hai số đứng ngay trước nó.", en: "Compare each number with the two just before it." },
    why: {
      vi: "Mỗi số bằng tổng hai số trước: 8 + 13 = 21. Đây là dãy Fibonacci. Tỉ số hai số liền nhau tiến dần tới tỉ lệ vàng, khoảng 1,618.",
      en: "Each number is the sum of the two before: 8 + 13 = 21. This is the Fibonacci sequence. The ratio of neighbours approaches the golden ratio, about 1.618.",
    },
    href: "/t/sequence",
    more: { vi: "Dãy số", en: "Sequences" },
  },
  {
    id: "so-le",
    title: { vi: "Cộng các số lẻ", en: "Adding odd numbers" },
    ask: {
      vi: "Tính 1 + 3 + 5 + ... + 99, tổng của 50 số lẻ đầu tiên.",
      en: "Work out 1 + 3 + 5 + ... + 99, the sum of the first 50 odd numbers.",
    },
    answer: 2500,
    hint: { vi: "Thử với ít số trước: 1, 1 + 3, 1 + 3 + 5. Bạn thấy những số nào?", en: "Try a few first: 1, 1 + 3, 1 + 3 + 5. What numbers do you see?" },
    why: {
      vi: "1, 4, 9, 16, ... là các số chính phương, nên tổng 50 số lẻ đầu là 50² = 2500. Xếp các chấm thành hình vuông: mỗi số lẻ là một viền chữ L bọc thêm quanh hình vuông trước.",
      en: "1, 4, 9, 16, ... are square numbers, so the first 50 odd numbers add to 50² = 2500. Arrange dots in a square: each odd number is an L-shaped border around the last square.",
    },
    href: "/t/sequence",
    more: { vi: "Cấp số cộng", en: "Arithmetic sequences" },
  },
  {
    id: "hai-bi-do",
    title: { vi: "Hai viên bi đỏ", en: "Two red marbles" },
    ask: {
      vi: "Hộp có 2 bi đỏ và 3 bi xanh. Lấy ngẫu nhiên cùng lúc 2 viên. Xác suất cả hai đều đỏ là bao nhiêu phần trăm?",
      en: "A box has 2 red and 3 blue marbles. You take 2 at random. What is the chance, in percent, that both are red?",
    },
    answer: 10,
    tol: 0.01,
    unit: { vi: "%", en: "%" },
    hint: { vi: "Có bao nhiêu cách lấy 2 viên từ 5 viên? Bao nhiêu cách lấy đúng 2 viên đỏ?", en: "How many ways to take 2 of 5? How many ways to take the 2 reds?" },
    why: {
      vi: "Có C(5, 2) = 10 cách lấy 2 viên, chỉ 1 cách lấy cả hai viên đỏ, nên xác suất là 1/10 = 10%. Cách khác: 2/5 · 1/4 = 1/10.",
      en: "There are C(5, 2) = 10 ways to take 2, and only 1 takes both reds, so the chance is 1/10 = 10%. Another way: 2/5 · 1/4 = 1/10.",
    },
    href: "/t/probability",
    more: { vi: "Xác suất", en: "Probability" },
  },
  {
    id: "duoi-theo",
    title: { vi: "Đạp xe đuổi theo", en: "Catching up by bike" },
    ask: {
      vi: "An đi bộ 4 km/h. Một tiếng rưỡi sau, Bình đạp xe 12 km/h đuổi theo trên cùng con đường. Sau bao nhiêu phút Bình đuổi kịp An?",
      en: "An walks at 4 km/h. An hour and a half later, Bình cycles after An at 12 km/h on the same road. After how many minutes does Bình catch An?",
    },
    answer: 45,
    tol: 0.01,
    unit: { vi: "phút", en: "minutes" },
    hint: { vi: "Lúc Bình xuất phát, An đã đi được bao xa? Mỗi giờ Bình rút ngắn bao nhiêu km?", en: "How far ahead is An when Bình starts? How many km does Bình close each hour?" },
    why: {
      vi: "An đi trước 6 km. Bình nhanh hơn 8 km/h, nên đuổi kịp sau 6/8 = 0,75 giờ = 45 phút. Ý hay ở đây: chỉ cần quan tâm khoảng cách và vận tốc hơn kém nhau.",
      en: "An is 6 km ahead. Bình is 8 km/h faster, so catches up after 6/8 = 0.75 hours = 45 minutes. The trick is to look only at the gap and the difference in speed.",
    },
    href: "/kien-thuc",
    more: { vi: "Toán chuyển động", en: "Motion problems" },
  },
  {
    id: "khoi-lap-phuong",
    title: { vi: "Khối lập phương sơn đỏ", en: "The painted cube" },
    ask: {
      vi: "Một khối lập phương được sơn đỏ mọi mặt ngoài rồi cắt thành 27 khối nhỏ bằng nhau (3 × 3 × 3). Bao nhiêu khối nhỏ có đúng 2 mặt đỏ?",
      en: "A cube is painted red on every outside face, then cut into 27 equal small cubes (3 × 3 × 3). How many small cubes have exactly 2 red faces?",
    },
    answer: 12,
    unit: { vi: "khối", en: "cubes" },
    hint: { vi: "Khối có 2 mặt đỏ nằm ở cạnh của khối lớn, nhưng không ở góc.", en: "Cubes with 2 red faces sit on an edge of the big cube, but not at a corner." },
    why: {
      vi: "Khối lập phương có 12 cạnh, mỗi cạnh có đúng 1 khối nhỏ ở giữa, nên có 12 khối. Thêm nữa: 8 khối góc có 3 mặt đỏ, 6 khối giữa mặt có 1 mặt, và 1 khối ở tâm không có mặt đỏ nào.",
      en: "A cube has 12 edges, each with one middle small cube, so 12. Also: 8 corners have 3 red faces, 6 face centres have 1, and 1 hidden centre cube has none.",
    },
    href: "/xuong-hinh",
    more: { vi: "Xưởng hình", en: "Workshop" },
  },
  {
    id: "hai-chu-so",
    title: { vi: "Hàng chục lớn hơn", en: "Bigger tens digit" },
    ask: {
      vi: "Có bao nhiêu số có hai chữ số mà chữ số hàng chục lớn hơn chữ số hàng đơn vị? (Ví dụ 31 và 90 thỏa mãn, 13 và 44 thì không.)",
      en: "How many two-digit numbers have a tens digit bigger than the units digit? (31 and 90 count; 13 and 44 do not.)",
    },
    answer: 45,
    hint: { vi: "Hàng chục là 1 thì có mấy số? Hàng chục là 2 thì sao?", en: "With tens digit 1, how many are there? With 2?" },
    why: {
      vi: "Hàng chục là d thì hàng đơn vị có d cách (từ 0 đến d − 1). Cộng 1 + 2 + ... + 9 = 45. Đó cũng là C(10, 2): chọn 2 chữ số khác nhau rồi xếp số lớn lên trước.",
      en: "With tens digit d there are d choices of units (0 to d − 1). Adding 1 + 2 + ... + 9 = 45. That is also C(10, 2): pick 2 different digits and put the bigger first.",
    },
    href: "/t/combo",
    more: { vi: "Tổ hợp", en: "Combinations" },
  },
  {
    id: "hai-voi",
    title: { vi: "Hai vòi nước", en: "Two taps" },
    ask: {
      vi: "Vòi thứ nhất chảy đầy bể trong 3 giờ, vòi thứ hai trong 6 giờ. Mở cả hai vòi cùng lúc thì sau bao nhiêu giờ đầy bể?",
      en: "One tap fills a tank in 3 hours, another in 6 hours. With both open, how many hours does it take?",
    },
    answer: 2,
    tol: 0.001,
    unit: { vi: "giờ", en: "hours" },
    hint: { vi: "Mỗi giờ, mỗi vòi chảy được bao nhiêu phần bể?", en: "What fraction of the tank does each tap fill in an hour?" },
    why: {
      vi: "Mỗi giờ hai vòi chảy 1/3 + 1/6 = 1/2 bể, nên mất 2 giờ, không phải 4,5 giờ như khi lấy trung bình. Cộng tốc độ chứ không cộng thời gian.",
      en: "Together they fill 1/3 + 1/6 = 1/2 of the tank an hour, so 2 hours, not the 4.5 you get by averaging. Add rates, not times.",
    },
    href: "/kien-thuc",
    more: { vi: "Phân số", en: "Fractions" },
  },
  {
    id: "xep-hang",
    title: { vi: "Bốn bạn xếp hàng", en: "Four friends in a row" },
    ask: {
      vi: "Bốn bạn An, Bình, Chi, Dũng xếp thành một hàng để chụp ảnh. Có bao nhiêu cách xếp khác nhau?",
      en: "Four friends line up for a photo. In how many different orders can they stand?",
    },
    answer: 24,
    unit: { vi: "cách", en: "orders" },
    hint: { vi: "Chỗ đầu có 4 bạn để chọn. Chỗ thứ hai còn mấy bạn?", en: "The first spot has 4 choices. How many for the second?" },
    why: {
      vi: "4 · 3 · 2 · 1 = 4! = 24. Với 10 bạn thì đã là 3 628 800 cách. Giai thừa lớn rất nhanh.",
      en: "4 · 3 · 2 · 1 = 4! = 24. With 10 friends it is already 3,628,800. Factorials grow very fast.",
    },
    href: "/t/combo",
    more: { vi: "Hoán vị", en: "Permutations" },
  },
];

const DAY = 24 * 60 * 60 * 1000;

/** Ngày theo giờ Việt Nam (UTC+7), đếm từ 1/1/1970, để mọi người ở Việt Nam thấy cùng một câu. */
export function vnDay(nowMs: number): number {
  return Math.floor((nowMs + 7 * 60 * 60 * 1000) / DAY);
}

/** Câu đố của ngày, lần lượt qua cả bộ rồi quay lại. */
export function puzzleIndexOn(nowMs: number): number {
  const n = PUZZLES.length;
  return ((vnDay(nowMs) % n) + n) % n;
}

/** Đọc số người học gõ: chấp nhận dấu phẩy thập phân, dấu cách và dấu chấm ngăn nghìn kiểu "5.050". */
export function readNumber(input: string): number | null {
  let s = input.trim().replace(/\s+/g, "").replace(/%$/, "");
  if (!s) return null;
  if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
  s = s.replace(",", ".");
  if (!/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return null;
  const value = Number(s);
  return Number.isFinite(value) ? value : null;
}

export function isRight(puzzle: Puzzle, value: number): boolean {
  return Math.abs(value - puzzle.answer) <= (puzzle.tol ?? 0) + 1e-9;
}
