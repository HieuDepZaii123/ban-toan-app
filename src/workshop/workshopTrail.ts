type Duo = readonly [string,string];
type Checkpoint = {
  tags:string; prompt:Duo; hint:Duo; solution:Duo; answer:number;
};
export const trail = {
  "mat-phang":{
    tags:"dựng điểm đo góc tọa độ đa giác đều draw angle coordinate polygon",
    prompt:["Dựng lục giác đều. Hai đỉnh liên tiếp chắn góc ở tâm bao nhiêu độ?","Draw a regular hexagon. What central angle in degrees separates consecutive vertices?"],
    hint:["Một vòng chia đều cho sáu cạnh.","Split one turn equally among six sides."],
    solution:["360° ÷ 6 = 60°. Góc trong tại mỗi đỉnh lại là 120°.","360° ÷ 6 = 60°. The interior angle at each vertex is 120°."],answer:60
  },
  "chung-minh":{
    tags:"dựng hình chứng minh từng bước lean mặt cắt phép biến đổi build prove proof section transformation",
    prompt:["Vị tự một hình với tỉ số 3. Diện tích gấp mấy lần?","Dilate a shape by a factor of 3. By what factor does its area grow?"],
    hint:["Mỗi chiều dài đều nhân 3, diện tích có hai chiều.","Every length is multiplied by 3, and area has two dimensions."],
    solution:["3² = 9 lần.","3² = 9 times."],answer:9
  },
  "khoi-chung-minh":{
    tags:"khối mặt cắt thiết diện thể tích chóp nón chứng minh solid section volume pyramid cone proof",
    prompt:["Cắt hình chóp song song với đáy ở nửa chiều cao. Đáy có diện tích 36, thiết diện có diện tích bao nhiêu?","Cut a pyramid parallel to its base at half height. The base area is 36. What is the section area?"],
    hint:["Mỗi cạnh của thiết diện bằng một nửa cạnh đáy.","Each side of the section is half the matching base side."],
    solution:["36 × (1/2)² = 9.","36 × (1/2)² = 9."],answer:9
  },
  "phuc-hop":{
    tags:"ghép hình trung điểm tam giác điểm phụ midpoint auxiliary triangle",
    prompt:["Nối trung điểm hai cạnh của tam giác có cạnh còn lại dài 9. Đoạn nối dài bao nhiêu?","Join the midpoints of two sides of a triangle. The third side measures 9. How long is the joining segment?"],
    hint:["Hai tam giác đồng dạng theo tỉ số 1/2.","The two triangles are similar with scale factor 1/2."],
    solution:["Đường trung bình dài 9/2 = 4,5.","The midsegment measures 9/2 = 4.5."],answer:4.5
  },
  "quy-tich":{
    tags:"conic elip hypebol parabol tiêu điểm tiếp tuyến gương ánh sáng phản xạ ellipse hyperbola parabola tangent mirror light reflection",
    prompt:["Trong thí nghiệm gương, giữ tia tới cố định. Muốn tia phản xạ quay +14°, cần xoay gương bao nhiêu độ trong khoảng từ −15° đến 15°?","With a fixed incoming ray, what mirror turn between −15° and 15° turns the reflected ray by +14°?"],
    hint:["Đường pháp tuyến cũng quay cùng góc với gương.","The normal turns with the mirror."],
    solution:["Góc quay tia phản xạ gấp đôi góc xoay gương, nên 14°/2 = 7°.","The reflected ray turns twice as far as the mirror, so 14°/2 = 7°."],answer:7
  },
  "bien-hinh":{
    tags:"ghép phép quay tịnh tiến đối xứng thứ tự rotation translation reflection composition",
    prompt:["Quay A(1, 1) quanh O góc +90° rồi tịnh tiến theo (3, −1). Hoành độ cuối bằng bao nhiêu?","Rotate A(1, 1) by +90° about O, then translate by (3, −1). What is the final x-coordinate?"],
    hint:["Quay +90° biến (x, y) thành (−y, x).","A +90° rotation maps (x, y) to (−y, x)."],
    solution:["(1, 1) → (−1, 1) → (2, 0). Đổi thứ tự sẽ được (0, 4).","(1, 1) → (−1, 1) → (2, 0). Reversing the order gives (0, 4)."],answer:2
  },
  "khong-gian":{
    tags:"đường thẳng mặt phẳng tọa độ khoảng cách plane line distance space coordinates",
    prompt:["Trong Oxyz, điểm (2, 3, 4) cách mặt phẳng Oxy bao nhiêu đơn vị?","In xyz coordinates, how far is (2, 3, 4) from the xy-plane?"],
    hint:["Chiếu vuông góc xuống Oxy, giữ nguyên x và y.","Keep x and y unchanged in the orthogonal projection."],
    solution:["Chân chiếu là (2, 3, 0). Khoảng cách bằng |4 − 0| = 4.","The foot is (2, 3, 0). The distance is |4 − 0| = 4."],answer:4
  },
  "nhin-3d":{
    tags:"hình không gian 3d xoay góc khoảng cách hình chiếu chân đường vuông góc giao tuyến lát cắt thể tích chóp lăng trụ space geometry rotate angle distance projection foot perpendicular slice volume pyramid prism",
    prompt:["Chóp S.ABCD có SA ⊥ đáy, đáy là hình vuông cạnh 1 và SA = 1. Góc giữa SC và đáy là φ. Tính tan²φ.","Pyramid S.ABCD has SA ⊥ base, a unit square base and SA = 1. Let φ be the angle between SC and the base. Find tan²φ."],
    hint:["Hình chiếu của SC lên đáy là AC, nên φ là góc SCA.","The projection of SC onto the base is AC, so φ is angle SCA."],
    solution:["AC = √2 nên tan φ = SA/AC = 1/√2 và tan²φ = 0,5.","AC = √2, so tan φ = SA/AC = 1/√2 and tan²φ = 0.5."],answer:0.5
  },
  "kich-thuoc":{
    tags:"so sánh khối chóp lăng trụ prism pyramid compare volume",
    prompt:["Hình chóp có diện tích đáy 12 và chiều cao vuông góc 6. Thể tích bằng bao nhiêu?","A pyramid has base area 12 and perpendicular height 6. What is its volume?"],
    hint:["So với lăng trụ cùng đáy, cùng chiều cao.","Compare with a prism of the same base and height."],
    solution:["V = 12 × 6 / 3 = 24 đơn vị khối.","V = 12 × 6 / 3 = 24 cubic units."],answer:24
  },
  "da-dien":{
    tags:"mặt cắt thiết diện trải phẳng diện tích bề mặt net cross section surface",
    prompt:["Khai triển một hình lập phương cạnh 3. Tổng diện tích sáu mặt bằng bao nhiêu?","Unfold a cube of side 3. What is the total area of the six faces?"],
    hint:["Khai triển giữ nguyên diện tích từng mặt.","Each face retains its area when unfolded."],
    solution:["Sáu hình vuông cho 6 × 3² = 54 đơn vị diện tích.","Six squares give 6 × 3² = 54 square units."],answer:54
  },
  "tron-xoay":{
    tags:"hình nón hình cầu hình trụ mực nước bình chứa thể tích cắt cone sphere cylinder water level volume",
    prompt:["Bình hình nón đặt đáy dưới, đỉnh trên. Nước cao nửa bình chiếm bao nhiêu phần trăm dung tích?","A conical vessel stands on its base, tip up. What percentage of its capacity is filled at half height?"],
    hint:["Nón rỗng phía trên có mọi kích thước bằng nửa nón ban đầu.","The empty cone on top has half the original linear dimensions."],
    solution:["Phần nước chiếm 1 − (1/2)³ = 7/8 = 87,5%.","The water occupies 1 − (1/2)³ = 7/8 = 87.5%."],answer:87.5
  },
  "duong-di":{
    tags:"đường ngắn nhất đường đi ngắn nhất kiến mặt hộp hình hộp trải phẳng đường chéo shortest path ant surface box net diagonal",
    prompt:["Một chú kiến bò trên mặt hộp 3 × 5 × 6 cm giữa hai đỉnh đối diện. Quãng đường ngắn nhất dài bao nhiêu cm?","An ant crosses the surface of a 3 × 5 × 6 cm box between opposite corners. How long is the shortest path in cm?"],
    hint:["Ghép hai cạnh ngắn nhất khi trải hai mặt rồi dùng định lý Pythagore.","Join the two shortest edges in the net and use Pythagoras."],
    solution:["Đường chéo hình chữ nhật 8 × 6 dài √(8² + 6²) = 10 cm.","The diagonal of the 8 × 6 rectangle measures √(8² + 6²) = 10 cm."],answer:10
  },
  "lap-phuong":{
    tags:"đường chéo khối lập phương diagonal cube",
    prompt:["Lập phương cạnh 2. Bình phương độ dài đường chéo khối bằng bao nhiêu?","A cube has side 2. What is the square of its space diagonal?"],
    hint:["Áp dụng Pythagore cho đường chéo đáy rồi cho đường chéo khối.","Apply Pythagoras first to a face and then to the space diagonal."],
    solution:["d² = 2² + 2² + 2² = 12.","d² = 2² + 2² + 2² = 12."],answer:12
  },
  "dinh-ly":{
    tags:"chứng minh suy luận pytago pythagore pythagoras proof theorem",
    prompt:["Tam giác vuông có cạnh huyền 13 và một cạnh góc vuông 5. Tính cạnh còn lại.","A right triangle has hypotenuse 13 and one leg 5. Find the other leg."],
    hint:["Bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông.","The squared hypotenuse equals the sum of the squared legs."],
    solution:["Độ dài dương nên chọn √(13² − 5²) = 12.","A length is positive, so take √(13² − 5²) = 12."],answer:12
  },
  "giai-tam-giac":{
    tags:"tam giác vuông cạnh huyền Pythagoras right triangle hypotenuse",
    prompt:["Tam giác vuông có hai cạnh góc vuông dài 6 và 8 cm. Cạnh huyền dài bao nhiêu cm?","A right triangle has legs of 6 and 8 cm. How long is its hypotenuse in cm?"],
    hint:["Dùng định lý Pythagore.","Use the Pythagorean theorem."],
    solution:["Cạnh huyền dài √(6² + 8²) = 10 cm.","The hypotenuse is √(6² + 8²) = 10 cm."],answer:10
  },
  "tam-giac-vuong":{
    tags:"hệ thức lượng đường cao hình chiếu tỉ số lượng giác sin cos tan cot góc nhọn altitude projection trig ratio acute angle",
    prompt:["Tam giác ABC vuông tại A có đường cao AH, BH = 4 và CH = 9. Tính AH.","Right triangle ABC has its right angle at A and altitude AH, with BH = 4 and CH = 9. Find AH."],
    hint:["Đường cao ứng với cạnh huyền: AH² = BH · CH.","For the altitude to the hypotenuse, AH² = BH · CH."],
    solution:["AH² = 4 · 9 = 36 nên AH = 6.","AH² = 4 · 9 = 36, so AH = 6."],answer:6
  },
  "ta-let":{
    tags:"talet ta-lét thales song song tỉ lệ đồng dạng tỉ số đồng dạng parallel proportional similar triangles ratio",
    prompt:["D thuộc AB, E thuộc AC, DE ∥ BC. Biết AD = 4, DB = 2, AE = 6. Tính EC.","D lies on AB, E on AC, and DE ∥ BC. Given AD = 4, DB = 2, AE = 6, find EC."],
    hint:["Định lí Ta-lét: AD/DB = AE/EC.","Thales' theorem: AD/DB = AE/EC."],
    solution:["EC = AE · DB / AD = 6 · 2 / 4 = 3.","EC = AE · DB / AD = 6 · 2 / 4 = 3."],answer:3
  },
  "da-giac-deu":{
    tags:"đa giác đều lục giác ngũ giác góc trong bán kính nội tiếp ngoại tiếp regular polygon hexagon pentagon interior angle inradius circumradius",
    prompt:["Mỗi góc trong của ngũ giác đều bằng bao nhiêu độ?","How many degrees is each interior angle of a regular pentagon?"],
    hint:["Tổng các góc trong của n-giác là (n − 2) · 180°.","An n-gon's interior angles add up to (n − 2) · 180°."],
    solution:["(5 − 2) · 180° / 5 = 108°.","(5 − 2) · 180° / 5 = 108°."],answer:108
  },
  "day-cung":{
    tags:"đường tròn bán kính dây cung chord arc circle radius",
    prompt:["Đường tròn bán kính 5 cm có một dây cách tâm 3 cm. Dây dài bao nhiêu cm?","A chord lies 3 cm from the center of a circle of radius 5 cm. Find its length in cm."],
    hint:["Đường vuông góc từ tâm chia đôi dây.","The perpendicular from the center bisects the chord."],
    solution:["Nửa dây dài √(5² − 3²) = 4 cm nên dây dài 8 cm.","Half the chord is √(5² − 3²) = 4 cm, so the chord is 8 cm long."],answer:8
  },
  "goc-duong-tron":{
    tags:"góc nội tiếp góc ở tâm cung bị chắn tiếp tuyến tứ giác nội tiếp cát tuyến inscribed angle central angle arc tangent cyclic quadrilateral secant",
    prompt:["Góc nội tiếp chắn cung có số đo 110°. Góc đó bằng bao nhiêu độ?","An inscribed angle subtends an arc of 110°. How many degrees is the angle?"],
    hint:["Góc nội tiếp bằng nửa số đo cung bị chắn.","An inscribed angle is half its arc."],
    solution:["110° / 2 = 55°.","110° / 2 = 55°."],answer:55
  },
  "tu-giac":{
    tags:"hình thoi hình thang vuông đường chéo diện tích rhombus trapezoid diagonals area",
    prompt:["Hình thoi có hai đường chéo dài 6 và 10 cm. Diện tích bằng bao nhiêu cm²?","A rhombus has diagonals of 6 and 10 cm. Find its area in cm²."],
    hint:["Hai đường chéo vuông góc và chia đôi nhau.","The diagonals bisect each other at right angles."],
    solution:["Bốn tam giác vuông có tổng diện tích 4 × 3 × 5 / 2 = 30 cm².","The four right triangles have total area 4 × 3 × 5 / 2 = 30 cm²."],answer:30
  },
  "toa-do":{
    tags:"tọa độ mặt phẳng trung điểm midpoint plane oxy",
    prompt:["Cho A(−2, 1) và B(8, 5). Hoành độ trung điểm AB bằng bao nhiêu?","Given A(−2, 1) and B(8, 5), what is the x-coordinate of the midpoint of AB?"],
    hint:["Lấy trung bình hai hoành độ.","Average the two x-coordinates."],
    solution:["Hoành độ là (−2 + 8) / 2 = 3.","The x-coordinate is (−2 + 8) / 2 = 3."],answer:3
  },
  "oxyz":{
    tags:"tọa độ không gian khoảng cách 3d distance space",
    prompt:["Trong hệ trục vuông góc Oxyz, điểm M(2, −3, 6) cách gốc O bao nhiêu đơn vị?","In Cartesian space, how far is M(2, −3, 6) from the origin in units?"],
    hint:["Tính tổng bình phương cả ba tọa độ.","Sum the squares of all three coordinates."],
    solution:["Độ dài OM = √(2² + (−3)² + 6²) = 7.","The distance OM = √(2² + (−3)² + 6²) = 7."],answer:7
  },
  "chop-lang-tru":{
    tags:"hình chóp lăng trụ thể tích khoảng cách góc mặt phẳng tọa độ hóa pyramid prism volume distance angle plane",
    prompt:["Hình chóp tứ giác đều có cạnh đáy 6 và cạnh bên √34. Thể tích của khối chóp bằng bao nhiêu?","A regular square pyramid has base edge 6 and lateral edge √34. What is its volume?"],
    hint:["Nửa đường chéo đáy là 3√2. Tìm chiều cao bằng định lí Pythagore rồi dùng V = S·h/3.","Half the base diagonal is 3√2. Find the height with Pythagoras, then use V = S·h/3."],
    solution:["h = √(34 − 18) = 4, nên V = 36 · 4 / 3 = 48.","h = √(34 − 18) = 4, so V = 36 · 4 / 3 = 48."],answer:48
  },
  "non-tru-cau":{
    tags:"hình nón hình trụ mặt cầu thiết diện đường sinh diện tích xung quanh cone cylinder sphere cross-section slant lateral area",
    prompt:["Hình nón có bán kính đáy 3 và chiều cao 4. Diện tích xung quanh bằng kπ. Tìm k.","A cone has base radius 3 and height 4. Its lateral area is kπ. Find k."],
    hint:["Tìm đường sinh l = √(r² + h²), rồi dùng S = πrl.","Find the slant height l = √(r² + h²), then use S = πrl."],
    solution:["l = √(9 + 16) = 5, nên S = π · 3 · 5 = 15π, k = 15.","l = √(9 + 16) = 5, so S = π · 3 · 5 = 15π and k = 15."],answer:15
  },
  "dang-bai":{
    tags:"bản đồ dạng bài lớp 9 10 11 12 chương trình đề thi problem map exam types grade",
    prompt:["Tra bản đồ để mở đúng công cụ: khoảng cách từ A(1; 0; 2) đến (P): 2x − y + 2z + 3 = 0 bằng bao nhiêu?","Use the map to open the right tool: the distance from A(1; 0; 2) to (P): 2x − y + 2z + 3 = 0 is?"],
    hint:["Dạng này thuộc Lớp 12, Phương trình Oxyz: d(A, (P)) = |2x − y + 2z + 3| / √(2² + 1² + 2²).","This is Grade 12, Equations in space: d(A, (P)) = |2x − y + 2z + 3| / √(2² + 1² + 2²)."],
    solution:["|2 − 0 + 4 + 3| / 3 = 9 / 3 = 3.","|2 − 0 + 4 + 3| / 3 = 9 / 3 = 3."],answer:3
  },
  "vecto":{
    tags:"vectơ tích vô hướng cùng phương thẳng hàng phân tích vector dot product collinear",
    prompt:["Cho A(1; 2), B(4; 3), C(2; −1). Tính tích vô hướng của vectơ AB và vectơ CB.","Given A(1; 2), B(4; 3), C(2; −1), find the dot product of AB and CB."],
    hint:["AB = (3; 1), CB = (2; 4); nhân tọa độ tương ứng rồi cộng.","AB = (3; 1), CB = (2; 4); multiply matching coordinates and add."],
    solution:["3·2 + 1·4 = 10.","3·2 + 1·4 = 10."],answer:10
  },
  "de-bai":{
    tags:"đề bài chứng minh tự vẽ hình trung điểm song song vuông góc thẳng hàng hình bình hành proof from a problem draw",
    prompt:["Cho tam giác ABC, M là trung điểm AB, N là trung điểm AC, BC = 10. MN dài bao nhiêu?","In triangle ABC, M and N are the midpoints of AB and AC, BC = 10. How long is MN?"],
    hint:["MN là đường trung bình của tam giác ABC.","MN is a midsegment of triangle ABC."],
    solution:["MN = BC/2 = 5.","MN = BC/2 = 5."],answer:5
  },
  "tich-phan":{
    tags:"tích phân diện tích hình phẳng thể tích khối tròn xoay nguyên hàm integral area volume revolution",
    prompt:["Tính diện tích hình phẳng giới hạn bởi y = x² và y = x + 2.","Find the area between y = x² and y = x + 2."],
    hint:["Giao điểm tại x = −1 và x = 2; lấy tích phân của |x² − x − 2| trên [−1; 2].","They meet at x = −1 and x = 2; integrate |x² − x − 2| over [−1; 2]."],
    solution:["S = 9/2 = 4,5.","S = 9/2 = 4.5."],answer:4.5
  },
  "phuong-trinh-oxy":{
    tags:"phương trình đường thẳng đường tròn elip hypebol parabol conic line circle ellipse hyperbola parabola",
    prompt:["Elip (E): x²/25 + y²/9 = 1 có tiêu cự bằng bao nhiêu?","The ellipse x²/25 + y²/9 = 1 has what focal distance 2c?"],
    hint:["Với elip, c² = a² − b².","For an ellipse, c² = a² − b²."],
    solution:["c = √(25 − 9) = 4, nên tiêu cự 2c = 8.","c = √(25 − 9) = 4, so 2c = 8."],answer:8
  },
  "phuong-trinh-oxyz":{
    tags:"phương trình mặt phẳng đường thẳng mặt cầu giao điểm hình chiếu đối xứng khoảng cách plane line sphere equation intersection projection",
    prompt:["Khoảng cách từ A(1; 2; 3) đến mặt phẳng (P): 2x + 2y − z + 6 = 0 bằng bao nhiêu?","What is the distance from A(1; 2; 3) to the plane 2x + 2y − z + 6 = 0?"],
    hint:["Dùng d = |ax₀ + by₀ + cz₀ + d| / √(a² + b² + c²).","Use d = |ax₀ + by₀ + cz₀ + d| / √(a² + b² + c²)."],
    solution:["d = |2 + 4 − 3 + 6| / √(4 + 4 + 1) = 9/3 = 3.","d = |2 + 4 − 3 + 6| / √(4 + 4 + 1) = 9/3 = 3."],answer:3
  },
  "ngoai-tiep":{
    tags:"bán kính tâm đường kính vuông circumcenter radius diameter",
    prompt:["Tam giác vuông có cạnh huyền 10. Đường tròn ngoại tiếp có bán kính bao nhiêu?","A right triangle has hypotenuse 10. What is the circumradius?"],
    hint:["Tâm là trung điểm cạnh huyền.","The center is the midpoint of the hypotenuse."],
    solution:["Cạnh huyền là đường kính nên R = 10/2 = 5.","The hypotenuse is a diameter, so R = 10/2 = 5."],answer:5
  },
  "tam-giac":{
    tags:"trọng tâm trực tâm nội tiếp đường trung tuyến centroid orthocenter incenter median",
    prompt:["Trung tuyến AM dài 9. Nếu G là trọng tâm, AG dài bao nhiêu?","Median AM measures 9. If G is the centroid, how long is AG?"],
    hint:["G chia AM theo tỉ số AG : GM = 2 : 1.","G divides AM in the ratio AG : GM = 2 : 1."],
    solution:["AG = 2 × 9/3 = 6.","AG = 2 × 9/3 = 6."],answer:6
  },
  "thu-thach":{
    tags:"trung trực dựng hình đường tròn vuông góc perpendicular bisector circle compass",
    prompt:["Hai đường tròn tâm A, B cùng bán kính 5, AB = 8, cắt nhau ở P và Q. Tính PQ.","Circles centered at A and B both have radius 5, with AB = 8. They meet at P and Q. Find PQ."],
    hint:["PQ vuông góc với AB tại trung điểm M của cả hai đoạn.","PQ and AB bisect one another at right angles at M."],
    solution:["PM = √(5² − 4²) = 3 nên PQ = 2PM = 6.","PM = √(5² − 4²) = 3, so PQ = 2PM = 6."],answer:6
  },
  "hoa-van":{
    tags:"gương đối xứng trục quay hoa tuyết mirror symmetry rotation snowflake",
    prompt:["Chia một vòng thành 8 phần bằng nhau. Góc quay giữa hai bản liên tiếp là bao nhiêu độ?","Split a full turn into 8 equal parts. What rotation in degrees separates successive copies?"],
    hint:["Một vòng đủ là 360°.","One complete turn is 360°."],
    solution:["360°/8 = 45°.","360°/8 = 45°."],answer:45
  },
  "tram-do":{
    tags:"đo sông bề rộng sông chiều rộng sông chiều cao cây đo cây lượng giác góc nâng sai số đo khoảng cách tam giác vuông river width tree height trigonometry elevation angle measurement uncertainty field notebook",
    prompt:["Hai bờ sông thẳng song song. A, B cách nhau 40 m trên một bờ. Ngắm C trên bờ kia, cả hai góc tại A và B của tam giác ABC đều bằng 45°. Sông rộng bao nhiêu mét?","A and B are 40 m apart on one of two straight, parallel banks. C lies on the far bank. Angles A and B of triangle ABC are both 45°. How wide is the river in metres?"],
    hint:["Hạ CH vuông góc với AB. Hai tam giác vuông cân cho AH = BH = CH.","Drop CH perpendicular to AB. The two isosceles right triangles give AH = BH = CH."],
    solution:["AB = AH + BH = 2CH nên CH = 40/2 = 20 m.","AB = AH + BH = 2CH, so CH = 40/2 = 20 m."],answer:20
  }
} as const satisfies Record<string,Checkpoint>;
export type ToolId=keyof typeof trail;
export const normalize=(s:string)=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").trim();
export function matches(id:ToolId, label:string, query:string) {
  const haystack=normalize(label+" "+trail[id].tags);
  // Keep phrases intact. “Nội tiếp” and “trung tuyến” together are not “tiếp tuyến”.
  return haystack.includes(normalize(query).replace(/\s+/g," "));
}

export function grade(id:ToolId, raw:string) {
  const answer=raw.trim().replace(",",".");
  if(!/^[+]?\d+(?:\.\d+)?$/.test(answer))return "invalid";
  const expected=String(trail[id].answer);
  const value=answer.replace(/^\+?/,"").replace(/^0+(?=\d)/,"").replace(/(\.\d*?)0+$/,"$1").replace(/\.$/,"");
  return value===expected?"correct":"wrong";
}
