import type { Applications } from "../types.ts";

const bank: Applications = {
  "Vectơ và các phép toán hình học": {
    "Vectơ": [{
      answer: 1,
      choices: { vi: ["Đi 6 m về phía tây", "Đi 6 m về phía đông", "Đi 3 m về phía đông"], en: ["6 m west", "6 m east", "3 m east"] },
      vi: ["Từ A đến B là 6 m về phía đông. Cách di chuyển nào từ C đến D cho $\\overrightarrow{CD}=\\overrightarrow{AB}$?", "So sánh cả hướng đi lẫn quãng đường.", "Hai vectơ bằng nhau có cùng hướng và độ dài. Từ C cần đi 6 m về phía đông."],
      en: ["B is 6 m east of A. Which move from C to D gives $\\overrightarrow{CD}=\\overrightarrow{AB}$?", "Compare both direction and distance.", "Equal vectors have the same direction and length. Move 6 m east from C."],
    }, {
      answer: 2,
      choices: { vi: ["$\\vec u$", "$\\vec 0$", "$-\\vec u$"], en: ["$\\vec u$", "$\\vec 0$", "$-\\vec u$"] },
      vi: ["Một tàu đi thẳng từ A đến B rồi quay lại A. Vectơ dịch chuyển lượt về là gì nếu lượt đi là $\\vec u$?", "Đổi điểm đầu và điểm cuối.", "Lượt về cùng độ dài, ngược hướng nên có vectơ $-\\vec u$."],
      en: ["A boat travels straight from A to B and back. If the outward displacement is $\\vec u$, what is its return displacement?", "Swap the endpoints.", "The same length in the opposite direction gives $-\\vec u$."],
    }],
    "Quy tắc ba điểm và hình bình hành": [{
      answer: 10,
      vi: ["Một xe đi 6 m về phía bắc rồi 8 m về phía đông. Độ dài vectơ tổng của hai lần dịch chuyển là bao nhiêu mét?", "Nối điểm đầu với điểm cuối của hành trình.", "Theo quy tắc ba điểm, vectơ tổng nối hai đầu hành trình. Độ dài là $\\sqrt{6^2+8^2}=10$ m."],
      en: ["A cart goes 6 m north, then 8 m east. What is the length of the sum of its displacement vectors in metres?", "Join the start of the trip to the finish.", "By the triangle rule the sum runs from start to finish. Its length is $\\sqrt{6^2+8^2}=10$ m."],
    }, {
      answer: 5,
      vi: ["Hai chặng đi vuông góc có vectơ tổng dài 13 km. Chặng đầu dài 12 km. Chặng sau dài bao nhiêu km?", "Vectơ tổng là cạnh huyền.", "Độ dài còn lại là $\\sqrt{13^2-12^2}=5$ km."],
      en: ["Two perpendicular legs give a resultant of 13 km. The first leg is 12 km. How long is the second in km?", "The resultant is the hypotenuse.", "The missing length is $\\sqrt{13^2-12^2}=5$ km."],
    }],
    "Nhân vectơ với một số": [{
      answer: -3,
      vi: ["Một bước lệnh $\\vec u$ đưa robot tiến 4 cm. Lệnh $k\\vec u$ đưa nó lùi 12 cm. Tìm k.", "Dùng tỉ số độ dài rồi xét dấu theo hướng đi.", "Tỉ số độ dài là 12/4 = 3. Robot đi ngược hướng nên k = −3."],
      en: ["One command $\\vec u$ moves a robot 4 cm forward. The command $k\\vec u$ moves it 12 cm backward. Find k.", "Use the ratio of lengths and choose the sign from the direction.", "The length ratio is 12/4 = 3. The direction reverses, so k = −3."],
    }, {
      answer: 15,
      vi: ["Vectơ gió $\\vec v$ có độ lớn 6 m/s. Tìm độ lớn của $-2.5\\vec v$ theo m/s.", "Độ dài dùng giá trị tuyệt đối của hệ số.", "Độ lớn mới là 2,5 × 6 = 15 m/s."],
      en: ["A wind vector $\\vec v$ has magnitude 6 m/s. Find the magnitude of $-2.5\\vec v$ in m/s.", "Use the absolute scale factor.", "The new magnitude is 2.5 × 6 = 15 m/s."],
    }],
    "Cùng phương và thẳng hàng": [{
      answer: 15,
      vi: ["Ba cọc A, B, C thỏa $\\overrightarrow{AC}=4\\overrightarrow{AB}$ và AB = 5 m. B và C cách nhau bao nhiêu mét?", "Dùng hệ số 4 để xác định thứ tự ba cọc trên đường thẳng.", "Hai vectơ cùng hướng và AC = 4 × 5 = 20 m. B nằm giữa A và C nên BC = 20 − 5 = 15 m."],
      en: ["Three posts A, B and C satisfy $\\overrightarrow{AC}=4\\overrightarrow{AB}$ and AB = 5 m. How many metres apart are B and C?", "Use the factor 4 to place the posts in order along a line.", "The vectors point the same way and AC = 4 × 5 = 20 m. B lies between A and C, so BC = 20 − 5 = 15 m."],
    }, {
      answer: -2,
      vi: ["Ba cột thẳng hàng B, A, C theo thứ tự đó. AB = 5 m, BC = 15 m. Tìm k sao cho $\\overrightarrow{AC}=k\\overrightarrow{AB}$.", "Hai vectơ ngược hướng.", "AC = 15 − 5 = 10 m nên k = −10/5 = −2."],
      en: ["Posts B, A, C lie in that order on a line. AB = 5 m and BC = 15 m. Find k if $\\overrightarrow{AC}=k\\overrightarrow{AB}$.", "The vectors point opposite ways.", "AC = 15 − 5 = 10 m, so k = −10/5 = −2."],
    }],
    "Trung điểm và trọng tâm": [{
      answer: 7,
      vi: ["Ba mốc A, B, C tạo thành tam giác có trọng tâm G. Từ trạm M đo được $|\\overrightarrow{MA}+\\overrightarrow{MB}+\\overrightarrow{MC}|=21$ m. Tính MG theo mét.", "Tách từng vectơ thành hai chặng qua G.", "Các vectơ từ G đến ba đỉnh có tổng bằng 0 nên tổng đã cho bằng $3\\overrightarrow{MG}$ trước khi lấy độ dài. Vậy MG = 21/3 = 7 m."],
      en: ["Three markers A, B and C form a triangle with centroid G. From station M, $|\\overrightarrow{MA}+\\overrightarrow{MB}+\\overrightarrow{MC}|=21$ m. Find MG in metres.", "Split each displacement into two legs via G.", "The three vectors from G to the vertices sum to zero, so the sum inside the length signs is $3\\overrightarrow{MG}$. Thus MG = 21/3 = 7 m."],
    }, {
      answer: 16,
      vi: ["M là trung điểm cầu AB. Từ trạm O cách M 8 m, tính $|\\overrightarrow{OA}+\\overrightarrow{OB}|$ theo mét.", "Dùng đẳng thức trung điểm.", "Tổng bằng $2\\overrightarrow{OM}$ nên độ dài là 2 × 8 = 16 m."],
      en: ["M is the midpoint of bridge AB. Station O is 8 m from M. Find $|\\overrightarrow{OA}+\\overrightarrow{OB}|$ in meters.", "Use the midpoint identity.", "The sum is $2\\overrightarrow{OM}$, of length 2 × 8 = 16 m."],
    }],
  },
  "Tọa độ của vectơ": {
    "Tọa độ": [{
      answer: -9,
      vi: ["Trên lưới tọa độ, con trỏ đi từ A(4, −3) đến B(−5, 2). Hoành độ của vectơ dịch chuyển là bao nhiêu?", "Lấy hoành độ điểm cuối trừ hoành độ điểm đầu.", "Thành phần ngang của $\\overrightarrow{AB}$ là −5 − 4 = −9."],
      en: ["On a coordinate grid a cursor moves from A(4, −3) to B(−5, 2). What is the x component of its displacement?", "Subtract the starting x coordinate from the ending one.", "The horizontal component of $\\overrightarrow{AB}$ is −5 − 4 = −9."],
    }, {
      answer: -4,
      vi: ["Con trỏ dịch chuyển theo vectơ (−2, 7) đến (4, 3). Tìm tung độ điểm xuất phát.", "Trừ độ dịch chuyển khỏi tọa độ cuối.", "Tung độ đầu là 3 − 7 = −4."],
      en: ["A cursor moves by (−2, 7) to (4, 3). Find its starting y-coordinate.", "Subtract displacement from the endpoint.", "The starting y-coordinate is 3 − 7 = −4."],
    }],
    "Phép toán theo tọa độ": [{
      answer: 13,
      vi: ["Một máy vẽ thực hiện phép dịch chuyển $3\\vec u-2\\vec v$ với $\\vec u=(1,3)$ và $\\vec v=(4,-2)$. Tung độ thay đổi bao nhiêu đơn vị?", "Chỉ cần kết hợp hai thành phần thứ hai.", "Độ thay đổi tung độ là 3 × 3 − 2 × (−2) = 13."],
      en: ["A plotter moves by $3\\vec u-2\\vec v$ with $\\vec u=(1,3)$ and $\\vec v=(4,-2)$. What is the change in y?", "Combine just the second components.", "The change in y is 3 × 3 − 2 × (−2) = 13."],
    }, {
      answer: 7,
      vi: ["Gió có vận tốc (3, −2) km/h. Cần vận tốc tổng (10, 0) km/h. Thành phần x của vận tốc máy bay không người lái so với không khí phải bằng bao nhiêu km/h?", "Trừ vectơ gió khỏi vận tốc tổng.", "Theo trục x, vận tốc cần là 10 − 3 = 7 km/h."],
      en: ["Wind velocity is (3, −2) km/h. Desired ground velocity is (10, 0) km/h. Find the x-component of the drone’s velocity relative to air, in km/h.", "Subtract wind from ground velocity.", "The required x-component is 10 − 3 = 7 km/h."],
    }],
    "Độ dài": [{
      answer: 13,
      vi: ["Một tàu có vectơ vận tốc (−5, 12) tính bằng km/h. Tốc độ của tàu là bao nhiêu km/h?", "Tốc độ là độ dài của vectơ vận tốc.", "Tốc độ bằng $\\sqrt{(-5)^2+12^2}=\\sqrt{169}=13$ km/h."],
      en: ["A boat has velocity vector (−5, 12) in km/h. What is its speed in km/h?", "Speed is the length of the velocity vector.", "The speed is $\\sqrt{(-5)^2+12^2}=\\sqrt{169}=13$ km/h."],
    }, {
      answer: 8,
      vi: ["Vectơ vận tốc (6, v) có độ lớn 10 m/s, với v > 0. Tìm v theo m/s.", "Bình phương độ lớn.", "$36+v^2=100$ nên v = 8."],
      en: ["Velocity (6, v) has magnitude 10 m/s with v > 0. Find v in m/s.", "Square the magnitude.", "$36+v^2=100$ gives v = 8."],
    }],
    "Trung điểm và trọng tâm": [{
      answer: 8,
      vi: ["Tấm bìa tam giác có hai đỉnh A(−2, 1), B(6, 3) và trọng tâm G(4, 5). Tìm hoành độ đỉnh C.", "Hoành độ G là trung bình cộng hoành độ ba đỉnh.", "Từ $(-2+6+x_C)/3=4$ suy ra $x_C=12+2-6=8$."],
      en: ["A triangular card has vertices A(−2, 1) and B(6, 3) and centroid G(4, 5). Find the x coordinate of vertex C.", "The x coordinate of G is the mean of the three vertex x coordinates.", "From $(-2+6+x_C)/3=4$ we get $x_C=12+2-6=8$."],
    }, {
      answer: 11,
      vi: ["Trung điểm đường hầm thẳng AB là (2, 4). Đầu A ở (5, −3). Tìm tung độ B.", "Tung độ trung điểm là trung bình hai tung độ.", "$(y_B-3)/2=4$ nên $y_B=11$."],
      en: ["A straight tunnel AB has midpoint (2, 4). End A is at (5, −3). Find the y-coordinate of B.", "The midpoint averages the y-values.", "$(y_B-3)/2=4$ gives $y_B=11$."],
    }],
    "Điều kiện cùng phương": [{
      answer: -6,
      vi: ["Hai thanh ray có vectơ chỉ phương (4, −3) và (8, k). Tìm k để chúng cùng phương.", "Đặt định thức của hai vectơ bằng 0.", "Ta có 4k − (−3) × 8 = 0 nên 4k = −24 và k = −6."],
      en: ["Two rails have direction vectors (4, −3) and (8, k). Find k so the vectors are parallel.", "Set the determinant of the two vectors to zero.", "We get 4k − (−3) × 8 = 0, so 4k = −24 and k = −6."],
    }, {
      answer: 17 / 3,
      vi: ["Ba cây ở A(1, 1), B(4, 3), C(8, k). Tìm k để ba cây thẳng hàng.", "So sánh hệ số góc AB và AC.", "$(k-1)/7=2/3$ nên $k=17/3$."],
      en: ["Trees stand at A(1, 1), B(4, 3), C(8, k). Find k for a straight row.", "Compare slopes AB and AC.", "$(k-1)/7=2/3$ gives $k=17/3$."],
    }],
  },
  "Tích vô hướng và góc": {
    "Tích vô hướng": [{
      answer: 30,
      vi: ["Lực kéo 12 N hợp với vectơ dịch chuyển dài 5 m một góc 60°. Tính công của lực theo jun, biết công là tích vô hướng của hai vectơ.", "Nhân hai độ dài với côsin góc xen giữa.", "Công của lực là 12 × 5 × cos 60° = 60 × 1/2 = 30 J."],
      en: ["A 12 N force acts at 60° to a displacement of 5 m. Find the work in joules, given that work is the dot product of force and displacement.", "Multiply the two magnitudes by the cosine of the included angle.", "The work is 12 × 5 × cos 60° = 60 × 1/2 = 30 J."],
    }, {
      answer: -40,
      vi: ["Lực cản 8 N ngược chiều chuyển động thẳng dài 5 m. Công của lực cản bằng bao nhiêu J?", "Góc giữa lực và độ dời bằng 180°.", "Công bằng 8 × 5 × cos 180° = −40 J."],
      en: ["An 8 N drag force opposes a straight 5 m displacement. How much work does drag do in joules?", "Force and displacement form 180°.", "Work is 8 × 5 × cos 180° = −40 J."],
    }],
    "Theo tọa độ": [{
      answer: -7,
      vi: ["Trong mô phỏng, lực (2, −3, 1) N tác dụng khi vật dịch chuyển (4, 5, 0) m. Tính tích vô hướng của hai vectơ theo jun.", "Nhân các thành phần tương ứng rồi cộng ba tích.", "Tích vô hướng bằng 2 × 4 + (−3) × 5 + 1 × 0 = −7 J."],
      en: ["In a simulation, a force of (2, −3, 1) N acts over a displacement of (4, 5, 0) m. Find their dot product in joules.", "Multiply corresponding components and add the three products.", "The dot product is 2 × 4 + (−3) × 5 + 1 × 0 = −7 J."],
    }, {
      answer: 3,
      vi: ["Hai vectơ (2, k) và (1, 4) có tích vô hướng 14. Tìm k.", "Nhân từng cặp tọa độ rồi cộng.", "2 + 4k = 14 nên k = 3."],
      en: ["Vectors (2, k) and (1, 4) have dot product 14. Find k.", "Add products of matching coordinates.", "2 + 4k = 14 gives k = 3."],
    }],
    "Góc giữa hai vectơ": [{
      answer: 135,
      vi: ["Hai tia sáng có vectơ chỉ phương theo chiều truyền là (2, 0) và (−1, 1). Góc giữa hai vectơ bằng bao nhiêu độ?", "Giữ nguyên dấu của tích vô hướng khi tính côsin.", "Tích vô hướng là −2, hai độ dài là 2 và $\\sqrt{2}$. Côsin bằng $-\\sqrt{2}/2$ nên góc là 135°."],
      en: ["Two light rays travel in directions (2, 0) and (−1, 1). What is the angle between these vectors in degrees?", "Keep the sign of the dot product when finding the cosine.", "The dot product is −2 and the lengths are 2 and $\\sqrt{2}$. The cosine is $-\\sqrt{2}/2$, giving 135°."],
    }, {
      answer: 1 / 2,
      vi: ["Hai vectơ dài 5 và 6, tích vô hướng bằng 15. Cosin góc giữa chúng bằng bao nhiêu?", "Chia tích vô hướng cho tích độ dài.", "Cosin bằng 15/(5 × 6) = 1/2."],
      en: ["Two vectors have lengths 5 and 6 and dot product 15. Find the cosine of their angle.", "Divide the dot product by both lengths.", "The cosine is 15/(5 × 6) = 1/2."],
    }],
    "Các tính chất": [{
      answer: 41,
      vi: ["Hai lực vuông góc $\\vec F$ và $\\vec G$ có độ lớn 5 N và 4 N. Tính $(\\vec F+\\vec G)\\cdot(\\vec F+\\vec G)$ theo N².", "Khai triển bằng tính phân phối và xét tích của hai lực vuông góc.", "Hai tích chéo đều bằng 0 nên tổng còn lại là 5² + 4² = 41 N²."],
      en: ["Perpendicular forces $\\vec F$ and $\\vec G$ have magnitudes 5 N and 4 N. Evaluate $(\\vec F+\\vec G)\\cdot(\\vec F+\\vec G)$ in N².", "Expand by distributivity and consider the dot product of perpendicular forces.", "Both cross terms vanish, leaving 5² + 4² = 41 N²."],
    }, {
      answer: 33,
      vi: ["Cho $|\\vec u|=7$, $|\\vec v|=4$. Tính $(\\vec u+\\vec v)\\cdot(\\vec u-\\vec v)$.", "Khai triển rồi khử hai tích chéo.", "Kết quả là $|\\vec u|^2-|\\vec v|^2=49-16=33$."],
      en: ["Given $|\\vec u|=7$ and $|\\vec v|=4$, find $(\\vec u+\\vec v)\\cdot(\\vec u-\\vec v)$.", "Expand and cancel cross terms.", "The result is $|\\vec u|^2-|\\vec v|^2=49-16=33$."],
    }],
    "Tìm tham số để vuông góc": [{
      answer: 6,
      vi: ["Đường chạy có vectơ chỉ phương (3, −2). Một vạch sơn có hướng (4, m). Tìm m để vạch vuông góc đường chạy.", "Hai vectơ chỉ phương phải có tích vô hướng bằng 0.", "Ta có 3 × 4 − 2m = 0 nên m = 6."],
      en: ["A track has direction vector (3, −2). A painted line has direction (4, m). Find m so the line is perpendicular to the track.", "The direction vectors must have zero dot product.", "We have 3 × 4 − 2m = 0, so m = 6."],
    }, {
      answer: -4,
      vi: ["Hai thanh có hướng (m, 3, 1) và (2, 2, 2). Tìm m để góc giữa hai thanh là 90°.", "Đặt tích vô hướng bằng 0.", "2m + 6 + 2 = 0 nên m = −4."],
      en: ["Two rods point along (m, 3, 1) and (2, 2, 2). Which m gives a right angle?", "Set the dot product to zero.", "2m + 6 + 2 = 0 gives m = −4."],
    }],
  },
  "Ma trận và định thức cấp hai": {
    "Ma trận và định thức": [{
      answer: -14,
      vi: ["Một phép biến đổi ảnh có ma trận $A=\\begin{pmatrix}2&3\\\\2&-4\\end{pmatrix}$. Tính định thức có dấu của A.", "Lấy tích đường chéo chính trừ tích đường chéo phụ.", "Định thức là 2 × (−4) − 3 × 2 = −14."],
      en: ["An image transformation has matrix $A=\\begin{pmatrix}2&3\\\\2&-4\\end{pmatrix}$. Find the signed determinant of A.", "Subtract the product on the other diagonal from the main diagonal product.", "The determinant is 2 × (−4) − 3 × 2 = −14."],
    }, {
      answer: 5,
      vi: ["Ma trận $\\begin{pmatrix}4&2\\\\3&k\\end{pmatrix}$ có định thức 14. Tìm k.", "Dùng công thức ad − bc.", "4k − 6 = 14 nên k = 5."],
      en: ["Matrix $\\begin{pmatrix}4&2\\\\3&k\\end{pmatrix}$ has determinant 14. Find k.", "Use ad − bc.", "4k − 6 = 14 gives k = 5."],
    }],
    "Cộng và nhân ma trận": [{
      answer: 26,
      vi: ["Hai cửa hàng đặt hàng theo ma trận $A=\\begin{pmatrix}1&5\\\\4&3\\end{pmatrix}$ và bảng giá là $B=\\begin{pmatrix}3&2\\\\5&6\\end{pmatrix}$. Tìm chi phí ở hàng 2, cột 2 của AB.", "Ghép hàng 2 của A với cột 2 của B.", "Tích của hàng (4, 3) với cột có các số 2 và 6 là 4 × 2 + 3 × 6 = 26."],
      en: ["Two stores order quantities given by $A=\\begin{pmatrix}1&5\\\\4&3\\end{pmatrix}$. Prices are given by $B=\\begin{pmatrix}3&2\\\\5&6\\end{pmatrix}$. Find the cost in row 2, column 2 of AB.", "Pair row 2 of A with column 2 of B.", "The row (4, 3) and column with entries 2 and 6 give 4 × 2 + 3 × 6 = 26."],
    }, {
      answer: 19,
      vi: ["Hàng đầu của hai ma trận đơn hàng A, B là (2, 1) và (3, 1). Với cột giá $p=(3,2)^T$, tìm phần tử đầu của $(A+B)p$.", "Cộng hàng rồi nhân với cột giá.", "(5, 2) nhân cột giá được 5 × 3 + 2 × 2 = 19."],
      en: ["Order matrices A and B have first rows (2, 1) and (3, 1). For price column $p=(3,2)^T$, find the first entry of $(A+B)p$.", "Add rows before multiplying by prices.", "The combined row (5, 2) gives 5 × 3 + 2 × 2 = 19."],
    }],
    "Nhân không giao hoán": [{
      answer: 6,
      vi: ["Với $A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}$ và $B=\\begin{pmatrix}1&0\\\\3&1\\end{pmatrix}$, tìm phần tử góc trên bên trái của AB − BA.", "Tính riêng phần tử đầu tiên trong mỗi tích.", "Ở AB ta được 1 + 2 × 3 = 7. Ở BA ta được 1 + 0 × 0 = 1. Hiệu bằng 6."],
      en: ["For $A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}$ and $B=\\begin{pmatrix}1&0\\\\3&1\\end{pmatrix}$, find the top left entry of AB − BA.", "Compute the first entry of each product separately.", "In AB it is 1 + 2 × 3 = 7. In BA it is 1 + 0 × 0 = 1. The difference is 6."],
    }, {
      answer: 3,
      vi: ["Phép A nhân đôi x và giữ y. Phép B đổi chỗ x, y. Với cột p = (1, 3), hoành độ ABp trừ hoành độ BAp bằng bao nhiêu?", "Áp dụng phép bên phải trước.", "ABp = (6, 1), BAp = (3, 2). Hiệu là 6 − 3 = 3."],
      en: ["A doubles x and keeps y. B swaps coordinates. For column p = (1, 3), find the x-coordinate of ABp minus that of BAp.", "Apply the rightmost map first.", "ABp = (6, 1) and BAp = (3, 2). The difference is 6 − 3 = 3."],
    }],
    "Định thức và nghịch đảo": [{
      answer: -1 / 2,
      vi: ["Để đảo phép biến đổi có ma trận $A=\\begin{pmatrix}3&2\\\\1&2\\end{pmatrix}$, cần phần tử hàng 1, cột 2 của $A^{-1}$. Giá trị đó bằng bao nhiêu?", "Đổi dấu phần tử ở vị trí này rồi chia cho định thức.", "Định thức là 3 × 2 − 2 × 1 = 4. Phần tử cần tìm là −2/4 = −1/2."],
      en: ["To undo a transformation with matrix $A=\\begin{pmatrix}3&2\\\\1&2\\end{pmatrix}$, find the entry in row 1, column 2 of $A^{-1}$.", "Negate the entry in this position and divide by the determinant.", "The determinant is 3 × 2 − 2 × 1 = 4. The required entry is −2/4 = −1/2."],
    }, {
      answer: -1 / 5,
      vi: ["Một phép biến đổi có ma trận A với định thức −5. Định thức của ma trận hoàn tác bằng bao nhiêu?", "Tích hai ma trận là ma trận đơn vị.", "$\\det(A)\\det(A^{-1})=1$ nên $\\det(A^{-1})=-1/5$."],
      en: ["A transformation matrix A has determinant −5. Find the determinant of its inverse.", "The matrices multiply to the identity.", "$\\det(A)\\det(A^{-1})=1$ gives $\\det(A^{-1})=-1/5$."],
    }],
    "Ý nghĩa hình học": [{
      answer: 23,
      vi: ["Hai cạnh kề của mảnh đất hình bình hành xuất phát từ cùng một đỉnh có vectơ (1, 5) và (5, 2) theo mét. Diện tích bằng bao nhiêu m²?", "Diện tích là giá trị tuyệt đối của định thức.", "Định thức bằng 1 × 2 − 5 × 5 = −23 nên diện tích bằng 23 m²."],
      en: ["Adjacent sides of a parallelogram plot extend from one corner along vectors (1, 5) and (5, 2) in metres. Find its area in m².", "Take the absolute value of the determinant.", "The determinant is 1 × 2 − 5 × 5 = −23, giving an area of 23 m²."],
    }, {
      answer: 24,
      vi: ["Hình tam giác diện tích 8 cm² được biến đổi tuyến tính bởi ma trận định thức −3. Diện tích mới bằng bao nhiêu cm²?", "Hệ số diện tích là trị tuyệt đối của định thức.", "Diện tích mới là 8 × 3 = 24 cm²."],
      en: ["A triangle of area 8 cm² undergoes a linear map with determinant −3. Find its new area in cm².", "Area scales by the absolute determinant.", "The new area is 8 × 3 = 24 cm²."],
    }],
  },
  "Hệ hai phương trình bậc nhất hai ẩn": {
    "Quy tắc Cramer": [{
      answer: 7,
      vi: ["Giá một cuốn vở là x và một chiếc bút là y, tính bằng nghìn đồng. Hai hóa đơn cho 2x + y = 19 và x + 3y = 22. Dùng quy tắc Cramer tìm x.", "Thay cột hệ số của x bằng cột tổng tiền để tính $D_x$.", "Ta có D = 2 × 3 − 1 = 5 và $D_x=19\\times3-22=35$. Vậy x = 35/5 = 7."],
      en: ["A notebook costs x and a pen costs y in thousands of đồng. Two receipts give 2x + y = 19 and x + 3y = 22. Use Cramer's rule to find x.", "Replace the x column with the totals to compute $D_x$.", "Here D = 2 × 3 − 1 = 5 and $D_x=19\\times3-22=35$. Thus x = 35/5 = 7."],
    }, {
      answer: 22 / 5,
      vi: ["Hai công thức pha màu cho hệ 3x + y = 14 và x + 2y = 12, đơn vị ml. Dùng Cramer tìm y theo ml.", "Thay cột thứ hai bằng cột hằng số.", "$D=6-1=5$, $D_y=36-14=22$ nên y = 22/5 ml."],
      en: ["Two paint mixtures give 3x + y = 14 and x + 2y = 12 in ml. Use Cramer’s rule to find y in ml.", "Replace the second column with the constants.", "$D=6-1=5$ and $D_y=36-14=22$, so y = 22/5 ml."],
    }],
    "Khi định thức bằng không": [{
      answer: 2,
      choices: { vi: ["Đúng một nghiệm", "Vô số nghiệm", "Vô nghiệm"], en: ["Exactly one", "Infinitely many", "None"] },
      vi: ["Hai phép cân cho hệ x + 2y = 9 và 3x + 6y = 28. Hệ có bao nhiêu nghiệm thực?", "Nhân toàn bộ phương trình đầu với 3 rồi so sánh.", "Nhân với 3 cho 3x + 6y = 27, mâu thuẫn với 28. Hệ vô nghiệm dù định thức bằng 0."],
      en: ["Two weighings give x + 2y = 9 and 3x + 6y = 28. How many real solutions are there?", "Multiply the entire first equation by 3 and compare.", "Tripling gives 3x + 6y = 27, contradicting 28. The determinant is zero and the system is inconsistent."],
    }, {
      answer: 15,
      vi: ["Hệ 2x − y = 5 và 6x − 3y = b có vô số nghiệm. Tìm b.", "So sánh tỉ số hai vế trái.", "Phương trình sau phải bằng ba lần phương trình đầu nên b = 3 × 5 = 15."],
      en: ["The system 2x − y = 5 and 6x − 3y = b has infinitely many solutions. Find b.", "Compare the two left sides.", "The second equation must triple the first, so b = 3 × 5 = 15."],
    }],
    "Ý nghĩa hình học": [{
      answer: 0,
      choices: { vi: ["Trùng nhau", "Cắt tại một điểm", "Song song phân biệt"], en: ["Coincident", "Meet at one point", "Distinct and parallel"] },
      vi: ["Hai bản đồ mô tả một tuyến bằng các phương trình 2x − y = 4 và −6x + 3y = −12. Hai đường này liên hệ thế nào?", "So sánh cả ba số trong mỗi phương trình.", "Nhân phương trình đầu với −3 thu được phương trình sau. Mọi điểm của đường này đều thuộc đường kia nên chúng trùng nhau."],
      en: ["Two maps show lines given by 2x − y = 4 and −6x + 3y = −12. How are the lines related?", "Compare all three numbers in each equation.", "Multiplying the first equation by −3 gives the second. They have exactly the same points, so the lines coincide."],
    }, {
      answer: 1,
      choices: { vi: ["Song song", "Vuông góc", "Trùng nhau"], en: ["Parallel", "Perpendicular", "Coincident"] },
      vi: ["Hai lối đi thẳng có phương trình x + y = 5 và x − y = 1. Hai đường có vị trí nào?", "So sánh hướng pháp tuyến.", "Hai pháp tuyến (1, 1) và (1, −1) có tích vô hướng 0 nên hai đường vuông góc."],
      en: ["Two paths follow x + y = 5 and x − y = 1. How do they meet?", "Compare the normal vectors.", "Normals (1, 1) and (1, −1) have dot product 0, so the lines are perpendicular."],
    }],
    "Giải và biện luận theo tham số": [{
      answer: 6,
      vi: ["Tìm m để hệ mx + 3y = 7 và 2x + y = 3 vô nghiệm.", "Tìm m làm định thức bằng 0 rồi kiểm tra hai vế phải.", "D = m − 6 nên chỉ cần xét m = 6. Khi đó gấp ba phương trình sau cho 6x + 3y = 9, trái với 7. Vậy m = 6."],
      en: ["Find m so the system mx + 3y = 7 and 2x + y = 3 has no solution.", "Find where the determinant vanishes, then check the right sides.", "D = m − 6, so only m = 6 needs checking. Tripling the second equation then gives 6x + 3y = 9, contradicting 7. Thus m = 6."],
    }, {
      answer: 5,
      vi: ["Với m nguyên từ −3 đến 3, có bao nhiêu giá trị để hệ mx + 2y = 1 và 2x + my = 4 có nghiệm duy nhất?", "Loại các giá trị làm định thức bằng 0.", "$D=m^2-4$ triệt tiêu tại ±2. Còn 7 − 2 = 5 giá trị."],
      en: ["For integer m from −3 to 3, how many values give a unique solution to mx + 2y = 1 and 2x + my = 4?", "Exclude zero determinants.", "$D=m^2-4$ vanishes at ±2, leaving 7 − 2 = 5 values."],
    }],
  },
};

export default bank;
