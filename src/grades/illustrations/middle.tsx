import { arrow, axis, badge, blue, box, columns, dot, flow, gold, guide, ink, label, line, mint,
  paper, path, peach, picture, pie, portion, repeat, rust, sky, span, strip, teal, type Scenes } from "./drawing.tsx";
import { rightAngle } from "./primary.tsx";
import { cuboid, pyramid, ramp, roundSolid } from "./solids.tsx";
import { plot } from "./plots.tsx";

function rates(a: string, b: string, c: string, d: string) {
  return repeat(2,i=><>{badge(89,52+72*i,136,i?c:a,false,17)}{arrow(165,52+72*i,195,52+72*i)}
    {badge(271,52+72*i,136,i?d:b,true,17)}</>);
}

function gauge(start: string, change: string, up: boolean) {
  return <>{box(56,19,24,113,paper,ink,12)}{dot(68,136,19,peach,ink)}
    {line(68,up?106:50,68,134,rust,10)}{dot(68,136,13,rust)}
    {repeat(6,i=>line(86,35+16*i,98,35+16*i,ink,2))}
    {label(154,up?109:50,start,ink,19)}{label(152,up?42:116,"? °C",teal)}
    {arrow(213,up?109:48,213,up?45:112,rust,3)}
    {label(278,81,change,rust,17)}</>;
}

function gaugeTank(initial: string, change: string, when: string, drain = false) {
  return <>{path("M45 24 V145 H171 V24","none",blue,4)}
    {box(48,drain?43:87,120,55+(drain?44:0),sky,blue)}
    {label(109,drain?68:115,initial,blue)}
    {drain && <>{line(45,107,171,107,rust,2,true)}{label(111,125,"25 lít",rust,16)}</>}
    {arrow(210,drain?40:135,210,drain?135:40,rust,3)}
    {label(284,65,change,rust,17)}{label(283,109,when,ink,17)}</>;
}

function square(side: string, area: string) {
  return <>{box(119,34,122,122,mint)}{label(180,16,side,teal)}{label(180,95,area)}</>;
}

function tickets(large: number, price: number,y: number) {
  return <>{repeat(large,i=>box(103-i*77,y-24,66,48,peach,rust,5))}
    {repeat(large,i=>label(136-i*77,y,"Lớn",rust,17))}
    {box(184,y-18,53,36,mint,teal,5)}{label(210,y,"Nhỏ",teal,16)}
    {label(291,y,price+" nghìn",ink,16)}</>;
}

