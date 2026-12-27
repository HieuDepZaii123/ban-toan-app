import type { Applications } from "../types.ts";

const bank: Applications = {
  "Tam giác và các đường đặc biệt": {
    "Góc và cạnh": {
      answer: 15,
      vi: ["Hai que dài 7 cm và 9 cm. Que thứ ba dài một số nguyên cm. Độ dài lớn nhất của que này để ghép được tam giác là bao nhiêu cm?", "Dùng bất đẳng thức tam giác với dấu bất đẳng thức nghiêm ngặt.", "Độ dài x phải thỏa 2 < x < 16. Số nguyên lớn nhất trong khoảng này là 15."],
      en: ["Two sticks are 7 cm and 9 cm long. A third has a whole number of centimetres. What is its greatest possible length in cm if the sticks form a triangle?", "Use strict inequalities for the third side.", "Its length x must satisfy 2 < x < 16. The greatest integer in this interval is 15."],
    },
    "Bốn điểm đặc biệt": {
      answer: 2,
      choices: { vi: ["Trọng tâm", "Tâm đường tròn nội tiếp", "Tâm đường tròn ngoại tiếp"], en: ["Centroid", "Incentre", "Circumcentre"] },
      vi: ["Cần đặt vòi phun cách đều ba góc của một sân tam giác nhọn. Nên chọn điểm nào?", "Các điểm cách đều hai đỉnh nằm trên đường trung trực của cạnh nối chúng.", "Giao điểm các đường trung trực cách đều cả ba đỉnh. Đó là tâm đường tròn ngoại tiếp, nằm trong tam giác nhọn."],
      en: ["A sprinkler must be equally far from all three corners of an acute triangular lawn. Where should it go?", "Points equally far from two vertices lie on their perpendicular bisector.", "The perpendicular bisectors meet at a point equally far from all vertices. This circumcentre lies inside an acute triangle."],
    },
    "Trọng tâm": {
      answer: 12,
      vi: ["Tấm bìa tam giác đồng chất có trung tuyến AM dài 18 cm. Điểm cân bằng G cách đỉnh A bao nhiêu cm?", "G là trọng tâm, chia AM theo tỉ lệ 2 trên 1 kể từ A.", "Đoạn AG chiếm hai trong ba phần bằng nhau của AM nên AG = 18 × 2/3 = 12 cm."],
      en: ["A uniform triangular card has a median AM of length 18 cm. How many cm from vertex A is its balance point G?", "G is the centroid. It divides AM into two parts in the ratio 2 to 1 from A.", "AG spans two of three equal parts of AM, so AG = 18 × 2/3 = 12 cm."],
    },
    "Định lí Pythagore": {
      answer: 8,
      vi: ["Một thang dài 10 m tựa vào tường thẳng đứng. Chân thang trên nền ngang cách tường 6 m. Đầu thang cao bao nhiêu mét?", "Thang là cạnh huyền của một tam giác vuông.", "Theo định lí Pythagore, độ cao là $\\sqrt{10^2-6^2}=\\sqrt{64}=8$ m."],
      en: ["A 10 m ladder rests against a vertical wall. Its foot is 6 m from the wall on level ground. How high up the wall does it reach in metres?", "The ladder is the hypotenuse of a right triangle.", "By the Pythagorean theorem the height is $\\sqrt{10^2-6^2}=\\sqrt{64}=8$ m."],
    },
    "Hệ thức trong tam giác vuông": {
      answer: 4.8,
      vi: ["Một tấm gỗ hình tam giác vuông có hai cạnh góc vuông dài 6 dm và 8 dm. Đường cao đến cạnh huyền dài bao nhiêu dm?", "Tính cạnh huyền rồi viết diện tích theo hai cách.", "Cạnh huyền dài $\\sqrt{6^2+8^2}=10$ dm. Từ 10h = 6 × 8 được h = 4,8 dm."],
      en: ["A right triangular board has legs of 6 dm and 8 dm. Find the altitude to the hypotenuse in dm.", "Find the hypotenuse and write the area in two ways.", "The hypotenuse is $\\sqrt{6^2+8^2}=10$ dm. From 10h = 6 × 8 we get h = 4.8 dm."],
    },
    "Tam giác đồng dạng": {
      answer: 54,
      vi: ["Một biểu tượng tam giác có diện tích 24 cm². Khi phóng to đồng dạng, một cạnh tăng từ 6 cm lên 9 cm. Diện tích mới bằng bao nhiêu cm²?", "Bình phương tỉ số độ dài hai cạnh tương ứng.", "Tỉ số đồng dạng là 9/6 = 3/2. Diện tích mới là $24(3/2)^2=54$ cm²."],
      en: ["A triangular logo has area 24 cm². A proportional enlargement changes one side from 6 cm to 9 cm. What is the new area in cm²?", "Square the ratio of the corresponding side lengths.", "The scale factor is 9/6 = 3/2. The new area is $24(3/2)^2=54$ cm²."],
    },
  },
  "Hệ thức lượng và diện tích tam giác": {
    "Định lí cosin và định lí sin": {
      answer: 7,
      vi: ["Từ một trạm, hai lối thẳng dài 5 km và 8 km tạo góc 60°. Hai đầu còn lại cách nhau bao nhiêu km?", "Dùng định lí cosin với hai cạnh kề góc đã biết.", "Bình phương khoảng cách là 5² + 8² − 2 × 5 × 8 × cos 60° = 49. Khoảng cách là 7 km."],
      en: ["Two straight paths of 5 km and 8 km leave a station at an angle of 60°. How far apart are their far ends in km?", "Apply the cosine rule to the two sides enclosing the known angle.", "The squared distance is 5² + 8² − 2 × 5 × 8 × cos 60° = 49. The distance is 7 km."],
    },
    "Các công thức diện tích": {
      answer: 30,
      vi: ["Hai cạnh của luống hoa tam giác dài 10 m và 12 m, xen giữa là góc 30°. Diện tích luống hoa bằng bao nhiêu m²?", "Dùng nửa tích hai cạnh nhân với sin góc xen giữa.", "Diện tích là 10 × 12 × sin 30° / 2 = 120 × 1/2 × 1/2 = 30 m²."],
      en: ["Two sides of a triangular flower bed measure 10 m and 12 m with an included angle of 30°. Find its area in m².", "Multiply half the product of the sides by the sine of the included angle.", "The area is 10 × 12 × sin 30° / 2 = 120 × 1/2 × 1/2 = 30 m²."],
    },
    "Công thức Heron": {
      answer: 84,
      vi: ["Một thửa đất tam giác có ba cạnh 13 m, 14 m và 15 m. Tính diện tích theo m².", "Tìm nửa chu vi trước khi dùng công thức Heron.", "Nửa chu vi là (13 + 14 + 15)/2 = 21 m. Diện tích là $\\sqrt{21\\times8\\times7\\times6}=84$ m²."],
      en: ["A triangular plot has sides of 13 m, 14 m and 15 m. Find its area in m².", "Find the semiperimeter before applying Heron's formula.", "The semiperimeter is (13 + 14 + 15)/2 = 21 m. The area is $\\sqrt{21\\times8\\times7\\times6}=84$ m²."],
    },
    "Độ dài đường trung tuyến": {
      answer: 6,
      vi: ["Một khung tam giác ABC có AB = 7 cm, AC = 11 cm, BC = 14 cm. Thanh nối A với trung điểm BC dài bao nhiêu cm?", "Trong công thức trung tuyến, cạnh đối diện A là BC.", "Bình phương trung tuyến là $(2\\times7^2+2\\times11^2-14^2)/4=36$. Thanh dài 6 cm."],
      en: ["A triangular frame ABC has AB = 7 cm, AC = 11 cm and BC = 14 cm. How long in cm is a brace from A to the midpoint of BC?", "In the median formula, the side opposite A is BC.", "The squared median is $(2\\times7^2+2\\times11^2-14^2)/4=36$. The brace is 6 cm."],
    },
    "Giải tam giác": {
      answer: 18,
      vi: ["Tam giác ABC trên bản đồ có góc A bằng 30°, góc B bằng 60° và BC = 9 cm. Tính AB theo cm.", "Tìm góc C rồi ghép AB với góc đối diện trong định lí sin.", "Góc C bằng 180° − 30° − 60° = 90°. Do đó AB = 9 × sin 90° / sin 30° = 18 cm."],
      en: ["On a map, triangle ABC has angles A = 30° and B = 60° with BC = 9 cm. Find AB in cm.", "Find angle C, then pair AB with its opposite angle in the sine rule.", "Angle C is 180° − 30° − 60° = 90°. Thus AB = 9 × sin 90° / sin 30° = 18 cm."],
    },
  },
  "Tứ giác, đường tròn và đa giác": {
    "Diện tích các tứ giác": {
      answer: 66,
      vi: ["Một sân hình thang có hai đáy dài 8 m và 14 m, cách nhau 6 m. Diện tích sân bằng bao nhiêu m²?", "Lấy trung bình cộng hai đáy rồi nhân với chiều cao.", "Chiều cao là 6 m nên diện tích bằng (8 + 14) × 6 / 2 = 66 m²."],
      en: ["A trapezoidal yard has parallel sides of 8 m and 14 m spaced 6 m apart. What is its area in m²?", "Multiply the mean of the parallel side lengths by the height.", "The height is 6 m, so the area is (8 + 14) × 6 / 2 = 66 m²."],
    },
    "Đường tròn và hình quạt": {
      answer: 27,
      vi: ["Vòi tưới quét một hình quạt bán kính 6 m, góc ở tâm 1,5 radian. Diện tích được tưới bằng bao nhiêu m²?", "Góc đã tính bằng radian nên có thể dùng trực tiếp công thức diện tích hình quạt.", "Diện tích là $\\frac12\\times6^2\\times1{,}5=27$ m²."],
      en: ["A sprinkler sweeps a sector of radius 6 m through 1.5 radians. Find the area watered in m².", "The angle is already in radians, so use the sector area formula directly.", "The area is $\\frac12\\times6^2\\times1.5=27$ m²."],
    },
    "Tam giác đều": {
      answer: 6,
      vi: ["Biển báo tam giác đều có cạnh $4\\sqrt{3}$ dm. Biển cao bao nhiêu dm khi một cạnh nằm ngang?", "Đường cao chia đáy thành hai phần bằng nhau.", "Chiều cao tam giác đều bằng $\\frac{\\sqrt{3}}{2}\\times4\\sqrt{3}=6$ dm."],
      en: ["An equilateral triangular sign has side length $4\\sqrt{3}$ dm. How tall is it in dm with one side horizontal?", "The altitude bisects the base.", "The equilateral triangle has height $\\frac{\\sqrt{3}}{2}\\times4\\sqrt{3}=6$ dm."],
    },
    "Tứ giác nội tiếp": {
      answer: 108,
      vi: ["Bốn chốt A, B, C, D nằm theo thứ tự trên vành tròn. Góc BAD bằng 72°. Góc BCD bằng bao nhiêu độ?", "Xác định cặp góc đối của tứ giác nội tiếp.", "Hai góc tại A và C bù nhau nên góc BCD bằng 180° − 72° = 108°."],
      en: ["Four pegs A, B, C and D lie in order around a circular rim. Angle BAD is 72°. What is angle BCD in degrees?", "Identify the opposite angles in the cyclic quadrilateral.", "Angles A and C are supplementary, so angle BCD is 180° − 72° = 108°."],
    },
  },
  "Quan hệ song song và vuông góc trong không gian": {
    "Vị trí của hai đường thẳng": {
      answer: 0,
      choices: { vi: ["Chéo nhau", "Song song", "Cắt nhau"], en: ["Skew", "Parallel", "Intersecting"] },
      vi: ["Hình hộp chữ nhật có đáy ABCD và mặt trên EFGH, với E, F, G, H lần lượt ở trên A, B, C, D. Hai đường thẳng AB và CG có vị trí nào?", "Xét hướng của CG và giao điểm của nó với mặt đáy.", "CG thẳng đứng còn AB nằm ngang. CG chỉ gặp đáy tại C, nằm ngoài AB. Hai đường không cắt nhau và không song song nên chéo nhau."],
      en: ["A box has base ABCD and top EFGH, with E, F, G and H directly above A, B, C and D respectively. How are lines AB and CG related?", "Consider the direction of CG and where it meets the base.", "CG is vertical and AB horizontal. CG meets the base only at C, which is off AB. The lines neither intersect nor run parallel, so they are skew."],
    },
    "Đường thẳng vuông góc với mặt phẳng": {
      answer: 90,
      vi: ["Cột OA vuông góc với hai thanh OB và OC cắt nhau trên mặt sàn. Góc giữa OA và đường chéo OD trên sàn bằng bao nhiêu độ?", "Dùng hai đường thẳng cắt nhau để xét quan hệ giữa cột và mặt sàn.", "Vì OA vuông góc cả OB và OC nên OA vuông góc mặt sàn. Do đó OA tạo với OD góc 90°."],
      en: ["A post OA is perpendicular to two intersecting floor rails OB and OC. What angle in degrees does OA make with a floor diagonal OD?", "Use the two intersecting lines to relate the post to the floor plane.", "Since OA is perpendicular to both OB and OC, it is perpendicular to the floor. Hence it makes a 90° angle with OD."],
    },
    "Hai mặt phẳng vuông góc": {
      answer: 1,
      choices: { vi: ["Hai mặt phẳng song song", "Hai mặt phẳng vuông góc", "Hai mặt phẳng tạo góc 45°"], en: ["The planes are parallel", "The planes are perpendicular", "The planes meet at 45°"] },
      vi: ["Một vách chứa một thanh thẳng vuông góc với mặt sàn. Kết luận nào đúng về mặt phẳng của vách và mặt sàn?", "Xét đường thẳng đặc biệt nằm trong mặt phẳng của vách.", "Vách chứa một đường thẳng vuông góc với mặt sàn, nên hai mặt phẳng vuông góc với nhau."],
      en: ["A partition contains a straight rod perpendicular to the floor. How does the plane of the partition meet the floor plane?", "Consider the special line contained in the partition.", "The partition contains a line perpendicular to the floor, so the two planes are perpendicular."],
    },
    "Góc đường thẳng với mặt phẳng": {
      answer: 30,
      vi: ["Một dây neo dài 6 m nối đỉnh cột cao 3 m với mặt đất ngang. Dây thẳng và cột thẳng đứng. Góc giữa dây và mặt đất bằng bao nhiêu độ?", "Dùng hình chiếu của dây lên mặt đất làm cạnh kề.", "Cạnh đối là chiều cao cột, cạnh huyền là dây. Sin của góc bằng 3/6 = 1/2 nên góc bằng 30°."],
      en: ["A taut 6 m cable joins the top of a vertical 3 m post to level ground. What is the cable's angle with the ground in degrees?", "Use the ground projection of the cable as the adjacent side.", "The post is the opposite side and the cable is the hypotenuse. The sine is 3/6 = 1/2, giving 30°."],
    },
    "Dựng góc giữa hai mặt phẳng": {
      answer: 55,
      vi: ["Hai mái gặp nhau theo đường d. Tại một điểm trên d, kẻ một tia trên mỗi mái cùng vuông góc với d. Hai tia tạo góc 125°. Góc nhọn giữa hai mặt phẳng mái bằng bao nhiêu độ?", "Xét hai đường thẳng chứa hai tia rồi chọn góc nhỏ hơn.", "Hai đường cùng vuông góc giao tuyến tại một điểm nên góc nhọn giữa chúng là góc cần tìm, bằng 180° − 125° = 55°."],
      en: ["Two roof planes meet along line d. At one point on d, a ray on each roof is drawn perpendicular to d. The rays form 125°. Find the acute angle between the roof planes in degrees.", "Consider the lines containing the rays and choose their smaller angle.", "Both lines are perpendicular to the ridge at the same point, so their acute angle gives the plane angle, 180° − 125° = 55°."],
    },
    "Khoảng cách từ điểm đến mặt phẳng": {
      answer: 8,
      vi: ["Khối chóp S.ABC có thể tích 40 cm³ và đáy ABC diện tích 15 cm². Điểm S cách mặt phẳng ABC bao nhiêu cm?", "Khoảng cách cần tìm chính là chiều cao trong công thức thể tích khối chóp.", "Từ $40=15h/3$ suy ra $h=3\\times40/15=8$ cm."],
      en: ["Pyramid S.ABC has volume 40 cm³ and base ABC of area 15 cm². How far is S from plane ABC in cm?", "The distance is the height in the pyramid volume formula.", "From $40=15h/3$ we have $h=3\\times40/15=8$ cm."],
    },
  },
  "Thể tích khối đa diện": {
    "Lăng trụ và hình hộp": {
      answer: 180,
      vi: ["Một lăng trụ có đáy tam giác với một cạnh 5 cm và đường cao tương ứng 6 cm. Hai mặt đáy cách nhau 12 cm. Tính thể tích theo cm³.", "Tính diện tích tam giác đáy trước.", "Diện tích đáy bằng 5 × 6 / 2 = 15 cm². Thể tích bằng 15 × 12 = 180 cm³."],
      en: ["A prism has a triangular base with a side of 5 cm and corresponding altitude of 6 cm. Its bases are 12 cm apart. Find the volume in cm³.", "First find the area of the triangular base.", "The base area is 5 × 6 / 2 = 15 cm². The volume is 15 × 12 = 180 cm³."],
    },
    "Hình chóp": {
      answer: 192,
      vi: ["Một mô hình kim tự tháp có đáy vuông cạnh 8 cm và chiều cao 9 cm. Thể tích bằng bao nhiêu cm³?", "Dùng diện tích đáy vuông và chiều cao vuông góc.", "Đáy có diện tích 8² = 64 cm². Thể tích bằng 64 × 9 / 3 = 192 cm³."],
      en: ["A model pyramid has a square base of side 8 cm and height 9 cm. Find its volume in cm³.", "Use the area of the square base and the perpendicular height.", "The base area is 8² = 64 cm². The volume is 64 × 9 / 3 = 192 cm³."],
    },
    "Đường chéo hình hộp chữ nhật": {
      answer: 13,
      vi: ["Một hộp chữ nhật có kích thước bên trong 3 cm, 4 cm và 12 cm. Thanh thẳng mảnh dài nhất đặt lọt trong hộp dài bao nhiêu cm?", "Thanh dài nhất nối hai đỉnh đối diện trong không gian.", "Đường chéo hộp dài $\\sqrt{3^2+4^2+12^2}=\\sqrt{169}=13$ cm."],
      en: ["A rectangular box has inside dimensions 3 cm, 4 cm and 12 cm. How long in cm is the longest thin straight rod that fits inside?", "The longest rod joins opposite corners in space.", "The space diagonal measures $\\sqrt{3^2+4^2+12^2}=\\sqrt{169}=13$ cm."],
    },
    "Tỉ số thể tích": {
      answer: 30,
      vi: ["Chóp S.ABC có thể tích 120 cm³. Các điểm M, N, P trên SA, SB, SC lần lượt thỏa SM/SA = 1/2, SN/SB = 2/3 và SP/SC = 3/4. Tính thể tích chóp S.MNP theo cm³.", "Nhân ba tỉ số độ dài tính từ cùng đỉnh S.", "Tỉ số thể tích bằng (1/2) × (2/3) × (3/4) = 1/4. Thể tích chóp nhỏ là 120/4 = 30 cm³."],
      en: ["Pyramid S.ABC has volume 120 cm³. Points M, N and P on SA, SB and SC satisfy SM/SA = 1/2, SN/SB = 2/3 and SP/SC = 3/4. Find the volume of S.MNP in cm³.", "Multiply the three length ratios measured from S.", "The volume ratio is (1/2) × (2/3) × (3/4) = 1/4. The smaller volume is 120/4 = 30 cm³."],
    },
    "Xác định chiều cao": {
      answer: 15,
      vi: ["Một chóp tứ giác đều có đường chéo đáy 16 cm và cạnh bên 17 cm. Chiều cao bằng bao nhiêu cm?", "Chân đường cao nằm tại giao điểm hai đường chéo đáy.", "Tâm đáy cách mỗi đỉnh đáy 16/2 = 8 cm. Chiều cao là $\\sqrt{17^2-8^2}=15$ cm."],
      en: ["A regular square pyramid has base diagonal 16 cm and lateral edge 17 cm. Find its height in cm.", "The altitude meets the base at the intersection of its diagonals.", "The base centre is 16/2 = 8 cm from each base vertex. The height is $\\sqrt{17^2-8^2}=15$ cm."],
    },
  },
  "Khối tròn xoay": {
    "Hình trụ": {
      answer: 240,
      vi: ["Một nhãn giấy phủ kín mặt xung quanh lon trụ bán kính 4 cm, cao 30 cm, không chồng mép. Nếu diện tích nhãn là $k\\pi$ cm² thì k bằng bao nhiêu?", "Trải nhãn thành hình chữ nhật có chiều dài bằng chu vi đáy.", "Diện tích nhãn là $2\\pi\\times4\\times30=240\\pi$ cm² nên k = 240."],
      en: ["A label wraps once around the curved surface of a cylindrical can of radius 4 cm and height 30 cm without overlap. If its area is $k\\pi$ cm², find k.", "Unroll the label into a rectangle with length equal to the base circumference.", "Its area is $2\\pi\\times4\\times30=240\\pi$ cm², so k = 240."],
    },
    "Hình nón": {
      answer: 65,
      vi: ["Một mũ giấy hình nón không đáy có bán kính 5 cm và chiều cao 12 cm. Bỏ qua mép dán, diện tích giấy là $k\\pi$ cm². Tìm k.", "Tính đường sinh trước khi dùng công thức diện tích xung quanh.", "Đường sinh dài $\\sqrt{5^2+12^2}=13$ cm. Diện tích là $\\pi\\times5\\times13=65\\pi$ cm² nên k = 65."],
      en: ["A paper cone hat has an open base of radius 5 cm and height 12 cm. Ignoring seams, its paper area is $k\\pi$ cm². Find k.", "Compute the slant height before using the curved surface area formula.", "The slant height is $\\sqrt{5^2+12^2}=13$ cm. The area is $\\pi\\times5\\times13=65\\pi$ cm², so k = 65."],
    },
    "Hình cầu": {
      answer: 288,
      vi: ["Một quả cầu đặc có đường kính 12 cm. Nếu thể tích bằng $k\\pi$ cm³ thì k bằng bao nhiêu?", "Đổi đường kính sang bán kính trước khi lập phương.", "Bán kính là 12/2 = 6 cm. Thể tích là $\\frac43\\pi\\times6^3=288\\pi$ cm³ nên k = 288."],
      en: ["A solid ball has diameter 12 cm. If its volume is $k\\pi$ cm³, what is k?", "Convert the diameter to the radius before cubing.", "The radius is 12/2 = 6 cm. The volume is $\\frac43\\pi\\times6^3=288\\pi$ cm³, so k = 288."],
    },
  },
};

export default bank;
