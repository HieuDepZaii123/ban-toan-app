import type { Applications } from "../types.ts";

const bank: Applications = {
  "Đường thẳng trong mặt phẳng": {
    "Pháp tuyến và chỉ phương": [{
      answer: 6,
      vi: ["Một đường ray có phương trình 3x − 2y + 7 = 0. Nếu (4, k) là vectơ chỉ phương thì k bằng bao nhiêu?", "Dùng hai hệ số của x và y làm tọa độ pháp tuyến.", "Pháp tuyến (3, −2) vuông góc với (4, k) nên 12 − 2k = 0. Vậy k = 6."],
      en: ["A rail follows 3x − 2y + 7 = 0. If (4, k) is a direction vector, what is k?", "Read a normal vector from the coefficients of x and y.", "The normal (3, −2) is perpendicular to (4, k), so 12 − 2k = 0 and k = 6."],
    }, {
      answer: -3,
      vi: ["Tuyến đường có vectơ chỉ phương (2, 4). Nếu (6, k) là vectơ pháp tuyến, tìm k.", "Hai vectơ vuông góc.", "2 × 6 + 4k = 0 cho k = −3."],
      en: ["A road has direction (2, 4). If (6, k) is a normal vector, find k.", "The vectors are perpendicular.", "2 × 6 + 4k = 0 gives k = −3."],
    }],
    "Các dạng phương trình": [{
      answer: 11,
      vi: ["Một tuyến cáp thẳng đi qua (2, −1) và có vectơ chỉ phương (2, 3). Tìm y trên tuyến khi x = 10.", "Viết x và y theo cùng tham số t.", "Từ x = 2 + 2t = 10 suy ra t = 4. Khi đó y = −1 + 3 × 4 = 11."],
      en: ["A straight cable runs through (2, −1) in direction (2, 3). Find y on the cable when x = 10.", "Express x and y using the same parameter t.", "From x = 2 + 2t = 10 we get t = 4. Then y = −1 + 3 × 4 = 11."],
    }, {
      answer: 3,
      vi: ["Một đường ray đi qua (0, 3) và (4, −1). Tìm hoành độ giao điểm của ray với trục hoành.", "Tìm hệ số góc từ hai điểm.", "Hệ số góc là −4/4 = −1 nên y = 3 − x. Đặt y = 0 được x = 3."],
      en: ["A rail passes through (0, 3) and (4, −1). Find its x-intercept.", "Find slope using the two points.", "Slope is −4/4 = −1, so y = 3 − x. Setting y = 0 gives x = 3."],
    }],
    "Khoảng cách từ điểm đến đường thẳng": [{
      answer: 4,
      vi: ["Trên bản đồ tính bằng km, trạm (2, 5) cách đường thẳng 3x + 4y − 6 = 0 ít nhất bao nhiêu km?", "Chia trị tuyệt đối của vế trái tại trạm cho độ dài pháp tuyến.", "Khoảng cách là $|3\\times2+4\\times5-6|/\\sqrt{3^2+4^2}=20/5=4$ km."],
      en: ["On a map in kilometres, what is the shortest distance in km from station (2, 5) to the road 3x + 4y − 6 = 0?", "Divide the absolute value of the left side at the station by the normal's length.", "The distance is $|3\\times2+4\\times5-6|/\\sqrt{3^2+4^2}=20/5=4$ km."],
    }, {
      answer: 26,
      vi: ["Trên bản đồ đơn vị km, đường 5x + 12y = c cách gốc 2 km. Tìm c dương.", "Tính khoảng cách từ (0, 0).", "$c/\\sqrt{25+144}=2$ nên c = 26."],
      en: ["On a map in km, the road 5x + 12y = c is 2 km from the origin. Find positive c.", "Measure from (0, 0).", "$c/\\sqrt{25+144}=2$ gives c = 26."],
    }],
    "Vị trí tương đối của hai đường thẳng": [{
      answer: -6,
      vi: ["Tìm k để hai vạch 2x − 3y = 5 và 4x + ky = 7 song song và phân biệt.", "Cho hai pháp tuyến cùng phương rồi kiểm tra hằng số.", "Điều kiện 2k + 12 = 0 cho k = −6. Vế phải 7 khác 2 × 5 nên hai đường phân biệt."],
      en: ["Find k so the lines 2x − 3y = 5 and 4x + ky = 7 are distinct and parallel.", "Make the normals parallel, then check the constants.", "The condition 2k + 12 = 0 gives k = −6. Since 7 differs from 2 × 5, the lines are distinct."],
    }, {
      answer: 2,
      vi: ["Hai đường x + y = 8 và x − 2y = 2 giao nhau ở tung độ nào?", "Trừ hai phương trình để khử x.", "3y = 8 − 2 = 6 nên y = 2."],
      en: ["At what y-coordinate do x + y = 8 and x − 2y = 2 meet?", "Subtract to eliminate x.", "3y = 8 − 2 = 6 gives y = 2."],
    }],
    "Góc giữa hai đường thẳng": [{
      answer: 45,
      vi: ["Hai đường may nằm trên x = 3 và −x + y = 2. Tìm góc nhọn giữa chúng theo độ.", "Lấy trị tuyệt đối của tích vô hướng hai pháp tuyến.", "Pháp tuyến (1, 0) và (−1, 1) cho $\\cos\\varphi=|-1|/\\sqrt{2}=\\sqrt{2}/2$. Góc bằng 45°."],
      en: ["Two seams lie on x = 3 and −x + y = 2. Find the acute angle between them in degrees.", "Take the absolute value of the dot product of the normals.", "Normals (1, 0) and (−1, 1) give $\\cos\\varphi=|-1|/\\sqrt{2}=\\sqrt{2}/2$. The angle is 45°."],
    }, {
      answer: 90,
      vi: ["Hai thanh nằm trên các đường 2x + 3y = 1 và 3x − 2y = 7. Góc giữa chúng bằng bao nhiêu độ?", "Tính tích vô hướng hai pháp tuyến.", "2 × 3 − 3 × 2 = 0 nên góc bằng 90°."],
      en: ["Rods lie along 2x + 3y = 1 and 3x − 2y = 7. Find their angle in degrees.", "Dot the two normals.", "2 × 3 − 3 × 2 = 0 gives a 90° angle."],
    }],
  },
  "Đường tròn": {
    "Phương trình đường tròn": [{
      answer: 6,
      vi: ["Một đường chạy tròn tâm (2, −1), bán kính 5, cắt đường y = 2 ở hai điểm. Tìm hoành độ lớn hơn.", "Thế y = 2 vào phương trình đường tròn rồi chọn nghiệm bên phải tâm.", "Ta có $(x-2)^2+3^2=25$ nên $x=2\\pm4$. Hoành độ lớn hơn là 6."],
      en: ["A circular track with centre (2, −1) and radius 5 crosses y = 2 twice. Find the larger x coordinate.", "Substitute y = 2 into the circle equation and choose the root to the right of the centre.", "We have $(x-2)^2+3^2=25$, so $x=2\\pm4$. The larger x coordinate is 6."],
    }, {
      answer: 25,
      vi: ["Vòng tròn tâm (−1, 1) qua (2, 5). Trong phương trình $(x+1)^2+(y-1)^2=k$, tìm k.", "Thay tọa độ điểm trên đường tròn.", "$k=3^2+4^2=25$."],
      en: ["A circle centered at (−1, 1) passes through (2, 5). In $(x+1)^2+(y-1)^2=k$, find k.", "Substitute the point on the circle.", "$k=3^2+4^2=25$."],
    }],
    "Dạng khai triển": [{
      answer: 7,
      vi: ["Đường biên một hồ tròn có phương trình x² + y² − 6x + 4y − 36 = 0. Tìm bán kính.", "Hoàn thành bình phương theo x và y.", "Viết lại được $(x-3)^2+(y+2)^2=36+9+4=49$. Bán kính là $\\sqrt{49}=7$."],
      en: ["The edge of a circular pond satisfies x² + y² − 6x + 4y − 36 = 0. Find its radius.", "Complete the square in x and y.", "Rearranging gives $(x-3)^2+(y+2)^2=36+9+4=49$. The radius is $\\sqrt{49}=7$."],
    }, {
      answer: -6,
      vi: ["Hồ tròn có bờ $x^2+y^2+12x-8y+3=0$. Tìm hoành độ tâm.", "Hoàn thành bình phương theo x.", "$x^2+12x=(x+6)^2-36$ nên tâm có hoành độ −6."],
      en: ["A pond has boundary $x^2+y^2+12x-8y+3=0$. Find the center’s x-coordinate.", "Complete the square in x.", "$x^2+12x=(x+6)^2-36$, so the center has x-coordinate −6."],
    }],
    "Vị trí tương đối": [{
      answer: 2,
      vi: ["Một đường tròn tâm (1, 2) có bán kính 3. Đường 3x + 4y − 1 = 0 có bao nhiêu điểm chung với đường tròn?", "So sánh khoảng cách từ tâm đến đường thẳng với bán kính.", "Khoảng cách là |3 + 8 − 1|/5 = 2. Vì 2 < 3 nên đường thẳng cắt đường tròn tại 2 điểm."],
      en: ["A circle has centre (1, 2) and radius 3. How many points does it share with 3x + 4y − 1 = 0?", "Compare the centre's distance from the line with the radius.", "The distance is |3 + 8 − 1|/5 = 2. Since 2 < 3, the line meets the circle at 2 points."],
    }, {
      answer: 5,
      vi: ["Vòng tròn tâm (2, −4) tiếp xúc đường 4x − 3y + 5 = 0. Tìm bán kính.", "Bán kính bằng khoảng cách từ tâm đến đường.", "$r=|8+12+5|/5=5$."],
      en: ["A circle centered at (2, −4) touches 4x − 3y + 5 = 0. Find its radius.", "Radius equals center-to-line distance.", "$r=|8+12+5|/5=5$."],
    }],
    "Tiếp tuyến tại một điểm của đường tròn": [{
      answer: 9,
      vi: ["Tiếp tuyến của đường tròn tâm I(1, 2) tại M(4, 6) cắt trục Oy ở tung độ nào?", "Dùng vectơ từ tâm tới M làm pháp tuyến tiếp tuyến.", "Pháp tuyến là (3, 4) nên tiếp tuyến có phương trình 3(x − 4) + 4(y − 6) = 0. Cho x = 0 được y = 9."],
      en: ["The tangent to a circle with centre I(1, 2) at M(4, 6) meets the y axis at what y coordinate?", "Use the radius vector from I to M as a normal to the tangent.", "The normal is (3, 4), so the tangent satisfies 3(x − 4) + 4(y − 6) = 0. Setting x = 0 gives y = 9."],
    }, {
      answer: -3 / 4,
      vi: ["Tìm hệ số góc tiếp tuyến tại (5, 3) của đường tròn tâm (2, −1) đi qua điểm đó.", "Tiếp tuyến vuông góc bán kính.", "Bán kính có hệ số góc 4/3 nên tiếp tuyến có hệ số góc −3/4."],
      en: ["Find the tangent slope at (5, 3) on the circle centered at (2, −1) through that point.", "The radius is normal to the tangent.", "The radius has slope 4/3, so the tangent has slope −3/4."],
    }],
  },
  "Hệ tọa độ trong không gian": {
    "Hệ trục tọa độ ba chiều": [{
      answer: -3,
      vi: ["Trong hệ Oxyz có trục Oz hướng lên, tàu lặn ở (4, −1, 2) đi thẳng xuống 5 đơn vị. Tọa độ z mới là bao nhiêu?", "Đi xuống làm giảm thành phần theo Oz.", "Vectơ dịch chuyển là (0, 0, −5). Tọa độ z mới bằng 2 − 5 = −3."],
      en: ["In a 3D frame with the z axis pointing up, a submersible at (4, −1, 2) descends 5 units vertically. What is its new z coordinate?", "Moving down decreases the z component.", "The displacement is (0, 0, −5). The new z coordinate is 2 − 5 = −3."],
    }, {
      answer: 7,
      vi: ["Trong kho, vách được mô tả bởi mặt phẳng Oyz. Kiện hàng tại (−7, 4, 3) cách vách bao nhiêu mét nếu mỗi đơn vị là 1 m?", "Mặt Oyz có x = 0.", "Khoảng cách là giá trị tuyệt đối của −7, bằng 7 m."],
      en: ["A warehouse wall lies in the yz-plane. How far is a parcel at (−7, 4, 3) from the wall in meters if each unit is 1 m?", "The yz-plane has x = 0.", "Distance is the absolute value of −7, or 7 m."],
    }],
    "Khoảng cách, trung điểm": [{
      answer: 7,
      vi: ["Một cảm biến đặt ở trung điểm dây thẳng nối A(1, 0, −2) và B(5, 6, 10). Cảm biến cách A bao nhiêu đơn vị?", "Tính độ dài dây trong không gian rồi chia đôi.", "Ta có $AB=\\sqrt{4^2+6^2+12^2}=14$. Khoảng cách cần tìm là 14/2 = 7."],
      en: ["A sensor sits at the midpoint of a straight wire joining A(1, 0, −2) and B(5, 6, 10). How far is it from A in coordinate units?", "Find the wire's length in space and halve it.", "We have $AB=\\sqrt{4^2+6^2+12^2}=14$. The distance is 14/2 = 7."],
    }, {
      answer: 9,
      vi: ["Một dây thẳng nối (1, 1, 1) và (4, 7, 7) trong hệ tọa độ mét. Dây dài bao nhiêu mét?", "Cộng bình phương ba độ chênh.", "$d=\\sqrt{3^2+6^2+6^2}=9$."],
      en: ["A straight wire joins (1, 1, 1) and (4, 7, 7) in meter coordinates. Find its length in meters.", "Add three squared differences.", "$d=\\sqrt{3^2+6^2+6^2}=9$."],
    }],
    "Tích có hướng": [{
      answer: -11,
      vi: ["Hai cạnh tấm kim loại có vectơ $\\vec u=(2,3,1)$ và $\\vec v=(3,-1,2)$. Tìm thành phần z của pháp tuyến $\\vec u\\times\\vec v$.", "Dùng hai thành phần đầu của mỗi vectơ và giữ đúng thứ tự.", "Thành phần z là $u_xv_y-u_yv_x=2(-1)-3\\times3=-11$."],
      en: ["Two edges of a metal sheet have vectors $\\vec u=(2,3,1)$ and $\\vec v=(3,-1,2)$. Find the z component of the normal $\\vec u\\times\\vec v$.", "Use the first two components of each vector in the given order.", "The z component is $u_xv_y-u_yv_x=2(-1)-3\\times3=-11$."],
    }, {
      answer: 10,
      vi: ["Tính độ dài tích có hướng của (2, 0, 0) và (0, 3, 4).", "Tìm ba thành phần rồi lấy độ dài.", "Tích có hướng là (0, −8, 6) nên độ dài là $\\sqrt{64+36}=10$."],
      en: ["Find the magnitude of the cross product of (2, 0, 0) and (0, 3, 4).", "Compute components first.", "The cross product is (0, −8, 6), of length $\\sqrt{64+36}=10$."],
    }],
  },
  "Mặt phẳng": {
    "Phương trình mặt phẳng": [{
      answer: -9,
      vi: ["Mặt phẳng 2x − y + 3z + D = 0 đi qua chốt (1, −1, 2). Tìm D.", "Thế cả ba tọa độ của chốt vào phương trình.", "Ta có 2 + 1 + 6 + D = 0 nên D = −9."],
      en: ["The plane 2x − y + 3z + D = 0 passes through a pin at (1, −1, 2). Find D.", "Substitute all three pin coordinates into the equation.", "We get 2 + 1 + 6 + D = 0, so D = −9."],
    }, {
      answer: 5,
      vi: ["Mặt phẳng qua (2, 1, 3) có pháp tuyến (1, 2, 2). Nó cắt Oz tại cao độ nào?", "Đặt x = y = 0 trong phương trình mặt phẳng.", "Mặt phẳng là x + 2y + 2z = 10. Trên Oz, 2z = 10 nên z = 5."],
      en: ["A plane through (2, 1, 3) has normal (1, 2, 2). At what height does it meet the z-axis?", "Set x = y = 0 in the plane equation.", "The plane is x + 2y + 2z = 10. On the z-axis, 2z = 10 gives z = 5."],
    }],
    "Mặt phẳng qua ba điểm": [{
      answer: 7,
      vi: ["Mặt bàn đi qua A(0, 0, 1), B(1, 0, 2) và C(0, 1, 3). Tại x = 2, y = 2, mặt phẳng này có z bằng bao nhiêu?", "Lấy tích có hướng của hai vectơ từ A đến B và C.", "Tích có hướng của (1, 0, 1) và (0, 1, 2) là (−1, −2, 1). Qua A ta có z = x + 2y + 1 nên z = 2 + 4 + 1 = 7."],
      en: ["A tabletop passes through A(0, 0, 1), B(1, 0, 2) and C(0, 1, 3). What is z on this plane at x = 2, y = 2?", "Take the cross product of the vectors from A to B and C.", "The cross product of (1, 0, 1) and (0, 1, 2) is (−1, −2, 1). Through A this gives z = x + 2y + 1, so z = 2 + 4 + 1 = 7."],
    }, {
      answer: 6,
      vi: ["Ba điểm (2, 0, 0), (0, 3, 0), (0, 0, 6) xác định mặt phẳng ax + by + cz = 6. Tìm a + b + c.", "Thay từng điểm để tách riêng từng hệ số.", "2a = 3b = 6c = 6 nên tổng là 3 + 2 + 1 = 6."],
      en: ["Points (2, 0, 0), (0, 3, 0), (0, 0, 6) define ax + by + cz = 6. Find a + b + c.", "Substitute each point to isolate one coefficient.", "2a = 3b = 6c = 6, giving a sum of 3 + 2 + 1 = 6."],
    }],
    "Khoảng cách từ điểm đến mặt phẳng": [{
      answer: 3,
      vi: ["Trong hệ tọa độ tính bằng mét, đèn ở (3, 1, 5) cách mặt phẳng 2x − y + 2z − 6 = 0 bao nhiêu mét?", "Dùng độ dài pháp tuyến làm mẫu số.", "Khoảng cách là $|6-1+10-6|/\\sqrt{4+1+4}=9/3=3$ m."],
      en: ["In coordinates measured in metres, how far in metres is a light at (3, 1, 5) from the plane 2x − y + 2z − 6 = 0?", "Use the length of the normal as the denominator.", "The distance is $|6-1+10-6|/\\sqrt{4+1+4}=9/3=3$ m."],
    }, {
      answer: 12,
      vi: ["Mặt phẳng x + 2y − 2z = d cách gốc tọa độ 4 đơn vị. Tìm d dương.", "Chia d cho độ dài pháp tuyến.", "$d/\\sqrt{1+4+4}=4$ nên d = 12."],
      en: ["Plane x + 2y − 2z = d is 4 units from the origin. Find positive d.", "Divide d by the normal’s length.", "$d/\\sqrt{1+4+4}=4$ gives d = 12."],
    }],
    "Góc giữa hai mặt phẳng": [{
      answer: 60,
      vi: ["Hai tấm kính nằm trên các mặt phẳng x + y = 3 và y + z = 4. Góc giữa hai mặt phẳng bằng bao nhiêu độ?", "Tính côsin từ hai pháp tuyến.", "Các pháp tuyến (1, 1, 0) và (0, 1, 1) có tích vô hướng bằng 1 và cùng độ dài $\\sqrt{2}$. Côsin là 1/2 nên góc bằng 60°."],
      en: ["Two glass panes lie in the planes x + y = 3 and y + z = 4. What is the angle between the planes in degrees?", "Find the cosine using the two normals.", "Normals (1, 1, 0) and (0, 1, 1) have dot product 1 and each has length $\\sqrt{2}$. The cosine is 1/2, giving 60°."],
    }, {
      answer: 45,
      vi: ["Mặt mái x + z = 6 nghiêng bao nhiêu độ so với mặt sàn z = 0?", "So sánh pháp tuyến mái với trục đứng.", "Pháp tuyến (1, 0, 1) và (0, 0, 1) cho cosin $1/\\sqrt2$ nên góc là 45°."],
      en: ["How many degrees is roof x + z = 6 inclined to floor z = 0?", "Compare the roof normal to the vertical.", "Normals (1, 0, 1) and (0, 0, 1) give cosine $1/\\sqrt2$, hence 45°."],
    }],
    "Song song và vuông góc": [{
      answer: -5,
      vi: ["Hai vách nằm trên các mặt phẳng 2x + y + z = 1 và x + 3y + kz = 6. Tìm k để hai vách vuông góc.", "Đặt tích vô hướng của hai pháp tuyến bằng 0.", "Từ (2, 1, 1) và (1, 3, k) ta được 2 + 3 + k = 0 nên k = −5."],
      en: ["Two panels lie in the planes 2x + y + z = 1 and x + 3y + kz = 6. Find k so the panels are perpendicular.", "Set the dot product of the normals to zero.", "Using (2, 1, 1) and (1, 3, k) gives 2 + 3 + k = 0, so k = −5."],
    }, {
      answer: -6,
      vi: ["Hai vách x − 2y + 4z = 3 và 3x + ky + 12z = 5 song song. Tìm k.", "Hai pháp tuyến tỉ lệ.", "Hệ số x gấp ba nên k = 3 × (−2) = −6."],
      en: ["Walls x − 2y + 4z = 3 and 3x + ky + 12z = 5 are parallel. Find k.", "Their normals are proportional.", "The x-coefficient triples, so k = 3 × (−2) = −6."],
    }],
  },
  "Đường thẳng trong không gian": {
    "Phương trình đường thẳng": [{
      answer: 13,
      vi: ["Một tia đi từ (2, 5, 1) theo hướng (2, −1, 3). Tìm z khi tia đạt x = 10.", "Tìm tham số t từ x rồi thay vào z.", "Ta có x = 2 + 2t = 10 nên t = 4. Do đó z = 1 + 3 × 4 = 13."],
      en: ["A ray starts at (2, 5, 1) in direction (2, −1, 3). Find z when the ray reaches x = 10.", "Solve for the parameter t using x, then substitute into z.", "We have x = 2 + 2t = 10, so t = 4. Hence z = 1 + 3 × 4 = 13."],
    }, {
      answer: 7,
      vi: ["Đường cáp qua A(1, 1, 0) và B(3, 4, 2) được kéo dài đến x = 5. Khi đó y bằng bao nhiêu?", "Dùng vectơ AB làm chỉ phương.", "x = 1 + 2t = 5 cho t = 2 nên y = 1 + 3 × 2 = 7."],
      en: ["A cable line through A(1, 1, 0) and B(3, 4, 2) extends to x = 5. Find y there.", "Use AB as direction.", "x = 1 + 2t = 5 gives t = 2, so y = 1 + 3 × 2 = 7."],
    }],
    "Đường thẳng và mặt phẳng": [{
      answer: 3,
      vi: ["Một hạt có vị trí (1 + t, 2t, 2) sau t giây. Sau bao nhiêu giây hạt chạm mặt phẳng x + y + z = 12?", "Thế ba tọa độ theo t vào phương trình mặt phẳng.", "Ta có 1 + t + 2t + 2 = 12 nên 3t = 9 và t = 3 giây."],
      en: ["A particle is at (1 + t, 2t, 2) after t seconds. After how many seconds does it reach the plane x + y + z = 12?", "Insert the coordinates in terms of t into the plane equation.", "We get 1 + t + 2t + 2 = 12, so 3t = 9 and t = 3 seconds."],
    }, {
      answer: 5,
      vi: ["Tia đi từ (1, 2, 3) theo hướng (1, 0, −2). Tại giao điểm với z = −5, hoành độ bằng bao nhiêu?", "Tìm tham số từ z rồi thay vào x.", "3 − 2t = −5 cho t = 4. Vậy x = 1 + 4 = 5."],
      en: ["A ray starts at (1, 2, 3) in direction (1, 0, −2). Find x where it meets z = −5.", "Solve for the parameter using z, then evaluate x.", "3 − 2t = −5 gives t = 4. Thus x = 1 + 4 = 5."],
    }],
    "Hai đường thẳng": [{
      answer: 1,
      choices: { vi: ["Cắt nhau", "Chéo nhau", "Song song"], en: ["Intersecting", "Skew", "Parallel"] },
      vi: ["Hai đường ống có trục (t, 0, 1) và (0, s, 3) với t, s tùy ý. Hai trục có vị trí tương đối nào?", "So sánh hướng rồi kiểm tra tọa độ z của điểm chung giả định.", "Hai trục lần lượt theo hướng Ox và Oy nên không song song. Tọa độ z luôn khác nhau nên chúng không cắt nhau. Vậy chúng chéo nhau."],
      en: ["Two pipe axes are (t, 0, 1) and (0, s, 3) for all real t and s. How are the axes related?", "Compare the directions and check z for a possible common point.", "The axes run along the x and y directions, so they are not parallel. Their z coordinates always differ, so they cannot meet. They are skew."],
    }, {
      answer: 3,
      vi: ["Hai thanh nằm trên các đường (t, t, 1) và (s, 6 − s, 1). Tìm hoành độ giao điểm.", "Hai hoành độ bằng nhau nên t = s.", "Từ tung độ có t = 6 − t, suy ra x = t = 3."],
      en: ["Rods lie on lines (t, t, 1) and (s, 6 − s, 1). Find the intersection’s x-coordinate.", "Equal x-values give t = s.", "Matching y-values gives t = 6 − t, so x = t = 3."],
    }],
    "Góc giữa đường thẳng và mặt phẳng": [{
      answer: 30,
      vi: ["Dây cáp có vectơ chỉ phương $(\\sqrt{3},0,1)$. Góc giữa cáp và mặt phẳng z = 0 bằng bao nhiêu độ?", "Dùng sin của góc với mặt phẳng và pháp tuyến (0, 0, 1).", "Vectơ chỉ phương dài 2, pháp tuyến đơn vị có tích vô hướng với nó bằng 1. Vậy sin của góc là 1/2, suy ra góc bằng 30°."],
      en: ["A cable has direction vector $(\\sqrt{3},0,1)$. Find its angle with the plane z = 0 in degrees.", "Use the sine of the line–plane angle and the normal (0, 0, 1).", "The direction vector has length 2 and its dot product with the unit normal is 1. The sine is 1/2, giving 30°."],
    }, {
      answer: 3 / 5,
      vi: ["Thanh có hướng (4, 0, 3). Tính sin của góc giữa thanh và mặt sàn Oxy.", "Chia độ lớn thành phần đứng cho độ dài.", "Sin bằng $3/\\sqrt{16+9}=3/5$."],
      en: ["A rod has direction (4, 0, 3). Find the sine of its angle with the xy-plane.", "Divide the vertical component’s magnitude by length.", "The sine is $3/\\sqrt{16+9}=3/5$."],
    }],
    "Hình chiếu vuông góc của điểm lên mặt phẳng": [{
      answer: 3,
      vi: ["Chiếu vuông góc M(5, 3, 2) lên mặt phẳng x + y = 4 được điểm H. Tìm hoành độ H.", "Đi qua M theo hướng pháp tuyến (1, 1, 0) đến khi gặp mặt phẳng.", "Viết H(5 + t, 3 + t, 2). Từ 8 + 2t = 4 được t = −2 nên hoành độ H là 5 − 2 = 3."],
      en: ["Project M(5, 3, 2) orthogonally onto x + y = 4 to get H. Find the x coordinate of H.", "Move from M along the normal (1, 1, 0) until you reach the plane.", "Write H as (5 + t, 3 + t, 2). From 8 + 2t = 4 we get t = −2, so the x coordinate is 5 − 2 = 3."],
    }, {
      answer: 3,
      vi: ["Chiếu (5, 3, 1) vuông góc lên 2x − 2y + z + 4 = 0. Tìm hoành độ hình chiếu.", "Trừ một bội của pháp tuyến (2, −2, 1).", "Hệ số là (10 − 6 + 1 + 4)/9 = 1. Hoành độ là 5 − 2 = 3."],
      en: ["Project (5, 3, 1) orthogonally onto 2x − 2y + z + 4 = 0. Find the projected x-coordinate.", "Subtract a multiple of (2, −2, 1).", "The multiplier is (10 − 6 + 1 + 4)/9 = 1. Thus x = 5 − 2 = 3."],
    }],
  },
  "Mặt cầu": {
    "Phương trình mặt cầu": [{
      answer: 7,
      vi: ["Mặt cầu tâm (1, 2, 3) có bán kính 5. Tìm tọa độ z lớn hơn của hai điểm trên mặt cầu có x = 4 và y = 2.", "Thế x và y vào phương trình tâm và bán kính.", "Ta được $3^2+0^2+(z-3)^2=25$ nên $z=3\\pm4$. Giá trị lớn hơn là 7."],
      en: ["A sphere has centre (1, 2, 3) and radius 5. Find the larger z coordinate on the sphere where x = 4 and y = 2.", "Substitute x and y into the centre–radius equation.", "We get $3^2+0^2+(z-3)^2=25$, so $z=3\\pm4$. The larger value is 7."],
    }, {
      answer: 6,
      vi: ["Một tín hiệu phát từ (−1, 0, 2) có mặt sóng cầu đi qua (1, 4, 6), đơn vị mét. Bán kính bằng bao nhiêu mét?", "Tính khoảng cách từ nguồn đến điểm trên mặt sóng.", "$R=\\sqrt{2^2+4^2+4^2}=6$ m."],
      en: ["A spherical wave centered at (−1, 0, 2) reaches (1, 4, 6), in meters. Find its radius in meters.", "Measure from source to wavefront.", "$R=\\sqrt{2^2+4^2+4^2}=6$ m."],
    }],
    "Dạng khai triển": [{
      answer: 6,
      vi: ["Vỏ bóng có phương trình x² + y² + z² − 2x + 4y − 6z − 22 = 0. Tìm bán kính.", "Hoàn thành ba bình phương để đưa về dạng chuẩn.", "Ta được $(x-1)^2+(y+2)^2+(z-3)^2=22+1+4+9=36$. Bán kính là 6."],
      en: ["A ball's surface satisfies x² + y² + z² − 2x + 4y − 6z − 22 = 0. Find the radius.", "Complete the square for each of the three variables.", "This gives $(x-1)^2+(y+2)^2+(z-3)^2=22+1+4+9=36$. The radius is 6."],
    }, {
      answer: -8,
      vi: ["Mặt cầu tâm (1, −2, 4) có phương trình khai triển $x^2+y^2+z^2+ax+by+cz+d=0$. Tìm c.", "Khai triển bình phương chứa z.", "$(z-4)^2=z^2-8z+16$ nên c = −8."],
      en: ["A sphere centered at (1, −2, 4) has equation $x^2+y^2+z^2+ax+by+cz+d=0$. Find c.", "Expand the square in z.", "$(z-4)^2=z^2-8z+16$, so c = −8."],
    }],
    "Mặt phẳng và mặt cầu": [{
      answer: 12,
      vi: ["Một khối cầu bán kính 13 cm bị cắt bởi mặt phẳng cách tâm 5 cm. Tìm bán kính thiết diện theo cm.", "Nối tâm cầu với tâm thiết diện và một điểm trên đường tròn giao tuyến.", "Ba điểm tạo tam giác vuông có cạnh huyền 13 cm. Bán kính thiết diện là $\\sqrt{13^2-5^2}=12$ cm."],
      en: ["A plane cuts a ball of radius 13 cm at a distance of 5 cm from its centre. Find the radius of the cross section in cm.", "Join the ball's centre, the section's centre and a point on the rim.", "They form a right triangle with hypotenuse 13 cm. The section radius is $\\sqrt{13^2-5^2}=12$ cm."],
    }, {
      answer: 8,
      vi: ["Cắt quả cầu bán kính 10 cm được đường tròn đường kính 12 cm. Mặt cắt cách tâm bao nhiêu cm?", "Lấy nửa đường kính thiết diện.", "Khoảng cách là $\\sqrt{10^2-6^2}=8$ cm."],
      en: ["A plane cuts a sphere of radius 10 cm in a circle of diameter 12 cm. How far is the plane from the center in cm?", "Halve the section diameter.", "The distance is $\\sqrt{10^2-6^2}=8$ cm."],
    }],
    "Viết phương trình mặt cầu": [{
      answer: 29,
      vi: ["Mặt cầu có đường kính với hai đầu A(1, −2, 0) và B(5, 4, 8). Khi viết phương trình dạng tâm và bán kính, vế phải $R^2$ bằng bao nhiêu?", "Bình phương bán kính bằng một phần tư bình phương đường kính.", "Trung điểm là (3, 1, 4). Từ đó phương trình là $(x-3)^2+(y-1)^2+(z-4)^2=2^2+3^2+4^2=29$."],
      en: ["A sphere has diameter endpoints A(1, −2, 0) and B(5, 4, 8). In its centre–radius equation, what is the right side $R^2$?", "The squared radius is one quarter of the squared diameter.", "The midpoint is (3, 1, 4). This gives $(x-3)^2+(y-1)^2+(z-4)^2=2^2+3^2+4^2=29$."],
    }, {
      answer: 16,
      vi: ["Mặt cầu tâm (2, −3, 5) tiếp xúc mặt phẳng z = 1. Vế phải của phương trình dạng tâm và bán kính bằng bao nhiêu?", "Bán kính là khoảng cách tới mặt phẳng.", "R = 5 − 1 = 4 nên vế phải là $R^2=16$."],
      en: ["A sphere centered at (2, −3, 5) touches z = 1. Find the right side of its standard center-radius equation.", "Radius equals distance to the plane.", "R = 5 − 1 = 4, so the right side is $R^2=16$."],
    }],
  },
};

export default bank;
