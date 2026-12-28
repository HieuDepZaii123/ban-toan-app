import { lop02 as source } from "./lop02.ts";
import { extendBook, lessonReader } from "./merge.ts";
import { lop2BaiToan } from "./lopExtraPrimary.ts";
import { applyNew02 } from "./lopNew02.ts";
import type { GradeBook, GradeDrill } from "./types.ts";
import { bai, buoc, chuong, luyen, vd } from "./types.ts";

const R = String.raw;

const lesson = lessonReader(source);
const lop02Base: GradeBook = {
  grade: 2,
  band: "tieu-hoc",
  title: "Cộng trừ có nhớ, bảng nhân và bảng chia 2 và 5, số đến 1000, đo lường, hình khối và biểu đồ tranh.",
  chapters: [
    chuong("cong-tru", "Cộng và trừ trong phạm vi 100", [
      lesson("cong-nho"),
      lesson("tru-nho"),
    ]),
    chuong("nhan", "Bảng nhân và bảng chia", [
      lesson("bang-nhan"),
      lesson("bang-chia"),
      bai(
        "chia-2-5",
        "Bảng chia $2$ và bảng chia $5$",
        R`Bảng chia $2$ đọc ngược từ bảng nhân $2$: vì $2\times 7=14$ nên $14:2=7$. Bảng chia $5$ đọc ngược từ bảng nhân $5$.`,
        [vd(
          R`Có $35$ quyển vở xếp đều vào $5$ ngăn. Mỗi ngăn có bao nhiêu quyển?`,
          [
            buoc(R`Phép tính là $35:5$.`, R`Xếp đều vào $5$ ngăn nghĩa là chia thành $5$ phần bằng nhau.`),
            buoc(R`Vì $5\times 7=35$ nên $35:5=7$.`, R`Tìm trong bảng nhân $5$ tích bằng $35$, thừa số còn lại là thương.`),
          ],
          R`Mỗi ngăn có $7$ quyển vở.`,
          [{ expr: "35/5", expect: "7" }],
        )],
        [
          luyen(R`Tính $14:2$.`, R`Thương bằng $7$.`, [{ expr: "14/2", expect: "7" }], R`Hai nhân $7$ bằng $14$, nên $14$ chia $2$ được $7$.`),
          luyen(R`Tính $45:5$.`, R`Thương bằng $9$.`, [{ expr: "45/5", expect: "9" }], R`Năm nhân $9$ bằng $45$, nên $45$ chia $5$ được $9$.`),
          luyen(R`Có $20$ chiếc đũa, ghép thành từng đôi. Được bao nhiêu đôi đũa?`, R`Được $10$ đôi đũa.`, [{ expr: "20/2", expect: "10" }], R`Mỗi đôi có $2$ chiếc, nên lấy $20$ chia cho $2$ và được $10$.`),
        ],
        {
          whyTrue: R`Phép nhân và phép chia đi ngược nhau. Biết một phép nhân trong bảng là biết luôn hai phép chia tương ứng.`,
          pitfalls: R`Đọc bảng nhân rồi lấy nhầm thừa số. Với $35:5$, thương là thừa số còn lại $7$, không phải $5$.`,
        },
      ),
    ]),
    chuong("den-1000", "Các số đến 1000", [
      lesson("tram"),
      lesson("so-sanh-tram"),
      bai(
        "cong-tru-1000",
        "Cộng và trừ trong phạm vi 1000",
        R`Đặt tính thẳng cột: đơn vị dưới đơn vị, chục dưới chục, trăm dưới trăm. Tính từ phải sang trái, có nhớ thì nhớ sang hàng liền bên trái.`,
        [vd(
          R`Tính $358+127$.`,
          [
            buoc(R`Hàng đơn vị: $8+7=15$, viết $5$ và nhớ $1$.`, R`Mười đơn vị đổi thành một chục, nên nhớ $1$ sang hàng chục.`),
            buoc(R`Hàng chục: $5+2+1=8$. Hàng trăm: $3+1=4$. Tổng là $485$.`, R`Số nhớ được cộng vào hàng chục, còn hàng trăm không phải nhớ.`),
          ],
          R`Tổng bằng $485$.`,
          [{ expr: "358+127", expect: "485" }],
        )],
        [
          luyen(R`Tính $245+132$.`, R`Tổng bằng $377$.`, [{ expr: "245+132", expect: "377" }], R`Không hàng nào vượt quá $9$, nên cộng từng hàng và được $377$.`),
          luyen(R`Tính $562-238$.`, R`Hiệu bằng $324$.`, [{ expr: "562-238", expect: "324" }], R`Hàng đơn vị mượn một chục: $12-8=4$. Hàng chục còn $5-3=2$, hàng trăm $5-2=3$.`),
          luyen(R`Một trường có $416$ bạn nam và $389$ bạn nữ. Trường có tất cả bao nhiêu bạn?`, R`Trường có $805$ bạn.`, [{ expr: "416+389", expect: "805" }], R`Hàng đơn vị $6+9=15$ nhớ $1$, hàng chục $1+8+1=10$ nhớ $1$, hàng trăm $4+3+1=8$.`),
        ],
        {
          whyTrue: R`Số có ba chữ số vẫn chỉ gồm trăm, chục và đơn vị. Cộng hay trừ từng hàng, rồi đổi mười đơn vị thành một chục, mười chục thành một trăm khi cần.`,
          pitfalls: R`Đặt số có hai chữ số lệch sang trái khi cộng với số có ba chữ số. Chữ số hàng đơn vị phải thẳng cột với hàng đơn vị.`,
        },
      ),
    ]),
    chuong("do-dai", "Độ dài đường gấp khúc", [
      lesson("gap-khuc"),
      lesson("met-cm"),
    ]),
    chuong("do-luong-2", "Khối lượng, dung tích và thời gian", [
      bai(
        "kg-lit",
        "Kilôgam và lít",
        R`Kilôgam đo độ nặng nhẹ của một vật. Lít đo lượng nước chứa trong bình. Chỉ cộng hoặc trừ các số đo có cùng đơn vị.`,
        [vd(
          R`Một túi gạo nặng $5$ kilôgam, một túi đường nặng $2$ kilôgam. Cả hai túi nặng bao nhiêu kilôgam?`,
          [
            buoc(R`Hai số đo cùng đơn vị kilôgam nên cộng được.`, R`Cùng đơn vị thì cộng các số đo như cộng hai số.`),
            buoc(R`Ta có $5+2=7$ kilôgam.`, R`Đặt cả hai túi lên cân thì kim chỉ tổng của hai khối lượng.`),
          ],
          R`Cả hai túi nặng $7$ kilôgam.`,
          [{ expr: "5+2", expect: "7" }],
        )],
        [
          luyen(R`Can to chứa $10$ lít nước, can nhỏ chứa $4$ lít. Can to chứa nhiều hơn can nhỏ bao nhiêu lít?`, R`Nhiều hơn $6$ lít.`, [{ expr: "10-4", expect: "6" }], R`Tìm phần hơn thì lấy số lớn trừ số bé: $10-4=6$ lít.`),
          luyen(R`Mỗi chai chứa $2$ lít nước. Năm chai như thế chứa bao nhiêu lít?`, R`Chứa $10$ lít.`, [{ expr: "2*5", expect: "10" }], R`Năm chai bằng nhau là năm lần $2$ lít, tức $10$ lít.`),
          luyen(R`Bao gạo nặng $50$ kilôgam, đã dùng $18$ kilôgam. Còn lại bao nhiêu kilôgam?`, R`Còn lại $32$ kilôgam.`, [{ expr: "50-18", expect: "32" }], R`Lấy $50$ trừ $18$, mượn một chục ở hàng đơn vị, được $32$.`),
        ],
        {
          whyTrue: R`Đơn vị đo là một lượng mẫu mọi người thống nhất dùng chung. Vật nặng mấy kilôgam nghĩa là nặng bằng ngần ấy quả cân một kilôgam.`,
          pitfalls: R`Cộng số kilôgam với số lít. Hai đơn vị đo hai thứ khác nhau nên không cộng với nhau được.`,
        },
      ),
      bai(
        "gio-phut",
        "Giờ, phút và ngày",
        R`Một giờ có $60$ phút. Một ngày có $24$ giờ. Khi kim phút chỉ số $6$ là đã qua $30$ phút, gọi là giờ rưỡi. Khi kim phút chỉ số $3$ là đã qua $15$ phút.`,
        [vd(
          R`Kim giờ nằm giữa số $8$ và số $9$, kim phút chỉ số $6$. Đồng hồ chỉ mấy giờ? Còn bao nhiêu phút nữa thì đến $9$ giờ?`,
          [
            buoc(R`Đồng hồ chỉ $8$ giờ $30$ phút.`, R`Kim phút chỉ số $6$ là đi được nửa vòng, tức $30$ phút sau $8$ giờ.`),
            buoc(R`Còn $60-30=30$ phút nữa thì đến $9$ giờ.`, R`Một giờ có $60$ phút, đã qua $30$ phút thì còn lại $30$ phút.`),
          ],
          R`Đồng hồ chỉ $8$ giờ $30$ phút, còn $30$ phút nữa thì đến $9$ giờ.`,
          [{ expr: "60-30", expect: "30" }],
        )],
        [
          luyen(R`Nửa giờ có bao nhiêu phút?`, R`Nửa giờ có $30$ phút.`, [{ expr: "60/2", expect: "30" }], R`Một giờ có $60$ phút, chia đôi thì được $30$ phút.`),
          luyen(R`Bạn Lan học từ $7$ giờ đến $10$ giờ. Lan học trong mấy giờ?`, R`Lan học trong $3$ giờ.`, [{ expr: "10-7", expect: "3" }], R`Lấy giờ kết thúc trừ giờ bắt đầu: $10-7=3$ giờ.`),
          luyen(R`Kim phút chỉ số $3$. Đã qua bao nhiêu phút kể từ giờ đúng?`, R`Đã qua $15$ phút.`, [{ expr: "3*5", expect: "15" }], R`Mỗi số trên mặt đồng hồ cách nhau $5$ phút, nên số $3$ ứng với $15$ phút.`),
        ],
        {
          whyTrue: R`Kim phút đi hết một vòng mặt đồng hồ là $60$ phút, và mặt đồng hồ chia thành $12$ số. Từ số này sang số kế tiếp, kim phút đi $60:12=5$ phút.`,
          pitfalls: R`Thấy kim phút chỉ số $6$ thì đọc là $6$ phút. Số $6$ trên mặt đồng hồ ứng với $30$ phút.`,
        },
      ),
    ]),
    chuong("hinh-so-lieu-2", "Hình khối và biểu đồ tranh", [
      bai(
        "hinh-khoi",
        "Khối trụ, khối cầu và hình tứ giác",
        R`Khối trụ có hai mặt đáy là hình tròn, như hộp sữa. Khối cầu tròn đều mọi phía, như quả bóng. Hình tứ giác có $4$ cạnh và $4$ đỉnh.`,
        [vd(
          R`Một hình tứ giác có $4$ cạnh. Ba hình tứ giác rời nhau có tất cả bao nhiêu cạnh?`,
          [
            buoc(R`Mỗi hình có $4$ cạnh, và có $3$ hình như thế.`, R`Các hình rời nhau nên không có cạnh nào dùng chung.`),
            buoc(R`Ta có $4+4+4=12$ cạnh.`, R`Cộng số cạnh của từng hình, mỗi hình góp đúng bốn cạnh.`),
          ],
          R`Có tất cả $12$ cạnh.`,
          [{ expr: "4*3", expect: "12" }],
        )],
        [
          luyen(R`Hai hình tứ giác rời nhau có tất cả mấy đỉnh?`, R`Có tất cả $8$ đỉnh.`, [{ expr: "4*2", expect: "8" }], R`Mỗi hình tứ giác có $4$ đỉnh, hai hình là $4+4=8$ đỉnh.`),
          luyen(R`Có $5$ hộp sữa dạng khối trụ và $3$ quả bóng dạng khối cầu. Có tất cả bao nhiêu khối?`, R`Có tất cả $8$ khối.`, [{ expr: "5+3", expect: "8" }], R`Gộp số khối trụ với số khối cầu: $5+3=8$ khối.`),
          luyen(R`Một khối trụ có $2$ mặt đáy hình tròn. Bốn khối trụ có tất cả bao nhiêu mặt đáy?`, R`Có tất cả $8$ mặt đáy.`, [{ expr: "2*4", expect: "8" }], R`Bốn khối, mỗi khối $2$ mặt đáy, là bốn lần $2$, tức $8$.`),
        ],
        {
          figure: "rect",
          whyTrue: R`Tên gọi của hình và khối dựa trên đặc điểm đếm được và nhìn được: số cạnh, số đỉnh, mặt phẳng hay mặt cong. Xoay hình hay đổi kích thước không làm đổi các đặc điểm ấy.`,
          pitfalls: R`Chỉ gọi hình vuông và hình chữ nhật là hình tứ giác. Mọi hình khép kín có bốn cạnh thẳng đều là hình tứ giác, kể cả khi méo.`,
        },
      ),
      bai(
        "bieu-do-tranh",
        "Biểu đồ tranh",
        R`Biểu đồ tranh dùng hình vẽ để ghi số lượng. Mỗi hình vẽ thay cho một đồ vật. Đếm số hình trong mỗi hàng để biết số lượng của hàng đó.`,
        [vd(
          R`Biểu đồ tranh có hàng táo vẽ $6$ quả và hàng cam vẽ $4$ quả. Loại nào nhiều hơn, và nhiều hơn mấy quả?`,
          [
            buoc(R`Hàng táo có $6$ hình, hàng cam có $4$ hình.`, R`Mỗi hình vẽ thay cho một quả, nên đếm hình là đếm quả.`),
            buoc(R`Táo nhiều hơn cam $6-4=2$ quả.`, R`So sánh hai hàng bằng phép trừ số lớn cho số bé.`),
          ],
          R`Táo nhiều hơn cam $2$ quả.`,
          [{ expr: "6-4", expect: "2" }],
        )],
        [
          luyen(R`Hàng mèo vẽ $3$ con, hàng chó vẽ $5$ con. Có tất cả bao nhiêu con vật?`, R`Có tất cả $8$ con vật.`, [{ expr: "3+5", expect: "8" }], R`Gộp hai hàng lại: $3+5=8$ con vật.`),
          luyen(R`Hàng bút vẽ $7$ chiếc, hàng thước vẽ $7$ chiếc. Hàng nào nhiều hơn?`, R`Hai hàng bằng nhau.`, [{ expr: "7-7", expect: "0" }], R`Hai hàng cùng có $7$ hình nên số lượng bằng nhau.`),
          luyen(R`Ba hàng vẽ lần lượt $2$, $4$ và $6$ bông hoa. Hàng nhiều nhất hơn hàng ít nhất mấy bông?`, R`Hơn $4$ bông.`, [{ expr: "6-2", expect: "4" }], R`Hàng nhiều nhất có $6$ bông, hàng ít nhất có $2$ bông, hiệu là $4$.`),
        ],
        {
          figure: "bar",
          whyTrue: R`Mỗi hình vẽ ứng với đúng một đồ vật, nên hàng dài hơn là hàng có nhiều đồ vật hơn. Nhìn độ dài các hàng là so sánh được ngay, chưa cần đếm.`,
          pitfalls: R`Vẽ các hình to nhỏ khác nhau hoặc không thẳng cột. Khi đó hàng dài hơn chưa chắc có nhiều hình hơn.`,
        },
      ),
    ]),
  ],
};

