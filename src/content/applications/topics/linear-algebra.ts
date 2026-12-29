import type { Applications } from "../types.ts";

const bank: Applications = {
  "Ma trận và phép toán": {
    "Ma trận": [{
      answer: 13,
      vi: ["Ma trận đơn hàng có 4 hàng và 5 cột. Đánh số các ô từ 1 theo từng hàng, từ trái sang phải, từ trên xuống dưới. Ô $a_{33}$ mang số nào?", "Đếm số ô ở các hàng đã đi qua rồi cộng chỉ số cột.", "Hai hàng đầu có $2\\times5=10$ ô. Ô thứ ba của hàng tiếp theo mang số $10+3=13$."],
      en: ["An order matrix has 4 rows and 5 columns. Number its entries from 1, left to right across each row, starting at the top. What number does $a_{33}$ get?", "Count the entries in all preceding rows and add the column index.", "The first two rows contain $2\\times5=10$ entries. The third entry in the next row is number $10+3=13$."],
    }, {
      answer: 7,
      vi: ["Ma trận doanh số có 84 phần tử, mỗi hàng ứng với một trong 12 cửa hàng, mỗi cột là một ngày. Ma trận ghi mấy ngày?", "Số phần tử bằng số hàng nhân số cột.", "Có 84/12 = 7 cột, tức 7 ngày."],
      en: ["A sales matrix has 84 entries, one row per store for 12 stores and one column per day. How many days are recorded?", "Multiply rows by columns to count entries.", "There are 84/12 = 7 columns, hence 7 days."],
    }],
    "Cộng ma trận": [{
      answer: 19,
      vi: ["Hai ca ghi sản lượng theo cùng thứ tự máy và mặt hàng trong $A=\\begin{pmatrix}5&8\\\\12&9\\end{pmatrix}$ và $B=\\begin{pmatrix}4&3\\\\7&6\\end{pmatrix}$. Tìm $(A+B)_{21}$.", "Lấy ô ở hàng 2, cột 1 của mỗi ca.", "Hai ô tương ứng là 12 và 7. Tổng sản lượng tại ô này là $12+7=19$."],
      en: ["Two shifts record output in the same machine and product order using $A=\\begin{pmatrix}5&8\\\\12&9\\end{pmatrix}$ and $B=\\begin{pmatrix}4&3\\\\7&6\\end{pmatrix}$. Find $(A+B)_{21}$.", "Locate row 2, column 1 in each shift's matrix.", "The matching entries are 12 and 7. Their combined output is $12+7=19$."],
    }, {
      answer: 17,
      vi: ["Hai kho cộng ma trận tồn kho theo cùng thứ tự mặt hàng. Biết $(A+B)_{13}=42$ và $A_{13}=25$. Kho B có bao nhiêu sản phẩm ở ô này?", "Xét riêng hàng 1 cột 3.", "Hai phần tử cùng vị trí cộng lại bằng 42 nên $B_{13}=42-25=17$."],
      en: ["Two warehouses add inventory matrices with matching product order. Given $(A+B)_{13}=42$ and $A_{13}=25$, how many items does B have in this cell?", "Focus on row 1, column 3.", "Matching entries sum to 42, so $B_{13}=42-25=17$."],
    }],
    "Nhân ma trận": [{
      answer: 29,
      vi: ["Hai quầy bán hai loại vé. Ma trận số vé theo quầy là $Q=\\begin{pmatrix}3&2\\\\1&4\\end{pmatrix}$, cột giá là $p=(5,7)^T$ nghìn đồng. Quầy đầu thu bao nhiêu nghìn đồng?", "Nhân hàng đầu của $Q$ với cột giá.", "Phần tử đầu của $Qp$ là $3\\cdot5+2\\cdot7=29$ nghìn đồng."],
      en: ["Two booths sell two ticket types. Sales by booth are $Q=\\begin{pmatrix}3&2\\\\1&4\\end{pmatrix}$ and prices are $p=(5,7)^T$ in thousands of dong. How many thousand dong did the first booth collect?", "Multiply the first row of $Q$ by the price column.", "The first entry of $Qp$ is $3\\cdot5+2\\cdot7=29$ thousand dong."],
    }, {
      answer: 24,
      vi: ["Ma trận A cỡ 4 × 3 ghi lượng nguyên liệu, B cỡ 3 × 6 ghi đơn giá. Tích AB có bao nhiêu phần tử?", "Giữ lại hai kích thước ngoài.", "Hai chiều trong cùng bằng 3. Tích có 4 hàng và 6 cột nên có 24 phần tử."],
      en: ["Matrix A of material quantities is 4 × 3 and price matrix B is 3 × 6. How many entries does AB have?", "Keep the outer dimensions.", "The shared dimension is 3. The product has 4 rows and 6 columns, hence 24 entries."],
    }],
    "Không giao hoán": [{
      answer: 6,
      vi: ["Với $A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}$ và $B=\\begin{pmatrix}1&0\\\\3&1\\end{pmatrix}$, tính $(AB-BA)_{11}$ để kiểm tra ảnh hưởng của thứ tự nhân.", "Ghép hàng đầu của thừa số bên trái với cột đầu của thừa số bên phải ở mỗi tích.", "Ta có $(AB)_{11}=1+2\\cdot3=7$ và $(BA)_{11}=1+0=1$. Hiệu là $7-1=6$."],
      en: ["For $A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}$ and $B=\\begin{pmatrix}1&0\\\\3&1\\end{pmatrix}$, compute $(AB-BA)_{11}$ to test the effect of reversing the order.", "In each product, pair the first row of the left factor with the first column of the right factor.", "We get $(AB)_{11}=1+2\\cdot3=7$ and $(BA)_{11}=1+0=1$. The difference is $7-1=6$."],
    }, {
      answer: 4,
      vi: ["Phép S nhân hoành độ với 3, giữ nguyên tung độ. Phép T đổi chỗ hai tọa độ. Với (2, 1), tung độ khi làm S rồi T lớn hơn khi làm T rồi S bao nhiêu?", "Viết điểm sau mỗi bước theo cả hai thứ tự.", "S rồi T cho (6, 1) rồi (1, 6). T rồi S cho (1, 2) rồi (3, 2). Hiệu là 6 − 2 = 4."],
      en: ["S triples x and keeps y. T swaps the coordinates. For (2, 1), how much greater is y after S then T than after T then S?", "Track the point in both orders.", "S then T gives (6, 1) then (1, 6). T then S gives (1, 2) then (3, 2). The difference is 6 − 2 = 4."],
    }],
    "Thứ tự nhân": [{
      answer: -5,
      vi: ["Trong phương trình $AX=B$, biết $A^{-1}=\\begin{pmatrix}1&-2\\\\0&1\\end{pmatrix}$ và $B=\\begin{pmatrix}3&1\\\\4&2\\end{pmatrix}$. Tính $x_{11}$.", "Đặt nghịch đảo sát bên trái $A$ ở vế trái và nhân cùng phía ở vế phải.", "Nhân bên trái cho $X=A^{-1}B$. Ô đầu là $1\\cdot3-2\\cdot4=-5$."],
      en: ["In $AX=B$, suppose $A^{-1}=\\begin{pmatrix}1&-2\\\\0&1\\end{pmatrix}$ and $B=\\begin{pmatrix}3&1\\\\4&2\\end{pmatrix}$. Find $x_{11}$.", "Multiply both sides on the left so that the inverse sits next to $A$.", "Left multiplication gives $X=A^{-1}B$. The first entry is $1\\cdot3-2\\cdot4=-5$."],
    }, {
      answer: 11,
      vi: ["Cho $XA=B$, hàng thứ hai của B là (3, 4) và cột đầu của $A^{-1}$ là $(1,2)^T$. Tìm $x_{21}$.", "Nhân hai vế với nghịch đảo từ bên phải.", "Từ $X=BA^{-1}$ suy ra $x_{21}=3\\cdot1+4\\cdot2=11$."],
      en: ["Given $XA=B$, row two of B is (3, 4) and column one of $A^{-1}$ is $(1,2)^T$. Find $x_{21}$.", "Multiply on the right by the inverse.", "From $X=BA^{-1}$ we get $x_{21}=3\\cdot1+4\\cdot2=11$."],
    }],
  },
  "Định thức và ma trận nghịch đảo": {
    "Định thức": [{
      answer: -14,
      vi: ["Một phép biến đổi phẳng có ma trận $\\begin{pmatrix}2&5\\\\4&3\\end{pmatrix}$. Tính định thức, giữ nguyên dấu để biết phép biến đổi có đảo hướng hay không.", "Lấy tích đường chéo chính trừ tích đường chéo phụ.", "Định thức bằng $2\\cdot3-5\\cdot4=-14$. Dấu âm cho biết hướng bị đảo."],
      en: ["A plane transformation has matrix $\\begin{pmatrix}2&5\\\\4&3\\end{pmatrix}$. Compute its signed determinant to check whether it reverses orientation.", "Subtract the product on the other diagonal from the main diagonal product.", "The determinant is $2\\cdot3-5\\cdot4=-14$. The negative sign indicates a reversal of orientation."],
    }, {
      answer: 36,
      vi: ["Một hình có diện tích 6 cm² được biến đổi theo ma trận $\\begin{pmatrix}1&4\\\\2&2\\end{pmatrix}$. Tính diện tích mới theo cm².", "Hệ số thay đổi diện tích là trị tuyệt đối của định thức.", "Định thức là 1 × 2 − 4 × 2 = −6. Diện tích mới là 6 × 6 = 36 cm²."],
      en: ["A shape of area 6 cm² is transformed by $\\begin{pmatrix}1&4\\\\2&2\\end{pmatrix}$. Find its new area in cm².", "Use the absolute determinant as area scale.", "The determinant is 1 × 2 − 4 × 2 = −6. The new area is 6 × 6 = 36 cm²."],
    }],
    "Điều kiện khả nghịch": [{
      answer: 6,
      vi: ["Với giá trị nào của $t$ thì ma trận hiệu chỉnh $\\begin{pmatrix}2&3\\\\4&t\\end{pmatrix}$ mất khả năng đảo ngược?", "Đặt định thức bằng 0 rồi giải theo $t$.", "Ma trận không khả nghịch khi $2t-3\\cdot4=0$, tức $t=6$."],
      en: ["For which value of $t$ does the calibration matrix $\\begin{pmatrix}2&3\\\\4&t\\end{pmatrix}$ become singular?", "Set its determinant equal to zero and solve for $t$.", "The matrix is singular when $2t-3\\cdot4=0$, so $t=6$."],
    }, {
      answer: 2,
      vi: ["Ba ma trận đường chéo có các cặp phần tử trên đường chéo là (2, 1), (0, 3), (4, −1). Có bao nhiêu ma trận khả nghịch?", "Kiểm tra tích hai phần tử đường chéo.", "Các định thức là 2, 0, −4. Có 2 định thức khác 0 nên có 2 ma trận khả nghịch."],
      en: ["Three diagonal matrices have diagonal pairs (2, 1), (0, 3), (4, −1). How many are invertible?", "Check each diagonal product.", "The determinants are 2, 0, −4. Two are nonzero, so 2 matrices are invertible."],
    }],
    "Nghịch đảo 2x2": [{
      answer: -1 / 3,
      vi: ["Để hoàn tác phép biến đổi $A=\\begin{pmatrix}4&2\\\\1&2\\end{pmatrix}$, cần phần tử ở hàng 1, cột 2 của $A^{-1}$. Giá trị đó bằng bao nhiêu?", "Đổi dấu phần tử ở hàng 1, cột 2 rồi chia cho định thức.", "Định thức là $4\\cdot2-2\\cdot1=6$. Phần tử cần tìm bằng $-2/6=-1/3$."],
      en: ["To undo $A=\\begin{pmatrix}4&2\\\\1&2\\end{pmatrix}$, you need the entry in row 1, column 2 of $A^{-1}$. What is its value?", "Negate the entry in row 1, column 2 and divide by the determinant.", "The determinant is $4\\cdot2-2\\cdot1=6$. The required entry is $-2/6=-1/3$."],
    }, {
      answer: 1,
      vi: ["Với $A=\\begin{pmatrix}3&1\\\\3&3\\end{pmatrix}$, tổng hai phần tử trên đường chéo chính của $A^{-1}$ là bao nhiêu?", "Đổi chỗ hai phần tử đường chéo và chia cho định thức.", "Định thức là 9 − 3 = 6. Tổng cần tìm là (3 + 3)/6 = 1."],
      en: ["For $A=\\begin{pmatrix}3&1\\\\3&3\\end{pmatrix}$, what is the sum of the diagonal entries of $A^{-1}$?", "Swap the diagonal entries and divide by the determinant.", "The determinant is 9 − 3 = 6. The sum is (3 + 3)/6 = 1."],
    }],
    "Định thức bằng 0": [{
      answer: 21,
      vi: ["Hệ $2x+y=7$, $6x+3y=b$ có định thức bằng 0. Tìm $b$ để hệ có vô số nghiệm.", "So sánh tỉ lệ hai vế trái rồi áp dụng cho vế phải.", "Vế trái thứ hai gấp 3 lần vế trái thứ nhất. Hai phương trình biểu diễn cùng đường thẳng khi $b=3\\cdot7=21$."],
      en: ["The system $2x+y=7$, $6x+3y=b$ has zero determinant. Find $b$ so the system has infinitely many solutions.", "Compare the two left sides and apply the same scale factor to the right sides.", "The second left side is three times the first. The equations describe the same line when $b=3\\cdot7=21$."],
    }, {
      answer: 2,
      choices: { vi: ["Vì mọi phần tử đều dương", "Vì ma trận có hai hàng", "Vì hai hàng tỉ lệ"], en: ["All entries are positive", "The matrix has two rows", "The rows are proportional"] },
      vi: ["Bản vẽ được biến đổi theo ma trận có hai hàng (1, 2) và (3, 6). Vì sao không thể khôi phục duy nhất bản vẽ bằng ma trận nghịch đảo?", "So sánh hai hàng.", "Hàng sau gấp ba hàng đầu nên định thức bằng 0. Ma trận không có nghịch đảo."],
      en: ["A drawing is transformed by a matrix with rows (1, 2) and (3, 6). Why can no matrix inverse uniquely restore the drawing?", "Compare the rows.", "The second row is triple the first. The determinant is zero, so no inverse exists."],
    }],
    "Kiểm tra nhanh 2x2": [{
      answer: 3,
      vi: ["Thử từng giá trị $k$ trong $\\{0,1,2,3\\}$ cho hệ $kx+2y=4$, $3x+3y=9$. Có bao nhiêu giá trị cho nghiệm duy nhất?", "Loại các giá trị làm định thức hệ số bằng 0.", "Định thức $3k-6$ chỉ bằng 0 khi $k=2$. Còn lại 3 giá trị cho nghiệm duy nhất."],
      en: ["Test each value of $k$ in $\\{0,1,2,3\\}$ in $kx+2y=4$, $3x+3y=9$. How many values give a unique solution?", "Exclude values that make the coefficient determinant zero.", "The determinant $3k-6$ vanishes only at $k=2$. The remaining 3 values each give a unique solution."],
    }, {
      answer: 5,
      vi: ["Kiểm tra nhanh hệ $2x+3y=11$, $3x+7y=24$ bằng cách tính định thức hệ số theo thứ tự đã viết. Định thức bằng bao nhiêu?", "Lấy tích đường chéo chính trừ tích đường chéo phụ.", "Định thức bằng 2 × 7 − 3 × 3 = 5, khác 0 nên hệ có nghiệm duy nhất."],
      en: ["Check $2x+3y=11$, $3x+7y=24$ by finding the coefficient determinant in the order shown. What is its value?", "Subtract the off-diagonal product from the main diagonal product.", "The determinant is 2 × 7 − 3 × 3 = 5, nonzero, so the solution is unique."],
    }],
  },
  "Hệ phương trình tuyến tính": {
    "Hệ tuyến tính": [{
      answer: 4,
      vi: ["Mỗi hộp nhỏ có $x$ viên bi, mỗi hộp lớn có $y$ viên. Hai hộp nhỏ và ba hộp lớn có 18 viên, một hộp nhỏ và một hộp lớn có 7 viên. Tìm $y$.", "Viết hai phương trình rồi khử số bi trong hộp nhỏ.", "Hệ là $2x+3y=18$ và $x+y=7$. Lấy phương trình đầu trừ hai lần phương trình sau được $y=18-14=4$."],
      en: ["A small box holds $x$ marbles and a large one holds $y$. Two small and three large boxes hold 18 marbles. One of each holds 7. Find $y$.", "Write two equations and eliminate $x$.", "The equations are $2x+3y=18$ and $x+y=7$. Subtract twice the second equation from the first to obtain $y=18-14=4$."],
    }, {
      answer: 12,
      vi: ["Rạp bán 20 vé giá 9 hoặc 19 nghìn đồng, thu 300 nghìn đồng. Có bao nhiêu vé giá 19 nghìn đồng?", "Viết phương trình cho số vé và tổng tiền.", "Nếu mọi vé đều giá 9 nghìn thì thu 180 nghìn. Mỗi vé đắt thêm 10 nghìn nên có (300 − 180)/10 = 12 vé đắt."],
      en: ["A cinema sells 20 tickets at 9 or 19 thousand dong for 300 thousand dong total. How many cost 19 thousand?", "Use both ticket count and revenue.", "At the lower price total revenue would be 180 thousand. Each upgrade adds 10 thousand, giving (300 − 180)/10 = 12 upgrades."],
    }],
    "Nghiệm duy nhất": [{
      answer: 5,
      vi: ["Hệ $3x+y=14$, $x-y=6$ có nghiệm duy nhất. Tìm $x$ bằng ma trận nghịch đảo.", "Tính định thức, rồi nhân hàng đầu của nghịch đảo với cột vế phải.", "Định thức là $-4$, nên hàng đầu của nghịch đảo là $(-1,-1)/(-4)$. Suy ra $x=(14+6)/4=5$."],
      en: ["Use the inverse matrix to find $x$ in the unique solution of $3x+y=14$, $x-y=6$.", "Compute the determinant, then multiply the first row of the inverse by the right side column.", "The determinant is $-4$, so the first row of the inverse is $(-1,-1)/(-4)$. Thus $x=(14+6)/4=5$."],
    }, {
      answer: 37 / 6,
      vi: ["Hệ $4x+2y=19$, $x+2y=14$ có nghiệm duy nhất. Dùng quy tắc Cramer tìm y.", "Thay cột hệ số của y bằng cột vế phải.", "Định thức hệ là 8 − 2 = 6, định thức thay cột là 56 − 19 = 37 nên $y=37/6$."],
      en: ["The system $4x+2y=19$, $x+2y=14$ has a unique solution. Use Cramer’s rule to find y.", "Replace the y column by the right-hand side.", "The determinant is 8 − 2 = 6. The replacement determinant is 56 − 19 = 37, so $y=37/6$."],
    }],
    "Khử Gauss": [{
      answer: 3,
      vi: ["Dùng khử Gauss tìm $z$ trong hệ $x+y+z=5$, $2x+3y+2z=11$, $3x+4y+4z=19$.", "Khử $x$ ở hai hàng cuối, sau đó khử $y$ ở hàng cuối.", "Trừ 2 và 3 lần hàng đầu khỏi hai hàng tương ứng ta được $y=1$ và $y+z=4$. Trừ hai hàng mới cho $z=4-1=3$."],
      en: ["Use Gaussian elimination to find $z$ in $x+y+z=5$, $2x+3y+2z=11$, $3x+4y+4z=19$.", "Eliminate $x$ from the last two rows, then eliminate $y$ from the last row.", "Subtract 2 and 3 times the first row from the respective rows to get $y=1$ and $y+z=4$. Subtracting gives $z=4-1=3$."],
    }, {
      answer: 3,
      vi: ["Khử x trong hệ $x+y+z=5$, $2x+3y+2z=13$. Dù còn tham số tự do, y bằng bao nhiêu?", "Lấy hàng hai trừ hai lần hàng một.", "Cả x lẫn z đều bị khử, còn y = 13 − 2 × 5 = 3."],
      en: ["Eliminate x from $x+y+z=5$, $2x+3y+2z=13$. Despite a free parameter, what is y?", "Subtract twice row one from row two.", "Both x and z cancel, leaving y = 13 − 2 × 5 = 3."],
    }],
    "Hàng mâu thuẫn": [{
      answer: -3,
      vi: ["Với $x-2y=5$, $4x-8y=17$, thay hàng 2 bằng hàng 2 trừ 4 lần hàng 1. Vế phải của hàng mâu thuẫn bằng bao nhiêu?", "Áp dụng phép trừ cho cả cột cuối của ma trận bổ sung.", "Vế trái triệt tiêu, còn vế phải là $17-4\\cdot5=-3$. Đẳng thức $0=-3$ cho thấy hệ vô nghiệm."],
      en: ["For $x-2y=5$, $4x-8y=17$, replace row 2 by row 2 minus 4 times row 1. What is the right side of the contradictory row?", "Apply the subtraction to the last column of the augmented matrix as well.", "The left side cancels and the right side is $17-4\\cdot5=-3$. The equation $0=-3$ shows that there is no solution."],
    }, {
      answer: 0,
      choices: { vi: ["Không có nghiệm", "Một nghiệm", "Vô số nghiệm"], en: ["No solution", "One solution", "Infinitely many solutions"] },
      vi: ["Khử Gauss cho hàng cuối $[0\\quad 0\\quad 0\\mid 4]$. Hệ ba ẩn có bao nhiêu nghiệm?", "Đọc hàng cuối thành phương trình.", "Hàng cuối đòi hỏi 0 = 4, điều không thể xảy ra. Hệ vô nghiệm."],
      en: ["Gaussian elimination gives final row $[0\\quad 0\\quad 0\\mid 4]$. How many solutions does the three-variable system have?", "Read the row as an equation.", "The final row requires 0 = 4, an impossibility. There is no solution."],
    }],
  },
  "Không gian vectơ và độc lập tuyến tính": {
    "Tổ hợp tuyến tính": [{
      answer: 11,
      vi: ["Một rô-bốt đi theo độ dời $3u-2v$ với $u=(2,1)$ và $v=(1,-4)$. Tọa độ thứ hai của độ dời bằng bao nhiêu?", "Kết hợp các tọa độ thứ hai theo đúng hệ số, chú ý hai dấu âm.", "Tọa độ cần tìm là $3\\cdot1-2\\cdot(-4)=3+8=11$."],
      en: ["A robot moves by $3u-2v$ with $u=(2,1)$ and $v=(1,-4)$. What is the second coordinate of its displacement?", "Combine the second coordinates with their coefficients, keeping track of both minus signs.", "The required coordinate is $3\\cdot1-2\\cdot(-4)=3+8=11$."],
    }, {
      answer: 4,
      vi: ["Một rô-bốt dùng hai bước u = (2, 1), v = (3, 2). Nếu au + 2v = (14, 8) thì a bằng bao nhiêu?", "So sánh hoành độ.", "Ta có 2a + 6 = 14 nên a = 4. Tung độ cũng bằng 4 + 4 = 8."],
      en: ["A robot uses steps u = (2, 1), v = (3, 2). If au + 2v = (14, 8), what is a?", "Compare x coordinates.", "We have 2a + 6 = 14, so a = 4. The y coordinate checks as 4 + 4 = 8."],
    }],
    "Độc lập tuyến tính": [{
      answer: -6,
      vi: ["Với giá trị nào của $a$ thì $u=(1,3)$ và $v=(-2,a)$ không độc lập tuyến tính?", "Tìm hệ số nhân $u$ từ tọa độ đầu của $v$.", "Hai vectơ khác 0 phụ thuộc khi $v$ là bội của $u$. Tọa độ đầu buộc $v=-2u$, nên $a=-2\\cdot3=-6$."],
      en: ["For which value of $a$ are $u=(1,3)$ and $v=(-2,a)$ linearly dependent?", "Use the first coordinate of $v$ to find the required multiple of $u$.", "Two nonzero vectors are dependent when one is a multiple of the other. The first coordinate forces $v=-2u$, so $a=-2\\cdot3=-6$."],
    }, {
      answer: 1,
      choices: { vi: ["(1, 2) và (2, 4)", "(1, 2) và (2, 1)", "(0, 0) và (1, 1)"], en: ["(1, 2) and (2, 4)", "(1, 2) and (2, 1)", "(0, 0) and (1, 1)"] },
      vi: ["Cặp vectơ nào cho hai hướng chuyển động độc lập trong mặt phẳng?", "Tìm cặp có định thức khác 0.", "Cặp (1, 2), (2, 1) có định thức 1 − 4 = −3. Hai cặp kia đều có định thức 0."],
      en: ["Which pair gives independent directions of motion in the plane?", "Look for a nonzero determinant.", "The pair (1, 2), (2, 1) has determinant 1 − 4 = −3. The other pairs have zero determinant."],
    }],
    "Cơ sở và chiều": [{
      answer: 2,
      vi: ["Các tín hiệu dạng $(s,t,s+t)$ với $s,t$ thực tạo thành một không gian con. Một cơ sở của không gian này có bao nhiêu vectơ?", "Tách tín hiệu thành phần nhân với $s$ và phần nhân với $t$.", "Ta có $(s,t,s+t)=s(1,0,1)+t(0,1,1)$. Hai vectơ này độc lập và sinh toàn bộ không gian nên cơ sở có 2 vectơ."],
      en: ["Signals of the form $(s,t,s+t)$ for real $s,t$ form a subspace. How many vectors are in a basis for it?", "Split the signal into a term in $s$ and a term in $t$.", "Write $(s,t,s+t)=s(1,0,1)+t(0,1,1)$. These two vectors are independent and span the subspace, so a basis has 2 vectors."],
    }, {
      answer: 3,
      vi: ["Bốn kênh tín hiệu thực thỏa ràng buộc duy nhất $x_1+x_2+x_3+x_4=0$. Không gian tín hiệu có số chiều bằng bao nhiêu?", "Chọn các tọa độ tự do.", "Ba kênh đầu tùy ý, kênh cuối bằng đối của tổng ba kênh đầu. Số chiều là 4 − 1 = 3."],
      en: ["Four real signal channels satisfy only $x_1+x_2+x_3+x_4=0$. What is the dimension of the signal space?", "Count free coordinates.", "The first three are arbitrary. The last is the negative of their sum. The dimension is 4 − 1 = 3."],
    }],
    "Đếm vectơ chưa đủ": [{
      answer: 1,
      choices: { vi: ["Có, vì có đúng 3 vectơ", "Không, vì vectơ cuối là tổng hai vectơ đầu", "Không, vì hai vectơ đầu cùng phương"], en: ["Yes, because there are exactly 3 vectors", "No, because the last is the sum of the first two", "No, because the first two are parallel"] },
      vi: ["Ba vectơ $(1,0,1)$, $(0,1,1)$, $(1,1,2)$ có tạo thành cơ sở của $\\mathbb R^3$ không? Chọn nhận xét đúng.", "Thử cộng hai vectơ đầu rồi so sánh với vectơ cuối.", "Vectơ thứ ba là tổng hai vectơ đầu, nên cả ba phụ thuộc tuyến tính và không tạo thành cơ sở."],
      en: ["Do $(1,0,1)$, $(0,1,1)$ and $(1,1,2)$ form a basis of $\\mathbb R^3$? Choose the correct assessment.", "Add the first two vectors and compare the result with the last vector.", "The third vector is the sum of the first two, so the three are linearly dependent and cannot form a basis."],
    }, {
      answer: 1,
      vi: ["Hai vectơ (2, 4) và (−1, −2) trong mặt phẳng sinh ra không gian có số chiều bằng bao nhiêu?", "Kiểm tra xem một vectơ có phải là bội của vectơ kia.", "Vectơ đầu bằng −2 lần vectơ sau. Chỉ có một hướng độc lập nên số chiều là 1."],
      en: ["What dimension is spanned by (2, 4) and (−1, −2) in the plane?", "Check whether one is a multiple of the other.", "The first is −2 times the second. Only one independent direction remains, so the dimension is 1."],
    }],
    "Kiểm tra phụ thuộc": [{
      answer: -3,
      vi: ["Kiểm tra phụ thuộc bằng cách giải $a(1,0)+b(1,2)+c(4,6)=(0,0)$. Khi chọn $c=1$, hệ số $b$ bằng bao nhiêu?", "Đọc hàng thứ hai của hệ thuần nhất trước.", "Hàng thứ hai cho $2b+6=0$, nên $b=-3$. Hàng đầu cho $a=-1$, xác nhận một quan hệ phụ thuộc khác tầm thường."],
      en: ["Test dependence by solving $a(1,0)+b(1,2)+c(4,6)=(0,0)$. If $c=1$, what is $b$?", "Start with the second row of the homogeneous system.", "The second row gives $2b+6=0$, so $b=-3$. The first gives $a=-1$, confirming a nontrivial dependence relation."],
    }, {
      answer: 11,
      vi: ["Cho u = (1, 0, 4), v = (0, 1, 1), w = (2, 3, t). Tìm t để ba vectơ phụ thuộc tuyến tính.", "Dùng hai tọa độ đầu để biểu diễn w theo u và v.", "Hai tọa độ đầu buộc w = 2u + 3v. Do đó t = 2 × 4 + 3 × 1 = 11."],
      en: ["Let u = (1, 0, 4), v = (0, 1, 1), w = (2, 3, t). Find t making them linearly dependent.", "Express w using u and v via the first two coordinates.", "These coordinates force w = 2u + 3v. Thus t = 2 × 4 + 3 × 1 = 11."],
    }],
  },
  "Giá trị riêng và vectơ riêng": {
    "Giá trị riêng": [{
      answer: -4,
      vi: ["Một biến đổi tuyến tính đưa $v=(2,-3)$ thành $Av=(-8,12)$. Tìm giá trị riêng ứng với $v$.", "Tìm cùng một hệ số nhân cho cả hai tọa độ.", "Hai tỉ số $-8/2$ và $12/(-3)$ đều bằng $-4$. Vậy $Av=-4v$ và giá trị riêng là $-4$."],
      en: ["A linear transformation sends $v=(2,-3)$ to $Av=(-8,12)$. Find the eigenvalue associated with $v$.", "Look for a common scale factor for both coordinates.", "Both $-8/2$ and $12/(-3)$ equal $-4$. Thus $Av=-4v$ and the eigenvalue is $-4$."],
    }, {
      answer: 4,
      vi: ["Ma trận A có hai hàng (2, 2) và (1, 3). Tìm giá trị riêng ứng với $v=(1,1)^T$.", "Nhân A với v rồi so với v.", "Hai tổng hàng đều bằng 4 nên $Av=(4,4)^T=4v$. Giá trị riêng là 4."],
      en: ["Matrix A has rows (2, 2) and (1, 3). Find the eigenvalue for $v=(1,1)^T$.", "Multiply A by v and compare with v.", "Both row sums are 4, so $Av=(4,4)^T=4v$. The eigenvalue is 4."],
    }],
    "Đa thức đặc trưng": [{
      answer: 5,
      vi: ["Dùng đa thức đặc trưng tìm giá trị riêng lớn hơn của $A=\\begin{pmatrix}3&2\\\\2&3\\end{pmatrix}$.", "Trừ $\\lambda$ khỏi hai phần tử trên đường chéo rồi tính định thức.", "Ta có $\\det(A-\\lambda I)=(3-\\lambda)^2-4=(\\lambda-1)(\\lambda-5)$. Nghiệm lớn hơn là 5."],
      en: ["Use the characteristic polynomial to find the larger eigenvalue of $A=\\begin{pmatrix}3&2\\\\2&3\\end{pmatrix}$.", "Subtract $\\lambda$ from each diagonal entry and compute the determinant.", "We get $\\det(A-\\lambda I)=(3-\\lambda)^2-4=(\\lambda-1)(\\lambda-5)$. The larger root is 5."],
    }, {
      answer: 6,
      vi: ["Đa thức đặc trưng $\\det(\\lambda I-A)$ của ma trận có hai hàng (2, 1) và (4, 5) có hệ số tự do bằng bao nhiêu?", "Đặt $\\lambda=0$.", "Khi đó định thức là (−2)(−5) − (−1)(−4) = 6."],
      en: ["What is the constant term of $\\det(\\lambda I-A)$ for a matrix with rows (2, 1) and (4, 5)?", "Set $\\lambda=0$.", "The determinant then equals (−2)(−5) − (−1)(−4) = 6."],
    }],
    "Ma trận đường chéo": [{
      answer: -8,
      vi: ["Áp dụng ma trận đường chéo $D=\\operatorname{diag}(4,-2,3)$ ba lần cho $e_2=(0,1,0)^T$. Hệ số của $e_2$ trong kết quả là bao nhiêu?", "Mỗi lần nhân, $e_2$ được nhân với phần tử đường chéo thứ hai.", "Vì $De_2=-2e_2$, ta có $D^3e_2=(-2)^3e_2=-8e_2$. Hệ số là $-8$."],
      en: ["Apply the diagonal matrix $D=\\operatorname{diag}(4,-2,3)$ three times to $e_2=(0,1,0)^T$. What is the coefficient of $e_2$ in the result?", "Each application scales $e_2$ by the second diagonal entry.", "Since $De_2=-2e_2$, we have $D^3e_2=(-2)^3e_2=-8e_2$. The coefficient is $-8$."],
    }, {
      answer: 7,
      vi: ["Một ma trận đường chéo biến $(2,x,3)^T$ thành $(8,35,6)^T$. Phần tử thứ hai trên đường chéo là 5. Tìm x.", "Mỗi tọa độ được nhân riêng.", "Tọa độ thứ hai cho 5x = 35 nên x = 7."],
      en: ["A diagonal matrix sends $(2,x,3)^T$ to $(8,35,6)^T$. Its second diagonal entry is 5. Find x.", "Each coordinate scales separately.", "The second coordinate gives 5x = 35, hence x = 7."],
    }],
    "Vectơ riêng khác 0": [{
      answer: 1,
      vi: ["Với $A=\\operatorname{diag}(2,5)$, trong ba vectơ $(0,0)^T$, $(0,4)^T$, $(1,1)^T$ có bao nhiêu vectơ riêng ứng với $\\lambda=5$?", "Loại vectơ không rồi kiểm tra $Av=5v$ cho các vectơ còn lại.", "Vectơ không bị loại. Ta có $A(0,4)^T=(0,20)^T$ nhưng $A(1,1)^T=(2,5)^T$. Chỉ 1 vectơ thỏa mãn."],
      en: ["For $A=\\operatorname{diag}(2,5)$, how many of $(0,0)^T$, $(0,4)^T$ and $(1,1)^T$ are eigenvectors for $\\lambda=5$?", "Exclude the zero vector and test $Av=5v$ on the rest.", "Exclude the zero vector. We have $A(0,4)^T=(0,20)^T$ and $A(1,1)^T=(2,5)^T$. Only 1 vector qualifies."],
    }, {
      answer: 2,
      choices: { vi: ["Chỉ (0, 0)", "Không có vectơ nào", "(1, −1)"], en: ["Only (0, 0)", "No vector", "(1, −1)"] },
      vi: ["A là ma trận không cỡ 2 × 2. Vectơ nào là vectơ riêng của A ứng với giá trị riêng 0?", "Kiểm tra cả phương trình lẫn điều kiện khác 0.", "A đưa mọi vectơ về 0. Vectơ (1, −1) khác 0 nên là vectơ riêng."],
      en: ["A is the 2 × 2 zero matrix. Which vector is an eigenvector of A for eigenvalue 0?", "Check both the equation and the nonzero requirement.", "A sends every vector to zero. The vector (1, −1) is nonzero, so it qualifies."],
    }],
    "Quy trình tìm giá trị riêng": [{
      answer: 2,
      vi: ["Với $A=\\begin{pmatrix}1&2\\\\0&5\\end{pmatrix}$, vectơ riêng ứng với giá trị riêng lớn hơn có dạng $(1,t)^T$. Tìm $t$.", "Tìm hai nghiệm của phương trình đặc trưng, rồi dùng hàng đầu của $(A-\\lambda I)v=0$.", "Từ $(1-\\lambda)(5-\\lambda)=0$ chọn $\\lambda=5$. Hàng đầu cho $-4+2t=0$, nên $t=2$."],
      en: ["For $A=\\begin{pmatrix}1&2\\\\0&5\\end{pmatrix}$, an eigenvector for the larger eigenvalue has the form $(1,t)^T$. Find $t$.", "Find the two characteristic roots, then use the first row of $(A-\\lambda I)v=0$.", "From $(1-\\lambda)(5-\\lambda)=0$ choose $\\lambda=5$. The first row gives $-4+2t=0$, so $t=2$."],
    }, {
      answer: 2,
      vi: ["Đa thức đặc trưng của một phép biến đổi là $\\lambda^2-7\\lambda+10$. Để tìm hướng riêng có hệ số co giãn nhỏ hơn, cần dùng giá trị riêng nào?", "Cho đa thức đặc trưng bằng 0 rồi phân tích nhân tử.", "Từ $(\\lambda-2)(\\lambda-5)=0$ có hai nghiệm 2 và 5. Chọn 2."],
      en: ["A transformation has characteristic polynomial $\\lambda^2-7\\lambda+10$. Which eigenvalue gives the smaller scaling factor?", "Set the polynomial to zero and factor.", "From $(\\lambda-2)(\\lambda-5)=0$ the roots are 2 and 5. Choose 2."],
    }],
  },
  "Toán của học máy": {
    "Dữ liệu là ma trận": [{
      answer: 40,
      vi: ["Ma trận dữ liệu $X$ chứa 240 số, mỗi mẫu có 6 đặc trưng và chiếm một hàng. Với $w$ là cột 6 trọng số, $Xw$ cho bao nhiêu dự đoán?", "Từ tổng số ô và số cột, tìm số hàng của $X$.", "Có $240/6=40$ hàng. Tích $(40\\times6)(6\\times1)$ cho một cột gồm 40 dự đoán."],
      en: ["A data matrix $X$ contains 240 numbers. Each sample occupies one row with 6 features. If $w$ is a column of 6 weights, how many predictions does $Xw$ produce?", "Use the total number of entries and the number of columns to find the row count.", "There are $240/6=40$ rows. The product $(40\\times6)(6\\times1)$ yields a column of 40 predictions."],
    }, {
      answer: 360,
      vi: ["Ma trận dữ liệu có 120 hàng mẫu và 8 cột đặc trưng. Thêm 3 đặc trưng cho mọi mẫu cần thêm bao nhiêu ô?", "Mỗi đặc trưng mới là một cột đầy đủ.", "Ba cột mới cần 3 × 120 = 360 ô."],
      en: ["A data matrix has 120 sample rows and 8 feature columns. How many additional cells are needed to add 3 features to every sample?", "Each new feature is a full column.", "Three extra columns require 3 × 120 = 360 cells."],
    }],
    "Lớp tuyến tính": [{
      answer: 9,
      vi: ["Một lớp tuyến tính nhận $x=(4,2)$, trọng số $w=(3,-5)^T$ và độ lệch $b=7$. Tính đầu ra trước khi áp dụng hàm kích hoạt.", "Nhân từng đặc trưng với trọng số tương ứng, cộng lại rồi cộng độ lệch.", "Đầu ra là $xw+b=4\\cdot3+2\\cdot(-5)+7=9$."],
      en: ["A linear layer takes $x=(4,2)$, weights $w=(3,-5)^T$ and bias $b=7$. Compute the output before activation.", "Multiply each feature by its weight, sum the products and add the bias.", "The output is $xw+b=4\\cdot3+2\\cdot(-5)+7=9$."],
    }, {
      answer: 5,
      vi: ["Một lớp tính $y=3x_1+4x_2+b$. Khi đầu vào là (2, 2), đầu ra bằng 19. Độ lệch b bằng bao nhiêu?", "Trừ đóng góp của các đặc trưng khỏi đầu ra.", "Hai đặc trưng đóng góp 3 × 2 + 4 × 2 = 14 nên b = 19 − 14 = 5."],
      en: ["A layer computes $y=3x_1+4x_2+b$. Input (2, 2) gives output 19. Find the bias b.", "Subtract the feature contributions from the output.", "The features contribute 3 × 2 + 4 × 2 = 14, so b = 19 − 14 = 5."],
    }],
    "Tích vô hướng và độ tương đồng": [{
      answer: 3 / 5,
      vi: ["Hai văn bản có vectơ đặc trưng $u=(3,4)$ và $v=(2,0)$. Tính độ tương đồng cosin.", "Chia tích vô hướng cho tích hai độ dài.", "Tích vô hướng là 6. Độ dài hai vectơ là 5 và 2, nên cosin bằng $6/(5\\cdot2)=3/5$."],
      en: ["Two documents have feature vectors $u=(3,4)$ and $v=(2,0)$. Compute their cosine similarity.", "Divide the dot product by the product of the two lengths.", "The dot product is 6. The lengths are 5 and 2, so the cosine is $6/(5\\cdot2)=3/5$."],
    }, {
      answer: -6,
      vi: ["Hai vectơ có độ dài 3 và 4, độ tương đồng cosin bằng −0,5. Tích vô hướng bằng bao nhiêu?", "Nhân độ tương đồng với tích hai độ dài.", "Tích vô hướng bằng −0,5 × 3 × 4 = −6."],
      en: ["Two vectors of lengths 3 and 4 have cosine similarity −0.5. Find their dot product.", "Multiply the similarity by both lengths.", "The dot product is −0.5 × 3 × 4 = −6."],
    }],
    "Hồi quy bình phương nhỏ nhất": [{
      answer: 8 / 5,
      vi: ["Khớp mô hình $y=wx$ qua gốc tọa độ với hai điểm $(1,2)$, $(2,3)$ bằng bình phương nhỏ nhất. Tìm $w$.", "Với một cột dữ liệu, dùng $w=\\sum x_i y_i/\\sum x_i^2$.", "Ta có $X^Ty=1\\cdot2+2\\cdot3=8$ và $X^TX=1^2+2^2=5$. Vậy $w=8/5$."],
      en: ["Fit the line $y=wx$ through the origin to $(1,2)$ and $(2,3)$ by least squares. Find $w$.", "With one data column, use $w=\\sum x_i y_i/\\sum x_i^2$.", "We have $X^Ty=1\\cdot2+2\\cdot3=8$ and $X^TX=1^2+2^2=5$. Thus $w=8/5$."],
    }, {
      answer: 7,
      vi: ["Mô hình luôn dự đoán một hằng số b cho các giá trị 3, 6 và 12. Chọn b để tổng bình phương sai số nhỏ nhất.", "Lấy đạo hàm tổng bình phương theo b.", "Đạo hàm là 2(3b − 21). Cho bằng 0 được b = 7, điểm cực tiểu của hàm bậc hai."],
      en: ["A model predicts a constant b for targets 3, 6 and 12. Which b minimizes the sum of squared errors?", "Differentiate the sum of squares.", "The derivative is 2(3b − 21). Setting it to zero gives b = 7, the quadratic’s minimum."],
    }],
    "Giảm chiều bằng SVD": [{
      answer: 5,
      vi: ["Một ảnh có các giá trị kỳ dị 12, 8, 4, 3. Khi nén bằng SVD hạng 2, chuẩn Frobenius của phần sai số bằng bao nhiêu?", "Bình phương chuẩn sai số bằng tổng bình phương các giá trị kỳ dị bị bỏ.", "Giữ 12 và 8, bỏ 4 và 3. Chuẩn sai số là $\\sqrt{4^2+3^2}=5$."],
      en: ["An image has singular values 12, 8, 4 and 3. What is the Frobenius norm of the error after rank-2 SVD compression?", "The squared error norm is the sum of the squares of the discarded singular values.", "Keep 12 and 8 and discard 4 and 3. The error norm is $\\sqrt{4^2+3^2}=5$."],
    }, {
      answer: 64,
      vi: ["Một ảnh chỉ có hai giá trị kỳ dị khác 0 là 8 và 6. Nén SVD hạng 1 giữ lại bao nhiêu phần trăm tổng bình phương các giá trị kỳ dị?", "Giữ giá trị lớn nhất rồi so sánh bình phương.", "Tỉ lệ giữ lại là 8²/(8² + 6²) = 64/100 = 64%."],
      en: ["An image has just two nonzero singular values, 8 and 6. What percentage of the sum of squares does rank-one SVD retain?", "Keep the largest value and compare squares.", "The retained fraction is 8²/(8² + 6²) = 64/100 = 64%."],
    }],
    "Chuẩn hoá và số điều kiện": [{
      answer: 2,
      vi: ["Một đặc trưng có trung bình 50 và độ lệch chuẩn 4 trên tập huấn luyện. Trung bình toàn bộ dữ liệu là 52. Hãy chuẩn hóa giá trị kiểm tra 58 sao cho tránh rò rỉ dữ liệu.", "Chỉ dùng các thống kê đã tính trên tập huấn luyện để trừ trung bình và chia cho độ lệch chuẩn.", "Dùng trung bình 50 và độ lệch chuẩn 4 từ tập huấn luyện. Giá trị chuẩn hóa là $(58-50)/4=2$."],
      en: ["A feature has training mean 50 and training standard deviation 4. Its mean across the entire dataset is 52. Standardize the test value 58 without leaking test data.", "Use only the training statistics to center and scale the value.", "Use the training mean 50 and standard deviation 4. The standardized value is $(58-50)/4=2$."],
    }, {
      answer: 50,
      vi: ["Ma trận đặc trưng có giá trị kỳ dị lớn nhất 100 và nhỏ nhất 2. Tính số điều kiện theo chuẩn 2.", "Lấy tỉ số hai giá trị kỳ dị biên.", "Số điều kiện là 100/2 = 50."],
      en: ["A feature matrix has largest singular value 100 and smallest singular value 2. Find the 2-norm condition number.", "Take the ratio of the extreme singular values.", "The condition number is 100/2 = 50."],
    }],
    "Một bước dự đoán": [{
      answer: 7,
      vi: ["Với $X=\\begin{pmatrix}1&0\\\\2&3\\end{pmatrix}$, $w=(4,1)^T$, $b=-1$, tính dự đoán thứ hai trừ dự đoán thứ nhất của mô hình $Xw+b$.", "Nhân từng hàng với $w$ và cộng cùng độ lệch cho cả hai mẫu.", "Hai dự đoán là $4-1=3$ và $8+3-1=10$. Hiệu theo thứ tự đề bài là $10-3=7$."],
      en: ["For $X=\\begin{pmatrix}1&0\\\\2&3\\end{pmatrix}$, $w=(4,1)^T$ and $b=-1$, find the second prediction minus the first in the model $Xw+b$.", "Multiply each row by $w$ and add the same bias to both samples.", "The predictions are $4-1=3$ and $8+3-1=10$. The requested difference is $10-3=7$."],
    }, {
      answer: 8,
      vi: ["Mô hình dự đoán số khách theo $y=2x_1+3x_2-5$. Với hàng dữ liệu (5, 1), mô hình dự đoán bao nhiêu khách?", "Thế từng đặc trưng vào đúng vị trí.", "Dự đoán là 2 × 5 + 3 × 1 − 5 = 8 khách."],
      en: ["A model predicts visitors using $y=2x_1+3x_2-5$. How many visitors are predicted for the row (5, 1)?", "Substitute the features in order.", "The prediction is 2 × 5 + 3 × 1 − 5 = 8 visitors."],
    }],
  },
};

export default bank;
