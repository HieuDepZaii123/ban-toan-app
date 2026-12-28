use super::{Node, Node::*};

pub(super) static LOP01: Node = Object(&[
    ("grade", Int(1)),
    ("band", Text("tieu-hoc")),
    ("title", Text("Các số đến 10 và đến 100, phép cộng, phép trừ, hình quen thuộc.")),
    ("titleEn", Text("Numbers to 10 and to 100, addition, subtraction and familiar shapes.")),
    ("chapters", List(&[
        Object(&[
            ("id", Text("so-10")),
            ("title", Text("Các số đến 10")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("dem-10")),
                    ("title", Text("Đếm các số từ 1 đến 10")),
                    ("summary", Text("Các số $1;\\ 2;\\ 3;\\ 4;\\ 5;\\ 6;\\ 7;\\ 8;\\ 9;\\ 10$ đi liền nhau. Số đứng sau lớn hơn số đứng trước đúng $1$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Có $4$ ngôi sao. Đếm thêm một ngôi. Hỏi được số mấy?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Số đứng ngay sau $4$ là $5$.")),
                                    ("why", Text("Trên dãy số, mỗi bước đếm thêm một đơn vị.")),
                                ]),
                                Object(&[("claim", Text("Vậy đếm được số $5$.")), ("why", Text("Thêm một ngôi sao làm nhóm tăng từ bốn lên năm."))]),
                            ])),
                            ("ket", Text("Đếm được số $5$.")),
                            ("checks", List(&[Object(&[("expr", Text("4+1")), ("expect", Text("5"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Số đứng ngay sau $7$ là số nào?")),
                            ("answer", Text("Số đứng sau là $8$.")),
                            ("checks", List(&[Object(&[("expr", Text("7+1")), ("expect", Text("8"))])])),
                            ("why", Text("Số đứng ngay sau một số là số đó cộng thêm $1$. Sau $7$ là $8$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Số đứng ngay trước $6$ là số nào?")),
                            ("answer", Text("Số đứng trước là $5$.")),
                            ("checks", List(&[Object(&[("expr", Text("6-1")), ("expect", Text("5"))])])),
                            ("why", Text("Số đứng ngay trước một số là số đó bớt đi $1$. Trước $6$ là $5$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đếm $3$ rồi đếm thêm $1$. Được số nào?")),
                            ("answer", Text("Được số $4$.")),
                            ("checks", List(&[Object(&[("expr", Text("3+1")), ("expect", Text("4"))])])),
                            ("why", Text("Đếm thêm một là đi một bước trên dãy số. Từ $3$ tới $4$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Counting from 1 to 10")),
                    ("figure", Text("count")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("so-sanh")),
                    ("title", Text("So sánh hai số")),
                    ("summary", Text("Số nào đứng sau trên dãy đếm thì lớn hơn. Dấu $>$ đọc là lớn hơn. Dấu $<$ đọc là bé hơn.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("So sánh $8$ và $5$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Đếm từ $5$ còn phải đi tiếp mới tới $8$.")),
                                    ("why", Text("Số $8$ đứng sau số $5$ trên dãy đếm.")),
                                ]),
                                Object(&[("claim", Text("Vậy $8>5$.")), ("why", Text("Số đứng sau lớn hơn số đứng trước."))]),
                            ])),
                            ("ket", Text("Ta có $8>5$.")),
                            ("checks", List(&[Object(&[("expr", Text("8-5")), ("expect", Text("3"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Số nào lớn hơn, $2$ hay $9$?")),
                            ("answer", Text("Số $9$ lớn hơn số $2$.")),
                            ("checks", List(&[Object(&[("expr", Text("9-2")), ("expect", Text("7"))])])),
                            ("why", Text("Số $9$ đứng sau số $2$ trên dãy đếm, nên $9$ lớn hơn $2$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Số đứng ngay sau $3$ và số đứng ngay trước $5$ có phải cùng một số không?")),
                            ("answer", Text("Có. Cả hai cách đều ra số $4$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("3+1")), ("expect", Text("4"))]),
                                Object(&[("expr", Text("5-1")), ("expect", Text("4"))]),
                            ])),
                            ("why", Text("Số sau $3$ là $3$ thêm $1$. Số trước $5$ là $5$ bớt $1$. Hai kết quả cùng bằng $4$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Số $1$ và số $10$, số nào bé hơn?")),
                            ("answer", Text("Số $1$ bé hơn số $10$.")),
                            ("checks", List(&[Object(&[("expr", Text("10-1")), ("expect", Text("9"))])])),
                            ("why", Text("Số $1$ đứng trước số $10$. Số đứng trước thì bé hơn.")),
                        ]),
                    ])),
                    ("titleEn", Text("Comparing two numbers")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("hoc-may-1")),
                    ("title", Text("Đếm phiếu của năm cây")),
                    ("titleEn", Text("Counting five votes")),
                    ("summary", Text("Mỗi cây giơ một thẻ ghi 0 hoặc 1. Bên có nhiều thẻ hơn sẽ thắng.")),
                    ("dataNote", Text("Thử trên mô phỏng với bộ số riêng. Kéo thanh trượt đến 4 rồi đếm các số 1 bên phải.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Có 5 thẻ, trong đó có 4 thẻ ghi 0. Có mấy thẻ ghi 1?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Ta có 5 thẻ và 4 thẻ ghi 0.")),
                                    ("why", Text("Bớt số thẻ ghi 0 khỏi cả nhóm.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $5-4=1$.")),
                                    ("why", Text("Mỗi thẻ còn lại đều ghi số 1.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 1 thẻ.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("5-4")),
                                    ("expect", Text("1")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Có 5 thẻ, trong đó có 1 thẻ ghi 0. Có mấy thẻ ghi 1?")),
                            ("answer", Text("Kết quả là 4 thẻ.")),
                            ("why", Text("Mỗi thẻ còn lại đều ghi số 1. Ta tính được $5-1=4$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("5-1")),
                                    ("expect", Text("4")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Bớt số thẻ ghi 0 khỏi cả nhóm."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(4)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Có 5 thẻ, trong đó có 3 thẻ ghi 0. Có mấy thẻ ghi 1?")),
                            ("answer", Text("Kết quả là 2 thẻ.")),
                            ("why", Text("Mỗi thẻ còn lại đều ghi số 1. Ta tính được $5-3=2$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("5-3")),
                                    ("expect", Text("2")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Bớt số thẻ ghi 0 khỏi cả nhóm."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(2)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Có 5 thẻ, trong đó có 5 thẻ ghi 0. Có mấy thẻ ghi 1?")),
                            ("answer", Text("Kết quả là 0 thẻ.")),
                            ("why", Text("Mỗi thẻ còn lại đều ghi số 1. Ta tính được $5-5=0$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("5-5")),
                                    ("expect", Text("0")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Bớt số thẻ ghi 0 khỏi cả nhóm."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(0)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text("Numbers to 10")),
        ]),
        Object(&[
            ("id", Text("cong-tru")),
            ("title", Text("Phép cộng và phép trừ trong phạm vi 10")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("cong-10")),
                    ("title", Text("Phép cộng trong phạm vi 10")),
                    ("summary", Text("Phép cộng gộp hai nhóm: $3+2$ là nhóm $3$ thêm nhóm $2$, được $5$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Có $3$ quả cam. Thêm $2$ quả. Hỏi có tất cả bao nhiêu quả?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Gộp $3$ quả với $2$ quả.")),
                                    ("why", Text("Phép cộng lấy đủ cả hai nhóm, không bỏ nhóm nào.")),
                                ]),
                                Object(&[("claim", Text("Đếm được $5$ quả.")), ("why", Text("Từ $3$ đếm tiếp hai bước: bốn, rồi năm."))]),
                            ])),
                            ("ket", Text("Có tất cả $5$ quả cam.")),
                            ("checks", List(&[Object(&[("expr", Text("3+2")), ("expect", Text("5"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $4+3$.")),
                            ("answer", Text("Tổng bằng $7$.")),
                            ("checks", List(&[Object(&[("expr", Text("4+3")), ("expect", Text("7"))])])),
                            ("why", Text("Gộp nhóm $4$ với nhóm $3$. Đếm tiếp từ $4$ được $7$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $6+4$.")),
                            ("answer", Text("Tổng bằng $10$.")),
                            ("checks", List(&[Object(&[("expr", Text("6+4")), ("expect", Text("10"))])])),
                            ("why", Text("Gộp $6$ với $4$ vẫn nằm trong phạm vi $10$. Tổng đúng bằng $10$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Có $1$ con cá, thêm $5$ con. Hỏi có tất cả bao nhiêu con?")),
                            ("answer", Text("Có tất cả $6$ con cá.")),
                            ("checks", List(&[Object(&[("expr", Text("1+5")), ("expect", Text("6"))])])),
                            ("why", Text("Phép cộng gộp cả hai nhóm cá. Một thêm năm được sáu.")),
                        ]),
                    ])),
                    ("titleEn", Text("Addition within 10")),
                    ("figure", Text("count")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("tru-10")),
                    ("title", Text("Phép trừ trong phạm vi 10")),
                    ("summary", Text("Phép trừ lấy bớt một nhóm ra khỏi nhóm lớn hơn: $7-3$ là từ $7$ bớt $3$, còn $4$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Có $7$ viên bi. Cho đi $3$ viên. Hỏi còn bao nhiêu viên?")),
                            ("steps", List(&[
                                Object(&[("claim", Text("Từ $7$ bớt đi $3$.")), ("why", Text("Phép trừ làm nhóm đầu giảm đúng số đã cho đi."))]),
                                Object(&[
                                    ("claim", Text("Còn $4$ viên bi.")),
                                    ("why", Text("Vì $7-3=4$. Lấy $4$ cộng lại $3$ thì được $7$, nên phép trừ đúng.")),
                                ]),
                            ])),
                            ("ket", Text("Còn $4$ viên bi.")),
                            ("checks", List(&[Object(&[("expr", Text("7-3")), ("expect", Text("4"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $9-2$.")),
                            ("answer", Text("Hiệu bằng $7$.")),
                            ("checks", List(&[Object(&[("expr", Text("9-2")), ("expect", Text("7"))])])),
                            ("why", Text("Bớt $2$ khỏi $9$ còn $7$. Lấy $7$ cộng lại $2$ thì được $9$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $10-6$.")),
                            ("answer", Text("Hiệu bằng $4$.")),
                            ("checks", List(&[Object(&[("expr", Text("10-6")), ("expect", Text("4"))])])),
                            ("why", Text("Từ $10$ bớt $6$ còn $4$. Phép trừ này nằm trong phạm vi $10$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Có $5$ cái kẹo, ăn hết $5$ cái. Hỏi còn bao nhiêu cái?")),
                            ("answer", Text("Còn $0$ cái kẹo.")),
                            ("checks", List(&[Object(&[("expr", Text("5-5")), ("expect", Text("0"))])])),
                            ("why", Text("Bớt hết nhóm đã có thì không còn cái nào. Hiệu bằng $0$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Subtraction within 10")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("hoc-may-tiep-1")),
                    ("title", Text("Thắng bao nhiêu phiếu?")),
                    ("titleEn", Text("How many votes ahead?")),
                    ("summary", Text("Mỗi cây chọn một màu. Ghép mỗi phiếu xanh với một phiếu vàng để xem bên nào còn dư.")),
                    ("dataNote", Text("Thử trên mô phỏng với bộ số riêng. Coi 1 là xanh, 0 là vàng. Tìm lúc xanh thắng sát nhất.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Xanh có 3 phiếu, vàng có 2 phiếu. Xanh hơn vàng mấy phiếu?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Hai phiếu vàng ghép được với hai trong ba phiếu xanh.")),
                                    ("why", Text("Ghép mỗi phiếu vàng với đúng một phiếu xanh.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $3-2=1$.")),
                                    ("why", Text("Mỗi đôi bỏ đi một phiếu mỗi bên nên số hơn kém vẫn giữ nguyên.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 1 phiếu.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("3-2")),
                                    ("expect", Text("1")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Xanh có 4 phiếu, vàng có 1 phiếu. Xanh hơn vàng mấy phiếu?")),
                            ("answer", Text("Kết quả là 3 phiếu.")),
                            ("why", Text("Mỗi đôi bỏ đi một phiếu mỗi bên nên số hơn kém vẫn giữ nguyên. Ta tính được $4-1=3$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("4-1")),
                                    ("expect", Text("3")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Ghép mỗi phiếu vàng với đúng một phiếu xanh."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(3)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Xanh có 5 phiếu, vàng có 0 phiếu. Xanh hơn vàng mấy phiếu?")),
                            ("answer", Text("Kết quả là 5 phiếu.")),
                            ("why", Text("Mỗi đôi bỏ đi một phiếu mỗi bên nên số hơn kém vẫn giữ nguyên. Ta tính được $5-0=5$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("5-0")),
                                    ("expect", Text("5")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Ghép mỗi phiếu vàng với đúng một phiếu xanh."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(5)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Xanh có 5 phiếu, vàng có 4 phiếu. Xanh hơn vàng mấy phiếu?")),
                            ("answer", Text("Kết quả là 1 phiếu.")),
                            ("why", Text("Mỗi đôi bỏ đi một phiếu mỗi bên nên số hơn kém vẫn giữ nguyên. Ta tính được $5-4=1$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("5-4")),
                                    ("expect", Text("1")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Ghép mỗi phiếu vàng với đúng một phiếu xanh."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(1)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text("Addition and subtraction within 10")),
        ]),
        Object(&[
            ("id", Text("so-100")),
            ("title", Text("Các số đến 100")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("chuc")),
                    ("title", Text("Chục và đơn vị")),
                    ("summary", Text("Số $10$ là một chục. Số có hai chữ số gồm chữ số hàng chục và chữ số hàng đơn vị, ví dụ $34$ là $3$ chục và $4$ đơn vị.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Số $34$ có mấy chục và mấy đơn vị?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Chữ số $3$ đứng ở hàng chục, nên có $3$ chục.")),
                                    ("why", Text("Hàng chục là chữ số bên trái của số có hai chữ số.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Chữ số $4$ là $4$ đơn vị, và $3$ chục với $4$ đơn vị bằng $34$.")),
                                    ("why", Text("Ba chục là $30$, thêm $4$ được $34$.")),
                                ]),
                            ])),
                            ("ket", Text("Số $34$ có $3$ chục và $4$ đơn vị.")),
                            ("checks", List(&[Object(&[("expr", Text("3*10+4")), ("expect", Text("34"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Hai chục bằng bao nhiêu?")),
                            ("answer", Text("Hai chục bằng $20$.")),
                            ("checks", List(&[Object(&[("expr", Text("2*10")), ("expect", Text("20"))])])),
                            ("why", Text("Mỗi chục là $10$ đơn vị. Hai chục là $2$ lần $10$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $50+7$.")),
                            ("answer", Text("Tổng bằng $57$.")),
                            ("checks", List(&[Object(&[("expr", Text("50+7")), ("expect", Text("57"))])])),
                            ("why", Text("Năm chục thêm $7$ đơn vị. Ghép hai hàng được số $57$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $20+30$.")),
                            ("answer", Text("Tổng bằng $50$.")),
                            ("checks", List(&[Object(&[("expr", Text("20+30")), ("expect", Text("50"))])])),
                            ("why", Text("Cộng các chục với nhau. Hai chục thêm ba chục được năm chục.")),
                        ]),
                    ])),
                    ("titleEn", Text("Tens and ones")),
                    ("figure", Text("segment")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("so-sanh-chuc")),
                    ("title", Text("So sánh số có hai chữ số")),
                    ("summary", Text("So sánh hàng chục trước. Nếu hàng chục bằng nhau thì so sánh hàng đơn vị. Số có hàng chục lớn hơn thì lớn hơn.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("So sánh $46$ và $38$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Số $46$ có $4$ chục, số $38$ có $3$ chục.")),
                                    ("why", Text("Hàng chục là chữ số bên trái. So sánh hàng này trước hàng đơn vị.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Vì $4>3$, ta có $46>38$.")),
                                    ("why", Text("Hàng chục lớn hơn thì cả số lớn hơn, dù hàng đơn vị có thể nhỏ hơn.")),
                                ]),
                            ])),
                            ("ket", Text("Số $46$ lớn hơn số $38$.")),
                            ("checks", List(&[Object(&[("expr", Text("4*10+6-(3*10+8)")), ("expect", Text("8"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Số nào lớn hơn, $25$ hay $52$?")),
                            ("answer", Text("Số $52$ lớn hơn số $25$.")),
                            ("checks", List(&[Object(&[("expr", Text("5*10+2-(2*10+5)")), ("expect", Text("27"))])])),
                            ("why", Text("Số $52$ có $5$ chục, số $25$ có $2$ chục. Hàng chục lớn hơn thì số lớn hơn.")),
                        ]),
                        Object(&[
                            ("prompt", Text("So sánh $61$ và $67$.")),
                            ("answer", Text("Số $67$ lớn hơn số $61$.")),
                            ("checks", List(&[Object(&[("expr", Text("67-61")), ("expect", Text("6"))])])),
                            ("why", Text("Hai số cùng $6$ chục, nên so sánh hàng đơn vị. Số $7$ lớn hơn số $1$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Ba chục và bảy đơn vị là số nào?")),
                            ("answer", Text("Số đó là $37$.")),
                            ("checks", List(&[Object(&[("expr", Text("3*10+7")), ("expect", Text("37"))])])),
                            ("why", Text("Ba chục là $30$, thêm $7$ đơn vị được $37$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Comparing two-digit numbers")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("cong-khong-nho")),
                    ("title", Text("Cộng không nhớ trong phạm vi 100")),
                    ("summary", Text("Cộng không nhớ là cộng từng hàng, hàng đơn vị không vượt quá $9$ và không nhớ sang hàng chục.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $42+35$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Hàng đơn vị: $2+5=7$.")),
                                    ("why", Text("Tổng hàng đơn vị nhỏ hơn $10$, nên không nhớ sang hàng chục.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Hàng chục: $4+3=7$. Tổng bằng $77$.")),
                                    ("why", Text("Mỗi hàng được cộng riêng. Ghép $7$ chục và $7$ đơn vị được $77$.")),
                                ]),
                            ])),
                            ("ket", Text("Tổng bằng $77$.")),
                            ("checks", List(&[Object(&[("expr", Text("42+35")), ("expect", Text("77"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $21+46$.")),
                            ("answer", Text("Tổng bằng $67$.")),
                            ("checks", List(&[Object(&[("expr", Text("21+46")), ("expect", Text("67"))])])),
                            ("why", Text("Hàng đơn vị $1+6$ và hàng chục $2+4$ đều không nhớ.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $50+30$.")),
                            ("answer", Text("Tổng bằng $80$.")),
                            ("checks", List(&[Object(&[("expr", Text("50+30")), ("expect", Text("80"))])])),
                            ("why", Text("Hai số tròn chục cộng theo hàng chục. Năm chục thêm ba chục được tám chục.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $14+5$.")),
                            ("answer", Text("Tổng bằng $19$.")),
                            ("checks", List(&[Object(&[("expr", Text("14+5")), ("expect", Text("19"))])])),
                            ("why", Text("Chỉ hàng đơn vị đổi. Phép $4+5$ bằng $9$, chưa tới $10$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $35+42$.")),
                            ("answer", Text("Tổng bằng $77$.")),
                            ("checks", List(&[Object(&[("expr", Text("35+42")), ("expect", Text("77"))])])),
                            ("why", Text("Hàng đơn vị $5+2$ và hàng chục $3+4$ đều không nhớ.")),
                        ]),
                    ])),
                    ("titleEn", Text("Adding without carrying within 100")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("tru-khong-nho")),
                    ("title", Text("Trừ không nhớ trong phạm vi 100")),
                    ("summary", Text("Trừ không nhớ là trừ từng hàng khi chữ số hàng đơn vị của số bị trừ không nhỏ hơn chữ số của số trừ. Không mượn sang hàng chục.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $57-24$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Hàng đơn vị: $7-4=3$.")),
                                    ("why", Text("Chữ số $7$ lớn hơn $4$, nên trừ được ngay và không mượn.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Hàng chục: $5-2=3$. Hiệu bằng $33$.")),
                                    ("why", Text("Hàng chục trừ riêng. Ghép $3$ chục và $3$ đơn vị được $33$.")),
                                ]),
                            ])),
                            ("ket", Text("Hiệu bằng $33$.")),
                            ("checks", List(&[Object(&[("expr", Text("57-24")), ("expect", Text("33"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $68-35$.")),
                            ("answer", Text("Hiệu bằng $33$.")),
                            ("checks", List(&[Object(&[("expr", Text("68-35")), ("expect", Text("33"))])])),
                            ("why", Text("Hàng đơn vị $8-5$ và hàng chục $6-3$ đều trừ được, không mượn.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $90-40$.")),
                            ("answer", Text("Hiệu bằng $50$.")),
                            ("checks", List(&[Object(&[("expr", Text("90-40")), ("expect", Text("50"))])])),
                            ("why", Text("Trừ các chục với nhau. Chín chục bớt bốn chục còn năm chục.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $29-6$.")),
                            ("answer", Text("Hiệu bằng $23$.")),
                            ("checks", List(&[Object(&[("expr", Text("29-6")), ("expect", Text("23"))])])),
                            ("why", Text("Chỉ hàng đơn vị đổi. Phép $9-6$ bằng $3$, hàng chục giữ nguyên.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $75-23$.")),
                            ("answer", Text("Hiệu bằng $52$.")),
                            ("checks", List(&[Object(&[("expr", Text("75-23")), ("expect", Text("52"))])])),
                            ("why", Text("Hàng đơn vị $5-3$ và hàng chục $7-2$ đều trừ được, không mượn.")),
                        ]),
                    ])),
                    ("titleEn", Text("Subtracting without borrowing within 100")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Numbers to 100")),
        ]),
        Object(&[
            ("id", Text("do-xem")),
            ("title", Text("Đo độ dài, xem giờ và xem lịch")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("hinh-quen")),
                    ("title", Text("Hình tròn, hình vuông và hình tam giác")),
                    ("summary", Text("Hình tròn có một đường cong khép kín. Hình vuông có $4$ cạnh. Hình tam giác có $3$ cạnh. Hình chữ nhật có $4$ cạnh.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Một hình tam giác có $3$ cạnh. Hai hình tam giác có tất cả bao nhiêu cạnh?")),
                            ("steps", List(&[
                                Object(&[("claim", Text("Mỗi hình có $3$ cạnh.")), ("why", Text("Đếm cạnh của một hình tam giác được ba."))]),
                                Object(&[
                                    ("claim", Text("Hai hình có $3+3=6$ cạnh.")),
                                    ("why", Text("Cộng số cạnh của từng hình. Mỗi cạnh được đếm một lần.")),
                                ]),
                            ])),
                            ("ket", Text("Hai hình có tất cả $6$ cạnh.")),
                            ("checks", List(&[Object(&[("expr", Text("3+3")), ("expect", Text("6"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Một hình tam giác và một hình vuông có tất cả bao nhiêu cạnh?")),
                            ("answer", Text("Có tất cả $7$ cạnh.")),
                            ("checks", List(&[Object(&[("expr", Text("3+4")), ("expect", Text("7"))])])),
                            ("why", Text("Tam giác có ba cạnh, hình vuông có bốn cạnh. Cộng hai số cạnh.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Ba hình tam giác có tất cả bao nhiêu cạnh?")),
                            ("answer", Text("Có tất cả $9$ cạnh.")),
                            ("checks", List(&[Object(&[("expr", Text("3*3")), ("expect", Text("9"))])])),
                            ("why", Text("Mỗi hình tam giác có ba cạnh. Ba hình thì lấy ba lần số ba.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hai hình chữ nhật có tất cả bao nhiêu cạnh?")),
                            ("answer", Text("Có tất cả $8$ cạnh.")),
                            ("checks", List(&[Object(&[("expr", Text("4+4")), ("expect", Text("8"))])])),
                            ("why", Text("Mỗi hình chữ nhật có bốn cạnh. Hai hình thì cộng bốn với bốn.")),
                        ]),
                    ])),
                    ("titleEn", Text("Circles, squares and triangles")),
                    ("figure", Text("basic-shapes")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("do-cm")),
                    ("title", Text("Đo độ dài bằng xentimét")),
                    ("summary", Text("Xentimét là đơn vị đo độ dài. Đoạn dài hơn thì số xentimét lớn hơn. Cộng hai đoạn khi muốn biết cả độ dài.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Một bút chì dài $12$ xentimét, một cục tẩy dài $3$ xentimét. Bút chì dài hơn tẩy bao nhiêu xentimét?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Lấy độ dài bút chì trừ độ dài tẩy.")),
                                    ("why", Text("Phần dài hơn là hiệu của hai số đo cùng đơn vị xentimét.")),
                                ]),
                                Object(&[("claim", Text("Hiệu bằng $12-3=9$ xentimét.")), ("why", Text("Phép trừ $12$ bớt $3$ còn $9$."))]),
                            ])),
                            ("ket", Text("Bút chì dài hơn $9$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("12-3")), ("expect", Text("9"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Đoạn $7$ xentimét nối với đoạn $2$ xentimét. Cả đoạn dài bao nhiêu?")),
                            ("answer", Text("Cả đoạn dài $9$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("7+2")), ("expect", Text("9"))])])),
                            ("why", Text("Hai đoạn cùng đơn vị xentimét thì cộng độ dài.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Thước dài $20$ xentimét, bút dài $15$ xentimét. Thước dài hơn bao nhiêu?")),
                            ("answer", Text("Thước dài hơn $5$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("20-15")), ("expect", Text("5"))])])),
                            ("why", Text("Hiệu hai số đo cho phần dài hơn.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Một gang tay dài $10$ xentimét. Hai gang tay đặt nối nhau dài bao nhiêu?")),
                            ("answer", Text("Dài $20$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("10+10")), ("expect", Text("20"))])])),
                            ("why", Text("Hai lần cùng một độ dài thì cộng hai số đo.")),
                        ]),
                    ])),
                    ("titleEn", Text("Measuring length in centimetres")),
                    ("figure", Text("segment")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("xem-gio")),
                    ("title", Text("Xem giờ đúng")),
                    ("summary", Text("Giờ đúng là lúc kim phút chỉ số $12$ và kim giờ chỉ một số. Từ $2$ giờ đúng đến $5$ giờ đúng là $3$ giờ.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Kim giờ chỉ số $3$, kim phút chỉ số $12$. Bây giờ là mấy giờ đúng? Từ lúc đó đến $6$ giờ đúng còn mấy giờ?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Kim phút ở số $12$ nên đang giờ đúng. Kim giờ ở số $3$, vậy là $3$ giờ đúng.")),
                                    ("why", Text("Giờ đúng khi kim phút chỉ đúng số $12$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Từ $3$ giờ đến $6$ giờ là $6-3=3$ giờ.")),
                                    ("why", Text("Trừ hai số trên mặt đồng hồ để biết khoảng giờ đúng.")),
                                ]),
                            ])),
                            ("ket", Text("Bây giờ là $3$ giờ đúng, và còn $3$ giờ nữa đến $6$ giờ đúng.")),
                            ("checks", List(&[Object(&[("expr", Text("6-3")), ("expect", Text("3"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Kim giờ chỉ $8$, kim phút chỉ $12$. Đó là mấy giờ đúng?")),
                            ("answer", Text("Đó là $8$ giờ đúng.")),
                            ("checks", List(&[Object(&[("expr", Text("7+1")), ("expect", Text("8"))])])),
                            ("why", Text("Kim phút ở số $12$ nghĩa là đúng giờ. Số kim giờ chỉ chính là số giờ.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Từ $1$ giờ đúng đến $4$ giờ đúng là mấy giờ?")),
                            ("answer", Text("Là $3$ giờ.")),
                            ("checks", List(&[Object(&[("expr", Text("4-1")), ("expect", Text("3"))])])),
                            ("why", Text("Hiệu hai giờ đúng trên mặt đồng hồ là khoảng thời gian.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Bây giờ $9$ giờ đúng. Thêm $1$ giờ nữa là mấy giờ?")),
                            ("answer", Text("Là $10$ giờ đúng.")),
                            ("checks", List(&[Object(&[("expr", Text("9+1")), ("expect", Text("10"))])])),
                            ("why", Text("Thêm một giờ đúng là đi tới số tiếp theo trên mặt đồng hồ.")),
                        ]),
                    ])),
                    ("titleEn", Text("Telling the time to the hour")),
                    ("figure", Text("clock")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("xem-lich")),
                    ("title", Text("Xem lịch")),
                    ("summary", Text("Một tuần có $7$ ngày. Lịch ghi ngày, tháng và năm. Biết số ngày đã qua trong tháng thì số ngày còn lại bằng số ngày của tháng trừ số ngày đã qua.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tháng $3$ có $31$ ngày. Đã qua $10$ ngày. Còn bao nhiêu ngày trong tháng?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tháng $3$ có $31$ ngày.")),
                                    ("why", Text("Nhìn lịch ở hàng tháng $3$ để biết tháng này có bao nhiêu ngày.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Còn $31-10=21$ ngày.")),
                                    ("why", Text("Số ngày còn lại là hiệu giữa số ngày của tháng và số ngày đã qua.")),
                                ]),
                            ])),
                            ("ket", Text("Còn $21$ ngày.")),
                            ("checks", List(&[Object(&[("expr", Text("31-10")), ("expect", Text("21"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Hai tuần có bao nhiêu ngày?")),
                            ("answer", Text("Hai tuần có $14$ ngày.")),
                            ("checks", List(&[Object(&[("expr", Text("7*2")), ("expect", Text("14"))])])),
                            ("why", Text("Mỗi tuần có bảy ngày. Hai tuần là hai lần bảy ngày.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tháng $4$ có $30$ ngày. Đã qua $12$ ngày. Còn bao nhiêu ngày?")),
                            ("answer", Text("Còn $18$ ngày.")),
                            ("checks", List(&[Object(&[("expr", Text("30-12")), ("expect", Text("18"))])])),
                            ("why", Text("Lấy số ngày của tháng trừ số ngày đã qua.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Một tuần đã qua $3$ ngày. Còn bao nhiêu ngày trong tuần?")),
                            ("answer", Text("Còn $4$ ngày.")),
                            ("checks", List(&[Object(&[("expr", Text("7-3")), ("expect", Text("4"))])])),
                            ("why", Text("Một tuần có bảy ngày. Bảy trừ ba ngày đã qua còn bốn ngày.")),
                        ]),
                    ])),
                    ("titleEn", Text("Reading a calendar")),
                    ("figure", Text("calendar")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Measuring length, telling the time and reading a calendar")),
        ]),
        Object(&[
            ("id", Text("kinh-te-1")),
            ("title", Text("Toán và kinh tế trong đời sống")),
            ("titleEn", Text("Everyday maths and economics")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("doi-the")),
                    ("title", Text("Đổi thẻ ở hội chợ")),
                    ("titleEn", Text("Trading tokens at the fair")),
                    ("summary", Text("Mỗi món quà cần một số thẻ. Chọn món vừa đủ thẻ rồi đếm xem còn lại bao nhiêu.")),
                    ("dataNote", Text("Số liệu giả định.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Có 6 thẻ, đổi một nhãn dán hết 2 thẻ. Còn mấy thẻ?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Cần đưa 2 thẻ.")),
                                    ("why", Text("Số thẻ đã dùng và số thẻ còn lại gộp thành số thẻ lúc đầu.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $6-2=4$.")),
                                    ("why", Text("Bớt số thẻ đã đưa cho quầy quà.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 4 thẻ.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("6-2")),
                                    ("expect", Text("4")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Có 5 thẻ, đổi một nhãn dán hết 1 thẻ. Còn mấy thẻ?")),
                            ("answer", Text("Kết quả là 4 thẻ.")),
                            ("why", Text("Bớt số thẻ đã đưa cho quầy quà. Ta tính được $5-1=4$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("5-1")),
                                    ("expect", Text("4")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Bớt số thẻ đã đưa cho quầy quà."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(4)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Có 9 thẻ, đổi một nhãn dán hết 4 thẻ. Còn mấy thẻ?")),
                            ("answer", Text("Kết quả là 5 thẻ.")),
                            ("why", Text("Bớt số thẻ đã đưa cho quầy quà. Ta tính được $9-4=5$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("9-4")),
                                    ("expect", Text("5")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Bớt số thẻ đã đưa cho quầy quà."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(5)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Có 8 thẻ, đổi một nhãn dán hết 8 thẻ. Còn mấy thẻ?")),
                            ("answer", Text("Kết quả là 0 thẻ.")),
                            ("why", Text("Bớt số thẻ đã đưa cho quầy quà. Ta tính được $8-8=0$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("8-8")),
                                    ("expect", Text("0")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Bớt số thẻ đã đưa cho quầy quà."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(0)),
                            ])),
                        ]),
                    ])),
                ]),
                Object(&[
                    ("id", Text("gom-the")),
                    ("title", Text("Gộp thẻ để chọn quà")),
                    ("titleEn", Text("Pooling tokens for a prize")),
                    ("summary", Text("Hai bạn có thể góp thẻ để đổi chung một món quà.")),
                    ("dataNote", Text("Số liệu giả định.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Lan góp 3 thẻ, An góp 2 thẻ. Cả hai có mấy thẻ?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Lan có 3 thẻ, An có 2 thẻ.")),
                                    ("why", Text("Hai nhóm thẻ riêng biệt gộp lại có số thẻ bằng tổng của hai nhóm.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $3+2=5$.")),
                                    ("why", Text("Cộng số thẻ của hai bạn lại.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 5 thẻ.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("3+2")),
                                    ("expect", Text("5")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Lan góp 2 thẻ, An góp 4 thẻ. Cả hai có mấy thẻ?")),
                            ("answer", Text("Kết quả là 6 thẻ.")),
                            ("why", Text("Cộng số thẻ của hai bạn lại. Ta tính được $2+4=6$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("2+4")),
                                    ("expect", Text("6")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Cộng số thẻ của hai bạn lại."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(6)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Lan góp 5 thẻ, An góp 3 thẻ. Cả hai có mấy thẻ?")),
                            ("answer", Text("Kết quả là 8 thẻ.")),
                            ("why", Text("Cộng số thẻ của hai bạn lại. Ta tính được $5+3=8$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("5+3")),
                                    ("expect", Text("8")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Cộng số thẻ của hai bạn lại."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(8)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Lan góp 4 thẻ, An góp 6 thẻ. Cả hai có mấy thẻ?")),
                            ("answer", Text("Kết quả là 10 thẻ.")),
                            ("why", Text("Cộng số thẻ của hai bạn lại. Ta tính được $4+6=10$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("4+6")),
                                    ("expect", Text("10")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Cộng số thẻ của hai bạn lại."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(10)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
        ]),
    ])),
]);