/** Bài luyện thứ tư của từng bài, thêm vào cuối danh sách bài luyện có sẵn. */
const thuTu: Record<string, GradeDrill> = {
  "bang-nhan": luyen(R`Mỗi bạn có $5$ cái kẹo. Có $6$ bạn như thế. Hỏi tất cả có bao nhiêu cái kẹo?`, R`Có tất cả $30$ cái kẹo.`, [{ expr: "5*6", expect: "30" }], R`Mỗi bạn có $5$ cái, $6$ bạn nên lấy $5\times 6=30$.`),
  "bang-chia": luyen(R`Số nào nhân với $5$ bằng $30$?`, R`Số đó là $6$.`, [{ expr: "30/5", expect: "6" }], R`Muốn tìm số đó, lấy $30$ chia $5$ được $6$. Kiểm tra: $5\times 6=30$.`),
  "chia-2-5": luyen(R`Một nửa của $16$ bằng bao nhiêu?`, R`Một nửa của $16$ là $8$.`, [{ expr: "16/2", expect: "8" }], R`Lấy một nửa là chia cho $2$: $16:2=8$.`),
  "tram": luyen(R`Số $605$ gồm mấy trăm, mấy chục và mấy đơn vị?`, R`Số $605$ gồm $6$ trăm, $0$ chục và $5$ đơn vị.`, [{ expr: "6*100+0*10+5", expect: "605" }], R`Chữ số hàng chục là $0$ nên không có chục nào. Ghép lại: $600+5=605$.`),
  "so-sanh-tram": luyen(R`Số liền sau của $399$ là số nào?`, R`Số liền sau là $400$.`, [{ expr: "399+1", expect: "400" }], R`Số liền sau là số đó cộng $1$. Thêm $1$ vào $399$ được $400$.`),
  "cong-tru-1000": luyen(R`Tính $300+450-200$.`, R`Kết quả bằng $550$.`, [{ expr: "300+450-200", expect: "550" }], R`Làm từ trái sang phải: $300+450=750$, rồi $750-200=550$.`),
  "gap-khuc": luyen(R`Đường gấp khúc có ba đoạn dài $6$, $7$ và $9$ xentimét. Cả đường gấp khúc dài bao nhiêu xentimét?`, R`Cả đường dài $22$ xentimét.`, [{ expr: "6+7+9", expect: "22" }], R`Độ dài đường gấp khúc là tổng các đoạn: $6+7+9=22$.`),
  "met-cm": luyen(R`Sợi dây dài $2$ mét. Cắt đi $50$ xentimét. Còn lại bao nhiêu xentimét?`, R`Còn lại $150$ xentimét.`, [{ expr: "2*100-50", expect: "150" }], R`Đổi $2$ mét ra $200$ xentimét. Rồi $200-50=150$.`),
  "kg-lit": luyen(R`Nga mua $3$ kilôgam gạo và $2$ kilôgam đường, rồi dùng hết $1$ kilôgam gạo. Nga còn bao nhiêu kilôgam gạo và đường?`, R`Nga còn $4$ kilôgam.`, [{ expr: "3+2-1", expect: "4" }], R`Gộp lại được $3+2=5$ kilôgam, dùng $1$ kilôgam nên còn $5-1=4$.`),
  "gio-phut": luyen(R`Một giờ có $60$ phút. Hai giờ có bao nhiêu phút?`, R`Hai giờ có $120$ phút.`, [{ expr: "60*2", expect: "120" }], R`Hai giờ gồm hai lần $60$ phút: $60\times 2=120$.`),
  "hinh-khoi": luyen(R`Có $4$ khối cầu và $6$ khối trụ. Khối trụ nhiều hơn khối cầu mấy khối?`, R`Nhiều hơn $2$ khối.`, [{ expr: "6-4", expect: "2" }], R`Lấy số khối trụ trừ số khối cầu: $6-4=2$.`),
  "bieu-do-tranh": luyen(R`Hàng táo vẽ $9$ quả, hàng cam vẽ $4$ quả. Cần vẽ thêm mấy quả cam để hai hàng bằng nhau?`, R`Cần vẽ thêm $5$ quả cam.`, [{ expr: "9-4", expect: "5" }], R`Cam kém táo $9-4=5$ quả, nên cần vẽ thêm $5$ quả cam.`),
  "nhieu-hon": luyen(R`Lan có $15$ nhãn vở, Mai có nhiều hơn Lan $6$ nhãn vở. Hà có ít hơn Mai $4$ nhãn vở. Hà có bao nhiêu nhãn vở?`, R`Hà có $17$ nhãn vở.`, [{ expr: "15+6-4", expect: "17" }], R`Mai có $15+6=21$ nhãn vở. Hà ít hơn Mai $4$ nên có $21-4=17$.`),
  "chia-deu-2": luyen(R`Có $35$ quả xoài xếp vào các túi, mỗi túi $5$ quả. Cần bao nhiêu túi?`, R`Cần $7$ túi.`, [{ expr: "35/5", expect: "7" }], R`Chia $35$ quả thành các nhóm $5$ quả: $35:5=7$ nhóm.`),
};

