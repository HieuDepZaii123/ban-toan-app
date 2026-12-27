import { lab, type Labs } from "./lab.tsx";
import { angle, bars, circle, ruler, text } from "./pictures.tsx";
import { box, planePoint } from "./graphs.tsx";
import { Line, Dot } from "../../simulations/Marks.tsx";
import { clay, teal, rad } from "../../simulations/plot.ts";

const h = "Chiều cao h|Height h",
  z = "Cao độ z|Height z",
  deg = "Góc (°)|Angle (°)",
  a = "Tham số a|Parameter a",
  k = "Tỉ số k|Ratio k",
  t = "Tham số t|Parameter t";
const d = "Khoảng cách|Distance",
  length = "Độ dài|Length",
  vol = "Thể tích|Volume",
  area = "Diện tích|Area",
  dot = "Tích vô hướng|Dot product",
  r = "Bán kính|Radius";
const scale: [number, number, number, number] = [1, 8, 2, 5];
const both: [number, number, number, number] = [-5, 5, -2, 3];
const quarter: [number, number, number, number, number] = [0, 90, 30, 60, 5];
const ratio: [number, number, number, number, number] = [0.1, 1, 0.3, 0.7, 0.1];
const cos = (n: number) => Math.cos(n * rad);
const sin = (n: number) => Math.sin(n * rad);
const turn = (n: number) => angle(n, true);
const prism = (n: number) => box(n * 14);
const roof = (n: number) => box(n * 14, true);
const sphere = (n: number) => (
  <>
    {circle(n * 11)}
    <ellipse cx={180} cy={124} rx={n * 11} ry={n * 3} fill="none" stroke={teal} />
  </>
);
function section(k: number) {
  return (
    <>
      {box(145, true)}
      <g transform={"translate(200 29) scale(" + k + ") translate(-200 -29)"}>
        <path d="M66 201 L249 201 L331 147 L148 147Z" stroke={clay} strokeWidth={3 / k} fill={clay} fillOpacity={0.3} />
      </g>
    </>
  );
}
function plane(z: number, mode: "point" | "line" | "skew" | "mirror" = "point") {
  const y = mode === "skew" && z >= 0 ? 185 : 125;
  const top = y - z * 16;
  return (
    <>
      {mode === "skew" ? (
        <Line from={[92, y + 29]} to={[308, y - 29]} width={4} />
      ) : (
        <path d="M40 153 L280 153 L360 97 L120 97Z" stroke={teal} strokeWidth={2} fill={teal} fillOpacity={0.16} />
      )}
      <Line from={[200, y]} to={[200, top]} dash="4 3" color={clay} />
      {mode === "mirror" && (
        <>
          <Line from={[200, y]} to={[200, 2 * y - top]} dash="4 3" />
          <Dot at={[200, 2 * y - top]} />
        </>
      )}
      {(mode === "skew" || mode === "line") && <Line from={[74, top]} to={[326, top]} width={4} color={clay} />}
      <Dot at={[200, y]} />
      <Dot at={[200, top]} color={clay} />
      {text(218, top - 7, z)}
    </>
  );
}
export const spatial: Labs = {
  "11/vi-tri-tuong-doi-kg": lab(
    z,
    [-5, 5, 3, 0],
    d,
    Math.abs,
    "|#|",
    "Một đường thẳng nằm ngang ở cao độ z. Khi nào nó nằm trong mặt phẳng đáy?|When does the horizontal line at level z lie in the base plane?",
    (n) => plane(n, "line"),
  ),
  "11/giao-tuyen": lab(
    a,
    both,
    "Tung độ trên giao tuyến|Intersection y",
    (n) => 6 - n,
    "6 − #",
    "Hai mặt phẳng x + y = 6 và z = 0 cắt nhau. Trên giao tuyến, cho x = a, tìm y.|Intersect x + y = 6 with z = 0. Set x = a on their common line and find y.",
  ),
  "11/thiet-dien": lab(
    "Cạnh khối lập phương|Cube edge",
    scale,
    area,
    (n) => n * n,
    "#²",
    "Thiết diện song song với một mặt của khối lập phương có diện tích bao nhiêu?|Find the area of a section parallel to a face of a cube.",
    (n) => (
      <g transform={"translate(200 124) scale(" + n / 9 + ") translate(-200 -124)"}>
        {box(110)}
        <path d="M66 146 L249 146 L331 92 L148 92Z" stroke={clay} fill={clay} fillOpacity={0.35} />
      </g>
    ),
  ),
  "11/hinh-chop-deu": lab(
    h,
    scale,
    vol,
    (n) => 12 * n,
    "6² × #/3",
    "Đáy hình chóp đều là hình vuông cạnh 6. So sánh thể tích với lăng trụ cùng đáy và chiều cao.|A regular pyramid has a square base of side 6. Compare its volume to the matching prism.",
    roof,
  ),
  "11/phep-chieu-ss": lab(
    deg,
    quarter,
    "Độ dài hình chiếu|Projection length",
    (n) => 8 * cos(n),
    "8 cos(#°)",
    "Chiếu vuông góc đoạn dài 8 lên mặt phẳng. Đổi góc nghiêng.|Project an 8-unit segment orthogonally onto a plane. Change its tilt.",
    turn,
  ),
  "11/hinh-hop-11": lab(
    h,
    scale,
    "Đường chéo|Space diagonal",
    (n) => Math.hypot(5, n),
    "√(3² + 4² + #²)",
    "Đáy hình hộp chữ nhật có kích thước 3 × 4. Đường chéo thay đổi thế nào?|The base measures 3 by 4. How does the space diagonal change?",
    prism,
  ),
  "11/thales-kg": lab(
    k,
    ratio,
    "Độ dài lát cắt|Section length",
    (n) => 10 * n,
    "10 × #",
    "Cắt hình chóp ở tỉ số k tính từ đỉnh. Cạnh đáy dài 10. Tìm cạnh tương ứng.|Cut at fraction k from the apex. Scale a base edge of length 10.",
    section,
  ),
  "11/thiet-dien-ss": lab(
    k,
    ratio,
    area,
    (n) => 36 * n * n,
    "36 × #²",
    "Đáy có diện tích 36. Dời mặt phẳng song song, k đo từ đỉnh.|Base area is 36. Move the parallel plane at scale k from the apex.",
    section,
  ),
  "11/goc-hai-dt-cheo": lab(
    deg,
    quarter,
    "Tích vô hướng đơn vị|Unit dot product",
    cos,
    "cos(#°)",
    "Tịnh tiến hai vectơ chỉ phương đơn vị về chung gốc rồi đo góc nhọn hoặc vuông.|Translate the unit directions to a common origin and measure their angle.",
    turn,
  ),
  "11/goc-duong-mat-11": lab(
    h,
    scale,
    "Góc nghiêng (°)|Inclination (°)",
    (n) => Math.atan(n / 5) / rad,
    "arctan(#/5) × 180/π",
    "Hình chiếu dài 5. Nâng một đầu đoạn thẳng lên độ cao h.|The projection has length 5. Raise one end to height h.",
    (_, v) => turn(v),
  ),
  "11/goc-nhi-dien-11": lab(
    deg,
    [0, 90, 20, 90, 5],
    d,
    (n) => 5 * sin(n),
    "5 sin(#°)",
    "Mở hai mặt như bìa sách. Điểm trên bìa cách gáy 5. Nó cách mặt bàn bao xa?|Open a cover like a book. How high is a point 5 units from the spine?",
    turn,
  ),
  "11/the-tich-goc": lab(
    deg,
    [15, 75, 30, 45, 5],
    vol,
    (n) => 36 * Math.tan(n * rad),
    "36 × tan(#°)",
    "Đáy vuông cạnh 6, mặt bên nghiêng góc α với đáy. Dùng h = 3 tan α.|A regular pyramid has base edge 6 and face angle α. Use h = 3 tan α.",
    (n) => roof(2.7 * Math.tan(n * rad)),
  ),
  "11/ty-so-the-tich": lab(
    k,
    ratio,
    "Tỉ số thể tích|Volume ratio",
    (n) => n ** 3,
    "#³",
    "So sánh phần hình chóp phía đỉnh với toàn khối khi tỉ số cạnh là k.|Compare the tip pyramid with the whole solid for edge ratio k.",
    section,
  ),
  "11/vdc-hinh-kg-11": lab(
    h,
    scale,
    "Trung đoạn|Slant height",
    (n) => Math.hypot(4, n),
    "√(4² + #²)",
    "Chóp đều đáy vuông cạnh 8. Nối đỉnh với trung điểm một cạnh đáy.|Join the apex of a regular square pyramid to the midpoint of an 8-unit base edge.",
    roof,
  ),
  "11/ung-dung-kg-11": lab(
    "Chiều cao cột (m)|Pole height (m)",
    [1, 10, 4, 8],
    "Dây neo (m)|Guy wire (m)",
    (n) => Math.hypot(6, n),
    "√(6² + #²)",
    "Cọc neo cách chân cột thẳng đứng 6 m. Tìm chiều dài dây căng.|An anchor is 6 m from a vertical pole. Find the taut wire length.",
    (n) => planePoint(6, n, 10),
  ),
  "11/kc-diem-mp": lab(
    z,
    both,
    d,
    Math.abs,
    "|#|",
    "Điểm A(2,3,z) cách mặt phẳng Oxy bao xa?|How far is A(2,3,z) from the xy-plane?",
    (n) => plane(n),
  ),
  "11/kc-diem-duong": lab(
    z,
    both,
    d,
    (n) => Math.hypot(4, n),
    "√(4² + #²)",
    "Đo khoảng cách từ (2,4,z) tới trục Ox bằng hình chiếu lên Oyz.|Project (2,4,z) onto the yz-plane to measure its distance to the x-axis.",
  ),
  "11/kc-song-song-kg": lab(
    z,
    [1, 6, 2, 5],
    d,
    (n) => n,
    "|# − 0|",
    "Dời đường thẳng song song phía trên mặt phẳng Oxy.|Move a parallel line above the xy-plane.",
    (n) => plane(n, "line"),
  ),
  "11/kc-cheo-nhau": lab(
    h,
    scale,
    d,
    (n) => n,
    "√(#²)",
    "Hai đường thẳng chéo nhau song song với hai trục Ox, Oy ở hai độ cao 0 và h. Đo đoạn vuông góc chung.|Two skew lines run along x and y at levels 0 and h. Measure their common perpendicular.",
    (n) => plane(n, "skew"),
  ),
  "12/quy-tac-vecto-kg": lab(
    z,
    both,
    length,
    (n) => Math.hypot(5, n),
    "√(3² + 4² + #²)",
    "Cộng ba bước vuông góc (3,0,0), (0,4,0), (0,0,z). Đo độ dời.|Add moves (3,0,0), (0,4,0), (0,0,z). Measure displacement.",
  ),
  "12/phan-tich-vecto": lab(
    a,
    both,
    "Tọa độ thứ ba|Third coordinate",
    (n) => 2 * n + 1,
    "2 × # + 1",
    "Lấy a(1,0,2) + (0,1,0) + (0,0,1). Thành phần nào tác động đến z?|For a(1,0,2) + (0,1,0) + (0,0,1), which terms change z?",
  ),
  "12/tich-vo-huong-hinh": lab(
    deg,
    [0, 180, 45, 120, 15],
    dot,
    (n) => 12 * cos(n),
    "3 × 4 × cos(#°)",
    "Hai cạnh chung đỉnh dài 3 và 4. Quan sát dấu tích vô hướng khi góc thay đổi.|Two incident edges have lengths 3 and 4. Watch the dot product change sign.",
    turn,
  ),
  "12/dong-phang-3-vecto": lab(
    z,
    [-5, 5, -2, 0],
    "Tích hỗn tạp|Triple product",
    (n) => 6 * n,
    "2 × 3 × #",
    "Với (2,0,0), (0,3,0), (1,1,z), tìm điều kiện đồng phẳng.|Make (2,0,0), (0,3,0) and (1,1,z) coplanar.",
    (n) => plane(n),
  ),
  "12/chung-minh-vecto-kg": lab(
    a,
    [0, 9, 3, 6],
    "Sai lệch tọa độ z|z discrepancy",
    (n) => n - 6,
    "# − 2 × 3",
    "Điểm (2,4,a) nằm trên đường thẳng qua O và (1,2,3) khi nào?|When is (2,4,a) on the line through O and (1,2,3)?",
  ),
  "12/tinh-goc-do-dai-vecto": lab(
    deg,
    [0, 180, 45, 120, 15],
    "Độ dài tổng|Length of sum",
    (n) => Math.sqrt(2 + 2 * cos(n)),
    "√(2 + 2 cos(#°))",
    "Cộng hai vectơ đơn vị trong không gian. Khi nào tổng cũng dài 1?|Add two unit vectors. When is their sum also a unit vector?",
    turn,
  ),
  "12/toa-do-hoa-hinh": lab(
    h,
    scale,
    "Cosin góc với Oz|Cosine with z-axis",
    (n) => n / Math.hypot(5, n),
    "#/√(25 + #²)",
    "Đặt hình hộp theo ba trục. Đường chéo (3,4,h) tạo góc nào với trục đứng?|Align a box with the axes. How does diagonal (3,4,h) incline to the vertical?",
    prism,
  ),
  "12/tinh-tich-co-huong": lab(
    a,
    both,
    "Thành phần z|z component",
    (n) => 2 * n - 1,
    "2 × # − 1",
    "Tính thành phần z của (2,1,0) × (1,a,0). Thử đổi thứ tự hai vectơ.|Compute the z component of (2,1,0) × (1,a,0). What if you swap them?",
  ),
  "12/dien-tich-tam-giac": lab(
    deg,
    [0, 180, 30, 90, 15],
    area,
    (n) => 12 * sin(n),
    "6 × 4 × sin(#°)/2",
    "Hai cạnh dài 6 và 4. Dùng nửa độ dài tích có hướng để tìm diện tích lớn nhất.|For sides 6 and 4, maximise half the cross product magnitude.",
    turn,
  ),
  "12/the-tich-hon-tap": lab(
    h,
    scale,
    vol,
    (n) => 2 * n,
    "|3 × 4 × #|/6",
    "Tứ diện có ba cạnh đôi một vuông góc dài 3, 4, h tại một đỉnh. Tính thể tích.|Find the tetrahedron volume for perpendicular edges 3, 4, h at one vertex.",
  ),
  "12/mp-qua-ba-diem": lab(
    "Đoạn chắn Oz|z-intercept",
    scale,
    "Cao độ tại (1,1)|Height at (1,1)",
    (n) => n / 2,
    "# × (1 − 1/4 − 1/4)",
    "Mặt phẳng qua (4,0,0), (0,4,0), (0,0,a). Tìm z khi x = y = 1.|For the plane through (4,0,0), (0,4,0), (0,0,a), find z at x = y = 1.",
  ),
  "12/pt-dt-oxyz": lab(
    t,
    both,
    "Tọa độ z|z coordinate",
    (n) => 3 - 2 * n,
    "3 − 2 × #",
    "Đi từ (1,2,3) theo vectơ (2,1,−2). Theo dõi tọa độ cuối.|Travel from (1,2,3) along (2,1,−2). Track the last coordinate.",
  ),
  "12/doan-thang-oxyz": lab(
    t,
    [0, 1, 0.2, 0.5, 0.1],
    "Tọa độ x|x coordinate",
    (n) => 2 + 6 * n,
    "2 + (8 − 2) × #",
    "Nội suy từ A(2,0,1) tới B(8,2,5). Khi nào tới trung điểm?|Interpolate from A(2,0,1) to B(8,2,5). Locate the midpoint.",
    (_, v) => ruler(v, 0, 10, 5),
  ),
  "12/pt-mp-dang": lab(
    a,
    both,
    "Hệ số D|Constant D",
    (n) => -3 - 2 * n,
    "−3 − 2 × #",
    "Mặt phẳng x + 2y + 2z + D = 0 đi qua (1,1,a). Tìm D.|Determine D so x + 2y + 2z + D = 0 contains (1,1,a).",
  ),
  "12/lap-dt-mp": lab(
    t,
    both,
    "Giá trị x + y + z|Sum x + y + z",
    (n) => 3 * n,
    "3 × #",
    "Đường thẳng qua O vuông góc mặt phẳng x + y + z = 9. Tìm điểm cắt (t,t,t).|Intersect the normal through O with x + y + z = 9 at (t,t,t).",
  ),
  "12/tich-vo-huong-kg": lab(
    a,
    [-5, 5, 0, -4],
    dot,
    (n) => n + 4,
    "1 × # + 2 × 1 + 2 × 1",
    "Điều chỉnh a để (1,2,2) vuông góc với (a,1,1).|Make (1,2,2) perpendicular to (a,1,1).",
  ),
  "12/goc-hai-dt-kg": lab(
    deg,
    [0, 180, 30, 120, 15],
    "Góc hai đường (°)|Line angle (°)",
    (n) => Math.min(n, 180 - n),
    "min(#, 180 − #)",
    "Đổi góc hai vectơ chỉ phương. Vì sao góc hai đường không vượt 90°?|Vary the direction vectors. Why is the line angle at most 90°?",
    turn,
  ),
  "12/song-song-vuong-goc-mp": lab(
    deg,
    [0, 90, 30, 90, 5],
    "Cosin góc hai mặt|Cosine of plane angle",
    cos,
    "cos(#°)",
    "Điều chỉnh góc nhọn hoặc vuông giữa hai pháp tuyến đơn vị. Khi nào hai mặt vuông góc?|Adjust the angle between unit normals. When are the planes perpendicular?",
    turn,
  ),
  "12/duong-mat-quan-he": lab(
    "Góc với pháp tuyến (°)|Angle to normal (°)",
    quarter,
    "Góc với mặt phẳng (°)|Angle to plane (°)",
    (n) => 90 - n,
    "90 − #",
    "So sánh góc với pháp tuyến và góc với mặt phẳng.|Compare the angles to a normal and its plane.",
    turn,
  ),
  "12/vtt-hai-dt": lab(
    z,
    [-5, 5, 3, 0],
    d,
    Math.abs,
    "|#|",
    "Một đường trùng Ox, đường kia qua (0,0,z) song song Oy. Tìm lúc chúng cắt nhau.|Intersect the x-axis with a line through (0,0,z) parallel to y.",
    (n) => plane(n, "skew"),
  ),
  "12/giao-hai-dt": lab(
    t,
    [-3, 5, 1, 3],
    "Sai lệch tung độ|Gap in y",
    (n) => 2 * n - 6,
    "2 × # − 6",
    "So sánh (t,2t,1) với (t,6,1). Tìm giao điểm.|Compare (t,2t,1) with (t,6,1). Find the intersection.",
  ),
  "12/duong-cat-hai-dt": lab(
    t,
    [-5, 5, 2, 0],
    length,
    (n) => Math.hypot(4, n),
    "√(4² + #²)",
    "Nối (t,0,0) trên Ox tới (0,0,4) trên đường song song Oy. Tìm đoạn ngắn nhất.|Join (t,0,0) to (0,0,4) on the line parallel to y. Minimise length.",
  ),
  "12/dt-trong-mp": lab(
    t,
    both,
    "Cao độ bị loại|Removed height",
    (n) => n + 1,
    "# + 1",
    "Chiếu (t,2t,t + 1) lên Oxy. Tọa độ nào trở thành 0?|Project (t,2t,t + 1) onto the xy-plane. Which coordinate becomes zero?",
    (_, v) => plane(v),
  ),
  "12/kc-hai-dt": lab(
    z,
    both,
    d,
    Math.abs,
    "|#|",
    "Hai đường (t,0,0) và (0,s,z) có đoạn vuông góc chung dài bao nhiêu khi z khác 0?|For (t,0,0) and (0,s,z), measure the common perpendicular when z is nonzero.",
    (n) => plane(n, "skew"),
  ),
  "12/hinh-chieu-dx": lab(
    z,
    both,
    "Cao độ ảnh|Reflected z",
    (n) => -n,
    "−1 × #",
    "Đối xứng điểm (1,2,z) qua Oxy. Hình chiếu của hai điểm ở đâu?|Reflect (1,2,z) across the xy-plane. Where do both points project?",
    (n) => plane(n, "mirror"),
  ),
  "12/mat-cau-tx": lab(
    z,
    [0, 6, 1, 4],
    "Khoảng cách trừ bán kính|Distance minus radius",
    (n) => n - 4,
    "|#| − 4",
    "Mặt cầu tâm O bán kính 4. Khi nào mặt phẳng ngang tiếp xúc?|When is the horizontal plane tangent to the sphere of radius 4 at O?",
    (n) => (
      <>
        {sphere(4)}
        <Line from={[54, 124 - 11 * n]} to={[311, 124 - 11 * n]} color={clay} />
      </>
    ),
  ),
  "12/pt-mat-cau-tq": lab(
    r,
    scale,
    "Hằng số tự do|Constant term",
    (n) => 14 - n * n,
    "1² + 2² + 3² − #²",
    "Khai triển phương trình mặt cầu tâm (1,2,3). Hệ số tự do thay đổi thế nào?|Expand the sphere centred at (1,2,3). Track the constant term.",
    sphere,
  ),
  "12/cau-cat-mp-dt": lab(
    d,
    [0, 5, 1, 3, 0.25],
    "Bán kính giao tuyến|Section radius",
    (n) => Math.sqrt(25 - n * n),
    "√(5² − #²)",
    "Cắt mặt cầu bán kính 5 bằng mặt phẳng cách tâm d. Quan sát đường tròn giao tuyến.|Slice a sphere of radius 5 at distance d. Observe the intersection circle.",
    (n, y) => (
      <>
        {sphere(8)}
        <ellipse cx={180} cy={124 - 17.6 * n} rx={17.6 * y} ry={4 * y} stroke={clay} fill="none" strokeWidth={3} />
      </>
    ),
  ),
  "12/hai-cau-kc-ss": lab(
    "Khoảng cách hai tâm|Centre distance",
    [1, 10, 3, 6],
    "d − (R + r)|d − (R + r)",
    (n) => n - 6,
    "# − (4 + 2)",
    "Hai mặt cầu bán kính 4 và 2 tiếp xúc ngoài khi nào?|When are spheres of radii 4 and 2 externally tangent?",
    (n) => bars([n, 6], ["d", "R + r"]),
  ),
  "12/tiep-dien-cau": lab(
    r,
    scale,
    "Vế phải của phương trình tiếp diện|Right side of the tangent plane equation",
    (n) => n * n,
    "#²",
    "Tiếp diện của mặt cầu tâm O tại M(r,0,0) có pháp tuyến OM. Tìm c trong phương trình rx = c.|At M(r,0,0) the radius is normal to the tangent plane of a sphere centred at O. Find c in rx = c.",
    (n) => (
      <>
        {sphere(n)}
        <Line from={[180 + 11 * n, 18]} to={[180 + 11 * n, 230]} color={clay} />
        {text(195 + 11 * n, 113, "M")}
      </>
    ),
  ),
  "12/kc-diem-oxyz": lab(
    z,
    both,
    d,
    (n) => Math.abs(3 + 2 * n) / 3,
    "|1 + 2 + 2 × #|/3",
    "Đo khoảng cách từ (1,1,z) đến mặt phẳng x + 2y + 2z = 0.|Measure the distance from (1,1,z) to x + 2y + 2z = 0.",
  ),
  "12/mp-cuc-tri-oxyz": lab(
    "Hoành độ M|x of M",
    [0, 8, 1, 4],
    "MA + MB|MA + MB",
    (n) => Math.hypot(n, 3) + Math.hypot(8 - n, 3),
    "√(#² + 9) + √((8 − #)² + 9)",
    "M(x,0,0), A(0,0,3), B(8,0,3). Phản xạ A qua Oxy để tối thiểu hóa tổng.|Reflect A(0,0,3) in the xy-plane to minimise the sum for M(x,0,0) and B(8,0,3).",
  ),
  "12/cuc-tri-hieu-oxyz": lab(
    "Hoành độ M|x of M",
    [-3, 8, 2, 6],
    "MA − MB|MA − MB",
    (n) => Math.abs(n) - Math.abs(n - 5),
    "|#| − |# − 5|",
    "Trên Ox, A ở 0 và B ở 5. Khi nào hiệu đạt độ dài AB?|On the x-axis A is at 0 and B at 5. When does the difference equal AB?",
    (n) => ruler(n, -4, 9, 5),
  ),
  "12/tong-hop-oxyz": lab(
    "Đoạn chắn Oz|z-intercept",
    scale,
    vol,
    (n) => 2 * n,
    "3 × 4 × #/6",
    "Mặt phẳng chắn các trục tại 3, 4, h. Tìm thể tích tứ diện với gốc O.|A plane has intercepts 3, 4 and h. Find the tetrahedron volume with O.",
  ),
  "12/mp-chua-dt-cuc-tri": lab(
    "Góc xoay (°)|Rotation (°)",
    [0, 90, 25, 90, 5],
    d,
    (n) => 5 * sin(n),
    "5 × sin(#°)",
    "Xoay Oxy quanh Ox. Tìm khoảng cách lớn nhất từ (0,5,0) tới mặt phẳng.|Rotate the xy-plane around x. Maximise the distance from (0,5,0) to the plane.",
    turn,
  ),
  "12/cuc-tri-mat-cau": lab(
    "Góc ở tâm (°)|Central angle (°)",
    [0, 180, 60, 180, 15],
    d,
    (n) => Math.sqrt(34 - 30 * cos(n)),
    "√(5² + 3² − 30 cos(#°))",
    "OA = 5, M trên mặt cầu tâm O bán kính 3. Tìm AM lớn nhất.|OA = 5 and M is on the sphere of radius 3 at O. Maximise AM.",
    (n) => (
      <>
        {circle(78)}
        <Line from={[310, 124]} to={[180 + 78 * cos(n), 124 - 78 * sin(n)]} color={clay} />
      </>
    ),
  ),
  "12/vdc-dung-hinh-oxyz": lab(
    t,
    both,
    r,
    (n) => Math.hypot(3, n),
    "√(3² + #²)",
    "Tâm I(t,0,0) chạy trên Ox. Mặt cầu qua (0,3,0) có bán kính nào?|Move centre I(t,0,0) on x. Find the radius through (0,3,0).",
    (n) => (
      <>
        <circle cx={200 + 15 * n} cy={126} r={15 * Math.hypot(3, n)} fill="none" stroke={teal} />
        <Dot at={[200, 81]} color={clay} />
        <Dot at={[200 + 15 * n, 126]} />
      </>
    ),
  ),
  "12/vdc-cuc-tri-binh-phuong": lab(
    "Hoành độ M|x of M",
    [-2, 8, 1, 3],
    "MA² + MB²|MA² + MB²",
    (n) => n * n + (n - 6) ** 2,
    "#² + (# − 6)²",
    "A(0,0,0), B(6,0,0). Tìm M trên Ox để tổng bình phương nhỏ nhất.|For A(0,0,0) and B(6,0,0), minimise the sum of squared distances on x.",
  ),
  "12/ung-dung-oxyz-thuc-te": lab(
    "Độ cao (km)|Altitude (km)",
    [0, 8, 2, 4, 0.5],
    "Khoảng cách tới radar (km)|Radar distance (km)",
    (n) => Math.hypot(3, n),
    "√(3² + #²)",
    "Máy bay cách đài 3 km theo phương ngang. Tìm độ cao ở biên phủ sóng 5 km.|An aircraft is 3 km horizontally from a radar. Find the altitude at the 5 km range limit.",
    (n) => planePoint(3, n, 8),
  ),
};
