import { arrow, badge, blue, box, columns, dot, flow, gold, guide, ink, label, line, mint, pair,
  paper, path, peach, picture, portion, repeat, rust, sky, span, teal, tiles, type Scenes } from "./drawing.tsx";
import { grouped, plot, venn } from "./plots.tsx";
import { cuboid, ramp, wheel } from "./solids.tsx";
import { upper12 } from "./upper12.tsx";
import { upper1011 } from "./upper1011.tsx";

function choose(ordered: boolean) {
  return <>{repeat(8,i=><>{dot(40+40*i,36,16,mint,teal)}{label(40+40*i,36,i+1,teal,16)}</>)}
    {arrow(180,64,180,96)}
    {ordered ? <>{badge(111,129,120,"Đội trưởng",false,17)}{badge(249,129,120,"Đội phó",true,17)}</>
      : <>{box(95,102,170,56,peach,rust,26)}{repeat(3,i=>label(130+i*50,130,"?",rust,22))}</>}</>;
}

function branches(left: string, right: string, a: string, b: string, c: string, d: string) {
  return <>{dot(26,88,6,teal)}{repeat(2,i=>{
    const y = i?127:49;
    return <>{line(26,88,71,y,teal)}{badge(131,y,126,i?right:left,false,16)}
      {arrow(200,y,225,y,rust)}{badge(287,y,112,i?b:a,true,16)}
      {label(131,y-30,i?d:c,ink,15)}</>;
  })}</>;
}

function sequence(fn: (n:number)=>number, max: number, note: string) {
  return <>{arrow(32,140,317,140,ink,2)}{arrow(39,147,39,16,ink,2)}{label(332,140,"n")}
    {repeat(10,i=><>{dot(61+i*25,140-fn(i+1)*100/max,5,teal)}
      {(i===0||i===9) && label(61+i*25,158,i+1,ink,16)}</>)}
    {label(180,18,note,rust,17)}</>;
}

function plane(distance: boolean) {
  return <>{path("M41 137 L117 72 L314 92 L238 157Z",mint)}
    {dot(179,112,4,teal)}{line(179,112,179,27,rust,2.8,true)}
    {distance && path("M179 97 L193 99 V114 L179 112","none",rust,2)}
    {dot(179,27,5,rust)}{label(245,29,distance?"(3, 4, 5)":"z = ?",rust)}
    {label(98,54,distance?"d = ?":"(3, 2)",teal)}
    {label(168,132,distance?"2x + y + 2z = 8":"2x + y + z = 12",ink,16)}</>;
}

function testStatistic(t: boolean) {
  return <>{label(180,22,t?"n = 16    s = 4":"n = 36    σ = 6",ink,17)}
    {path("M37 123 C110 123 112 48 179 48 S248 123 323 123","none",teal,3)}
    {line(34,123,326,123)}{line(179,48,179,123,guide,2,true)}{line(249,82,249,123,rust,3)}
    {label(151,145,t?"μ₀ = 20":"μ₀ = 50",teal,17)}{label(270,145,t?"x̄ = 23":"x̄ = 52",rust,17)}</>;
}

