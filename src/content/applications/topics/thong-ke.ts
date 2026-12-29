import type { Applications } from "../types.ts";

const bank: Applications = {
  "Mẫu số liệu và bảng tần số": {
    "Mẫu số liệu": [{
      answer: 8,
      vi: ["Một trạm đếm số xe qua cổng mỗi phút và ghi được dãy 3, 5, 3, 0, 5, 2, 3, 2. Cỡ mẫu của dãy số xe mỗi phút là bao nhiêu?", "Mỗi phút là một quan sát, kể cả phút không có xe.", "Có 3 lần ghi số 3, 2 lần số 5, 1 lần số 0 và 2 lần số 2. Cỡ mẫu là 3 + 2 + 1 + 2 = 8."],
      en: ["A station records the number of vehicles passing a gate each minute as 3, 5, 3, 0, 5, 2, 3, 2. What is the sample size for these per-minute counts?", "Every minute contributes an observation, even when no vehicles pass.", "There are three 3s, two 5s, one 0 and two 2s. The sample size is 3 + 2 + 1 + 2 = 8."],
    }, {
      answer: 21,
      vi: ["Sáu trạm đo mỗi trạm 4 lần. Loại 3 phép đo lỗi, cỡ mẫu còn lại bằng bao nhiêu?", "Đếm số lần đo hợp lệ.", "Có 6 × 4 = 24 lần đo. Còn 24 − 3 = 21 quan sát."],
      en: ["Six stations take 4 readings each. After discarding 3 faulty readings, what is the sample size?", "Count valid readings.", "There were 6 × 4 = 24 readings. Removing 3 leaves 21 observations."],
    }],
    "Tần số và tần số tương đối": [{
      answer: 35,
      vi: ["Trong 40 phiếu khảo sát, 14 phiếu chọn đi xe đạp. Tần số tương đối của lựa chọn này là bao nhiêu phần trăm?", "Chia số phiếu chọn xe đạp cho tổng số phiếu, rồi đổi ra phần trăm.", "Tần số tương đối là 14/40 = 0,35, tức 35%."],
      en: ["Of 40 survey responses, 14 list cycling. What is the relative frequency of cycling as a percentage?", "Divide the number choosing cycling by the total and convert to a percentage.", "The relative frequency is 14/40 = 0.35, or 35%."],
    }, {
      answer: 18,
      vi: ["Trong 75 khách, 24% chọn phòng đôi. Tần số khách chọn phòng đôi là bao nhiêu?", "Chuyển tỉ lệ thành số người.", "Tần số bằng 0,24 × 75 = 18 khách."],
      en: ["Of 75 guests, 24% choose a double room. What is the frequency of this choice?", "Convert the proportion to a count.", "The frequency is 0.24 × 75 = 18 guests."],
    }],
    "Lập bảng tần số": [{
      answer: 4,
      vi: ["Mười khách mượn lần lượt 2, 1, 3, 2, 4, 1, 2, 3, 2, 1 cuốn sách. Khi lập bảng tần số, em ghi số nào vào cột tần số của giá trị 2?", "Gạch dấu mỗi lần gặp số 2. Kiểm tra tổng tần số của các hàng.", "Các giá trị 1, 2, 3, 4 có tần số tương ứng 3, 4, 2, 1. Tổng bằng 10, nên tần số của 2 là 4."],
      en: ["Ten visitors borrow 2, 1, 3, 2, 4, 1, 2, 3, 2 and 1 books respectively. What frequency belongs beside 2 in the frequency table?", "Tally each occurrence of 2 and check the total across rows.", "Values 1, 2, 3 and 4 have frequencies 3, 4, 2 and 1. These sum to 10, and the frequency of 2 is 4."],
    }, {
      answer: 9,
      vi: ["Bảng tần số của 32 phiếu có bốn dòng với tần số 7, 12, x, 4. Tìm x.", "Cộng tần số các dòng đã biết.", "Ba dòng có 7 + 12 + 4 = 23 phiếu nên x = 32 − 23 = 9."],
      en: ["A frequency table for 32 ballots has four counts 7, 12, x, 4. Find x.", "Add the known counts.", "The other rows total 7 + 12 + 4 = 23, so x = 32 − 23 = 9."],
    }],
  },
  "Số đặc trưng đo xu thế trung tâm": {
    "Số trung bình": [{
      answer: 6.5,
      vi: ["Ba bài kiểm tra được 5 điểm, bốn bài được 7 điểm và một bài được 9 điểm. Điểm trung bình của tất cả các bài là bao nhiêu?", "Mỗi mức điểm đóng góp vào tổng điểm theo số bài đạt mức đó.", "Tổng là 3 × 5 + 4 × 7 + 9 = 52 điểm cho 8 bài. Trung bình là 52/8 = 6,5 điểm."],
      en: ["Three tests scored 5 points, four scored 7 and one scored 9. What was the mean score across all tests?", "Each score contributes to the total once for every test with that score.", "The total is 3 × 5 + 4 × 7 + 9 = 52 points for 8 tests. The mean is 52/8 = 6.5 points."],
    }, {
      answer: 16,
      vi: ["Mười hai thùng nặng trung bình 15 kg. Bốn thùng đầu nặng trung bình 13 kg. Tám thùng còn lại nặng trung bình bao nhiêu kg?", "Trừ khối lượng của bốn thùng đầu khỏi tổng.", "Còn 12 × 15 − 4 × 13 = 128 kg. Trung bình là 128/8 = 16 kg."],
      en: ["Twelve crates average 15 kg. The first four average 13 kg. What is the mean weight of the other eight in kg?", "Subtract the first four crates’ weight from the total.", "The remaining weight is 12 × 15 − 4 × 13 = 128 kg, averaging 128/8 = 16 kg."],
    }],
    "Trung vị": [{
      answer: 12.5,
      vi: ["Sáu cây cao 15, 9, 13, 8, 20 và 12 cm. Trung vị chiều cao là bao nhiêu xentimét?", "Sắp xếp chiều cao rồi lấy trung bình hai giá trị chính giữa.", "Dãy tăng dần là 8, 9, 12, 13, 15, 20. Trung vị là (12 + 13)/2 = 12,5 cm."],
      en: ["Six plants measure 15, 9, 13, 8, 20 and 12 cm. What is the median height in centimeters?", "Sort the heights and average the two central values.", "The sorted heights are 8, 9, 12, 13, 15, 20. The median is (12 + 13)/2 = 12.5 cm."],
    }, {
      answer: 13,
      vi: ["Bốn thời gian đã xếp tăng là 6, 9, x, 18 phút. Trung vị là 11 phút. Tìm x theo phút.", "Dùng trung bình hai giá trị giữa.", "Ta có (9 + x)/2 = 11 nên x = 22 − 9 = 13 phút."],
      en: ["Four sorted times are 6, 9, x, 18 minutes. Their median is 11 minutes. Find x in minutes.", "Average the two central values.", "Since (9 + x)/2 = 11, x = 22 − 9 = 13 minutes."],
    }],
    "Mốt": [{
      answer: 1,
      choices: { vi: ["Cỡ S", "Cỡ M", "Cỡ L"], en: ["Size S", "Size M", "Size L"] },
      vi: ["Tiệm bán được 9 áo cỡ S, 14 áo cỡ M và 11 áo cỡ L. Nếu chỉ nhập thêm cỡ áo là mốt của đợt bán này, tiệm nên nhập cỡ nào?", "So sánh số áo bán được của ba cỡ.", "Cỡ M bán được 14 áo, nhiều hơn cả 9 và 11, nên M là mốt."],
      en: ["A shop sells 9 size S shirts, 14 size M and 11 size L. If it restocks only the modal size from these sales, which size should it order?", "Compare how many shirts sold in each size.", "Size M sold 14 shirts, more than either 9 or 11, so M is the mode."],
    }, {
      answer: 4,
      vi: ["Có 12 đơn trà, 9 đơn sữa và 7 đơn nước. Cần thêm ít nhất mấy đơn sữa để sữa là mốt duy nhất?", "Sữa phải vượt số đơn trà.", "Cần 13 đơn sữa nên phải thêm 13 − 9 = 4 đơn."],
      en: ["There are 12 tea, 9 milk and 7 water orders. How many more milk orders would make milk the sole mode?", "Milk must overtake tea.", "Milk needs 13 orders, requiring 13 − 9 = 4 more."],
    }],
    "Ảnh hưởng của giá trị bất thường": [{
      answer: 15,
      vi: ["Năm quãng đường đo được là 6, 7, 8, 9 và 10 km. Nếu nhập nhầm 10 thành 85, trung vị giữ nguyên nhưng số trung bình tăng thêm bao nhiêu kilômét?", "Tìm mức tăng của tổng rồi chia cho số quan sát.", "Giá trị giữa vẫn là 8. Tổng tăng 85 − 10 = 75 km, nên trung bình tăng 75/5 = 15 km."],
      en: ["Five distances are 6, 7, 8, 9 and 10 km. If 10 is mistyped as 85, the median stays the same. By how many kilometers does the mean rise?", "Find the change in the total and divide by the number of observations.", "The middle value stays at 8. The total rises by 85 − 10 = 75 km, so the mean rises by 75/5 = 15 km."],
    }, {
      answer: 1,
      choices: { vi: ["Trung bình", "Trung vị", "Khoảng biến thiên"], en: ["Mean", "Median", "Range"] },
      vi: ["Trong dãy 10, 11, 12, 13, 14, số 10 bị nhập thành −90. Đại lượng nào giữ nguyên?", "So sánh vị trí giữa trước và sau khi sửa số nhỏ nhất.", "Số giữa vẫn là 12. Trung bình giảm 100/5 = 20 và khoảng biến thiên tăng 100."],
      en: ["In 10, 11, 12, 13, 14, the value 10 is entered as −90. Which statistic stays unchanged?", "Track the middle position as the minimum changes.", "The middle value stays 12. The mean drops by 100/5 = 20 and the range increases by 100."],
    }],
  },
  "Trung bình cộng và trung bình nhân": {
    "Trung bình cộng (Arithmetic mean)": [{
      answer: 7,
      vi: ["Bốn bình chứa 2, 6, 9 và 11 lít nước. Chia đều toàn bộ nước vào bốn bình đủ lớn, mỗi bình sẽ có bao nhiêu lít?", "Khi chia lại, tổng lượng nước giữ nguyên.", "Tổng là 2 + 6 + 9 + 11 = 28 lít. Trung bình cộng là 28/4 = 7 lít mỗi bình."],
      en: ["Four containers hold 2, 6, 9 and 11 liters of water. If all the water is shared equally among four large containers, how many liters will each hold?", "Redistributing the water preserves the total volume.", "The total is 2 + 6 + 9 + 11 = 28 liters. The arithmetic mean is 28/4 = 7 liters per container."],
    }, {
      answer: 8,
      vi: ["Sáu bạn góp trung bình 9 nghìn đồng mỗi người. Một bạn góp 14 nghìn. Năm bạn kia góp trung bình bao nhiêu nghìn đồng mỗi người?", "Tính số tiền riêng của năm bạn.", "Năm bạn góp 6 × 9 − 14 = 40 nghìn đồng, trung bình 40/5 = 8 nghìn."],
      en: ["Six friends contribute an average of 9 thousand dong each. One contributes 14 thousand. What is the mean for the other five in thousands of dong?", "Find their combined contribution.", "They give 6 × 9 − 14 = 40 thousand dong, averaging 40/5 = 8 thousand."],
    }],
    "Trung bình nhân (Geometric mean)": [{
      answer: 6,
      vi: ["Một khối hộp chữ nhật có ba kích thước 3, 6 và 12 cm. Khối lập phương có cùng thể tích sẽ có cạnh dài bao nhiêu xentimét?", "Tìm trung bình nhân của ba kích thước để giữ nguyên tích.", "Thể tích là 3 × 6 × 12 = 216 cm³. Cạnh khối lập phương bằng $\\sqrt[3]{216}=6$ cm."],
      en: ["A rectangular box measures 3 cm by 6 cm by 12 cm. What side length in centimeters gives a cube with the same volume?", "Use the geometric mean of the three dimensions to preserve their product.", "The volume is 3 × 6 × 12 = 216 cm³. The cube’s side is $\\sqrt[3]{216}=6$ cm."],
    }, {
      answer: 25,
      vi: ["Hai số dương có trung bình nhân là 15. Một số là 9, tìm số kia.", "Bình phương trung bình nhân.", "Tích hai số là 15² = 225 nên số kia là 225/9 = 25."],
      en: ["Two positive numbers have geometric mean 15. One is 9. Find the other.", "Square the geometric mean.", "Their product is 15² = 225, so the other is 225/9 = 25."],
    }],
    "Tăng trưởng qua các kỳ": [{
      answer: 8,
      vi: ["Số lượt xem tăng 20% trong tháng đầu rồi giảm 2,8% trong tháng sau. Nếu tăng đều qua hai tháng để đạt cùng kết quả, mỗi tháng cần tăng bao nhiêu phần trăm?", "Đổi mức tăng và giảm thành hai hệ số rồi tìm trung bình nhân của chúng.", "Hai hệ số là 1,2 và 0,972. Hệ số đều là $\\sqrt{1{,}2\\cdot0{,}972}=\\sqrt{1{,}1664}=1{,}08$. Mức tăng là 8% mỗi tháng."],
      en: ["Views rise 20% in month one and fall 2.8% in month two. What constant monthly percentage increase would give the same final count?", "Convert the rise and fall into factors and take their geometric mean.", "The factors are 1.2 and 0.972. The constant factor is $\\sqrt{1.2\\cdot0.972}=\\sqrt{1.1664}=1.08$, which gives an 8% monthly increase."],
    }, {
      answer: 25,
      vi: ["Lượng khách giảm 20% trong tháng đầu. Tháng sau cần tăng bao nhiêu phần trăm so với tháng đầu để trở về mức ban đầu?", "Lấy mức ban đầu là 100 khách.", "Còn 80 khách, cần thêm 20. Tỉ lệ tăng là 20/80 = 25%."],
      en: ["Visitor numbers drop 20% in month one. What percentage increase from that month restores the original level?", "Start with 100 visitors.", "There are 80 left and 20 more are needed. The increase is 20/80 = 25%."],
    }],
  },
  "Tứ phân vị và biểu đồ hộp": {
    "Tìm tứ phân vị": [{
      answer: 6,
      vi: ["Tám ngày có số đơn hàng lần lượt là 11, 4, 15, 8, 5, 12, 7, 10. Tìm tứ phân vị thứ nhất theo cách lấy trung vị của nửa dưới.", "Xếp dữ liệu theo thứ tự tăng dần rồi giữ lại bốn số nhỏ nhất.", "Nửa dưới gồm 4, 5, 7, 8. Trung vị của nửa này là $Q_1=(5+7)/2=6$ đơn."],
      en: ["Daily order counts over eight days are 11, 4, 15, 8, 5, 12, 7 and 10. Find the first quartile using the median of the lower half.", "Sort the counts and keep the four smallest values.", "The lower half is 4, 5, 7, 8. Its median is $Q_1=(5+7)/2=6$ orders."],
    }, {
      answer: 14,
      vi: ["Mười số đo đã xếp tăng là 1, 3, 4, 6, 8, 9, 12, 14, 16, 20. Tìm trung vị của nửa trên, tức $Q_3$.", "Xét năm số cuối.", "Nửa trên là 9, 12, 14, 16, 20 nên số giữa là 14."],
      en: ["Ten sorted values are 1, 3, 4, 6, 8, 9, 12, 14, 16, 20. Find the upper-half median $Q_3$.", "Consider the last five entries.", "The upper half is 9, 12, 14, 16, 20. Its middle value is 14."],
    }],
    "Khoảng tứ phân vị": [{
      answer: 18,
      vi: ["Thời gian chạy của một nhóm có $Q_1=31$ giây, trung vị 40 giây và $Q_3=49$ giây. Nửa giữa các kết quả trải rộng bao nhiêu giây?", "Hai đầu của nửa giữa nằm ở tứ phân vị thứ nhất và thứ ba.", "Khoảng tứ phân vị là $Q_3-Q_1=49-31=18$ giây."],
      en: ["A group’s running times have $Q_1=31$ seconds, median 40 seconds and $Q_3=49$ seconds. How many seconds does the middle half span?", "The first and third quartiles mark the ends of the middle half.", "The interquartile range is $Q_3-Q_1=49-31=18$ seconds."],
    }, {
      answer: 22,
      vi: ["Tuổi của khách có khoảng tứ phân vị 17 năm và $Q_3=39$ tuổi. Tìm $Q_1$ theo năm.", "Khoảng tứ phân vị là hiệu của hai tứ phân vị ngoài.", "Từ $39-Q_1=17$ suy ra $Q_1=22$ tuổi."],
      en: ["Customer ages have interquartile range 17 years and $Q_3=39$ years. Find $Q_1$ in years.", "The interquartile range is the difference of the outer quartiles.", "Since $39-Q_1=17$, we get $Q_1=22$ years."],
    }],
    "Giá trị bất thường": [{
      answer: 41,
      vi: ["Khối lượng các gói trà có $Q_1=26$ g và $Q_3=32$ g. Theo quy tắc 1,5 lần khoảng tứ phân vị, khối lượng lớn nhất tính bằng gam vẫn nằm trong ngưỡng bình thường là bao nhiêu?", "Cộng 1,5 lần khoảng tứ phân vị vào tứ phân vị thứ ba.", "Khoảng tứ phân vị là 32 − 26 = 6 g. Ngưỡng trên là 32 + 1,5 × 6 = 41 g. Các gói đúng 41 g vẫn nằm trong ngưỡng."],
      en: ["Tea packets have $Q_1=26$ g and $Q_3=32$ g. Under the 1.5 IQR rule, what is the greatest mass in grams still within the fences?", "Add 1.5 times the interquartile range to the third quartile.", "The IQR is 32 − 26 = 6 g. The upper fence is 32 + 1.5 × 6 = 41 g. Only masses above this fence are high outliers."],
    }, {
      answer: 11,
      vi: ["Với $Q_1=20$ và $Q_3=26$ phút, thời gian dưới ngưỡng nào bị xem là thấp bất thường theo quy tắc 1,5 lần khoảng tứ phân vị?", "Trừ phần đệm khỏi tứ phân vị dưới.", "Khoảng tứ phân vị là 6 phút. Ngưỡng dưới là 20 − 1,5 × 6 = 11 phút."],
      en: ["With $Q_1=20$ and $Q_3=26$ minutes, below what time is a reading a low outlier under the 1.5 IQR rule?", "Subtract the allowance from the lower quartile.", "The IQR is 6 minutes. The lower fence is 20 − 1.5 × 6 = 11 minutes."],
    }],
    "Biểu đồ hộp": [{
      answer: 6,
      vi: ["Trên biểu đồ hộp nằm ngang, hai mép hộp ở 11 và 27, vạch trung vị ở 16. Phần hộp bên phải vạch trung vị dài hơn phần bên trái bao nhiêu đơn vị?", "Tính khoảng cách từ vạch trung vị đến từng mép hộp.", "Phần bên phải dài 27 − 16 = 11 đơn vị, phần bên trái dài 16 − 11 = 5 đơn vị. Hiệu là 11 − 5 = 6 đơn vị."],
      en: ["On a horizontal box plot, the box edges are at 11 and 27 and the median line is at 16. By how many units is the right part of the box longer than the left?", "Find the distance from the median line to each edge of the box.", "The right part spans 27 − 16 = 11 units. The left spans 16 − 11 = 5 units. The difference is 11 − 5 = 6 units."],
    }, {
      answer: 36,
      vi: ["Trên biểu đồ hộp, mép trái ứng với 18 điểm. Hộp rộng 3 cm và mỗi cm ứng với 6 điểm. Tìm $Q_3$ theo điểm.", "Tứ phân vị trên ứng với mép phải.", "Hộp trải rộng 3 × 6 = 18 điểm nên mép phải ở 18 + 18 = 36 điểm."],
      en: ["The left edge of a box plot’s box is at 18 points. The box is 3 cm wide with 6 points per cm. Find $Q_3$ in points.", "The upper quartile is the right edge.", "The box spans 3 × 6 = 18 points, so its right edge is at 18 + 18 = 36 points."],
    }],
  },
  "Số đặc trưng đo độ phân tán": {
    "Khoảng biến thiên": [{
      answer: 13,
      vi: ["Nhiệt độ buổi sáng trong năm ngày là 3, −4, 7, −1 và 9 °C. Khoảng biến thiên của nhiệt độ là bao nhiêu độ C?", "Tìm nhiệt độ cao nhất và thấp nhất, chú ý dấu âm.", "Mức cao nhất là 9 °C và thấp nhất là −4 °C. Khoảng biến thiên là $9-(-4)=13$ °C."],
      en: ["Morning temperatures over five days are 3, −4, 7, −1 and 9 °C. What is the range in degrees Celsius?", "Identify the warmest and coldest temperatures, keeping track of the minus sign.", "The maximum is 9 °C and the minimum is −4 °C. The range is $9-(-4)=13$ °C."],
    }, {
      answer: 5,
      vi: ["Các kiện hiện nặng từ 11 đến 26 kg, có cả hai giá trị biên. Thêm kiện 31 kg làm khoảng biến thiên tăng bao nhiêu kg?", "Giá trị nhỏ nhất có thay đổi không?", "Khoảng biến thiên tăng từ 26 − 11 = 15 lên 31 − 11 = 20 kg, tăng 5 kg."],
      en: ["Parcel weights range from 11 to 26 kg inclusive. By how many kg does adding a 31 kg parcel increase the range?", "Does the minimum change?", "The range rises from 26 − 11 = 15 to 31 − 11 = 20 kg, an increase of 5 kg."],
    }],
    "Phương sai": [{
      answer: 5,
      vi: ["Số lỗi trên bốn trang bản thảo là 1, 3, 5 và 7. Tính phương sai của số lỗi bằng cách chia tổng bình phương độ lệch cho 4.", "Tính trung bình rồi bình phương khoảng cách từ mỗi số lỗi đến trung bình.", "Trung bình là (1 + 3 + 5 + 7)/4 = 4. Các bình phương độ lệch là 9, 1, 1, 9. Phương sai là (9 + 1 + 1 + 9)/4 = 5."],
      en: ["Four manuscript pages have 1, 3, 5 and 7 errors. Find the variance of the error counts by dividing the sum of squared deviations by 4.", "Compute the mean and square each count’s distance from it.", "The mean is (1 + 3 + 5 + 7)/4 = 4. The squared deviations are 9, 1, 1 and 9. The variance is (9 + 1 + 1 + 9)/4 = 5."],
    }, {
      answer: 6,
      vi: ["Sáu giá trị có tổng bình phương là 126 và bình phương số trung bình là 15. Tính phương sai với mẫu số 6.", "Dùng công thức theo mômen bậc hai.", "Trung bình bình phương là 126/6 = 21. Phương sai bằng 21 − 15 = 6."],
      en: ["Six values have sum of squares 126 and squared mean 15. Find the variance with divisor 6.", "Use the second moment formula.", "The mean square is 126/6 = 21. The variance is 21 − 15 = 6."],
    }],
    "Độ lệch chuẩn": [{
      answer: 2.5,
      vi: ["Phương sai chiều dài các đoạn dây là 6,25 cm². Độ lệch chuẩn của chiều dài dây bằng bao nhiêu xentimét?", "Tìm số không âm có bình phương bằng phương sai.", "Độ lệch chuẩn là $\\sqrt{6{,}25}=2{,}5$ cm, cùng đơn vị với chiều dài."],
      en: ["The variance of a set of wire lengths is 6.25 cm². What is the standard deviation in centimeters?", "Find the nonnegative number whose square equals the variance.", "The standard deviation is $\\sqrt{6.25}=2.5$ cm, in the same units as the lengths."],
    }, {
      answer: 4,
      vi: ["Tám vận động viên có tổng bình phương độ lệch thời gian chạy khỏi trung bình bằng 128 giây². Dùng mẫu số 8, tính độ lệch chuẩn theo giây.", "Tìm phương sai trước.", "Phương sai là 128/8 = 16 giây². Lấy căn được 4 giây."],
      en: ["Eight runners’ times have sum of squared deviations 128 s². With divisor 8, find the standard deviation in seconds.", "Find the variance first.", "The variance is 128/8 = 16 s². Taking its square root gives 4 seconds."],
    }],
    "Cộng và nhân cả mẫu": [{
      answer: 12,
      vi: ["Thời gian hoàn thành x tính bằng phút có độ lệch chuẩn 6 phút. Nếu điểm thi được tính theo $y=100-2x$, độ lệch chuẩn của điểm là bao nhiêu?", "Khi nhân dữ liệu với số âm, độ lệch chuẩn thay đổi theo giá trị tuyệt đối của hệ số.", "Cộng 100 không làm đổi độ lệch chuẩn. Hệ số −2 có giá trị tuyệt đối là 2 nên độ lệch chuẩn mới là 2 × 6 = 12 điểm."],
      en: ["Completion times x in minutes have a standard deviation of 6 minutes. Scores are computed as $y=100-2x$. What is the standard deviation of the scores?", "When data are scaled by a negative number, use the absolute value of the multiplier.", "Adding 100 leaves the standard deviation unchanged. The absolute value of −2 is 2, so the new standard deviation is 2 × 6 = 12 points."],
    }, {
      answer: 68,
      vi: ["Một mẫu nhiệt độ có trung bình 20 °C. Đổi mỗi số đo theo F = 1,8C + 32. Trung bình mới bằng bao nhiêu °F?", "Phép đổi tuyến tính áp dụng được cho trung bình.", "Thay trung bình cũ vào công thức được 1,8 × 20 + 32 = 68 °F."],
      en: ["A temperature sample averages 20 °C. Convert each reading by F = 1.8C + 32. What is the new mean in °F?", "The same conversion applies to the mean.", "Substitute the old mean to get 1.8 × 20 + 32 = 68 °F."],
    }],
  },
  "Mẫu số liệu ghép nhóm": {
    "Mẫu ghép nhóm": [{
      answer: 3,
      vi: ["Các kiện hàng nặng 8, 10, 11, 14, 15 và 17 kg. Khi ghép nhóm, nhóm từ 10 kg đến dưới 15 kg có tần số bao nhiêu?", "Kiểm tra xem giá trị nào ở hai đầu mút được tính vào nhóm.", "Nhóm nhận 10 nhưng loại 15. Có ba khối lượng thỏa mãn là 10, 11 và 14 kg nên tần số bằng 3."],
      en: ["Packages weigh 8, 10, 11, 14, 15 and 17 kg. What is the frequency of the class from 10 kg up to but excluding 15 kg?", "Check which endpoint belongs to the class.", "The class includes 10 and excludes 15. It contains 10, 11 and 14 kg, giving a frequency of 3."],
    }, {
      answer: 6,
      vi: ["Chia miền $[8,50)$ kg thành các nhóm liên tiếp rộng 7 kg. Cần mấy nhóm?", "Tìm độ rộng toàn miền.", "Miền rộng 50 − 8 = 42 kg nên cần 42/7 = 6 nhóm."],
      en: ["Split $[8,50)$ kg into consecutive classes of width 7 kg. How many classes are needed?", "Find the full width.", "The span is 50 − 8 = 42 kg, so 42/7 = 6 classes are needed."],
    }],
    "Số trung bình của mẫu ghép nhóm": [{
      answer: 165,
      vi: ["Ba nhóm chiều cao từ 150 đến dưới 160, từ 160 đến dưới 170 và từ 170 đến dưới 180 cm có lần lượt 5, 10 và 5 học sinh. Ước tính chiều cao trung bình theo xentimét bằng trung điểm nhóm.", "Tính tổng chiều cao ước tính của từng nhóm, rồi chia tổng chung cho số học sinh.", "Các trung điểm là 155, 165, 175. Trung bình là $(5\\cdot155+10\\cdot165+5\\cdot175)/20=165$ cm."],
      en: ["Height classes of 150–160, 160–170 and 170–180 cm, each excluding its upper end, have 5, 10 and 5 students respectively. Estimate mean height in centimeters using class midpoints.", "Estimate the total height for each class, then divide the combined total by the number of students.", "The midpoints are 155, 165 and 175. The mean is $(5\\cdot155+10\\cdot165+5\\cdot175)/20=165$ cm."],
    }, {
      answer: 2,
      vi: ["Năm cuộn dây thuộc hai nhóm có trung điểm 10 và 20 m. Trung bình ghép nhóm là 14 m. Có mấy cuộn ở nhóm thứ hai?", "Mỗi cuộn chuyển từ nhóm đầu sang nhóm sau làm tổng tăng 10 m.", "So với 5 × 10 = 50 m, tổng 5 × 14 = 70 m tăng 20 m. Có 20/10 = 2 cuộn."],
      en: ["Five rolls of wire belong to classes with midpoints 10 and 20 m. The grouped mean is 14 m. How many are in the second class?", "Switching one roll to the second class adds 10 m.", "The total 5 × 14 = 70 m exceeds 5 × 10 = 50 m by 20 m, giving 20/10 = 2 rolls."],
    }],
    "Trung vị của mẫu ghép nhóm": [{
      answer: 26,
      vi: ["Trong 24 chuyến đi, 8 chuyến dưới 20 phút, 12 chuyến từ 20 đến dưới 38 phút và 4 chuyến từ 38 phút trở lên. Nội suy trung vị thời gian đi theo phút.", "Xác định nhóm chứa vị trí thứ 12 rồi tính khoảng cách từ cận dưới đến trung vị.", "Nhóm chứa trung vị rộng 18 phút, có 8 chuyến đứng trước. Trung vị ước tính là $20+(12-8)\\cdot18/12=26$ phút."],
      en: ["Of 24 trips, 8 took under 20 minutes, 12 took 20 to under 38 minutes and 4 took at least 38 minutes. Interpolate the median travel time in minutes.", "Locate the class containing position 12 and find the offset from its lower bound.", "The median class has width 18 minutes and 8 trips before it. The estimated median is $20+(12-8)\\cdot18/12=26$ minutes."],
    }, {
      answer: 7,
      vi: ["Mẫu 30 số đo có trung vị nội suy 44. Nhóm trung vị $[40,50)$ có 20 số. Có bao nhiêu số dưới 40?", "Tìm phần của nhóm nằm dưới trung vị theo nội suy.", "Trong nhóm tính đến trung vị có (44 − 40) × 20/10 = 8 số theo nội suy. Trước nhóm có 15 − 8 = 7 số."],
      en: ["A sample of 30 has interpolated median 44. The median class $[40,50)$ contains 20 values. How many are below 40?", "Interpolate the count within the class up to the median.", "The count within the class is (44 − 40) × 20/10 = 8. Before it there are 15 − 8 = 7 values."],
    }],
  },
  "Chọn số đặc trưng để so sánh hai mẫu": {
    "So sánh hai mẫu": [{
      answer: 2,
      choices: { vi: ["Tổ A", "Hai tổ ổn định như nhau", "Tổ B"], en: ["Team A", "Both are equally consistent", "Team B"] },
      vi: ["Hai tổ đều đóng trung bình 80 hộp mỗi giờ. Độ lệch chuẩn của tổ A là 7 hộp, của tổ B là 4 hộp. Nếu ưu tiên sản lượng ổn định quanh trung bình, nên chọn tổ nào?", "Khi trung bình bằng nhau, so sánh độ phân tán quanh trung bình.", "Cả hai có cùng trung bình. Độ lệch chuẩn 4 nhỏ hơn 7 nên sản lượng của tổ B ổn định hơn theo tiêu chí đã cho."],
      en: ["Two teams each pack an average of 80 boxes per hour. Team A’s standard deviation is 7 boxes and team B’s is 4. Which team is preferable for consistent output around the mean?", "With equal means, compare the spread around the mean.", "Both teams have the same mean. The standard deviation of 4 is smaller than 7, so B is more consistent by this criterion."],
    }, {
      answer: 4,
      vi: ["Hai nhóm có cùng trung vị. Nhóm A có hai tứ phân vị ngoài 15 và 31, nhóm B có 15 và 27. Khoảng tứ phân vị của A lớn hơn B bao nhiêu?", "So sánh độ rộng nửa giữa hai nhóm.", "A có độ rộng 31 − 15 = 16, B có 27 − 15 = 12. Hiệu là 4."],
      en: ["Two groups have the same median. Their outer quartiles are 15 and 31 for A and 15 and 27 for B. How much larger is A’s IQR?", "Compare the middle spreads.", "A spans 31 − 15 = 16 and B spans 27 − 15 = 12. The difference is 4."],
    }],
  },
  "Phân tích phương sai (ANOVA)": {
    "ANOVA là gì": [{
      answer: 0,
      choices: { vi: ["Độ bền trung bình của bốn dây chuyền bằng nhau", "Bốn dây chuyền có cùng sản lượng", "Mọi sản phẩm đều có độ bền giống hệt nhau"], en: ["All four lines have equal mean strength", "All four lines have equal output", "Every item has exactly the same strength"] },
      vi: ["Một xưởng dùng ANOVA để so sánh độ bền trung bình của sản phẩm từ bốn dây chuyền. Giả thuyết gốc nào phù hợp với mục tiêu này?", "Hãy xác định đại lượng được so sánh giữa bốn tổng thể.", "ANOVA so sánh trung bình các tổng thể. Giả thuyết gốc là $\\mu_1=\\mu_2=\\mu_3=\\mu_4$."],
      en: ["A factory uses ANOVA to compare mean product strength across four production lines. Which null hypothesis matches this goal?", "Identify the quantity being compared across the four populations.", "ANOVA compares population means. The null hypothesis is $\\mu_1=\\mu_2=\\mu_3=\\mu_4$."],
    }, {
      answer: 2,
      choices: { vi: ["Mọi cặp trung bình đều khác nhau", "Các phương sai bằng nhau", "Ít nhất hai trung bình tổng thể khác nhau"], en: ["All pairs of means differ", "All variances are equal", "At least two population means differ"] },
      vi: ["ANOVA một yếu tố so sánh thời gian chờ trung bình ở năm quầy. Giả thuyết đối là gì?", "Phủ định mệnh đề mọi trung bình tổng thể đều bằng nhau.", "Chỉ cần tồn tại một cặp trung bình tổng thể khác nhau để bác bỏ đẳng thức chung."],
      en: ["A one-way ANOVA compares mean waiting times at five counters. What is the alternative hypothesis?", "Negate equality of all population means.", "A single pair of different population means is enough to violate equality."],
    }],
    "Phân rã tổng bình phương": [{
      answer: 34,
      vi: ["Ba nhóm có cỡ mẫu 2, 4, 2 và trung bình lần lượt 4, 6, 8. Trung bình chung là 6 và tổng bình phương toàn bộ là 50. Tìm tổng bình phương trong nhóm SSE.", "Tính SSG bằng cách nhân bình phương độ lệch của từng trung bình nhóm với cỡ nhóm tương ứng.", "Ta có $SSG=2(4-6)^2+4(6-6)^2+2(8-6)^2=16$. Vậy $SSE=SST-SSG=50-16=34$."],
      en: ["Three groups have sizes 2, 4 and 2 and means 4, 6 and 8, respectively. The grand mean is 6 and the total sum of squares is 50. Find the within-group sum of squares SSE.", "For SSG, weight each group mean’s squared deviation from the grand mean by the group size.", "We get $SSG=2(4-6)^2+4(6-6)^2+2(8-6)^2=16$. Thus $SSE=SST-SSG=50-16=34$."],
    }, {
      answer: 30,
      vi: ["ANOVA có tổng bình phương toàn bộ 200 và trong nhóm 140. Phần giữa các nhóm chiếm bao nhiêu phần trăm tổng bình phương toàn bộ?", "Trừ phần trong nhóm để tìm phần giữa nhóm.", "Phần giữa nhóm là 200 − 140 = 60 nên tỉ lệ là 60/200 = 30%."],
      en: ["An ANOVA has total sum of squares 200 and within-group sum 140. What percentage of the total is between groups?", "Subtract the within-group component.", "The between-group sum is 200 − 140 = 60, giving 60/200 = 30%."],
    }],
    "Thống kê F": [{
      answer: 6,
      vi: ["Một phân tích ANOVA có 4 nhóm, tổng cộng 20 quan sát, $SSG=54$ và $SSE=48$. Tính thống kê F.", "Chia mỗi tổng bình phương cho số bậc tự do tương ứng trước khi lấy tỉ số.", "Bậc tự do là 4 − 1 = 3 và 20 − 4 = 16. Do đó $MSG=54/3=18$, $MSE=48/16=3$ và $F=18/3=6$."],
      en: ["An ANOVA has 4 groups, 20 observations in total, $SSG=54$ and $SSE=48$. Compute the F statistic.", "Divide each sum of squares by its degrees of freedom before taking the ratio.", "The degrees of freedom are 4 − 1 = 3 and 20 − 4 = 16. Thus $MSG=54/3=18$, $MSE=48/16=3$ and $F=18/3=6$."],
    }, {
      answer: 8,
      vi: ["ANOVA cho trung bình bình phương giữa nhóm bằng 40 và F = 5. Trung bình bình phương trong nhóm bằng bao nhiêu?", "F là tỉ số giữa hai trung bình bình phương.", "Từ 5 = 40/MSE suy ra MSE = 40/5 = 8."],
      en: ["ANOVA reports a between-group mean square of 40 and F = 5. Find the within-group mean square.", "F is the ratio of the two mean squares.", "From 5 = 40/MSE we get MSE = 40/5 = 8."],
    }],
    "Điều kiện áp dụng": [{
      answer: 2,
      choices: { vi: ["Phương sai các nhóm xấp xỉ bằng nhau", "Phân phối trong mỗi nhóm xấp xỉ chuẩn", "Các quan sát độc lập"], en: ["Similar group variances", "Approximately normal distributions within groups", "Independent observations"] },
      vi: ["Cùng 20 học sinh làm bài theo cả ba phương pháp. Nếu coi 60 điểm là ba mẫu độc lập để chạy ANOVA một yếu tố thông thường, giả định nào đáng lo nhất?", "Xem một học sinh đóng góp bao nhiêu điểm và những điểm đó có thể liên hệ với nhau thế nào.", "Ba điểm của cùng một học sinh có thể tương quan. Coi cả 60 điểm là độc lập sẽ bỏ qua cấu trúc đo lặp này."],
      en: ["The same 20 students each complete a task using all three methods. If the 60 scores are treated as three independent samples in ordinary one-way ANOVA, which assumption is most at risk?", "Consider how many scores come from one student and how they might be related.", "The three scores from each student may be correlated. Treating all 60 scores as independent ignores the repeated measurements."],
    }, {
      answer: 0,
      choices: { vi: ["Phương sai đồng nhất", "Các quan sát độc lập", "Phần dư phân phối chuẩn"], en: ["Equal variances", "Independent observations", "Normal residuals"] },
      vi: ["Ba mẫu độc lập có phần dư gần chuẩn nhưng độ lệch chuẩn mẫu là 2, 3 và 25. Giả định nào của ANOVA cổ điển cần kiểm tra kỹ?", "So sánh độ phân tán giữa các nhóm.", "Độ lệch chuẩn nhóm cuối lớn hơn hẳn, gợi ý phương sai các tổng thể có thể khác nhau."],
      en: ["Three independent samples have nearly normal residuals but standard deviations 2, 3 and 25. Which classical ANOVA assumption deserves scrutiny?", "Compare group spreads.", "The last group’s much larger spread suggests unequal population variances."],
    }],
    "Ví dụ ba nhóm": [{
      answer: 12,
      vi: ["Nhóm A có các số đo 3, 4, 5. Nhóm B có 5, 6, 7. Nhóm C có 7, 8, 9. Tính F của ANOVA một yếu tố từ các số liệu này.", "Tìm ba trung bình nhóm và trung bình chung. Mỗi nhóm có cùng bộ độ lệch so với trung bình của mình.", "Các trung bình là 4, 6, 8 và trung bình chung là 6. Ta có $SSG=3(4+0+4)=24$, $SSE=3(1+0+1)=6$. Vậy $F=(24/2)/(6/6)=12$."],
      en: ["Group A has measurements 3, 4, 5, group B has 5, 6, 7 and group C has 7, 8, 9. Compute the one-way ANOVA F statistic from these data.", "Find the group means and the grand mean. Each group has the same deviations from its own mean.", "The group means are 4, 6 and 8, and the grand mean is 6. We get $SSG=3(4+0+4)=24$ and $SSE=3(1+0+1)=6$. Thus $F=(24/2)/(6/6)=12$."],
    }, {
      answer: 36,
      vi: ["Ba nhóm gồm các cặp điểm (2, 4), (5, 7), (8, 10). Tính tổng bình phương giữa nhóm.", "Tìm trung bình từng nhóm và trung bình chung.", "Trung bình nhóm là 3, 6, 9 và trung bình chung là 6. Tổng là 2 × (9 + 0 + 9) = 36."],
      en: ["Three groups contain score pairs (2, 4), (5, 7), (8, 10). Find the between-group sum of squares.", "Compute the group means and grand mean.", "Group means are 3, 6, 9 and the grand mean is 6. The sum is 2 × (9 + 0 + 9) = 36."],
    }],
    "Đọc kết quả F": [{
      answer: 1,
      choices: { vi: ["Mọi cặp trung bình đều khác biệt có ý nghĩa", "Có bằng chứng ít nhất hai trung bình khác nhau", "Chưa đủ bằng chứng bác bỏ giả thuyết các trung bình bằng nhau"], en: ["Every pair of means differs significantly", "There is evidence that at least two means differ", "There is insufficient evidence to reject equal means"] },
      vi: ["So sánh ba phương pháp, ANOVA cho $F=5{,}1$ với giá trị tới hạn 4,26 ở mức ý nghĩa 5%. Chỉ từ kết quả này, em có thể kết luận gì?", "So sánh F với ngưỡng rồi xét liệu kiểm định chung có xác định được cặp khác biệt hay không.", "Vì 5,1 > 4,26 nên bác bỏ giả thuyết ba trung bình bằng nhau. Muốn xác định cặp nào khác biệt cần phân tích thêm."],
      en: ["An ANOVA comparing three methods gives $F=5.1$ with a critical value of 4.26 at the 5% significance level. What can be concluded from this result alone?", "Compare F with the cutoff and consider whether the overall test identifies a particular pair.", "Since 5.1 > 4.26, reject the hypothesis of three equal means. Further analysis is needed to identify which pairs differ."],
    }, {
      answer: 1,
      choices: { vi: ["Đã chứng minh mọi trung bình bằng nhau", "Chưa đủ bằng chứng về khác biệt", "Mọi trung bình đều khác nhau"], en: ["All means are proven equal", "Insufficient evidence of differences", "Every mean differs"] },
      vi: ["ANOVA cho F = 2,4 với giá trị tới hạn 3,2 ở mức 5%. Kết luận nào phù hợp?", "So sánh F với ngưỡng bác bỏ phía trên.", "Vì 2,4 nhỏ hơn 3,2 nên chưa đủ bằng chứng bác bỏ giả thuyết các trung bình bằng nhau."],
      en: ["ANOVA gives F = 2.4 with a 5% critical value of 3.2. Which conclusion is justified?", "Compare F with the upper rejection threshold.", "Since 2.4 is below 3.2, the evidence is insufficient to reject equal means."],
    }],
    "Vì sao không chạy nhiều phép kiểm t": [{
      answer: 14.2625,
      vi: ["Để minh họa rủi ro khi kiểm định nhiều lần, giả sử 3 phép kiểm t độc lập, cả 3 giả thuyết gốc đều đúng và mỗi phép có xác suất báo sai 5%. Xác suất báo sai ít nhất một lần là bao nhiêu phần trăm?", "Tính xác suất cả ba phép kiểm đều không báo sai, rồi dùng biến cố đối.", "Do giả thiết độc lập, xác suất không báo sai là $0{,}95^3=0{,}857375$. Xác suất báo sai ít nhất một lần là 1 − 0,857375 = 0,142625, tức 14,2625%."],
      en: ["To illustrate the risk of repeated testing, suppose 3 independent t tests each have a 5% false positive rate and all 3 null hypotheses are true. What is the percentage chance of at least one false positive?", "Find the chance of no false positives in all three tests, then use its complement.", "Under the independence assumption the probability of no false positives is $0.95^3=0.857375$. The complement is 1 − 0.857375 = 0.142625, or 14.2625%."],
    }, {
      answer: 15,
      vi: ["Nếu thay một ANOVA cho 6 nhóm bằng các kiểm định t cho từng cặp, phải thực hiện bao nhiêu kiểm định?", "Đếm cặp không kể thứ tự.", "Có 6 × 5/2 = 15 cặp, tương ứng 15 lần kiểm định có thể phát sinh báo sai."],
      en: ["If every pair of 6 groups is compared by a t-test instead of one ANOVA, how many tests are needed?", "Count unordered pairs.", "There are 6 × 5/2 = 15 pairs and thus 15 opportunities for a false positive."],
    }],
    "Một yếu tố và hai yếu tố": [{
      answer: 5,
      vi: ["Một thí nghiệm hai yếu tố xét phân bón và ánh sáng. Bón phân làm chiều cao trung bình tăng từ 10 lên 12 cm khi thiếu sáng và từ 17 lên 24 cm khi đủ sáng. Hiệu quả của phân bón khi đủ sáng lớn hơn khi thiếu sáng bao nhiêu xentimét?", "Để đo tương tác, tính mức tăng do bón phân ở từng điều kiện ánh sáng rồi lấy hiệu hai mức tăng.", "Thiếu sáng, mức tăng là 12 − 10 = 2 cm. Đủ sáng, mức tăng là 24 − 17 = 7 cm. Chênh lệch 7 − 2 = 5 cm thể hiện tương tác trong các trung bình quan sát được."],
      en: ["A two-factor experiment studies fertilizer and light. Fertilizer raises mean height from 10 to 12 cm in low light and from 17 to 24 cm in bright light. By how many centimeters is the fertilizer effect larger in bright light?", "To measure interaction, calculate the gain from fertilizer at each light level and compare the gains.", "The low-light gain is 12 − 10 = 2 cm. The bright-light gain is 24 − 17 = 7 cm. The difference of 7 − 2 = 5 cm measures the interaction in the observed means."],
    }, {
      answer: 12,
      vi: ["ANOVA hai yếu tố xét 3 nhiệt độ và 4 thời gian sấy. Thử mọi kết hợp, cần bao nhiêu tổ hợp điều kiện khác nhau?", "Mỗi nhiệt độ đi với tất cả thời gian.", "Ba mức nhiệt nhân bốn thời gian cho 3 × 4 = 12 tổ hợp."],
      en: ["A two-way ANOVA studies 3 temperatures and 4 drying times. How many treatment combinations are needed for a full factorial design?", "Pair each temperature with every time.", "Three temperatures times four durations give 3 × 4 = 12 combinations."],
    }],
  },
};

export default bank;
