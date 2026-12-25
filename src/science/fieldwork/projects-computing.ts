import type { ScienceId } from "../catalog.ts";
import type { Project } from "./types.ts";

export const projects = {
  "python": {
    question: ["Làm cách nào trả lời nhiều câu hỏi về từng khoảng ngày mà không cộng lại cả dãy?","How can repeated date range queries avoid summing the whole range each time?"],
    context: ["Mỗi hàng là điện năng tiêu thụ trong một ngày, tính bằng kWh, không phải chỉ số công tơ cộng dồn. Các ngày liên tiếp đánh số từ 1. Hai đầu khoảng đều được tính.","Each row records a single day’s consumption in kWh, not a cumulative meter reading. Consecutive days start at 1. Both interval endpoints count."],
    csv: `day,kwh
1,4
2,7
3,3
4,5
5,8
6,2
7,6
`,
    headers: [["Ngày","Day"],["Điện năng (kWh)","Energy (kWh)"]],
    tasks: [
      ["Kiểm tra ngày liên tục và số đo không âm. Tạo P[0] = 0 rồi cộng dần P[i] = P[i−1] + xᵢ.","Check consecutive days and nonnegative readings. Set P[0] = 0, then P[i] = P[i−1] + xᵢ."],
      ["Viết hàm nhận 1 ≤ l ≤ r ≤ n và trả P[r] − P[l−1]. Giải thích vì sao phần trước l triệt tiêu.","Write a function for 1 ≤ l ≤ r ≤ n returning P[r] − P[l−1]. Explain why the prefix before l cancels."],
      ["So sánh với cộng trực tiếp cho mọi khoảng trong mẫu, gồm một ngày và toàn tuần. Thử l > r.","Compare with direct sums for all sample intervals, including one day and a full week. Try l > r."],
    ],
    checks: [
      {
        prompt: ["Từ ngày 2 đến hết ngày 5 tiêu thụ bao nhiêu?","How much energy is used from day 2 through day 5?"],
        unit: ["kWh","kWh"],
        value: 23,
        hint: ["Trừ ngày 1 khỏi tổng 5 ngày.","Remove day 1 from the first five days."],
        steps: [["P[5] = 27, P[1] = 4.","P[5] = 27 and P[1] = 4."],["27 − 4 = 23 kWh. Cộng trực tiếp 7 + 3 + 5 + 8 cũng bằng 23.","27 − 4 = 23 kWh. Direct summation also gives 7 + 3 + 5 + 8 = 23."]],
      },
      {
        prompt: ["Tổng các ngày 5 đến 7 là bao nhiêu?","What is the total for days 5 through 7?"],
        unit: ["kWh","kWh"],
        value: 16,
        hint: ["Cần P[7] và P[4].","Use P[7] and P[4]."],
        steps: [["Cả tuần 35, bốn ngày đầu 19.","The week totals 35 and the first four days 19."],["35 − 19 = 16 kWh. Dùng P[5] thay P[4] sẽ bỏ ngày 5.","35 − 19 = 16 kWh. Subtracting P[5] would omit day 5."]],
      },
    ],
    product: ["Nộp hàm và kiểm thử. Phân biệt thời gian tạo bảng O(n), bộ nhớ O(n) và chi phí mỗi truy vấn O(1) với số có kích thước cố định.","Submit the function and tests. Distinguish O(n) setup, O(n) space and O(1) per query for fixed-size numbers."],
    extend: ["Sửa dữ liệu ngày 3, xác định các tổng phải cập nhật và chi phí cập nhật trong trường hợp xấu nhất.","Change day 3 and identify the affected prefix sums and worst-case update cost."],
    sources: ["algorithms"],
    python: `prefix = [0]
values = []
for i,r in enumerate(rows,1):
    x = int(r["kwh"])
    if int(r["day"])!=i or x<0:
        raise ValueError("day or energy")
    values.append(x)
    prefix.append(prefix[-1]+x)

def energy(left,right):
    if not 1 <= left <= right <= len(values):
        raise ValueError("interval")
    return prefix[right]-prefix[left-1]

for i in range(1,len(values)+1):
    for j in range(i,len(values)+1):
        assert energy(i,j) == sum(values[i-1:j])
print(energy(2,5), energy(5,7))
`,
  },
  "chuyen": {
    question: ["Làm sao đếm đủ nghiệm nguyên dương của $1/x+1/y=1/n$ với n nguyên dương, kể cả nghiệm rất lớn?","How can we count every positive integer solution of $1/x+1/y=1/n$ for positive integer n, including large ones?"],
    context: ["Bảng chứa các giá trị n để thử. Phân biệt cặp có thứ tự (x, y) với trường hợp yêu cầu x ≤ y. Việc duyệt bằng mã chỉ kiểm tra ví dụ, cần một chứng minh cho mọi n.","The table supplies test values of n. Distinguish ordered pairs (x, y) from pairs with x ≤ y. Code checks examples only. A proof must cover every n."],
    csv: `n
1
2
6
12
`,
    headers: [["Tham số n","Parameter n"]],
    tasks: [
      ["Chứng minh x và y đều lớn hơn n. Nhân với nxy dương rồi thêm bình phương n vào hai vế thích hợp.","Prove x and y both exceed n. Multiply by positive nxy and complete the product using the square of n."],
      ["Đặt d = x − n. Chứng minh mỗi ước dương d của n² cho đúng một cặp và kiểm tra chiều ngược.","Set d = x − n. Prove each positive divisor of n² gives exactly one pair and check the converse."],
      ["Viết chương trình duyệt d từ 1 đến n, ghép với ước đối. Xử lý riêng d = n để không đếm đôi.","Loop over d from 1 to n and pair each divisor with its partner. Count d = n only once."],
    ],
    checks: [
      {
        prompt: ["Khi n = 12 có bao nhiêu cặp có thứ tự?","How many ordered pairs are there when n = 12?"],
        unit: ["cặp","pairs"],
        value: 15,
        hint: ["Vì 1/x < 1/n và 1/y < 1/n nên x, y > n. Xét hai hiệu dương.","Since 1/x < 1/n and 1/y < 1/n, x and y exceed n. Use the two positive differences."],
        steps: [["Biến đổi tương đương được (x − n)(y − n) = n². Mỗi ước d dương cho x = n + d, y = n + n²/d và ngược lại.","Equivalently (x − n)(y − n) = n². Each positive divisor d gives x = n + d and y = n + n²/d and vice versa."],["144 = 2⁴ × 3² có (4 + 1)(2 + 1) = 15 ước nên có 15 cặp.","144 = 2⁴ × 3² has (4 + 1)(2 + 1) = 15 divisors, hence 15 pairs."]],
      },
      {
        prompt: ["Khi n = 12, thêm điều kiện x ≤ y thì còn bao nhiêu cặp?","How many remain for n = 12 if x ≤ y?"],
        unit: ["cặp","pairs"],
        value: 8,
        hint: ["Phép hoán đổi x và y giữ nguyên phương trình.","Exchanging x and y preserves the equation."],
        steps: [["Chỉ có nghiệm đối xứng x = y = 24 với d = 12.","Only x = y = 24 is symmetric, corresponding to d = 12."],["14 nghiệm còn lại ghép thành 7 đôi hoán vị. Lấy mỗi đôi một nghiệm và thêm nghiệm đối xứng được 8.","The other 14 form 7 swapped pairs. Take one from each plus the symmetric solution to get 8."]],
      },
    ],
    product: ["Nộp chứng minh hai chiều, bảng kiểm tra cho bốn n và một ví dụ phản bác cách thử x, y ≤ 2n.","Submit a two-way proof, a table for all four values and a counterexample to searching only x, y ≤ 2n."],
    extend: ["Với n là lũy thừa bậc k của một số nguyên tố, biểu diễn hai kết quả theo k.","For n the kth power of a prime, express both counts in terms of k."],
    sources: ["algorithms"],
    python: `def counts(n):
    if n<1:
        raise ValueError("positive n")
    pairs = [(n+d,n+n*n//d) for d in range(1,n+1) if n*n%d==0]
    assert all(x<=y and n*(x+y)==x*y for x,y in pairs)
    return 2*len(pairs)-1, len(pairs)
results = {int(r["n"]): counts(int(r["n"])) for r in rows}
print(*results[12])
`,
  },
  "may-hoc": {
    question: ["Mô hình đường thẳng có dự báo tốt hơn cách luôn đoán bằng trung bình tập học không?","Does a fitted line beat a forecast that always uses the training mean?"],
    context: ["x là số lượt đặt trước đã biết đầu ngày, y là số sách mượn cuối ngày. Bốn ngày train dùng để ước lượng. Hai ngày test giữ riêng đến lúc chấm. Cả hai mô hình dùng cùng dữ liệu và cùng sai số tuyệt đối trung bình (MAE).","x is the known start-of-day reservation count, y the end-of-day loans. Fit using four train days. Hold two test days aside until scoring. Both models use the same data and mean absolute error (MAE)."],
    csv: `day,split,x,y
1,train,1,4
2,train,2,6
3,train,3,8
4,train,4,10
5,test,5,11
6,test,6,16
`,
    headers: [["Ngày","Day"],["Tập","Split"],["Đặt trước x","Reservations x"],["Mượn y","Loans y"]],
    tasks: [
      ["Trên Oxy, vẽ bốn điểm train. Lấy trung bình y của bốn ngày làm dự báo mốc cho cả hai ngày mới.","On xy axes plot the four training points. Use mean training y as the baseline for both new days."],
      ["Ước lượng đường y = ax + b theo bình phương tối thiểu. Dùng $a=\\sum(x-\\bar x)(y-\\bar y)/\\sum(x-\\bar x)^2$ khi mẫu dương và $b=\\bar y-a\\bar x$.","Fit y = ax + b by least squares. Use $a=\\sum(x-\\bar x)(y-\\bar y)/\\sum(x-\\bar x)^2$ for positive denominator and $b=\\bar y-a\\bar x$."],
      ["Ghi dự báo cho x = 5 và 6 trước khi xem y. Tính MAE trên đúng hai điểm test cho cả hai mô hình.","Record predictions for x = 5 and 6 before looking at y. Score both models using MAE on just the two test points."],
    ],
    checks: [
      {
        prompt: ["MAE trên tập test của mốc trung bình là bao nhiêu?","What is test MAE for the training-mean baseline?"],
        unit: ["cuốn","books"],
        value: 6.5,
        hint: ["Dùng trung bình của 4, 6, 8, 10.","Use the mean of 4, 6, 8, 10."],
        steps: [["Dự báo bằng 7 cho cả hai ngày. Sai số tuyệt đối là 4 và 9.","Both predictions are 7. Absolute errors are 4 and 9."],["MAE = (4 + 9)/2 = 6,5 cuốn.","MAE = (4 + 9)/2 = 6.5 books."]],
      },
      {
        prompt: ["MAE trên tập test của đường hồi quy là bao nhiêu?","What is test MAE for the fitted line?"],
        unit: ["cuốn","books"],
        value: 1.5,
        hint: ["Đường y = 2x + 2 đi qua cả bốn điểm train.","The line y = 2x + 2 fits all four training points."],
        steps: [["Tử số hệ số góc 10, mẫu số 5. Do đó a = 2, b = 7 − 2 × 2,5 = 2.","Slope numerator 10 and denominator 5 give a = 2 and b = 7 − 2 × 2.5 = 2."],["Dự báo 12 và 14 so với 11 và 16, nên MAE = (1 + 2)/2 = 1,5 cuốn.","Predictions 12 and 14 versus 11 and 16 yield MAE = (1 + 2)/2 = 1.5 books."]],
      },
    ],
    product: ["Nộp đồ thị tách màu và ký hiệu cho hai tập, bảng dự báo từng ngày, hai MAE và nhận xét về việc ngoại suy với chỉ hai ngày test.","Submit a plot distinguishing sets by colour and markers, daily predictions, both MAEs and a caveat about extrapolation with just two test days."],
    extend: ["Thay toàn bộ x của tập học bằng 2. Giải thích vì sao không thể xác định riêng a và b, rồi thử dự báo hằng.","Make all training x values equal to 2. Explain why a and b cannot be uniquely fitted, then try a constant predictor."],
    sources: ["fit","xy","scores","leakage","times"],
    python: `from statistics import mean
train = [(int(r["x"]),int(r["y"])) for r in rows if r["split"]=="train"]
test = [(int(r["x"]),int(r["y"])) for r in rows if r["split"]=="test"]
if not train or not test:
    raise ValueError("empty split")
mx = mean(x for x,y in train)
my = mean(y for x,y in train)
den = sum((x-mx)**2 for x,y in train)
if not den:
    raise ValueError("constant x")
a = sum((x-mx)*(y-my) for x,y in train)/den
b = my-a*mx
def mae(predict):
    return mean(abs(y-predict(x)) for x,y in test)
print(mae(lambda x: my), mae(lambda x: a*x+b))
`,
  },
} satisfies Partial<Record<ScienceId, Project>>;