export const upper: Scenes = {
  "10/menh-de-bai": ["Bốn mã chẵn 8, 10, 12, 14 cần kiểm tra điều kiện chia hết cho 4.", ()=>tiles([8,10,12,14],"Chia hết cho 4 ?")],
  "10/phep-tap": ["Hai vòng chơi cờ và chơi bóng lần lượt có tổng 23 và 19 bạn, phần chung có 7 bạn.", ()=>
    venn("Cờ","Bóng","7","Cờ có 23 bạn, bóng có 19 bạn")],
  "10/bpt-hai": ["Từ 50 thanh làm 7 bàn, mỗi bàn 4 thanh. Phần còn lại làm ghế với 2 thanh mỗi ghế.", ()=>
    portion(28,50,"50 thanh","7 bàn × 4","2 thanh/ghế")],
  "10/he-bpt": ["Xe có 12 chỗ, 4 chỗ đã có kiện 15 kg. Mỗi kiện thêm nặng 6 kg, giới hạn 100 kg.", ()=><>
    {repeat(12,i=><>{box(34+i%6*49,18+Math.floor(i/6)*51,46,46,i<4?mint:paper,i<4?teal:guide,5)}
      {i<4 && picture("parcel",57+i*49,41,40)}</>)}
    {label(180,145,"4 × 15 kg + x × 6 kg ≤ 100 kg",ink,17)}</>],
  "10/do-thi": ["Độ cao của bóng theo thời gian là một parabol quay xuống. Đường đứt nối đỉnh với trục thời gian.", ()=>
    plot({x:[0,4],y:[0,23],f:t=>-5*t*t+20*t+1,axes:["t","h"],marks:[[2,"?"]],notes:["Độ cao","t đỉnh = ?"]})],
  "10/dau-tam-thuc": ["Đường lợi nhuận là parabol quay xuống cắt trục ngang tại 3 và 9.", ()=>
    plot({x:[0,11],y:[-28,13],f:x=>-(x-3)*(x-9),axes:["x","P"],marks:[[3,"3"],[9,"9"]],notes:["P > 0","x nguyên"]})],
  "10/bpt-bac-hai": ["Vườn hình chữ nhật có hai cạnh x và 12 trừ x, diện tích ít nhất 32 mét vuông.", ()=><>
    {box(86,42,223,118,mint)}{label(196,21,"12 − x")}{label(54,101,"x")}{label(197,101,"S ≥ 32 m²",teal,21)}</>],
  "10/quy-ve-bac-hai": ["Tìm giao điểm của đường căn bậc hai của x cộng 6 với đường y bằng x, ở miền x không âm.", ()=>
    plot({x:[0,6],y:[0,6.4],f:x=>Math.sqrt(x+6),second:x=>x,notes:["√(x + 6)","y = x","x ≥ 0"]})],
  "10/gtlg": ["Vectơ lực hướng lên trái, tạo góc 120° với hướng chuyển động sang phải. Hình chiếu nằm trên trục ngang.", ()=><>
    {arrow(36,140,321,140,ink)}{arrow(172,140,108,29.15,teal,4)}
    {line(108,29.15,108,140,guide,2,true)}{arrow(172,140,108,140,rust,4)}
    {path("M209 140 A37 37 0 0 0 153.5 107.96","none",ink,2)}
    {label(205,85,"120°")}{label(62,40,"20 N",teal)}{label(303,157,"x")}{label(140,157,"?",rust)}</>],
  "10/dinh-li-sin": ["Cạnh dài 15 m đối diện góc 30°, cạnh cần tìm đối diện góc vuông.", ()=>ramp(190,190/Math.sqrt(3),"","15 m","? m","30°")],
  "10/giai-tam-giac": ["Hai cạnh 5 m và 8 m hợp góc 60°, cần tìm cạnh nối hai đầu mút.", ()=><>
    {path("M67 145 L137 23.76 L291 145Z",mint)}{line(137,23.76,291,145,rust,3)}
    {label(75,69,"5 m")}{label(180,161,"8 m")}{label(119,120,"60°",teal)}{label(239,66,"?",rust,23)}</>],
  "10/tong-hieu": ["Ba vectơ nối đuôi nhau. Hai bước (3, 4) rồi một bước (−1, 2).", ()=><>
    {arrow(38,151,188,151,ink,2)}{arrow(52,159,52,15,ink,2)}
    {label(195,151,"x")}{label(33,18,"y")}
    {arrow(52,151,88,103,teal,3.5)}{arrow(88,103,124,55,teal,3.5)}{arrow(124,55,112,31,rust,3.5)}
    {line(112,31,112,151,guide,2,true)}{label(248,58,"2 × (3, 4)",teal)}{label(248,106,"(−1, 2)",rust)}</>],
  "10/tich-vh": ["Hai vectơ cùng gốc, lực (4, 3) hướng lên phải, độ dời (5, −2) hướng xuống phải.", ()=><>
    {arrow(26,101,218,101,ink,1.8)}{arrow(58,159,58,18,ink,1.8)}
    {arrow(58,101,158,26,teal,4)}{arrow(58,101,183,151,rust,4)}{dot(58,101,5,ink)}
    {label(239,38,"(4, 3) N",teal)}{label(265,140,"(5, −2) m",rust)}</>],
  "10/hoc-may-tiep-10": ["Hai nhánh mang giá trị 6 và 18 có trọng số tương ứng 0,75 và 0,25. Kết quả là tổng hai tích.", ()=><>
    {repeat(2,i=><>{badge(52,45+i*86,58,i?18:6)}{label(143,45+i*86,i?"× 0,25":"× 0,75",ink,18)}
      {arrow(189,45+i*86,235,81+14*i)}</>)}
    {dot(259,88,22,peach,rust)}{label(259,88,"+",rust,23)}{arrow(289,88,315,88)}{label(332,88,"?")}</>],
  "10/duong-thang": ["Hai điểm (0, 3) và (4, 11) nằm trên đường thẳng. Tìm độ cao tại x bằng 7.", ()=>
    plot({x:[0,8],y:[0,20],f:x=>2*x+3,marks:[[0,"0"],[4,"4"],[7,"7"]],notes:["(0, 3)","(4, 11)","y(7) = ?"]})],
  "10/duong-tron": ["Tâm vùng phủ sóng là (2, 3). Bán kính nối tâm với điểm (5, 7) trên biên.", ()=><>
    {dot(145,87,70,mint,teal)}{arrow(47,129,252,129,ink,1.8)}{arrow(117,160,117,13,ink,1.8)}
    {line(145,87,187,31,rust,3)}{dot(145,87,5,ink)}{dot(187,31,5,rust)}
    {label(169,107,"(2, 3)",ink,16)}{label(245,28,"(5, 7)",rust)}
    {label(267,129,"x")}{label(100,17,"y")}</>],
  "10/ba-conic": ["Elip có hai bán trục dài 13 m và 5 m. Hai tiêu điểm nằm trên trục lớn.", ()=><>
    <ellipse cx="180" cy="88" rx="156" ry="60" stroke={teal} fill={mint} strokeWidth="2.5"/>
    {line(24,88,336,88)}{line(180,28,180,148)}{dot(36,88,5,rust)}{dot(324,88,5,rust)}
    {label(245,68,"13 m")}{label(150,60,"5 m")}{label(59,109,"F₁",rust)}{label(300,109,"F₂",rust)}</>],
  "10/quy-tac": ["Ba tuyến xe vào cùng một ga, từ ga tỏa ra bốn chuyến tàu.", ()=><>
    {repeat(3,i=>arrow(73,35+53*i,145,75+13*i))}
    {repeat(4,i=>arrow(215,70+i*12,285,22+i*44,rust))}
    {badge(180,88,66,"Ga")}{picture("bus",39,85,61)}{picture("train",320,86,61)}</>],
  "10/hoan-vi": ["Tám ứng viên đánh số từ 1 đến 8, hai vị trí khác nhau là đội trưởng và đội phó.", ()=>choose(true)],
  "10/to-hop-bai": ["Tám người được đánh số. Cần chọn một nhóm ba người, các vị trí ngang nhau.", ()=>choose(false)],
  "10/nhi-thuc": ["Năm cột là năm bước. Mỗi bước chọn x hoặc 2 để nhân, cần được số hạng bậc ba.", ()=><>
    {repeat(5,i=><>{badge(52+i*64,39,51,"x")}{badge(52+i*64,95,51,"2",true)}</>)}{label(180,148,"Hệ số của x³ ?")}</>],
  "10/hinh-hop-10": ["Đường chéo không gian nối hai đỉnh đối diện của hộp chữ nhật 3, 4 và 12 dm.", ()=>cuboid(12,4,3,"dm","diagonal")],
  "10/da-dien-10": ["Một ví dụ là lăng trụ lục giác có hai đáy, mỗi đáy sáu đỉnh và sáu mặt bên.", ()=><>
    {repeat(2,i=><g transform={"translate(0 "+(45+79*i)+")"}>
      {path("M25 0 L67 -28 H151 L193 0 L151 28 H67Z",i?mint:sky)}
      {[[25,0],[67,-28],[151,-28],[193,0],[151,28],[67,28]].map(([x,y],j)=><g key={j}>{dot(x!,y!,4,ink)}</g>)}</g>)}
    {[[25,45],[67,17],[151,17],[193,45],[151,73],[67,73]].map(([x,y],i)=><g key={i}>{line(x!,y!,x!,y!+79,teal,2,i===1||i===2)}</g>)}
    {label(276,47,"12 đỉnh")}{label(276,86,"8 mặt")}{label(276,125,"? cạnh",rust)}</>],
  "10/sai-so": ["Hai mốc đo 4,8 m và 4,82 m trên cùng trục. Tìm khoảng cách giữa hai mốc bằng cm.", ()=><>
    {span(83,277,62,"? cm")}{line(31,98,329,98)}
    {repeat(3,i=>line(83+i*97,87,83+i*97,109,teal,3))}{label(83,135,"4,8 m")}{label(277,135,"4,82 m",rust)}</>],
  "10/trung-vi": ["Năm thời gian chờ theo thứ tự ban đầu là 3, 11, 5, 40 và 7 phút.", ()=>tiles([3,11,5,40,7],"Thời gian chờ (phút)")],
  "10/phuong-sai": ["Số khách trong ba ca lần lượt là 6, 9 và 12.", ()=>columns([6,9,12],["Ca 1","Ca 2","Ca 3"])],
  "10/hoc-may-10": ["Bốn ảnh trong cùng một nút gồm ba mèo và một chó.", ()=><>
    {box(20,29,320,118,mint,teal,16)}{repeat(4,i=>picture(i===3?"dog":"cat",69+i*74,87,67))}</>],
  "10/liet-ke": ["Mỗi đồng xu có hai mặt sấp và ngửa. Hai lần tung độc lập tạo thành một cây hai tầng.", ()=><>
    {dot(35,88,7,teal)}{repeat(2,i=><>{line(35,88,75,44+i*88)}
      {badge(111,44+i*88,73,i?"Ngửa":"Sấp",!!i,17)}
      {repeat(2,j=><>{line(148,44+i*88,229,23+i*88+j*42)}
        {badge(273,23+i*88+j*42,82,j?"Ngửa":"Sấp",!!j,16)}</>)}</>)}</>],
  "10/bien-co-doi": ["Hai phần bù nhau là không có khách với xác suất 0,18 và có ít nhất một khách.", ()=>portion(18,100,"Toàn bộ khả năng","Vắng 0,18","Có khách ?")],

  "11/goc-lg": ["Bánh xe quay ngược chiều kim đồng hồ hai vòng rưỡi.", ()=><>
    {wheel(114,95,55)}{path("M190 92 A76 76 0 0 0 38 92","none",rust,3)}{path("M28 81 L38 94 L49 82","none",rust,3)}
    {label(272,88,"2,5 vòng",teal,21)}</>],
  "11/cong-thuc": ["Điểm trên đường tròn đơn vị có hoành độ 0,8 và tung độ 0,6 ứng với góc α.", ()=><>
    {dot(112,88,70,mint,teal)}{arrow(25,88,207,88,ink,1.8)}{arrow(112,162,112,9,ink,1.8)}
    {line(112,88,168,46,rust,3)}{line(168,46,168,88,guide,2,true)}{dot(168,46,5,rust)}
    {label(147,77,"α",rust,16)}{label(269,64,"cos α = 0,8",teal,17)}{label(269,113,"sin α = 0,6",rust,17)}</>],
  "11/do-thi-lg": ["Mực nước dao động theo hình sin quanh mức 3. Cần tìm thời gian giữa hai đỉnh kế tiếp.", ()=>
    plot({x:[0,21],y:[0,6],f:t=>3+2*Math.sin(Math.PI*t/6),axes:["t","h"],asymptote:3,notes:["Mực nước","h = 3","T = ?"]})],
  "11/pt-lg": ["Đồ thị cosin bắt đầu ở cực đại tại 0. Đánh dấu cực đại kế tiếp cần tìm.", ()=>
    plot({x:[0,10],y:[-1.2,1.2],f:t=>Math.cos(Math.PI*t/4),axes:["t","y"],marks:[[0,"0"],[8,"?"]],notes:["cos(πt/4)","y = 1"]})],
  "11/cap-so": ["Hàng đầu có 16 ghế. Sau mỗi hàng, thêm hai ghế cho tới hàng thứ 10.", ()=><>
    {repeat(3,i=><>{label(54,32+36*i,"Hàng "+(i+1),ink,16)}
      {repeat(16+i*2,j=>box(99+j*12,24+36*i,9,15,j<16?mint:gold,j<16?teal:rust,2))}</>)}
    {label(180,148,"…   Hàng 10",rust)}</>],
  "11/don-dieu": ["Các điểm rời rạc biểu diễn lượng lưu trữ 80 trừ 20 chia n, với n nguyên dương.", ()=>sequence(n=>80-20/n,80,"Dung lượng (GB)")],
  "11/hoc-may-11": ["Phần dư từ 16 giảm còn một nửa sau mỗi vòng. Có ba lần giảm.", ()=><>
    {repeat(4,i=><>{box(25+84*i,122-88/(2**i),58,88/(2**i),i===3?peach:mint,i===3?rust:teal,3)}
      {label(54+84*i,145,i===0?"Gốc":"Vòng "+i,ink,15)}</>)}
    {label(54,17,16)}{label(306,91,"?",rust,23)}</>],
  "11/gh-day": ["Các điểm chi phí trung bình giảm dần khi số sản phẩm n nguyên dương tăng.", ()=>sequence(n=>5+120/n,135,"Chi phí (nghìn đồng)")],
  "11/gh-ham": ["Bên trái và tại 2, phí bằng 10. Bên phải, nhánh 15 cộng x có đầu tròn rỗng tại x bằng 2.", ()=><>
    {arrow(23,141,242,141,ink)}{arrow(37,152,37,14,ink)}
    {line(37,91,129,91,teal,4)}{line(129,56,221,46,rust,4)}{line(129,56,129,141,guide,2,true)}
    {dot(129,91,5,teal)}{dot(129,56,5,paper,rust)}
    {arrow(192,29,145,34,rust)}{label(129,159,"2")}{label(253,141,"x")}
    {label(287,51,"15 + x",rust)}{label(80,71,"10",teal)}</>],
  "11/lien-tuc": ["Khi x tiến đến 4, nhánh 3x cộng 1 ở bên trái phải nối với nhánh 2x cộng b ở bên phải.", ()=><>
    {arrow(25,132,330,132,ink)}{arrow(38,148,38,20,ink)}
    {line(38,127,182,67,teal,3.5)}{line(182,67,308,32,rust,3.5)}{line(182,67,182,132,guide,2,true)}
    {dot(182,67,6,paper,teal)}{dot(182,67,3,rust)}
    {label(182,151,"4")}{label(337,150,"x")}{label(93,55,"3x + 1",teal)}{label(266,80,"2x + b",rust)}</>],
  "11/phep-tinh-log": ["Biến đổi mức tín hiệu qua logarit cơ số 10, sau đó nhân thêm hệ số 10.", ()=>flow("1000","log₁₀","× 10",["Tỉ số","Logarit","Ra dB"])],
  "11/ham-mu": ["Lượt xem xuất phát từ 120, mỗi ngày nhân 1,5 trong hai ngày.", ()=><>
    {repeat(3,i=><>{badge(49+131*i,98,73,i?"?":120,i===2)}
      {label(49+131*i,142,"Ngày "+i,ink,16)}</>)}
    {repeat(2,i=><>{arrow(94+131*i,97,135+131*i,97)}{label(114+131*i,56,"× 1,5",teal,17)}</>)}</>],
  "11/pt-log": ["Đầu vào x trừ 1 phải dương. Logarit cơ số 2 của đầu vào có giá trị 4.", ()=>flow("x − 1","log₂","4",["Đầu vào","Cơ số 2","Đầu ra"])],
  "11/hoc-may-tiep-11": ["Hai điểm 0 và ln 3 được lấy hàm mũ rồi chuẩn hóa bằng tổng chung.", ()=><>
    {repeat(2,i=><>{badge(55,46+84*i,72,i?"ln 3":"0")}{arrow(100,46+i*84,131,46+i*84)}
      {badge(176,46+i*84,74,"exp")}{arrow(222,46+i*84,268,77+i*22)}</>)}
    {dot(304,88,35,peach,rust)}{label(304,88,"w₂ ?",rust)}</>],
  "11/dinh-nghia-dh": ["Tiếp tuyến của đồ thị vị trí s bằng t bình phương tại t bằng 4 cho biết tốc độ tức thời.", ()=>
    plot({x:[0,5.5],y:[0,31],f:t=>t*t,axes:["t","s"],marks:[[4,"4"]],tangent:[4,8,2,5.5],notes:["s = t²","s′(4) = ?"]})],
  "11/tich-thuong": ["Đồ thị sản lượng và tiếp tuyến ở t bằng 1. Cần tìm hệ số góc của tiếp tuyến.", ()=>
    plot({x:[0,1.7],y:[0,24],f:t=>t*(t+2)**2,axes:["t","Q"],marks:[[1,"1"]],tangent:[1,15,.4,1.7],notes:["t(t + 2)²","Q′(1) = ?"]})],
  "11/dh-lg-mu": ["Tiếp tuyến tại gốc của tín hiệu 3 sin 2t, với góc tính bằng radian.", ()=>
    plot({x:[-2,2],y:[-3.5,3.5],f:t=>3*Math.sin(2*t),axes:["t","y"],tangent:[0,6,-.55,.55],notes:["3 sin(2t)","y′(0) = ?"]})],
  "11/cap-hai": ["Đồ thị vị trí t mũ ba trừ hai lần t bình phương, xét gia tốc tại giây thứ 3.", ()=>
    plot({x:[0,3.25],y:[-2,14],f:t=>t**3-2*t*t,axes:["t","s"],marks:[[3,"3"]],notes:["t³ − 2t²","s″(3) = ?"]})],
  "11/song-song": ["Một cạnh đáy của hình hộp được tô đậm. Cạnh khuất vẽ nét đứt.", ()=>cuboid(6,4,3,"","edge")],
  "11/vuong-goc": ["Dây dài 13 m nối đỉnh cột với điểm cách chân cột 5 m. Cột vuông góc mặt sân.", ()=>ramp(50,120,"5 m","? m","13 m")],
  "11/goc-kc": ["Mặt cắt mái có độ cao 3 m trên đoạn ngang 3 m. Góc cần tìm ở chân mái.", ()=>ramp(118,118,"3 m","3 m","","α")],
  "11/the-tich-11": ["Lăng trụ và chóp có đáy bằng nhau, đỉnh cao bằng nhau. Lăng trụ có thể tích 96 mét khối.", ()=><>
    {path("M32 128 H126 L157 97 H63Z",mint)}{path("M32 128 V47 H126 V128Z",sky,blue)}
    {path("M126 128 L157 97 V16 L126 47Z",mint)}{path("M32 47 L63 16 H157 L126 47Z",mint)}
    {path("M200 128 H294 L325 97 H231Z",mint)}{path("M200 128 L262.5 31.5 L294 128Z",sky,blue)}
    {path("M294 128 L262.5 31.5 L325 97Z",mint)}
    {line(262.5,31.5,262.5,112.5,rust,2,true)}{label(89,151,"96 m³")}{label(259,151,"? m³")}</>],
  "11/tb-nhom": ["Hai cột liền nhau ứng với các khoảng từ 0 đến dưới 10 phút và từ 10 đến dưới 20 phút, tần số 4 và 6.", ()=>grouped(4,6,10)],
  "11/tu-phan-vi-11": ["Hai lớp từ 0 đến dưới 10 và từ 10 đến dưới 20 có tần số 8 và 12.", ()=>grouped(8,12,10)],
  "11/hop-giao": ["Hai tập người thích trà và cà phê có phần giao chưa biết. Hợp gồm 40 trong 50 người.", ()=>venn("Trà","Cà phê","?","40 trong 50 người")],
  "11/quy-tac-cong": ["Hai biến cố A và B có xác suất 0,6 và 0,5. Phần giao có xác suất 0,3.", ()=>venn("A","B","0,3","P(A) = 0,6     P(B) = 0,5")],
  "11/doc-lap": ["Máy thứ nhất hoạt động với xác suất 0,9. Máy thứ hai độc lập với xác suất 0,8.", ()=>pair(["Máy 1","0,9"],["Máy 2","0,8"],"∩")],

  "12/cuc-tri": ["Đồ thị lợi nhuận trên miền x không âm. Hoành độ của đỉnh parabol là đại lượng cần tìm.", ()=>
    plot({x:[0,14],y:[-22,32],f:x=>-x*x+14*x-20,axes:["x","P"],marks:[[7,"?"]],notes:["Lợi nhuận","x ≥ 0"]})],
  "12/gtln": ["Đường nhiệt độ trong khoảng thời gian từ 0 đến 3, đánh dấu hai đầu mút của đoạn.", ()=>
    plot({x:[0,3],y:[0,38],f:t=>20+8*t-t*t,axes:["t","T"],marks:[[0,"0"],[3,"3"]],notes:["Nhiệt độ","Max = ?"]})],
  "12/tiem-can": ["Đường chi phí với x dương tiến gần đường đứt nằm ngang khi x tăng.", ()=>
    plot({x:[0.75,18],y:[0,141],f:x=>(15*x+90)/x,asymptote:15,axes:["x","C"],notes:["Chi phí","y = ?","x > 0"]})],
  "12/bbt": ["Sơ đồ ba chặng liên tục từ mức 2 lên 8, xuống 4 rồi lên 7. Nét đứt là mức 6.", ()=><>
    {line(26,75,334,75,rust,2,true)}{label(17,75,"6",rust)}
    {path("M49 147 L139 39 L229 111 L319 57","none",teal,3.5)}
    {[2,8,4,7].map((n,i)=><g key={i}>{dot(49+90*i,183-18*n,5,teal)}{label(49+90*i,163-18*n,n)}</g>)}</>],
  "12/nguyen-ham": ["Diện tích dưới đường vận tốc 6t từ 0 đến 3 là độ dời, vị trí ban đầu 5 m.", ()=>
    plot({x:[0,3.5],y:[0,22],f:t=>6*t,axes:["t","v"],marks:[[3,"3"]],fill:[0,3],notes:["v = 6t","s(0) = 5","s(3) = ?"]})],
  "12/tich-phan-bai": ["Miền dưới đồ thị lưu lượng 2t cộng 3 từ phút 0 tới phút 4 được tô màu.", ()=>
    plot({x:[0,4.5],y:[0,13],f:t=>2*t+3,axes:["t","Q"],marks:[[0,"0"],[4,"4"]],fill:[0,4],notes:["2t + 3","0 ≤ t ≤ 4"]})],
  "12/dien-tich": ["Phần vải được tô giữa đường thẳng y bằng 3x ở trên và parabol y bằng x bình phương ở dưới, từ giao điểm này đến giao điểm kia.", ()=>
    plot({x:[0,3.42],y:[0,12],f:x=>3*x,second:x=>x*x,fill:[0,3],notes:["y = 3x","y = x²","S = ?"]})],
  "12/the-tich-tp": ["Miền tam giác nằm dưới y bằng x từ 0 đến 3 quay quanh trục Ox tạo khối nón.", ()=><>
    {path("M30 95 L275 25 V95Z",mint)}{line(30,95,275,165,teal,2,true)}
    <ellipse cx="275" cy="95" rx="24" ry="70" fill="none" stroke={teal} strokeWidth="2.5"/>
    {arrow(20,95,331,95,ink)}{label(340,96,"x")}{label(30,116,"0")}{label(270,115,"3")}
    {label(162,39,"y = x",teal)}{path("M154 77 C133 62 128 139 153 120","none",rust)}
    {path("M143 119 L154 119 L151 130","none",rust)}</>],
  "12/vecto-kg": ["Đoạn thẳng nối điểm A có tọa độ (1, 2, 3) tới điểm B (3, 5, 9) trong không gian.", ()=><>
    {arrow(104,133,319,133,ink)}{arrow(104,133,104,15,ink)}{arrow(104,133,40,163,ink)}
    {label(333,133,"y")}{label(86,17,"z")}{label(24,158,"x")}
    {arrow(140,106,188,52,teal,4)}{dot(140,106,5,rust)}{dot(188,52,5,rust)}
    {label(226,107,"A(1, 2, 3)")}{label(251,34,"B(3, 5, 9)")}</>],
  "12/mat-phang": ["Điểm cần tìm trên mái phẳng có x bằng 3, y bằng 2 và độ cao z chưa biết.", ()=>plane(false)],
  "12/duong-cau": ["Mặt cắt z bằng 0 là hình tròn bán kính 5, đường bay cách tâm 3. Phần bên trong là dây cung.", ()=><>
    {dot(155,88,70,sky,blue)}{line(32,46,317,46,guide,2,true)}{line(99,46,211,46,rust,4)}
    {line(155,88,155,46)}{line(155,88,211,46,teal,3)}
    {path("M155 57 H166 V46","none",ink,1.6)}{dot(155,88,4,ink)}
    {label(139,69,"3")}{label(194,82,"5",teal)}{label(154,105,"O")}{label(279,24,"y = 3",rust)}</>],
  "12/goc-kc-12": ["Từ điểm (3, 4, 5) hạ đường vuông góc xuống mặt phẳng. Độ dài đoạn này là khoảng cách cần tìm.", ()=>plane(true)],
  "12/khoang-12": ["Đoạn giữa hai tứ phân vị 12,5 và 21, cần tìm độ dài.", ()=><>
    {arrow(23,90,333,90,ink)}{line(89,90,259,90,teal,6)}
    {dot(89,90,6,rust)}{dot(259,90,6,rust)}{span(89,259,58,"?")}
    {label(89,126,"Q₁ = 12,5")}{label(259,126,"Q₃ = 21")}</>],
  "12/lech-chuan": ["Hai lớp từ 0 đến dưới 4 và từ 4 đến dưới 8 có tần số bằng nhau, mỗi lớp năm lượt.", ()=>grouped(5,5,4)],
  "12/hoc-may-12": ["Trên đường mất mát hình parabol, đánh dấu điểm ban đầu có w bằng 7 và bước học 0,25.", ()=>
    plot({x:[0,8],y:[0,26],f:w=>(w-3)**2,axes:["w","L"],marks:[[7,"7"]],notes:["(w − 3)²","η = 0,25","w mới ?"]})],
  "12/z-test": ["So sánh trung bình mẫu 52 với mốc giả thuyết 50, cỡ mẫu 36 và độ lệch chuẩn tổng thể 6.", ()=>testStatistic(false)],
  "12/t-test": ["So sánh trung bình mẫu 23 với mốc giả thuyết 20, cỡ mẫu 16 và độ lệch chuẩn mẫu 4.", ()=>testStatistic(true)],
  "12/f-test": ["Tỉ số F đặt phương sai mẫu thứ nhất 18 ở tử và phương sai mẫu thứ hai 6 ở mẫu.", ()=><>
    {label(84,88,"F =",ink,25)}{label(175,51,"s₁² = 18",teal,21)}{line(117,88,233,88)}
    {label(175,125,"s₂² = 6",rust,21)}{label(275,88,"= ?",ink,24)}</>],
  "12/co-dieu-kien": ["Tập 80 khách chứa nhóm 30 khách đi tàu. Trong nhóm đi tàu có 12 khách mua sớm.", ()=><>
    {box(26,11,308,154,sky,blue,16)}{label(180,33,"80 khách",blue)}
    {box(52,51,256,100,mint,teal,14)}{label(180,73,"30 đi tàu",teal)}
    {box(82,94,196,42,peach,rust,10)}{label(180,115,"12 mua sớm",rust)}</>],
  "12/toan-phan": ["Xưởng A cung cấp 60% và xưởng B phần còn lại, tỉ lệ lỗi lần lượt 2% và 5%.", ()=>branches("60%","Còn lại","Lỗi 2%","Lỗi 5%","Xưởng A","Xưởng B")],
  "12/bayes": ["Hai máy có sản lượng ngang nhau, mỗi máy chiếm một nửa. Tỉ lệ lỗi tương ứng 3% và 1%.", ()=>branches("1/2","1/2","Lỗi 3%","Lỗi 1%","Máy 1","Máy 2")],
  "12/hoc-may-tiep-12": ["Trong 100 thư rác có 60 thư chứa từ khóa, trong 900 thư thường có 90 thư chứa từ khóa.", ()=>branches("100 thư","900 thư","60 có từ","90 có từ","Thư rác","Thư thường")],
  ...upper12,
  ...upper1011,
};
