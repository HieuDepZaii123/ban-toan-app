import type { GradeBook } from "./types.ts";
import { bai, buoc, chuong, luyen, vd } from "./types.ts";

const R = String.raw;

export const lop03: GradeBook = {
  grade: 3,
  band: "tieu-hoc",
  title: "Số đến 100 000, nhân, một phần mấy, đo lường và hình tròn.",
  titleEn: "Numbers to 100 000, multiplication, unit fractions, measurement and circles.",
  chapters: [
    chuong("so-100000", "Các số đến 100 000", [
      bai(
        "doc-100000",
        "Đọc và viết số đến 100 000",
        R`Số $100\,000$ là mười chục nghìn. Số có nhiều chữ số gồm hàng chục nghìn, nghìn, trăm, chục và đơn vị.`,
        [vd(
          R`Viết số gồm $4$ chục nghìn, $5$ nghìn, $3$ chục và $2$ đơn vị.`,
          [
            buoc(R`Bốn chục nghìn là $40\,000$, năm nghìn là $5\,000$.`, "Mỗi hàng có giá trị riêng. Hàng trăm không có chữ số thì viết $0$."),
            buoc(R`Cộng $40\,000+5\,000+30+2=45\,032$.`, "Ghép các hàng được số nằm trong phạm vi $100\\,000$."),
          ],
          R`Số cần viết là $45\,032$.`,
          [{ expr: "4*10000+5*1000+30+2", expect: "45032" }],
        )],
        [
          luyen(R`Ba chục nghìn bằng bao nhiêu?`, R`Ba chục nghìn bằng $30\,000$.`, [{ expr: "3*10000", expect: "30000" }], "Mỗi chục nghìn là $10\\,000$. Ba lần số đó là $30\\,000$."),
          luyen(R`Tính $60\,000+4\,000$.`, R`Tổng bằng $64\,000$.`, [{ expr: "60000+4000", expect: "64000" }], "Sáu chục nghìn thêm bốn nghìn. Các hàng còn lại là $0$."),
          luyen(R`Số $100\,000$ hơn $99\,999$ bao nhiêu đơn vị?`, R`Hơn $1$ đơn vị.`, [{ expr: "100000-99999", expect: "1" }], "Số đứng ngay sau $99\\,999$ trong phạm vi đã học là $100\\,000$."),
        ],
        { titleEn: "Reading and writing numbers to 100 000", figure: "segment" },
      ),
      bai(
        "lam-tron-3",
        "Làm tròn số",
        R`Làm tròn đến một hàng: nhìn chữ số ngay bên phải hàng đó. Từ $5$ trở lên thì tăng chữ số của hàng làm tròn. Nhỏ hơn $5$ thì giữ nguyên.`,
        [vd(
          R`Làm tròn $46$ và $23$ đến hàng chục.`,
          [
            buoc(R`Số $46$ có chữ số đơn vị $6$, nên làm tròn thành $50$.`, "Chữ số bên phải hàng chục từ $5$ trở lên thì tăng hàng chục."),
            buoc(R`Số $23$ có chữ số đơn vị $3$, nên làm tròn thành $20$.`, "Chữ số nhỏ hơn $5$ thì giữ nguyên hàng chục và các hàng bên phải thành $0$."),
          ],
          R`Hai số làm tròn thành $50$ và $20$.`,
          [{ expr: "round(46,-1)", expect: "50" }, { expr: "round(23,-1)", expect: "20" }],
        )],
        [
          luyen(R`Làm tròn $860$ đến hàng trăm.`, R`Kết quả là $900$.`, [{ expr: "round(860,-2)", expect: "900" }], "Chữ số hàng chục là $6$, nên tăng hàng trăm từ $8$ lên $9$."),
          luyen(R`Làm tròn $820$ đến hàng trăm.`, R`Kết quả là $800$.`, [{ expr: "round(820,-2)", expect: "800" }], "Chữ số hàng chục là $2$, nhỏ hơn $5$, nên giữ hàng trăm."),
          luyen(R`Làm tròn $74$ đến hàng chục.`, R`Kết quả là $70$.`, [{ expr: "round(74,-1)", expect: "70" }], "Chữ số đơn vị là $4$, nên số tròn chục gần nhất theo quy tắc này là $70$."),
        ],
        { titleEn: "Rounding numbers" },
      ),
      bai(
        "so-la-ma",
        "Số La Mã",
        R`Một số La Mã dùng $I$ cho $1$, $V$ cho $5$ và $X$ cho $10$. Chữ đứng sau thì cộng. Chữ nhỏ đứng trước chữ lớn thì trừ.`,
        [vd(
          R`Số La Mã $XII$ và $IV$ bằng những số nào?`,
          [
            buoc(R`Số $XII$ là $10+1+1=12$.`, "Chữ $X$ đứng trước hai chữ $I$. Các chữ sau được cộng thêm."),
            buoc(R`Số $IV$ là $5-1=4$.`, "Chữ $I$ đứng trước chữ $V$ lớn hơn, nên lấy $5$ trừ $1$."),
          ],
          R`Số $XII$ bằng $12$ và số $IV$ bằng $4$.`,
          [{ expr: "10+1+1", expect: "12" }, { expr: "5-1", expect: "4" }],
        )],
        [
          luyen(R`Số La Mã $VI$ bằng bao nhiêu?`, R`Bằng $6$.`, [{ expr: "5+1", expect: "6" }], "Chữ $I$ đứng sau $V$ nên được cộng. Năm thêm một là sáu."),
          luyen(R`Số La Mã $IX$ bằng bao nhiêu?`, R`Bằng $9$.`, [{ expr: "10-1", expect: "9" }], "Chữ $I$ đứng trước $X$ nên lấy mười trừ một."),
          luyen(R`Số La Mã $XV$ bằng bao nhiêu?`, R`Bằng $15$.`, [{ expr: "10+5", expect: "15" }], "Chữ $V$ đứng sau $X$ nên cộng $10$ với $5$."),
        ],
        { titleEn: "Roman numerals" },
      ),
    ], "Numbers to 100 000"),
    chuong("so-sanh","So sánh hai số",[bai("so-lon-hon","So sánh số tự nhiên","So sánh từ hàng cao nhất; nếu bằng nhau thì xét hàng tiếp theo.",[vd("So sánh $25$ và $30$.",[buoc("Hàng chục của số thứ nhất là $2$.","Xét chữ số hàng chục của hai số trước."),buoc("Số thứ nhất nhỏ hơn số thứ hai.","Hai chục ít hơn ba chục nên không cần xét hàng đơn vị.")],"Số $25$ nhỏ hơn số $30$.",[{expr:"30-25",expect:"5"}])],[luyen("So sánh $45$ và $38$.","Số $45$ lớn hơn số $38$.",[{expr:"45-38",expect:"7"}],"So sánh các chữ số từ hàng cao nhất hoặc tính hiệu hai số."),luyen("So sánh $67$ và $67$.","Số $67$ bằng số $67$.",[{expr:"67-67",expect:"0"}],"So sánh các chữ số từ hàng cao nhất hoặc tính hiệu hai số."),luyen("So sánh $12$ và $19$.","Số $12$ nhỏ hơn số $19$.",[{expr:"12-19",expect:"-7"}],"So sánh các chữ số từ hàng cao nhất hoặc tính hiệu hai số.")],{titleEn:"Comparing natural numbers"}),bai("so-sanh-hang-3","So sánh theo hàng","So sánh từ hàng cao nhất; nếu bằng nhau thì xét hàng tiếp theo.",[vd("So sánh $25$ và $30$.",[buoc("Hàng chục của số thứ nhất là $2$.","Xét chữ số hàng chục của hai số trước."),buoc("Số thứ nhất nhỏ hơn số thứ hai.","Hai chục ít hơn ba chục nên không cần xét hàng đơn vị.")],"Số $25$ nhỏ hơn số $30$.",[{expr:"30-25",expect:"5"}])],[luyen("So sánh $123$ và $132$.","Số $123$ nhỏ hơn số $132$.",[{expr:"123-132",expect:"-9"}],"So sánh các chữ số từ hàng cao nhất hoặc tính hiệu hai số."),luyen("So sánh $205$ và $199$.","Số $205$ lớn hơn số $199$.",[{expr:"205-199",expect:"6"}],"So sánh các chữ số từ hàng cao nhất hoặc tính hiệu hai số."),luyen("So sánh $400$ và $400$.","Số $400$ bằng số $400$.",[{expr:"400-400",expect:"0"}],"So sánh các chữ số từ hàng cao nhất hoặc tính hiệu hai số.")],{titleEn:"Comparing place values"})],"Comparing numbers"),
    chuong("nhan-chia", "Nhân và chia", [
      bai(
        "nhan-hai-chu",
        "Nhân số có hai chữ số",
        R`Nhân số có hai chữ số với số có một chữ số: nhân hàng đơn vị trước, có nhớ thì cộng vào hàng chục. Dấu nhân là $\times$.`,
        [vd(
          R`Tính $23\times 4$.`,
          [
            buoc(R`Hàng đơn vị: $3\times 4=12$, viết $2$ nhớ $1$.`, "Tích hàng đơn vị lớn hơn $9$ thì tách thành một chục nhớ và chữ số đơn vị."),
            buoc(R`Hàng chục: $2\times 4+1=9$. Tích bằng $92$.`, "Nhớ được cộng vào tích của hàng chục. Kết quả là $92$."),
          ],
          R`Tích bằng $92$.`,
          [{ expr: "23*4", expect: "92" }],
        )],
        [
          luyen(R`Tính $12\times 3$.`, R`Tích bằng $36$.`, [{ expr: "12*3", expect: "36" }], "Ba lần $12$ là $36$. Hàng đơn vị $2\\times 3$ chưa cần nhớ."),
          luyen(R`Tính $15\times 4$.`, R`Tích bằng $60$.`, [{ expr: "15*4", expect: "60" }], "Bốn lần $15$ bằng $60$. Có thể tính $10\\times 4$ rồi cộng $5\\times 4$."),
          luyen(R`Tính $25\times 4$.`, R`Tích bằng $100$.`, [{ expr: "25*4", expect: "100" }], "Bốn lần $25$ bằng một trăm."),
        ],
        { titleEn: "Multiplying two-digit numbers", figure: "multiplication-model" },
      ),
      bai(
        "chia-du",
        "Chia hết và phép chia có dư",
        R`Phép chia viết bằng dấu hai chấm. Khi chia không hết, số bị chia bằng thương nhân số chia, rồi cộng số dư. Số dư nhỏ hơn số chia.`,
        [vd(
          R`Tính $17:5$. Tìm thương và số dư.`,
          [
            buoc(R`Ta có $5\times 3=15$ và $5\times 4=20$ lớn hơn $17$.`, "Thương là số nguyên lớn nhất sao cho tích chưa vượt số bị chia."),
            buoc(R`Vậy thương bằng $3$ và số dư bằng $17-15=2$.`, "Số dư phải nhỏ hơn số chia $5$. Kiểm tra lại: $5\\times 3+2=17$."),
          ],
          R`Thương bằng $3$ và số dư bằng $2$.`,
          [{ expr: "5*3+2", expect: "17" }],
        )],
        [
          luyen(R`Tính $20:6$. Thương và số dư bằng bao nhiêu?`, R`Thương bằng $3$ và dư $2$.`, [{ expr: "6*3+2", expect: "20" }], "Sáu nhân $3$ bằng $18$, còn dư $2$. Số dư nhỏ hơn số chia."),
          luyen(R`Tính $25:4$. Số dư bằng bao nhiêu?`, R`Thương bằng $6$ và số dư bằng $1$.`, [{ expr: "25-4*6", expect: "1" }], "Bốn nhân $6$ bằng $24$. Hiệu $25-24$ là số dư."),
          luyen(R`Tính $18:5$.`, R`Thương bằng $3$ và dư $3$, vì $5\times 3+3=18$.`, [{ expr: "5*3+3", expect: "18" }], "Số bị chia bằng thương nhân số chia, rồi cộng số dư."),
        ],
        { titleEn: "Exact division and division with remainders" },
      ),
    ], "Multiplication and division"),
    chuong("mot-phan", "Một phần mấy", [
      bai(
        "phan-nho",
        "Một phần hai, một phần ba và một phần tư",
        R`Một phần hai của một số là số đó chia cho $2$. Một phần ba là chia cho $3$. Một phần tư là chia cho $4$.`,
        [vd(
          R`Một phần hai của $8$ quả táo là bao nhiêu quả?`,
          [
            buoc(R`Một phần hai nghĩa là chia thành $2$ phần bằng nhau.`, "Chia đều nhóm táo thành hai phần."),
            buoc(R`Mỗi phần có $8:2=4$ quả.`, "Hai phần bằng nhau cộng lại đủ $8$ quả."),
          ],
          R`Một phần hai của $8$ quả là $4$ quả.`,
          [{ expr: "8/2", expect: "4" }],
        )],
        [
          luyen(R`Một phần ba của $12$ bằng bao nhiêu?`, R`Kết quả bằng $4$.`, [{ expr: "12/3", expect: "4" }], "Chia $12$ thành ba phần bằng nhau. Mỗi phần là $4$."),
          luyen(R`Một phần tư của $20$ bằng bao nhiêu?`, R`Kết quả bằng $5$.`, [{ expr: "20/4", expect: "5" }], "Chia $20$ cho $4$. Mỗi phần là $5$."),
          luyen(R`Một phần hai của $10$ bằng bao nhiêu?`, R`Kết quả bằng $5$.`, [{ expr: "10/2", expect: "5" }], "Chia $10$ thành hai phần bằng nhau. Mỗi phần là $5$."),
          luyen(R`Một phần năm của $30$ bằng bao nhiêu?`, R`Kết quả bằng $6$.`, [{ expr: "30/5", expect: "6" }], "Chia $30$ cho $5$. Mỗi phần là $6$."),
        ],
        { titleEn: "One half, one third and one quarter" },
      ),
      bai(
        "phan-lon",
        "Từ một phần năm đến một phần chín",
        R`Một phần năm của một số là số đó chia cho $5$. Cứ tiếp tục như vậy đến một phần chín, là chia cho $9$.`,
        [vd(
          R`Một phần năm của $20$ và một phần chín của $18$ bằng bao nhiêu?`,
          [
            buoc(R`Một phần năm của $20$ là $20:5=4$.`, "Chia $20$ thành năm phần bằng nhau."),
            buoc(R`Một phần chín của $18$ là $18:9=2$.`, "Chia $18$ thành chín phần bằng nhau. Mỗi phần là $2$."),
          ],
          R`Hai kết quả lần lượt bằng $4$ và $2$.`,
          [{ expr: "20/5", expect: "4" }, { expr: "18/9", expect: "2" }],
        )],
        [
          luyen(R`Một phần sáu của $24$ bằng bao nhiêu?`, R`Kết quả bằng $4$.`, [{ expr: "24/6", expect: "4" }], "Chia $24$ cho $6$. Mỗi phần là $4$."),
          luyen(R`Một phần tám của $16$ bằng bao nhiêu?`, R`Kết quả bằng $2$.`, [{ expr: "16/8", expect: "2" }], "Chia $16$ cho $8$. Mỗi phần là $2$."),
          luyen(R`Một phần bảy của $21$ bằng bao nhiêu?`, R`Kết quả bằng $3$.`, [{ expr: "21/7", expect: "3" }], "Chia $21$ cho $7$. Mỗi phần là $3$."),
        ],
        { titleEn: "From one fifth to one ninth" },
      ),
    ], "Unit fractions"),
    chuong("do", "Đơn vị đo và chu vi", [
      bai(
        "don-vi-do",
        "Đơn vị đo độ dài",
        R`Một đềximét bằng $10$ xentimét. Một mét bằng $10$ đềximét, tức $100$ xentimét. Đổi đơn vị lớn ra đơn vị nhỏ thì nhân.`,
        [vd(
          R`Đổi $3$ mét ra xentimét và đổi $4$ đềximét ra xentimét.`,
          [
            buoc(R`Ba mét bằng $3\times 100=300$ xentimét.`, "Mỗi mét có một trăm xentimét."),
            buoc(R`Bốn đềximét bằng $4\times 10=40$ xentimét.`, "Mỗi đềximét có mười xentimét."),
          ],
          R`Ba mét bằng $300$ xentimét và bốn đềximét bằng $40$ xentimét.`,
          [{ expr: "3*100", expect: "300" }, { expr: "4*10", expect: "40" }],
        )],
        [
          luyen(R`Đổi $2$ mét ra xentimét.`, R`Bằng $200$ xentimét.`, [{ expr: "2*100", expect: "200" }], "Nhân số mét với $100$ vì mỗi mét có một trăm xentimét."),
          luyen(R`Đổi $500$ xentimét ra mét bằng $500:100$.`, R`Bằng $5$ mét.`, [{ expr: "500/100", expect: "5" }], "Một mét có $100$ xentimét. Chia số xentimét cho $100$."),
          luyen(R`Đoạn $1$ mét nối với đoạn $20$ xentimét. Cả đoạn dài bao nhiêu xentimét?`, R`Dài $120$ xentimét.`, [{ expr: "100+20", expect: "120" }], "Đổi mét ra xentimét trước khi cộng."),
        ],
        { titleEn: "Units of length", figure: "segment" },
      ),
      bai(
        "chu-vi-3",
        "Chu vi hình chữ nhật",
        R`Hình chữ nhật dài $a$ và rộng $b$ có chu vi $(a+b)\times 2$. Chu vi là độ dài đi hết một vòng quanh hình.`,
        [vd(
          R`Hình chữ nhật dài $5$ xentimét và rộng $3$ xentimét. Chu vi bằng bao nhiêu?`,
          [
            buoc(R`Một chiều dài và một chiều rộng cộng được $5+3=8$.`, "Đi nửa vòng qua một cạnh dài và một cạnh ngắn."),
            buoc(R`Chu vi bằng $8\times 2=16$ xentimét.`, "Hình có hai cặp cạnh như vậy, nên nhân đôi."),
          ],
          R`Chu vi bằng $16$ xentimét.`,
          [{ expr: "(5+3)*2", expect: "16" }],
        )],
        [
          luyen(R`Hình vuông cạnh $4$ xentimét có chu vi bằng bao nhiêu?`, R`Chu vi bằng $16$ xentimét.`, [{ expr: "4*4", expect: "16" }], "Hình vuông có bốn cạnh bằng nhau. Chu vi bằng bốn lần một cạnh."),
          luyen(R`Hình chữ nhật dài $9$ và rộng $2$ có diện tích bằng bao nhiêu?`, R`Diện tích bằng $18$.`, [{ expr: "9*2", expect: "18" }], "Diện tích là số ô vuông phủ kín hình, tính bằng dài nhân rộng."),
          luyen(R`Hình chữ nhật dài $6$ và rộng $1$ có chu vi bằng bao nhiêu?`, R`Chu vi bằng $14$.`, [{ expr: "(6+1)*2", expect: "14" }], "Cộng dài với rộng được $7$, rồi nhân $2$."),
        ],
        { titleEn: "Perimeter of a rectangle", figure: "rect" },
      ),
    ], "Units of measurement and perimeter"),
    chuong("hinh-3", "Trung điểm, hình tròn và bảng số liệu", [
      bai(
        "trung-diem",
        "Trung điểm của đoạn thẳng",
        R`Trung điểm chia đoạn thẳng thành hai đoạn bằng nhau. Nếu cả đoạn dài $d$ thì mỗi đoạn nhỏ dài $d:2$.`,
        [vd(
          R`Đoạn $AB$ dài $8$ xentimét. Trung điểm $M$ cách $A$ bao nhiêu xentimét?`,
          [
            buoc(R`Trung điểm nằm chính giữa $A$ và $B$.`, "Hai đoạn $AM$ và $MB$ bằng nhau."),
            buoc(R`Độ dài $AM$ bằng $8:2=4$ xentimét.`, "Chia độ dài cả đoạn cho $2$."),
          ],
          R`Điểm $M$ cách $A$ đúng $4$ xentimét.`,
          [{ expr: "8/2", expect: "4" }],
        )],
        [
          luyen(R`Đoạn dài $12$ xentimét. Trung điểm chia mỗi phần dài bao nhiêu?`, R`Mỗi phần dài $6$ xentimét.`, [{ expr: "12/2", expect: "6" }], "Hai phần bằng nhau. Chia độ dài cả đoạn cho $2$."),
          luyen(R`Mỗi đoạn từ đầu mút đến trung điểm dài $5$ xentimét. Cả đoạn dài bao nhiêu?`, R`Cả đoạn dài $10$ xentimét.`, [{ expr: "5*2", expect: "10" }], "Hai phần bằng nhau cộng lại thành cả đoạn."),
          luyen(R`Đoạn $10$ xentimét, trung điểm $M$. Đoạn còn lại sau $AM$ dài bao nhiêu?`, R`Dài $5$ xentimét.`, [{ expr: "10-5", expect: "5" }], "Đoạn còn lại bằng nửa kia, cũng là cả đoạn trừ một nửa."),
        ],
        { titleEn: "The midpoint of a line segment", figure: "segment" },
      ),
      bai(
        "hinh-tron-3",
        "Hình tròn: tâm và bán kính",
        R`Hình tròn có một tâm. Bán kính là đoạn từ tâm đến một điểm trên đường cong. Đường kính đi qua tâm và dài gấp đôi bán kính.`,
        [vd(
          R`Hình tròn có bán kính $5$ xentimét. Đường kính dài bao nhiêu?`,
          [
            buoc(R`Đường kính gồm hai bán kính nối tiếp.`, "Đường kính đi qua tâm và chạm đường cong ở hai đầu."),
            buoc(R`Đường kính bằng $5\times 2=10$ xentimét.`, "Gấp đôi bán kính. Không dùng số $3{,}14$ ở bài nhận biết này."),
          ],
          R`Đường kính dài $10$ xentimét.`,
          [{ expr: "5*2", expect: "10" }],
        )],
        [
          luyen(R`Đường kính $14$ xentimét. Bán kính bằng bao nhiêu?`, R`Bán kính bằng $7$ xentimét.`, [{ expr: "14/2", expect: "7" }], "Bán kính là một nửa đường kính."),
          luyen(R`Bán kính $6$ xentimét. Đường kính bằng bao nhiêu?`, R`Đường kính bằng $12$ xentimét.`, [{ expr: "6*2", expect: "12" }], "Đường kính gấp đôi bán kính."),
          luyen(R`Đường kính dài $8$ xentimét. Bán kính của hình tròn đó bằng bao nhiêu?`, R`Bán kính bằng $4$ xentimét.`, [{ expr: "8/2", expect: "4" }], "Bán kính là nửa đường kính. Phép $8:2$ cho độ dài bán kính."),
        ],
        { titleEn: "Circles: centre and radius", figure: "circle" },
      ),
      bai(
        "bang-so-lieu",
        "Bảng số liệu",
        R`Bảng số liệu xếp số theo hàng và cột. Muốn biết cả bảng thì cộng các số. Ô lớn nhất là số lớn nhất trong bảng.`,
        [vd(
          R`Ba lớp có $20$, $25$ và $30$ bạn. Cả ba lớp có bao nhiêu bạn, và lớp nào đông nhất?`,
          [
            buoc(R`Tổng bằng $20+25+30=75$ bạn.`, "Cộng đủ ba ô của bảng. Không bỏ một lớp nào."),
            buoc(R`Số lớn nhất là $30$, nên lớp thứ ba đông nhất.`, "So sánh ba số trong cùng một cột số bạn."),
          ],
          R`Cả ba lớp có $75$ bạn và lớp đông nhất có $30$ bạn.`,
          [{ expr: "20+25+30", expect: "75" }, { expr: "Max(20,25,30)", expect: "30" }],
        )],
        [
          luyen(R`Bảng ghi $4$, $7$ và $9$. Tổng bằng bao nhiêu?`, R`Tổng bằng $20$.`, [{ expr: "4+7+9", expect: "20" }], "Cộng lần lượt các ô của bảng."),
          luyen(R`Trong các số $12$, $8$ và $15$, số lớn nhất là số nào?`, R`Số lớn nhất là $15$.`, [{ expr: "Max(12,8,15)", expect: "15" }], "Ô có số lớn nhất là ô nổi bật của bảng khi hỏi giá trị cao nhất."),
          luyen(R`Ô $14$ hơn ô $9$ bao nhiêu?`, R`Hơn $5$.`, [{ expr: "14-9", expect: "5" }], "Hiệu hai ô trong cùng bảng cho phần chênh lệch."),
        ],
        { titleEn: "Data tables", figure: "bar" },
      ),
    ], "Midpoints, circles and data tables"),
    chuong("kha-nang", "Khả năng xảy ra", [
      bai(
        "chan-chan",
        "Chắc chắn, có thể và không thể",
        R`Số liệu giả định. Một việc chắc chắn xảy ra khi mọi kết quả đều thuận. Một việc không thể xảy ra khi không có kết quả thuận nào. Còn lại là việc có thể xảy ra.`,
        [vd(
          R`Túi chỉ có $5$ viên bi đỏ. Rút một viên. Việc được bi đỏ thuộc loại nào? Việc được bi xanh thuộc loại nào?`,
          [
            buoc(R`Cả $5$ viên đều đỏ, nên được bi đỏ là việc chắc chắn.`, "Mọi kết quả đều là bi đỏ. Không còn kết quả khác."),
            buoc(R`Không có bi xanh, nên được bi xanh là việc không thể.`, "Không có kết quả thuận nào thì việc không xảy ra."),
          ],
          R`Được bi đỏ là chắc chắn. Được bi xanh là không thể.`,
          [{ expr: "5/5", expect: "1" }, { expr: "0/5", expect: "0" }],
        )],
        [
          luyen(R`Số liệu giả định. Túi có $3$ bi đỏ và $2$ bi xanh. Rút một bi đỏ là việc gì?`, R`Đó là việc có thể xảy ra.`, [{ expr: "Rational(3,5)", expect: "3/5" }], "Có bi đỏ nên việc xảy ra được, nhưng không phải viên nào cũng đỏ nên chưa chắc chắn."),
          luyen(R`Gieo một xúc xắc cân đối. Ra một số từ $1$ đến $6$ là việc gì?`, R`Đó là việc chắc chắn.`, [{ expr: "6/6", expect: "1" }], "Cả sáu mặt đều là một số từ $1$ đến $6$. Mọi kết quả đều thuận."),
          luyen(R`Túi chỉ có bi đỏ. Rút được bi xanh là việc gì?`, R`Đó là việc không thể xảy ra.`, [{ expr: "0/4", expect: "0" }], "Không có bi xanh nên không có kết quả thuận."),
        ],
        { titleEn: "Certain, possible and impossible" },
      ),
      bai(
        "so-kha-nang",
        "So sánh hai khả năng",
        R`Số liệu giả định. Khi rút ngẫu nhiên một viên, việc nào có nhiều viên thuận hơn thì dễ xảy ra hơn.`,
        [vd(
          R`Túi có $4$ bi đỏ và $1$ bi xanh. Việc nào dễ xảy ra hơn khi rút một viên?`,
          [
            buoc(R`Bi đỏ nhiều hơn bi xanh: $4>1$.`, "So sánh số viên của mỗi màu trong cùng một túi."),
            buoc(R`Vậy rút được bi đỏ dễ hơn rút được bi xanh.`, "Nhiều kết quả thuận hơn thì khả năng xảy ra lớn hơn."),
          ],
          R`Rút được bi đỏ dễ xảy ra hơn.`,
          [{ expr: "4-1", expect: "3" }],
        )],
        [
          luyen(R`Số liệu giả định. Túi có $2$ bi đỏ và $6$ bi xanh. Màu nào dễ được rút hơn?`, R`Bi xanh dễ được rút hơn.`, [{ expr: "6-2", expect: "4" }], "Sáu lớn hơn hai, nên bi xanh có nhiều kết quả thuận hơn."),
          luyen(R`Túi có $3$ bi đỏ và $3$ bi xanh. Hai việc rút đỏ và rút xanh có cùng khả năng không?`, R`Có, hai việc cùng khả năng.`, [{ expr: "3-3", expect: "0" }], "Hai màu có cùng số viên thì không màu nào dễ hơn."),
          luyen(R`Túi có $1$ bi đỏ và $8$ bi xanh. Hiệu số bi xanh trừ bi đỏ bằng bao nhiêu?`, R`Hiệu bằng $7$, nên bi xanh dễ được rút hơn.`, [{ expr: "8-1", expect: "7" }], "Hiệu dương cho biết số bi xanh nhiều hơn số bi đỏ."),
        ],
        { titleEn: "Comparing two likelihoods" },
      ),
    ], "Likelihood"),
    chuong("da-dang","Tính giá trị biểu thức",[bai("buoc-dao-ham","Tính tổng hai số","Cộng các đơn vị trước, sau đó cộng các chục và nhớ nếu cần.",[vd("Tính $12+8$.",[buoc("Xét hai số $12$ và $8$.","Cộng các đơn vị trước, sau đó cộng các chục và nhớ nếu cần."),buoc("Kết quả bằng $20$.","Cộng các đơn vị trước, sau đó cộng các chục và nhớ nếu cần.")],"Kết quả bằng $20$.",[{"expr":"12+8","expect":"20"}])],[luyen("Tính $15+7$.","Kết quả bằng $22$.",[{"expr":"15+7","expect":"22"}],"Cộng các đơn vị trước, sau đó cộng các chục và nhớ nếu cần."),luyen("Tính $21+9$.","Kết quả bằng $30$.",[{"expr":"21+9","expect":"30"}],"Cộng các đơn vị trước, sau đó cộng các chục và nhớ nếu cần."),luyen("Tính $34+6$.","Kết quả bằng $40$.",[{"expr":"34+6","expect":"40"}],"Cộng các đơn vị trước, sau đó cộng các chục và nhớ nếu cần.")],{titleEn:"Adding numbers"}),bai("tinh-hieu-3","Tính hiệu hai số","Lấy số bị trừ bớt đi số trừ để tìm phần còn lại.",[vd("Tính $32-12$.",[buoc("Xét hai số $32$ và $12$.","Lấy số bị trừ bớt đi số trừ để tìm phần còn lại."),buoc("Kết quả bằng $20$.","Lấy số bị trừ bớt đi số trừ để tìm phần còn lại.")],"Kết quả bằng $20$.",[{"expr":"32-12","expect":"20"}])],[luyen("Tính $45-15$.","Kết quả bằng $30$.",[{"expr":"45-15","expect":"30"}],"Lấy số bị trừ bớt đi số trừ để tìm phần còn lại."),luyen("Tính $28-8$.","Kết quả bằng $20$.",[{"expr":"28-8","expect":"20"}],"Lấy số bị trừ bớt đi số trừ để tìm phần còn lại."),luyen("Tính $36-16$.","Kết quả bằng $20$.",[{"expr":"36-16","expect":"20"}],"Lấy số bị trừ bớt đi số trừ để tìm phần còn lại.")],{titleEn:"Subtracting numbers"})],"Numerical expressions"),
    chuong("logic","Suy luận số học",[bai("kien-tra-dang-nhap","Tìm số còn lại","Lấy số ban đầu trừ số đã bớt để tìm số còn lại.",[vd("Tính $18-5$.",[buoc("Xét hai số $18$ và $5$.","Lấy số ban đầu trừ số đã bớt để tìm số còn lại."),buoc("Kết quả bằng $13$.","Lấy số ban đầu trừ số đã bớt để tìm số còn lại.")],"Kết quả bằng $13$.",[{"expr":"18-5","expect":"13"}])],[luyen("Tính $24-6$.","Kết quả bằng $18$.",[{"expr":"24-6","expect":"18"}],"Lấy số ban đầu trừ số đã bớt để tìm số còn lại."),luyen("Tính $30-12$.","Kết quả bằng $18$.",[{"expr":"30-12","expect":"18"}],"Lấy số ban đầu trừ số đã bớt để tìm số còn lại."),luyen("Tính $17-9$.","Kết quả bằng $8$.",[{"expr":"17-9","expect":"8"}],"Lấy số ban đầu trừ số đã bớt để tìm số còn lại.")],{titleEn:"Finding the remainder"}),bai("logic-gop-nhom-3","Gộp hai nhóm","Cộng số lượng của hai nhóm để biết tất cả có bao nhiêu.",[vd("Tính $8+7$.",[buoc("Xét hai số $8$ và $7$.","Cộng số lượng của hai nhóm để biết tất cả có bao nhiêu."),buoc("Kết quả bằng $15$.","Cộng số lượng của hai nhóm để biết tất cả có bao nhiêu.")],"Kết quả bằng $15$.",[{"expr":"8+7","expect":"15"}])],[luyen("Tính $9+6$.","Kết quả bằng $15$.",[{"expr":"9+6","expect":"15"}],"Cộng số lượng của hai nhóm để biết tất cả có bao nhiêu."),luyen("Tính $12+4$.","Kết quả bằng $16$.",[{"expr":"12+4","expect":"16"}],"Cộng số lượng của hai nhóm để biết tất cả có bao nhiêu."),luyen("Tính $15+5$.","Kết quả bằng $20$.",[{"expr":"15+5","expect":"20"}],"Cộng số lượng của hai nhóm để biết tất cả có bao nhiêu.")],{titleEn:"Combining groups"})],"Arithmetic reasoning"),
    chuong("thong-ke","Đọc số liệu",[bai("trung-vi-phat-so","Tính tổng số liệu","Cộng số liệu của hai nhóm để tìm tổng số lượng.",[vd("Tính $12+9$.",[buoc("Xét hai số $12$ và $9$.","Cộng số liệu của hai nhóm để tìm tổng số lượng."),buoc("Kết quả bằng $21$.","Cộng số liệu của hai nhóm để tìm tổng số lượng.")],"Kết quả bằng $21$.",[{"expr":"12+9","expect":"21"}])],[luyen("Tính $8+6$.","Kết quả bằng $14$.",[{"expr":"8+6","expect":"14"}],"Cộng số liệu của hai nhóm để tìm tổng số lượng."),luyen("Tính $15+11$.","Kết quả bằng $26$.",[{"expr":"15+11","expect":"26"}],"Cộng số liệu của hai nhóm để tìm tổng số lượng."),luyen("Tính $20+13$.","Kết quả bằng $33$.",[{"expr":"20+13","expect":"33"}],"Cộng số liệu của hai nhóm để tìm tổng số lượng.")],{titleEn:"Adding data values"}),bai("thong-ke-chenh-lech-3","Tìm chênh lệch số liệu","Lấy số liệu lớn trừ số liệu nhỏ để tìm phần chênh lệch.",[vd("Tính $19-12$.",[buoc("Xét hai số $19$ và $12$.","Lấy số liệu lớn trừ số liệu nhỏ để tìm phần chênh lệch."),buoc("Kết quả bằng $7$.","Lấy số liệu lớn trừ số liệu nhỏ để tìm phần chênh lệch.")],"Kết quả bằng $7$.",[{"expr":"19-12","expect":"7"}])],[luyen("Tính $25-10$.","Kết quả bằng $15$.",[{"expr":"25-10","expect":"15"}],"Lấy số liệu lớn trừ số liệu nhỏ để tìm phần chênh lệch."),luyen("Tính $16-9$.","Kết quả bằng $7$.",[{"expr":"16-9","expect":"7"}],"Lấy số liệu lớn trừ số liệu nhỏ để tìm phần chênh lệch."),luyen("Tính $30-18$.","Kết quả bằng $12$.",[{"expr":"30-18","expect":"12"}],"Lấy số liệu lớn trừ số liệu nhỏ để tìm phần chênh lệch.")],{titleEn:"Comparing data values"})],"Reading data"),
  ],
};