export const middle: Scenes = {
  "6/tap-hop-6": ["Mười hai tháng trong năm được ghi bằng số từ 1 đến 12.", ()=><>
    {label(180,18,"Tháng nào có 30 ngày?",teal,17)}
    {repeat(12,i=><>{box(39+48*(i%6),42+58*Math.floor(i/6),42,48,i%2 ? sky : mint,teal,6)}
      {label(60+48*(i%6),66+58*Math.floor(i/6),i+1,ink,20)}</>)}</>],
  "6/ghi-so-6": ["Đồng hồ ghi số La Mã, kim giờ chỉ VIII và kim phút chỉ XII.", ()=><>
    {dot(180,88,82,paper,ink)}
    {["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"].map((s,i)=>
      <g key={s}>{label(180+67*Math.sin(i*Math.PI/6),88-67*Math.cos(i*Math.PI/6),s,ink,14)}</g>)}
    {line(180,88,180,40,teal,3)}{line(180,88,180-32*Math.sin(Math.PI/3),88+32*Math.cos(Math.PI/3),rust,5)}{dot(180,88,5,ink)}
    {label(309,88,"Buổi tối",blue,17)}</>],
  "6/thu-tu-tinh": ["Từ 50 nghìn, mua ba cuốn vở giá 8 nghìn mỗi cuốn.", ()=><>
    {badge(76,81,115,"50 nghìn")}{label(161,81,"−",rust,29)}
    {repeat(3,i=>picture("book",209+50*i,80,49))}{label(259,130,"8 nghìn / vở",rust)}</>],
  "6/luy-thua": ["Lượt đầu một ô tách thành ba. Quy tắc được lặp lại đến lượt 4.", ()=><>
    {box(26,73,30,30,mint)}{repeat(3,i=><>{line(56,88,109,34+54*i)}{box(109,19+54*i,30,30,mint)}</>)}
    {label(182,88,"…",ink,30)}{badge(276,88,104,"?",true)}{label(276,137,"Lượt 4")}</>],
  "6/ucln": ["Cần chia 24 bút và 36 vở vào cùng một số phần quà.", ()=><>
    {picture("pencil",53,46,66)}{picture("book",53,128,66)}{label(125,46,"24 bút")}{label(125,128,"36 vở")}
    {arrow(172,46,224,75)}{arrow(172,128,224,99)}{picture("gift",282,75,90)}{label(282,141,"? phần",rust)}</>],
  "6/so-nguyen-to": ["Sơ đồ cây tách số 84 thành các thừa số, hai nhánh chưa điền.", ()=><>
    {line(180,49,107,112)}{line(180,49,253,112)}{badge(180,39,93,"84")}
    {badge(107,125,78,"?",true)}{badge(253,125,78,"?",true)}{label(180,124,"×")}</>],
  "6/cong-tru-nguyen": ["Nhiệt kế ban đầu 3°C, mũi tên đi xuống 4°C mỗi giờ suốt 3 giờ.", ()=><>
    {gauge("3 °C","−4 °C/giờ",false)}{label(281,120,"3 giờ")}</>],
  "6/tri-tuyet-doi": ["Hai tàu ở độ sâu tương ứng 17 m và 23 m tính từ mặt biển.", ()=><>
    {box(24,31,312,130,sky,blue,4)}{label(62,16,"0 m",blue,16)}
    {line(77,32,77,146,blue,2)}{line(77,111,169,111,blue,1.5,true)}{line(77,139,272,139,blue,1.5,true)}
    {picture("sub",169,111,53)}{picture("sub",272,139,47)}
    {label(165,66,"−17 m",blue)}{label(270,91,"−23 m",blue)}</>],
  "6/hoc-may-6": ["Mốc 18 là dự báo, mốc 23 là thực tế. Mũi tên đi từ thực tế về dự báo.", ()=><>
    {axis(16,25,[18,23])}{arrow(259.67,65,96.33,65,rust)}
    {label(96,36,"Dự báo",teal)}{label(260,36,"Thực tế",teal)}</>],
  "6/hoc-may-tiep-6": ["Hai điểm ảnh xám có độ sáng trái 190 và phải 65.", ()=><>
    {box(69,30,111,92,"#bebebe",ink)}{box(180,30,111,92,"#414141",ink)}
    {label(125,76,190,ink,23)}{label(235,76,65,paper,23)}
    {label(125,145,"Trái")}{label(235,145,"Phải")}</>],
  "6/phan-am": ["Đi xuống ba phần tư mét rồi lên nửa mét. Chiều lên là chiều dương.", ()=><>
    {line(52,30,305,30,guide,2,true)}{label(37,30,"0")}{arrow(135,30,135,150,rust,4)}
    {line(135,150,215,150,guide,1.5,true)}{arrow(215,150,215,70,teal,4)}
    {label(84,90,"3/4 m",rust)}{label(263,108,"1/2 m",teal)}{arrow(319,82,319,31,blue)}{label(319,17,"+",blue)}</>],
  "6/hon-so": ["Ba túi có khối lượng bằng nhau, mỗi túi nặng hai kilôgam rưỡi.", ()=>repeat(3,i=><>
    {picture("parcel",70+110*i,69,88)}{label(70+110*i,136,"2 ½ kg")}</>)],
  "6/thap-phan-am": ["Nhiệt độ kho từ âm 3,6°C tăng thêm 1,8°C.", ()=>gauge("−3,6 °C","+1,8 °C",true)],
  "6/uoc-luong": ["Hai số 19 và 48 cần làm tròn đến hàng chục trước khi nhân.", ()=>rates("19 món","≈ ? chục","48 nghìn","≈ ? chục")],
  "6/ti-so-phan-tram": ["Phần đã bán chiếm 18 trong tổng 75 vé.", ()=>portion(18,75,"75 vé","18 vé bán","Chưa bán")],
  "6/so-sanh-ti-so": ["Hai thanh cùng chiều dài, một thanh tô 7 phần trong 10, thanh kia tô 13 phần trong 20.", ()=>repeat(2,i=><>
    {label(58,53+i*70,i?"13/20":"7/10")}
    {repeat(i?20:10,j=>box(100+j*(i?12:24),37+i*70,i?12:24,32,j<(i?13:7)?(i?gold:mint):paper,i?rust:teal))}</>)],
  "6/hinh-deu-ba-6": ["Mặt bàn hình lục giác đều cạnh 60 cm, một đường chéo chính được kẻ đậm.", ()=><>
    <polygon points={Array.from({length:6},(_,i)=>[160+78*Math.cos(i*Math.PI/3),82+78*Math.sin(i*Math.PI/3)]).join(" ")}
      stroke={teal} strokeWidth="3" fill={mint}/>
    {line(121,14.4,199,149.6,guide,1.8,true)}{line(199,14.4,121,149.6,guide,1.8,true)}
    {line(82,82,238,82,rust,4)}{dot(160,82,4,ink)}{label(276,82,"? cm",rust)}{label(260,132,"60 cm",teal)}</>],
  "6/hinh-thang-can-6": ["Khung cửa sổ hình thang cân có hai đáy 80 cm và 120 cm, cạnh bên 50 cm.", ()=><>
    {path("M108 46 H252 L288 128.5 H72Z",sky,teal,3.5)}
    {line(83,84,97,90,rust,2.5)}{line(263,90,277,84,rust,2.5)}
    {label(180,26,"80 cm")}{label(180,150,"120 cm")}{label(52,80,"50 cm",rust,17)}{label(308,80,"50 cm",rust,17)}</>],
  "6/binh-hanh-thoi-6": ["Con diều hình thoi có hai đường chéo 60 cm và 40 cm vuông góc với nhau.", ()=><>
    {path("M75 82 L180 12 L285 82 L180 152Z",gold,rust,3)}
    {line(75,82,285,82,teal,2.5)}{line(180,12,180,152,blue,2.5)}{path("M180 70 H192 V82","none",ink,2)}
    {label(146,98,"60 cm",teal,17)}{label(210,56,"40 cm",blue,17)}</>],
  "6/doi-xung-tam-6": ["Cánh quạt có hai đầu A và B, trục O ở giữa, A cách O 15 cm.", ()=><>
    {path("M180 88 C140 50 80 58 48 88 C80 104 140 108 180 88Z",mint)}{path("M180 88 C220 126 280 118 312 88 C280 72 220 68 180 88Z",mint)}
    {line(48,88,312,88,guide,1.8,true)}{dot(180,88,7,rust)}{dot(48,88,5,ink)}{dot(312,88,5,ink)}
    {label(28,88,"A")}{label(332,88,"B")}{label(180,66,"O",rust)}{span(48,180,50,"15 cm")}{span(48,312,152,"AB = ? cm",rust)}</>],
  "6/so-do-goc": ["Một tia chia góc vuông thành góc 37° và góc cần tìm.", rightAngle],
  "6/hinh-deu": ["Bông tuyết có đường bao là lục giác đều, chưa vẽ các trục đối xứng.", ()=><>
    <polygon points={Array.from({length:6},(_,i)=>[180+75*Math.cos(i*Math.PI/3),88+75*Math.sin(i*Math.PI/3)]).join(" ")}
      stroke={blue} strokeWidth="3" fill={sky}/>
    {repeat(6,i=><g transform={"rotate("+i*60+" 180 88)"}>{path("M180 88 H238 M211 88 l12 -12 M211 88 l12 12","none",blue,3)}</g>)}</>],
  "6/diem-duong": ["B ở giữa A và C trên đoạn dài 21 m. AB dài 8 m.", ()=><>
    {span(33,327,48,"21 m")}{line(33,100,327,100)}{line(33,100,145,100,teal,5)}
    {[33,145,327].map((x,i)=><g key={x}>{dot(x,100,6,ink)}{label(x,126,"ABC"[i]!)}</g>)}
    {label(89,78,"8 m",teal)}{label(236,78,"? m",rust)}</>],
  "6/hinh-hop-6": ["Khung hộp có ba kích thước 6, 4 và 3 cm. Cạnh khuất vẽ nét đứt.", ()=>cuboid(6,4,3,"cm","frame")],
  "6/thu-thap": ["Từ 40 bạn khảo sát có 34 phiếu trả về, trong đó 2 phiếu trống.", ()=>flow("40 bạn","34 phiếu","2 trống",["Khảo sát","Nhận về","Trong đó"])],
  "6/bieu-dien-6": ["Một biểu tượng xe đại diện 6 xe. Cần biểu diễn 54 xe.", ()=><>
    {picture("taxi",91,73,109)}{label(91,139,"6 xe",teal)}{arrow(166,78,199,78)}
    {badge(270,78,118,"? hình",true)}{label(270,139,"54 xe")}</>],
  "6/xs-thuc-nghiem": ["Mặt xúc xắc có sáu chấm xuất hiện 14 lần trong tổng cộng 80 lượt gieo.", ()=><>
    {box(37,38,99,99,paper,ink,14)}{repeat(6,i=>dot(63+i%2*46,59+Math.floor(i/2)*29,9,teal))}
    {label(242,57,"14 lần",teal,23)}{line(171,88,314,88)}{label(242,117,"80 lượt gieo")}</>],
  "6/don-gia": ["Hai gói 300 g và 500 g chia thành từng đoạn 100 g, giá 27 và 40 nghìn.", ()=>repeat(2,i=><>
    {label(55,51+i*71,i?"500 g":"300 g")}{repeat(i?5:3,j=>box(102+j*27,32+i*71,27,38,i?gold:mint,i?rust:teal))}
    {label(292,51+i*71,i?"40 nghìn":"27 nghìn",ink,17)}</>)],
  "6/so-du-quy": ["Quỹ ban đầu âm 35 nghìn rồi thu 80 nghìn và chi 18 nghìn.", ()=>flow("−35","+80","−18",["Đầu kỳ","Thu","Chi"])],

  "7/huu-ti-bai": ["Lượng nước ban đầu là ba phần tư lít. Hai trong ba phần bằng nhau đã được dùng.", ()=>strip(3,2,"3/4 lít nước","Đã dùng 2 phần")],
  "7/so-thuc": ["Hình vuông có diện tích 196 mét vuông, độ dài cạnh để trống.", ()=>square("? m","196 m²")],
  "7/ti-le-thuc": ["Ba phần sơn đỏ tương ứng với bảy phần sơn vàng. Lượng sơn vàng là 21 ml.", ()=>repeat(2,i=><>
    {label(50,52+i*70,i?"Vàng":"Đỏ")}{repeat(i?7:3,j=>box(97+24*j,34+i*70,24,36,i?gold:"#dd4b3d",ink))}
    {label(305,52+i*70,i?"21 ml":"? ml",ink,17)}</>)],
  "7/dai-luong-ti-le": ["Cùng một công việc, 6 máy cần 8 giờ, 8 máy cần thời gian chưa biết.", ()=>rates("6 máy","8 giờ","8 máy","? giờ")],
  "7/hoc-may-7": ["Trong 25 tài liệu liên quan, máy tìm được 20 tài liệu.", ()=>portion(20,25,"25 tài liệu liên quan","Tìm được 20","Bỏ sót")],
  "7/hoc-may-tiep-7": ["Trong 40 tài liệu máy trả về, có 26 tài liệu liên quan.", ()=>portion(26,40,"40 kết quả","Liên quan 26","Còn lại")],
  "7/gia-tri-bt": ["Đưa thời gian thuê 4 giờ vào biểu thức tính giá 12x cộng 15.", ()=>flow("4 giờ","12x + 15","? nghìn",["Thời gian","Cách tính","Giá thuê"])],
  "7/da-thuc": ["Hai hàng tương ứng hai xưởng, cùng cột là các hạng tử cùng bậc.", ()=>repeat(2,i=><>
    {label(61,53+i*70,"Xưởng "+(i+1),ink,16)}{badge(160,53+i*70,83,i?"x²":"3x²")}
    {label(221,53+i*70,"+")}{badge(282,53+i*70,83,i?"5x":"2x",true)}</>)],
  "7/cong-tru-da-thuc-7": ["Cửa hàng nhập 5x cộng 20 hộp sữa, bán 3x cộng 8 hộp, với x bằng 10.", ()=><>
    {label(86,38,"Nhập vào",ink,17)}{badge(86,80,128,"5x + 20")}{label(180,80,"−",rust,29)}
    {label(274,38,"Bán ra",ink,17)}{badge(274,80,128,"3x + 8",true)}{label(180,138,"x = 10",teal,20)}</>],
  "7/nhan-da-thuc-7": ["Mảnh vườn vuông cạnh x mét được nới thêm 3 m chiều dài và 2 m chiều rộng.", ()=><>
    {box(108,36,80,80)}{box(188,36,48,80,peach,rust)}{box(108,116,80,32,peach,rust)}{box(188,116,48,32,gold,rust)}
    {label(148,18,"x")}{label(212,18,"3 m",rust)}{label(90,76,"x")}{label(82,132,"2 m",rust)}{label(293,92,"x = 5",teal,20)}</>],
  "7/chia-da-thuc-7": ["Tấm bạt chữ nhật có diện tích x² + 7x + 10 mét vuông, chiều rộng x cộng 2 mét.", ()=><>
    {box(118,42,176,110)}{label(206,97,"x² + 7x + 10")}{label(206,22,"? m",rust,20)}{label(66,97,"x + 2 (m)",teal,17)}</>],
  "7/tong-goc": ["Mái tam giác có góc ở chân trái 48°, chân phải 67° và góc đỉnh cần tính.", ()=><>
    {path("M90 152 L212.33 16.14 L270 152Z",peach,rust)}
    {label(149,129,"48°")}{label(228,129,"67°")}{label(207,60,"?",teal,24)}</>],
  "7/bang-nhau": ["Hai tam giác bằng nhau ABC và DEF, với AB bằng 8, BC bằng 11 và CA bằng 13 cm. Tìm EF.", ()=>repeat(2,i=>
    <g transform={"translate("+(27+i*178)+" 40)"}>
      {path("M0 90 L54.85 32 L130 90Z",i?peach:mint,i?rust:teal)}
      {label(0,109,i?"D":"A")}{label(55,12,i?"E":"B")}{label(130,109,i?"F":"C")}
      {!i && <>{label(12,46,8)}{label(65,106,13)}</>}{label(109,45,i?"?":"11",rust)}
    </g>)],
  "7/can-deu": ["Tam giác cân có góc ở đỉnh 44°, hai cạnh bên cùng dấu gạch.", ()=><>
    {path("M129.5 148 L180 23 L230.5 148Z",mint)}{line(147,83,164,90)}{line(196,90,213,83)}
    {label(180,99,"44°",teal,17)}{label(106,142,"?",rust,23)}{label(254,142,"?",rust,23)}</>],
  "7/bdt-tam-giac-7": ["Hai thanh gỗ dài 30 cm và 50 cm, thanh thứ ba chưa biết độ dài.", ()=><>
    {box(40,28,108,22,gold,rust,4)}{label(200,39,"30 cm")}{box(40,74,180,22,gold,rust,4)}{label(272,85,"50 cm")}
    {line(40,132,250,132,rust,3,true)}{label(290,132,"? cm",rust)}</>],
  "7/goc-canh-doi-7": ["Công viên tam giác ABC có góc A 70° và góc B 50°. Cần tìm độ dài cạnh BC.", ()=><>
    {path("M96 146 L139 27 L239 146Z",mint)}{label(82,154,"A")}{label(139,12,"C")}{label(254,154,"B")}
    {label(119,130,"70°",teal,17)}{label(203,130,"50°",teal,17)}{label(211,78,"? m",rust,20)}</>],
  "7/vuong-goc-xien-7": ["Ba lối thẳng từ A ra mép nước, lối ở giữa vuông góc với mép nước.", ()=><>
    {box(24,138,312,30,sky,blue)}{line(140,28,58,138,teal,3)}{line(140,28,140,138,rust,4)}{line(140,28,287,138,teal,3)}
    {path("M140 126 H152 V138","none",rust,2)}{dot(140,28,5,ink)}{label(140,12,"A")}
    {label(68,78,"15 m",teal,17)}{label(166,108,"12 m",rust,17)}{label(244,74,"20 m",teal,17)}{label(180,154,"Mép nước",blue,16)}</>],
  "7/trung-tuyen-7": ["Tấm bìa tam giác ABC có trung tuyến AM dài 21 cm và trọng tâm G trên AM.", ()=><>
    {path("M150 24 L70 146 L290 146Z",mint)}{line(150,24,180,146,rust,3)}{line(70,146,220,85,guide,1.8,true)}{line(290,146,110,85,guide,1.8,true)}
    {dot(170,105.33,5,ink)}{label(188,96,"G")}{label(150,10,"A")}{label(180,163,"M")}{label(56,152,"B")}{label(304,152,"C")}
    {label(286,48,"AM = 21 cm",rust,17)}</>],
  "7/phan-giac-3-duong-7": ["Vòi phun ở giao điểm ba đường phân giác của bãi cỏ tam giác, cách cạnh dưới 6 m.", ()=><>
    <g transform="translate(106.5 156)">{path("M0 0 L147 0 L52.5 -126Z",mint)}
      {line(0,0,63,-42,guide,1.8,true)}{line(147,0,63,-42,guide,1.8,true)}{line(52.5,-126,63,-42,guide,1.8,true)}
      {line(63,-42,63,0,rust,3)}{line(63,-42,24.23,-58.15,rust,3)}{line(63,-42,96.6,-67.2,rust,3)}{dot(63,-42,6,blue)}</g>
    {label(191,138,"6 m",rust,16)}{label(292,60,"Vòi phun",blue,17)}{line(252,69,177,110,blue,1.5)}</>],
  "7/trung-truc-3-duong-7": ["Giếng O cách đều ba nhà A, B, C. Ống từ giếng đến nhà A dài 40 m.", ()=><>
    <polygon points="172,30 112,141 248,141" fill={mint} stroke={teal} strokeWidth="2"/>
    {[["A",172,30],["B",112,141],["C",248,141]].map(([n,x,y])=><g key={n}>{line(180,106,Number(x),Number(y),rust,3)}
      {picture("home",Number(x),Number(y),42)}{label(Number(x)+(n==="B"?-32:32),Number(y),n!)}</g>)}
    {dot(180,106,7,blue)}{label(201,98,"O",blue)}{label(245,70,"40 m",rust,17)}{line(224,72,180,72,rust,1.5)}</>],
  "7/duong-cao-3-duong-7": ["Mái nhà tam giác cân, hai chân mái cách nhau 8 m, dây dọi thả từ đỉnh.", ()=><>
    {path("M60 118 L180 28 L300 118Z",peach,rust)}{line(180,28,180,118,blue,3)}{path("M180 106 H192 V118","none",blue,2)}
    {line(112,68,122,81)}{line(238,81,248,68)}{label(120,103,"? m",rust)}{span(60,300,162,"8 m")}</>],
  "7/thu-thap-du-lieu-7": ["Bảng kết quả hỏi 50 bạn: bơi 18, cầu lông 15, bóng đá 9, cờ vua chưa biết.", ()=><>
    {label(180,14,"50 bạn, mỗi bạn chọn một môn",teal,17)}
    {[["Bơi","18"],["Cầu lông","15"],["Bóng đá","9"],["Cờ vua","?"]].map(([a,b],i)=><g key={a}>
      {box(70,30+34*i,140,34,i%2?paper:mint)}{box(210,30+34*i,80,34,i===3?peach:paper)}
      {label(140,47+34*i,a!,ink,17)}{label(250,47+34*i,b!,i===3?rust:ink)}</g>)}</>],
  "7/doan-thang": ["Đường gấp khúc biểu diễn lượng khách 32, 45, 39 qua ba ngày.", ()=><>
    {path("M53 115 L180 50 L307 80","none",teal,4)}
    {[32,45,39].map((v,i)=><g key={i}>{dot(53+i*127,275-5*v,6,gold,ink)}{label(53+i*127,254-5*v,v)}
      {label(53+i*127,147,"Ngày "+(i+1),ink,16)}</g>)}</>],
  "7/quat-tron": ["Hình quạt chiếm 35% vòng tròn. Cần tìm góc ở tâm giữa hai bán kính.", ()=>pie([35,65],["35%","Còn lại"])],
  "7/xs-bien-co": ["Hai mươi thẻ đánh số từ 1 đến 20, có cùng cơ hội được rút.", ()=>repeat(20,i=>
    badge(56+i%5*62,25+Math.floor(i/5)*42,52,i+1,false,17))],
  "7/hop-lap-phuong-7": ["Thùng lập phương có cạnh dài nửa mét.", ()=>cuboid(.5,.5,.5,"m")],
  "7/lang-tru-dung-7": ["Mặt tam giác của lều rộng 3,5 mét vuông, cạnh bên dài 4 m.", ()=><>
    {path("M32 142 L110 37 L188 142Z",mint)}{path("M110 37 L250 14 L328 119 L188 142Z",sky,blue)}
    {label(111,111,"3,5 m²",teal,17)}{label(263,150,"4 m",blue)}</>],
  "7/nang-suat-in": ["Sáu phút in được 180 trang, so với 14 phút ở cùng tốc độ.", ()=>rates("6 phút","180 trang","14 phút","? trang")],
  "7/gia-ti-le": ["Cùng đơn giá cam, mua 1,5 kilôgam hết 54 nghìn, cần tìm tiền cho 2,5 kilôgam.", ()=>rates("1,5 kg","54 nghìn","2,5 kg","? nghìn")],

  "8/binh-phuong-tong": ["Sân vuông 20 m được mở rộng 3 m theo cả hai chiều. Phần tăng tô vàng.", ()=><>
    {box(109,32,126.5,126.5,gold,rust)}{box(109,48.5,110,110,mint)}
    {label(164,105,"20 m",teal)}{label(164,16,"3 m",rust)}{label(268,102,"3 m",rust)}</>],
  "8/hieu-binh": ["So sánh hai khối lập phương cạnh 11 cm và 10 cm theo cùng tỉ lệ.", ()=><>
    <g transform="translate(-27 9) scale(.72)">{cuboid(11,11,11,"cm")}</g>
    <g transform="translate(166 18) scale(.65455)">{cuboid(10,10,10,"cm")}</g>{label(180,81,"−",rust,27)}</>],
  "8/phan-tich": ["Khung vuông cạnh ngoài 53 cm, cạnh trong 47 cm. Vành khung được tô màu.", ()=><>
    {box(127,35,127.2,127.2,gold,rust)}{box(134.2,42.2,112.8,112.8,paper,ink)}
    {label(191,17,"53 cm",rust)}{span(134.2,247,108,"47 cm")}</>],
  "8/phan-thuc": ["Phép chia đều số bánh x² trừ 9 cho x trừ 3 hộp, với x bằng 12.", ()=><>
    {label(107,56,"x² − 9 bánh")}{line(38,88,176,88)}{label(107,119,"x − 3 hộp")}
    {arrow(193,88,222,88)}{label(277,49,"x = 12",rust)}{picture("parcel",277,106,75)}</>],
  "8/don-thuc-nhieu-bien": ["Bể kính hình hộp có đáy x và 2x đề-xi-mét, cao 3y đề-xi-mét.", ()=><>
    <g transform="translate(94 150)">{path("M0 0 V-84 H112 V0Z",sky,blue)}{path("M0 -84 L44 -112 H156 L112 -84Z",paper,blue)}{path("M112 0 L156 -28 V-112 L112 -84Z",sky,blue)}</g>
    {label(150,163,"2x")}{label(241,146,"x")}{label(72,108,"3y",rust)}{label(305,62,"x = 2",teal,20)}{label(305,96,"y = 3",teal,20)}</>],
  "8/da-thuc-nhieu-bien": ["Buổi sáng bán 3x cộng 2y, buổi chiều bán 4x cộng 6y, với x bằng 30 và y bằng 20.", ()=><>
    {label(86,34,"Buổi sáng",ink,17)}{badge(86,76,128,"3x + 2y")}{label(180,76,"+",rust,29)}
    {label(274,34,"Buổi chiều",ink,17)}{badge(274,76,128,"4x + 6y",true)}{label(180,136,"x = 30, y = 20",teal,20)}</>],
  "8/nhan-da-thuc": ["Tấm bìa chữ nhật có diện tích 6x²y cộng 4xy² và chiều rộng 2xy.", ()=><>
    {box(100,42,200,110)}{label(200,97,"6x²y + 4xy²")}{label(200,22,"? cm",rust,20)}{label(66,97,"2xy",teal)}</>],
  "8/pt-cong-tru": ["Hai vòi cùng chảy vào một bể, vòi thứ nhất đầy bể trong 3 giờ, vòi thứ hai trong 6 giờ.", ()=><>
    {box(120,104,120,48,sky,blue)}{path("M120 72 V152 H240 V72","none",blue,4)}
    {path("M88 34 H146 V60","none",ink,8)}{path("M272 34 H214 V60","none",ink,8)}{line(146,64,146,104,blue,4)}{line(214,64,214,104,blue,3)}
    {label(50,34,"3 giờ",rust)}{label(310,34,"6 giờ",rust)}{label(180,128,"? giờ",blue)}</>],
  "8/pt-nhan-chia": ["Tàu đi x² trừ 25 kilômét trong x cộng 5 phần 2 giờ, với x bằng 25.", ()=><>
    {picture("train",70,60,84)}{arrow(122,60,326,60,rust,3)}{label(224,38,"x² − 25 (km)",rust)}
    {label(176,118,"Thời gian:",ink,17)}{label(256,104,"x + 5")}{line(228,118,284,118,ink,2)}{label(256,134,"2")}{label(70,134,"x = 25",teal,20)}</>],
  "8/pt-bac-nhat": ["Tiền taxi gồm phí ban đầu 12 nghìn và 9 nghìn mỗi kilômét, tổng 75 nghìn.", ()=><>
    {picture("taxi",78,80,121)}{span(159,330,61,"75 nghìn")}
    {label(245,94,"12 nghìn")}{label(245,131,"+ 9 nghìn/km",rust)}</>],
  "8/ham-bac-nhat": ["Bể có 30 lít lúc đầu và được bơm vào 7 lít mỗi phút trong 8 phút.", ()=>gaugeTank("30 lít","+7 lít/phút","8 phút")],
  "8/hoc-may-8": ["Số 13 đi vào mô hình tuyến tính 4x cộng 18, đầu ra là số khách.", ()=>flow("x = 13","4x + 18","? khách",["Đầu vào","Mô hình","Dự báo"])],
  "8/hoc-may-tiep-8": ["Đưa 4 vào biểu thức 2x trừ 9 rồi chọn số lớn hơn giữa kết quả và 0.", ()=>flow("x = 4","2x − 9","max(0,·)",["Đầu vào","Tính","Chọn"])],
  "8/ti-so-dong-dang": ["Chiều cao cửa mô hình 5 cm và cửa thật chưa biết, tỉ lệ 1 trên 40.", ()=><>
    {box(47,80,37,68,sky,blue)}{box(245,23,69,125,mint)}{dot(75,115,3,ink)}{dot(300,88,5,ink)}
    {label(65,57,"5 cm")}{label(281,87,"?",teal,23)}{arrow(105,107,220,107)}{label(163,78,"1 : 40",teal)}</>],
  "8/pitago": ["Thang dài 5 m là cạnh huyền, chân thang cách tường 3 m. Nền và tường vuông góc.", ()=>ramp(90,120,"3 m","? m","5 m")],
  "8/dd-gg": ["Gương trên mặt đất cách chân tháp 24 m và cách người 2 m, mắt người cao 1,5 m.", ()=><>
    {line(20,140,340,140,guide,3)}{line(130,140,60,92,rust,2.5,true)}{line(130,140,296,26,rust,2.5,true)}
    {line(60,92,60,140,teal,5)}{dot(60,90,6,teal)}{box(284,26,24,114,gold,rust)}{line(116,141,144,141,blue,6)}
    {label(32,114,"1,5 m",teal,16)}{label(82,160,"2 m")}{label(222,160,"24 m")}{label(328,82,"?",rust,24)}{label(134,160,"Gương",blue,15)}</>],
  "8/dd-cgc": ["Bàn là có hai chân bắt chéo tại O. Mặt bàn AB dài 40 cm, hai chân chạm đất tại C và D.", ()=><>
    {line(140,32,240,152,teal,5)}{line(220,32,120,152,teal,5)}{line(128,32,232,32,rust,7)}{line(80,155,280,155,guide,3)}
    {dot(180,80,5,ink)}{label(200,80,"O")}{label(118,32,"A")}{label(243,32,"B")}{label(254,142,"C")}{label(106,142,"D")}
    {label(180,14,"40 cm",rust,17)}{label(180,138,"? cm",rust)}{label(302,58,"OA = OB = 30",ink,15)}{label(302,96,"OC = OD = 45",ink,15)}</>],
  "8/dd-ccc": ["Bản vẽ tam giác cạnh 3, 5, 6 cm và mảnh đất thật đồng dạng có cạnh dài nhất 42 m.", ()=><>
    <g transform="translate(24 128)">{path("M0 0 L72 0 L26 -24.94Z",mint)}</g>{label(60,146,"6 cm",teal,16)}{label(26,100,"3 cm",teal,16)}{label(84,100,"5 cm",teal,16)}
    {arrow(112,84,146,84,rust,3)}
    <g transform="translate(164 128)">{path("M0 0 L168 0 L60.67 -58.19Z",peach,rust)}</g>{label(248,148,"42 m",rust)}{label(248,30,"Chu vi ? m",rust)}</>],
  "8/dd-ung-dung": ["Cọc cao 2 m có bóng dài 3 m, toà nhà có bóng dài 45 m.", ()=><>
    {line(16,140,344,140,guide,3)}{line(40,108,40,140,teal,5)}{line(40,108,88,140,gold,2.5,true)}{label(20,122,"2 m",teal,15)}{label(66,158,"3 m",ink,17)}
    {box(140,34,44,106,peach,rust)}{repeat(6,i=>box(148+16*(i%2),44+28*Math.floor(i/2),10,14,sky,blue))}
    {line(184,34,343,140,gold,2.5,true)}{line(184,140,343,140,ink,4)}{line(40,140,88,140,ink,4)}{label(264,158,"45 m",ink,17)}{label(120,84,"?",rust,24)}</>],
  "8/binh-hanh": ["Hai đường chéo AC và BD của hình bình hành cắt nhau tại O. AO dài 17 cm.", ()=><>
    {path("M106 35 H307 L254 141 H53Z",mint)}{line(106,35,254,141,blue)}{line(307,35,53,141)}
    {line(106,35,180,88,rust,4)}{dot(180,88,4,ink)}
    {label(92,22,"A")}{label(317,22,"B")}{label(265,155,"C")}{label(43,155,"D")}{label(179,112,"O")}
    {label(95,78,"17 cm",rust,16)}</>],
  "8/chop-deu": ["Mái chóp vuông đều, cạnh đáy 6 m. Đường cao 5 m hạ từ đỉnh tới tâm đáy.", ()=>pyramid(false)],
  "8/chop-tu-giac-deu": ["Mái chóp có cạnh đáy 8 m, trung đoạn 5 m nối đỉnh với trung điểm cạnh đáy.", ()=>pyramid(true)],
  "8/hinh-thang-can": ["Mặt cắt con đê là hình thang cân, mặt đê rộng 6 m, chân đê rộng 22 m, sườn dài 10 m.", ()=><>
    {path("M48 118 L144 46 L216 46 L312 118Z",gold,rust)}{line(144,46,144,118,blue,3,true)}{path("M144 106 H156 V118","none",blue,2)}
    {span(144,216,34,"6 m")}{label(76,72,"10 m",rust)}{label(284,72,"10 m",rust)}{label(170,84,"? m",blue)}{span(48,312,160,"22 m")}</>],
  "8/hinh-thoi-dau-hieu": ["Viên gạch hình thoi có hai đường chéo dài 30 cm và 40 cm, vuông góc với nhau.", ()=><>
    {path("M180 28 L260 88 L180 148 L100 88Z",mint)}{line(180,28,180,148,rust,2.5,true)}{line(100,88,260,88,blue,2.5,true)}{path("M180 78 H190 V88","none",ink,1.8)}
    {label(180,13,"30 cm",rust,17)}{label(300,88,"40 cm",blue,17)}{label(108,46,"? cm",teal)}</>],
  "8/hinh-vuong-dau-hieu": ["Mặt bàn hình vuông có đường chéo dài 12 dm.", ()=><>
    {box(116,24,128,128,gold,rust)}{line(116,152,244,24,ink,3,true)}{label(154,70,"12 dm")}{label(300,88,"? dm²",rust,20)}</>],
  "8/bieu-do-cot-kep": ["Biểu đồ cột kép: áo bán 12, 18, 15 chiếc, mũ bán 8, 14, 17 chiếc trong ba ngày.", ()=><>
    {[[12,8],[18,14],[15,17]].map(([a,b],i)=><g key={i}>
      {box(38+80*i,142-5.4*a!,28,5.4*a!,mint)}{box(66+80*i,142-5.4*b!,28,5.4*b!,peach,rust)}
      {label(52+80*i,132-5.4*a!,a!,teal,15)}{label(80+80*i,132-5.4*b!,b!,rust,15)}{label(66+80*i,158,"Ngày "+(i+1),ink,15)}</g>)}
    {line(26,142,272,142)}{box(288,54,16,16,mint)}{label(326,62,"Áo",ink,17)}{box(288,88,16,16,peach,rust)}{label(326,96,"Mũ",ink,17)}</>],
  "8/bieu-do-doan-thang": ["Biểu đồ đoạn thẳng mực nước sông: 120, 150, 180, 165 cm lúc 6, 9, 12, 15 giờ.", ()=><>
    {line(44,20,44,142)}{line(44,142,336,142)}
    {[[82,118],[158,82],[234,46],[310,64]].map(([x,y],i,p)=><g key={i}>{i>0 && line(p[i-1]![0]!,p[i-1]![1]!,x!,y!,blue,3)}
      {line(x!,y!,x!,142,guide,1.4,true)}{label(x!,158,6+3*i+" giờ",ink,15)}</g>)}
    {[[82,118,120],[158,82,150],[234,46,180],[310,64,165]].map(([x,y,v])=><g key={v}>{dot(x!,y!,5,rust)}{label(x!,y!-17,v!,rust,16)}</g>)}
    {label(66,16,"cm",ink,15)}</>],
  "8/bieu-do-hinh-quat": ["Biểu đồ hình quạt chi tiêu, phần ăn uống có góc ở tâm 150 độ.", ()=><>
    {dot(110,88,70,mint,ink)}{path("M110 88 L110 18 A70 70 0 0 1 145 148.62Z",gold,ink,2)}{label(142,80,"150°",rust)}
    {box(210,34,20,20,gold,rust,3)}{label(284,44,"Ăn uống",ink,17)}{box(210,72,20,20,mint,teal,3)}{label(290,82,"Khoản khác",ink,17)}
    {label(270,130,"Cả tháng 12 triệu",teal,17)}</>],
  "8/chon-bieu-do": ["Biểu đồ hình quạt tủ sách: truyện 45%, khoa học 30%, còn lại là từ điển.", ()=>
    pie([45,30,25],["Truyện 45%","Khoa học 30%","Từ điển ?"])],
  "8/chi-phi-in": ["Tổng tiền in 45 nghìn đồng gồm phí cố định 15 nghìn và khoản tính theo trang.", ()=>portion(15,45,"45 nghìn đồng","15 nghìn","500 đ/trang")],
  "8/so-sanh-goi": ["Hai đường biểu diễn chi phí hai gói cước theo số kilômét, cần tìm hoành độ giao điểm.", ()=>
    plot({x:[0,9],y:[0,96],f:x=>30+5*x,second:x=>10+9*x,notes:["30 + 5x","10 + 9x","x = ?"]})],

  "9/rut-gon-can": ["Tấm vuông có diện tích 72 xentimét vuông, cạnh bằng a căn hai xentimét.", ()=>square("a√2 cm","72 cm²")],
  "9/nhan-can": ["Vườn chữ nhật có cạnh dài căn 27 m và cạnh ngắn căn 12 m.", ()=><>
    {box(106,40,174,116,mint)}{label(193,20,"√27 m")}{label(62,98,"√12 m")}{label(193,98,"? m²",teal,22)}</>],
  "9/truc-can-mau": ["Tấm gỗ chữ nhật diện tích 12 đề-xi-mét vuông, một cạnh dài căn 6 đề-xi-mét.", ()=><>
    {box(84,54,200,100,gold,rust)}{label(184,104,"12 dm²")}{label(184,32,"a√6 dm",rust,20)}{label(42,104,"√6 dm",teal)}</>],
  "9/y-ax2": ["Đồ thị quãng đường s bằng 1,5 lần bình phương thời gian, đánh dấu t bằng 6.", ()=>
    plot({x:[0,7],y:[0,75],f:t=>1.5*t*t,axes:["t","s"],marks:[[6,"6"]],notes:["1,5t²","s(6) = ?"]})],
  "9/doi-xung": ["Parabol y bằng ax², đánh dấu hai điểm đối xứng tại âm 3 và 3. Giá trị tại 3 là 12 cm.", ()=>
    plot({x:[-3.5,3.5],y:[0,17],f:x=>4*x*x/3,marks:[[-3,"−3"],[3,"3"]],notes:["y = ax²","y(3) = 12","y(−3) = ?"]})],
  "9/hoc-may-9": ["Hai cột 17 và 21 biểu diễn dự báo và số đơn hàng thực tế.", ()=>columns([17,21],["Dự báo","Thực tế"])],
  "9/hoc-may-tiep-9": ["Hai sai số âm 3 và dương 3 nằm hai bên mốc 0 trên trục số.", ()=>axis(-4,4,[-3,0,3],0)],
  "9/he-hai-an": ["Hai thanh biểu diễn tổng 54 quả. Thanh của thùng đầu dài hơn một đoạn 8 quả.", ()=><>
    {label(180,25,"Tổng 54 quả")}{box(64,51,170,34,mint)}{box(234,51,59,34,peach,rust)}
    {box(64,107,170,34,mint)}{label(149,68,"Thùng 1")}{label(149,124,"Thùng 2")}{label(264,68,"+8",rust)}</>],
  "9/he-the": ["Số cây lớp A ứng với hai phần, lớp B một phần bằng nhau. Tổng là 63 cây.", ()=><>
    {label(60,57,"A")}{label(60,118,"B")}{box(86,40,87,34,mint)}{box(173,40,87,34,mint)}
    {box(86,101,87,34,peach,rust)}{path("M273 40 H281 V79 L289 87 L281 95 V135 H273")}{label(319,88,"63")}</>],
  "9/delta": ["Đường bay parabol và đường thẳng ngang y bằng 9 được vẽ trên cùng hệ trục.", ()=>
    plot({x:[0,6],y:[0,11],f:x=>-x*x+6*x,second:()=>9,notes:["−x² + 6x","y = 9"]})],
  "9/viete": ["Hai cạnh kề của vườn là hai nghiệm x₁ và x₂ của phương trình đã cho.", ()=><>
    {box(61,43,238,99,mint)}{label(180,22,"x₁")}{label(32,91,"x₂")}{label(180,90,"x² − 17x + 60 = 0")}</>],
  "9/bpt-mot-an": ["Ngân sách 95 nghìn gồm tiền gửi xe 15 nghìn và mua vé giá 12 nghìn mỗi vé.", ()=>portion(15,95,"95 nghìn","Xe 15 nghìn","12 nghìn/vé")],
  "9/bpt-am": ["Bể có 70 lít, mỗi phút mất 6 lít. Nét đứt đánh dấu mức 25 lít.", ()=>gaugeTank("70 lít","−6 lít/phút","? phút",true)],
  "9/ti-so-lg": ["Mặt cắt dốc là tam giác vuông với độ tăng 3 m trên đoạn ngang 4 m.", ()=>ramp(160,120,"4 m","3 m","","α")],
  "9/canh-lg": ["Dây dài 16 m là cạnh huyền, tạo góc 30° với mặt đất.", ()=>ramp(180,180/Math.sqrt(3),"","? m","16 m","30°")],
  "9/tiep-tuyen": ["Bán kính 5 cm vuông góc đoạn tiếp tuyến tại tiếp điểm. Điểm ngoài cách tâm 13 cm.", ()=><>
    {dot(115,88,65,mint,teal)}{line(115,88,115,23)}{line(115,23,271,23,rust,3)}
    {line(115,88,271,23)}{path("M115 37 H129 V23","none",ink,2)}
    {dot(115,88,4,ink)}{dot(271,23,5,rust)}{label(85,65,"5 cm",ink,16)}
    {label(216,78,"13 cm")}{label(304,23,"?",rust,22)}</>],
  "9/vi-tri-dt-dtron": ["Bồn hoa tròn bán kính 10 m, lối đi thẳng cách tâm 6 m cắt qua bồn.", ()=><>
    {dot(150,84,66,mint,teal)}{line(24,123.6,336,123.6,guide,7)}{line(97.2,123.6,202.8,123.6,rust,7)}
    {line(150,84,150,123.6,blue,2.5,true)}{line(150,84,97.2,123.6,ink,2.5)}{path("M150 113 H160 V123","none",blue,2)}{dot(150,84,4,ink)}
    {label(150,68,"O")}{label(180,102,"6 m",blue,17)}{label(114,88,"10 m",ink,14)}{label(250,96,"? m",rust,20)}{line(238,106,196,119,rust,1.5)}{label(290,144,"Lối đi",ink,16)}</>],
  "9/vi-tri-hai-dtron": ["Hai bánh răng tròn bán kính 7 cm và 4 cm tiếp xúc ngoài với nhau.", ()=><>
    {dot(112,78,63,mint,teal)}{dot(211,78,36,peach,rust)}{line(112,78,211,78,ink,2.5)}{dot(112,78,4,ink)}{dot(211,78,4,ink)}{dot(175,78,4,blue)}
    {label(143,62,"7 cm",teal,17)}{label(212,60,"4 cm",rust,15)}{span(112,211,168,"")}{label(244,164,"? cm",rust)}</>],
  "9/goc-noi-tiep": ["Hai bán kính tạo góc 116°. Góc có đỉnh trên cung lớn cùng chắn cung nhỏ ấy.", ()=><>
    {dot(180,88,74,sky,blue)}{path("M117.24 48.79 L180 88 L242.76 48.79 A74 74 0 0 0 117.24 48.79Z",gold,rust)}
    {path("M117.24 48.79 L180 162 L242.76 48.79","none",teal,3)}{dot(180,88,4,rust)}
    {label(180,49,"116°",ink,16)}{label(180,128,"?",teal,20)}</>],
  "9/ngoai-noi-tiep-tg": ["Vườn tam giác vuông có hai cạnh góc vuông 30 m và 40 m, vòi tưới cách đều ba góc.", ()=><>
    <circle cx={180} cy={88} r={70} fill={sky} stroke={blue} strokeWidth="2" strokeDasharray="5 5"/>
    {path("M124 130 V46 L236 130Z",mint)}{path("M124 120 H134 V130","none",teal,2)}
    {line(180,88,124,130,rust,2.5,true)}{line(124,46,236,130,rust,2.5)}{dot(180,88,6,blue)}
    {label(82,88,"30 m",teal)}{label(180,144,"40 m",teal,16)}{label(288,58,"Vòi tưới",blue,17)}{line(256,62,188,85,blue,1.5)}</>],
  "9/da-giac-deu": ["Vòng đu quay có mười hai ca-bin cách đều nhau, hai nan liền nhau được tô đậm.", ()=><>
    {dot(180,88,70,paper,teal)}
    {repeat(12,i=>{ const a=i*Math.PI/6, x=180+70*Math.sin(a), y=88-70*Math.cos(a);
      return <>{line(180,88,x,y,i<2?rust:guide,i<2?3.5:1.5)}{dot(x,y,8,i<2?gold:mint,i<2?rust:teal)}</>; })}
    {dot(180,88,5,ink)}{label(238,20,"?°",rust,20)}{label(306,88,"12 ca-bin",ink,17)}</>],
  "9/phep-quay": ["Mặt đồng hồ, kim phút quay từ số 12 đến số 5 theo chiều kim đồng hồ.", ()=><>
    {dot(180,88,82,paper,ink)}
    {repeat(12,i=>label(180+68*Math.sin((i+1)*Math.PI/6),88-68*Math.cos((i+1)*Math.PI/6),i+1,ink,15))}
    {line(180,88,180,36,guide,3,true)}{line(180,88,206,133,teal,4)}{path("M180 60 A28 28 0 0 1 194 112.25","none",rust,2.5)}
    {dot(180,88,5,ink)}{label(228,88,"?°",rust,20)}</>],
  "9/tru": ["Lòng ống hình trụ có bán kính đáy 3 cm và chiều cao 10 cm.", ()=>roundSolid(false)],
  "9/non-cau": ["Hình nón có bán kính đáy 6 cm, chiều cao vuông góc với đáy 9 cm.", ()=>roundSolid(true)],
  "9/hinh-cau-9": ["Mặt cầu có bán kính nối tâm đến bề mặt dài 7 cm.", ()=><>
    {dot(180,88,72,sky,blue)}<ellipse cx="180" cy="88" rx="72" ry="22" fill="none" stroke={blue} strokeWidth="2" strokeDasharray="5 4"/>
    {dot(180,88,5,ink)}{line(180,88,252,88,rust,3.5)}{label(200,58,"7 cm",rust)}</>],
  "9/tan-so-tuong-doi": ["Trong 120 khách có 42 khách đi tàu, cần tìm tỉ lệ của nhóm này.", ()=>portion(42,120,"120 khách","Đi tàu 42","Còn lại")],
  "9/tong-tuong-doi": ["Ba nhóm không giao nhau chiếm cả hình tròn, hai nhóm đã biết chiếm 23% và 49%.", ()=>pie([23,49,28],["23%","49%","?%"])],
  "9/hoa-von": ["Mỗi món góp 15 nghìn, các khoản đóng góp cần vừa đủ 360 nghìn phí quầy.", ()=><>
    {span(28,332,50,"Phí quầy 360 nghìn")}{repeat(3,i=>badge(59+72*i,97,62,"15"))}
    {label(283,97,"…",ink,30)}{label(179,146,"? món",rust)}</>],
  "9/he-gia-ve": ["Hàng trên hai vé lớn và một vé nhỏ giá 170 nghìn. Hàng dưới một lớn một nhỏ giá 100 nghìn.", ()=><>
    {tickets(2,170,50)}{tickets(1,100,125)}</>],
  "6/cong-tru-phan-so-6": ["Bể nước có hai vòi: mỗi giờ vòi A chảy 1/3 bể, vòi B chảy 1/6 bể.", ()=><>
    {box(110,40,140,110,paper,ink)}{repeat(6,i=>line(110,40+110*i/6,250,40+110*i/6,guide,1,true))}
    {box(110,95,140,55,sky,blue)}{line(110,113.3,250,113.3,rust,2)}
    {label(180,132,"A: 1/3",blue,16)}{label(180,104,"B: 1/6",rust,14)}
    {label(54,70,"Vòi A",blue,17)}{arrow(30,92,98,92,blue)}{label(306,70,"Vòi B",rust,17)}{arrow(330,92,262,92,rust)}
    {label(180,20,"Sau 1 giờ",ink,17)}</>],
  "6/nhan-chia-phan-so-6": ["Chai dầu có 3/4 lít, mỗi lần dùng 1/16 lít.", ()=><>
    {span(30,330,46,"1 lít")}{repeat(16,i=>box(30+18.75*i,62,18.75,42,i<12 ? gold : paper,rust))}{box(30,62,18.75,42,mint,teal)}
    {label(82,130,"1 lần: 1/16 lít",teal,16)}{label(262,130,"Có 3/4 lít",rust,17)}</>],
  "6/tinh-nhanh": ["Mười lăm quyển sổ, mỗi quyển giá 98 nghìn đồng, thiếu 2 nghìn là tròn 100.", ()=><>
    {picture("book",74,72,92)}{label(74,138,"15 quyển",teal)}{label(142,76,"×",ink,24)}
    {box(166,58,150,38,mint)}{box(316,58,14,38,peach,rust)}{label(241,77,"98 nghìn",teal)}{label(300,118,"thiếu 2",rust,16)}{label(248,146,"tròn 100 nghìn",ink,17)}</>],
  "7/doi-dinh": ["Hai lưỡi kéo bắt chéo nhau, góc mở 35 độ, góc kề bù cần tìm.", ()=><>
    {line(65.6,51.9,294.4,124.1,teal,6)}{line(65.6,124.1,294.4,51.9,blue,6)}{dot(180,88,7,gold,ink)}
    {label(262,88,"35°",rust,20)}{label(180,46,"?",rust,24)}</>],
  "7/song-song-7": ["Hai mép đường song song bị một vạch sơn cắt. Góc phía trong ở mép trên là 72 độ, góc trong cùng phía ở mép dưới cần tìm.", ()=><>
    {line(30,45,330,45,ink,4)}{line(30,130,330,130,ink,4)}{line(156.3,160,203.3,15,gold,6)}
    {label(162,64,"72°",rust,19)}{label(144,112,"?",rust,24)}{label(275,88,"Lòng đường",guide,16)}</>],
  "7/luy-thua-huu-ti": ["Tờ giấy dày 0,1 mm được gấp đôi 7 lần.", ()=>flow("0,1 mm","× 2","? mm",["Tờ giấy","Gấp 7 lần","Độ dày"])],
  "7/chia-ti-le": ["Hỗn hợp 45 kg gồm 1 phần xi măng, 3 phần cát và 5 phần đá bằng nhau.", ()=><>
    {span(36,324,46,"45 kg")}{repeat(9,i=>box(36+32*i,64,32,40,i<1 ? sky : i<4 ? gold : mint,ink))}
    {label(56,124,"Xi măng",blue,15)}{label(140,124,"Cát",rust,17)}{label(244,124,"Đá: ? kg",teal,18)}</>],
  "8/lap-pt": ["Cùng quãng đường từ nhà đến trường: đi bộ 5 km/h, đạp xe 15 km/h. Đi bộ lâu hơn 20 phút.", ()=><>
    {picture("home",48,74,76)}{box(284,42,62,58,peach,rust)}{label(315,71,"Trường",rust,15)}
    {arrow(94,56,274,56,teal)}{arrow(94,92,274,92,blue)}{label(184,38,"Đi bộ 5 km/h",teal,17)}{label(184,110,"Đạp xe 15 km/h",blue,17)}
    {label(180,148,"Đi bộ lâu hơn 20 phút",ink,17)}</>],
  "8/thales": ["Tam giác ABC có MN song song với BC. AM dài 1,2 m, MB dài 1,8 m, AN dài 1,4 m.", ()=><>
    {path("M180 28 L60 150 H300Z",mint)}{line(132,76.8,228,76.8,rust,4)}
    {label(180,12,"A",ink,16)}{label(114,78,"M",ink,16)}{label(246,78,"N",ink,16)}{label(46,152,"B",ink,16)}{label(314,152,"C",ink,16)}
    {label(124,46,"1,2 m",teal,16)}{label(62,112,"1,8 m",teal,16)}{label(236,46,"1,4 m",teal,16)}{label(296,112,"? m",rust,18)}</>],
  "8/duong-trung-binh": ["Hồ nước nằm giữa B và C. M, N là trung điểm của AB và AC, MN dài 35 m.", ()=><>
    <ellipse cx={180} cy={134} rx={84} ry={17} fill={sky} stroke={blue} strokeWidth={2}/>
    {line(180,22,56,140)}{line(180,22,304,140)}{line(56,140,304,140,guide,2,true)}{line(118,81,242,81,rust,4)}
    {label(198,20,"A",ink,16)}{label(100,78,"M",ink,16)}{label(260,78,"N",ink,16)}{label(40,142,"B",ink,16)}{label(320,142,"C",ink,16)}
    {label(180,62,"35 m",rust,17)}{label(180,128,"Hồ",blue,16)}{label(180,163,"BC = ? m",teal,17)}</>],
  "8/phan-giac": ["Tam giác ABC có AB 20 m, AC 30 m, BC 40 m. AD là phân giác góc A, D nằm trên BC.", ()=><>
    {path("M139.4 50.6 L50 145 H310Z",mint)}{line(139.4,50.6,154,145,rust,3,true)}{dot(154,145,4,rust)}
    {label(139,34,"A",ink,16)}{label(36,146,"B",ink,16)}{label(324,146,"C",ink,16)}{label(154,162,"D",ink,16)}
    {label(68,92,"20 m",teal,17)}{label(252,88,"30 m",teal,17)}{label(100,162,"? m",rust,17)}{label(250,162,"BC = 40 m",ink,16)}</>],
  "8/xs-ti-so": ["Vòng quay chia 12 phần bằng nhau, 3 phần được tô màu là phần có quà.", ()=><>
    {repeat(12,i=>{const at=(k: number)=>(110+68*Math.cos(k*Math.PI/6)).toFixed(1)+" "+(88+68*Math.sin(k*Math.PI/6)).toFixed(1);
      return path("M110 88 L"+at(i)+" A68 68 0 0 1 "+at(i+1)+"Z",i%4 ? paper : gold,ink,1.8);})}
    {dot(110,88,6,rust)}{label(268,68,"12 phần",ink,19)}{label(268,104,"3 phần có quà",rust,18)}</>],
  "8/xs-thuc-nghiem-8": ["Trong 200 hạt gieo thử có 184 hạt nảy mầm.", ()=>portion(184,200,"200 hạt gieo thử","184 nảy mầm","16 không")],
  "9/pt-tich": ["Mảnh vườn vuông cạnh x được nối thêm 3 m, tổng diện tích 40 m².", ()=><>
    {box(96,34,104,104,mint)}{box(200,34,62,104,gold,rust)}{label(148,86,"Vườn vuông",teal,16)}{label(231,86,"Thêm",rust,16)}
    {label(80,86,"x",ink,19)}{label(148,156,"x",ink,19)}{label(231,156,"3 m",ink)}{label(180,17,"Tất cả 40 m²",blue)}</>],
  "9/pt-mau": ["12 g muối hòa với nước thành dung dịch nồng độ 8%.", ()=>flow("12 g","+ ? g","8%",["Muối","Nước","Dung dịch"])],
  "9/can-bac-ba": ["Bể cá hình lập phương có dung tích 343 lít.", ()=><>
    {box(125,52,92,92,sky,blue)}{path("M125 52 L157 24 H249 L217 52Z",paper,blue)}{path("M217 52 L249 24 V116 L217 144Z",mint,blue)}
    {label(171,98,"343 lít",blue)}{label(171,161,"? dm",rust,19)}</>],
  "9/tu-giac-noi-tiep": ["Tứ giác ABCD có bốn đỉnh trên đường tròn. Góc A bằng 82 độ, góc C cần tìm.", ()=><>
    <circle cx={180} cy={88} r={72} fill={sky} stroke={blue} strokeWidth={2.5}/>{path("M108 88 L190 16.7 L250.9 100.5 L190 159.3Z",mint)}
    {label(94,88,"A",ink,16)}{label(206,11,"B",ink,16)}{label(266,103,"C",ink,16)}{label(206,166,"D",ink,16)}
    {label(136,88,"82°",rust,19)}{label(230,99,"?",rust,24)}</>],
  "9/do-dai-cung": ["Con lắc dài 60 cm quét góc 30 độ, đầu con lắc vạch một cung.", ()=><>
    {line(148.9,131.9,180,16,teal)}{line(211.1,131.9,180,16,teal)}{path("M148.9 131.9 A120 120 0 0 0 211.1 131.9","none",rust,4)}
    {dot(180,16,5,ink)}{dot(148.9,131.9,8,gold,rust)}{dot(211.1,131.9,8,gold,rust)}
    {label(126,72,"60 cm",teal)}{label(180,92,"30°",ink,17)}{label(180,161,"Cung dài ?π cm",rust)}</>],
  "9/khong-gian-mau-9": ["Bảng ghép 3 món cơm với 4 loại nước.", ()=><>
    {repeat(4,i=>label(136+i*60,22,"Nước "+(i+1),blue,15))}{repeat(3,i=>label(62,58+i*42,"Cơm "+(i+1),rust,16))}
    {repeat(12,i=>box(110+(i%4)*60,42+Math.floor(i/4)*42,52,32,mint))}</>],
  "9/lai-suat": ["Gửi 20 triệu đồng, mỗi năm số tiền nhân với 1,05, trong 2 năm.", ()=>flow("20 triệu","× 1,05","? triệu",["Ban đầu","Mỗi năm","Sau 2 năm"])],
  "9/dong-nuoc": ["Ca nô xuôi dòng 28 km/h, ngược dòng 22 km/h. Cần tìm vận tốc dòng nước.", ()=><>
    {box(20,14,320,148,sky,blue,8)}{arrow(60,56,300,56,teal,4)}{arrow(300,104,60,104,rust,4)}
    {label(180,36,"Xuôi dòng 28 km/h",teal)}{label(180,84,"Ngược dòng 22 km/h",rust)}
    {arrow(60,140,104,140,blue)}{label(210,140,"Dòng nước ? km/h",blue)}</>],
  "9/on10-rut-gon": ["Khung vuông nhỏ có diện tích x cm², khung lớn có cạnh dài hơn 3 cm.", ()=><>
    {box(66,58,80,80,mint)}{box(208,24,114,114,peach,rust)}{label(106,98,"x cm²",teal)}{label(265,81,"x = 49",ink)}
    {label(106,156,"√x cm",teal)}{label(265,156,"√x + 3 = ? cm",rust)}</>],
  "9/on10-vi-et": ["Mảnh đất chữ nhật có hai cạnh là hai nghiệm x₁, x₂, diện tích 45 m².", ()=><>
    {box(88,30,184,102,mint)}{label(180,81,"45 m²",teal,20)}{label(180,151,"x₁",rust,20)}{label(68,81,"x₂",rust,20)}</>],
  "9/on10-lap-he": ["Có 90 vé gồm loại 50 nghìn và loại 80 nghìn, tổng tiền 5 400 nghìn đồng.", ()=><>
    {badge(100,52,128,"50 nghìn")}{badge(260,52,128,"80 nghìn",true)}{label(180,52,"+",ink,24)}
    {label(100,98,"x vé",teal)}{label(260,98,"y vé",rust)}{label(180,142,"90 vé, thu 5 400 nghìn",ink)}</>],
  "9/on10-hinh": ["Mái vòm là cung tròn tâm O, dây AB dài 24 m, tâm cách dây 5 m.", ()=><>
    {path("M72 105 A117 117 0 0 1 288 105Z",sky,blue,3)}{line(180,150,180,105,teal,2.5,true)}{line(180,150,72,105,rust,3)}
    {dot(180,150,4,ink)}{label(180,86,"24 m",blue)}{label(204,128,"5 m",teal,17)}{label(110,142,"? m",rust,19)}
    {label(56,106,"A",ink,16)}{label(304,106,"B",ink,16)}{label(196,162,"O",ink,16)}</>],
};
