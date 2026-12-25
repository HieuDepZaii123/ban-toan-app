use super::{Node, Node::*};

pub(super) static LOP05: Node = Object(&[
    ("grade", Int(5)),
    ("band", Text(r####"tieu-hoc"####)),
    ("title", Text(r####"Số thập phân, phần trăm, diện tích tam giác, hình tròn và thể tích hình hộp."####)),
    ("titleEn", Text(r####"Decimals, percentages, the area of triangles and circles, and the volume of cuboids."####)),
    ("chapters", List(&[
        Object(&[
            ("id", Text(r####"thap-phan"####)),
            ("title", Text(r####"Số thập phân"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"nhan-thap-phan"####)),
                    ("title", Text(r####"Nhân số thập phân"####)),
                    ("summary", Text(r####"Nhân số thập phân có thể đổi về nhân phân số. Số chữ số sau dấu phẩy của tích bằng tổng số chữ số sau dấu phẩy của hai thừa số, trước khi rút gọn kết quả."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $2{,}5\times 1{,}2$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Đổi $2{,}5=\frac{5}{2}$ và $1{,}2=\frac{6}{5}$."####)),
                                    ("why", Text(r####"Số có một chữ số sau dấu phẩy có thể viết thành phân số mẫu $10$. Các phân số ở đây đã được rút gọn."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Tích bằng $\frac{5}{2}\times\frac{6}{5}=3$."####)),
                                    ("why", Text(r####"Khử hai thừa số $5$ ở tử và mẫu, rồi chia cả $2$ và $6$ cho 2. Kết quả là $3$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Tích bằng $3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(5,2)*Rational(6,5)"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $0{,}5\times 0{,}4$."####)),
                            ("answer", Text(r####"Tích bằng $0{,}2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,2)*Rational(2,5)"####)),
                                    ("expect", Text(r####"Rational(1,5)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đổi sang phân số rồi nhân. Một nửa của $\frac{2}{5}$ bằng $\frac{1}{5}$, tức $0{,}2$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $1{,}5\times 2$."####)),
                            ("answer", Text(r####"Tích bằng $3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(3,2)*2"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Một phẩy năm là $\frac{3}{2}$. Nhân với $2$ được $3$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $2{,}4\times 0{,}5$."####)),
                            ("answer", Text(r####"Tích bằng $1{,}2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(24,10)*Rational(1,2)"####)),
                                    ("expect", Text(r####"Rational(6,5)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Một nửa của $2{,}4$ là $1{,}2$. Đây vẫn là phép nhân số thập phân."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một mảnh vườn hình chữ nhật dài $12{,}5$ m, rộng $3{,}2$ m. Diện tích mảnh vườn bằng bao nhiêu mét vuông?"####)),
                            ("answer", Text(r####"Diện tích bằng $40$ mét vuông."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(125,10)*Rational(32,10)"####)),
                                    ("expect", Text(r####"40"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân $125\times 32=4\,000$. Hai thừa số có tất cả hai chữ số sau dấu phẩy, nên tích là $40{,}00=40$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Multiplying decimals"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"lam-tron"####)),
                    ("title", Text(r####"Làm tròn số thập phân"####)),
                    ("summary", Text(r####"Làm tròn đến hàng phần mười: nhìn chữ số phần trăm. Nếu chữ số đó từ $5$ trở lên thì tăng chữ số phần mười thêm $1$. Nếu nhỏ hơn $5$ thì giữ nguyên chữ số phần mười."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Làm tròn $3{,}26$ và $3{,}24$ đến hàng phần mười."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Số $3{,}26$ có chữ số phần trăm là $6\ge 5$, nên làm tròn thành $3{,}3$."####)),
                                    ("why", Text(r####"Chữ số cần xét là chữ số ngay sau hàng làm tròn. Từ $5$ trở lên thì làm tròn lên."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Số $3{,}24$ có chữ số phần trăm là $4<5$, nên làm tròn thành $3{,}2$."####)),
                                    ("why", Text(r####"Chữ số nhỏ hơn $5$ thì giữ nguyên chữ số phần mười và bỏ các chữ số phía sau."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Hai số làm tròn lần lượt thành $3{,}3$ và $3{,}2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"round(Rational(326,100),1)"####)),
                                    ("expect", Text(r####"33/10"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"round(Rational(324,100),1)"####)),
                                    ("expect", Text(r####"16/5"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Làm tròn $7{,}86$ đến hàng phần mười."####)),
                            ("answer", Text(r####"Kết quả là $7{,}9$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"round(Rational(786,100),1)"####)),
                                    ("expect", Text(r####"79/10"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chữ số phần trăm là $6$, lớn hơn $5$, nên tăng chữ số phần mười từ $8$ lên $9$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Làm tròn $4{,}13$ đến hàng phần mười."####)),
                            ("answer", Text(r####"Kết quả là $4{,}1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"round(Rational(413,100),1)"####)),
                                    ("expect", Text(r####"41/10"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chữ số phần trăm là $3$, nhỏ hơn $5$, nên giữ chữ số phần mười."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hiệu giữa $3{,}3$ và $3{,}26$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Hiệu bằng $0{,}04$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(33,10)-Rational(326,100)"####)),
                                    ("expect", Text(r####"Rational(4,100)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Số sau khi làm tròn lớn hơn số ban đầu đúng 0,04 đơn vị."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Làm tròn $12{,}496$ đến hàng phần trăm."####)),
                            ("answer", Text(r####"Kết quả là $12{,}50$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"floor(Rational(12496,1000)*100+Rational(1,2))/100"####)),
                                    ("expect", Text(r####"25/2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chữ số hàng phần nghìn là $6$, từ $5$ trở lên nên tăng chữ số hàng phần trăm $9$ thêm $1$, được $12{,}50$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Rounding decimals"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Decimals"####)),
        ]),
        Object(&[
            ("id", Text(r####"phan-tram"####)),
            ("title", Text(r####"Phần trăm"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"mot-phan-tram"####)),
                    ("title", Text(r####"Tìm một số phần trăm của một số"####)),
                    ("summary", Text(r####"Có $p\%$ của một số là lấy số đó nhân với $\frac{p}{100}$. Muốn tìm cả số khi biết một phần trăm thì làm phép chia tương ứng."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $25\%$ của $80$ và tìm số mà $20\%$ của nó bằng $6$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Lấy $25\%$ của $80$ được $80\times\frac{25}{100}=20$."####)),
                                    ("why", Text(r####"Phần trăm là phân số mẫu $100$. Một phần tư của $80$ cũng bằng $20$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Nếu $20\%$ của một số bằng $6$ thì số đó bằng $6$ chia cho $\frac{20}{100}$, tức $30$."####)),
                                    ("why", Text(r####"Biết một phần thì chia để tìm cả số, và thương bằng $30$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Có $25\%$ của $80$ bằng $20$, và số cần tìm bằng $30$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"80*Rational(25,100)"####)),
                                    ("expect", Text(r####"20"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"6/Rational(20,100)"####)),
                                    ("expect", Text(r####"30"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $10\%$ của $250$."####)),
                            ("answer", Text(r####"Kết quả bằng $25$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"250*Rational(10,100)"####)),
                                    ("expect", Text(r####"25"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mười phần trăm là một phần mười. Một phần mười của $250$ bằng $25$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $50\%$ của $18$."####)),
                            ("answer", Text(r####"Kết quả bằng $9$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"18*Rational(1,2)"####)),
                                    ("expect", Text(r####"9"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Năm mươi phần trăm bằng một nửa. Nửa của $18$ là $9$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một lớp $40$ bạn có $30\%$ đạt giải. Có bao nhiêu bạn đạt giải?"####)),
                            ("answer", Text(r####"Có $12$ bạn đạt giải."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"40*Rational(30,100)"####)),
                                    ("expect", Text(r####"12"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Lấy $30$ phần trăm của $40$. Nhân $40$ với $\frac{30}{100}$ được $12$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một cửa hàng có $240$ kg gạo, buổi sáng bán $35\%$ số gạo đó. Cửa hàng còn lại bao nhiêu kilôgam gạo?"####)),
                            ("answer", Text(r####"Còn lại $156$ kg gạo."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"240-240*Rational(35,100)"####)),
                                    ("expect", Text(r####"156"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Số gạo đã bán là $240\times 0{,}35=84$ kg, nên còn lại $240-84=156$ kg."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Finding a percentage of a number"####)),
                    ("figure", Text(r####"percent-bar"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"doi-phan-tram"####)),
                    ("title", Text(r####"Đổi phân số thành phần trăm"####)),
                    ("summary", Text(r####"Muốn đổi một phân số thành phần trăm, viết phân số đó với mẫu $100$, hoặc nhân phân số với $100$ rồi đọc kết quả kèm dấu phần trăm."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đổi $\frac{1}{4}$ và $\frac{3}{5}$ thành phần trăm."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Phân số $\frac{1}{4}$ bằng $\frac{25}{100}$, tức $25\%$."####)),
                                    ("why", Text(r####"Nhân tử và mẫu với $25$ để mẫu thành $100$. Tử $25$ là số phần trăm."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Phân số $\frac{3}{5}$ bằng $\frac{60}{100}$, tức $60\%$."####)),
                                    ("why", Text(r####"Nhân tử và mẫu với $20$. Ba phần năm là sáu mươi phần trăm."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Một phần tư bằng $25\%$ và ba phần năm bằng $60\%$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,4)*100"####)),
                                    ("expect", Text(r####"25"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"Rational(3,5)*100"####)),
                                    ("expect", Text(r####"60"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đổi $\frac{1}{2}$ thành phần trăm."####)),
                            ("answer", Text(r####"Một nửa bằng $50\%$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,2)*100"####)),
                                    ("expect", Text(r####"50"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân phân số với $100$. Một nửa của $100$ là $50$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đổi $\frac{1}{5}$ thành phần trăm."####)),
                            ("answer", Text(r####"Một phần năm bằng $20\%$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,5)*100"####)),
                                    ("expect", Text(r####"20"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân $\frac{1}{5}$ với $100$ được $20$. Đó là số phần trăm."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Biết $25\%$ của một số bằng $10$. Cả số bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Cả số bằng $40$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"10/Rational(25,100)"####)),
                                    ("expect", Text(r####"40"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia phần đã biết cho phân số phần trăm. Thương là cả số ban đầu."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đổi $\frac{3}{8}$ thành phần trăm."####)),
                            ("answer", Text(r####"Bằng $37{,}5\%$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(3,8)*100"####)),
                                    ("expect", Text(r####"75/2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân $\frac{3}{8}$ với $100$ được $37{,}5$, nên phân số đó bằng $37{,}5\%$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Converting fractions to percentages"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"hoc-may-5"####)),
                    ("title", Text(r####"Tỉ lệ dự đoán đúng"####)),
                    ("titleEn", Text(r####"Prediction accuracy"####)),
                    ("summary", Text(r####"Độ chính xác tổng thể là phần trăm dự đoán đúng trong tất cả các lần thử. Cả hai loại nhãn đều được tính."####)),
                    ("dataNote", Text(r####"Thử trên mô phỏng với bộ số riêng. Đổi ngưỡng và cộng hai ô đúng TP và TN."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Trong 20 lần thử, số lần đúng là 16. Tính độ chính xác theo phần trăm."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tỉ số đúng là 16/20."####)),
                                    ("why", Text(r####"Lấy số lần đúng chia cho tổng số lần thử."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được 16 × 100 ÷ 20 = 80."####)),
                                    ("why", Text(r####"Nhân tỉ số với 100 để đổi sang phần trăm."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 80 %."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"16*100/20"####)),
                                    ("expect", Text(r####"80"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Trong 10 lần thử, số lần đúng là 7. Tính độ chính xác theo phần trăm."####)),
                            ("answer", Text(r####"Kết quả là 70 %."####)),
                            ("why", Text(r####"Nhân tỉ số với 100 để đổi sang phần trăm. Ta tính được 7 × 100 ÷ 10 = 70."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"7*100/10"####)),
                                    ("expect", Text(r####"70"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Lấy số lần đúng chia cho tổng số lần thử."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(70)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Trong 25 lần thử, số lần đúng là 23. Tính độ chính xác theo phần trăm."####)),
                            ("answer", Text(r####"Kết quả là 92 %."####)),
                            ("why", Text(r####"Nhân tỉ số với 100 để đổi sang phần trăm. Ta tính được 23 × 100 ÷ 25 = 92."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"23*100/25"####)),
                                    ("expect", Text(r####"92"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Lấy số lần đúng chia cho tổng số lần thử."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(92)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Trong 50 lần thử, số lần đúng là 41. Tính độ chính xác theo phần trăm."####)),
                            ("answer", Text(r####"Kết quả là 82 %."####)),
                            ("why", Text(r####"Nhân tỉ số với 100 để đổi sang phần trăm. Ta tính được 41 × 100 ÷ 50 = 82."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"41*100/50"####)),
                                    ("expect", Text(r####"82"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Lấy số lần đúng chia cho tổng số lần thử."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(82)),
                            ])),
                        ]),
                    ])),
                ]),
                Object(&[
                    ("id", Text(r####"hoc-may-tiep-5"####)),
                    ("title", Text(r####"Máy đoán sai bao nhiêu phần trăm?"####)),
                    ("titleEn", Text(r####"What percentage is wrong?"####)),
                    ("summary", Text(r####"Mỗi dự đoán được chấm đúng hoặc sai. Hai tỉ lệ cộng lại bằng 100% khi có ít nhất một dự đoán."####)),
                    ("dataNote", Text(r####"Thử trên mô phỏng với bộ số riêng. Đổi ngưỡng và cộng hai ô báo nhầm và bỏ sót."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Máy đoán đúng 17 lần trong 20 lần. Tỉ lệ sai là bao nhiêu phần trăm? Nhập số."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Có 20 − 17 = 3 lần sai."####)),
                                    ("why", Text(r####"Lấy số lần dự đoán trừ số lần đúng để tìm số lần sai."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được (20-17) × 100 ÷ 20 = 15."####)),
                                    ("why", Text(r####"Chia số sai cho tổng số lần rồi nhân 100."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 15 %."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(20-17)*100/20"####)),
                                    ("expect", Text(r####"15"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Máy đoán đúng 10 lần trong 10 lần. Tỉ lệ sai là bao nhiêu phần trăm? Nhập số."####)),
                            ("answer", Text(r####"Kết quả là 0 %."####)),
                            ("why", Text(r####"Chia số sai cho tổng số lần rồi nhân 100. Ta tính được (10-10) × 100 ÷ 10 = 0."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(10-10)*100/10"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Lấy số lần dự đoán trừ số lần đúng để tìm số lần sai."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(0)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Máy đoán đúng 21 lần trong 25 lần. Tỉ lệ sai là bao nhiêu phần trăm? Nhập số."####)),
                            ("answer", Text(r####"Kết quả là 16 %."####)),
                            ("why", Text(r####"Chia số sai cho tổng số lần rồi nhân 100. Ta tính được (25-21) × 100 ÷ 25 = 16."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(25-21)*100/25"####)),
                                    ("expect", Text(r####"16"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Lấy số lần dự đoán trừ số lần đúng để tìm số lần sai."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(16)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Máy đoán đúng 60 lần trong 80 lần. Tỉ lệ sai là bao nhiêu phần trăm? Nhập số."####)),
                            ("answer", Text(r####"Kết quả là 25 %."####)),
                            ("why", Text(r####"Chia số sai cho tổng số lần rồi nhân 100. Ta tính được (80-60) × 100 ÷ 80 = 25."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(80-60)*100/80"####)),
                                    ("expect", Text(r####"25"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Lấy số lần dự đoán trừ số lần đúng để tìm số lần sai."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(25)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text(r####"Percentages"####)),
        ]),
        Object(&[
            ("id", Text(r####"dien-tich"####)),
            ("title", Text(r####"Diện tích"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"tam-giac-thang"####)),
                    ("title", Text(r####"Diện tích hình tam giác và hình thang"####)),
                    ("summary", Text(r####"Diện tích tam giác bằng một nửa đáy nhân chiều cao. Diện tích hình thang bằng trung bình cộng hai đáy, rồi nhân với chiều cao."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tam giác có đáy $6$ và chiều cao $4$. Hình thang có hai đáy $3$ và $5$, chiều cao $4$. Tính hai diện tích."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Diện tích tam giác bằng $\frac{1}{2}\times 6\times 4=12$."####)),
                                    ("why", Text(r####"Một nửa tích đáy với chiều cao đúng ứng với đáy đó."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Diện tích hình thang bằng $\frac{3+5}{2}\times 4=16$."####)),
                                    ("why", Text(r####"Trung bình hai đáy là $4$, nhân với chiều cao $4$ được $16$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Diện tích tam giác bằng $12$ và diện tích hình thang bằng $16$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,2)*6*4"####)),
                                    ("expect", Text(r####"12"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"(3+5)/2*4"####)),
                                    ("expect", Text(r####"16"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tam giác đáy $10$ và cao $3$ có diện tích bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Diện tích bằng $15$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,2)*10*3"####)),
                                    ("expect", Text(r####"15"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Một nửa của tích $10$ với $3$ bằng $15$. Chiều cao phải ứng với đúng đáy đã chọn."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình thang hai đáy $2$ và $6$, cao $5$, có diện tích bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Diện tích bằng $20$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(2+6)/2*5"####)),
                                    ("expect", Text(r####"20"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Trung bình hai đáy bằng $4$. Nhân với chiều cao $5$ được $20$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình chữ nhật $4$ trên $4$ có diện tích bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Diện tích bằng $16$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"4*4"####)),
                                    ("expect", Text(r####"16"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hình chữ nhật này có hai kích thước bằng nhau, nên là hình vuông cạnh $4$. Diện tích là bình phương cạnh."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình thang có hai đáy $14$ và $6$, diện tích bằng $50$. Chiều cao bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Chiều cao bằng $5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*50/(14+6)"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Diện tích là $(14+6)\times h:2=50$, nên $h=50\times 2:20=5$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Area of triangles and trapeziums"####)),
                    ("figure", Text(r####"triangle"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Text(r####"area"####)),
                ]),
                Object(&[
                    ("id", Text(r####"hinh-tron-5"####)),
                    ("title", Text(r####"Chu vi và diện tích hình tròn"####)),
                    ("summary", Text(r####"Ở lớp $5$, lấy $3{,}14$ thay cho hệ số của đường tròn. Bán kính $r$ xentimét thì chu vi là $2\times 3{,}14\times r$ xentimét và diện tích là $3{,}14\times r\times r$ xentimét vuông."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hình tròn có bán kính $5$ xentimét. Tính chu vi và diện tích, lấy $3{,}14$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Chu vi bằng $2\times 3{,}14\times 5=31{,}4$ xentimét."####)),
                                    ("why", Text(r####"Nhân đôi bán kính rồi nhân với $3{,}14$. Không thay đường kính vào chỗ bán kính."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Diện tích bằng $3{,}14\times 5\times 5=78{,}5$ xentimét vuông."####)),
                                    ("why", Text(r####"Bình phương bán kính là $25$, rồi nhân với $3{,}14$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Chu vi bằng $31{,}4$ xentimét và diện tích bằng $78{,}5$ xentimét vuông."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(314,100)*2*5"####)),
                                    ("expect", Text(r####"Rational(157,5)"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"Rational(314,100)*5**2"####)),
                                    ("expect", Text(r####"Rational(157,2)"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đường kính bằng $10$ xentimét. Bán kính bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Bán kính bằng $5$ xentimét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"10/2"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bán kính là nửa đường kính. Công thức chu vi và diện tích dùng bán kính."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình tròn bán kính $1$ xentimét, lấy $3{,}14$. Chu vi bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Chu vi bằng $6{,}28$ xentimét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(314,100)*2*1"####)),
                                    ("expect", Text(r####"Rational(157,25)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân $2$ với $3{,}14$ và với bán kính $1$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình tròn bán kính $3$ xentimét, lấy $3{,}14$. Diện tích bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Diện tích bằng $28{,}26$ xentimét vuông."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(314,100)*3**2"####)),
                                    ("expect", Text(r####"Rational(1413,50)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bình phương bán kính bằng $9$. Nhân $9$ với $3{,}14$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình tròn có chu vi $31{,}4$ xentimét, lấy $3{,}14$. Bán kính bằng bao nhiêu xentimét?"####)),
                            ("answer", Text(r####"Bán kính bằng $5$ xentimét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(314,10)/(2*Rational(314,100))"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chu vi là $2\times 3{,}14\times r=31{,}4$, nên $r=31{,}4:6{,}28=5$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Circumference and area of a circle"####)),
                    ("figure", Text(r####"circle"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Text(r####"circle"####)),
                ]),
            ])),
            ("titleEn", Text(r####"Area"####)),
        ]),
        Object(&[
            ("id", Text(r####"the-tich"####)),
            ("title", Text(r####"Thể tích hình hộp"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"hop"####)),
                    ("title", Text(r####"Thể tích hình hộp chữ nhật"####)),
                    ("summary", Text(r####"Hình hộp chữ nhật có ba kích thước $a, b, c$ thì thể tích bằng $a\times b\times c$. Đơn vị thể tích là đơn vị dài lập phương, ví dụ xentimét khối."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hộp có chiều dài $2$ xentimét, chiều rộng $3$ xentimét và chiều cao $4$ xentimét. Thể tích bằng bao nhiêu?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Diện tích đáy bằng $2\times 3=6$ xentimét vuông."####)),
                                    ("why", Text(r####"Đáy là hình chữ nhật. Diện tích đáy nhân với chiều cao ra thể tích."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Thể tích bằng $6\times 4=24$ xentimét khối."####)),
                                    ("why", Text(r####"Ba kích thước đều được nhân. Đơn vị là xentimét khối."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Thể tích bằng $24$ xentimét khối."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*3*4"####)),
                                    ("expect", Text(r####"24"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hình lập phương cạnh $3$ có thể tích bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Thể tích bằng $27$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3**3"####)),
                                    ("expect", Text(r####"27"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hình lập phương có ba kích thước bằng nhau. Thể tích là lập phương của cạnh."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hộp $5\times 2\times 2$ có thể tích bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Thể tích bằng $20$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5*2*2"####)),
                                    ("expect", Text(r####"20"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân lần lượt ba kích thước. Diện tích đáy $10$ nhân chiều cao $2$ cũng ra $20$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hộp có thể tích $24$ xentimét khối và chiều cao $4$ xentimét. Diện tích mặt đáy bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Diện tích mặt đáy bằng $6$ xentimét vuông."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"24/4"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Thể tích bằng diện tích đáy nhân chiều cao. Lấy $24:4$ được diện tích mặt đáy."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một bể hình hộp chữ nhật dài $50$ xentimét, rộng $30$ xentimét, nước cao $20$ xentimét. Biết $1$ lít bằng $1000$ xentimét khối. Bể chứa bao nhiêu lít nước?"####)),
                            ("answer", Text(r####"Bể chứa $30$ lít nước."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"50*30*20/1000"####)),
                                    ("expect", Text(r####"30"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Thể tích nước là $50\times 30\times 20=30000$ xentimét khối. Chia cho $1000$ được $30$ lít."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Volume of a cuboid"####)),
                    ("figure", Text(r####"rect"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"lap-phuong"####)),
                    ("title", Text(r####"Hình lập phương"####)),
                    ("summary", Text(r####"Hình lập phương có mười hai cạnh bằng nhau, sáu mặt là hình vuông. Thể tích bằng lập phương cạnh. Diện tích toàn phần bằng sáu lần diện tích một mặt."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hình lập phương cạnh $4$ xentimét. Tính thể tích và diện tích toàn phần."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Thể tích bằng $4^3=64$ xentimét khối."####)),
                                    ("why", Text(r####"Ba kích thước cùng bằng $4$. Nhân $4\times 4\times 4$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Một mặt có diện tích $16$, sáu mặt có diện tích $96$ xentimét vuông."####)),
                                    ("why", Text(r####"Mỗi mặt là hình vuông cạnh $4$. Sáu mặt không chồng nhau khi tính diện tích toàn phần."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Thể tích bằng $64$ xentimét khối và diện tích toàn phần bằng $96$ xentimét vuông."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"4**3"####)),
                                    ("expect", Text(r####"64"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"6*4**2"####)),
                                    ("expect", Text(r####"96"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hình lập phương cạnh $2$ có thể tích bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Thể tích bằng $8$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2**3"####)),
                                    ("expect", Text(r####"8"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Lập phương của $2$ là $8$. Để tính thể tích hình lập phương, lấy tích của ba thừa số đều bằng độ dài cạnh."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình lập phương cạnh $5$ có diện tích một mặt bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Diện tích một mặt bằng $25$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5**2"####)),
                                    ("expect", Text(r####"25"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mỗi mặt là hình vuông. Diện tích một mặt là bình phương cạnh."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình lập phương cạnh $5$ có diện tích toàn phần bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Diện tích toàn phần bằng $150$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"6*5**2"####)),
                                    ("expect", Text(r####"150"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Sáu mặt vuông, mỗi mặt diện tích $25$. Sáu lần $25$ bằng $150$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình lập phương có diện tích toàn phần $216$. Cạnh của nó dài bao nhiêu?"####)),
                            ("answer", Text(r####"Cạnh dài $6$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(216/6)"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Một mặt có diện tích $216:6=36$. Vì $36=6\times 6$ nên cạnh dài $6$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Cubes"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Volume of cuboids"####)),
        ]),
        Object(&[
            ("id", Text(r####"ti-so"####)),
            ("title", Text(r####"Tỉ số, tỉ lệ bản đồ và chuyển động đều"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"ti-so-5"####)),
                    ("title", Text(r####"Tỉ số"####)),
                    ("summary", Text(r####"Tỉ số của $a$ và $b$, với $b\neq 0$, viết là $a:b$. Hai tỉ số $a:b$ và $c:d$ bằng nhau khi và chỉ khi $a\times d=b\times c$, với điều kiện cả hai số chia đều khác không."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tỉ số $2:3$ có bằng tỉ số $4:6$ không?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tích chéo $2\times 6$ và $3\times 4$."####)),
                                    ("why", Text(r####"Hai tỉ số bằng nhau khi hai tích chéo bằng nhau."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Cả hai tích đều bằng $12$, nên hai tỉ số bằng nhau."####)),
                                    ("why", Text(r####"Hiệu hai tích chéo bằng $0$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Hai tỉ số bằng nhau."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*6-3*4"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tỉ số $3:5$ có bằng $6:10$ không?"####)),
                            ("answer", Text(r####"Có, vì hai tích chéo cùng bằng $30$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3*10-5*6"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân các số chéo. Hiệu bằng $0$ thì hai tỉ số bằng nhau."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cho $4:x=2:5$ và $x\neq 0$. Tìm $x$."####)),
                            ("answer", Text(r####"Giá trị $x$ bằng $10$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"4*5/2"####)),
                                    ("expect", Text(r####"10"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tích chéo cho $2x=20$. Chia cho $2$ được $10$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tỉ số $8:2$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Tỉ số bằng $4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"8/2"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia số đứng trước cho số đứng sau khi số sau khác $0$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tỉ số số bút đỏ và số bút xanh là $3:4$. Có $12$ bút đỏ. Có bao nhiêu bút xanh?"####)),
                            ("answer", Text(r####"Có $16$ bút xanh."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"12*4/3"####)),
                                    ("expect", Text(r####"16"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cứ $3$ bút đỏ thì có $4$ bút xanh. Vì $12=3\times 4$ nên số bút xanh là $4\times 4=16$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Ratios"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"ban-do"####)),
                    ("title", Text(r####"Tỉ lệ bản đồ"####)),
                    ("summary", Text(r####"Tỉ lệ $1:100\,000$ nghĩa là $1$ xentimét trên bản đồ ứng với $100\,000$ xentimét ngoài thực địa. Một kilômét bằng $100\,000$ xentimét."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Trên bản đồ tỉ lệ $1:100\,000$, đoạn dài $3$ xentimét. Ngoài thực địa đoạn đó dài bao nhiêu kilômét?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Độ dài thực bằng $3\times 100\,000=300\,000$ xentimét."####)),
                                    ("why", Text(r####"Nhân độ dài trên bản đồ với mẫu tỉ lệ."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Đổi ra kilômét: $300\,000:100\,000=3$ kilômét."####)),
                                    ("why", Text(r####"Một kilômét có $100\,000$ xentimét."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Đoạn ngoài thực địa dài $3$ kilômét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3*100000/100000"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Bản đồ $1:50\,000$, đoạn trên bản đồ dài $2$ xentimét. Độ dài thực bằng bao nhiêu xentimét?"####)),
                            ("answer", Text(r####"Độ dài thực bằng $100\,000$ xentimét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*50000"####)),
                                    ("expect", Text(r####"100000"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân độ dài trên bản đồ với $50\,000$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đổi $100\,000$ xentimét ra kilômét thì được bao nhiêu?"####)),
                            ("answer", Text(r####"Bằng $1$ kilômét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"100000/100000"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia cho $100\,000$ vì đó là số xentimét trong một kilômét."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Bản đồ $1:100\,000$, quãng đường thực $4$ kilômét. Trên bản đồ dài bao nhiêu xentimét?"####)),
                            ("answer", Text(r####"Dài $4$ xentimét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"4*100000/100000"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bốn kilômét là $400\,000$ xentimét. Chia cho mẫu tỉ lệ $100\,000$ được $4$ xentimét."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Bản đồ tỉ lệ $1:200\,000$. Hai thành phố cách nhau $7{,}5$ xentimét trên bản đồ. Khoảng cách thực bằng bao nhiêu kilômét?"####)),
                            ("answer", Text(r####"Khoảng cách thực là $15$ kilômét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(15,2)*200000/100000"####)),
                                    ("expect", Text(r####"15"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Độ dài thực là $7{,}5\times 200\,000=1\,500\,000$ xentimét. Đổi ra kilômét thì được $15$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Map scales"####)),
                    ("figure", Text(r####"map-scale"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"chuyen-dong"####)),
                    ("title", Text(r####"Chuyển động đều"####)),
                    ("summary", Text(r####"Chuyển động đều có vận tốc không đổi. Quãng đường bằng vận tốc nhân thời gian. Vận tốc bằng quãng đường chia thời gian."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Một xe đi đều $60$ kilômét trong $2$ giờ. Hỏi trong $3$ giờ xe đi bao nhiêu kilômét?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Vận tốc bằng $60:2=30$ kilômét mỗi giờ."####)),
                                    ("why", Text(r####"Chia quãng đường cho thời gian khi xe đi đều."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Trong $3$ giờ xe đi $30\times 3=90$ kilômét."####)),
                                    ("why", Text(r####"Nhân vận tốc với thời gian mới."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Xe đi $90$ kilômét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"60/2*3"####)),
                                    ("expect", Text(r####"90"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Xe đi đều $40$ kilômét mỗi giờ trong $3$ giờ. Quãng đường bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Quãng đường bằng $120$ kilômét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"40*3"####)),
                                    ("expect", Text(r####"120"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân vận tốc với thời gian."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đi $45$ kilômét trong $3$ giờ, đều. Vận tốc bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Vận tốc bằng $15$ kilômét mỗi giờ."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"45/3"####)),
                                    ("expect", Text(r####"15"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia quãng đường cho thời gian."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Vận tốc $20$ kilômét mỗi giờ, quãng đường $80$ kilômét. Thời gian bằng bao nhiêu giờ?"####)),
                            ("answer", Text(r####"Thời gian bằng $4$ giờ."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"80/20"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Thời gian bằng quãng đường chia vận tốc, khi vận tốc khác $0$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một xe đi đều $100$ km trong $2$ giờ $30$ phút. Vận tốc của xe bằng bao nhiêu kilômét mỗi giờ?"####)),
                            ("answer", Text(r####"Vận tốc bằng $40$ kilômét mỗi giờ."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"100/Rational(5,2)"####)),
                                    ("expect", Text(r####"40"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đổi $2$ giờ $30$ phút là $2{,}5$ giờ, nên vận tốc là $100:2{,}5=40$ km/giờ."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Uniform motion"####)),
                    ("figure", Text(r####"motion-graph"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Ratios, map scales and uniform motion"####)),
        ]),
        Object(&[
            ("id", Text(r####"thoi-gian"####)),
            ("title", Text(r####"Số đo thời gian"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"doi-gio"####)),
                    ("title", Text(r####"Đổi số đo thời gian"####)),
                    ("summary", Text(r####"Một giờ bằng $60$ phút. Một phút bằng $60$ giây. Đổi giờ ra phút thì nhân với $60$, rồi cộng số phút lẻ."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đổi $2$ giờ $15$ phút ra phút."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Hai giờ bằng $2\times 60=120$ phút."####)),
                                    ("why", Text(r####"Mỗi giờ có sáu mươi phút."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Cộng $15$ phút được $135$ phút."####)),
                                    ("why", Text(r####"Phút lẻ được cộng sau khi đã đổi phần giờ."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Hai giờ mười lăm phút bằng $135$ phút."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*60+15"####)),
                                    ("expect", Text(r####"135"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đổi $3$ giờ ra phút."####)),
                            ("answer", Text(r####"Bằng $180$ phút."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3*60"####)),
                                    ("expect", Text(r####"180"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân số giờ với $60$ vì mỗi giờ có sáu mươi phút."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đổi $90$ phút ra giờ và phút."####)),
                            ("answer", Text(r####"Bằng $1$ giờ $30$ phút."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"90-60"####)),
                                    ("expect", Text(r####"30"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Một giờ lấy $60$ phút. Phần còn lại là số phút lẻ."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đổi $2$ phút ra giây."####)),
                            ("answer", Text(r####"Bằng $120$ giây."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*60"####)),
                                    ("expect", Text(r####"120"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mỗi phút có $60$ giây. Hai phút là hai lần sáu mươi giây."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đổi $5400$ giây ra giờ."####)),
                            ("answer", Text(r####"Bằng $1{,}5$ giờ."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(5400,3600)"####)),
                                    ("expect", Text(r####"3/2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Một giờ có $3600$ giây, nên $5400:3600=1{,}5$ giờ."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Converting units of time"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"khoang-gio"####)),
                    ("title", Text(r####"Tính khoảng thời gian"####)),
                    ("summary", Text(r####"Khoảng thời gian từ lúc bắt đầu đến lúc kết thúc bằng hiệu hai mốc, sau khi đã đổi về cùng một đơn vị."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Bắt đầu lúc $8$ giờ và kết thúc lúc $10$ giờ $30$ phút. Khoảng thời gian là bao nhiêu phút?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Đổi $8$ giờ thành $480$ phút và $10$ giờ $30$ phút thành $630$ phút."####)),
                                    ("why", Text(r####"Cùng đơn vị phút thì mới trừ được."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Hiệu bằng $630-480=150$ phút."####)),
                                    ("why", Text(r####"Một trăm năm mươi phút là $2$ giờ $30$ phút."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Khoảng thời gian là $150$ phút."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(10*60+30)-8*60"####)),
                                    ("expect", Text(r####"150"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Từ $7$ giờ đến $9$ giờ là bao nhiêu giờ?"####)),
                            ("answer", Text(r####"Là $2$ giờ."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"9-7"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Trừ hai mốc giờ khi cả hai đều là giờ đúng."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đổi $150$ phút ra giờ và phút."####)),
                            ("answer", Text(r####"Bằng $2$ giờ $30$ phút."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"150//60"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia cho $60$ được số giờ. Phần dư $30$ là số phút."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một việc làm từ $14$ giờ đến $14$ giờ $20$ phút. Khoảng thời gian là bao nhiêu phút?"####)),
                            ("answer", Text(r####"Là $20$ phút."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(14*60+20)-(14*60)"####)),
                                    ("expect", Text(r####"20"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đổi cả hai mốc ra phút rồi trừ. Phần giờ giống nhau nên chỉ còn $20$ phút."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một chuyến tàu khởi hành lúc $22$ giờ $15$ phút và đến nơi lúc $5$ giờ $40$ phút sáng hôm sau. Hành trình dài bao nhiêu phút?"####)),
                            ("answer", Text(r####"Hành trình dài $445$ phút."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(24*60-(22*60+15))+(5*60+40)"####)),
                                    ("expect", Text(r####"445"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Từ $22$ giờ $15$ phút đến nửa đêm là $105$ phút, từ nửa đêm đến $5$ giờ $40$ phút là $340$ phút. Cộng lại được $445$ phút."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Working out time intervals"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Measuring time"####)),
        ]),
        Object(&[
            ("id", Text(r####"bieu-do-5"####)),
            ("title", Text(r####"Biểu đồ hình quạt"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"quat-5"####)),
                    ("title", Text(r####"Biểu đồ hình quạt"####)),
                    ("summary", Text(r####"Cả hình tròn là $360^\circ$ và là cả nhóm số liệu. Góc quạt của một phần bằng phần đó nhân với $360^\circ$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Một phần bằng $25\%$ cả nhóm. Quạt đó bao nhiêu độ?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Phần $25\%$ là $\frac{25}{100}=\frac{1}{4}$."####)),
                                    ("why", Text(r####"Đổi phần trăm thành phân số của cả nhóm."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Số đo quạt bằng $\frac{1}{4}\times 360=90$ độ."####)),
                                    ("why", Text(r####"Nhân phần đó với một vòng."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Quạt là $90$ độ."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(25,100)*360"####)),
                                    ("expect", Text(r####"90"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Một nửa nhóm ứng với quạt bao nhiêu độ?"####)),
                            ("answer", Text(r####"Quạt là $180$ độ."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,2)*360"####)),
                                    ("expect", Text(r####"180"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Một nửa của $360$ độ là $180$ độ."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Quạt $72$ độ ứng với phần nào của cả nhóm?"####)),
                            ("answer", Text(r####"Ứng với $\frac{1}{5}$ cả nhóm."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(72,360)"####)),
                                    ("expect", Text(r####"Rational(1,5)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia số đo quạt cho $360$ độ."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hai quạt $90$ độ và $120$ độ. Phần còn lại của hình tròn là bao nhiêu độ?"####)),
                            ("answer", Text(r####"Phần còn lại là $150$ độ."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"360-90-120"####)),
                                    ("expect", Text(r####"150"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tổng các quạt của một biểu đồ đủ nhóm bằng $360$ độ."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một quạt trên biểu đồ hình quạt có góc $108^\circ$. Quạt đó chiếm bao nhiêu phần trăm cả hình tròn?"####)),
                            ("answer", Text(r####"Quạt chiếm $30\%$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(108,360)*100"####)),
                                    ("expect", Text(r####"30"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Phần của quạt là $108:360=0{,}3$, tức là $30\%$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Pie charts"####)),
                    ("figure", Text(r####"pie"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"doc-quat"####)),
                    ("title", Text(r####"Đọc số liệu trên biểu đồ quạt"####)),
                    ("summary", Text(r####"Biết cả nhóm và số đo quạt thì số phần tử của quạt bằng cả nhóm nhân với quạt chia cho $360$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Lớp $40$ bạn, quạt một môn là $90$ độ. Có bao nhiêu bạn chọn môn đó?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Phần của quạt là $90:360=\frac{1}{4}$."####)),
                                    ("why", Text(r####"Chia số đo quạt cho cả vòng."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Số bạn bằng $\frac{1}{4}\times 40=10$."####)),
                                    ("why", Text(r####"Nhân phần đó với số bạn của cả lớp."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Có $10$ bạn chọn môn đó."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(90,360)*40"####)),
                                    ("expect", Text(r####"10"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Nhóm $20$ bạn, quạt $180$ độ. Quạt đó có bao nhiêu bạn?"####)),
                            ("answer", Text(r####"Có $10$ bạn."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(180,360)*20"####)),
                                    ("expect", Text(r####"10"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Một nửa vòng là một nửa nhóm."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Nhóm $30$ bạn, quạt $120$ độ. Quạt đó có bao nhiêu bạn?"####)),
                            ("answer", Text(r####"Có $10$ bạn."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(120,360)*30"####)),
                                    ("expect", Text(r####"10"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Phần $\frac{120}{360}$ bằng $\frac{1}{3}$. Một phần ba của $30$ là $10$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Quạt $360$ độ của nhóm $15$ bạn có bao nhiêu bạn?"####)),
                            ("answer", Text(r####"Có $15$ bạn."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(360,360)*15"####)),
                                    ("expect", Text(r####"15"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cả hình tròn là cả nhóm."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một quạt $90$ độ ứng với $18$ bạn. Cả nhóm có bao nhiêu bạn?"####)),
                            ("answer", Text(r####"Cả nhóm có $72$ bạn."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"18*360/90"####)),
                                    ("expect", Text(r####"72"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Quạt $90$ độ là $\frac{1}{4}$ hình tròn, nên cả nhóm gấp $4$ lần $18$ bạn, tức $72$ bạn."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Reading data from pie charts"####)),
                    ("figure", Text(r####"pie"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Pie charts"####)),
        ]),
        Object(&[
            ("id", Text(r####"kinh-te-5"####)),
            ("title", Text(r####"Toán và kinh tế trong đời sống"####)),
            ("titleEn", Text(r####"Everyday maths and economics"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"giam-gia"####)),
                    ("title", Text(r####"Giá sau khi giảm"####)),
                    ("titleEn", Text(r####"Sale prices"####)),
                    ("summary", Text(r####"Giảm 20% nghĩa là bớt 20 trên mỗi 100 đồng giá gốc. Người mua trả 80% giá gốc."####)),
                    ("dataNote", Text(r####"Số liệu giả định."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Ba lô giá 150 nghìn đồng, giảm 20%. Phải trả bao nhiêu nghìn đồng?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Phải trả 100% − 20% = 80% giá gốc."####)),
                                    ("why", Text(r####"Giá gốc gồm phần được giảm và phần phải trả. Hai phần cộng lại bằng 100% giá gốc."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được $150\times (100-20)\div 100=120$."####)),
                                    ("why", Text(r####"Tìm phần trăm còn phải trả rồi nhân với giá gốc."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 120 nghìn đồng."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"150*(100-20)/100"####)),
                                    ("expect", Text(r####"120"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Ba lô giá 80 nghìn đồng, giảm 10%. Phải trả bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 72 nghìn đồng."####)),
                            ("why", Text(r####"Tìm phần trăm còn phải trả rồi nhân với giá gốc. Ta tính được $80\times (100-10)\div 100=72$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"80*(100-10)/100"####)),
                                    ("expect", Text(r####"72"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Tìm phần trăm còn phải trả rồi nhân với giá gốc."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(72)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Ba lô giá 120 nghìn đồng, giảm 25%. Phải trả bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 90 nghìn đồng."####)),
                            ("why", Text(r####"Tìm phần trăm còn phải trả rồi nhân với giá gốc. Ta tính được $120\times (100-25)\div 100=90$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"120*(100-25)/100"####)),
                                    ("expect", Text(r####"90"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Tìm phần trăm còn phải trả rồi nhân với giá gốc."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(90)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Ba lô giá 350 nghìn đồng, giảm 16%. Phải trả bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 294 nghìn đồng."####)),
                            ("why", Text(r####"Tìm phần trăm còn phải trả rồi nhân với giá gốc. Ta tính được $350\times (100-16)\div 100=294$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"350*(100-16)/100"####)),
                                    ("expect", Text(r####"294"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Tìm phần trăm còn phải trả rồi nhân với giá gốc."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(294)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Áo giá 250 nghìn đồng, giảm 20%, rồi giảm tiếp 10% trên giá đã giảm. Phải trả bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 180 nghìn đồng."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"250*Rational(80,100)*Rational(90,100)"####)),
                                    ("expect", Text(r####"180"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Sau lần giảm đầu còn 250 nhân 80% bằng 200. Lần hai còn 90% của 200, tức 180 nghìn đồng."####)),
                        ]),
                    ])),
                ]),
                Object(&[
                    ("id", Text(r####"ti-le-chi"####)),
                    ("title", Text(r####"Tỉ lệ chi tiêu"####)),
                    ("titleEn", Text(r####"Spending shares"####)),
                    ("summary", Text(r####"Tỉ lệ chi cho một mục cho biết mục đó chiếm bao nhiêu phần trăm tổng quỹ ban đầu."####)),
                    ("dataNote", Text(r####"Số liệu giả định."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Chi 30 nghìn đồng mua giấy từ quỹ 120 nghìn đồng. Tiền giấy chiếm bao nhiêu phần trăm quỹ ban đầu?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tiền giấy bằng một phần tư quỹ."####)),
                                    ("why", Text(r####"Chia khoản chi cho tổng quỹ dương rồi nhân với 100 để biểu diễn theo phần trăm."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được $30\div 120\times 100=25$."####)),
                                    ("why", Text(r####"Lấy tiền giấy chia cho quỹ ban đầu rồi nhân với 100."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 25 phần trăm."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"30/120*100"####)),
                                    ("expect", Text(r####"25"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Chi 20 nghìn đồng mua giấy từ quỹ 100 nghìn đồng. Tiền giấy chiếm bao nhiêu phần trăm quỹ ban đầu?"####)),
                            ("answer", Text(r####"Kết quả là 20 phần trăm."####)),
                            ("why", Text(r####"Lấy tiền giấy chia cho quỹ ban đầu rồi nhân với 100. Ta tính được $20\div 100\times 100=20$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"20/100*100"####)),
                                    ("expect", Text(r####"20"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Lấy tiền giấy chia cho quỹ ban đầu rồi nhân với 100."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(20)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Chi 45 nghìn đồng mua giấy từ quỹ 150 nghìn đồng. Tiền giấy chiếm bao nhiêu phần trăm quỹ ban đầu?"####)),
                            ("answer", Text(r####"Kết quả là 30 phần trăm."####)),
                            ("why", Text(r####"Lấy tiền giấy chia cho quỹ ban đầu rồi nhân với 100. Ta tính được $45\div 150\times 100=30$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"45/150*100"####)),
                                    ("expect", Text(r####"30"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Lấy tiền giấy chia cho quỹ ban đầu rồi nhân với 100."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(30)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Chi 72 nghìn đồng mua giấy từ quỹ 160 nghìn đồng. Tiền giấy chiếm bao nhiêu phần trăm quỹ ban đầu?"####)),
                            ("answer", Text(r####"Kết quả là 45 phần trăm."####)),
                            ("why", Text(r####"Lấy tiền giấy chia cho quỹ ban đầu rồi nhân với 100. Ta tính được $72\div 160\times 100=45$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"72/160*100"####)),
                                    ("expect", Text(r####"45"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Lấy tiền giấy chia cho quỹ ban đầu rồi nhân với 100."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(45)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Quỹ 200 nghìn đồng: chi 25% mua giấy, rồi chi 30 nghìn đồng mua bút. Số tiền còn lại chiếm bao nhiêu phần trăm quỹ ban đầu?"####)),
                            ("answer", Text(r####"Kết quả là 60 phần trăm."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(200-200*Rational(25,100)-30)/200*100"####)),
                                    ("expect", Text(r####"60"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tiền giấy là 25% của 200, tức 50 nghìn đồng. Còn lại 200 trừ 50 trừ 30 bằng 120 nghìn đồng, chiếm 60 phần trăm quỹ."####)),
                        ]),
                    ])),
                ]),
            ])),
        ]),
    ])),
]);
