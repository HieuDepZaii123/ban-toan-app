use super::{Node, Node::*};

pub(super) static LOP10: Node = Object(&[
    ("grade", Int(10)),
    ("band", Text(r####"thpt"####)),
    ("title", Text(r####"Mệnh đề, bất phương trình hai ẩn, hàm số bậc hai, vectơ, tọa độ, tổ hợp và thống kê."####)),
    ("titleEn", Text(r####"Propositions, linear inequalities in two variables, quadratic functions, vectors, coordinates, combinatorics and statistics."####)),
    ("chapters", List(&[
        Object(&[
            ("id", Text(r####"menh-de"####)),
            ("title", Text(r####"Mệnh đề và tập hợp"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"menh-de-bai"####)),
                    ("title", Text(r####"Mệnh đề"####)),
                    ("summary", Text(r####"Mệnh đề là câu khẳng định hoặc đúng hoặc sai, không thể vừa đúng vừa sai. Phủ định của một mệnh đề đúng là mệnh đề sai, và ngược lại."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Xét mệnh đề $P$: "$6$ là số chẵn". Nêu tính đúng sai của $P$ và của phủ định $P$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Mệnh đề $P$ đúng vì $6$ chia cho $2$ dư $0$."####)),
                                    ("why", Text(r####"Số chẵn là số nguyên chia hết cho $2$. Phép chia này cho số dư bằng không."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Phủ định của $P$ là câu "$6$ không phải số chẵn", và câu này sai."####)),
                                    ("why", Text(r####"Đúng và sai đổi chỗ khi lấy phủ định. Không có trường hợp thứ ba."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Mệnh đề $P$ đúng và phủ định của $P$ sai."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Mod(6,2)"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Mệnh đề "$3\cdot 4=11$" đúng hay sai?"####)),
                            ("answer", Text(r####"Mệnh đề sai."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3*4"####)),
                                    ("expect", Text(r####"12"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tích $3$ với $4$ bằng $12$, khác $11$, nên câu khẳng định đó sai."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Mệnh đề "$9$ là số chính phương" đúng hay sai?"####)),
                            ("answer", Text(r####"Mệnh đề đúng, vì $3^2=9$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3**2"####)),
                                    ("expect", Text(r####"9"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Một số chính phương là bình phương của một số nguyên. Bình phương của $3$ khớp số đã cho."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Mệnh đề "$7$ là số lẻ" đúng hay sai?"####)),
                            ("answer", Text(r####"Mệnh đề đúng, vì $7$ chia $2$ dư $1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Mod(7,2)"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Số lẻ chia cho $2$ dư $1$. Phép chia này xác nhận mệnh đề."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Mệnh đề "$7^2-1=48$" có phủ định là mệnh đề nào, và phủ định đó đúng hay sai?"####)),
                            ("answer", Text(r####"Phủ định là "$7^2-1\ne48$", và phủ định này sai."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"7**2-1"####)),
                                    ("expect", Text(r####"48"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Ta có $7^2-1=48$ nên mệnh đề đã cho đúng, do đó phủ định của nó sai. Lấy phủ định chỉ đổi dấu bằng thành khác, không đổi giá trị đúng sai của phép tính."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"Phủ định là "$7^2-1\ne48$", và phủ định này sai."####),
                                    Text(r####"Phủ định là "$7^2-1=48$", và phủ định này đúng."####),
                                    Text(r####"Phủ định là "$7^2-1\ne48$", và phủ định này đúng."####),
                                ])),
                                ("correct", Int(0)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Propositions"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"phep-tap"####)),
                    ("title", Text(r####"Các phép toán tập hợp"####)),
                    ("summary", Text(r####"Với hai tập hữu hạn, $n(A\cup B)=n(A)+n(B)-n(A\cap B)$. Hiệu $A\setminus B$ gồm phần tử thuộc $A$ và không thuộc $B$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Có $20$ bạn học Toán, $15$ bạn học Văn và $8$ bạn học cả hai. Có bao nhiêu bạn học ít nhất một môn?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Dùng $n(A\cup B)=20+15-8$."####)),
                                    ("why", Text(r####"Tám bạn học cả hai đã nằm trong số $20$ và trong số $15$, nên bị đếm hai lần nếu chỉ cộng."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Hợp có $27$ phần tử."####)),
                                    ("why", Text(r####"Phép $20+15-8$ ra $27$. Đây là số bạn thuộc ít nhất một trong hai tập."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Có $27$ bạn học ít nhất một môn."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"20+15-8"####)),
                                    ("expect", Text(r####"27"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cho $n(A)=12$, $n(B)=9$ và $n(A\cap B)=4$. Tính $n(A\cup B)$."####)),
                            ("answer", Text(r####"Hợp có $17$ phần tử."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"12+9-4"####)),
                                    ("expect", Text(r####"17"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Phần giao đã được tính trong cả hai tập, nên phải trừ đúng một lần."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hai tập rời nhau có $6$ và $5$ phần tử. Hợp có bao nhiêu phần tử?"####)),
                            ("answer", Text(r####"Hợp có $11$ phần tử."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"6+5"####)),
                                    ("expect", Text(r####"11"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Giao rỗng nên không có phần tử nào bị đếm hai lần."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tập $A$ có $10$ phần tử và $A\cap B$ có $3$ phần tử. Hiệu $A\setminus B$ có bao nhiêu phần tử?"####)),
                            ("answer", Text(r####"Hiệu có $7$ phần tử."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"10-3"####)),
                                    ("expect", Text(r####"7"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hiệu bỏ khỏi $A$ đúng các phần tử đã thuộc giao."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Lớp có $40$ học sinh, trong đó $25$ bạn thích bóng đá, $18$ bạn thích bóng rổ và $6$ bạn không thích môn nào. Có bao nhiêu bạn thích cả hai môn?"####)),
                            ("answer", Text(r####"Có $9$ bạn thích cả hai môn."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"25+18-(40-6)"####)),
                                    ("expect", Text(r####"9"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Số bạn thích ít nhất một môn là $40-6=34$. Áp dụng $n(A\cap B)=n(A)+n(B)-n(A\cup B)$ được $25+18-34=9$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Set operations"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Propositions and sets"####)),
        ]),
        Object(&[
            ("id", Text(r####"bpt-hai-an"####)),
            ("title", Text(r####"Bất phương trình và hệ bất phương trình bậc nhất hai ẩn"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"bpt-hai"####)),
                    ("title", Text(r####"Bất phương trình bậc nhất hai ẩn"####)),
                    ("summary", Text(r####"Nghiệm của $ax+by\le c$ là một nửa mặt phẳng, gồm đường biên khi bất phương trình không chặt. Miền nghiệm là giao của các nửa mặt phẳng nếu có thêm điều kiện dấu."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Miền $x+y\le 4$, $x\ge 0$, $y\ge 0$. Điểm $(1;2)$ có thuộc miền không, và biên $x+y=4$ cắt trục tung tại đâu?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tại $(1;2)$ ta có $1+2=3\le 4$, đồng thời cả hai tọa độ không âm."####)),
                                    ("why", Text(r####"Cả ba bất phương trình đều đúng, nên điểm thuộc giao của ba nửa mặt phẳng."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Giao của $x=0$ và $x+y=4$ là điểm $(0;4)$."####)),
                                    ("why", Text(r####"Trên trục tung, hoành độ bằng $0$. Thế vào đường biên được tung độ $4$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Điểm $(1;2)$ thuộc miền. Biên cắt trục tung tại $(0;4)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve([x+y-4, x],[x,y])[y]"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Điểm $(3;2)$ có thuộc miền $x+y\le 4$, $x\ge 0$, $y\ge 0$ không?"####)),
                            ("answer", Text(r####"Không thuộc miền."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3+2"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tổng hai tọa độ lớn hơn $4$, nên sai bất phương trình chính của miền."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đường $x+2y=6$ cắt trục hoành tại điểm nào?"####)),
                            ("answer", Text(r####"Cắt tại $(6;0)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve([x+2*y-6, y],[x,y])[x]"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Trên trục hoành, tung độ bằng $0$. Thế vào đường thẳng được hoành độ."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Điểm $(0;0)$ có thuộc nửa mặt phẳng $x+y\le 4$ không?"####)),
                            ("answer", Text(r####"Có, gốc tọa độ thuộc nửa mặt phẳng đó."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"0+0"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tổng hai tọa độ bằng $0$, và $0$ không vượt quá $4$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tìm giá trị nguyên lớn nhất của $m$ để điểm $(2;\ m)$ thuộc miền nghiệm của bất phương trình $3x+2y\le14$."####)),
                            ("answer", Text(r####"Giá trị lớn nhất là $m=4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(3*2+2*x-14, x)[0]"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Thay $x=2$ vào được $6+2m\le14$, tức $m\le4$. Giá trị $m=4$ làm hai vế bằng nhau nên điểm nằm trên đường biên và vẫn thuộc miền nghiệm."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Linear inequalities in two variables"####)),
                    ("figure", Text(r####"segment"####)),
                    ("topicId", Text(r####"ineq"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"he-bpt"####)),
                    ("title", Text(r####"Hệ bất phương trình bậc nhất hai ẩn"####)),
                    ("summary", Text(r####"Miền nghiệm của hệ là giao các nửa mặt phẳng. Mỗi đỉnh của đa giác là giao của hai đường biên và phải thỏa mọi bất phương trình còn lại."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tìm giao của $x=3$ và $x+y=4$ trong hệ $x\ge 0$, $y\ge 0$, $x+y\le 4$, $x\le 3$, rồi kiểm tra điểm đó."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Hai đường cắt nhau tại $(3;1)$."####)),
                                    ("why", Text(r####"Từ $x=3$ thế vào $x+y=4$ được $y=1$. Hai phương trình bậc nhất độc lập có đúng một nghiệm."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Điểm $(3;1)$ thỏa $y\ge 0$ và $x\le 3$."####)),
                                    ("why", Text(r####"Các bất phương trình còn lại đều đúng, nên giao này là một đỉnh của miền, không bị loại."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Một đỉnh của miền là $(3;1)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve([x-3, x+y-4],[x,y])[y]"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tìm giao của $x=0$ và $x+y=4$."####)),
                            ("answer", Text(r####"Giao là điểm $(0;4)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve([x, x+y-4],[x,y])[y]"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Một điểm thuộc miền khi mọi bất phương trình của hệ đều đúng tại điểm đó."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Điểm $(4;0)$ có phải đỉnh của miền $x\le 3$, $x+y\le 4$, $x\ge 0$, $y\ge 0$ không?"####)),
                            ("answer", Text(r####"Không, vì hoành độ $4$ vượt quá $3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"4-3"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Giao của hai biên chưa đủ. Điểm còn phải thỏa mọi bất phương trình khác của hệ."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Trên bốn đỉnh $(0;0)$, $(3;0)$, $(3;1)$, $(0;4)$, giá trị lớn nhất của $x+2y$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Giá trị lớn nhất bằng $8$, tại $(0;4)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"0+2*4"####)),
                                    ("expect", Text(r####"8"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hàm bậc nhất trên đa giác đóng đạt lớn nhất tại một đỉnh. Đã xét đủ bốn đỉnh."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Systems of linear inequalities in two variables"####)),
                    ("figure", Text(r####"feasible-region"####)),
                    ("topicId", Text(r####"ineq"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Linear inequalities and systems in two variables"####)),
        ]),
        Object(&[
            ("id", Text(r####"ham-bac-hai"####)),
            ("title", Text(r####"Hàm số bậc hai"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"do-thi"####)),
                    ("title", Text(r####"Hàm số bậc hai và đồ thị"####)),
                    ("summary", Text(r####"Parabol $y=ax^2+bx+c$ với $a\neq 0$ có hoành độ đỉnh $x=-\frac{b}{2a}$ và tung độ đỉnh $-\frac{\Delta}{4a}$, trong đó $\Delta=b^2-4ac$. Nếu $a>0$ thì bề lõm quay lên và đỉnh là giá trị nhỏ nhất. Nếu $a<0$ thì bề lõm quay xuống và đỉnh là giá trị lớn nhất."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Với $y=x^2-4x+1$, tìm đỉnh và cho biết đó là giá trị nhỏ nhất hay lớn nhất."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Hoành độ đỉnh bằng $-\frac{-4}{2}=2$. Tung độ bằng $-\frac{\Delta}{4a}=-\frac{12}{4}=-3$."####)),
                                    ("why", Text(r####"Biệt thức $\Delta=16-4=12$. Công thức tung độ đỉnh là trừ biệt thức chia cho $4a$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Vì $a=1>0$, bề lõm quay lên và $-3$ là giá trị nhỏ nhất."####)),
                                    ("why", Text(r####"Dấu của hệ số bậc hai quyết định chiều bề lõm. Đỉnh là điểm thấp nhất khi bề lõm quay lên."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Đỉnh là $(2;-3)$ và đó là giá trị nhỏ nhất."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"-((-4)**2-4*1*1)/(4*1)"####)),
                                    ("expect", Text(r####"-3"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tìm hoành độ đỉnh của $y=x^2-6x+5$."####)),
                            ("answer", Text(r####"Hoành độ đỉnh bằng $3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"-(-6)/(2*1)"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tung độ đỉnh bằng trừ biệt thức chia cho bốn lần hệ số bậc hai."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tìm tung độ đỉnh của $y=x^2-6x+5$."####)),
                            ("answer", Text(r####"Tung độ đỉnh bằng $-4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"-((-6)**2-4*1*5)/(4*1)"####)),
                                    ("expect", Text(r####"-4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Biệt thức bằng $36-20=16$. Tung độ đỉnh là $-16$ chia cho $4$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hệ số bậc hai của $y=-2x^2+x$ cho bề lõm quay về phía nào?"####)),
                            ("answer", Text(r####"Bề lõm quay xuống, vì hệ số bậc hai âm."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"-(2)"####)),
                                    ("expect", Text(r####"-2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Dấu âm của hệ số bậc hai là điều kiện đủ để bề lõm quay xuống."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Quadratic functions and their graphs"####)),
                    ("figure", Text(r####"parabola"####)),
                    ("topicId", Text(r####"quadratic"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Text(r####"quadratic"####)),
                ]),
                Object(&[
                    ("id", Text(r####"dau-tam-thuc"####)),
                    ("title", Text(r####"Dấu của tam thức bậc hai"####)),
                    ("summary", Text(r####"Nếu $a\neq 0$ và $\Delta>0$ thì hai nghiệm chia trục hoành thành ba khoảng. Dấu ở hai khoảng ngoài cùng trùng dấu của $a$, và đổi khi đi qua mỗi nghiệm đơn."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Xét dấu $f(x)=x^2-5x+6$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Hai nghiệm là $x=2$ và $x=3$, hệ số bậc hai bằng $1>0$."####)),
                                    ("why", Text(r####"Tam thức phân tích $(x-2)(x-3)$. Dấu khoảng ngoài cùng trùng dấu dương của hệ số bậc hai."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Trên $(2;3)$ tam thức âm. Tại $x=\frac{5}{2}$, giá trị bằng $-\frac{1}{4}$."####)),
                                    ("why", Text(r####"Một điểm trong khoảng giữa đủ cho cả khoảng, vì dấu chỉ đổi khi đi qua nghiệm."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Tam thức dương ngoài đoạn $[2;3]$, âm trên $(2;3)$, và bằng $0$ tại hai nghiệm."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(x**2-5*x+6, x)[0]"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"solve(x**2-5*x+6, x)[1]"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Giá trị của $x^2-5x+6$ tại $x=\frac{5}{2}$ âm hay dương?"####)),
                            ("answer", Text(r####"Giá trị bằng $-\frac{1}{4}$, nên âm."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(5,2)**2-5*Rational(5,2)+6"####)),
                                    ("expect", Text(r####"Rational(-1,4)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hệ số bậc hai dương nên tam thức âm đúng giữa hai nghiệm."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hai nghiệm của $-x^2+1=0$ là gì?"####)),
                            ("answer", Text(r####"Hai nghiệm là $x=-1$ và $x=1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(-x**2+1, x)[0]"####)),
                                    ("expect", Text(r####"-1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hệ số bậc hai âm, nên khoảng ngoài hai nghiệm mang dấu âm."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tại $x=0$, $-x^2+1$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Giá trị bằng $1$, nên khoảng $(-1;1)$ dương."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"-0**2+1"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Một điểm trong khoảng giữa đủ kết luận dấu của cả khoảng."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Sign of a quadratic expression"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"quadratic"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Text(r####"quadratic"####)),
                ]),
                Object(&[
                    ("id", Text(r####"bpt-bac-hai"####)),
                    ("title", Text(r####"Bất phương trình bậc hai"####)),
                    ("summary", Text(r####"Lập bảng dấu của tam thức $ax^2+bx+c$ với $a\neq 0$. Tập nghiệm là hợp các khoảng có dấu đúng chiều bất phương trình. Bất phương trình không chặt nhận thêm các nghiệm của tam thức."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Giải $x^2-5x+6\le 0$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tam thức có hai nghiệm $2$ và $3$, và âm trên khoảng giữa."####)),
                                    ("why", Text(r####"Hệ số bậc hai dương. Dấu âm nằm giữa hai nghiệm đơn."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Bất phương trình có dấu nhỏ hơn hoặc bằng, nên tập nghiệm là $[2;3]$."####)),
                                    ("why", Text(r####"Hai đầu mút làm tam thức bằng $0$, và $0$ thỏa bất phương trình không chặt."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Tập nghiệm là $[2;3]$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve_univariate_inequality(x**2-5*x+6<=0, x, relational=False)"####)),
                                    ("expect", Text(r####"Interval(2, 3)"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Giải $x^2-4>0$."####)),
                            ("answer", Text(r####"Tập nghiệm là $(-\infty;-2)\cup(2;+\infty)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve_univariate_inequality(x**2-4>0, x, relational=False)"####)),
                                    ("expect", Text(r####"Union(Interval.open(-oo, -2), Interval.open(2, oo))"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bất phương trình chặt loại hai nghiệm. Hệ số bậc hai dương nên giữ hai khoảng ngoài."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Giải $x^2-4\le 0$."####)),
                            ("answer", Text(r####"Tập nghiệm là $[-2;2]$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve_univariate_inequality(x**2-4<=0, x, relational=False)"####)),
                                    ("expect", Text(r####"Interval(-2, 2)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Dấu nhỏ hơn hoặc bằng nhận cả hai nghiệm và khoảng ở giữa."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Số $x=3$ có thuộc tập nghiệm của $x^2-5x+6\le 0$ không?"####)),
                            ("answer", Text(r####"Có, vì $x=3$ là một nghiệm của tam thức."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(x**2-5*x+6, x)[1]"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bất phương trình không chặt nhận nghiệm làm tam thức bằng không."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Có bao nhiêu số nguyên $x$ thỏa mãn bất phương trình $-x^2+3x+10>0$?"####)),
                            ("answer", Text(r####"Có $6$ số nguyên."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5-(-2)-1"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân hai vế với $-1$ và đổi chiều được $x^2-3x-10<0$, tức $(x+2)(x-5)<0$ nên $-2<x<5$. Các số nguyên là $-1;\ 0;\ 1;\ 2;\ 3;\ 4$, có $6$ số."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Quadratic inequalities"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"ineq"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"quy-ve-bac-hai"####)),
                    ("title", Text(r####"Phương trình quy về phương trình bậc hai"####)),
                    ("summary", Text(r####"Với phương trình chứa căn bậc hai, điều kiện cần gồm căn thức xác định và vế còn lại không âm. Bình phương là hệ quả, chưa đủ. Mỗi nghiệm của phương trình mới phải được thử lại."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Giải $\sqrt{x+1}=x-1$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Điều kiện cần là $x\ge 1$. Bình phương được $x(x-3)=0$, nên các ứng viên là $0$ và $3$."####)),
                                    ("why", Text(r####"Bình phương bảo toàn đẳng thức nên chỉ là điều kiện cần. Phương trình hệ quả có hai nghiệm."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Loại $x=0$ vì không thỏa $x\ge 1$. Giữ $x=3$."####)),
                                    ("why", Text(r####"Tại $x=3$, hai vế cùng bằng $2$. Nghiệm bị loại không được ghi vào tập nghiệm."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Nghiệm duy nhất là $x=3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(Eq(sqrt(x+1), x-1), x)[0]"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Giải $\sqrt{x}=x-2$."####)),
                            ("answer", Text(r####"Nghiệm duy nhất là $x=4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(Eq(sqrt(x), x-2), x)[0]"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bình phương cho điều kiện cần. Nghiệm còn phải thỏa phương trình ban đầu."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Phương trình sau khi bình phương $\sqrt{x+1}=x-1$ có ứng viên $x=0$. Ứng viên này có được giữ không?"####)),
                            ("answer", Text(r####"Không được giữ, vì $0$ không thuộc điều kiện $x\ge 1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve((x+1)-(x-1)**2, x)[0]"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Ứng viên của phương trình hệ quả vẫn phải đối chiếu với điều kiện và với phương trình ban đầu."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Giải $x^2=9$ trong số thực."####)),
                            ("answer", Text(r####"Hai nghiệm là $x=-3$ và $x=3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(x**2-9, x)[1]"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Phương trình $x^2=a$ với $a>0$ có hai nghiệm đối nhau. Cả hai đều được giữ khi không có điều kiện phụ."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính tổng các nghiệm của phương trình $|2x-1|=x+2$."####)),
                            ("answer", Text(r####"Hai nghiệm là $3$ và $-\frac{1}{3}$, nên tổng bằng $\frac{8}{3}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(2*x-1-(x+2), x)[0]+solve(1-2*x-(x+2), x)[0]"####)),
                                    ("expect", Text(r####"8/3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia hai trường hợp: $2x-1=x+2$ cho $x=3$, và $1-2x=x+2$ cho $x=-\frac13$. Cả hai đều thỏa điều kiện $x+2\ge0$, nên tổng là $3-\frac13=\frac83$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Equations reducible to quadratics"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"quadratic"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Quadratic functions"####)),
        ]),
        Object(&[
            ("id", Text(r####"luong-giac"####)),
            ("title", Text(r####"Hệ thức lượng trong tam giác"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"gtlg"####)),
                    ("title", Text(r####"Giá trị lượng giác của góc từ $0^\circ$ đến $180^\circ$"####)),
                    ("summary", Text(r####"Với góc $\alpha$ từ $0^\circ$ đến $180^\circ$, $\sin(180^\circ-\alpha)=\sin\alpha$ và $\cos(180^\circ-\alpha)=-\cos\alpha$. Sin không âm trên đoạn này. Côsin âm khi góc lớn hơn $90^\circ$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $\sin 150^\circ$ và $\cos 150^\circ$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Góc $150^\circ$ bù với $30^\circ$, nên $\sin 150^\circ=\sin 30^\circ=\frac{1}{2}$."####)),
                                    ("why", Text(r####"Công thức góc bù giữ nguyên sin. Giá trị sin của $30^\circ$ bằng $\frac{1}{2}$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Côsin đổi dấu: $\cos 150^\circ=-\cos 30^\circ=-\frac{\sqrt{3}}{2}$."####)),
                                    ("why", Text(r####"Công thức góc bù là $\cos(180^\circ-\alpha)=-\cos\alpha$. Góc $150^\circ$ ở góc phần tư thứ hai nên côsin âm."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Sin bằng $\frac{1}{2}$ và côsin bằng $-\frac{\sqrt{3}}{2}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sin(5*pi/6)"####)),
                                    ("expect", Text(r####"Rational(1,2)"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"cos(5*pi/6)"####)),
                                    ("expect", Text(r####"-sqrt(3)/2"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $\sin 90^\circ$."####)),
                            ("answer", Text(r####"Sin bằng $1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sin(pi/2)"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Góc vuông có sin bằng $1$ và côsin bằng $0$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $\cos 120^\circ$."####)),
                            ("answer", Text(r####"Côsin bằng $-\frac{1}{2}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"cos(2*pi/3)"####)),
                                    ("expect", Text(r####"Rational(-1,2)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Sin của góc bù bằng sin của góc đó, còn côsin thì đổi dấu."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $\sin 0^\circ$."####)),
                            ("answer", Text(r####"Sin bằng $0$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sin(0)"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Góc $0^\circ$ nằm trên cạnh đầu của đường tròn lượng giác, tung độ bằng $0$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cho góc $\alpha$ với $90^\circ<\alpha<180^\circ$ và $\sin\alpha=\frac{3}{5}$. Giá trị của $\cos\alpha$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Côsin bằng $-\frac{4}{5}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"-sqrt(1-Rational(3,5)**2)"####)),
                                    ("expect", Text(r####"-4/5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Từ $\sin^2\alpha+\cos^2\alpha=1$ có $\cos^2\alpha=\frac{16}{25}$ nên $\cos\alpha=\pm\frac45$. Góc tù có côsin âm nên $\cos\alpha=-\frac45$."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$-\frac{4}{5}$"####),
                                    Text(r####"$\frac{4}{5}$"####),
                                    Text(r####"$-\frac{3}{5}$"####),
                                    Text(r####"$-\frac{3}{4}$"####),
                                ])),
                                ("correct", Int(0)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Trigonometric values of angles from $0^\circ$ to $180^\circ$"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"trig"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"dinh-li-sin"####)),
                    ("title", Text(r####"Định lí sin"####)),
                    ("summary", Text(r####"Trong một tam giác, $\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}=2R$. Mỗi cạnh đứng với sin của góc đối diện cạnh đó."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cạnh đối diện góc $30^\circ$ bằng $6$. Đường kính đường tròn ngoại tiếp bằng bao nhiêu?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Định lí sin cho $\frac{6}{\sin 30^\circ}=2R$."####)),
                                    ("why", Text(r####"Trong một tam giác, độ dài một cạnh chia cho sin của góc đối diện bằng đường kính đường tròn ngoại tiếp."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Vì $\sin 30^\circ=\frac{1}{2}$, ta có $2R=12$."####)),
                                    ("why", Text(r####"Chia cho $\frac{1}{2}$ là nhân với $2$. Đường kính chính là $2R$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Đường kính bằng $12$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"6/sin(pi/6)"####)),
                                    ("expect", Text(r####"12"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Góc $A=30^\circ$, góc $B=45^\circ$ và cạnh $a=\sqrt{2}$. Tính cạnh $b$."####)),
                            ("answer", Text(r####"Cạnh $b$ bằng $2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(2)*(sin(pi/4)/sin(pi/6))"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Định lí sin gắn mỗi cạnh với sin của góc đối diện cạnh ấy."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cạnh đối diện góc $90^\circ$ bằng $10$. Bán kính đường tròn ngoại tiếp bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Bán kính bằng $5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"10/sin(pi/2)/2"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Sin của góc vuông bằng $1$, nên cạnh huyền bằng đường kính. Bán kính là một nửa đường kính."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Nếu $\frac{a}{\sin A}=8$ và $\sin B=\frac{1}{2}$, tính cạnh $b$."####)),
                            ("answer", Text(r####"Cạnh $b$ bằng $4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"8*Rational(1,2)"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân tỉ số chung với sin của góc đối diện cạnh cần tìm."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tam giác $ABC$ có $\widehat A=45^\circ$, $\widehat B=75^\circ$ và $BC=4\sqrt{2}$. Tính độ dài cạnh $AB$."####)),
                            ("answer", Text(r####"Cạnh $AB$ bằng $4\sqrt{3}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"4*sqrt(2)*sin(pi/3)/sin(pi/4)"####)),
                                    ("expect", Text(r####"4*sqrt(3)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Góc $C=180^\circ-45^\circ-75^\circ=60^\circ$. Theo định lí sin, $AB=\frac{BC\cdot\sin C}{\sin A}=\frac{4\sqrt2\cdot\frac{\sqrt3}{2}}{\frac{\sqrt2}{2}}=4\sqrt3$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"The sine rule"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"triangle"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"giai-tam-giac"####)),
                    ("title", Text(r####"Giải tam giác"####)),
                    ("summary", Text(r####"Hai cạnh và góc xen giữa xác định một tam giác. Cạnh thứ ba tìm bằng định lí côsin. Diện tích tìm bằng $\frac{1}{2}ab\sin C$ với đúng góc xen giữa."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hai cạnh bằng $5$ và $5$, góc xen giữa bằng $60^\circ$. Tính cạnh thứ ba."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Bình phương cạnh thứ ba bằng $25+25-25=25$."####)),
                                    ("why", Text(r####"Côsin của $60^\circ$ bằng $\frac{1}{2}$, nên số hạng $2ab\cos C$ bằng $25$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Cạnh thứ ba bằng $5$."####)),
                                    ("why", Text(r####"Căn không âm của $25$ là $5$. Ba cạnh bằng nhau, khớp với góc kẹp $60^\circ$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Cạnh thứ ba bằng $5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(5**2+5**2-2*5*5*cos(pi/3))"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hai cạnh $3$ và $4$ kẹp góc $90^\circ$. Cạnh còn lại bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Cạnh còn lại bằng $5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(3**2+4**2-2*3*4*cos(pi/2))"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai cạnh và góc xen giữa xác định một tam giác. Cạnh còn lại theo định lí côsin."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hai cạnh $6$ và $4$ kẹp góc $30^\circ$. Diện tích bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Diện tích bằng $6$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,2)*6*4*sin(pi/6)"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Diện tích dùng sin của góc xen giữa hai cạnh đã chọn."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tam giác đều cạnh $2$ có diện tích bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Diện tích bằng $\sqrt{3}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,2)*2*2*sin(pi/3)"####)),
                                    ("expect", Text(r####"sqrt(3)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Góc xen giữa hai cạnh của tam giác đều bằng $60^\circ$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tam giác $ABC$ có $AB=5$, $AC=3$ và $\widehat A=120^\circ$. Tính độ dài cạnh $BC$."####)),
                            ("answer", Text(r####"Cạnh $BC$ bằng $7$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(3**2+5**2-2*3*5*cos(2*pi/3))"####)),
                                    ("expect", Text(r####"7"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Theo định lí côsin, $BC^2=5^2+3^2-2\cdot5\cdot3\cdot\cos120^\circ=34+15=49$. Vì $\cos120^\circ=-\frac12$ nên số hạng cuối được cộng chứ không trừ, và $BC=7$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Solving triangles"####)),
                    ("figure", Text(r####"triangle"####)),
                    ("topicId", Text(r####"triangle"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Trigonometry in triangles"####)),
        ]),
        Object(&[
            ("id", Text(r####"vecto"####)),
            ("title", Text(r####"Vectơ"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"tong-hieu"####)),
                    ("title", Text(r####"Tổng, hiệu và tích của vectơ với một số"####)),
                    ("summary", Text(r####"Với $\vec u=(x_1;y_1)$ và $\vec v=(x_2;y_2)$, tổng là $(x_1+x_2;y_1+y_2)$ và hiệu là $(x_1-x_2;y_1-y_2)$. Tích $k\vec u$ là $(kx_1;ky_1)$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cho $\vec u=(2;1)$ và $\vec v=(1;-3)$. Tính $\vec u+\vec v$ và $3\vec u$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tổng bằng $(3;-2)$."####)),
                                    ("why", Text(r####"Cộng từng tọa độ: hoành $2+1$, tung $1+(-3)$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Tích $3\vec u$ bằng $(6;3)$."####)),
                                    ("why", Text(r####"Nhân cả hai tọa độ với cùng một số $3$. Thứ tự hoành, tung được giữ."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Tổng là $(3;-2)$ và $3\vec u$ là $(6;3)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2+1"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"1+(-3)"####)),
                                    ("expect", Text(r####"-2"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $(4;1)-(1;3)$."####)),
                            ("answer", Text(r####"Hiệu bằng $(3;-2)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"4-1"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cộng, trừ hoặc nhân từng tọa độ. Hoành và tung được tính riêng."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $2(1;4)$."####)),
                            ("answer", Text(r####"Tích bằng $(2;8)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*4"####)),
                                    ("expect", Text(r####"8"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tích với một số nhân cả hai tọa độ của vectơ."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $2(1;0)+(0;5)$."####)),
                            ("answer", Text(r####"Kết quả là $(2;5)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*1+0"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân trước, rồi cộng từng tọa độ của vectơ còn lại."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cho $\vec a=(2;\ 1)$ và $\vec b=(0;\ 1)$. Biết $\vec c=(4;\ 5)$ được viết là $\vec c=m\vec a+n\vec b$. Tìm $n$."####)),
                            ("answer", Text(r####"Giá trị cần tìm là $n=3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5-1*solve(2*x-4, x)[0]"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hoành độ cho $2m=4$ nên $m=2$. Tung độ cho $m+n=5$ nên $n=5-2=3$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Adding, subtracting and scaling vectors"####)),
                    ("figure", Text(r####"vector-plane"####)),
                    ("topicId", Text(r####"vector"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"tich-vh"####)),
                    ("title", Text(r####"Tích vô hướng"####)),
                    ("summary", Text(r####"Tích vô hướng là $x_1x_2+y_1y_2$. Khi cả hai vectơ khác vectơ không, $\cos(\vec u,\vec v)=\frac{\vec u\cdot\vec v}{|\vec u||\vec v|}$. Hai vectơ vuông góc khi và chỉ khi tích vô hướng bằng $0$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cho $\vec u=(1;2)$ và $\vec v=(3;-1)$. Tính tích vô hướng."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tích từng cặp tọa độ là $1\cdot 3$ và $2\cdot(-1)$."####)),
                                    ("why", Text(r####"Định nghĩa trong mặt phẳng chỉ có hai số hạng này."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Tổng bằng $3-2=1$."####)),
                                    ("why", Text(r####"Cộng hai tích thành phần. Kết quả là một số, chưa phải một vectơ."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Tích vô hướng bằng $1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1*3+2*(-1)"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tích vô hướng của $(2;0)$ và $(0;5)$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Tích vô hướng bằng $0$, nên hai vectơ vuông góc."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*0+0*5"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tích vô hướng trong mặt phẳng là tổng hai tích tọa độ tương ứng."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $\cos$ của góc giữa $(1;2)$ và $(3;-1)$, biết tích vô hướng bằng $1$ và mẫu bằng $\sqrt{50}$."####)),
                            ("answer", Text(r####"Côsin bằng $\frac{\sqrt{2}}{10}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1/sqrt(50)"####)),
                                    ("expect", Text(r####"sqrt(2)/10"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Côsin là tích vô hướng chia cho tích hai độ dài. Mẫu khác $0$ vì cả hai vectơ đều khác vectơ không."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Độ dài vectơ $(3;4)$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Độ dài bằng $5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(3**2+4**2)"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Độ dài là căn không âm của tổng bình phương hai tọa độ."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cho $|\vec a|=2$, $|\vec b|=3$ và góc giữa hai vectơ bằng $120^\circ$. Tích vô hướng $\vec a\cdot\vec b$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Tích vô hướng bằng $-3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*3*cos(2*pi/3)"####)),
                                    ("expect", Text(r####"-3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Ta có $\vec a\cdot\vec b=|\vec a||\vec b|\cos120^\circ=2\cdot3\cdot\left(-\frac12\right)=-3$. Góc tù cho tích vô hướng âm."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$-3$"####),
                                    Text(r####"$3$"####),
                                    Text(r####"$-3\sqrt{3}$"####),
                                    Text(r####"$6$"####),
                                ])),
                                ("correct", Int(0)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"The scalar product"####)),
                    ("figure", Text(r####"vector-plane"####)),
                    ("topicId", Text(r####"vector"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"hoc-may-tiep-10"####)),
                    ("title", Text(r####"Trọng số chú ý và trung bình"####)),
                    ("titleEn", Text(r####"Attention as a weighted mean"####)),
                    ("summary", Text(r####"Một đầu chú ý kết hợp các vectơ giá trị theo từng tọa độ. Ta xét một tọa độ theo trọng số không âm có tổng bằng 1. Trọng số càng lớn thì cùng một thay đổi của giá trị càng ảnh hưởng đến đầu ra."####)),
                    ("dataNote", Text(r####"Thử trên mô phỏng với bộ số riêng. Đặt q bằng 0. Kiểm tra xem trung bình của 2, 4 và 9 có bằng đầu ra không."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hai giá trị 4 và 12 có trọng số lần lượt 1/4 và 3/4. Tính đầu ra."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Bốn phần gồm 4, 12, 12 và 12."####)),
                                    ("why", Text(r####"Hãy coi giá trị thứ hai xuất hiện ba lần và giá trị đầu xuất hiện một lần."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được (4+3 × 12) ÷ 4 = 10."####)),
                                    ("why", Text(r####"Giá trị thứ hai đóng góp ba phần, giá trị đầu đóng góp một phần."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 10."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(4+3*12)/4"####)),
                                    ("expect", Text(r####"10"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hai giá trị 0 và 8 có trọng số lần lượt 1/4 và 3/4. Tính đầu ra."####)),
                            ("answer", Text(r####"Kết quả là 6."####)),
                            ("why", Text(r####"Giá trị thứ hai đóng góp ba phần, giá trị đầu đóng góp một phần. Ta tính được (0+3 × 8) ÷ 4 = 6."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(0+3*8)/4"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Hãy coi giá trị thứ hai xuất hiện ba lần và giá trị đầu xuất hiện một lần."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(6)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hai giá trị 16 và 4 có trọng số lần lượt 1/4 và 3/4. Tính đầu ra."####)),
                            ("answer", Text(r####"Kết quả là 7."####)),
                            ("why", Text(r####"Giá trị thứ hai đóng góp ba phần, giá trị đầu đóng góp một phần. Ta tính được (16+3 × 4) ÷ 4 = 7."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(16+3*4)/4"####)),
                                    ("expect", Text(r####"7"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Hãy coi giá trị thứ hai xuất hiện ba lần và giá trị đầu xuất hiện một lần."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(7)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hai giá trị -4 và 8 có trọng số lần lượt 1/4 và 3/4. Tính đầu ra."####)),
                            ("answer", Text(r####"Kết quả là 5."####)),
                            ("why", Text(r####"Giá trị thứ hai đóng góp ba phần, giá trị đầu đóng góp một phần. Ta tính được (-4+3 × 8) ÷ 4 = 5."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(-4+3*8)/4"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Hãy coi giá trị thứ hai xuất hiện ba lần và giá trị đầu xuất hiện một lần."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(5)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text(r####"Vectors"####)),
        ]),
        Object(&[
            ("id", Text(r####"toa-do"####)),
            ("title", Text(r####"Phương pháp tọa độ trong mặt phẳng"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"duong-thang"####)),
                    ("title", Text(r####"Phương trình đường thẳng"####)),
                    ("summary", Text(r####"Đường $ax+by+c=0$ với $a$ và $b$ không đồng thời bằng $0$ có vectơ pháp tuyến $\vec n=(a;b)$ và một vectơ chỉ phương $\vec u$ thỏa $\vec u\cdot\vec n=0$. Phương trình tham số qua $M_0(x_0;y_0)$ là $x=x_0+ut$, $y=y_0+vt$. Khoảng cách từ $M_0$ đến đường thẳng là $\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cho đường $x+y-4=0$. Nêu một pháp tuyến, một chỉ phương, và khoảng cách từ gốc tọa độ đến đường."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Một vectơ pháp tuyến là $(1;1)$. Một vectơ chỉ phương là $(1;-1)$, vì tích vô hướng bằng $0$."####)),
                                    ("why", Text(r####"Hệ số của $x$ và của $y$ là hai tọa độ pháp tuyến. Chỉ phương vuông góc với pháp tuyến."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Khoảng cách từ $(0;0)$ bằng $\frac{|-4|}{\sqrt{2}}=2\sqrt{2}$."####)),
                                    ("why", Text(r####"Tử là trị tuyệt đối của vế trái tại điểm. Mẫu là độ dài pháp tuyến, khác $0$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Pháp tuyến $(1;1)$, chỉ phương $(1;-1)$, khoảng cách bằng $2\sqrt{2}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1*1+1*(-1)"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"Abs(0+0-4)/sqrt(1**2+1**2)"####)),
                                    ("expect", Text(r####"2*sqrt(2)"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Khoảng cách từ điểm $(1;1)$ đến đường $x+y-4=0$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Khoảng cách bằng $\sqrt{2}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Abs(1+1-4)/sqrt(1**2+1**2)"####)),
                                    ("expect", Text(r####"sqrt(2)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cùng công thức khoảng cách. Tử $|1+1-4|$ bằng $2$, mẫu bằng $\sqrt{2}$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đường $2x-y+3=0$ có pháp tuyến $(2;-1)$. Vectơ $(1;2)$ có phải một chỉ phương không?"####)),
                            ("answer", Text(r####"Có, vì tích vô hướng với pháp tuyến bằng $0$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*1+(-1)*2"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chỉ phương vuông góc với pháp tuyến. Cả hai vectơ đều khác vectơ không."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đường tham số $x=1+2t$, $y=3-t$. Tại $t=2$, điểm có tọa độ nào?"####)),
                            ("answer", Text(r####"Điểm là $(5;1)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1+2*2"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"3-2"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tham số nhân từng tọa độ của chỉ phương rồi cộng vào điểm mốc."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tìm $m>0$ để khoảng cách từ $M(1;\ 2)$ đến đường thẳng $3x+4y+m=0$ bằng $3$."####)),
                            ("answer", Text(r####"Giá trị cần tìm là $m=4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(3*1+4*2+x-15, x)[0]"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Khoảng cách là $\frac{|3+8+m|}{5}=3$ nên $|11+m|=15$, cho $m=4$ hoặc $m=-26$. Chỉ $m=4$ dương."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Equations of a line"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Text(r####"linear"####)),
                ]),
                Object(&[
                    ("id", Text(r####"duong-tron"####)),
                    ("title", Text(r####"Phương trình đường tròn"####)),
                    ("summary", Text(r####"Đường tròn tâm $I(a;b)$ bán kính $R>0$ có phương trình $(x-a)^2+(y-b)^2=R^2$. Một điểm thuộc đường tròn khi khoảng cách từ điểm đó tới tâm bằng $R$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đường tròn $(x-1)^2+(y-2)^2=9$. Nêu tâm, bán kính, và kiểm tra điểm $(4;2)$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tâm là $(1;2)$ và bán kính bằng $3$."####)),
                                    ("why", Text(r####"Vế phải là bình phương bán kính. Căn không âm của $9$ bằng $3$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Khoảng cách từ $(4;2)$ tới tâm bằng $3$, nên điểm thuộc đường tròn."####)),
                                    ("why", Text(r####"Hoành lệch $3$, tung lệch $0$. Khoảng cách bằng bán kính là điều kiện cần và đủ để điểm nằm trên đường tròn."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Tâm $(1;2)$, bán kính $3$, và điểm $(4;2)$ thuộc đường tròn."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt((4-1)**2+(2-2)**2)"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đường tròn tâm $(0;0)$ bán kính $5$ có phương trình nào?"####)),
                            ("answer", Text(r####"Phương trình là $x^2+y^2=25$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5**2"####)),
                                    ("expect", Text(r####"25"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Điểm thuộc đường tròn khi khoảng cách tới tâm bằng bán kính."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Điểm $(0;5)$ có thuộc đường tròn $x^2+y^2=25$ không?"####)),
                            ("answer", Text(r####"Có, vì khoảng cách tới gốc bằng $5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(0**2+5**2)"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Điểm thuộc đường tròn khi bình phương khoảng cách bằng bình phương bán kính."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Bán kính của $(x+2)^2+(y-1)^2=4$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Bán kính bằng $2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(4)"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tâm là $(-2;1)$. Bán kính là căn không âm của vế phải."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Viết phương trình đường tròn đường kính $AB$ với $A(1;\ 2)$ và $B(5;\ 4)$."####)),
                            ("answer", Text(r####"Phương trình là $(x-3)^2+(y-3)^2=5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"((5-1)**2+(4-2)**2)/4"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"(1+5)/2"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tâm là trung điểm $I(3;\ 3)$. Bán kính bình phương bằng $\frac{AB^2}{4}=\frac{16+4}{4}=5$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Equations of a circle"####)),
                    ("figure", Text(r####"circle"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"ba-conic"####)),
                    ("title", Text(r####"Elip, hypebol và parabol"####)),
                    ("summary", Text(r####"Elip $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$ với $a>b>0$ dài theo trục hoành. Hypebol $\frac{x^2}{a^2}-\frac{y^2}{b^2}=1$ là hiệu hai bình phương. Parabol $y^2=2px$ với $p>0$ có tiêu điểm $F\left(\frac{p}{2};0\right)$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Elip $\frac{x^2}{9}+\frac{y^2}{4}=1$ có các bán trục bằng bao nhiêu?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Mẫu dưới $x^2$ là $a^2=9$, nên $a=3$."####)),
                                    ("why", Text(r####"Bán trục lấy căn không âm của mẫu. Không lấy cả mẫu làm độ dài bán trục."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Mẫu dưới $y^2$ là $b^2=4$, nên $b=2$."####)),
                                    ("why", Text(r####"Vì $a>b>0$, trục lớn nằm trên trục hoành và trục nhỏ nằm trên trục tung."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Hai bán trục là $a=3$ và $b=2$, với $a>b>0$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(9)"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"sqrt(4)"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hypebol $\frac{x^2}{9}-\frac{y^2}{4}=1$ có $a$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Số $a$ bằng $3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(9)"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mẫu dưới $x^2$ là $a^2$. Căn không âm của $9$ là $3$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Parabol $y^2=8x$ viết theo dạng $y^2=2px$. Tiêu điểm là điểm nào?"####)),
                            ("answer", Text(r####"Vì $2p=8$ nên $p=4$, tiêu điểm là $F(2;0)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(8/2)/2"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Từ $2p=8$ được $p=4$. Hoành độ tiêu điểm là $p$ chia $2$, bằng $2$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Điểm $(3;0)$ có thuộc elip $\frac{x^2}{9}+\frac{y^2}{4}=1$ không?"####)),
                            ("answer", Text(r####"Có, vì thế vào elip được $1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3**2/9+0"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Điểm thuộc elip khi vế trái của phương trình chính tắc bằng $1$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Elip $\frac{x^2}{25}+\frac{y^2}{9}=1$ có tiêu cự bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Tiêu cự bằng $8$."####)),
                            ("why", Text(r####"Ta có $c^2=25-9=16$ nên $c=4$ và tiêu cự là $2c=8$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*sqrt(25-9)"####)),
                                    ("expect", Text(r####"8"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Ellipses, hyperbolas and parabolas"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Coordinate geometry in the plane"####)),
        ]),
        Object(&[
            ("id", Text(r####"to-hop"####)),
            ("title", Text(r####"Đại số tổ hợp"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"quy-tac"####)),
                    ("title", Text(r####"Quy tắc cộng và quy tắc nhân"####)),
                    ("summary", Text(r####"Quy tắc nhân dùng khi một việc gồm các bước nối tiếp. Quy tắc cộng dùng khi các cách thực hiện loại trừ lẫn nhau. Cộng nhầm một dãy bước sẽ đếm thiếu."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Từ $A$ tới $B$ có $2$ đường, từ $B$ tới $C$ có $3$ đường, và có $4$ đường thẳng từ $A$ tới $C$. Có bao nhiêu cách đi từ $A$ tới $C$ nếu chỉ xét đường qua $B$ hoặc đường thẳng?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Đi qua $B$ có $2\cdot 3=6$ cách."####)),
                                    ("why", Text(r####"Hai chặng nối tiếp, mỗi đường chặng sau ghép được với mỗi đường chặng trước."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Hai kiểu đường loại trừ nhau, nên tổng cộng $6+4=10$ cách."####)),
                                    ("why", Text(r####"Một cách đi không vừa qua $B$ vừa là đường thẳng. Quy tắc cộng áp dụng cho hai trường hợp này."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Có $10$ cách."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*3+4"####)),
                                    ("expect", Text(r####"10"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Một phần ăn gồm một món trong $3$ món và một đồ uống trong $4$ loại. Có bao nhiêu phần ăn?"####)),
                            ("answer", Text(r####"Có $12$ phần ăn."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3*4"####)),
                                    ("expect", Text(r####"12"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Các bước nối tiếp thì nhân. Các trường hợp loại trừ nhau thì cộng."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Chọn một bạn trong $5$ bạn hoặc một bạn trong $4$ bạn của nhóm khác, hai nhóm rời nhau. Có bao nhiêu cách?"####)),
                            ("answer", Text(r####"Có $9$ cách."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5+4"####)),
                                    ("expect", Text(r####"9"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai nhóm rời nhau nên các cách loại trừ nhau và được cộng."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Xếp một chữ số hàng chục từ $2$ chữ số chẵn và một hàng đơn vị từ $3$ chữ số còn lại. Có bao nhiêu số?"####)),
                            ("answer", Text(r####"Có $6$ số."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*3"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai hàng là hai bước nối tiếp, nên nhân số cách của từng hàng."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Có bao nhiêu số tự nhiên chẵn có ba chữ số đôi một khác nhau?"####)),
                            ("answer", Text(r####"Có $328$ số."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"9*8+4*8*8"####)),
                                    ("expect", Text(r####"328"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nếu chữ số hàng đơn vị là $0$ thì có $9\cdot8=72$ số. Nếu hàng đơn vị là một trong $4$ chữ số chẵn khác $0$ thì hàng trăm có $8$ cách (khác $0$ và khác hàng đơn vị), hàng chục có $8$ cách, được $4\cdot8\cdot8=256$ số; tổng là $328$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"The addition and multiplication rules"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"combo"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"hoan-vi"####)),
                    ("title", Text(r####"Hoán vị và chỉnh hợp"####)),
                    ("summary", Text(r####"Hoán vị của $n$ phần tử khác nhau là $n!$. Chỉnh hợp chập $k$ là $A_n^k=n(n-1)\cdots(n-k+1)$. Cả hai đều kể thứ tự."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Có $4$ quyển sách khác nhau xếp vào một hàng. Có bao nhiêu cách xếp?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Xếp đủ bốn quyển và có thứ tự, nên dùng hoán vị $4!$."####)),
                                    ("why", Text(r####"Đổi chỗ hai quyển tạo một cách xếp khác. Mọi quyển đều được dùng."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta có $4!=24$."####)),
                                    ("why", Text(r####"Nhân $4\cdot 3\cdot 2\cdot 1$. Không chia cho giai thừa vì thứ tự được tính là khác nhau."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Có $24$ cách xếp."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"factorial(4)"####)),
                                    ("expect", Text(r####"24"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Số mật khẩu $3$ chữ số khác nhau lập từ năm chữ số $1,2,3,4,5$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Có $60$ mật khẩu."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5*4*3"####)),
                                    ("expect", Text(r####"60"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hoán vị xếp đủ và có thứ tự. Chỉnh hợp chọn một phần và vẫn kể thứ tự."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Chọn lần lượt trưởng và phó từ $5$ bạn. Có bao nhiêu cách?"####)),
                            ("answer", Text(r####"Có $20$ cách."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5*4"####)),
                                    ("expect", Text(r####"20"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai chức vụ khác nhau nên kể thứ tự. Chọn trưởng trước rồi chọn phó trong số bạn còn lại."####)),
                            ("hints", List(&[
                                Text(r####"Sau khi đã chọn trưởng nhóm, những bạn nào còn có thể làm phó nhóm?"####),
                                Text(r####"Với mỗi cách chọn trưởng nhóm, có bao nhiêu cách hoàn tất cặp trưởng và phó?"####),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $3!$."####)),
                            ("answer", Text(r####"Hoán vị bằng $6$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"factorial(3)"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Ba phần tử khác nhau có $3\cdot 2\cdot 1$ cách xếp đủ."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Permutations and arrangements"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"combo"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"to-hop-bai"####)),
                    ("title", Text(r####"Tổ hợp"####)),
                    ("summary", Text(r####"Số cách chọn $k$ phần tử từ $n$ phần tử, không kể thứ tự, là $C_n^k=\frac{n!}{k!(n-k)!}$. Đổi thứ tự trong một bộ không tạo cách mới thì không dùng chỉnh hợp."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Chọn $3$ bạn từ $10$ bạn để đi trực, không phân biệt vai trò. Có bao nhiêu cách?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Không phân biệt vai trò nên dùng tổ hợp $C_{10}^3$."####)),
                                    ("why", Text(r####"Đổi chỗ ba bạn trong một nhóm trực không thành một cách mới."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta có $C_{10}^3=\frac{10\cdot 9\cdot 8}{6}=120$."####)),
                                    ("why", Text(r####"Chia cho $3!$ vì mỗi bộ ba bị đếm sáu lần nếu giữ thứ tự chọn."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Có $120$ cách."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"binomial(10,3)"####)),
                                    ("expect", Text(r####"120"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Chọn $2$ bạn từ $30$ bạn, không phân biệt chức vụ. Có bao nhiêu cách?"####)),
                            ("answer", Text(r####"Có $435$ cách."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"binomial(30,2)"####)),
                                    ("expect", Text(r####"435"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Không kể thứ tự thì chia số cách xếp cho giai thừa của số phần tử được chọn."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $C_5^2$."####)),
                            ("answer", Text(r####"Tổ hợp bằng $10$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"binomial(5,2)"####)),
                                    ("expect", Text(r####"10"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mỗi cặp bị đếm hai lần trong tích $5\cdot 4$, nên chia cho $2$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $C_6^1$."####)),
                            ("answer", Text(r####"Tổ hợp bằng $6$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"binomial(6,1)"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chọn một phần tử từ sáu phần tử có đúng sáu cách."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một tổ có $6$ bạn nam và $4$ bạn nữ. Chọn $4$ bạn lập nhóm sao cho có ít nhất một bạn nữ. Có bao nhiêu cách?"####)),
                            ("answer", Text(r####"Có $195$ cách."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"binomial(10,4)-binomial(6,4)"####)),
                                    ("expect", Text(r####"195"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Số cách chọn tùy ý là $C_{10}^4=210$. Số cách chọn toàn nam là $C_6^4=15$, nên có $210-15=195$ cách chọn ít nhất một bạn nữ."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Combinations"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"combo"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"nhi-thuc"####)),
                    ("title", Text(r####"Nhị thức Newton"####)),
                    ("summary", Text(r####"Nhị thức Newton viết $(a+b)^n=\sum_{k=0}^{n}C_n^k a^{n-k}b^k$. Trong các bài này, số mũ $n$ không vượt quá $5$. Hệ số của số hạng ứng với $k$ là $C_n^k$ nhân các hệ số đến từ hai thừa số."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tìm hệ số của $x^2$ trong $(1+2x)^5$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Số hạng ứng với $k=2$ là $C_5^2\cdot 1^{3}\cdot(2x)^2$."####)),
                                    ("why", Text(r####"Số mũ của $x$ bằng chỉ số $k$. Số mũ của nhị thức là $5$, không vượt quá năm."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Hệ số bằng $C_5^2\cdot 4=10\cdot 4=40$."####)),
                                    ("why", Text(r####"Tổ hợp chập hai của năm bằng $10$, và bình phương của $2$ bằng $4$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Hệ số của $x^2$ bằng $40$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"binomial(5,2)*2**2"####)),
                                    ("expect", Text(r####"40"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tìm hệ số của $x^3$ trong $(1+x)^5$."####)),
                            ("answer", Text(r####"Hệ số bằng $10$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"binomial(5,3)"####)),
                                    ("expect", Text(r####"10"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Số mũ của nhị thức không vượt quá năm. Chỉ số k là số mũ của thừa số chứa x."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tìm hệ số của $x$ trong $(1+3x)^4$."####)),
                            ("answer", Text(r####"Hệ số bằng $12$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"binomial(4,1)*3"####)),
                                    ("expect", Text(r####"12"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Lấy $k=1$. Tổ hợp $C_4^1$ nhân với hệ số $3$ của thừa số $3x$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Khai triển $(1+x)^5$ có bao nhiêu số hạng?"####)),
                            ("answer", Text(r####"Có $6$ số hạng, ứng với $k$ từ $0$ đến $5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5-0+1"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Số mũ không vượt quá năm, nên chỉ số $k$ chạy từ $0$ đến $5$ và có sáu giá trị."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tìm hệ số của $x^2$ trong khai triển $(2x-1)^5$."####)),
                            ("answer", Text(r####"Hệ số bằng $-40$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"binomial(5,2)*2**2*(-1)**3"####)),
                                    ("expect", Text(r####"-40"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Số hạng chứa $x^2$ ứng với $k=2$: $C_5^2(2x)^2(-1)^3=10\cdot4x^2\cdot(-1)=-40x^2$. Dấu âm đến từ lũy thừa lẻ của $-1$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"The binomial theorem"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"combo"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Combinatorics"####)),
        ]),
        Object(&[
            ("id", Text(r####"hinh-khoi-10"####)),
            ("title", Text(r####"Ôn hình khối trong không gian (chuẩn bị cho lớp 11)"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"hinh-hop-10"####)),
                    ("title", Text(r####"Khối hộp và khối lập phương"####)),
                    ("summary", Text(r####"Khối hộp chữ nhật có sáu mặt là hình chữ nhật, mười hai cạnh và tám đỉnh. Diện tích toàn phần bằng hai lần tổng diện tích ba mặt kề nhau, còn thể tích bằng tích của dài, rộng và cao. Với khối lập phương cạnh $a$, diện tích toàn phần bằng $6a^2$ và thể tích bằng $a^3$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Một khối hộp có ba kích thước $3$, $4$, $5$. Tính diện tích toàn phần và thể tích của khối hộp đó."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Diện tích toàn phần bằng $2(3\cdot 4+3\cdot 5+4\cdot 5)=2\cdot 47=94$."####)),
                                    ("why", Text(r####"Ba mặt kề nhau có diện tích $12$, $15$ và $20$. Mỗi mặt có một mặt đối diện bằng nó nên lấy hai lần tổng."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Thể tích bằng $3\cdot 4\cdot 5=60$."####)),
                                    ("why", Text(r####"Nhân đủ ba kích thước dài, rộng và cao. Đổi thứ tự nhân không làm đổi kết quả."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Khối hộp có diện tích toàn phần bằng $94$ và thể tích bằng $60$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*(3*4+3*5+4*5)"####)),
                                    ("expect", Text(r####"94"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"3*4*5"####)),
                                    ("expect", Text(r####"60"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Khối hộp có đáy vuông cạnh $2$ và chiều cao $5$. Thể tích bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Thể tích bằng $20$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*2*5"####)),
                                    ("expect", Text(r####"20"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Diện tích đáy vuông bằng bốn. Nhân với chiều cao năm được thể tích khối hộp."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Khối lập phương cạnh $3$ có diện tích toàn phần bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Diện tích toàn phần bằng $54$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"6*3**2"####)),
                                    ("expect", Text(r####"54"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Sáu mặt vuông cạnh ba nên lấy sáu lần bình phương cạnh."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Khối hộp có chu vi đáy $14$ và chiều cao $6$. Diện tích xung quanh bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Diện tích xung quanh bằng $84$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"14*6"####)),
                                    ("expect", Text(r####"84"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Diện tích xung quanh khối hộp bằng chu vi đáy nhân chiều cao, không cần biết riêng dài và rộng."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Khối hộp chữ nhật có ba kích thước $2$, $3$ và $4$. Diện tích toàn phần bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Diện tích toàn phần bằng $52$."####)),
                            ("why", Text(r####"Cộng diện tích ba cặp mặt đối diện rồi nhân đôi. Ta tính được $2(2\cdot 3+3\cdot 4+2\cdot 4)=52$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*(2*3+3*4+2*4)"####)),
                                    ("expect", Text(r####"52"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Cuboids and cubes"####)),
                    ("figure", Text(r####"cube"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"da-dien-10"####)),
                    ("title", Text(r####"Đa diện và quan hệ giữa đỉnh, cạnh, mặt"####)),
                    ("summary", Text(r####"Đa diện lồi được giới hạn bởi các mặt đa giác, hai mặt kề nhau chung một cạnh và không cắt nhau. Với đa diện lồi không có lỗ, số đỉnh $V$, số cạnh $E$ và số mặt $F$ thỏa $V-E+F=2$. Đây là hệ thức kiểm tra, không thay thế việc đếm trực tiếp trên hình."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hãy đếm số đỉnh, số cạnh và số mặt của khối lập phương, rồi kiểm tra hệ thức đã học."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Khối lập phương có $8$ đỉnh, $12$ cạnh và $6$ mặt."####)),
                                    ("why", Text(r####"Mỗi mặt vuông có bốn đỉnh và bốn cạnh, nhưng các đỉnh và cạnh được chia sẻ giữa các mặt kề nhau."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta được $8-12+6=2$, đúng hệ thức của đa diện lồi."####)),
                                    ("why", Text(r####"Thay số đếm được vào biểu thức số đỉnh trừ số cạnh cộng số mặt. Kết quả bằng hai."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Khối lập phương có $8$ đỉnh, $12$ cạnh, $6$ mặt và thỏa hệ thức."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"8-12+6"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hình chóp tứ giác có năm đỉnh, tám cạnh và năm mặt. Hiệu số đỉnh trừ số cạnh cộng số mặt bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Hiệu đó bằng $2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5-8+5"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Thay lần lượt năm đỉnh, tám cạnh và năm mặt vào biểu thức đã học."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Khối hộp chữ nhật có bao nhiêu cạnh?"####)),
                            ("answer", Text(r####"Khối hộp có $12$ cạnh."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"4*3"####)),
                                    ("expect", Text(r####"12"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mỗi mặt đáy và mặt trên có bốn cạnh, cộng thêm bốn cạnh nối hai mặt cho tổng mười hai."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một đa diện lồi có $7$ mặt và $12$ cạnh. Số đỉnh bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Số đỉnh bằng $7$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2-7+12"####)),
                                    ("expect", Text(r####"7"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Từ hệ thức, số đỉnh bằng hai cộng số cạnh trừ số mặt, tức hai cộng mười hai trừ bảy."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Khối chóp tứ giác có bao nhiêu mặt?"####)),
                            ("answer", Text(r####"Khối chóp tứ giác có $5$ mặt."####)),
                            ("why", Text(r####"Có một mặt đáy tứ giác và bốn mặt bên tam giác, tổng cộng năm mặt."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1+4"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Polyhedra and their vertices, edges and faces"####)),
                    ("figure", Text(r####"pyramid"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Solid shapes in space (a preview for grade 11)"####)),
        ]),
        Object(&[
            ("id", Text(r####"thong-ke"####)),
            ("title", Text(r####"Thống kê"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"sai-so"####)),
                    ("title", Text(r####"Số gần đúng và sai số"####)),
                    ("summary", Text(r####"Nếu $a$ là số gần đúng của số đúng $x$ thì sai số tuyệt đối là $|a-x|$. Sai số tương đối là sai số tuyệt đối chia cho trị tuyệt đối của số gần đúng khi số gần đúng khác $0$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Lấy $3{,}14$ làm số gần đúng của $\pi$. Sai số tuyệt đối bằng bao nhiêu?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Sai số tuyệt đối là $\left|\pi-\frac{314}{100}\right|$."####)),
                                    ("why", Text(r####"Số gần đúng trừ số đúng, rồi lấy trị tuyệt đối. Chiều của hiệu không đổi độ lớn sai số."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Giá trị bằng $\pi-\frac{157}{50}$."####)),
                                    ("why", Text(r####"Vì $\pi$ lớn hơn $3{,}14$, trị tuyệt đối bỏ được dấu trừ và giữ hiệu theo thứ tự này."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Sai số tuyệt đối bằng $\pi-\frac{157}{50}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Abs(pi-Rational(314,100))"####)),
                                    ("expect", Text(r####"pi-Rational(157,50)"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Số gần đúng $2{,}4$ của số đúng $2{,}37$ có sai số tuyệt đối bao nhiêu?"####)),
                            ("answer", Text(r####"Sai số tuyệt đối bằng $0{,}03$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Abs(Rational(24,10)-Rational(237,100))"####)),
                                    ("expect", Text(r####"Rational(3,100)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Sai số tuyệt đối là trị tuyệt đối của hiệu giữa số gần đúng và số đúng."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Số đúng $20$, số gần đúng $19$. Sai số tuyệt đối bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Sai số tuyệt đối bằng $1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Abs(19-20)"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đổi chỗ hai số trong phép trừ không làm thay đổi giá trị tuyệt đối của hiệu."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Sai số tuyệt đối bằng $1$ và số đúng bằng $20$. Sai số tương đối bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Sai số tương đối bằng $\frac{1}{20}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1/20"####)),
                                    ("expect", Text(r####"Rational(1,20)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Sai số tương đối là sai số tuyệt đối chia cho trị tuyệt đối của số gần đúng."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đo chiều dài một sân được $12{,}5$ m với sai số tuyệt đối không vượt quá $0{,}05$ m. Sai số tương đối tối đa là bao nhiêu phần trăm?"####)),
                            ("answer", Text(r####"Sai số tương đối tối đa là $0{,}4\%$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(5,100)/Rational(125,10)*100"####)),
                                    ("expect", Text(r####"2/5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Sai số tương đối không vượt quá $\frac{0{,}05}{12{,}5}=0{,}004$, tức $0{,}4\%$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Approximations and errors"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"trung-vi"####)),
                    ("title", Text(r####"Trung vị, tứ phân vị và mốt"####)),
                    ("summary", Text(r####"Sắp dãy tăng. Nếu số phần tử chẵn, trung vị là trung bình của hai số giữa, rồi chia dãy thành hai nửa bằng nhau. Tứ phân vị thứ nhất là trung vị của nửa dưới, tứ phân vị thứ ba là trung vị của nửa trên. Mốt là giá trị có tần số lớn nhất."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Dãy đã xếp $1, 3, 5, 7, 9, 11$. Tìm trung vị, tứ phân vị thứ nhất và tứ phân vị thứ ba."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Hai số giữa là $5$ và $7$, nên trung vị bằng $6$."####)),
                                    ("why", Text(r####"Sáu số, vị trí giữa là số thứ ba và thứ tư. Trung vị là trung bình của đúng hai số đó."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Nửa dưới $1, 3, 5$ có số giữa $3$. Nửa trên $7, 9, 11$ có số giữa $9$."####)),
                                    ("why", Text(r####"Mỗi nửa giữ một trong hai số đứng giữa. Số giữa của nửa là tứ phân vị tương ứng."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Trung vị bằng $6$, tứ phân vị thứ nhất bằng $3$ và tứ phân vị thứ ba bằng $9$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(5+7,2)"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Dãy $2, 4, 4, 6$ có mốt bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Mốt bằng $4$, vì giá trị này xuất hiện $2$ lần, nhiều hơn mỗi giá trị còn lại."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(2==4)+(4==4)+(4==4)+(6==4)"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mốt là giá trị có tần số lớn nhất. Đếm số lần xuất hiện của $4$ trong dãy được hai lần."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Dãy đã xếp $1, 2, 3, 4$. Trung vị bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Trung vị bằng $\frac{5}{2}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(2+3,2)"####)),
                                    ("expect", Text(r####"Rational(5,2)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bốn số, hai số giữa là số thứ hai và số thứ ba."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Với dãy $1, 3, 5, 7, 9, 11$, tứ phân vị thứ nhất bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Tứ phân vị thứ nhất bằng $3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1+5,2)"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nửa dưới gồm ba số $1, 3, 5$. Số giữa của nửa này là tứ phân vị thứ nhất."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Median, quartiles and mode"####)),
                    ("figure", Text(r####"bar"####)),
                    ("topicId", Text(r####"combo"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"phuong-sai"####)),
                    ("title", Text(r####"Khoảng biến thiên, phương sai và độ lệch chuẩn"####)),
                    ("summary", Text(r####"Khoảng biến thiên là hiệu giữa giá trị lớn nhất và giá trị nhỏ nhất. Phương sai là $\frac{1}{n}\sum (x_i-\bar x)^2$. Độ lệch chuẩn là căn không âm của phương sai."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Với dãy điểm $2, 4, 4, 6, 9$, tính khoảng biến thiên và phương sai."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Khoảng biến thiên bằng $9-2=7$ điểm."####)),
                                    ("why", Text(r####"Lấy giá trị lớn nhất trừ giá trị nhỏ nhất sau khi đã nhìn cả dãy."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Trung bình bằng $5$. Phương sai bằng $\frac{9+1+1+1+16}{5}=\frac{28}{5}$ điểm$^2$."####)),
                                    ("why", Text(r####"Các độ lệch so với trung bình là $-3,-1,-1,1,4$. Chia tổng bình phương cho số phần tử."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Khoảng biến thiên bằng $7$ điểm và phương sai bằng $\frac{28}{5}$ điểm$^2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational((2-5)**2+(4-5)**2+(4-5)**2+(6-5)**2+(9-5)**2,5)"####)),
                                    ("expect", Text(r####"Rational(28,5)"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Độ lệch chuẩn của dãy có phương sai $\frac{28}{5}$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Độ lệch chuẩn bằng $\sqrt{\frac{28}{5}}$ điểm."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(Rational(28,5))"####)),
                                    ("expect", Text(r####"sqrt(28)/sqrt(5)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Phương sai chia tổng bình phương độ lệch cho số phần tử. Độ lệch chuẩn là căn không âm của phương sai."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Dãy $1, 2, 3$ có phương sai bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Phương sai bằng $\frac{2}{3}$ điểm$^2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational((1-2)**2+(2-2)**2+(3-2)**2,3)"####)),
                                    ("expect", Text(r####"Rational(2,3)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Trung bình bằng $2$. Chia tổng bình phương hai độ lệch khác không cho ba phần tử."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Dãy $4, 7, 10$ có khoảng biến thiên bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Khoảng biến thiên bằng $6$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"10-4"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hiệu giữa số lớn nhất và số nhỏ nhất của mẫu."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Range, variance and standard deviation"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"combo"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"hoc-may-10"####)),
                    ("title", Text(r####"Độ hỗn tạp Gini"####)),
                    ("titleEn", Text(r####"Gini impurity"####)),
                    ("summary", Text(r####"Với hai nhãn có tỉ lệ p và 1 − p, Gini bằng 2p(1 − p). Đây là xác suất hai lần rút độc lập có hoàn lại cho nhãn khác nhau."####)),
                    ("dataNote", Text(r####"Thử trên mô phỏng với bộ số riêng. Tìm một lá chỉ có nhãn A và đọc Gini của lá đó."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Lá có 10 mẫu gồm 3 mẫu A và các mẫu còn lại là B. Tính 100 lần chỉ số Gini."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Hai tỉ lệ là 3/10 và 7/10."####)),
                                    ("why", Text(r####"Đếm số mẫu B bằng cách lấy 10 trừ số mẫu A."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được 100 × 2 × (3/10) × (7/10) = 42."####)),
                                    ("why", Text(r####"Hai thứ tự AB và BA có xác suất bằng nhau nên cần nhân đôi."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 42."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*3*(10-3)"####)),
                                    ("expect", Text(r####"42"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Lá có 10 mẫu gồm 1 mẫu A và các mẫu còn lại là B. Tính 100 lần chỉ số Gini."####)),
                            ("answer", Text(r####"Kết quả là 18."####)),
                            ("why", Text(r####"Hai thứ tự AB và BA có xác suất bằng nhau nên cần nhân đôi. Ta tính được 100 × 2 × (1/10) × (9/10) = 18."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*1*(10-1)"####)),
                                    ("expect", Text(r####"18"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Đếm số mẫu B bằng cách lấy 10 trừ số mẫu A."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(18)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Lá có 10 mẫu gồm 5 mẫu A và các mẫu còn lại là B. Tính 100 lần chỉ số Gini."####)),
                            ("answer", Text(r####"Kết quả là 50."####)),
                            ("why", Text(r####"Hai thứ tự AB và BA có xác suất bằng nhau nên cần nhân đôi. Ta tính được 100 × 2 × (5/10) × (5/10) = 50."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*5*(10-5)"####)),
                                    ("expect", Text(r####"50"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Đếm số mẫu B bằng cách lấy 10 trừ số mẫu A."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(50)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Lá có 10 mẫu gồm 8 mẫu A và các mẫu còn lại là B. Tính 100 lần chỉ số Gini."####)),
                            ("answer", Text(r####"Kết quả là 32."####)),
                            ("why", Text(r####"Hai thứ tự AB và BA có xác suất bằng nhau nên cần nhân đôi. Ta tính được 100 × 2 × (8/10) × (2/10) = 32."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*8*(10-8)"####)),
                                    ("expect", Text(r####"32"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Đếm số mẫu B bằng cách lấy 10 trừ số mẫu A."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(32)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text(r####"Statistics"####)),
        ]),
        Object(&[
            ("id", Text(r####"xs"####)),
            ("title", Text(r####"Xác suất"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"liet-ke"####)),
                    ("title", Text(r####"Xác suất cổ điển bằng liệt kê"####)),
                    ("summary", Text(r####"Khi các kết quả đồng khả năng, $P(A)=\frac{n(A)}{n(\Omega)}$. Với hai đồng xu, liệt kê đủ không gian mẫu. Không thay việc liệt kê bằng cách nhân hai xác suất."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tung hai đồng xu cân đối. Gọi S là mặt sấp và N là mặt ngửa. Tính xác suất được hai mặt ngửa."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Không gian mẫu là $\Omega=\{\mathrm{SS},\mathrm{SN},\mathrm{NS},\mathrm{NN}\}$, có $4$ kết quả."####)),
                                    ("why", Text(r####"Mỗi đồng xu có hai mặt và thứ tự hai đồng xu được phân biệt trong bộ kết quả. Bốn bộ này phủ hết các khả năng."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Chỉ có $\mathrm{NN}$ là hai mặt ngửa, nên xác suất bằng $\frac{1}{4}$."####)),
                                    ("why", Text(r####"Một kết quả thuận lợi trên bốn kết quả đồng khả năng. Không nhân $\frac{1}{2}$ với $\frac{1}{2}$ để thay cho việc đếm."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Xác suất hai mặt ngửa bằng $\frac{1}{4}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,4)"####)),
                                    ("expect", Text(r####"1/(1+1+1+1)"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Với không gian mẫu bốn kết quả ở ví dụ, xác suất được đúng một mặt ngửa bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Xác suất bằng $\frac{1}{2}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(2,4)"####)),
                                    ("expect", Text(r####"Rational(1,2)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bốn kết quả được liệt kê và đồng khả năng. Không nhân hai xác suất từng đồng xu."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Túi có $3$ bi đỏ và $2$ bi xanh, rút một bi. Xác suất được bi đỏ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Xác suất bằng $\frac{3}{5}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(3,3+2)"####)),
                                    ("expect", Text(r####"Rational(3,5)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Năm bi đồng khả năng, ba bi thuận lợi. Tử và mẫu đều đếm kết quả, không phải tỉ lệ đã nhân sẵn."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một xúc xắc cân đối. Xác suất ra mặt chẵn bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Xác suất bằng $\frac{1}{2}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(3,6)"####)),
                                    ("expect", Text(r####"Rational(1,2)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Sáu mặt đồng khả năng, ba mặt chẵn. Liệt kê mặt chẵn là $2, 4, 6$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Classical probability by listing outcomes"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"probability"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"bien-co-doi"####)),
                    ("title", Text(r####"Biến cố và biến cố đối"####)),
                    ("summary", Text(r####"Biến cố đối của $A$, ký hiệu $\overline A$, xảy ra khi $A$ không xảy ra. Với không gian mẫu hữu hạn, $P(\overline A)=1-P(A)$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Xác suất rút được bi đỏ là $\frac{3}{5}$. Xác suất không rút được bi đỏ bằng bao nhiêu?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Biến cố đối là rút được bi không đỏ."####)),
                                    ("why", Text(r####"Phần bù của biến cố đỏ trong không gian mẫu chính là biến cố đối."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Xác suất bằng $1-\frac{3}{5}=\frac{2}{5}$."####)),
                                    ("why", Text(r####"Công thức biến cố đối. Hai xác suất cộng lại bằng $1$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Xác suất biến cố đối bằng $\frac{2}{5}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1-Rational(3,5)"####)),
                                    ("expect", Text(r####"Rational(2,5)"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Nếu $P(A)=\frac{1}{4}$ thì $P(\overline A)$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Xác suất biến cố đối bằng $\frac{3}{4}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1-Rational(1,4)"####)),
                                    ("expect", Text(r####"Rational(3,4)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Xác suất biến cố đối bằng một trừ xác suất biến cố đã cho."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Xác suất ra mặt $6$ của một xúc xắc cân đối bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Xác suất bằng $\frac{1}{6}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,6)"####)),
                                    ("expect", Text(r####"1/6"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Sáu mặt đồng khả năng và đúng một mặt thuận lợi."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Xác suất không ra mặt $6$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Xác suất bằng $\frac{5}{6}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1-Rational(1,6)"####)),
                                    ("expect", Text(r####"Rational(5,6)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Biến cố đối lấy phần còn lại của không gian mẫu."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Gieo hai con xúc xắc cân đối. Tính xác suất để có ít nhất một con xuất hiện mặt $6$ chấm."####)),
                            ("answer", Text(r####"Xác suất bằng $\frac{11}{36}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1-Rational(5,6)**2"####)),
                                    ("expect", Text(r####"11/36"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Biến cố đối là không con nào ra mặt $6$, có $5\cdot5=25$ kết quả trong $36$ kết quả. Vậy xác suất cần tìm là $1-\frac{25}{36}=\frac{11}{36}$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Events and complementary events"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"probability"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Probability"####)),
        ]),
    ])),
]);
