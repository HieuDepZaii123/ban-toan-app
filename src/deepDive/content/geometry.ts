import type { Dive } from "../types.ts";

const R = String.raw;

export const geometryDives: readonly Dive[] = [
  {
    id: "vector",
    grade: 10,
    nickname: ["Mũi tên biết cộng", "Arrows that add"],
    hook: [
      "Vectơ mang cả hướng lẫn độ dài; ma trận là cái máy bóp méo các mũi tên.",
      "A vector has direction and length; a matrix is a machine that reshapes arrows.",
    ],
    puzzle: {
      ask: [
        "Một thuyền chèo vuông góc với bờ ở 3 m/s (so với nước), dòng nước chảy dọc bờ 4 m/s. Tốc độ của thuyền so với bờ là?",
        "A boat heads straight across at 3 m/s through the water while the river flows along the bank at 4 m/s. How fast does it move relative to the bank?",
      ],
      choices: [["7 m/s", "7 m/s"], ["5 m/s", "5 m/s"], ["1 m/s", "1 m/s"], ["12 m/s", "12 m/s"]],
      answer: 1,
      hint: ["Hai vận tốc vuông góc: cộng vectơ rồi dùng Pythagore.", "Two perpendicular velocities: add the vectors, then use Pythagoras."],
      why: [
        R`$\sqrt{3^2+4^2}=5$ m/s, hướng chéo xuôi dòng.`,
        R`$\sqrt{3^2+4^2}=5$ m/s, heading diagonally downstream.`,
      ],
    },
    idea: [
      [
        "Cộng vectơ là nối đầu đuôi; nhân với một số là kéo dài, rút ngắn hay đảo chiều.",
        "Adding vectors joins them head to tail; multiplying by a number stretches, shrinks or flips them.",
      ],
      [
        R`Tích vô hướng $\vec u\cdot\vec v=|\vec u|\,|\vec v|\cos\theta$ đo mức cùng hướng. Ma trận $2\times2$ gửi mỗi vectơ đến một vectơ ảnh; hai cột của nó là ảnh của hai vectơ đơn vị trên trục.`,
        R`The dot product $\vec u\cdot\vec v=|\vec u|\,|\vec v|\cos\theta$ measures how aligned they are. A $2\times2$ matrix maps a vector to its image; its columns are the images of the two unit vectors.`,
      ],
    ],
    facts: [
      [
        [R`$\vec u\cdot\vec v=u_1v_1+u_2v_2=|\vec u|\,|\vec v|\cos\theta$.`, R`$\vec u\cdot\vec v=u_1v_1+u_2v_2=|\vec u|\,|\vec v|\cos\theta$.`],
        [R`Dạng có $\cos\theta$ cần $\vec u,\vec v\neq\vec 0$.`, R`The cosine form needs $\vec u,\vec v\neq\vec 0$.`],
      ],
      [
        [R`$\vec u\perp\vec v\iff\vec u\cdot\vec v=0$.`, R`$\vec u\perp\vec v\iff\vec u\cdot\vec v=0$.`],
        [R`Quy ước $\vec 0$ vuông góc mọi vectơ; góc giữa hai đường thẳng cần vectơ chỉ phương khác $\vec 0$.`, R`By convention $\vec 0$ is perpendicular to everything; lines need non-zero direction vectors.`],
      ],
      [
        [R`Ma trận $\begin{pmatrix}a&b\\c&d\end{pmatrix}$ nhân diện tích lên $|ad-bc|$ lần; $ad-bc<0$ thì lật hình.`, R`The matrix $\begin{pmatrix}a&b\\c&d\end{pmatrix}$ multiplies areas by $|ad-bc|$; if $ad-bc<0$ it flips the figure.`],
        [R`Phép biến đổi tuyến tính trên mặt phẳng; $ad-bc=0$ thì ép phẳng, không đảo ngược được.`, R`A linear map of the plane; when $ad-bc=0$ it squashes it flat and cannot be undone.`],
      ],
    ],
    traps: [
      [
        [R`$|\vec u+\vec v|=|\vec u|+|\vec v|$.`, R`$|\vec u+\vec v|=|\vec u|+|\vec v|$.`],
        [R`Chỉ khi cùng hướng (hoặc có một vectơ bằng $\vec 0$); nói chung $|\vec u+\vec v|\le|\vec u|+|\vec v|$.`, R`Only when they point the same way (or one is $\vec 0$); in general $|\vec u+\vec v|\le|\vec u|+|\vec v|$.`],
      ],
      [
        [R`Với ma trận, $AB=BA$.`, R`For matrices, $AB=BA$.`],
        [R`Nhân ma trận nói chung không giao hoán.`, R`Matrix multiplication does not commute in general.`],
      ],
      [
        [R`$\vec u\cdot\vec v=0$ nên $\vec u=\vec 0$ hoặc $\vec v=\vec 0$.`, R`$\vec u\cdot\vec v=0$, so $\vec u=\vec 0$ or $\vec v=\vec 0$.`],
        [R`Hai vectơ khác $\vec 0$ vuông góc cũng cho tích bằng 0.`, R`Two non-zero perpendicular vectors also give 0.`],
      ],
    ],
    moves: [
      [
        [R`Chứng minh ba điểm thẳng hàng.`, R`Show three points are collinear.`],
        [R`Chỉ ra $\overrightarrow{AB}=k\,\overrightarrow{AC}$ với $\overrightarrow{AC}\neq\vec 0$.`, R`Show $\overrightarrow{AB}=k\,\overrightarrow{AC}$ with $\overrightarrow{AC}\neq\vec 0$.`],
      ],
      [
        [R`Góc giữa hai đường thẳng.`, R`The angle between two lines.`],
        [R`$\cos\theta=\dfrac{|\vec u\cdot\vec v|}{|\vec u|\,|\vec v|}$ với $\vec u,\vec v$ là vectơ chỉ phương.`, R`$\cos\theta=\dfrac{|\vec u\cdot\vec v|}{|\vec u|\,|\vec v|}$ with direction vectors $\vec u,\vec v$.`],
      ],
      [
        [R`Trung điểm, trọng tâm.`, R`Midpoints and centroids.`],
        [R`$\overrightarrow{OM}=\dfrac{\overrightarrow{OA}+\overrightarrow{OB}}{2}$, $\overrightarrow{OG}=\dfrac{\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC}}{3}$.`, R`$\overrightarrow{OM}=\dfrac{\overrightarrow{OA}+\overrightarrow{OB}}{2}$, $\overrightarrow{OG}=\dfrac{\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC}}{3}$.`],
      ],
    ],
    life: [
      "Cộng lực, cộng vận tốc máy bay với gió; xoay, co kéo hình trong đồ họa và trò chơi.",
      "Adding forces, or a plane's speed to the wind; rotating and stretching images in graphics and games.",
    ],
    ml: [
      "Dữ liệu là vectơ, nhiều lớp trong mạng nơron dùng phép nhân ma trận; độ giống nhau giữa hai câu thường đo bằng cos góc giữa hai vectơ.",
      "Data are vectors and many neural-network layers use matrix multiplication; the similarity of two sentences is often the cosine of the angle between their vectors.",
    ],
    needs: [],
  },
  {
    id: "analytic",
    grade: 10,
    nickname: ["Bản đồ có tọa độ", "A map with coordinates"],
    hook: [
      "Đổi hình thành số: đường thẳng, đường tròn đều thành phương trình.",
      "Turn pictures into numbers: lines and circles become equations.",
    ],
    puzzle: {
      ask: [
        R`Đường tròn $x^2+y^2-2x+4y-4=0$ có bán kính bằng bao nhiêu?`,
        R`What is the radius of the circle $x^2+y^2-2x+4y-4=0$?`,
      ],
      choices: [["2", "2"], ["3", "3"], ["4", "4"], ["9", "9"]],
      answer: 1,
      hint: [R`Đưa về $(x-a)^2+(y-b)^2=R^2$.`, R`Rewrite as $(x-a)^2+(y-b)^2=R^2$.`],
      why: [
        R`$(x-1)^2+(y+2)^2=1+4+4=9$ nên $R=3$.`,
        R`$(x-1)^2+(y+2)^2=1+4+4=9$, so $R=3$.`,
      ],
    },
    idea: [
      [
        "Đặt hệ trục thì mỗi điểm là một cặp số; khoảng cách, song song, vuông góc đều tính được.",
        "With axes in place every point is a pair of numbers, so distance, parallel and perpendicular become calculations.",
      ],
      [
        R`Đường thẳng $ax+by+c=0$ (với $a,b$ không cùng bằng 0) có vectơ pháp tuyến $(a;b)$.`,
        R`The line $ax+by+c=0$ (with $a,b$ not both zero) has normal vector $(a,b)$.`,
      ],
    ],
    facts: [
      [
        [R`Khoảng cách từ $M(x_0;y_0)$ đến đường $ax+by+c=0$ là $\dfrac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$.`, R`The distance from $M(x_0,y_0)$ to $ax+by+c=0$ is $\dfrac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$.`],
        [R`$a,b$ không cùng bằng 0.`, R`$a,b$ not both zero.`],
      ],
      [
        [R`$x^2+y^2-2ax-2by+c=0$ là đường tròn tâm $(a;b)$.`, R`$x^2+y^2-2ax-2by+c=0$ is a circle with centre $(a,b)$.`],
        [R`Chỉ khi $a^2+b^2-c>0$.`, R`Only when $a^2+b^2-c>0$.`],
      ],
      [
        [R`Hai đường vuông góc thì tích hệ số góc bằng $-1$.`, R`Perpendicular lines have slopes whose product is $-1$.`],
        [R`Cả hai đều có hệ số góc (không đường nào thẳng đứng).`, R`Both lines must have slopes (neither vertical).`],
      ],
    ],
    traps: [
      [
        [R`Viết mọi đường thẳng dưới dạng $y=kx+m$.`, R`Write every line as $y=kx+m$.`],
        [R`Đường thẳng đứng $x=x_0$ không có dạng đó, phải xét riêng.`, R`The vertical line $x=x_0$ has no such form; treat it separately.`],
      ],
      [
        [R`Qua một điểm ngoài đường tròn chỉ có một tiếp tuyến.`, R`From a point outside a circle there is one tangent.`],
        [R`Có đúng hai tiếp tuyến; khi dùng $y=kx+m$ dễ bỏ sót tiếp tuyến thẳng đứng.`, R`There are exactly two; with $y=kx+m$ a vertical tangent is easy to miss.`],
      ],
      [
        [R`Quên trị tuyệt đối trong công thức khoảng cách.`, R`Drop the absolute value in the distance formula.`],
        [R`Khoảng cách không âm: phải lấy $|ax_0+by_0+c|$.`, R`A distance is never negative: take $|ax_0+by_0+c|$.`],
      ],
    ],
    moves: [
      [
        [R`Viết đường thẳng qua hai điểm phân biệt $A,B$.`, R`The line through distinct points $A$ and $B$.`],
        [R`Lấy chỉ phương $\overrightarrow{AB}=(v_1;v_2)$, pháp tuyến là $(-v_2;v_1)$.`, R`Take the direction $\overrightarrow{AB}=(v_1,v_2)$; a normal is $(-v_2,v_1)$.`],
      ],
      [
        [R`Tìm điểm trên đường thẳng để tổng khoảng cách đến hai điểm nhỏ nhất.`, R`A point on a line minimising the total distance to two points.`],
        [R`Nếu hai điểm cùng phía: lấy đối xứng một điểm qua đường thẳng rồi nối thẳng.`, R`If both are on one side: reflect one across the line and join straight.`],
      ],
      [
        [R`Hình cho bằng tính chất, không có tọa độ.`, R`A figure given by properties, with no coordinates.`],
        [R`Tự đặt hệ trục cho khéo: gốc ở đỉnh góc vuông, trục dọc theo cạnh.`, R`Choose axes cleverly: origin at a right angle, axes along the sides.`],
      ],
    ],
    life: [
      "GPS tìm vị trí từ khoảng cách đến nhiều vệ tinh, tức giao của các mặt cầu; cần ít nhất bốn vệ tinh vì còn phải sửa sai số đồng hồ.",
      "GPS locates you from distances to several satellites, where spheres meet; it needs at least four because the receiver clock must be corrected too.",
    ],
    ml: [
      "Máy vectơ hỗ trợ (SVM) tìm đường phân chia cách điểm gần nhất của mỗi lớp xa nhất: đúng công thức khoảng cách đến đường thẳng.",
      "A support-vector machine finds the dividing line furthest from the nearest point of each class: the distance-to-a-line formula at work.",
    ],
    needs: [["vector", ["Vectơ pháp tuyến và chỉ phương viết nên phương trình.", "Normal and direction vectors write the equations."]]],
  },
  {
    id: "triangle",
    grade: 10,
    nickname: ["Đo đạc khôn ngoan", "Clever measuring"],
    hook: [
      "Tam giác đo được chiều cao tòa tháp; khối đa diện tính được bể chứa bao nhiêu nước.",
      "Triangles measure towers; solids tell how much a tank holds.",
    ],
    puzzle: {
      ask: [
        "Phóng to một hình lập phương để mỗi cạnh dài gấp 2 lần. Thể tích tăng gấp mấy?",
        "Enlarge a cube so every edge is twice as long. How many times bigger is the volume?",
      ],
      choices: [["2", "2"], ["4", "4"], ["6", "6"], ["8", "8"]],
      answer: 3,
      hint: ["Thể tích là tích của ba chiều.", "Volume multiplies three lengths."],
      why: [
        R`$(2a)^3=8a^3$, còn diện tích mặt chỉ gấp 4. Vì thế con vật khổng lồ cần chân to hơn nhiều.`,
        R`$(2a)^3=8a^3$, while face area only grows four times. That is why giant animals need much thicker legs.`,
      ],
    },
    idea: [
      [
        "Định lý côsin và định lý sin nối cạnh với góc trong mọi tam giác.",
        "The cosine and sine rules tie sides to angles in every triangle.",
      ],
      [
        "Trong không gian, rất nhiều bài quy về một tam giác vuông đúng chỗ. Thể tích khối chóp bằng một phần ba đáy nhân cao.",
        "In space, many questions come down to one well-chosen right triangle. A pyramid's volume is a third of base times height.",
      ],
    ],
    facts: [
      [
        [R`$a^2=b^2+c^2-2bc\cos A$.`, R`$a^2=b^2+c^2-2bc\cos A$.`],
        [R`Đúng với mọi tam giác.`, R`True in every triangle.`],
      ],
      [
        [R`$\dfrac{a}{\sin A}=\dfrac{b}{\sin B}=\dfrac{c}{\sin C}=2R$.`, R`$\dfrac{a}{\sin A}=\dfrac{b}{\sin B}=\dfrac{c}{\sin C}=2R$.`],
        [R`Tam giác không suy biến; $R$ là bán kính đường tròn ngoại tiếp.`, R`A non-degenerate triangle; $R$ is the circumradius.`],
      ],
      [
        [R`Thể tích khối chóp $V=\dfrac13Bh$.`, R`Pyramid volume $V=\dfrac13Bh$.`],
        [R`$h$ là khoảng cách từ đỉnh đến mặt phẳng đáy, không phải cạnh bên.`, R`$h$ is the distance from the apex to the base plane, not a side edge.`],
      ],
    ],
    traps: [
      [
        [R`$\sin A=\tfrac12$ nên $A=30^\circ$.`, R`$\sin A=\tfrac12$, so $A=30^\circ$.`],
        [R`Trong tam giác $A$ còn có thể bằng $150^\circ$; cần dữ kiện để loại.`, R`In a triangle $A$ could also be $150^\circ$; use the data to rule it out.`],
      ],
      [
        [R`Cạnh tăng $k$ lần thì diện tích cũng tăng $k$ lần.`, R`Lengths times $k$, so area times $k$.`],
        [R`Khi mọi kích thước cùng nhân $k>0$, diện tích nhân $k^2$, thể tích nhân $k^3$.`, R`Scaling all lengths by $k>0$ multiplies area by $k^2$ and volume by $k^3$.`],
      ],
      [
        [R`Lấy cạnh bên làm đường cao của hình chóp.`, R`Take a side edge as the pyramid's height.`],
        [R`Chỉ đúng khi cạnh bên đó vuông góc với đáy.`, R`Only when that edge is perpendicular to the base.`],
      ],
    ],
    moves: [
      [
        [R`Biết hai cạnh và góc xen giữa.`, R`Two sides and the angle between them.`],
        [R`Định lý côsin tìm cạnh thứ ba.`, R`The cosine rule gives the third side.`],
      ],
      [
        [R`Biết hai góc và một cạnh.`, R`Two angles and one side.`],
        [R`Tính góc thứ ba rồi dùng định lý sin.`, R`Find the third angle, then use the sine rule.`],
      ],
      [
        [R`Góc, khoảng cách trong không gian.`, R`An angle or distance in space.`],
        [R`Tìm hình chiếu vuông góc, hoặc gắn tọa độ $Oxyz$.`, R`Find the perpendicular projection, or set up $Oxyz$ coordinates.`],
      ],
    ],
    life: [
      "Đo bề rộng con sông, chiều cao tòa nhà bằng giác kế; tính lượng sơn tường, sức chứa bể nước.",
      "Measuring a river's width or a building's height with angles; paint for a wall, capacity of a tank.",
    ],
    ml: [
      "Thị giác máy tính dựng lại hình ba chiều từ nhiều ảnh bằng phép đo tam giác.",
      "Computer vision rebuilds 3D shape from several photos by triangulation.",
    ],
    needs: [],
  },
];
