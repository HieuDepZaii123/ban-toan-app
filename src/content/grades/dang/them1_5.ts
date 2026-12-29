/**
 * Dạng bài bổ sung cho lớp 1–5, viết thật dễ hiểu: mỗi dạng có phần "Hiểu thật dễ" bằng ví dụ đời
 * thường và một câu chuyện hoặc mẩu lịch sử ngắn đi kèm. Đáp số kiểm bằng sympy như các dạng khác.
 */
import type { GradeDang } from "./types.ts";
import { b } from "./types.ts";

const R = String.raw;

export const them1to5: Record<number, GradeDang[]> = {
  1: [
    {
      name: b(R`Nhận dạng hình vuông, hình chữ nhật, hình tròn, hình tam giác`, R`Recognising squares, rectangles, circles and triangles`),
      easy: b(
        R`Hãy nhìn quanh nhà: mặt đồng hồ tròn, viên gạch lát nền vuông, cánh cửa là hình chữ nhật, miếng bánh cắt chéo là hình tam giác. Muốn biết hình gì, ta đếm số cạnh và nhìn các cạnh có dài bằng nhau không.`,
        R`Look around the house: a clock face is round, a floor tile is square, a door is a rectangle, a sandwich cut corner to corner is a triangle. To tell a shape, count its sides and see whether the sides are the same length.`,
      ),
      story: b(
        R`Truyền thuyết kể rằng thời vua Hùng thứ sáu, hoàng tử Lang Liêu làm bánh chưng hình vuông để tượng trưng cho đất và bánh giầy hình tròn để tượng trưng cho trời. Vì vậy cứ đến Tết, nhà nhà lại gói bánh chưng vuông.`,
        R`Legend says that in the time of the sixth Hung king, Prince Lang Lieu made a square rice cake to stand for the earth and a round one to stand for the sky. That is why families still wrap square rice cakes at Lunar New Year.`,
      ),
      spot: b(R`Đề cho các hình vẽ và hỏi hình nào là hình vuông, hình tròn, hình tam giác hoặc hỏi có bao nhiêu hình mỗi loại.`, R`The problem shows drawings and asks which is a square, circle or triangle, or how many of each there are.`),
      method: [
        b(R`Đếm số cạnh: không có cạnh là hình tròn, ba cạnh là hình tam giác, bốn cạnh là hình vuông hoặc hình chữ nhật.`, R`Count the sides: no sides means a circle, three sides a triangle, four sides a square or a rectangle.`),
        b(R`Với hình bốn cạnh, bốn cạnh dài bằng nhau là hình vuông, hai cạnh dài hai cạnh ngắn là hình chữ nhật.`, R`For a four-sided shape, four equal sides make a square; two long and two short sides make a rectangle.`),
        b(R`Đánh dấu từng hình đã đếm để không đếm sót hoặc đếm hai lần.`, R`Tick each shape once you have counted it so you neither miss nor double count.`),
      ],
      example: {
        prompt: b(R`Trên bàn có $2$ cái đĩa tròn, $3$ miếng bánh tam giác và $1$ quyển vở hình chữ nhật. Có tất cả bao nhiêu đồ vật?`, R`On the table there are $2$ round plates, $3$ triangle sandwiches and $1$ rectangular notebook. How many things are there in all?`),
        steps: [
          b(R`Đếm từng loại: tròn có $2$, tam giác có $3$, chữ nhật có $1$.`, R`Count each kind: $2$ round, $3$ triangles, $1$ rectangle.`),
          b(R`Gộp lại: $2+3+1=6$.`, R`Put them together: $2+3+1=6$.`),
        ],
        ket: b(R`Có tất cả $6$ đồ vật.`, R`There are $6$ things in all.`),
        checks: [{ expr: "2+3+1", expect: "6" }],
      },
      mistake: b(R`Thấy hình chữ nhật dài ra liền gọi là hình vuông, quên kiểm tra bốn cạnh có bằng nhau không.`, R`Calling any four-sided shape a square without checking that all four sides are equal.`),
      use: b(R`Gọi đúng tên hình giúp con mô tả đồ vật, xếp đồ chơi khối và đọc biển báo giao thông: biển tròn, biển tam giác, biển vuông có ý nghĩa khác nhau.`, R`Naming shapes helps a child describe objects, build with blocks and read road signs: round, triangular and square signs mean different things.`),
      skill: b(R`Quan sát, đếm có thứ tự và phân loại theo đặc điểm.`, R`Observing, counting in order and sorting by features.`),
      drill: {
        prompt: b(R`Một bức tranh có $4$ hình tròn và $3$ hình vuông. Hình tròn nhiều hơn hình vuông mấy hình?`, R`A picture has $4$ circles and $3$ squares. How many more circles than squares are there?`),
        answer: b(R`Nhiều hơn $1$ hình, vì $4-3=1$.`, R`There is $1$ more, because $4-3=1$.`),
        checks: [{ expr: "4-3", expect: "1" }],
      },
    },
    {
      name: b(R`Các ngày trong tuần và xem lịch`, R`Days of the week and reading a calendar`),
      easy: b(
        R`Một tuần có bảy ngày nối nhau như một vòng tròn: thứ Hai, thứ Ba, thứ Tư, thứ Năm, thứ Sáu, thứ Bảy, Chủ nhật, rồi lại thứ Hai. Hôm nay là thứ mấy thì ngày mai là ngày đứng ngay sau trong vòng đó.`,
        R`A week has seven days that go round like a circle: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday, then Monday again. Tomorrow is simply the next day round the circle.`,
      ),
      story: b(
        R`Người ta cho rằng tuần bảy ngày có từ thời Babylon cổ, hơn hai nghìn năm trước, khi người xưa nhìn thấy bảy thiên thể sáng trên bầu trời. Ở Việt Nam, các ngày được gọi theo số thứ tự, bắt đầu từ thứ Hai.`,
        R`The seven-day week is often traced back more than two thousand years to ancient Babylon, where people watched seven bright bodies in the sky. In Vietnamese the weekdays are simply numbered, starting from "day two" for Monday.`,
      ),
      spot: b(R`Đề hỏi hôm qua, ngày mai, hay mấy ngày nữa là thứ mấy, hoặc đọc ngày trên tờ lịch.`, R`The problem asks what day yesterday, tomorrow or a few days later is, or asks you to read a date on a calendar.`),
      method: [
        b(R`Viết vòng bảy ngày ra giấy, bắt đầu từ thứ Hai.`, R`Write the circle of seven days on paper, starting from Monday.`),
        b(R`Đếm thêm để đi tới, đếm lùi để đi về, mỗi bước là một ngày.`, R`Count forward to go ahead and back to go earlier, one step per day.`),
        b(R`Đếm hết Chủ nhật thì quay lại thứ Hai.`, R`After Sunday, go back round to Monday.`),
      ],
      example: {
        prompt: b(R`Hôm nay là thứ Sáu. Sau $3$ ngày nữa là thứ mấy?`, R`Today is Friday. What day is it $3$ days later?`),
        steps: [
          b(R`Đếm thêm từng ngày: thứ Bảy là $1$, Chủ nhật là $2$, thứ Hai là $3$.`, R`Count on day by day: Saturday is $1$, Sunday is $2$, Monday is $3$.`),
          b(R`Ngày thứ $3$ rơi vào thứ Hai, vì sau Chủ nhật quay lại thứ Hai.`, R`Day number $3$ lands on Monday, because after Sunday we go back to Monday.`),
        ],
        ket: b(R`Sau $3$ ngày nữa là thứ Hai.`, R`It is Monday $3$ days later.`),
        checks: [{ expr: "Mod(5+3-1, 7)+1", expect: "1" }],
      },
      mistake: b(R`Đếm luôn cả hôm nay là ngày thứ nhất, nên kết quả bị sớm một ngày.`, R`Counting today as the first day, which makes the answer one day too early.`),
      use: b(R`Biết còn mấy ngày nữa đến sinh nhật, đến ngày đi học lại, hoặc nhớ hôm nào có lớp vẽ, lớp bơi.`, R`Knowing how many days are left until a birthday or the first day of school, or remembering which day has art or swimming class.`),
      skill: b(R`Đếm vòng, hiểu một chu kì lặp lại và lập kế hoạch theo ngày.`, R`Counting round a cycle, understanding repeating patterns and planning by the day.`),
      drill: {
        prompt: b(R`Hôm nay là thứ Ba. Hôm qua là thứ mấy, và $2$ ngày nữa là thứ mấy?`, R`Today is Tuesday. What day was yesterday, and what day is it in $2$ days?`),
        answer: b(R`Hôm qua là thứ Hai, $2$ ngày nữa là thứ Năm.`, R`Yesterday was Monday; in $2$ days it is Thursday.`),
        checks: [{ expr: "2-1", expect: "1" }, { expr: "2+2", expect: "4" }],
      },
    },
  ],
  2: [
    {
      name: b(R`Ki-lô-gam và lít`, R`Kilograms and litres`),
      easy: b(
        R`Ki-lô-gam (kg) cho biết vật nặng bao nhiêu: một túi đường $1$ kg. Lít (l) cho biết bình chứa được bao nhiêu nước: một chai nước to $1$ l. Cộng, trừ kg với kg, lít với lít giống như cộng, trừ số bình thường, chỉ nhớ viết đơn vị phía sau.`,
        R`A kilogram (kg) tells how heavy something is: a bag of sugar weighs $1$ kg. A litre (l) tells how much a container holds: a big bottle holds $1$ l of water. Adding kg to kg or litres to litres is ordinary adding; just write the unit after the number.`,
      ),
      story: b(
        R`Sau Cách mạng Pháp năm 1789, các nhà khoa học Pháp muốn mọi người đo cùng một kiểu. Năm 1795, họ quy định gam là khối lượng của một xăng-ti-mét khối nước. Nhờ vậy $1$ lít nước nặng gần đúng $1$ kg.`,
        R`After the French Revolution of 1789, French scientists wanted everyone to measure the same way. In 1795 they defined the gram as the mass of one cubic centimetre of water. That is why $1$ litre of water weighs almost exactly $1$ kg.`,
      ),
      spot: b(R`Đề nói về cân nặng (kg) hoặc lượng nước, sữa, dầu (lít) và hỏi tổng, hiệu hoặc còn lại bao nhiêu.`, R`The problem is about weight (kg) or an amount of water, milk or oil (litres) and asks for a total, a difference or what is left.`),
      method: [
        b(R`Xem các số có cùng đơn vị chưa: cùng kg hoặc cùng lít.`, R`Check that the numbers share a unit: all kg or all litres.`),
        b(R`Tính như cộng, trừ thường rồi viết đơn vị vào đáp số.`, R`Add or subtract as usual, then write the unit in the answer.`),
      ],
      example: {
        prompt: b(R`Mẹ mua $5$ kg gạo và $2$ kg khoai. Mẹ mua tất cả bao nhiêu ki-lô-gam?`, R`Mum buys $5$ kg of rice and $2$ kg of sweet potatoes. How many kilograms does she buy in all?`),
        steps: [
          b(R`Cả hai đều tính bằng kg, nên cộng được: $5+2=7$.`, R`Both are in kg, so we can add: $5+2=7$.`),
          b(R`Viết thêm đơn vị kg vào kết quả.`, R`Write the unit kg in the result.`),
        ],
        ket: b(R`Mẹ mua tất cả $7$ kg.`, R`She buys $7$ kg in all.`),
        checks: [{ expr: "5+2", expect: "7" }],
      },
      mistake: b(R`Cộng ki-lô-gam với lít, hoặc quên ghi đơn vị nên không rõ đáp số đo cái gì.`, R`Adding kilograms to litres, or leaving out the unit so nobody knows what the answer measures.`),
      use: b(R`Đi chợ cùng mẹ, đọc số cân trên túi gạo, biết một can nước $5$ l đủ dùng mấy ngày.`, R`Shopping with a parent, reading the weight on a rice bag, working out how many days a $5$ l water can lasts.`),
      skill: b(R`Hiểu đơn vị đo, cộng trừ có đơn vị và ước lượng trong đời sống.`, R`Understanding units, adding and subtracting with units, and estimating in daily life.`),
      drill: {
        prompt: b(R`Can có $10$ l nước, đã dùng $4$ l. Can còn bao nhiêu lít?`, R`A can holds $10$ l of water and $4$ l have been used. How many litres are left?`),
        answer: b(R`Còn $6$ l, vì $10-4=6$.`, R`There are $6$ l left, because $10-4=6$.`),
        checks: [{ expr: "10-4", expect: "6" }],
      },
    },
    {
      name: b(R`Tiền Việt Nam: tính tiền và tiền thừa`, R`Vietnamese money: paying and change`),
      easy: b(
        R`Mua hàng là một phép cộng và một phép trừ. Cộng giá các món để biết phải trả bao nhiêu. Đưa tờ tiền lớn hơn thì người bán trả lại tiền thừa: lấy tiền đưa trừ đi tiền phải trả.`,
        R`Shopping is one addition and one subtraction. Add the prices to know what to pay. If you hand over a bigger note, the seller gives change: the money you gave minus the price.`,
      ),
      story: b(
        R`Đồng tiền "Thái Bình Hưng Bảo" đúc thời vua Đinh Tiên Hoàng, vào thế kỉ thứ mười, thường được coi là đồng tiền đầu tiên của nước ta. Đồng tiền tròn, có lỗ vuông ở giữa để xâu thành chuỗi mang theo.`,
        R`The "Thai Binh Hung Bao" coin, cast under King Dinh Tien Hoang in the tenth century, is often called the first coin of Vietnam. It is round with a square hole in the middle so that coins could be strung together and carried.`,
      ),
      spot: b(R`Đề cho giá các món hàng, số tiền đưa cho người bán và hỏi phải trả bao nhiêu hoặc được trả lại bao nhiêu.`, R`The problem gives prices and the money handed over and asks how much to pay or how much change comes back.`),
      method: [
        b(R`Cộng giá các món để có tổng số tiền phải trả.`, R`Add the prices to get the total to pay.`),
        b(R`Lấy số tiền đưa trừ đi tổng tiền phải trả để có tiền thừa.`, R`Subtract the total from the money handed over to get the change.`),
        b(R`Thử lại: tiền thừa cộng tiền phải trả phải bằng tiền đã đưa.`, R`Check: change plus the total must equal the money handed over.`),
      ],
      example: {
        prompt: b(R`Lan mua một quyển vở giá $8$ nghìn đồng và một cây bút giá $5$ nghìn đồng. Lan đưa tờ $20$ nghìn đồng. Lan được trả lại bao nhiêu?`, R`Lan buys a notebook for $8$ thousand dong and a pen for $5$ thousand dong. She pays with a $20$ thousand dong note. How much change does she get?`),
        steps: [
          b(R`Tiền phải trả: $8+5=13$ nghìn đồng.`, R`Total to pay: $8+5=13$ thousand dong.`),
          b(R`Tiền thừa: $20-13=7$ nghìn đồng.`, R`Change: $20-13=7$ thousand dong.`),
          b(R`Thử lại: $13+7=20$, đúng bằng tiền Lan đưa.`, R`Check: $13+7=20$, the note Lan handed over.`),
        ],
        ket: b(R`Lan được trả lại $7$ nghìn đồng.`, R`Lan gets $7$ thousand dong in change.`),
        checks: [{ expr: "20-(8+5)", expect: "7" }],
      },
      mistake: b(R`Lấy tiền đưa trừ giá của một món, quên cộng hết các món trước.`, R`Subtracting the price of just one item from the note, forgetting to add all the prices first.`),
      use: b(R`Tự mua quà vặt, kiểm tra tiền thừa và biết mình có đủ tiền mua món mình thích không.`, R`Buying a snack yourself, checking your change and knowing whether you have enough for what you want.`),
      skill: b(R`Cộng trừ nhiều bước, thử lại kết quả và tính toán khi chi tiêu.`, R`Adding and subtracting in steps, checking results and handling money.`),
      drill: {
        prompt: b(R`Một cái kẹo giá $2$ nghìn đồng. Mua $3$ cái kẹo và đưa $10$ nghìn đồng thì được trả lại bao nhiêu?`, R`A sweet costs $2$ thousand dong. If you buy $3$ sweets and pay $10$ thousand dong, how much change do you get?`),
        answer: b(R`Được trả lại $4$ nghìn đồng, vì $10-(2+2+2)=4$.`, R`You get $4$ thousand dong, because $10-(2+2+2)=4$.`),
        checks: [{ expr: "10-(2+2+2)", expect: "4" }],
      },
    },
  ],
  3: [
    {
      name: b(R`Đọc và viết số La Mã đến XX`, R`Reading and writing Roman numerals up to XX`),
      easy: b(
        R`Số La Mã dùng chữ cái thay cho chữ số: I là $1$, V là $5$, X là $10$. Chữ nhỏ đứng sau chữ lớn thì cộng vào, chữ nhỏ đứng trước chữ lớn thì trừ đi. Vì vậy VI là $5+1=6$ còn IV là $5-1=4$.`,
        R`Roman numerals use letters instead of digits: I is $1$, V is $5$, X is $10$. A small letter after a bigger one is added; a small letter before a bigger one is taken away. So VI is $5+1=6$ and IV is $5-1=4$.`,
      ),
      story: b(
        R`Người La Mã cổ đại dùng các chữ cái này để ghi số trên bia đá và trên đồng xu từ hơn hai nghìn năm trước. Hệ số ấy không có số $0$. Ngày nay ta vẫn gặp số La Mã trên mặt đồng hồ và khi đánh số thế kỉ, chẳng hạn thế kỉ XXI.`,
        R`Ancient Romans used these letters to record numbers on stone and coins more than two thousand years ago. Their system had no symbol for $0$. Today we still see Roman numerals on clock faces and in numbering centuries, such as the XXI century.`,
      ),
      spot: b(R`Đề cho một số viết bằng chữ I, V, X và hỏi đó là số nào, hoặc yêu cầu viết một số sang số La Mã.`, R`The problem shows a number made of the letters I, V and X and asks its value, or asks you to write a number in Roman numerals.`),
      method: [
        b(R`Đọc từ trái sang phải và ghi giá trị từng chữ: I là $1$, V là $5$, X là $10$.`, R`Read from left to right and note each letter's value: I is $1$, V is $5$, X is $10$.`),
        b(R`Nếu một chữ nhỏ hơn chữ đứng ngay sau nó thì trừ chữ đó, ngược lại thì cộng.`, R`If a letter is smaller than the one right after it, subtract it; otherwise add it.`),
        b(R`Khi viết, tách số thành chục và đơn vị rồi viết từng phần.`, R`To write a number, split it into tens and ones and write each part.`),
      ],
      example: {
        prompt: b(R`Số XIV là số nào? Viết số $19$ bằng số La Mã.`, R`What number is XIV? Write $19$ in Roman numerals.`),
        steps: [
          b(R`XIV gồm X là $10$ và IV là $4$, nên XIV là $10+4=14$.`, R`XIV is X, which is $10$, and IV, which is $4$, so XIV is $10+4=14$.`),
          b(R`Ta có $19=10+9$; $10$ là X, $9$ là IX vì $10-1=9$. Vậy $19$ là XIX.`, R`We have $19=10+9$; $10$ is X and $9$ is IX because $10-1=9$. So $19$ is XIX.`),
        ],
        ket: b(R`XIV là $14$ và $19$ viết là XIX.`, R`XIV is $14$, and $19$ is written XIX.`),
        checks: [{ expr: "10+(5-1)", expect: "14" }, { expr: "10+(10-1)", expect: "19" }],
      },
      mistake: b(R`Đọc IX thành $11$ vì cộng hết các chữ, quên rằng I đứng trước X nghĩa là trừ.`, R`Reading IX as $11$ by adding every letter, forgetting that I before X means subtract.`),
      use: b(R`Xem giờ trên đồng hồ số La Mã, đọc số chương sách và số thế kỉ trong bài lịch sử.`, R`Telling time on a Roman numeral clock, reading chapter numbers and centuries in history lessons.`),
      skill: b(R`Hiểu rằng có nhiều cách ghi số và đọc theo quy tắc vị trí.`, R`Seeing that there are many ways to write numbers and reading by a position rule.`),
      drill: {
        prompt: b(R`Số XVII là số nào?`, R`What number is XVII?`),
        answer: b(R`Số $17$, vì $10+5+1+1=17$.`, R`It is $17$, because $10+5+1+1=17$.`),
        checks: [{ expr: "10+5+1+1", expect: "17" }],
      },
    },
    {
      name: b(R`Tính giá trị biểu thức có dấu ngoặc`, R`Working out expressions with brackets`),
      easy: b(
        R`Dấu ngoặc giống như chiếc hộp "làm trước": việc gì nằm trong ngoặc thì làm xong trước rồi mới làm phần còn lại. Không có ngoặc thì nhân, chia trước, cộng, trừ sau.`,
        R`Brackets are like a "do this first" box: finish whatever is inside before anything else. With no brackets, multiply and divide before you add and subtract.`,
      ),
      story: b(
        R`Hồi xưa, mỗi người viết phép tính một kiểu nên dễ hiểu nhầm. Dần dần các nhà toán học châu Âu dùng dấu ngoặc tròn để gom các phần của phép tính, và đến khoảng thế kỉ mười tám thì cách viết này trở nên quen thuộc như ngày nay.`,
        R`Long ago people wrote calculations in different ways, so mistakes were easy. European mathematicians gradually used round brackets to group parts of a calculation, and by around the eighteenth century this became the familiar way of writing we use today.`,
      ),
      spot: b(R`Đề có một biểu thức với dấu ngoặc hoặc có cả cộng, trừ, nhân, chia và hỏi giá trị.`, R`The problem gives an expression with brackets, or with a mix of adding, subtracting, multiplying and dividing, and asks for its value.`),
      method: [
        b(R`Tìm phần trong ngoặc và tính phần đó trước.`, R`Find the part in brackets and work it out first.`),
        b(R`Sau đó nhân, chia trước; cộng, trừ sau, đi từ trái sang phải.`, R`Then multiply and divide before adding and subtracting, going from left to right.`),
      ],
      example: {
        prompt: b(R`Tính $(12+8)\times 3$ và $12+8\times 3$.`, R`Work out $(12+8)\times 3$ and $12+8\times 3$.`),
        steps: [
          b(R`Có ngoặc: $(12+8)\times 3=20\times 3=60$.`, R`With brackets: $(12+8)\times 3=20\times 3=60$.`),
          b(R`Không ngoặc thì nhân trước: $12+8\times 3=12+24=36$.`, R`Without brackets multiply first: $12+8\times 3=12+24=36$.`),
        ],
        ket: b(R`Hai biểu thức cho $60$ và $36$: dấu ngoặc làm thay đổi kết quả.`, R`The two expressions give $60$ and $36$: brackets change the result.`),
        checks: [{ expr: "(12+8)*3", expect: "60" }, { expr: "12+8*3", expect: "36" }],
      },
      mistake: b(R`Làm lần lượt từ trái sang phải mà bỏ qua dấu ngoặc hoặc bỏ qua việc nhân trước cộng sau.`, R`Working strictly left to right and ignoring the brackets or the rule that multiplying comes before adding.`),
      use: b(R`Tính tiền khi mua $3$ phần quà, mỗi phần gồm một quyển vở và một cây bút: $(8+5)\times 3$.`, R`Pricing $3$ gift sets, each with a notebook and a pen: $(8+5)\times 3$.`),
      skill: b(R`Làm theo thứ tự quy ước và viết phép tính đúng ý mình muốn.`, R`Following an agreed order and writing a calculation that says what you mean.`),
      drill: {
        prompt: b(R`Tính $(30-6):3$.`, R`Work out $(30-6):3$.`),
        answer: b(R`Bằng $8$, vì $30-6=24$ và $24:3=8$.`, R`It equals $8$, because $30-6=24$ and $24:3=8$.`),
        checks: [{ expr: "(30-6)/3", expect: "8" }],
      },
    },
    {
      name: b(R`Tìm thừa số, số bị chia chưa biết`, R`Finding an unknown factor or dividend`),
      easy: b(
        R`Hãy nghĩ tới những túi kẹo bằng nhau. Biết có $4$ túi và tất cả $28$ cái kẹo thì mỗi túi có $28:4=7$ cái. Biết mỗi phần có $6$ cái và có $3$ phần thì lúc đầu có $6\times 3=18$ cái. Nhân và chia luôn đi cặp với nhau, nên cái này giúp tìm cái kia.`,
        R`Think of equal bags of sweets. With $4$ bags and $28$ sweets in all, each bag holds $28:4=7$. With $3$ shares of $6$ each, there were $6\times 3=18$ sweets to start with. Multiplying and dividing always come in pairs, so one finds the other.`,
      ),
      story: b(
        R`Người Ai Cập cổ đại giải bài tìm số chưa biết bằng cách thử một số rồi sửa dần, gọi là phép đoán rồi sửa. Trong cuộn giấy cói Rhind viết cách đây gần bốn nghìn năm có nhiều bài như vậy, chép lại để dạy các thầy thư lại tương lai.`,
        R`Ancient Egyptians solved for an unknown number by trying a guess and adjusting it, a method called false position. The Rhind papyrus, written almost four thousand years ago, holds many such problems copied out to train future scribes.`,
      ),
      spot: b(R`Phép nhân hoặc phép chia có một ô trống hay một chữ $x$, như $x\times 4=28$ hoặc $x:3=6$.`, R`A multiplication or division with a blank or a letter $x$, such as $x\times 4=28$ or $x:3=6$.`),
      method: [
        b(R`Muốn tìm một thừa số, lấy tích chia cho thừa số kia.`, R`To find a factor, divide the product by the other factor.`),
        b(R`Muốn tìm số bị chia, lấy thương nhân với số chia.`, R`To find the dividend, multiply the quotient by the divisor.`),
        b(R`Thay số vừa tìm vào phép tính ban đầu để thử lại.`, R`Put the number back into the original calculation to check.`),
      ],
      example: {
        prompt: b(R`Tìm $x$, biết $x\times 6=42$.`, R`Find $x$ if $x\times 6=42$.`),
        steps: [
          b(R`Số $x$ là một thừa số, nên $x=42:6$.`, R`The number $x$ is a factor, so $x=42:6$.`),
          b(R`Ta có $42:6=7$, thử lại $7\times 6=42$.`, R`We get $42:6=7$, and $7\times 6=42$ checks.`),
        ],
        ket: b(R`Vậy $x=7$.`, R`So $x=7$.`),
        checks: [{ expr: "42/6", expect: "7" }],
      },
      mistake: b(R`Gặp $x:3=6$ lại lấy $6:3=2$. Ở đây $x$ là số bị chia, phải lấy thương nhân số chia: $6\times 3=18$.`, R`Meeting $x:3=6$ and working out $6:3=2$. Here $x$ is the dividend, so multiply the quotient by the divisor: $6\times 3=18$.`),
      use: b(R`Biết tổng tiền và giá một món thì tìm được số món đã mua; biết mỗi người được bao nhiêu và có mấy người thì tìm được số ban đầu đem chia.`, R`Knowing the total paid and the price of one item gives the number of items; knowing each share and the number of people gives the amount that was shared.`),
      skill: b(R`Hiểu quan hệ ngược giữa nhân và chia, và thói quen thử lại kết quả.`, R`Seeing multiplication and division as inverses, and the habit of checking an answer.`),
      drill: {
        prompt: b(R`Tìm $x$, biết $x:4=9$.`, R`Find $x$ if $x:4=9$.`),
        answer: b(R`Ta có $x=9\times 4=36$.`, R`We get $x=9\times 4=36$.`),
        checks: [{ expr: "9*4", expect: "36" }],
      },
    },
    {
      name: b(R`So sánh số lớn gấp mấy lần số bé`, R`How many times bigger one number is than another`),
      easy: b(
        R`Bố cao gấp mấy lần con mèo? Hãy xem chiều cao của mèo vừa đúng mấy lần trong chiều cao của bố. Muốn biết số lớn gấp mấy lần số bé, ta lấy số lớn chia cho số bé. Ví dụ $20$ quả cam gấp $5$ quả cam số lần là $20:5=4$ lần.`,
        R`How many times taller is Dad than the cat? See how many cat heights fit into Dad's height. To find how many times bigger a number is, divide the bigger number by the smaller one. For example, $20$ oranges is $20:5=4$ times as many as $5$ oranges.`,
      ),
      story: b(
        R`Con voi châu Phi nặng khoảng $6$ tấn, còn chú voi con mới sinh nặng khoảng $100$ ki-lô-gam. Người ta hay so sánh bằng số lần như thế vì nó cho thấy ngay độ chênh, chẳng hạn voi mẹ nặng gấp khoảng $60$ lần voi con.`,
        R`An African elephant weighs about $6$ tonnes, while a newborn calf weighs about $100$ kilograms. People like comparing by how many times because it shows the gap at once: the mother weighs about $60$ times as much as the calf.`,
      ),
      spot: b(R`Đề hỏi số này gấp mấy lần số kia, hoặc hỏi số bé bằng một phần mấy số lớn.`, R`The question asks how many times one number is the other, or what fraction of the bigger number the smaller one is.`),
      method: [
        b(R`Xác định số lớn và số bé, cùng một đơn vị.`, R`Pick out the bigger and the smaller number, in the same unit.`),
        b(R`Lấy số lớn chia cho số bé để được số lần.`, R`Divide the bigger number by the smaller to get how many times.`),
        b(R`Nếu đề hỏi số bé bằng một phần mấy số lớn, dùng đúng số lần vừa tìm.`, R`If it asks what fraction the smaller is, use the same number of times.`),
      ],
      example: {
        prompt: b(R`Sợi dây đỏ dài $24$ m, sợi dây xanh dài $6$ m. Dây đỏ dài gấp mấy lần dây xanh?`, R`A red rope is $24$ m long and a blue rope is $6$ m long. How many times as long as the blue rope is the red rope?`),
        steps: [
          b(R`Hai sợi cùng đo bằng mét, số lớn là $24$, số bé là $6$.`, R`Both are in metres; the bigger number is $24$ and the smaller is $6$.`),
          b(R`Ta có $24:6=4$.`, R`We get $24:6=4$.`),
        ],
        ket: b(R`Dây đỏ dài gấp $4$ lần dây xanh.`, R`The red rope is $4$ times as long as the blue rope.`),
        checks: [{ expr: "24/6", expect: "4" }],
      },
      mistake: b(R`Lấy hiệu $24-6=18$ rồi trả lời là gấp $18$ lần. Hiệu cho biết hơn bao nhiêu, còn số lần phải dùng phép chia.`, R`Working out $24-6=18$ and answering $18$ times. A difference tells how much more; how many times needs division.`),
      use: b(R`So sánh giá hai món đồ, quãng đường đi bộ và đi xe, hay số trang hai quyển sách bằng số lần giúp thấy rõ cái nào nhiều hơn hẳn.`, R`Comparing two prices, a walk and a drive, or two books' pages by how many times shows clearly which is far bigger.`),
      skill: b(R`Phân biệt so sánh hơn kém bằng phép trừ với so sánh số lần bằng phép chia.`, R`Telling apart comparing by subtraction and comparing by division.`),
      drill: {
        prompt: b(R`Lớp có $35$ học sinh, trong đó $7$ bạn đeo kính. Số học sinh cả lớp gấp mấy lần số bạn đeo kính?`, R`A class has $35$ pupils and $7$ wear glasses. How many times the number of pupils with glasses is the whole class?`),
        answer: b(R`Gấp $5$ lần, vì $35:7=5$.`, R`It is $5$ times, because $35:7=5$.`),
        checks: [{ expr: "35/7", expect: "5" }],
      },
    },
  ],
  4: [
    {
      name: b(R`Thế kỉ, năm và đổi đơn vị thời gian`, R`Centuries, years and changing units of time`),
      easy: b(
        R`Một thế kỉ là $100$ năm. Năm 1 đến năm 100 là thế kỉ I, năm 101 đến năm 200 là thế kỉ II. Mẹo nhanh: bỏ hai chữ số cuối của năm rồi cộng thêm $1$, trừ khi năm tròn trăm.`,
        R`A century is $100$ years. Years 1 to 100 are the first century, 101 to 200 the second. Quick trick: drop the last two digits of the year and add $1$, unless the year ends in two zeros.`,
      ),
      story: b(
        R`Năm 938, Ngô Quyền đánh tan quân Nam Hán trên sông Bạch Đằng bằng trận địa cọc gỗ cắm dưới lòng sông, mở ra thời kì độc lập lâu dài. Năm 938 thuộc thế kỉ X, vì $9+1=10$.`,
        R`In 938, Ngo Quyen defeated the Southern Han fleet on the Bach Dang River using wooden stakes driven into the riverbed, opening a long era of independence. The year 938 is in the tenth century, because $9+1=10$.`,
      ),
      spot: b(R`Đề hỏi một năm thuộc thế kỉ nào, hoặc đổi giữa giờ, phút, giây, năm, thế kỉ.`, R`The problem asks which century a year belongs to, or asks you to change between hours, minutes, seconds, years and centuries.`),
      method: [
        b(R`Để tìm thế kỉ: chia năm cho $100$, lấy phần nguyên rồi cộng $1$; nếu chia hết thì giữ nguyên thương.`, R`To find the century: divide the year by $100$, take the whole part and add $1$; if it divides exactly, keep the quotient.`),
        b(R`Để đổi đơn vị: $1$ thế kỉ $=100$ năm, $1$ giờ $=60$ phút, $1$ phút $=60$ giây; đổi ra đơn vị nhỏ thì nhân, ra đơn vị lớn thì chia.`, R`To change units: $1$ century $=100$ years, $1$ hour $=60$ minutes, $1$ minute $=60$ seconds; multiply to go to a smaller unit, divide to go to a bigger one.`),
      ],
      example: {
        prompt: b(R`Năm 2026 thuộc thế kỉ nào? $3$ phút bằng bao nhiêu giây?`, R`Which century is the year 2026 in? How many seconds are in $3$ minutes?`),
        steps: [
          b(R`Ta có $2026:100$ được $20$ dư $26$, nên thế kỉ là $20+1=21$, tức thế kỉ XXI.`, R`We have $2026:100$ is $20$ remainder $26$, so the century is $20+1=21$, the twenty-first century.`),
          b(R`Đổi sang đơn vị nhỏ thì nhân: $3\times 60=180$ giây.`, R`Going to a smaller unit we multiply: $3\times 60=180$ seconds.`),
        ],
        ket: b(R`Năm 2026 thuộc thế kỉ XXI; $3$ phút bằng $180$ giây.`, R`The year 2026 is in the twenty-first century; $3$ minutes is $180$ seconds.`),
        checks: [{ expr: "floor(2026/100)+1", expect: "21" }, { expr: "3*60", expect: "180" }],
      },
      mistake: b(R`Thấy năm 1945 liền nói thế kỉ XIX vì đọc hai chữ số đầu, quên cộng thêm $1$.`, R`Seeing 1945 and saying the nineteenth century from the first two digits, forgetting to add $1$.`),
      use: b(R`Đọc mốc lịch sử, tính tuổi của một ngôi chùa cổ, hay đổi thời gian chạy bộ từ phút ra giây.`, R`Reading historical dates, working out the age of an old temple, or changing a running time from minutes to seconds.`),
      skill: b(R`Dùng phép chia có dư, đổi đơn vị và liên hệ toán với lịch sử.`, R`Using division with remainders, converting units and linking maths with history.`),
      drill: {
        prompt: b(R`Năm 1010, vua Lý Thái Tổ dời đô ra Thăng Long. Năm đó thuộc thế kỉ nào?`, R`In 1010, King Ly Thai To moved the capital to Thang Long. Which century was that?`),
        answer: b(R`Thế kỉ XI, vì $1010:100$ được $10$ dư $10$ và $10+1=11$.`, R`The eleventh century, because $1010:100$ is $10$ remainder $10$ and $10+1=11$.`),
        checks: [{ expr: "floor(1010/100)+1", expect: "11" }],
      },
    },
    {
      name: b(R`Tính nhanh bằng tính chất giao hoán và kết hợp`, R`Quick sums with the commutative and associative laws`),
      easy: b(
        R`Đổi chỗ các số khi cộng hay nhân thì kết quả không đổi, và có thể gom các số theo nhóm tùy ý. Hãy gom những cặp "tròn": $25$ với $4$ được $100$, $37$ với $63$ được $100$.`,
        R`Swapping numbers when adding or multiplying does not change the result, and you may group them however you like. Pair up the "round" partners: $25$ with $4$ makes $100$, $37$ with $63$ makes $100$.`,
      ),
      story: b(
        R`Theo một câu chuyện nổi tiếng, cậu bé Gauss người Đức được thầy giáo bảo cộng các số từ $1$ đến $100$. Cậu ghép $1$ với $100$, $2$ với $99$, cứ thế được $50$ cặp, mỗi cặp bằng $101$, nên tổng là $50\times 101=5050$.`,
        R`In a famous story, the young German boy Gauss was told to add the numbers from $1$ to $100$. He paired $1$ with $100$, $2$ with $99$ and so on, getting $50$ pairs that each make $101$, so the total is $50\times 101=5050$.`,
      ),
      spot: b(R`Đề yêu cầu tính nhanh, tính hợp lí một dãy cộng hoặc nhân có nhiều số.`, R`The problem asks for a quick or clever way to add or multiply a list of numbers.`),
      method: [
        b(R`Tìm những cặp số cộng lại được số tròn chục, tròn trăm, hoặc nhân lại được $10$, $100$, $1000$.`, R`Look for pairs that add to a round ten or hundred, or multiply to $10$, $100$ or $1000$.`),
        b(R`Đổi chỗ và gom các cặp đó vào ngoặc rồi tính.`, R`Reorder and bracket those pairs, then work it out.`),
      ],
      example: {
        prompt: b(R`Tính nhanh $25\times 7\times 4$ và $37+58+63$.`, R`Work out quickly $25\times 7\times 4$ and $37+58+63$.`),
        steps: [
          b(R`Gom $25$ với $4$: $(25\times 4)\times 7=100\times 7=700$.`, R`Group $25$ with $4$: $(25\times 4)\times 7=100\times 7=700$.`),
          b(R`Gom $37$ với $63$: $(37+63)+58=100+58=158$.`, R`Group $37$ with $63$: $(37+63)+58=100+58=158$.`),
        ],
        ket: b(R`Kết quả là $700$ và $158$.`, R`The results are $700$ and $158$.`),
        checks: [{ expr: "25*7*4", expect: "700" }, { expr: "37+58+63", expect: "158" }],
      },
      mistake: b(R`Dùng cách gom cho cả phép trừ và phép chia: $20-5-3$ không bằng $20-(5-3)$.`, R`Using the grouping trick for subtraction or division too: $20-5-3$ is not $20-(5-3)$.`),
      use: b(R`Nhẩm nhanh tổng tiền khi đi chợ, ví dụ $4$ gói kẹo giá $25$ nghìn đồng là $100$ nghìn đồng.`, R`Adding prices in your head while shopping, for example $4$ packs at $25$ thousand dong each make $100$ thousand dong.`),
      skill: b(R`Nhìn ra cấu trúc của phép tính và chọn cách tính gọn nhất.`, R`Seeing the structure of a calculation and choosing the shortest route.`),
      drill: {
        prompt: b(R`Tính tổng $1+2+3+\dots+20$ theo cách của Gauss.`, R`Add $1+2+3+\dots+20$ the way Gauss did.`),
        answer: b(R`Có $10$ cặp, mỗi cặp bằng $21$, nên tổng là $10\times 21=210$.`, R`There are $10$ pairs that each make $21$, so the total is $10\times 21=210$.`),
        checks: [{ expr: "summation(k, (k, 1, 20))", expect: "210" }, { expr: "10*21", expect: "210" }],
      },
    },
  ],
  5: [
    {
      name: b(R`Tỉ lệ bản đồ`, R`Map scales`),
      easy: b(
        R`Bản đồ là hình vẽ thu nhỏ của mặt đất. Tỉ lệ $1:100\,000$ nghĩa là $1$ cm trên bản đồ ứng với $100\,000$ cm ngoài thực tế, tức $1$ km. Muốn biết đường thật dài bao nhiêu, ta nhân độ dài trên bản đồ với số ở mẫu.`,
        R`A map is a shrunk drawing of the ground. A scale of $1:100\,000$ means $1$ cm on the map stands for $100\,000$ cm in real life, which is $1$ km. To find the real length, multiply the map length by the bottom number.`,
      ),
      story: b(
        R`Hồng Đức bản đồ là bộ bản đồ đất nước được vẽ dưới thời vua Lê Thánh Tông ở thế kỉ mười lăm. Ngày nay bản đồ trên điện thoại vẫn dùng cùng ý tưởng: góc màn hình có một vạch nhỏ cho biết vạch đó dài bao nhiêu mét ngoài thực tế.`,
        R`The Hong Duc maps are a set of maps of the country drawn under King Le Thanh Tong in the fifteenth century. Maps on phones use the same idea today: a small bar in the corner shows how many real metres it stands for.`,
      ),
      spot: b(R`Đề cho tỉ lệ dạng $1:n$ cùng một độ dài trên bản đồ hoặc ngoài thực tế và hỏi độ dài còn lại.`, R`The problem gives a scale $1:n$ and one length, on the map or in real life, and asks for the other.`),
      method: [
        b(R`Từ bản đồ ra thực tế: nhân với $n$. Từ thực tế vào bản đồ: chia cho $n$.`, R`Map to real life: multiply by $n$. Real life to map: divide by $n$.`),
        b(R`Đưa hai độ dài về cùng đơn vị (thường là xăng-ti-mét) trước khi tính, rồi đổi sang mét hoặc ki-lô-mét cho dễ đọc.`, R`Put both lengths in the same unit (usually centimetres) before calculating, then change to metres or kilometres to make it easy to read.`),
      ],
      example: {
        prompt: b(R`Trên bản đồ tỉ lệ $1:500\,000$, quãng đường giữa hai thị xã dài $6$ cm. Quãng đường thật dài bao nhiêu ki-lô-mét?`, R`On a map with scale $1:500\,000$, the road between two towns is $6$ cm long. How many kilometres long is the real road?`),
        steps: [
          b(R`Độ dài thật: $6\times 500\,000=3\,000\,000$ cm.`, R`Real length: $6\times 500\,000=3\,000\,000$ cm.`),
          b(R`Đổi ra ki-lô-mét: $1$ km $=100\,000$ cm, nên $3\,000\,000:100\,000=30$ km.`, R`Change to kilometres: $1$ km $=100\,000$ cm, so $3\,000\,000:100\,000=30$ km.`),
        ],
        ket: b(R`Quãng đường thật dài $30$ km.`, R`The real road is $30$ km long.`),
        checks: [{ expr: "6*500000/100000", expect: "30" }],
      },
      mistake: b(R`Nhân xong để nguyên đơn vị xăng-ti-mét rồi ghi là ki-lô-mét, nên đáp số sai rất xa.`, R`Multiplying and then labelling centimetres as kilometres, giving an answer that is wildly wrong.`),
      use: b(R`Ước lượng quãng đường đi xe đạp đến nhà bà, đọc sơ đồ trường học hoặc vẽ sơ đồ phòng mình theo tỉ lệ.`, R`Estimating a bike ride to grandma's house, reading a school plan or drawing your bedroom to scale.`),
      skill: b(R`Hiểu tỉ số, đổi đơn vị độ dài và đọc bản đồ.`, R`Understanding ratios, converting units of length and reading maps.`),
      drill: {
        prompt: b(R`Bản đồ tỉ lệ $1:1000$. Một sân bóng dài $9$ cm trên bản đồ. Sân thật dài bao nhiêu mét?`, R`A map has scale $1:1000$. A football pitch is $9$ cm long on the map. How many metres long is the real pitch?`),
        answer: b(R`Dài $90$ m, vì $9\times 1000=9000$ cm $=90$ m.`, R`It is $90$ m long, because $9\times 1000=9000$ cm $=90$ m.`),
        checks: [{ expr: "9*1000/100", expect: "90" }],
      },
    },
    {
      name: b(R`Đổi phân số thành số thập phân và ngược lại`, R`Changing fractions to decimals and back`),
      easy: b(
        R`Số thập phân chỉ là phân số có mẫu $10$, $100$, $1000$ viết gọn lại: $0{,}7=\frac{7}{10}$, $0{,}25=\frac{25}{100}$. Muốn đổi phân số ra số thập phân, ta tìm cách đưa mẫu về $10$, $100$, $1000$, hoặc lấy tử chia cho mẫu.`,
        R`A decimal is just a fraction with denominator $10$, $100$ or $1000$ written short: $0.7=\frac{7}{10}$, $0.25=\frac{25}{100}$. To change a fraction to a decimal, make the denominator $10$, $100$ or $1000$, or divide the top by the bottom.`,
      ),
      story: b(
        R`Năm 1585, nhà toán học người Hà Lan Simon Stevin viết cuốn sách nhỏ "Phần mười", chỉ cho thương nhân cách tính với phần mười, phần trăm thay cho các phân số rắc rối. Cách viết số thập phân với dấu phẩy, dấu chấm mà ta dùng ngày nay ra đời dần sau đó.`,
        R`In 1585, the Dutch mathematician Simon Stevin wrote a short book called "The Tenth", showing merchants how to calculate with tenths and hundredths instead of awkward fractions. The decimal point and comma we use today came into use gradually after that.`,
      ),
      spot: b(R`Đề cho một phân số và hỏi số thập phân bằng nó, hoặc ngược lại, hoặc cần so sánh phân số với số thập phân.`, R`The problem gives a fraction and asks for the equal decimal, or the other way round, or asks you to compare a fraction with a decimal.`),
      method: [
        b(R`Phân số sang số thập phân: nhân cả tử và mẫu với cùng một số để mẫu thành $10$, $100$ hoặc $1000$; nếu không được thì chia tử cho mẫu.`, R`Fraction to decimal: multiply top and bottom by the same number to make the denominator $10$, $100$ or $1000$; if that fails, divide the top by the bottom.`),
        b(R`Số thập phân sang phân số: đếm số chữ số sau dấu phẩy để chọn mẫu $10$, $100$, $1000$, rồi rút gọn.`, R`Decimal to fraction: count the digits after the point to pick the denominator $10$, $100$ or $1000$, then simplify.`),
      ],
      example: {
        prompt: b(R`Đổi $\frac{3}{4}$ ra số thập phân và đổi $0{,}35$ ra phân số tối giản.`, R`Change $\frac{3}{4}$ to a decimal and $0.35$ to a fraction in lowest terms.`),
        steps: [
          b(R`Nhân tử và mẫu với $25$: $\frac{3}{4}=\frac{75}{100}=0{,}75$.`, R`Multiply top and bottom by $25$: $\frac{3}{4}=\frac{75}{100}=0.75$.`),
          b(R`Số $0{,}35$ có hai chữ số sau dấu phẩy nên $0{,}35=\frac{35}{100}=\frac{7}{20}$.`, R`The number $0.35$ has two digits after the point, so $0.35=\frac{35}{100}=\frac{7}{20}$.`),
        ],
        ket: b(R`Ta có $\frac{3}{4}=0{,}75$ và $0{,}35=\frac{7}{20}$.`, R`We have $\frac{3}{4}=0.75$ and $0.35=\frac{7}{20}$.`),
        checks: [{ expr: "Rational(3,4)", expect: "Rational(75,100)" }, { expr: "Rational(35,100)", expect: "Rational(7,20)" }],
      },
      mistake: b(R`Viết $\frac{3}{4}$ thành $3{,}4$ hoặc $0{,}34$ vì ghép tử và mẫu lại, thay vì chia tử cho mẫu.`, R`Writing $\frac{3}{4}$ as $3.4$ or $0.34$ by gluing the top and bottom together instead of dividing.`),
      use: b(R`Đọc giá tiền, cân nặng $0{,}5$ kg trên bao bì, hay hiểu "giảm $\frac{1}{4}$" là giảm $25$ phần trăm.`, R`Reading prices, a weight of $0.5$ kg on a packet, or understanding that "$\frac{1}{4}$ off" means $25$ percent off.`),
      skill: b(R`Thấy cùng một lượng có nhiều cách viết và chọn cách tiện nhất.`, R`Seeing that one amount can be written several ways and choosing the handiest.`),
      drill: {
        prompt: b(R`Đổi $\frac{2}{5}$ ra số thập phân.`, R`Change $\frac{2}{5}$ to a decimal.`),
        answer: b(R`Bằng $0{,}4$, vì $\frac{2}{5}=\frac{4}{10}$.`, R`It is $0.4$, because $\frac{2}{5}=\frac{4}{10}$.`),
        checks: [{ expr: "Rational(2,5)", expect: "Rational(4,10)" }],
      },
    },
  ],
};