function themBaiLuyen(book: GradeBook): GradeBook {
  return {
    ...book,
    chapters: book.chapters.map((chapter) => ({
      ...chapter,
      lessons: chapter.lessons.map((lesson) => {
        const extra = thuTu[lesson.id];
        return extra && lesson.drills.length === 3 ? { ...lesson, drills: [...lesson.drills, extra] } : lesson;
      }),
    })),
  };
}

/** Bài luyện thứ năm của từng bài: câu đúng/sai bốn ý, thêm sau bài luyện thứ tư. */
const thuNam: Record<string, GradeDrill> = {
  "cong-nho": {
    prompt: R`Hà tính $27+15$ bằng cách đặt tính thẳng cột: khi hàng đơn vị được từ $10$ trở lên thì viết chữ số đơn vị và nhớ $1$ sang hàng chục. Xét các ý sau:`,
    answer: R`Ý a đúng, ý b đúng, ý c đúng, ý d sai.`,
    why: R`Hàng đơn vị $7+5=12$ nên viết $2$ nhớ $1$. Hàng chục phải cộng cả số nhớ: $2+1+1=4$, nên $27+15=42$. Nếu quên số nhớ sẽ ra $32$. Phép $36+8=44$ cũng đúng.`,
    checks: [{ expr: "7+5", expect: "12" }, { expr: "2+1+1", expect: "4" }, { expr: "27+15", expect: "42" }, { expr: "36+8", expect: "44" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Kết quả của $27+15$ là $42$.`,
        R`Hàng đơn vị: $7+5=12$, viết $2$ nhớ $1$.`,
        R`Tính $36+8$ được $44$.`,
        R`Hàng chục chỉ cộng $2+1=3$, không cộng số nhớ.`,
      ],
      truth: [true, true, true, false],
    },
  },
  "tru-nho": {
    prompt: R`Hà tính $42-15$ bằng cách đặt tính thẳng cột: khi hàng đơn vị không đủ trừ thì mượn $1$ chục, tức là thêm $10$ đơn vị. Xét các ý sau:`,
    answer: R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`,
    why: R`Hàng đơn vị mượn thành $12-5=7$. Chục của $42$ đã cho mượn $1$ nên chỉ còn $3$, và $3-1=2$, được $42-15=27$. Nếu không bớt chục đã mượn sẽ ra kết quả sai. Phép $30-7=23$ là đúng.`,
    checks: [{ expr: "12-5", expect: "7" }, { expr: "3-1", expect: "2" }, { expr: "42-15", expect: "27" }, { expr: "30-7", expect: "23" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Tính $30-7$ được $23$.`,
        R`Sau khi mượn, hàng chục của $42$ vẫn tính là $4$, nên hàng chục của hiệu là $3$.`,
        R`Vì $2$ không trừ được $5$, ta mượn $1$ chục và tính $12-5=7$.`,
        R`Kết quả của $42-15$ là $33$.`,
      ],
      truth: [true, false, true, false],
    },
  },
  "bang-nhan": {
    prompt: R`Mỗi bạn có $5$ cái kẹo và có $6$ bạn như thế. Nhân là cộng nhiều lần cùng một số. Xét các ý sau:`,
    answer: R`Ý a sai, ý b đúng, ý c đúng, ý d đúng.`,
    why: R`Có $6$ bạn, mỗi bạn $5$ cái kẹo nên có $5\times 6=30$ cái. Phép $5\times 6$ không phải cộng $5+6=11$ mà là cộng $5$ sáu lần. Lấy $5\times 5=25$ thêm một lần $5$ cũng được $30$, và $2\times 6=12$ đúng.`,
    checks: [{ expr: "5*6", expect: "30" }, { expr: "2*6", expect: "12" }, { expr: "5*5+5", expect: "30" }, { expr: "5+6", expect: "11" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Tính $5\times 6$ được $11$.`,
        R`Tính $2\times 6$ được $12$.`,
        R`Tất cả có $30$ cái kẹo.`,
        R`Nếu quên $5\times 6$, lấy $5\times 5=25$ rồi thêm một lần $5$ thì được $30$.`,
      ],
      truth: [false, true, true, true],
    },
  },
  "bang-chia": {
    prompt: R`Có $20$ cái kẹo chia đều cho $4$ bạn. Biết phép nhân thì tìm được phép chia. Xét các ý sau:`,
    answer: R`Ý a sai, ý b sai, ý c đúng, ý d đúng.`,
    why: R`Số bị chia là tổng số kẹo nên phép chia đúng là $20:4=5$, không phải $4:20$. Vì $4\times 5=20$ nên $20:4=5$. Còn $18:2=9$ vì $2\times 9=18$, nên $8$ là sai.`,
    checks: [{ expr: "20/4", expect: "5" }, { expr: "4*5", expect: "20" }, { expr: "18/2", expect: "9" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Tính $18:2$ được $8$.`,
        R`Phép tính đúng là $4:20$.`,
        R`Mỗi bạn được $5$ cái kẹo.`,
        R`Vì $4\times 5=20$ nên $20:4=5$.`,
      ],
      truth: [false, false, true, true],
    },
  },
  "chia-2-5": {
    prompt: R`Có $20$ chiếc đũa ghép thành từng đôi, mỗi đôi $2$ chiếc. Bảng chia $2$ và $5$ đọc ngược từ bảng nhân. Xét các ý sau:`,
    answer: R`Ý a sai, ý b sai, ý c đúng, ý d đúng.`,
    why: R`Có $20:2=10$ đôi đũa và $45:5=9$ vì $5\times 9=45$. Từ $5\times 7=35$ thì $35:5=7$, thương là thừa số còn lại chứ không phải $5$. Một nửa là chia $2$: nửa của $16$ là $16:2=8$.`,
    checks: [{ expr: "20/2", expect: "10" }, { expr: "35/5", expect: "7" }, { expr: "45/5", expect: "9" }, { expr: "16/2", expect: "8" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Một nửa của $16$ là $32$.`,
        R`Vì $5\times 7=35$ nên $35:5=5$.`,
        R`Tính $45:5$ được $9$.`,
        R`Ghép được $10$ đôi đũa.`,
      ],
      truth: [false, false, true, true],
    },
  },
  "tram": {
    prompt: R`Mười chục gộp thành một trăm. Mỗi chữ số của một số đứng ở một hàng và chữ số $0$ dùng để giữ chỗ hàng không có. Xét các ý sau:`,
    answer: R`Ý a sai, ý b sai, ý c đúng, ý d đúng.`,
    why: R`Ba trăm là $3\times 100=300$ và $400+50=450$ đúng. Số có $3$ trăm và $5$ đơn vị phải viết $0$ ở hàng chục, thành $305$ chứ không phải $35$. Số $460$ gồm $4$ trăm, $6$ chục và $0$ đơn vị.`,
    checks: [{ expr: "3*100", expect: "300" }, { expr: "300+5", expect: "305" }, { expr: "400+50", expect: "450" }, { expr: "4*100+6*10", expect: "460" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Số $460$ gồm $4$ trăm, $0$ chục và $6$ đơn vị.`,
        R`Số gồm $3$ trăm và $5$ đơn vị là $35$.`,
        R`Ba trăm bằng $300$.`,
        R`Tính $400+50$ được $450$.`,
      ],
      truth: [false, false, true, true],
    },
  },
  "so-sanh-tram": {
    prompt: R`Mai so sánh các số có ba chữ số: nhìn hàng trăm trước, hàng trăm bằng nhau thì so hàng chục, rồi mới đến hàng đơn vị. Xét các ý sau:`,
    answer: R`Ý a sai, ý b sai, ý c đúng, ý d đúng.`,
    why: R`So hàng trăm trước: $802$ có $8$ trăm nên lớn hơn $280$ có $2$ trăm. Hai số $305$ và $350$ cùng $3$ trăm nên so hàng chục, $0<5$. Số liền sau của $399$ là $400$. Hai số $640$ và $604$ cùng $6$ trăm, mà $4$ chục lớn hơn $0$ chục nên $640>604$.`,
    checks: [{ expr: "802-280", expect: "522" }, { expr: "350-305", expect: "45" }, { expr: "399+1", expect: "400" }, { expr: "640-604", expect: "36" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`$280>802$ vì chữ số $8$ lớn hơn chữ số $2$.`,
        R`$640<604$.`,
        R`$305<350$ vì hàng trăm bằng nhau và $0$ chục ít hơn $5$ chục.`,
        R`Số liền sau của $399$ là $400$.`,
      ],
      truth: [false, false, true, true],
    },
  },
  "cong-tru-1000": {
    prompt: R`Một trường có $416$ bạn nam và $389$ bạn nữ. Khi cộng trừ các số có nhiều chữ số, ta đặt tính thẳng cột, tính từ phải sang trái. Xét các ý sau:`,
    answer: R`Ý a đúng, ý b đúng, ý c sai, ý d đúng.`,
    why: R`Tổng số bạn là $416+389=805$ và số bạn nam hơn là $416-389=27$. Phép $562-238=324$: hàng đơn vị mượn thành $12-8=4$, hàng chục $5-3=2$, hàng trăm $5-2=3$, nên không phải $334$. Đặt tính luôn phải thẳng cột hàng đơn vị.`,
    checks: [{ expr: "416+389", expect: "805" }, { expr: "416-389", expect: "27" }, { expr: "562-238", expect: "324" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Khi cộng số có hai chữ số với số có ba chữ số, chữ số hàng đơn vị phải đặt thẳng cột với hàng đơn vị.`,
        R`Bạn nam nhiều hơn bạn nữ $27$ bạn.`,
        R`Tính $562-238$ được $334$.`,
        R`Trường có tất cả $805$ bạn.`,
      ],
      truth: [true, true, false, true],
    },
  },
  "gap-khuc": {
    prompt: R`Đường gấp khúc $ABCD$ có ba đoạn thẳng: $AB=6$ cm, $BC=7$ cm và $CD=9$ cm. Xét các ý sau:`,
    answer: R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`,
    why: R`Độ dài đường gấp khúc là tổng ba đoạn: $6+7+9=22$ cm, không chỉ là $6+7=13$ cm. Hai đoạn $BC$ và $CD$ dài $7+9=16$ cm. Muốn cộng $2$ m với $50$ cm phải đổi cùng một đơn vị trước, chẳng hạn $200+50=250$ cm.`,
    checks: [{ expr: "6+7+9", expect: "22" }, { expr: "6+7", expect: "13" }, { expr: "7+9", expect: "16" }, { expr: "200+50", expect: "250" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Cả đường gấp khúc dài $22$ cm.`,
        R`Cả đường gấp khúc dài $13$ cm.`,
        R`Hai đoạn $BC$ và $CD$ dài tổng cộng $16$ cm.`,
        R`Có thể cộng ngay $2$ m với $50$ cm thành $52$ mà không cần đổi đơn vị.`,
      ],
      truth: [true, false, true, false],
    },
  },
  "met-cm": {
    prompt: R`Một mét bằng $100$ xentimét. Đổi mét ra xentimét thì số lớn lên, đổi xentimét ra mét thì số nhỏ đi. Xét các ý sau:`,
    answer: R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`,
    why: R`Đổi $5$ m ra xentimét: $5\times 100=500$ cm. Đổi $400$ cm ra mét phải chia: $400:100=4$ m. Dây $2$ m là $200$ cm, bớt $50$ cm còn $150$ cm. Đoạn $1$ m và $20$ cm phải đổi cùng đơn vị: $100+20=120$ cm, không phải $21$.`,
    checks: [{ expr: "5*100", expect: "500" }, { expr: "400/100", expect: "4" }, { expr: "2*100-50", expect: "150" }, { expr: "100+20", expect: "120" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`$5$ m bằng $500$ cm.`,
        R`Đoạn $1$ m nối với đoạn $20$ cm dài $21$ cm.`,
        R`Sợi dây dài $2$ m, cắt đi $50$ cm thì còn lại $150$ cm.`,
        R`Đổi $400$ cm ra mét thì nhân $400$ với $100$.`,
      ],
      truth: [true, false, true, false],
    },
  },
  "kg-lit": {
    prompt: R`Kilôgam (kg) dùng để cân vật nặng, lít (l) dùng để đo lượng nước. Chỉ cộng hoặc trừ các số đo cùng đơn vị. Xét các ý sau:`,
    answer: R`Ý a đúng, ý b đúng, ý c sai, ý d sai.`,
    why: R`Can to hơn can nhỏ $10-4=6$ lít. Năm chai chứa $5\times 2=10$ lít. Gạo đã dùng là bớt đi nên còn $50-18=32$ kg, không phải $68$ kg. Kilôgam đo cân nặng còn lít đo lượng nước, hai đơn vị khác nhau nên không cộng với nhau.`,
    checks: [{ expr: "10-4", expect: "6" }, { expr: "50-18", expect: "32" }, { expr: "5*2", expect: "10" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Can to chứa $10$ lít nước, can nhỏ chứa $4$ lít nước. Can to chứa nhiều hơn can nhỏ $6$ lít.`,
        R`Mỗi chai chứa $2$ lít, năm chai như thế chứa $10$ lít.`,
        R`Bao gạo nặng $50$ kg, đã dùng $18$ kg. Còn lại $68$ kg.`,
        R`Có thể lấy $50$ kg gạo cộng với $10$ lít nước được $60$.`,
      ],
      truth: [true, true, false, false],
    },
  },
  "gio-phut": {
    prompt: R`Một giờ có $60$ phút và mỗi số trên mặt đồng hồ cách nhau $5$ phút. Xét các ý sau:`,
    answer: R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`,
    why: R`Mỗi số cách nhau $5$ phút nên số $6$ ứng với $6\times 5=30$ phút và số $3$ ứng với $3\times 5=15$ phút. Nửa giờ là $60:2=30$ phút. Hai giờ có $2\times 60=120$ phút, không phải $100$ phút.`,
    checks: [{ expr: "6*5", expect: "30" }, { expr: "60/2", expect: "30" }, { expr: "2*60", expect: "120" }, { expr: "3*5", expect: "15" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Nửa giờ có $30$ phút.`,
        R`Khi kim phút chỉ số $6$ thì đã qua $6$ phút.`,
        R`Khi kim phút chỉ số $3$ thì đã qua $15$ phút.`,
        R`Hai giờ có $100$ phút.`,
      ],
      truth: [true, false, true, false],
    },
  },
  "hinh-khoi": {
    prompt: R`Khối trụ có $2$ mặt đáy hình tròn. Hình tứ giác là hình khép kín có $4$ cạnh thẳng và $4$ đỉnh. Xét các ý sau:`,
    answer: R`Ý a sai, ý b đúng, ý c sai, ý d đúng.`,
    why: R`Mọi hình khép kín có $4$ cạnh thẳng đều là tứ giác, kể cả khi méo. Hai hình tứ giác có $2\times 4=8$ đỉnh. Bốn khối trụ có $4\times 2=8$ mặt đáy, không phải $4$. Khối trụ nhiều hơn khối cầu $6-4=2$ khối, không phải $6+4=10$ khối.`,
    checks: [{ expr: "2*4", expect: "8" }, { expr: "4*2", expect: "8" }, { expr: "6-4", expect: "2" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Có $4$ khối cầu và $6$ khối trụ thì khối trụ nhiều hơn khối cầu $10$ khối.`,
        R`Hai hình tứ giác rời nhau có tất cả $8$ đỉnh.`,
        R`Bốn khối trụ có tất cả $4$ mặt đáy.`,
        R`Hình tứ giác bị méo vẫn là hình tứ giác.`,
      ],
      truth: [false, true, false, true],
    },
  },
  "bieu-do-tranh": {
    prompt: R`Biểu đồ tranh có ba hàng, mỗi hình là một con vật và các hình to bằng nhau, thẳng cột: hàng mèo vẽ $3$ hình, hàng chó vẽ $5$ hình, hàng thỏ vẽ $9$ hình. Xét các ý sau:`,
    answer: R`Ý a sai, ý b đúng, ý c sai, ý d đúng.`,
    why: R`Mỗi hình là một con nên mèo và chó có $3+5=8$ con. Chó nhiều hơn mèo $5-3=2$ con, không phải $3$ con. Thỏ nhiều hơn mèo $9-3=6$ con và nhiều hơn chó $9-5=4$ con, không phải $5$ con.`,
    checks: [{ expr: "3+5", expect: "8" }, { expr: "5-3", expect: "2" }, { expr: "9-3", expect: "6" }, { expr: "9-5", expect: "4" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Thỏ nhiều hơn chó $5$ con.`,
        R`Mèo và chó có tất cả $8$ con.`,
        R`Chó nhiều hơn mèo $3$ con.`,
        R`Thỏ nhiều hơn mèo $6$ con.`,
      ],
      truth: [false, true, false, true],
    },
  },
  "nhieu-hon": {
    prompt: R`Nga có $20$ cái kẹo, ít hơn Hà $8$ cái kẹo. Xét các ý sau:`,
    answer: R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`,
    why: R`Nga ít hơn Hà $8$ cái nên Hà nhiều hơn, ta cộng: $20+8=28$ cái, không trừ ra $12$ cái. Hai bạn có $20+28=48$ cái. Người ít hơn là Nga, nên không thể nói Nga nhiều hơn Hà.`,
    checks: [{ expr: "20+8", expect: "28" }, { expr: "20-8", expect: "12" }, { expr: "20+28", expect: "48" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Hai bạn có tất cả $48$ cái kẹo.`,
        R`Nga nhiều hơn Hà $8$ cái kẹo.`,
        R`Hà có $28$ cái kẹo.`,
        R`Hà có $12$ cái kẹo.`,
      ],
      truth: [true, false, true, false],
    },
  },
  "chia-deu-2": {
    prompt: R`Có $24$ chiếc kẹo chia đều cho $4$ bạn. Muốn kiểm tra phép chia đều, ta nhân lại. Xét các ý sau:`,
    answer: R`Ý a sai, ý b đúng, ý c đúng, ý d đúng.`,
    why: R`Số bị chia là tổng số kẹo nên $24:4=6$ chiếc, và kiểm tra $4\times 6=24$. Khi cô cho thêm $3$ chiếc thì mỗi bạn có $6+3=9$ chiếc. Xếp xoài là chia theo nhóm: $35:5=7$ túi. Không thể viết $4:24$.`,
    checks: [{ expr: "24/4", expect: "6" }, { expr: "6+3", expect: "9" }, { expr: "35/5", expect: "7" }, { expr: "4*6", expect: "24" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Phép chia đúng là $4:24$.`,
        R`Mỗi bạn được $6$ chiếc kẹo.`,
        R`Có $35$ quả xoài xếp vào các túi, mỗi túi $5$ quả thì cần $7$ túi.`,
        R`Cô cho mỗi bạn thêm $3$ chiếc thì mỗi bạn có $9$ chiếc kẹo.`,
      ],
      truth: [false, true, true, true],
    },
  },
  "tiet-kiem": {
    prompt: R`Quyển sách giá $64$ nghìn đồng. Mai đã có $38$ nghìn đồng và mẹ cho thêm $10$ nghìn đồng. Xét các ý sau:`,
    answer: R`Ý a sai, ý b sai, ý c đúng, ý d đúng.`,
    why: R`Sau khi mẹ cho, Mai có $38+10=48$ nghìn đồng. Còn thiếu $64-48=16$ nghìn đồng. Số $26$ là $64-38$, quên tiền mẹ cho; còn $64$ nghìn là toàn bộ giá sách chứ không phải phần còn thiếu.`,
    checks: [{ expr: "38+10", expect: "48" }, { expr: "64-48", expect: "16" }, { expr: "64-38", expect: "26" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Mai còn cần thêm $26$ nghìn đồng.`,
        R`Mai còn cần thêm $64$ nghìn đồng.`,
        R`Mai có tất cả $48$ nghìn đồng.`,
        R`Mai còn cần thêm $16$ nghìn đồng.`,
      ],
      truth: [false, false, true, true],
    },
  },
  "gio-hang": {
    prompt: R`Mua một hộp bút giá $24$ nghìn đồng, một quyển sổ giá $18$ nghìn đồng và một cục tẩy giá $5$ nghìn đồng. Xét các ý sau:`,
    answer: R`Ý a sai, ý b đúng, ý c sai, ý d đúng.`,
    why: R`Hộp bút và quyển sổ hết $24+18=42$ nghìn đồng. Thêm cục tẩy thì cả ba món hết $42+5=47$ nghìn đồng, không dừng ở $42$. Quyển sổ và cục tẩy hết $18+5=23$ nghìn đồng, không phải $13$.`,
    checks: [{ expr: "24+18", expect: "42" }, { expr: "24+18+5", expect: "47" }, { expr: "18+5", expect: "23" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Quyển sổ và cục tẩy hết $13$ nghìn đồng.`,
        R`Cả ba món hết $47$ nghìn đồng.`,
        R`Cả ba món hết $42$ nghìn đồng.`,
        R`Hộp bút và quyển sổ hết $42$ nghìn đồng.`,
      ],
      truth: [false, true, false, true],
    },
  },
};

function themBaiNam(book: GradeBook): GradeBook {
  return {
    ...book,
    chapters: book.chapters.map((chapter) => ({
      ...chapter,
      lessons: chapter.lessons.map((lesson) => {
        const extra = thuNam[lesson.id];
        return extra && lesson.drills.length === 4 ? { ...lesson, drills: [...lesson.drills, extra] } : lesson;
      }),
    })),
  };
}

/** Chương bài toán bổ sung nằm cuối sách của lớp. */
export const lop02: GradeBook = applyNew02(themBaiNam(themBaiLuyen(extendBook(source, {
  ...lop02Base,
  chapters: [...lop02Base.chapters, lop2BaiToan],
}))));
