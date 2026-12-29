import type { Applications } from "../types.ts";

const bank: Applications = {
  "Góc, đơn vị đo và đường tròn lượng giác": {
    "Radian": [{
      answer: 15,
      vi: ["Kim dài 12 cm quét một góc $1{,}25$ rad. Đầu kim đi được bao nhiêu xentimét dọc theo cung tròn?", "Bán kính cung tròn bằng chiều dài kim. Góc đã cho theo radian.", "Độ dài cung là $\\ell=R\\alpha=12\\cdot1{,}25=15$ cm."],
      en: ["A 12 cm pointer sweeps through $1.25$ radians. How many centimeters does its tip travel along the arc?", "The pointer length is the radius. The angle is already in radians.", "The arc length is $\\ell=R\\alpha=12\\cdot1.25=15$ cm."],
    }, {
      answer: 2.5,
      vi: ["Bánh xe bán kính 6 cm lăn không trượt 15 cm. Bánh quay góc bao nhiêu radian?", "Độ dài cung bằng quãng đường lăn.", "$\\theta=s/r=15/6=2{,}5$ rad."],
      en: ["A wheel of radius 6 cm rolls 15 cm without slipping. Through how many radians does it turn?", "Arc length equals rolling distance.", "$\\theta=s/r=15/6=2.5$ rad."],
    }],
    "Đường tròn lượng giác": [{
      answer: -6,
      vi: ["Góc $\\alpha$ ứng với $M(-3/5,4/5)$ trên đường tròn lượng giác. Trên đường tròn đồng tâm bán kính 10, điểm cùng hướng với $M$ có hoành độ bao nhiêu?", "Xác định tọa độ nào của $M$ bằng $\\cos\\alpha$.", "Hoành độ trên đường tròn đơn vị là $\\cos\\alpha=-3/5$. Nhân với bán kính mới được $10(-3/5)=-6$."],
      en: ["Angle $\\alpha$ corresponds to $M(-3/5,4/5)$ on the unit circle. On a concentric circle of radius 10, what is the horizontal coordinate of the point in the same direction?", "Identify which coordinate of $M$ gives $\\cos\\alpha$.", "The unit circle gives $\\cos\\alpha=-3/5$. Multiplying by the new radius gives $10(-3/5)=-6$."],
    }, {
      answer: -4 / 5,
      vi: ["Điểm trên nửa dưới đường tròn lượng giác có hoành độ $3/5$. Tìm tung độ.", "Dùng phương trình đường tròn rồi chọn dấu.", "$y^2=1-9/25=16/25$ và $y<0$ nên $y=-4/5$."],
      en: ["A point on the lower half of the unit circle has horizontal coordinate $3/5$. Find its vertical coordinate.", "Use the circle equation and choose the sign.", "$y^2=1-9/25=16/25$ and $y<0$, so $y=-4/5$."],
    }],
    "Tang và cotang": [{
      answer: -4 / 3,
      vi: ["Một đường thẳng tạo với chiều dương trục hoành góc $\\alpha$ có $\\sin\\alpha=4/5$ và $\\cos\\alpha=-3/5$. Tìm hệ số góc $\\tan\\alpha$.", "Tính tỉ số giữa sin và cosin, chú ý dấu ở mẫu.", "Vì $\\cos\\alpha\\ne0$, ta có $\\tan\\alpha=(4/5)/(-3/5)=-4/3$."],
      en: ["A line makes an angle $\\alpha$ with the positive horizontal axis, where $\\sin\\alpha=4/5$ and $\\cos\\alpha=-3/5$. Find its slope $\\tan\\alpha$.", "Divide sine by cosine, keeping the sign of the denominator.", "Since $\\cos\\alpha\\ne0$, the slope is $\\tan\\alpha=(4/5)/(-3/5)=-4/3$."],
    }, {
      answer: 5,
      vi: ["Dốc lên cao 3 m trên quãng ngang 15 m. Tính $\\cot\\alpha$ với $\\alpha$ là góc dốc so với phương ngang.", "Lấy cạnh kề chia cạnh đối.", "$\\cot\\alpha=15/3=5$."],
      en: ["A ramp rises 3 m over a horizontal run of 15 m. Find $\\cot\\alpha$ for its angle above the horizontal.", "Divide adjacent by opposite.", "$\\cot\\alpha=15/3=5$."],
    }],
    "Giới hạn giá trị": [{
      answer: 17,
      vi: ["Độ cao của một điểm trên bánh xe là $h=12+5\\cos\\theta$ cm. Khi bánh xe quay trọn một vòng, điểm đó đạt độ cao lớn nhất bao nhiêu xentimét?", "Tìm giá trị lớn nhất mà $\\cos\\theta$ có thể đạt được.", "Vì $\\cos\\theta\\le1$ và đạt 1 khi $\\theta=0$, độ cao lớn nhất là $12+5=17$ cm."],
      en: ["A point on a wheel has height $h=12+5\\cos\\theta$ cm. What is its maximum height in centimeters over a full turn?", "Find the largest possible value of $\\cos\\theta$.", "Since $\\cos\\theta\\le1$ with equality at $\\theta=0$, the maximum height is $12+5=17$ cm."],
    }, {
      answer: 14,
      vi: ["Mực nước $h=20+7\\sin t$ cm. Mức cao nhất và thấp nhất chênh nhau bao nhiêu cm qua một chu kì?", "Sin chạy từ $-1$ đến 1.", "Mức cao nhất 27 cm, thấp nhất 13 cm, chênh $27-13=14$ cm."],
      en: ["Water level is $h=20+7\\sin t$ cm. Find the difference in cm between high and low over one cycle.", "Sine ranges from $-1$ to 1.", "The high is 27 cm and the low is 13 cm, a difference of $27-13=14$ cm."],
    }],
    "Tuần hoàn": [{
      answer: 1,
      vi: ["Một trục quay qua góc $13\\pi/4$ rad. Tính $\\tan(13\\pi/4)$ để xác định độ dốc cuối cùng.", "Bớt một số nguyên lần chu kì của tang.", "Ta có $13\\pi/4=3\\pi+\\pi/4$. Tang có chu kì $\\pi$ nên kết quả là $\\tan(\\pi/4)=1$."],
      en: ["A shaft rotates through $13\\pi/4$ radians. Compute $\\tan(13\\pi/4)$ to find its final slope.", "Subtract a whole number of periods of the tangent function.", "Since $13\\pi/4=3\\pi+\\pi/4$ and tangent has period $\\pi$, the slope is $\\tan(\\pi/4)=1$."],
    }, {
      answer: 1 / 2,
      vi: ["Sau khi quay 3 vòng rồi thêm $30^\\circ$, một điểm trên đường tròn đơn vị xuất phát từ $(1,0)$ có tung độ bao nhiêu nếu quay ngược chiều kim đồng hồ?", "Bỏ các vòng trọn vẹn.", "$\\sin(3\\cdot360^\\circ+30^\\circ)=\\sin30^\\circ=1/2$."],
      en: ["A point starts at $(1,0)$ on the unit circle and turns anticlockwise through 3 turns plus $30^\\circ$. Find its vertical coordinate.", "Ignore full turns.", "$\\sin(3\\cdot360^\\circ+30^\\circ)=\\sin30^\\circ=1/2$."],
    }],
  },
  "Giá trị lượng giác của góc đặc biệt": {
    "Bảng các góc đặc biệt": [{
      answer: 4,
      vi: ["Một thanh dài 8 m nghiêng $30^\\circ$ so với mặt đất nằm ngang. Hai đầu thanh chênh nhau bao nhiêu mét về độ cao?", "Độ chênh cao là cạnh đối diện góc $30^\\circ$ trong tam giác vuông.", "Độ chênh cao bằng $8\\sin30^\\circ=8\\cdot1/2=4$ m."],
      en: ["An 8 m pole makes an angle of $30^\\circ$ with level ground. What is the vertical difference between its ends in meters?", "The height difference is opposite the $30^\\circ$ angle in the right triangle.", "The height difference is $8\\sin30^\\circ=8\\cdot1/2=4$ m."],
    }, {
      answer: 10,
      vi: ["Một thanh nghiêng $60^\\circ$ so với phương ngang, hình chiếu ngang dài 5 m. Thanh dài bao nhiêu mét?", "Dùng cosin của góc nghiêng.", "$L\\cos60^\\circ=5$ nên $L=5/(1/2)=10$ m."],
      en: ["A beam at $60^\\circ$ to the horizontal projects 5 m horizontally. Find its length in metres.", "Use the cosine of the angle.", "$L\\cos60^\\circ=5$ gives $L=5/(1/2)=10$ m."],
    }],
    "Cách nhớ bảng": [{
      answer: 5,
      vi: ["Dùng quy luật căn bậc hai của bảng góc đặc biệt để tính $4(\\sin^2 60^\\circ+\\cos^2 45^\\circ)$.", "Đọc dãy $\\sqrt{k}/2$ với $k$ từ 0 đến 4 theo chiều thuận cho sin và chiều ngược cho cosin.", "Bảng cho $\\sin60^\\circ=\\sqrt3/2$ và $\\cos45^\\circ=\\sqrt2/2$. Do đó $4(3/4+2/4)=5$."],
      en: ["Use the square root pattern in the special-angle table to find $4(\\sin^2 60^\\circ+\\cos^2 45^\\circ)$.", "Read $\\sqrt{k}/2$ for $k$ from 0 to 4 forward for sine and backward for cosine.", "The pattern gives $\\sin60^\\circ=\\sqrt3/2$ and $\\cos45^\\circ=\\sqrt2/2$. Thus $4(3/4+2/4)=5$."],
    }, {
      answer: 3,
      vi: ["Trong bảng góc đặc biệt, $\\cos30^\\circ=\\sqrt{k}/2$. Tìm $k$.", "Đọc hàng sin theo chiều ngược lại.", "$\\cos30^\\circ=\\sin60^\\circ=\\sqrt3/2$ nên $k=3$."],
      en: ["In a special-angle table, $\\cos30^\\circ=\\sqrt{k}/2$. Find $k$.", "Read the sine row backwards.", "$\\cos30^\\circ=\\sin60^\\circ=\\sqrt3/2$, so $k=3$."],
    }],
    "Hệ thức cơ bản": [{
      answer: 9 / 25,
      vi: ["Một bộ lọc truyền qua tỉ lệ ánh sáng $\\cos^2\\alpha$. Nếu $\\sin\\alpha=4/5$, tỉ lệ truyền qua là bao nhiêu?", "Dùng hệ thức nối bình phương sin và bình phương cosin.", "Ta có $\\cos^2\\alpha=1-\\sin^2\\alpha=1-16/25=9/25$."],
      en: ["A filter transmits a fraction $\\cos^2\\alpha$ of the incoming light. If $\\sin\\alpha=4/5$, what fraction passes through?", "Use the identity linking squared sine and squared cosine.", "We get $\\cos^2\\alpha=1-\\sin^2\\alpha=1-16/25=9/25$."],
    }, {
      answer: 25,
      vi: ["Nếu $\\sin^2\\alpha=24/25$, tính $1+\\tan^2\\alpha$.", "Đổi về nghịch đảo của $\\cos^2\\alpha$.", "$\\cos^2\\alpha=1/25$ nên $1+\\tan^2\\alpha=1/\\cos^2\\alpha=25$."],
      en: ["If $\\sin^2\\alpha=24/25$, find $1+\\tan^2\\alpha$.", "Use the reciprocal of $\\cos^2\\alpha$.", "$\\cos^2\\alpha=1/25$, so $1+\\tan^2\\alpha=1/\\cos^2\\alpha=25$."],
    }],
    "Dấu theo góc phần tư": [{
      answer: -5 / 13,
      vi: ["Biết $\\alpha$ thuộc góc phần tư thứ ba và $\\sin\\alpha=-12/13$. Tính $\\cos\\alpha$.", "Tìm độ lớn của cosin rồi chọn dấu theo góc phần tư.", "Ta có $\\cos^2\\alpha=1-144/169=25/169$. Trong góc phần tư thứ ba, cosin âm nên $\\cos\\alpha=-5/13$."],
      en: ["Angle $\\alpha$ lies in the third quadrant and $\\sin\\alpha=-12/13$. Find $\\cos\\alpha$.", "Find the magnitude of cosine, then use the quadrant to choose the sign.", "We have $\\cos^2\\alpha=1-144/169=25/169$. Cosine is negative in the third quadrant, so $\\cos\\alpha=-5/13$."],
    }, {
      answer: -3 / 4,
      vi: ["Hướng di chuyển thuộc góc phần tư IV với $\\cos\\alpha=4/5$. Tính $\\tan\\alpha$.", "Xác định dấu của sin trước.", "$\\sin\\alpha=-3/5$ nên $\\tan\\alpha=(-3/5)/(4/5)=-3/4$."],
      en: ["A heading lies in quadrant IV with $\\cos\\alpha=4/5$. Find $\\tan\\alpha$.", "Determine the sign of sine first.", "$\\sin\\alpha=-3/5$, so $\\tan\\alpha=(-3/5)/(4/5)=-3/4$."],
    }],
  },
  "Các góc liên quan": {
    "Góc đối": [{
      answer: -9,
      vi: ["Một cánh tay quay dài 15 cm có độ lệch đứng $y=15\\sin\\theta$ cm. Nếu $\\sin\\alpha=3/5$, hãy tính $y$ theo xentimét tại $\\theta=-\\alpha$.", "Hai góc đối nhau cho hai tung độ đối nhau.", "Vì $\\sin(-\\alpha)=-\\sin\\alpha$, ta có $y=15(-3/5)=-9$ cm."],
      en: ["A 15 cm rotating arm has vertical displacement $y=15\\sin\\theta$ cm. If $\\sin\\alpha=3/5$, find $y$ in centimeters at $\\theta=-\\alpha$.", "Opposite angles give opposite vertical coordinates.", "Since $\\sin(-\\alpha)=-\\sin\\alpha$, we get $y=15(-3/5)=-9$ cm."],
    }, {
      answer: 8,
      vi: ["Tay quay dài 10 cm tạo góc $-\\alpha$ với trục ngang. Nếu $\\cos\\alpha=4/5$, hình chiếu ngang dài bao nhiêu cm?", "Cosin là hàm chẵn.", "$10\\cos(-\\alpha)=10\\cos\\alpha=8$ cm."],
      en: ["A 10 cm crank makes angle $-\\alpha$ with the horizontal. Given $\\cos\\alpha=4/5$, find its horizontal projection in cm.", "Cosine is even.", "$10\\cos(-\\alpha)=10\\cos\\alpha=8$ cm."],
    }],
    "Góc bù": [{
      answer: -7 / 10,
      vi: ["Hai góc $\\alpha$ và $\\beta$ bù nhau. Biết $\\cos\\alpha=7/10$, tính $\\cos\\beta$.", "Viết $\\beta$ theo $\\pi$ và $\\alpha$ rồi xét hoành độ của hai điểm tương ứng.", "Do $\\beta=\\pi-\\alpha$, hai hoành độ đối nhau. Vậy $\\cos\\beta=-\\cos\\alpha=-7/10$."],
      en: ["Angles $\\alpha$ and $\\beta$ are supplementary. If $\\cos\\alpha=7/10$, find $\\cos\\beta$.", "Express $\\beta$ in terms of $\\pi$ and $\\alpha$, then compare the horizontal coordinates.", "Since $\\beta=\\pi-\\alpha$, the horizontal coordinates are opposites. Hence $\\cos\\beta=-\\cos\\alpha=-7/10$."],
    }, {
      answer: 6,
      vi: ["Thanh dài 12 m tạo góc $150^\\circ$ với chiều dương trục ngang. Độ tăng chiều cao là bao nhiêu mét?", "Hai góc bù có sin bằng nhau.", "$12\\sin150^\\circ=12\\sin30^\\circ=6$ m."],
      en: ["A 12 m beam points at $150^\\circ$ from the positive horizontal. Find its vertical rise in metres.", "Supplementary angles have equal sines.", "$12\\sin150^\\circ=12\\sin30^\\circ=6$ m."],
    }],
    "Góc phụ": [{
      answer: 5 / 13,
      vi: ["Trong tam giác vuông tại $C$, biết $\\cos A=5/13$. Tính $\\sin B$.", "Tổng hai góc nhọn của tam giác vuông bằng bao nhiêu?", "Vì $B=90^\\circ-A$, ta có $\\sin B=\\cos A=5/13$."],
      en: ["In a triangle with a right angle at $C$, $\\cos A=5/13$. Find $\\sin B$.", "What is the sum of the acute angles in a right triangle?", "Since $B=90^\\circ-A$, we have $\\sin B=\\cos A=5/13$."],
    }, {
      answer: 4 / 3,
      vi: ["Hai dốc có góc nghiêng nhọn $A,B$ phụ nhau. Nếu $\\tan A=3/4$, tìm $\\tan B$.", "Tang của góc này bằng cotang của góc kia.", "$\\tan B=\\cot A=1/(3/4)=4/3$."],
      en: ["Two slopes have complementary acute angles $A,B$. Given $\\tan A=3/4$, find $\\tan B$.", "The tangent of one is the other's cotangent.", "$\\tan B=\\cot A=1/(3/4)=4/3$."],
    }],
    "Góc hơn kém nửa vòng": [{
      answer: 6,
      vi: ["Một điểm trên vành bánh xe có hoành độ $-6$ cm so với tâm. Bánh xe quay thêm nửa vòng quanh tâm cố định. Hoành độ mới tính bằng xentimét là bao nhiêu?", "Viết hoành độ dưới dạng $R\\cos\\alpha$ và cộng $\\pi$ vào góc quay.", "Vì $\\cos(\\alpha+\\pi)=-\\cos\\alpha$, hoành độ mới bằng $-(-6)=6$ cm."],
      en: ["A point on a wheel rim has horizontal coordinate $-6$ cm relative to the center. The wheel makes another half turn about its fixed center. What is the new horizontal coordinate in centimeters?", "Write the coordinate as $R\\cos\\alpha$ and add $\\pi$ to the angle.", "Since $\\cos(\\alpha+\\pi)=-\\cos\\alpha$, the new coordinate is $-(-6)=6$ cm."],
    }, {
      answer: 2 / 5,
      vi: ["Một thanh có hệ số góc $2/5$. Sau khi quay thanh thêm $180^\\circ$ trong mặt phẳng, hệ số góc mới bằng bao nhiêu?", "Hệ số góc là tang của góc phương.", "$\\tan(\\alpha+\\pi)=\\tan\\alpha=2/5$."],
      en: ["A rod has slope $2/5$. After rotating it $180^\\circ$ in its plane, what is its new slope?", "Slope is the tangent of the direction angle.", "$\\tan(\\alpha+\\pi)=\\tan\\alpha=2/5$."],
    }],
    "Đưa góc lớn về góc nhọn": [{
      answer: -1 / 2,
      vi: ["Tính $\\cos840^\\circ$ bằng cách đưa về một góc nhọn.", "Bớt các vòng tròn đầy đủ, rồi tìm góc nhọn bù với góc còn lại.", "Ta có $840^\\circ-720^\\circ=120^\\circ$. Do đó $\\cos840^\\circ=-\\cos60^\\circ=-1/2$."],
      en: ["Evaluate $\\cos840^\\circ$ by reducing to an acute reference angle.", "Remove full turns, then find the acute supplement of the remaining angle.", "We have $840^\\circ-720^\\circ=120^\\circ$. Thus $\\cos840^\\circ=-\\cos60^\\circ=-1/2$."],
    }, {
      answer: -1 / 2,
      vi: ["Một trục quay theo chiều kim đồng hồ $390^\\circ$ từ góc 0. Tính sin của góc quay có dấu.", "Bỏ đi một vòng theo chiều kim đồng hồ.", "$\\sin(-390^\\circ)=\\sin(-30^\\circ)=-1/2$."],
      en: ["A shaft rotates clockwise through $390^\\circ$ from zero. Find the sine of its signed rotation.", "Remove one clockwise revolution.", "$\\sin(-390^\\circ)=\\sin(-30^\\circ)=-1/2$."],
    }],
  },
  "Công thức lượng giác": {
    "Công thức cộng": [{
      answer: 56 / 65,
      vi: ["Hai góc nhọn $a,b$ có $\\sin a=3/5$ và $\\sin b=5/13$. Tính $\\sin(a+b)$.", "Tìm hai cosin dương trước khi dùng công thức cộng.", "Vì $\\cos a=4/5$ và $\\cos b=12/13$, ta có $\\sin(a+b)=(3\\cdot12+4\\cdot5)/65=56/65$."],
      en: ["Acute angles $a,b$ satisfy $\\sin a=3/5$ and $\\sin b=5/13$. Find $\\sin(a+b)$.", "Find the two positive cosines before applying the addition formula.", "Since $\\cos a=4/5$ and $\\cos b=12/13$, we get $\\sin(a+b)=(3\\cdot12+4\\cdot5)/65=56/65$."],
    }, {
      answer: 63 / 65,
      vi: ["Hai hướng tạo góc nhọn $a,b$ với cùng trục, biết $\\cos a=4/5$ và $\\cos b=12/13$. Tính $\\cos(a-b)$.", "Tìm hai giá trị sin dương.", "$\\sin a=3/5,\\ \\sin b=5/13$ nên $\\cos(a-b)=(48+15)/65=63/65$."],
      en: ["Two headings make acute angles $a,b$ with the same axis. Given $\\cos a=4/5$ and $\\cos b=12/13$, find $\\cos(a-b)$.", "Find both positive sine values.", "$\\sin a=3/5,\\ \\sin b=5/13$, so $\\cos(a-b)=(48+15)/65=63/65$."],
    }],
    "Công thức nhân đôi": [{
      answer: 7 / 25,
      vi: ["Một tín hiệu có giá trị $\\cos(2t)$ tại thời điểm $t$. Khi $\\sin t=3/5$, tín hiệu bằng bao nhiêu?", "Chọn dạng công thức nhân đôi chỉ chứa $\\sin t$.", "Ta có $\\cos(2t)=1-2\\sin^2t=1-18/25=7/25$."],
      en: ["A signal has value $\\cos(2t)$ at time $t$. What is its value when $\\sin t=3/5$?", "Choose the double-angle identity that uses only $\\sin t$.", "We get $\\cos(2t)=1-2\\sin^2t=1-18/25=7/25$."],
    }, {
      answer: 24 / 25,
      vi: ["Cảm biến trả về $\\sin(2a)$. Với $a$ nhọn và $\\cos a=4/5$, số đọc là bao nhiêu?", "Dùng công thức nhân đôi của sin.", "$\\sin a=3/5$ nên $2\\sin a\\cos a=24/25$."],
      en: ["A sensor returns $\\sin(2a)$. For acute $a$ with $\\cos a=4/5$, find the reading.", "Use the sine double-angle identity.", "$\\sin a=3/5$, so $2\\sin a\\cos a=24/25$."],
    }],
    "Hạ bậc": [{
      answer: 6,
      vi: ["Công suất của một thiết bị là $P=20\\sin^2 a$ W. Khi $\\cos(2a)=2/5$, công suất bằng bao nhiêu oát?", "Hạ bậc $\\sin^2 a$ để dùng trực tiếp dữ kiện về góc đôi.", "Ta có $\\sin^2 a=(1-\\cos 2a)/2=3/10$, nên $P=20\\cdot3/10=6$ W."],
      en: ["A device draws $P=20\\sin^2 a$ watts. How many watts does it draw when $\\cos(2a)=2/5$?", "Use a power-reduction identity to express $\\sin^2 a$ in terms of the double angle.", "We have $\\sin^2 a=(1-\\cos 2a)/2=3/10$, so $P=20\\cdot3/10=6$ watts."],
    }, {
      answer: -1 / 2,
      vi: ["Công suất $P=12\\cos^2a$ W đo được là 3 W. Tìm $\\cos(2a)$.", "Thay $\\cos^2a$ bằng công thức hạ bậc.", "$3=6(1+\\cos(2a))$ nên $\\cos(2a)=-1/2$."],
      en: ["A power reading $P=12\\cos^2a$ W is 3 W. Find $\\cos(2a)$.", "Use the power-reduction identity for $\\cos^2a$.", "$3=6(1+\\cos(2a))$, so $\\cos(2a)=-1/2$."],
    }],
    "Tích và tổng": [{
      answer: 1 / 4,
      vi: ["Dùng công thức tích thành tổng để tính $\\cos75^\\circ\\cos15^\\circ$.", "Tính hiệu và tổng hai góc trước khi lấy cosin.", "Tích bằng $(\\cos60^\\circ+\\cos90^\\circ)/2=(1/2+0)/2=1/4$."],
      en: ["Use a product-to-sum identity to evaluate $\\cos75^\\circ\\cos15^\\circ$.", "Find the difference and sum of the two angles before taking cosines.", "The product equals $(\\cos60^\\circ+\\cos90^\\circ)/2=(1/2+0)/2=1/4$."],
    }, {
      answer: 1,
      vi: ["Hai tín hiệu cộng lại thành $\\sin30^\\circ+\\sin150^\\circ$. Đổi tổng thành tích để tính giá trị.", "Dùng nửa tổng và nửa hiệu hai góc.", "$2\\sin90^\\circ\\cos60^\\circ=2\\cdot1\\cdot(1/2)=1$."],
      en: ["Two signals add to $\\sin30^\\circ+\\sin150^\\circ$. Evaluate by converting the sum to a product.", "Use the half-sum and half-difference.", "$2\\sin90^\\circ\\cos60^\\circ=2\\cdot1\\cdot(1/2)=1$."],
    }],
    "Quan hệ giữa các công thức": [{
      answer: 3 / 10,
      vi: ["Biết $\\cos(a-b)=9/10$ và $\\cos(a+b)=3/10$. Trừ hai công thức cộng để tìm $\\sin a\\sin b$.", "Chọn thứ tự trừ sao cho hai tích chứa cosin triệt tiêu và hệ số của $\\sin a\\sin b$ dương.", "Khai triển được $\\cos(a-b)-\\cos(a+b)=2\\sin a\\sin b$. Vậy tích cần tìm là $(9/10-3/10)/2=3/10$."],
      en: ["Given $\\cos(a-b)=9/10$ and $\\cos(a+b)=3/10$, subtract the cosine addition formulas to find $\\sin a\\sin b$.", "Order the subtraction so the cosine products cancel and the sine product has a positive coefficient.", "Expanding gives $\\cos(a-b)-\\cos(a+b)=2\\sin a\\sin b$. Thus the desired product is $(9/10-3/10)/2=3/10$."],
    }, {
      answer: 2 / 5,
      vi: ["Biết $\\sin(a+b)=0{,}6$ và $\\sin(a-b)=0{,}2$. Tìm $\\sin a\\cos b$.", "Cộng hai công thức khai triển.", "Hai số hạng chứa $\\cos a\\sin b$ triệt tiêu nên $2\\sin a\\cos b=0{,}8$. Kết quả là 0,4."],
      en: ["Given $\\sin(a+b)=0.6$ and $\\sin(a-b)=0.2$, find $\\sin a\\cos b$.", "Add the two expansions.", "The terms in $\\cos a\\sin b$ cancel, giving $2\\sin a\\cos b=0.8$. The result is 0.4."],
    }],
  },
  "Hàm số lượng giác": {
    "Sin và cosin": [{
      answer: 8 / 5,
      vi: ["Cho $f(x)=\\sin x+\\cos x$. Biết $\\cos a=4/5$, tính $f(a)+f(-a)$.", "Dùng tính chẵn của cosin và tính lẻ của sin.", "Ta có $f(-a)=-\\sin a+\\cos a$. Cộng với $f(a)$ được $2\\cos a=8/5$."],
      en: ["Let $f(x)=\\sin x+\\cos x$. Given $\\cos a=4/5$, find $f(a)+f(-a)$.", "Use the even symmetry of cosine and the odd symmetry of sine.", "We have $f(-a)=-\\sin a+\\cos a$. Adding $f(a)$ gives $2\\cos a=8/5$."],
    }, {
      answer: 0,
      vi: ["Hai tín hiệu cùng dạng $f(x)=\\sin x$ lệch pha $\\pi$. Tính $f(x)+f(x+\\pi)$.", "Sin đổi dấu sau nửa chu kì.", "$f(x+\\pi)=-\\sin x=-f(x)$ nên tổng bằng 0."],
      en: ["Two signals of form $f(x)=\\sin x$ differ in phase by $\\pi$. Compute $f(x)+f(x+\\pi)$.", "Sine changes sign after half a cycle.", "$f(x+\\pi)=-\\sin x=-f(x)$, so the sum is 0."],
    }],
    "Tang và cotang": [{
      answer: 3,
      vi: ["Đồ thị $y=\\tan x$ có bao nhiêu tiệm cận đứng trong khoảng $0<x<3\\pi$?", "Tìm các điểm trong khoảng làm $\\cos x=0$.", "Tiệm cận đứng có dạng $x=\\pi/2+k\\pi$. Trong khoảng đã cho có $\\pi/2$, $3\\pi/2$, $5\\pi/2$, tức 3 vị trí."],
      en: ["How many vertical asymptotes does $y=\\tan x$ have in $0<x<3\\pi$?", "Find where $\\cos x=0$ within the interval.", "Vertical asymptotes occur at $x=\\pi/2+k\\pi$. The interval contains $\\pi/2$, $3\\pi/2$, and $5\\pi/2$, giving 3 positions."],
    }, {
      answer: 180,
      vi: ["Sau góc quay dương nhỏ nhất bao nhiêu độ thì hàm $y=\\cot x$ lặp lại toàn bộ đồ thị?", "Xét dấu của cả tử và mẫu trong $\\cos x/\\sin x$.", "Sau $180^\\circ$, cả hai đổi dấu. Các điểm không xác định liên tiếp cũng cách nhau $180^\\circ$, nên đây là chu kì nhỏ nhất."],
      en: ["What is the smallest positive rotation in degrees that repeats the graph of $y=\\cot x$?", "Check both signs in $\\cos x/\\sin x$.", "Both signs reverse after $180^\\circ$. Consecutive undefined points are also $180^\\circ$ apart, proving minimality."],
    }],
    "Hàm sin tổng quát": [{
      answer: 12,
      vi: ["Mực nước tính bằng mét thay đổi theo $h(t)=4+2\\sin(\\pi t/6-\\pi/3)$ với $t$ tính bằng giờ. Hai lần đạt đỉnh liên tiếp cách nhau bao nhiêu giờ?", "Khoảng thời gian giữa hai đỉnh liên tiếp bằng một chu kì. Xác định hệ số của $t$.", "Hệ số của $t$ là $\\pi/6$, nên chu kì $T=2\\pi/(\\pi/6)=12$ giờ."],
      en: ["A water level in meters follows $h(t)=4+2\\sin(\\pi t/6-\\pi/3)$ with $t$ in hours. How many hours separate successive peaks?", "Successive peaks are one period apart. Identify the coefficient of $t$.", "The coefficient of $t$ is $\\pi/6$, so the period is $T=2\\pi/(\\pi/6)=12$ hours."],
    }, {
      answer: 3,
      vi: ["Độ cao $h(t)=8+3\\sin(\\pi t/4-\\pi/4)$ mét. Từ $t=0$ phải đợi mấy giây để đạt đỉnh đầu tiên nếu $t$ tính bằng giây?", "Tìm lúc pha lần đầu bằng $\\pi/2$.", "$\\pi(t-1)/4=\\pi/2$ cho $t=3$ giây."],
      en: ["Height is $h(t)=8+3\\sin(\\pi t/4-\\pi/4)$ metres at time $t$ in seconds. How many seconds from zero to the first peak?", "Find when the phase first reaches $\\pi/2$.", "$\\pi(t-1)/4=\\pi/2$ gives $t=3$ seconds."],
    }],
  },
  "Phương trình lượng giác": {
    "Ba phương trình cơ bản": [{
      answer: 300,
      vi: ["Bánh xe quay từ $0^\\circ$ đến $360^\\circ$. Góc lớn nhất tính bằng độ thỏa mãn $\\cos x=\\cos60^\\circ$ là bao nhiêu?", "Xét cả hai họ nghiệm có góc gốc là $60^\\circ$ và $-60^\\circ$.", "Từ $x=\\pm60^\\circ+360^\\circ k$ ta được hai góc $60^\\circ$ và $300^\\circ$ trong một vòng. Góc lớn hơn là $300^\\circ$."],
      en: ["A wheel turns from $0^\\circ$ to $360^\\circ$. What is the largest angle in degrees satisfying $\\cos x=\\cos60^\\circ$?", "Consider both solution families based on $60^\\circ$ and $-60^\\circ$.", "From $x=\\pm60^\\circ+360^\\circ k$ we get $60^\\circ$ and $300^\\circ$ in one turn. The larger angle is $300^\\circ$."],
    }, {
      answer: 225,
      vi: ["Một trục đã quay quá $180^\\circ$. Góc nhỏ nhất lớn hơn $180^\\circ$ thỏa $\\tan x=1$ là bao nhiêu độ?", "Tang lặp lại sau nửa vòng.", "$\\tan45^\\circ=1$ nên góc cần tìm là $45^\\circ+180^\\circ=225^\\circ$."],
      en: ["A shaft has turned past $180^\\circ$. Find the smallest angle in degrees above $180^\\circ$ satisfying $\\tan x=1$.", "Tangent repeats every half-turn.", "$\\tan45^\\circ=1$, so the angle is $45^\\circ+180^\\circ=225^\\circ$."],
    }],
    "Phương trình sin x bằng một hằng số": [{
      answer: 210,
      vi: ["Tìm nghiệm dương nhỏ nhất của $\\sin x=-1/2$ theo đơn vị độ.", "Xác định góc nhọn có sin bằng $1/2$ rồi xét hai góc phần tư có sin âm.", "Góc tham chiếu là $30^\\circ$. Trong một vòng, hai nghiệm là $180^\\circ+30^\\circ=210^\\circ$ và $360^\\circ-30^\\circ=330^\\circ$. Nghiệm cần tìm là $210^\\circ$."],
      en: ["Find the smallest positive solution of $\\sin x=-1/2$ in degrees.", "Find the acute angle with sine $1/2$, then consider the two quadrants with negative sine.", "The reference angle is $30^\\circ$. In one turn the solutions are $180^\\circ+30^\\circ=210^\\circ$ and $360^\\circ-30^\\circ=330^\\circ$. The smaller one is $210^\\circ$."],
    }, {
      answer: 120,
      vi: ["Trong một vòng quay, hai góc thỏa $\\sin x=1/2$ chênh nhau bao nhiêu độ?", "Hai nghiệm nằm ở góc phần tư I và II.", "Hai góc là $30^\\circ$ và $150^\\circ$, chênh $120^\\circ$."],
      en: ["In one revolution, how many degrees apart are the two solutions of $\\sin x=1/2$?", "Use quadrants I and II.", "The angles are $30^\\circ$ and $150^\\circ$, a difference of $120^\\circ$."],
    }],
    "Đặt ẩn phụ": [{
      answer: 60,
      vi: ["Tìm nghiệm $x$ tính bằng độ trong khoảng $0^\\circ<x<180^\\circ$ của $2\\cos^2x-5\\cos x+2=0$.", "Đặt $t=\\cos x$ rồi loại nghiệm của phương trình bậc hai nằm ngoài đoạn từ $-1$ đến 1.", "Ta có $(2t-1)(t-2)=0$. Loại $t=2$ vì $\\cos x\\le1$. Từ $\\cos x=1/2$ suy ra $x=60^\\circ$ trong khoảng đã cho."],
      en: ["Solve $2\\cos^2x-5\\cos x+2=0$ for $0^\\circ<x<180^\\circ$. Give $x$ in degrees.", "Set $t=\\cos x$ and reject roots of the quadratic outside the interval from $-1$ to 1.", "We get $(2t-1)(t-2)=0$. Reject $t=2$ since $\\cos x\\le1$. Then $\\cos x=1/2$ gives $x=60^\\circ$ in the given interval."],
    }, {
      answer: 3,
      vi: ["Trong $0^\\circ\\le x<360^\\circ$, có bao nhiêu góc thỏa $2\\sin^2x+\\sin x-1=0$?", "Đặt $u=\\sin x$ rồi đếm cho từng nghiệm.", "$(2u-1)(u+1)=0$. Với $u=1/2$ có hai góc, với $u=-1$ có một góc, tổng là 3."],
      en: ["How many angles in $0^\\circ\\le x<360^\\circ$ satisfy $2\\sin^2x+\\sin x-1=0$?", "Set $u=\\sin x$ and count angles for each root.", "$(2u-1)(u+1)=0$. There are two angles for $u=1/2$ and one for $u=-1$, totalling 3."],
    }],
    "Phương trình bậc nhất theo sin và cos": [{
      answer: 13,
      vi: ["Một tín hiệu có dạng $5\\sin x+12\\cos x$. Giá trị lớn nhất của $m$ để phương trình $5\\sin x+12\\cos x=m$ có nghiệm thực là bao nhiêu?", "Tìm biên độ khi gộp hai số hạng thành một hàm sin.", "Biên độ là $\\sqrt{5^2+12^2}=13$. Tín hiệu viết được dưới dạng $13\\sin(x+\\varphi)$ nên giá trị lớn nhất là 13."],
      en: ["A signal is given by $5\\sin x+12\\cos x$. What is the largest $m$ for which $5\\sin x+12\\cos x=m$ has a real solution?", "Find the amplitude when combining the two terms into a single sine function.", "The amplitude is $\\sqrt{5^2+12^2}=13$. The signal can be written as $13\\sin(x+\\varphi)$, so its maximum is 13."],
    }, {
      answer: 45,
      vi: ["Cảm biến cân bằng khi $3\\sin x-3\\cos x=0$. Tìm góc nhọn $x$ theo độ.", "Chia cho $3\\cos x$ vì $x$ nhọn.", "$\\tan x=1$, nên $x=45^\\circ$."],
      en: ["A sensor balances when $3\\sin x-3\\cos x=0$. Find the acute angle $x$ in degrees.", "Divide by $3\\cos x$ since $x$ is acute.", "$\\tan x=1$, so $x=45^\\circ$."],
    }],
    "Điều kiện của tang và cotang": [{
      answer: 0,
      vi: ["Phương trình $\\tan x\\cos x=1$ có bao nhiêu nghiệm trong $0\\le x<2\\pi$?", "Ghi điều kiện xác định của tang trước khi rút gọn vế trái.", "Cần $\\cos x\\ne0$. Rút gọn được $\\sin x=1$, chỉ cho $x=\\pi/2$ trong khoảng xét. Tại đó $\\cos x=0$, nên có 0 nghiệm."],
      en: ["How many solutions does $\\tan x\\cos x=1$ have for $0\\le x<2\\pi$?", "Write down the domain restriction on tangent before simplifying the left side.", "We need $\\cos x\\ne0$. Simplifying gives $\\sin x=1$, whose only candidate is $x=\\pi/2$. There $\\cos x=0$, leaving 0 solutions."],
    }, {
      answer: 0,
      choices: { vi: ["$45^\\circ$", "$90^\\circ$", "$180^\\circ$"], en: ["$45^\\circ$", "$90^\\circ$", "$180^\\circ$"] },
      vi: ["Tại góc nào cả hai giá trị $\\tan x$ và $\\cot x$ đều xác định?", "Cần cả sin và cos khác 0.", "Ở $45^\\circ$, sin và cos đều bằng $\\sqrt2/2$. Hai góc còn lại làm một mẫu bằng 0."],
      en: ["At which angle are both $\\tan x$ and $\\cot x$ defined?", "Both sine and cosine must be nonzero.", "At $45^\\circ$ sine and cosine both equal $\\sqrt2/2$. Each other angle gives a zero denominator."],
    }],
  },
  "Hệ thức lượng trong tam giác": {
    "Định lí cosin": [{
      answer: 7,
      vi: ["Hai lối đi thẳng dài 5 m và 8 m cùng xuất phát từ một điểm, tạo góc $60^\\circ$. Hai đầu còn lại cách nhau bao nhiêu mét?", "Cạnh cần tìm đối diện góc xen giữa hai cạnh đã biết.", "Theo định lí cosin, $d^2=5^2+8^2-2\\cdot5\\cdot8\\cos60^\\circ=49$. Vậy $d=7$ m."],
      en: ["Two straight paths of lengths 5 m and 8 m start at the same point and form a $60^\\circ$ angle. How many meters apart are their other ends?", "The unknown side is opposite the angle between the known sides.", "By the law of cosines, $d^2=5^2+8^2-2\\cdot5\\cdot8\\cos60^\\circ=49$. Hence $d=7$ m."],
    }, {
      answer: 1 / 2,
      vi: ["Hai thanh dài 3 m và 8 m ghép chung một đầu. Hai đầu tự do cách nhau 7 m. Tìm cosin góc giữa hai thanh.", "Dùng định lí cosin với cạnh đối diện dài 7 m.", "$\\cos A=(3^2+8^2-7^2)/(2\\cdot3\\cdot8)=24/48=1/2$."],
      en: ["Two rods of 3 m and 8 m meet at one end. Their free ends are 7 m apart. Find the cosine of the included angle.", "Apply the cosine rule with opposite side 7 m.", "$\\cos A=(3^2+8^2-7^2)/(2\\cdot3\\cdot8)=24/48=1/2$."],
    }],
    "Định lí sin": [{
      answer: 14,
      vi: ["Một tấm biển hình tam giác có cạnh dài 14 cm đối diện góc $30^\\circ$. Tính bán kính đường tròn ngoại tiếp tấm biển theo xentimét.", "Định lí sin liên hệ cạnh và sin của góc đối diện với đường kính đường tròn ngoại tiếp.", "Ta có $2R=14/\\sin30^\\circ=28$ cm, nên bán kính $R=14$ cm."],
      en: ["A triangular sign has a 14 cm side opposite a $30^\\circ$ angle. Find its circumradius in centimeters.", "The law of sines relates a side and the sine of its opposite angle to the circumdiameter.", "We have $2R=14/\\sin30^\\circ=28$ cm, so the radius is $R=14$ cm."],
    }, {
      answer: 20,
      vi: ["Trong tam giác, cạnh đối diện góc $30^\\circ$ dài 10 m. Cạnh đối diện góc $90^\\circ$ dài bao nhiêu mét?", "Hai cạnh tỉ lệ với sin góc đối diện.", "$b=10\\sin90^\\circ/\\sin30^\\circ=20$ m."],
      en: ["In a triangle, the side opposite $30^\\circ$ is 10 m long. Find the length opposite $90^\\circ$ in metres.", "Sides are proportional to the sines of opposite angles.", "$b=10\\sin90^\\circ/\\sin30^\\circ=20$ m."],
    }],
    "Diện tích": [{
      answer: 21,
      vi: ["Một mảnh vườn hình tam giác có hai cạnh dài 12 m và 7 m tạo góc $150^\\circ$. Diện tích vườn bằng bao nhiêu mét vuông?", "Nhân nửa tích hai cạnh với sin của góc xen giữa.", "Vì $\\sin150^\\circ=1/2$, diện tích là $S=\\frac12\\cdot12\\cdot7\\cdot\\frac12=21$ m²."],
      en: ["A triangular garden has sides of 12 m and 7 m meeting at $150^\\circ$. What is its area in square meters?", "Multiply half the product of the sides by the sine of the included angle.", "Since $\\sin150^\\circ=1/2$, the area is $S=\\frac12\\cdot12\\cdot7\\cdot\\frac12=21$ m²."],
    }, {
      answer: 1 / 2,
      vi: ["Tấm vải tam giác có diện tích 15 m² và hai cạnh 10 m và 6 m. Tìm sin của góc xen giữa.", "Giải $S=ab\\sin C/2$ theo $\\sin C$.", "$\\sin C=2\\cdot15/(10\\cdot6)=1/2$."],
      en: ["A triangular fabric panel has area 15 m² and sides 10 m and 6 m. Find the sine of the included angle.", "Solve $S=ab\\sin C/2$ for $\\sin C$.", "$\\sin C=2\\cdot15/(10\\cdot6)=1/2$."],
    }],
    "Chọn định lí nào": [{
      answer: 2,
      choices: { vi: ["Dùng định lí sin với $\\cos A=6/11$", "Dùng công thức diện tích với $\\cos A=8/11$", "Dùng định lí cosin với $\\cos A=(6^2+8^2-11^2)/(2\\cdot6\\cdot8)$"], en: ["Use the law of sines with $\\cos A=6/11$", "Use the area formula with $\\cos A=8/11$", "Use the law of cosines with $\\cos A=(6^2+8^2-11^2)/(2\\cdot6\\cdot8)$"] },
      vi: ["Ba cạnh của một khung tam giác dài 6, 8 và 11 cm. Cách nào cho ngay cosin của góc $A$ đối diện cạnh dài nhất?", "Chọn định lí dùng được cả ba cạnh khi chưa biết góc nào.", "Định lí cosin cho $11^2=6^2+8^2-2\\cdot6\\cdot8\\cos A$. Chuyển vế và chia cho $2\\cdot6\\cdot8$ để tìm $\\cos A$."],
      en: ["A triangular frame has sides of 6, 8, and 11 cm. Which method directly gives the cosine of angle $A$ opposite the longest side?", "Choose a theorem that uses all three sides when no angle is known.", "The law of cosines gives $11^2=6^2+8^2-2\\cdot6\\cdot8\\cos A$. Rearrange and divide by $2\\cdot6\\cdot8$ to obtain $\\cos A$."],
    }, {
      answer: 1,
      choices: { vi: ["$20\\sin40^\\circ/\\sin65^\\circ$", "$20\\sin65^\\circ/\\sin40^\\circ$", "$20\\cos65^\\circ$"], en: ["$20\\sin40^\\circ/\\sin65^\\circ$", "$20\\sin65^\\circ/\\sin40^\\circ$", "$20\\cos65^\\circ$"] },
      vi: ["Khảo sát tam giác biết $A=40^\\circ$, $B=65^\\circ$ và cạnh $a=20$ m. Công thức nào cho ngay cạnh $b$?", "Ghép mỗi cạnh với góc đối diện.", "Định lí sin cho $b/\\sin65^\\circ=20/\\sin40^\\circ$, nên nhân 20 với tỉ số sin tương ứng."],
      en: ["A triangular survey gives $A=40^\\circ$, $B=65^\\circ$ and side $a=20$ m. Which formula gives side $b$ directly?", "Pair each side with its opposite angle.", "The sine rule gives $b/\\sin65^\\circ=20/\\sin40^\\circ$. Multiply 20 by the corresponding sine ratio."],
    }],
  },
};

export default bank;
