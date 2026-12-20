import { lab, type Labs } from "./lab.tsx";
import {
  angle,
  bars,
  circle,
  counters,
  face,
  pie,
  places,
  polygon,
  rectangle,
  ruler,
  strip,
  text,
  triangle,
} from "./pictures.tsx";
import { Line } from "../../simulations/Marks.tsx";
import { clay, series, teal } from "../../simulations/plot.ts";

const roman = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
const price = "Nghìn đồng|Thousand VND";
const money = "Còn lại (nghìn đồng)|Left (thousand VND)";
const length = "Độ dài (cm)|Length (cm)";
const total = "Tổng|Sum";
const number = "Số đã chọn|Chosen number";
const compare = (a: number, b: number) => (
  <>
    {bars([a, b])}
    {text(200, 125, a > b ? ">" : a < b ? "<" : "=", 24)}
  </>
);

export const primary: Labs = {
  "1/dem-10": lab(
    "Chấm đã tô|Filled dots",
    [1, 10, 4, 8],
    "Chấm còn trống|Empty dots",
    (n) => 10 - n,
    "10 − #",
    "Đếm từng hàng. Cần tô thêm mấy chấm để đủ mười?|Count each row. How many more dots make ten?",
    (n) => counters(n),
  ),
  "1/so-sanh": lab(
    "Thẻ của An|An’s cards",
    [1, 9, 3, 7],
    "Số thẻ nhiều hơn|Larger count",
    (n) => Math.max(n, 5),
    "max(#, 5)",
    "Bình có 5 thẻ. Khi nào An có nhiều hơn Bình?|Bình has 5 cards. When does An have more?",
    (n) => compare(n, 5),
  ),
  "1/chuc": lab(
    "Số chục|Tens",
    [1, 9, 2, 5],
    "Số tạo được|Number",
    (n) => 10 * n + 3,
    "# × 10 + 3",
    "Giữ 3 đơn vị ở cột phải. Thêm một chục ở cột trái thì số tăng bao nhiêu?|Keep 3 ones on the right. What does another ten add?",
    (_, v) => places(v),
  ),
  "1/so-sanh-chuc": lab(
    "Chữ số hàng chục|Tens digit",
    [1, 9, 3, 7],
    "Số lớn hơn|Larger number",
    (n) => Math.max(10 * n + 2, 52),
    "max(# × 10 + 2, 52)",
    "Hai số có cùng hàng đơn vị. So sánh số bên trái với 52.|Both numbers end in 2. Compare the left number with 52.",
    (n) => compare(n * 10 + 2, 52),
  ),
  "1/cong-khong-nho": lab(
    "Thêm bao nhiêu|Add",
    [1, 6, 2, 5],
    total,
    (n) => 23 + n,
    "23 + #",
    "Thêm hạt vào cột đơn vị. Cột chục có đổi không?|Add beads to the ones column. Do the tens change?",
    (_, y) => places(y),
  ),
  "1/tru-khong-nho": lab(
    "Bớt bao nhiêu|Take away",
    [1, 8, 3, 6],
    "Hiệu|Difference",
    (n) => 48 - n,
    "48 − #",
    "Bớt hạt ở hàng đơn vị của 48. Còn lại mấy chục?|Take ones away from 48. How many tens remain?",
    (_, y) => places(y),
  ),
  "1/hinh-quen": lab(
    "Số cạnh|Sides",
    [3, 4, 3, 4],
    "Số đỉnh|Corners",
    (n) => n,
    "#",
    "Đếm từng góc. Thêm một cạnh thì tam giác đổi thành hình gì?|Count the corners. What shape has one more side than a triangle?",
    (n) => polygon(n),
  ),
  "1/do-cm": lab(
    "Vạch cuối|End mark",
    [3, 10, 5, 9],
    length,
    (n) => n - 2,
    "# − 2",
    "Đầu bút ở vạch 2 cm. Đếm các khoảng từ đó tới chấm cam.|The pencil starts at 2 cm. Count the spaces to the orange dot.",
    (n) => ruler(n, 0, 10, 2),
  ),
  "1/xem-gio": lab(
    "Giờ hiện tại|Hour now",
    [1, 11, 3, 7],
    "Giờ tiếp theo|Next hour",
    (n) => n + 1,
    "# + 1",
    "Kim dài chỉ 12. Sau một giờ kim ngắn sẽ chỉ số nào?|The long hand points to 12. Where will the short hand point in an hour?",
    (n) => face(n),
  ),
  "1/xem-lich": lab(
    "Ngày đã chọn|Day of month",
    [1, 21, 2, 14],
    "Cùng thứ tuần sau|Same weekday next week",
    (n) => n + 7,
    "# + 7",
    "Hai ngày cùng cột cách nhau một tuần. Theo chấm xanh xuống chấm cam.|The next row is one week later. Follow the green dot down to the orange dot.",
    (n) => (
      <>
        {series(28).map((i) => {
          const x = 56 + (i % 7) * 48,
            y = 48 + Math.floor(i / 7) * 50;
          return (
            <g key={i}>
              <circle
                cx={x}
                cy={y}
                r="21"
                fill={i + 1 === n ? teal : i + 1 === n + 7 ? clay : "none"}
                fillOpacity=".25"
                stroke={i + 1 === n ? teal : i + 1 === n + 7 ? clay : "none"}
              />
              {text(x, y + 6, i + 1)}
            </g>
          );
        })}
      </>
    ),
  ),
  "1/doi-the": lab(
    "Thẻ đem đổi|Cards traded",
    [1, 10, 3, 8],
    "Thẻ còn lại|Cards left",
    (n) => 10 - n,
    "10 − #",
    "Có 10 thẻ ở hội chợ. Đổi thẻ lấy quà rồi đếm số thẻ còn lại.|Start with ten fair tickets. Count the tickets left after a trade.",
    (_, y) => counters(y),
  ),
  "1/gom-the": lab(
    "Thẻ của bạn|Your cards",
    [1, 6, 2, 5],
    "Thẻ của cả nhóm|Cards together",
    (n) => 4 + n,
    "4 + #",
    "An góp 4 thẻ. Em cần góp mấy thẻ để cả nhóm có 9?|An gives 4 cards. How many must you add to make 9?",
    (_, y) => counters(y),
  ),

  "2/cong-nho": lab(
    "Số cộng thêm|Add",
    [2, 9, 4, 8],
    total,
    (n) => 28 + n,
    "28 + #",
    "Thêm vào 28. Quan sát 10 đơn vị đổi thành một chục.|Add to 28. Watch ten ones turn into a ten.",
    (_, y) => places(y),
  ),
  "2/tru-nho": lab(
    "Số trừ|Take away",
    [3, 9, 4, 7],
    "Hiệu|Difference",
    (n) => 32 - n,
    "32 − #",
    "Đổi một chục của 32 lấy 10 đơn vị trước khi bớt.|Trade one ten in 32 for ten ones before subtracting.",
    (_, y) => places(y),
  ),
  "2/bang-chia": lab(
    "Số bánh|Biscuits",
    [2, 20, 6, 16, 2],
    "Số cặp|Pairs",
    (n) => n / 2,
    "# ÷ 2",
    "Xếp mỗi hàng hai chiếc bánh. Có bao nhiêu hàng đầy?|Put two biscuits in each row. How many full rows are there?",
    (n) => counters(n, 20, 2),
  ),
  "2/tram": lab(
    "Số trăm|Hundreds",
    [1, 9, 2, 6],
    "Số tạo được|Number",
    (n) => 100 * n + 35,
    "# × 100 + 35",
    "Giữ 3 chục và 5 đơn vị. Thay đổi cột trăm ở bên trái.|Keep 3 tens and 5 ones. Change the hundreds column.",
    (_, y) => places(y),
  ),
  "2/so-sanh-tram": lab(
    "Hàng trăm|Hundreds digit",
    [1, 9, 2, 5],
    "Số lớn hơn|Larger number",
    (n) => Math.max(n * 100 + 12, 399),
    "max(# × 100 + 12, 399)",
    "So sánh từ hàng trăm trước khi nhìn hàng chục.|Compare the hundreds before looking at the tens.",
    (n) => compare(n * 100 + 12, 399),
  ),
  "2/gap-khuc": lab(
    "Đoạn cuối (cm)|Last segment (cm)",
    [1, 7, 2, 6],
    length,
    (n) => 7 + n,
    "3 + 4 + #",
    "Nối ba đoạn dài 3 cm, 4 cm và đoạn màu cam. Đường đi dài bao nhiêu?|Follow segments of 3 cm and 4 cm, then the orange one. Find the total length.",
    (n) => (
      <>
        <Line from={[38, 156]} to={[104, 156]} />
        <Line from={[104, 156]} to={[104, 68]} />
        <Line from={[104, 68]} to={[104 + n * 22, 68]} color={clay} />
        {text(71, 179, 3)}
        {text(81, 117, 4)}
        {text(104 + n * 11, 52, n)}
      </>
    ),
  ),
  "2/met-cm": lab(
    "Mét|Metres",
    [1, 9, 2, 7],
    "Xentimét|Centimetres",
    (n) => n * 100,
    "# × 100",
    "Một mét dài 100 cm. Mỗi đoạn trên thước dài một mét.|A metre is 100 cm. Each interval is one metre.",
    (n) => ruler(n),
  ),
  "2/tiet-kiem": lab(
    "Số tuần|Weeks",
    [1, 9, 3, 8],
    "Tiền đã dành (nghìn đồng)|Savings (thousand VND)",
    (n) => n * 5,
    "# × 5",
    "Mỗi tuần để dành 5 nghìn đồng. Khi nào đủ mua cuốn sách 40 nghìn?|Save 5 thousand VND a week. When can you afford a 40 thousand VND book?",
    (_, y) => compare(y, 40),
  ),
  "2/gio-hang": lab(
    "Giá bút (nghìn đồng)|Pen (thousand VND)",
    [2, 15, 4, 12],
    price,
    (n) => 15 + n,
    "15 + #",
    "Mua vở giá 15 nghìn đồng và một chiếc bút. Hãy tính tiền cả giỏ.|A notebook costs 15 thousand VND. Add one pen and find the total.",
    (n, y) => bars([15, n, y], ["A", "B", "A+B"]),
  ),

  "3/doc-100000": lab(
    "Chục nghìn|Ten thousands",
    [1, 9, 2, 6],
    "Số tạo được|Number",
    (n) => n * 10000 + 3045,
    "# × 10000 + 3045",
    "Đọc số từ trái sang phải. Cột trống giữ vị trí hàng trăm.|Read left to right. The empty hundreds column holds a zero.",
    (_, y) => places(y),
  ),
  "3/lam-tron-3": lab(
    number,
    [40, 60, 43, 56],
    "Tròn chục|Nearest ten",
    (n) => Math.round(n / 10) * 10,
    (n, { t, f }) => t("Làm tròn chục ", "Round to tens ") + f(n),
    "Kéo chấm cam qua 45 rồi qua 55. Số tròn chục gần nhất thay đổi khi nào?|Move past 45 and 55. When does the nearest ten change?",
    (n, y) => ruler(n, 40, 60, y),
  ),
  "3/so-la-ma": lab(
    "Số trên đồng hồ|Clock number",
    [1, 12, 4, 8],
    "Số ký tự|Symbols used",
    (n) => roman[n]!.length,
    (n, { t }) => t("Số ký tự trong ", "Symbols in ") + roman[n]!,
    "Ghép I, V và X. So sánh cách viết 4, 6, 9 và 11.|Combine I, V and X. Compare 4, 6, 9 and 11.",
    (n) => (
      <>
        {text(200, 120, roman[n]!, 64)}
        {text(200, 181, n, 26)}
      </>
    ),
  ),
  "3/so-lon-hon": lab(
    number,
    [31, 70, 39, 63],
    "Số lớn hơn|Larger number",
    (n) => Math.max(n, 48),
    "max(#, 48)",
    "Thay đổi số thứ nhất để vượt qua 48.|Change the first number until it passes 48.",
    (n) => compare(n, 48),
  ),
  "3/kien-tra-dang-nhap": lab(
    number,
    [15, 25, 16, 20],
    "Khoảng cách tới 20|Distance to 20",
    (n) => Math.abs(n - 20),
    "|# − 20|",
    "Khi hai cột cao bằng nhau, dấu so sánh là gì?|Which comparison sign do you see when the bars match?",
    (n) => compare(n, 20),
  ),
  "3/nhan-hai-chu": lab(
    "Số hàng|Rows",
    [1, 8, 3, 6],
    "Số ô|Cells",
    (n) => 12 * n,
    "12 × #",
    "Mỗi hàng có 12 chấm. Tách thành 10 chấm và 2 chấm để nhân nhẩm.|Each row has 12 dots. Split 12 into 10 and 2 to multiply mentally.",
    (_, y) => counters(y, 96, 12),
  ),
  "3/phan-nho": lab(
    "Số phần bằng nhau|Equal parts",
    [2, 4, 2, 4],
    "Bánh mỗi phần|Cakes per share",
    (n) => 12 / n,
    "12 ÷ #",
    "Chia đều 12 bánh. Một nửa và một phần tư khác nhau thế nào?|Share 12 cakes equally. Compare one half with one quarter.",
    (n) => strip(1, n),
  ),
  "3/phan-lon": lab(
    "Mẫu số|Denominator",
    [5, 9, 5, 8],
    "Độ dài mỗi phần (cm)|Length per part (cm)",
    (n) => 2520 / n,
    "2520 ÷ #",
    "Chia một dải dài 2520 cm thành các phần bằng nhau. Phần tô màu dài bao nhiêu?|Divide a 2520 cm strip equally. How long is one coloured part?",
    (n) => strip(1, n),
  ),
  "3/don-vi-do": lab(
    "Độ dài (m)|Length (m)",
    [1, 10, 3, 8],
    "Độ dài (mm)|Length (mm)",
    (n) => 1000 * n,
    "# × 1000",
    "Mỗi mét gồm 100 cm, mỗi cm gồm 10 mm.|Each metre is 100 cm and each centimetre is 10 mm.",
    (n) => ruler(n),
  ),
  "3/chu-vi-3": lab(
    "Dài (cm)|Length (cm)",
    [3, 9, 4, 8],
    "Chu vi (cm)|Perimeter (cm)",
    (n) => 2 * (n + 3),
    "2 × (# + 3)",
    "Đi quanh hình chữ nhật rộng 3 cm. Cạnh dài thêm 1 cm thì chu vi tăng bao nhiêu?|Walk around a rectangle 3 cm wide. What happens when the length increases by 1 cm?",
    (n) => rectangle(n * 32, 96),
  ),
  "3/trung-diem": lab(
    "Độ dài AB|Length AB",
    [2, 10, 4, 8, 2],
    "Độ dài AM|Length AM",
    (n) => n / 2,
    "# ÷ 2",
    "M ở chính giữa A và B. Đổi độ dài AB và kiểm tra AM = MB.|M is halfway from A to B. Check that AM = MB as AB changes.",
    (n) => (
      <>
        {ruler(n)}
        {text(35, 87, "A")}
        {text(35 + n * 16.5, 87, "M")}
        {text(35 + n * 33, 50, "B")}
        <Line from={[35 + n * 16.5, 96]} to={[35 + n * 16.5, 114]} color={clay} />
      </>
    ),
  ),
  "3/hinh-tron-3": lab(
    "Bán kính (cm)|Radius (cm)",
    [1, 9, 3, 7],
    "Đường kính (cm)|Diameter (cm)",
    (n) => 2 * n,
    "2 × #",
    "Đặt hai bán kính thẳng hàng qua tâm để tạo đường kính.|Place two radii end to end through the centre.",
    (n) => (
      <>
        {circle(n * 11)}
        <Line from={[180 - n * 11, 124]} to={[180, 124]} />
      </>
    ),
  ),
  "3/bang-so-lieu": lab(
    "Sách lớp A|Books in A",
    [1, 16, 5, 12],
    total,
    (n) => n + 17,
    "# + 7 + 10",
    "Lớp B có 7 sách, lớp C có 10. Ba lớp góp được bao nhiêu?|Class B has 7 books and C has 10. Find the total.",
    (n) => bars([n, 7, 10]),
  ),
  "3/chan-chan": lab(
    "Bi xanh|Green marbles",
    [0, 10, 4, 10],
    "Bi khác màu|Other marbles",
    (n) => 10 - n,
    "10 − #",
    "Túi có 10 viên. Khi nào chắc chắn lấy được bi xanh? Khi nào không thể?|There are ten marbles. When is drawing green certain or impossible?",
    (n) => counters(n),
  ),
  "3/so-kha-nang": lab(
    "Thẻ xanh|Green cards",
    [0, 10, 2, 4],
    "Thẻ trắng|White cards",
    (n) => 10 - n,
    "10 − #",
    "Rút ngẫu nhiên một thẻ. Màu nào dễ gặp hơn khi số thẻ xanh vượt 5?|Pick one card at random. Which colour is more likely above 5 green cards?",
    (n) => counters(n),
  ),
  "3/buoc-dao-ham": lab(
    "x|x",
    [-4, 4, 1, -3],
    "f(−x)|f(−x)",
    (n) => -2 * n + 1,
    "2 × (−1) × # + 1",
    "Với f(x) = 2x + 1, thay x bằng số đối. So sánh hai vị trí cách đều 0.|For f(x) = 2x + 1, replace x by its opposite. Compare points equally far from zero.",
    (n) => ruler(n, -5, 5, -n),
  ),
  "3/trung-vi-phat-so": lab(
    "Khoảng cách tới 5|Distance from 5",
    [0, 5, 1, 3],
    "Phương sai|Variance",
    (n) => n * n,
    "(#² + #²) ÷ 2",
    "Giữ trung bình của hai số bằng 5. Kéo hai số ra xa nhau.|Keep the mean at 5. Move the numbers further apart.",
    (n) => bars([5 - n, 5 + n]),
  ),
  "3/tien-thua": lab(
    "Giá mua (nghìn đồng)|Cost (thousand VND)",
    [5, 50, 20, 35, 5],
    money,
    (n) => 50 - n,
    "50 − #",
    "Trả bằng tờ 50 nghìn đồng. Phần nào được trả lại?|Pay with a 50 thousand VND note. How much change do you get?",
    (n) => strip(n / 5, 10),
  ),
  "3/chia-deu": lab(
    "Số bạn|Children",
    [2, 6, 3, 5],
    "Mỗi bạn (nghìn đồng)|Each pays (thousand VND)",
    (n) => 60 / n,
    "60 ÷ #",
    "Chia đều 60 nghìn đồng tiền vật liệu. Mỗi bạn góp bao nhiêu?|Split a materials bill of 60 thousand VND. How much does each child pay?",
    (n) => strip(1, n),
  ),

  "4/doc-trieu": lab(
    "Số triệu|Millions",
    [1, 9, 2, 7],
    "Số tạo được|Number",
    (n) => n * 1e6 + 205018,
    "# × 1000000 + 205018",
    "Đọc theo từng nhóm ba chữ số từ phải sang trái.|Group the digits in threes from the right.",
    (_, y) => places(y),
  ),
  "4/so-sanh-trieu": lab(
    "Triệu đồng|Million VND",
    [1, 9, 3, 8],
    "Số tiền lớn hơn (triệu)|Larger sum (millions)",
    (n) => Math.max(4, n),
    "max(#, 4)",
    "So sánh hai khoản cùng đơn vị triệu đồng.|Compare two amounts in millions of VND.",
    (n) => compare(n, 4),
  ),
  "4/so-sanh-phan-4": lab(
    "Tử số|Numerator",
    [1, 8, 2, 6],
    "Thương|Quotient",
    (n) => n / 4,
    "(#/8) ÷ (1/2)",
    "Dải trên bằng mấy lần phần tô màu bên dưới?|Compare the shaded parts. How many halves fit into the top one?",
    (n) => (
      <>
        {strip(n, 8, 38)}
        {strip(1, 2, 139)}
      </>
    ),
  ),
  "4/goc-4": lab(
    "Góc (°)|Angle (°)",
    [10, 180, 45, 90, 5],
    "Góc bù (°)|Supplement (°)",
    (n) => 180 - n,
    "180 − #",
    "Khi nào hai góc trên một đường thẳng bằng nhau?|When do the angles on a straight line match?",
    (n) => angle(n),
  ),
  "4/vuong-song": lab(
    "Góc quay (°)|Rotation (°)",
    [0, 90, 30, 90, 5],
    "Góc còn thiếu để vuông (°)|Degrees to a right angle",
    (n) => 90 - n,
    "90 − #",
    "Hai đường song song lúc đầu. Quay đường cam đến khi vuông góc.|Start with parallel lines. Rotate the orange line to make a right angle.",
    (n) => (
      <>
        <Line from={[50, 145]} to={[350, 145]} />
        <g transform={`rotate(${n} 200 100)`}>
          <Line from={[115, 100]} to={[285, 100]} color={clay} />
        </g>
      </>
    ),
  ),
  "4/bieu-do-cot-4": lab(
    "Cây tổ A|Trees in A",
    [4, 18, 8, 14],
    "Chênh lệch với B|Gap from B",
    (n) => Math.abs(n - 12),
    "|# − 12|",
    "Tổ B trồng 12 cây. Đọc chiều cao hai cột để so sánh.|Team B planted 12 trees. Compare the heights of the bars.",
    (n) => bars([n, 12, 7]),
  ),
  "4/chia-quy": lab(
    "Phần dành mua sách|Shares for books",
    [1, 8, 3, 6],
    price,
    (n) => n * 15,
    "120 × #/8",
    "Quỹ 120 nghìn đồng chia thành tám phần bằng nhau. Sách nhận bao nhiêu?|Split 120 thousand VND into eight shares. How much goes to books?",
    (n) => strip(n, 8),
  ),
  "4/doanh-thu-quay": lab(
    "Sách bán được|Books sold",
    [1, 10, 3, 8],
    "Doanh thu (nghìn đồng)|Revenue (thousand VND)",
    (n) => 25 * n,
    "25 × #",
    "Mỗi cuốn bán giá 25 nghìn đồng. Dự đoán doanh thu khi bán gấp đôi.|Each book sells for 25 thousand VND. Predict revenue when sales double.",
    (n) => bars([25 * n, 50 * n], ["n", "2n"]),
  ),

  "5/nhan-thap-phan": lab(
    "Chiều dài (m)|Length (m)",
    [0.5, 5, 2, 3.5, 0.5],
    "Diện tích (m²)|Area (m²)",
    (n) => 1.5 * n,
    "1.5 × #",
    "Mảnh vườn rộng 1,5 m. Kéo dài thêm nửa mét mỗi lần.|The garden is 1.5 m wide. Extend it half a metre at a time.",
    (n) => rectangle(n * 60, 90),
  ),
  "5/lam-tron": lab(
    number,
    [1, 1.2, 1.02, 1.17, 0.01],
    "Đến hàng phần mười|Nearest tenth",
    (n) => Math.round((n + 1e-8) * 10) / 10,
    (n, { t, f }) => t("Làm tròn đến một chữ số thập phân ", "Round to tenths ") + f(n),
    "So sánh kết quả ngay trước và sau mốc 1,05.|Compare values on either side of 1.05.",
    (n, y) => ruler(n, 1, 1.2, y),
  ),
  "5/mot-phan-tram": lab(
    "Tỉ lệ (%)|Percent",
    [0, 100, 20, 75, 5],
    "Số học sinh|Students",
    (n) => (40 * n) / 100,
    "40 × #/100",
    "Trong lớp 40 bạn, có bao nhiêu bạn đi xe đạp theo tỉ lệ này?|How many of the 40 students cycle to school at this percentage?",
    (_, y) => counters(y, 40, 10),
  ),
  "5/doi-phan-tram": lab(
    "Số phần tô|Coloured parts",
    [0, 8, 2, 5],
    "Tỉ lệ (%)|Percent",
    (n) => (100 * n) / 8,
    "#/8 × 100",
    "Mỗi phần tám ứng với bao nhiêu phần trăm?|What percentage is one eighth?",
    (n) => strip(n, 8),
  ),
  "5/tam-giac-thang": lab(
    "Chiều cao (cm)|Height (cm)",
    [1, 5, 2, 4],
    "Diện tích (cm²)|Area (cm²)",
    (n) => 4 * n,
    "8 × # ÷ 2",
    "Giữ đáy tam giác dài 8 cm và thay đổi chiều cao.|Keep the base at 8 cm and vary the height.",
    (n) => triangle(156, 202 - 33.5 * n),
  ),
  "5/hinh-tron-5": lab(
    "Bán kính (cm)|Radius (cm)",
    [1, 10, 3, 6],
    "Diện tích (cm²)|Area (cm²)",
    (n) => Math.PI * n * n,
    "π × #²",
    "Thử gấp đôi bán kính. Diện tích tăng mấy lần?|Double the radius. By what factor does area grow?",
    (n) => circle(n * 10),
  ),
  "5/ti-so-5": lab(
    "Bi xanh|Green marbles",
    [1, 12, 3, 8],
    "Tỉ số A/B|Ratio A/B",
    (n) => n / 4,
    "# ÷ 4",
    "So sánh số bi xanh ở A với 4 viên ở B.|Compare the green marbles in A with the four in B.",
    (n) => bars([n, 4]),
  ),
  "5/ban-do": lab(
    "Trên bản đồ (cm)|Map length (cm)",
    [1, 10, 2, 7],
    "Thực tế (km)|Real distance (km)",
    (n) => n * 2,
    "# × 200000 ÷ 100000",
    "Bản đồ có tỉ lệ 1 : 200 000. Đổi độ dài thật từ cm sang km.|Use a scale of 1 to 200,000. Convert the real length from cm to km.",
    (n) => ruler(n),
  ),
  "5/doi-gio": lab(
    "Giờ|Hours",
    [0.25, 3, 1.25, 2.5, 0.25],
    "Phút|Minutes",
    (n) => 60 * n,
    "60 × #",
    "Mỗi lần kim dài quay một phần tư vòng là bao nhiêu phút?|How many minutes pass in a quarter turn of the long hand?",
    (n) => face(n),
  ),
  "5/khoang-gio": lab(
    "Giờ đến|Arrival hour",
    [8, 12, 9, 11.5, 0.5],
    "Thời gian (phút)|Elapsed minutes",
    (n) => 60 * (n - 7.5),
    "(# − 7.5) × 60",
    "Xe khởi hành lúc 7 giờ 30. Đọc đồng hồ lúc đến.|The bus leaves at 7:30. Read the arrival time.",
    (n) => face(n),
  ),
  "5/quat-5": lab(
    "Tỉ lệ (%)|Percent",
    [0, 100, 25, 75, 5],
    "Góc ở tâm (°)|Central angle (°)",
    (n) => 3.6 * n,
    "360 × #/100",
    "Cả vòng là 360°. Chia vòng theo phần trăm.|A full turn is 360°. Divide the circle by percentage.",
    (n) => pie(n / 100),
  ),
  "5/doc-quat": lab(
    "Góc quạt (°)|Sector angle (°)",
    [0, 360, 90, 216, 18],
    "Số bạn|Students",
    (n) => n / 9,
    "40 × #/360",
    "Quạt cam biểu diễn một nhóm trong 40 bạn. Đếm số bạn từ góc.|The orange sector is part of a class of 40. Use the angle to find the group size.",
    (n) => pie(n / 360),
  ),
  "5/ti-le-chi": lab(
    "Chi (nghìn đồng)|Spent (thousand VND)",
    [0, 200, 50, 120, 10],
    "Tỉ lệ chi (%)|Spent (%)",
    (n) => n / 2,
    "# ÷ 200 × 100",
    "Ngân sách 200 nghìn đồng. Khi nào chi quá nửa?|You have 200 thousand VND. When have you spent more than half?",
    (n) => pie(n / 200),
  ),
};
