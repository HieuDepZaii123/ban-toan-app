import { arrow, badge, blue, box, dot, gold, guide, ink, label, line, mint, paper, path, peach,
  repeat, rust, sky, span, strip, teal, tiles, type Scenes } from "./drawing.tsx";

// Hình minh họa cho bài vận dụng của các bài bổ sung đợt tháng 12/2026 (lopMoi*.ts).
export const moi: Scenes = {
  "1/thu-tu-10": ["Đoàn tàu có các toa đánh số từ 6 đến 9, toa số 8 chở hành lý, toa ngay sau chưa biết số.", ()=><>
    {repeat(4,i=><>{box(22+82*i,58,70,52,i===2 ? gold : sky,i===2 ? rust : blue,8)}{dot(40+82*i,118,8,ink)}{dot(74+82*i,118,8,ink)}
      {label(57+82*i,84,i===3 ? "?" : 6+i,i===2 ? rust : ink,22)}</>)}
    {line(14,128,346,128,guide,3)}{label(180,154,"Toa ngay sau toa 8",teal,16)}</>],
  "1/o-trong-10": ["Lọ hoa có một số bông chưa biết, cắm thêm bốn bông thì được chín bông.", ()=><>
    {path("M60 150 L48 84 H132 L120 150Z",sky,blue)}{label(90,116,"?",rust,30)}
    {label(170,110,"+",ink,28)}{repeat(4,i=>dot(206+22*i,104,9,gold,rust))}
    {label(300,110,"= 9",teal,24)}{label(180,160,"Lúc đầu lọ có mấy bông?",ink,16)}</>],
  "1/sap-xep-20": ["Ba cây bút chì dài 13 cm, 18 cm và 15 cm xếp cạnh nhau.", ()=><>
    {[13,18,15].map((n,i)=><g key={i}>{box(40,30+42*i,n*14,22,i===1 ? gold : mint,i===1 ? rust : teal,4)}
      {path("M"+(40+n*14)+" "+(30+42*i)+" l18 11 l-18 11Z",peach,rust,2)}{label(20,41+42*i,n+" cm",ink,14)}</g>)}
    {label(180,162,"Cây nào dài nhất?",teal,16)}</>],
  "2/thanh-phan-nhan-chia": ["Phép chia 32 chia 4, số bị chia là 32, số chia là 4, thương chưa biết.", ()=><>
    {tiles(["32",":","4","=","?"],"số bị chia : số chia = thương",4)}</>],
  "2/tu-giac-2": ["Mảnh vải hình tứ giác có bốn cạnh 6 dm, 5 dm, 6 dm và 7 dm.", ()=><>
    {path("M70 40 L262 30 L300 140 L52 132Z",mint,teal,3)}
    {label(166,20,"6 dm",teal,16)}{label(306,82,"5 dm",teal,16)}{label(176,156,"7 dm",teal,16)}{label(34,86,"6 dm",teal,16)}
    {label(176,88,"Viền ? dm",rust,18)}</>],
  "2/tia-so-2": ["Tia số chia theo từng trăm, vạch ngay sau 600 chưa biết.", ()=><>
    {arrow(19,96,343,96,ink)}{repeat(5,i=><>{line(40+70*i,88,40+70*i,104,guide,2)}
      {label(40+70*i,126,i===4 ? "?" : (400+100*i),i===4 ? rust : ink,18)}</>)}{dot(320,96,7,rust)}
    {label(180,52,"Mỗi vạch cách nhau 100",teal,16)}</>],
  "2/kha-nang-2": ["Túi có sáu viên kẹo đều vị cam.", ()=><>
    {path("M80 50 Q180 20 280 50 L262 150 H98Z",paper,ink)}{repeat(6,i=>dot(130+50*(i%3),82+38*Math.floor(i/3),15,gold,rust))}
    {label(180,166,"Có mấy viên vị dâu?",rust,16)}</>],
  "4/lam-tron-4": ["Con đường dài 18 650 m nằm giữa hai mốc 18 000 m và 19 000 m.", ()=><>
    {arrow(19,96,343,96,ink)}{line(40,86,40,106,guide,2)}{line(320,86,320,106,guide,2)}{line(180,90,180,102,guide,1.5)}
    {label(40,124,"18 000",ink,16)}{label(320,124,"19 000",ink,16)}{label(180,124,"18 500",guide,14)}
    {dot(222,96,8,rust)}{label(222,64,"18 650",rust,18)}{label(180,156,"Gần mốc nào hơn?",teal,16)}</>],
  "4/binh-hanh-thoi-4": ["Tấm bìa hình bình hành có hai cạnh liền nhau 14 cm và 9 cm.", ()=><>
    {path("M60 140 L110 40 H310 L260 140Z",mint,teal,3)}{label(210,26,"14 cm",teal,16)}{label(66,84,"9 cm",teal,16)}
    {label(185,96,"Chu vi ? cm",rust,18)}</>],
  "4/phan-so-cua-so-4": ["Bao gạo 180 kg chia thành sáu phần bằng nhau, đã bán năm phần.", ()=><>
    {strip(6,5,"180 kg gạo","Đã bán 5 phần: ? kg")}</>],
  "5/hinh-ghep-5": ["Tấm thảm hình chữ nhật 6 m nhân 4 m bị khoét một ô vuông cạnh 1 m ở góc.", ()=><>
    {path("M60 30 H300 V150 H90 V120 H60Z",mint,teal,3)}{box(60,120,30,30,paper,rust)}
    {span(60,300,18,"6 m")}{label(322,90,"4 m",teal,16)}{label(75,164,"1 m",rust,14)}{label(180,90,"? m²",rust,22)}</>],
  "5/don-vi-the-tich-5": ["Can nước chứa 20 lít, đổi ra đề-xi-mét khối.", ()=><>
    {path("M100 60 H190 V150 H100Z",sky,blue,3)}{box(130,40,30,20,paper,blue,4)}{label(145,108,"20 l",blue,22)}
    {arrow(206,105,246,105)}{badge(292,105,90,"? dm³",true)}{label(180,24,"1 l = 1 dm³",teal,16)}</>],
  "5/nhan-chia-thoi-gian-5": ["Ba bạn chia đều thời gian trực nhật 1 giờ 30 phút.", ()=><>
    {badge(180,40,170,"1 giờ 30 phút")}{repeat(3,i=><>{arrow(180,60,80+100*i,100,teal,2)}{badge(80+100*i,124,80,"?",true)}</>)}</>],
  "6/ucln-bcnn-thuc-te-6": ["Năm mươi tư quả cam và bảy mươi hai quả quýt chia đều vào các giỏ.", ()=><>
    {badge(90,40,120,"54 cam",true)}{badge(270,40,120,"72 quýt")}{arrow(90,62,160,96)}{arrow(270,62,200,96)}
    {repeat(4,i=>path("M"+(70+60*i)+" 112 h44 l-6 30 h-32Z",gold,rust,2))}{label(300,128,"…",ink,24)}
    {label(180,164,"Nhiều giỏ nhất là ? giỏ",teal,16)}</>],
  "6/tim-so-biet-phan-6": ["Mười hai trận thắng bằng ba phần tư số trận đã đấu.", ()=><>
    {strip(4,3,"Số trận đã đấu: ?","3 phần là 12 trận thắng")}</>],
  "7/lam-tron-so-thuc-7": ["Số 7,0849 nằm giữa 7,08 và 7,09 trên trục số.", ()=><>
    {arrow(19,96,343,96,ink)}{line(50,86,50,106,guide,2)}{line(310,86,310,106,guide,2)}{line(180,90,180,102,guide,1.5)}
    {label(50,124,"7,08",ink,18)}{label(310,124,"7,09",ink,18)}{label(180,124,"7,085",guide,14)}
    {dot(176,96,8,rust)}{label(176,62,"7,0849",rust,18)}</>],
  "7/tam-giac-vuong-bang-nhau-7": ["Tam giác vuông có một góc nhọn 37 độ, góc nhọn kia chưa biết.", ()=><>
    {path("M60 146 H300 L60 40Z",mint,teal,3)}{path("M60 128 h18 v18","none",ink,2)}
    {label(256,132,"37°",teal,17)}{label(84,64,"?",rust,22)}</>],
  "8/mat-phang-toa-do-8": ["Đồ thị đường thẳng y = ax − 1 đi qua điểm có tọa độ 3 và 8.", ()=><>
    {arrow(30,150,340,150,ink)}{arrow(60,166,60,12,ink)}{line(60,140,240,26,teal,3)}
    {dot(220,38,7,rust)}{label(266,36,"(3; 8)",rust,17)}{label(150,24,"y = ax − 1",teal,16)}{label(320,166,"x",ink,14)}{label(74,16,"y",ink,14)}</>],
  "8/phan-tram-mua-ban-8": ["Chiếc cặp giảm 20 phần trăm thì còn 280 nghìn đồng.", ()=><>
    {span(30,330,40,"Giá ban đầu: ?")}{box(30,56,240,44,mint,teal,4)}{box(270,56,60,44,peach,rust,4)}
    {label(150,78,"80%: 280 nghìn",teal,17)}{label(300,78,"20%",rust,16)}{label(180,138,"Giá ban đầu là bao nhiêu?",ink,16)}</>],
  "9/lap-pt-bac-hai-9": ["Hai số tự nhiên liên tiếp có tích bằng 132.", ()=><>
    {badge(110,64,90,"x")}{label(180,64,"·",ink,28)}{badge(250,64,110,"x + 1",true)}{label(180,118,"= 132",ink,24)}
    {label(180,156,"Số lớn hơn là ?",teal,16)}</>],
  "9/ung-dung-lg-9": ["Cầu trượt dài 4 m nghiêng 30 độ so với mặt đất.", ()=><>
    {path("M60 146 H300 L300 46Z",sky,blue,3)}{line(60,146,300,46,rust,5)}{label(170,80,"4 m",rust,18)}
    {label(112,136,"30°",teal,16)}{label(326,96,"?",rust,22)}{path("M282 146 v-18 h18","none",ink,2)}</>],
  "10/do-dac-thuc-te-10": ["Từ điểm C nhìn hai đầu A, B của cây cầu, CA dài 5 km, CB dài 8 km, góc C bằng 60 độ.", ()=><>
    <ellipse cx={210} cy={60} rx={130} ry={26} fill={sky} stroke={blue} strokeWidth={2}/>
    {line(110,60,310,60,rust,5)}{line(180,150,110,60,teal,2.5)}{line(180,150,310,60,teal,2.5)}
    {label(98,46,"A",ink,16)}{label(322,46,"B",ink,16)}{label(180,164,"C",ink,16)}{label(126,110,"5 km",teal,16)}{label(268,114,"8 km",teal,16)}
    {label(180,128,"60°",ink,14)}{label(210,34,"? km",rust,18)}</>],
  "10/duong-di-ngan-nhat-10": ["Hai điểm A và B ở hai phía đường thẳng y bằng 1, đoạn AB cắt đường thẳng tại M.", ()=><>
    {line(20,100,340,100,blue,3)}{label(318,86,"y = 1",blue,14)}{dot(90,40,7,rust)}{dot(250,150,7,teal)}
    {line(90,40,250,150,ink,2.5,true)}{dot(177,100,6,ink)}{label(78,30,"A",ink,16)}{label(264,160,"B",ink,16)}{label(190,86,"M",ink,16)}
    {label(180,166,"MA + MB nhỏ nhất = ?",rust,16)}</>],
  "11/day-so-thuc-te-11": ["Tiền tiết kiệm mỗi tháng tăng 200 nghìn đồng, tháng đầu 1 triệu đồng.", ()=><>
    {repeat(10,i=>box(30+30*i,130-9*i-14,22,14+9*i,i%2 ? gold : mint,i%2 ? rust : teal,2))}{line(24,131,336,131)}
    {label(41,150,"1",ink,13)}{label(311,150,"10",ink,13)}{label(180,28,"Tổng 10 tháng: ? triệu",rust,16)}</>],
  "11/goc-nghieng-thuc-te-11": ["Dây neo dài 10 m nối đỉnh cột cao 5 m xuống mặt đất.", ()=><>
    {line(30,150,330,150,guide,3)}{line(260,150,260,50,ink,5)}{line(260,50,80,150,rust,3)}
    {label(282,100,"5 m",ink,16)}{label(160,88,"10 m",rust,16)}{label(116,138,"?",rust,20)}{path("M244 150 v-16 h16","none",ink,2)}</>],
  "12/nguyen-ham-thuc-te-12": ["Đồ thị vận tốc v bằng 10 trừ 2t giảm dần từ 10 về 0 sau 5 giây.", ()=><>
    {arrow(50,150,330,150,ink)}{arrow(60,160,60,14,ink)}{path("M60 40 L260 150 L60 150Z",mint,teal,2.5)}
    {label(44,40,"10",ink,14)}{label(260,164,"5",ink,14)}{label(318,164,"t",ink,14)}{label(74,18,"v",ink,14)}{label(130,124,"? m",rust,20)}</>],
  "12/mat-cau-thuc-te-12": ["Quả bóng bán kính 0,15 m nằm trên sàn.", ()=><>
    {line(30,150,330,150,guide,3)}{dot(180,98,52,peach,rust)}{line(180,98,180,150,ink,2,true)}{dot(180,98,4,ink)}
    {label(214,128,"0,15 m",ink,15)}{label(180,30,"Cao độ của tâm = ?",teal,16)}</>],
};
