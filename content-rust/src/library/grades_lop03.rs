use super::{Node, Node::*};

pub(super) static LOP03: Node = Object(&[
    ("grade", Int(3)),
    ("band", Text("tieu-hoc")),
    ("title", Text("Số đến 100 000, nhân, một phần mấy, đo lường và hình tròn.")),
    ("titleEn", Text("Numbers to 100 000, multiplication, unit fractions, measurement and circles.")),
    ("chapters", List(&[
        Object(&[
            ("id", Text("so-100000")),
            ("title", Text("Các số đến 100 000")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("doc-100000")),
                    ("title", Text("Đọc và viết số đến 100 000")),
                    ("summary", Text("Số $100\\,000$ là mười chục nghìn. Số có nhiều chữ số gồm hàng chục nghìn, nghìn, trăm, chục và đơn vị.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Viết số gồm $4$ chục nghìn, $5$ nghìn, $3$ chục và $2$ đơn vị.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Bốn chục nghìn là $40\\,000$, năm nghìn là $5\\,000$.")),
                                    ("why", Text("Mỗi hàng có giá trị riêng. Hàng trăm không có chữ số thì viết $0$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Cộng $40\\,000+5\\,000+30+2=45\\,032$.")),
                                    ("why", Text("Ghép các hàng được số nằm trong phạm vi $100\\,000$.")),
                                ]),
                            ])),
                            ("ket", Text("Số cần viết là $45\\,032$.")),
                            ("checks", List(&[Object(&[("expr", Text("4*10000+5*1000+30+2")), ("expect", Text("45032"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Ba chục nghìn bằng bao nhiêu?")),
                            ("answer", Text("Ba chục nghìn bằng $30\\,000$.")),
                            ("checks", List(&[Object(&[("expr", Text("3*10000")), ("expect", Text("30000"))])])),
                            ("why", Text("Mỗi chục nghìn là $10\\,000$. Ba lần số đó là $30\\,000$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $60\\,000+4\\,000$.")),
                            ("answer", Text("Tổng bằng $64\\,000$.")),
                            ("checks", List(&[Object(&[("expr", Text("60000+4000")), ("expect", Text("64000"))])])),
                            ("why", Text("Sáu chục nghìn thêm bốn nghìn. Các hàng còn lại là $0$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Số $100\\,000$ hơn $99\\,999$ bao nhiêu đơn vị?")),
                            ("answer", Text("Hơn $1$ đơn vị.")),
                            ("checks", List(&[Object(&[("expr", Text("100000-99999")), ("expect", Text("1"))])])),
                            ("why", Text("Số đứng ngay sau $99\\,999$ trong phạm vi đã học là $100\\,000$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Reading and writing numbers to 100 000")),
                    ("figure", Text("segment")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("lam-tron-3")),
                    ("title", Text("Làm tròn số")),
                    ("summary", Text("Làm tròn đến một hàng: nhìn chữ số ngay bên phải hàng đó. Từ $5$ trở lên thì tăng chữ số của hàng làm tròn. Nhỏ hơn $5$ thì giữ nguyên.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Làm tròn $46$ và $23$ đến hàng chục.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Số $46$ có chữ số đơn vị $6$, nên làm tròn thành $50$.")),
                                    ("why", Text("Chữ số bên phải hàng chục từ $5$ trở lên thì tăng hàng chục.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Số $23$ có chữ số đơn vị $3$, nên làm tròn thành $20$.")),
                                    ("why", Text("Chữ số nhỏ hơn $5$ thì giữ nguyên hàng chục và các hàng bên phải thành $0$.")),
                                ]),
                            ])),
                            ("ket", Text("Hai số làm tròn thành $50$ và $20$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("round(46,-1)")), ("expect", Text("50"))]),
                                Object(&[("expr", Text("round(23,-1)")), ("expect", Text("20"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Làm tròn $860$ đến hàng trăm.")),
                            ("answer", Text("Kết quả là $900$.")),
                            ("checks", List(&[Object(&[("expr", Text("round(860,-2)")), ("expect", Text("900"))])])),
                            ("why", Text("Chữ số hàng chục là $6$, nên tăng hàng trăm từ $8$ lên $9$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Làm tròn $820$ đến hàng trăm.")),
                            ("answer", Text("Kết quả là $800$.")),
                            ("checks", List(&[Object(&[("expr", Text("round(820,-2)")), ("expect", Text("800"))])])),
                            ("why", Text("Chữ số hàng chục là $2$, nhỏ hơn $5$, nên giữ hàng trăm.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Làm tròn $74$ đến hàng chục.")),
                            ("answer", Text("Kết quả là $70$.")),
                            ("checks", List(&[Object(&[("expr", Text("round(74,-1)")), ("expect", Text("70"))])])),
                            ("why", Text("Chữ số đơn vị là $4$, nên số tròn chục gần nhất theo quy tắc này là $70$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Rounding numbers")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("so-la-ma")),
                    ("title", Text("Số La Mã")),
                    ("summary", Text("Một số La Mã dùng $I$ cho $1$, $V$ cho $5$ và $X$ cho $10$. Chữ đứng sau thì cộng. Chữ nhỏ đứng trước chữ lớn thì trừ.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Số La Mã $XII$ và $IV$ bằng những số nào?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Số $XII$ là $10+1+1=12$.")),
                                    ("why", Text("Chữ $X$ đứng trước hai chữ $I$. Các chữ sau được cộng thêm.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Số $IV$ là $5-1=4$.")),
                                    ("why", Text("Chữ $I$ đứng trước chữ $V$ lớn hơn, nên lấy $5$ trừ $1$.")),
                                ]),
                            ])),
                            ("ket", Text("Số $XII$ bằng $12$ và số $IV$ bằng $4$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("10+1+1")), ("expect", Text("12"))]),
                                Object(&[("expr", Text("5-1")), ("expect", Text("4"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Số La Mã $VI$ bằng bao nhiêu?")),
                            ("answer", Text("Bằng $6$.")),
                            ("checks", List(&[Object(&[("expr", Text("5+1")), ("expect", Text("6"))])])),
                            ("why", Text("Chữ $I$ đứng sau $V$ nên được cộng. Năm thêm một là sáu.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Số La Mã $IX$ bằng bao nhiêu?")),
                            ("answer", Text("Bằng $9$.")),
                            ("checks", List(&[Object(&[("expr", Text("10-1")), ("expect", Text("9"))])])),
                            ("why", Text("Chữ $I$ đứng trước $X$ nên lấy mười trừ một.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Số La Mã $XV$ bằng bao nhiêu?")),
                            ("answer", Text("Bằng $15$.")),
                            ("checks", List(&[Object(&[("expr", Text("10+5")), ("expect", Text("15"))])])),
                            ("why", Text("Chữ $V$ đứng sau $X$ nên cộng $10$ với $5$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Roman numerals")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Numbers to 100 000")),
        ]),
        Object(&[
            ("id", Text("so-sanh")),
            ("title", Text("So sánh hai số")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("so-lon-hon")),
                    ("title", Text("So sánh hai số có hai chữ số")),
                    ("summary", Text("So sánh hàng chục trước. Nếu hàng chục bằng nhau, so sánh hàng đơn vị.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("So sánh $25$ và $30$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Số $25$ có hai chục, số $30$ có ba chục.")),
                                    ("why", Text("Chữ số bên trái cho biết số chục của mỗi số.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Vì hai chục ít hơn ba chục nên $25<30$.")),
                                    ("why", Text("Mọi số có hai chục đều nhỏ hơn số có ba chục.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là $25<30$.")),
                            ("checks", List(&[Object(&[("expr", Text("25-30")), ("expect", Text("-5"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("So sánh $45$ và $38$.")),
                            ("answer", Text("Kết quả là $45>38$.")),
                            ("checks", List(&[Object(&[("expr", Text("45-38")), ("expect", Text("7"))])])),
                            ("why", Text("Hai số có hàng chục khác nhau nên chỉ cần so sánh hàng chục.")),
                        ]),
                        Object(&[
                            ("prompt", Text("So sánh $67$ và $67$.")),
                            ("answer", Text("Kết quả là $67=67$.")),
                            ("checks", List(&[Object(&[("expr", Text("67-67")), ("expect", Text("0"))])])),
                            ("why", Text("Cả hàng chục và hàng đơn vị đều giống nhau.")),
                        ]),
                        Object(&[
                            ("prompt", Text("So sánh $43$ và $48$.")),
                            ("answer", Text("Kết quả là $43<48$.")),
                            ("checks", List(&[Object(&[("expr", Text("43-48")), ("expect", Text("-5"))])])),
                            ("why", Text("Hai số cùng hàng chục nên so sánh tiếp hàng đơn vị.")),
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
                    ("id", Text("kien-tra-dang-nhap")),
                    ("title", Text("Điền dấu so sánh")),
                    ("summary", Text("Dùng dấu $>$, $<$ hoặc $=$ để viết kết quả so sánh.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Điền dấu thích hợp giữa $5$ và $3$.")),
                            ("steps", List(&[
                                Object(&[("claim", Text("Lấy $5-3=2$.")), ("why", Text("Hiệu cho biết số đứng trước nhiều hơn bao nhiêu đơn vị."))]),
                                Object(&[("claim", Text("Chọn dấu lớn hơn.")), ("why", Text("Số đứng trước nhiều hơn số đứng sau hai đơn vị."))]),
                            ])),
                            ("ket", Text("Kết quả là $5>3$.")),
                            ("checks", List(&[Object(&[("expr", Text("5-3")), ("expect", Text("2"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Điền dấu giữa $8$ và $2$.")),
                            ("answer", Text("Kết quả là $8>2$.")),
                            ("checks", List(&[Object(&[("expr", Text("8-2")), ("expect", Text("6"))])])),
                            ("why", Text("Số đứng trước lớn hơn nên dùng dấu lớn hơn.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Điền dấu giữa $4$ và $4$.")),
                            ("answer", Text("Kết quả là $4=4$.")),
                            ("checks", List(&[Object(&[("expr", Text("4-4")), ("expect", Text("0"))])])),
                            ("why", Text("Hai số bằng nhau nên dùng dấu bằng.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Điền dấu giữa $3$ và $7$.")),
                            ("answer", Text("Kết quả là $3<7$.")),
                            ("checks", List(&[Object(&[("expr", Text("3-7")), ("expect", Text("-4"))])])),
                            ("why", Text("Số đứng trước nhỏ hơn nên dùng dấu nhỏ hơn.")),
                        ]),
                    ])),
                    ("titleEn", Text("Choosing a comparison sign")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("hoc-may-3")),
                    ("title", Text("Láng giềng nào gần hơn?")),
                    ("titleEn", Text("Which neighbour is closer?")),
                    ("summary", Text("Trên con đường thẳng, hai nhà gần nhau khi số đo khoảng cách nhỏ. Máy có thể mượn nhãn của nhà gần nhất.")),
                    ("dataNote", Text("Thử trên mô phỏng với bộ số riêng. Chọn một láng giềng rồi tăng lên ba. Màu dự đoán có đổi không?")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Hai nhà ở mét thứ 2 và 20. Từ mét thứ 8, nhà gần nhất cách bao nhiêu mét?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Hai khoảng cách là 6 m và 12 m.")),
                                    ("why", Text("Trừ vị trí nhỏ khỏi vị trí lớn cho từng nhà.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được (8-2) = 6.")),
                                    ("why", Text("So sánh hai khoảng cách rồi chọn số nhỏ hơn.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 6 mét.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("(8-2+20-8-Abs((8-2)-(20-8)))/2")),
                                    ("expect", Text("6")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Hai nhà ở mét thứ 2 và 20. Từ mét thứ 5, nhà gần nhất cách bao nhiêu mét?")),
                            ("answer", Text("Kết quả là 3 mét.")),
                            ("why", Text("So sánh hai khoảng cách rồi chọn số nhỏ hơn. Ta tính được (5-2) = 3.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("(5-2+20-5-Abs((5-2)-(20-5)))/2")),
                                    ("expect", Text("3")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Trừ vị trí nhỏ khỏi vị trí lớn cho từng nhà."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(3)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Hai nhà ở mét thứ 2 và 20. Từ mét thứ 14, nhà gần nhất cách bao nhiêu mét?")),
                            ("answer", Text("Kết quả là 6 mét.")),
                            ("why", Text("So sánh hai khoảng cách rồi chọn số nhỏ hơn. Ta tính được (20-14) = 6.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("(14-2+20-14-Abs((14-2)-(20-14)))/2")),
                                    ("expect", Text("6")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Trừ vị trí nhỏ khỏi vị trí lớn cho từng nhà."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(6)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Hai nhà ở mét thứ 2 và 20. Từ mét thứ 19, nhà gần nhất cách bao nhiêu mét?")),
                            ("answer", Text("Kết quả là 1 mét.")),
                            ("why", Text("So sánh hai khoảng cách rồi chọn số nhỏ hơn. Ta tính được (20-19) = 1.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("(19-2+20-19-Abs((19-2)-(20-19)))/2")),
                                    ("expect", Text("1")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Trừ vị trí nhỏ khỏi vị trí lớn cho từng nhà."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(1)),
                            ])),
                        ]),
                    ])),
                ]),
                Object(&[
                    ("id", Text("hoc-may-tiep-3")),
                    ("title", Text("Bao nhiêu bạn cùng chọn mèo?")),
                    ("titleEn", Text("How many neighbours vote for cats?")),
                    ("summary", Text("KNN nhìn vào những hình gần nhất. Trong bài này mỗi hình bỏ một phiếu cho mèo hoặc chó.")),
                    ("dataNote", Text("Thử trên mô phỏng với bộ số riêng. Tăng k từ 1 lên 3 rồi xem nhãn dự đoán có đổi không.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Trong 7 hình gần nhất có 2 hình chó. Có bao nhiêu phiếu cho mèo?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Trong bảy hình, bỏ ra hai hình chó.")),
                                    ("why", Text("Từ số hình đã chọn, bớt đi số hình chó.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được 7-2 = 5.")),
                                    ("why", Text("Hai nhóm không trùng nhau và gộp lại vừa đủ số hình đã chọn.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 5 phiếu.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("7-2")),
                                    ("expect", Text("5")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Trong 3 hình gần nhất có 1 hình chó. Có bao nhiêu phiếu cho mèo?")),
                            ("answer", Text("Kết quả là 2 phiếu.")),
                            ("why", Text("Hai nhóm không trùng nhau và gộp lại vừa đủ số hình đã chọn. Ta tính được 3-1 = 2.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("3-1")),
                                    ("expect", Text("2")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Từ số hình đã chọn, bớt đi số hình chó."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(2)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Trong 7 hình gần nhất có 4 hình chó. Có bao nhiêu phiếu cho mèo?")),
                            ("answer", Text("Kết quả là 3 phiếu.")),
                            ("why", Text("Hai nhóm không trùng nhau và gộp lại vừa đủ số hình đã chọn. Ta tính được 7-4 = 3.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("7-4")),
                                    ("expect", Text("3")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Từ số hình đã chọn, bớt đi số hình chó."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(3)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Trong 9 hình gần nhất có 3 hình chó. Có bao nhiêu phiếu cho mèo?")),
                            ("answer", Text("Kết quả là 6 phiếu.")),
                            ("why", Text("Hai nhóm không trùng nhau và gộp lại vừa đủ số hình đã chọn. Ta tính được 9-3 = 6.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("9-3")),
                                    ("expect", Text("6")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Từ số hình đã chọn, bớt đi số hình chó."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(6)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text("Comparing numbers")),
        ]),
        Object(&[
            ("id", Text("nhan-chia")),
            ("title", Text("Nhân và chia")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("nhan-hai-chu")),
                    ("title", Text("Nhân số có hai chữ số")),
                    ("summary", Text("Nhân số có hai chữ số với số có một chữ số: nhân hàng đơn vị trước, có nhớ thì cộng vào hàng chục. Dấu nhân là $\\times$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $23\\times 4$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Hàng đơn vị: $3\\times 4=12$, viết $2$ nhớ $1$.")),
                                    ("why", Text("Tích hàng đơn vị lớn hơn $9$ thì tách thành một chục nhớ và chữ số đơn vị.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Hàng chục: $2\\times 4+1=9$. Tích bằng $92$.")),
                                    ("why", Text("Nhớ được cộng vào tích của hàng chục. Kết quả là $92$.")),
                                ]),
                            ])),
                            ("ket", Text("Tích bằng $92$.")),
                            ("checks", List(&[Object(&[("expr", Text("23*4")), ("expect", Text("92"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $12\\times 3$.")),
                            ("answer", Text("Tích bằng $36$.")),
                            ("checks", List(&[Object(&[("expr", Text("12*3")), ("expect", Text("36"))])])),
                            ("why", Text("Ba lần $12$ là $36$. Hàng đơn vị $2\\times 3$ chưa cần nhớ.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $15\\times 4$.")),
                            ("answer", Text("Tích bằng $60$.")),
                            ("checks", List(&[Object(&[("expr", Text("15*4")), ("expect", Text("60"))])])),
                            ("why", Text("Bốn lần $15$ bằng $60$. Có thể tính $10\\times 4$ rồi cộng $5\\times 4$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $25\\times 4$.")),
                            ("answer", Text("Tích bằng $100$.")),
                            ("checks", List(&[Object(&[("expr", Text("25*4")), ("expect", Text("100"))])])),
                            ("why", Text("Bốn lần $25$ bằng một trăm.")),
                        ]),
                    ])),
                    ("titleEn", Text("Multiplying two-digit numbers")),
                    ("figure", Text("multiplication-model")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("chia-du")),
                    ("title", Text("Chia hết và phép chia có dư")),
                    ("summary", Text("Phép chia viết bằng dấu hai chấm. Khi chia không hết, số bị chia bằng thương nhân số chia, rồi cộng số dư. Số dư nhỏ hơn số chia.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $17:5$. Tìm thương và số dư.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Ta có $5\\times 3=15$ và $5\\times 4=20$ lớn hơn $17$.")),
                                    ("why", Text("Thương là số nguyên lớn nhất sao cho tích chưa vượt số bị chia.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Vậy thương bằng $3$ và số dư bằng $17-15=2$.")),
                                    ("why", Text("Số dư phải nhỏ hơn số chia $5$. Kiểm tra lại: $5\\times 3+2=17$.")),
                                ]),
                            ])),
                            ("ket", Text("Thương bằng $3$ và số dư bằng $2$.")),
                            ("checks", List(&[Object(&[("expr", Text("5*3+2")), ("expect", Text("17"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $20:6$. Thương và số dư bằng bao nhiêu?")),
                            ("answer", Text("Thương bằng $3$ và dư $2$.")),
                            ("checks", List(&[Object(&[("expr", Text("6*3+2")), ("expect", Text("20"))])])),
                            ("why", Text("Sáu nhân $3$ bằng $18$, còn dư $2$. Số dư nhỏ hơn số chia.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $25:4$. Số dư bằng bao nhiêu?")),
                            ("answer", Text("Thương bằng $6$ và số dư bằng $1$.")),
                            ("checks", List(&[Object(&[("expr", Text("25-4*6")), ("expect", Text("1"))])])),
                            ("why", Text("Bốn nhân $6$ bằng $24$. Hiệu $25-24$ là số dư.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $18:5$.")),
                            ("answer", Text("Thương bằng $3$ và dư $3$, vì $5\\times 3+3=18$.")),
                            ("checks", List(&[Object(&[("expr", Text("5*3+3")), ("expect", Text("18"))])])),
                            ("why", Text("Số bị chia bằng thương nhân số chia, rồi cộng số dư.")),
                        ]),
                    ])),
                    ("titleEn", Text("Exact division and division with remainders")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Multiplication and division")),
        ]),
        Object(&[
            ("id", Text("mot-phan")),
            ("title", Text("Một phần mấy")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("phan-nho")),
                    ("title", Text("Một phần hai, một phần ba và một phần tư")),
                    ("summary", Text("Một phần hai của một số là số đó chia cho $2$. Một phần ba là chia cho $3$. Một phần tư là chia cho $4$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Một phần hai của $8$ quả táo là bao nhiêu quả?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Một phần hai nghĩa là chia thành $2$ phần bằng nhau.")),
                                    ("why", Text("Chia đều nhóm táo thành hai phần.")),
                                ]),
                                Object(&[("claim", Text("Mỗi phần có $8:2=4$ quả.")), ("why", Text("Hai phần bằng nhau cộng lại đủ $8$ quả."))]),
                            ])),
                            ("ket", Text("Một phần hai của $8$ quả là $4$ quả.")),
                            ("checks", List(&[Object(&[("expr", Text("8/2")), ("expect", Text("4"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Một phần ba của $12$ bằng bao nhiêu?")),
                            ("answer", Text("Kết quả bằng $4$.")),
                            ("checks", List(&[Object(&[("expr", Text("12/3")), ("expect", Text("4"))])])),
                            ("why", Text("Chia $12$ thành ba phần bằng nhau. Mỗi phần là $4$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Một phần tư của $20$ bằng bao nhiêu?")),
                            ("answer", Text("Kết quả bằng $5$.")),
                            ("checks", List(&[Object(&[("expr", Text("20/4")), ("expect", Text("5"))])])),
                            ("why", Text("Chia $20$ cho $4$. Mỗi phần là $5$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Một phần hai của $10$ bằng bao nhiêu?")),
                            ("answer", Text("Kết quả bằng $5$.")),
                            ("checks", List(&[Object(&[("expr", Text("10/2")), ("expect", Text("5"))])])),
                            ("why", Text("Chia $10$ thành hai phần bằng nhau. Mỗi phần là $5$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Một phần năm của $30$ bằng bao nhiêu?")),
                            ("answer", Text("Kết quả bằng $6$.")),
                            ("checks", List(&[Object(&[("expr", Text("30/5")), ("expect", Text("6"))])])),
                            ("why", Text("Chia $30$ cho $5$. Mỗi phần là $6$.")),
                        ]),
                    ])),
                    ("titleEn", Text("One half, one third and one quarter")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("phan-lon")),
                    ("title", Text("Từ một phần năm đến một phần chín")),
                    ("summary", Text("Một phần năm của một số là số đó chia cho $5$. Cứ tiếp tục như vậy đến một phần chín, là chia cho $9$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Một phần năm của $20$ và một phần chín của $18$ bằng bao nhiêu?")),
                            ("steps", List(&[
                                Object(&[("claim", Text("Một phần năm của $20$ là $20:5=4$.")), ("why", Text("Chia $20$ thành năm phần bằng nhau."))]),
                                Object(&[
                                    ("claim", Text("Một phần chín của $18$ là $18:9=2$.")),
                                    ("why", Text("Chia $18$ thành chín phần bằng nhau. Mỗi phần là $2$.")),
                                ]),
                            ])),
                            ("ket", Text("Hai kết quả lần lượt bằng $4$ và $2$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("20/5")), ("expect", Text("4"))]),
                                Object(&[("expr", Text("18/9")), ("expect", Text("2"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Một phần sáu của $24$ bằng bao nhiêu?")),
                            ("answer", Text("Kết quả bằng $4$.")),
                            ("checks", List(&[Object(&[("expr", Text("24/6")), ("expect", Text("4"))])])),
                            ("why", Text("Chia $24$ cho $6$. Mỗi phần là $4$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Một phần tám của $16$ bằng bao nhiêu?")),
                            ("answer", Text("Kết quả bằng $2$.")),
                            ("checks", List(&[Object(&[("expr", Text("16/8")), ("expect", Text("2"))])])),
                            ("why", Text("Chia $16$ cho $8$. Mỗi phần là $2$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Một phần bảy của $21$ bằng bao nhiêu?")),
                            ("answer", Text("Kết quả bằng $3$.")),
                            ("checks", List(&[Object(&[("expr", Text("21/7")), ("expect", Text("3"))])])),
                            ("why", Text("Chia $21$ cho $7$. Mỗi phần là $3$.")),
                        ]),
                    ])),
                    ("titleEn", Text("From one fifth to one ninth")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Unit fractions")),
        ]),
        Object(&[
            ("id", Text("do")),
            ("title", Text("Đơn vị đo và chu vi")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("don-vi-do")),
                    ("title", Text("Đơn vị đo độ dài")),
                    ("summary", Text("Một đềximét bằng $10$ xentimét. Một mét bằng $10$ đềximét, tức $100$ xentimét. Đổi đơn vị lớn ra đơn vị nhỏ thì nhân.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Đổi $3$ mét ra xentimét và đổi $4$ đềximét ra xentimét.")),
                            ("steps", List(&[
                                Object(&[("claim", Text("Ba mét bằng $3\\times 100=300$ xentimét.")), ("why", Text("Mỗi mét có một trăm xentimét."))]),
                                Object(&[
                                    ("claim", Text("Bốn đềximét bằng $4\\times 10=40$ xentimét.")),
                                    ("why", Text("Mỗi đềximét có mười xentimét.")),
                                ]),
                            ])),
                            ("ket", Text("Ba mét bằng $300$ xentimét và bốn đềximét bằng $40$ xentimét.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("3*100")), ("expect", Text("300"))]),
                                Object(&[("expr", Text("4*10")), ("expect", Text("40"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Đổi $2$ mét ra xentimét.")),
                            ("answer", Text("Bằng $200$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("2*100")), ("expect", Text("200"))])])),
                            ("why", Text("Nhân số mét với $100$ vì mỗi mét có một trăm xentimét.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đổi $500$ xentimét ra mét bằng $500:100$.")),
                            ("answer", Text("Bằng $5$ mét.")),
                            ("checks", List(&[Object(&[("expr", Text("500/100")), ("expect", Text("5"))])])),
                            ("why", Text("Một mét có $100$ xentimét. Chia số xentimét cho $100$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đoạn $1$ mét nối với đoạn $20$ xentimét. Cả đoạn dài bao nhiêu xentimét?")),
                            ("answer", Text("Dài $120$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("100+20")), ("expect", Text("120"))])])),
                            ("why", Text("Đổi mét ra xentimét trước khi cộng.")),
                        ]),
                    ])),
                    ("titleEn", Text("Units of length")),
                    ("figure", Text("segment")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("chu-vi-3")),
                    ("title", Text("Chu vi hình chữ nhật")),
                    ("summary", Text("Hình chữ nhật dài $a$ và rộng $b$ có chu vi $(a+b)\\times 2$. Chu vi là độ dài đi hết một vòng quanh hình.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Hình chữ nhật dài $5$ xentimét và rộng $3$ xentimét. Chu vi bằng bao nhiêu?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Một chiều dài và một chiều rộng cộng được $5+3=8$.")),
                                    ("why", Text("Đi nửa vòng qua một cạnh dài và một cạnh ngắn.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Chu vi bằng $8\\times 2=16$ xentimét.")),
                                    ("why", Text("Hình có hai cặp cạnh như vậy, nên nhân đôi.")),
                                ]),
                            ])),
                            ("ket", Text("Chu vi bằng $16$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("(5+3)*2")), ("expect", Text("16"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Hình vuông cạnh $4$ xentimét có chu vi bằng bao nhiêu?")),
                            ("answer", Text("Chu vi bằng $16$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("4*4")), ("expect", Text("16"))])])),
                            ("why", Text("Hình vuông có bốn cạnh bằng nhau. Chu vi bằng bốn lần một cạnh.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hình chữ nhật dài $9$ và rộng $2$ có diện tích bằng bao nhiêu?")),
                            ("answer", Text("Diện tích bằng $18$.")),
                            ("checks", List(&[Object(&[("expr", Text("9*2")), ("expect", Text("18"))])])),
                            ("why", Text("Diện tích là số ô vuông phủ kín hình, tính bằng dài nhân rộng.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hình chữ nhật dài $6$ và rộng $1$ có chu vi bằng bao nhiêu?")),
                            ("answer", Text("Chu vi bằng $14$.")),
                            ("checks", List(&[Object(&[("expr", Text("(6+1)*2")), ("expect", Text("14"))])])),
                            ("why", Text("Cộng dài với rộng được $7$, rồi nhân $2$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Perimeter of a rectangle")),
                    ("figure", Text("rect")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Units of measurement and perimeter")),
        ]),
        Object(&[
            ("id", Text("hinh-3")),
            ("title", Text("Trung điểm, hình tròn và bảng số liệu")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("trung-diem")),
                    ("title", Text("Trung điểm của đoạn thẳng")),
                    ("summary", Text("Trung điểm chia đoạn thẳng thành hai đoạn bằng nhau. Nếu cả đoạn dài $d$ thì mỗi đoạn nhỏ dài $d:2$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Đoạn $AB$ dài $8$ xentimét. Trung điểm $M$ cách $A$ bao nhiêu xentimét?")),
                            ("steps", List(&[
                                Object(&[("claim", Text("Trung điểm nằm chính giữa $A$ và $B$.")), ("why", Text("Hai đoạn $AM$ và $MB$ bằng nhau."))]),
                                Object(&[("claim", Text("Độ dài $AM$ bằng $8:2=4$ xentimét.")), ("why", Text("Chia độ dài cả đoạn cho $2$."))]),
                            ])),
                            ("ket", Text("Điểm $M$ cách $A$ đúng $4$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("8/2")), ("expect", Text("4"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Đoạn dài $12$ xentimét. Trung điểm chia mỗi phần dài bao nhiêu?")),
                            ("answer", Text("Mỗi phần dài $6$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("12/2")), ("expect", Text("6"))])])),
                            ("why", Text("Hai phần bằng nhau. Chia độ dài cả đoạn cho $2$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Mỗi đoạn từ đầu mút đến trung điểm dài $5$ xentimét. Cả đoạn dài bao nhiêu?")),
                            ("answer", Text("Cả đoạn dài $10$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("5*2")), ("expect", Text("10"))])])),
                            ("why", Text("Hai phần bằng nhau cộng lại thành cả đoạn.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đoạn $10$ xentimét, trung điểm $M$. Đoạn còn lại sau $AM$ dài bao nhiêu?")),
                            ("answer", Text("Dài $5$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("10-5")), ("expect", Text("5"))])])),
                            ("why", Text("Đoạn còn lại bằng nửa kia, cũng là cả đoạn trừ một nửa.")),
                        ]),
                    ])),
                    ("titleEn", Text("The midpoint of a line segment")),
                    ("figure", Text("segment")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("hinh-tron-3")),
                    ("title", Text("Hình tròn: tâm và bán kính")),
                    ("summary", Text("Hình tròn có một tâm. Bán kính là đoạn từ tâm đến một điểm trên đường cong. Đường kính đi qua tâm và dài gấp đôi bán kính.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Hình tròn có bán kính $5$ xentimét. Đường kính dài bao nhiêu?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Đường kính gồm hai bán kính nối tiếp.")),
                                    ("why", Text("Đường kính đi qua tâm và chạm đường cong ở hai đầu.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Đường kính bằng $5\\times 2=10$ xentimét.")),
                                    ("why", Text("Gấp đôi bán kính. Không dùng số $3{,}14$ ở bài nhận biết này.")),
                                ]),
                            ])),
                            ("ket", Text("Đường kính dài $10$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("5*2")), ("expect", Text("10"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Đường kính $14$ xentimét. Bán kính bằng bao nhiêu?")),
                            ("answer", Text("Bán kính bằng $7$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("14/2")), ("expect", Text("7"))])])),
                            ("why", Text("Bán kính là một nửa đường kính.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Bán kính $6$ xentimét. Đường kính bằng bao nhiêu?")),
                            ("answer", Text("Đường kính bằng $12$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("6*2")), ("expect", Text("12"))])])),
                            ("why", Text("Đường kính gấp đôi bán kính.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đường kính dài $8$ xentimét. Bán kính của hình tròn đó bằng bao nhiêu?")),
                            ("answer", Text("Bán kính bằng $4$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("8/2")), ("expect", Text("4"))])])),
                            ("why", Text("Bán kính là nửa đường kính. Phép $8:2$ cho độ dài bán kính.")),
                        ]),
                    ])),
                    ("titleEn", Text("Circles: centre and radius")),
                    ("figure", Text("circle")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("bang-so-lieu")),
                    ("title", Text("Bảng số liệu")),
                    ("summary", Text("Bảng số liệu xếp số theo hàng và cột. Muốn biết cả bảng thì cộng các số. Ô lớn nhất là số lớn nhất trong bảng.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Ba lớp có $20$, $25$ và $30$ bạn. Cả ba lớp có bao nhiêu bạn, và lớp nào đông nhất?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tổng bằng $20+25+30=75$ bạn.")),
                                    ("why", Text("Cộng đủ ba ô của bảng. Không bỏ một lớp nào.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Số lớn nhất là $30$, nên lớp thứ ba đông nhất.")),
                                    ("why", Text("So sánh ba số trong cùng một cột số bạn.")),
                                ]),
                            ])),
                            ("ket", Text("Cả ba lớp có $75$ bạn và lớp đông nhất có $30$ bạn.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("20+25+30")), ("expect", Text("75"))]),
                                Object(&[("expr", Text("Max(20,25,30)")), ("expect", Text("30"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Bảng ghi $4$, $7$ và $9$. Tổng bằng bao nhiêu?")),
                            ("answer", Text("Tổng bằng $20$.")),
                            ("checks", List(&[Object(&[("expr", Text("4+7+9")), ("expect", Text("20"))])])),
                            ("why", Text("Cộng lần lượt các ô của bảng.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Trong các số $12$, $8$ và $15$, số lớn nhất là số nào?")),
                            ("answer", Text("Số lớn nhất là $15$.")),
                            ("checks", List(&[Object(&[("expr", Text("Max(12,8,15)")), ("expect", Text("15"))])])),
                            ("why", Text("Ô có số lớn nhất là ô nổi bật của bảng khi hỏi giá trị cao nhất.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Ô $14$ hơn ô $9$ bao nhiêu?")),
                            ("answer", Text("Hơn $5$.")),
                            ("checks", List(&[Object(&[("expr", Text("14-9")), ("expect", Text("5"))])])),
                            ("why", Text("Hiệu hai ô trong cùng bảng cho phần chênh lệch.")),
                        ]),
                    ])),
                    ("titleEn", Text("Data tables")),
                    ("figure", Text("bar")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Midpoints, circles and data tables")),
        ]),
        Object(&[
            ("id", Text("kha-nang")),
            ("title", Text("Khả năng xảy ra")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("chan-chan")),
                    ("title", Text("Chắc chắn, có thể và không thể")),
                    ("summary", Text("Số liệu giả định. Một việc chắc chắn xảy ra khi mọi kết quả đều thuận. Một việc không thể xảy ra khi không có kết quả thuận nào. Còn lại là việc có thể xảy ra.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Túi chỉ có $5$ viên bi đỏ. Rút một viên. Việc được bi đỏ thuộc loại nào? Việc được bi xanh thuộc loại nào?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Cả $5$ viên đều đỏ, nên được bi đỏ là việc chắc chắn.")),
                                    ("why", Text("Mọi kết quả đều là bi đỏ. Không còn kết quả khác.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Không có bi xanh, nên được bi xanh là việc không thể.")),
                                    ("why", Text("Không có kết quả thuận nào thì việc không xảy ra.")),
                                ]),
                            ])),
                            ("ket", Text("Được bi đỏ là chắc chắn. Được bi xanh là không thể.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("5/5")), ("expect", Text("1"))]),
                                Object(&[("expr", Text("0/5")), ("expect", Text("0"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Số liệu giả định. Túi có $3$ bi đỏ và $2$ bi xanh. Rút một bi đỏ là việc gì?")),
                            ("answer", Text("Đó là việc có thể xảy ra.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(3,5)")), ("expect", Text("3/5"))])])),
                            ("why", Text("Có bi đỏ nên việc xảy ra được, nhưng không phải viên nào cũng đỏ nên chưa chắc chắn.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Gieo một xúc xắc cân đối. Ra một số từ $1$ đến $6$ là việc gì?")),
                            ("answer", Text("Đó là việc chắc chắn.")),
                            ("checks", List(&[Object(&[("expr", Text("6/6")), ("expect", Text("1"))])])),
                            ("why", Text("Cả sáu mặt đều là một số từ $1$ đến $6$. Mọi kết quả đều thuận.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Túi chỉ có bi đỏ. Rút được bi xanh là việc gì?")),
                            ("answer", Text("Đó là việc không thể xảy ra.")),
                            ("checks", List(&[Object(&[("expr", Text("0/4")), ("expect", Text("0"))])])),
                            ("why", Text("Không có bi xanh nên không có kết quả thuận.")),
                        ]),
                    ])),
                    ("titleEn", Text("Certain, possible and impossible")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("so-kha-nang")),
                    ("title", Text("So sánh hai khả năng")),
                    ("summary", Text("Số liệu giả định. Khi rút ngẫu nhiên một viên, việc nào có nhiều viên thuận hơn thì dễ xảy ra hơn.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Túi có $4$ bi đỏ và $1$ bi xanh. Việc nào dễ xảy ra hơn khi rút một viên?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Bi đỏ nhiều hơn bi xanh: $4>1$.")),
                                    ("why", Text("So sánh số viên của mỗi màu trong cùng một túi.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Vậy rút được bi đỏ dễ hơn rút được bi xanh.")),
                                    ("why", Text("Nhiều kết quả thuận hơn thì khả năng xảy ra lớn hơn.")),
                                ]),
                            ])),
                            ("ket", Text("Rút được bi đỏ dễ xảy ra hơn.")),
                            ("checks", List(&[Object(&[("expr", Text("4-1")), ("expect", Text("3"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Số liệu giả định. Túi có $2$ bi đỏ và $6$ bi xanh. Màu nào dễ được rút hơn?")),
                            ("answer", Text("Bi xanh dễ được rút hơn.")),
                            ("checks", List(&[Object(&[("expr", Text("6-2")), ("expect", Text("4"))])])),
                            ("why", Text("Sáu lớn hơn hai, nên bi xanh có nhiều kết quả thuận hơn.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Túi có $3$ bi đỏ và $3$ bi xanh. Hai việc rút đỏ và rút xanh có cùng khả năng không?")),
                            ("answer", Text("Có, hai việc cùng khả năng.")),
                            ("checks", List(&[Object(&[("expr", Text("3-3")), ("expect", Text("0"))])])),
                            ("why", Text("Hai màu có cùng số viên thì không màu nào dễ hơn.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Túi có $1$ bi đỏ và $8$ bi xanh. Hiệu số bi xanh trừ bi đỏ bằng bao nhiêu?")),
                            ("answer", Text("Hiệu bằng $7$, nên bi xanh dễ được rút hơn.")),
                            ("checks", List(&[Object(&[("expr", Text("8-1")), ("expect", Text("7"))])])),
                            ("why", Text("Hiệu dương cho biết số bi của màu đứng trước dấu trừ nhiều hơn số bi của màu đứng sau.")),
                        ]),
                    ])),
                    ("titleEn", Text("Comparing two likelihoods")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Likelihood")),
        ]),
        Object(&[
            ("id", Text("da-dang")),
            ("title", Text("Đa dạng toán học")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("buoc-dao-ham")),
                    ("title", Text("Thay số đối vào hàm số")),
                    ("summary", Text("Với số thực $x$, thay từng chỗ có $x$ bằng $(-x)$ rồi rút gọn.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Cho $f(x)=x^2$. Chứng minh $f(-x)=f(x)$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Thay vào công thức được $f(-x)=(-x)^2$.")),
                                    ("why", Text("Dấu ngoặc cho biết ta bình phương toàn bộ số đối.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Tích $(-x)(-x)$ bằng $x^2$.")),
                                    ("why", Text("Hai thừa số cùng đổi dấu nên tích giữ nguyên.")),
                                ]),
                            ])),
                            ("ket", Text("Vậy $f(-x)=f(x)$ với mọi số thực $x$.")),
                            ("checks", List(&[Object(&[("expr", Text("(-x)**2")), ("expect", Text("x**2"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Cho $g(x)=x^2+3$. Tính $g(-x)$.")),
                            ("answer", Text("Kết quả là $x^2+3$.")),
                            ("checks", List(&[Object(&[("expr", Text("(-x)**2+3")), ("expect", Text("x**2+3"))])])),
                            ("why", Text("Bình phương của hai số đối nhau bằng nhau.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Cho $h(x)=x^2+x$. Tính $h(-x)$.")),
                            ("answer", Text("Kết quả là $x^2-x$.")),
                            ("checks", List(&[Object(&[("expr", Text("(-x)**2+(-x)")), ("expect", Text("x**2-x"))])])),
                            ("why", Text("Phần bình phương giữ nguyên, còn số hạng bậc nhất đổi dấu.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Cho $k(x)=2x$. Tính $k(-x)$.")),
                            ("answer", Text("Kết quả là $-2x$.")),
                            ("checks", List(&[Object(&[("expr", Text("2*(-x)")), ("expect", Text("-2*x"))])])),
                            ("why", Text("Nhân hai với số đối cho số đối của tích ban đầu.")),
                        ]),
                    ])),
                    ("titleEn", Text("Substituting the opposite input")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("trung-vi-phat-so")),
                    ("title", Text("Trung bình và phương sai")),
                    ("summary", Text("Phương sai của cả bộ số là trung bình cộng các bình phương độ lệch so với trung bình.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính trung bình và phương sai của $2,4,6$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Trung bình bằng $(2+4+6)/3=4$.")),
                                    ("why", Text("Cộng ba giá trị rồi chia cho số giá trị.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Các độ lệch là $-2,0,2$ nên tổng bình phương độ lệch bằng $8$.")),
                                    ("why", Text("Bình phương từng độ lệch trước khi cộng để các dấu không triệt tiêu nhau.")),
                                ]),
                            ])),
                            ("ket", Text("Trung bình bằng $4$ và phương sai bằng $8/3$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("(2+4+6)/3")), ("expect", Text("4"))]),
                                Object(&[("expr", Text("(4+0+4)/3")), ("expect", Text("8/3"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính trung bình và phương sai của $1,2,3$.")),
                            ("answer", Text("Trung bình bằng $2$ và phương sai bằng $2/3$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("(1+2+3)/3")), ("expect", Text("2"))]),
                                Object(&[("expr", Text("(1+0+1)/3")), ("expect", Text("2/3"))]),
                            ])),
                            ("why", Text("Hai giá trị ngoài cùng cách trung bình một đơn vị.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính trung bình và phương sai của $5,5,5$.")),
                            ("answer", Text("Trung bình bằng $5$ và phương sai bằng $0$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("(5+5+5)/3")), ("expect", Text("5"))]),
                                Object(&[("expr", Text("(5-5)**2")), ("expect", Text("0"))]),
                            ])),
                            ("why", Text("Mọi giá trị đều bằng trung bình nên mọi độ lệch đều bằng không.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính trung bình và phương sai của $2,6$.")),
                            ("answer", Text("Trung bình bằng $4$ và phương sai bằng $4$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("(2+6)/2")), ("expect", Text("4"))]),
                                Object(&[("expr", Text("(4+4)/2")), ("expect", Text("4"))]),
                            ])),
                            ("why", Text("Hai giá trị đều cách trung bình hai đơn vị.")),
                        ]),
                    ])),
                    ("titleEn", Text("Mean and variance")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Further mathematics")),
        ]),
        Object(&[
            ("id", Text("kinh-te-3")),
            ("title", Text("Toán và kinh tế trong đời sống")),
            ("titleEn", Text("Everyday maths and economics")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("tien-thua")),
                    ("title", Text("Tính tiền trả lại")),
                    ("titleEn", Text("Checking change")),
                    ("summary", Text("Khi mua nhiều món cùng giá, tính tiền cả nhóm trước rồi tìm tiền thừa.")),
                    ("dataNote", Text("Số liệu giả định.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Đưa 50 nghìn đồng mua 3 quyển vở, mỗi quyển 8 nghìn đồng. Được trả lại bao nhiêu nghìn đồng?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tiền vở là 3 × 8 = 24 nghìn đồng.")),
                                    ("why", Text("Tiền mua hàng và tiền thừa cộng lại bằng số tiền đã đưa.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $50-3\\times 8=26$.")),
                                    ("why", Text("Nhân số vở với đơn giá rồi trừ tổng đó khỏi số tiền đã đưa.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 26 nghìn đồng.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("50-3*8")),
                                    ("expect", Text("26")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Đưa 20 nghìn đồng mua 2 quyển vở, mỗi quyển 6 nghìn đồng. Được trả lại bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 8 nghìn đồng.")),
                            ("why", Text("Nhân số vở với đơn giá rồi trừ tổng đó khỏi số tiền đã đưa. Ta tính được $20-2\\times 6=8$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("20-2*6")),
                                    ("expect", Text("8")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Nhân số vở với đơn giá rồi trừ tổng đó khỏi số tiền đã đưa."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(8)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Đưa 50 nghìn đồng mua 4 quyển vở, mỗi quyển 9 nghìn đồng. Được trả lại bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 14 nghìn đồng.")),
                            ("why", Text("Nhân số vở với đơn giá rồi trừ tổng đó khỏi số tiền đã đưa. Ta tính được $50-4\\times 9=14$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("50-4*9")),
                                    ("expect", Text("14")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Nhân số vở với đơn giá rồi trừ tổng đó khỏi số tiền đã đưa."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(14)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Đưa 100 nghìn đồng mua 7 quyển vở, mỗi quyển 8 nghìn đồng. Được trả lại bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 44 nghìn đồng.")),
                            ("why", Text("Nhân số vở với đơn giá rồi trừ tổng đó khỏi số tiền đã đưa. Ta tính được $100-7\\times 8=44$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("100-7*8")),
                                    ("expect", Text("44")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Nhân số vở với đơn giá rồi trừ tổng đó khỏi số tiền đã đưa."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(44)),
                            ])),
                        ]),
                    ])),
                ]),
                Object(&[
                    ("id", Text("chia-deu")),
                    ("title", Text("Chia đều tiền vật liệu")),
                    ("titleEn", Text("Sharing material costs")),
                    ("summary", Text("Khi góp đều, mỗi bạn trả một phần bằng nhau của tổng chi phí.")),
                    ("dataNote", Text("Số liệu giả định.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Vật liệu hết 36 nghìn đồng. Có 4 bạn góp đều. Mỗi bạn góp bao nhiêu nghìn đồng?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Có 4 phần góp bằng nhau.")),
                                    ("why", Text("Cộng các phần bằng nhau sẽ thu lại toàn bộ tiền vật liệu.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $36\\div 4=9$.")),
                                    ("why", Text("Chia tổng số tiền cho số bạn cùng góp.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 9 nghìn đồng.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("36/4")),
                                    ("expect", Text("9")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Vật liệu hết 20 nghìn đồng. Có 5 bạn góp đều. Mỗi bạn góp bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 4 nghìn đồng.")),
                            ("why", Text("Chia tổng số tiền cho số bạn cùng góp. Ta tính được $20\\div 5=4$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("20/5")),
                                    ("expect", Text("4")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Chia tổng số tiền cho số bạn cùng góp."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(4)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Vật liệu hết 42 nghìn đồng. Có 7 bạn góp đều. Mỗi bạn góp bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 6 nghìn đồng.")),
                            ("why", Text("Chia tổng số tiền cho số bạn cùng góp. Ta tính được $42\\div 7=6$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("42/7")),
                                    ("expect", Text("6")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Chia tổng số tiền cho số bạn cùng góp."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(6)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Vật liệu hết 72 nghìn đồng. Có 8 bạn góp đều. Mỗi bạn góp bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 9 nghìn đồng.")),
                            ("why", Text("Chia tổng số tiền cho số bạn cùng góp. Ta tính được $72\\div 8=9$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("72/8")),
                                    ("expect", Text("9")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Chia tổng số tiền cho số bạn cùng góp."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(9)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
        ]),
    ])),
]);
