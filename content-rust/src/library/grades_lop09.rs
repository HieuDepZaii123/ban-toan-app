use super::{Node, Node::*};

pub(super) static LOP09: Node = Object(&[
    ("grade", Int(9)),
    ("band", Text(r####"thcs"####)),
    ("title", Text(r####"Căn bậc hai, hàm số bậc hai, bất phương trình, đường tròn và tần số tương đối."####)),
    ("titleEn", Text(r####"Square roots, quadratic functions, inequalities, circles and relative frequency."####)),
    ("chapters", List(&[
        Object(&[
            ("id", Text(r####"can"####)),
            ("title", Text(r####"Căn bậc hai"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"rut-gon-can"####)),
                    ("title", Text(r####"Đưa thừa số ra ngoài căn"####)),
                    ("summary", Text(r####"Với $b\ge 0$, $\sqrt{a^2 b}=|a|\sqrt{b}$. Căn số học không âm, nên thừa số đưa ra ngoài căn là trị tuyệt đối của $a$, không phải chính $a$ khi $a$ âm."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Rút gọn $\sqrt{12}$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Viết $12=2^2\cdot 3$."####)),
                                    ("why", Text(r####"Số $4$ là số chính phương, và $3$ không phải số chính phương. Tách $12$ thành tích của hai số này."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Vậy $\sqrt{12}=|2|\sqrt{3}=2\sqrt{3}$."####)),
                                    ("why", Text(r####"Công thức đưa thừa số ra ngoài căn dùng trị tuyệt đối. Ở đây $|2|=2$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Dạng rút gọn là $2\sqrt{3}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(12)"####)),
                                    ("expect", Text(r####"2*sqrt(3)"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Rút gọn $\sqrt{50}$."####)),
                            ("answer", Text(r####"Dạng rút gọn là $5\sqrt{2}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(50)"####)),
                                    ("expect", Text(r####"5*sqrt(2)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tách $50=25\cdot 2$. Căn của $25$ bằng $5$ và được đưa ra ngoài căn."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $\sqrt{9}+\sqrt{16}$."####)),
                            ("answer", Text(r####"Tổng bằng $7$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(9)+sqrt(16)"####)),
                                    ("expect", Text(r####"7"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mỗi căn của số chính phương là một số nguyên không âm. Cộng $3$ với $4$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Rút gọn $\sqrt{(-3)^2\cdot 2}$."####)),
                            ("answer", Text(r####"Dạng rút gọn là $3\sqrt{2}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt((-3)**2*2)"####)),
                                    ("expect", Text(r####"Abs(-3)*sqrt(2)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Vì $-3$ âm, thừa số đưa ra ngoài căn là $|-3|=3$, không phải $-3$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Taking a factor out of a square root"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"nhan-can"####)),
                    ("title", Text(r####"Nhân hai căn bậc hai"####)),
                    ("summary", Text(r####"Với $a\ge 0$ và $b\ge 0$, $\sqrt{a}\cdot\sqrt{b}=\sqrt{ab}$. Điều kiện không âm giữ cho cả hai căn số học."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $\sqrt{3}\cdot\sqrt{12}$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tích hai căn bằng $\sqrt{3\cdot 12}=\sqrt{36}$."####)),
                                    ("why", Text(r####"Nhân các số trong căn khi cả hai đều không âm."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Căn số học của $36$ bằng $6$."####)),
                                    ("why", Text(r####"Số $36$ là số chính phương. Căn lấy giá trị không âm."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Tích bằng $6$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(3)*sqrt(12)"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $\sqrt{8}\cdot\sqrt{2}$."####)),
                            ("answer", Text(r####"Tích bằng $4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(8)*sqrt(2)"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tích trong căn bằng $16$. Căn số học của $16$ bằng $4$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $\sqrt{5}\cdot\sqrt{5}$."####)),
                            ("answer", Text(r####"Tích bằng $5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(5)*sqrt(5)"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tích hai căn cùng một số không âm bằng chính số đó."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Rút gọn $\sqrt{18}\cdot\sqrt{2}$."####)),
                            ("answer", Text(r####"Tích bằng $6$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(18)*sqrt(2)"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tích trong căn bằng $36$. Căn số học bằng $6$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Multiplying two square roots"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Square roots"####)),
        ]),
        Object(&[
            ("id", Text(r####"ham-b2"####)),
            ("title", Text(r####"Hàm số $y=ax^2$"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"y-ax2"####)),
                    ("title", Text(r####"Hàm số $y=ax^2$"####)),
                    ("summary", Text(r####"Hàm số $y=ax^2$ với $a\neq 0$ có đồ thị là một parabol đỉnh $O$. Nếu $a>0$ thì giá trị nhỏ nhất bằng $0$ tại $x=0$. Nếu $a<0$ thì giá trị lớn nhất bằng $0$ tại $x=0$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cho $y=x^2$ và $y=-2x^2$. Tính giá trị tại $x=3$ của hàm thứ nhất, và cho biết hàm thứ hai đạt giá trị lớn nhất bằng bao nhiêu."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tại $x=3$, $y=3^2=9$."####)),
                                    ("why", Text(r####"Hệ số $a=1>0$. Parabol nằm phía trên trục hoành và có giá trị nhỏ nhất $0$ tại đỉnh."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Hàm $y=-2x^2$ có $a<0$, nên giá trị lớn nhất bằng $0$ tại $x=0$."####)),
                                    ("why", Text(r####"Mọi giá trị khác của $-2x^2$ đều âm. Đỉnh vẫn là gốc tọa độ."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Giá trị $x^2$ tại $x=3$ bằng $9$. Giá trị lớn nhất của $-2x^2$ bằng $0$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3**2"####)),
                                    ("expect", Text(r####"9"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"(-2)*0**2"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $y=2x^2$ tại $x=4$."####)),
                            ("answer", Text(r####"Tung độ bằng $32$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*4**2"####)),
                                    ("expect", Text(r####"32"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bình phương hoành độ trước, rồi nhân hệ số $2$. Hệ số dương nên tung độ không âm."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $y=-x^2$ tại $x=5$."####)),
                            ("answer", Text(r####"Tung độ bằng $-25$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"-(5**2)"####)),
                                    ("expect", Text(r####"-25"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hệ số âm nên tung độ âm khi $x$ khác $0$. Bình phương $5$ bằng $25$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đỉnh của parabol $y=ax^2$ có tọa độ nào?"####)),
                            ("answer", Text(r####"Đỉnh là gốc $O(0;0)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"0*0**2"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Công thức $y=ax^2$ không có hạng tử bậc nhất, nên trục đối xứng là trục tung và đỉnh nằm tại gốc."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"The function $y=ax^2$"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Text(r####"quadratic"####)),
                ]),
                Object(&[
                    ("id", Text(r####"doi-xung"####)),
                    ("title", Text(r####"Tính đối xứng của đồ thị $y=ax^2$"####)),
                    ("summary", Text(r####"Đồ thị $y=ax^2$ nhận trục tung làm trục đối xứng, vì $a(-x)^2=ax^2$. Hai điểm có hoành độ đối nhau thì có cùng tung độ."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cho $y=3x^2$. So sánh tung độ tại $x=2$ và tại $x=-2$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tại $x=2$, tung độ bằng $3\cdot 4=12$."####)),
                                    ("why", Text(r####"Bình phương của $2$ bằng $4$, rồi nhân hệ số $3$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Tại $x=-2$, bình phương vẫn bằng $4$, nên tung độ cũng bằng $12$."####)),
                                    ("why", Text(r####"Bình phương của số đối bằng bình phương của chính số đó. Đây là lí do đồ thị đối xứng qua trục tung."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Hai tung độ cùng bằng $12$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3*2**2"####)),
                                    ("expect", Text(r####"12"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"3*((-2)**2)"####)),
                                    ("expect", Text(r####"12"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cho $y=x^2$. Hiệu tung độ tại $x=4$ và tại $x=-4$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Hiệu bằng $0$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"4**2-(-4)**2"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai hoành độ đối nhau cho cùng một bình phương. Hiệu hai tung độ bằng $0$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $y=\frac{1}{2}x^2$ tại $x=6$."####)),
                            ("answer", Text(r####"Tung độ bằng $18$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,2)*6**2"####)),
                                    ("expect", Text(r####"18"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bình phương $6$ bằng $36$. Một nửa của $36$ bằng $18$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hệ số $a$ của $y=-3x^2$ cho giá trị lớn nhất hay nhỏ nhất tại đỉnh?"####)),
                            ("answer", Text(r####"Cho giá trị lớn nhất, và giá trị đó bằng $0$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(-3)*0**2"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hệ số âm làm parabol quay bề lõm xuống. Đỉnh là điểm cao nhất."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"Giá trị lớn nhất."####),
                                    Text(r####"Giá trị nhỏ nhất."####),
                                ])),
                                ("correct", Int(0)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Symmetry of the graph of $y=ax^2$"####)),
                    ("figure", Text(r####"symmetry"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Text(r####"quadratic"####)),
                ]),
                Object(&[
                    ("id", Text(r####"hoc-may-9"####)),
                    ("title", Text(r####"Bình phương sai số"####)),
                    ("titleEn", Text(r####"Squared error"####)),
                    ("summary", Text(r####"Bình phương phần dư khiến hai sai số trái dấu không triệt tiêu nhau. Sai lệch gấp đôi tạo mức phạt gấp bốn."####)),
                    ("dataNote", Text(r####"Thử trên mô phỏng với bộ số riêng. Tìm độ dốc cho sai số bình phương trung bình nhỏ nhất trên thanh trượt."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Với giá trị thật 5 và dự đoán 8, bình phương sai số bằng bao nhiêu?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Phần dư là 5 − 8 = −3."####)),
                                    ("why", Text(r####"Tính hiệu giữa giá trị thật và dự đoán."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được (5-8)² = 9."####)),
                                    ("why", Text(r####"Bình phương toàn bộ hiệu vừa tính."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 9."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(5-8)**2"####)),
                                    ("expect", Text(r####"9"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Với giá trị thật 7 và dự đoán 5, bình phương sai số bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Kết quả là 4."####)),
                            ("why", Text(r####"Bình phương toàn bộ hiệu vừa tính. Ta tính được (7-5)² = 4."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(7-5)**2"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Tính hiệu giữa giá trị thật và dự đoán."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(4)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Với giá trị thật 2 và dự đoán 10, bình phương sai số bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Kết quả là 64."####)),
                            ("why", Text(r####"Bình phương toàn bộ hiệu vừa tính. Ta tính được (2-10)² = 64."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(2-10)**2"####)),
                                    ("expect", Text(r####"64"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Tính hiệu giữa giá trị thật và dự đoán."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(64)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Với giá trị thật -3 và dự đoán 6, bình phương sai số bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Kết quả là 81."####)),
                            ("why", Text(r####"Bình phương toàn bộ hiệu vừa tính. Ta tính được (-3-6)² = 81."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(-3-6)**2"####)),
                                    ("expect", Text(r####"81"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Tính hiệu giữa giá trị thật và dự đoán."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(81)),
                            ])),
                        ]),
                    ])),
                ]),
                Object(&[
                    ("id", Text(r####"hoc-may-tiep-9"####)),
                    ("title", Text(r####"Hai sai số có triệt tiêu nhau?"####)),
                    ("titleEn", Text(r####"Do opposite errors cancel?"####)),
                    ("summary", Text(r####"MSE là trung bình các bình phương phần dư. Bình phương khiến hai sai số trái dấu không thể bù trừ nhau."####)),
                    ("dataNote", Text(r####"Thử trên mô phỏng với bộ số riêng. Thay đổi độ dốc và quan sát MSE khi đường thẳng đi qua giữa các điểm."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hai phần dư là -3 và 3. Tính MSE của hai dự đoán."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Hai bình phương đều bằng 9 dù phần dư có tổng bằng 0."####)),
                                    ("why", Text(r####"Bình phương từng số trước khi cộng."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được ((-3)²+(3)²) ÷ 2 = 9."####)),
                                    ("why", Text(r####"Có hai dự đoán nên chia tổng bình phương cho 2."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 9."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"((-3)**2+(3)**2)/2"####)),
                                    ("expect", Text(r####"9"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hai phần dư là 0 và 4. Tính MSE của hai dự đoán."####)),
                            ("answer", Text(r####"Kết quả là 8."####)),
                            ("why", Text(r####"Có hai dự đoán nên chia tổng bình phương cho 2. Ta tính được ((0)²+(4)²) ÷ 2 = 8."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"((0)**2+(4)**2)/2"####)),
                                    ("expect", Text(r####"8"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Bình phương từng số trước khi cộng."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(8)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hai phần dư là -1 và 5. Tính MSE của hai dự đoán."####)),
                            ("answer", Text(r####"Kết quả là 13."####)),
                            ("why", Text(r####"Có hai dự đoán nên chia tổng bình phương cho 2. Ta tính được ((-1)²+(5)²) ÷ 2 = 13."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"((-1)**2+(5)**2)/2"####)),
                                    ("expect", Text(r####"13"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Bình phương từng số trước khi cộng."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(13)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hai phần dư là -6 và -2. Tính MSE của hai dự đoán."####)),
                            ("answer", Text(r####"Kết quả là 20."####)),
                            ("why", Text(r####"Có hai dự đoán nên chia tổng bình phương cho 2. Ta tính được ((-6)²+(-2)²) ÷ 2 = 20."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"((-6)**2+(-2)**2)/2"####)),
                                    ("expect", Text(r####"20"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Bình phương từng số trước khi cộng."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(20)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text(r####"The function $y=ax^2$"####)),
        ]),
        Object(&[
            ("id", Text(r####"he-pt"####)),
            ("title", Text(r####"Hệ phương trình bậc nhất hai ẩn"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"he-hai-an"####)),
                    ("title", Text(r####"Giải hệ bằng cộng đại số"####)),
                    ("summary", Text(r####"Cộng hoặc trừ từng vế để khử một ẩn khi các hệ số của ẩn đó đối nhau hoặc bằng nhau. Sau khi có một ẩn, thế lại để tìm ẩn còn lại, rồi thử cả hai phương trình."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Giải hệ $x+y=5$ và $x-y=1$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Cộng từng vế được $2x=6$, nên $x=3$."####)),
                                    ("why", Text(r####"Hệ số của $y$ là $1$ và $-1$, cộng lại thì $y$ bị khử."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Thế vào $x+y=5$ được $y=2$."####)),
                                    ("why", Text(r####"Thử phương trình thứ hai: $3-2=1$, đúng. Cặp $(3;2)$ thỏa cả hệ."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Nghiệm là $x=3$ và $y=2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve([x+y-5, x-y-1],[x,y])[x]"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"solve([x+y-5, x-y-1],[x,y])[y]"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Giải $x+y=10$ và $x-y=4$."####)),
                            ("answer", Text(r####"Nghiệm là $x=7$ và $y=3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve([x+y-10, x-y-4],[x,y])[x]"####)),
                                    ("expect", Text(r####"7"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cộng hai phương trình để khử $y$. Nghiệm $x=7$ được thế lại để tìm $y=3$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Từ $2x=8$, tìm $x$."####)),
                            ("answer", Text(r####"Nghiệm là $x=4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(2*x-8, x)[0]"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hệ số của $x$ khác $0$. Chia cả hai vế cho $2$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cặp $x=1$, $y=1$ có thỏa $x+2y=3$ không?"####)),
                            ("answer", Text(r####"Có, vì vế trái bằng $3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1+2*1"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Thay cả hai ẩn vào cùng một phương trình. Vế trái khớp vế phải."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Solving systems by elimination"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"he-the"####)),
                    ("title", Text(r####"Giải hệ bằng thế"####)),
                    ("summary", Text(r####"Từ một phương trình, rút một ẩn theo ẩn kia rồi thế vào phương trình còn lại. Nghiệm của phương trình một ẩn được thay trở lại để tìm ẩn đã rút."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Giải hệ $y=2x$ và $x+y=9$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Thế $y=2x$ vào phương trình thứ hai được $x+2x=9$."####)),
                                    ("why", Text(r####"Phương trình thứ nhất đã cho $y$ theo $x$. Thế là thay đúng biểu thức đó."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Suy ra $3x=9$, nên $x=3$ và $y=6$."####)),
                                    ("why", Text(r####"Chia cho hệ số khác $0$. Thay lại $y=2\cdot 3$ được $6$, và $3+6=9$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Nghiệm là $x=3$ và $y=6$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve([y-2*x, x+y-9],[x,y])[x]"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Giải $y=x+1$ và $x+y=7$."####)),
                            ("answer", Text(r####"Nghiệm là $x=3$ và $y=4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve([y-x-1, x+y-7],[x,y])[y]"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Thế $y$ vào phương trình tổng. Nghiệm thỏa cả hai phương trình của hệ."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Từ $y=3x$ và $y=12$, tìm $x$."####)),
                            ("answer", Text(r####"Nghiệm là $x=4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(3*x-12, x)[0]"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai biểu thức của $y$ bằng nhau. Chia $12$ cho hệ số $3$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cặp $x=2$, $y=5$ có thỏa $y=2x+1$ không?"####)),
                            ("answer", Text(r####"Có, vì vế phải bằng $5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*2+1"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Thay hoành độ vào biểu thức. Kết quả trùng tung độ đã cho."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Solving systems by substitution"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Systems of two linear equations in two unknowns"####)),
        ]),
        Object(&[
            ("id", Text(r####"pt-b2"####)),
            ("title", Text(r####"Phương trình bậc hai"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"delta"####)),
                    ("title", Text(r####"Biệt thức và ba trường hợp nghiệm"####)),
                    ("summary", Text(r####"Với $a\neq 0$, biệt thức $\Delta=b^2-4ac$. Nếu $\Delta>0$ thì có hai nghiệm phân biệt $x=\frac{-b\pm\sqrt{\Delta}}{2a}$. Nếu $\Delta=0$ thì có nghiệm kép $x=-\frac{b}{2a}$. Nếu $\Delta<0$ thì phương trình vô nghiệm trong tập số thực. Nếu $a=0$ thì công thức này không dùng được."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Xét $x^2-2x+1=0$ và $x^2+1=0$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Với $x^2-2x+1$, ta có $\Delta=4-4=0$, nên nghiệm kép $x=1$."####)),
                                    ("why", Text(r####"Biệt thức bằng $0$ là điều kiện của nghiệm kép. Công thức còn một giá trị $x=-\frac{b}{2a}$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Với $x^2+1$, ta có $\Delta=-4<0$, nên vô nghiệm thực."####)),
                                    ("why", Text(r####"Biệt thức âm thì căn của biệt thức không là số thực. Tập nghiệm thực là tập rỗng."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Phương trình thứ nhất có nghiệm kép $x=1$. Phương trình thứ hai vô nghiệm thực vì $\Delta<0$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(-2)**2-4*1*1"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"solve(x**2-2*x+1, x)[0]"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"solveset(x**2+1, x, S.Reals)"####)),
                                    ("expect", Text(r####"EmptySet"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Giải $x^2-3x+2=0$."####)),
                            ("answer", Text(r####"Vì $\Delta=1>0$, hai nghiệm là $x=1$ và $x=2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(x**2-3*x+2, x)[0]"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"solve(x**2-3*x+2, x)[1]"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Biệt thức dương cho hai nghiệm thực phân biệt. Công thức nghiệm dùng được vì hệ số bậc hai khác $0$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $\Delta$ của $x^2+x+1=0$."####)),
                            ("answer", Text(r####"Biệt thức bằng $-3$, nên $\Delta<0$ và phương trình vô nghiệm thực."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1**2-4*1*1"####)),
                                    ("expect", Text(r####"-3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bình phương hệ số bậc nhất trừ bốn lần tích hai hệ số còn lại. Kết quả âm nên không có nghiệm thực."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Phương trình $0\cdot x^2+2x-6=0$ có nghiệm nào?"####)),
                            ("answer", Text(r####"Vì hệ số bậc hai bằng $0$, đây là phương trình bậc nhất và nghiệm là $x=3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(2*x-6, x)[0]"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Công thức biệt thức không dùng khi $a=0$. Phương trình còn lại là bậc nhất một ẩn."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"The discriminant and the three cases for roots"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Text(r####"quadratic-general"####)),
                ]),
                Object(&[
                    ("id", Text(r####"viete"####)),
                    ("title", Text(r####"Định lí Vi-ét"####)),
                    ("summary", Text(r####"Nếu $x^2+bx+c=0$ có hai nghiệm thì tổng hai nghiệm bằng $-b$ và tích hai nghiệm bằng $c$. Với phương trình $ax^2+bx+c=0$, $a\neq 0$, tổng bằng $-\frac{b}{a}$ và tích bằng $\frac{c}{a}$, khi các nghiệm tồn tại."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Phương trình $x^2-5x+6=0$ có hai nghiệm. Tính tổng và tích hai nghiệm theo định lí Vi-ét, rồi đối chiếu."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tổng bằng $5$ và tích bằng $6$."####)),
                                    ("why", Text(r####"Hệ số bậc hai bằng $1$. Tổng là số đối của hệ số bậc nhất, tích là hạng tử tự do."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Hai nghiệm $2$ và $3$ có tổng $5$ và tích $6$."####)),
                                    ("why", Text(r####"Đối chiếu với nghiệm tìm được. Định lí Vi-ét khớp cả tổng lẫn tích."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Tổng hai nghiệm bằng $5$ và tích hai nghiệm bằng $6$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(x**2-5*x+6, x)[0]+solve(x**2-5*x+6, x)[1]"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"solve(x**2-5*x+6, x)[0]*solve(x**2-5*x+6, x)[1]"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Phương trình $x^2+3x-4=0$ có tổng hai nghiệm bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Tổng bằng $-3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(x**2+3*x-4, x)[0]+solve(x**2+3*x-4, x)[1]"####)),
                                    ("expect", Text(r####"-3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Định lí Vi-ét lấy số đối của hệ số bậc nhất khi hệ số bậc hai bằng $1$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cùng phương trình đó, tích hai nghiệm bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Tích bằng $-4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(x**2+3*x-4, x)[0]*solve(x**2+3*x-4, x)[1]"####)),
                                    ("expect", Text(r####"-4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tích hai nghiệm bằng hạng tử tự do khi hệ số của $x^2$ bằng $1$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Phương trình $2x^2-8x+6=0$ có tổng hai nghiệm bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Tổng bằng $4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"-(-8)/2"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tổng bằng trừ hệ số bậc nhất, chia cho hệ số bậc hai. Mẫu $2$ khác $0$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Vieta's theorem"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Text(r####"quadratic-general"####)),
                ]),
            ])),
            ("titleEn", Text(r####"Quadratic equations"####)),
        ]),
        Object(&[
            ("id", Text(r####"bpt"####)),
            ("title", Text(r####"Bất phương trình bậc nhất một ẩn"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"bpt-mot-an"####)),
                    ("title", Text(r####"Bất phương trình bậc nhất một ẩn"####)),
                    ("summary", Text(r####"Với $a>0$, bất phương trình $ax+b>0$ tương đương $x>-\frac{b}{a}$. Bất phương trình chặt, dấu lớn hơn, nên nghiệm làm vế trái bằng $0$ không thuộc tập nghiệm. Dạng một ẩn này học trước các bất phương trình hai ẩn của lớp 10."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Giải bất phương trình $2x-6>0$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Hệ số của $x$ bằng $2>0$, nên giữ chiều khi chia."####)),
                                    ("why", Text(r####"Chia cho số dương không đảo chiều bất phương trình."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta được $x>3$. Bất phương trình chặt, dấu lớn hơn, nên $x=3$ không thuộc tập nghiệm."####)),
                                    ("why", Text(r####"Tại $x=3$, vế trái bằng $0$, không thỏa dấu lớn hơn."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Tập nghiệm là $(3;+\infty)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve_univariate_inequality(2*x-6>0, x, relational=False)"####)),
                                    ("expect", Text(r####"Interval.open(3, oo)"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Giải bất phương trình $3x+6\le 0$."####)),
                            ("answer", Text(r####"Tập nghiệm là $(-\infty;-2]$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve_univariate_inequality(3*x+6<=0, x, relational=False)"####)),
                                    ("expect", Text(r####"Interval(-oo, -2)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hệ số của $x$ dương nên giữ chiều. Dấu nhỏ hơn hoặc bằng nhận cả điểm làm vế trái bằng $0$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Giải bất phương trình $x-1\ge 0$."####)),
                            ("answer", Text(r####"Tập nghiệm là $[1;+\infty)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve_univariate_inequality(x-1>=0, x, relational=False)"####)),
                                    ("expect", Text(r####"Interval(1, oo)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nghiệm biên $x=1$ làm vế trái bằng $0$ và được nhận vì bất phương trình không chặt."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Số $x=3$ có thuộc tập nghiệm của bất phương trình $2x-6>0$ không?"####)),
                            ("answer", Text(r####"Không thuộc. Bất phương trình chặt, dấu lớn hơn, nên $x=3$ không thuộc tập nghiệm."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve_univariate_inequality(2*x-6>0, x, relational=False)"####)),
                                    ("expect", Text(r####"Interval.open(3, oo)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Điểm biên của một bất phương trình chặt bị loại. Tập nghiệm là khoảng mở."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Solving linear inequalities in one unknown"####)),
                    ("figure", Text(r####"number-line"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"bpt-am"####)),
                    ("title", Text(r####"Chia cho số âm thì đổi chiều"####)),
                    ("summary", Text(r####"Khi nhân hoặc chia cả hai vế của một bất phương trình cho một số âm, chiều của bất phương trình đổi ngược. Chia cho số dương thì giữ chiều."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Giải bất phương trình $-x<4$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Nhân cả hai vế với $-1$ và đổi chiều, được $x>-4$."####)),
                                    ("why", Text(r####"Thừa số $-1$ âm, nên dấu nhỏ hơn đổi thành dấu lớn hơn."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Tập nghiệm là $(-4;+\infty)$."####)),
                                    ("why", Text(r####"Bất phương trình chặt nên $-4$ không thuộc tập nghiệm. Mọi số lớn hơn $-4$ đều thỏa."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Tập nghiệm là $(-4;+\infty)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve_univariate_inequality(-x-4<0, x, relational=False)"####)),
                                    ("expect", Text(r####"Interval.open(-4, oo)"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Giải bất phương trình $-2x\ge 6$."####)),
                            ("answer", Text(r####"Tập nghiệm là $(-\infty;-3]$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve_univariate_inequality(-2*x-6>=0, x, relational=False)"####)),
                                    ("expect", Text(r####"Interval(-oo, -3)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia cho $-2$ thì đổi chiều. Dấu lớn hơn hoặc bằng đổi thành nhỏ hơn hoặc bằng, và $-3$ được nhận."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Giải bất phương trình $-x+1>0$."####)),
                            ("answer", Text(r####"Tập nghiệm là $(-\infty;1)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve_univariate_inequality(-x+1>0, x, relational=False)"####)),
                                    ("expect", Text(r####"Interval.open(-oo, 1)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đưa về $-x>-1$, rồi đổi chiều khi nhân với $-1$. Điểm $1$ không thuộc tập nghiệm."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Số $x=-4$ có thuộc tập nghiệm của $-x<4$ không?"####)),
                            ("answer", Text(r####"Không thuộc, vì bất phương trình chặt loại điểm làm hai vế bằng nhau."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve_univariate_inequality(-x-4<0, x, relational=False)"####)),
                                    ("expect", Text(r####"Interval.open(-4, oo)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tại $x=-4$, hai vế cùng bằng $4$. Dấu nhỏ hơn không nhận trường hợp bằng."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Dividing by a negative number reverses the sign"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Linear inequalities in one unknown"####)),
        ]),
        Object(&[
            ("id", Text(r####"lg-vuong"####)),
            ("title", Text(r####"Tỉ số lượng giác của góc nhọn"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"ti-so-lg"####)),
                    ("title", Text(r####"Sin, côsin và tang của góc nhọn"####)),
                    ("summary", Text(r####"Trong tam giác vuông, sin của một góc nhọn bằng cạnh đối chia cho cạnh huyền, côsin bằng cạnh kề chia cho cạnh huyền, và tang bằng cạnh đối chia cho cạnh kề."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tam giác vuông có cạnh đối một góc nhọn bằng $3$, cạnh kề bằng $4$ và cạnh huyền bằng $5$. Tính sin và côsin của góc đó."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Sin bằng $\frac{3}{5}$."####)),
                                    ("why", Text(r####"Cạnh đối là $3$, cạnh huyền là $5$. Tỉ số này là sin của góc nhọn đã chọn."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Côsin bằng $\frac{4}{5}$."####)),
                                    ("why", Text(r####"Cạnh kề góc đó là $4$. Cùng cạnh huyền $5$ ở mẫu."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Sin bằng $\frac{3}{5}$ và côsin bằng $\frac{4}{5}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(3,5)"####)),
                                    ("expect", Text(r####"3/5"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"Rational(4,5)"####)),
                                    ("expect", Text(r####"4/5"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cùng tam giác trên, tang của góc đối diện cạnh $3$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Tang bằng $\frac{3}{4}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(3,4)"####)),
                                    ("expect", Text(r####"3/4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tang là cạnh đối chia cho cạnh kề. Mẫu là cạnh $4$, không phải cạnh huyền."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Góc nhọn có cạnh kề $8$ và cạnh huyền $10$. Côsin bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Côsin bằng $\frac{4}{5}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(8,10)"####)),
                                    ("expect", Text(r####"Rational(4,5)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia cạnh kề cho cạnh huyền rồi rút gọn. Ước chung của $8$ và $10$ là $2$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Sin của một góc nhọn bằng $\frac{5}{13}$ và cạnh huyền bằng $13$. Cạnh đối bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Cạnh đối bằng $5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"13*Rational(5,13)"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cạnh đối bằng cạnh huyền nhân với sin của góc đó."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Sine, cosine and tangent of an acute angle"####)),
                    ("figure", Text(r####"triangle"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"canh-lg"####)),
                    ("title", Text(r####"Tính cạnh bằng tỉ số lượng giác"####)),
                    ("summary", Text(r####"Biết cạnh huyền và một tỉ số thì cạnh góc vuông bằng cạnh huyền nhân với sin hoặc với côsin tương ứng. Tang dùng khi biết một cạnh góc vuông và cần cạnh góc vuông còn lại."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cạnh huyền bằng $10$ và sin của một góc nhọn bằng $\frac{3}{5}$. Cạnh đối góc đó bằng bao nhiêu?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Cạnh đối bằng cạnh huyền nhân sin."####)),
                                    ("why", Text(r####"Đảo định nghĩa sin. Mẫu của tỉ số là cạnh huyền, tử là cạnh đối."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Vậy cạnh đối bằng $10\cdot\frac{3}{5}=6$."####)),
                                    ("why", Text(r####"Rút gọn $\frac{10}{5}$ trước khi nhân với $3$. Kết quả là độ dài cạnh đối."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Cạnh đối bằng $6$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"10*Rational(3,5)"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cạnh huyền $13$, côsin của góc nhọn bằng $\frac{5}{13}$. Cạnh kề bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Cạnh kề bằng $5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"13*Rational(5,13)"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cạnh kề bằng cạnh huyền nhân với côsin. Tích rút gọn còn $5$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cạnh đối bằng $6$ và tang bằng $\frac{3}{4}$. Cạnh kề bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Cạnh kề bằng $8$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"6/Rational(3,4)"####)),
                                    ("expect", Text(r####"8"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tang bằng đối chia kề, nên cạnh kề bằng cạnh đối chia cho tang."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cạnh huyền $25$ và cạnh đối $7$. Sin của góc đối cạnh $7$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Sin bằng $\frac{7}{25}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(7,25)"####)),
                                    ("expect", Text(r####"7/25"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Sin là tỉ số cạnh đối trên cạnh huyền. Hai số đã cho chưa có ước chung lớn hơn $1$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Finding sides with trigonometric ratios"####)),
                    ("figure", Text(r####"right-triangle"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Trigonometric ratios of acute angles"####)),
        ]),
        Object(&[
            ("id", Text(r####"tron"####)),
            ("title", Text(r####"Đường tròn"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"tiep-tuyen"####)),
                    ("title", Text(r####"Tiếp tuyến của đường tròn"####)),
                    ("summary", Text(r####"Tiếp tuyến vuông góc với bán kính tại tiếp điểm. Nếu từ một điểm ngoài đường tròn kẻ một tiếp tuyến, thì bình phương độ dài tiếp tuyến bằng hiệu giữa bình phương khoảng cách tới tâm và bình phương bán kính."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đường tròn tâm $O$ bán kính $5$. Điểm $A$ cách $O$ một đoạn $13$. Tiếp tuyến kẻ từ $A$ chạm đường tròn tại $H$. Tính $AH$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tam giác $OHA$ vuông tại $H$, vì tiếp tuyến vuông góc với bán kính $OH$."####)),
                                    ("why", Text(r####"Tiếp điểm là chân của bán kính vuông góc với tiếp tuyến."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Độ dài $AH$ bằng $\sqrt{13^2-5^2}=12$."####)),
                                    ("why", Text(r####"Cạnh góc vuông còn lại lấy căn không âm của hiệu hai bình phương."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Đoạn tiếp tuyến $AH$ dài $12$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(13**2-5**2)"####)),
                                    ("expect", Text(r####"12"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tâm cách điểm ngoài một đoạn $10$, bán kính bằng $6$. Đoạn tiếp tuyến dài bao nhiêu?"####)),
                            ("answer", Text(r####"Đoạn tiếp tuyến dài $8$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(10**2-6**2)"####)),
                                    ("expect", Text(r####"8"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tam giác vuông tại tiếp điểm. Hiệu $100-36$ bằng $64$, căn không âm bằng $8$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Bán kính $9$ và đoạn tiếp tuyến $12$. Khoảng cách từ tâm đến điểm ngoài bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Khoảng cách bằng $15$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(9**2+12**2)"####)),
                                    ("expect", Text(r####"15"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Khoảng cách tới tâm là cạnh huyền của tam giác vuông tạo bởi bán kính và tiếp tuyến."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Bán kính $5$, tiếp tuyến $12$ và khoảng cách từ tâm đến điểm ngoài $13$. Hệ thức nào xác nhận góc tại tiếp điểm là góc vuông?"####)),
                            ("answer", Text(r####"Ta có $5^2+12^2=13^2$, nên góc tại tiếp điểm là góc vuông."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5**2+12**2-13**2"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bán kính và tiếp tuyến là hai cạnh góc vuông, khoảng cách tới tâm là cạnh huyền. Hiệu bằng $0$ xác nhận góc vuông."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Tangents to a circle"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"goc-noi-tiep"####)),
                    ("title", Text(r####"Góc nội tiếp và góc ở tâm"####)),
                    ("summary", Text(r####"Góc nội tiếp chắn một cung có số đo bằng nửa số đo góc ở tâm cùng chắn cung đó. Góc nội tiếp chắn nửa đường tròn là góc vuông."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Góc ở tâm chắn một cung bằng $80^\circ$. Góc nội tiếp chắn cùng cung đó bằng bao nhiêu độ?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Góc nội tiếp bằng nửa góc ở tâm cùng chắn một cung."####)),
                                    ("why", Text(r####"Đỉnh góc nội tiếp nằm trên đường tròn, đỉnh góc ở tâm là tâm."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Số đo bằng $\frac{80^\circ}{2}=40^\circ$."####)),
                                    ("why", Text(r####"Chia số đo cung, cũng là số đo góc ở tâm, cho $2$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Góc nội tiếp bằng $40^\circ$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"80/2"####)),
                                    ("expect", Text(r####"40"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Góc ở tâm bằng $120^\circ$. Góc nội tiếp cùng chắn cung đó bằng bao nhiêu độ?"####)),
                            ("answer", Text(r####"Góc nội tiếp bằng $60^\circ$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"120/2"####)),
                                    ("expect", Text(r####"60"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cùng một cung, góc nội tiếp bằng nửa góc ở tâm."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Góc nội tiếp chắn nửa đường tròn. Nửa đường tròn là cung $180^\circ$. Góc đó bằng bao nhiêu độ?"####)),
                            ("answer", Text(r####"Góc bằng $90^\circ$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"180/2"####)),
                                    ("expect", Text(r####"90"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Góc nội tiếp chắn nửa đường tròn là góc vuông. Nửa của $180^\circ$ bằng $90^\circ$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Góc nội tiếp bằng $35^\circ$. Góc ở tâm cùng chắn cung đó bằng bao nhiêu độ?"####)),
                            ("answer", Text(r####"Góc ở tâm bằng $70^\circ$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"35*2"####)),
                                    ("expect", Text(r####"70"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đảo hệ thức: góc ở tâm bằng hai lần góc nội tiếp cùng chắn một cung."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Inscribed angles and angles at the centre"####)),
                    ("figure", Text(r####"circle"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Circles"####)),
        ]),
        Object(&[
            ("id", Text(r####"khoi"####)),
            ("title", Text(r####"Hình trụ, hình nón và hình cầu"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"tru"####)),
                    ("title", Text(r####"Thể tích hình trụ"####)),
                    ("summary", Text(r####"Hình trụ bán kính đáy $r$ và chiều cao $h$ có thể tích $\pi r^2 h$. Chiều cao phải vuông góc với mặt đáy. Bán kính không phải đường kính."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hình trụ có bán kính đáy $2$ và chiều cao $3$. Thể tích bằng bao nhiêu?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Bình phương bán kính bằng $4$."####)),
                                    ("why", Text(r####"Dùng bán kính $2$, không thay đường kính $4$ vào công thức."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Thể tích bằng $\pi\cdot 4\cdot 3=12\pi$."####)),
                                    ("why", Text(r####"Nhân diện tích đáy với chiều cao. Hệ số $\pi$ giữ nguyên trong kết quả chính xác."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Thể tích bằng $12\pi$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"pi*2**2*3"####)),
                                    ("expect", Text(r####"12*pi"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hình trụ bán kính $1$ và chiều cao $5$ có thể tích bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Thể tích bằng $5\pi$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"pi*1**2*5"####)),
                                    ("expect", Text(r####"5*pi"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Diện tích đáy là $\pi$ nhân bình phương bán kính $1$. Nhân tiếp với chiều cao $5$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đường kính đáy bằng $6$. Bán kính bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Bán kính bằng $3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"6/2"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bán kính là nửa đường kính. Công thức thể tích dùng bán kính, không dùng đường kính."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình trụ bán kính $3$ và chiều cao $2$ có thể tích bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Thể tích bằng $18\pi$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"pi*3**2*2"####)),
                                    ("expect", Text(r####"18*pi"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bình phương bán kính bằng $9$. Nhân với chiều cao $2$ và với $\pi$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Volume of a cylinder"####)),
                    ("figure", Text(r####"cylinder"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"non-cau"####)),
                    ("title", Text(r####"Thể tích hình nón và hình cầu"####)),
                    ("summary", Text(r####"Hình nón có cùng bán kính đáy và cùng chiều cao với một hình trụ thì thể tích bằng một phần ba thể tích trụ đó. Hình cầu bán kính $r$ có thể tích $\frac{4}{3}\pi r^3$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hình nón có bán kính đáy $2$ và chiều cao $3$. Hình cầu có bán kính $3$. Tính hai thể tích."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Thể tích nón bằng $\frac{1}{3}\pi\cdot 4\cdot 3=4\pi$."####)),
                                    ("why", Text(r####"Lấy một phần ba tích diện tích đáy với chiều cao. Chiều cao vuông góc với đáy."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Thể tích cầu bằng $\frac{4}{3}\pi\cdot 27=36\pi$."####)),
                                    ("why", Text(r####"Lập phương bán kính trước. Hệ số $\frac{4}{3}\pi$ nhân với $27$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Nón có thể tích $4\pi$ và cầu có thể tích $36\pi$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,3)*pi*2**2*3"####)),
                                    ("expect", Text(r####"4*pi"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"Rational(4,3)*pi*3**3"####)),
                                    ("expect", Text(r####"36*pi"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hình nón bán kính đáy $3$ và chiều cao $4$ có thể tích bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Thể tích bằng $12\pi$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,3)*pi*3**2*4"####)),
                                    ("expect", Text(r####"12*pi"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Diện tích đáy là $9\pi$. Một phần ba của $9\pi\cdot 4$ bằng $12\pi$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình cầu bán kính $1$ có thể tích bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Thể tích bằng $\frac{4}{3}\pi$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(4,3)*pi*1**3"####)),
                                    ("expect", Text(r####"Rational(4,3)*pi"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Lập phương bán kính $1$ vẫn bằng $1$. Còn lại đúng hệ số của công thức."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình nón và hình trụ có cùng đáy bán kính $2$ và cùng chiều cao $3$. Thể tích nón bằng một phần mấy thể tích trụ?"####)),
                            ("answer", Text(r####"Thể tích nón bằng một phần ba thể tích trụ, tức $4\pi$ khi trụ là $12\pi$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,3)*pi*2**2*3"####)),
                                    ("expect", Text(r####"4*pi"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cùng đáy và cùng chiều cao thì nón bằng một phần ba trụ. Phép tính cho đúng thể tích nón."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Volume of a cone and a sphere"####)),
                    ("figure", Text(r####"cone"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"hinh-cau-9"####)),
                    ("title", Text(r####"Diện tích mặt cầu và diện tích xung quanh hình nón"####)),
                    ("summary", Text(r####"Hình nón bán kính đáy $r$ và đường sinh $l$ có diện tích xung quanh $\pi rl$. Mặt cầu bán kính $r$ có diện tích bằng $4\pi r^2$, gấp bốn lần diện tích hình tròn lớn."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hình nón có bán kính đáy $3$ và đường sinh $5$. Mặt cầu có bán kính $2$. Tính diện tích xung quanh hình nón và diện tích mặt cầu."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Diện tích xung quanh hình nón bằng $\pi\cdot 3\cdot 5=15\pi$."####)),
                                    ("why", Text(r####"Thay bán kính đáy $3$ và đường sinh $5$ vào công thức $\pi rl$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Diện tích mặt cầu bằng $4\pi\cdot 2^2=16\pi$."####)),
                                    ("why", Text(r####"Bình phương bán kính bằng $4$, rồi nhân với $4\pi$ được $16\pi$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Diện tích xung quanh hình nón bằng $15\pi$ và diện tích mặt cầu bằng $16\pi$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"pi*3*5"####)),
                                    ("expect", Text(r####"15*pi"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"4*pi*2**2"####)),
                                    ("expect", Text(r####"16*pi"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Mặt cầu bán kính $3$ có diện tích bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Diện tích bằng $36\pi$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"4*pi*3**2"####)),
                                    ("expect", Text(r####"36*pi"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Dùng công thức $4\pi r^2$ với bình phương bán kính bằng $9$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình nón bán kính đáy $4$, chiều cao $3$ có đường sinh $l=\sqrt{3^2+4^2}=5$. Diện tích xung quanh bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Diện tích xung quanh bằng $20\pi$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"pi*4*5"####)),
                                    ("expect", Text(r####"20*pi"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân $\pi$ với bán kính đáy $4$ và đường sinh $5$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Mặt cầu có diện tích $100\pi$. Bán kính mặt cầu bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Bán kính bằng $5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(100/4)"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia diện tích cho $4\pi$ được $r^2=25$, lấy căn không âm được $5$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình cầu bán kính $3$ có thể tích bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Thể tích bằng $36\pi$."####)),
                            ("why", Text(r####"Lấy bốn phần ba nhân $\pi$ rồi nhân lập phương bán kính. Ta tính được $\frac{4}{3}\pi\cdot 3^3=36\pi$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"4/3*pi*3**3"####)),
                                    ("expect", Text(r####"36*pi"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Surface area of a sphere and lateral area of a cone"####)),
                    ("figure", Text(r####"sphere"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Cylinders, cones and spheres"####)),
        ]),
        Object(&[
            ("id", Text(r####"tan-so"####)),
            ("title", Text(r####"Tần số tương đối"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"tan-so-tuong-doi"####)),
                    ("title", Text(r####"Tần số và tần số tương đối"####)),
                    ("summary", Text(r####"Tần số là số lần một giá trị xuất hiện. Tần số tương đối bằng tần số chia cho cỡ mẫu. Tổng các tần số bằng cỡ mẫu."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Một mẫu $20$ bạn có $4$ bạn chọn môn A. Tần số tương đối của môn A bằng bao nhiêu?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tần số là $4$ và cỡ mẫu là $20$."####)),
                                    ("why", Text(r####"Tần số đếm số bạn chọn môn A. Cỡ mẫu đếm toàn bộ bạn được hỏi."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Tần số tương đối bằng $\frac{4}{20}=\frac{1}{5}$."####)),
                                    ("why", Text(r####"Chia tần số cho cỡ mẫu rồi rút gọn. Kết quả là tần số tương đối, không phải tần số."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Tần số tương đối bằng $\frac{1}{5}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(4,20)"####)),
                                    ("expect", Text(r####"Rational(1,5)"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Mẫu $10$ số có $3$ số bằng $5$. Tần số tương đối của giá trị $5$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Tần số tương đối bằng $\frac{3}{10}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(3,10)"####)),
                                    ("expect", Text(r####"3/10"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia tần số $3$ cho cỡ mẫu $10$. Phân số này đã tối giản."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Ba nhóm có tần số $2$, $5$ và $3$. Cỡ mẫu bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Cỡ mẫu bằng $10$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2+5+3"####)),
                                    ("expect", Text(r####"10"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tổng các tần số bằng cỡ mẫu. Mẫu số của mọi tần số tương đối là số này."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tần số $4$ trên mẫu $20$ bạn. Tần số tương đối của nhóm còn lại, gồm $16$ bạn, bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Tần số tương đối bằng $\frac{4}{5}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(16,20)"####)),
                                    ("expect", Text(r####"Rational(4,5)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhóm còn lại có tần số $16$. Chia cho cỡ mẫu $20$ rồi rút gọn."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Frequency and relative frequency"####)),
                    ("figure", Text(r####"bar"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"tong-tuong-doi"####)),
                    ("title", Text(r####"Tổng các tần số tương đối"####)),
                    ("summary", Text(r####"Tổng các tần số tương đối của một bảng phân loại đủ và không chồng nhau bằng $1$. Mỗi tần số tương đối nằm trong đoạn $[0;1]$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Một mẫu chia hai nhóm với tần số tương đối $\frac{1}{5}$ và phần còn lại. Tính tần số tương đối của phần còn lại."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Hai nhóm phủ hết mẫu và không chồng nhau."####)),
                                    ("why", Text(r####"Mỗi phần tử thuộc đúng một nhóm, nên hai tần số tương đối cộng đủ $1$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Phần còn lại có tần số tương đối $1-\frac{1}{5}=\frac{4}{5}$."####)),
                                    ("why", Text(r####"Lấy $1$ trừ tần số tương đối đã biết. Kết quả vẫn không âm và không vượt quá $1$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Tần số tương đối của phần còn lại bằng $\frac{4}{5}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1-Rational(1,5)"####)),
                                    ("expect", Text(r####"Rational(4,5)"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Ba tần số tương đối là $\frac{1}{2}$, $\frac{1}{5}$ và phần còn lại. Phần còn lại bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Tần số tương đối còn lại bằng $\frac{3}{10}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1-Rational(1,2)-Rational(1,5)"####)),
                                    ("expect", Text(r####"Rational(3,10)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tổng cả bảng bằng $1$. Trừ lần lượt hai tần số tương đối đã biết."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tần số $2$, $3$ và $5$ trên mẫu $10$. Tổng ba tần số tương đối bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Tổng bằng $1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(2,10)+Rational(3,10)+Rational(5,10)"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cộng các tỉ số tần số trên cùng một cỡ mẫu. Tử cộng lại đúng bằng mẫu."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Trung bình của các giá trị đại diện $1, 2, 3$ với tần số $1, 1, 2$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Trung bình bằng $\frac{9}{4}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1*1+2*1+3*2,1+1+2)"####)),
                                    ("expect", Text(r####"Rational(9,4)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân mỗi giá trị với tần số của nó, cộng lại rồi chia cho tổng tần số."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"The sum of relative frequencies"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Relative frequency"####)),
        ]),
        Object(&[
            ("id", Text(r####"kinh-te-9"####)),
            ("title", Text(r####"Toán và kinh tế trong đời sống"####)),
            ("titleEn", Text(r####"Everyday maths and economics"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"hoa-von"####)),
                    ("title", Text(r####"Điểm hòa vốn của gian hàng"####)),
                    ("titleEn", Text(r####"A stall’s break-even point"####)),
                    ("summary", Text(r####"Hòa vốn khi doanh thu bằng tổng chi phí. Giả sử làm bao nhiêu bán hết bấy nhiêu, giá bán và chi phí mỗi sản phẩm không đổi."####)),
                    ("dataNote", Text(r####"Số liệu giả định."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tiền thuê quầy là 120 nghìn đồng. Mỗi túi bán 20 nghìn đồng và tốn 12 nghìn đồng để làm. Không có chi phí khác. Bán bao nhiêu túi thì hòa vốn?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Gọi x là số túi, ta có $20x=120+12x$."####)),
                                    ("why", Text(r####"Mỗi sản phẩm bán ra giúp bù một phần chi phí cố định bằng giá bán trừ chi phí biến đổi của sản phẩm đó."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được $120\div (20-12)=15$."####)),
                                    ("why", Text(r####"Chia tiền thuê cho phần mỗi túi đóng góp sau khi trừ chi phí làm túi."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 15 túi."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"120/(20-12)"####)),
                                    ("expect", Text(r####"15"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tiền thuê quầy là 90 nghìn đồng. Mỗi túi bán 15 nghìn đồng và tốn 10 nghìn đồng để làm. Không có chi phí khác. Bán bao nhiêu túi thì hòa vốn?"####)),
                            ("answer", Text(r####"Kết quả là 18 túi."####)),
                            ("why", Text(r####"Chia tiền thuê cho phần mỗi túi đóng góp sau khi trừ chi phí làm túi. Ta tính được $90\div (15-10)=18$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"90/(15-10)"####)),
                                    ("expect", Text(r####"18"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Chia tiền thuê cho phần mỗi túi đóng góp sau khi trừ chi phí làm túi."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(18)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tiền thuê quầy là 240 nghìn đồng. Mỗi túi bán 32 nghìn đồng và tốn 20 nghìn đồng để làm. Không có chi phí khác. Bán bao nhiêu túi thì hòa vốn?"####)),
                            ("answer", Text(r####"Kết quả là 20 túi."####)),
                            ("why", Text(r####"Chia tiền thuê cho phần mỗi túi đóng góp sau khi trừ chi phí làm túi. Ta tính được $240\div (32-20)=20$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"240/(32-20)"####)),
                                    ("expect", Text(r####"20"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Chia tiền thuê cho phần mỗi túi đóng góp sau khi trừ chi phí làm túi."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(20)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tiền thuê quầy là 375 nghìn đồng. Mỗi túi bán 40 nghìn đồng và tốn 25 nghìn đồng để làm. Không có chi phí khác. Bán bao nhiêu túi thì hòa vốn?"####)),
                            ("answer", Text(r####"Kết quả là 25 túi."####)),
                            ("why", Text(r####"Chia tiền thuê cho phần mỗi túi đóng góp sau khi trừ chi phí làm túi. Ta tính được $375\div (40-25)=25$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"375/(40-25)"####)),
                                    ("expect", Text(r####"25"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Chia tiền thuê cho phần mỗi túi đóng góp sau khi trừ chi phí làm túi."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(25)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tiền thuê quầy là 300 nghìn đồng. Mỗi chai bán 25 nghìn đồng và tốn 10 nghìn đồng để làm. Không có chi phí khác. Bán bao nhiêu chai thì hòa vốn?"####)),
                            ("answer", Text(r####"Kết quả là 20 chai."####)),
                            ("why", Text(r####"Chia tiền thuê cho phần mỗi chai đóng góp sau khi trừ chi phí làm. Ta tính được $300: (25-10)=20$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"300/(25-10)"####)),
                                    ("expect", Text(r####"20"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                ]),
                Object(&[
                    ("id", Text(r####"he-gia-ve"####)),
                    ("title", Text(r####"Hệ phương trình giá vé"####)),
                    ("titleEn", Text(r####"Ticket prices and simultaneous equations"####)),
                    ("summary", Text(r####"Hai loại vé có giá cố định. Dùng số vé và tổng tiền để tìm số vé từng loại."####)),
                    ("dataNote", Text(r####"Số liệu giả định."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Thu 160 nghìn đồng từ 10 vé. Vé thường giá 10 nghìn đồng, vé đặc biệt giá 20 nghìn đồng. Đã bán bao nhiêu vé đặc biệt?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Gọi x là số vé đặc biệt và y là số vé thường. Ta có $x+y=10$ và $20x+10y=160$."####)),
                                    ("why", Text(r####"Nếu tạm tính tất cả theo giá thấp, mỗi vé giá cao làm tổng tiền tăng đúng bằng chênh lệch hai giá."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được $(160-10\times 10)\div (20-10)=6$."####)),
                                    ("why", Text(r####"Trừ tiền giả định nếu toàn vé thường rồi chia cho chênh lệch giá vé."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 6 vé đặc biệt."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(160-10*10)/(20-10)"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Thu 90 nghìn đồng từ 6 vé. Vé thường giá 10 nghìn đồng, vé đặc biệt giá 20 nghìn đồng. Đã bán bao nhiêu vé đặc biệt?"####)),
                            ("answer", Text(r####"Kết quả là 3 vé đặc biệt."####)),
                            ("why", Text(r####"Trừ tiền giả định nếu toàn vé thường rồi chia cho chênh lệch giá vé. Ta tính được $(90-6\times 10)\div (20-10)=3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(90-6*10)/(20-10)"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Trừ tiền giả định nếu toàn vé thường rồi chia cho chênh lệch giá vé."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(3)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Thu 225 nghìn đồng từ 12 vé. Vé thường giá 15 nghìn đồng, vé đặc biệt giá 30 nghìn đồng. Đã bán bao nhiêu vé đặc biệt?"####)),
                            ("answer", Text(r####"Kết quả là 3 vé đặc biệt."####)),
                            ("why", Text(r####"Trừ tiền giả định nếu toàn vé thường rồi chia cho chênh lệch giá vé. Ta tính được $(225-12\times 15)\div (30-15)=3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(225-12*15)/(30-15)"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Trừ tiền giả định nếu toàn vé thường rồi chia cho chênh lệch giá vé."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(3)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Thu 560 nghìn đồng từ 25 vé. Vé thường giá 20 nghìn đồng, vé đặc biệt giá 35 nghìn đồng. Đã bán bao nhiêu vé đặc biệt?"####)),
                            ("answer", Text(r####"Kết quả là 4 vé đặc biệt."####)),
                            ("why", Text(r####"Trừ tiền giả định nếu toàn vé thường rồi chia cho chênh lệch giá vé. Ta tính được $(560-25\times 20)\div (35-20)=4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(560-25*20)/(35-20)"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Trừ tiền giả định nếu toàn vé thường rồi chia cho chênh lệch giá vé."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(4)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Thu 340 nghìn đồng từ 14 vé. Vé thường giá 20 nghìn đồng, vé ưu tiên giá 30 nghìn đồng. Đã bán bao nhiêu vé ưu tiên?"####)),
                            ("answer", Text(r####"Kết quả là 6 vé ưu tiên."####)),
                            ("why", Text(r####"Trừ tiền giả định nếu toàn vé thường rồi chia cho chênh lệch giá vé. Ta tính được $(340-14\cdot 20): (30-20)=6$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(340-14*20)/(30-20)"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
        ]),
    ])),
]);
