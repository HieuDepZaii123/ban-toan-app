use super::{Node, Node::*};

pub(super) static LOP02: Node = Object(&[
    ("grade", Int(2)),
    ("band", Text(r####"tieu-hoc"####)),
    ("title", Text(r####"Phép cộng, phép trừ trong phạm vi 100, bảng nhân, bảng chia và số đến 1000."####)),
    ("titleEn", Text(r####"Addition and subtraction within 100, multiplication and division tables, and numbers to 1000."####)),
    ("chapters", List(&[
        Object(&[
            ("id", Text(r####"cong-tru"####)),
            ("title", Text(r####"Cộng và trừ trong phạm vi 100"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"cong-nho"####)),
                    ("title", Text(r####"Phép cộng có nhớ"####)),
                    ("summary", Text(r####"Khi cộng hàng đơn vị được từ $10$ trở lên, viết chữ số đơn vị và nhớ $1$ sang hàng chục."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $27+15$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Hàng đơn vị: $7+5=12$, viết $2$ và nhớ $1$."####)),
                                    ("why", Text(r####"Tổng hàng đơn vị lớn hơn $9$, nên tách thành $1$ chục và $2$ đơn vị."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Hàng chục: $2+1+1=4$. Vậy tổng bằng $42$."####)),
                                    ("why", Text(r####"Chữ số nhớ $1$ được cộng vào hàng chục cùng với $2$ và $1$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Tổng bằng $42$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"27+15"####)),
                                    ("expect", Text(r####"42"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $36+8$."####)),
                            ("answer", Text(r####"Tổng bằng $44$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"36+8"####)),
                                    ("expect", Text(r####"44"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hàng đơn vị $6+8$ bằng $14$, viết $4$ nhớ $1$. Hàng chục thành $4$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $50+18$."####)),
                            ("answer", Text(r####"Tổng bằng $68$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"50+18"####)),
                                    ("expect", Text(r####"68"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hàng đơn vị $0+8$ viết $8$. Hàng chục $5+1$ bằng $6$, tổng là $68$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $19+21$."####)),
                            ("answer", Text(r####"Tổng bằng $40$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"19+21"####)),
                                    ("expect", Text(r####"40"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hàng đơn vị $9+1$ bằng $10$, nhớ $1$ sang hàng chục và được $40$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $47+35$."####)),
                            ("answer", Text(r####"Tổng bằng $82$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"47+35"####)),
                                    ("expect", Text(r####"82"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hàng đơn vị $7+5$ bằng $12$, viết $2$ nhớ $1$. Hàng chục $4+3+1$ bằng $8$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Addition with carrying"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"tru-nho"####)),
                    ("title", Text(r####"Phép trừ có nhớ"####)),
                    ("summary", Text(r####"Khi chữ số hàng đơn vị của số bị trừ nhỏ hơn số trừ, mượn $1$ chục. Một chục mượn thành $10$ đơn vị rồi mới trừ."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $42-15$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Hàng đơn vị không đủ: mượn $1$ chục, $12-5=7$."####)),
                                    ("why", Text(r####"Chữ số $2$ nhỏ hơn $5$, nên mượn một chục thành mười hai đơn vị."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Hàng chục còn $3-1=2$. Hiệu bằng $27$."####)),
                                    ("why", Text(r####"Chục đã cho mượn không được tính lại. Còn lại hai chục và bảy đơn vị."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Hiệu bằng $27$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"42-15"####)),
                                    ("expect", Text(r####"27"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $30-7$."####)),
                            ("answer", Text(r####"Hiệu bằng $23$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"30-7"####)),
                                    ("expect", Text(r####"23"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mượn một chục từ $30$. Mười đơn vị trừ $7$ còn $3$, và còn hai chục."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $51-16$."####)),
                            ("answer", Text(r####"Hiệu bằng $35$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"51-16"####)),
                                    ("expect", Text(r####"35"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hàng đơn vị mượn một chục. Sau khi trừ hai hàng, hiệu là $35$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $40-25$."####)),
                            ("answer", Text(r####"Hiệu bằng $15$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"40-25"####)),
                                    ("expect", Text(r####"15"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Số $40$ không có đơn vị sẵn, nên mượn một chục trước khi trừ $5$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $63-27$."####)),
                            ("answer", Text(r####"Hiệu bằng $36$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"63-27"####)),
                                    ("expect", Text(r####"36"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hàng đơn vị mượn một chục: $13-7=6$. Hàng chục: $5-2$ (đã mượn) bằng $3$. Hiệu là $36$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Subtraction with borrowing"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"hoc-may-2"####)),
                    ("title", Text(r####"Chia thẻ theo một mốc"####)),
                    ("titleEn", Text(r####"Splitting cards at a cutoff"####)),
                    ("summary", Text(r####"Một cây quyết định đặt câu hỏi để chia nhóm. Thẻ có số không lớn hơn mốc đi về bên trái."####)),
                    ("dataNote", Text(r####"Thử trên mô phỏng với bộ số riêng. Dịch vạch chia một bước rồi xem thẻ nào đổi bên."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Các thẻ mang số từ 1 đến 8, mỗi số một thẻ. Với mốc 3, có mấy thẻ đi sang phải?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Bên trái có 3 thẻ."####)),
                                    ("why", Text(r####"Đếm các thẻ từ 1 đến mốc trước."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được 8-3 = 5."####)),
                                    ("why", Text(r####"Lấy tổng số thẻ trừ số thẻ bên trái."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 5 thẻ."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"8-3"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Các thẻ mang số từ 1 đến 8, mỗi số một thẻ. Với mốc 2, có mấy thẻ đi sang phải?"####)),
                            ("answer", Text(r####"Kết quả là 6 thẻ."####)),
                            ("why", Text(r####"Lấy tổng số thẻ trừ số thẻ bên trái. Ta tính được 8-2 = 6."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"8-2"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Đếm các thẻ từ 1 đến mốc trước."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(6)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Các thẻ mang số từ 1 đến 8, mỗi số một thẻ. Với mốc 6, có mấy thẻ đi sang phải?"####)),
                            ("answer", Text(r####"Kết quả là 2 thẻ."####)),
                            ("why", Text(r####"Lấy tổng số thẻ trừ số thẻ bên trái. Ta tính được 8-6 = 2."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"8-6"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Đếm các thẻ từ 1 đến mốc trước."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(2)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Các thẻ mang số từ 1 đến 8, mỗi số một thẻ. Với mốc 7, có mấy thẻ đi sang phải?"####)),
                            ("answer", Text(r####"Kết quả là 1 thẻ."####)),
                            ("why", Text(r####"Lấy tổng số thẻ trừ số thẻ bên trái. Ta tính được 8-7 = 1."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"8-7"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Đếm các thẻ từ 1 đến mốc trước."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(1)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text(r####"Addition and subtraction within 100"####)),
        ]),
        Object(&[
            ("id", Text(r####"nhan"####)),
            ("title", Text(r####"Bảng nhân và bảng chia"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"bang-nhan"####)),
                    ("title", Text(r####"Bảng nhân $2$ và bảng nhân $5$"####)),
                    ("summary", Text(r####"Nhân là cộng lặp lại cùng một số. Bốn lần số $5$ viết là $5\times 4$ và bằng $20$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Mỗi túi có $5$ viên bi. Có $4$ túi. Hỏi có tất cả bao nhiêu viên?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Bốn túi là bốn lần số $5$."####)),
                                    ("why", Text(r####"Số viên mỗi túi giống nhau, nên dùng phép nhân."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta có $5\times 4=20$ viên."####)),
                                    ("why", Text(r####"Bảng nhân $5$: năm, mười, mười lăm, hai mươi."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Có tất cả $20$ viên bi."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5*4"####)),
                                    ("expect", Text(r####"20"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $2\times 6$."####)),
                            ("answer", Text(r####"Tích bằng $12$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*6"####)),
                                    ("expect", Text(r####"12"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Sáu lần số $2$ là $12$. Đây là kết quả trong bảng nhân $2$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $5\times 5$."####)),
                            ("answer", Text(r####"Tích bằng $25$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5*5"####)),
                                    ("expect", Text(r####"25"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Năm lần số $5$ bằng $25$. Bảng nhân $5$ kết thúc ở năm mươi khi nhân với mười."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $2\times 9$."####)),
                            ("answer", Text(r####"Tích bằng $18$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*9"####)),
                                    ("expect", Text(r####"18"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chín lần số $2$ bằng $18$. Cộng chín số $2$ cũng ra cùng kết quả."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"The $2$ and $5$ times tables"####)),
                    ("figure", Text(r####"count"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"bang-chia"####)),
                    ("title", Text(r####"Phép chia hết"####)),
                    ("summary", Text(r####"Phép chia viết bằng dấu hai chấm. Ta có $20:4=5$ vì $4\times 5=20$, và phép chia này hết, không dư."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Có $20$ cái kẹo, tính $20:4$. Mỗi bạn được bao nhiêu cái?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tìm số $n$ sao cho $4\times n=20$."####)),
                                    ("why", Text(r####"Chia đều nghĩa là các phần bằng nhau và hết kẹo."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Vì $4\times 5=20$, mỗi bạn được $5$ cái."####)),
                                    ("why", Text(r####"Phép nhân lại kiểm tra phép chia. Không còn kẹo dư."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Mỗi bạn được $5$ cái kẹo."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"20/4"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $18:2$."####)),
                            ("answer", Text(r####"Thương bằng $9$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"18/2"####)),
                                    ("expect", Text(r####"9"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai nhân $9$ bằng $18$, nên chia hết và thương là $9$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $15:5$."####)),
                            ("answer", Text(r####"Thương bằng $3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"15/5"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Năm nhân $3$ bằng $15$. Phép chia này hết, không có dư."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $16:2$."####)),
                            ("answer", Text(r####"Thương bằng $8$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"16/2"####)),
                                    ("expect", Text(r####"8"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai nhân $8$ bằng $16$. Thương của phép chia hết là $8$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Exact division"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"hoc-may-tiep-2"####)),
                    ("title", Text(r####"Khung ảnh có bao nhiêu ô?"####)),
                    ("titleEn", Text(r####"Counting pixels in a window"####)),
                    ("summary", Text(r####"Máy đọc ảnh bằng cách nhìn từng vùng nhỏ. Khung chữ nhật có các hàng dài bằng nhau."####)),
                    ("dataNote", Text(r####"Thử trên mô phỏng với bộ số riêng. Dịch khung một bước. Số ô trong khung có đổi không?"####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Khung có 3 hàng, mỗi hàng 3 ô. Máy nhìn thấy mấy ô trong một lần?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Ba hàng cho 3 + 3 + 3 ô."####)),
                                    ("why", Text(r####"Đếm số ô của một hàng rồi cộng lại cho đủ số hàng."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được 3 × 3 = 9."####)),
                                    ("why", Text(r####"Phép nhân viết gọn phép cộng các nhóm bằng nhau."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 9 ô."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3*3"####)),
                                    ("expect", Text(r####"9"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Khung có 2 hàng, mỗi hàng 4 ô. Máy nhìn thấy mấy ô trong một lần?"####)),
                            ("answer", Text(r####"Kết quả là 8 ô."####)),
                            ("why", Text(r####"Phép nhân viết gọn phép cộng các nhóm bằng nhau. Ta tính được 2 × 4 = 8."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*4"####)),
                                    ("expect", Text(r####"8"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Đếm số ô của một hàng rồi cộng lại cho đủ số hàng."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(8)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Khung có 5 hàng, mỗi hàng 3 ô. Máy nhìn thấy mấy ô trong một lần?"####)),
                            ("answer", Text(r####"Kết quả là 15 ô."####)),
                            ("why", Text(r####"Phép nhân viết gọn phép cộng các nhóm bằng nhau. Ta tính được 5 × 3 = 15."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5*3"####)),
                                    ("expect", Text(r####"15"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Đếm số ô của một hàng rồi cộng lại cho đủ số hàng."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(15)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Khung có 4 hàng, mỗi hàng 5 ô. Máy nhìn thấy mấy ô trong một lần?"####)),
                            ("answer", Text(r####"Kết quả là 20 ô."####)),
                            ("why", Text(r####"Phép nhân viết gọn phép cộng các nhóm bằng nhau. Ta tính được 4 × 5 = 20."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"4*5"####)),
                                    ("expect", Text(r####"20"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Đếm số ô của một hàng rồi cộng lại cho đủ số hàng."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(20)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text(r####"Multiplication and division tables"####)),
        ]),
        Object(&[
            ("id", Text(r####"den-1000"####)),
            ("title", Text(r####"Các số đến 1000"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"tram"####)),
                    ("title", Text(r####"Trăm, chục và đơn vị"####)),
                    ("summary", Text(r####"Số $100$ là một trăm. Số $1000$ là mười trăm. Số $246$ gồm $2$ trăm, $4$ chục và $6$ đơn vị."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Viết số gồm $2$ trăm, $4$ chục và $6$ đơn vị."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Hai trăm là $200$, bốn chục là $40$."####)),
                                    ("why", Text(r####"Mỗi hàng có giá trị riêng: trăm, chục, rồi đơn vị."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Cộng $200+40+6=246$."####)),
                                    ("why", Text(r####"Ghép ba hàng được số có ba chữ số."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Số cần viết là $246$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*100+4*10+6"####)),
                                    ("expect", Text(r####"246"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Ba trăm bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Ba trăm bằng $300$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3*100"####)),
                                    ("expect", Text(r####"300"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mỗi trăm là $100$ đơn vị. Ba trăm là $3$ lần $100$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $400+50$."####)),
                            ("answer", Text(r####"Tổng bằng $450$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"400+50"####)),
                                    ("expect", Text(r####"450"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bốn trăm thêm năm chục. Hàng đơn vị vẫn là $0$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $1000-1$."####)),
                            ("answer", Text(r####"Hiệu bằng $999$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1000-1"####)),
                                    ("expect", Text(r####"999"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Số đứng ngay trước $1000$ là $999$. Bớt một đơn vị khỏi một nghìn."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Hundreds, tens and ones"####)),
                    ("figure", Text(r####"segment"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"so-sanh-tram"####)),
                    ("title", Text(r####"So sánh số có ba chữ số"####)),
                    ("summary", Text(r####"So sánh hàng trăm trước. Nếu hàng trăm bằng nhau thì so sánh hàng chục, rồi mới đến hàng đơn vị."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"So sánh $305$ và $350$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Cả hai số có $3$ trăm."####)),
                                    ("why", Text(r####"Hàng trăm bằng nhau nên chưa kết luận được số nào lớn hơn."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Hàng chục của $350$ là $5$, của $305$ là $0$, nên $350>305$."####)),
                                    ("why", Text(r####"Hàng chục lớn hơn thì số lớn hơn. Hàng đơn vị không đổi kết luận này."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Số $350$ lớn hơn số $305$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"350-305"####)),
                                    ("expect", Text(r####"45"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Số nào lớn hơn, $280$ hay $802$?"####)),
                            ("answer", Text(r####"Số $802$ lớn hơn."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"802-280"####)),
                                    ("expect", Text(r####"522"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Số $802$ có $8$ trăm, số $280$ có $2$ trăm. Hàng trăm lớn hơn thì số lớn hơn."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"So sánh $640$ và $604$."####)),
                            ("answer", Text(r####"Số $640$ lớn hơn số $604$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"640-604"####)),
                                    ("expect", Text(r####"36"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cùng $6$ trăm. Hàng chục $4$ lớn hơn hàng chục $0$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Số gồm $7$ trăm và $8$ đơn vị là số nào?"####)),
                            ("answer", Text(r####"Số đó là $708$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"7*100+8"####)),
                                    ("expect", Text(r####"708"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Không có chục thì chữ số hàng chục là $0$. Ghép $700$ với $8$ được $708$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Comparing three-digit numbers"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Numbers to 1000"####)),
        ]),
        Object(&[
            ("id", Text(r####"do-dai"####)),
            ("title", Text(r####"Độ dài đường gấp khúc"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"gap-khuc"####)),
                    ("title", Text(r####"Độ dài đường gấp khúc"####)),
                    ("summary", Text(r####"Độ dài đường gấp khúc bằng tổng độ dài các đoạn thẳng. Đo cùng một đơn vị rồi mới cộng."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đường gấp khúc có ba đoạn dài $4$ xentimét, $5$ xentimét và $6$ xentimét. Cả đường dài bao nhiêu xentimét?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Cộng $4+5$ được $9$."####)),
                                    ("why", Text(r####"Hai đoạn đầu cùng đơn vị xentimét, nên cộng được."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Cộng tiếp $9+6=15$ xentimét."####)),
                                    ("why", Text(r####"Đoạn thứ ba cũng tính bằng xentimét. Tổng ba đoạn là độ dài cả đường."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Đường gấp khúc dài $15$ xentimét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"4+5+6"####)),
                                    ("expect", Text(r####"15"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hai đoạn $8$ xentimét và $7$ xentimét. Tổng dài bao nhiêu?"####)),
                            ("answer", Text(r####"Tổng dài $15$ xentimét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"8+7"####)),
                                    ("expect", Text(r####"15"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai đoạn cùng đơn vị xentimét. Cộng độ dài được độ dài đường gấp khúc hai đoạn."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình tam giác có ba cạnh $3$, $4$ và $5$ xentimét. Chu vi bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Chu vi bằng $12$ xentimét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3+4+5"####)),
                                    ("expect", Text(r####"12"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chu vi là tổng độ dài các cạnh. Ba cạnh cùng đơn vị nên cộng được."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đoạn $20$ xentimét bớt đi $6$ xentimét. Còn bao nhiêu?"####)),
                            ("answer", Text(r####"Còn $14$ xentimét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"20-6"####)),
                                    ("expect", Text(r####"14"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bớt một phần của đoạn thì lấy hiệu hai độ dài cùng đơn vị."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Length of a broken line"####)),
                    ("figure", Text(r####"segment"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"met-cm"####)),
                    ("title", Text(r####"Mét và xentimét"####)),
                    ("summary", Text(r####"Một mét bằng $100$ xentimét. Đổi mét ra xentimét thì nhân với $100$. Đổi xentimét ra mét thì chia cho $100$ khi số xentimét chia hết cho $100$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đổi $3$ mét ra xentimét và đổi $200$ xentimét ra mét."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Ba mét bằng $3\times 100=300$ xentimét."####)),
                                    ("why", Text(r####"Mỗi mét có một trăm xentimét. Nhân số mét với $100$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Hai trăm xentimét bằng $200:100=2$ mét."####)),
                                    ("why", Text(r####"Chia cho $100$ vì một mét chứa đúng một trăm xentimét."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Ba mét bằng $300$ xentimét và $200$ xentimét bằng $2$ mét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3*100"####)),
                                    ("expect", Text(r####"300"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"200/100"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đổi $5$ mét ra xentimét."####)),
                            ("answer", Text(r####"Bằng $500$ xentimét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5*100"####)),
                                    ("expect", Text(r####"500"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân số mét với $100$. Năm mét là năm trăm xentimét."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đổi $400$ xentimét ra mét."####)),
                            ("answer", Text(r####"Bằng $4$ mét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"400/100"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia số xentimét cho $100$. Bốn trăm xentimét là bốn mét."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một đoạn $1$ mét nối với một đoạn $20$ xentimét. Cả đoạn dài bao nhiêu xentimét?"####)),
                            ("answer", Text(r####"Cả đoạn dài $120$ xentimét."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"100+20"####)),
                                    ("expect", Text(r####"120"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đổi mét ra xentimét trước khi cộng. Một mét là $100$ xentimét, thêm $20$ được $120$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Metres and centimetres"####)),
                    ("figure", Text(r####"ruler"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Length of a broken line"####)),
        ]),
        Object(&[
            ("id", Text(r####"kinh-te-2"####)),
            ("title", Text(r####"Toán và kinh tế trong đời sống"####)),
            ("titleEn", Text(r####"Everyday maths and economics"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"tiet-kiem"####)),
                    ("title", Text(r####"Tiết kiệm để mua sách"####)),
                    ("titleEn", Text(r####"Saving for a book"####)),
                    ("summary", Text(r####"Đặt mục tiêu rồi tính xem còn thiếu bao nhiêu. Các số tiền trong bài đều tính bằng nghìn đồng."####)),
                    ("dataNote", Text(r####"Số liệu giả định."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Sách giá 35 nghìn đồng. Mai đã dành được 12 nghìn đồng. Mai cần thêm bao nhiêu nghìn đồng?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Mai đã có 12 nghìn đồng."####)),
                                    ("why", Text(r####"Tiền đã có cộng với phần còn thiếu vừa bằng giá sách."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được $35-12=23$."####)),
                                    ("why", Text(r####"Lấy giá sách trừ số tiền đã có."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 23 nghìn đồng."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"35-12"####)),
                                    ("expect", Text(r####"23"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Sách giá 28 nghìn đồng. Mai đã dành được 15 nghìn đồng. Mai cần thêm bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 13 nghìn đồng."####)),
                            ("why", Text(r####"Lấy giá sách trừ số tiền đã có. Ta tính được $28-15=13$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"28-15"####)),
                                    ("expect", Text(r####"13"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Lấy giá sách trừ số tiền đã có."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(13)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Sách giá 50 nghìn đồng. Mai đã dành được 26 nghìn đồng. Mai cần thêm bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 24 nghìn đồng."####)),
                            ("why", Text(r####"Lấy giá sách trừ số tiền đã có. Ta tính được $50-26=24$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"50-26"####)),
                                    ("expect", Text(r####"24"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Lấy giá sách trừ số tiền đã có."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(24)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Sách giá 82 nghìn đồng. Mai đã dành được 47 nghìn đồng. Mai cần thêm bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 35 nghìn đồng."####)),
                            ("why", Text(r####"Lấy giá sách trừ số tiền đã có. Ta tính được $82-47=35$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"82-47"####)),
                                    ("expect", Text(r####"35"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Lấy giá sách trừ số tiền đã có."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(35)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Sách giá 64 nghìn đồng. Mai đã có 38 nghìn đồng và mẹ cho thêm 10 nghìn đồng. Mai còn cần thêm bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 16 nghìn đồng."####)),
                            ("why", Text(r####"Lấy giá sách trừ lần lượt số tiền Mai đã có và số tiền mẹ cho. Ta tính được $64-38-10=16$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"64-38-10"####)),
                                    ("expect", Text(r####"16"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                ]),
                Object(&[
                    ("id", Text(r####"gio-hang"####)),
                    ("title", Text(r####"Giỏ hàng hai món"####)),
                    ("titleEn", Text(r####"A two-item basket"####)),
                    ("summary", Text(r####"Trước khi mua hàng, cộng giá từng món để biết cần mang bao nhiêu tiền."####)),
                    ("dataNote", Text(r####"Số liệu giả định."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Một hộp bút giá 24 nghìn đồng và một quyển sổ giá 18 nghìn đồng. Mua cả hai hết bao nhiêu nghìn đồng?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Cả hai giá đều tính bằng nghìn đồng."####)),
                                    ("why", Text(r####"Tổng tiền gồm giá của cả hai món khi không có phụ phí hay giảm giá."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được $24+18=42$."####)),
                                    ("why", Text(r####"Cộng giá hộp bút với giá quyển sổ."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 42 nghìn đồng."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"24+18"####)),
                                    ("expect", Text(r####"42"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Một hộp bút giá 12 nghìn đồng và một quyển sổ giá 15 nghìn đồng. Mua cả hai hết bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 27 nghìn đồng."####)),
                            ("why", Text(r####"Cộng giá hộp bút với giá quyển sổ. Ta tính được $12+15=27$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"12+15"####)),
                                    ("expect", Text(r####"27"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Cộng giá hộp bút với giá quyển sổ."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(27)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một hộp bút giá 35 nghìn đồng và một quyển sổ giá 27 nghìn đồng. Mua cả hai hết bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 62 nghìn đồng."####)),
                            ("why", Text(r####"Cộng giá hộp bút với giá quyển sổ. Ta tính được $35+27=62$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"35+27"####)),
                                    ("expect", Text(r####"62"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Cộng giá hộp bút với giá quyển sổ."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(62)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một hộp bút giá 46 nghìn đồng và một quyển sổ giá 49 nghìn đồng. Mua cả hai hết bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 95 nghìn đồng."####)),
                            ("why", Text(r####"Cộng giá hộp bút với giá quyển sổ. Ta tính được $46+49=95$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"46+49"####)),
                                    ("expect", Text(r####"95"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Cộng giá hộp bút với giá quyển sổ."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(95)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Mua một hộp bút giá 24 nghìn đồng, một quyển sổ giá 18 nghìn đồng và một cục tẩy giá 5 nghìn đồng. Mua cả ba món hết bao nhiêu nghìn đồng?"####)),
                            ("answer", Text(r####"Kết quả là 47 nghìn đồng."####)),
                            ("why", Text(r####"Cộng giá của cả ba món để biết tổng số tiền phải trả. Ta tính được $24+18+5=47$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"24+18+5"####)),
                                    ("expect", Text(r####"47"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
        ]),
    ])),
]);
