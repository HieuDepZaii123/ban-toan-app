use super::{Node, Node::*};

pub(super) static LOP03: Node = Object(&[
    ("grade", Int(3)),
    ("band", Text(r####"tieu-hoc"####)),
    ("title", Text(r####"Số đến 100 000, nhân, một phần mấy, đo lường và hình tròn."####)),
    ("titleEn", Text(r####"Numbers to 100 000, multiplication, unit fractions, measurement and circles."####)),
    ("chapters", List(&[
        Object(&[
            ("id", Text(r####"so-100000"####)),
            ("title", Text(r####"Các số đến 100 000"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"doc-100000"####)),
                    ("title", Text(r####"Đọc và viết số đến 100 000"####)),
                    ("summary", Text(r####"Số $100\,000$ là mười chục nghìn. Số có nhiều chữ số gồm hàng chục nghìn, nghìn, trăm, chục và đơn vị."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Viết số gồm $4$ chục nghìn, $5$ nghìn, $3$ chục và $2$ đơn vị."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Bốn chục nghìn là $40\,000$, năm nghìn là $5\,000$."####)),
                                    ("why", Text(r####"Mỗi hàng có giá trị riêng. Hàng trăm không có chữ số thì viết $0$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Cộng $40\,000+5\,000+30+2=45\,032$."####)),
                                    ("why", Text(r####"Ghép các hàng được số nằm trong phạm vi $100\,000$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Số cần viết là $45\,032$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"4*10000+5*1000+30+2"####)),
                                    ("expect", Text(r####"45032"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Ba chục nghìn bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Ba chục nghìn bằng $30\,000$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3*10000"####)),
                                    ("expect", Text(r####"30000"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mỗi chục nghìn là $10\,000$. Ba lần số đó là $30\,000$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $60\,000+4\,000$."####)),
                            ("answer", Text(r####"Tổng bằng $64\,000$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"60000+4000"####)),
                                    ("expect", Text(r####"64000"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Sáu chục nghìn thêm bốn nghìn. Các hàng còn lại là $0$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Số $100\,000$ hơn $99\,999$ bao nhiêu đơn vị?"####)),
                            ("answer", Text(r####"Hơn $1$ đơn vị."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"100000-99999"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Số đứng ngay sau $99\,999$ trong phạm vi đã học là $100\,000$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Reading and writing numbers to 100 000"####)),
                    ("figure", Text(r####"segment"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"lam-tron-3"####)),
                    ("title", Text(r####"Làm tròn số"####)),
                    ("summary", Text(r####"Làm tròn đến một hàng: nhìn chữ số ngay bên phải hàng đó. Từ $5$ trở lên thì tăng chữ số của hàng làm tròn. Nhỏ hơn $5$ thì giữ nguyên."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Làm tròn $46$ và $23$ đến hàng chục."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Số $46$ có chữ số đơn vị $6$, nên làm tròn thành $50$."####)),
                                    ("why", Text(r####"Chữ số bên phải hàng chục từ $5$ trở lên thì tăng hàng chục."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Số $23$ có chữ số đơn vị $3$, nên làm tròn thành $20$."####)),
                                    ("why", Text(r####"Chữ số nhỏ hơn $5$ thì giữ nguyên hàng chục và các hàng bên phải thành $0$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Hai số làm tròn thành $50$ và $20$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"round(46,-1)"####)),
                                    ("expect", Text(r####"50"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"round(23,-1)"####)),
                                    ("expect", Text(r####"20"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Làm tròn $860$ đến hàng trăm."####)),
                            ("answer", Text(r####"Kết quả là $900$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"round(860,-2)"####)),
                                    ("expect", Text(r####"900"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chữ số hàng chục là $6$, nên tăng hàng trăm từ $8$ lên $9$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Làm tròn $820$ đến hàng trăm."####)),
                            ("answer", Text(r####"Kết quả là $800$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"round(820,-2)"####)),
                                    ("expect", Text(r####"800"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chữ số hàng chục là $2$, nhỏ hơn $5$, nên giữ hàng trăm."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Làm tròn $74$ đến hàng chục."####)),
                            ("answer", Text(r####"Kết quả là $70$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"round(74,-1)"####)),
                                    ("expect", Text(r####"70"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chữ số đơn vị là $4$, nên số tròn chục gần nhất theo quy tắc này là $70$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Rounding numbers"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"so-la-ma"####)),
                    ("title", Text(r####"Số La Mã"####)),
                    ("summary", Text(r####"Một số La Mã dùng $I$ cho $1$, $V$ cho $5$ và $X$ cho $10$. Chữ đứng sau thì cộng. Chữ nhỏ đứng trước chữ lớn thì trừ."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Số La Mã $XII$ và $IV$ bằng những số nào?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Số $XII$ là $10+1+1=12$."####)),
                                    ("why", Text(r####"Chữ $X$ đứng trước hai chữ $I$. Các chữ sau được cộng thêm."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Số $IV$ là $5-1=4$."####)),
                                    ("why", Text(r####"Chữ $I$ đứng trước chữ $V$ lớn hơn, nên lấy $5$ trừ $1$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Số $XII$ bằng $12$ và số $IV$ bằng $4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"10+1+1"####)),
                                    ("expect", Text(r####"12"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"5-1"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Số La Mã $VI$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Bằng $6$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5+1"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chữ $I$ đứng sau $V$ nên được cộng. Năm thêm một là sáu."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Số La Mã $IX$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Bằng $9$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"10-1"####)),
                                    ("expect", Text(r####"9"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chữ $I$ đứng trước $X$ nên lấy mười trừ một."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Số La Mã $XV$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Bằng $15$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"10+5"####)),
                                    ("expect", Text(r####"15"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chữ $V$ đứng sau $X$ nên cộng $10$ với $5$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Roman numerals"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Numbers to 100 000"####)),
        ]),
        Object(&[
            ("id", Text(r####"so-sanh"####)),
            ("title", Text(r####"So sánh hai số"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"so-lon-hon"####)),
                    ("title", Text(r####"So sánh hai số có hai chữ số"####)),
                    ("summary", Text(r####"So sánh hàng chục trước. Nếu hàng chục bằng nhau, so sánh hàng đơn vị."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"So sánh $25$ và $30$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Số $25$ có hai chục, số $30$ có ba chục."####)),
                                    ("why", Text(r####"Chữ số bên trái cho biết số chục của mỗi số."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Vì hai chục ít hơn ba chục nên $25<30$."####)),
                                    ("why", Text(r####"Mọi số có hai chục đều nhỏ hơn số có ba chục."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là $25<30$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"25-30"####)),
                                    ("expect", Text(r####"-5"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"So sánh $45$ và $38$."####)),
                            ("answer", Text(r####"Kết quả là $45>38$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"45-38"####)),
                                    ("expect", Text(r####"7"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai số có hàng chục khác nhau nên chỉ cần so sánh hàng chục."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"So sánh $67$ và $67$."####)),
                            ("answer", Text(r####"Kết quả là $67=67$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"67-67"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cả hàng chục và hàng đơn vị đều giống nhau."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"So sánh $43$ và $48$."####)),
                            ("answer", Text(r####"Kết quả là $43<48$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"43-48"####)),
                                    ("expect", Text(r####"-5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai số cùng hàng chục nên so sánh tiếp hàng đơn vị."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"So sánh $59$ và $62$."####)),
                            ("answer", Text(r####"Kết quả là $59<62$."####)),
                            ("why", Text(r####"Hàng chục $5$ nhỏ hơn hàng chục $6$ nên $59$ nhỏ hơn $62$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"59-62"####)),
                                    ("expect", Text(r####"-3"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Comparing two-digit numbers"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"kien-tra-dang-nhap"####)),
                    ("title", Text(r####"Điền dấu so sánh"####)),
                    ("summary", Text(r####"Dùng dấu $>$, $<$ hoặc $=$ để viết kết quả so sánh."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Điền dấu thích hợp giữa $5$ và $3$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Lấy $5-3=2$."####)),
                                    ("why", Text(r####"Hiệu cho biết số đứng trước nhiều hơn bao nhiêu đơn vị."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Chọn dấu lớn hơn."####)),
                                    ("why", Text(r####"Số đứng trước nhiều hơn số đứng sau hai đơn vị."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là $5>3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5-3"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Điền dấu giữa $8$ và $2$."####)),
                            ("answer", Text(r####"Kết quả là $8>2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"8-2"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Số đứng trước lớn hơn nên dùng dấu lớn hơn."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Điền dấu giữa $4$ và $4$."####)),
                            ("answer", Text(r####"Kết quả là $4=4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"4-4"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai số bằng nhau nên dùng dấu bằng."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Điền dấu giữa $3$ và $7$."####)),
                            ("answer", Text(r####"Kết quả là $3<7$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3-7"####)),
                                    ("expect", Text(r####"-4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Số đứng trước nhỏ hơn nên dùng dấu nhỏ hơn."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Điền dấu giữa $15$ và $9$."####)),
                            ("answer", Text(r####"Kết quả là $15>9$."####)),
                            ("why", Text(r####"Số có hàng chục lớn hơn là số lớn hơn, nên $15$ lớn hơn $9$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"15-9"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Choosing a comparison sign"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"hoc-may-3"####)),
                    ("title", Text(r####"Láng giềng nào gần hơn?"####)),
                    ("titleEn", Text(r####"Which neighbour is closer?"####)),
                    ("summary", Text(r####"Trên con đường thẳng, hai nhà gần nhau khi số đo khoảng cách nhỏ. Máy có thể mượn nhãn của nhà gần nhất."####)),
                    ("dataNote", Text(r####"Thử trên mô phỏng với bộ số riêng. Chọn một láng giềng rồi tăng lên ba. Màu dự đoán có đổi không?"####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hai nhà ở mét thứ 2 và 20. Từ mét thứ 8, nhà gần nhất cách bao nhiêu mét?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Hai khoảng cách là 6 m và 12 m."####)),
                                    ("why", Text(r####"Trừ vị trí nhỏ khỏi vị trí lớn cho từng nhà."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được (8-2) = 6."####)),
                                    ("why", Text(r####"So sánh hai khoảng cách rồi chọn số nhỏ hơn."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 6 mét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(8-2+20-8-Abs((8-2)-(20-8)))/2"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hai nhà ở mét thứ 2 và 20. Từ mét thứ 5, nhà gần nhất cách bao nhiêu mét?"####)),
                            ("answer", Text(r####"Kết quả là 3 mét."####)),
                            ("why", Text(r####"So sánh hai khoảng cách rồi chọn số nhỏ hơn. Ta tính được (5-2) = 3."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(5-2+20-5-Abs((5-2)-(20-5)))/2"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Trừ vị trí nhỏ khỏi vị trí lớn cho từng nhà."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(3)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hai nhà ở mét thứ 2 và 20. Từ mét thứ 14, nhà gần nhất cách bao nhiêu mét?"####)),
                            ("answer", Text(r####"Kết quả là 6 mét."####)),
                            ("why", Text(r####"So sánh hai khoảng cách rồi chọn số nhỏ hơn. Ta tính được (20-14) = 6."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(14-2+20-14-Abs((14-2)-(20-14)))/2"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Trừ vị trí nhỏ khỏi vị trí lớn cho từng nhà."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(6)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hai nhà ở mét thứ 2 và 20. Từ mét thứ 19, nhà gần nhất cách bao nhiêu mét?"####)),
                            ("answer", Text(r####"Kết quả là 1 mét."####)),
                            ("why", Text(r####"So sánh hai khoảng cách rồi chọn số nhỏ hơn. Ta tính được (20-19) = 1."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(19-2+20-19-Abs((19-2)-(20-19)))/2"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Trừ vị trí nhỏ khỏi vị trí lớn cho từng nhà."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(1)),
                            ])),
                        ]),
                    ])),
                ]),
                Object(&[
                    ("id", Text(r####"hoc-may-tiep-3"####)),
                    ("title", Text(r####"Bao nhiêu bạn cùng chọn mèo?"####)),
                    ("titleEn", Text(r####"How many neighbours vote for cats?"####)),
                    ("summary", Text(r####"KNN nhìn vào những hình gần nhất. Trong bài này mỗi hình bỏ một phiếu cho mèo hoặc chó."####)),
                    ("dataNote", Text(r####"Thử trên mô phỏng với bộ số riêng. Tăng k từ 1 lên 3 rồi xem nhãn dự đoán có đổi không."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Trong 7 hình gần nhất có 2 hình chó. Có bao nhiêu phiếu cho mèo?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Trong bảy hình, bỏ ra hai hình chó."####)),
                                    ("why", Text(r####"Từ số hình đã chọn, bớt đi số hình chó."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được 7-2 = 5."####)),
                                    ("why", Text(r####"Hai nhóm không trùng nhau và gộp lại vừa đủ số hình đã chọn."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 5 phiếu."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"7-2"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Trong 3 hình gần nhất có 1 hình chó. Có bao nhiêu phiếu cho mèo?"####)),
                            ("answer", Text(r####"Kết quả là 2 phiếu."####)),
                            ("why", Text(r####"Hai nhóm không trùng nhau và gộp lại vừa đủ số hình đã chọn. Ta tính được 3-1 = 2."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3-1"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Từ số hình đã chọn, bớt đi số hình chó."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(2)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Trong 7 hình gần nhất có 4 hình chó. Có bao nhiêu phiếu cho mèo?"####)),
                            ("answer", Text(r####"Kết quả là 3 phiếu."####)),
                            ("why", Text(r####"Hai nhóm không trùng nhau và gộp lại vừa đủ số hình đã chọn. Ta tính được 7-4 = 3."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"7-4"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Từ số hình đã chọn, bớt đi số hình chó."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(3)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Trong 9 hình gần nhất có 3 hình chó. Có bao nhiêu phiếu cho mèo?"####)),
                            ("answer", Text(r####"Kết quả là 6 phiếu."####)),
                            ("why", Text(r####"Hai nhóm không trùng nhau và gộp lại vừa đủ số hình đã chọn. Ta tính được 9-3 = 6."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"9-3"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Từ số hình đã chọn, bớt đi số hình chó."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(6)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text(r####"Comparing numbers"####)),
        ]),
        Object(&[
            ("id", Text(r####"nhan-chia"####)),
            ("title", Text(r####"Nhân và chia"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"nhan-hai-chu"####)),
                    ("title", Text(r####"Nhân số có hai chữ số"####)),
                    ("summary", Text(r####"Nhân số có hai chữ số với số có một chữ số: nhân hàng đơn vị trước, có nhớ thì cộng vào hàng chục. Dấu nhân là $\times$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $23\times 4$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Hàng đơn vị: $3\times 4=12$, viết $2$ nhớ $1$."####)),
                                    ("why", Text(r####"Tích hàng đơn vị lớn hơn $9$ thì tách thành một chục nhớ và chữ số đơn vị."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Hàng chục: $2\times 4+1=9$. Tích bằng $92$."####)),
                                    ("why", Text(r####"Nhớ được cộng vào tích của hàng chục. Kết quả là $92$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Tích bằng $92$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"23*4"####)),
                                    ("expect", Text(r####"92"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $12\times 3$."####)),
                            ("answer", Text(r####"Tích bằng $36$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"12*3"####)),
                                    ("expect", Text(r####"36"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Ba lần $12$ là $36$. Hàng đơn vị $2\times 3$ chưa cần nhớ."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $15\times 4$."####)),
                            ("answer", Text(r####"Tích bằng $60$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"15*4"####)),
                                    ("expect", Text(r####"60"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bốn lần $15$ bằng $60$. Có thể tính $10\times 4$ rồi cộng $5\times 4$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $25\times 4$."####)),
                            ("answer", Text(r####"Tích bằng $100$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"25*4"####)),
                                    ("expect", Text(r####"100"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bốn lần $25$ bằng một trăm."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Multiplying two-digit numbers"####)),
                    ("figure", Text(r####"multiplication-model"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"chia-du"####)),
                    ("title", Text(r####"Chia hết và phép chia có dư"####)),
                    ("summary", Text(r####"Phép chia viết bằng dấu hai chấm. Khi chia không hết, số bị chia bằng thương nhân số chia, rồi cộng số dư. Số dư nhỏ hơn số chia."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $17:5$. Tìm thương và số dư."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Ta có $5\times 3=15$ và $5\times 4=20$ lớn hơn $17$."####)),
                                    ("why", Text(r####"Thương là số nguyên lớn nhất sao cho tích chưa vượt số bị chia."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Vậy thương bằng $3$ và số dư bằng $17-15=2$."####)),
                                    ("why", Text(r####"Số dư phải nhỏ hơn số chia $5$. Kiểm tra lại: $5\times 3+2=17$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Thương bằng $3$ và số dư bằng $2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5*3+2"####)),
                                    ("expect", Text(r####"17"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $20:6$. Thương và số dư bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Thương bằng $3$ và dư $2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"6*3+2"####)),
                                    ("expect", Text(r####"20"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Sáu nhân $3$ bằng $18$, còn dư $2$. Số dư nhỏ hơn số chia."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $25:4$. Số dư bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Thương bằng $6$ và số dư bằng $1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"25-4*6"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bốn nhân $6$ bằng $24$. Hiệu $25-24$ là số dư."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $18:5$."####)),
                            ("answer", Text(r####"Thương bằng $3$ và dư $3$, vì $5\times 3+3=18$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5*3+3"####)),
                                    ("expect", Text(r####"18"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Số bị chia bằng thương nhân số chia, rồi cộng số dư."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Exact division and division with remainders"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Multiplication and division"####)),
        ]),
        Object(&[
            ("id", Text(r####"mot-phan"####)),
            ("title", Text(r####"Một phần mấy"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"phan-nho"####)),
                    ("title", Text(r####"Một phần hai, một phần ba và một phần tư"####)),
                    ("summary", Text(r####"Một phần hai của một số là số đó chia cho $2$. Một phần ba là chia cho $3$. Một phần tư là chia cho $4$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Một phần hai của $8$ quả táo là bao nhiêu quả?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Một phần hai nghĩa là chia thành $2$ phần bằng nhau."####)),
                                    ("why", Text(r####"Chia đều nhóm táo thành hai phần."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Mỗi phần có $8:2=4$ quả."####)),
                                    ("why", Text(r####"Hai phần bằng nhau cộng lại đủ $8$ quả."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Một phần hai của $8$ quả là $4$ quả."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"8/2"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Một phần ba của $12$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Kết quả bằng $4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"12/3"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia $12$ thành ba phần bằng nhau. Mỗi phần là $4$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một phần tư của $20$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Kết quả bằng $5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"20/4"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia $20$ cho $4$. Mỗi phần là $5$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một phần hai của $10$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Kết quả bằng $5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"10/2"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia $10$ thành hai phần bằng nhau. Mỗi phần là $5$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một phần năm của $30$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Kết quả bằng $6$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"30/5"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia $30$ cho $5$. Mỗi phần là $6$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"One half, one third and one quarter"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"phan-lon"####)),
                    ("title", Text(r####"Từ một phần năm đến một phần chín"####)),
                    ("summary", Text(r####"Một phần năm của một số là số đó chia cho $5$. Cứ tiếp tục như vậy đến một phần chín, là chia cho $9$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Một phần năm của $20$ và một phần chín của $18$ bằng bao nhiêu?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Một phần năm của $20$ là $20:5=4$."####)),
                                    ("why", Text(r####"Chia $20$ thành năm phần bằng nhau."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Một phần chín của $18$ là $18:9=2$."####)),
                                    ("why", Text(r####"Chia $18$ thành chín phần bằng nhau. Mỗi phần là $2$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Hai kết quả lần lượt bằng $4$ và $2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"20/5"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"18/9"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Một phần sáu của $24$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Kết quả bằng $4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"24/6"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia $24$ cho $6$. Mỗi phần là $4$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một phần tám của $16$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Kết quả bằng $2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"16/8"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia $16$ cho $8$. Mỗi phần là $2$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một phần bảy của $21$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Kết quả bằng $3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"21/7"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia $21$ cho $7$. Mỗi phần là $3$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"From one fifth to one ninth"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Unit fractions"####)),
        ]),
        Object(&[
            ("id", Text(r####"do"####)),
            ("title", Text(r####"Đơn vị đo và chu vi"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"don-vi-do"####)),
                    ("title", Text(r####"Đơn vị đo độ dài"####)),
                    ("summary", Text(r####"Một đềximét bằng $10$ xentimét. Một mét bằng $10$ đềximét, tức $100$ xentimét. Đổi đơn vị lớn ra đơn vị nhỏ thì nhân."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đổi $3$ mét ra xentimét và đổi $4$ đềximét ra xentimét."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Ba mét bằng $3\times 100=300$ xentimét."####)),
                                    ("why", Text(r####"Mỗi mét có một trăm xentimét."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Bốn đềximét bằng $4\times 10=40$ xentimét."####)),
                                    ("why", Text(r####"Mỗi đềximét có mười xentimét."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Ba mét bằng $300$ xentimét và bốn đềximét bằng $40$ xentimét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3*100"####)),
                                    ("expect", Text(r####"300"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"4*10"####)),
                                    ("expect", Text(r####"40"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đổi $2$ mét ra xentimét."####)),
                            ("answer", Text(r####"Bằng $200$ xentimét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*100"####)),
                                    ("expect", Text(r####"200"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân số mét với $100$ vì mỗi mét có một trăm xentimét."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đổi $500$ xentimét ra mét bằng $500:100$."####)),
                            ("answer", Text(r####"Bằng $5$ mét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"500/100"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Một mét có $100$ xentimét. Chia số xentimét cho $100$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đoạn $1$ mét nối với đoạn $20$ xentimét. Cả đoạn dài bao nhiêu xentimét?"####)),
                            ("answer", Text(r####"Dài $120$ xentimét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"100+20"####)),
                                    ("expect", Text(r####"120"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đổi mét ra xentimét trước khi cộng."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Units of length"####)),
                    ("figure", Text(r####"segment"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"chu-vi-3"####)),
                    ("title", Text(r####"Chu vi hình chữ nhật"####)),
                    ("summary", Text(r####"Hình chữ nhật dài $a$ và rộng $b$ có chu vi $(a+b)\times 2$. Chu vi là độ dài đi hết một vòng quanh hình."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hình chữ nhật dài $5$ xentimét và rộng $3$ xentimét. Chu vi bằng bao nhiêu?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Một chiều dài và một chiều rộng cộng được $5+3=8$."####)),
                                    ("why", Text(r####"Đi nửa vòng qua một cạnh dài và một cạnh ngắn."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Chu vi bằng $8\times 2=16$ xentimét."####)),
                                    ("why", Text(r####"Hình có hai cặp cạnh như vậy, nên nhân đôi."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Chu vi bằng $16$ xentimét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(5+3)*2"####)),
                                    ("expect", Text(r####"16"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hình vuông cạnh $4$ xentimét có chu vi bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Chu vi bằng $16$ xentimét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"4*4"####)),
                                    ("expect", Text(r####"16"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hình vuông có bốn cạnh bằng nhau. Chu vi bằng bốn lần một cạnh."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình chữ nhật dài $9$ và rộng $2$ có diện tích bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Diện tích bằng $18$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"9*2"####)),
                                    ("expect", Text(r####"18"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Diện tích là số ô vuông phủ kín hình, tính bằng dài nhân rộng."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình chữ nhật dài $6$ và rộng $1$ có chu vi bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Chu vi bằng $14$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(6+1)*2"####)),
                                    ("expect", Text(r####"14"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cộng dài với rộng được $7$, rồi nhân $2$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Perimeter of a rectangle"####)),
                    ("figure", Text(r####"rect"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Units of measurement and perimeter"####)),
        ]),
        Object(&[
            ("id", Text(r####"hinh-3"####)),
            ("title", Text(r####"Trung điểm, hình tròn và bảng số liệu"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"trung-diem"####)),
                    ("title", Text(r####"Trung điểm của đoạn thẳng"####)),
                    ("summary", Text(r####"Trung điểm chia đoạn thẳng thành hai đoạn bằng nhau. Nếu cả đoạn dài $d$ thì mỗi đoạn nhỏ dài $d:2$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đoạn $AB$ dài $8$ xentimét. Trung điểm $M$ cách $A$ bao nhiêu xentimét?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Trung điểm nằm chính giữa $A$ và $B$."####)),
                                    ("why", Text(r####"Hai đoạn $AM$ và $MB$ bằng nhau."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Độ dài $AM$ bằng $8:2=4$ xentimét."####)),
                                    ("why", Text(r####"Chia độ dài cả đoạn cho $2$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Điểm $M$ cách $A$ đúng $4$ xentimét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"8/2"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đoạn dài $12$ xentimét. Trung điểm chia mỗi phần dài bao nhiêu?"####)),
                            ("answer", Text(r####"Mỗi phần dài $6$ xentimét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"12/2"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai phần bằng nhau. Chia độ dài cả đoạn cho $2$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Mỗi đoạn từ đầu mút đến trung điểm dài $5$ xentimét. Cả đoạn dài bao nhiêu?"####)),
                            ("answer", Text(r####"Cả đoạn dài $10$ xentimét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5*2"####)),
                                    ("expect", Text(r####"10"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai phần bằng nhau cộng lại thành cả đoạn."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đoạn $10$ xentimét, trung điểm $M$. Đoạn còn lại sau $AM$ dài bao nhiêu?"####)),
                            ("answer", Text(r####"Dài $5$ xentimét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"10-5"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đoạn còn lại bằng nửa kia, cũng là cả đoạn trừ một nửa."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"The midpoint of a line segment"####)),
                    ("figure", Text(r####"segment"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"hinh-tron-3"####)),
                    ("title", Text(r####"Hình tròn: tâm và bán kính"####)),
                    ("summary", Text(r####"Hình tròn có một tâm. Bán kính là đoạn từ tâm đến một điểm trên đường cong. Đường kính đi qua tâm và dài gấp đôi bán kính."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hình tròn có bán kính $5$ xentimét. Đường kính dài bao nhiêu?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Đường kính gồm hai bán kính nối tiếp."####)),
                                    ("why", Text(r####"Đường kính đi qua tâm và chạm đường cong ở hai đầu."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Đường kính bằng $5\times 2=10$ xentimét."####)),
                                    ("why", Text(r####"Gấp đôi bán kính. Không dùng số $3{,}14$ ở bài nhận biết này."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Đường kính dài $10$ xentimét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5*2"####)),
                                    ("expect", Text(r####"10"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đường kính $14$ xentimét. Bán kính bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Bán kính bằng $7$ xentimét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"14/2"####)),
                                    ("expect", Text(r####"7"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bán kính là một nửa đường kính."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Bán kính $6$ xentimét. Đường kính bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Đường kính bằng $12$ xentimét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"6*2"####)),
                                    ("expect", Text(r####"12"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đường kính gấp đôi bán kính."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đường kính dài $8$ xentimét. Bán kính của hình tròn đó bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Bán kính bằng $4$ xentimét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"8/2"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bán kính là nửa đường kính. Phép $8:2$ cho độ dài bán kính."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Circles: centre and radius"####)),
                    ("figure", Text(r####"circle"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"bang-so-lieu"####)),
                    ("title", Text(r####"Bảng số liệu"####)),
                    ("summary", Text(r####"Bảng số liệu xếp số theo hàng và cột. Muốn biết cả bảng thì cộng các số. Ô lớn nhất là số lớn nhất trong bảng."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Ba lớp có $20$, $25$ và $30$ bạn. Cả ba lớp có bao nhiêu bạn, và lớp nào đông nhất?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tổng bằng $20+25+30=75$ bạn."####)),
                                    ("why", Text(r####"Cộng đủ ba ô của bảng. Không bỏ một lớp nào."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Số lớn nhất là $30$, nên lớp thứ ba đông nhất."####)),
                                    ("why", Text(r####"So sánh ba số trong cùng một cột số bạn."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Cả ba lớp có $75$ bạn và lớp đông nhất có $30$ bạn."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"20+25+30"####)),
                                    ("expect", Text(r####"75"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"Max(20,25,30)"####)),
                                    ("expect", Text(r####"30"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Bảng ghi $4$, $7$ và $9$. Tổng bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Tổng bằng $20$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"4+7+9"####)),
                                    ("expect", Text(r####"20"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cộng lần lượt các ô của bảng."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Trong các số $12$, $8$ và $15$, số lớn nhất là số nào?"####)),
                            ("answer", Text(r####"Số lớn nhất là $15$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Max(12,8,15)"####)),
                                    ("expect", Text(r####"15"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Ô có số lớn nhất là ô nổi bật của bảng khi hỏi giá trị cao nhất."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Ô $14$ hơn ô $9$ bao nhiêu?"####)),
                            ("answer", Text(r####"Hơn $5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"14-9"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hiệu hai ô trong cùng bảng cho phần chênh lệch."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Data tables"####)),
                    ("figure", Text(r####"bar"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Midpoints, circles and data tables"####)),
        ]),
        Object(&[
            ("id", Text(r####"kha-nang"####)),
            ("title", Text(r####"Khả năng xảy ra"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"chan-chan"####)),
                    ("title", Text(r####"Chắc chắn, có thể và không thể"####)),
                    ("summary", Text(r####"Số liệu giả định. Một việc chắc chắn xảy ra khi mọi kết quả đều thuận. Một việc không thể xảy ra khi không có kết quả thuận nào. Còn lại là việc có thể xảy ra."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Túi chỉ có $5$ viên bi đỏ. Rút một viên. Việc được bi đỏ thuộc loại nào? Việc được bi xanh thuộc loại nào?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Cả $5$ viên đều đỏ, nên được bi đỏ là việc chắc chắn."####)),
                                    ("why", Text(r####"Mọi kết quả đều là bi đỏ. Không còn kết quả khác."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Không có bi xanh, nên được bi xanh là việc không thể."####)),
                                    ("why", Text(r####"Không có kết quả thuận nào thì việc không xảy ra."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Được bi đỏ là chắc chắn. Được bi xanh là không thể."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5/5"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"0/5"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Số liệu giả định. Túi có $3$ bi đỏ và $2$ bi xanh. Rút một bi đỏ là việc gì?"####)),
                            ("answer", Text(r####"Đó là việc có thể xảy ra."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(3,5)"####)),
                                    ("expect", Text(r####"3/5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Có bi đỏ nên việc xảy ra được, nhưng không phải viên nào cũng đỏ nên chưa chắc chắn."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Gieo một xúc xắc cân đối. Ra một số từ $1$ đến $6$ là việc gì?"####)),
                            ("answer", Text(r####"Đó là việc chắc chắn."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"6/6"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cả sáu mặt đều là một số từ $1$ đến $6$. Mọi kết quả đều thuận."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Túi chỉ có bi đỏ. Rút được bi xanh là việc gì?"####)),
                            ("answer", Text(r####"Đó là việc không thể xảy ra."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"0/4"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Không có bi xanh nên không có kết quả thuận."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Certain, possible and impossible"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"so-kha-nang"####)),
                    ("title", Text(r####"So sánh hai khả năng"####)),
                    ("summary", Text(r####"Số liệu giả định. Khi rút ngẫu nhiên một viên, việc nào có nhiều viên thuận hơn thì dễ xảy ra hơn."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Túi có $4$ bi đỏ và $1$ bi xanh. Việc nào dễ xảy ra hơn khi rút một viên?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Bi đỏ nhiều hơn bi xanh: $4>1$."####)),
                                    ("why", Text(r####"So sánh số viên của mỗi màu trong cùng một túi."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Vậy rút được bi đỏ dễ hơn rút được bi xanh."####)),
                                    ("why", Text(r####"Nhiều kết quả thuận hơn thì khả năng xảy ra lớn hơn."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Rút được bi đỏ dễ xảy ra hơn."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"4-1"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Số liệu giả định. Túi có $2$ bi đỏ và $6$ bi xanh. Màu nào dễ được rút hơn?"####)),
                            ("answer", Text(r####"Bi xanh dễ được rút hơn."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"6-2"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Sáu lớn hơn hai, nên bi xanh có nhiều kết quả thuận hơn."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Túi có $3$ bi đỏ và $3$ bi xanh. Hai việc rút đỏ và rút xanh có cùng khả năng không?"####)),
                            ("answer", Text(r####"Có, hai việc cùng khả năng."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3-3"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai màu có cùng số viên thì không màu nào dễ hơn."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Túi có $1$ bi đỏ và $8$ bi xanh. Hiệu số bi xanh trừ bi đỏ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Hiệu bằng $7$, nên bi xanh dễ được rút hơn."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"8-1"####)),
                                    ("expect", Text(r####"7"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hiệu dương cho biết số bi của màu đứng trước dấu trừ nhiều hơn số bi của màu đứng sau."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Comparing two likelihoods"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Likelihood"####)),
        ]),
        Object(&[
            ("id", Text(r####"da-dang"####)),
            ("title", Text(r####"Đa dạng toán học"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"buoc-dao-ham"####)),
                    ("title", Text(r####"Thay số đối vào hàm số"####)),
                    ("summary", Text(r####"Với số thực $x$, thay từng chỗ có $x$ bằng $(-x)$ rồi rút gọn."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cho $f(x)=x^2$. Chứng minh $f(-x)=f(x)$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Thay vào công thức được $f(-x)=(-x)^2$."####)),
                                    ("why", Text(r####"Dấu ngoặc cho biết ta bình phương toàn bộ số đối."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Tích $(-x)(-x)$ bằng $x^2$."####)),
                                    ("why", Text(r####"Hai thừa số cùng đổi dấu nên tích giữ nguyên."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Vậy $f(-x)=f(x)$ với mọi số thực $x$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(-x)**2"####)),
                                    ("expect", Text(r####"x**2"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cho $g(x)=x^2+3$. Tính $g(-x)$."####)),
                            ("answer", Text(r####"Kết quả là $x^2+3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(-x)**2+3"####)),
                                    ("expect", Text(r####"x**2+3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bình phương của hai số đối nhau bằng nhau."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cho $h(x)=x^2+x$. Tính $h(-x)$."####)),
                            ("answer", Text(r####"Kết quả là $x^2-x$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(-x)**2+(-x)"####)),
                                    ("expect", Text(r####"x**2-x"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Phần bình phương giữ nguyên, còn số hạng bậc nhất đổi dấu."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cho $k(x)=2x$. Tính $k(-x)$."####)),
                            ("answer", Text(r####"Kết quả là $-2x$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*(-x)"####)),
                                    ("expect", Text(r####"-2*x"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân hai với số đối cho số đối của tích ban đầu."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cho $m(x)=x^3-x$. Tính $m(-x)$."####)),
                            ("answer", Text(r####"Kết quả là $-x^3+x$."####)),
                            ("why", Text(r####"Thay $x$ bằng $-x$ rồi khai triển. Ta tính được $(-x)^3-(-x)=-x^3+x$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(-2)**3-(-2)"####)),
                                    ("expect", Text(r####"-6"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Substituting the opposite input"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"trung-vi-phat-so"####)),
                    ("title", Text(r####"Trung bình và phương sai"####)),
                    ("summary", Text(r####"Phương sai của cả bộ số là trung bình cộng các bình phương độ lệch so với trung bình."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính trung bình và phương sai của $2,4,6$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Trung bình bằng $(2+4+6)/3=4$."####)),
                                    ("why", Text(r####"Cộng ba giá trị rồi chia cho số giá trị."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Các độ lệch là $-2,0,2$ nên tổng bình phương độ lệch bằng $8$."####)),
                                    ("why", Text(r####"Bình phương từng độ lệch trước khi cộng để các dấu không triệt tiêu nhau."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Trung bình bằng $4$ và phương sai bằng $8/3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(2+4+6)/3"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"(4+0+4)/3"####)),
                                    ("expect", Text(r####"8/3"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính trung bình và phương sai của $1,2,3$."####)),
                            ("answer", Text(r####"Trung bình bằng $2$ và phương sai bằng $2/3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(1+2+3)/3"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"(1+0+1)/3"####)),
                                    ("expect", Text(r####"2/3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai giá trị ngoài cùng cách trung bình một đơn vị."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính trung bình và phương sai của $5,5,5$."####)),
                            ("answer", Text(r####"Trung bình bằng $5$ và phương sai bằng $0$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(5+5+5)/3"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"(5-5)**2"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mọi giá trị đều bằng trung bình nên mọi độ lệch đều bằng không."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính trung bình và phương sai của $2,6$."####)),
                            ("answer", Text(r####"Trung bình bằng $4$ và phương sai bằng $4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(2+6)/2"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"(4+4)/2"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai giá trị đều cách trung bình hai đơn vị."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính trung bình và phương sai của $1;3;5$."####)),
                            ("answer", Text(r####"Trung bình bằng $3$ và phương sai bằng $\frac{8}{3}$."####)),
                            ("why", Text(r####"Độ lệch so với trung bình là $-2;0;2$, nên phương sai là $\frac{4+0+4}{3}=\frac{8}{3}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"((1-3)**2+(3-3)**2+(5-3)**2)/3"####)),
                                    ("expect", Text(r####"8/3"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Mean and variance"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Further mathematics"####)),
        ]),
        Object(&[
            ("id", Text(r####"kinh-te-3"####)),
            ("title", Text(r####"Toán và kinh tế trong đời sống"####)),
            ("titleEn", Text(r####"Everyday maths and economics"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"tien-thua"####)),
                    ("title", Text(r####"Tính tiền trả lại"####)),
                    ("titleEn", Text(r####"Checking change"####)),
                    ("summary", Text(r####"Khi mua nhiều món cùng giá, tính tiền cả nhóm trước rồi tìm tiền thừa."####)),
                    ("dataNote", Text(r####"Số liệu giả định."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đưa 50 nghìn đồng mua 3 quyển vở, mỗi quyển 8 nghìn đồng. Được trả lại bao nhiêu nghìn đồng?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tiền vở là 3 × 8 = 24 nghìn đồng."####)),
                                    ("why", Text(r####"Tiền mua hàng và tiền thừa cộng lại bằng số tiền đã đưa."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được $50-3\times 8=26$."####)),
                                    ("why", Text(r####"Nhân số vở với đơn giá rồi trừ tổng đó khỏi số tiền đã đưa."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 26 nghìn đồng."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"50-3*8"####)),
                                    ("expect", Text(r####"26"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đưa 20 nghìn đồng mua 2 quyển vở, mỗi quyển 6 nghìn đồng. Được trả lại bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 8 nghìn đồng."####)),
                            ("why", Text(r####"Nhân số vở với đơn giá rồi trừ tổng đó khỏi số tiền đã đưa. Ta tính được $20-2\times 6=8$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"20-2*6"####)),
                                    ("expect", Text(r####"8"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Nhân số vở với đơn giá rồi trừ tổng đó khỏi số tiền đã đưa."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(8)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đưa 50 nghìn đồng mua 4 quyển vở, mỗi quyển 9 nghìn đồng. Được trả lại bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 14 nghìn đồng."####)),
                            ("why", Text(r####"Nhân số vở với đơn giá rồi trừ tổng đó khỏi số tiền đã đưa. Ta tính được $50-4\times 9=14$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"50-4*9"####)),
                                    ("expect", Text(r####"14"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Nhân số vở với đơn giá rồi trừ tổng đó khỏi số tiền đã đưa."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(14)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đưa 100 nghìn đồng mua 7 quyển vở, mỗi quyển 8 nghìn đồng. Được trả lại bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 44 nghìn đồng."####)),
                            ("why", Text(r####"Nhân số vở với đơn giá rồi trừ tổng đó khỏi số tiền đã đưa. Ta tính được $100-7\times 8=44$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"100-7*8"####)),
                                    ("expect", Text(r####"44"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Nhân số vở với đơn giá rồi trừ tổng đó khỏi số tiền đã đưa."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(44)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đưa 100 nghìn đồng mua 3 quyển vở giá 12 nghìn đồng mỗi quyển và 2 cái bút giá 7 nghìn đồng mỗi cái. Được trả lại bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 50 nghìn đồng."####)),
                            ("why", Text(r####"Tính tiền vở và tiền bút rồi trừ khỏi số tiền đưa. Ta tính được $100-3\times 12-2\times 7=50$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"100-3*12-2*7"####)),
                                    ("expect", Text(r####"50"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                ]),
                Object(&[
                    ("id", Text(r####"chia-deu"####)),
                    ("title", Text(r####"Chia đều tiền vật liệu"####)),
                    ("titleEn", Text(r####"Sharing material costs"####)),
                    ("summary", Text(r####"Khi góp đều, mỗi bạn trả một phần bằng nhau của tổng chi phí."####)),
                    ("dataNote", Text(r####"Số liệu giả định."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Vật liệu hết 36 nghìn đồng. Có 4 bạn góp đều. Mỗi bạn góp bao nhiêu nghìn đồng?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Có 4 phần góp bằng nhau."####)),
                                    ("why", Text(r####"Cộng các phần bằng nhau sẽ thu lại toàn bộ tiền vật liệu."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được $36\div 4=9$."####)),
                                    ("why", Text(r####"Chia tổng số tiền cho số bạn cùng góp."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 9 nghìn đồng."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"36/4"####)),
                                    ("expect", Text(r####"9"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Vật liệu hết 20 nghìn đồng. Có 5 bạn góp đều. Mỗi bạn góp bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 4 nghìn đồng."####)),
                            ("why", Text(r####"Chia tổng số tiền cho số bạn cùng góp. Ta tính được $20\div 5=4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"20/5"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Chia tổng số tiền cho số bạn cùng góp."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(4)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Vật liệu hết 42 nghìn đồng. Có 7 bạn góp đều. Mỗi bạn góp bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 6 nghìn đồng."####)),
                            ("why", Text(r####"Chia tổng số tiền cho số bạn cùng góp. Ta tính được $42\div 7=6$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"42/7"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Chia tổng số tiền cho số bạn cùng góp."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(6)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Vật liệu hết 72 nghìn đồng. Có 8 bạn góp đều. Mỗi bạn góp bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 9 nghìn đồng."####)),
                            ("why", Text(r####"Chia tổng số tiền cho số bạn cùng góp. Ta tính được $72\div 8=9$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"72/8"####)),
                                    ("expect", Text(r####"9"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Chia tổng số tiền cho số bạn cùng góp."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(9)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Vật liệu hết 84 nghìn đồng, nhà trường hỗ trợ 24 nghìn đồng. Có 6 bạn góp đều phần còn lại. Mỗi bạn góp bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 10 nghìn đồng."####)),
                            ("why", Text(r####"Trừ phần nhà trường hỗ trợ rồi chia đều cho số bạn. Ta tính được $(84-24): 6=10$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(84-24)/6"####)),
                                    ("expect", Text(r####"10"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
        ]),
    ])),
]);
