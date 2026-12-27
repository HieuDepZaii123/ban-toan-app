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
                    ("summary", Text("Muốn làm tròn đến một hàng, nhìn chữ số ngay bên phải hàng đó. Từ $5$ trở lên thì tăng chữ số của hàng làm tròn. Nhỏ hơn $5$ thì giữ nguyên. Thay các chữ số bên phải hàng làm tròn bằng $0$.")),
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
                        Object(&[
                            ("prompt", Text("Làm tròn $46\\,720$ đến hàng nghìn.")),
                            ("answer", Text("Kết quả là $47\\,000$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("round(46720,-3)")), ("expect", Text("47000"))]),
                            ])),
                            ("why", Text("Hàng trăm là $7$ nên tăng hàng nghìn từ $6$ lên $7$ và thay ba chữ số bên phải bằng $0$.")),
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
                Object(&[
                    ("id", Text("cong-tru-100000")),
                    ("title", Text("Cộng và trừ trong phạm vi 100 000")),
                    ("summary", Text("Đặt các chữ số cùng hàng thẳng cột. Tính từ hàng đơn vị sang trái, nhớ khi cộng và đổi một đơn vị hàng cao hơn khi trừ cần mượn.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $26845+15736$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Cộng hàng đơn vị: $5+6=11$, viết một nhớ một.")),
                                    ("why", Text("Mười đơn vị đổi thành một chục.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Cộng hàng chục: $4+3+1=8$. Cộng hàng trăm: $8+7=15$, viết năm nhớ một.")),
                                    ("why", Text("Mười trăm đổi thành một nghìn.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Cộng hàng nghìn: $6+5+1=12$, viết hai nhớ một. Cộng hàng chục nghìn: $2+1+1=4$.")),
                                    ("why", Text("Ghép các chữ số kết quả theo đúng thứ tự hàng.")),
                                ]),
                            ])),
                            ("ket", Text("Tổng bằng $42581$.")),
                            ("checks", List(&[Object(&[("expr", Text("26845+15736")), ("expect", Text("42581"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $23500+12400$.")),
                            ("answer", Text("Tổng bằng $35900$.")),
                            ("checks", List(&[Object(&[("expr", Text("23500+12400")), ("expect", Text("35900"))])])),
                            ("why", Text("Cộng từng hàng từ phải sang trái.")),
                            ("stars", Int(1)),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $42000-17500$.")),
                            ("answer", Text("Hiệu bằng $24500$.")),
                            ("checks", List(&[Object(&[("expr", Text("42000-17500")), ("expect", Text("24500"))])])),
                            ("why", Text("Đổi đơn vị ở hàng cao hơn khi chữ số hàng đang trừ không đủ.")),
                            ("stars", Int(2)),
                        ]),
                        Object(&[
                            ("prompt", Text("Kho có $25000$ quyển vở, nhận thêm $12000$ quyển rồi xuất $8500$ quyển. Kho còn bao nhiêu quyển?")),
                            ("answer", Text("Kho còn $28500$ quyển.")),
                            ("checks", List(&[Object(&[("expr", Text("25000+12000-8500")), ("expect", Text("28500"))])])),
                            ("why", Text("Tính số vở sau khi nhận thêm rồi trừ số vở đã xuất.")),
                            ("stars", Int(3)),
                            ("hints", List(&[Text("Số vở đã xuất phải bớt khỏi số vở có sau khi nhận thêm.")])),
                        ]),
                    ])),
                    ("titleEn", Text("Addition and subtraction to 100 000")),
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
                Object(&[
                    ("id", Text("bieu-thuc-3")),
                    ("title", Text("Tính giá trị biểu thức")),
                    ("summary", Text("Thực hiện phép nhân và chia trước phép cộng và trừ. Nếu có dấu ngoặc thì tính trong ngoặc trước. Các phép tính cùng mức ưu tiên được thực hiện từ trái sang phải.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $24+6\\times 3$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tính tích $6\\times 3=18$.")),
                                    ("why", Text("Biểu thức không có dấu ngoặc nên ta nhân trước khi cộng.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Cộng $24+18=42$.")),
                                    ("why", Text("Thay tích vừa tính bằng $18$ thì chỉ còn phép cộng.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả bằng $42$.")),
                            ("checks", List(&[Object(&[("expr", Text("24+6*3")), ("expect", Text("42"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $12+4\\times 5$.")),
                            ("answer", Text("Kết quả bằng $32$.")),
                            ("checks", List(&[Object(&[("expr", Text("12+4*5")), ("expect", Text("32"))])])),
                            ("why", Text("Nhân bốn với năm trước rồi cộng thêm mười hai.")),
                            ("stars", Int(1)),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $(12+4)\\times 5$.")),
                            ("answer", Text("Kết quả bằng $80$.")),
                            ("checks", List(&[Object(&[("expr", Text("(12+4)*5")), ("expect", Text("80"))])])),
                            ("why", Text("Tính tổng trong ngoặc trước rồi nhân với năm.")),
                            ("stars", Int(2)),
                        ]),
                        Object(&[
                            ("prompt", Text("Có ba hộp, mỗi hộp tám bút và thêm năm bút rời. Có tất cả bao nhiêu bút?")),
                            ("answer", Text("Có tất cả $29$ bút.")),
                            ("checks", List(&[Object(&[("expr", Text("3*8+5")), ("expect", Text("29"))])])),
                            ("why", Text("Nhân số hộp với số bút mỗi hộp rồi cộng số bút rời.")),
                            ("stars", Int(3)),
                            ("hints", List(&[Text("Tính số bút trong ba hộp trước, chưa tính bút rời.")])),
                        ]),
                    ])),
                    ("titleEn", Text("Evaluating expressions")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("nhan-chia-100000")),
                    ("title", Text("Nhân và chia số có nhiều chữ số cho số có một chữ số")),
                    ("summary", Text("Khi nhân, tính từ hàng đơn vị sang trái và nhớ nếu cần. Khi chia, tính từ hàng cao nhất sang phải, hạ lần lượt từng chữ số.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $12345\\times 3$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Nhân hàng đơn vị: $5\\times3=15$, viết năm nhớ một. Nhân hàng chục: $4\\times3+1=13$, viết ba nhớ một.")),
                                    ("why", Text("Mỗi mười đơn vị đổi thành một đơn vị ở hàng bên trái.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Nhân hàng trăm: $3\\times3+1=10$, viết không nhớ một. Nhân hàng nghìn: $2\\times3+1=7$, hàng chục nghìn: $1\\times3=3$.")),
                                    ("why", Text("Ghép các chữ số từ trái sang phải để đọc kết quả.")),
                                ]),
                            ])),
                            ("ket", Text("Tích bằng $37035$.")),
                            ("checks", List(&[Object(&[("expr", Text("12345*3")), ("expect", Text("37035"))])])),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $86424:4$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Lấy tám chia bốn được hai. Hạ sáu, chia bốn được một, dư hai.")),
                                    ("why", Text("Bắt đầu chia từ hàng chục nghìn.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Hạ bốn được hai mươi tư, chia bốn được sáu. Hạ hai, chia bốn được không, dư hai. Hạ bốn được hai mươi tư, chia bốn được sáu.")),
                                    ("why", Text("Viết cả chữ số không ở thương để giữ đúng giá trị hàng.")),
                                ]),
                            ])),
                            ("ket", Text("Thương bằng $21606$.")),
                            ("checks", List(&[Object(&[("expr", Text("86424/4")), ("expect", Text("21606"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $12034\\times2$.")),
                            ("answer", Text("Tích bằng $24068$.")),
                            ("checks", List(&[Object(&[("expr", Text("12034*2")), ("expect", Text("24068"))])])),
                            ("why", Text("Nhân lần lượt từng chữ số với hai, bắt đầu từ hàng đơn vị.")),
                            ("stars", Int(1)),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $72515:5$.")),
                            ("answer", Text("Thương bằng $14503$.")),
                            ("checks", List(&[Object(&[("expr", Text("72515/5")), ("expect", Text("14503"))])])),
                            ("why", Text("Chia từ trái sang phải và giữ chữ số không ở hàng chục của thương.")),
                            ("stars", Int(2)),
                        ]),
                        Object(&[
                            ("prompt", Text("Ba kho mỗi kho có $12450$ kilôgam gạo. Chia đều toàn bộ gạo cho năm điểm nhận. Mỗi điểm nhận bao nhiêu kilôgam?")),
                            ("answer", Text("Mỗi điểm nhận $7470$ kilôgam.")),
                            ("checks", List(&[Object(&[("expr", Text("3*12450/5")), ("expect", Text("7470"))])])),
                            ("why", Text("Tính tổng khối lượng ba kho rồi chia đều cho năm điểm nhận.")),
                            ("stars", Int(3)),
                            ("hints", List(&[Text("Gộp gạo của cả ba kho rồi mới chia thành năm phần bằng nhau.")])),
                        ]),
                    ])),
                    ("titleEn", Text("Multiplication and division to 100 000")),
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
            ("title", Text("Đo độ dài, chu vi, diện tích và thời gian")),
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
                            ("prompt", Text("Hình chữ nhật dài $9$ xentimét và rộng $2$ xentimét có diện tích bằng bao nhiêu?")),
                            ("answer", Text("Diện tích bằng $18$ xentimét vuông.")),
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
                Object(&[
                    ("id", Text("dien-tich-3")),
                    ("title", Text("Diện tích hình chữ nhật và hình vuông")),
                    ("summary", Text("Mỗi ô vuông cạnh một xentimét có diện tích một xentimét vuông. Đo hai cạnh của hình chữ nhật cùng đơn vị rồi nhân chiều dài với chiều rộng. Với hình vuông, nhân độ dài một cạnh với chính nó.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Hình chữ nhật dài sáu xentimét, rộng bốn xentimét. Tính diện tích.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Mỗi hàng có sáu ô vuông cạnh một xentimét.")),
                                    ("why", Text("Mỗi ô chiếm một xentimét dọc theo cạnh dài sáu xentimét.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Có bốn hàng nên tính $6\\times4=24$.")),
                                    ("why", Text("Chiều rộng bốn xentimét vừa đủ cho bốn hàng ô vuông giống nhau.")),
                                ]),
                            ])),
                            ("ket", Text("Diện tích bằng $24$ xentimét vuông.")),
                            ("checks", List(&[Object(&[("expr", Text("6*4")), ("expect", Text("24"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Hình vuông cạnh năm xentimét có diện tích bao nhiêu xentimét vuông?")),
                            ("answer", Text("Diện tích bằng $25$ xentimét vuông.")),
                            ("checks", List(&[Object(&[("expr", Text("5*5")), ("expect", Text("25"))])])),
                            ("why", Text("Hình vuông có chiều dài và chiều rộng đều bằng năm xentimét.")),
                            ("stars", Int(1)),
                        ]),
                        Object(&[
                            ("prompt", Text("Hình chữ nhật dài tám xentimét, rộng ba xentimét có diện tích bao nhiêu xentimét vuông?")),
                            ("answer", Text("Diện tích bằng $24$ xentimét vuông.")),
                            ("checks", List(&[Object(&[("expr", Text("8*3")), ("expect", Text("24"))])])),
                            ("why", Text("Nhân chiều dài với chiều rộng để đếm số ô vuông.")),
                            ("stars", Int(2)),
                        ]),
                        Object(&[
                            ("prompt", Text("Hai hình vuông cạnh ba xentimét không chồng lên nhau. Tổng diện tích bằng bao nhiêu xentimét vuông?")),
                            ("answer", Text("Tổng diện tích bằng $18$ xentimét vuông.")),
                            ("checks", List(&[Object(&[("expr", Text("2*3*3")), ("expect", Text("18"))])])),
                            ("why", Text("Tính diện tích một hình vuông rồi nhân đôi kết quả.")),
                            ("stars", Int(3)),
                            ("hints", List(&[Text("Đếm số ô vuông trong một hình rồi tính cho cả hai hình.")])),
                        ]),
                    ])),
                    ("titleEn", Text("Area of rectangles and squares")),
                    ("figure", Text("rect")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("thoi-gian-3")),
                    ("title", Text("Đọc giờ và tính thời gian")),
                    ("summary", Text("Một giờ có sáu mươi phút. Có thể đếm số phút từ thời điểm bắt đầu đến thời điểm kết thúc.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Buổi đọc sách bắt đầu lúc tám giờ mười phút và kết thúc lúc tám giờ bốn mươi phút. Buổi đọc kéo dài bao nhiêu phút?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Cả hai mốc đều tính từ tám giờ.")),
                                    ("why", Text("Cả hai mốc đều sau tám giờ và trước chín giờ.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Thời gian đọc sách là $40-10=30$ phút.")),
                                    ("why", Text("Bỏ mười phút trước lúc bắt đầu ra khỏi bốn mươi phút kể từ tám giờ.")),
                                ]),
                            ])),
                            ("ket", Text("Buổi đọc kéo dài $30$ phút.")),
                            ("checks", List(&[Object(&[("expr", Text("40-10")), ("expect", Text("30"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Hai giờ bằng bao nhiêu phút?")),
                            ("answer", Text("Hai giờ bằng $120$ phút.")),
                            ("checks", List(&[Object(&[("expr", Text("2*60")), ("expect", Text("120"))])])),
                            ("why", Text("Mỗi giờ có sáu mươi phút nên nhân hai với sáu mươi.")),
                            ("stars", Int(1)),
                        ]),
                        Object(&[
                            ("prompt", Text("Từ chín giờ bốn mươi lăm đến mười giờ mười lăm là bao nhiêu phút?")),
                            ("answer", Text("Khoảng thời gian này dài $30$ phút.")),
                            ("checks", List(&[Object(&[("expr", Text("60-45+15")), ("expect", Text("30"))])])),
                            ("why", Text("Từ chín giờ bốn mươi lăm đến mười giờ là $15$ phút. Cộng thêm $15$ phút nữa được $30$ phút.")),
                            ("stars", Int(2)),
                        ]),
                        Object(&[
                            ("prompt", Text("Một tiết học kéo dài ba mươi lăm phút và nghỉ mười phút. Tổng thời gian bằng bao nhiêu phút?")),
                            ("answer", Text("Tổng thời gian bằng $45$ phút.")),
                            ("checks", List(&[Object(&[("expr", Text("35+10")), ("expect", Text("45"))])])),
                            ("why", Text("Cộng thời gian học với thời gian nghỉ để tìm tổng số phút.")),
                            ("stars", Int(3)),
                            ("hints", List(&[Text("Hai khoảng thời gian nối tiếp nhau và đều tính bằng phút.")])),
                        ]),
                    ])),
                    ("titleEn", Text("Reading clocks and elapsed time")),
                    ("figure", Text("clock")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Length, perimeter, area and time")),
        ]),
        Object(&[
            ("id", Text("dai-luong-3")),
            ("title", Text("Khối lượng và dung tích")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("khoi-luong-3")),
                    ("title", Text("Gam và kilôgam")),
                    ("summary", Text("Một kilôgam bằng một nghìn gam. Đổi về cùng đơn vị trước khi cộng hoặc trừ.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Một túi gạo nặng hai kilôgam và một túi nặng năm trăm gam. Cả hai nặng bao nhiêu gam?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Đổi hai kilôgam thành $2000$ gam.")),
                                    ("why", Text("Mỗi kilôgam có một nghìn gam, nên hai kilôgam có hai nghìn gam.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Cộng $2000+500=2500$ gam.")),
                                    ("why", Text("Cả hai túi đã được tính bằng gam nên có thể cộng trực tiếp.")),
                                ]),
                            ])),
                            ("ket", Text("Hai túi nặng tất cả $2500$ gam.")),
                            ("checks", List(&[Object(&[("expr", Text("2000+500")), ("expect", Text("2500"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Ba kilôgam bằng bao nhiêu gam?")),
                            ("answer", Text("Ba kilôgam bằng $3000$ gam.")),
                            ("checks", List(&[Object(&[("expr", Text("3*1000")), ("expect", Text("3000"))])])),
                            ("why", Text("Mỗi kilôgam bằng một nghìn gam.")),
                            ("stars", Int(1)),
                        ]),
                        Object(&[
                            ("prompt", Text("Một túi nặng tám trăm gam, lấy ra hai trăm gam. Còn bao nhiêu gam?")),
                            ("answer", Text("Trong túi còn $600$ gam.")),
                            ("checks", List(&[Object(&[("expr", Text("800-200")), ("expect", Text("600"))])])),
                            ("why", Text("Lấy khối lượng ban đầu trừ khối lượng đã lấy.")),
                            ("stars", Int(2)),
                        ]),
                        Object(&[
                            ("prompt", Text("Hai túi mỗi túi nặng năm trăm gam. Tổng khối lượng bằng bao nhiêu kilôgam?")),
                            ("answer", Text("Hai túi nặng $1$ kilôgam.")),
                            ("checks", List(&[Object(&[("expr", Text("2*500/1000")), ("expect", Text("1"))])])),
                            ("why", Text("Hai túi nặng một nghìn gam, bằng một kilôgam.")),
                            ("stars", Int(3)),
                            ("hints", List(&[Text("Gộp hai túi rồi đổi từ gam sang kilôgam.")])),
                        ]),
                    ])),
                    ("titleEn", Text("Grams and kilograms")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("dung-tich-3")),
                    ("title", Text("Lít và mililít")),
                    ("summary", Text("Một lít bằng một nghìn mililít. Đổi về cùng đơn vị trước khi tính.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Một bình có một lít nước, rót ra hai trăm mililít. Còn bao nhiêu mililít?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Đổi một lít thành $1000$ mililít.")),
                                    ("why", Text("Một lít gồm một nghìn mililít.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Tính $1000-200=800$ mililít.")),
                                    ("why", Text("Lấy lượng nước ban đầu trừ lượng đã rót.")),
                                ]),
                            ])),
                            ("ket", Text("Còn $800$ mililít.")),
                            ("checks", List(&[Object(&[("expr", Text("1000-200")), ("expect", Text("800"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Hai lít bằng bao nhiêu mililít?")),
                            ("answer", Text("Bằng $2000$ mililít.")),
                            ("checks", List(&[Object(&[("expr", Text("2*1000")), ("expect", Text("2000"))])])),
                            ("why", Text("Mỗi lít bằng một nghìn mililít.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hai cốc chứa lần lượt hai trăm và ba trăm mililít. Tổng là bao nhiêu mililít?")),
                            ("answer", Text("Bằng $500$ mililít.")),
                            ("checks", List(&[Object(&[("expr", Text("200+300")), ("expect", Text("500"))])])),
                            ("why", Text("Cộng hai lượng nước cùng đơn vị.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Có một lít nước chia đều vào bốn cốc. Mỗi cốc có bao nhiêu mililít?")),
                            ("answer", Text("Mỗi cốc có $250$ mililít.")),
                            ("checks", List(&[Object(&[("expr", Text("1000/4")), ("expect", Text("250"))])])),
                            ("why", Text("Đổi một lít thành một nghìn mililít rồi chia đều cho bốn.")),
                            ("hints", List(&[Text("Một lít có bao nhiêu mililít? Chia lượng đó làm bốn phần bằng nhau.")])),
                        ]),
                    ])),
                    ("titleEn", Text("Litres and millilitres")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Mass and capacity")),
        ]),
        Object(&[
            ("id", Text("hinh-3")),
            ("title", Text("Trung điểm, hình tròn, góc và bảng số liệu")),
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
                    ("summary", Text("Bảng số liệu xếp số theo hàng và cột. Muốn tìm tổng số lượng của các nhóm không trùng nhau và cùng đơn vị thì cộng các số tương ứng. Khi so sánh, chỉ xét các ô cùng loại và cùng đơn vị.")),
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
                Object(&[
                    ("id", Text("goc-vuong-3")),
                    ("title", Text("Góc vuông và góc không vuông")),
                    ("summary", Text("Dùng ê ke để nhận biết góc vuông: đặt đỉnh góc vuông của ê ke trùng đỉnh góc cần kiểm tra, rồi so hai cạnh.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Một hình chữ nhật có bao nhiêu góc vuông?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Dùng ê ke kiểm tra từng góc của hình chữ nhật.")),
                                    ("why", Text("Hai cạnh của ê ke phải lần lượt nằm dọc theo hai cạnh của góc cần kiểm tra.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Đếm được bốn góc vuông.")),
                                    ("why", Text("Ở cả bốn đỉnh, hai cạnh của hình đều khớp với hai cạnh góc vuông của ê ke.")),
                                ]),
                            ])),
                            ("ket", Text("Hình chữ nhật có $4$ góc vuông.")),
                            ("checks", List(&[Object(&[("expr", Text("4*1")), ("expect", Text("4"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Một hình vuông có bao nhiêu góc vuông?")),
                            ("answer", Text("Hình vuông có $4$ góc vuông.")),
                            ("checks", List(&[Object(&[("expr", Text("4*1")), ("expect", Text("4"))])])),
                            ("why", Text("Mỗi góc của hình vuông đều khớp với góc vuông của ê ke.")),
                            ("stars", Int(1)),
                        ]),
                        Object(&[
                            ("prompt", Text("Hai hình chữ nhật rời nhau có tất cả bao nhiêu góc vuông?")),
                            ("answer", Text("Hai hình có $8$ góc vuông.")),
                            ("checks", List(&[Object(&[("expr", Text("2*4")), ("expect", Text("8"))])])),
                            ("why", Text("Mỗi hình có bốn góc vuông.")),
                            ("stars", Int(2)),
                        ]),
                        Object(&[
                            ("prompt", Text("Một hình có ba góc, trong đó chỉ một góc vuông. Có bao nhiêu góc không vuông?")),
                            ("answer", Text("Có $2$ góc không vuông.")),
                            ("checks", List(&[Object(&[("expr", Text("3-1")), ("expect", Text("2"))])])),
                            ("why", Text("Lấy tổng số góc trừ số góc vuông.")),
                            ("stars", Int(3)),
                            ("hints", List(&[Text("Bớt góc vuông khỏi tổng số góc của hình.")])),
                        ]),
                    ])),
                    ("titleEn", Text("Right and non-right angles")),
                    ("figure", Text("angle")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Midpoints, circles, angles and data tables")),
        ]),
        Object(&[
            ("id", Text("kha-nang")),
            ("title", Text("Khả năng xảy ra")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("chan-chan")),
                    ("title", Text("Chắc chắn, có thể và không thể")),
                    ("summary", Text("Khi rút một viên từ túi chỉ có bi đỏ, ta chắc chắn lấy được bi đỏ và không thể lấy được bi xanh. Nếu có cả hai màu, ta có thể lấy được bi xanh.")),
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
                    ("summary", Text("Khi các viên bi cùng kích thước được trộn đều trong túi, màu có nhiều viên hơn sẽ dễ được rút hơn.")),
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
            ("title", Text("Ôn tập phép tính")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("on-cong-ba-chu")),
                    ("title", Text("Cộng các số có ba chữ số")),
                    ("summary", Text("Đặt các chữ số cùng hàng thẳng cột. Cộng từ phải sang trái và nhớ sang hàng kế bên khi tổng ở một hàng từ mười trở lên.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $125+234$ bằng cách cộng theo từng hàng.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Cộng hàng đơn vị được $5+4=9$.")),
                                    ("why", Text("Cả hai chữ số ở cột ngoài cùng bên phải đều đếm số đơn vị.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Cộng hàng chục được $2+3=5$, hàng trăm được $1+2=3$.")),
                                    ("why", Text("Ghép ba trăm, năm chục và chín đơn vị lại được $359$.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả bằng $359$.")),
                            ("checks", List(&[Object(&[("expr", Text("125+234")), ("expect", Text("359"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $213+145$.")),
                            ("answer", Text("Kết quả bằng $358$.")),
                            ("checks", List(&[Object(&[("expr", Text("213+145")), ("expect", Text("358"))])])),
                            ("why", Text("Cộng lần lượt được tám đơn vị, năm chục và ba trăm.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $320+150$.")),
                            ("answer", Text("Kết quả bằng $470$.")),
                            ("checks", List(&[Object(&[("expr", Text("320+150")), ("expect", Text("470"))])])),
                            ("why", Text("Hai số cùng có hàng đơn vị là $0$. Cộng $32$ chục với $15$ chục được $47$ chục.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $405+218$.")),
                            ("answer", Text("Kết quả bằng $623$.")),
                            ("checks", List(&[Object(&[("expr", Text("405+218")), ("expect", Text("623"))])])),
                            ("why", Text("Ở hàng đơn vị, $5+8=13$ nên viết $3$ và nhớ $1$ chục. Hàng chục được $0+1+1=2$.")),
                            ("hints", List(&[Text("Ở hàng đơn vị, cộng năm với tám rồi nhớ sang hàng chục.")])),
                        ]),
                    ])),
                    ("titleEn", Text("Adding three-digit numbers")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("on-tru-ba-chu")),
                    ("title", Text("Trừ các số có ba chữ số")),
                    ("summary", Text("Đặt thẳng cột rồi trừ từng hàng từ phải sang trái. Nếu một hàng chưa đủ để trừ, đổi một đơn vị ở hàng kế bên trái lấy mười đơn vị ở hàng đó.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $456-123$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Trừ hàng đơn vị được $6-3=3$, hàng chục được $5-2=3$.")),
                                    ("why", Text("Trong mỗi cột, chỉ trừ các chữ số cùng hàng.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Trừ hàng trăm được $4-1=3$.")),
                                    ("why", Text("Ba trăm, ba chục và ba đơn vị hợp thành $333$. Cộng lại $333+123=456$.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả bằng $333$.")),
                            ("checks", List(&[Object(&[("expr", Text("456-123")), ("expect", Text("333"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $678-245$.")),
                            ("answer", Text("Kết quả bằng $433$.")),
                            ("checks", List(&[Object(&[("expr", Text("678-245")), ("expect", Text("433"))])])),
                            ("why", Text("Trừ từ phải sang trái được ba đơn vị, ba chục và bốn trăm.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $900-350$.")),
                            ("answer", Text("Kết quả bằng $550$.")),
                            ("checks", List(&[Object(&[("expr", Text("900-350")), ("expect", Text("550"))])])),
                            ("why", Text("Đổi một trăm lấy mười chục. Trừ năm chục còn năm chục, trừ ba trăm còn năm trăm.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $712-208$.")),
                            ("answer", Text("Kết quả bằng $504$.")),
                            ("checks", List(&[Object(&[("expr", Text("712-208")), ("expect", Text("504"))])])),
                            ("why", Text("Đổi một chục lấy mười đơn vị. Lấy $12-8=4$ ở hàng đơn vị, hàng chục còn $0$.")),
                            ("hints", List(&[Text("Hàng đơn vị chưa đủ để trừ. Hãy đổi một chục thành mười đơn vị.")])),
                        ]),
                    ])),
                    ("titleEn", Text("Subtracting three-digit numbers")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Arithmetic review")),
        ]),
        Object(&[
            ("id", Text("logic")),
            ("title", Text("Giải toán thực hành")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("so-sanh-hieu")),
                    ("title", Text("Tìm phần chênh lệch")),
                    ("summary", Text("Muốn biết một nhóm nhiều hơn nhóm kia bao nhiêu, lấy số lớn trừ số bé.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Lan có $80$ tem, Mai có $35$ tem. Lan nhiều hơn Mai bao nhiêu tem?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Đổi một chục của $80$ thành mười đơn vị, còn bảy chục.")),
                                    ("why", Text("Để trừ năm đơn vị, ta đổi một chục thành mười đơn vị.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Trừ hàng đơn vị được $10-5=5$, hàng chục được $7-3=4$.")),
                                    ("why", Text("Phần nhiều hơn cộng lại với số tem của Mai phải bằng số tem của Lan. Ta có $45+35=80$.")),
                                ]),
                            ])),
                            ("ket", Text("Lan nhiều hơn Mai $45$ tem.")),
                            ("checks", List(&[Object(&[("expr", Text("80-35")), ("expect", Text("45"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Hộp có $92$ viên bi đỏ và $41$ viên bi xanh. Số bi đỏ nhiều hơn số bi xanh bao nhiêu viên?")),
                            ("answer", Text("Bi đỏ nhiều hơn $51$ viên.")),
                            ("checks", List(&[Object(&[("expr", Text("92-41")), ("expect", Text("51"))])])),
                            ("why", Text("Ghép mỗi viên bi xanh với một viên bi đỏ, còn lại $92-41=51$ viên bi đỏ.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Có $125$ ghế cho $100$ khán giả, mỗi người ngồi một ghế. Thừa bao nhiêu ghế?")),
                            ("answer", Text("Thừa $25$ ghế.")),
                            ("checks", List(&[Object(&[("expr", Text("125-100")), ("expect", Text("25"))])])),
                            ("why", Text("Một trăm ghế đã có người ngồi, còn $125-100=25$ ghế trống.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đội A được $300$ điểm, đội B được $120$ điểm. Đội B cần thêm bao nhiêu điểm để bằng đội A?")),
                            ("answer", Text("Đội B cần thêm $180$ điểm.")),
                            ("checks", List(&[Object(&[("expr", Text("300-120")), ("expect", Text("180"))])])),
                            ("why", Text("Muốn biết đội thua cần thêm bao nhiêu điểm để hòa, tính $300-120=180$.")),
                            ("hints", List(&[Text("Đặt hai số điểm cạnh nhau rồi tìm phần còn thiếu của đội B.")])),
                        ]),
                    ])),
                    ("titleEn", Text("Finding differences")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("tim-phan-con-lai")),
                    ("title", Text("Tìm số lượng còn lại")),
                    ("summary", Text("Muốn tìm số còn lại, lấy số ban đầu trừ đi số đã dùng hoặc đã bán.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Một giỏ có $48$ quả cam, đã bán $16$ quả. Hỏi còn bao nhiêu quả cam?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Ta cần bớt đi $16$ quả đã bán.")),
                                    ("why", Text("Giỏ có $48$ quả lúc đầu. Mỗi quả bán đi làm số cam trong giỏ giảm một quả.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Số cam còn lại là $48-16=32$ quả.")),
                                    ("why", Text("Gộp $32$ quả còn lại với $16$ quả đã bán thì vừa đủ $48$ quả ban đầu.")),
                                ]),
                            ])),
                            ("ket", Text("Giỏ còn $32$ quả cam.")),
                            ("checks", List(&[Object(&[("expr", Text("48-16")), ("expect", Text("32"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Lớp có $75$ chiếc bút và đã phát $23$ chiếc. Còn mấy chiếc bút?")),
                            ("answer", Text("Còn $52$ chiếc bút.")),
                            ("checks", List(&[Object(&[("expr", Text("75-23")), ("expect", Text("52"))])])),
                            ("why", Text("Số bút đã phát và số bút còn lại gộp thành $75$ chiếc nên còn $75-23=52$ chiếc.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Quầy có $86$ vé và đã bán $39$ vé. Còn lại bao nhiêu vé?")),
                            ("answer", Text("Còn $47$ vé.")),
                            ("checks", List(&[Object(&[("expr", Text("86-39")), ("expect", Text("47"))])])),
                            ("why", Text("Lấy số vé ban đầu trừ số đã bán, được $86-39=47$ vé.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Lan đọc được $45$ trang của cuốn sách dày $100$ trang. Lan còn bao nhiêu trang chưa đọc?")),
                            ("answer", Text("Lan còn $55$ trang chưa đọc.")),
                            ("checks", List(&[Object(&[("expr", Text("100-45")), ("expect", Text("55"))])])),
                            ("why", Text("Số trang chưa đọc là $100-45=55$ trang. Cộng lại $55+45=100$.")),
                            ("hints", List(&[Text("Số trang đã đọc và số trang chưa đọc cộng lại bằng số trang của sách.")])),
                        ]),
                    ])),
                    ("titleEn", Text("Finding the remaining quantity")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("tien-viet-3")),
                    ("title", Text("Tiền Việt Nam")),
                    ("summary", Text("Khi mua hàng, cộng giá các món để tìm số tiền phải trả. Lấy số tiền đưa trừ số tiền phải trả để tìm tiền thừa.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Một quyển vở giá sáu nghìn đồng, một bút giá bốn nghìn đồng. Đưa hai mươi nghìn đồng thì nhận lại bao nhiêu đồng?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tổng tiền mua là $6000+4000=10000$ đồng.")),
                                    ("why", Text("Cần trả tiền cho cả quyển vở và chiếc bút nên cộng hai giá tiền.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Tiền thừa bằng $20000-10000=10000$ đồng.")),
                                    ("why", Text("Tiền mua hàng cộng với tiền trả lại phải bằng số tiền đã đưa.")),
                                ]),
                            ])),
                            ("ket", Text("Nhận lại $10000$ đồng.")),
                            ("checks", List(&[Object(&[("expr", Text("20000-(6000+4000)")), ("expect", Text("10000"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Hai bút giá ba nghìn đồng mỗi chiếc. Phải trả bao nhiêu đồng?")),
                            ("answer", Text("Hai chiếc bút giá $6000$ đồng.")),
                            ("checks", List(&[Object(&[("expr", Text("2*3000")), ("expect", Text("6000"))])])),
                            ("why", Text("Nhân giá một chiếc bút với số chiếc cần mua.")),
                            ("stars", Int(1)),
                        ]),
                        Object(&[
                            ("prompt", Text("Mua vở giá bảy nghìn đồng và đưa mười nghìn đồng. Nhận lại bao nhiêu đồng?")),
                            ("answer", Text("Nhận lại $3000$ đồng.")),
                            ("checks", List(&[Object(&[("expr", Text("10000-7000")), ("expect", Text("3000"))])])),
                            ("why", Text("Lấy số tiền đưa trừ giá quyển vở để tìm tiền thừa.")),
                            ("stars", Int(2)),
                        ]),
                        Object(&[
                            ("prompt", Text("Mua ba vở giá năm nghìn đồng mỗi quyển và một bút giá hai nghìn đồng. Phải trả bao nhiêu đồng?")),
                            ("answer", Text("Phải trả $17000$ đồng.")),
                            ("checks", List(&[Object(&[("expr", Text("3*5000+2000")), ("expect", Text("17000"))])])),
                            ("why", Text("Tính tiền ba quyển vở trước rồi cộng giá chiếc bút.")),
                            ("stars", Int(3)),
                            ("hints", List(&[Text("Tính giá ba quyển vở trước khi cộng tiền mua bút.")])),
                        ]),
                    ])),
                    ("titleEn", Text("Vietnamese money")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("hai-buoc-3")),
                    ("title", Text("Bài toán giải bằng hai bước tính")),
                    ("summary", Text("Đọc đề, tìm đại lượng trung gian cần biết trước, sau đó dùng kết quả ấy để trả lời câu hỏi.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Thư viện có một trăm hai mươi quyển sách, nhận thêm ba mươi quyển rồi cho mượn bốn mươi quyển. Còn bao nhiêu quyển?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Sau khi nhận thêm có $120+30=150$ quyển.")),
                                    ("why", Text("Nhận sách làm số sách trong thư viện tăng lên.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Sau khi cho mượn còn $150-40=110$ quyển.")),
                                    ("why", Text("Bốn mươi quyển được mượn từ số sách đã có sau khi nhận thêm.")),
                                ]),
                            ])),
                            ("ket", Text("Thư viện còn $110$ quyển sách.")),
                            ("checks", List(&[Object(&[("expr", Text("120+30-40")), ("expect", Text("110"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Ba hộp có tám bút mỗi hộp, thêm hai bút rời. Có bao nhiêu bút?")),
                            ("answer", Text("Có $26$ bút.")),
                            ("checks", List(&[Object(&[("expr", Text("3*8+2")), ("expect", Text("26"))])])),
                            ("why", Text("Tìm số bút trong các hộp rồi cộng số bút rời.")),
                            ("stars", Int(1)),
                        ]),
                        Object(&[
                            ("prompt", Text("Có bốn mươi quả cam, bán mười sáu quả rồi chia đều số còn lại vào bốn túi. Mỗi túi có bao nhiêu quả?")),
                            ("answer", Text("Mỗi túi có $6$ quả.")),
                            ("checks", List(&[Object(&[("expr", Text("(40-16)/4")), ("expect", Text("6"))])])),
                            ("why", Text("Tìm số cam còn lại rồi chia đều vào bốn túi.")),
                            ("stars", Int(2)),
                        ]),
                        Object(&[
                            ("prompt", Text("Hai lớp mỗi lớp có ba mươi hai bạn. Có sáu bạn nghỉ. Bao nhiêu bạn đi học?")),
                            ("answer", Text("Có $58$ bạn đi học.")),
                            ("checks", List(&[Object(&[("expr", Text("2*32-6")), ("expect", Text("58"))])])),
                            ("why", Text("Tìm tổng số bạn hai lớp rồi trừ số bạn nghỉ.")),
                            ("stars", Int(3)),
                            ("hints", List(&[Text("Tính số bạn của cả hai lớp nếu không có ai nghỉ.")])),
                        ]),
                    ])),
                    ("titleEn", Text("Two-step word problems")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Practical arithmetic")),
        ]),
        Object(&[
            ("id", Text("thong-ke")),
            ("title", Text("Đọc và tính với số liệu")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("tong-hai-o-3")),
                    ("title", Text("Tính tổng hai ô số liệu")),
                    ("summary", Text("Đọc tên hàng và cột để chọn hai ô cần cộng. Kiểm tra hai nhóm có cùng đơn vị và không đếm trùng vật nào.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Bảng ghi tên tổ ở hàng trên và số cây đã trồng ở hàng dưới $\\begin{array}{c|c}1&2\\\\\\hline 12&16\\end{array}$. Hai tổ trồng được tất cả bao nhiêu cây?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Đọc dưới tên tổ Một được $12$ cây và dưới tên tổ Hai được $16$ cây.")),
                                    ("why", Text("Hàng đầu ghi tên tổ, hàng dưới ghi số cây mỗi tổ trồng được.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Cộng số cây hai tổ trồng được $12+16=28$.")),
                                    ("why", Text("Mỗi cây chỉ được tính cho một tổ, nên cộng hai số đếm đủ cây của hai tổ.")),
                                ]),
                            ])),
                            ("ket", Text("Hai tổ trồng tất cả $28$ cây.")),
                            ("checks", List(&[Object(&[("expr", Text("12+16")), ("expect", Text("28"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Sổ mượn sách ghi thứ hai $21$ quyển, thứ ba $14$ quyển. Cả hai ngày cho mượn bao nhiêu quyển?")),
                            ("answer", Text("Cả hai ngày cho mượn $35$ quyển.")),
                            ("checks", List(&[Object(&[("expr", Text("21+14")), ("expect", Text("35"))])])),
                            ("why", Text("Chọn hai ô của thứ hai và thứ ba rồi cộng $21+14=35$ quyển.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Bảng thu gom ghi tổ Một $35$ chai, tổ Hai $18$ chai, tổ Ba $25$ chai. Tổ Một và tổ Ba góp tất cả bao nhiêu chai?")),
                            ("answer", Text("Hai tổ góp $60$ chai.")),
                            ("checks", List(&[Object(&[("expr", Text("35+25")), ("expect", Text("60"))])])),
                            ("why", Text("Chỉ số chai của tổ Một và tổ Ba được hỏi nên cộng $35+25=60$ chai.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Bảng ghi bút xanh $42$ chiếc, bút đỏ $18$ chiếc, tổng $60$ chiếc. Cộng riêng hai ô ghi số bút theo màu được mấy chiếc?")),
                            ("answer", Text("Hai màu có tất cả $60$ chiếc bút.")),
                            ("checks", List(&[Object(&[("expr", Text("42+18")), ("expect", Text("60"))])])),
                            ("why", Text("Hai ô đầu cho $42+18=60$ chiếc. Cột tổng đã gộp cả hai ô nên chỉ dùng để kiểm tra.")),
                            ("hints", List(&[Text("Trong bảng đã có cột tổng. Hãy chọn hai ô chỉ ghi từng màu.")])),
                        ]),
                    ])),
                    ("titleEn", Text("Adding two data values")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("chenh-lech-so-lieu")),
                    ("title", Text("Tìm chênh lệch số liệu")),
                    ("summary", Text("Đọc tên hàng và cột để chọn đúng hai ô cần so sánh. Lấy số lớn trừ số bé để tìm phần chênh lệch.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Bảng ghi tên lớp ở hàng trên và số sách đã đọc ở hàng dưới $\\begin{array}{c|c}A&B\\\\\\hline 36&24\\end{array}$. Lớp A đọc nhiều hơn lớp B bao nhiêu quyển?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Đọc hàng số sách, lớp A có $36$ quyển, lớp B có $24$ quyển.")),
                                    ("why", Text("Hai số cùng đếm quyển sách nên có thể so sánh trực tiếp.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Lấy số sách lớp A trừ số sách lớp B được $36-24=12$.")),
                                    ("why", Text("Bỏ phần bằng nhau ở cả hai lớp, số sách còn lại là phần lớp A đọc nhiều hơn.")),
                                ]),
                            ])),
                            ("ket", Text("Lớp A đọc nhiều hơn lớp B $12$ quyển sách.")),
                            ("checks", List(&[Object(&[("expr", Text("36-24")), ("expect", Text("12"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Bảng trồng cây ghi tuần trước $30$ cây, tuần sau $45$ cây. Tuần sau trồng nhiều hơn mấy cây?")),
                            ("answer", Text("Tuần sau trồng nhiều hơn $15$ cây.")),
                            ("checks", List(&[Object(&[("expr", Text("45-30")), ("expect", Text("15"))])])),
                            ("why", Text("Số cây trồng thêm ở tuần sau so với tuần trước là $45-30=15$ cây.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Bảng bán vé ghi buổi sáng $58$ vé, buổi chiều $32$ vé. Buổi chiều bán ít hơn mấy vé?")),
                            ("answer", Text("Buổi chiều bán ít hơn $26$ vé.")),
                            ("checks", List(&[Object(&[("expr", Text("58-32")), ("expect", Text("26"))])])),
                            ("why", Text("Chỉ so sánh hai ô sáng và chiều, ta có $58-32=26$ vé.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Sổ ghi số bánh bán được thứ hai $70$ chiếc, thứ ba $55$ chiếc và thứ tư $42$ chiếc. Thứ hai bán nhiều hơn thứ tư bao nhiêu chiếc?")),
                            ("answer", Text("Thứ hai bán nhiều hơn $28$ chiếc bánh.")),
                            ("checks", List(&[Object(&[("expr", Text("70-42")), ("expect", Text("28"))])])),
                            ("why", Text("Chọn hai ngày thứ hai và thứ tư. Lấy số lớn trừ số bé được $70-42=28$ chiếc.")),
                            ("hints", List(&[Text("Đề chỉ hỏi thứ hai và thứ tư. Bỏ qua ô ghi thứ ba.")])),
                        ]),
                    ])),
                    ("titleEn", Text("Comparing data values")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Reading and calculating with data")),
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
