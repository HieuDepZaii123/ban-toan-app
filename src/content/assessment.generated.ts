// Generated from content-rust/src/banks.rs. Run npm run content:generate.
import type { AssessBank } from "./assessBank.ts";
const banks: AssessBank[] = [
  {
    "desc": "Nhận quy luật và ước lượng nhanh.",
    "id": "tuduy",
    "name": "Tư duy toán",
    "questions": [
      {
        "answer": 1,
        "choices": [
          "40",
          "42",
          "44",
          "36"
        ],
        "steps": [
          "Hiệu liên tiếp: 4, 6, 8, 10.",
          "Hiệu kế tiếp là 12.",
          "30 + 12 = 42."
        ],
        "t": "Tìm số tiếp theo: 2, 6, 12, 20, 30, …"
      },
      {
        "numeric": 21.0,
        "steps": [
          "Mỗi số bằng tổng hai số liền trước.",
          "8 + 13 = 21."
        ],
        "t": "Dãy 1, 1, 2, 3, 5, 8, 13, … Số kế tiếp?"
      },
      {
        "answer": 1,
        "choices": [
          "6,9",
          "7,1",
          "7,3",
          "7,5"
        ],
        "steps": [
          "7² = 49.",
          "√50 ≈ 7 + 1/14 ≈ 7,07.",
          "Gần nhất: 7,1."
        ],
        "t": "√50 gần nhất với giá trị nào?"
      },
      {
        "answer": 1,
        "choices": [
          "n chia hết cho 2",
          "n không chia hết cho 6",
          "n là số lẻ",
          "Không kết luận được"
        ],
        "steps": [
          "Phản đảo: không chia hết cho 3 thì không chia hết cho 6."
        ],
        "t": "n không chia hết cho 3. Điều nào chắc chắn đúng, nếu mọi số chia hết cho 6 đều chia hết cho 3?"
      },
      {
        "numeric": 9.0,
        "steps": [
          "Chu kỳ 4: 7, 9, 3, 1.",
          "2026 = 4·506 + 2.",
          "Vị trí thứ 2 là 9."
        ],
        "t": "Chữ số tận cùng của 7^2026?"
      },
      {
        "answer": 2,
        "choices": [
          "10",
          "50",
          "100",
          "200"
        ],
        "steps": [
          "0,5 × 200 = 100.",
          "Giá trị đúng khoảng 98,49."
        ],
        "t": "0,49 × 201 gần nhất với"
      },
      {
        "numeric": 35.0,
        "steps": [
          "n(n − 3)/2.",
          "10·7/2 = 35."
        ],
        "t": "Đa giác lồi 10 cạnh có bao nhiêu đường chéo?"
      },
      {
        "numeric": 2500.0,
        "steps": [
          "Có 50 số lẻ.",
          "Tổng n số lẻ đầu là n².",
          "50² = 2500."
        ],
        "t": "Tính 1 + 3 + 5 + … + 99."
      }
    ]
  },
  {
    "desc": "Toán trong vật lý, hóa và đời sống.",
    "id": "tonghop",
    "name": "Năng lực tổng hợp",
    "questions": [
      {
        "numeric": 5.0,
        "steps": [
          "4,9t² = 122,5.",
          "t² = 25.",
          "t = 5."
        ],
        "t": "Vật rơi h = 4,9t². Từ 122,5 m, sau bao nhiêu giây chạm đất?"
      },
      {
        "numeric": 119.1,
        "steps": [
          "100·1,06³.",
          "1,06³ ≈ 1,191016.",
          "Khoảng 119,10 triệu."
        ],
        "t": "Gửi 100 triệu, lãi kép 6%/năm. Sau 3 năm còn khoảng bao nhiêu triệu?",
        "tol": 0.01
      },
      {
        "numeric": 50.0,
        "steps": [
          "Muối: 20 g.",
          "20/(200 + x) = 0,08.",
          "x = 50."
        ],
        "t": "200 g dung dịch muối 10%. Thêm bao nhiêu gam nước để được 8%?"
      },
      {
        "numeric": 48.0,
        "steps": [
          "Trung bình điều hòa 2ab/(a+b).",
          "2·60·40/100 = 48."
        ],
        "t": "Đi 60 km/h, về 40 km/h. Tốc độ trung bình cả đi lẫn về?"
      },
      {
        "numeric": 600.0,
        "steps": [
          "V = 9 m³ = 9000 lít.",
          "9000/15 = 600."
        ],
        "t": "Bể 2 m × 3 m × 1,5 m, bơm 15 lít/phút. Bao nhiêu phút thì đầy?"
      },
      {
        "numeric": 9.0,
        "steps": [
          "Tam giác đồng dạng.",
          "h/12 = 1,5/2.",
          "h = 9."
        ],
        "t": "Cọc 1,5 m bóng 2 m. Cây bóng 12 m thì cao bao nhiêu mét?"
      }
    ]
  },
  {
    "desc": "Mức chọn đội, kết hợp nhiều chuyên đề.",
    "id": "hsg",
    "name": "Đội tuyển HSG",
    "questions": [
      {
        "numeric": 9.0,
        "steps": [
          "(x − 2026)(y − 2026) = 2026².",
          "2026² có 9 ước dương.",
          "Mỗi ước cho một cặp."
        ],
        "t": "Có bao nhiêu cặp nguyên dương (x; y) thỏa 1/x + 1/y = 1/2026?"
      },
      {
        "numeric": 4.0,
        "steps": [
          "Fermat: 2^1012 ≡ 1 (mod 1013).",
          "2026 = 2·1012 + 2.",
          "2^2026 ≡ 4."
        ],
        "t": "Số dư khi chia 2^2026 cho 1013?"
      },
      {
        "numeric": 0.0,
        "steps": [
          "Q(x) = xP(x) − 1 có nghiệm 1, 2, 3, 4.",
          "Q(5) = −1.",
          "P(5) = 0."
        ],
        "t": "P bậc không quá 3, P(k) = 1/k với k = 1, 2, 3, 4. Tính P(5)."
      },
      {
        "numeric": 120.0,
        "steps": [
          "g(x) = f(x) − x² thỏa Cauchy.",
          "g(x) = 2x.",
          "f(10) = 120."
        ],
        "t": "f(x+y) = f(x)+f(y)+2xy, f(1) = 3. Tính f(10)."
      },
      {
        "numeric": 89.0,
        "steps": [
          "aₙ = aₙ₋₁ + aₙ₋₂.",
          "a₁ = 1, a₂ = 2.",
          "a₁₀ = 89."
        ],
        "t": "Số cách lát bảng 2×10 bằng domino 1×2?"
      },
      {
        "numeric": 14.0,
        "steps": [
          "Cauchy: 14² ≤ 14(x²+y²+z²).",
          "Min = 14 khi (x,y,z) = (1,2,3)."
        ],
        "t": "x + 2y + 3z = 14. Giá trị nhỏ nhất của x² + y² + z²?"
      },
      {
        "numeric": 400.0,
        "steps": [
          "n² ≡ 4 (mod 5) khi n ≡ 2 hoặc 3.",
          "Mỗi 5 số có 2 số.",
          "1000/5·2 = 400."
        ],
        "t": "Bao nhiêu số n, 1 ≤ n ≤ 1000, để n² + 1 chia hết cho 5?"
      },
      {
        "numeric": 270.0,
        "steps": [
          "10! = 2⁸·3⁴·5²·7.",
          "9·5·3·2 = 270."
        ],
        "t": "10! có bao nhiêu ước nguyên dương?"
      }
    ]
  },
  {
    "desc": "Mô phỏng phần Tư duy định lượng của kỳ thi Đánh giá năng lực do Đại học Quốc gia tổ chức.",
    "id": "danh-gia-nang-luc",
    "name": "ĐGNL · Tư duy định lượng",
    "questions": [
      {
        "numeric": 2.4,
        "steps": [
          "Mỗi giờ A làm 1/6 việc, B làm 1/4 việc.",
          "Cùng làm: 1/6 + 1/4 = 5/12 việc mỗi giờ.",
          "Thời gian: 12/5 = 2,4 giờ."
        ],
        "t": "Máy A làm xong một công việc trong 6 giờ, máy B làm xong trong 4 giờ. Hai máy cùng làm thì xong trong bao nhiêu giờ?"
      },
      {
        "numeric": -4.0,
        "steps": [
          "Lấy giá gốc 100.",
          "Tăng 20%: 120.",
          "Giảm 20% của 120 là 24, còn 96.",
          "Giảm 4% so với giá gốc."
        ],
        "t": "Một mặt hàng tăng giá 20% rồi sau đó giảm 20%. So với giá ban đầu, giá mới thay đổi bao nhiêu phần trăm (nhập số dương nếu tăng, số âm nếu giảm)?"
      },
      {
        "numeric": 165.0,
        "steps": [
          "Tổng: 120 + 150 + 180 + 210 = 660.",
          "660/4 = 165 triệu đồng."
        ],
        "t": "Doanh thu bốn quý của một cửa hàng lần lượt là 120, 150, 180 và 210 triệu đồng. Doanh thu trung bình mỗi quý (triệu đồng)?"
      },
      {
        "numeric": 10.0,
        "steps": [
          "Cần 1,02ⁿ > 1,2.",
          "1,02⁹ ≈ 1,195; 1,02¹⁰ ≈ 1,219.",
          "Vậy cần 10 năm."
        ],
        "t": "Dân số một huyện là 1 triệu người, tăng 2% mỗi năm. Sau ít nhất bao nhiêu năm dân số vượt 1,2 triệu?"
      },
      {
        "numeric": 4.8,
        "steps": [
          "Cạnh huyền: √(6² + 8²) = 10.",
          "Diện tích: 6·8/2 = 24 = 10·h/2.",
          "h = 4,8 cm."
        ],
        "t": "Tam giác vuông có hai cạnh góc vuông 6 cm và 8 cm. Đường cao ứng với cạnh huyền dài bao nhiêu cm?"
      },
      {
        "numeric": 60.0,
        "steps": [
          "Chọn chữ số hàng trăm: 5 cách.",
          "Hàng chục: 4 cách; hàng đơn vị: 3 cách.",
          "5·4·3 = 60."
        ],
        "t": "Từ các chữ số 1, 2, 3, 4, 5 lập được bao nhiêu số tự nhiên có ba chữ số đôi một khác nhau?"
      },
      {
        "answer": 1,
        "choices": [
          "Trời mưa",
          "Trời không mưa",
          "Đường sẽ ướt sau đó",
          "Không kết luận được"
        ],
        "steps": [
          "Mệnh đề P ⇒ Q tương đương với phản đảo ¬Q ⇒ ¬P.",
          "¬Q đúng (đường không ướt) nên ¬P đúng.",
          "Vậy trời không mưa."
        ],
        "t": "Biết \"nếu trời mưa thì đường ướt\". Quan sát thấy đường không ướt. Kết luận nào đúng?"
      },
      {
        "numeric": 1020.0,
        "steps": [
          "Bội chung nhỏ nhất của 3, 4, 5 là 60.",
          "Số nhỏ nhất có bốn chữ số chia hết cho 60: ⌈1000/60⌉ = 17.",
          "17·60 = 1020."
        ],
        "t": "Số tự nhiên nhỏ nhất có bốn chữ số chia hết cho cả 3, 4 và 5 là bao nhiêu?"
      },
      {
        "numeric": 0.5,
        "steps": [
          "Không gian mẫu: 2³ = 8 kết quả đồng khả năng.",
          "Đúng 2 ngửa: 3 kết quả; đúng 3 ngửa: 1 kết quả.",
          "(3 + 1)/8 = 0,5."
        ],
        "t": "Gieo ba đồng xu cân đối. Xác suất có ít nhất hai mặt ngửa?",
        "tol": 0.001
      },
      {
        "numeric": 1.0,
        "steps": [
          "Lãi gộp mỗi sản phẩm: 50 − 30 = 20 nghìn đồng.",
          "200·20 nghìn = 4 triệu đồng.",
          "4 − 3 = 1 triệu đồng."
        ],
        "t": "Một cửa hàng bán 200 sản phẩm mỗi tháng. Giá bán 50 nghìn đồng/sản phẩm, chi phí biến đổi 30 nghìn đồng/sản phẩm, chi phí cố định 3 triệu đồng/tháng. Lợi nhuận mỗi tháng (triệu đồng)?"
      },
      {
        "numeric": 6.8,
        "steps": [
          "Tổng điểm cũ: 40·6,5 = 260.",
          "Tổng điểm mới: 10·8 = 80.",
          "(260 + 80)/50 = 6,8."
        ],
        "t": "Một lớp có 40 học sinh, điểm trung bình 6,5. Nhận thêm 10 học sinh có điểm trung bình 8,0. Điểm trung bình của 50 học sinh?"
      },
      {
        "numeric": 480.0,
        "steps": [
          "Giá bán = 75% giá gốc.",
          "Giá gốc = 360 : 0,75 = 480 nghìn đồng."
        ],
        "t": "Sau khi giảm giá 25%, một chiếc áo còn 360 nghìn đồng. Giá ban đầu của áo là bao nhiêu nghìn đồng?"
      }
    ]
  },
  {
    "desc": "Mô phỏng phần Tư duy Toán học của kỳ thi Đánh giá tư duy do Đại học Quốc gia tổ chức.",
    "id": "danh-gia-tu-duy",
    "name": "ĐGTD · Tư duy toán học",
    "questions": [
      {
        "numeric": 800.0,
        "steps": [
          "P là parabol quay xuống, đỉnh tại x = −120/(2·(−2)) = 30.",
          "P(30) = −2·900 + 3600 − 1000 = 800."
        ],
        "t": "Lợi nhuận (triệu đồng) khi bán x sản phẩm là P(x) = −2x² + 120x − 1000. Lợi nhuận lớn nhất là bao nhiêu triệu đồng?"
      },
      {
        "numeric": 200.0,
        "steps": [
          "Gọi chiều rộng w (hai cạnh), chiều dài l: 2w + l = 40.",
          "S = w(40 − 2w) = −2w² + 40w, đỉnh tại w = 10.",
          "l = 20, S = 200 m²."
        ],
        "t": "Dùng 40 m lưới rào ba cạnh của một mảnh vườn hình chữ nhật, cạnh thứ tư là bức tường. Diện tích lớn nhất (m²)?"
      },
      {
        "numeric": 96.0,
        "steps": [
          "V = ⅓πr²h.",
          "V = ⅓π·36·8 = 96π.",
          "Hệ số của π là 96."
        ],
        "t": "Hình nón có bán kính đáy 6 cm và chiều cao 8 cm. Thể tích bằng bao nhiêu π cm³?"
      },
      {
        "numeric": 293.87,
        "steps": [
          "Số tiền: 200·1,08⁵.",
          "1,08⁵ ≈ 1,469328.",
          "200·1,469328 ≈ 293,87 triệu đồng."
        ],
        "t": "Gửi 200 triệu đồng với lãi kép 8%/năm. Sau 5 năm số tiền nhận được khoảng bao nhiêu triệu đồng (làm tròn 2 chữ số thập phân)?",
        "tol": 0.1
      },
      {
        "numeric": -2.0,
        "steps": [
          "f′(x) = 3x² − 6x = 3x(x − 2).",
          "f′ đổi dấu từ − sang + tại x = 2 nên đây là điểm cực tiểu.",
          "f(2) = 8 − 12 + 2 = −2."
        ],
        "t": "Cho f(x) = x³ − 3x² + 2. Giá trị cực tiểu của f là bao nhiêu?"
      },
      {
        "numeric": 0.375,
        "steps": [
          "P(phế) = 0,6·0,02 + 0,4·0,05 = 0,012 + 0,02 = 0,032.",
          "P(A | phế) = 0,012/0,032 = 0,375."
        ],
        "t": "Nhà máy có hai dây chuyền: A sản xuất 60% sản phẩm với 2% phế phẩm, B sản xuất 40% với 5% phế phẩm. Chọn ngẫu nhiên một sản phẩm thấy là phế phẩm. Xác suất sản phẩm đó do A sản xuất?",
        "tol": 0.001
      },
      {
        "numeric": 4.0,
        "steps": [
          "Điều kiện x > 2.",
          "log₂[x(x − 2)] = 3 nên x(x − 2) = 8.",
          "x² − 2x − 8 = 0 ⇒ x = 4 hoặc x = −2.",
          "Loại x = −2 theo điều kiện, được x = 4."
        ],
        "t": "Giải phương trình log₂x + log₂(x − 2) = 3. Nghiệm x bằng bao nhiêu?"
      },
      {
        "numeric": 510.0,
        "steps": [
          "Cấp số cộng: u₁ = 20, d = 2, n = 15.",
          "S = n/2·[2u₁ + (n − 1)d] = 7,5·(40 + 28).",
          "S = 7,5·68 = 510."
        ],
        "t": "Một rạp có hàng ghế đầu 20 chỗ, mỗi hàng sau nhiều hơn hàng trước 2 chỗ, tất cả 15 hàng. Tổng số ghế?"
      },
      {
        "numeric": 4.0,
        "steps": [
          "Bất đẳng thức AM–GM: x + 4/x ≥ 2√(x·4/x) = 4.",
          "Đẳng thức khi x = 2."
        ],
        "t": "Với x > 0, giá trị nhỏ nhất của biểu thức x + 4/x là bao nhiêu?"
      },
      {
        "numeric": 13.3,
        "steps": [
          "Số cách lấy 2 bi: C(10, 2) = 45.",
          "Số cách lấy 2 bi đỏ: C(4, 2) = 6.",
          "6/45 = 2/15 ≈ 13,3%."
        ],
        "t": "Hộp có 4 bi đỏ và 6 bi xanh, lấy ra cùng lúc 2 bi. Xác suất cả hai bi đều đỏ là bao nhiêu phần trăm (làm tròn 1 chữ số thập phân)?",
        "tol": 0.06
      },
      {
        "numeric": 1.0,
        "steps": [
          "v(t) = s′(t) = 3t² − 12t + 9 = 3(t − 1)(t − 3).",
          "v = 0 tại t = 1 và t = 3.",
          "Lần đầu là t = 1 giây."
        ],
        "t": "Một vật chuyển động với quãng đường s(t) = t³ − 6t² + 9t (mét, t tính bằng giây). Vật dừng lại lần đầu tại thời điểm nào (giây)?"
      },
      {
        "numeric": 78.0,
        "steps": [
          "S = 2πr² + 2πrh.",
          "S = 2π·9 + 2π·3·10 = 18π + 60π = 78π.",
          "Hệ số của π là 78."
        ],
        "t": "Hình trụ có bán kính đáy 3 cm, chiều cao 10 cm. Diện tích toàn phần bằng bao nhiêu π cm²?"
      }
    ]
  }
];
export default banks;
