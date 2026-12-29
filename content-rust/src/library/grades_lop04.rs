use super::{Node, Node::*};

pub(super) static LOP04: Node = Object(&[
    ("grade", Int(4)),
    ("band", Text("tieu-hoc")),
    ("title", Text("Số đến lớp triệu, phân số, góc, đường thẳng và biểu đồ cột.")),
    ("titleEn", Text("Numbers into the millions, fractions, angles, lines and bar charts.")),
    ("chapters", List(&[
        Object(&[
            ("id", Text("lop-trieu")),
            ("title", Text("Số đến lớp triệu")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("doc-trieu")),
                    ("title", Text("Đọc số có lớp triệu")),
                    ("summary", Text("Lớp triệu gồm hàng trăm triệu, chục triệu và triệu. Số $2\\,345\\,678$ có $2$ ở lớp triệu.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Viết số gồm $2$ triệu, $345$ nghìn và $678$ đơn vị.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Hai triệu là $2\\,000\\,000$, ba trăm bốn mươi lăm nghìn là $345\\,000$.")),
                                    ("why", Text("Lớp triệu đứng trước lớp nghìn. Mỗi lớp có ba hàng.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Cộng $2\\,000\\,000+345\\,000+678=2\\,345\\,678$.")),
                                    ("why", Text("Ghép lớp triệu, lớp nghìn và lớp đơn vị.")),
                                ]),
                            ])),
                            ("ket", Text("Số cần viết là $2\\,345\\,678$.")),
                            ("checks", List(&[Object(&[("expr", Text("2*1000000+345*1000+678")), ("expect", Text("2345678"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Bốn triệu bằng bao nhiêu?")),
                            ("answer", Text("Bốn triệu bằng $4\\,000\\,000$.")),
                            ("checks", List(&[Object(&[("expr", Text("4*1000000")), ("expect", Text("4000000"))])])),
                            ("why", Text("Mỗi triệu là $1\\,000\\,000$. Bốn lần số đó nằm trong lớp triệu.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Số nào lớn hơn, $3\\,000\\,000$ hay $999\\,999$?")),
                            ("answer", Text("Số $3\\,000\\,000$ lớn hơn.")),
                            ("checks", List(&[Object(&[("expr", Text("3000000-999999")), ("expect", Text("2000001"))])])),
                            ("why", Text("Số có lớp triệu lớn hơn số chỉ tới lớp nghìn.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $1\\,000\\,000+20\\,000$.")),
                            ("answer", Text("Tổng bằng $1\\,020\\,000$.")),
                            ("checks", List(&[Object(&[("expr", Text("1000000+20000")), ("expect", Text("1020000"))])])),
                            ("why", Text("Một triệu thêm hai mươi nghìn. Hàng triệu vẫn là $1$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Reading numbers in the millions")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("so-sanh-trieu")),
                    ("title", Text("So sánh số trong phạm vi lớp triệu")),
                    ("summary", Text("So sánh từ lớp triệu sang lớp nghìn, rồi đến lớp đơn vị. Lớp đầu tiên khác nhau quyết định số nào lớn hơn.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("So sánh $2\\,450\\,000$ và $2\\,399\\,000$.")),
                            ("steps", List(&[
                                Object(&[("claim", Text("Cả hai số có $2$ triệu.")), ("why", Text("Lớp triệu bằng nhau thì xét tiếp lớp nghìn."))]),
                                Object(&[
                                    ("claim", Text("Lớp nghìn của số thứ nhất là $450$, của số thứ hai là $399$, nên số thứ nhất lớn hơn.")),
                                    ("why", Text("Hàng trăm nghìn $4$ lớn hơn hàng trăm nghìn $3$.")),
                                ]),
                            ])),
                            ("ket", Text("Số $2\\,450\\,000$ lớn hơn số $2\\,399\\,000$.")),
                            ("checks", List(&[Object(&[("expr", Text("2450000-2399000")), ("expect", Text("51000"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Số nào lớn hơn, $5\\,000\\,000$ hay $4\\,999\\,999$?")),
                            ("answer", Text("Số $5\\,000\\,000$ lớn hơn.")),
                            ("checks", List(&[Object(&[("expr", Text("5000000-4999999")), ("expect", Text("1"))])])),
                            ("why", Text("Năm triệu đứng ngay sau $4\\,999\\,999$, nên lớn hơn đúng $1$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("So sánh $1\\,200\\,000$ và $1\\,200\\,500$.")),
                            ("answer", Text("Số $1\\,200\\,500$ lớn hơn.")),
                            ("checks", List(&[Object(&[("expr", Text("1200500-1200000")), ("expect", Text("500"))])])),
                            ("why", Text("Hai lớp triệu và lớp nghìn giống nhau. Lớp đơn vị $500$ lớn hơn $0$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Sắp $30\\,000$ và $3\\,000\\,000$. Số nhỏ hơn là số nào?")),
                            ("answer", Text("Số nhỏ hơn là $30\\,000$.")),
                            ("checks", List(&[Object(&[("expr", Text("3000000/30000")), ("expect", Text("100"))])])),
                            ("why", Text("Ba mươi nghìn thuộc lớp nghìn. Ba triệu thuộc lớp triệu và lớn hơn đúng một trăm lần.")),
                        ]),
                    ])),
                    ("titleEn", Text("Comparing numbers in the millions")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Numbers into the millions")),
        ]),
        Object(&[
            ("id", Text("phan-so")),
            ("title", Text("Phân số")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("phan-bang")),
                    ("title", Text("Phân số bằng nhau")),
                    ("summary", Text("Hai phân số bằng nhau khi nhân tử và mẫu của phân số này với cùng một số khác $0$ thì được phân số kia.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Chứng tỏ $\\frac{1}{2}=\\frac{2}{4}$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Nhân tử và mẫu của $\\frac{1}{2}$ với $2$.")),
                                    ("why", Text("Nhân tử và mẫu với cùng một số khác $0$ thì giá trị phân số không đổi.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Được $\\frac{2}{4}$, nên hai phân số bằng nhau.")),
                                    ("why", Text("Hiệu hai phân số bằng $0$ khi chúng biểu diễn cùng một số.")),
                                ]),
                            ])),
                            ("ket", Text("Hai phân số bằng nhau.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,2)-Rational(2,4)")), ("expect", Text("0"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Phân số $\\frac{1}{3}$ có bằng $\\frac{2}{6}$ không?")),
                            ("answer", Text("Có, hai phân số bằng nhau.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,3)-Rational(2,6)")), ("expect", Text("0"))])])),
                            ("why", Text("Nhân tử và mẫu của phân số thứ nhất với $2$ được phân số thứ hai.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Rút gọn $\\frac{4}{10}$.")),
                            ("answer", Text("Phân số tối giản là $\\frac{2}{5}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(4,10)")), ("expect", Text("Rational(2,5)"))])])),
                            ("why", Text("Chia tử và mẫu cho ước chung $2$. Giá trị phân số không đổi.")),
                            ("ask", Object(&[("kind", Text("reducedFraction")), ("numerator", Int(2)), ("denominator", Int(5))])),
                        ]),
                        Object(&[
                            ("prompt", Text("Hai phân số $\\frac{3}{5}$ và $\\frac{6}{10}$ có bằng nhau không?")),
                            ("answer", Text("Có.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(3,5)-Rational(6,10)")), ("expect", Text("0"))])])),
                            ("why", Text("Nhân tử và mẫu của $\\frac{3}{5}$ với $2$ được $\\frac{6}{10}$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Equivalent fractions")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("so-sanh-phan-4")),
                    ("title", Text("So sánh và chia phân số")),
                    ("summary", Text("Hai phân số dương cùng mẫu thì phân số có tử lớn hơn là phân số lớn hơn. Chia cho một phân số khác $0$ là nhân với phân số đảo.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("So sánh $\\frac{3}{7}$ với $\\frac{5}{7}$, rồi tính $\\frac{3}{4}:\\frac{1}{2}$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Cùng mẫu $7$ và $3<5$, nên $\\frac{3}{7}<\\frac{5}{7}$.")),
                                    ("why", Text("Mẫu dương và bằng nhau thì chỉ so sánh tử.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Phép chia bằng $\\frac{3}{4}\\times\\frac{2}{1}=\\frac{3}{2}$.")),
                                    ("why", Text("Phân số đảo của $\\frac{1}{2}$ là $\\frac{2}{1}$. Nhân tử với tử và mẫu với mẫu.")),
                                ]),
                            ])),
                            ("ket", Text("Phân số $\\frac{3}{7}$ bé hơn $\\frac{5}{7}$, và thương bằng $\\frac{3}{2}$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("Rational(5,7)-Rational(3,7)")), ("expect", Text("Rational(2,7)"))]),
                                Object(&[("expr", Text("Rational(3,4)/Rational(1,2)")), ("expect", Text("Rational(3,2)"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("So sánh $\\frac{1}{2}$ và $\\frac{1}{3}$.")),
                            ("answer", Text("Phân số $\\frac{1}{2}$ lớn hơn.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,2)-Rational(1,3)")), ("expect", Text("Rational(1,6)"))])])),
                            ("why", Text("Quy đồng mẫu $6$ được $\\frac{3}{6}$ và $\\frac{2}{6}$. Tử lớn hơn thì phân số lớn hơn.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $\\frac{2}{3}:\\frac{4}{5}$.")),
                            ("answer", Text("Thương bằng $\\frac{5}{6}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(2,3)/Rational(4,5)")), ("expect", Text("Rational(5,6)"))])])),
                            ("why", Text("Nhân $\\frac{2}{3}$ với phân số đảo $\\frac{5}{4}$, rồi rút gọn.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $\\frac{2}{8}+\\frac{1}{8}$.")),
                            ("answer", Text("Tổng bằng $\\frac{3}{8}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(2,8)+Rational(1,8)")), ("expect", Text("Rational(3,8)"))])])),
                            ("why", Text("Cùng mẫu thì cộng tử và giữ mẫu. Đây là phép cộng, không phải phép nhân.")),
                        ]),
                    ])),
                    ("titleEn", Text("Comparing and dividing fractions")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Fractions")),
        ]),
        Object(&[
            ("id", Text("goc-duong")),
            ("title", Text("Góc và hai đường thẳng")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("goc-4")),
                    ("title", Text("Góc nhọn, góc tù, góc bẹt và đo góc")),
                    ("summary", Text("Góc nhọn nhỏ hơn $90^\\circ$. Góc vuông bằng $90^\\circ$. Góc tù lớn hơn $90^\\circ$ và nhỏ hơn $180^\\circ$. Góc bẹt bằng $180^\\circ$. Đơn vị đo góc là độ.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Góc $40^\\circ$ và góc $120^\\circ$ là góc gì?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Góc $40^\\circ$ nhỏ hơn $90^\\circ$, nên là góc nhọn.")),
                                    ("why", Text("So sánh số đo với góc vuông.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Góc $120^\\circ$ lớn hơn $90^\\circ$ và nhỏ hơn $180^\\circ$, nên là góc tù.")),
                                    ("why", Text("Góc chưa tới góc bẹt thì chưa thành một góc bẹt.")),
                                ]),
                            ])),
                            ("ket", Text("Góc $40^\\circ$ là góc nhọn và góc $120^\\circ$ là góc tù.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("90-40")), ("expect", Text("50"))]),
                                Object(&[("expr", Text("120-90")), ("expect", Text("30"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Góc bẹt bằng bao nhiêu độ?")),
                            ("answer", Text("Góc bẹt bằng $180^\\circ$.")),
                            ("checks", List(&[Object(&[("expr", Text("90+90")), ("expect", Text("180"))])])),
                            ("why", Text("Hai góc vuông kề nhau trên một đường thẳng tạo thành góc bẹt.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Góc $180^\\circ$ là góc gì?")),
                            ("answer", Text("Đó là góc bẹt.")),
                            ("checks", List(&[Object(&[("expr", Text("180-90")), ("expect", Text("90"))])])),
                            ("why", Text("Số đo $180$ lớn hơn góc vuông đúng $90$ độ và đúng bằng góc bẹt.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Dùng thước đo góc, một góc vuông là bao nhiêu độ?")),
                            ("answer", Text("Góc vuông là $90^\\circ$.")),
                            ("checks", List(&[Object(&[("expr", Text("180/2")), ("expect", Text("90"))])])),
                            ("why", Text("Góc vuông là nửa góc bẹt. Thước đo góc ghi vạch $90$ tại góc này.")),
                        ]),
                    ])),
                    ("titleEn", Text("Acute, obtuse and straight angles; measuring angles")),
                    ("figure", Text("angle")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("vuong-song")),
                    ("title", Text("Hai đường thẳng vuông góc và song song")),
                    ("summary", Text("Hai đường thẳng vuông góc cắt nhau tạo góc $90^\\circ$. Hai đường thẳng song song không cắt nhau. Hình bình hành có hai cặp cạnh đối song song và bằng nhau. Bài này tính chu vi từ các cạnh đối, không tính diện tích.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Hình bình hành có hai cạnh kề dài $6$ xentimét và $4$ xentimét. Chu vi bằng bao nhiêu?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Cạnh đối của cạnh $6$ cũng dài $6$, cạnh đối của cạnh $4$ cũng dài $4$.")),
                                    ("why", Text("Hình bình hành có các cặp cạnh đối bằng nhau và song song.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Chu vi bằng $(6+4)\\times 2=20$ xentimét.")),
                                    ("why", Text("Đi một vòng qua hai cặp cạnh. Không dùng công thức diện tích.")),
                                ]),
                            ])),
                            ("ket", Text("Chu vi bằng $20$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("(6+4)*2")), ("expect", Text("20"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Hai đường thẳng vuông góc tạo góc bao nhiêu độ?")),
                            ("answer", Text("Góc đó bằng $90^\\circ$.")),
                            ("checks", List(&[Object(&[("expr", Text("180/2")), ("expect", Text("90"))])])),
                            ("why", Text("Góc vuông là nửa góc bẹt. Êke dùng để vẽ góc này.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hình bình hành cạnh $5$ và $3$ có chu vi bằng bao nhiêu?")),
                            ("answer", Text("Chu vi bằng $16$.")),
                            ("checks", List(&[Object(&[("expr", Text("(5+3)*2")), ("expect", Text("16"))])])),
                            ("why", Text("Hai cặp cạnh đối bằng nhau. Chu vi là hai lần tổng hai cạnh kề.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Một đường thẳng vuông góc với cả hai đường song song. Tổng hai góc vuông đó bằng bao nhiêu độ?")),
                            ("answer", Text("Tổng bằng $180^\\circ$, vì mỗi góc là $90^\\circ$.")),
                            ("checks", List(&[Object(&[("expr", Text("90+90")), ("expect", Text("180"))])])),
                            ("why", Text("Đường vuông góc với một trong hai đường song song thì vuông góc với đường còn lại. Hai góc vuông cộng thành góc bẹt.")),
                        ]),
                    ])),
                    ("titleEn", Text("Perpendicular and parallel lines")),
                    ("figure", Text("parallel-lines")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Angles and pairs of lines")),
        ]),
        Object(&[
            ("id", Text("thong-ke-4")),
            ("title", Text("Trung bình cộng và biểu đồ cột")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("trung-binh-4")),
                    ("title", Text("Trung bình cộng")),
                    ("summary", Text("Trung bình cộng của vài số là tổng các số đó chia cho số các số. Mỗi số được cộng một lần.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Điểm bốn bài là $6;\\ 7;\\ 7;\\ 8$. Trung bình cộng bằng bao nhiêu?")),
                            ("steps", List(&[
                                Object(&[("claim", Text("Tổng bằng $6+7+7+8=28$.")), ("why", Text("Hai bài điểm $7$ đều được cộng."))]),
                                Object(&[
                                    ("claim", Text("Trung bình bằng $28:4=7$.")),
                                    ("why", Text("Chia tổng cho bốn bài, không chia cho số điểm khác nhau.")),
                                ]),
                            ])),
                            ("ket", Text("Trung bình cộng bằng $7$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(6+7+7+8,4)")), ("expect", Text("7"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Trung bình cộng của $4;\\ 6;\\ 8$ bằng bao nhiêu?")),
                            ("answer", Text("Trung bình bằng $6$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(4+6+8,3)")), ("expect", Text("6"))])])),
                            ("why", Text("Tổng ba số là $18$. Chia cho ba số được $6$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Ba số có tổng $15$. Trung bình cộng bằng bao nhiêu?")),
                            ("answer", Text("Trung bình bằng $5$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(15,3)")), ("expect", Text("5"))])])),
                            ("why", Text("Chia tổng cho số các số. Ở đây có đúng ba số.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Trung bình cộng của $2$ và $8$ bằng bao nhiêu?")),
                            ("answer", Text("Trung bình bằng $5$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(2+8,2)")), ("expect", Text("5"))])])),
                            ("why", Text("Tổng hai số là $10$. Chia cho $2$ được $5$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Finding the average")),
                    ("figure", Text("bar")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("bieu-do-cot-4")),
                    ("title", Text("Biểu đồ cột")),
                    ("summary", Text("Trên biểu đồ cột, chiều cao mỗi cột là số liệu của nhóm đó. Cột cao nhất là nhóm có số liệu lớn nhất.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Ba cột cao $2$, $5$ và $3$. Cột nào cao nhất, và tổng ba cột bằng bao nhiêu?")),
                            ("steps", List(&[
                                Object(&[("claim", Text("Cột cao nhất có độ cao $5$.")), ("why", Text("So sánh ba số liệu đọc trên biểu đồ."))]),
                                Object(&[("claim", Text("Tổng bằng $2+5+3=10$.")), ("why", Text("Cộng đủ ba cột khi cần cả nhóm số liệu."))]),
                            ])),
                            ("ket", Text("Cột cao nhất là cột $5$ và tổng bằng $10$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("Max(2,5,3)")), ("expect", Text("5"))]),
                                Object(&[("expr", Text("2+5+3")), ("expect", Text("10"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Biểu đồ có các cột $4;\\ 4;\\ 1$. Có một cột cao nhất duy nhất không?")),
                            ("answer", Text("Không. Hai cột cùng cao $4$.")),
                            ("checks", List(&[Object(&[("expr", Text("Max(4,4,1)")), ("expect", Text("4"))])])),
                            ("why", Text("Giá trị lớn nhất xuất hiện hai lần, nên không có một cột cao nhất duy nhất.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Cột $8$ cao hơn cột $3$ bao nhiêu đơn vị?")),
                            ("answer", Text("Cao hơn $5$ đơn vị.")),
                            ("checks", List(&[Object(&[("expr", Text("8-3")), ("expect", Text("5"))])])),
                            ("why", Text("Hiệu hai độ cao là phần cột này nhô hơn cột kia.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Ba cột $1;\\ 2;\\ 3$ có tổng bằng bao nhiêu?")),
                            ("answer", Text("Tổng bằng $6$.")),
                            ("checks", List(&[Object(&[("expr", Text("1+2+3")), ("expect", Text("6"))])])),
                            ("why", Text("Cộng các số đọc được trên biểu đồ cột.")),
                        ]),
                    ])),
                    ("titleEn", Text("Bar charts")),
                    ("figure", Text("bar")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("hoc-may-4")),
                    ("title", Text("Tìm tâm của một nhóm")),
                    ("titleEn", Text("Finding a cluster centre")),
                    ("summary", Text("Trong K-means, mỗi nhóm có một tâm. Trên trục số, tâm mới là trung bình cộng các vị trí trong nhóm.")),
                    ("dataNote", Text("Thử trên mô phỏng với bộ số riêng. Tiến một vòng và theo dõi tâm nào di chuyển.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Một nhóm có ba điểm ở 2, 4, 9. Tâm mới ở số nào?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tổng vị trí là $2+4+9=15$.")),
                                    ("why", Text("Cộng cả ba vị trí trong cùng nhóm.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $(2+4+9):3=5$.")),
                                    ("why", Text("Chia tổng cho đúng số điểm đã cộng.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 5.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("(2+4+9)/3")),
                                    ("expect", Text("5")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Một nhóm có ba điểm ở 1, 3, 5. Tâm mới ở số nào?")),
                            ("answer", Text("Kết quả là 3.")),
                            ("why", Text("Chia tổng cho đúng số điểm đã cộng. Ta tính được $(1+3+5):3=3$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("(1+3+5)/3")),
                                    ("expect", Text("3")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Cộng cả ba vị trí trong cùng nhóm."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(3)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Một nhóm có ba điểm ở 4, 7, 13. Tâm mới ở số nào?")),
                            ("answer", Text("Kết quả là 8.")),
                            ("why", Text("Chia tổng cho đúng số điểm đã cộng. Ta tính được $(4+7+13):3=8$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("(4+7+13)/3")),
                                    ("expect", Text("8")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Cộng cả ba vị trí trong cùng nhóm."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(8)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Một nhóm có ba điểm ở 6, 6, 15. Tâm mới ở số nào?")),
                            ("answer", Text("Kết quả là 9.")),
                            ("why", Text("Chia tổng cho đúng số điểm đã cộng. Ta tính được $(6+6+15):3=9$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("(6+6+15)/3")),
                                    ("expect", Text("9")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Cộng cả ba vị trí trong cùng nhóm."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(9)),
                            ])),
                        ]),
                    ])),
                ]),
                Object(&[
                    ("id", Text("hoc-may-tiep-4")),
                    ("title", Text("Tâm cụm dịch đi đâu?")),
                    ("titleEn", Text("Updating a cluster centre")),
                    ("summary", Text("Biết trung bình và số điểm, ta tìm lại tổng cũ. Khi thêm một điểm vào cụm, cả tổng và số điểm đều thay đổi.")),
                    ("dataNote", Text("Thử trên mô phỏng với bộ số riêng. So sánh hai vòng đầu và tìm tâm dịch chuyển nhiều hơn.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Ba điểm trên trục số có trung bình 4. Thêm điểm 12 vào nhóm. Tâm mới ở số nào?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tổng cũ bằng $3\\times 4=12$. Tổng mới bằng 24.")),
                                    ("why", Text("Nhân trung bình cũ với 3 để lấy tổng cũ.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $(3\\times 4+12):4=6$.")),
                                    ("why", Text("Chia tổng mới cho 4 vì bốn điểm có vai trò ngang nhau.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 6.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("(3*4+12)/4")),
                                    ("expect", Text("6")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Ba điểm trên trục số có trung bình 6. Thêm điểm 6 vào nhóm. Tâm mới ở số nào?")),
                            ("answer", Text("Kết quả là 6.")),
                            ("why", Text("Chia tổng mới cho 4 vì bốn điểm có vai trò ngang nhau. Ta tính được $(3\\times 6+6):4=6$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("(3*6+6)/4")),
                                    ("expect", Text("6")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Nhân trung bình cũ với 3 để lấy tổng cũ."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(6)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Ba điểm trên trục số có trung bình 8. Thêm điểm 4 vào nhóm. Tâm mới ở số nào?")),
                            ("answer", Text("Kết quả là 7.")),
                            ("why", Text("Chia tổng mới cho 4 vì bốn điểm có vai trò ngang nhau. Ta tính được $(3\\times 8+4):4=7$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("(3*8+4)/4")),
                                    ("expect", Text("7")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Nhân trung bình cũ với 3 để lấy tổng cũ."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(7)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Ba điểm trên trục số có trung bình 13. Thêm điểm 1 vào nhóm. Tâm mới ở số nào?")),
                            ("answer", Text("Kết quả là 10.")),
                            ("why", Text("Chia tổng mới cho 4 vì bốn điểm có vai trò ngang nhau. Ta tính được $(3\\times 13+1):4=10$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("(3*13+1)/4")),
                                    ("expect", Text("10")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Nhân trung bình cũ với 3 để lấy tổng cũ."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(10)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text("Averages and bar charts")),
        ]),
        Object(&[
            ("id", Text("kinh-te-4")),
            ("title", Text("Toán và kinh tế trong đời sống")),
            ("titleEn", Text("Everyday maths and economics")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("chia-quy")),
                    ("title", Text("Chia quỹ lớp theo phân số")),
                    ("titleEn", Text("Dividing a class fund")),
                    ("summary", Text("Muốn dành một phần quỹ cho sách, chia quỹ thành các phần bằng nhau theo mẫu số rồi lấy số phần bằng tử số.")),
                    ("dataNote", Text("Số liệu giả định.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Quỹ có 120 nghìn đồng. Chia đều thành 4 phần và dành 3 phần mua sách. Tiền sách là bao nhiêu nghìn đồng?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Mỗi phần có 30 nghìn đồng.")),
                                    ("why", Text("Mẫu số cho biết số phần bằng nhau của cả quỹ. Tử số đếm số phần được chọn.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $120:4\\times 3=90$.")),
                                    ("why", Text("Tìm giá trị một phần rồi nhân với số phần dành cho sách.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 90 nghìn đồng.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("120/4*3")),
                                    ("expect", Text("90")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Quỹ có 60 nghìn đồng. Chia đều thành 3 phần và dành 1 phần mua sách. Tiền sách là bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 20 nghìn đồng.")),
                            ("why", Text("Tìm giá trị một phần rồi nhân với số phần dành cho sách. Ta tính được $60:3\\times 1=20$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("60/3*1")),
                                    ("expect", Text("20")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Tìm giá trị một phần rồi nhân với số phần dành cho sách."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(20)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Quỹ có 150 nghìn đồng. Chia đều thành 5 phần và dành 2 phần mua sách. Tiền sách là bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 60 nghìn đồng.")),
                            ("why", Text("Tìm giá trị một phần rồi nhân với số phần dành cho sách. Ta tính được $150:5\\times 2=60$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("150/5*2")),
                                    ("expect", Text("60")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Tìm giá trị một phần rồi nhân với số phần dành cho sách."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(60)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Quỹ có 280 nghìn đồng. Chia đều thành 8 phần và dành 5 phần mua sách. Tiền sách là bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 175 nghìn đồng.")),
                            ("why", Text("Tìm giá trị một phần rồi nhân với số phần dành cho sách. Ta tính được $280:8\\times 5=175$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("280/8*5")),
                                    ("expect", Text("175")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Tìm giá trị một phần rồi nhân với số phần dành cho sách."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(175)),
                            ])),
                        ]),
                    ])),
                ]),
                Object(&[
                    ("id", Text("doanh-thu-quay")),
                    ("title", Text("Doanh thu quầy sách")),
                    ("titleEn", Text("Bookstall revenue")),
                    ("summary", Text("Doanh thu là số tiền thu được từ bán hàng trước khi trừ chi phí.")),
                    ("dataNote", Text("Số liệu giả định.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Quầy bán 12 cuốn sách cùng giá 15 nghìn đồng mỗi cuốn. Doanh thu là bao nhiêu nghìn đồng?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Giá mỗi cuốn là 15 nghìn đồng.")),
                                    ("why", Text("Khi giá không đổi, mỗi cuốn bán thêm làm doanh thu tăng đúng bằng giá một cuốn.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $12\\times 15=180$.")),
                                    ("why", Text("Nhân số cuốn đã bán với giá một cuốn.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 180 nghìn đồng.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("12*15")),
                                    ("expect", Text("180")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Quầy bán 10 cuốn sách cùng giá 18 nghìn đồng mỗi cuốn. Doanh thu là bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 180 nghìn đồng.")),
                            ("why", Text("Nhân số cuốn đã bán với giá một cuốn. Ta tính được $10\\times 18=180$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("10*18")),
                                    ("expect", Text("180")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Nhân số cuốn đã bán với giá một cuốn."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(180)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Quầy bán 25 cuốn sách cùng giá 16 nghìn đồng mỗi cuốn. Doanh thu là bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 400 nghìn đồng.")),
                            ("why", Text("Nhân số cuốn đã bán với giá một cuốn. Ta tính được $25\\times 16=400$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("25*16")),
                                    ("expect", Text("400")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Nhân số cuốn đã bán với giá một cuốn."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(400)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Quầy bán 36 cuốn sách cùng giá 24 nghìn đồng mỗi cuốn. Doanh thu là bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 864 nghìn đồng.")),
                            ("why", Text("Nhân số cuốn đã bán với giá một cuốn. Ta tính được $36\\times 24=864$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("36*24")),
                                    ("expect", Text("864")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Nhân số cuốn đã bán với giá một cuốn."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(864)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
        ]),
    ])),
]);
