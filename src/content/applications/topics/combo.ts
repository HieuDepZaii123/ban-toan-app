import type { Applications } from "../types.ts";

const bank: Applications = {
  "Quy tắc cộng và quy tắc nhân": {
    "Quy tắc cộng": [{
      answer: 18,
      vi: ["Thư viện trưng bày 11 cuốn truyện và 7 cuốn sách khoa học, mỗi cuốn một tựa khác nhau. Mai chọn đúng một cuốn để mượn. Có bao nhiêu cách chọn?", "Mai có thể chọn sách từ một trong hai nhóm tách biệt.", "Mỗi cuốn cho một cách chọn. Hai nhóm không trùng nhau nên có 11 + 7 = 18 cách."],
      en: ["A library displays 11 novels and 7 science books, all with different titles. How many ways can Mai choose one book to borrow?", "Mai can pick from either of two disjoint groups.", "Each book gives one choice. The groups do not overlap, so there are 11 + 7 = 18 choices."],
    }, {
      answer: 21,
      vi: ["Hội chợ có 8 quầy đồ ăn, 6 quầy nước và 7 quầy sách riêng biệt. Có bao nhiêu cách chọn một quầy ghé đầu tiên?", "Mỗi quầy chỉ thuộc một nhóm.", "Cộng ba nhóm rời nhau được 8 + 6 + 7 = 21 cách."],
      en: ["A fair has 8 food stalls, 6 drink stalls and 7 book stalls, all distinct. How many choices are there for the first stall to visit?", "Each stall belongs to one group.", "Add the disjoint counts to get 8 + 6 + 7 = 21 choices."],
    }],
    "Quy tắc nhân": [{
      answer: 60,
      vi: ["Một xưởng in cho chọn 5 màu áo, 3 kiểu chữ và 4 hình in. Mỗi áo dùng một lựa chọn của mỗi loại. Có bao nhiêu mẫu áo nếu mọi cách kết hợp đều được phép?", "Với mỗi màu, đếm số cách ghép kiểu chữ với hình in.", "Mỗi màu có 3 × 4 = 12 cách phối. Cả 5 màu cho 5 × 12 = 60 mẫu."],
      en: ["A print shop offers 5 shirt colors, 3 fonts and 4 graphics. How many designs are possible if each shirt uses one of each and all combinations are allowed?", "For each color, count the ways to pair a font with a graphic.", "Each color allows 3 × 4 = 12 combinations. All 5 colors give 5 × 12 = 60 designs."],
    }, {
      answer: 6,
      vi: ["Mỗi suất trưa gồm một món chính, một món phụ và một đồ uống. Với 4 món phụ và 3 đồ uống, quán có 72 cách kết hợp tự do. Có mấy món chính?", "Đếm số suất ứng với một món chính.", "Mỗi món chính cho 4 × 3 = 12 suất khác nhau nên có 72/12 = 6 món chính."],
      en: ["A lunch has one main, one side and one drink. With 4 sides and 3 drinks there are 72 unrestricted combinations. How many mains are there?", "Count lunches per main.", "Each main gives 4 × 3 = 12 lunches, so there are 72/12 = 6 mains."],
    }],
    "Nhận ra cộng hay nhân": [{
      answer: 10,
      vi: ["Từ A đến C có 4 tuyến đi thẳng. Nếu đi qua B, có 2 tuyến từ A đến B và 3 tuyến từ B đến C. Có bao nhiêu cách đi thẳng hoặc qua B?", "Đếm các hành trình qua B trước, rồi gộp với các tuyến thẳng.", "Qua B có 2 × 3 = 6 cách ghép hai chặng. Thêm 4 tuyến thẳng được 6 + 4 = 10 cách."],
      en: ["There are 4 direct routes from A to C. Going via B gives 2 routes from A to B and 3 from B to C. How many journeys go directly or via B?", "Count journeys via B first, then include the direct routes.", "The two legs via B give 2 × 3 = 6 combinations. Adding 4 direct routes gives 6 + 4 = 10 journeys."],
    }, {
      answer: 36,
      vi: ["Khách chọn một trong 3 loại trà hoặc 6 loại cà phê, rồi chọn một trong 4 cỡ ly. Có bao nhiêu cách gọi một ly?", "Chọn loại trước, cỡ sau.", "Có 3 + 6 = 9 loại đồ uống. Mỗi loại có 4 cỡ nên có 9 × 4 = 36 cách."],
      en: ["A customer picks one of 3 teas or 6 coffees, then one of 4 cup sizes. How many ways can they order one drink?", "Pick the drink before the size.", "There are 3 + 6 = 9 drinks. Each has 4 sizes, giving 9 × 4 = 36 orders."],
    }],
    "Đếm có điều kiện": [{
      answer: 30,
      vi: ["Từ các chữ số 0, 1, 2, 3, 4 lập được bao nhiêu số chẵn có ba chữ số khác nhau?", "Tách trường hợp tận cùng bằng 0 và tận cùng bằng 2 hoặc 4. Chữ số hàng trăm phải khác 0.", "Tận cùng bằng 0 có 4 × 3 = 12 số. Tận cùng bằng 2 hoặc 4 có 2 × 3 × 3 = 18 số vì hàng trăm còn 3 cách chọn. Tổng là 30 số."],
      en: ["How many even three-digit numbers with distinct digits can be made from 0, 1, 2, 3 and 4?", "Separate numbers ending in 0 from those ending in 2 or 4. The hundreds digit cannot be 0.", "An ending of 0 gives 4 × 3 = 12 numbers. Endings of 2 or 4 give 2 × 3 × 3 = 18 numbers since 3 choices remain for the hundreds digit. The total is 30."],
    }, {
      answer: 36,
      vi: ["Một lá cờ có ba sọc ngang. Dùng 4 màu, mỗi sọc một màu, hai sọc kề nhau phải khác màu. Hai sọc ngoài có thể cùng màu. Có bao nhiêu mẫu cờ?", "Mỗi sọc sau chỉ cần tránh màu ngay phía trên.", "Sọc đầu có 4 cách chọn. Hai sọc sau mỗi sọc có 3 cách nên có 4 × 3 × 3 = 36 mẫu."],
      en: ["A flag has three horizontal stripes in a palette of 4 colors. Adjacent stripes must differ, but the outer stripes may match. How many designs are possible?", "Each later stripe avoids just the color above it.", "The first stripe has 4 choices and each later one has 3, giving 4 × 3 × 3 = 36 designs."],
    }],
    "Đếm phần bù": [{
      answer: 15,
      vi: ["Bốn đèn sân khấu có công tắc riêng. Có bao nhiêu cách bật tắt sao cho ít nhất một đèn sáng?", "Đếm cả các trạng thái không có đèn nào sáng rồi loại chúng đi.", "Mỗi đèn có 2 trạng thái nên có $2^4=16$ cách. Chỉ một cách tắt hết đèn, còn 16 − 1 = 15 cách."],
      en: ["Four stage lights have separate switches. How many settings leave at least one light on?", "Count all settings, then remove those with no lights on.", "Each light has 2 states, giving $2^4=16$ settings. Exactly one turns every light off, leaving 16 − 1 = 15."],
    }, {
      answer: 64,
      vi: ["Trong 10 người có 2 người biết sơ cứu. Chọn đội 3 người, có bao nhiêu đội có ít nhất một người biết sơ cứu?", "Loại các đội chỉ gồm người chưa biết sơ cứu.", "Có $\\binom{10}{3}=120$ đội, trong đó $\\binom{8}{3}=56$ đội không đạt. Còn 120 − 56 = 64 đội."],
      en: ["Of 10 people, 2 know first aid. How many teams of 3 include at least one of them?", "Exclude teams with no first-aid training.", "Of $\\binom{10}{3}=120$ teams, $\\binom{8}{3}=56$ have no trained member. That leaves 120 − 56 = 64 teams."],
    }],
  },
  "Hoán vị, chỉnh hợp và tổ hợp": {
    "Giai thừa": [{
      answer: 56,
      vi: ["Ban tổ chức tăng số tiết mục khác nhau từ 6 lên 8. Nếu biểu diễn mỗi tiết mục đúng một lần, số cách sắp xếp chương trình tăng gấp mấy lần?", "Viết số cách xếp mỗi chương trình dưới dạng giai thừa rồi lấy tỉ số.", "Hai chương trình có lần lượt $6!$ và $8!$ cách xếp. Tỉ số là $8!/6!=8\\cdot7=56$."],
      en: ["A show expands from 6 distinct acts to 8. Each act appears once. By what factor does the number of possible running orders grow?", "Express each count as a factorial and take their ratio.", "The counts are $6!$ and $8!$. Their ratio is $8!/6!=8\\cdot7=56$."],
    }, {
      answer: 6,
      vi: ["Có n cuốn sách khác nhau. Thêm một cuốn mới thì số cách xếp thành hàng tăng gấp 7 lần. Ban đầu có bao nhiêu cuốn?", "Rút gọn tỉ số hai giai thừa liên tiếp.", "Ta có $(n+1)!/n!=n+1=7$, nên n = 6."],
      en: ["There are n distinct books. Adding one new book multiplies the number of shelf orders by 7. How many books were there originally?", "Simplify the ratio of consecutive factorials.", "Since $(n+1)!/n!=n+1=7$, we get n = 6."],
    }],
    "Hoán vị": [{
      answer: 120,
      vi: ["Sáu bạn đứng thành một hàng ngang để chụp ảnh. Nếu An phải đứng ngoài cùng bên trái thì có bao nhiêu cách xếp?", "Cố định vị trí của An rồi hoán vị những bạn còn lại.", "Sau khi xếp An, 5 bạn đổi chỗ tự do trên 5 vị trí. Có $5!=120$ cách."],
      en: ["Six friends line up for a photo. How many arrangements put An on the far left?", "Fix An’s position and permute the other friends.", "With An fixed, 5 friends can fill the remaining 5 places in $5!=120$ ways."],
    }, {
      answer: 48,
      vi: ["Năm bức tranh khác nhau treo thành hàng. Hai bức phong cảnh phải ở cạnh nhau. Có bao nhiêu cách treo?", "Gộp hai bức phong cảnh thành một khối.", "Xếp 4 khối theo 4! cách và đổi chỗ hai tranh trong khối theo 2 cách. Có 24 × 2 = 48 cách."],
      en: ["Five distinct paintings hang in a row. Two landscapes must be adjacent. How many arrangements are possible?", "Treat the landscapes as a block.", "Arrange 4 units in 4! ways and order the landscapes in 2 ways. This gives 24 × 2 = 48 arrangements."],
    }],
    "Chỉnh hợp": [{
      answer: 504,
      vi: ["Chín vận động viên vào chung kết. Nếu không có ai đồng hạng thì có bao nhiêu cách trao ba huy chương vàng, bạc, đồng?", "Chọn người nhận từng huy chương theo thứ tự, mỗi người chỉ được nhận một lần.", "Có 9 cách trao vàng, 8 cách trao bạc và 7 cách trao đồng. Vậy $A_9^3=9\\cdot8\\cdot7=504$."],
      en: ["Nine athletes reach a final. With no ties, how many ways can the gold, silver and bronze medals be awarded?", "Choose the medalists in order, using each athlete at most once.", "There are 9 choices for gold, 8 for silver and 7 for bronze, giving $9\\cdot8\\cdot7=504$ outcomes."],
    }, {
      answer: 840,
      vi: ["Một mã gồm 4 chữ cái khác nhau lấy từ A đến G. Có thể tạo bao nhiêu mã nếu thứ tự có ý nghĩa?", "Mỗi chữ đã dùng làm giảm số lựa chọn kế tiếp.", "Bốn vị trí có lần lượt 7, 6, 5, 4 cách điền. Tích là 840 mã."],
      en: ["A code uses 4 distinct letters from A through G. How many ordered codes are possible?", "Each used letter reduces the next count.", "The four slots have 7, 6, 5 and 4 choices. Their product is 840 codes."],
    }],
    "Tổ hợp": [{
      answer: 56,
      vi: ["Một nhóm nhạc chọn 3 trong 8 bài hát để thu âm. Nếu chỉ quan tâm đến các bài được chọn, có bao nhiêu bộ ba khác nhau?", "Đổi thứ tự thu âm có làm thay đổi bộ ba đã chọn không?", "Mỗi bộ ba được đếm một lần nên có $C_8^3=(8\\cdot7\\cdot6)/(3\\cdot2\\cdot1)=56$ bộ."],
      en: ["A band selects 3 of 8 songs to record. How many different sets of three songs can it choose if recording order is irrelevant?", "Would changing the recording order change the set?", "Count each set once. There are $\\binom{8}{3}=(8\\cdot7\\cdot6)/(3\\cdot2\\cdot1)=56$ sets."],
    }, {
      answer: 45,
      vi: ["Mười đội thi đấu vòng tròn, mỗi cặp gặp nhau đúng một lần. Có bao nhiêu trận?", "Một trận tương ứng với một cặp không xét thứ tự.", "Mỗi đội gặp 9 đối thủ. Chia đôi để tránh đếm lặp được 10 × 9/2 = 45 trận."],
      en: ["Ten teams play a round robin, meeting each other once. How many matches are played?", "A match is an unordered pair.", "Each team has 9 opponents. Divide by two to avoid double counting, giving 10 × 9/2 = 45 matches."],
    }],
    "Tính chất của tổ hợp": [{
      answer: 91,
      vi: ["Triển lãm có chỗ treo 12 trong 14 bức tranh. Dùng tính đối xứng của tổ hợp để tính số cách chọn tranh, bỏ qua vị trí treo.", "Mỗi bộ tranh được chọn xác định duy nhất những bức còn lại.", "Chọn 12 bức tương đương với chọn 2 bức để lại. Vậy $C_{14}^{12}=C_{14}^{2}=14\\cdot13/2=91$."],
      en: ["A gallery has room for 12 of 14 paintings. Use symmetry of binomial coefficients to count selections, ignoring placement.", "Each selection uniquely determines which paintings are left out.", "Choosing 12 paintings is equivalent to leaving out 2. Hence $\\binom{14}{12}=\\binom{14}{2}=14\\cdot13/2=91$."],
    }, {
      answer: 70,
      vi: ["Lan là một trong 8 ứng viên. Chọn nhóm 4 người. Dùng công thức Pascal tính số nhóm có thể lập.", "Chia theo việc có chọn Lan hay không.", "Có $\\binom{7}{3}+\\binom{7}{4}=35+35=70$ nhóm."],
      en: ["Lan is one of 8 candidates for a group of 4. Use Pascal’s identity to count the possible groups.", "Split by whether Lan is chosen.", "There are $\\binom{7}{3}+\\binom{7}{4}=35+35=70$ groups."],
    }],
    "Chỉnh hợp hay tổ hợp": [{
      answer: 21,
      vi: ["Trong một nhóm 7 bạn, số cách chọn một lớp trưởng và một lớp phó nhiều hơn số cách chọn hai đại diện ngang quyền bao nhiêu cách? Hai vị trí phải do hai bạn khác nhau đảm nhiệm.", "Thử đổi chỗ hai bạn đã chọn trong từng trường hợp.", "Hai chức vụ có $A_7^2=42$ cách phân công. Hai đại diện ngang quyền có $C_7^2=21$ cách chọn. Hiệu là 42 − 21 = 21 cách."],
      en: ["Among 7 students, how many more ways are there to choose a president and a deputy than to select two equal representatives? Each pair must consist of different students.", "Consider whether swapping the two students changes the outcome in each case.", "Distinct roles give $7\\cdot6=42$ assignments. Equal roles give $\\binom{7}{2}=21$ pairs. The difference is 42 − 21 = 21."],
    }, {
      answer: 6,
      vi: ["Một ban giám khảo chọn 3 ảnh từ 12 ảnh. Nếu còn phải xếp hạng nhất, nhì, ba thì số kết quả tăng gấp mấy lần so với chỉ chọn ảnh?", "Giữ nguyên bộ ba và đếm cách trao hạng.", "Mỗi bộ ba có 3! = 6 thứ tự nên số kết quả tăng gấp 6 lần."],
      en: ["Judges select 3 of 12 photos. By what factor does the number of outcomes grow if they also rank them first, second and third?", "Keep the selected trio fixed.", "Each trio admits 3! = 6 rankings, so the factor is 6."],
    }],
  },
  "Nhị thức Newton": {
    "Khai triển": [{
      answer: 18,
      vi: ["Khai triển $(x+y)^3$. Khi $x=2$ và $y=1$, tổng các số hạng chứa đồng thời cả x và y bằng bao nhiêu?", "Viết bốn số hạng của khai triển rồi giữ những số hạng có cả hai biến.", "Ta có $(x+y)^3=x^3+3x^2y+3xy^2+y^3$. Hai số hạng giữa có tổng $3\\cdot4\\cdot1+3\\cdot2\\cdot1=18$."],
      en: ["Expand $(x+y)^3$. At $x=2$ and $y=1$, what is the sum of the terms containing both x and y?", "Write out all four terms and keep those with both variables.", "The expansion is $x^3+3x^2y+3xy^2+y^3$. The two middle terms add to $3\\cdot4\\cdot1+3\\cdot2\\cdot1=18$."],
    }, {
      answer: 20,
      vi: ["Một sân vuông cạnh x mét được tăng mỗi chiều thêm 2 m. Khai triển $(x+2)^2$ để tính phần diện tích tăng thêm theo m² khi x = 4.", "Trừ diện tích cũ khỏi biểu thức đã khai triển.", "Diện tích mới là $x^2+4x+4$. Phần tăng là 4 × 4 + 4 = 20 m²."],
      en: ["Both dimensions of a square yard of side x meters increase by 2 m. Expand $(x+2)^2$ to find the added area in m² when x = 4.", "Subtract the original area after expanding.", "The new area is $x^2+4x+4$. The increase is 4 × 4 + 4 = 20 m²."],
    }],
    "Số hạng tổng quát": [{
      answer: -720,
      vi: ["Xếp các số hạng của $(x-2)^5$ theo lũy thừa giảm dần của x. Số hạng thứ tư có giá trị bao nhiêu khi $x=3$?", "Số hạng thứ nhất ứng với $k=0$. Hãy tìm k của số hạng thứ tư.", "Với $k=3$ ta có $T_4=C_5^3x^2(-2)^3$. Thay $x=3$ được $10\\cdot9\\cdot(-8)=-720$."],
      en: ["Order the terms of $(x-2)^5$ by decreasing powers of x. What is the value of the fourth term at $x=3$?", "The first term has $k=0$. Find k for the fourth term.", "Using $k=3$ gives $T_4=\\binom{5}{3}x^2(-2)^3$. At $x=3$ this is $10\\cdot9\\cdot(-8)=-720$."],
    }, {
      answer: 5,
      vi: ["Trong khai triển $(x^2+3)^6$ theo lũy thừa giảm dần của x, số hạng chứa $x^4$ đứng thứ mấy, tính từ 1?", "Nếu chọn 3 từ k thừa số thì số mũ của x là bao nhiêu?", "Số mũ là 2(6 − k) = 4 nên k = 4. Số hạng đứng thứ k + 1 = 5."],
      en: ["In $(x^2+3)^6$ in descending powers of x, what is the position of the term containing $x^4$, starting at 1?", "Find the exponent when 3 is chosen k times.", "The exponent is 2(6 − k) = 4, so k = 4. The position is k + 1 = 5."],
    }],
    "Tổng hệ số": [{
      answer: 64,
      vi: ["Không cần khai triển hết, hãy tính tổng các hệ số của đa thức $(3x-1)^6$.", "Chọn giá trị của x sao cho mọi lũy thừa của x đều bằng 1.", "Thay $x=1$ để chỉ còn tổng các hệ số. Ta được $(3\\cdot1-1)^6=2^6=64$."],
      en: ["Find the sum of all coefficients of $(3x-1)^6$ without expanding it fully.", "Choose x so that every power of x equals 1.", "Setting $x=1$ leaves the sum of the coefficients, which is $(3\\cdot1-1)^6=2^6=64$."],
    }, {
      answer: 211,
      vi: ["Đa thức $(2+x)^5$ có tổng các hệ số của các số hạng chứa x bằng bao nhiêu?", "Từ tổng mọi hệ số, loại hệ số tự do.", "Thay x = 1 được 243. Trừ số hạng tự do $2^5=32$ được 211."],
      en: ["What is the sum of the coefficients of all nonconstant terms of $(2+x)^5$?", "Remove the constant from the sum of all coefficients.", "At x = 1 the value is 243. Subtract the constant $2^5=32$ to get 211."],
    }],
    "Tam giác Pascal": [{
      answer: 35,
      vi: ["Một hàng của tam giác Pascal là 1, 6, 15, 20, 15, 6, 1. Số thứ tư từ trái sang ở hàng kế tiếp bằng bao nhiêu?", "Hai số nằm ngay phía trên nó đứng ở vị trí thứ ba và thứ tư của hàng đã cho.", "Cộng hai số ở phía trên được 15 + 20 = 35."],
      en: ["A row of Pascal’s triangle is 1, 6, 15, 20, 15, 6, 1. What is the fourth entry from the left in the next row?", "The two entries above it are the third and fourth entries of the given row.", "Adding the two entries above gives 15 + 20 = 35."],
    }, {
      answer: 21,
      vi: ["Hai số kề nhau trong một hàng của tam giác Pascal tạo ra số 56 ngay dưới chúng. Nếu số bên phải bằng 35, số bên trái bằng bao nhiêu?", "Viết phép cộng tạo số ở hàng dưới.", "Số bên trái cộng 35 bằng 56 nên số cần tìm là 56 − 35 = 21."],
      en: ["Two neighbors in a Pascal triangle row produce 56 directly below. If the right neighbor is 35, what is the left one?", "Write the sum producing the lower entry.", "The left entry plus 35 equals 56, so it is 56 − 35 = 21."],
    }],
    "Tìm hệ số của một lũy thừa": [{
      answer: 80,
      vi: ["Trong khai triển $(2x^2-1)^5$, hệ số của $x^6$ là bao nhiêu?", "Nếu chọn thừa số −1 ở k ngoặc thì số mũ của x là $2(5-k)$.", "Giải $2(5-k)=6$ được $k=2$. Hệ số là $C_5^2\\cdot2^3(-1)^2=10\\cdot8=80$."],
      en: ["What is the coefficient of $x^6$ in $(2x^2-1)^5$?", "Choosing −1 from k factors leaves an exponent of $2(5-k)$ on x.", "Solving $2(5-k)=6$ gives $k=2$. The coefficient is $\\binom{5}{2}\\cdot2^3(-1)^2=10\\cdot8=80$."],
    }, {
      answer: 32,
      vi: ["Tìm hệ số của $x^2$ trong $(1+x)(1+2x)^4$.", "Cả 1 và x trong ngoặc đầu đều góp phần.", "Hệ số là $\\binom{4}{2}2^2+\\binom{4}{1}2=24+8=32$."],
      en: ["Find the coefficient of $x^2$ in $(1+x)(1+2x)^4$.", "Both 1 and x from the first factor contribute.", "The coefficient is $\\binom{4}{2}2^2+\\binom{4}{1}2=24+8=32$."],
    }],
  },
  "Số đo trung tâm của dữ liệu": {
    "Số trung bình": [{
      answer: 12,
      vi: ["Bốn ngày đầu, một quầy bán lần lượt 8, 9, 11 và 10 vé. Ngày thứ năm cần bán bao nhiêu vé để trung bình cả 5 ngày là 10 vé mỗi ngày?", "Từ mức trung bình cần đạt, tính tổng số vé của cả 5 ngày.", "Cần bán 5 × 10 = 50 vé. Bốn ngày đầu bán được 8 + 9 + 11 + 10 = 38 vé nên ngày cuối cần 50 − 38 = 12 vé."],
      en: ["A booth sells 8, 9, 11 and 10 tickets over four days. How many must it sell on day five to average 10 tickets per day across all five days?", "Use the target mean to find the required five-day total.", "The target is 5 × 10 = 50 tickets. The first four days account for 8 + 9 + 11 + 10 = 38, leaving 50 − 38 = 12 tickets."],
    }, {
      answer: 14,
      vi: ["Tám ngày thường quán bán trung bình 11 bánh mỗi ngày, bốn ngày lễ bán trung bình 20 bánh mỗi ngày. Tính số bánh trung bình mỗi ngày trong 12 ngày.", "Tính tổng số bánh từng đợt.", "Tổng là 8 × 11 + 4 × 20 = 168 bánh. Chia 12 được 14 bánh mỗi ngày."],
      en: ["A shop averages 11 cakes daily for 8 regular days and 20 daily for 4 holidays. What is the daily average over all 12 days?", "Find each period’s total.", "The total is 8 × 11 + 4 × 20 = 168 cakes. Divide by 12 to get 14 cakes per day."],
    }],
    "Trung vị và mốt": [{
      answer: 3,
      vi: ["Sáu lượt chờ xe mất 5, 11, 7, 5, 9 và 12 phút. Trung vị lớn hơn mốt bao nhiêu phút?", "Sắp xếp thời gian chờ, tìm cặp số ở giữa và giá trị lặp lại nhiều nhất.", "Dãy tăng dần là 5, 5, 7, 9, 11, 12. Trung vị là (7 + 9)/2 = 8 và mốt là 5. Hiệu là 8 − 5 = 3 phút."],
      en: ["Six bus waits last 5, 11, 7, 5, 9 and 12 minutes. By how many minutes does the median exceed the mode?", "Sort the waits, then identify the middle pair and the most frequent value.", "The sorted waits are 5, 5, 7, 9, 11, 12. The median is (7 + 9)/2 = 8 and the mode is 5. The difference is 8 − 5 = 3 minutes."],
    }, {
      answer: 8,
      vi: ["Sáu điểm đã xếp theo thứ tự không giảm là 2, 2, 4, 8, 9, 10. Nếu bỏ một điểm bằng mốt thì trung vị mới bằng bao nhiêu?", "Xóa một lần xuất hiện của giá trị phổ biến nhất.", "Mốt là 2. Dãy còn 2, 4, 8, 9, 10 nên trung vị là 8."],
      en: ["Six sorted scores are 2, 2, 4, 8, 9, 10. If one occurrence of the mode is removed, what is the new median?", "Remove one copy of the most frequent score.", "The mode is 2. The remaining scores are 2, 4, 8, 9, 10, so the median is 8."],
    }],
    "Giá trị ngoại lai": [{
      answer: 1,
      choices: { vi: ["Trung bình 18 triệu đồng", "Trung vị 8 triệu đồng", "Giá cao nhất 60 triệu đồng"], en: ["Mean of 18 million đồng", "Median of 8 million đồng", "Maximum of 60 million đồng"] },
      vi: ["Năm căn hộ có giá thuê mỗi tháng là 6, 7, 8, 9 và 60 triệu đồng. Muốn mô tả mức giá điển hình mà ít chịu ảnh hưởng của căn đắt nhất, em chọn số nào?", "Xem số nào vẫn giữ nguyên khi giá 60 triệu tăng gấp đôi.", "Trung vị là 8 triệu đồng và không đổi khi giá lớn nhất tăng. Giá 60 triệu đã kéo trung bình lên 18 triệu đồng."],
      en: ["Five apartments rent for 6, 7, 8, 9 and 60 million đồng per month. Which figure best represents typical rent while limiting the influence of the most expensive apartment?", "Which figure stays the same if the highest rent doubles?", "The median is 8 million đồng and stays fixed when the highest rent rises. The 60 million rent pulls the mean up to 18 million."],
    }, {
      answer: 17,
      vi: ["Bốn lần in mất 9, 10, 11, 10 giây. Lần thứ năm mất 95 giây vì kẹt giấy. Lần bất thường làm trung bình tăng bao nhiêu giây?", "So sánh trung bình của 4 và 5 lần.", "Trước đó trung bình là 40/4 = 10 giây. Sau đó là 135/5 = 27 giây, tăng 17 giây."],
      en: ["Four print jobs take 9, 10, 11 and 10 seconds. A jam makes the fifth take 95 seconds. By how many seconds does this outlier raise the mean?", "Compare the four-job and five-job means.", "The mean goes from 40/4 = 10 to 135/5 = 27 seconds, an increase of 17."],
    }],
  },
  "Số đo độ phân tán": {
    "Khoảng biến thiên và tứ phân vị": [{
      answer: 16,
      vi: ["Điểm thấp nhất là 6 và cao nhất là 32. Biết $Q_1=12$ và $Q_3=22$, khoảng biến thiên lớn hơn khoảng tứ phân vị bao nhiêu điểm?", "Tính độ rộng của toàn bộ mẫu và độ rộng của nửa giữa mẫu.", "Khoảng biến thiên là 32 − 6 = 26. Khoảng tứ phân vị là 22 − 12 = 10. Hiệu là 26 − 10 = 16 điểm."],
      en: ["Scores run from 6 to 32 with $Q_1=12$ and $Q_3=22$. By how many points does the range exceed the interquartile range?", "Find the widths of the full sample and its middle half.", "The range is 32 − 6 = 26. The interquartile range is 22 − 12 = 10. The difference is 26 − 10 = 16 points."],
    }, {
      answer: 40,
      vi: ["Số đo nhỏ nhất là 4, lớn nhất là 24, hai tứ phân vị ngoài là 11 và 19. Khoảng tứ phân vị bằng bao nhiêu phần trăm khoảng biến thiên?", "Lấy độ rộng phần giữa chia độ rộng toàn mẫu.", "Tỉ lệ là (19 − 11)/(24 − 4) = 8/20 = 40%."],
      en: ["The minimum is 4, the maximum is 24 and the outer quartiles are 11 and 19. What percentage of the range is the interquartile range?", "Divide the middle spread by the full spread.", "The ratio is (19 − 11)/(24 − 4) = 8/20 = 40%."],
    }],
    "Cách tìm tứ phân vị": [{
      answer: 15,
      vi: ["Số trang Linh đọc trong 9 ngày lần lượt là 8, 20, 5, 16, 11, 14, 4, 10, 12. Tìm $Q_3$ bằng cách bỏ trung vị khi chia mẫu thành hai nửa.", "Sắp xếp dãy, bỏ số thứ năm rồi tìm trung vị của bốn số lớn nhất.", "Dãy tăng dần là 4, 5, 8, 10, 11, 12, 14, 16, 20. Nửa trên là 12, 14, 16, 20 nên $Q_3=(14+16)/2=15$."],
      en: ["Linh reads 8, 20, 5, 16, 11, 14, 4, 10 and 12 pages on nine days. Find $Q_3$ by excluding the median when splitting the sample.", "Sort the values, omit the fifth and find the median of the four largest values.", "The sorted data are 4, 5, 8, 10, 11, 12, 14, 16, 20. The upper half is 12, 14, 16, 20, so $Q_3=(14+16)/2=15$."],
    }, {
      answer: 7,
      vi: ["Dãy đã xếp tăng là 2, 5, x, 9, 10, 11, 14, 16. Nếu $Q_1=6$ là trung vị của nửa dưới thì x bằng bao nhiêu?", "Hai số giữa của nửa dưới là 5 và x.", "Từ (5 + x)/2 = 6 suy ra x = 12 − 5 = 7."],
      en: ["The sorted data are 2, 5, x, 9, 10, 11, 14, 16. If the lower-half median $Q_1$ is 6, what is x?", "The middle pair of the lower half is 5 and x.", "From (5 + x)/2 = 6 we get x = 12 − 5 = 7."],
    }],
    "Phương sai và độ lệch chuẩn": [{
      answer: 3,
      vi: ["Bốn túi đựng lần lượt 4, 4, 10 và 10 viên bi. Tính độ lệch chuẩn của số bi mỗi túi, dùng mẫu số 4 khi tính phương sai.", "Tìm trung bình, tính trung bình các bình phương độ lệch rồi lấy căn bậc hai.", "Trung bình là 7. Mỗi độ lệch có bình phương bằng 9 nên phương sai là 9 và độ lệch chuẩn là $\\sqrt{9}=3$ viên."],
      en: ["Four bags hold 4, 4, 10 and 10 marbles. Find the standard deviation of the counts, dividing by 4 for the variance.", "Find the mean, average the squared deviations and take the square root.", "The mean is 7. Every squared deviation is 9, so the variance is 9 and the standard deviation is $\\sqrt{9}=3$ marbles."],
    }, {
      answer: 80,
      vi: ["Năm số đo có độ lệch chuẩn 4 mm khi tính phương sai với mẫu số 5. Tổng bình phương độ lệch khỏi trung bình bằng bao nhiêu mm²?", "Bình phương độ lệch chuẩn trước.", "Phương sai là 16 mm² nên tổng bình phương độ lệch là 5 × 16 = 80 mm²."],
      en: ["Five readings have a standard deviation of 4 mm using variance divisor 5. What is the sum of squared deviations from the mean in mm²?", "Square the standard deviation first.", "The variance is 16 mm², so the sum of squares is 5 × 16 = 80 mm²."],
    }],
    "Khi biến đổi dữ liệu": [{
      answer: 36,
      vi: ["Điểm gốc x có phương sai 4. Giáo viên đổi từng điểm thành $y=3x+5$. Phương sai mới bằng bao nhiêu?", "Xét tác động riêng của phép nhân và phép cộng lên các độ lệch so với trung bình.", "Nhân điểm với 3 làm phương sai nhân với $3^2$. Cộng 5 giữ nguyên độ lệch. Phương sai mới là $9\\cdot4=36$."],
      en: ["Raw scores x have variance 4. A teacher converts each score to $y=3x+5$. What is the new variance?", "Consider separately how scaling and shifting affect deviations from the mean.", "Tripling scores multiplies the variance by $3^2$. Adding 5 leaves deviations unchanged. The new variance is $9\\cdot4=36$."],
    }, {
      answer: 3,
      vi: ["Máy quy đổi số đo x thành y = 80 − 4x. Biết độ lệch chuẩn của y là 12, tìm độ lệch chuẩn của x.", "Hằng số cộng không làm thay đổi độ phân tán.", "Độ lệch chuẩn nhân với |−4| = 4 nên giá trị gốc là 12/4 = 3."],
      en: ["A device converts x to y = 80 − 4x. If y has standard deviation 12, what is the standard deviation of x?", "Adding a constant leaves the spread unchanged.", "The standard deviation scales by |−4| = 4, so the original is 12/4 = 3."],
    }],
    "Nhận ra giá trị bất thường": [{
      answer: 2,
      vi: ["Một mẫu có $Q_1=10$ và $Q_3=14$. Trong bốn giá trị 3, 4, 20, 21 có bao nhiêu giá trị bất thường theo quy tắc 1,5 lần khoảng tứ phân vị?", "Tìm cả hai ngưỡng. Giá trị đúng bằng ngưỡng vẫn nằm trong khoảng cho phép.", "Khoảng tứ phân vị là 4 nên hai ngưỡng là 10 − 6 = 4 và 14 + 6 = 20. Chỉ 3 và 21 nằm ngoài, tức 2 giá trị."],
      en: ["A sample has $Q_1=10$ and $Q_3=14$. How many of 3, 4, 20 and 21 are outliers under the 1.5 IQR rule?", "Find both fences. A value exactly on a fence is still within bounds.", "The IQR is 4, giving fences of 10 − 6 = 4 and 14 + 6 = 20. Only 3 and 21 fall outside, so there are 2 outliers."],
    }, {
      answer: 31,
      vi: ["Thời gian chờ có $Q_1=18$ và $Q_3=23$ phút. Theo quy tắc 1,5 lần khoảng tứ phân vị, số phút nguyên nhỏ nhất bị xem là cao bất thường là bao nhiêu?", "Tìm ngưỡng trên rồi lấy số nguyên đầu tiên vượt ngưỡng.", "Ngưỡng trên là 23 + 1,5 × 5 = 30,5 phút. Số nguyên đầu tiên vượt ngưỡng là 31."],
      en: ["Wait times have $Q_1=18$ and $Q_3=23$ minutes. By the 1.5 IQR rule, what is the smallest whole number of minutes classed as a high outlier?", "Find the first integer above the upper fence.", "The upper fence is 23 + 1.5 × 5 = 30.5 minutes. The next integer is 31."],
    }],
  },
};

export default bank;
