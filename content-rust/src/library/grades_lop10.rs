use super::{Node, Node::*};

pub(super) static LOP10: Node = Object(&[
    ("grade", Int(10)),
    ("band", Text("thpt")),
    ("title", Text("Mệnh đề, bất phương trình hai ẩn, hàm số bậc hai, vectơ, tọa độ, tổ hợp và thống kê.")),
    ("titleEn", Text("Propositions, linear inequalities in two variables, quadratic functions, vectors, coordinates, combinatorics and statistics.")),
    ("chapters", List(&[
        Object(&[
            ("id", Text("menh-de")),
            ("title", Text("Mệnh đề và tập hợp")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("menh-de-bai")),
                    ("title", Text("Mệnh đề")),
                    ("summary", Text("Mệnh đề là câu khẳng định hoặc đúng hoặc sai, không thể vừa đúng vừa sai. Phủ định của một mệnh đề đúng là mệnh đề sai, và ngược lại.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Xét mệnh đề $P$: \"$6$ là số chẵn\". Nêu tính đúng sai của $P$ và của phủ định $P$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Mệnh đề $P$ đúng vì $6$ chia cho $2$ dư $0$.")),
                                    ("why", Text("Số chẵn là số nguyên chia hết cho $2$. Phép chia này cho số dư bằng không.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Phủ định của $P$ là câu \"$6$ không phải số chẵn\", và câu này sai.")),
                                    ("why", Text("Đúng và sai đổi chỗ khi lấy phủ định. Không có trường hợp thứ ba.")),
                                ]),
                            ])),
                            ("ket", Text("Mệnh đề $P$ đúng và phủ định của $P$ sai.")),
                            ("checks", List(&[Object(&[("expr", Text("Mod(6,2)")), ("expect", Text("0"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Mệnh đề \"$3\\cdot 4=11$\" đúng hay sai?")),
                            ("answer", Text("Mệnh đề sai.")),
                            ("checks", List(&[Object(&[("expr", Text("3*4")), ("expect", Text("12"))])])),
                            ("why", Text("Tích $3$ với $4$ bằng $12$, khác $11$, nên câu khẳng định đó sai.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Mệnh đề \"$9$ là số chính phương\" đúng hay sai?")),
                            ("answer", Text("Mệnh đề đúng, vì $3^2=9$.")),
                            ("checks", List(&[Object(&[("expr", Text("3**2")), ("expect", Text("9"))])])),
                            ("why", Text("Một số chính phương là bình phương của một số nguyên. Bình phương của $3$ khớp số đã cho.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Mệnh đề \"$7$ là số lẻ\" đúng hay sai?")),
                            ("answer", Text("Mệnh đề đúng, vì $7$ chia $2$ dư $1$.")),
                            ("checks", List(&[Object(&[("expr", Text("Mod(7,2)")), ("expect", Text("1"))])])),
                            ("why", Text("Số lẻ chia cho $2$ dư $1$. Phép chia này xác nhận mệnh đề.")),
                        ]),
                    ])),
                    ("titleEn", Text("Propositions")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("phep-tap")),
                    ("title", Text("Các phép toán tập hợp")),
                    ("summary", Text("Với hai tập hữu hạn, $n(A\\cup B)=n(A)+n(B)-n(A\\cap B)$. Hiệu $A\\setminus B$ gồm phần tử thuộc $A$ và không thuộc $B$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Có $20$ bạn học Toán, $15$ bạn học Văn và $8$ bạn học cả hai. Có bao nhiêu bạn học ít nhất một môn?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Dùng $n(A\\cup B)=20+15-8$.")),
                                    ("why", Text("Tám bạn học cả hai đã nằm trong số $20$ và trong số $15$, nên bị đếm hai lần nếu chỉ cộng.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Hợp có $27$ phần tử.")),
                                    ("why", Text("Phép $20+15-8$ ra $27$. Đây là số bạn thuộc ít nhất một trong hai tập.")),
                                ]),
                            ])),
                            ("ket", Text("Có $27$ bạn học ít nhất một môn.")),
                            ("checks", List(&[Object(&[("expr", Text("20+15-8")), ("expect", Text("27"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Cho $n(A)=12$, $n(B)=9$ và $n(A\\cap B)=4$. Tính $n(A\\cup B)$.")),
                            ("answer", Text("Hợp có $17$ phần tử.")),
                            ("checks", List(&[Object(&[("expr", Text("12+9-4")), ("expect", Text("17"))])])),
                            ("why", Text("Phần giao đã được tính trong cả hai tập, nên phải trừ đúng một lần.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hai tập rời nhau có $6$ và $5$ phần tử. Hợp có bao nhiêu phần tử?")),
                            ("answer", Text("Hợp có $11$ phần tử.")),
                            ("checks", List(&[Object(&[("expr", Text("6+5")), ("expect", Text("11"))])])),
                            ("why", Text("Giao rỗng nên không có phần tử nào bị đếm hai lần.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tập $A$ có $10$ phần tử và $A\\cap B$ có $3$ phần tử. Hiệu $A\\setminus B$ có bao nhiêu phần tử?")),
                            ("answer", Text("Hiệu có $7$ phần tử.")),
                            ("checks", List(&[Object(&[("expr", Text("10-3")), ("expect", Text("7"))])])),
                            ("why", Text("Hiệu bỏ khỏi $A$ đúng các phần tử đã thuộc giao.")),
                        ]),
                    ])),
                    ("titleEn", Text("Set operations")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Propositions and sets")),
        ]),
        Object(&[
            ("id", Text("bpt-hai-an")),
            ("title", Text("Bất phương trình và hệ bất phương trình bậc nhất hai ẩn")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("bpt-hai")),
                    ("title", Text("Bất phương trình bậc nhất hai ẩn")),
                    ("summary", Text("Nghiệm của $ax+by\\le c$ là một nửa mặt phẳng, gồm đường biên khi bất phương trình không chặt. Miền nghiệm là giao của các nửa mặt phẳng nếu có thêm điều kiện dấu.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Miền $x+y\\le 4$, $x\\ge 0$, $y\\ge 0$. Điểm $(1;2)$ có thuộc miền không, và biên $x+y=4$ cắt trục tung tại đâu?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tại $(1;2)$ ta có $1+2=3\\le 4$, đồng thời cả hai tọa độ không âm.")),
                                    ("why", Text("Cả ba bất phương trình đều đúng, nên điểm thuộc giao của ba nửa mặt phẳng.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Giao của $x=0$ và $x+y=4$ là điểm $(0;4)$.")),
                                    ("why", Text("Trên trục tung, hoành độ bằng $0$. Thế vào đường biên được tung độ $4$.")),
                                ]),
                            ])),
                            ("ket", Text("Điểm $(1;2)$ thuộc miền. Biên cắt trục tung tại $(0;4)$.")),
                            ("checks", List(&[Object(&[("expr", Text("solve([x+y-4, x],[x,y])[y]")), ("expect", Text("4"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Điểm $(3;2)$ có thuộc miền $x+y\\le 4$, $x\\ge 0$, $y\\ge 0$ không?")),
                            ("answer", Text("Không thuộc miền.")),
                            ("checks", List(&[Object(&[("expr", Text("3+2")), ("expect", Text("5"))])])),
                            ("why", Text("Tổng hai tọa độ lớn hơn $4$, nên sai bất phương trình chính của miền.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đường $x+2y=6$ cắt trục hoành tại điểm nào?")),
                            ("answer", Text("Cắt tại $(6;0)$.")),
                            ("checks", List(&[Object(&[("expr", Text("solve([x+2*y-6, y],[x,y])[x]")), ("expect", Text("6"))])])),
                            ("why", Text("Trên trục hoành, tung độ bằng $0$. Thế vào đường thẳng được hoành độ.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Điểm $(0;0)$ có thuộc nửa mặt phẳng $x+y\\le 4$ không?")),
                            ("answer", Text("Có, gốc tọa độ thuộc nửa mặt phẳng đó.")),
                            ("checks", List(&[Object(&[("expr", Text("0+0")), ("expect", Text("0"))])])),
                            ("why", Text("Tổng hai tọa độ bằng $0$, và $0$ không vượt quá $4$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Linear inequalities in two variables")),
                    ("figure", Text("segment")),
                    ("topicId", Text("ineq")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("he-bpt")),
                    ("title", Text("Hệ bất phương trình bậc nhất hai ẩn")),
                    ("summary", Text("Miền nghiệm của hệ là giao các nửa mặt phẳng. Mỗi đỉnh của đa giác là giao của hai đường biên và phải thỏa mọi bất phương trình còn lại.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tìm giao của $x=3$ và $x+y=4$ trong hệ $x\\ge 0$, $y\\ge 0$, $x+y\\le 4$, $x\\le 3$, rồi kiểm tra điểm đó.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Hai đường cắt nhau tại $(3;1)$.")),
                                    ("why", Text("Từ $x=3$ thế vào $x+y=4$ được $y=1$. Hai phương trình bậc nhất độc lập có đúng một nghiệm.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Điểm $(3;1)$ thỏa $y\\ge 0$ và $x\\le 3$.")),
                                    ("why", Text("Các bất phương trình còn lại đều đúng, nên giao này là một đỉnh của miền, không bị loại.")),
                                ]),
                            ])),
                            ("ket", Text("Một đỉnh của miền là $(3;1)$.")),
                            ("checks", List(&[Object(&[("expr", Text("solve([x-3, x+y-4],[x,y])[y]")), ("expect", Text("1"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tìm giao của $x=0$ và $x+y=4$.")),
                            ("answer", Text("Giao là điểm $(0;4)$.")),
                            ("checks", List(&[Object(&[("expr", Text("solve([x, x+y-4],[x,y])[y]")), ("expect", Text("4"))])])),
                            ("why", Text("Một điểm thuộc miền khi mọi bất phương trình của hệ đều đúng tại điểm đó.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Điểm $(4;0)$ có phải đỉnh của miền $x\\le 3$, $x+y\\le 4$, $x\\ge 0$, $y\\ge 0$ không?")),
                            ("answer", Text("Không, vì hoành độ $4$ vượt quá $3$.")),
                            ("checks", List(&[Object(&[("expr", Text("4-3")), ("expect", Text("1"))])])),
                            ("why", Text("Giao của hai biên chưa đủ. Điểm còn phải thỏa mọi bất phương trình khác của hệ.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Trên bốn đỉnh $(0;0)$, $(3;0)$, $(3;1)$, $(0;4)$, giá trị lớn nhất của $x+2y$ bằng bao nhiêu?")),
                            ("answer", Text("Giá trị lớn nhất bằng $8$, tại $(0;4)$.")),
                            ("checks", List(&[Object(&[("expr", Text("0+2*4")), ("expect", Text("8"))])])),
                            ("why", Text("Hàm bậc nhất trên đa giác đóng đạt lớn nhất tại một đỉnh. Đã xét đủ bốn đỉnh.")),
                        ]),
                    ])),
                    ("titleEn", Text("Systems of linear inequalities in two variables")),
                    ("figure", Text("feasible-region")),
                    ("topicId", Text("ineq")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Linear inequalities and systems in two variables")),
        ]),
        Object(&[
            ("id", Text("ham-bac-hai")),
            ("title", Text("Hàm số bậc hai")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("do-thi")),
                    ("title", Text("Hàm số bậc hai và đồ thị")),
                    ("summary", Text("Parabol $y=ax^2+bx+c$ với $a\\neq 0$ có hoành độ đỉnh $x=-\\frac{b}{2a}$ và tung độ đỉnh $-\\frac{\\Delta}{4a}$, trong đó $\\Delta=b^2-4ac$. Nếu $a>0$ thì bề lõm quay lên và đỉnh là giá trị nhỏ nhất. Nếu $a<0$ thì bề lõm quay xuống và đỉnh là giá trị lớn nhất.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Với $y=x^2-4x+1$, tìm đỉnh và cho biết đó là giá trị nhỏ nhất hay lớn nhất.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Hoành độ đỉnh bằng $-\\frac{-4}{2}=2$. Tung độ bằng $-\\frac{\\Delta}{4a}=-\\frac{12}{4}=-3$.")),
                                    ("why", Text("Biệt thức $\\Delta=16-4=12$. Công thức tung độ đỉnh là trừ biệt thức chia cho $4a$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Vì $a=1>0$, bề lõm quay lên và $-3$ là giá trị nhỏ nhất.")),
                                    ("why", Text("Dấu của hệ số bậc hai quyết định chiều bề lõm. Đỉnh là điểm thấp nhất khi bề lõm quay lên.")),
                                ]),
                            ])),
                            ("ket", Text("Đỉnh là $(2;-3)$ và đó là giá trị nhỏ nhất.")),
                            ("checks", List(&[Object(&[("expr", Text("-((-4)**2-4*1*1)/(4*1)")), ("expect", Text("-3"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tìm hoành độ đỉnh của $y=x^2-6x+5$.")),
                            ("answer", Text("Hoành độ đỉnh bằng $3$.")),
                            ("checks", List(&[Object(&[("expr", Text("-(-6)/(2*1)")), ("expect", Text("3"))])])),
                            ("why", Text("Tung độ đỉnh bằng trừ biệt thức chia cho bốn lần hệ số bậc hai.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tìm tung độ đỉnh của $y=x^2-6x+5$.")),
                            ("answer", Text("Tung độ đỉnh bằng $-4$.")),
                            ("checks", List(&[Object(&[("expr", Text("-((-6)**2-4*1*5)/(4*1)")), ("expect", Text("-4"))])])),
                            ("why", Text("Biệt thức bằng $36-20=16$. Tung độ đỉnh là $-16$ chia cho $4$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hệ số bậc hai của $y=-2x^2+x$ cho bề lõm quay về phía nào?")),
                            ("answer", Text("Bề lõm quay xuống, vì hệ số bậc hai âm.")),
                            ("checks", List(&[Object(&[("expr", Text("-(2)")), ("expect", Text("-2"))])])),
                            ("why", Text("Dấu âm của hệ số bậc hai là điều kiện đủ để bề lõm quay xuống.")),
                        ]),
                    ])),
                    ("titleEn", Text("Quadratic functions and their graphs")),
                    ("figure", Text("parabola")),
                    ("topicId", Text("quadratic")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Text("quadratic")),
                ]),
                Object(&[
                    ("id", Text("dau-tam-thuc")),
                    ("title", Text("Dấu của tam thức bậc hai")),
                    ("summary", Text("Nếu $a\\neq 0$ và $\\Delta>0$ thì hai nghiệm chia trục hoành thành ba khoảng. Dấu ở hai khoảng ngoài cùng trùng dấu của $a$, và đổi khi đi qua mỗi nghiệm đơn.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Xét dấu $f(x)=x^2-5x+6$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Hai nghiệm là $x=2$ và $x=3$, hệ số bậc hai bằng $1>0$.")),
                                    ("why", Text("Tam thức phân tích $(x-2)(x-3)$. Dấu khoảng ngoài cùng trùng dấu dương của hệ số bậc hai.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Trên $(2;3)$ tam thức âm. Tại $x=\\frac{5}{2}$, giá trị bằng $-\\frac{1}{4}$.")),
                                    ("why", Text("Một điểm trong khoảng giữa đủ cho cả khoảng, vì dấu chỉ đổi khi đi qua nghiệm.")),
                                ]),
                            ])),
                            ("ket", Text("Tam thức dương ngoài đoạn $[2;3]$, âm trên $(2;3)$, và bằng $0$ tại hai nghiệm.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("solve(x**2-5*x+6, x)[0]")), ("expect", Text("2"))]),
                                Object(&[("expr", Text("solve(x**2-5*x+6, x)[1]")), ("expect", Text("3"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Giá trị của $x^2-5x+6$ tại $x=\\frac{5}{2}$ âm hay dương?")),
                            ("answer", Text("Giá trị bằng $-\\frac{1}{4}$, nên âm.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(5,2)**2-5*Rational(5,2)+6")), ("expect", Text("Rational(-1,4)"))])])),
                            ("why", Text("Hệ số bậc hai dương nên tam thức âm đúng giữa hai nghiệm.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hai nghiệm của $-x^2+1=0$ là gì?")),
                            ("answer", Text("Hai nghiệm là $x=-1$ và $x=1$.")),
                            ("checks", List(&[Object(&[("expr", Text("solve(-x**2+1, x)[0]")), ("expect", Text("-1"))])])),
                            ("why", Text("Hệ số bậc hai âm, nên khoảng ngoài hai nghiệm mang dấu âm.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tại $x=0$, $-x^2+1$ bằng bao nhiêu?")),
                            ("answer", Text("Giá trị bằng $1$, nên khoảng $(-1;1)$ dương.")),
                            ("checks", List(&[Object(&[("expr", Text("-0**2+1")), ("expect", Text("1"))])])),
                            ("why", Text("Một điểm trong khoảng giữa đủ kết luận dấu của cả khoảng.")),
                        ]),
                    ])),
                    ("titleEn", Text("Sign of a quadratic expression")),
                    ("figure", Undefined),
                    ("topicId", Text("quadratic")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Text("quadratic")),
                ]),
                Object(&[
                    ("id", Text("bpt-bac-hai")),
                    ("title", Text("Bất phương trình bậc hai")),
                    ("summary", Text("Lập bảng dấu của tam thức $ax^2+bx+c$ với $a\\neq 0$. Tập nghiệm là hợp các khoảng có dấu đúng chiều bất phương trình. Bất phương trình không chặt nhận thêm các nghiệm của tam thức.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Giải $x^2-5x+6\\le 0$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tam thức có hai nghiệm $2$ và $3$, và âm trên khoảng giữa.")),
                                    ("why", Text("Hệ số bậc hai dương. Dấu âm nằm giữa hai nghiệm đơn.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Bất phương trình có dấu nhỏ hơn hoặc bằng, nên tập nghiệm là $[2;3]$.")),
                                    ("why", Text("Hai đầu mút làm tam thức bằng $0$, và $0$ thỏa bất phương trình không chặt.")),
                                ]),
                            ])),
                            ("ket", Text("Tập nghiệm là $[2;3]$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("solve_univariate_inequality(x**2-5*x+6<=0, x, relational=False)")),
                                    ("expect", Text("Interval(2, 3)")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Giải $x^2-4>0$.")),
                            ("answer", Text("Tập nghiệm là $(-\\infty;-2)\\cup(2;+\\infty)$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("solve_univariate_inequality(x**2-4>0, x, relational=False)")),
                                    ("expect", Text("Union(Interval.open(-oo, -2), Interval.open(2, oo))")),
                                ]),
                            ])),
                            ("why", Text("Bất phương trình chặt loại hai nghiệm. Hệ số bậc hai dương nên giữ hai khoảng ngoài.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Giải $x^2-4\\le 0$.")),
                            ("answer", Text("Tập nghiệm là $[-2;2]$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("solve_univariate_inequality(x**2-4<=0, x, relational=False)")),
                                    ("expect", Text("Interval(-2, 2)")),
                                ]),
                            ])),
                            ("why", Text("Dấu nhỏ hơn hoặc bằng nhận cả hai nghiệm và khoảng ở giữa.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Số $x=3$ có thuộc tập nghiệm của $x^2-5x+6\\le 0$ không?")),
                            ("answer", Text("Có, vì $x=3$ là một nghiệm của tam thức.")),
                            ("checks", List(&[Object(&[("expr", Text("solve(x**2-5*x+6, x)[1]")), ("expect", Text("3"))])])),
                            ("why", Text("Bất phương trình không chặt nhận nghiệm làm tam thức bằng không.")),
                        ]),
                    ])),
                    ("titleEn", Text("Quadratic inequalities")),
                    ("figure", Undefined),
                    ("topicId", Text("ineq")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("quy-ve-bac-hai")),
                    ("title", Text("Phương trình quy về phương trình bậc hai")),
                    ("summary", Text("Với phương trình chứa căn bậc hai, điều kiện cần gồm căn thức xác định và vế còn lại không âm. Bình phương là hệ quả, chưa đủ. Mỗi nghiệm của phương trình mới phải được thử lại.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Giải $\\sqrt{x+1}=x-1$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Điều kiện cần là $x\\ge 1$. Bình phương được $x(x-3)=0$, nên các ứng viên là $0$ và $3$.")),
                                    ("why", Text("Bình phương bảo toàn đẳng thức nên chỉ là điều kiện cần. Phương trình hệ quả có hai nghiệm.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Loại $x=0$ vì không thỏa $x\\ge 1$. Giữ $x=3$.")),
                                    ("why", Text("Tại $x=3$, hai vế cùng bằng $2$. Nghiệm bị loại không được ghi vào tập nghiệm.")),
                                ]),
                            ])),
                            ("ket", Text("Nghiệm duy nhất là $x=3$.")),
                            ("checks", List(&[Object(&[("expr", Text("solve(Eq(sqrt(x+1), x-1), x)[0]")), ("expect", Text("3"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Giải $\\sqrt{x}=x-2$.")),
                            ("answer", Text("Nghiệm duy nhất là $x=4$.")),
                            ("checks", List(&[Object(&[("expr", Text("solve(Eq(sqrt(x), x-2), x)[0]")), ("expect", Text("4"))])])),
                            ("why", Text("Bình phương cho điều kiện cần. Nghiệm còn phải thỏa phương trình ban đầu.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Phương trình sau khi bình phương $\\sqrt{x+1}=x-1$ có ứng viên $x=0$. Ứng viên này có được giữ không?")),
                            ("answer", Text("Không được giữ, vì $0$ không thuộc điều kiện $x\\ge 1$.")),
                            ("checks", List(&[Object(&[("expr", Text("solve((x+1)-(x-1)**2, x)[0]")), ("expect", Text("0"))])])),
                            ("why", Text("Ứng viên của phương trình hệ quả vẫn phải đối chiếu với điều kiện và với phương trình ban đầu.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Giải $x^2=9$ trong số thực.")),
                            ("answer", Text("Hai nghiệm là $x=-3$ và $x=3$.")),
                            ("checks", List(&[Object(&[("expr", Text("solve(x**2-9, x)[1]")), ("expect", Text("3"))])])),
                            ("why", Text("Phương trình $x^2=a$ với $a>0$ có hai nghiệm đối nhau. Cả hai đều được giữ khi không có điều kiện phụ.")),
                        ]),
                    ])),
                    ("titleEn", Text("Equations reducible to quadratics")),
                    ("figure", Undefined),
                    ("topicId", Text("quadratic")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Quadratic functions")),
        ]),
        Object(&[
            ("id", Text("luong-giac")),
            ("title", Text("Hệ thức lượng trong tam giác")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("gtlg")),
                    ("title", Text("Giá trị lượng giác của góc từ $0^\\circ$ đến $180^\\circ$")),
                    ("summary", Text("Với góc $\\alpha$ từ $0^\\circ$ đến $180^\\circ$, $\\sin(180^\\circ-\\alpha)=\\sin\\alpha$ và $\\cos(180^\\circ-\\alpha)=-\\cos\\alpha$. Sin không âm trên đoạn này. Côsin âm khi góc lớn hơn $90^\\circ$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $\\sin 150^\\circ$ và $\\cos 150^\\circ$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Góc $150^\\circ$ bù với $30^\\circ$, nên $\\sin 150^\\circ=\\sin 30^\\circ=\\frac{1}{2}$.")),
                                    ("why", Text("Công thức góc bù giữ nguyên sin. Giá trị sin của $30^\\circ$ bằng $\\frac{1}{2}$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Côsin đổi dấu: $\\cos 150^\\circ=-\\cos 30^\\circ=-\\frac{\\sqrt{3}}{2}$.")),
                                    ("why", Text("Công thức góc bù là $\\cos(180^\\circ-\\alpha)=-\\cos\\alpha$. Góc $150^\\circ$ ở góc phần tư thứ hai nên côsin âm.")),
                                ]),
                            ])),
                            ("ket", Text("Sin bằng $\\frac{1}{2}$ và côsin bằng $-\\frac{\\sqrt{3}}{2}$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("sin(5*pi/6)")), ("expect", Text("Rational(1,2)"))]),
                                Object(&[("expr", Text("cos(5*pi/6)")), ("expect", Text("-sqrt(3)/2"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $\\sin 90^\\circ$.")),
                            ("answer", Text("Sin bằng $1$.")),
                            ("checks", List(&[Object(&[("expr", Text("sin(pi/2)")), ("expect", Text("1"))])])),
                            ("why", Text("Góc vuông có sin bằng $1$ và côsin bằng $0$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $\\cos 120^\\circ$.")),
                            ("answer", Text("Côsin bằng $-\\frac{1}{2}$.")),
                            ("checks", List(&[Object(&[("expr", Text("cos(2*pi/3)")), ("expect", Text("Rational(-1,2)"))])])),
                            ("why", Text("Sin của góc bù bằng sin của góc đó, còn côsin thì đổi dấu.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $\\sin 0^\\circ$.")),
                            ("answer", Text("Sin bằng $0$.")),
                            ("checks", List(&[Object(&[("expr", Text("sin(0)")), ("expect", Text("0"))])])),
                            ("why", Text("Góc $0^\\circ$ nằm trên cạnh đầu của đường tròn lượng giác, tung độ bằng $0$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Trigonometric values of angles from $0^\\circ$ to $180^\\circ$")),
                    ("figure", Undefined),
                    ("topicId", Text("trig")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("dinh-li-sin")),
                    ("title", Text("Định lí sin")),
                    ("summary", Text("Trong một tam giác, $\\frac{a}{\\sin A}=\\frac{b}{\\sin B}=\\frac{c}{\\sin C}=2R$. Mỗi cạnh đứng với sin của góc đối diện cạnh đó.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Cạnh đối diện góc $30^\\circ$ bằng $6$. Đường kính đường tròn ngoại tiếp bằng bao nhiêu?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Định lí sin cho $\\frac{6}{\\sin 30^\\circ}=2R$.")),
                                    ("why", Text("Trong một tam giác, độ dài một cạnh chia cho sin của góc đối diện bằng đường kính đường tròn ngoại tiếp.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Vì $\\sin 30^\\circ=\\frac{1}{2}$, ta có $2R=12$.")),
                                    ("why", Text("Chia cho $\\frac{1}{2}$ là nhân với $2$. Đường kính chính là $2R$.")),
                                ]),
                            ])),
                            ("ket", Text("Đường kính bằng $12$.")),
                            ("checks", List(&[Object(&[("expr", Text("6/sin(pi/6)")), ("expect", Text("12"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Góc $A=30^\\circ$, góc $B=45^\\circ$ và cạnh $a=\\sqrt{2}$. Tính cạnh $b$.")),
                            ("answer", Text("Cạnh $b$ bằng $2$.")),
                            ("checks", List(&[Object(&[("expr", Text("sqrt(2)*(sin(pi/4)/sin(pi/6))")), ("expect", Text("2"))])])),
                            ("why", Text("Định lí sin gắn mỗi cạnh với sin của góc đối diện cạnh ấy.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Cạnh đối diện góc $90^\\circ$ bằng $10$. Bán kính đường tròn ngoại tiếp bằng bao nhiêu?")),
                            ("answer", Text("Bán kính bằng $5$.")),
                            ("checks", List(&[Object(&[("expr", Text("10/sin(pi/2)/2")), ("expect", Text("5"))])])),
                            ("why", Text("Sin của góc vuông bằng $1$, nên cạnh huyền bằng đường kính. Bán kính là một nửa đường kính.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Nếu $\\frac{a}{\\sin A}=8$ và $\\sin B=\\frac{1}{2}$, tính cạnh $b$.")),
                            ("answer", Text("Cạnh $b$ bằng $4$.")),
                            ("checks", List(&[Object(&[("expr", Text("8*Rational(1,2)")), ("expect", Text("4"))])])),
                            ("why", Text("Nhân tỉ số chung với sin của góc đối diện cạnh cần tìm.")),
                        ]),
                    ])),
                    ("titleEn", Text("The sine rule")),
                    ("figure", Undefined),
                    ("topicId", Text("triangle")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("giai-tam-giac")),
                    ("title", Text("Giải tam giác")),
                    ("summary", Text("Hai cạnh và góc xen giữa xác định một tam giác. Cạnh thứ ba tìm bằng định lí côsin. Diện tích tìm bằng $\\frac{1}{2}ab\\sin C$ với đúng góc xen giữa.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Hai cạnh bằng $5$ và $5$, góc xen giữa bằng $60^\\circ$. Tính cạnh thứ ba.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Bình phương cạnh thứ ba bằng $25+25-25=25$.")),
                                    ("why", Text("Côsin của $60^\\circ$ bằng $\\frac{1}{2}$, nên số hạng $2ab\\cos C$ bằng $25$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Cạnh thứ ba bằng $5$.")),
                                    ("why", Text("Căn không âm của $25$ là $5$. Ba cạnh bằng nhau, khớp với góc kẹp $60^\\circ$.")),
                                ]),
                            ])),
                            ("ket", Text("Cạnh thứ ba bằng $5$.")),
                            ("checks", List(&[Object(&[("expr", Text("sqrt(5**2+5**2-2*5*5*cos(pi/3))")), ("expect", Text("5"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Hai cạnh $3$ và $4$ kẹp góc $90^\\circ$. Cạnh còn lại bằng bao nhiêu?")),
                            ("answer", Text("Cạnh còn lại bằng $5$.")),
                            ("checks", List(&[Object(&[("expr", Text("sqrt(3**2+4**2-2*3*4*cos(pi/2))")), ("expect", Text("5"))])])),
                            ("why", Text("Hai cạnh và góc xen giữa xác định một tam giác. Cạnh còn lại theo định lí côsin.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hai cạnh $6$ và $4$ kẹp góc $30^\\circ$. Diện tích bằng bao nhiêu?")),
                            ("answer", Text("Diện tích bằng $6$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,2)*6*4*sin(pi/6)")), ("expect", Text("6"))])])),
                            ("why", Text("Diện tích dùng sin của góc xen giữa hai cạnh đã chọn.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tam giác đều cạnh $2$ có diện tích bằng bao nhiêu?")),
                            ("answer", Text("Diện tích bằng $\\sqrt{3}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,2)*2*2*sin(pi/3)")), ("expect", Text("sqrt(3)"))])])),
                            ("why", Text("Góc xen giữa hai cạnh của tam giác đều bằng $60^\\circ$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Solving triangles")),
                    ("figure", Text("triangle")),
                    ("topicId", Text("triangle")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Trigonometry in triangles")),
        ]),
        Object(&[
            ("id", Text("vecto")),
            ("title", Text("Vectơ")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("tong-hieu")),
                    ("title", Text("Tổng, hiệu và tích của vectơ với một số")),
                    ("summary", Text("Với $\\vec u=(x_1;y_1)$ và $\\vec v=(x_2;y_2)$, tổng là $(x_1+x_2;y_1+y_2)$ và hiệu là $(x_1-x_2;y_1-y_2)$. Tích $k\\vec u$ là $(kx_1;ky_1)$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Cho $\\vec u=(2;1)$ và $\\vec v=(1;-3)$. Tính $\\vec u+\\vec v$ và $3\\vec u$.")),
                            ("steps", List(&[
                                Object(&[("claim", Text("Tổng bằng $(3;-2)$.")), ("why", Text("Cộng từng tọa độ: hoành $2+1$, tung $1+(-3)$."))]),
                                Object(&[
                                    ("claim", Text("Tích $3\\vec u$ bằng $(6;3)$.")),
                                    ("why", Text("Nhân cả hai tọa độ với cùng một số $3$. Thứ tự hoành, tung được giữ.")),
                                ]),
                            ])),
                            ("ket", Text("Tổng là $(3;-2)$ và $3\\vec u$ là $(6;3)$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("2+1")), ("expect", Text("3"))]),
                                Object(&[("expr", Text("1+(-3)")), ("expect", Text("-2"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $(4;1)-(1;3)$.")),
                            ("answer", Text("Hiệu bằng $(3;-2)$.")),
                            ("checks", List(&[Object(&[("expr", Text("4-1")), ("expect", Text("3"))])])),
                            ("why", Text("Cộng, trừ hoặc nhân từng tọa độ. Hoành và tung được tính riêng.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $2(1;4)$.")),
                            ("answer", Text("Tích bằng $(2;8)$.")),
                            ("checks", List(&[Object(&[("expr", Text("2*4")), ("expect", Text("8"))])])),
                            ("why", Text("Tích với một số nhân cả hai tọa độ của vectơ.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $2(1;0)+(0;5)$.")),
                            ("answer", Text("Kết quả là $(2;5)$.")),
                            ("checks", List(&[Object(&[("expr", Text("2*1+0")), ("expect", Text("2"))])])),
                            ("why", Text("Nhân trước, rồi cộng từng tọa độ của vectơ còn lại.")),
                        ]),
                    ])),
                    ("titleEn", Text("Adding, subtracting and scaling vectors")),
                    ("figure", Text("vector-plane")),
                    ("topicId", Text("vector")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("tich-vh")),
                    ("title", Text("Tích vô hướng")),
                    ("summary", Text("Tích vô hướng là $x_1x_2+y_1y_2$. Khi cả hai vectơ khác vectơ không, $\\cos(\\vec u,\\vec v)=\\frac{\\vec u\\cdot\\vec v}{|\\vec u||\\vec v|}$. Hai vectơ vuông góc khi và chỉ khi tích vô hướng bằng $0$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Cho $\\vec u=(1;2)$ và $\\vec v=(3;-1)$. Tính tích vô hướng.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tích từng cặp tọa độ là $1\\cdot 3$ và $2\\cdot(-1)$.")),
                                    ("why", Text("Định nghĩa trong mặt phẳng chỉ có hai số hạng này.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Tổng bằng $3-2=1$.")),
                                    ("why", Text("Cộng hai tích thành phần. Kết quả là một số, chưa phải một vectơ.")),
                                ]),
                            ])),
                            ("ket", Text("Tích vô hướng bằng $1$.")),
                            ("checks", List(&[Object(&[("expr", Text("1*3+2*(-1)")), ("expect", Text("1"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tích vô hướng của $(2;0)$ và $(0;5)$ bằng bao nhiêu?")),
                            ("answer", Text("Tích vô hướng bằng $0$, nên hai vectơ vuông góc.")),
                            ("checks", List(&[Object(&[("expr", Text("2*0+0*5")), ("expect", Text("0"))])])),
                            ("why", Text("Tích vô hướng trong mặt phẳng là tổng hai tích tọa độ tương ứng.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $\\cos$ của góc giữa $(1;2)$ và $(3;-1)$, biết tích vô hướng bằng $1$ và mẫu bằng $\\sqrt{50}$.")),
                            ("answer", Text("Côsin bằng $\\frac{\\sqrt{2}}{10}$.")),
                            ("checks", List(&[Object(&[("expr", Text("1/sqrt(50)")), ("expect", Text("sqrt(2)/10"))])])),
                            ("why", Text("Côsin là tích vô hướng chia cho tích hai độ dài. Mẫu khác $0$ vì cả hai vectơ đều khác vectơ không.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Độ dài vectơ $(3;4)$ bằng bao nhiêu?")),
                            ("answer", Text("Độ dài bằng $5$.")),
                            ("checks", List(&[Object(&[("expr", Text("sqrt(3**2+4**2)")), ("expect", Text("5"))])])),
                            ("why", Text("Độ dài là căn không âm của tổng bình phương hai tọa độ.")),
                        ]),
                    ])),
                    ("titleEn", Text("The scalar product")),
                    ("figure", Text("vector-plane")),
                    ("topicId", Text("vector")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("hoc-may-tiep-10")),
                    ("title", Text("Trọng số chú ý và trung bình")),
                    ("titleEn", Text("Attention as a weighted mean")),
                    ("summary", Text("Một đầu chú ý kết hợp các vectơ giá trị theo từng tọa độ. Ta xét một tọa độ theo trọng số không âm có tổng bằng 1. Trọng số càng lớn thì cùng một thay đổi của giá trị càng ảnh hưởng đến đầu ra.")),
                    ("dataNote", Text("Thử trên mô phỏng với bộ số riêng. Đặt q bằng 0. Kiểm tra xem trung bình của 2, 4 và 9 có bằng đầu ra không.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Hai giá trị 4 và 12 có trọng số lần lượt 1/4 và 3/4. Tính đầu ra.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Bốn phần gồm 4, 12, 12 và 12.")),
                                    ("why", Text("Hãy coi giá trị thứ hai xuất hiện ba lần và giá trị đầu xuất hiện một lần.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $(4+3\\cdot 12):4=10$.")),
                                    ("why", Text("Giá trị thứ hai đóng góp ba phần, giá trị đầu đóng góp một phần.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 10.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("(4+3*12)/4")),
                                    ("expect", Text("10")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Hai giá trị 0 và 8 có trọng số lần lượt 1/4 và 3/4. Tính đầu ra.")),
                            ("answer", Text("Kết quả là 6.")),
                            ("why", Text("Giá trị thứ hai đóng góp ba phần, giá trị đầu đóng góp một phần. Ta tính được $(0+3\\cdot 8):4=6$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("(0+3*8)/4")),
                                    ("expect", Text("6")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Hãy coi giá trị thứ hai xuất hiện ba lần và giá trị đầu xuất hiện một lần."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(6)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Hai giá trị 16 và 4 có trọng số lần lượt 1/4 và 3/4. Tính đầu ra.")),
                            ("answer", Text("Kết quả là 7.")),
                            ("why", Text("Giá trị thứ hai đóng góp ba phần, giá trị đầu đóng góp một phần. Ta tính được $(16+3\\cdot 4):4=7$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("(16+3*4)/4")),
                                    ("expect", Text("7")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Hãy coi giá trị thứ hai xuất hiện ba lần và giá trị đầu xuất hiện một lần."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(7)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Hai giá trị -4 và 8 có trọng số lần lượt 1/4 và 3/4. Tính đầu ra.")),
                            ("answer", Text("Kết quả là 5.")),
                            ("why", Text("Giá trị thứ hai đóng góp ba phần, giá trị đầu đóng góp một phần. Ta tính được $(-4+3\\cdot 8):4=5$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("(-4+3*8)/4")),
                                    ("expect", Text("5")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Hãy coi giá trị thứ hai xuất hiện ba lần và giá trị đầu xuất hiện một lần."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(5)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text("Vectors")),
        ]),
        Object(&[
            ("id", Text("toa-do")),
            ("title", Text("Phương pháp tọa độ trong mặt phẳng")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("duong-thang")),
                    ("title", Text("Phương trình đường thẳng")),
                    ("summary", Text("Đường $ax+by+c=0$ với $a$ và $b$ không đồng thời bằng $0$ có vectơ pháp tuyến $\\vec n=(a;b)$ và một vectơ chỉ phương $\\vec u$ thỏa $\\vec u\\cdot\\vec n=0$. Phương trình tham số qua $M_0(x_0;y_0)$ là $x=x_0+ut$, $y=y_0+vt$. Khoảng cách từ $M_0$ đến đường thẳng là $\\frac{|ax_0+by_0+c|}{\\sqrt{a^2+b^2}}$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Cho đường $x+y-4=0$. Nêu một pháp tuyến, một chỉ phương, và khoảng cách từ gốc tọa độ đến đường.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Một vectơ pháp tuyến là $(1;1)$. Một vectơ chỉ phương là $(1;-1)$, vì tích vô hướng bằng $0$.")),
                                    ("why", Text("Hệ số của $x$ và của $y$ là hai tọa độ pháp tuyến. Chỉ phương vuông góc với pháp tuyến.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Khoảng cách từ $(0;0)$ bằng $\\frac{|-4|}{\\sqrt{2}}=2\\sqrt{2}$.")),
                                    ("why", Text("Tử là trị tuyệt đối của vế trái tại điểm. Mẫu là độ dài pháp tuyến, khác $0$.")),
                                ]),
                            ])),
                            ("ket", Text("Pháp tuyến $(1;1)$, chỉ phương $(1;-1)$, khoảng cách bằng $2\\sqrt{2}$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("1*1+1*(-1)")), ("expect", Text("0"))]),
                                Object(&[("expr", Text("Abs(0+0-4)/sqrt(1**2+1**2)")), ("expect", Text("2*sqrt(2)"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Khoảng cách từ điểm $(1;1)$ đến đường $x+y-4=0$ bằng bao nhiêu?")),
                            ("answer", Text("Khoảng cách bằng $\\sqrt{2}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Abs(1+1-4)/sqrt(1**2+1**2)")), ("expect", Text("sqrt(2)"))])])),
                            ("why", Text("Cùng công thức khoảng cách. Tử $|1+1-4|$ bằng $2$, mẫu bằng $\\sqrt{2}$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đường $2x-y+3=0$ có pháp tuyến $(2;-1)$. Vectơ $(1;2)$ có phải một chỉ phương không?")),
                            ("answer", Text("Có, vì tích vô hướng với pháp tuyến bằng $0$.")),
                            ("checks", List(&[Object(&[("expr", Text("2*1+(-1)*2")), ("expect", Text("0"))])])),
                            ("why", Text("Chỉ phương vuông góc với pháp tuyến. Cả hai vectơ đều khác vectơ không.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đường tham số $x=1+2t$, $y=3-t$. Tại $t=2$, điểm có tọa độ nào?")),
                            ("answer", Text("Điểm là $(5;1)$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("1+2*2")), ("expect", Text("5"))]),
                                Object(&[("expr", Text("3-2")), ("expect", Text("1"))]),
                            ])),
                            ("why", Text("Tham số nhân từng tọa độ của chỉ phương rồi cộng vào điểm mốc.")),
                        ]),
                    ])),
                    ("titleEn", Text("Equations of a line")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Text("linear")),
                ]),
                Object(&[
                    ("id", Text("duong-tron")),
                    ("title", Text("Phương trình đường tròn")),
                    ("summary", Text("Đường tròn tâm $I(a;b)$ bán kính $R>0$ có phương trình $(x-a)^2+(y-b)^2=R^2$. Một điểm thuộc đường tròn khi khoảng cách từ điểm đó tới tâm bằng $R$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Đường tròn $(x-1)^2+(y-2)^2=9$. Nêu tâm, bán kính, và kiểm tra điểm $(4;2)$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tâm là $(1;2)$ và bán kính bằng $3$.")),
                                    ("why", Text("Vế phải là bình phương bán kính. Căn không âm của $9$ bằng $3$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Khoảng cách từ $(4;2)$ tới tâm bằng $3$, nên điểm thuộc đường tròn.")),
                                    ("why", Text("Hoành lệch $3$, tung lệch $0$. Khoảng cách bằng bán kính là điều kiện cần và đủ để điểm nằm trên đường tròn.")),
                                ]),
                            ])),
                            ("ket", Text("Tâm $(1;2)$, bán kính $3$, và điểm $(4;2)$ thuộc đường tròn.")),
                            ("checks", List(&[Object(&[("expr", Text("sqrt((4-1)**2+(2-2)**2)")), ("expect", Text("3"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Đường tròn tâm $(0;0)$ bán kính $5$ có phương trình nào?")),
                            ("answer", Text("Phương trình là $x^2+y^2=25$.")),
                            ("checks", List(&[Object(&[("expr", Text("5**2")), ("expect", Text("25"))])])),
                            ("why", Text("Điểm thuộc đường tròn khi khoảng cách tới tâm bằng bán kính.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Điểm $(0;5)$ có thuộc đường tròn $x^2+y^2=25$ không?")),
                            ("answer", Text("Có, vì khoảng cách tới gốc bằng $5$.")),
                            ("checks", List(&[Object(&[("expr", Text("sqrt(0**2+5**2)")), ("expect", Text("5"))])])),
                            ("why", Text("Điểm thuộc đường tròn khi bình phương khoảng cách bằng bình phương bán kính.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Bán kính của $(x+2)^2+(y-1)^2=4$ bằng bao nhiêu?")),
                            ("answer", Text("Bán kính bằng $2$.")),
                            ("checks", List(&[Object(&[("expr", Text("sqrt(4)")), ("expect", Text("2"))])])),
                            ("why", Text("Tâm là $(-2;1)$. Bán kính là căn không âm của vế phải.")),
                        ]),
                    ])),
                    ("titleEn", Text("Equations of a circle")),
                    ("figure", Text("circle")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("ba-conic")),
                    ("title", Text("Elip, hypebol và parabol")),
                    ("summary", Text("Elip $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ với $a>b>0$ dài theo trục hoành. Hypebol $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$ là hiệu hai bình phương. Parabol $y^2=2px$ với $p>0$ có tiêu điểm $F\\left(\\frac{p}{2};0\\right)$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Elip $\\frac{x^2}{9}+\\frac{y^2}{4}=1$ có các bán trục bằng bao nhiêu?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Mẫu dưới $x^2$ là $a^2=9$, nên $a=3$.")),
                                    ("why", Text("Bán trục lấy căn không âm của mẫu. Không lấy cả mẫu làm độ dài bán trục.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Mẫu dưới $y^2$ là $b^2=4$, nên $b=2$.")),
                                    ("why", Text("Vì $a>b>0$, trục lớn nằm trên trục hoành và trục nhỏ nằm trên trục tung.")),
                                ]),
                            ])),
                            ("ket", Text("Hai bán trục là $a=3$ và $b=2$, với $a>b>0$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("sqrt(9)")), ("expect", Text("3"))]),
                                Object(&[("expr", Text("sqrt(4)")), ("expect", Text("2"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Hypebol $\\frac{x^2}{9}-\\frac{y^2}{4}=1$ có $a$ bằng bao nhiêu?")),
                            ("answer", Text("Số $a$ bằng $3$.")),
                            ("checks", List(&[Object(&[("expr", Text("sqrt(9)")), ("expect", Text("3"))])])),
                            ("why", Text("Mẫu dưới $x^2$ là $a^2$. Căn không âm của $9$ là $3$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Parabol $y^2=8x$ viết theo dạng $y^2=2px$. Tiêu điểm là điểm nào?")),
                            ("answer", Text("Vì $2p=8$ nên $p=4$, tiêu điểm là $F(2;0)$.")),
                            ("checks", List(&[Object(&[("expr", Text("(8/2)/2")), ("expect", Text("2"))])])),
                            ("why", Text("Từ $2p=8$ được $p=4$. Hoành độ tiêu điểm là $p$ chia $2$, bằng $2$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Điểm $(3;0)$ có thuộc elip $\\frac{x^2}{9}+\\frac{y^2}{4}=1$ không?")),
                            ("answer", Text("Có, vì thế vào elip được $1$.")),
                            ("checks", List(&[Object(&[("expr", Text("3**2/9+0")), ("expect", Text("1"))])])),
                            ("why", Text("Điểm thuộc elip khi vế trái của phương trình chính tắc bằng $1$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Ellipses, hyperbolas and parabolas")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Coordinate geometry in the plane")),
        ]),
        Object(&[
            ("id", Text("to-hop")),
            ("title", Text("Đại số tổ hợp")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("quy-tac")),
                    ("title", Text("Quy tắc cộng và quy tắc nhân")),
                    ("summary", Text("Quy tắc nhân dùng khi một việc gồm các bước nối tiếp. Quy tắc cộng dùng khi các cách thực hiện loại trừ lẫn nhau. Cộng nhầm một dãy bước sẽ đếm thiếu.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Từ $A$ tới $B$ có $2$ đường, từ $B$ tới $C$ có $3$ đường, và có $4$ đường thẳng từ $A$ tới $C$. Có bao nhiêu cách đi từ $A$ tới $C$ nếu chỉ xét đường qua $B$ hoặc đường thẳng?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Đi qua $B$ có $2\\cdot 3=6$ cách.")),
                                    ("why", Text("Hai chặng nối tiếp, mỗi đường chặng sau ghép được với mỗi đường chặng trước.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Hai kiểu đường loại trừ nhau, nên tổng cộng $6+4=10$ cách.")),
                                    ("why", Text("Một cách đi không vừa qua $B$ vừa là đường thẳng. Quy tắc cộng áp dụng cho hai trường hợp này.")),
                                ]),
                            ])),
                            ("ket", Text("Có $10$ cách.")),
                            ("checks", List(&[Object(&[("expr", Text("2*3+4")), ("expect", Text("10"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Một phần ăn gồm một món trong $3$ món và một đồ uống trong $4$ loại. Có bao nhiêu phần ăn?")),
                            ("answer", Text("Có $12$ phần ăn.")),
                            ("checks", List(&[Object(&[("expr", Text("3*4")), ("expect", Text("12"))])])),
                            ("why", Text("Các bước nối tiếp thì nhân. Các trường hợp loại trừ nhau thì cộng.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Chọn một bạn trong $5$ bạn hoặc một bạn trong $4$ bạn của nhóm khác, hai nhóm rời nhau. Có bao nhiêu cách?")),
                            ("answer", Text("Có $9$ cách.")),
                            ("checks", List(&[Object(&[("expr", Text("5+4")), ("expect", Text("9"))])])),
                            ("why", Text("Hai nhóm rời nhau nên các cách loại trừ nhau và được cộng.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Xếp một chữ số hàng chục từ $2$ chữ số chẵn và một hàng đơn vị từ $3$ chữ số còn lại. Có bao nhiêu số?")),
                            ("answer", Text("Có $6$ số.")),
                            ("checks", List(&[Object(&[("expr", Text("2*3")), ("expect", Text("6"))])])),
                            ("why", Text("Hai hàng là hai bước nối tiếp, nên nhân số cách của từng hàng.")),
                        ]),
                    ])),
                    ("titleEn", Text("The addition and multiplication rules")),
                    ("figure", Undefined),
                    ("topicId", Text("combo")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("hoan-vi")),
                    ("title", Text("Hoán vị và chỉnh hợp")),
                    ("summary", Text("Hoán vị của $n$ phần tử khác nhau là $n!$. Chỉnh hợp chập $k$ là $A_n^k=n(n-1)\\cdots(n-k+1)$. Cả hai đều kể thứ tự.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Có $4$ quyển sách khác nhau xếp vào một hàng. Có bao nhiêu cách xếp?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Xếp đủ bốn quyển và có thứ tự, nên dùng hoán vị $4!$.")),
                                    ("why", Text("Đổi chỗ hai quyển tạo một cách xếp khác. Mọi quyển đều được dùng.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta có $4!=24$.")),
                                    ("why", Text("Nhân $4\\cdot 3\\cdot 2\\cdot 1$. Không chia cho giai thừa vì thứ tự được tính là khác nhau.")),
                                ]),
                            ])),
                            ("ket", Text("Có $24$ cách xếp.")),
                            ("checks", List(&[Object(&[("expr", Text("factorial(4)")), ("expect", Text("24"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Số mật khẩu $3$ chữ số khác nhau lập từ năm chữ số $1;\\ 2;\\ 3;\\ 4;\\ 5$ bằng bao nhiêu?")),
                            ("answer", Text("Có $60$ mật khẩu.")),
                            ("checks", List(&[Object(&[("expr", Text("5*4*3")), ("expect", Text("60"))])])),
                            ("why", Text("Hoán vị xếp đủ và có thứ tự. Chỉnh hợp chọn một phần và vẫn kể thứ tự.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Chọn lần lượt trưởng và phó từ $5$ bạn. Có bao nhiêu cách?")),
                            ("answer", Text("Có $20$ cách.")),
                            ("checks", List(&[Object(&[("expr", Text("5*4")), ("expect", Text("20"))])])),
                            ("why", Text("Hai chức vụ khác nhau nên kể thứ tự. Chọn trưởng trước rồi chọn phó trong số bạn còn lại.")),
                            ("hints", List(&[
                                Text("Sau khi đã chọn trưởng nhóm, những bạn nào còn có thể làm phó nhóm?"),
                                Text("Với mỗi cách chọn trưởng nhóm, có bao nhiêu cách hoàn tất cặp trưởng và phó?"),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $3!$.")),
                            ("answer", Text("Hoán vị bằng $6$.")),
                            ("checks", List(&[Object(&[("expr", Text("factorial(3)")), ("expect", Text("6"))])])),
                            ("why", Text("Ba phần tử khác nhau có $3\\cdot 2\\cdot 1$ cách xếp đủ.")),
                        ]),
                    ])),
                    ("titleEn", Text("Permutations and arrangements")),
                    ("figure", Undefined),
                    ("topicId", Text("combo")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("to-hop-bai")),
                    ("title", Text("Tổ hợp")),
                    ("summary", Text("Số cách chọn $k$ phần tử từ $n$ phần tử, không kể thứ tự, là $C_n^k=\\frac{n!}{k!(n-k)!}$. Đổi thứ tự trong một bộ không tạo cách mới thì không dùng chỉnh hợp.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Chọn $3$ bạn từ $10$ bạn để đi trực, không phân biệt vai trò. Có bao nhiêu cách?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Không phân biệt vai trò nên dùng tổ hợp $C_{10}^3$.")),
                                    ("why", Text("Đổi chỗ ba bạn trong một nhóm trực không thành một cách mới.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta có $C_{10}^3=\\frac{10\\cdot 9\\cdot 8}{6}=120$.")),
                                    ("why", Text("Chia cho $3!$ vì mỗi bộ ba bị đếm sáu lần nếu giữ thứ tự chọn.")),
                                ]),
                            ])),
                            ("ket", Text("Có $120$ cách.")),
                            ("checks", List(&[Object(&[("expr", Text("binomial(10,3)")), ("expect", Text("120"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Chọn $2$ bạn từ $30$ bạn, không phân biệt chức vụ. Có bao nhiêu cách?")),
                            ("answer", Text("Có $435$ cách.")),
                            ("checks", List(&[Object(&[("expr", Text("binomial(30,2)")), ("expect", Text("435"))])])),
                            ("why", Text("Không kể thứ tự thì chia số cách xếp cho giai thừa của số phần tử được chọn.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $C_5^2$.")),
                            ("answer", Text("Tổ hợp bằng $10$.")),
                            ("checks", List(&[Object(&[("expr", Text("binomial(5,2)")), ("expect", Text("10"))])])),
                            ("why", Text("Mỗi cặp bị đếm hai lần trong tích $5\\cdot 4$, nên chia cho $2$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $C_6^1$.")),
                            ("answer", Text("Tổ hợp bằng $6$.")),
                            ("checks", List(&[Object(&[("expr", Text("binomial(6,1)")), ("expect", Text("6"))])])),
                            ("why", Text("Chọn một phần tử từ sáu phần tử có đúng sáu cách.")),
                        ]),
                    ])),
                    ("titleEn", Text("Combinations")),
                    ("figure", Undefined),
                    ("topicId", Text("combo")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("nhi-thuc")),
                    ("title", Text("Nhị thức Newton")),
                    ("summary", Text("Nhị thức Newton viết $(a+b)^n=\\sum_{k=0}^{n}C_n^k a^{n-k}b^k$. Trong các bài này, số mũ $n$ không vượt quá $5$. Hệ số của số hạng ứng với $k$ là $C_n^k$ nhân các hệ số đến từ hai thừa số.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tìm hệ số của $x^2$ trong $(1+2x)^5$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Số hạng ứng với $k=2$ là $C_5^2\\cdot 1^{3}\\cdot(2x)^2$.")),
                                    ("why", Text("Số mũ của $x$ bằng chỉ số $k$. Số mũ của nhị thức là $5$, không vượt quá năm.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Hệ số bằng $C_5^2\\cdot 4=10\\cdot 4=40$.")),
                                    ("why", Text("Tổ hợp chập hai của năm bằng $10$, và bình phương của $2$ bằng $4$.")),
                                ]),
                            ])),
                            ("ket", Text("Hệ số của $x^2$ bằng $40$.")),
                            ("checks", List(&[Object(&[("expr", Text("binomial(5,2)*2**2")), ("expect", Text("40"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tìm hệ số của $x^3$ trong $(1+x)^5$.")),
                            ("answer", Text("Hệ số bằng $10$.")),
                            ("checks", List(&[Object(&[("expr", Text("binomial(5,3)")), ("expect", Text("10"))])])),
                            ("why", Text("Số mũ của nhị thức không vượt quá năm. Chỉ số k là số mũ của thừa số chứa x.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tìm hệ số của $x$ trong $(1+3x)^4$.")),
                            ("answer", Text("Hệ số bằng $12$.")),
                            ("checks", List(&[Object(&[("expr", Text("binomial(4,1)*3")), ("expect", Text("12"))])])),
                            ("why", Text("Lấy $k=1$. Tổ hợp $C_4^1$ nhân với hệ số $3$ của thừa số $3x$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Khai triển $(1+x)^5$ có bao nhiêu số hạng?")),
                            ("answer", Text("Có $6$ số hạng, ứng với $k$ từ $0$ đến $5$.")),
                            ("checks", List(&[Object(&[("expr", Text("5-0+1")), ("expect", Text("6"))])])),
                            ("why", Text("Số mũ không vượt quá năm, nên chỉ số $k$ chạy từ $0$ đến $5$ và có sáu giá trị.")),
                        ]),
                    ])),
                    ("titleEn", Text("The binomial theorem")),
                    ("figure", Undefined),
                    ("topicId", Text("combo")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Combinatorics")),
        ]),
        Object(&[
            ("id", Text("hinh-khoi-10")),
            ("title", Text("Hình khối trong không gian")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("hinh-hop-10")),
                    ("title", Text("Khối hộp và khối lập phương")),
                    ("summary", Text("Khối hộp chữ nhật có sáu mặt là hình chữ nhật, mười hai cạnh và tám đỉnh. Diện tích toàn phần bằng hai lần tổng diện tích ba mặt kề nhau, còn thể tích bằng tích của dài, rộng và cao. Với khối lập phương cạnh $a$, diện tích toàn phần bằng $6a^2$ và thể tích bằng $a^3$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Một khối hộp có ba kích thước $3$, $4$, $5$. Tính diện tích toàn phần và thể tích của khối hộp đó.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Diện tích toàn phần bằng $2(3\\cdot 4+3\\cdot 5+4\\cdot 5)=2\\cdot 47=94$.")),
                                    ("why", Text("Ba mặt kề nhau có diện tích $12$, $15$ và $20$. Mỗi mặt có một mặt đối diện bằng nó nên lấy hai lần tổng.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Thể tích bằng $3\\cdot 4\\cdot 5=60$.")),
                                    ("why", Text("Nhân đủ ba kích thước dài, rộng và cao. Đổi thứ tự nhân không làm đổi kết quả.")),
                                ]),
                            ])),
                            ("ket", Text("Khối hộp có diện tích toàn phần bằng $94$ và thể tích bằng $60$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("2*(3*4+3*5+4*5)")), ("expect", Text("94"))]),
                                Object(&[("expr", Text("3*4*5")), ("expect", Text("60"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Khối hộp có đáy vuông cạnh $2$ và chiều cao $5$. Thể tích bằng bao nhiêu?")),
                            ("answer", Text("Thể tích bằng $20$.")),
                            ("checks", List(&[Object(&[("expr", Text("2*2*5")), ("expect", Text("20"))])])),
                            ("why", Text("Diện tích đáy vuông bằng bốn. Nhân với chiều cao năm được thể tích khối hộp.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Khối lập phương cạnh $3$ có diện tích toàn phần bằng bao nhiêu?")),
                            ("answer", Text("Diện tích toàn phần bằng $54$.")),
                            ("checks", List(&[Object(&[("expr", Text("6*3**2")), ("expect", Text("54"))])])),
                            ("why", Text("Sáu mặt vuông cạnh ba nên lấy sáu lần bình phương cạnh.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Khối hộp có chu vi đáy $14$ và chiều cao $6$. Diện tích xung quanh bằng bao nhiêu?")),
                            ("answer", Text("Diện tích xung quanh bằng $84$.")),
                            ("checks", List(&[Object(&[("expr", Text("14*6")), ("expect", Text("84"))])])),
                            ("why", Text("Diện tích xung quanh khối hộp bằng chu vi đáy nhân chiều cao, không cần biết riêng dài và rộng.")),
                        ]),
                    ])),
                    ("titleEn", Text("Cuboids and cubes")),
                    ("figure", Text("cube")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("da-dien-10")),
                    ("title", Text("Đa diện và quan hệ giữa đỉnh, cạnh, mặt")),
                    ("summary", Text("Đa diện lồi được giới hạn bởi các mặt đa giác, hai mặt kề nhau chung một cạnh và không cắt nhau. Với đa diện lồi không có lỗ, số đỉnh $V$, số cạnh $E$ và số mặt $F$ thỏa $V-E+F=2$. Đây là hệ thức kiểm tra, không thay thế việc đếm trực tiếp trên hình.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Hãy đếm số đỉnh, số cạnh và số mặt của khối lập phương, rồi kiểm tra hệ thức đã học.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Khối lập phương có $8$ đỉnh, $12$ cạnh và $6$ mặt.")),
                                    ("why", Text("Mỗi mặt vuông có bốn đỉnh và bốn cạnh, nhưng các đỉnh và cạnh được chia sẻ giữa các mặt kề nhau.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta được $8-12+6=2$, đúng hệ thức của đa diện lồi.")),
                                    ("why", Text("Thay số đếm được vào biểu thức số đỉnh trừ số cạnh cộng số mặt. Kết quả bằng hai.")),
                                ]),
                            ])),
                            ("ket", Text("Khối lập phương có $8$ đỉnh, $12$ cạnh, $6$ mặt và thỏa hệ thức.")),
                            ("checks", List(&[Object(&[("expr", Text("8-12+6")), ("expect", Text("2"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Hình chóp tứ giác có năm đỉnh, tám cạnh và năm mặt. Hiệu số đỉnh trừ số cạnh cộng số mặt bằng bao nhiêu?")),
                            ("answer", Text("Hiệu đó bằng $2$.")),
                            ("checks", List(&[Object(&[("expr", Text("5-8+5")), ("expect", Text("2"))])])),
                            ("why", Text("Thay lần lượt năm đỉnh, tám cạnh và năm mặt vào biểu thức đã học.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Khối hộp chữ nhật có bao nhiêu cạnh?")),
                            ("answer", Text("Khối hộp có $12$ cạnh.")),
                            ("checks", List(&[Object(&[("expr", Text("4*3")), ("expect", Text("12"))])])),
                            ("why", Text("Mỗi mặt đáy và mặt trên có bốn cạnh, cộng thêm bốn cạnh nối hai mặt cho tổng mười hai.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Một đa diện lồi có $7$ mặt và $12$ cạnh. Số đỉnh bằng bao nhiêu?")),
                            ("answer", Text("Số đỉnh bằng $7$.")),
                            ("checks", List(&[Object(&[("expr", Text("2-7+12")), ("expect", Text("7"))])])),
                            ("why", Text("Từ hệ thức, số đỉnh bằng hai cộng số cạnh trừ số mặt, tức hai cộng mười hai trừ bảy.")),
                        ]),
                    ])),
                    ("titleEn", Text("Polyhedra and their vertices, edges and faces")),
                    ("figure", Text("pyramid")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Solids in space")),
        ]),
        Object(&[
            ("id", Text("thong-ke")),
            ("title", Text("Thống kê")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("sai-so")),
                    ("title", Text("Số gần đúng và sai số")),
                    ("summary", Text("Nếu $a$ là số gần đúng của số đúng $x$ thì sai số tuyệt đối là $|a-x|$. Sai số tương đối là sai số tuyệt đối chia cho trị tuyệt đối của số đúng khi số đúng khác $0$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Lấy $3{,}14$ làm số gần đúng của $\\pi$. Sai số tuyệt đối bằng bao nhiêu?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Sai số tuyệt đối là $\\left|\\pi-\\frac{314}{100}\\right|$.")),
                                    ("why", Text("Số gần đúng trừ số đúng, rồi lấy trị tuyệt đối. Chiều của hiệu không đổi độ lớn sai số.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Giá trị bằng $\\pi-\\frac{157}{50}$.")),
                                    ("why", Text("Vì $\\pi$ lớn hơn $3{,}14$, trị tuyệt đối bỏ được dấu trừ và giữ hiệu theo thứ tự này.")),
                                ]),
                            ])),
                            ("ket", Text("Sai số tuyệt đối bằng $\\pi-\\frac{157}{50}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Abs(pi-Rational(314,100))")), ("expect", Text("pi-Rational(157,50)"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Số gần đúng $2{,}4$ của số đúng $2{,}37$ có sai số tuyệt đối bao nhiêu?")),
                            ("answer", Text("Sai số tuyệt đối bằng $0{,}03$.")),
                            ("checks", List(&[Object(&[("expr", Text("Abs(Rational(24,10)-Rational(237,100))")), ("expect", Text("Rational(3,100)"))])])),
                            ("why", Text("Sai số tuyệt đối là trị tuyệt đối của hiệu giữa số gần đúng và số đúng.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Số đúng $20$, số gần đúng $19$. Sai số tuyệt đối bằng bao nhiêu?")),
                            ("answer", Text("Sai số tuyệt đối bằng $1$.")),
                            ("checks", List(&[Object(&[("expr", Text("Abs(19-20)")), ("expect", Text("1"))])])),
                            ("why", Text("Đổi chỗ hai số trong phép trừ không làm thay đổi giá trị tuyệt đối của hiệu.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Sai số tuyệt đối bằng $1$ và số đúng bằng $20$. Sai số tương đối bằng bao nhiêu?")),
                            ("answer", Text("Sai số tương đối bằng $\\frac{1}{20}$.")),
                            ("checks", List(&[Object(&[("expr", Text("1/20")), ("expect", Text("Rational(1,20)"))])])),
                            ("why", Text("Sai số tương đối là sai số tuyệt đối chia cho trị tuyệt đối của số đúng.")),
                        ]),
                    ])),
                    ("titleEn", Text("Approximations and errors")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("trung-vi")),
                    ("title", Text("Trung vị, tứ phân vị và mốt")),
                    ("summary", Text("Sắp dãy tăng. Nếu số phần tử chẵn, trung vị là trung bình của hai số giữa, rồi chia dãy thành hai nửa bằng nhau. Tứ phân vị thứ nhất là trung vị của nửa dưới, tứ phân vị thứ ba là trung vị của nửa trên. Mốt là giá trị có tần số lớn nhất.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Dãy đã xếp $1;\\ 3;\\ 5;\\ 7;\\ 9;\\ 11$. Tìm trung vị, tứ phân vị thứ nhất và tứ phân vị thứ ba.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Hai số giữa là $5$ và $7$, nên trung vị bằng $6$.")),
                                    ("why", Text("Sáu số, vị trí giữa là số thứ ba và thứ tư. Trung vị là trung bình của đúng hai số đó.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Nửa dưới $1;\\ 3;\\ 5$ có số giữa $3$. Nửa trên $7;\\ 9;\\ 11$ có số giữa $9$.")),
                                    ("why", Text("Mỗi nửa giữ một trong hai số đứng giữa. Số giữa của nửa là tứ phân vị tương ứng.")),
                                ]),
                            ])),
                            ("ket", Text("Trung vị bằng $6$, tứ phân vị thứ nhất bằng $3$ và tứ phân vị thứ ba bằng $9$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(5+7,2)")), ("expect", Text("6"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Dãy $2;\\ 4;\\ 4;\\ 6$ có mốt bằng bao nhiêu?")),
                            ("answer", Text("Mốt bằng $4$, vì giá trị này xuất hiện $2$ lần, nhiều hơn mỗi giá trị còn lại.")),
                            ("checks", List(&[Object(&[("expr", Text("(2==4)+(4==4)+(4==4)+(6==4)")), ("expect", Text("2"))])])),
                            ("why", Text("Mốt là giá trị có tần số lớn nhất. Đếm số lần xuất hiện của $4$ trong dãy được hai lần.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Dãy đã xếp $1;\\ 2;\\ 3;\\ 4$. Trung vị bằng bao nhiêu?")),
                            ("answer", Text("Trung vị bằng $\\frac{5}{2}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(2+3,2)")), ("expect", Text("Rational(5,2)"))])])),
                            ("why", Text("Bốn số, hai số giữa là số thứ hai và số thứ ba.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Với dãy $1;\\ 3;\\ 5;\\ 7;\\ 9;\\ 11$, tứ phân vị thứ nhất bằng bao nhiêu?")),
                            ("answer", Text("Tứ phân vị thứ nhất bằng $3$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1+5,2)")), ("expect", Text("3"))])])),
                            ("why", Text("Nửa dưới gồm ba số $1;\\ 3;\\ 5$. Số giữa của nửa này là tứ phân vị thứ nhất.")),
                        ]),
                    ])),
                    ("titleEn", Text("Median, quartiles and mode")),
                    ("figure", Text("bar")),
                    ("topicId", Text("combo")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("phuong-sai")),
                    ("title", Text("Khoảng biến thiên, phương sai và độ lệch chuẩn")),
                    ("summary", Text("Khoảng biến thiên là hiệu giữa giá trị lớn nhất và giá trị nhỏ nhất. Phương sai là $\\frac{1}{n}\\sum (x_i-\\bar x)^2$. Độ lệch chuẩn là căn không âm của phương sai.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Với dãy điểm $2;\\ 4;\\ 4;\\ 6;\\ 9$, tính khoảng biến thiên và phương sai.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Khoảng biến thiên bằng $9-2=7$ điểm.")),
                                    ("why", Text("Lấy giá trị lớn nhất trừ giá trị nhỏ nhất sau khi đã nhìn cả dãy.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Trung bình bằng $5$. Phương sai bằng $\\frac{9+1+1+1+16}{5}=\\frac{28}{5}$ điểm$^2$.")),
                                    ("why", Text("Các độ lệch so với trung bình là $-3;\\ -1;\\ -1;\\ 1;\\ 4$. Chia tổng bình phương cho số phần tử.")),
                                ]),
                            ])),
                            ("ket", Text("Khoảng biến thiên bằng $7$ điểm và phương sai bằng $\\frac{28}{5}$ điểm$^2$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("Rational((2-5)**2+(4-5)**2+(4-5)**2+(6-5)**2+(9-5)**2,5)")),
                                    ("expect", Text("Rational(28,5)")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Độ lệch chuẩn của dãy có phương sai $\\frac{28}{5}$ bằng bao nhiêu?")),
                            ("answer", Text("Độ lệch chuẩn bằng $\\sqrt{\\frac{28}{5}}$ điểm.")),
                            ("checks", List(&[Object(&[("expr", Text("sqrt(Rational(28,5))")), ("expect", Text("sqrt(28)/sqrt(5)"))])])),
                            ("why", Text("Phương sai chia tổng bình phương độ lệch cho số phần tử. Độ lệch chuẩn là căn không âm của phương sai.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Dãy $1;\\ 2;\\ 3$ có phương sai bằng bao nhiêu?")),
                            ("answer", Text("Phương sai bằng $\\frac{2}{3}$ điểm$^2$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational((1-2)**2+(2-2)**2+(3-2)**2,3)")), ("expect", Text("Rational(2,3)"))])])),
                            ("why", Text("Trung bình bằng $2$. Chia tổng bình phương hai độ lệch khác không cho ba phần tử.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Dãy $4;\\ 7;\\ 10$ có khoảng biến thiên bằng bao nhiêu?")),
                            ("answer", Text("Khoảng biến thiên bằng $6$.")),
                            ("checks", List(&[Object(&[("expr", Text("10-4")), ("expect", Text("6"))])])),
                            ("why", Text("Hiệu giữa số lớn nhất và số nhỏ nhất của mẫu.")),
                        ]),
                    ])),
                    ("titleEn", Text("Range, variance and standard deviation")),
                    ("figure", Undefined),
                    ("topicId", Text("combo")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("hoc-may-10")),
                    ("title", Text("Độ hỗn tạp Gini")),
                    ("titleEn", Text("Gini impurity")),
                    ("summary", Text("Với hai nhãn có tỉ lệ $p$ và $1-p$, Gini bằng $2p(1-p)$. Đây là xác suất hai lần rút độc lập có hoàn lại cho nhãn khác nhau.")),
                    ("dataNote", Text("Thử trên mô phỏng với bộ số riêng. Tìm một lá chỉ có nhãn A và đọc Gini của lá đó.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Lá có 10 mẫu gồm 3 mẫu A và các mẫu còn lại là B. Tính 100 lần chỉ số Gini.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Hai tỉ lệ là 3/10 và 7/10.")),
                                    ("why", Text("Đếm số mẫu B bằng cách lấy 10 trừ số mẫu A.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $100\\cdot 2\\cdot\\frac{3}{10}\\cdot\\frac{7}{10}=42$.")),
                                    ("why", Text("Hai thứ tự AB và BA có xác suất bằng nhau nên cần nhân đôi.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 42.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("2*3*(10-3)")),
                                    ("expect", Text("42")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Lá có 10 mẫu gồm 1 mẫu A và các mẫu còn lại là B. Tính 100 lần chỉ số Gini.")),
                            ("answer", Text("Kết quả là 18.")),
                            ("why", Text("Hai thứ tự AB và BA có xác suất bằng nhau nên cần nhân đôi. Ta tính được $100\\cdot 2\\cdot\\frac{1}{10}\\cdot\\frac{9}{10}=18$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("2*1*(10-1)")),
                                    ("expect", Text("18")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Đếm số mẫu B bằng cách lấy 10 trừ số mẫu A."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(18)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Lá có 10 mẫu gồm 5 mẫu A và các mẫu còn lại là B. Tính 100 lần chỉ số Gini.")),
                            ("answer", Text("Kết quả là 50.")),
                            ("why", Text("Hai thứ tự AB và BA có xác suất bằng nhau nên cần nhân đôi. Ta tính được $100\\cdot 2\\cdot\\frac{5}{10}\\cdot\\frac{5}{10}=50$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("2*5*(10-5)")),
                                    ("expect", Text("50")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Đếm số mẫu B bằng cách lấy 10 trừ số mẫu A."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(50)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Lá có 10 mẫu gồm 8 mẫu A và các mẫu còn lại là B. Tính 100 lần chỉ số Gini.")),
                            ("answer", Text("Kết quả là 32.")),
                            ("why", Text("Hai thứ tự AB và BA có xác suất bằng nhau nên cần nhân đôi. Ta tính được $100\\cdot 2\\cdot\\frac{8}{10}\\cdot\\frac{2}{10}=32$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("2*8*(10-8)")),
                                    ("expect", Text("32")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Đếm số mẫu B bằng cách lấy 10 trừ số mẫu A."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(32)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text("Statistics")),
        ]),
        Object(&[
            ("id", Text("xs")),
            ("title", Text("Xác suất")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("liet-ke")),
                    ("title", Text("Xác suất cổ điển bằng liệt kê")),
                    ("summary", Text("Khi các kết quả đồng khả năng, $P(A)=\\frac{n(A)}{n(\\Omega)}$. Với hai đồng xu, liệt kê đủ không gian mẫu. Không thay việc liệt kê bằng cách nhân hai xác suất.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tung hai đồng xu cân đối. Gọi S là mặt sấp và N là mặt ngửa. Tính xác suất được hai mặt ngửa.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Không gian mẫu là $\\Omega=\\{\\mathrm{SS},\\mathrm{SN},\\mathrm{NS},\\mathrm{NN}\\}$, có $4$ kết quả.")),
                                    ("why", Text("Mỗi đồng xu có hai mặt và thứ tự hai đồng xu được phân biệt trong bộ kết quả. Bốn bộ này phủ hết các khả năng.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Chỉ có $\\mathrm{NN}$ là hai mặt ngửa, nên xác suất bằng $\\frac{1}{4}$.")),
                                    ("why", Text("Một kết quả thuận lợi trên bốn kết quả đồng khả năng. Không nhân $\\frac{1}{2}$ với $\\frac{1}{2}$ để thay cho việc đếm.")),
                                ]),
                            ])),
                            ("ket", Text("Xác suất hai mặt ngửa bằng $\\frac{1}{4}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,4)")), ("expect", Text("1/(1+1+1+1)"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Với không gian mẫu bốn kết quả ở ví dụ, xác suất được đúng một mặt ngửa bằng bao nhiêu?")),
                            ("answer", Text("Xác suất bằng $\\frac{1}{2}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(2,4)")), ("expect", Text("Rational(1,2)"))])])),
                            ("why", Text("Bốn kết quả được liệt kê và đồng khả năng. Không nhân hai xác suất từng đồng xu.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Túi có $3$ bi đỏ và $2$ bi xanh, rút một bi. Xác suất được bi đỏ bằng bao nhiêu?")),
                            ("answer", Text("Xác suất bằng $\\frac{3}{5}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(3,3+2)")), ("expect", Text("Rational(3,5)"))])])),
                            ("why", Text("Năm bi đồng khả năng, ba bi thuận lợi. Tử và mẫu đều đếm kết quả, không phải tỉ lệ đã nhân sẵn.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Một xúc xắc cân đối. Xác suất ra mặt chẵn bằng bao nhiêu?")),
                            ("answer", Text("Xác suất bằng $\\frac{1}{2}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(3,6)")), ("expect", Text("Rational(1,2)"))])])),
                            ("why", Text("Sáu mặt đồng khả năng, ba mặt chẵn. Liệt kê mặt chẵn là $2;\\ 4;\\ 6$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Classical probability by listing outcomes")),
                    ("figure", Undefined),
                    ("topicId", Text("probability")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("bien-co-doi")),
                    ("title", Text("Biến cố và biến cố đối")),
                    ("summary", Text("Biến cố đối của $A$, ký hiệu $\\overline A$, xảy ra khi $A$ không xảy ra. Với không gian mẫu hữu hạn, $P(\\overline A)=1-P(A)$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Xác suất rút được bi đỏ là $\\frac{3}{5}$. Xác suất không rút được bi đỏ bằng bao nhiêu?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Biến cố đối là rút được bi không đỏ.")),
                                    ("why", Text("Phần bù của biến cố đỏ trong không gian mẫu chính là biến cố đối.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Xác suất bằng $1-\\frac{3}{5}=\\frac{2}{5}$.")),
                                    ("why", Text("Công thức biến cố đối. Hai xác suất cộng lại bằng $1$.")),
                                ]),
                            ])),
                            ("ket", Text("Xác suất biến cố đối bằng $\\frac{2}{5}$.")),
                            ("checks", List(&[Object(&[("expr", Text("1-Rational(3,5)")), ("expect", Text("Rational(2,5)"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Nếu $P(A)=\\frac{1}{4}$ thì $P(\\overline A)$ bằng bao nhiêu?")),
                            ("answer", Text("Xác suất biến cố đối bằng $\\frac{3}{4}$.")),
                            ("checks", List(&[Object(&[("expr", Text("1-Rational(1,4)")), ("expect", Text("Rational(3,4)"))])])),
                            ("why", Text("Xác suất biến cố đối bằng một trừ xác suất biến cố đã cho.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Xác suất ra mặt $6$ của một xúc xắc cân đối bằng bao nhiêu?")),
                            ("answer", Text("Xác suất bằng $\\frac{1}{6}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,6)")), ("expect", Text("1/6"))])])),
                            ("why", Text("Sáu mặt đồng khả năng và đúng một mặt thuận lợi.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Xác suất không ra mặt $6$ bằng bao nhiêu?")),
                            ("answer", Text("Xác suất bằng $\\frac{5}{6}$.")),
                            ("checks", List(&[Object(&[("expr", Text("1-Rational(1,6)")), ("expect", Text("Rational(5,6)"))])])),
                            ("why", Text("Biến cố đối lấy phần còn lại của không gian mẫu.")),
                        ]),
                    ])),
                    ("titleEn", Text("Events and complementary events")),
                    ("figure", Undefined),
                    ("topicId", Text("probability")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Probability")),
        ]),
    ])),
]);
