use super::{Node, Node::*};

pub(super) static LOP05: Node = Object(&[
    ("grade", Int(5)),
    ("band", Text("tieu-hoc")),
    ("title", Text("Số thập phân, phần trăm, diện tích tam giác, hình tròn và thể tích hình hộp.")),
    ("titleEn", Text("Decimals, percentages, the area of triangles and circles, and the volume of cuboids.")),
    ("chapters", List(&[
        Object(&[
            ("id", Text("thap-phan")),
            ("title", Text("Số thập phân")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("nhan-thap-phan")),
                    ("title", Text("Nhân số thập phân")),
                    ("summary", Text("Nhân số thập phân có thể đổi về nhân phân số. Số chữ số sau dấu phẩy của tích bằng tổng số chữ số sau dấu phẩy của hai thừa số, trước khi rút gọn kết quả.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $2{,}5\\times 1{,}2$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Đổi $2{,}5=\\frac{5}{2}$ và $1{,}2=\\frac{6}{5}$.")),
                                    ("why", Text("Số có một chữ số sau dấu phẩy có thể viết thành phân số mẫu $10$. Các phân số ở đây đã được rút gọn.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Tích bằng $\\frac{5}{2}\\times\\frac{6}{5}=3$.")),
                                    ("why", Text("Khử hai thừa số $5$ ở tử và mẫu, rồi chia cả $2$ và $6$ cho 2. Kết quả là $3$.")),
                                ]),
                            ])),
                            ("ket", Text("Tích bằng $3$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(5,2)*Rational(6,5)")), ("expect", Text("3"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $0{,}5\\times 0{,}4$.")),
                            ("answer", Text("Tích bằng $0{,}2$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,2)*Rational(2,5)")), ("expect", Text("Rational(1,5)"))])])),
                            ("why", Text("Đổi sang phân số rồi nhân. Một nửa của $\\frac{2}{5}$ bằng $\\frac{1}{5}$, tức $0{,}2$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $1{,}5\\times 2$.")),
                            ("answer", Text("Tích bằng $3$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(3,2)*2")), ("expect", Text("3"))])])),
                            ("why", Text("Một phẩy năm là $\\frac{3}{2}$. Nhân với $2$ được $3$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $2{,}4\\times 0{,}5$.")),
                            ("answer", Text("Tích bằng $1{,}2$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(24,10)*Rational(1,2)")), ("expect", Text("Rational(6,5)"))])])),
                            ("why", Text("Một nửa của $2{,}4$ là $1{,}2$. Đây vẫn là phép nhân số thập phân.")),
                        ]),
                    ])),
                    ("titleEn", Text("Multiplying decimals")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("lam-tron")),
                    ("title", Text("Làm tròn số thập phân")),
                    ("summary", Text("Làm tròn đến hàng phần mười: nhìn chữ số phần trăm. Nếu chữ số đó từ $5$ trở lên thì tăng chữ số phần mười thêm $1$. Nếu nhỏ hơn $5$ thì giữ nguyên chữ số phần mười.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Làm tròn $3{,}26$ và $3{,}24$ đến hàng phần mười.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Số $3{,}26$ có chữ số phần trăm là $6\\ge 5$, nên làm tròn thành $3{,}3$.")),
                                    ("why", Text("Chữ số cần xét là chữ số ngay sau hàng làm tròn. Từ $5$ trở lên thì làm tròn lên.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Số $3{,}24$ có chữ số phần trăm là $4<5$, nên làm tròn thành $3{,}2$.")),
                                    ("why", Text("Chữ số nhỏ hơn $5$ thì giữ nguyên chữ số phần mười và bỏ các chữ số phía sau.")),
                                ]),
                            ])),
                            ("ket", Text("Hai số làm tròn lần lượt thành $3{,}3$ và $3{,}2$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("round(Rational(326,100),1)")), ("expect", Text("33/10"))]),
                                Object(&[("expr", Text("round(Rational(324,100),1)")), ("expect", Text("16/5"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Làm tròn $7{,}86$ đến hàng phần mười.")),
                            ("answer", Text("Kết quả là $7{,}9$.")),
                            ("checks", List(&[Object(&[("expr", Text("round(Rational(786,100),1)")), ("expect", Text("79/10"))])])),
                            ("why", Text("Chữ số phần trăm là $6$, lớn hơn $5$, nên tăng chữ số phần mười từ $8$ lên $9$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Làm tròn $4{,}13$ đến hàng phần mười.")),
                            ("answer", Text("Kết quả là $4{,}1$.")),
                            ("checks", List(&[Object(&[("expr", Text("round(Rational(413,100),1)")), ("expect", Text("41/10"))])])),
                            ("why", Text("Chữ số phần trăm là $3$, nhỏ hơn $5$, nên giữ chữ số phần mười.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hiệu giữa $3{,}3$ và $3{,}26$ bằng bao nhiêu?")),
                            ("answer", Text("Hiệu bằng $0{,}04$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(33,10)-Rational(326,100)")), ("expect", Text("Rational(4,100)"))])])),
                            ("why", Text("Số sau khi làm tròn lớn hơn số ban đầu đúng 0,04 đơn vị.")),
                        ]),
                    ])),
                    ("titleEn", Text("Rounding decimals")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Decimals")),
        ]),
        Object(&[
            ("id", Text("phan-tram")),
            ("title", Text("Phần trăm")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("mot-phan-tram")),
                    ("title", Text("Tìm một số phần trăm của một số")),
                    ("summary", Text("Có $p\\%$ của một số là lấy số đó nhân với $\\frac{p}{100}$. Muốn tìm cả số khi biết một phần trăm thì làm phép chia tương ứng.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $25\\%$ của $80$ và tìm số mà $20\\%$ của nó bằng $6$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Lấy $25\\%$ của $80$ được $80\\times\\frac{25}{100}=20$.")),
                                    ("why", Text("Phần trăm là phân số mẫu $100$. Một phần tư của $80$ cũng bằng $20$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Nếu $20\\%$ của một số bằng $6$ thì số đó bằng $6$ chia cho $\\frac{20}{100}$, tức $30$.")),
                                    ("why", Text("Biết một phần thì chia để tìm cả số, và thương bằng $30$.")),
                                ]),
                            ])),
                            ("ket", Text("Có $25\\%$ của $80$ bằng $20$, và số cần tìm bằng $30$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("80*Rational(25,100)")), ("expect", Text("20"))]),
                                Object(&[("expr", Text("6/Rational(20,100)")), ("expect", Text("30"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $10\\%$ của $250$.")),
                            ("answer", Text("Kết quả bằng $25$.")),
                            ("checks", List(&[Object(&[("expr", Text("250*Rational(10,100)")), ("expect", Text("25"))])])),
                            ("why", Text("Mười phần trăm là một phần mười. Một phần mười của $250$ bằng $25$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $50\\%$ của $18$.")),
                            ("answer", Text("Kết quả bằng $9$.")),
                            ("checks", List(&[Object(&[("expr", Text("18*Rational(1,2)")), ("expect", Text("9"))])])),
                            ("why", Text("Năm mươi phần trăm bằng một nửa. Nửa của $18$ là $9$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Một lớp $40$ bạn có $30\\%$ đạt giải. Có bao nhiêu bạn đạt giải?")),
                            ("answer", Text("Có $12$ bạn đạt giải.")),
                            ("checks", List(&[Object(&[("expr", Text("40*Rational(30,100)")), ("expect", Text("12"))])])),
                            ("why", Text("Lấy $30$ phần trăm của $40$. Nhân $40$ với $\\frac{30}{100}$ được $12$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Finding a percentage of a number")),
                    ("figure", Text("percent-bar")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("doi-phan-tram")),
                    ("title", Text("Đổi phân số thành phần trăm")),
                    ("summary", Text("Muốn đổi một phân số thành phần trăm, viết phân số đó với mẫu $100$, hoặc nhân phân số với $100$ rồi đọc kết quả kèm dấu phần trăm.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Đổi $\\frac{1}{4}$ và $\\frac{3}{5}$ thành phần trăm.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Phân số $\\frac{1}{4}$ bằng $\\frac{25}{100}$, tức $25\\%$.")),
                                    ("why", Text("Nhân tử và mẫu với $25$ để mẫu thành $100$. Tử $25$ là số phần trăm.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Phân số $\\frac{3}{5}$ bằng $\\frac{60}{100}$, tức $60\\%$.")),
                                    ("why", Text("Nhân tử và mẫu với $20$. Ba phần năm là sáu mươi phần trăm.")),
                                ]),
                            ])),
                            ("ket", Text("Một phần tư bằng $25\\%$ và ba phần năm bằng $60\\%$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("Rational(1,4)*100")), ("expect", Text("25"))]),
                                Object(&[("expr", Text("Rational(3,5)*100")), ("expect", Text("60"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Đổi $\\frac{1}{2}$ thành phần trăm.")),
                            ("answer", Text("Một nửa bằng $50\\%$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,2)*100")), ("expect", Text("50"))])])),
                            ("why", Text("Nhân phân số với $100$. Một nửa của $100$ là $50$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đổi $\\frac{1}{5}$ thành phần trăm.")),
                            ("answer", Text("Một phần năm bằng $20\\%$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,5)*100")), ("expect", Text("20"))])])),
                            ("why", Text("Nhân $\\frac{1}{5}$ với $100$ được $20$. Đó là số phần trăm.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Biết $25\\%$ của một số bằng $10$. Cả số bằng bao nhiêu?")),
                            ("answer", Text("Cả số bằng $40$.")),
                            ("checks", List(&[Object(&[("expr", Text("10/Rational(25,100)")), ("expect", Text("40"))])])),
                            ("why", Text("Chia phần đã biết cho phân số phần trăm. Thương là cả số ban đầu.")),
                        ]),
                    ])),
                    ("titleEn", Text("Converting fractions to percentages")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("hoc-may-5")),
                    ("title", Text("Tỉ lệ dự đoán đúng")),
                    ("titleEn", Text("Prediction accuracy")),
                    ("summary", Text("Độ chính xác tổng thể là phần trăm dự đoán đúng trong tất cả các lần thử. Cả hai loại nhãn đều được tính.")),
                    ("dataNote", Text("Thử trên mô phỏng với bộ số riêng. Đổi ngưỡng và cộng hai ô đúng TP và TN.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Trong 20 lần thử, số lần đúng là 16. Tính độ chính xác theo phần trăm.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tỉ số đúng là 16/20.")),
                                    ("why", Text("Lấy số lần đúng chia cho tổng số lần thử.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được 16 × 100 ÷ 20 = 80.")),
                                    ("why", Text("Nhân tỉ số với 100 để đổi sang phần trăm.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 80 %.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("16*100/20")),
                                    ("expect", Text("80")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Trong 10 lần thử, số lần đúng là 7. Tính độ chính xác theo phần trăm.")),
                            ("answer", Text("Kết quả là 70 %.")),
                            ("why", Text("Nhân tỉ số với 100 để đổi sang phần trăm. Ta tính được 7 × 100 ÷ 10 = 70.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("7*100/10")),
                                    ("expect", Text("70")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Lấy số lần đúng chia cho tổng số lần thử."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(70)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Trong 25 lần thử, số lần đúng là 23. Tính độ chính xác theo phần trăm.")),
                            ("answer", Text("Kết quả là 92 %.")),
                            ("why", Text("Nhân tỉ số với 100 để đổi sang phần trăm. Ta tính được 23 × 100 ÷ 25 = 92.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("23*100/25")),
                                    ("expect", Text("92")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Lấy số lần đúng chia cho tổng số lần thử."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(92)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Trong 50 lần thử, số lần đúng là 41. Tính độ chính xác theo phần trăm.")),
                            ("answer", Text("Kết quả là 82 %.")),
                            ("why", Text("Nhân tỉ số với 100 để đổi sang phần trăm. Ta tính được 41 × 100 ÷ 50 = 82.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("41*100/50")),
                                    ("expect", Text("82")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Lấy số lần đúng chia cho tổng số lần thử."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(82)),
                            ])),
                        ]),
                    ])),
                ]),
                Object(&[
                    ("id", Text("hoc-may-tiep-5")),
                    ("title", Text("Máy đoán sai bao nhiêu phần trăm?")),
                    ("titleEn", Text("What percentage is wrong?")),
                    ("summary", Text("Mỗi dự đoán được chấm đúng hoặc sai. Hai tỉ lệ cộng lại bằng 100% khi có ít nhất một dự đoán.")),
                    ("dataNote", Text("Thử trên mô phỏng với bộ số riêng. Đổi ngưỡng và cộng hai ô báo nhầm và bỏ sót.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Máy đoán đúng 17 lần trong 20 lần. Tỉ lệ sai là bao nhiêu phần trăm? Nhập số.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Có 20 − 17 = 3 lần sai.")),
                                    ("why", Text("Lấy số lần dự đoán trừ số lần đúng để tìm số lần sai.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được (20-17) × 100 ÷ 20 = 15.")),
                                    ("why", Text("Chia số sai cho tổng số lần rồi nhân 100.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 15 %.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("(20-17)*100/20")),
                                    ("expect", Text("15")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Máy đoán đúng 10 lần trong 10 lần. Tỉ lệ sai là bao nhiêu phần trăm? Nhập số.")),
                            ("answer", Text("Kết quả là 0 %.")),
                            ("why", Text("Chia số sai cho tổng số lần rồi nhân 100. Ta tính được (10-10) × 100 ÷ 10 = 0.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("(10-10)*100/10")),
                                    ("expect", Text("0")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Lấy số lần dự đoán trừ số lần đúng để tìm số lần sai."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(0)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Máy đoán đúng 21 lần trong 25 lần. Tỉ lệ sai là bao nhiêu phần trăm? Nhập số.")),
                            ("answer", Text("Kết quả là 16 %.")),
                            ("why", Text("Chia số sai cho tổng số lần rồi nhân 100. Ta tính được (25-21) × 100 ÷ 25 = 16.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("(25-21)*100/25")),
                                    ("expect", Text("16")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Lấy số lần dự đoán trừ số lần đúng để tìm số lần sai."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(16)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Máy đoán đúng 60 lần trong 80 lần. Tỉ lệ sai là bao nhiêu phần trăm? Nhập số.")),
                            ("answer", Text("Kết quả là 25 %.")),
                            ("why", Text("Chia số sai cho tổng số lần rồi nhân 100. Ta tính được (80-60) × 100 ÷ 80 = 25.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("(80-60)*100/80")),
                                    ("expect", Text("25")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Lấy số lần dự đoán trừ số lần đúng để tìm số lần sai."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(25)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text("Percentages")),
        ]),
        Object(&[
            ("id", Text("dien-tich")),
            ("title", Text("Diện tích")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("tam-giac-thang")),
                    ("title", Text("Diện tích hình tam giác và hình thang")),
                    ("summary", Text("Diện tích tam giác bằng một nửa đáy nhân chiều cao. Diện tích hình thang bằng trung bình cộng hai đáy, rồi nhân với chiều cao.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tam giác có đáy $6$ và chiều cao $4$. Hình thang có hai đáy $3$ và $5$, chiều cao $4$. Tính hai diện tích.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Diện tích tam giác bằng $\\frac{1}{2}\\times 6\\times 4=12$.")),
                                    ("why", Text("Một nửa tích đáy với chiều cao đúng ứng với đáy đó.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Diện tích hình thang bằng $\\frac{3+5}{2}\\times 4=16$.")),
                                    ("why", Text("Trung bình hai đáy là $4$, nhân với chiều cao $4$ được $16$.")),
                                ]),
                            ])),
                            ("ket", Text("Diện tích tam giác bằng $12$ và diện tích hình thang bằng $16$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("Rational(1,2)*6*4")), ("expect", Text("12"))]),
                                Object(&[("expr", Text("(3+5)/2*4")), ("expect", Text("16"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tam giác đáy $10$ và cao $3$ có diện tích bằng bao nhiêu?")),
                            ("answer", Text("Diện tích bằng $15$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,2)*10*3")), ("expect", Text("15"))])])),
                            ("why", Text("Một nửa của tích $10$ với $3$ bằng $15$. Chiều cao phải ứng với đúng đáy đã chọn.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hình thang hai đáy $2$ và $6$, cao $5$, có diện tích bằng bao nhiêu?")),
                            ("answer", Text("Diện tích bằng $20$.")),
                            ("checks", List(&[Object(&[("expr", Text("(2+6)/2*5")), ("expect", Text("20"))])])),
                            ("why", Text("Trung bình hai đáy bằng $4$. Nhân với chiều cao $5$ được $20$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hình chữ nhật $4$ trên $4$ có diện tích bằng bao nhiêu?")),
                            ("answer", Text("Diện tích bằng $16$.")),
                            ("checks", List(&[Object(&[("expr", Text("4*4")), ("expect", Text("16"))])])),
                            ("why", Text("Hình chữ nhật này có hai kích thước bằng nhau, nên là hình vuông cạnh $4$. Diện tích là bình phương cạnh.")),
                        ]),
                    ])),
                    ("titleEn", Text("Area of triangles and trapeziums")),
                    ("figure", Text("triangle")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Text("area")),
                ]),
                Object(&[
                    ("id", Text("hinh-tron-5")),
                    ("title", Text("Chu vi và diện tích hình tròn")),
                    ("summary", Text("Ở lớp $5$, lấy $3{,}14$ thay cho hệ số của đường tròn. Bán kính $r$ xentimét thì chu vi là $2\\times 3{,}14\\times r$ xentimét và diện tích là $3{,}14\\times r\\times r$ xentimét vuông.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Hình tròn có bán kính $5$ xentimét. Tính chu vi và diện tích, lấy $3{,}14$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Chu vi bằng $2\\times 3{,}14\\times 5=31{,}4$ xentimét.")),
                                    ("why", Text("Nhân đôi bán kính rồi nhân với $3{,}14$. Không thay đường kính vào chỗ bán kính.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Diện tích bằng $3{,}14\\times 5\\times 5=78{,}5$ xentimét vuông.")),
                                    ("why", Text("Bình phương bán kính là $25$, rồi nhân với $3{,}14$.")),
                                ]),
                            ])),
                            ("ket", Text("Chu vi bằng $31{,}4$ xentimét và diện tích bằng $78{,}5$ xentimét vuông.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("Rational(314,100)*2*5")), ("expect", Text("Rational(157,5)"))]),
                                Object(&[("expr", Text("Rational(314,100)*5**2")), ("expect", Text("Rational(157,2)"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Đường kính bằng $10$ xentimét. Bán kính bằng bao nhiêu?")),
                            ("answer", Text("Bán kính bằng $5$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("10/2")), ("expect", Text("5"))])])),
                            ("why", Text("Bán kính là nửa đường kính. Công thức chu vi và diện tích dùng bán kính.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hình tròn bán kính $1$ xentimét, lấy $3{,}14$. Chu vi bằng bao nhiêu?")),
                            ("answer", Text("Chu vi bằng $6{,}28$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(314,100)*2*1")), ("expect", Text("Rational(157,25)"))])])),
                            ("why", Text("Nhân $2$ với $3{,}14$ và với bán kính $1$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hình tròn bán kính $3$ xentimét, lấy $3{,}14$. Diện tích bằng bao nhiêu?")),
                            ("answer", Text("Diện tích bằng $28{,}26$ xentimét vuông.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(314,100)*3**2")), ("expect", Text("Rational(1413,50)"))])])),
                            ("why", Text("Bình phương bán kính bằng $9$. Nhân $9$ với $3{,}14$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Circumference and area of a circle")),
                    ("figure", Text("circle")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Text("circle")),
                ]),
            ])),
            ("titleEn", Text("Area")),
        ]),
        Object(&[
            ("id", Text("the-tich")),
            ("title", Text("Thể tích hình hộp")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("hop")),
                    ("title", Text("Thể tích hình hộp chữ nhật")),
                    ("summary", Text("Hình hộp chữ nhật có ba kích thước $a, b, c$ thì thể tích bằng $a\\times b\\times c$. Đơn vị thể tích là đơn vị dài lập phương, ví dụ xentimét khối.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Hộp có chiều dài $2$ xentimét, chiều rộng $3$ xentimét và chiều cao $4$ xentimét. Thể tích bằng bao nhiêu?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Diện tích đáy bằng $2\\times 3=6$ xentimét vuông.")),
                                    ("why", Text("Đáy là hình chữ nhật. Diện tích đáy nhân với chiều cao ra thể tích.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Thể tích bằng $6\\times 4=24$ xentimét khối.")),
                                    ("why", Text("Ba kích thước đều được nhân. Đơn vị là xentimét khối.")),
                                ]),
                            ])),
                            ("ket", Text("Thể tích bằng $24$ xentimét khối.")),
                            ("checks", List(&[Object(&[("expr", Text("2*3*4")), ("expect", Text("24"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Hình lập phương cạnh $3$ có thể tích bằng bao nhiêu?")),
                            ("answer", Text("Thể tích bằng $27$.")),
                            ("checks", List(&[Object(&[("expr", Text("3**3")), ("expect", Text("27"))])])),
                            ("why", Text("Hình lập phương có ba kích thước bằng nhau. Thể tích là lập phương của cạnh.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hộp $5\\times 2\\times 2$ có thể tích bằng bao nhiêu?")),
                            ("answer", Text("Thể tích bằng $20$.")),
                            ("checks", List(&[Object(&[("expr", Text("5*2*2")), ("expect", Text("20"))])])),
                            ("why", Text("Nhân lần lượt ba kích thước. Diện tích đáy $10$ nhân chiều cao $2$ cũng ra $20$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hộp có thể tích $24$ xentimét khối và chiều cao $4$ xentimét. Diện tích mặt đáy bằng bao nhiêu?")),
                            ("answer", Text("Diện tích mặt đáy bằng $6$ xentimét vuông.")),
                            ("checks", List(&[Object(&[("expr", Text("24/4")), ("expect", Text("6"))])])),
                            ("why", Text("Thể tích bằng diện tích đáy nhân chiều cao. Lấy $24:4$ được diện tích mặt đáy.")),
                        ]),
                    ])),
                    ("titleEn", Text("Volume of a cuboid")),
                    ("figure", Text("rect")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("lap-phuong")),
                    ("title", Text("Hình lập phương")),
                    ("summary", Text("Hình lập phương có mười hai cạnh bằng nhau, sáu mặt là hình vuông. Thể tích bằng lập phương cạnh. Diện tích toàn phần bằng sáu lần diện tích một mặt.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Hình lập phương cạnh $4$ xentimét. Tính thể tích và diện tích toàn phần.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Thể tích bằng $4^3=64$ xentimét khối.")),
                                    ("why", Text("Ba kích thước cùng bằng $4$. Nhân $4\\times 4\\times 4$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Một mặt có diện tích $16$, sáu mặt có diện tích $96$ xentimét vuông.")),
                                    ("why", Text("Mỗi mặt là hình vuông cạnh $4$. Sáu mặt không chồng nhau khi tính diện tích toàn phần.")),
                                ]),
                            ])),
                            ("ket", Text("Thể tích bằng $64$ xentimét khối và diện tích toàn phần bằng $96$ xentimét vuông.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("4**3")), ("expect", Text("64"))]),
                                Object(&[("expr", Text("6*4**2")), ("expect", Text("96"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Hình lập phương cạnh $2$ có thể tích bằng bao nhiêu?")),
                            ("answer", Text("Thể tích bằng $8$.")),
                            ("checks", List(&[Object(&[("expr", Text("2**3")), ("expect", Text("8"))])])),
                            ("why", Text("Lập phương của $2$ là $8$. Để tính thể tích hình lập phương, lấy tích của ba thừa số đều bằng độ dài cạnh.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hình lập phương cạnh $5$ có diện tích một mặt bằng bao nhiêu?")),
                            ("answer", Text("Diện tích một mặt bằng $25$.")),
                            ("checks", List(&[Object(&[("expr", Text("5**2")), ("expect", Text("25"))])])),
                            ("why", Text("Mỗi mặt là hình vuông. Diện tích một mặt là bình phương cạnh.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hình lập phương cạnh $5$ có diện tích toàn phần bằng bao nhiêu?")),
                            ("answer", Text("Diện tích toàn phần bằng $150$.")),
                            ("checks", List(&[Object(&[("expr", Text("6*5**2")), ("expect", Text("150"))])])),
                            ("why", Text("Sáu mặt vuông, mỗi mặt diện tích $25$. Sáu lần $25$ bằng $150$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Cubes")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Volume of cuboids")),
        ]),
        Object(&[
            ("id", Text("ti-so")),
            ("title", Text("Tỉ số, tỉ lệ bản đồ và chuyển động đều")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("ti-so-5")),
                    ("title", Text("Tỉ số")),
                    ("summary", Text("Tỉ số của $a$ và $b$, với $b\\neq 0$, viết là $a:b$. Hai tỉ số $a:b$ và $c:d$ bằng nhau khi và chỉ khi $a\\times d=b\\times c$, với điều kiện cả hai số chia đều khác không.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tỉ số $2:3$ có bằng tỉ số $4:6$ không?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tích chéo $2\\times 6$ và $3\\times 4$.")),
                                    ("why", Text("Hai tỉ số bằng nhau khi hai tích chéo bằng nhau.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Cả hai tích đều bằng $12$, nên hai tỉ số bằng nhau.")),
                                    ("why", Text("Hiệu hai tích chéo bằng $0$.")),
                                ]),
                            ])),
                            ("ket", Text("Hai tỉ số bằng nhau.")),
                            ("checks", List(&[Object(&[("expr", Text("2*6-3*4")), ("expect", Text("0"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tỉ số $3:5$ có bằng $6:10$ không?")),
                            ("answer", Text("Có, vì hai tích chéo cùng bằng $30$.")),
                            ("checks", List(&[Object(&[("expr", Text("3*10-5*6")), ("expect", Text("0"))])])),
                            ("why", Text("Nhân các số chéo. Hiệu bằng $0$ thì hai tỉ số bằng nhau.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Cho $4:x=2:5$ và $x\\neq 0$. Tìm $x$.")),
                            ("answer", Text("Giá trị $x$ bằng $10$.")),
                            ("checks", List(&[Object(&[("expr", Text("4*5/2")), ("expect", Text("10"))])])),
                            ("why", Text("Tích chéo cho $2x=20$. Chia cho $2$ được $10$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tỉ số $8:2$ bằng bao nhiêu?")),
                            ("answer", Text("Tỉ số bằng $4$.")),
                            ("checks", List(&[Object(&[("expr", Text("8/2")), ("expect", Text("4"))])])),
                            ("why", Text("Chia số đứng trước cho số đứng sau khi số sau khác $0$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Ratios")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("ban-do")),
                    ("title", Text("Tỉ lệ bản đồ")),
                    ("summary", Text("Tỉ lệ $1:100\\,000$ nghĩa là $1$ xentimét trên bản đồ ứng với $100\\,000$ xentimét ngoài thực địa. Một kilômét bằng $100\\,000$ xentimét.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Trên bản đồ tỉ lệ $1:100\\,000$, đoạn dài $3$ xentimét. Ngoài thực địa đoạn đó dài bao nhiêu kilômét?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Độ dài thực bằng $3\\times 100\\,000=300\\,000$ xentimét.")),
                                    ("why", Text("Nhân độ dài trên bản đồ với mẫu tỉ lệ.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Đổi ra kilômét: $300\\,000:100\\,000=3$ kilômét.")),
                                    ("why", Text("Một kilômét có $100\\,000$ xentimét.")),
                                ]),
                            ])),
                            ("ket", Text("Đoạn ngoài thực địa dài $3$ kilômét.")),
                            ("checks", List(&[Object(&[("expr", Text("3*100000/100000")), ("expect", Text("3"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Bản đồ $1:50\\,000$, đoạn trên bản đồ dài $2$ xentimét. Độ dài thực bằng bao nhiêu xentimét?")),
                            ("answer", Text("Độ dài thực bằng $100\\,000$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("2*50000")), ("expect", Text("100000"))])])),
                            ("why", Text("Nhân độ dài trên bản đồ với $50\\,000$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đổi $100\\,000$ xentimét ra kilômét thì được bao nhiêu?")),
                            ("answer", Text("Bằng $1$ kilômét.")),
                            ("checks", List(&[Object(&[("expr", Text("100000/100000")), ("expect", Text("1"))])])),
                            ("why", Text("Chia cho $100\\,000$ vì đó là số xentimét trong một kilômét.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Bản đồ $1:100\\,000$, quãng đường thực $4$ kilômét. Trên bản đồ dài bao nhiêu xentimét?")),
                            ("answer", Text("Dài $4$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("4*100000/100000")), ("expect", Text("4"))])])),
                            ("why", Text("Bốn kilômét là $400\\,000$ xentimét. Chia cho mẫu tỉ lệ $100\\,000$ được $4$ xentimét.")),
                        ]),
                    ])),
                    ("titleEn", Text("Map scales")),
                    ("figure", Text("map-scale")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("chuyen-dong")),
                    ("title", Text("Chuyển động đều")),
                    ("summary", Text("Chuyển động đều có vận tốc không đổi. Quãng đường bằng vận tốc nhân thời gian. Vận tốc bằng quãng đường chia thời gian.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Một xe đi đều $60$ kilômét trong $2$ giờ. Hỏi trong $3$ giờ xe đi bao nhiêu kilômét?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Vận tốc bằng $60:2=30$ kilômét mỗi giờ.")),
                                    ("why", Text("Chia quãng đường cho thời gian khi xe đi đều.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Trong $3$ giờ xe đi $30\\times 3=90$ kilômét.")),
                                    ("why", Text("Nhân vận tốc với thời gian mới.")),
                                ]),
                            ])),
                            ("ket", Text("Xe đi $90$ kilômét.")),
                            ("checks", List(&[Object(&[("expr", Text("60/2*3")), ("expect", Text("90"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Xe đi đều $40$ kilômét mỗi giờ trong $3$ giờ. Quãng đường bằng bao nhiêu?")),
                            ("answer", Text("Quãng đường bằng $120$ kilômét.")),
                            ("checks", List(&[Object(&[("expr", Text("40*3")), ("expect", Text("120"))])])),
                            ("why", Text("Nhân vận tốc với thời gian.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đi $45$ kilômét trong $3$ giờ, đều. Vận tốc bằng bao nhiêu?")),
                            ("answer", Text("Vận tốc bằng $15$ kilômét mỗi giờ.")),
                            ("checks", List(&[Object(&[("expr", Text("45/3")), ("expect", Text("15"))])])),
                            ("why", Text("Chia quãng đường cho thời gian.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Vận tốc $20$ kilômét mỗi giờ, quãng đường $80$ kilômét. Thời gian bằng bao nhiêu giờ?")),
                            ("answer", Text("Thời gian bằng $4$ giờ.")),
                            ("checks", List(&[Object(&[("expr", Text("80/20")), ("expect", Text("4"))])])),
                            ("why", Text("Thời gian bằng quãng đường chia vận tốc, khi vận tốc khác $0$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Uniform motion")),
                    ("figure", Text("motion-graph")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Ratios, map scales and uniform motion")),
        ]),
        Object(&[
            ("id", Text("thoi-gian")),
            ("title", Text("Số đo thời gian")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("doi-gio")),
                    ("title", Text("Đổi số đo thời gian")),
                    ("summary", Text("Một giờ bằng $60$ phút. Một phút bằng $60$ giây. Đổi giờ ra phút thì nhân với $60$, rồi cộng số phút lẻ.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Đổi $2$ giờ $15$ phút ra phút.")),
                            ("steps", List(&[
                                Object(&[("claim", Text("Hai giờ bằng $2\\times 60=120$ phút.")), ("why", Text("Mỗi giờ có sáu mươi phút."))]),
                                Object(&[
                                    ("claim", Text("Cộng $15$ phút được $135$ phút.")),
                                    ("why", Text("Phút lẻ được cộng sau khi đã đổi phần giờ.")),
                                ]),
                            ])),
                            ("ket", Text("Hai giờ mười lăm phút bằng $135$ phút.")),
                            ("checks", List(&[Object(&[("expr", Text("2*60+15")), ("expect", Text("135"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Đổi $3$ giờ ra phút.")),
                            ("answer", Text("Bằng $180$ phút.")),
                            ("checks", List(&[Object(&[("expr", Text("3*60")), ("expect", Text("180"))])])),
                            ("why", Text("Nhân số giờ với $60$ vì mỗi giờ có sáu mươi phút.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đổi $90$ phút ra giờ và phút.")),
                            ("answer", Text("Bằng $1$ giờ $30$ phút.")),
                            ("checks", List(&[Object(&[("expr", Text("90-60")), ("expect", Text("30"))])])),
                            ("why", Text("Một giờ lấy $60$ phút. Phần còn lại là số phút lẻ.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đổi $2$ phút ra giây.")),
                            ("answer", Text("Bằng $120$ giây.")),
                            ("checks", List(&[Object(&[("expr", Text("2*60")), ("expect", Text("120"))])])),
                            ("why", Text("Mỗi phút có $60$ giây. Hai phút là hai lần sáu mươi giây.")),
                        ]),
                    ])),
                    ("titleEn", Text("Converting units of time")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("khoang-gio")),
                    ("title", Text("Tính khoảng thời gian")),
                    ("summary", Text("Khoảng thời gian từ lúc bắt đầu đến lúc kết thúc bằng hiệu hai mốc, sau khi đã đổi về cùng một đơn vị.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Bắt đầu lúc $8$ giờ và kết thúc lúc $10$ giờ $30$ phút. Khoảng thời gian là bao nhiêu phút?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Đổi $8$ giờ thành $480$ phút và $10$ giờ $30$ phút thành $630$ phút.")),
                                    ("why", Text("Cùng đơn vị phút thì mới trừ được.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Hiệu bằng $630-480=150$ phút.")),
                                    ("why", Text("Một trăm năm mươi phút là $2$ giờ $30$ phút.")),
                                ]),
                            ])),
                            ("ket", Text("Khoảng thời gian là $150$ phút.")),
                            ("checks", List(&[Object(&[("expr", Text("(10*60+30)-8*60")), ("expect", Text("150"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Từ $7$ giờ đến $9$ giờ là bao nhiêu giờ?")),
                            ("answer", Text("Là $2$ giờ.")),
                            ("checks", List(&[Object(&[("expr", Text("9-7")), ("expect", Text("2"))])])),
                            ("why", Text("Trừ hai mốc giờ khi cả hai đều là giờ đúng.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đổi $150$ phút ra giờ và phút.")),
                            ("answer", Text("Bằng $2$ giờ $30$ phút.")),
                            ("checks", List(&[Object(&[("expr", Text("150//60")), ("expect", Text("2"))])])),
                            ("why", Text("Chia cho $60$ được số giờ. Phần dư $30$ là số phút.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Một việc làm từ $14$ giờ đến $14$ giờ $20$ phút. Khoảng thời gian là bao nhiêu phút?")),
                            ("answer", Text("Là $20$ phút.")),
                            ("checks", List(&[Object(&[("expr", Text("(14*60+20)-(14*60)")), ("expect", Text("20"))])])),
                            ("why", Text("Đổi cả hai mốc ra phút rồi trừ. Phần giờ giống nhau nên chỉ còn $20$ phút.")),
                        ]),
                    ])),
                    ("titleEn", Text("Working out time intervals")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Measuring time")),
        ]),
        Object(&[
            ("id", Text("bieu-do-5")),
            ("title", Text("Biểu đồ hình quạt")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("quat-5")),
                    ("title", Text("Biểu đồ hình quạt")),
                    ("summary", Text("Cả hình tròn là $360^\\circ$ và là cả nhóm số liệu. Góc quạt của một phần bằng phần đó nhân với $360^\\circ$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Một phần bằng $25\\%$ cả nhóm. Quạt đó bao nhiêu độ?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Phần $25\\%$ là $\\frac{25}{100}=\\frac{1}{4}$.")),
                                    ("why", Text("Đổi phần trăm thành phân số của cả nhóm.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Số đo quạt bằng $\\frac{1}{4}\\times 360=90$ độ.")),
                                    ("why", Text("Nhân phần đó với một vòng.")),
                                ]),
                            ])),
                            ("ket", Text("Quạt là $90$ độ.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(25,100)*360")), ("expect", Text("90"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Một nửa nhóm ứng với quạt bao nhiêu độ?")),
                            ("answer", Text("Quạt là $180$ độ.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,2)*360")), ("expect", Text("180"))])])),
                            ("why", Text("Một nửa của $360$ độ là $180$ độ.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Quạt $72$ độ ứng với phần nào của cả nhóm?")),
                            ("answer", Text("Ứng với $\\frac{1}{5}$ cả nhóm.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(72,360)")), ("expect", Text("Rational(1,5)"))])])),
                            ("why", Text("Chia số đo quạt cho $360$ độ.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hai quạt $90$ độ và $120$ độ. Phần còn lại của hình tròn là bao nhiêu độ?")),
                            ("answer", Text("Phần còn lại là $150$ độ.")),
                            ("checks", List(&[Object(&[("expr", Text("360-90-120")), ("expect", Text("150"))])])),
                            ("why", Text("Tổng các quạt của một biểu đồ đủ nhóm bằng $360$ độ.")),
                        ]),
                    ])),
                    ("titleEn", Text("Pie charts")),
                    ("figure", Text("pie")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("doc-quat")),
                    ("title", Text("Đọc số liệu trên biểu đồ quạt")),
                    ("summary", Text("Biết cả nhóm và số đo quạt thì số phần tử của quạt bằng cả nhóm nhân với quạt chia cho $360$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Lớp $40$ bạn, quạt một môn là $90$ độ. Có bao nhiêu bạn chọn môn đó?")),
                            ("steps", List(&[
                                Object(&[("claim", Text("Phần của quạt là $90:360=\\frac{1}{4}$.")), ("why", Text("Chia số đo quạt cho cả vòng."))]),
                                Object(&[
                                    ("claim", Text("Số bạn bằng $\\frac{1}{4}\\times 40=10$.")),
                                    ("why", Text("Nhân phần đó với số bạn của cả lớp.")),
                                ]),
                            ])),
                            ("ket", Text("Có $10$ bạn chọn môn đó.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(90,360)*40")), ("expect", Text("10"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Nhóm $20$ bạn, quạt $180$ độ. Quạt đó có bao nhiêu bạn?")),
                            ("answer", Text("Có $10$ bạn.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(180,360)*20")), ("expect", Text("10"))])])),
                            ("why", Text("Một nửa vòng là một nửa nhóm.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Nhóm $30$ bạn, quạt $120$ độ. Quạt đó có bao nhiêu bạn?")),
                            ("answer", Text("Có $10$ bạn.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(120,360)*30")), ("expect", Text("10"))])])),
                            ("why", Text("Phần $\\frac{120}{360}$ bằng $\\frac{1}{3}$. Một phần ba của $30$ là $10$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Quạt $360$ độ của nhóm $15$ bạn có bao nhiêu bạn?")),
                            ("answer", Text("Có $15$ bạn.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(360,360)*15")), ("expect", Text("15"))])])),
                            ("why", Text("Cả hình tròn là cả nhóm.")),
                        ]),
                    ])),
                    ("titleEn", Text("Reading data from pie charts")),
                    ("figure", Text("pie")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Pie charts")),
        ]),
        Object(&[
            ("id", Text("kinh-te-5")),
            ("title", Text("Toán và kinh tế trong đời sống")),
            ("titleEn", Text("Everyday maths and economics")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("giam-gia")),
                    ("title", Text("Giá sau khi giảm")),
                    ("titleEn", Text("Sale prices")),
                    ("summary", Text("Giảm 20% nghĩa là bớt 20 trên mỗi 100 đồng giá gốc. Người mua trả 80% giá gốc.")),
                    ("dataNote", Text("Số liệu giả định.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Ba lô giá 150 nghìn đồng, giảm 20%. Phải trả bao nhiêu nghìn đồng?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Phải trả 100% − 20% = 80% giá gốc.")),
                                    ("why", Text("Giá gốc gồm phần được giảm và phần phải trả. Hai phần cộng lại bằng 100% giá gốc.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $150\\times (100-20)\\div 100=120$.")),
                                    ("why", Text("Tìm phần trăm còn phải trả rồi nhân với giá gốc.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 120 nghìn đồng.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("150*(100-20)/100")),
                                    ("expect", Text("120")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Ba lô giá 80 nghìn đồng, giảm 10%. Phải trả bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 72 nghìn đồng.")),
                            ("why", Text("Tìm phần trăm còn phải trả rồi nhân với giá gốc. Ta tính được $80\\times (100-10)\\div 100=72$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("80*(100-10)/100")),
                                    ("expect", Text("72")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Tìm phần trăm còn phải trả rồi nhân với giá gốc."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(72)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Ba lô giá 120 nghìn đồng, giảm 25%. Phải trả bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 90 nghìn đồng.")),
                            ("why", Text("Tìm phần trăm còn phải trả rồi nhân với giá gốc. Ta tính được $120\\times (100-25)\\div 100=90$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("120*(100-25)/100")),
                                    ("expect", Text("90")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Tìm phần trăm còn phải trả rồi nhân với giá gốc."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(90)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Ba lô giá 350 nghìn đồng, giảm 16%. Phải trả bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 294 nghìn đồng.")),
                            ("why", Text("Tìm phần trăm còn phải trả rồi nhân với giá gốc. Ta tính được $350\\times (100-16)\\div 100=294$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("350*(100-16)/100")),
                                    ("expect", Text("294")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Tìm phần trăm còn phải trả rồi nhân với giá gốc."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(294)),
                            ])),
                        ]),
                    ])),
                ]),
                Object(&[
                    ("id", Text("ti-le-chi")),
                    ("title", Text("Tỉ lệ chi tiêu")),
                    ("titleEn", Text("Spending shares")),
                    ("summary", Text("Tỉ lệ chi cho một mục cho biết mục đó chiếm bao nhiêu phần trăm tổng quỹ ban đầu.")),
                    ("dataNote", Text("Số liệu giả định.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Chi 30 nghìn đồng mua giấy từ quỹ 120 nghìn đồng. Tiền giấy chiếm bao nhiêu phần trăm quỹ ban đầu?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tiền giấy bằng một phần tư quỹ.")),
                                    ("why", Text("Chia khoản chi cho tổng quỹ dương rồi nhân với 100 để biểu diễn theo phần trăm.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $30\\div 120\\times 100=25$.")),
                                    ("why", Text("Lấy tiền giấy chia cho quỹ ban đầu rồi nhân với 100.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 25 phần trăm.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("30/120*100")),
                                    ("expect", Text("25")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Chi 20 nghìn đồng mua giấy từ quỹ 100 nghìn đồng. Tiền giấy chiếm bao nhiêu phần trăm quỹ ban đầu?")),
                            ("answer", Text("Kết quả là 20 phần trăm.")),
                            ("why", Text("Lấy tiền giấy chia cho quỹ ban đầu rồi nhân với 100. Ta tính được $20\\div 100\\times 100=20$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("20/100*100")),
                                    ("expect", Text("20")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Lấy tiền giấy chia cho quỹ ban đầu rồi nhân với 100."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(20)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Chi 45 nghìn đồng mua giấy từ quỹ 150 nghìn đồng. Tiền giấy chiếm bao nhiêu phần trăm quỹ ban đầu?")),
                            ("answer", Text("Kết quả là 30 phần trăm.")),
                            ("why", Text("Lấy tiền giấy chia cho quỹ ban đầu rồi nhân với 100. Ta tính được $45\\div 150\\times 100=30$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("45/150*100")),
                                    ("expect", Text("30")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Lấy tiền giấy chia cho quỹ ban đầu rồi nhân với 100."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(30)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Chi 72 nghìn đồng mua giấy từ quỹ 160 nghìn đồng. Tiền giấy chiếm bao nhiêu phần trăm quỹ ban đầu?")),
                            ("answer", Text("Kết quả là 45 phần trăm.")),
                            ("why", Text("Lấy tiền giấy chia cho quỹ ban đầu rồi nhân với 100. Ta tính được $72\\div 160\\times 100=45$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("72/160*100")),
                                    ("expect", Text("45")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Lấy tiền giấy chia cho quỹ ban đầu rồi nhân với 100."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(45)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
        ]),
    ])),
]);
