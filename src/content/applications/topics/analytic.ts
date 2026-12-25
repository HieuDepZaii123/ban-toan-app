import type { Applications } from "../types.ts";

const bank: Applications = {
  "Đường thẳng trong mặt phẳng": {
    "Pháp tuyến và chỉ phương": {
      answer: 6,
      vi: ["Một đường ray có phương trình 3x − 2y + 7 = 0. Nếu (4, k) là vectơ chỉ phương thì k bằng bao nhiêu?", "Dùng hai hệ số của x và y làm tọa độ pháp tuyến.", "Pháp tuyến (3, −2) vuông góc với (4, k) nên 12 − 2k = 0. Vậy k = 6."],
      en: ["A rail follows 3x − 2y + 7 = 0. If (4, k) is a direction vector, what is k?", "Read a normal vector from the coefficients of x and y.", "The normal (3, −2) is perpendicular to (4, k), so 12 − 2k = 0 and k = 6."],
    },
    "Các dạng phương trình": {
      answer: 11,
      vi: ["Một tuyến cáp thẳng đi qua (2, −1) và có vectơ chỉ phương (2, 3). Tìm y trên tuyến khi x = 10.", "Viết x và y theo cùng tham số t.", "Từ x = 2 + 2t = 10 suy ra t = 4. Khi đó y = −1 + 3 × 4 = 11."],
      en: ["A straight cable runs through (2, −1) in direction (2, 3). Find y on the cable when x = 10.", "Express x and y using the same parameter t.", "From x = 2 + 2t = 10 we get t = 4. Then y = −1 + 3 × 4 = 11."],
    },
    "Khoảng cách từ điểm đến đường thẳng": {
      answer: 4,
      vi: ["Trên bản đồ tính bằng km, trạm (2, 5) cách đường thẳng 3x + 4y − 6 = 0 ít nhất bao nhiêu km?", "Chia trị tuyệt đối của vế trái tại trạm cho độ dài pháp tuyến.", "Khoảng cách là $|3\\times2+4\\times5-6|/\\sqrt{3^2+4^2}=20/5=4$ km."],
      en: ["On a map in kilometres, what is the shortest distance in km from station (2, 5) to the road 3x + 4y − 6 = 0?", "Divide the absolute value of the left side at the station by the normal's length.", "The distance is $|3\\times2+4\\times5-6|/\\sqrt{3^2+4^2}=20/5=4$ km."],
    },
    "Vị trí tương đối của hai đường thẳng": {
      answer: -6,
      vi: ["Tìm k để hai vạch 2x − 3y = 5 và 4x + ky = 7 song song và phân biệt.", "Cho hai pháp tuyến cùng phương rồi kiểm tra hằng số.", "Điều kiện 2k + 12 = 0 cho k = −6. Vế phải 7 khác 2 × 5 nên hai đường phân biệt."],
      en: ["Find k so the lines 2x − 3y = 5 and 4x + ky = 7 are distinct and parallel.", "Make the normals parallel, then check the constants.", "The condition 2k + 12 = 0 gives k = −6. Since 7 differs from 2 × 5, the lines are distinct."],
    },
    "Góc giữa hai đường thẳng": {
      answer: 45,
      vi: ["Hai đường may nằm trên x = 3 và −x + y = 2. Tìm góc nhọn giữa chúng theo độ.", "Lấy trị tuyệt đối của tích vô hướng hai pháp tuyến.", "Pháp tuyến (1, 0) và (−1, 1) cho $\\cos\\varphi=|-1|/\\sqrt{2}=\\sqrt{2}/2$. Góc bằng 45°."],
      en: ["Two seams lie on x = 3 and −x + y = 2. Find the acute angle between them in degrees.", "Take the absolute value of the dot product of the normals.", "Normals (1, 0) and (−1, 1) give $\\cos\\varphi=|-1|/\\sqrt{2}=\\sqrt{2}/2$. The angle is 45°."],
    },
  },
  "Đường tròn": {
    "Phương trình đường tròn": {
      answer: 6,
      vi: ["Một đường chạy tròn tâm (2, −1), bán kính 5, cắt đường y = 2 ở hai điểm. Tìm hoành độ lớn hơn.", "Thế y = 2 vào phương trình đường tròn rồi chọn nghiệm bên phải tâm.", "Ta có $(x-2)^2+3^2=25$ nên $x=2\\pm4$. Hoành độ lớn hơn là 6."],
      en: ["A circular track with centre (2, −1) and radius 5 crosses y = 2 twice. Find the larger x coordinate.", "Substitute y = 2 into the circle equation and choose the root to the right of the centre.", "We have $(x-2)^2+3^2=25$, so $x=2\\pm4$. The larger x coordinate is 6."],
    },
    "Dạng khai triển": {
      answer: 7,
      vi: ["Đường biên một hồ tròn có phương trình x² + y² − 6x + 4y − 36 = 0. Tìm bán kính.", "Hoàn thành bình phương theo x và y.", "Viết lại được $(x-3)^2+(y+2)^2=36+9+4=49$. Bán kính là $\\sqrt{49}=7$."],
      en: ["The edge of a circular pond satisfies x² + y² − 6x + 4y − 36 = 0. Find its radius.", "Complete the square in x and y.", "Rearranging gives $(x-3)^2+(y+2)^2=36+9+4=49$. The radius is $\\sqrt{49}=7$."],
    },
    "Vị trí tương đối": {
      answer: 2,
      vi: ["Một đường tròn tâm (1, 2) có bán kính 3. Đường 3x + 4y − 1 = 0 có bao nhiêu điểm chung với đường tròn?", "So sánh khoảng cách từ tâm đến đường thẳng với bán kính.", "Khoảng cách là |3 + 8 − 1|/5 = 2. Vì 2 < 3 nên đường thẳng cắt đường tròn tại 2 điểm."],
      en: ["A circle has centre (1, 2) and radius 3. How many points does it share with 3x + 4y − 1 = 0?", "Compare the centre's distance from the line with the radius.", "The distance is |3 + 8 − 1|/5 = 2. Since 2 < 3, the line meets the circle at 2 points."],
    },
    "Tiếp tuyến tại một điểm của đường tròn": {
      answer: 9,
      vi: ["Tiếp tuyến của đường tròn tâm I(1, 2) tại M(4, 6) cắt trục Oy ở tung độ nào?", "Dùng vectơ từ tâm tới M làm pháp tuyến tiếp tuyến.", "Pháp tuyến là (3, 4) nên tiếp tuyến có phương trình 3(x − 4) + 4(y − 6) = 0. Cho x = 0 được y = 9."],
      en: ["The tangent to a circle with centre I(1, 2) at M(4, 6) meets the y axis at what y coordinate?", "Use the radius vector from I to M as a normal to the tangent.", "The normal is (3, 4), so the tangent satisfies 3(x − 4) + 4(y − 6) = 0. Setting x = 0 gives y = 9."],
    },
  },
  "Hệ tọa độ trong không gian": {
    "Hệ trục tọa độ ba chiều": {
      answer: -3,
      vi: ["Trong hệ Oxyz có trục Oz hướng lên, tàu lặn ở (4, −1, 2) đi thẳng xuống 5 đơn vị. Tọa độ z mới là bao nhiêu?", "Đi xuống làm giảm thành phần theo Oz.", "Vectơ dịch chuyển là (0, 0, −5). Tọa độ z mới bằng 2 − 5 = −3."],
      en: ["In a 3D frame with the z axis pointing up, a submersible at (4, −1, 2) descends 5 units vertically. What is its new z coordinate?", "Moving down decreases the z component.", "The displacement is (0, 0, −5). The new z coordinate is 2 − 5 = −3."],
    },
    "Khoảng cách, trung điểm": {
      answer: 7,
      vi: ["Một cảm biến đặt ở trung điểm dây thẳng nối A(1, 0, −2) và B(5, 6, 10). Cảm biến cách A bao nhiêu đơn vị?", "Tính độ dài dây trong không gian rồi chia đôi.", "Ta có $AB=\\sqrt{4^2+6^2+12^2}=14$. Khoảng cách cần tìm là 14/2 = 7."],
      en: ["A sensor sits at the midpoint of a straight wire joining A(1, 0, −2) and B(5, 6, 10). How far is it from A in coordinate units?", "Find the wire's length in space and halve it.", "We have $AB=\\sqrt{4^2+6^2+12^2}=14$. The distance is 14/2 = 7."],
    },
    "Tích có hướng": {
      answer: -11,
      vi: ["Hai cạnh tấm kim loại có vectơ $\\vec u=(2,3,1)$ và $\\vec v=(3,-1,2)$. Tìm thành phần z của pháp tuyến $\\vec u\\times\\vec v$.", "Dùng hai thành phần đầu của mỗi vectơ và giữ đúng thứ tự.", "Thành phần z là $u_xv_y-u_yv_x=2(-1)-3\\times3=-11$."],
      en: ["Two edges of a metal sheet have vectors $\\vec u=(2,3,1)$ and $\\vec v=(3,-1,2)$. Find the z component of the normal $\\vec u\\times\\vec v$.", "Use the first two components of each vector in the given order.", "The z component is $u_xv_y-u_yv_x=2(-1)-3\\times3=-11$."],
    },
  },
  "Mặt phẳng": {
    "Phương trình mặt phẳng": {
      answer: -9,
      vi: ["Mặt phẳng 2x − y + 3z + D = 0 đi qua chốt (1, −1, 2). Tìm D.", "Thế cả ba tọa độ của chốt vào phương trình.", "Ta có 2 + 1 + 6 + D = 0 nên D = −9."],
      en: ["The plane 2x − y + 3z + D = 0 passes through a pin at (1, −1, 2). Find D.", "Substitute all three pin coordinates into the equation.", "We get 2 + 1 + 6 + D = 0, so D = −9."],
    },
    "Mặt phẳng qua ba điểm": {
      answer: 7,
      vi: ["Mặt bàn đi qua A(0, 0, 1), B(1, 0, 2) và C(0, 1, 3). Tại x = 2, y = 2, mặt phẳng này có z bằng bao nhiêu?", "Lấy tích có hướng của hai vectơ từ A đến B và C.", "Tích có hướng của (1, 0, 1) và (0, 1, 2) là (−1, −2, 1). Qua A ta có z = x + 2y + 1 nên z = 2 + 4 + 1 = 7."],
      en: ["A tabletop passes through A(0, 0, 1), B(1, 0, 2) and C(0, 1, 3). What is z on this plane at x = 2, y = 2?", "Take the cross product of the vectors from A to B and C.", "The cross product of (1, 0, 1) and (0, 1, 2) is (−1, −2, 1). Through A this gives z = x + 2y + 1, so z = 2 + 4 + 1 = 7."],
    },
    "Khoảng cách từ điểm đến mặt phẳng": {
      answer: 3,
      vi: ["Trong hệ tọa độ tính bằng mét, đèn ở (3, 1, 5) cách mặt phẳng 2x − y + 2z − 6 = 0 bao nhiêu mét?", "Dùng độ dài pháp tuyến làm mẫu số.", "Khoảng cách là $|6-1+10-6|/\\sqrt{4+1+4}=9/3=3$ m."],
      en: ["In coordinates measured in metres, how far in metres is a light at (3, 1, 5) from the plane 2x − y + 2z − 6 = 0?", "Use the length of the normal as the denominator.", "The distance is $|6-1+10-6|/\\sqrt{4+1+4}=9/3=3$ m."],
    },
    "Góc giữa hai mặt phẳng": {
      answer: 60,
      vi: ["Hai tấm kính nằm trên các mặt phẳng x + y = 3 và y + z = 4. Góc giữa hai mặt phẳng bằng bao nhiêu độ?", "Tính côsin từ hai pháp tuyến.", "Các pháp tuyến (1, 1, 0) và (0, 1, 1) có tích vô hướng bằng 1 và cùng độ dài $\\sqrt{2}$. Côsin là 1/2 nên góc bằng 60°."],
      en: ["Two glass panes lie in the planes x + y = 3 and y + z = 4. What is the angle between the planes in degrees?", "Find the cosine using the two normals.", "Normals (1, 1, 0) and (0, 1, 1) have dot product 1 and each has length $\\sqrt{2}$. The cosine is 1/2, giving 60°."],
    },
    "Song song và vuông góc": {
      answer: -5,
      vi: ["Hai vách nằm trên các mặt phẳng 2x + y + z = 1 và x + 3y + kz = 6. Tìm k để hai vách vuông góc.", "Đặt tích vô hướng của hai pháp tuyến bằng 0.", "Từ (2, 1, 1) và (1, 3, k) ta được 2 + 3 + k = 0 nên k = −5."],
      en: ["Two panels lie in the planes 2x + y + z = 1 and x + 3y + kz = 6. Find k so the panels are perpendicular.", "Set the dot product of the normals to zero.", "Using (2, 1, 1) and (1, 3, k) gives 2 + 3 + k = 0, so k = −5."],
    },
  },
  "Đường thẳng trong không gian": {
    "Phương trình đường thẳng": {
      answer: 13,
      vi: ["Một tia đi từ (2, 5, 1) theo hướng (2, −1, 3). Tìm z khi tia đạt x = 10.", "Tìm tham số t từ x rồi thay vào z.", "Ta có x = 2 + 2t = 10 nên t = 4. Do đó z = 1 + 3 × 4 = 13."],
      en: ["A ray starts at (2, 5, 1) in direction (2, −1, 3). Find z when the ray reaches x = 10.", "Solve for the parameter t using x, then substitute into z.", "We have x = 2 + 2t = 10, so t = 4. Hence z = 1 + 3 × 4 = 13."],
    },
    "Đường thẳng và mặt phẳng": {
      answer: 3,
      vi: ["Một hạt có vị trí (1 + t, 2t, 2) sau t giây. Sau bao nhiêu giây hạt chạm mặt phẳng x + y + z = 12?", "Thế ba tọa độ theo t vào phương trình mặt phẳng.", "Ta có 1 + t + 2t + 2 = 12 nên 3t = 9 và t = 3 giây."],
      en: ["A particle is at (1 + t, 2t, 2) after t seconds. After how many seconds does it reach the plane x + y + z = 12?", "Insert the coordinates in terms of t into the plane equation.", "We get 1 + t + 2t + 2 = 12, so 3t = 9 and t = 3 seconds."],
    },
    "Hai đường thẳng": {
      answer: 1,
      choices: { vi: ["Cắt nhau", "Chéo nhau", "Song song"], en: ["Intersecting", "Skew", "Parallel"] },
      vi: ["Hai đường ống có trục (t, 0, 1) và (0, s, 3) với t, s tùy ý. Hai trục có vị trí tương đối nào?", "So sánh hướng rồi kiểm tra tọa độ z của điểm chung giả định.", "Hai trục lần lượt theo hướng Ox và Oy nên không song song. Tọa độ z luôn khác nhau nên chúng không cắt nhau. Vậy chúng chéo nhau."],
      en: ["Two pipe axes are (t, 0, 1) and (0, s, 3) for all real t and s. How are the axes related?", "Compare the directions and check z for a possible common point.", "The axes run along the x and y directions, so they are not parallel. Their z coordinates always differ, so they cannot meet. They are skew."],
    },
    "Góc giữa đường thẳng và mặt phẳng": {
      answer: 30,
      vi: ["Dây cáp có vectơ chỉ phương $(\\sqrt{3},0,1)$. Góc giữa cáp và mặt phẳng z = 0 bằng bao nhiêu độ?", "Dùng sin của góc với mặt phẳng và pháp tuyến (0, 0, 1).", "Vectơ chỉ phương dài 2, pháp tuyến đơn vị có tích vô hướng với nó bằng 1. Vậy sin của góc là 1/2, suy ra góc bằng 30°."],
      en: ["A cable has direction vector $(\\sqrt{3},0,1)$. Find its angle with the plane z = 0 in degrees.", "Use the sine of the line–plane angle and the normal (0, 0, 1).", "The direction vector has length 2 and its dot product with the unit normal is 1. The sine is 1/2, giving 30°."],
    },
    "Hình chiếu vuông góc của điểm lên mặt phẳng": {
      answer: 3,
      vi: ["Chiếu vuông góc M(5, 3, 2) lên mặt phẳng x + y = 4 được điểm H. Tìm hoành độ H.", "Đi qua M theo hướng pháp tuyến (1, 1, 0) đến khi gặp mặt phẳng.", "Viết H(5 + t, 3 + t, 2). Từ 8 + 2t = 4 được t = −2 nên hoành độ H là 5 − 2 = 3."],
      en: ["Project M(5, 3, 2) orthogonally onto x + y = 4 to get H. Find the x coordinate of H.", "Move from M along the normal (1, 1, 0) until you reach the plane.", "Write H as (5 + t, 3 + t, 2). From 8 + 2t = 4 we get t = −2, so the x coordinate is 5 − 2 = 3."],
    },
  },
  "Mặt cầu": {
    "Phương trình mặt cầu": {
      answer: 7,
      vi: ["Mặt cầu tâm (1, 2, 3) có bán kính 5. Tìm tọa độ z lớn hơn của hai điểm trên mặt cầu có x = 4 và y = 2.", "Thế x và y vào phương trình tâm và bán kính.", "Ta được $3^2+0^2+(z-3)^2=25$ nên $z=3\\pm4$. Giá trị lớn hơn là 7."],
      en: ["A sphere has centre (1, 2, 3) and radius 5. Find the larger z coordinate on the sphere where x = 4 and y = 2.", "Substitute x and y into the centre–radius equation.", "We get $3^2+0^2+(z-3)^2=25$, so $z=3\\pm4$. The larger value is 7."],
    },
    "Dạng khai triển": {
      answer: 6,
      vi: ["Vỏ bóng có phương trình x² + y² + z² − 2x + 4y − 6z − 22 = 0. Tìm bán kính.", "Hoàn thành ba bình phương để đưa về dạng chuẩn.", "Ta được $(x-1)^2+(y+2)^2+(z-3)^2=22+1+4+9=36$. Bán kính là 6."],
      en: ["A ball's surface satisfies x² + y² + z² − 2x + 4y − 6z − 22 = 0. Find the radius.", "Complete the square for each of the three variables.", "This gives $(x-1)^2+(y+2)^2+(z-3)^2=22+1+4+9=36$. The radius is 6."],
    },
    "Mặt phẳng và mặt cầu": {
      answer: 12,
      vi: ["Một khối cầu bán kính 13 cm bị cắt bởi mặt phẳng cách tâm 5 cm. Tìm bán kính thiết diện theo cm.", "Nối tâm cầu với tâm thiết diện và một điểm trên đường tròn giao tuyến.", "Ba điểm tạo tam giác vuông có cạnh huyền 13 cm. Bán kính thiết diện là $\\sqrt{13^2-5^2}=12$ cm."],
      en: ["A plane cuts a ball of radius 13 cm at a distance of 5 cm from its centre. Find the radius of the cross section in cm.", "Join the ball's centre, the section's centre and a point on the rim.", "They form a right triangle with hypotenuse 13 cm. The section radius is $\\sqrt{13^2-5^2}=12$ cm."],
    },
    "Viết phương trình mặt cầu": {
      answer: 29,
      vi: ["Mặt cầu có đường kính với hai đầu A(1, −2, 0) và B(5, 4, 8). Khi viết phương trình dạng tâm và bán kính, vế phải $R^2$ bằng bao nhiêu?", "Bình phương bán kính bằng một phần tư bình phương đường kính.", "Trung điểm là (3, 1, 4). Từ đó phương trình là $(x-3)^2+(y-1)^2+(z-4)^2=2^2+3^2+4^2=29$."],
      en: ["A sphere has diameter endpoints A(1, −2, 0) and B(5, 4, 8). In its centre–radius equation, what is the right side $R^2$?", "The squared radius is one quarter of the squared diameter.", "The midpoint is (3, 1, 4). This gives $(x-3)^2+(y-1)^2+(z-4)^2=2^2+3^2+4^2=29$."],
    },
  },
};

export default bank;
