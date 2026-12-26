use super::{Node, Node::*};

pub(super) static LOP04: Node = Object(&[
    ("grade", Int(4)),
    ("band", Text(r####"tieu-hoc"####)),
    ("title", Text(r####"Số đến lớp triệu, phân số, góc, đường thẳng và biểu đồ cột."####)),
    ("titleEn", Text(r####"Numbers into the millions, fractions, angles, lines and bar charts."####)),
    ("chapters", List(&[
        Object(&[
            ("id", Text(r####"lop-trieu"####)),
            ("title", Text(r####"Số đến lớp triệu"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"doc-trieu"####)),
                    ("title", Text(r####"Đọc số có lớp triệu"####)),
                    ("summary", Text(r####"Lớp triệu gồm hàng trăm triệu, chục triệu và triệu. Số $2\,345\,678$ có $2$ ở lớp triệu."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Viết số gồm $2$ triệu, $345$ nghìn và $678$ đơn vị."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Hai triệu là $2\,000\,000$, ba trăm bốn mươi lăm nghìn là $345\,000$."####)),
                                    ("why", Text(r####"Lớp triệu đứng trước lớp nghìn. Mỗi lớp có ba hàng."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Cộng $2\,000\,000+345\,000+678=2\,345\,678$."####)),
                                    ("why", Text(r####"Ghép lớp triệu, lớp nghìn và lớp đơn vị."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Số cần viết là $2\,345\,678$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*1000000+345*1000+678"####)),
                                    ("expect", Text(r####"2345678"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Bốn triệu bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Bốn triệu bằng $4\,000\,000$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"4*1000000"####)),
                                    ("expect", Text(r####"4000000"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mỗi triệu là $1\,000\,000$. Bốn lần số đó nằm trong lớp triệu."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Số nào lớn hơn, $3\,000\,000$ hay $999\,999$?"####)),
                            ("answer", Text(r####"Số $3\,000\,000$ lớn hơn."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3000000-999999"####)),
                                    ("expect", Text(r####"2000001"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Số có lớp triệu lớn hơn số chỉ tới lớp nghìn."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $1\,000\,000+20\,000$."####)),
                            ("answer", Text(r####"Tổng bằng $1\,020\,000$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1000000+20000"####)),
                                    ("expect", Text(r####"1020000"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Một triệu thêm hai mươi nghìn. Hàng triệu vẫn là $1$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cộng thêm $1$ vào số lớn nhất có sáu chữ số thì được số nào?"####)),
                            ("answer", Text(r####"Được số $1\,000\,000$, tức một triệu."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"999999+1"####)),
                                    ("expect", Text(r####"1000000"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Số lớn nhất có sáu chữ số là $999\,999$. Thêm $1$ thì nhảy sang hàng đầu tiên của lớp triệu."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cho các số có lớp triệu. Xét tính đúng sai của từng ý."####)),
                            ("answer", Text(r####"Ý a đúng, ý b sai, ý c sai, ý d đúng."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3*1000000+40*1000+5"####)),
                                    ("expect", Text(r####"3040005"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"8*1000000+300*1000"####)),
                                    ("expect", Text(r####"8300000"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"9999999+1"####)),
                                    ("expect", Text(r####"10000000"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Số $3\,040\,005$ đọc đúng như ý a. Số $5\,200\,000$ có chữ số $5$ ở hàng triệu chứ không phải hàng chục triệu. Tám triệu ba trăm nghìn là $8\,300\,000$, còn $8\,030\,000$ là tám triệu không trăm ba mươi nghìn. Cộng $1$ vào $9\,999\,999$ thì được $10\,000\,000$."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"truefalse"####)),
                                ("statements", List(&[
                                    Text(r####"Số $3\,040\,005$ đọc là ba triệu không trăm bốn mươi nghìn không trăm linh năm."####),
                                    Text(r####"Chữ số $5$ trong số $5\,200\,000$ thuộc hàng chục triệu."####),
                                    Text(r####"Số tám triệu ba trăm nghìn viết là $8\,030\,000$."####),
                                    Text(r####"Cộng $1$ vào $9\,999\,999$ được $10\,000\,000$, tức mười triệu."####),
                                ])),
                                ("truth", List(&[
                                    Bool(true),
                                    Bool(false),
                                    Bool(false),
                                    Bool(true),
                                ])),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Reading numbers in the millions"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"so-sanh-trieu"####)),
                    ("title", Text(r####"So sánh số trong phạm vi lớp triệu"####)),
                    ("summary", Text(r####"So sánh từ lớp triệu sang lớp nghìn, rồi đến lớp đơn vị. Lớp đầu tiên khác nhau quyết định số nào lớn hơn."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"So sánh $2\,450\,000$ và $2\,399\,000$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Cả hai số có $2$ triệu."####)),
                                    ("why", Text(r####"Lớp triệu bằng nhau thì xét tiếp lớp nghìn."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Lớp nghìn của số thứ nhất là $450$, của số thứ hai là $399$, nên số thứ nhất lớn hơn."####)),
                                    ("why", Text(r####"Hàng trăm nghìn $4$ lớn hơn hàng trăm nghìn $3$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Số $2\,450\,000$ lớn hơn số $2\,399\,000$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2450000-2399000"####)),
                                    ("expect", Text(r####"51000"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Số nào lớn hơn, $5\,000\,000$ hay $4\,999\,999$?"####)),
                            ("answer", Text(r####"Số $5\,000\,000$ lớn hơn."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5000000-4999999"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Năm triệu đứng ngay sau $4\,999\,999$, nên lớn hơn đúng $1$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"So sánh $1\,200\,000$ và $1\,200\,500$."####)),
                            ("answer", Text(r####"Số $1\,200\,500$ lớn hơn."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1200500-1200000"####)),
                                    ("expect", Text(r####"500"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai lớp triệu và lớp nghìn giống nhau. Lớp đơn vị $500$ lớn hơn $0$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Sắp $30\,000$ và $3\,000\,000$. Số nhỏ hơn là số nào?"####)),
                            ("answer", Text(r####"Số nhỏ hơn là $30\,000$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3000000/30000"####)),
                                    ("expect", Text(r####"100"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Ba mươi nghìn thuộc lớp nghìn. Ba triệu thuộc lớp triệu và lớn hơn đúng một trăm lần."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Ba số $2\,100\,000$, $2\,010\,000$ và $2\,001\,000$. Số nào đứng ở giữa khi xếp từ bé đến lớn?"####)),
                            ("answer", Text(r####"Số đứng giữa là $2\,010\,000$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Max(Min(2100000,2010000),Min(Max(2100000,2010000),2001000))"####)),
                                    ("expect", Text(r####"2010000"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cả ba số đều có $2$ triệu. Ở lớp nghìn, $001<010<100$ nên thứ tự từ bé đến lớn là $2\,001\,000$, $2\,010\,000$, $2\,100\,000$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"So sánh các số trong phạm vi lớp triệu. Xét tính đúng sai của từng ý."####)),
                            ("answer", Text(r####"Ý a đúng, ý b sai, ý c đúng, ý d sai."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5000000-4999999"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"2300000-2030000"####)),
                                    ("expect", Text(r####"270000"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"1200500-1200050"####)),
                                    ("expect", Text(r####"450"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"1000000-999999"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Số $4\,999\,999$ kém $5\,000\,000$ đúng $1$ đơn vị. Hai số $2\,300\,000$ và $2\,030\,000$ cùng có $2$ triệu nhưng $300$ nghìn lớn hơn $30$ nghìn, nên số thứ nhất lớn hơn. Số $1\,200\,500$ có $500$ ở lớp đơn vị, lớn hơn $50$. Số $999\,999$ chưa tới lớp triệu nên bé hơn $1\,000\,000$, dù có nhiều chữ số $9$."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"truefalse"####)),
                                ("statements", List(&[
                                    Text(r####"Số $4\,999\,999$ bé hơn số $5\,000\,000$."####),
                                    Text(r####"Trong hai số $2\,300\,000$ và $2\,030\,000$, số $2\,030\,000$ lớn hơn."####),
                                    Text(r####"Số $1\,200\,500$ lớn hơn số $1\,200\,050$."####),
                                    Text(r####"Số $999\,999$ lớn hơn số $1\,000\,000$ vì có nhiều chữ số $9$ hơn."####),
                                ])),
                                ("truth", List(&[
                                    Bool(true),
                                    Bool(false),
                                    Bool(true),
                                    Bool(false),
                                ])),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Comparing numbers in the millions"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Numbers into the millions"####)),
        ]),
        Object(&[
            ("id", Text(r####"phan-so"####)),
            ("title", Text(r####"Phân số"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"phan-bang"####)),
                    ("title", Text(r####"Phân số bằng nhau"####)),
                    ("summary", Text(r####"Hai phân số bằng nhau khi nhân tử và mẫu của phân số này với cùng một số khác $0$ thì được phân số kia."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Chứng tỏ $\frac{1}{2}=\frac{2}{4}$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Nhân tử và mẫu của $\frac{1}{2}$ với $2$."####)),
                                    ("why", Text(r####"Nhân tử và mẫu với cùng một số khác $0$ thì giá trị phân số không đổi."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Được $\frac{2}{4}$, nên hai phân số bằng nhau."####)),
                                    ("why", Text(r####"Hiệu hai phân số bằng $0$ khi chúng biểu diễn cùng một số."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Hai phân số bằng nhau."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,2)-Rational(2,4)"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Phân số $\frac{1}{3}$ có bằng $\frac{2}{6}$ không?"####)),
                            ("answer", Text(r####"Có, hai phân số bằng nhau."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,3)-Rational(2,6)"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân tử và mẫu của phân số thứ nhất với $2$ được phân số thứ hai."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Rút gọn $\frac{4}{10}$."####)),
                            ("answer", Text(r####"Phân số tối giản là $\frac{2}{5}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(4,10)"####)),
                                    ("expect", Text(r####"Rational(2,5)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia tử và mẫu cho ước chung $2$. Giá trị phân số không đổi."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"reducedFraction"####)),
                                ("numerator", Int(2)),
                                ("denominator", Int(5)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hai phân số $\frac{3}{5}$ và $\frac{6}{10}$ có bằng nhau không?"####)),
                            ("answer", Text(r####"Có."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(3,5)-Rational(6,10)"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân tử và mẫu của $\frac{3}{5}$ với $2$ được $\frac{6}{10}$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tìm số $x$ để $\frac{5}{9}=\frac{x}{36}$."####)),
                            ("answer", Text(r####"Giá trị $x$ bằng $20$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(5,9)*36"####)),
                                    ("expect", Text(r####"20"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mẫu $9$ nhân $4$ được $36$, nên tử $5$ cũng nhân $4$: $5\times 4=20$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cho các cặp phân số. Xét tính đúng sai của từng ý."####)),
                            ("answer", Text(r####"Ý a đúng, ý b sai, ý c sai, ý d đúng."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(2,3)*12"####)),
                                    ("expect", Text(r####"8"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"Rational(3,5)*15"####)),
                                    ("expect", Text(r####"9"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"Rational(12,18)"####)),
                                    ("expect", Text(r####"Rational(2,3)"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"Rational(5,7)*21"####)),
                                    ("expect", Text(r####"15"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân tử và mẫu của $\frac{2}{3}$ với $4$ thì được $\frac{8}{12}$. Với $\frac{3}{5}$, mẫu nhân $3$ để được $15$ thì tử cũng phải nhân $3$ thành $9$, không phải $6$. Chia cả tử và mẫu của $\frac{12}{18}$ cho $6$ được $\frac{2}{3}$. Mẫu $7$ nhân $3$ thành $21$ nên $x=5\times 3=15$."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"truefalse"####)),
                                ("statements", List(&[
                                    Text(r####"$\frac{2}{3}=\frac{8}{12}$."####),
                                    Text(r####"$\frac{3}{5}=\frac{6}{15}$."####),
                                    Text(r####"Rút gọn $\frac{12}{18}$ được $\frac{3}{4}$."####),
                                    Text(r####"Nếu $\frac{5}{7}=\frac{x}{21}$ thì $x=15$."####),
                                ])),
                                ("truth", List(&[
                                    Bool(true),
                                    Bool(false),
                                    Bool(false),
                                    Bool(true),
                                ])),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Equivalent fractions"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"so-sanh-phan-4"####)),
                    ("title", Text(r####"So sánh và chia phân số"####)),
                    ("summary", Text(r####"Hai phân số dương cùng mẫu thì phân số có tử lớn hơn là phân số lớn hơn. Chia cho một phân số khác $0$ là nhân với phân số đảo."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"So sánh $\frac{3}{7}$ với $\frac{5}{7}$, rồi tính $\frac{3}{4}:\frac{1}{2}$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Cùng mẫu $7$ và $3<5$, nên $\frac{3}{7}<\frac{5}{7}$."####)),
                                    ("why", Text(r####"Mẫu dương và bằng nhau thì chỉ so sánh tử."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Phép chia bằng $\frac{3}{4}\times\frac{2}{1}=\frac{3}{2}$."####)),
                                    ("why", Text(r####"Phân số đảo của $\frac{1}{2}$ là $\frac{2}{1}$. Nhân tử với tử và mẫu với mẫu."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Phân số $\frac{3}{7}$ bé hơn $\frac{5}{7}$, và thương bằng $\frac{3}{2}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(5,7)-Rational(3,7)"####)),
                                    ("expect", Text(r####"Rational(2,7)"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"Rational(3,4)/Rational(1,2)"####)),
                                    ("expect", Text(r####"Rational(3,2)"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"So sánh $\frac{1}{2}$ và $\frac{1}{3}$."####)),
                            ("answer", Text(r####"Phân số $\frac{1}{2}$ lớn hơn."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,2)-Rational(1,3)"####)),
                                    ("expect", Text(r####"Rational(1,6)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Quy đồng mẫu $6$ được $\frac{3}{6}$ và $\frac{2}{6}$. Tử lớn hơn thì phân số lớn hơn."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $\frac{2}{3}:\frac{4}{5}$."####)),
                            ("answer", Text(r####"Thương bằng $\frac{5}{6}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(2,3)/Rational(4,5)"####)),
                                    ("expect", Text(r####"Rational(5,6)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân $\frac{2}{3}$ với phân số đảo $\frac{5}{4}$, rồi rút gọn."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $\frac{2}{8}+\frac{1}{8}$."####)),
                            ("answer", Text(r####"Tổng bằng $\frac{3}{8}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(2,8)+Rational(1,8)"####)),
                                    ("expect", Text(r####"Rational(3,8)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cùng mẫu thì cộng tử và giữ mẫu. Đây là phép cộng, không phải phép nhân."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Có $\frac{3}{4}$ lít nước chia đều vào các cốc, mỗi cốc đựng $\frac{1}{8}$ lít. Được bao nhiêu cốc?"####)),
                            ("answer", Text(r####"Được $6$ cốc."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(3,4)/Rational(1,8)"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Số cốc là $\frac{3}{4}:\frac{1}{8}=\frac{3}{4}\times 8=6$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"So sánh và chia các phân số. Xét tính đúng sai của từng ý."####)),
                            ("answer", Text(r####"Ý a sai, ý b đúng, ý c đúng, ý d sai."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(5,7)-Rational(3,7)"####)),
                                    ("expect", Text(r####"Rational(2,7)"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"Rational(1,3)-Rational(1,4)"####)),
                                    ("expect", Text(r####"Rational(1,12)"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"Rational(3,4)/Rational(1,2)"####)),
                                    ("expect", Text(r####"Rational(3,2)"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"Rational(2,3)/Rational(1,6)"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai phân số cùng mẫu $7$ thì tử bé hơn là phân số bé hơn, nên $\frac{3}{7}<\frac{5}{7}$. Cùng tử $1$ thì mẫu càng lớn phân số càng bé, nên $\frac{1}{4}<\frac{1}{3}$. Chia cho $\frac{1}{2}$ là nhân với $2$ nên $\frac{3}{4}:\frac{1}{2}=\frac{3}{2}$. Số chai là $\frac{2}{3}:\frac{1}{6}=4$ chứ không phải $3$."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"truefalse"####)),
                                ("statements", List(&[
                                    Text(r####"$\frac{3}{7}>\frac{5}{7}$."####),
                                    Text(r####"$\frac{1}{4}<\frac{1}{3}$."####),
                                    Text(r####"$\frac{3}{4}:\frac{1}{2}=\frac{3}{2}$."####),
                                    Text(r####"Có $\frac{2}{3}$ lít nước rót vào các chai, mỗi chai $\frac{1}{6}$ lít, thì được $3$ chai."####),
                                ])),
                                ("truth", List(&[
                                    Bool(false),
                                    Bool(true),
                                    Bool(true),
                                    Bool(false),
                                ])),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Comparing and dividing fractions"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Fractions"####)),
        ]),
        Object(&[
            ("id", Text(r####"goc-duong"####)),
            ("title", Text(r####"Góc và hai đường thẳng"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"goc-4"####)),
                    ("title", Text(r####"Góc nhọn, góc tù, góc bẹt và đo góc"####)),
                    ("summary", Text(r####"Góc nhọn nhỏ hơn $90^\circ$. Góc vuông bằng $90^\circ$. Góc tù lớn hơn $90^\circ$ và nhỏ hơn $180^\circ$. Góc bẹt bằng $180^\circ$. Đơn vị đo góc là độ."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Góc $40^\circ$ và góc $120^\circ$ là góc gì?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Góc $40^\circ$ nhỏ hơn $90^\circ$, nên là góc nhọn."####)),
                                    ("why", Text(r####"So sánh số đo với góc vuông."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Góc $120^\circ$ lớn hơn $90^\circ$ và nhỏ hơn $180^\circ$, nên là góc tù."####)),
                                    ("why", Text(r####"Góc chưa tới góc bẹt thì chưa thành một góc bẹt."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Góc $40^\circ$ là góc nhọn và góc $120^\circ$ là góc tù."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"90-40"####)),
                                    ("expect", Text(r####"50"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"120-90"####)),
                                    ("expect", Text(r####"30"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Góc bẹt bằng bao nhiêu độ?"####)),
                            ("answer", Text(r####"Góc bẹt bằng $180^\circ$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"90+90"####)),
                                    ("expect", Text(r####"180"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai góc vuông kề nhau trên một đường thẳng tạo thành góc bẹt."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Góc $180^\circ$ là góc gì?"####)),
                            ("answer", Text(r####"Đó là góc bẹt."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"180-90"####)),
                                    ("expect", Text(r####"90"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Số đo $180$ lớn hơn góc vuông đúng $90$ độ và đúng bằng góc bẹt."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Dùng thước đo góc, một góc vuông là bao nhiêu độ?"####)),
                            ("answer", Text(r####"Góc vuông là $90^\circ$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"180/2"####)),
                                    ("expect", Text(r####"90"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Góc vuông là nửa góc bẹt. Thước đo góc ghi vạch $90$ tại góc này."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một góc bẹt được chia thành hai góc, trong đó một góc bằng $110^\circ$. Góc còn lại bằng bao nhiêu độ?"####)),
                            ("answer", Text(r####"Góc còn lại bằng $70^\circ$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"180-110"####)),
                                    ("expect", Text(r####"70"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Góc bẹt bằng $180^\circ$, nên góc còn lại là $180^\circ-110^\circ=70^\circ$, và đó là góc nhọn."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Về các loại góc. Xét tính đúng sai của từng ý."####)),
                            ("answer", Text(r####"Ý a sai, ý b đúng, ý c sai, ý d đúng."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"100-90"####)),
                                    ("expect", Text(r####"10"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"180-65"####)),
                                    ("expect", Text(r####"115"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"150-90"####)),
                                    ("expect", Text(r####"60"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Góc nhọn nhỏ hơn $90^\circ$ nên góc $100^\circ$ là góc tù. Góc tù nằm giữa $90^\circ$ và $180^\circ$. Hai góc ghép thành góc bẹt có tổng $180^\circ$, nên góc còn lại là $180^\circ-65^\circ=115^\circ$ chứ không phải $90^\circ-65^\circ=25^\circ$. Góc $150^\circ$ nằm giữa $90^\circ$ và $180^\circ$ nên là góc tù."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"truefalse"####)),
                                ("statements", List(&[
                                    Text(r####"Góc $100^\circ$ là góc nhọn."####),
                                    Text(r####"Góc lớn hơn $90^\circ$ và nhỏ hơn $180^\circ$ là góc tù."####),
                                    Text(r####"Một góc bẹt được chia thành hai góc, một góc là $65^\circ$ thì góc còn lại là $25^\circ$."####),
                                    Text(r####"Góc $150^\circ$ là góc tù."####),
                                ])),
                                ("truth", List(&[
                                    Bool(false),
                                    Bool(true),
                                    Bool(false),
                                    Bool(true),
                                ])),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Acute, obtuse and straight angles; measuring angles"####)),
                    ("figure", Text(r####"angle"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"vuong-song"####)),
                    ("title", Text(r####"Hai đường thẳng vuông góc và song song"####)),
                    ("summary", Text(r####"Hai đường thẳng vuông góc cắt nhau tạo góc $90^\circ$. Hai đường thẳng song song không cắt nhau. Hình bình hành có hai cặp cạnh đối song song và bằng nhau. Bài này tính chu vi từ các cạnh đối, không tính diện tích."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hình bình hành có hai cạnh kề dài $6$ xentimét và $4$ xentimét. Chu vi bằng bao nhiêu?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Cạnh đối của cạnh $6$ cũng dài $6$, cạnh đối của cạnh $4$ cũng dài $4$."####)),
                                    ("why", Text(r####"Hình bình hành có các cặp cạnh đối bằng nhau và song song."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Chu vi bằng $(6+4)\times 2=20$ xentimét."####)),
                                    ("why", Text(r####"Đi một vòng qua hai cặp cạnh. Không dùng công thức diện tích."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Chu vi bằng $20$ xentimét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(6+4)*2"####)),
                                    ("expect", Text(r####"20"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hai đường thẳng vuông góc tạo góc bao nhiêu độ?"####)),
                            ("answer", Text(r####"Góc đó bằng $90^\circ$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"180/2"####)),
                                    ("expect", Text(r####"90"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Góc vuông là nửa góc bẹt. Êke dùng để vẽ góc này."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình bình hành cạnh $5$ và $3$ có chu vi bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Chu vi bằng $16$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(5+3)*2"####)),
                                    ("expect", Text(r####"16"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai cặp cạnh đối bằng nhau. Chu vi là hai lần tổng hai cạnh kề."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một đường thẳng vuông góc với cả hai đường song song. Tổng hai góc vuông đó bằng bao nhiêu độ?"####)),
                            ("answer", Text(r####"Tổng bằng $180^\circ$, vì mỗi góc là $90^\circ$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"90+90"####)),
                                    ("expect", Text(r####"180"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đường vuông góc với một trong hai đường song song thì vuông góc với đường còn lại. Hai góc vuông cộng thành góc bẹt."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình bình hành có chu vi $30$ cm và một cạnh dài $9$ cm. Cạnh liền kề với nó dài bao nhiêu xăng-ti-mét?"####)),
                            ("answer", Text(r####"Cạnh liền kề dài $6$ xăng-ti-mét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"30/2-9"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nửa chu vi là $30:2=15$ cm, nên cạnh liền kề dài $15-9=6$ cm."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Về đường thẳng và hình bình hành. Xét tính đúng sai của từng ý."####)),
                            ("answer", Text(r####"Ý a đúng, ý b sai, ý c đúng, ý d sai."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*(7+4)"####)),
                                    ("expect", Text(r####"22"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"40/2-12"####)),
                                    ("expect", Text(r####"8"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai đường thẳng vuông góc tạo bốn góc vuông. Hai đường thẳng song song không có điểm chung. Chu vi hình bình hành là $2\times(7+4)=22$ cm. Nửa chu vi là $20$ cm nên cạnh liền kề dài $20-12=8$ cm, không phải $28$ cm."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"truefalse"####)),
                                ("statements", List(&[
                                    Text(r####"Hai đường thẳng vuông góc cắt nhau tạo thành bốn góc vuông."####),
                                    Text(r####"Hai đường thẳng song song thì cắt nhau tại một điểm."####),
                                    Text(r####"Hình bình hành có hai cạnh liền kề dài $7$ cm và $4$ cm thì chu vi bằng $22$ cm."####),
                                    Text(r####"Hình bình hành có chu vi $40$ cm và một cạnh dài $12$ cm thì cạnh liền kề dài $28$ cm."####),
                                ])),
                                ("truth", List(&[
                                    Bool(true),
                                    Bool(false),
                                    Bool(true),
                                    Bool(false),
                                ])),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Perpendicular and parallel lines"####)),
                    ("figure", Text(r####"parallel-lines"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Angles and pairs of lines"####)),
        ]),
        Object(&[
            ("id", Text(r####"thong-ke-4"####)),
            ("title", Text(r####"Trung bình cộng và biểu đồ cột"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"trung-binh-4"####)),
                    ("title", Text(r####"Trung bình cộng"####)),
                    ("summary", Text(r####"Trung bình cộng của vài số là tổng các số đó chia cho số các số. Mỗi số được cộng một lần."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Điểm bốn bài là $6, 7, 7, 8$. Trung bình cộng bằng bao nhiêu?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tổng bằng $6+7+7+8=28$."####)),
                                    ("why", Text(r####"Hai bài điểm $7$ đều được cộng."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Trung bình bằng $28:4=7$."####)),
                                    ("why", Text(r####"Chia tổng cho bốn bài, không chia cho số điểm khác nhau."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Trung bình cộng bằng $7$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(6+7+7+8,4)"####)),
                                    ("expect", Text(r####"7"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Trung bình cộng của $4, 6, 8$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Trung bình bằng $6$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(4+6+8,3)"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tổng ba số là $18$. Chia cho ba số được $6$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Ba số có tổng $15$. Trung bình cộng bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Trung bình bằng $5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(15,3)"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia tổng cho số các số. Ở đây có đúng ba số."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Trung bình cộng của $2$ và $8$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Trung bình bằng $5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(2+8,2)"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tổng hai số là $10$. Chia cho $2$ được $5$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Trung bình cộng của ba số bằng $12$. Hai trong ba số đó là $10$ và $15$. Số còn lại bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Số còn lại bằng $11$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3*12-(10+15)"####)),
                                    ("expect", Text(r####"11"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tổng ba số là $12\times 3=36$. Số còn lại là $36-10-15=11$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Về trung bình cộng. Xét tính đúng sai của từng ý."####)),
                            ("answer", Text(r####"Ý a sai, ý b đúng, ý c đúng, ý d sai."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(3+5+7)/3"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"(2+10)/2"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"8*3"####)),
                                    ("expect", Text(r####"24"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"9*2-5"####)),
                                    ("expect", Text(r####"13"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tổng $3+5+7=15$, chia cho $3$ số thì trung bình cộng là $5$, không phải $15$. Trung bình cộng của $2$ và $10$ là $(2+10):2=6$. Tổng ba số bằng $8\times 3=24$. Hai số có tổng $9\times 2=18$ nên số kia là $18-5=13$, không phải $4$."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"truefalse"####)),
                                ("statements", List(&[
                                    Text(r####"Trung bình cộng của $3;\ 5;\ 7$ bằng $15$."####),
                                    Text(r####"Trung bình cộng của $2$ và $10$ bằng $6$."####),
                                    Text(r####"Ba số có trung bình cộng bằng $8$ thì tổng ba số đó bằng $24$."####),
                                    Text(r####"Hai số có trung bình cộng bằng $9$, một số là $5$ thì số kia là $4$."####),
                                ])),
                                ("truth", List(&[
                                    Bool(false),
                                    Bool(true),
                                    Bool(true),
                                    Bool(false),
                                ])),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Finding the average"####)),
                    ("figure", Text(r####"bar"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"bieu-do-cot-4"####)),
                    ("title", Text(r####"Biểu đồ cột"####)),
                    ("summary", Text(r####"Trên biểu đồ cột, chiều cao mỗi cột là số liệu của nhóm đó. Cột cao nhất là nhóm có số liệu lớn nhất."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Ba cột cao $2$, $5$ và $3$. Cột nào cao nhất, và tổng ba cột bằng bao nhiêu?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Cột cao nhất có độ cao $5$."####)),
                                    ("why", Text(r####"So sánh ba số liệu đọc trên biểu đồ."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Tổng bằng $2+5+3=10$."####)),
                                    ("why", Text(r####"Cộng đủ ba cột khi cần cả nhóm số liệu."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Cột cao nhất là cột $5$ và tổng bằng $10$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Max(2,5,3)"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"2+5+3"####)),
                                    ("expect", Text(r####"10"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Biểu đồ có các cột $4, 4, 1$. Có một cột cao nhất duy nhất không?"####)),
                            ("answer", Text(r####"Không. Hai cột cùng cao $4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Max(4,4,1)"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Giá trị lớn nhất xuất hiện hai lần, nên không có một cột cao nhất duy nhất."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cột $8$ cao hơn cột $3$ bao nhiêu đơn vị?"####)),
                            ("answer", Text(r####"Cao hơn $5$ đơn vị."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"8-3"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hiệu hai độ cao là phần cột này nhô hơn cột kia."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Ba cột $1, 2, 3$ có tổng bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Tổng bằng $6$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1+2+3"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cộng các số đọc được trên biểu đồ cột."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Biểu đồ có bốn cột cao $12$, $7$, $9$ và $4$ đơn vị. Cột cao nhất cao hơn cột thấp nhất bao nhiêu đơn vị?"####)),
                            ("answer", Text(r####"Cao hơn $8$ đơn vị."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Max(12,7,9,4)-Min(12,7,9,4)"####)),
                                    ("expect", Text(r####"8"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cột cao nhất là $12$, cột thấp nhất là $4$. Hiệu hai cột là $12-4=8$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đọc số liệu từ biểu đồ cột. Xét tính đúng sai của từng ý."####)),
                            ("answer", Text(r####"Ý a đúng, ý b sai, ý c đúng, ý d sai."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"9-5"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"3+7+2"####)),
                                    ("expect", Text(r####"12"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"15-9"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"Max(8,8,3)"####)),
                                    ("expect", Text(r####"8"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cột cao nhất $9$ trừ cột thấp nhất $5$ bằng $4$. Tổng $3+7+2=12$ chứ không phải $11$. Hiệu $15-9=6$. Hai cột cùng cao $8$ nên có hai cột cao nhất, không phải một."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"truefalse"####)),
                                ("statements", List(&[
                                    Text(r####"Biểu đồ có ba cột cao $5;\ 9;\ 6$ đơn vị thì cột cao nhất cao hơn cột thấp nhất $4$ đơn vị."####),
                                    Text(r####"Ba cột cao $3;\ 7;\ 2$ đơn vị có tổng chiều cao bằng $11$ đơn vị."####),
                                    Text(r####"Cột cao $15$ đơn vị cao hơn cột cao $9$ đơn vị là $6$ đơn vị."####),
                                    Text(r####"Biểu đồ có ba cột cao $8;\ 8;\ 3$ đơn vị thì chỉ có đúng một cột cao nhất."####),
                                ])),
                                ("truth", List(&[
                                    Bool(true),
                                    Bool(false),
                                    Bool(true),
                                    Bool(false),
                                ])),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Bar charts"####)),
                    ("figure", Text(r####"bar"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"hoc-may-4"####)),
                    ("title", Text(r####"Tìm tâm của một nhóm"####)),
                    ("titleEn", Text(r####"Finding a cluster centre"####)),
                    ("summary", Text(r####"Trong K-means, mỗi nhóm có một tâm. Trên trục số, tâm mới là trung bình cộng các vị trí trong nhóm."####)),
                    ("dataNote", Text(r####"Thử trên mô phỏng với bộ số riêng. Tiến một vòng và theo dõi tâm nào di chuyển."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Một nhóm có ba điểm ở 2, 4, 9. Tâm mới ở số nào?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tổng vị trí là 2 + 4 + 9 = 15."####)),
                                    ("why", Text(r####"Cộng cả ba vị trí trong cùng nhóm."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được (2+4+9) ÷ 3 = 5."####)),
                                    ("why", Text(r####"Chia tổng cho đúng số điểm đã cộng."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 5."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(2+4+9)/3"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Một nhóm có ba điểm ở 1, 3, 5. Tâm mới ở số nào?"####)),
                            ("answer", Text(r####"Kết quả là 3."####)),
                            ("why", Text(r####"Chia tổng cho đúng số điểm đã cộng. Ta tính được (1+3+5) ÷ 3 = 3."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(1+3+5)/3"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Cộng cả ba vị trí trong cùng nhóm."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(3)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một nhóm có ba điểm ở 4, 7, 13. Tâm mới ở số nào?"####)),
                            ("answer", Text(r####"Kết quả là 8."####)),
                            ("why", Text(r####"Chia tổng cho đúng số điểm đã cộng. Ta tính được (4+7+13) ÷ 3 = 8."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(4+7+13)/3"####)),
                                    ("expect", Text(r####"8"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Cộng cả ba vị trí trong cùng nhóm."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(8)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một nhóm có ba điểm ở 6, 6, 15. Tâm mới ở số nào?"####)),
                            ("answer", Text(r####"Kết quả là 9."####)),
                            ("why", Text(r####"Chia tổng cho đúng số điểm đã cộng. Ta tính được (6+6+15) ÷ 3 = 9."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(6+6+15)/3"####)),
                                    ("expect", Text(r####"9"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Cộng cả ba vị trí trong cùng nhóm."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(9)),
                            ])),
                        ]),
                    ])),
                ]),
                Object(&[
                    ("id", Text(r####"hoc-may-tiep-4"####)),
                    ("title", Text(r####"Tâm cụm dịch đi đâu?"####)),
                    ("titleEn", Text(r####"Updating a cluster centre"####)),
                    ("summary", Text(r####"Biết trung bình và số điểm, ta tìm lại tổng cũ. Khi thêm một điểm vào cụm, cả tổng và số điểm đều thay đổi."####)),
                    ("dataNote", Text(r####"Thử trên mô phỏng với bộ số riêng. So sánh hai vòng đầu và tìm tâm dịch chuyển nhiều hơn."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Ba điểm trên trục số có trung bình 4. Thêm điểm 12 vào nhóm. Tâm mới ở số nào?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tổng cũ bằng 3 × 4 = 12. Tổng mới bằng 24."####)),
                                    ("why", Text(r####"Nhân trung bình cũ với 3 để lấy tổng cũ."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được (3 × 4+12) ÷ 4 = 6."####)),
                                    ("why", Text(r####"Chia tổng mới cho 4 vì bốn điểm có vai trò ngang nhau."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 6."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(3*4+12)/4"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Ba điểm trên trục số có trung bình 6. Thêm điểm 6 vào nhóm. Tâm mới ở số nào?"####)),
                            ("answer", Text(r####"Kết quả là 6."####)),
                            ("why", Text(r####"Chia tổng mới cho 4 vì bốn điểm có vai trò ngang nhau. Ta tính được (3 × 6+6) ÷ 4 = 6."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(3*6+6)/4"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Nhân trung bình cũ với 3 để lấy tổng cũ."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(6)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Ba điểm trên trục số có trung bình 8. Thêm điểm 4 vào nhóm. Tâm mới ở số nào?"####)),
                            ("answer", Text(r####"Kết quả là 7."####)),
                            ("why", Text(r####"Chia tổng mới cho 4 vì bốn điểm có vai trò ngang nhau. Ta tính được (3 × 8+4) ÷ 4 = 7."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(3*8+4)/4"####)),
                                    ("expect", Text(r####"7"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Nhân trung bình cũ với 3 để lấy tổng cũ."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(7)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Ba điểm trên trục số có trung bình 13. Thêm điểm 1 vào nhóm. Tâm mới ở số nào?"####)),
                            ("answer", Text(r####"Kết quả là 10."####)),
                            ("why", Text(r####"Chia tổng mới cho 4 vì bốn điểm có vai trò ngang nhau. Ta tính được (3 × 13+1) ÷ 4 = 10."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(3*13+1)/4"####)),
                                    ("expect", Text(r####"10"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Nhân trung bình cũ với 3 để lấy tổng cũ."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(10)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text(r####"Averages and bar charts"####)),
        ]),
        Object(&[
            ("id", Text(r####"kinh-te-4"####)),
            ("title", Text(r####"Toán và kinh tế trong đời sống"####)),
            ("titleEn", Text(r####"Everyday maths and economics"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"chia-quy"####)),
                    ("title", Text(r####"Chia quỹ lớp theo phân số"####)),
                    ("titleEn", Text(r####"Dividing a class fund"####)),
                    ("summary", Text(r####"Muốn dành một phần quỹ cho sách, chia quỹ thành các phần bằng nhau theo mẫu số rồi lấy số phần bằng tử số."####)),
                    ("dataNote", Text(r####"Số liệu giả định."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Quỹ có 120 nghìn đồng. Chia đều thành 4 phần và dành 3 phần mua sách. Tiền sách là bao nhiêu nghìn đồng?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Mỗi phần có 30 nghìn đồng."####)),
                                    ("why", Text(r####"Mẫu số cho biết số phần bằng nhau của cả quỹ. Tử số đếm số phần được chọn."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được $120\div 4\times 3=90$."####)),
                                    ("why", Text(r####"Tìm giá trị một phần rồi nhân với số phần dành cho sách."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 90 nghìn đồng."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"120/4*3"####)),
                                    ("expect", Text(r####"90"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Quỹ có 60 nghìn đồng. Chia đều thành 3 phần và dành 1 phần mua sách. Tiền sách là bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 20 nghìn đồng."####)),
                            ("why", Text(r####"Tìm giá trị một phần rồi nhân với số phần dành cho sách. Ta tính được $60\div 3\times 1=20$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"60/3*1"####)),
                                    ("expect", Text(r####"20"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Tìm giá trị một phần rồi nhân với số phần dành cho sách."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(20)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Quỹ có 150 nghìn đồng. Chia đều thành 5 phần và dành 2 phần mua sách. Tiền sách là bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 60 nghìn đồng."####)),
                            ("why", Text(r####"Tìm giá trị một phần rồi nhân với số phần dành cho sách. Ta tính được $150\div 5\times 2=60$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"150/5*2"####)),
                                    ("expect", Text(r####"60"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Tìm giá trị một phần rồi nhân với số phần dành cho sách."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(60)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Quỹ có 280 nghìn đồng. Chia đều thành 8 phần và dành 5 phần mua sách. Tiền sách là bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 175 nghìn đồng."####)),
                            ("why", Text(r####"Tìm giá trị một phần rồi nhân với số phần dành cho sách. Ta tính được $280\div 8\times 5=175$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"280/8*5"####)),
                                    ("expect", Text(r####"175"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Tìm giá trị một phần rồi nhân với số phần dành cho sách."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(175)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Quỹ có 360 nghìn đồng. Chia đều thành 9 phần, dành 4 phần mua sách và 2 phần mua bút. Còn lại bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 120 nghìn đồng."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"360/9*(9-4-2)"####)),
                                    ("expect", Text(r####"120"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mỗi phần là 360 chia 9 bằng 40 nghìn đồng. Còn lại 3 phần, tức 120 nghìn đồng."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Chia quỹ lớp theo phân số. Xét tính đúng sai của từng ý."####)),
                            ("answer", Text(r####"Ý a đúng, ý b sai, ý c đúng, ý d sai."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"90/3"####)),
                                    ("expect", Text(r####"30"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"120/4*3"####)),
                                    ("expect", Text(r####"90"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"200/5*2"####)),
                                    ("expect", Text(r####"80"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"180/6*(6-3)"####)),
                                    ("expect", Text(r####"90"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mỗi phần là $90:3=30$ nghìn đồng. Với quỹ $120$ nghìn đồng, mỗi phần là $30$ nghìn đồng nên $3$ phần là $90$ nghìn đồng, không phải $40$. Với quỹ $200$ nghìn đồng, mỗi phần là $40$ nên $2$ phần là $80$. Quỹ $180$ nghìn đồng có mỗi phần $30$ nghìn đồng; dùng $3$ phần thì còn $3$ phần, tức $90$ nghìn đồng, không phải $60$."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"truefalse"####)),
                                ("statements", List(&[
                                    Text(r####"Quỹ có 90 nghìn đồng chia đều thành 3 phần thì mỗi phần là 30 nghìn đồng."####),
                                    Text(r####"Quỹ có 120 nghìn đồng chia đều thành 4 phần, dành 3 phần mua sách thì tiền sách là 40 nghìn đồng."####),
                                    Text(r####"Quỹ có 200 nghìn đồng chia đều thành 5 phần, dành 2 phần mua sách thì tiền sách là 80 nghìn đồng."####),
                                    Text(r####"Quỹ có 180 nghìn đồng chia đều thành 6 phần, dành 1 phần mua bút và 2 phần mua sách thì còn lại 60 nghìn đồng."####),
                                ])),
                                ("truth", List(&[
                                    Bool(true),
                                    Bool(false),
                                    Bool(true),
                                    Bool(false),
                                ])),
                            ])),
                        ]),
                    ])),
                ]),
                Object(&[
                    ("id", Text(r####"doanh-thu-quay"####)),
                    ("title", Text(r####"Doanh thu quầy sách"####)),
                    ("titleEn", Text(r####"Bookstall revenue"####)),
                    ("summary", Text(r####"Doanh thu là số tiền thu được từ bán hàng trước khi trừ chi phí."####)),
                    ("dataNote", Text(r####"Số liệu giả định."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Quầy bán 12 cuốn sách cùng giá 15 nghìn đồng mỗi cuốn. Doanh thu là bao nhiêu nghìn đồng?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Giá mỗi cuốn là 15 nghìn đồng."####)),
                                    ("why", Text(r####"Khi giá không đổi, mỗi cuốn bán thêm làm doanh thu tăng đúng bằng giá một cuốn."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được $12\times 15=180$."####)),
                                    ("why", Text(r####"Nhân số cuốn đã bán với giá một cuốn."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 180 nghìn đồng."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"12*15"####)),
                                    ("expect", Text(r####"180"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Quầy bán 10 cuốn sách cùng giá 18 nghìn đồng mỗi cuốn. Doanh thu là bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 180 nghìn đồng."####)),
                            ("why", Text(r####"Nhân số cuốn đã bán với giá một cuốn. Ta tính được $10\times 18=180$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"10*18"####)),
                                    ("expect", Text(r####"180"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Nhân số cuốn đã bán với giá một cuốn."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(180)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Quầy bán 25 cuốn sách cùng giá 16 nghìn đồng mỗi cuốn. Doanh thu là bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 400 nghìn đồng."####)),
                            ("why", Text(r####"Nhân số cuốn đã bán với giá một cuốn. Ta tính được $25\times 16=400$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"25*16"####)),
                                    ("expect", Text(r####"400"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Nhân số cuốn đã bán với giá một cuốn."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(400)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Quầy bán 36 cuốn sách cùng giá 24 nghìn đồng mỗi cuốn. Doanh thu là bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 864 nghìn đồng."####)),
                            ("why", Text(r####"Nhân số cuốn đã bán với giá một cuốn. Ta tính được $36\times 24=864$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"36*24"####)),
                                    ("expect", Text(r####"864"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Nhân số cuốn đã bán với giá một cuốn."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(864)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Quầy bán 40 cuốn sách giá 15 nghìn đồng mỗi cuốn và 12 cuốn giá 25 nghìn đồng mỗi cuốn. Doanh thu cả hai loại là bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 900 nghìn đồng."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"40*15+12*25"####)),
                                    ("expect", Text(r####"900"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Loại thứ nhất thu 40 nhân 15 bằng 600, loại thứ hai thu 12 nhân 25 bằng 300, cộng lại được 900 nghìn đồng."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính doanh thu của quầy sách. Xét tính đúng sai của từng ý."####)),
                            ("answer", Text(r####"Ý a đúng, ý b sai, ý c đúng, ý d sai."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"12*15"####)),
                                    ("expect", Text(r####"180"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"20*18"####)),
                                    ("expect", Text(r####"360"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"30*20+10*25"####)),
                                    ("expect", Text(r####"850"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Doanh thu là $12\times 15=180$ nghìn đồng. Với $20$ cuốn giá $18$ nghìn đồng thì phải nhân: $20\times 18=360$ nghìn đồng, không phải cộng. Hai loại sách cho $30\times 20+10\times 25=600+250=850$ nghìn đồng. Doanh thu là tiền thu được trước khi trừ chi phí, không phải tiền còn lại sau khi trừ vốn."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"truefalse"####)),
                                ("statements", List(&[
                                    Text(r####"Quầy bán 12 cuốn sách giá 15 nghìn đồng mỗi cuốn thì doanh thu là 180 nghìn đồng."####),
                                    Text(r####"Quầy bán 20 cuốn sách giá 18 nghìn đồng mỗi cuốn thì doanh thu là 38 nghìn đồng."####),
                                    Text(r####"Quầy bán 30 cuốn giá 20 nghìn đồng mỗi cuốn và 10 cuốn giá 25 nghìn đồng mỗi cuốn thì doanh thu là 850 nghìn đồng."####),
                                    Text(r####"Doanh thu là số tiền còn lại sau khi đã trừ tiền vốn."####),
                                ])),
                                ("truth", List(&[
                                    Bool(true),
                                    Bool(false),
                                    Bool(true),
                                    Bool(false),
                                ])),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
        ]),
    ])),
]);
