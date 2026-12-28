import { arrow, axis, badge, blue, box, columns, dot, gold, guide, ink, label, line, mint, pair,
  paper, path, peach, picture, pie, portion, repeat, rust, sky, span, strip, teal, tiles, type Scenes } from "./drawing.tsx";
import { cuboid, wheel } from "./solids.tsx";

function basket(x: number, count: number) {
  return <>{path("M"+(x-59)+" 99 q59 -148 118 0","none","#925527",6)}
    {repeat(count,i=>picture("orange",x-37+(i%3)*37,102-33*Math.floor(i/3),39))}
    <g transform={"translate("+x+" 0)"}>
      {path("M-63 113 H63 L52 146 H-52Z",gold,"#925527")}
      {repeat(5,i=>line(i*21-42,116,i*20-40,143,"#b67736",3))}
      {line(-64,113,64,113,"#925527",6)}
    </g></>;
}

function sticks(x: number,n: number) {
  return <>{repeat(n,i=><>{line(x+i*6,40,x+i*6,131,"#9a5720",5)}{line(x+i*6,41,x+i*6,125,gold,3)}</>)}
    {n===10 && box(x-5,73,64,20,mint,teal,4)}</>;
}

function cards(n: number,x: number,y: number,spacing: number,warm=false) {
  return repeat(n,i=><>{box(x+i*spacing-13,y-20,26,40,warm ? gold : sky,warm ? rust : blue,4)}
    {dot(x+i*spacing,y,5,warm ? rust : blue)}</>);
}

function clock(x: number, y: number, hour: number, minute: number, full = false) {
  const r = full ? 73 : 54;
  const angle = (n: number) => n*Math.PI/6;
  function hand(n: number, length: number, color: string, width: number) {
    return line(x,y,x+length*Math.sin(angle(n)),y-length*Math.cos(angle(n)),color,width);
  }
  return <>{dot(x,y,r+3,mint,teal)}{dot(x,y,r-3,paper,teal)}
    {repeat(12,i=>{
      const dx = Math.sin(angle(i)), dy = -Math.cos(angle(i));
      return full || i%3===0 ? label(x+(r-17)*dx,y+(r-17)*dy,i || 12,ink,16)
        : dot(x+(r-10)*dx,y+(r-10)*dy,2,guide);
    })}
    {hand(hour+minute/60,r*0.47,rust,6)}{hand(minute/5,r*0.68,blue,3.5)}{dot(x,y,5,ink)}</>;
}

function splitAngle(angle: number, total: number) {
  const a = angle*Math.PI/180, x = total===90 ? 106 : 180;
  return <>{line(x,142,x+133,142)}
    {total===90 ? <>{line(x,142,x,14)}{path("M106 122 H126 V142","none",ink)}</> : line(30,142,x,142)}
    {path("M"+x+" 142 h51 A51 51 0 0 0 "+(x+51*Math.cos(a))+" "+(142-51*Math.sin(a))+"Z",gold,rust)}
    {line(x,142,x+130*Math.cos(a),142-130*Math.sin(a),teal,3.5)}
    {label(x+80,114,angle+"°",rust,20)}{label(total===90 ? 137 : 130,70,"?°",teal,22)}{dot(x,142,4,ink)}</>;
}

function distance(first: string, second: string, target: string) {
  return <>{span(31,329,55,target)}
    {line(31,93,231,93,teal,7)}{line(231,93,329,93,rust,7)}
    {[31,231,329].map(x=><g key={x}>{dot(x,93,7,paper,ink)}</g>)}
    {label(127,129,first,teal,20)}{label(281,129,second,rust,20)}</>;
}

