import { problem, type Extension } from "./types.ts";

export const geometry = {
  "vector": {
    title: ["Lực nào thực sự kéo xe đi?", "Which part of a force moves a cart?"],
    reasoning: ["Chọn vectơ đơn vị $u$ cùng chiều chuyển động thẳng. Tách lực không đổi $F$ thành $(F\\cdot u)u$ và phần vuông góc. Chỉ phần thứ nhất sinh công trên quãng đường $s$, nên $W=s(F\\cdot u)$.", "Let $u$ be a unit vector along a straight displacement. Split a constant force $F$ into $(F\\cdot u)u$ and a perpendicular part. Only the first does work over distance $s$, so $W=s(F\\cdot u)$."],
    example: ["Lực $(6,8)$ N kéo xe đi 5 m theo trục ngang dương. Lực có độ lớn 10 N nhưng phần ngang chỉ 6 N. Công bằng 30 J.", "A force of $(6,8)$ N pulls a cart 5 m along the positive horizontal axis. Its magnitude is 10 N but its horizontal component is only 6 N. The work is 30 J."],
    caution: ["Thành phần ngược chiều làm công âm. Lấy trị tuyệt đối sẽ mất thông tin này.", "A component against motion does negative work. Taking absolute values loses that information."],
    exercises: [
      problem(23, ["Tính công (J) của lực $(3,4)$ N khi độ dời là $(1,5)$ m.", "Find the work in J for a force $(3,4)$ N and displacement $(1,5)$ m."],
        ["Nhân từng cặp tọa độ rồi cộng.", "Multiply matching coordinates and add."], "$W=3\\cdot 1+4\\cdot 5=23$."),
      problem(-12, ["Lực $(-3,7)$ N tác dụng khi xe đi 4 m theo chiều dương trục ngang. Công (J)?", "A force $(-3,7)$ N acts over 4 m along the positive horizontal axis. Work in J?"],
        ["Độ dời theo phương đứng bằng 0.", "Vertical displacement is zero."], "$W=(-3)\\cdot 4+7\\cdot 0=-12$."),
    ],
  },
  "analytic": {
    title: ["Vùng phủ sóng dọc một con đường", "Signal coverage along a road"],
    reasoning: ["Một đường thẳng cách tâm đường tròn bán kính $R$ một khoảng $d<R$. Đường vuông góc từ tâm chia đôi dây cung. Theo Pythagore, chiều dài dây bằng $2\\sqrt{R^2-d^2}$.", "A line passes a circle of radius $R$ at distance $d<R$ from its centre. The perpendicular from the centre bisects the chord. Pythagoras gives length $2\\sqrt{R^2-d^2}$."],
    example: ["Trạm có bán kính phủ sóng 5 km. Đường thẳng cách trạm 3 km đi qua vùng phủ sóng một đoạn $2\\sqrt{25-9}=8$ km.", "A transmitter covers a disk of radius 5 km. A straight road 3 km from the transmitter has $2\\sqrt{25-9}=8$ km of coverage."],
    caution: ["Nếu $d=R$ chỉ có một tiếp điểm. Nếu $d>R$ thì con đường nằm ngoài vùng phủ sóng.", "At $d=R$ there is only a point of tangency. For $d>R$ the road misses the disk."],
    exercises: [
      problem(24, ["Bán kính 13 km, đường thẳng cách tâm 5 km. Đoạn được phủ dài bao nhiêu km?", "Radius 13 km, road 5 km from the centre. How many kilometres are covered?"],
        ["Tìm nửa dây trước.", "Find the half-chord first."], "$2\\sqrt{169-25}=24$."),
      problem(8, ["Đường thẳng được phủ 12 km trong đĩa bán kính 10 km. Khoảng cách tới tâm (km)?", "A line has 12 km of coverage in a disk of radius 10 km. Distance to centre in km?"],
        ["Dùng nửa độ dài 12 km.", "Use half of 12 km."], "$d=\\sqrt{10^2-6^2}=8$."),
    ],
  },
  "triangle": {
    title: ["Đổ nước vào bình hình nón", "Filling a conical vessel"],
    reasoning: ["Bình hình nón có đỉnh ở dưới, trục thẳng đứng. Ở độ sâu $h$ tính từ đỉnh, bán kính mặt nước bằng $Rh/H$ do tam giác đồng dạng. Thay vào công thức thể tích nón cho tỉ lệ thể tích đã đổ đầy $(h/H)^3$.", "A vertical cone stands tip down. At depth $h$ from the tip, similar triangles give surface radius $Rh/H$. Substitution into the cone volume formula gives the filled fraction $(h/H)^3$."],
    example: ["Bình đầy chứa 8 lít. Rót đến nửa chiều cao thì bán kính cũng giảm một nửa. Diện tích mặt nước còn một phần tư, thể tích là $8/8=1$ lít.", "A full cone holds 8 litres. At half height the radius also halves. Surface area falls to one quarter, so the volume is $8/8=1$ litre."],
    caution: ["Quy tắc lũy thừa ba cần hai khối đồng dạng. Khi đáy lớn ở dưới, phần nước thường là nón cụt.", "The cubic rule needs similar solids. With the wide base at the bottom the water usually forms a frustum."],
    exercises: [
      problem(8, ["Bình nón đỉnh dưới chứa tối đa 27 lít. Nước cao bằng 2/3 chiều cao bình. Có bao nhiêu lít?", "A tip-down cone holds 27 litres. How many litres at two thirds of the height?"],
        ["Lập phương tỉ số chiều cao.", "Cube the height ratio."], "$27(2/3)^3=8$."),
      problem(5, ["Bình nón đỉnh dưới cao 20 cm. Nước chiếm 1/64 thể tích. Độ sâu (cm)?", "A tip-down cone is 20 cm tall and 1/64 full by volume. Depth in cm?"],
        ["Lấy căn bậc ba.", "Take a cube root."], "$h=20\\sqrt[3]{1/64}=5$."),
    ],
  },
  "linear-algebra": {
    title: ["Biến đổi hình và diện tích có hướng", "Transformations and signed area"],
    reasoning: ["Hai cột của ma trận thực $2\\times 2$ là ảnh của hai vectơ cơ sở. Chúng căng thành hình bình hành có diện tích bằng trị tuyệt đối của định thức. Dấu âm cho biết phép biến đổi đảo hướng.", "The two columns of a real $2\\times 2$ matrix are the images of the basis vectors. They span a parallelogram of area equal to the absolute determinant. A negative sign indicates orientation reversal."],
    example: ["Phép $(x,y)\\mapsto(2x+y,3x)$ có định thức $2\\cdot 0-1\\cdot 3=-3$. Một tam giác diện tích 4 biến thành tam giác diện tích 12 và thứ tự quay của ba đỉnh bị đảo.", "The map $(x,y)\\mapsto(2x+y,3x)$ has determinant $2\\cdot 0-1\\cdot 3=-3$. A triangle of area 4 becomes one of area 12 with reversed vertex orientation."],
    caution: ["Định thức 1 bảo toàn diện tích nhưng phép trượt vẫn có thể thay đổi góc và độ dài.", "Determinant 1 preserves area, yet a shear may change angles and lengths."],
    exercises: [
      problem(30, ["Phép $(x,y)\\mapsto(x+2y,3x+y)$ biến hình diện tích 6 thành hình có diện tích bao nhiêu?", "Under $(x,y)\\mapsto(x+2y,3x+y)$, what is the image area of a region of area 6?"],
        ["Tính trị tuyệt đối của định thức.", "Take the absolute determinant."], "$6|1-2\\cdot 3|=30$."),
      problem(0, ["Ảnh của hình vuông đơn vị qua $(x,y)\\mapsto(x+y,2x+2y)$ có diện tích bao nhiêu?", "What is the area of the image of the unit square under $(x,y)\\mapsto(x+y,2x+2y)$?"],
        ["Hai hàng tỉ lệ.", "The rows are proportional."], "$|1\\cdot 2-1\\cdot 2|=0$."),
    ],
  },
  "linalg": {
    title: ["Xấp xỉ tốt nhất bằng phép chiếu", "Best approximation by projection"],
    reasoning: ["Tìm $t$ để $tu$ gần $b$ nhất với $u\\ne0$. Phần dư $r=b-tu$ phải vuông góc với $u$ vì dịch dọc đường thẳng có thể loại mọi thành phần song song. Do đó $t=(u\\cdot b)/(u\\cdot u)$.", "To approximate $b$ by $tu$ with $u\\ne0$, the residual $r=b-tu$ must be orthogonal to $u$. Moving along the line eliminates any parallel component. Thus $t=(u\\cdot b)/(u\\cdot u)$."],
    example: ["Với $b=(3,1)$ và $u=(1,1)$, ta có $t=2$. Điểm gần nhất là $(2,2)$. Phần dư $(1,-1)$ có tích vô hướng với $u$ bằng 0.", "For $b=(3,1)$ and $u=(1,1)$ we obtain $t=2$. The nearest point is $(2,2)$. The residual $(1,-1)$ has zero dot product with $u$."],
    caution: ["Hệ số $t$ phụ thuộc vào độ dài của $u$. Điểm chiếu $tu$ vẫn giữ nguyên khi đổi thang đo vectơ chỉ phương.", "The coefficient depends on the length of $u$. Rescaling the direction leaves the projected point unchanged."],
    exercises: [
      problem(2, ["Với $u=(2,1)$ và $b=(4,2)$, tìm hệ số chiếu $t$.", "For $u=(2,1)$ and $b=(4,2)$, find the projection coefficient $t$."],
        ["Mẫu số là bình phương độ dài.", "Divide by squared length."], "$t=(8+2)/(4+1)=2$."),
      problem(8, ["Tìm bình phương khoảng cách từ $(5,1)$ đến đường $y=x$.", "Find the squared distance from $(5,1)$ to $y=x$."],
        ["Chiếu lên hướng $(1,1)$.", "Project onto $(1,1)$."], "$t=(5+1)/2=3$, $(5-3)^2+(1-3)^2=8$."),
    ],
  },
  "discrete": {
    title: ["Đếm số đường nối dự phòng", "Counting redundant links"],
    reasoning: ["Trong mạng vô hướng liên thông gồm $n$ đỉnh, có thể bỏ một cạnh trên chu trình mà vẫn nối được mọi đỉnh. Lặp đến khi còn cây. Cây có $n-1$ cạnh vì mỗi lần nối thêm một đỉnh mới chỉ cần một cạnh.", "In a connected undirected network with $n$ vertices, removing one cycle edge preserves connectivity. Repeat until a tree remains. A tree has $n-1$ edges since each new vertex attaches by one edge."],
    example: ["Mạng 8 đỉnh, 11 cạnh có thể bỏ tối đa $11-(8-1)=4$ cạnh mà vẫn liên thông. Giữ một cây khung rồi bỏ các cạnh còn lại.", "An 8-vertex network with 11 edges can lose at most $11-(8-1)=4$ edges while staying connected. Keep a spanning tree and remove the other edges."],
    caution: ["Không thể bỏ tùy ý số cạnh đó. Chỉ cần cắt một cạnh cầu là mạng bị tách.", "The choice matters. Removing a single bridge disconnects the network."],
    exercises: [
      problem(6, ["Mạng vô hướng liên thông có 12 đỉnh và 17 cạnh. Bỏ tối đa mấy cạnh để vẫn liên thông?", "A connected undirected graph has 12 vertices and 17 edges. How many edges can be removed while preserving connectivity?"],
        ["Giữ một cây khung.", "Keep a spanning tree."], "$17-(12-1)=6$."),
      problem(9, ["Rừng có 12 đỉnh chia thành 3 cây. Có bao nhiêu cạnh?", "A forest has 12 vertices in 3 trees. How many edges?"],
        ["Mỗi cây có số cạnh ít hơn số đỉnh một đơn vị.", "Each tree has one fewer edge than vertices."], "$\\sum_{i=1}^3(n_i-1)=12-3=9$."),
    ],
  },
} satisfies Record<string, Extension>;
