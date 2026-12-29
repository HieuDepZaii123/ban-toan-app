use super::{Node, Node::*};

pub(super) static LOP02: Node = Object(&[
    ("grade", Int(2)),
    ("band", Text("tieu-hoc")),
    ("title", Text("Phép cộng, phép trừ trong phạm vi 100, bảng nhân, bảng chia và số đến 1000.")),
    ("titleEn", Text("Addition and subtraction within 100, multiplication and division tables, and numbers to 1000.")),
    ("chapters", List(&[
        Object(&[
            ("id", Text("cong-tru")),
            ("title", Text("Cộng và trừ trong phạm vi 100")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("cong-nho")),
                    ("title", Text("Phép cộng có nhớ")),
                    ("summary", Text("Khi cộng hàng đơn vị được từ $10$ trở lên, viết chữ số đơn vị và nhớ $1$ sang hàng chục.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $27+15$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Hàng đơn vị: $7+5=12$, viết $2$ và nhớ $1$.")),
                                    ("why", Text("Tổng hàng đơn vị lớn hơn $9$, nên tách thành $1$ chục và $2$ đơn vị.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Hàng chục: $2+1+1=4$. Vậy tổng bằng $42$.")),
                                    ("why", Text("Chữ số nhớ $1$ được cộng vào hàng chục cùng với $2$ và $1$.")),
                                ]),
                            ])),
                            ("ket", Text("Tổng bằng $42$.")),
                            ("checks", List(&[Object(&[("expr", Text("27+15")), ("expect", Text("42"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $36+8$.")),
                            ("answer", Text("Tổng bằng $44$.")),
                            ("checks", List(&[Object(&[("expr", Text("36+8")), ("expect", Text("44"))])])),
                            ("why", Text("Hàng đơn vị $6+8$ bằng $14$, viết $4$ nhớ $1$. Hàng chục thành $4$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $50+18$.")),
                            ("answer", Text("Tổng bằng $68$.")),
                            ("checks", List(&[Object(&[("expr", Text("50+18")), ("expect", Text("68"))])])),
                            ("why", Text("Hàng đơn vị $0+8$ viết $8$. Hàng chục $5+1$ bằng $6$, tổng là $68$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $19+21$.")),
                            ("answer", Text("Tổng bằng $40$.")),
                            ("checks", List(&[Object(&[("expr", Text("19+21")), ("expect", Text("40"))])])),
                            ("why", Text("Hàng đơn vị $9+1$ bằng $10$, nhớ $1$ sang hàng chục và được $40$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $47+35$.")),
                            ("answer", Text("Tổng bằng $82$.")),
                            ("checks", List(&[Object(&[("expr", Text("47+35")), ("expect", Text("82"))])])),
                            ("why", Text("Hàng đơn vị $7+5$ bằng $12$, viết $2$ nhớ $1$. Hàng chục $4+3+1$ bằng $8$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Addition with carrying")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("tru-nho")),
                    ("title", Text("Phép trừ có nhớ")),
                    ("summary", Text("Khi chữ số hàng đơn vị của số bị trừ nhỏ hơn số trừ, mượn $1$ chục. Một chục mượn thành $10$ đơn vị rồi mới trừ.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $42-15$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Hàng đơn vị không đủ: mượn $1$ chục, $12-5=7$.")),
                                    ("why", Text("Chữ số $2$ nhỏ hơn $5$, nên mượn một chục thành mười hai đơn vị.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Hàng chục còn $3-1=2$. Hiệu bằng $27$.")),
                                    ("why", Text("Chục đã cho mượn không được tính lại. Còn lại hai chục và bảy đơn vị.")),
                                ]),
                            ])),
                            ("ket", Text("Hiệu bằng $27$.")),
                            ("checks", List(&[Object(&[("expr", Text("42-15")), ("expect", Text("27"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $30-7$.")),
                            ("answer", Text("Hiệu bằng $23$.")),
                            ("checks", List(&[Object(&[("expr", Text("30-7")), ("expect", Text("23"))])])),
                            ("why", Text("Mượn một chục từ $30$. Mười đơn vị trừ $7$ còn $3$, và còn hai chục.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $51-16$.")),
                            ("answer", Text("Hiệu bằng $35$.")),
                            ("checks", List(&[Object(&[("expr", Text("51-16")), ("expect", Text("35"))])])),
                            ("why", Text("Hàng đơn vị mượn một chục. Sau khi trừ hai hàng, hiệu là $35$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $40-25$.")),
                            ("answer", Text("Hiệu bằng $15$.")),
                            ("checks", List(&[Object(&[("expr", Text("40-25")), ("expect", Text("15"))])])),
                            ("why", Text("Số $40$ không có đơn vị sẵn, nên mượn một chục trước khi trừ $5$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $63-27$.")),
                            ("answer", Text("Hiệu bằng $36$.")),
                            ("checks", List(&[Object(&[("expr", Text("63-27")), ("expect", Text("36"))])])),
                            ("why", Text("Hàng đơn vị mượn một chục: $13-7=6$. Hàng chục: $5-2$ (đã mượn) bằng $3$. Hiệu là $36$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Subtraction with borrowing")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("hoc-may-2")),
                    ("title", Text("Chia thẻ theo một mốc")),
                    ("titleEn", Text("Splitting cards at a cutoff")),
                    ("summary", Text("Một cây quyết định đặt câu hỏi để chia nhóm. Thẻ có số không lớn hơn mốc đi về bên trái.")),
                    ("dataNote", Text("Thử trên mô phỏng với bộ số riêng. Dịch vạch chia một bước rồi xem thẻ nào đổi bên.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Các thẻ mang số từ 1 đến 8, mỗi số một thẻ. Với mốc 3, có mấy thẻ đi sang phải?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Bên trái có 3 thẻ.")),
                                    ("why", Text("Đếm các thẻ từ 1 đến mốc trước.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $8-3=5$.")),
                                    ("why", Text("Lấy tổng số thẻ trừ số thẻ bên trái.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 5 thẻ.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("8-3")),
                                    ("expect", Text("5")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Các thẻ mang số từ 1 đến 8, mỗi số một thẻ. Với mốc 2, có mấy thẻ đi sang phải?")),
                            ("answer", Text("Kết quả là 6 thẻ.")),
                            ("why", Text("Lấy tổng số thẻ trừ số thẻ bên trái. Ta tính được $8-2=6$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("8-2")),
                                    ("expect", Text("6")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Đếm các thẻ từ 1 đến mốc trước."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(6)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Các thẻ mang số từ 1 đến 8, mỗi số một thẻ. Với mốc 6, có mấy thẻ đi sang phải?")),
                            ("answer", Text("Kết quả là 2 thẻ.")),
                            ("why", Text("Lấy tổng số thẻ trừ số thẻ bên trái. Ta tính được $8-6=2$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("8-6")),
                                    ("expect", Text("2")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Đếm các thẻ từ 1 đến mốc trước."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(2)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Các thẻ mang số từ 1 đến 8, mỗi số một thẻ. Với mốc 7, có mấy thẻ đi sang phải?")),
                            ("answer", Text("Kết quả là 1 thẻ.")),
                            ("why", Text("Lấy tổng số thẻ trừ số thẻ bên trái. Ta tính được $8-7=1$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("8-7")),
                                    ("expect", Text("1")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Đếm các thẻ từ 1 đến mốc trước."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(1)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text("Addition and subtraction within 100")),
        ]),
        Object(&[
            ("id", Text("nhan")),
            ("title", Text("Bảng nhân và bảng chia")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("bang-nhan")),
                    ("title", Text("Bảng nhân $2$ và bảng nhân $5$")),
                    ("summary", Text("Nhân là cộng lặp lại cùng một số. Bốn lần số $5$ viết là $5\\times 4$ và bằng $20$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Mỗi túi có $5$ viên bi. Có $4$ túi. Hỏi có tất cả bao nhiêu viên?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Bốn túi là bốn lần số $5$.")),
                                    ("why", Text("Số viên mỗi túi giống nhau, nên dùng phép nhân.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta có $5\\times 4=20$ viên.")),
                                    ("why", Text("Bảng nhân $5$: năm, mười, mười lăm, hai mươi.")),
                                ]),
                            ])),
                            ("ket", Text("Có tất cả $20$ viên bi.")),
                            ("checks", List(&[Object(&[("expr", Text("5*4")), ("expect", Text("20"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $2\\times 6$.")),
                            ("answer", Text("Tích bằng $12$.")),
                            ("checks", List(&[Object(&[("expr", Text("2*6")), ("expect", Text("12"))])])),
                            ("why", Text("Sáu lần số $2$ là $12$. Đây là kết quả trong bảng nhân $2$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $5\\times 5$.")),
                            ("answer", Text("Tích bằng $25$.")),
                            ("checks", List(&[Object(&[("expr", Text("5*5")), ("expect", Text("25"))])])),
                            ("why", Text("Năm lần số $5$ bằng $25$. Bảng nhân $5$ kết thúc ở năm mươi khi nhân với mười.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $2\\times 9$.")),
                            ("answer", Text("Tích bằng $18$.")),
                            ("checks", List(&[Object(&[("expr", Text("2*9")), ("expect", Text("18"))])])),
                            ("why", Text("Chín lần số $2$ bằng $18$. Cộng chín số $2$ cũng ra cùng kết quả.")),
                        ]),
                    ])),
                    ("titleEn", Text("The $2$ and $5$ times tables")),
                    ("figure", Text("count")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("bang-chia")),
                    ("title", Text("Phép chia hết")),
                    ("summary", Text("Phép chia viết bằng dấu hai chấm. Ta có $20:4=5$ vì $4\\times 5=20$, và phép chia này hết, không dư.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Có $20$ cái kẹo, tính $20:4$. Mỗi bạn được bao nhiêu cái?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tìm số $n$ sao cho $4\\times n=20$.")),
                                    ("why", Text("Chia đều nghĩa là các phần bằng nhau và hết kẹo.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Vì $4\\times 5=20$, mỗi bạn được $5$ cái.")),
                                    ("why", Text("Phép nhân lại kiểm tra phép chia. Không còn kẹo dư.")),
                                ]),
                            ])),
                            ("ket", Text("Mỗi bạn được $5$ cái kẹo.")),
                            ("checks", List(&[Object(&[("expr", Text("20/4")), ("expect", Text("5"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $18:2$.")),
                            ("answer", Text("Thương bằng $9$.")),
                            ("checks", List(&[Object(&[("expr", Text("18/2")), ("expect", Text("9"))])])),
                            ("why", Text("Hai nhân $9$ bằng $18$, nên chia hết và thương là $9$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $15:5$.")),
                            ("answer", Text("Thương bằng $3$.")),
                            ("checks", List(&[Object(&[("expr", Text("15/5")), ("expect", Text("3"))])])),
                            ("why", Text("Năm nhân $3$ bằng $15$. Phép chia này hết, không có dư.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $16:2$.")),
                            ("answer", Text("Thương bằng $8$.")),
                            ("checks", List(&[Object(&[("expr", Text("16/2")), ("expect", Text("8"))])])),
                            ("why", Text("Hai nhân $8$ bằng $16$. Thương của phép chia hết là $8$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Exact division")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("hoc-may-tiep-2")),
                    ("title", Text("Khung ảnh có bao nhiêu ô?")),
                    ("titleEn", Text("Counting pixels in a window")),
                    ("summary", Text("Máy đọc ảnh bằng cách nhìn từng vùng nhỏ. Khung chữ nhật có các hàng dài bằng nhau.")),
                    ("dataNote", Text("Thử trên mô phỏng với bộ số riêng. Dịch khung một bước. Số ô trong khung có đổi không?")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Khung có 3 hàng, mỗi hàng 3 ô. Máy nhìn thấy mấy ô trong một lần?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Ba hàng cho $3+3+3$ ô.")),
                                    ("why", Text("Đếm số ô của một hàng rồi cộng lại cho đủ số hàng.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $3\\times 3=9$.")),
                                    ("why", Text("Phép nhân viết gọn phép cộng các nhóm bằng nhau.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 9 ô.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("3*3")),
                                    ("expect", Text("9")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Khung có 2 hàng, mỗi hàng 4 ô. Máy nhìn thấy mấy ô trong một lần?")),
                            ("answer", Text("Kết quả là 8 ô.")),
                            ("why", Text("Phép nhân viết gọn phép cộng các nhóm bằng nhau. Ta tính được $2\\times 4=8$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("2*4")),
                                    ("expect", Text("8")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Đếm số ô của một hàng rồi cộng lại cho đủ số hàng."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(8)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Khung có 5 hàng, mỗi hàng 3 ô. Máy nhìn thấy mấy ô trong một lần?")),
                            ("answer", Text("Kết quả là 15 ô.")),
                            ("why", Text("Phép nhân viết gọn phép cộng các nhóm bằng nhau. Ta tính được $5\\times 3=15$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("5*3")),
                                    ("expect", Text("15")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Đếm số ô của một hàng rồi cộng lại cho đủ số hàng."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(15)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Khung có 4 hàng, mỗi hàng 5 ô. Máy nhìn thấy mấy ô trong một lần?")),
                            ("answer", Text("Kết quả là 20 ô.")),
                            ("why", Text("Phép nhân viết gọn phép cộng các nhóm bằng nhau. Ta tính được $4\\times 5=20$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("4*5")),
                                    ("expect", Text("20")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Đếm số ô của một hàng rồi cộng lại cho đủ số hàng."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(20)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text("Multiplication and division tables")),
        ]),
        Object(&[
            ("id", Text("den-1000")),
            ("title", Text("Các số đến 1000")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("tram")),
                    ("title", Text("Trăm, chục và đơn vị")),
                    ("summary", Text("Số $100$ là một trăm. Số $1000$ là mười trăm. Số $246$ gồm $2$ trăm, $4$ chục và $6$ đơn vị.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Viết số gồm $2$ trăm, $4$ chục và $6$ đơn vị.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Hai trăm là $200$, bốn chục là $40$.")),
                                    ("why", Text("Mỗi hàng có giá trị riêng: trăm, chục, rồi đơn vị.")),
                                ]),
                                Object(&[("claim", Text("Cộng $200+40+6=246$.")), ("why", Text("Ghép ba hàng được số có ba chữ số."))]),
                            ])),
                            ("ket", Text("Số cần viết là $246$.")),
                            ("checks", List(&[Object(&[("expr", Text("2*100+4*10+6")), ("expect", Text("246"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Ba trăm bằng bao nhiêu?")),
                            ("answer", Text("Ba trăm bằng $300$.")),
                            ("checks", List(&[Object(&[("expr", Text("3*100")), ("expect", Text("300"))])])),
                            ("why", Text("Mỗi trăm là $100$ đơn vị. Ba trăm là $3$ lần $100$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $400+50$.")),
                            ("answer", Text("Tổng bằng $450$.")),
                            ("checks", List(&[Object(&[("expr", Text("400+50")), ("expect", Text("450"))])])),
                            ("why", Text("Bốn trăm thêm năm chục. Hàng đơn vị vẫn là $0$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $1000-1$.")),
                            ("answer", Text("Hiệu bằng $999$.")),
                            ("checks", List(&[Object(&[("expr", Text("1000-1")), ("expect", Text("999"))])])),
                            ("why", Text("Số đứng ngay trước $1000$ là $999$. Bớt một đơn vị khỏi một nghìn.")),
                        ]),
                    ])),
                    ("titleEn", Text("Hundreds, tens and ones")),
                    ("figure", Text("segment")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("so-sanh-tram")),
                    ("title", Text("So sánh số có ba chữ số")),
                    ("summary", Text("So sánh hàng trăm trước. Nếu hàng trăm bằng nhau thì so sánh hàng chục, rồi mới đến hàng đơn vị.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("So sánh $305$ và $350$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Cả hai số có $3$ trăm.")),
                                    ("why", Text("Hàng trăm bằng nhau nên chưa kết luận được số nào lớn hơn.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Hàng chục của $350$ là $5$, của $305$ là $0$, nên $350>305$.")),
                                    ("why", Text("Hàng chục lớn hơn thì số lớn hơn. Hàng đơn vị không đổi kết luận này.")),
                                ]),
                            ])),
                            ("ket", Text("Số $350$ lớn hơn số $305$.")),
                            ("checks", List(&[Object(&[("expr", Text("350-305")), ("expect", Text("45"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Số nào lớn hơn, $280$ hay $802$?")),
                            ("answer", Text("Số $802$ lớn hơn.")),
                            ("checks", List(&[Object(&[("expr", Text("802-280")), ("expect", Text("522"))])])),
                            ("why", Text("Số $802$ có $8$ trăm, số $280$ có $2$ trăm. Hàng trăm lớn hơn thì số lớn hơn.")),
                        ]),
                        Object(&[
                            ("prompt", Text("So sánh $640$ và $604$.")),
                            ("answer", Text("Số $640$ lớn hơn số $604$.")),
                            ("checks", List(&[Object(&[("expr", Text("640-604")), ("expect", Text("36"))])])),
                            ("why", Text("Cùng $6$ trăm. Hàng chục $4$ lớn hơn hàng chục $0$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Số gồm $7$ trăm và $8$ đơn vị là số nào?")),
                            ("answer", Text("Số đó là $708$.")),
                            ("checks", List(&[Object(&[("expr", Text("7*100+8")), ("expect", Text("708"))])])),
                            ("why", Text("Không có chục thì chữ số hàng chục là $0$. Ghép $700$ với $8$ được $708$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Comparing three-digit numbers")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Numbers to 1000")),
        ]),
        Object(&[
            ("id", Text("do-dai")),
            ("title", Text("Độ dài đường gấp khúc")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("gap-khuc")),
                    ("title", Text("Độ dài đường gấp khúc")),
                    ("summary", Text("Độ dài đường gấp khúc bằng tổng độ dài các đoạn thẳng. Đo cùng một đơn vị rồi mới cộng.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Đường gấp khúc có ba đoạn dài $4$ xentimét, $5$ xentimét và $6$ xentimét. Cả đường dài bao nhiêu xentimét?")),
                            ("steps", List(&[
                                Object(&[("claim", Text("Cộng $4+5$ được $9$.")), ("why", Text("Hai đoạn đầu cùng đơn vị xentimét, nên cộng được."))]),
                                Object(&[
                                    ("claim", Text("Cộng tiếp $9+6=15$ xentimét.")),
                                    ("why", Text("Đoạn thứ ba cũng tính bằng xentimét. Tổng ba đoạn là độ dài cả đường.")),
                                ]),
                            ])),
                            ("ket", Text("Đường gấp khúc dài $15$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("4+5+6")), ("expect", Text("15"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Hai đoạn $8$ xentimét và $7$ xentimét. Tổng dài bao nhiêu?")),
                            ("answer", Text("Tổng dài $15$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("8+7")), ("expect", Text("15"))])])),
                            ("why", Text("Hai đoạn cùng đơn vị xentimét. Cộng độ dài được độ dài đường gấp khúc hai đoạn.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hình tam giác có ba cạnh $3$, $4$ và $5$ xentimét. Chu vi bằng bao nhiêu?")),
                            ("answer", Text("Chu vi bằng $12$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("3+4+5")), ("expect", Text("12"))])])),
                            ("why", Text("Chu vi là tổng độ dài các cạnh. Ba cạnh cùng đơn vị nên cộng được.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đoạn $20$ xentimét bớt đi $6$ xentimét. Còn bao nhiêu?")),
                            ("answer", Text("Còn $14$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("20-6")), ("expect", Text("14"))])])),
                            ("why", Text("Bớt một phần của đoạn thì lấy hiệu hai độ dài cùng đơn vị.")),
                        ]),
                    ])),
                    ("titleEn", Text("Length of a broken line")),
                    ("figure", Text("segment")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("met-cm")),
                    ("title", Text("Mét và xentimét")),
                    ("summary", Text("Một mét bằng $100$ xentimét. Đổi mét ra xentimét thì nhân với $100$. Đổi xentimét ra mét thì chia cho $100$ khi số xentimét chia hết cho $100$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Đổi $3$ mét ra xentimét và đổi $200$ xentimét ra mét.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Ba mét bằng $3\\times 100=300$ xentimét.")),
                                    ("why", Text("Mỗi mét có một trăm xentimét. Nhân số mét với $100$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Hai trăm xentimét bằng $200:100=2$ mét.")),
                                    ("why", Text("Chia cho $100$ vì một mét chứa đúng một trăm xentimét.")),
                                ]),
                            ])),
                            ("ket", Text("Ba mét bằng $300$ xentimét và $200$ xentimét bằng $2$ mét.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("3*100")), ("expect", Text("300"))]),
                                Object(&[("expr", Text("200/100")), ("expect", Text("2"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Đổi $5$ mét ra xentimét.")),
                            ("answer", Text("Bằng $500$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("5*100")), ("expect", Text("500"))])])),
                            ("why", Text("Nhân số mét với $100$. Năm mét là năm trăm xentimét.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đổi $400$ xentimét ra mét.")),
                            ("answer", Text("Bằng $4$ mét.")),
                            ("checks", List(&[Object(&[("expr", Text("400/100")), ("expect", Text("4"))])])),
                            ("why", Text("Chia số xentimét cho $100$. Bốn trăm xentimét là bốn mét.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Một đoạn $1$ mét nối với một đoạn $20$ xentimét. Cả đoạn dài bao nhiêu xentimét?")),
                            ("answer", Text("Cả đoạn dài $120$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("100+20")), ("expect", Text("120"))])])),
                            ("why", Text("Đổi mét ra xentimét trước khi cộng. Một mét là $100$ xentimét, thêm $20$ được $120$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Metres and centimetres")),
                    ("figure", Text("ruler")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Length of a broken line")),
        ]),
        Object(&[
            ("id", Text("kinh-te-2")),
            ("title", Text("Toán và kinh tế trong đời sống")),
            ("titleEn", Text("Everyday maths and economics")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("tiet-kiem")),
                    ("title", Text("Tiết kiệm để mua sách")),
                    ("titleEn", Text("Saving for a book")),
                    ("summary", Text("Đặt mục tiêu rồi tính xem còn thiếu bao nhiêu. Các số tiền trong bài đều tính bằng nghìn đồng.")),
                    ("dataNote", Text("Số liệu giả định.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Sách giá 35 nghìn đồng. Mai đã dành được 12 nghìn đồng. Mai cần thêm bao nhiêu nghìn đồng?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Mai đã có 12 nghìn đồng.")),
                                    ("why", Text("Tiền đã có cộng với phần còn thiếu vừa bằng giá sách.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $35-12=23$.")),
                                    ("why", Text("Lấy giá sách trừ số tiền đã có.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 23 nghìn đồng.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("35-12")),
                                    ("expect", Text("23")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Sách giá 28 nghìn đồng. Mai đã dành được 15 nghìn đồng. Mai cần thêm bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 13 nghìn đồng.")),
                            ("why", Text("Lấy giá sách trừ số tiền đã có. Ta tính được $28-15=13$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("28-15")),
                                    ("expect", Text("13")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Lấy giá sách trừ số tiền đã có."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(13)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Sách giá 50 nghìn đồng. Mai đã dành được 26 nghìn đồng. Mai cần thêm bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 24 nghìn đồng.")),
                            ("why", Text("Lấy giá sách trừ số tiền đã có. Ta tính được $50-26=24$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("50-26")),
                                    ("expect", Text("24")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Lấy giá sách trừ số tiền đã có."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(24)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Sách giá 82 nghìn đồng. Mai đã dành được 47 nghìn đồng. Mai cần thêm bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 35 nghìn đồng.")),
                            ("why", Text("Lấy giá sách trừ số tiền đã có. Ta tính được $82-47=35$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("82-47")),
                                    ("expect", Text("35")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Lấy giá sách trừ số tiền đã có."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(35)),
                            ])),
                        ]),
                    ])),
                ]),
                Object(&[
                    ("id", Text("gio-hang")),
                    ("title", Text("Giỏ hàng hai món")),
                    ("titleEn", Text("A two-item basket")),
                    ("summary", Text("Trước khi mua hàng, cộng giá từng món để biết cần mang bao nhiêu tiền.")),
                    ("dataNote", Text("Số liệu giả định.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Một hộp bút giá 24 nghìn đồng và một quyển sổ giá 18 nghìn đồng. Mua cả hai hết bao nhiêu nghìn đồng?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Cả hai giá đều tính bằng nghìn đồng.")),
                                    ("why", Text("Tổng tiền gồm giá của cả hai món khi không có phụ phí hay giảm giá.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $24+18=42$.")),
                                    ("why", Text("Cộng giá hộp bút với giá quyển sổ.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 42 nghìn đồng.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("24+18")),
                                    ("expect", Text("42")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Một hộp bút giá 12 nghìn đồng và một quyển sổ giá 15 nghìn đồng. Mua cả hai hết bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 27 nghìn đồng.")),
                            ("why", Text("Cộng giá hộp bút với giá quyển sổ. Ta tính được $12+15=27$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("12+15")),
                                    ("expect", Text("27")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Cộng giá hộp bút với giá quyển sổ."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(27)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Một hộp bút giá 35 nghìn đồng và một quyển sổ giá 27 nghìn đồng. Mua cả hai hết bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 62 nghìn đồng.")),
                            ("why", Text("Cộng giá hộp bút với giá quyển sổ. Ta tính được $35+27=62$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("35+27")),
                                    ("expect", Text("62")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Cộng giá hộp bút với giá quyển sổ."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(62)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Một hộp bút giá 46 nghìn đồng và một quyển sổ giá 49 nghìn đồng. Mua cả hai hết bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 95 nghìn đồng.")),
                            ("why", Text("Cộng giá hộp bút với giá quyển sổ. Ta tính được $46+49=95$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("46+49")),
                                    ("expect", Text("95")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Cộng giá hộp bút với giá quyển sổ."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(95)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
        ]),
    ])),
]);