export const primary: Scenes = {
  "1/so-0": ["Khay có sáu cái bánh, cả sáu cái đều bị gạch vì đã ăn hết.", ()=><>
    {box(34,34,292,86,"#146055","#a36534",10)}
    {repeat(6,i=><>{dot(68+45*i,77,17,gold,rust)}{line(54+45*i,91,82+45*i,63,rust,3.5)}</>)}
    {label(180,148,"Còn ? cái",rust)}</>],
  "1/tach-gop": ["Bảy quả trứng: năm quả ở trong tô, phần còn lại ở trên đĩa chưa biết.", ()=><>
    {badge(180,24,96,"7 quả",true)}{arrow(150,46,110,64)}{arrow(210,46,250,64)}
    {repeat(5,i=><ellipse cx={48+25*i} cy={92} rx={10} ry={14} fill={gold} stroke={rust} strokeWidth="2"/>)}
    {path("M28 104 H168 Q160 142 98 142 Q36 142 28 104Z",mint)}{label(98,160,"Tô: 5",teal,17)}
    <ellipse cx={264} cy={112} rx={66} ry={18} fill={paper} stroke={teal} strokeWidth="2.5"/>{label(264,111,"?",rust,24)}{label(264,160,"Đĩa",teal,17)}</>],
  "1/toan-them": ["Sáu chiếc thuyền ở bến, ba chiếc nữa đang vào.", ()=>{
    const boat = (x: number, y: number, warm = false) => <>{path("M"+(x-15)+" "+y+" H"+(x+15)+" L"+(x+9)+" "+(y+11)+" H"+(x-9)+"Z",warm ? peach : mint,warm ? rust : teal)}
      {path("M"+x+" "+(y-2)+" V"+(y-26)+" L"+(x+12)+" "+(y-6)+"Z",paper,warm ? rust : teal)}</>;
    return <>{box(14,22,160,112,sky,blue,8)}{repeat(6,i=>boat(42+50*(i%3),70+46*Math.floor(i/3)))}
      {arrow(228,82,186,82)}{repeat(3,i=>boat(252+38*i,86,true))}
      {label(94,152,"Ở bến: 6",teal,17)}{label(288,152,"Thêm 3",rust,17)}</>;
  }],
  "1/toan-bot": ["Tám cái áo treo trên dây, ba cái bên phải được cất đi.", ()=><>
    {line(12,40,348,40,ink,3)}{repeat(8,i=>picture("shirt",34+42*i,66,42))}
    <rect x={225} y={30} width={123} height={72} rx={8} fill="none" stroke={rust} strokeWidth="2.5" strokeDasharray="6 5"/>
    {label(286,124,"Cất 3 áo",rust)}{label(118,124,"Còn ? áo",teal)}</>],
  "2/cong-tru-1000": ["Đàn 425 con gà, phần 118 con đã bán được tô màu, phần còn lại chưa biết.", ()=>portion(118,425,"425 con gà","Bán 118","Còn ?")],
  "2/kg-lit": ["Bình có 15 lít nước và bốn ca, mỗi ca chứa 2 lít.", ()=><>
    {path("M42 34 H118 V138 H42Z",paper)}{box(42,56,76,82,sky,blue)}{label(80,98,"15 l",blue,20)}{arrow(130,90,156,90)}
    {repeat(4,i=><>{box(170+46*i,74,34,42,sky,blue,4)}{label(187+46*i,96,"2 l",blue,16)}</>)}
    {label(256,142,"4 ca",teal)}</>],
  "2/gio-phut": ["Hai đồng hồ: kim phút chỉ số 3 lúc bắt đầu và chỉ số 7 lúc kết thúc.", ()=>{
    const face = (x: number, n: number) => <>{dot(x,76,64,paper,teal)}
      {repeat(12,i=>label(x+50*Math.sin(i*Math.PI/6),76-50*Math.cos(i*Math.PI/6),i || 12,i===n ? rust : ink,14))}
      {line(x,76,x+36*Math.sin(n*Math.PI/6),76-36*Math.cos(n*Math.PI/6),blue,4)}{dot(x,76,5,ink)}</>;
    return <>{face(90,3)}{face(270,7)}{arrow(162,76,198,76)}{label(90,160,"Bắt đầu",teal,17)}{label(270,160,"Kết thúc",teal,17)}</>;
  }],
  "2/hinh-khoi": ["Ba khối trụ và hai khối cầu của tháp xếp thành hàng.", ()=><>
    {repeat(3,i=><>{path("M"+(24+66*i)+" 58 V112 A25 8 0 0 0 "+(74+66*i)+" 112 V58",mint)}
      <ellipse cx={49+66*i} cy={58} rx={25} ry={8} fill={sky} stroke={teal} strokeWidth="2.5"/></>)}
    {repeat(2,i=>dot(254+62*i,88,27,gold,rust))}
    {label(115,146,"3 khối trụ",teal)}{label(285,146,"2 khối cầu",rust)}</>],
  "2/bieu-do-tranh": ["Hàng của tổ Một có bốn hình cây, chú thích mỗi hình cây là 5 cây.", ()=>{
    const tree = (x: number, y: number) => <>{line(x,y+8,x,y+26,"#895126",6)}{dot(x,y,17,mint,teal)}</>;
    return <>{box(16,28,328,72,paper,blue)}{label(62,64,"Tổ Một",ink,17)}{line(108,28,108,100,blue,2)}
      {repeat(4,i=>tree(140+56*i,56))}{tree(122,130)}{label(196,136,"= 5 cây",rust)}</>;
  }],
  "2/nhieu-hon": ["Hai thanh so chiều cao: anh cao 132 cm, em thấp hơn anh 17 cm.", ()=><>
    {label(38,58,"Anh",ink,17)}{box(70,42,264,32,mint)}{label(202,58,"132 cm",teal)}
    {label(38,112,"Em",ink,17)}{box(70,96,230,32,peach,rust)}{label(185,112,"? cm",rust)}
    {line(334,74,334,134,guide,1.8,true)}{label(302,150,"kém 17 cm",rust,16)}</>],
  "3/bang-nhan-3-9": ["Tám hàng ghế, mỗi hàng có bảy ghế.", ()=><>
    {repeat(56,i=>box(92+26*(i%7),14+17*Math.floor(i/7),18,12,i%7%2 ? sky : mint,teal,3))}
    {label(46,80,"8 hàng",teal,17)}{label(179,164,"Mỗi hàng 7 ghế",rust,17)}</>],
  "3/rut-ve-don-vi": ["Năm túi cam như nhau nặng 15 kg, cần tìm cân nặng của tám túi.", ()=><>
    {repeat(5,i=>box(26+30*i,34,24,30,gold,rust,5))}{label(262,50,"= 15 kg",rust,20)}
    {repeat(8,i=>box(26+30*i,100,24,30,mint,teal,5))}{label(306,116,"= ? kg",teal,20)}</>],
  "4/quy-dong": ["Hai thanh dài bằng nhau: Bình đọc 2 trong 3 phần, Hoa đọc 3 trong 4 phần.", ()=><>
    {label(38,52,"Bình",ink,17)}{repeat(3,i=>box(74+88*i,32,88,40,i<2 ? sky : paper,blue))}{label(162,20,"2/3 cuốn",blue,16)}
    {label(38,112,"Hoa",ink,17)}{repeat(4,i=>box(74+66*i,92,66,40,i<3 ? gold : paper,rust))}{label(173,150,"3/4 = ?/12",rust)}</>],
  "4/cong-tru-phan-so": ["Bể 60 lít chia thành 12 phần, 3 phần để tưới cây và 4 phần để lau nhà.", ()=><>
    {span(30,330,53,"60 lít")}{repeat(12,i=>box(30+25*i,67,25,43,i<3 ? mint : i<7 ? gold : paper,teal))}
    {label(68,134,"Tưới 1/4",teal,17)}{label(155,154,"Lau nhà 1/3",rust,17)}{label(268,134,"Còn lại",ink,17)}</>],
  "4/nhan-hai-chu-so": ["Phép nhân 25 với 36 tách thành hai phần: 25 nhân 30 và 25 nhân 6.", ()=><>
    {box(54,34,210,92,mint)}{box(264,34,62,92,gold,rust)}{label(159,80,"25 × 30",teal,22)}{label(295,80,"25 × 6",rust,16)}
    {label(28,80,"25",ink,20)}{label(159,146,"30 bao",teal,17)}{label(295,146,"6 bao",rust,17)}</>],
  "4/chia-hai-chu-so": ["Nhóm 375 học sinh lên các xe, mỗi xe chở nhiều nhất 45 bạn.", ()=><>
    {badge(74,82,112,"375 bạn",true)}{arrow(138,82,174,82)}{picture("bus",250,70,130)}{label(250,146,"Nhiều nhất 45 bạn",teal,17)}</>],
  "4/tinh-chat": ["Hai loại hộp bút: 25 hộp 7 chiếc và 25 hộp 3 chiếc.", ()=>pair(["25 hộp","7 chiếc / hộp","pencil"],["25 hộp","3 chiếc / hộp","pencil"],"+")],
  "4/tong-hieu-4": ["Hai đoạn dây có tổng 90 cm, đoạn dài hơn đoạn ngắn 16 cm.", ()=><>
    {label(40,48,"Dài",ink,17)}{box(72,32,166,32,mint)}{box(238,32,52,32,peach,rust)}{label(264,48,"16",rust,17)}
    {label(40,102,"Ngắn",ink,17)}{box(72,86,166,32,mint)}{label(155,102,"? cm",teal)}
    {path("M302 32 H312 V118 H302","none",ink,2)}{label(336,75,"90",ink,18)}{label(180,146,"Đơn vị: cm",guide,15)}</>],
  "4/yen-ta-tan": ["Thanh tải trọng 5 tấn, xe và hàng đã chiếm 3 tấn 8 tạ.", ()=>portion(38,50,"Tối đa 5 tấn","3 tấn 8 tạ","Thêm ? tạ")],
  "4/giay-the-ki": ["Trục thời gian gồm hai đoạn 1 phút và một đoạn 30 giây.", ()=><>
    {span(24,336,52,"? giọt",rust)}{box(24,70,125,38,mint)}{box(149,70,125,38,mint)}{box(274,70,62,38,gold,rust)}
    {label(86,89,"1 phút",teal,17)}{label(211,89,"1 phút",teal,17)}{label(305,89,"30 giây",rust,14)}{label(180,138,"Mỗi giây một giọt",ink,17)}</>],
  "4/dien-tich-4": ["Bức tường dài 4 m, cao 3 m và một viên gạch vuông cạnh 2 dm.", ()=><>
    {box(60,26,152,114,mint)}{label(136,156,"4 m",teal)}{label(34,83,"3 m",teal)}
    {box(268,62,38,38,gold,rust)}{label(287,120,"2 dm",rust,17)}{label(287,42,"1 viên",ink,17)}</>],
  "5/cong-tru-thap-phan": ["Ba lượt bơi hết 31,5 giây, 32,25 giây và 30,75 giây, dấu phẩy viết thẳng cột.", ()=><>
    {["Lượt 1","Lượt 2","Lượt 3"].map((s,i)=><g key={s}>{label(80,34+36*i,s,ink,17)}
      <text x={226} y={34+36*i} dy="0.35em" fill={teal} fontSize={22} fontWeight={600} textAnchor="end">{["31","32","30"][i]}</text>
      <text x={226} y={34+36*i} dy="0.35em" fill={teal} fontSize={22} fontWeight={600}>{[",5",",25",",75"][i]}</text></g>)}
    {line(170,126,290,126,ink,2.5)}{label(80,148,"Tổng",rust,17)}{label(230,148,"? giây",rust,20)}</>],
  "5/chia-thap-phan": ["Cuộn dây dài 10,5 m, mỗi đoạn cắt dài 0,75 m.", ()=><>
    {span(24,336,52,"10,5 m")}{box(24,70,312,30,mint)}{repeat(3,i=><>{box(24+22.3*i,70,22.3,30,gold,rust)}</>)}
    {line(35,102,60,124,rust,1.8)}{label(104,140,"Mỗi đoạn 0,75 m",rust,17)}{label(262,140,"? đoạn",teal)}</>],
  "5/tong-ti": ["Xi măng 2 phần, cát 5 phần bằng nhau, tổng khối lượng 35 kg.", ()=><>
    {label(52,48,"Xi măng",ink,16)}{repeat(2,i=>box(96+40*i,32,40,32,sky,blue))}
    {label(52,104,"Cát",ink,16)}{repeat(5,i=>box(96+40*i,88,40,32,gold,rust))}{label(196,138,"? kg",rust)}
    {path("M306 32 H314 V120 H306","none",ink,2)}{label(336,76,"35",ink)}{label(336,96,"kg",ink,16)}</>],
  "5/hieu-ti": ["Bao đỗ 1 phần, bao gạo 4 phần bằng nhau, chênh nhau 24 kg.", ()=><>
    {label(40,48,"Đỗ",ink,17)}{box(78,32,60,32,sky,blue)}{span(138,318,50,"Hơn 24 kg",rust)}
    {label(40,104,"Gạo",ink,17)}{repeat(4,i=>box(78+60*i,88,60,32,gold,rust))}{label(198,142,"? kg",rust)}</>],
  "5/chuyen-dong-2": ["Lan và Mai cách nhau 1 800 m, đi lại gần nhau.", ()=><>
    {span(40,320,44,"1 800 m")}{line(40,92,320,92,guide,2,true)}{dot(40,92,8,teal)}{dot(320,92,8,rust)}
    {arrow(54,92,130,92,teal,3.5)}{arrow(306,92,240,92,rust,3.5)}
    {label(66,122,"Lan",teal)}{label(84,146,"65 m/phút",teal,16)}{label(296,122,"Mai",rust)}{label(278,146,"55 m/phút",rust,16)}</>],
  "5/lai-lo": ["Hai thanh so sánh giá vốn 800 nghìn đồng và tiền bán 1 000 nghìn đồng.", ()=><>
    {label(42,50,"Vốn",ink,17)}{box(78,34,200,32,sky,blue)}{label(178,50,"800 nghìn",blue,17)}
    {label(42,106,"Bán",ink,17)}{box(78,90,200,32,sky,blue)}{box(278,90,50,32,gold,rust)}{label(178,106,"1 000 nghìn",blue,17)}
    {label(290,144,"Lãi ? %",rust)}</>],
  "1/dem-10": ["Các chấm tròn trên bảng nằm thành một hàng. Đếm lần lượt từ trái sang phải.", ()=><>
    {box(15,43,330,90,"#146055","#a36534",10)}{line(261,126,301,126,paper,6)}
    {repeat(7,i=>dot(48+44*i,86,13,paper))}</>],
  "1/so-sanh": ["Giỏ bên trái có 6 quả cam. Giỏ bên phải có 9 quả cam.", ()=><>
    {basket(91,6)}{basket(269,9)}{label(180,88,"?",teal,26)}</>],
  "1/hoc-may-1": ["Năm cây lần lượt bỏ phiếu M, N, M, M, N.", ()=>
    repeat(5,i=>{
      const x=48+66*i, vote=["M","N","M","M","N"][i]!;
      return <>{line(x,70,x,111,"#895126",8)}{dot(x,60,27,mint,teal)}{dot(x-12,45,7,teal)}
        {badge(x,133,45,vote,vote==="N",22)}</>;
    })],
  "1/cong-10": ["Trên xe có 4 bạn. Nhóm 3 bạn bên phải đang lên xe.", ()=><>
    {picture("bus",101,77,147)}{arrow(235,84,179,84)}
    {repeat(3,i=><>{dot(255+34*i,63,12,peach,ink)}{box(243+34*i,79,24,33,i===1 ? gold : mint,ink,9)}</>)}
    {label(99,151,"4 bạn")}{label(286,151,"3 bạn",teal)}</>],
  "1/tru-10": ["Chín bút chì xếp thành hàng. Bốn bút phía phải nằm trong khung tặng.", ()=><>
    {span(28,332,44,"9 bút")}{box(197,55,140,71,peach,rust,8)}
    {repeat(9,i=><g transform={"rotate(-47 "+(44+34*i)+" 90)"}>{picture("pencil",44+34*i,90,48)}</g>)}
    {label(267,147,"Tặng 4 bút",rust)}</>],
  "1/hoc-may-tiep-1": ["Hàng mèo có bốn thẻ phiếu, hàng chó có một thẻ.", ()=><>
    {picture("cat",73,48,70)}{cards(4,140,48,47)}
    {picture("dog",73,128,70)}{cards(1,140,128,47,true)}</>],
  "1/chuc": ["Ba bó, mỗi bó 10 que. Bên cạnh là 6 que lẻ.", ()=><>
    {repeat(3,i=>sticks(31+i*79,10))}{sticks(291,6)}{line(271,24,271,149,guide,1.8,true)}</>],
  "1/so-sanh-chuc": ["Hai ngôi nhà mang số 47 và 74.", ()=><>
    {picture("home",93,76,122)}{picture("home",267,76,122)}
    {badge(93,137,68,"47")}{badge(267,137,68,"74",true)}</>],
  "1/cong-khong-nho": ["Kệ có 32 cuốn sách, thêm một nhóm 15 cuốn.", ()=>pair(["Trên kệ","32 cuốn","book"],["Thêm","15 cuốn","book"],"+")],
  "1/tru-khong-nho": ["Dải 58 nhãn gồm 23 nhãn đã dùng và phần còn lại.", ()=>portion(23,58,"58 nhãn","Đã dùng 23","Còn lại ?")],
  "1/hinh-quen": ["Biển tam giác gắn một bóng đèn tại mỗi đỉnh.", ()=><>
    {line(180,119,180,165,guide,12)}{path("M180 25 L269 143 H91Z",peach,rust,8)}
    {label(180,106,"!",rust,40)}
    {[[180,25],[269,143],[91,143]].map(([x,y])=><g key={x}>{dot(x!,y!,13,gold,ink)}{dot(x!-4,y!-4,4,paper)}</g>)}</>],
  "1/do-cm": ["Đầu trái của bút thẳng vạch 2 cm, mũi bút thẳng vạch 9 cm trên thước.", ()=><>
    {box(14,86,332,65,gold,"#93521a",6)}
    {repeat(11,i=><>{line(30+30*i,87,30+30*i,108,ink,2)}{label(30+30*i,130,i,ink,16)}</>)}
    {repeat(10,i=>line(45+30*i,87,45+30*i,98,ink,1.4))}
    {line(90,39,90,87,rust,2,true)}{line(300,39,300,87,rust,2,true)}
    {box(90,37,182,22,mint,ink,4)}{box(90,37,19,22,peach,rust,3)}{path("M272 37 L300 48 L272 59Z",gold,ink)}
    {line(294,48,300,48,ink,4)}{label(44,49,"cm")}</>],
  "1/xem-gio": ["Đồng hồ buổi sáng có kim dài chỉ 12 và kim ngắn chỉ 8.", ()=>clock(180,88,8,0,true)],
  "1/xem-lich": ["Hai tờ lịch liên tiếp. Hôm nay là ngày 16, tờ ngày mai để trống.", ()=><>
    {repeat(2,i=><>{box(42+167*i,42,109,109,paper,teal,10)}{box(42+167*i,35,109,41,mint,teal,9)}
      {repeat(2,j=>line(64+167*i+65*j,24,64+167*i+65*j,42,ink,6))}
      {label(96+167*i,57,i ? "Ngày mai" : "Hôm nay",ink,16)}{label(96+167*i,112,i ? "?" : "16",i ? rust : teal,36)}</>)}
    {arrow(161,96,197,96)}</>],
  "1/so-11-20": ["Một bó có mười que tính buộc lại, bên cạnh là tám que rời.", ()=><>
    {sticks(78,10)}{sticks(214,8)}{label(105,153,"1 bó chục",teal,16)}{label(235,153,"8 que rời",rust,16)}{label(180,85,"+",ink,26)}</>],
  "1/cong-tru-20": ["Hàng trên có 8 lá cờ của tổ một, hàng dưới có 6 lá cờ của tổ hai.", ()=><>
    {[8,6].map((n,row)=><g key={row}>{label(42,48+row*70,row ? "Tổ hai" : "Tổ một",row ? rust : teal,16)}
      {repeat(n,i=><>{line(88+i*32,26+row*70,88+i*32,70+row*70,ink)}
        {path("M"+(88+i*32)+" "+(27+row*70)+" l21 9 l-21 9Z",row ? peach : mint,row ? rust : teal)}</>)}</g>)}
    {label(180,160,"Có tất cả ? lá cờ",ink,16)}</>],
  "1/khoi-hop-lap-phuong": ["Khối lập phương nhìn từ phía trước, ba mặt nhìn thấy được, cạnh khuất vẽ nét đứt.", ()=><>
    {box(116,58,90,90,mint)}{path("M116 58 L152 26 H242 L206 58Z",sky)}{path("M206 58 L242 26 V116 L206 148Z",gold)}
    {line(116,148,152,116,guide,1.8,true)}{line(152,116,242,116,guide,1.8,true)}{line(152,116,152,26,guide,1.8,true)}</>],
  "1/dai-ngan": ["Bút dài 14 cm và tẩy dài 5 cm đặt thẳng một đầu bên trái.", ()=><>
    {span(40,320,40,"14 cm")}{path("M40 52 H296 L320 64 L296 76 H40Z",gold,rust)}
    {box(40,92,100,28,peach,rust,4)}{label(90,106,"5 cm",rust,17)}
    {line(140,84,140,134,guide,1.5,true)}{line(320,80,320,134,guide,1.5,true)}{span(140,320,150,"? cm",ink)}</>],
  "1/vi-tri": ["Chín toa tàu xếp thành hàng, toa thứ sáu từ bên trái là toa ăn.", ()=><>
    {repeat(9,i=><>{i<8 && line(47+i*35,85,53+i*35,85,ink,3)}{box(18+i*35,62,30,38,i===5 ? gold : sky,i===5 ? rust : blue,4)}
      {dot(26+i*35,107,5,ink)}{dot(40+i*35,107,5,ink)}</>)}
    {arrow(20,42,150,42,teal)}{label(85,24,"Đếm từ bên trái",teal,16)}{label(208,140,"Toa ăn, thứ 6",rust,16)}</>],
  "1/doi-the": ["Có tám thẻ. Năm thẻ trong khung được dùng để đổi quà.", ()=><>
    {box(22,28,188,69,peach,rust,8)}{cards(5,44,62,36,true)}{cards(3,243,62,36)}
    {arrow(116,101,116,123,rust)}{picture("gift",116,145,48)}{label(281,140,"Còn ?")}</>],
  "1/gom-the": ["An có ba thẻ và Bình có năm thẻ.", ()=><>
    {cards(3,91,52,44)}{cards(5,91,123,44,true)}{label(40,52,"An")}{label(39,123,"Bình")}
    {path("M296 29 H306 V77 L317 88 L306 99 V147 H296")}{label(335,88,"?",rust,23)}</>],

  "2/cong-nho": ["Một xe có 27 khách, nhận thêm 16 khách tại điểm dừng.", ()=><>
    {picture("bus",87,74,144)}{arrow(222,81,171,81)}{badge(281,81,98,"+16",true,24)}
    {label(88,149,"27 khách")}{label(279,147,"Lên xe",rust)}</>],
  "2/tru-nho": ["Trong 52 vé có một phần đã bán là 18 vé.", ()=><>
    {picture("ticket",70,83,106)}{span(147,325,56,"52 vé")}
    {box(147,71,62,38,peach,rust)}{box(209,71,116,38,mint,teal)}
    {label(178,90,18,rust)}{label(267,90,"?",teal)}{label(178,134,"Đã bán",rust,16)}{label(270,134,"Còn lại",teal,16)}</>],
  "2/hoc-may-2": ["Các thẻ 3, 7, 5, 9, 2. Mốc phân nhóm là 5.", ()=>tiles([3,7,5,9,2],"Mốc chia nhóm là 5",2)],
  "2/bang-nhan": ["Sáu túi xếp thành hai hàng. Mỗi túi có năm viên.", ()=>repeat(6,i=>{
    const x=77+i%3*103, y=53+Math.floor(i/3)*77;
    return <>{box(x-38,y-32,76,64,mint,teal,17)}{line(x-29,y-23,x+29,y-23,teal,3)}
      {repeat(5,j=>dot(x+(j%3-1)*21+(j>2?10.5:0),y+(j>2?15:-6),8,gold,ink))}</>;
  })],
  "2/bang-chia": ["Có 20 bánh và 5 đĩa trống để chia đều.", ()=><>
    {repeat(20,i=><>{dot(40+i%10*31,24+Math.floor(i/10)*29,12,gold,"#975321")}
      {dot(37+i%10*31,21+Math.floor(i/10)*29,2.6,"#84502a")}</>)}
    {arrow(180,75,180,102)}{repeat(5,i=><><ellipse cx={52+i*64} cy="134" rx="27" ry="19" fill={sky} stroke={blue} strokeWidth="2.5"/>
      {label(52+i*64,134,"?",blue)}</>)}</>],
  "2/hoc-may-tiep-2": ["Khung ảnh gồm 5 hàng, mỗi hàng 4 ô vuông.", ()=><>
    {repeat(20,i=>box(132+i%4*24,39+Math.floor(i/4)*24,24,24,i%2===Math.floor(i/4)%2 ? mint : sky,ink))}
    {label(180,19,"4 ô")}{label(80,99,"5 hàng",teal)}</>],
  "2/tram": ["Ba hàng giá trị lần lượt là 4 trăm, 0 chục và 8 đơn vị.", ()=>
    repeat(3,i=><>{box(22+i*108,26,100,118,i===1 ? peach : mint,i===1 ? rust : teal,8)}
      {label(72+i*108,55,["Trăm","Chục","Đơn vị"][i]!)}{line(32+i*108,76,112+i*108,76,guide,1.5)}
      {label(72+i*108,109,[4,0,8][i]!,ink,30)}</>)],
  "2/so-sanh-tram": ["Chuyến tàu thứ nhất chở 386 khách, chuyến thứ hai chở 368 khách.", ()=>pair(["Chuyến 1","386","train"],["Chuyến 2","368","train"])],
  "2/gap-khuc": ["Đường gấp khúc nối ba đoạn dài 12 m, 8 m và 15 m.", ()=><>
    {path("M35 133 L131 61 L195 109 L315 19","none",teal,6)}
    {dot(35,133,7,gold,ink)}{dot(131,61,6,paper,ink)}{dot(195,109,6,paper,ink)}{dot(315,19,7,gold,ink)}
    {label(61,74,"12 m")}{label(146,119,"8 m")}{label(277,89,"15 m")}</>],
  "2/met-cm": ["Sợi dây có phần dài 2 m và đoạn nối thêm 7 cm. Sơ đồ không theo tỉ lệ.", ()=>distance("2 m","7 cm","? cm")],
  "2/tiet-kiem": ["Mục tiêu 45 nghìn để mua sách, đã có 28 nghìn.", ()=>portion(28,45,"Giá sách 45 nghìn","Có 28 nghìn","Thiếu ?")],
  "2/gio-hang": ["Một cuốn vở giá 17 nghìn và một bút giá 8 nghìn đồng.", ()=>pair(["Vở","17 nghìn","book"],["Bút","8 nghìn","pencil"],"+")],

  "2/duong-thang-cong": ["Hai loại nét, một nét thẳng và một nét cong. Cả tranh có 11 nét, trong đó 4 nét cong.", ()=><>
    {line(40,100,150,50,teal,5)}{path("M210 90 Q237 20 265 75 T320 60","none",rust,5)}
    {label(95,130,"Nét thẳng ?",teal,17)}{label(265,130,"Nét cong 4",rust,17)}{label(180,160,"Tất cả 11 nét",ink,16)}</>],
  "2/ba-diem-thang-hang": ["Nhà, chợ và trường nằm trên một đường thẳng. Nhà cách chợ 6 km, chợ cách trường 7 km.", ()=><>
    {line(40,92,320,92,teal,5)}{[40,169,320].map((x,i)=><g key={x}>{dot(x,92,7,paper,ink)}{label(x,122,["Nhà","Chợ","Trường"][i]!,ink,17)}</g>)}
    {label(104,68,"6 km",teal)}{label(245,68,"7 km",rust)}{span(40,320,38,"? km",ink)}</>],
  "2/ngay-thang": ["Ba chặng liền nhau, mỗi chặng một tuần, bắt đầu từ ngày 5 tháng 9.", ()=><>
    {line(50,100,310,100,ink,3)}{repeat(4,i=>dot(50+i*260/3,100,7,i===3 ? gold : paper,ink))}
    {repeat(3,i=><>{path("M"+(54+i*260/3)+" 90 q39 -36 78 0","none",teal)}{label(93+i*260/3,52,"1 tuần",teal,16)}</>)}
    {label(50,130,"Ngày 5",ink,17)}{label(306,130,"Ngày ?",rust,17)}</>],
  "3/doc-100000": ["Bảng ghế ngồi gồm hai chục nghìn và sáu ghế lẻ. Các hàng còn lại bỏ trống.", ()=><>
    {label(180,32,"Hai mươi nghìn linh sáu ghế",teal)}
    {repeat(5,i=><>{box(34+i*60,63,52,65,i<2 ? mint : sky,i<2 ? teal : blue,6)}
      {label(60+i*60,95,"?",ink,24)}</>)}
    {label(89,149,"Nghìn",teal,16)}{label(239,149,"Đơn vị",blue,16)}</>],
  "3/lam-tron-3": ["Số 3 672 được đặt giữa hai mốc trăm 3 600 và 3 700.", ()=><>
    {line(45,96,315,96)}{repeat(11,i=>line(45+27*i,89,45+27*i,103,ink,2))}
    {dot(239.4,96,7,rust)}{arrow(239.4,61,239.4,83,rust)}
    {label(239.4,39,"3 672",rust,21)}{label(45,129,"3 600")}{label(315,129,"3 700")}</>],
  "3/so-la-ma": ["Trên trang sách mở có tên chương viết bằng số La Mã XIV.", ()=><>
    {path("M180 43 Q115 12 37 34 V142 Q112 120 180 150 Q248 120 323 142 V34 Q245 12 180 43Z",mint)}
    {line(180,43,180,150,teal)}{label(108,66,"Chương",teal)}{label(108,101,"XIV",ink,30)}
    {repeat(4,i=>line(209,62+i*16,292,56+i*16,guide,3))}</>],
  "3/so-lon-hon": ["Bảng tỉ số ghi đội đỏ 69 điểm, đội xanh 72 điểm.", ()=>pair(["Đội xanh","72"],["Đội đỏ","69"])],
  "3/kien-tra-dang-nhap": ["Ba cặp số 45 và 54, 72 và 70, 38 và 39 cần điền dấu ở giữa.", ()=>repeat(3,i=><>
    {badge(99,34+54*i,83,[45,72,38][i]!)}{label(180,34+54*i,"?")}{badge(261,34+54*i,83,[54,70,39][i]!,true)}</>)],
  "3/hoc-may-3": ["Trên trục số, robot ở 12 và hai trạm ở 7, 15.", ()=>axis(6,16,[7,12,15],12,true)],
  "3/hoc-may-tiep-3": ["Các phiếu theo thứ tự là mèo, chó, mèo, thỏ và mèo.", ()=>repeat(5,i=><>
    {picture((["cat","dog","cat","rabbit","cat"] as const)[i]!,46+67*i,76,60)}
    {label(46+67*i,127,i+1,teal)}</>)],
  "3/nhan-hai-chu": ["Có 24 hộp giống nhau. Hình bên phải cho thấy 3 bút trong một hộp.", ()=><>
    {picture("parcel",78,71,109)}{label(78,144,"24 hộp")}{arrow(145,78,188,78)}
    {box(207,31,123,82,mint,teal,9)}{repeat(3,i=><g transform={"rotate(-45 "+(233+35*i)+" 72)"}>{picture("pencil",233+35*i,72,51)}</g>)}
    {label(268,144,"Mỗi hộp")}</>],
  "3/chia-du": ["Có 47 quả cam. Mỗi túi đầy chứa 6 quả, số quả lẻ chưa biết.", ()=><>
    {picture("orange",75,70,99)}{label(75,144,"47 quả")}{arrow(142,75,197,75)}
    {box(217,20,108,93,mint,teal,18)}{repeat(6,i=>picture("orange",240+i%3*31,48+38*Math.floor(i/3),32))}
    {label(271,144,"Mỗi túi")}</>],
  "3/phan-nho": ["Thanh biểu thị 32 viên chia thành bốn phần bằng nhau, tô phần thứ nhất.", ()=>strip(4,1,"32 viên","Một phần có ? viên")],
  "3/phan-lon": ["Dải 56 nhãn chia thành bảy phần bằng nhau, tô một phần.", ()=>strip(7,1,"56 nhãn","Một phần bảy")],
  "3/don-vi-do": ["Hai chặng đường 3 km và 50 m ghép lại. Sơ đồ không theo tỉ lệ.", ()=>distance("3 km","50 m","? m")],
  "3/chu-vi-3": ["Hàng rào bao quanh mảnh vườn chữ nhật kích thước 15 m và 9 m.", ()=><>
    {box(87,36,200,120,mint,teal,3)}{label(187,17,"15 m")}{label(51,96,"9 m")}
    {repeat(11,i=><>{dot(87+20*i,36,4,teal)}{dot(87+20*i,156,4,teal)}</>)}
    {repeat(5,i=><>{dot(87,56+20*i,4,teal)}{dot(287,56+20*i,4,teal)}</>)}
    {repeat(4,i=>path("M114 "+(67+16*i)+" H260","none","#65ad8b",7))}</>],
  "3/trung-diem": ["Lá cờ nằm chính giữa đoạn 86 m, hai đoạn hai bên được đánh dấu bằng nhau.", ()=><>
    {line(35,100,325,100,teal,5)}{line(180,101,180,24)}{path("M180 25 L228 42 L180 59Z",gold,rust)}
    {repeat(2,i=><>{line(107+145*i,92,107+145*i,108)}{dot(35+290*i,100,6,ink)}</>)}
    {label(107,74,"? m")}{span(35,325,151,"86 m")}</>],
  "3/hinh-tron-3": ["Mặt bàn đường kính 90 cm được chia đôi tại tâm, cần tìm độ dài từ tâm đến mép.", ()=><>
    {dot(180,87,72,peach,"#8d512d")}{line(108,87,252,87)}{line(180,87,252,87,rust,5)}
    {dot(180,87,5,ink)}{label(180,58,"90 cm")}{label(214,110,"?",rust,22)}</>],
  "3/bang-so-lieu": ["Số sách bán được từ thứ hai đến thứ tư lần lượt là 18, 26 và 19.", ()=>columns([18,26,19],["Thứ hai","Thứ ba","Thứ tư"])],
  "3/chan-chan": ["Bên trong hộp có đúng năm viên bi đều màu đỏ.", ()=><>
    {box(30,40,300,96,paper,teal,15)}
    {repeat(5,i=><>{dot(70+i*55,88,21,"#db4839","#9a2721")}{dot(64+i*55,82,6,peach)}</>)}</>],
  "3/so-kha-nang": ["Sáu thẻ đỏ và ba thẻ vàng cùng kích thước.", ()=><>
    {repeat(9,i=>box(22+36*i,40,28,66,i<6?"#df4536":gold,i<6?"#912c22":"#925527",5))}
    {label(125,137,"6 thẻ đỏ",rust)}{label(288,137,"3 thẻ vàng",ink,16)}</>],
  "3/cong-tru-100000": ["Sân có 25 460 ghế, phần đã bán 18 785 vé được tô màu, phần ghế trống chưa biết.", ()=>portion(18785,25460,"Sân có 25 460 ghế","Đã bán 18 785","Trống ?")],
  "3/bieu-thuc-3": ["Bốn hộp, mỗi hộp 6 bút, đặt cạnh 9 bút lẻ.", ()=><>
    {repeat(4,i=><>{box(22+52*i,40,44,64,mint,teal,7)}{label(44+52*i,72,"6",teal,20)}</>)}
    {label(124,128,"4 hộp × 6 bút",teal,16)}{label(244,72,"+",ink,26)}
    {repeat(9,i=><g transform={"rotate(-60 "+(272+(i%3)*24)+" "+(48+Math.floor(i/3)*26)+")"}>{picture("pencil",272+(i%3)*24,48+Math.floor(i/3)*26,30)}</g>)}
    {label(296,128,"9 bút lẻ",rust,16)}{label(180,158,"Tất cả ? bút",ink,17)}</>],
  "3/nhan-chia-100000": ["Kho 24 624 quyển sách chia đều thành sáu phần cho sáu trường.", ()=>strip(6,1,"24 624 quyển","Mỗi trường ? quyển")],
  "3/dien-tich-3": ["Nhãn hình chữ nhật dài 7 cm, rộng 4 cm, kẻ thành các ô vuông cạnh 1 cm.", ()=><>
    {repeat(28,i=>box(75+30*(i%7),36+26*Math.floor(i/7),30,26,i<7 ? gold : mint,teal))}
    {label(180,20,"7 cm")}{label(52,88,"4 cm")}{label(180,158,"Diện tích ? cm²",rust,17)}</>],
  "3/thoi-gian-3": ["Trục thời gian từ 7 giờ 45 đến 8 giờ 20, mốc 8 giờ chia quãng đường thành hai đoạn.", ()=><>
    {line(40,92,320,92,ink,3)}{line(160,72,160,112,teal,2,true)}
    {[40,160,320].map(x=><g key={x}>{dot(x,92,7,paper,ink)}</g>)}
    {label(40,125,"7:45",blue)}{label(160,125,"8:00",teal)}{label(320,125,"8:20",rust)}
    {path("M44 80 Q100 48 156 80","none",blue)}{path("M164 80 Q240 40 316 80","none",rust)}
    {label(100,44,"? phút",blue,16)}{label(240,36,"? phút",rust,16)}{label(180,158,"Cả quãng ? phút",ink,17)}</>],
  "3/khoi-luong-3": ["Túi gạo 2 kg, phần 650 g đã nấu được tô màu, phần còn lại chưa biết.", ()=>portion(650,2000,"Túi gạo 2 kg","Nấu 650 g","Còn ? g")],
  "3/dung-tich-3": ["Bình 2 lít sữa rót đều sang năm chai giống nhau.", ()=><>
    {path("M40 46 H96 V60 L108 76 V146 H28 V76 L40 60Z",sky,blue)}{path("M30 96 H106 V144 H30Z","#ffffff",blue,1.5)}
    {label(68,120,"2 lít",blue,18)}{arrow(122,100,156,100)}
    {repeat(5,i=><>{path("M"+(178+36*i)+" 62 h14 v12 l6 8 v60 h-26 v-60 l6 -8z",paper,teal)}
      {label(185+36*i,118,"?",teal,18)}</>)}{label(256,160,"Mỗi chai ? ml",rust,17)}</>],
  "3/goc-vuong-3": ["Ba tấm bìa hình chữ nhật rời nhau, góc vuông ở một tấm được đánh dấu.", ()=><>
    {repeat(3,i=><>{box(28+112*i,42,80,58,i ? sky : mint,i ? blue : teal,1)}</>)}
    {path("M28 54 H40 V42","none",rust,2.5)}{path("M96 42 V54 H108","none",rust,2.5)}
    {path("M28 88 H40 V100","none",rust,2.5)}{path("M108 88 H96 V100","none",rust,2.5)}
    {label(68,128,"4 góc vuông",rust,16)}{label(236,128,"? góc vuông",ink,16)}</>],
  "3/gap-giam": ["Thanh 45 kg của con lợn chia thành 5 phần bằng nhau, con chó nặng bằng một phần.", ()=>strip(5,1,"Lợn 45 kg","Chó ? kg")],
  "3/hinh-chu-nhat-vuong": ["Dây thép uốn thành hình vuông, cạnh 7 cm, bốn cạnh có dấu bằng nhau.", ()=><>
    {path("M126 34 H234 V142 H126Z","none",teal,5)}{label(180,16,"7 cm")}
    {line(180,28,180,40,rust)}{line(180,136,180,148,rust)}{line(120,88,132,88,rust)}{line(228,88,240,88,rust)}</>],
  "3/nhiet-do": ["Hai nhiệt kế, buổi sáng chỉ 19 độ C, buổi trưa chỉ 27 độ C.", ()=><>
    {[19,27].map((v,i)=>{
      const x = 110+i*140, top = 118-v*3;
      return <g key={v}>{box(x-9,16,18,104,paper,ink,9)}{box(x-4,top,8,124-top,"#df4536","none")}{dot(x,126,13,"#df4536",ink)}
        {label(x+42,top,v+" °C",i ? rust : teal,17)}{label(x,158,i ? "Trưa" : "Sáng",ink,16)}</g>;
    })}</>],
  "3/on-cong-ba-chu": ["Kệ trên có 168 cuốn sách, kệ dưới có 257 cuốn.", ()=>pair(["Kệ trên","168 cuốn","book"],["Kệ dưới","257 cuốn","book"],"+")],
  "3/on-tru-ba-chu": ["Cuộn 800 vé xe, phần 376 vé đã bán được tô màu, phần còn lại chưa biết.", ()=>portion(376,800,"Có 800 vé","Bán 376","Còn ?")],
  "3/so-sanh-hieu": ["Hai thanh so sánh đường tới trường 850 m và đường tới chợ 620 m.", ()=><>
    {label(56,52,"Trường",teal,16)}{box(96,38,234,28,mint,teal,4)}{label(213,52,"850 m",teal,17)}
    {label(56,104,"Chợ",rust,16)}{box(96,90,170,28,peach,rust,4)}{label(181,104,"620 m",rust,17)}
    {line(266,74,266,124,ink,1.5,true)}{span(266,330,140,"? m",ink)}</>],
  "3/tim-phan-con-lai": ["Có 240 cây giống, phần 95 cây đã trồng được tô màu, phần chưa trồng chưa biết.", ()=>portion(95,240,"Có 240 cây","Đã trồng 95","Chưa trồng ?")],
  "3/tien-viet-3": ["Một thước giá 6 000 đồng, một bút giá 5 000 đồng, trả bằng tờ 20 000 đồng.", ()=><>
    {box(14,50,72,22,gold,"#925527",3)}{repeat(7,k=>line(22+k*9.5,50,22+k*9.5,k%2 ? 58 : 63,"#925527",1.6))}
    {label(50,112,"Thước 6 000",teal,15)}
    {picture("pencil",165,60,70)}{label(165,112,"Bút 5 000",teal,15)}
    {box(236,34,110,56,gold,rust,6)}{label(291,62,"20 000",rust,20)}{label(291,112,"Đưa",rust,15)}
    {label(180,152,"Nhận lại ? đồng",ink,17)}</>],
  "3/hai-buoc-3": ["Sáu khay bánh, mỗi khay 8 chiếc. Một số bánh đã ăn được gạch đi.", ()=><>
    {repeat(6,i=><>{box(16+56*i,36,50,62,mint,teal,7)}
      {repeat(8,k=>dot(28+56*i+(k%2)*26,46+Math.floor(k/2)*14,5,gold,"#925527"))}</>)}
    {label(180,122,"6 khay × 8 bánh, đã ăn 15",teal,16)}{label(180,152,"Còn ? chiếc",rust,17)}</>],
  "3/tong-hai-o-3": ["Biểu đồ số cây của tổ A, B và C là 18, 23 và 27. Cần cộng cột A và cột C.", ()=>columns([18,23,27],["Tổ A","Tổ B","Tổ C"])],
  "3/chenh-lech-so-lieu": ["Hai thanh thời gian chạy: An 48 giây, Minh 52 giây.", ()=><>
    {label(40,52,"An",teal,16)}{box(70,38,192,28,mint,teal,4)}{label(166,52,"48 giây",teal,16)}
    {label(40,104,"Minh",rust,16)}{box(70,90,208,28,peach,rust,4)}{label(174,104,"52 giây",rust,16)}
    {line(262,32,262,124,ink,1.5,true)}{span(262,278,146,"? giây",ink)}</>],
  "3/tien-thua": ["Số tiền đưa 50 nghìn chia thành 37 nghìn tiền hàng và phần tiền thừa.", ()=>portion(37,50,"Trả 50 nghìn","Hàng 37 nghìn","Thừa ?")],
  "3/chia-deu": ["Khoản tiền 84 nghìn chia thành sáu phần bằng nhau, mỗi phần ứng với một bạn.", ()=>strip(6,1,"84 nghìn đồng","Mỗi bạn ? nghìn")],

  "4/doc-trieu": ["Bảng viết số gồm ba nhóm triệu, nghìn, đơn vị. Mỗi ô trống là một chữ số.", ()=>repeat(3,i=><>
    {label(70+110*i,44,["Triệu","Nghìn","Đơn vị"][i]!,teal)}
    {repeat(i===0?1:3,j=>box(55+110*i+(i===0?0:(j-1)*33),74,29,52,i===1?sky:mint,teal,4))}</>)],
  "4/so-sanh-trieu": ["Hai số 2 080 000 và 2 008 000 được đặt thẳng hàng theo nhóm ba chữ số.", ()=><>
    {repeat(2,i=><>{label(53,58+i*60,"Quỹ "+(i+1))}{badge(120,58+i*60,48,2)}
      {badge(205,58+i*60,92,i ? "008":"080",true)}{badge(295,58+i*60,68,"000")}</>)}</>],
  "4/chia-het-2-5": ["Có 47 quả trứng, mỗi vỉ có đúng 5 chỗ.", ()=><>
    {badge(88,82,120,"47 quả",true)}{arrow(158,82,186,82)}
    {box(198,54,142,56,paper,teal,8)}{repeat(5,i=><ellipse cx={217+26*i} cy={82} rx={10} ry={14} fill={gold} stroke={rust} strokeWidth="2"/>)}
    {label(269,134,"1 vỉ = 5 quả",teal,17)}</>],
  "4/chia-het-9-3": ["Biển số nhà có ba chữ số: 2, một chữ số bị mờ, rồi 5.", ()=>tiles([2,"?",5],"chia hết cho 9",1)],
  "4/bieu-thuc-chu-4": ["Vé vào cổng 10 nghìn đồng và n lượt chơi, mỗi lượt 5 nghìn đồng.", ()=><>
    {picture("ticket",84,58,88)}{label(84,120,"Vé 10 nghìn",ink,17)}{label(168,70,"+",rust,28)}
    {badge(266,58,150,"n lượt chơi")}{label(266,102,"5 nghìn / lượt",ink,17)}{label(266,138,"n = 4",rust,20)}</>],
  "4/cong-thuc-chu-4": ["Khung ảnh hình chữ nhật dài a = 30 cm, rộng b = 20 cm.", ()=><>
    {box(90,38,150,100,gold,rust)}{box(103,51,124,74,paper,rust)}
    {label(165,18,"a = 30 cm",rust)}{label(293,88,"b = 20 cm",rust)}</>],
  "4/phan-bang": ["Băng giấy chia bốn phần bằng nhau. Ba phần được tô và mỗi phần có năm ô nhỏ.", ()=>strip(4,3,"Một băng giấy","20 ô bằng nhau",5)],
  "4/so-sanh-phan-4": ["Bình chứa ba phần tư lít, mỗi cốc nhỏ chứa một phần tám lít.", ()=><>
    {box(60,27,90,108,sky,blue,5)}{box(60,54,90,81,"#8bcaed",blue,4)}
    {repeat(3,i=>line(61,54+i*27,76,54+i*27,ink,2))}
    {arrow(171,82,222,82)}{path("M241 83 H299 L290 135 H250Z",sky,blue)}
    {label(106,155,"3/4 lít")}{label(270,155,"1/8 lít")}</>],
  "4/goc-4": ["Một tia nằm giữa hai tia đối nhau, tạo góc 65° với tia bên phải.", ()=>splitAngle(65,180)],
  "4/vuong-song": ["Sân chữ nhật có cạnh phía bắc được kẻ đậm ở trên.", ()=><>
    {box(77,41,206,117,mint)}{line(77,41,283,41,rust,6)}{label(180,19,"Phía bắc",rust)}
    {dot(180,99,23,"none",teal)}{line(180,43,180,157,teal,2)}</>],
  "4/trung-binh-4": ["Ba cột biểu thị 27, 30 và 39 vé bán được trong ba ngày.", ()=>columns([27,30,39],["Ngày 1","Ngày 2","Ngày 3"])],
  "4/bieu-do-cot-4": ["Hai cột ghép từ 4 và 7 ô. Mỗi ô tượng trưng cho 5 cây.", ()=><>
    {columns([4,7],["Nhóm 1","Nhóm 2"],true)}{label(106,36,"1 ô = 5 cây",teal,17)}</>],
  "4/kiem-dem-4": ["Bảng vạch: xe máy có 3 nhóm năm vạch và 2 vạch lẻ, ô tô có 1 nhóm năm vạch và 4 vạch lẻ.", ()=>{
    const tally = (y: number, n: number) => repeat(n,i=>{
      const x = 122+Math.floor(i/5)*60+(i%5)*10;
      return i%5===4 ? line(x-46,y+17,x-4,y-17,rust,3) : line(x,y-17,x,y+17,ink,3);
    });
    return <>{box(20,30,320,58,sky,blue)}{box(20,88,320,58,paper,blue)}{line(104,30,104,146,blue,2)}
      {label(62,59,"Xe máy",ink,17)}{label(62,117,"Ô tô",ink,17)}{tally(59,17)}{tally(117,9)}</>;
  }],
  "4/hoc-may-4": ["Ba mốc 8, 11 và 17 cùng nằm trên một trục số.", ()=>axis(7,18,[8,11,17])],
  "4/hoc-may-tiep-4": ["Đặt điểm 15 vào nhóm hai điểm 4 và 8 trên cùng trục số.", ()=><>
    {axis(3,16,[4,8,15],15)}{arrow(306,55,306,81,rust)}{label(281,34,"Điểm mới",rust)}</>],
  "4/chia-quy": ["Quỹ 240 nghìn được chia tám phần bằng nhau, tô ba phần mua màu.", ()=>strip(8,3,"Quỹ 240 nghìn","3 phần mua màu")],
  "4/doanh-thu-quay": ["Mười sáu cuốn truyện được sắp thành bốn hàng, giá mỗi cuốn 25 nghìn.", ()=><>
    {repeat(16,i=>picture("book",42+i%4*36,34+Math.floor(i/4)*36,34))}
    {label(253,56,"Mỗi cuốn")}{badge(253,99,132,"25 nghìn",true)}</>],

  "5/khai-niem-thap-phan": ["Thanh 1 mét chia thành 10 phần bằng nhau, sợi dây dài 7 phần.", ()=>strip(10,7,"1 m","Dây dài ? m")],
  "5/hang-thap-phan": ["Gói hàng trên cân điện tử, màn hình chỉ 2,305 kg.", ()=><>
    {picture("parcel",180,48,84)}{box(96,92,168,58,mint,teal,8)}{box(112,102,136,38,paper,ink,4)}
    {label(180,122,"2,305 kg",rust,22)}</>],
  "5/nhan-thap-phan": ["Ba chiếc rèm, mỗi chiếc cần 1,25 mét vải.", ()=>repeat(3,i=><>
    {box(35+106*i,39,78,90,i===1 ? peach : mint,ink,4)}
    {repeat(4,j=>line(43+106*i+20*j,40,40+106*i+20*j,127,i===1?rust:teal,3))}
    {line(29+106*i,34,119+106*i,34,ink,5)}{label(74+106*i,149,"1,25 m",ink,17)}</>)],
  "5/lam-tron": ["Khối lượng gói hàng nằm tại 3,468 kg giữa mốc 3,4 kg và 3,5 kg.", ()=><>
    {line(47,113,313,113)}{picture("parcel",228,52,82)}{dot(227.88,113,6,rust)}
    {repeat(11,i=>line(47+i*26.6,107,47+i*26.6,121,ink,1.5))}
    {label(49,143,"3,4 kg")}{label(312,143,"3,5 kg")}{label(111,56,"3,468 kg",rust)}</>],
  "5/mot-phan-tram": ["Trong cả lớp 40 bạn, phần tô xanh biểu thị 35% đi xe đạp.", ()=>portion(35,100,"40 bạn","Xe đạp 35%","Còn lại")],
  "5/doi-phan-tram": ["Sách được chia 20 phần bằng nhau, đã đọc bảy phần.", ()=>strip(20,7,"Cả cuốn sách","Đã đọc ?%")],
  "5/hoc-may-5": ["Thanh 50 ảnh gồm 42 ảnh nhận đúng và phần chưa nhận đúng.", ()=>portion(42,50,"50 ảnh","Đúng 42","Còn lại")],
  "5/hoc-may-tiep-5": ["Trong 40 lần dự đoán có 37 lần đúng. Phần còn lại là số lần sai.", ()=>portion(37,40,"40 lần","Đúng 37","Sai ?%")],
  "5/tam-giac-thang": ["Mảnh vườn hình thang có đáy 8 m, 14 m và đường cao vuông góc dài 5 m.", ()=><>
    {path("M40 137 L100 37 H260 L320 137Z",mint)}{line(100,37,100,137,rust,2.5,true)}
    {path("M100 121 H116 V137","none",rust)}{label(180,18,"8 m")}{label(180,156,"14 m")}{label(135,87,"5 m",rust)}</>],
  "5/hinh-tron-5": ["Bánh xe có đường kính 40 cm lăn một vòng dọc đường thẳng.", ()=><>
    {wheel(91,82,55)}{line(24,138,336,138,guide,3)}{arrow(156,108,320,108)}
    {line(36,82,146,82,rust,4)}{badge(91,82,82,"40 cm",true)}{label(237,76,"1 vòng")}</>],
  "5/hop": ["Bể nước hình hộp có ba kích thước bên trong là 5, 4 và 3 dm.", ()=>cuboid(5,4,3,"dm")],
  "5/lap-phuong": ["Khối lập phương cạnh 4 cm, các mặt cần được bọc kín.", ()=>cuboid(4,4,4,"cm")],
  "5/hinh-tru-5": ["Lon nước hình trụ có đường kính đáy 6 cm và nhãn giấy đã trải phẳng thành hình chữ nhật.", ()=><>
    {path("M40 38 V138 A36 11 0 0 0 112 138 V38",mint)}<ellipse cx={76} cy={38} rx={36} ry={11} fill={sky} stroke={teal} strokeWidth="2.5"/>
    {line(40,38,112,38,rust,3)}{label(76,13,"6 cm",rust,17)}
    {arrow(124,90,150,90)}{box(162,42,176,92,peach,rust)}{label(250,88,"Nhãn giấy",ink,17)}{line(162,146,338,146,teal,1.8)}{line(162,141,162,151,teal,2)}{line(338,141,338,151,teal,2)}{label(250,163,"? cm",teal)}</>],
  "5/hinh-cau-5": ["Quả bóng bán kính 11 cm nằm vừa khít trong hộp, nhìn từ phía trước.", ()=><>
    {box(118,22,132,132,paper,ink)}{dot(184,88,65,sky,blue)}
    <ellipse cx={184} cy={88} rx={65} ry={17} fill="none" stroke={blue} strokeWidth="1.8" strokeDasharray="5 5"/>
    {line(184,88,249,88,rust,3)}{dot(184,88,4,rust)}{label(212,56,"11 cm",rust,17)}{label(302,88,"? cm",ink)}</>],
  "5/ti-so-5": ["Hai phần siro ứng với năm phần nước, lượng nước thực dùng là 15 cốc.", ()=><>
    {repeat(2,i=><>{label(63,50+i*70,i?"Nước":"Siro")}{repeat(i?5:2,j=>box(112+j*29,33+i*70,29,34,i?sky:peach,i?blue:rust))}
      {label(306,50+i*70,i?"15 cốc":"? cốc",ink,17)}</>)}</>],
  "5/ban-do": ["Đoạn thẳng 4 cm nối hai điểm trên bản đồ tỉ lệ 1 trên 20 000.", ()=><>
    {box(39,20,282,133,mint,teal,7)}
    {path("M106 22 Q167 57 119 95 T131 151","none","#8bc5d9",13)}
    {line(77,109,282,59,rust,4)}{dot(77,109,6,paper,rust)}{dot(282,59,6,paper,rust)}
    {label(175,60,"4 cm",ink)}{label(230,128,"1 : 20 000",teal)}</>],
  "5/chuyen-dong": ["Xe chuyển động đều với tốc độ 48 km mỗi giờ trong 1,5 giờ.", ()=><>
    {picture("taxi",82,66,118)}{arrow(161,87,324,87)}{label(238,56,"48 km/giờ",teal)}{span(35,325,146,"1,5 giờ")}</>],
  "5/doi-gio": ["Thời lượng phim gồm hai giờ và thêm mười hai phút, cần đổi sang phút.", ()=>distance("2 giờ","12 phút","? phút")],
  "5/khoang-gio": ["Đồng hồ thứ nhất chỉ 8 giờ 45, đồng hồ thứ hai chỉ 10 giờ 10.", ()=><>
    {clock(88,71,8,45)}{clock(272,71,10,10)}{arrow(156,70,204,70)}
    {label(88,150,"8 giờ 45")}{label(272,150,"10 giờ 10")}</>],
  "5/quat-5": ["Biểu đồ tròn chia thành hai phần 32%, 41% và phần còn lại cần tìm.", ()=>pie([32,41,27],["32%","41%","?%"])],
  "5/doc-quat": ["Phần quạt màu xanh lam chiếm 30% tổng số 150 phiếu.", ()=>pie([30,70],["30%","Còn lại"])],
  "5/giam-gia": ["Áo có giá 180 nghìn, nhãn khuyến mãi ghi giảm 15%.", ()=><>
    {picture("shirt",105,87,141)}{label(260,53,"180 nghìn")}{badge(261,100,111,"−15%",true,23)}</>],
  "5/ti-le-chi": ["Khoản đã chi 72 nghìn là một phần của 240 nghìn.", ()=>portion(72,240,"240 nghìn","Chi 72 nghìn","Còn lại")],
};

export const rightAngle = () => splitAngle(37,90);
