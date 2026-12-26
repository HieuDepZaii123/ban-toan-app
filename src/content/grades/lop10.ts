// Generated from content-rust/src/library. Run npm run content:generate.
import type { GradeBook } from "./types.ts";

export const lop10: GradeBook = {
  "grade": 10,
  "band": "thpt",
  "title": "Mệnh đề, bất phương trình hai ẩn, hàm số bậc hai, vectơ, tọa độ, tổ hợp và thống kê.",
  "titleEn": "Propositions, linear inequalities in two variables, quadratic functions, vectors, coordinates, combinatorics and statistics.",
  "chapters": [
    {
      "id": "menh-de",
      "title": "Mệnh đề và tập hợp",
      "lessons": [
        {
          "id": "menh-de-bai",
          "title": "Mệnh đề",
          "summary": "Mệnh đề là câu khẳng định hoặc đúng hoặc sai, không thể vừa đúng vừa sai. Phủ định của một mệnh đề đúng là mệnh đề sai, và ngược lại.",
          "examples": [
            {
              "prompt": "Xét mệnh đề $P$: \"$6$ là số chẵn\". Nêu tính đúng sai của $P$ và của phủ định $P$.",
              "steps": [
                {
                  "claim": "Mệnh đề $P$ đúng vì $6$ chia cho $2$ dư $0$.",
                  "why": "Số chẵn là số nguyên chia hết cho $2$. Phép chia này cho số dư bằng không."
                },
                {
                  "claim": "Phủ định của $P$ là câu \"$6$ không phải số chẵn\", và câu này sai.",
                  "why": "Đúng và sai đổi chỗ khi lấy phủ định. Không có trường hợp thứ ba."
                }
              ],
              "ket": "Mệnh đề $P$ đúng và phủ định của $P$ sai.",
              "checks": [
                {
                  "expr": "Mod(6,2)",
                  "expect": "0"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Mệnh đề \"$3\\cdot 4=11$\" đúng hay sai?",
              "answer": "Mệnh đề sai.",
              "checks": [
                {
                  "expr": "3*4",
                  "expect": "12"
                }
              ],
              "why": "Tích $3$ với $4$ bằng $12$, khác $11$, nên câu khẳng định đó sai."
            },
            {
              "prompt": "Mệnh đề \"$9$ là số chính phương\" đúng hay sai?",
              "answer": "Mệnh đề đúng, vì $3^2=9$.",
              "checks": [
                {
                  "expr": "3**2",
                  "expect": "9"
                }
              ],
              "why": "Một số chính phương là bình phương của một số nguyên. Bình phương của $3$ khớp số đã cho."
            },
            {
              "prompt": "Mệnh đề \"$7$ là số lẻ\" đúng hay sai?",
              "answer": "Mệnh đề đúng, vì $7$ chia $2$ dư $1$.",
              "checks": [
                {
                  "expr": "Mod(7,2)",
                  "expect": "1"
                }
              ],
              "why": "Số lẻ chia cho $2$ dư $1$. Phép chia này xác nhận mệnh đề."
            },
            {
              "prompt": "Mệnh đề \"$7^2-1=48$\" có phủ định là mệnh đề nào, và phủ định đó đúng hay sai?",
              "answer": "Phủ định là \"$7^2-1\\ne48$\", và phủ định này sai.",
              "checks": [
                {
                  "expr": "7**2-1",
                  "expect": "48"
                }
              ],
              "why": "Ta có $7^2-1=48$ nên mệnh đề đã cho đúng, do đó phủ định của nó sai. Lấy phủ định chỉ đổi dấu bằng thành khác, không đổi giá trị đúng sai của phép tính.",
              "ask": {
                "kind": "choice",
                "options": [
                  "Phủ định là \"$7^2-1\\ne48$\", và phủ định này sai.",
                  "Phủ định là \"$7^2-1=48$\", và phủ định này đúng.",
                  "Phủ định là \"$7^2-1\\ne48$\", và phủ định này đúng."
                ],
                "correct": 0
              }
            }
          ],
          "titleEn": "Propositions",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "phep-tap",
          "title": "Các phép toán tập hợp",
          "summary": "Với hai tập hữu hạn, $n(A\\cup B)=n(A)+n(B)-n(A\\cap B)$. Hiệu $A\\setminus B$ gồm phần tử thuộc $A$ và không thuộc $B$.",
          "examples": [
            {
              "prompt": "Có $20$ bạn học Toán, $15$ bạn học Văn và $8$ bạn học cả hai. Có bao nhiêu bạn học ít nhất một môn?",
              "steps": [
                {
                  "claim": "Dùng $n(A\\cup B)=20+15-8$.",
                  "why": "Tám bạn học cả hai đã nằm trong số $20$ và trong số $15$, nên bị đếm hai lần nếu chỉ cộng."
                },
                {
                  "claim": "Hợp có $27$ phần tử.",
                  "why": "Phép $20+15-8$ ra $27$. Đây là số bạn thuộc ít nhất một trong hai tập."
                }
              ],
              "ket": "Có $27$ bạn học ít nhất một môn.",
              "checks": [
                {
                  "expr": "20+15-8",
                  "expect": "27"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Cho $n(A)=12$, $n(B)=9$ và $n(A\\cap B)=4$. Tính $n(A\\cup B)$.",
              "answer": "Hợp có $17$ phần tử.",
              "checks": [
                {
                  "expr": "12+9-4",
                  "expect": "17"
                }
              ],
              "why": "Phần giao đã được tính trong cả hai tập, nên phải trừ đúng một lần."
            },
            {
              "prompt": "Hai tập rời nhau có $6$ và $5$ phần tử. Hợp có bao nhiêu phần tử?",
              "answer": "Hợp có $11$ phần tử.",
              "checks": [
                {
                  "expr": "6+5",
                  "expect": "11"
                }
              ],
              "why": "Giao rỗng nên không có phần tử nào bị đếm hai lần."
            },
            {
              "prompt": "Tập $A$ có $10$ phần tử và $A\\cap B$ có $3$ phần tử. Hiệu $A\\setminus B$ có bao nhiêu phần tử?",
              "answer": "Hiệu có $7$ phần tử.",
              "checks": [
                {
                  "expr": "10-3",
                  "expect": "7"
                }
              ],
              "why": "Hiệu bỏ khỏi $A$ đúng các phần tử đã thuộc giao."
            },
            {
              "prompt": "Lớp có $40$ học sinh, trong đó $25$ bạn thích bóng đá, $18$ bạn thích bóng rổ và $6$ bạn không thích môn nào. Có bao nhiêu bạn thích cả hai môn?",
              "answer": "Có $9$ bạn thích cả hai môn.",
              "checks": [
                {
                  "expr": "25+18-(40-6)",
                  "expect": "9"
                }
              ],
              "why": "Số bạn thích ít nhất một môn là $40-6=34$. Áp dụng $n(A\\cap B)=n(A)+n(B)-n(A\\cup B)$ được $25+18-34=9$."
            }
          ],
          "titleEn": "Set operations",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Propositions and sets"
    },
    {
      "id": "bpt-hai-an",
      "title": "Bất phương trình và hệ bất phương trình bậc nhất hai ẩn",
      "lessons": [
        {
          "id": "bpt-hai",
          "title": "Bất phương trình bậc nhất hai ẩn",
          "summary": "Nghiệm của $ax+by\\le c$ là một nửa mặt phẳng, gồm đường biên khi bất phương trình không chặt. Miền nghiệm là giao của các nửa mặt phẳng nếu có thêm điều kiện dấu.",
          "examples": [
            {
              "prompt": "Miền $x+y\\le 4$, $x\\ge 0$, $y\\ge 0$. Điểm $(1;2)$ có thuộc miền không, và biên $x+y=4$ cắt trục tung tại đâu?",
              "steps": [
                {
                  "claim": "Tại $(1;2)$ ta có $1+2=3\\le 4$, đồng thời cả hai tọa độ không âm.",
                  "why": "Cả ba bất phương trình đều đúng, nên điểm thuộc giao của ba nửa mặt phẳng."
                },
                {
                  "claim": "Giao của $x=0$ và $x+y=4$ là điểm $(0;4)$.",
                  "why": "Trên trục tung, hoành độ bằng $0$. Thế vào đường biên được tung độ $4$."
                }
              ],
              "ket": "Điểm $(1;2)$ thuộc miền. Biên cắt trục tung tại $(0;4)$.",
              "checks": [
                {
                  "expr": "solve([x+y-4, x],[x,y])[y]",
                  "expect": "4"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Điểm $(3;2)$ có thuộc miền $x+y\\le 4$, $x\\ge 0$, $y\\ge 0$ không?",
              "answer": "Không thuộc miền.",
              "checks": [
                {
                  "expr": "3+2",
                  "expect": "5"
                }
              ],
              "why": "Tổng hai tọa độ lớn hơn $4$, nên sai bất phương trình chính của miền."
            },
            {
              "prompt": "Đường $x+2y=6$ cắt trục hoành tại điểm nào?",
              "answer": "Cắt tại $(6;0)$.",
              "checks": [
                {
                  "expr": "solve([x+2*y-6, y],[x,y])[x]",
                  "expect": "6"
                }
              ],
              "why": "Trên trục hoành, tung độ bằng $0$. Thế vào đường thẳng được hoành độ."
            },
            {
              "prompt": "Điểm $(0;0)$ có thuộc nửa mặt phẳng $x+y\\le 4$ không?",
              "answer": "Có, gốc tọa độ thuộc nửa mặt phẳng đó.",
              "checks": [
                {
                  "expr": "0+0",
                  "expect": "0"
                }
              ],
              "why": "Tổng hai tọa độ bằng $0$, và $0$ không vượt quá $4$."
            },
            {
              "prompt": "Tìm giá trị nguyên lớn nhất của $m$ để điểm $(2;\\ m)$ thuộc miền nghiệm của bất phương trình $3x+2y\\le14$.",
              "answer": "Giá trị lớn nhất là $m=4$.",
              "checks": [
                {
                  "expr": "solve(3*2+2*x-14, x)[0]",
                  "expect": "4"
                }
              ],
              "why": "Thay $x=2$ vào được $6+2m\\le14$, tức $m\\le4$. Giá trị $m=4$ làm hai vế bằng nhau nên điểm nằm trên đường biên và vẫn thuộc miền nghiệm."
            }
          ],
          "titleEn": "Linear inequalities in two variables",
          "figure": "segment",
          "topicId": "ineq",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "he-bpt",
          "title": "Hệ bất phương trình bậc nhất hai ẩn",
          "summary": "Miền nghiệm của hệ là giao các nửa mặt phẳng. Mỗi đỉnh của đa giác là giao của hai đường biên và phải thỏa mọi bất phương trình còn lại.",
          "examples": [
            {
              "prompt": "Tìm giao của $x=3$ và $x+y=4$ trong hệ $x\\ge 0$, $y\\ge 0$, $x+y\\le 4$, $x\\le 3$, rồi kiểm tra điểm đó.",
              "steps": [
                {
                  "claim": "Hai đường cắt nhau tại $(3;1)$.",
                  "why": "Từ $x=3$ thế vào $x+y=4$ được $y=1$. Hai phương trình bậc nhất độc lập có đúng một nghiệm."
                },
                {
                  "claim": "Điểm $(3;1)$ thỏa $y\\ge 0$ và $x\\le 3$.",
                  "why": "Các bất phương trình còn lại đều đúng, nên giao này là một đỉnh của miền, không bị loại."
                }
              ],
              "ket": "Một đỉnh của miền là $(3;1)$.",
              "checks": [
                {
                  "expr": "solve([x-3, x+y-4],[x,y])[y]",
                  "expect": "1"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tìm giao của $x=0$ và $x+y=4$.",
              "answer": "Giao là điểm $(0;4)$.",
              "checks": [
                {
                  "expr": "solve([x, x+y-4],[x,y])[y]",
                  "expect": "4"
                }
              ],
              "why": "Một điểm thuộc miền khi mọi bất phương trình của hệ đều đúng tại điểm đó."
            },
            {
              "prompt": "Điểm $(4;0)$ có phải đỉnh của miền $x\\le 3$, $x+y\\le 4$, $x\\ge 0$, $y\\ge 0$ không?",
              "answer": "Không, vì hoành độ $4$ vượt quá $3$.",
              "checks": [
                {
                  "expr": "4-3",
                  "expect": "1"
                }
              ],
              "why": "Giao của hai biên chưa đủ. Điểm còn phải thỏa mọi bất phương trình khác của hệ."
            },
            {
              "prompt": "Trên bốn đỉnh $(0;0)$, $(3;0)$, $(3;1)$, $(0;4)$, giá trị lớn nhất của $x+2y$ bằng bao nhiêu?",
              "answer": "Giá trị lớn nhất bằng $8$, tại $(0;4)$.",
              "checks": [
                {
                  "expr": "0+2*4",
                  "expect": "8"
                }
              ],
              "why": "Hàm bậc nhất trên đa giác đóng đạt lớn nhất tại một đỉnh. Đã xét đủ bốn đỉnh."
            }
          ],
          "titleEn": "Systems of linear inequalities in two variables",
          "figure": "feasible-region",
          "topicId": "ineq",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Linear inequalities and systems in two variables"
    },
    {
      "id": "ham-bac-hai",
      "title": "Hàm số bậc hai",
      "lessons": [
        {
          "id": "do-thi",
          "title": "Hàm số bậc hai và đồ thị",
          "summary": "Parabol $y=ax^2+bx+c$ với $a\\neq 0$ có hoành độ đỉnh $x=-\\frac{b}{2a}$ và tung độ đỉnh $-\\frac{\\Delta}{4a}$, trong đó $\\Delta=b^2-4ac$. Nếu $a>0$ thì bề lõm quay lên và đỉnh là giá trị nhỏ nhất. Nếu $a<0$ thì bề lõm quay xuống và đỉnh là giá trị lớn nhất.",
          "examples": [
            {
              "prompt": "Với $y=x^2-4x+1$, tìm đỉnh và cho biết đó là giá trị nhỏ nhất hay lớn nhất.",
              "steps": [
                {
                  "claim": "Hoành độ đỉnh bằng $-\\frac{-4}{2}=2$. Tung độ bằng $-\\frac{\\Delta}{4a}=-\\frac{12}{4}=-3$.",
                  "why": "Biệt thức $\\Delta=16-4=12$. Công thức tung độ đỉnh là trừ biệt thức chia cho $4a$."
                },
                {
                  "claim": "Vì $a=1>0$, bề lõm quay lên và $-3$ là giá trị nhỏ nhất.",
                  "why": "Dấu của hệ số bậc hai quyết định chiều bề lõm. Đỉnh là điểm thấp nhất khi bề lõm quay lên."
                }
              ],
              "ket": "Đỉnh là $(2;-3)$ và đó là giá trị nhỏ nhất.",
              "checks": [
                {
                  "expr": "-((-4)**2-4*1*1)/(4*1)",
                  "expect": "-3"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tìm hoành độ đỉnh của $y=x^2-6x+5$.",
              "answer": "Hoành độ đỉnh bằng $3$.",
              "checks": [
                {
                  "expr": "-(-6)/(2*1)",
                  "expect": "3"
                }
              ],
              "why": "Tung độ đỉnh bằng trừ biệt thức chia cho bốn lần hệ số bậc hai."
            },
            {
              "prompt": "Tìm tung độ đỉnh của $y=x^2-6x+5$.",
              "answer": "Tung độ đỉnh bằng $-4$.",
              "checks": [
                {
                  "expr": "-((-6)**2-4*1*5)/(4*1)",
                  "expect": "-4"
                }
              ],
              "why": "Biệt thức bằng $36-20=16$. Tung độ đỉnh là $-16$ chia cho $4$."
            },
            {
              "prompt": "Hệ số bậc hai của $y=-2x^2+x$ cho bề lõm quay về phía nào?",
              "answer": "Bề lõm quay xuống, vì hệ số bậc hai âm.",
              "checks": [
                {
                  "expr": "-(2)",
                  "expect": "-2"
                }
              ],
              "why": "Dấu âm của hệ số bậc hai là điều kiện đủ để bề lõm quay xuống."
            }
          ],
          "titleEn": "Quadratic functions and their graphs",
          "figure": "parabola",
          "topicId": "quadratic",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": "quadratic"
        },
        {
          "id": "dau-tam-thuc",
          "title": "Dấu của tam thức bậc hai",
          "summary": "Nếu $a\\neq 0$ và $\\Delta>0$ thì hai nghiệm chia trục hoành thành ba khoảng. Dấu ở hai khoảng ngoài cùng trùng dấu của $a$, và đổi khi đi qua mỗi nghiệm đơn.",
          "examples": [
            {
              "prompt": "Xét dấu $f(x)=x^2-5x+6$.",
              "steps": [
                {
                  "claim": "Hai nghiệm là $x=2$ và $x=3$, hệ số bậc hai bằng $1>0$.",
                  "why": "Tam thức phân tích $(x-2)(x-3)$. Dấu khoảng ngoài cùng trùng dấu dương của hệ số bậc hai."
                },
                {
                  "claim": "Trên $(2;3)$ tam thức âm. Tại $x=\\frac{5}{2}$, giá trị bằng $-\\frac{1}{4}$.",
                  "why": "Một điểm trong khoảng giữa đủ cho cả khoảng, vì dấu chỉ đổi khi đi qua nghiệm."
                }
              ],
              "ket": "Tam thức dương ngoài đoạn $[2;3]$, âm trên $(2;3)$, và bằng $0$ tại hai nghiệm.",
              "checks": [
                {
                  "expr": "solve(x**2-5*x+6, x)[0]",
                  "expect": "2"
                },
                {
                  "expr": "solve(x**2-5*x+6, x)[1]",
                  "expect": "3"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Giá trị của $x^2-5x+6$ tại $x=\\frac{5}{2}$ âm hay dương?",
              "answer": "Giá trị bằng $-\\frac{1}{4}$, nên âm.",
              "checks": [
                {
                  "expr": "Rational(5,2)**2-5*Rational(5,2)+6",
                  "expect": "Rational(-1,4)"
                }
              ],
              "why": "Hệ số bậc hai dương nên tam thức âm đúng giữa hai nghiệm."
            },
            {
              "prompt": "Hai nghiệm của $-x^2+1=0$ là gì?",
              "answer": "Hai nghiệm là $x=-1$ và $x=1$.",
              "checks": [
                {
                  "expr": "solve(-x**2+1, x)[0]",
                  "expect": "-1"
                }
              ],
              "why": "Hệ số bậc hai âm, nên khoảng ngoài hai nghiệm mang dấu âm."
            },
            {
              "prompt": "Tại $x=0$, $-x^2+1$ bằng bao nhiêu?",
              "answer": "Giá trị bằng $1$, nên khoảng $(-1;1)$ dương.",
              "checks": [
                {
                  "expr": "-0**2+1",
                  "expect": "1"
                }
              ],
              "why": "Một điểm trong khoảng giữa đủ kết luận dấu của cả khoảng."
            }
          ],
          "titleEn": "Sign of a quadratic expression",
          "figure": undefined,
          "topicId": "quadratic",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": "quadratic"
        },
        {
          "id": "bpt-bac-hai",
          "title": "Bất phương trình bậc hai",
          "summary": "Lập bảng dấu của tam thức $ax^2+bx+c$ với $a\\neq 0$. Tập nghiệm là hợp các khoảng có dấu đúng chiều bất phương trình. Bất phương trình không chặt nhận thêm các nghiệm của tam thức.",
          "examples": [
            {
              "prompt": "Giải $x^2-5x+6\\le 0$.",
              "steps": [
                {
                  "claim": "Tam thức có hai nghiệm $2$ và $3$, và âm trên khoảng giữa.",
                  "why": "Hệ số bậc hai dương. Dấu âm nằm giữa hai nghiệm đơn."
                },
                {
                  "claim": "Bất phương trình có dấu nhỏ hơn hoặc bằng, nên tập nghiệm là $[2;3]$.",
                  "why": "Hai đầu mút làm tam thức bằng $0$, và $0$ thỏa bất phương trình không chặt."
                }
              ],
              "ket": "Tập nghiệm là $[2;3]$.",
              "checks": [
                {
                  "expr": "solve_univariate_inequality(x**2-5*x+6<=0, x, relational=False)",
                  "expect": "Interval(2, 3)"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Giải $x^2-4>0$.",
              "answer": "Tập nghiệm là $(-\\infty;-2)\\cup(2;+\\infty)$.",
              "checks": [
                {
                  "expr": "solve_univariate_inequality(x**2-4>0, x, relational=False)",
                  "expect": "Union(Interval.open(-oo, -2), Interval.open(2, oo))"
                }
              ],
              "why": "Bất phương trình chặt loại hai nghiệm. Hệ số bậc hai dương nên giữ hai khoảng ngoài."
            },
            {
              "prompt": "Giải $x^2-4\\le 0$.",
              "answer": "Tập nghiệm là $[-2;2]$.",
              "checks": [
                {
                  "expr": "solve_univariate_inequality(x**2-4<=0, x, relational=False)",
                  "expect": "Interval(-2, 2)"
                }
              ],
              "why": "Dấu nhỏ hơn hoặc bằng nhận cả hai nghiệm và khoảng ở giữa."
            },
            {
              "prompt": "Số $x=3$ có thuộc tập nghiệm của $x^2-5x+6\\le 0$ không?",
              "answer": "Có, vì $x=3$ là một nghiệm của tam thức.",
              "checks": [
                {
                  "expr": "solve(x**2-5*x+6, x)[1]",
                  "expect": "3"
                }
              ],
              "why": "Bất phương trình không chặt nhận nghiệm làm tam thức bằng không."
            },
            {
              "prompt": "Có bao nhiêu số nguyên $x$ thỏa mãn bất phương trình $-x^2+3x+10>0$?",
              "answer": "Có $6$ số nguyên.",
              "checks": [
                {
                  "expr": "5-(-2)-1",
                  "expect": "6"
                }
              ],
              "why": "Nhân hai vế với $-1$ và đổi chiều được $x^2-3x-10<0$, tức $(x+2)(x-5)<0$ nên $-2<x<5$. Các số nguyên là $-1;\\ 0;\\ 1;\\ 2;\\ 3;\\ 4$, có $6$ số."
            }
          ],
          "titleEn": "Quadratic inequalities",
          "figure": undefined,
          "topicId": "ineq",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "quy-ve-bac-hai",
          "title": "Phương trình quy về phương trình bậc hai",
          "summary": "Với phương trình chứa căn bậc hai, điều kiện cần gồm căn thức xác định và vế còn lại không âm. Bình phương là hệ quả, chưa đủ. Mỗi nghiệm của phương trình mới phải được thử lại.",
          "examples": [
            {
              "prompt": "Giải $\\sqrt{x+1}=x-1$.",
              "steps": [
                {
                  "claim": "Điều kiện cần là $x\\ge 1$. Bình phương được $x(x-3)=0$, nên các ứng viên là $0$ và $3$.",
                  "why": "Bình phương bảo toàn đẳng thức nên chỉ là điều kiện cần. Phương trình hệ quả có hai nghiệm."
                },
                {
                  "claim": "Loại $x=0$ vì không thỏa $x\\ge 1$. Giữ $x=3$.",
                  "why": "Tại $x=3$, hai vế cùng bằng $2$. Nghiệm bị loại không được ghi vào tập nghiệm."
                }
              ],
              "ket": "Nghiệm duy nhất là $x=3$.",
              "checks": [
                {
                  "expr": "solve(Eq(sqrt(x+1), x-1), x)[0]",
                  "expect": "3"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Giải $\\sqrt{x}=x-2$.",
              "answer": "Nghiệm duy nhất là $x=4$.",
              "checks": [
                {
                  "expr": "solve(Eq(sqrt(x), x-2), x)[0]",
                  "expect": "4"
                }
              ],
              "why": "Bình phương cho điều kiện cần. Nghiệm còn phải thỏa phương trình ban đầu."
            },
            {
              "prompt": "Phương trình sau khi bình phương $\\sqrt{x+1}=x-1$ có ứng viên $x=0$. Ứng viên này có được giữ không?",
              "answer": "Không được giữ, vì $0$ không thuộc điều kiện $x\\ge 1$.",
              "checks": [
                {
                  "expr": "solve((x+1)-(x-1)**2, x)[0]",
                  "expect": "0"
                }
              ],
              "why": "Ứng viên của phương trình hệ quả vẫn phải đối chiếu với điều kiện và với phương trình ban đầu."
            },
            {
              "prompt": "Giải $x^2=9$ trong số thực.",
              "answer": "Hai nghiệm là $x=-3$ và $x=3$.",
              "checks": [
                {
                  "expr": "solve(x**2-9, x)[1]",
                  "expect": "3"
                }
              ],
              "why": "Phương trình $x^2=a$ với $a>0$ có hai nghiệm đối nhau. Cả hai đều được giữ khi không có điều kiện phụ."
            },
            {
              "prompt": "Tính tổng các nghiệm của phương trình $|2x-1|=x+2$.",
              "answer": "Hai nghiệm là $3$ và $-\\frac{1}{3}$, nên tổng bằng $\\frac{8}{3}$.",
              "checks": [
                {
                  "expr": "solve(2*x-1-(x+2), x)[0]+solve(1-2*x-(x+2), x)[0]",
                  "expect": "8/3"
                }
              ],
              "why": "Chia hai trường hợp: $2x-1=x+2$ cho $x=3$, và $1-2x=x+2$ cho $x=-\\frac13$. Cả hai đều thỏa điều kiện $x+2\\ge0$, nên tổng là $3-\\frac13=\\frac83$."
            }
          ],
          "titleEn": "Equations reducible to quadratics",
          "figure": undefined,
          "topicId": "quadratic",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Quadratic functions"
    },
    {
      "id": "luong-giac",
      "title": "Hệ thức lượng trong tam giác",
      "lessons": [
        {
          "id": "gtlg",
          "title": "Giá trị lượng giác của góc từ $0^\\circ$ đến $180^\\circ$",
          "summary": "Với góc $\\alpha$ từ $0^\\circ$ đến $180^\\circ$, $\\sin(180^\\circ-\\alpha)=\\sin\\alpha$ và $\\cos(180^\\circ-\\alpha)=-\\cos\\alpha$. Sin không âm trên đoạn này. Côsin âm khi góc lớn hơn $90^\\circ$.",
          "examples": [
            {
              "prompt": "Tính $\\sin 150^\\circ$ và $\\cos 150^\\circ$.",
              "steps": [
                {
                  "claim": "Góc $150^\\circ$ bù với $30^\\circ$, nên $\\sin 150^\\circ=\\sin 30^\\circ=\\frac{1}{2}$.",
                  "why": "Công thức góc bù giữ nguyên sin. Giá trị sin của $30^\\circ$ bằng $\\frac{1}{2}$."
                },
                {
                  "claim": "Côsin đổi dấu: $\\cos 150^\\circ=-\\cos 30^\\circ=-\\frac{\\sqrt{3}}{2}$.",
                  "why": "Công thức góc bù là $\\cos(180^\\circ-\\alpha)=-\\cos\\alpha$. Góc $150^\\circ$ ở góc phần tư thứ hai nên côsin âm."
                }
              ],
              "ket": "Sin bằng $\\frac{1}{2}$ và côsin bằng $-\\frac{\\sqrt{3}}{2}$.",
              "checks": [
                {
                  "expr": "sin(5*pi/6)",
                  "expect": "Rational(1,2)"
                },
                {
                  "expr": "cos(5*pi/6)",
                  "expect": "-sqrt(3)/2"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $\\sin 90^\\circ$.",
              "answer": "Sin bằng $1$.",
              "checks": [
                {
                  "expr": "sin(pi/2)",
                  "expect": "1"
                }
              ],
              "why": "Góc vuông có sin bằng $1$ và côsin bằng $0$."
            },
            {
              "prompt": "Tính $\\cos 120^\\circ$.",
              "answer": "Côsin bằng $-\\frac{1}{2}$.",
              "checks": [
                {
                  "expr": "cos(2*pi/3)",
                  "expect": "Rational(-1,2)"
                }
              ],
              "why": "Sin của góc bù bằng sin của góc đó, còn côsin thì đổi dấu."
            },
            {
              "prompt": "Tính $\\sin 0^\\circ$.",
              "answer": "Sin bằng $0$.",
              "checks": [
                {
                  "expr": "sin(0)",
                  "expect": "0"
                }
              ],
              "why": "Góc $0^\\circ$ nằm trên cạnh đầu của đường tròn lượng giác, tung độ bằng $0$."
            },
            {
              "prompt": "Cho góc $\\alpha$ với $90^\\circ<\\alpha<180^\\circ$ và $\\sin\\alpha=\\frac{3}{5}$. Giá trị của $\\cos\\alpha$ bằng bao nhiêu?",
              "answer": "Côsin bằng $-\\frac{4}{5}$.",
              "checks": [
                {
                  "expr": "-sqrt(1-Rational(3,5)**2)",
                  "expect": "-4/5"
                }
              ],
              "why": "Từ $\\sin^2\\alpha+\\cos^2\\alpha=1$ có $\\cos^2\\alpha=\\frac{16}{25}$ nên $\\cos\\alpha=\\pm\\frac45$. Góc tù có côsin âm nên $\\cos\\alpha=-\\frac45$.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$-\\frac{4}{5}$",
                  "$\\frac{4}{5}$",
                  "$-\\frac{3}{5}$",
                  "$-\\frac{3}{4}$"
                ],
                "correct": 0
              }
            }
          ],
          "titleEn": "Trigonometric values of angles from $0^\\circ$ to $180^\\circ$",
          "figure": undefined,
          "topicId": "trig",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "dinh-li-sin",
          "title": "Định lí sin",
          "summary": "Trong một tam giác, $\\frac{a}{\\sin A}=\\frac{b}{\\sin B}=\\frac{c}{\\sin C}=2R$. Mỗi cạnh đứng với sin của góc đối diện cạnh đó.",
          "examples": [
            {
              "prompt": "Cạnh đối diện góc $30^\\circ$ bằng $6$. Đường kính đường tròn ngoại tiếp bằng bao nhiêu?",
              "steps": [
                {
                  "claim": "Định lí sin cho $\\frac{6}{\\sin 30^\\circ}=2R$.",
                  "why": "Trong một tam giác, độ dài một cạnh chia cho sin của góc đối diện bằng đường kính đường tròn ngoại tiếp."
                },
                {
                  "claim": "Vì $\\sin 30^\\circ=\\frac{1}{2}$, ta có $2R=12$.",
                  "why": "Chia cho $\\frac{1}{2}$ là nhân với $2$. Đường kính chính là $2R$."
                }
              ],
              "ket": "Đường kính bằng $12$.",
              "checks": [
                {
                  "expr": "6/sin(pi/6)",
                  "expect": "12"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Góc $A=30^\\circ$, góc $B=45^\\circ$ và cạnh $a=\\sqrt{2}$. Tính cạnh $b$.",
              "answer": "Cạnh $b$ bằng $2$.",
              "checks": [
                {
                  "expr": "sqrt(2)*(sin(pi/4)/sin(pi/6))",
                  "expect": "2"
                }
              ],
              "why": "Định lí sin gắn mỗi cạnh với sin của góc đối diện cạnh ấy."
            },
            {
              "prompt": "Cạnh đối diện góc $90^\\circ$ bằng $10$. Bán kính đường tròn ngoại tiếp bằng bao nhiêu?",
              "answer": "Bán kính bằng $5$.",
              "checks": [
                {
                  "expr": "10/sin(pi/2)/2",
                  "expect": "5"
                }
              ],
              "why": "Sin của góc vuông bằng $1$, nên cạnh huyền bằng đường kính. Bán kính là một nửa đường kính."
            },
            {
              "prompt": "Nếu $\\frac{a}{\\sin A}=8$ và $\\sin B=\\frac{1}{2}$, tính cạnh $b$.",
              "answer": "Cạnh $b$ bằng $4$.",
              "checks": [
                {
                  "expr": "8*Rational(1,2)",
                  "expect": "4"
                }
              ],
              "why": "Nhân tỉ số chung với sin của góc đối diện cạnh cần tìm."
            },
            {
              "prompt": "Tam giác $ABC$ có $\\widehat A=45^\\circ$, $\\widehat B=75^\\circ$ và $BC=4\\sqrt{2}$. Tính độ dài cạnh $AB$.",
              "answer": "Cạnh $AB$ bằng $4\\sqrt{3}$.",
              "checks": [
                {
                  "expr": "4*sqrt(2)*sin(pi/3)/sin(pi/4)",
                  "expect": "4*sqrt(3)"
                }
              ],
              "why": "Góc $C=180^\\circ-45^\\circ-75^\\circ=60^\\circ$. Theo định lí sin, $AB=\\frac{BC\\cdot\\sin C}{\\sin A}=\\frac{4\\sqrt2\\cdot\\frac{\\sqrt3}{2}}{\\frac{\\sqrt2}{2}}=4\\sqrt3$."
            }
          ],
          "titleEn": "The sine rule",
          "figure": undefined,
          "topicId": "triangle",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "giai-tam-giac",
          "title": "Giải tam giác",
          "summary": "Hai cạnh và góc xen giữa xác định một tam giác. Cạnh thứ ba tìm bằng định lí côsin. Diện tích tìm bằng $\\frac{1}{2}ab\\sin C$ với đúng góc xen giữa.",
          "examples": [
            {
              "prompt": "Hai cạnh bằng $5$ và $5$, góc xen giữa bằng $60^\\circ$. Tính cạnh thứ ba.",
              "steps": [
                {
                  "claim": "Bình phương cạnh thứ ba bằng $25+25-25=25$.",
                  "why": "Côsin của $60^\\circ$ bằng $\\frac{1}{2}$, nên số hạng $2ab\\cos C$ bằng $25$."
                },
                {
                  "claim": "Cạnh thứ ba bằng $5$.",
                  "why": "Căn không âm của $25$ là $5$. Ba cạnh bằng nhau, khớp với góc kẹp $60^\\circ$."
                }
              ],
              "ket": "Cạnh thứ ba bằng $5$.",
              "checks": [
                {
                  "expr": "sqrt(5**2+5**2-2*5*5*cos(pi/3))",
                  "expect": "5"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hai cạnh $3$ và $4$ kẹp góc $90^\\circ$. Cạnh còn lại bằng bao nhiêu?",
              "answer": "Cạnh còn lại bằng $5$.",
              "checks": [
                {
                  "expr": "sqrt(3**2+4**2-2*3*4*cos(pi/2))",
                  "expect": "5"
                }
              ],
              "why": "Hai cạnh và góc xen giữa xác định một tam giác. Cạnh còn lại theo định lí côsin."
            },
            {
              "prompt": "Hai cạnh $6$ và $4$ kẹp góc $30^\\circ$. Diện tích bằng bao nhiêu?",
              "answer": "Diện tích bằng $6$.",
              "checks": [
                {
                  "expr": "Rational(1,2)*6*4*sin(pi/6)",
                  "expect": "6"
                }
              ],
              "why": "Diện tích dùng sin của góc xen giữa hai cạnh đã chọn."
            },
            {
              "prompt": "Tam giác đều cạnh $2$ có diện tích bằng bao nhiêu?",
              "answer": "Diện tích bằng $\\sqrt{3}$.",
              "checks": [
                {
                  "expr": "Rational(1,2)*2*2*sin(pi/3)",
                  "expect": "sqrt(3)"
                }
              ],
              "why": "Góc xen giữa hai cạnh của tam giác đều bằng $60^\\circ$."
            },
            {
              "prompt": "Tam giác $ABC$ có $AB=5$, $AC=3$ và $\\widehat A=120^\\circ$. Tính độ dài cạnh $BC$.",
              "answer": "Cạnh $BC$ bằng $7$.",
              "checks": [
                {
                  "expr": "sqrt(3**2+5**2-2*3*5*cos(2*pi/3))",
                  "expect": "7"
                }
              ],
              "why": "Theo định lí côsin, $BC^2=5^2+3^2-2\\cdot5\\cdot3\\cdot\\cos120^\\circ=34+15=49$. Vì $\\cos120^\\circ=-\\frac12$ nên số hạng cuối được cộng chứ không trừ, và $BC=7$."
            }
          ],
          "titleEn": "Solving triangles",
          "figure": "triangle",
          "topicId": "triangle",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Trigonometry in triangles"
    },
    {
      "id": "vecto",
      "title": "Vectơ",
      "lessons": [
        {
          "id": "tong-hieu",
          "title": "Tổng, hiệu và tích của vectơ với một số",
          "summary": "Với $\\vec u=(x_1;y_1)$ và $\\vec v=(x_2;y_2)$, tổng là $(x_1+x_2;y_1+y_2)$ và hiệu là $(x_1-x_2;y_1-y_2)$. Tích $k\\vec u$ là $(kx_1;ky_1)$.",
          "examples": [
            {
              "prompt": "Cho $\\vec u=(2;1)$ và $\\vec v=(1;-3)$. Tính $\\vec u+\\vec v$ và $3\\vec u$.",
              "steps": [
                {
                  "claim": "Tổng bằng $(3;-2)$.",
                  "why": "Cộng từng tọa độ: hoành $2+1$, tung $1+(-3)$."
                },
                {
                  "claim": "Tích $3\\vec u$ bằng $(6;3)$.",
                  "why": "Nhân cả hai tọa độ với cùng một số $3$. Thứ tự hoành, tung được giữ."
                }
              ],
              "ket": "Tổng là $(3;-2)$ và $3\\vec u$ là $(6;3)$.",
              "checks": [
                {
                  "expr": "2+1",
                  "expect": "3"
                },
                {
                  "expr": "1+(-3)",
                  "expect": "-2"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $(4;1)-(1;3)$.",
              "answer": "Hiệu bằng $(3;-2)$.",
              "checks": [
                {
                  "expr": "4-1",
                  "expect": "3"
                }
              ],
              "why": "Cộng, trừ hoặc nhân từng tọa độ. Hoành và tung được tính riêng."
            },
            {
              "prompt": "Tính $2(1;4)$.",
              "answer": "Tích bằng $(2;8)$.",
              "checks": [
                {
                  "expr": "2*4",
                  "expect": "8"
                }
              ],
              "why": "Tích với một số nhân cả hai tọa độ của vectơ."
            },
            {
              "prompt": "Tính $2(1;0)+(0;5)$.",
              "answer": "Kết quả là $(2;5)$.",
              "checks": [
                {
                  "expr": "2*1+0",
                  "expect": "2"
                }
              ],
              "why": "Nhân trước, rồi cộng từng tọa độ của vectơ còn lại."
            },
            {
              "prompt": "Cho $\\vec a=(2;\\ 1)$ và $\\vec b=(0;\\ 1)$. Biết $\\vec c=(4;\\ 5)$ được viết là $\\vec c=m\\vec a+n\\vec b$. Tìm $n$.",
              "answer": "Giá trị cần tìm là $n=3$.",
              "checks": [
                {
                  "expr": "5-1*solve(2*x-4, x)[0]",
                  "expect": "3"
                }
              ],
              "why": "Hoành độ cho $2m=4$ nên $m=2$. Tung độ cho $m+n=5$ nên $n=5-2=3$."
            }
          ],
          "titleEn": "Adding, subtracting and scaling vectors",
          "figure": "vector-plane",
          "topicId": "vector",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "tich-vh",
          "title": "Tích vô hướng",
          "summary": "Tích vô hướng là $x_1x_2+y_1y_2$. Khi cả hai vectơ khác vectơ không, $\\cos(\\vec u,\\vec v)=\\frac{\\vec u\\cdot\\vec v}{|\\vec u||\\vec v|}$. Hai vectơ vuông góc khi và chỉ khi tích vô hướng bằng $0$.",
          "examples": [
            {
              "prompt": "Cho $\\vec u=(1;2)$ và $\\vec v=(3;-1)$. Tính tích vô hướng.",
              "steps": [
                {
                  "claim": "Tích từng cặp tọa độ là $1\\cdot 3$ và $2\\cdot(-1)$.",
                  "why": "Định nghĩa trong mặt phẳng chỉ có hai số hạng này."
                },
                {
                  "claim": "Tổng bằng $3-2=1$.",
                  "why": "Cộng hai tích thành phần. Kết quả là một số, chưa phải một vectơ."
                }
              ],
              "ket": "Tích vô hướng bằng $1$.",
              "checks": [
                {
                  "expr": "1*3+2*(-1)",
                  "expect": "1"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tích vô hướng của $(2;0)$ và $(0;5)$ bằng bao nhiêu?",
              "answer": "Tích vô hướng bằng $0$, nên hai vectơ vuông góc.",
              "checks": [
                {
                  "expr": "2*0+0*5",
                  "expect": "0"
                }
              ],
              "why": "Tích vô hướng trong mặt phẳng là tổng hai tích tọa độ tương ứng."
            },
            {
              "prompt": "Tính $\\cos$ của góc giữa $(1;2)$ và $(3;-1)$, biết tích vô hướng bằng $1$ và mẫu bằng $\\sqrt{50}$.",
              "answer": "Côsin bằng $\\frac{\\sqrt{2}}{10}$.",
              "checks": [
                {
                  "expr": "1/sqrt(50)",
                  "expect": "sqrt(2)/10"
                }
              ],
              "why": "Côsin là tích vô hướng chia cho tích hai độ dài. Mẫu khác $0$ vì cả hai vectơ đều khác vectơ không."
            },
            {
              "prompt": "Độ dài vectơ $(3;4)$ bằng bao nhiêu?",
              "answer": "Độ dài bằng $5$.",
              "checks": [
                {
                  "expr": "sqrt(3**2+4**2)",
                  "expect": "5"
                }
              ],
              "why": "Độ dài là căn không âm của tổng bình phương hai tọa độ."
            },
            {
              "prompt": "Cho $|\\vec a|=2$, $|\\vec b|=3$ và góc giữa hai vectơ bằng $120^\\circ$. Tích vô hướng $\\vec a\\cdot\\vec b$ bằng bao nhiêu?",
              "answer": "Tích vô hướng bằng $-3$.",
              "checks": [
                {
                  "expr": "2*3*cos(2*pi/3)",
                  "expect": "-3"
                }
              ],
              "why": "Ta có $\\vec a\\cdot\\vec b=|\\vec a||\\vec b|\\cos120^\\circ=2\\cdot3\\cdot\\left(-\\frac12\\right)=-3$. Góc tù cho tích vô hướng âm.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$-3$",
                  "$3$",
                  "$-3\\sqrt{3}$",
                  "$6$"
                ],
                "correct": 0
              }
            }
          ],
          "titleEn": "The scalar product",
          "figure": "vector-plane",
          "topicId": "vector",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "hoc-may-tiep-10",
          "title": "Trọng số chú ý và trung bình",
          "titleEn": "Attention as a weighted mean",
          "summary": "Một đầu chú ý kết hợp các vectơ giá trị theo từng tọa độ. Ta xét một tọa độ theo trọng số không âm có tổng bằng 1. Trọng số càng lớn thì cùng một thay đổi của giá trị càng ảnh hưởng đến đầu ra.",
          "dataNote": "Thử trên mô phỏng với bộ số riêng. Đặt q bằng 0. Kiểm tra xem trung bình của 2, 4 và 9 có bằng đầu ra không.",
          "examples": [
            {
              "prompt": "Hai giá trị 4 và 12 có trọng số lần lượt 1/4 và 3/4. Tính đầu ra.",
              "steps": [
                {
                  "claim": "Bốn phần gồm 4, 12, 12 và 12.",
                  "why": "Hãy coi giá trị thứ hai xuất hiện ba lần và giá trị đầu xuất hiện một lần."
                },
                {
                  "claim": "Ta tính được (4+3 × 12) ÷ 4 = 10.",
                  "why": "Giá trị thứ hai đóng góp ba phần, giá trị đầu đóng góp một phần."
                }
              ],
              "ket": "Kết quả là 10.",
              "checks": [
                {
                  "expr": "(4+3*12)/4",
                  "expect": "10"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hai giá trị 0 và 8 có trọng số lần lượt 1/4 và 3/4. Tính đầu ra.",
              "answer": "Kết quả là 6.",
              "why": "Giá trị thứ hai đóng góp ba phần, giá trị đầu đóng góp một phần. Ta tính được (0+3 × 8) ÷ 4 = 6.",
              "checks": [
                {
                  "expr": "(0+3*8)/4",
                  "expect": "6"
                }
              ],
              "stars": 1,
              "hints": [
                "Hãy coi giá trị thứ hai xuất hiện ba lần và giá trị đầu xuất hiện một lần."
              ],
              "ask": {
                "kind": "number",
                "value": 6
              }
            },
            {
              "prompt": "Hai giá trị 16 và 4 có trọng số lần lượt 1/4 và 3/4. Tính đầu ra.",
              "answer": "Kết quả là 7.",
              "why": "Giá trị thứ hai đóng góp ba phần, giá trị đầu đóng góp một phần. Ta tính được (16+3 × 4) ÷ 4 = 7.",
              "checks": [
                {
                  "expr": "(16+3*4)/4",
                  "expect": "7"
                }
              ],
              "stars": 2,
              "hints": [
                "Hãy coi giá trị thứ hai xuất hiện ba lần và giá trị đầu xuất hiện một lần."
              ],
              "ask": {
                "kind": "number",
                "value": 7
              }
            },
            {
              "prompt": "Hai giá trị -4 và 8 có trọng số lần lượt 1/4 và 3/4. Tính đầu ra.",
              "answer": "Kết quả là 5.",
              "why": "Giá trị thứ hai đóng góp ba phần, giá trị đầu đóng góp một phần. Ta tính được (-4+3 × 8) ÷ 4 = 5.",
              "checks": [
                {
                  "expr": "(-4+3*8)/4",
                  "expect": "5"
                }
              ],
              "stars": 3,
              "hints": [
                "Hãy coi giá trị thứ hai xuất hiện ba lần và giá trị đầu xuất hiện một lần."
              ],
              "ask": {
                "kind": "number",
                "value": 5
              }
            }
          ]
        }
      ],
      "titleEn": "Vectors"
    },
    {
      "id": "toa-do",
      "title": "Phương pháp tọa độ trong mặt phẳng",
      "lessons": [
        {
          "id": "duong-thang",
          "title": "Phương trình đường thẳng",
          "summary": "Đường $ax+by+c=0$ với $a$ và $b$ không đồng thời bằng $0$ có vectơ pháp tuyến $\\vec n=(a;b)$ và một vectơ chỉ phương $\\vec u$ thỏa $\\vec u\\cdot\\vec n=0$. Phương trình tham số qua $M_0(x_0;y_0)$ là $x=x_0+ut$, $y=y_0+vt$. Khoảng cách từ $M_0$ đến đường thẳng là $\\frac{|ax_0+by_0+c|}{\\sqrt{a^2+b^2}}$.",
          "examples": [
            {
              "prompt": "Cho đường $x+y-4=0$. Nêu một pháp tuyến, một chỉ phương, và khoảng cách từ gốc tọa độ đến đường.",
              "steps": [
                {
                  "claim": "Một vectơ pháp tuyến là $(1;1)$. Một vectơ chỉ phương là $(1;-1)$, vì tích vô hướng bằng $0$.",
                  "why": "Hệ số của $x$ và của $y$ là hai tọa độ pháp tuyến. Chỉ phương vuông góc với pháp tuyến."
                },
                {
                  "claim": "Khoảng cách từ $(0;0)$ bằng $\\frac{|-4|}{\\sqrt{2}}=2\\sqrt{2}$.",
                  "why": "Tử là trị tuyệt đối của vế trái tại điểm. Mẫu là độ dài pháp tuyến, khác $0$."
                }
              ],
              "ket": "Pháp tuyến $(1;1)$, chỉ phương $(1;-1)$, khoảng cách bằng $2\\sqrt{2}$.",
              "checks": [
                {
                  "expr": "1*1+1*(-1)",
                  "expect": "0"
                },
                {
                  "expr": "Abs(0+0-4)/sqrt(1**2+1**2)",
                  "expect": "2*sqrt(2)"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Khoảng cách từ điểm $(1;1)$ đến đường $x+y-4=0$ bằng bao nhiêu?",
              "answer": "Khoảng cách bằng $\\sqrt{2}$.",
              "checks": [
                {
                  "expr": "Abs(1+1-4)/sqrt(1**2+1**2)",
                  "expect": "sqrt(2)"
                }
              ],
              "why": "Cùng công thức khoảng cách. Tử $|1+1-4|$ bằng $2$, mẫu bằng $\\sqrt{2}$."
            },
            {
              "prompt": "Đường $2x-y+3=0$ có pháp tuyến $(2;-1)$. Vectơ $(1;2)$ có phải một chỉ phương không?",
              "answer": "Có, vì tích vô hướng với pháp tuyến bằng $0$.",
              "checks": [
                {
                  "expr": "2*1+(-1)*2",
                  "expect": "0"
                }
              ],
              "why": "Chỉ phương vuông góc với pháp tuyến. Cả hai vectơ đều khác vectơ không."
            },
            {
              "prompt": "Đường tham số $x=1+2t$, $y=3-t$. Tại $t=2$, điểm có tọa độ nào?",
              "answer": "Điểm là $(5;1)$.",
              "checks": [
                {
                  "expr": "1+2*2",
                  "expect": "5"
                },
                {
                  "expr": "3-2",
                  "expect": "1"
                }
              ],
              "why": "Tham số nhân từng tọa độ của chỉ phương rồi cộng vào điểm mốc."
            },
            {
              "prompt": "Tìm $m>0$ để khoảng cách từ $M(1;\\ 2)$ đến đường thẳng $3x+4y+m=0$ bằng $3$.",
              "answer": "Giá trị cần tìm là $m=4$.",
              "checks": [
                {
                  "expr": "solve(3*1+4*2+x-15, x)[0]",
                  "expect": "4"
                }
              ],
              "why": "Khoảng cách là $\\frac{|3+8+m|}{5}=3$ nên $|11+m|=15$, cho $m=4$ hoặc $m=-26$. Chỉ $m=4$ dương."
            }
          ],
          "titleEn": "Equations of a line",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": "linear"
        },
        {
          "id": "duong-tron",
          "title": "Phương trình đường tròn",
          "summary": "Đường tròn tâm $I(a;b)$ bán kính $R>0$ có phương trình $(x-a)^2+(y-b)^2=R^2$. Một điểm thuộc đường tròn khi khoảng cách từ điểm đó tới tâm bằng $R$.",
          "examples": [
            {
              "prompt": "Đường tròn $(x-1)^2+(y-2)^2=9$. Nêu tâm, bán kính, và kiểm tra điểm $(4;2)$.",
              "steps": [
                {
                  "claim": "Tâm là $(1;2)$ và bán kính bằng $3$.",
                  "why": "Vế phải là bình phương bán kính. Căn không âm của $9$ bằng $3$."
                },
                {
                  "claim": "Khoảng cách từ $(4;2)$ tới tâm bằng $3$, nên điểm thuộc đường tròn.",
                  "why": "Hoành lệch $3$, tung lệch $0$. Khoảng cách bằng bán kính là điều kiện cần và đủ để điểm nằm trên đường tròn."
                }
              ],
              "ket": "Tâm $(1;2)$, bán kính $3$, và điểm $(4;2)$ thuộc đường tròn.",
              "checks": [
                {
                  "expr": "sqrt((4-1)**2+(2-2)**2)",
                  "expect": "3"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Đường tròn tâm $(0;0)$ bán kính $5$ có phương trình nào?",
              "answer": "Phương trình là $x^2+y^2=25$.",
              "checks": [
                {
                  "expr": "5**2",
                  "expect": "25"
                }
              ],
              "why": "Điểm thuộc đường tròn khi khoảng cách tới tâm bằng bán kính."
            },
            {
              "prompt": "Điểm $(0;5)$ có thuộc đường tròn $x^2+y^2=25$ không?",
              "answer": "Có, vì khoảng cách tới gốc bằng $5$.",
              "checks": [
                {
                  "expr": "sqrt(0**2+5**2)",
                  "expect": "5"
                }
              ],
              "why": "Điểm thuộc đường tròn khi bình phương khoảng cách bằng bình phương bán kính."
            },
            {
              "prompt": "Bán kính của $(x+2)^2+(y-1)^2=4$ bằng bao nhiêu?",
              "answer": "Bán kính bằng $2$.",
              "checks": [
                {
                  "expr": "sqrt(4)",
                  "expect": "2"
                }
              ],
              "why": "Tâm là $(-2;1)$. Bán kính là căn không âm của vế phải."
            },
            {
              "prompt": "Viết phương trình đường tròn đường kính $AB$ với $A(1;\\ 2)$ và $B(5;\\ 4)$.",
              "answer": "Phương trình là $(x-3)^2+(y-3)^2=5$.",
              "checks": [
                {
                  "expr": "((5-1)**2+(4-2)**2)/4",
                  "expect": "5"
                },
                {
                  "expr": "(1+5)/2",
                  "expect": "3"
                }
              ],
              "why": "Tâm là trung điểm $I(3;\\ 3)$. Bán kính bình phương bằng $\\frac{AB^2}{4}=\\frac{16+4}{4}=5$."
            }
          ],
          "titleEn": "Equations of a circle",
          "figure": "circle",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "ba-conic",
          "title": "Elip, hypebol và parabol",
          "summary": "Elip $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ với $a>b>0$ dài theo trục hoành. Hypebol $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$ là hiệu hai bình phương. Parabol $y^2=2px$ với $p>0$ có tiêu điểm $F\\left(\\frac{p}{2};0\\right)$.",
          "examples": [
            {
              "prompt": "Elip $\\frac{x^2}{9}+\\frac{y^2}{4}=1$ có các bán trục bằng bao nhiêu?",
              "steps": [
                {
                  "claim": "Mẫu dưới $x^2$ là $a^2=9$, nên $a=3$.",
                  "why": "Bán trục lấy căn không âm của mẫu. Không lấy cả mẫu làm độ dài bán trục."
                },
                {
                  "claim": "Mẫu dưới $y^2$ là $b^2=4$, nên $b=2$.",
                  "why": "Vì $a>b>0$, trục lớn nằm trên trục hoành và trục nhỏ nằm trên trục tung."
                }
              ],
              "ket": "Hai bán trục là $a=3$ và $b=2$, với $a>b>0$.",
              "checks": [
                {
                  "expr": "sqrt(9)",
                  "expect": "3"
                },
                {
                  "expr": "sqrt(4)",
                  "expect": "2"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hypebol $\\frac{x^2}{9}-\\frac{y^2}{4}=1$ có $a$ bằng bao nhiêu?",
              "answer": "Số $a$ bằng $3$.",
              "checks": [
                {
                  "expr": "sqrt(9)",
                  "expect": "3"
                }
              ],
              "why": "Mẫu dưới $x^2$ là $a^2$. Căn không âm của $9$ là $3$."
            },
            {
              "prompt": "Parabol $y^2=8x$ viết theo dạng $y^2=2px$. Tiêu điểm là điểm nào?",
              "answer": "Vì $2p=8$ nên $p=4$, tiêu điểm là $F(2;0)$.",
              "checks": [
                {
                  "expr": "(8/2)/2",
                  "expect": "2"
                }
              ],
              "why": "Từ $2p=8$ được $p=4$. Hoành độ tiêu điểm là $p$ chia $2$, bằng $2$."
            },
            {
              "prompt": "Điểm $(3;0)$ có thuộc elip $\\frac{x^2}{9}+\\frac{y^2}{4}=1$ không?",
              "answer": "Có, vì thế vào elip được $1$.",
              "checks": [
                {
                  "expr": "3**2/9+0",
                  "expect": "1"
                }
              ],
              "why": "Điểm thuộc elip khi vế trái của phương trình chính tắc bằng $1$."
            },
            {
              "prompt": "Elip $\\frac{x^2}{25}+\\frac{y^2}{9}=1$ có tiêu cự bằng bao nhiêu?",
              "answer": "Tiêu cự bằng $8$.",
              "why": "Ta có $c^2=25-9=16$ nên $c=4$ và tiêu cự là $2c=8$.",
              "checks": [
                {
                  "expr": "2*sqrt(25-9)",
                  "expect": "8"
                }
              ]
            }
          ],
          "titleEn": "Ellipses, hyperbolas and parabolas",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Coordinate geometry in the plane"
    },
    {
      "id": "to-hop",
      "title": "Đại số tổ hợp",
      "lessons": [
        {
          "id": "quy-tac",
          "title": "Quy tắc cộng và quy tắc nhân",
          "summary": "Quy tắc nhân dùng khi một việc gồm các bước nối tiếp. Quy tắc cộng dùng khi các cách thực hiện loại trừ lẫn nhau. Cộng nhầm một dãy bước sẽ đếm thiếu.",
          "examples": [
            {
              "prompt": "Từ $A$ tới $B$ có $2$ đường, từ $B$ tới $C$ có $3$ đường, và có $4$ đường thẳng từ $A$ tới $C$. Có bao nhiêu cách đi từ $A$ tới $C$ nếu chỉ xét đường qua $B$ hoặc đường thẳng?",
              "steps": [
                {
                  "claim": "Đi qua $B$ có $2\\cdot 3=6$ cách.",
                  "why": "Hai chặng nối tiếp, mỗi đường chặng sau ghép được với mỗi đường chặng trước."
                },
                {
                  "claim": "Hai kiểu đường loại trừ nhau, nên tổng cộng $6+4=10$ cách.",
                  "why": "Một cách đi không vừa qua $B$ vừa là đường thẳng. Quy tắc cộng áp dụng cho hai trường hợp này."
                }
              ],
              "ket": "Có $10$ cách.",
              "checks": [
                {
                  "expr": "2*3+4",
                  "expect": "10"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Một phần ăn gồm một món trong $3$ món và một đồ uống trong $4$ loại. Có bao nhiêu phần ăn?",
              "answer": "Có $12$ phần ăn.",
              "checks": [
                {
                  "expr": "3*4",
                  "expect": "12"
                }
              ],
              "why": "Các bước nối tiếp thì nhân. Các trường hợp loại trừ nhau thì cộng."
            },
            {
              "prompt": "Chọn một bạn trong $5$ bạn hoặc một bạn trong $4$ bạn của nhóm khác, hai nhóm rời nhau. Có bao nhiêu cách?",
              "answer": "Có $9$ cách.",
              "checks": [
                {
                  "expr": "5+4",
                  "expect": "9"
                }
              ],
              "why": "Hai nhóm rời nhau nên các cách loại trừ nhau và được cộng."
            },
            {
              "prompt": "Xếp một chữ số hàng chục từ $2$ chữ số chẵn và một hàng đơn vị từ $3$ chữ số còn lại. Có bao nhiêu số?",
              "answer": "Có $6$ số.",
              "checks": [
                {
                  "expr": "2*3",
                  "expect": "6"
                }
              ],
              "why": "Hai hàng là hai bước nối tiếp, nên nhân số cách của từng hàng."
            },
            {
              "prompt": "Có bao nhiêu số tự nhiên chẵn có ba chữ số đôi một khác nhau?",
              "answer": "Có $328$ số.",
              "checks": [
                {
                  "expr": "9*8+4*8*8",
                  "expect": "328"
                }
              ],
              "why": "Nếu chữ số hàng đơn vị là $0$ thì có $9\\cdot8=72$ số. Nếu hàng đơn vị là một trong $4$ chữ số chẵn khác $0$ thì hàng trăm có $8$ cách (khác $0$ và khác hàng đơn vị), hàng chục có $8$ cách, được $4\\cdot8\\cdot8=256$ số; tổng là $328$."
            }
          ],
          "titleEn": "The addition and multiplication rules",
          "figure": undefined,
          "topicId": "combo",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "hoan-vi",
          "title": "Hoán vị và chỉnh hợp",
          "summary": "Hoán vị của $n$ phần tử khác nhau là $n!$. Chỉnh hợp chập $k$ là $A_n^k=n(n-1)\\cdots(n-k+1)$. Cả hai đều kể thứ tự.",
          "examples": [
            {
              "prompt": "Có $4$ quyển sách khác nhau xếp vào một hàng. Có bao nhiêu cách xếp?",
              "steps": [
                {
                  "claim": "Xếp đủ bốn quyển và có thứ tự, nên dùng hoán vị $4!$.",
                  "why": "Đổi chỗ hai quyển tạo một cách xếp khác. Mọi quyển đều được dùng."
                },
                {
                  "claim": "Ta có $4!=24$.",
                  "why": "Nhân $4\\cdot 3\\cdot 2\\cdot 1$. Không chia cho giai thừa vì thứ tự được tính là khác nhau."
                }
              ],
              "ket": "Có $24$ cách xếp.",
              "checks": [
                {
                  "expr": "factorial(4)",
                  "expect": "24"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Số mật khẩu $3$ chữ số khác nhau lập từ năm chữ số $1,2,3,4,5$ bằng bao nhiêu?",
              "answer": "Có $60$ mật khẩu.",
              "checks": [
                {
                  "expr": "5*4*3",
                  "expect": "60"
                }
              ],
              "why": "Hoán vị xếp đủ và có thứ tự. Chỉnh hợp chọn một phần và vẫn kể thứ tự."
            },
            {
              "prompt": "Chọn lần lượt trưởng và phó từ $5$ bạn. Có bao nhiêu cách?",
              "answer": "Có $20$ cách.",
              "checks": [
                {
                  "expr": "5*4",
                  "expect": "20"
                }
              ],
              "why": "Hai chức vụ khác nhau nên kể thứ tự. Chọn trưởng trước rồi chọn phó trong số bạn còn lại.",
              "hints": [
                "Sau khi đã chọn trưởng nhóm, những bạn nào còn có thể làm phó nhóm?",
                "Với mỗi cách chọn trưởng nhóm, có bao nhiêu cách hoàn tất cặp trưởng và phó?"
              ]
            },
            {
              "prompt": "Tính $3!$.",
              "answer": "Hoán vị bằng $6$.",
              "checks": [
                {
                  "expr": "factorial(3)",
                  "expect": "6"
                }
              ],
              "why": "Ba phần tử khác nhau có $3\\cdot 2\\cdot 1$ cách xếp đủ."
            }
          ],
          "titleEn": "Permutations and arrangements",
          "figure": undefined,
          "topicId": "combo",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "to-hop-bai",
          "title": "Tổ hợp",
          "summary": "Số cách chọn $k$ phần tử từ $n$ phần tử, không kể thứ tự, là $C_n^k=\\frac{n!}{k!(n-k)!}$. Đổi thứ tự trong một bộ không tạo cách mới thì không dùng chỉnh hợp.",
          "examples": [
            {
              "prompt": "Chọn $3$ bạn từ $10$ bạn để đi trực, không phân biệt vai trò. Có bao nhiêu cách?",
              "steps": [
                {
                  "claim": "Không phân biệt vai trò nên dùng tổ hợp $C_{10}^3$.",
                  "why": "Đổi chỗ ba bạn trong một nhóm trực không thành một cách mới."
                },
                {
                  "claim": "Ta có $C_{10}^3=\\frac{10\\cdot 9\\cdot 8}{6}=120$.",
                  "why": "Chia cho $3!$ vì mỗi bộ ba bị đếm sáu lần nếu giữ thứ tự chọn."
                }
              ],
              "ket": "Có $120$ cách.",
              "checks": [
                {
                  "expr": "binomial(10,3)",
                  "expect": "120"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Chọn $2$ bạn từ $30$ bạn, không phân biệt chức vụ. Có bao nhiêu cách?",
              "answer": "Có $435$ cách.",
              "checks": [
                {
                  "expr": "binomial(30,2)",
                  "expect": "435"
                }
              ],
              "why": "Không kể thứ tự thì chia số cách xếp cho giai thừa của số phần tử được chọn."
            },
            {
              "prompt": "Tính $C_5^2$.",
              "answer": "Tổ hợp bằng $10$.",
              "checks": [
                {
                  "expr": "binomial(5,2)",
                  "expect": "10"
                }
              ],
              "why": "Mỗi cặp bị đếm hai lần trong tích $5\\cdot 4$, nên chia cho $2$."
            },
            {
              "prompt": "Tính $C_6^1$.",
              "answer": "Tổ hợp bằng $6$.",
              "checks": [
                {
                  "expr": "binomial(6,1)",
                  "expect": "6"
                }
              ],
              "why": "Chọn một phần tử từ sáu phần tử có đúng sáu cách."
            },
            {
              "prompt": "Một tổ có $6$ bạn nam và $4$ bạn nữ. Chọn $4$ bạn lập nhóm sao cho có ít nhất một bạn nữ. Có bao nhiêu cách?",
              "answer": "Có $195$ cách.",
              "checks": [
                {
                  "expr": "binomial(10,4)-binomial(6,4)",
                  "expect": "195"
                }
              ],
              "why": "Số cách chọn tùy ý là $C_{10}^4=210$. Số cách chọn toàn nam là $C_6^4=15$, nên có $210-15=195$ cách chọn ít nhất một bạn nữ."
            }
          ],
          "titleEn": "Combinations",
          "figure": undefined,
          "topicId": "combo",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "nhi-thuc",
          "title": "Nhị thức Newton",
          "summary": "Nhị thức Newton viết $(a+b)^n=\\sum_{k=0}^{n}C_n^k a^{n-k}b^k$. Trong các bài này, số mũ $n$ không vượt quá $5$. Hệ số của số hạng ứng với $k$ là $C_n^k$ nhân các hệ số đến từ hai thừa số.",
          "examples": [
            {
              "prompt": "Tìm hệ số của $x^2$ trong $(1+2x)^5$.",
              "steps": [
                {
                  "claim": "Số hạng ứng với $k=2$ là $C_5^2\\cdot 1^{3}\\cdot(2x)^2$.",
                  "why": "Số mũ của $x$ bằng chỉ số $k$. Số mũ của nhị thức là $5$, không vượt quá năm."
                },
                {
                  "claim": "Hệ số bằng $C_5^2\\cdot 4=10\\cdot 4=40$.",
                  "why": "Tổ hợp chập hai của năm bằng $10$, và bình phương của $2$ bằng $4$."
                }
              ],
              "ket": "Hệ số của $x^2$ bằng $40$.",
              "checks": [
                {
                  "expr": "binomial(5,2)*2**2",
                  "expect": "40"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tìm hệ số của $x^3$ trong $(1+x)^5$.",
              "answer": "Hệ số bằng $10$.",
              "checks": [
                {
                  "expr": "binomial(5,3)",
                  "expect": "10"
                }
              ],
              "why": "Số mũ của nhị thức không vượt quá năm. Chỉ số k là số mũ của thừa số chứa x."
            },
            {
              "prompt": "Tìm hệ số của $x$ trong $(1+3x)^4$.",
              "answer": "Hệ số bằng $12$.",
              "checks": [
                {
                  "expr": "binomial(4,1)*3",
                  "expect": "12"
                }
              ],
              "why": "Lấy $k=1$. Tổ hợp $C_4^1$ nhân với hệ số $3$ của thừa số $3x$."
            },
            {
              "prompt": "Khai triển $(1+x)^5$ có bao nhiêu số hạng?",
              "answer": "Có $6$ số hạng, ứng với $k$ từ $0$ đến $5$.",
              "checks": [
                {
                  "expr": "5-0+1",
                  "expect": "6"
                }
              ],
              "why": "Số mũ không vượt quá năm, nên chỉ số $k$ chạy từ $0$ đến $5$ và có sáu giá trị."
            },
            {
              "prompt": "Tìm hệ số của $x^2$ trong khai triển $(2x-1)^5$.",
              "answer": "Hệ số bằng $-40$.",
              "checks": [
                {
                  "expr": "binomial(5,2)*2**2*(-1)**3",
                  "expect": "-40"
                }
              ],
              "why": "Số hạng chứa $x^2$ ứng với $k=2$: $C_5^2(2x)^2(-1)^3=10\\cdot4x^2\\cdot(-1)=-40x^2$. Dấu âm đến từ lũy thừa lẻ của $-1$."
            }
          ],
          "titleEn": "The binomial theorem",
          "figure": undefined,
          "topicId": "combo",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Combinatorics"
    },
    {
      "id": "hinh-khoi-10",
      "title": "Ôn hình khối trong không gian (chuẩn bị cho lớp 11)",
      "lessons": [
        {
          "id": "hinh-hop-10",
          "title": "Khối hộp và khối lập phương",
          "summary": "Khối hộp chữ nhật có sáu mặt là hình chữ nhật, mười hai cạnh và tám đỉnh. Diện tích toàn phần bằng hai lần tổng diện tích ba mặt kề nhau, còn thể tích bằng tích của dài, rộng và cao. Với khối lập phương cạnh $a$, diện tích toàn phần bằng $6a^2$ và thể tích bằng $a^3$.",
          "examples": [
            {
              "prompt": "Một khối hộp có ba kích thước $3$, $4$, $5$. Tính diện tích toàn phần và thể tích của khối hộp đó.",
              "steps": [
                {
                  "claim": "Diện tích toàn phần bằng $2(3\\cdot 4+3\\cdot 5+4\\cdot 5)=2\\cdot 47=94$.",
                  "why": "Ba mặt kề nhau có diện tích $12$, $15$ và $20$. Mỗi mặt có một mặt đối diện bằng nó nên lấy hai lần tổng."
                },
                {
                  "claim": "Thể tích bằng $3\\cdot 4\\cdot 5=60$.",
                  "why": "Nhân đủ ba kích thước dài, rộng và cao. Đổi thứ tự nhân không làm đổi kết quả."
                }
              ],
              "ket": "Khối hộp có diện tích toàn phần bằng $94$ và thể tích bằng $60$.",
              "checks": [
                {
                  "expr": "2*(3*4+3*5+4*5)",
                  "expect": "94"
                },
                {
                  "expr": "3*4*5",
                  "expect": "60"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Khối hộp có đáy vuông cạnh $2$ và chiều cao $5$. Thể tích bằng bao nhiêu?",
              "answer": "Thể tích bằng $20$.",
              "checks": [
                {
                  "expr": "2*2*5",
                  "expect": "20"
                }
              ],
              "why": "Diện tích đáy vuông bằng bốn. Nhân với chiều cao năm được thể tích khối hộp."
            },
            {
              "prompt": "Khối lập phương cạnh $3$ có diện tích toàn phần bằng bao nhiêu?",
              "answer": "Diện tích toàn phần bằng $54$.",
              "checks": [
                {
                  "expr": "6*3**2",
                  "expect": "54"
                }
              ],
              "why": "Sáu mặt vuông cạnh ba nên lấy sáu lần bình phương cạnh."
            },
            {
              "prompt": "Khối hộp có chu vi đáy $14$ và chiều cao $6$. Diện tích xung quanh bằng bao nhiêu?",
              "answer": "Diện tích xung quanh bằng $84$.",
              "checks": [
                {
                  "expr": "14*6",
                  "expect": "84"
                }
              ],
              "why": "Diện tích xung quanh khối hộp bằng chu vi đáy nhân chiều cao, không cần biết riêng dài và rộng."
            },
            {
              "prompt": "Khối hộp chữ nhật có ba kích thước $2$, $3$ và $4$. Diện tích toàn phần bằng bao nhiêu?",
              "answer": "Diện tích toàn phần bằng $52$.",
              "why": "Cộng diện tích ba cặp mặt đối diện rồi nhân đôi. Ta tính được $2(2\\cdot 3+3\\cdot 4+2\\cdot 4)=52$.",
              "checks": [
                {
                  "expr": "2*(2*3+3*4+2*4)",
                  "expect": "52"
                }
              ]
            }
          ],
          "titleEn": "Cuboids and cubes",
          "figure": "cube",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "da-dien-10",
          "title": "Đa diện và quan hệ giữa đỉnh, cạnh, mặt",
          "summary": "Đa diện lồi được giới hạn bởi các mặt đa giác, hai mặt kề nhau chung một cạnh và không cắt nhau. Với đa diện lồi không có lỗ, số đỉnh $V$, số cạnh $E$ và số mặt $F$ thỏa $V-E+F=2$. Đây là hệ thức kiểm tra, không thay thế việc đếm trực tiếp trên hình.",
          "examples": [
            {
              "prompt": "Hãy đếm số đỉnh, số cạnh và số mặt của khối lập phương, rồi kiểm tra hệ thức đã học.",
              "steps": [
                {
                  "claim": "Khối lập phương có $8$ đỉnh, $12$ cạnh và $6$ mặt.",
                  "why": "Mỗi mặt vuông có bốn đỉnh và bốn cạnh, nhưng các đỉnh và cạnh được chia sẻ giữa các mặt kề nhau."
                },
                {
                  "claim": "Ta được $8-12+6=2$, đúng hệ thức của đa diện lồi.",
                  "why": "Thay số đếm được vào biểu thức số đỉnh trừ số cạnh cộng số mặt. Kết quả bằng hai."
                }
              ],
              "ket": "Khối lập phương có $8$ đỉnh, $12$ cạnh, $6$ mặt và thỏa hệ thức.",
              "checks": [
                {
                  "expr": "8-12+6",
                  "expect": "2"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hình chóp tứ giác có năm đỉnh, tám cạnh và năm mặt. Hiệu số đỉnh trừ số cạnh cộng số mặt bằng bao nhiêu?",
              "answer": "Hiệu đó bằng $2$.",
              "checks": [
                {
                  "expr": "5-8+5",
                  "expect": "2"
                }
              ],
              "why": "Thay lần lượt năm đỉnh, tám cạnh và năm mặt vào biểu thức đã học."
            },
            {
              "prompt": "Khối hộp chữ nhật có bao nhiêu cạnh?",
              "answer": "Khối hộp có $12$ cạnh.",
              "checks": [
                {
                  "expr": "4*3",
                  "expect": "12"
                }
              ],
              "why": "Mỗi mặt đáy và mặt trên có bốn cạnh, cộng thêm bốn cạnh nối hai mặt cho tổng mười hai."
            },
            {
              "prompt": "Một đa diện lồi có $7$ mặt và $12$ cạnh. Số đỉnh bằng bao nhiêu?",
              "answer": "Số đỉnh bằng $7$.",
              "checks": [
                {
                  "expr": "2-7+12",
                  "expect": "7"
                }
              ],
              "why": "Từ hệ thức, số đỉnh bằng hai cộng số cạnh trừ số mặt, tức hai cộng mười hai trừ bảy."
            },
            {
              "prompt": "Khối chóp tứ giác có bao nhiêu mặt?",
              "answer": "Khối chóp tứ giác có $5$ mặt.",
              "why": "Có một mặt đáy tứ giác và bốn mặt bên tam giác, tổng cộng năm mặt.",
              "checks": [
                {
                  "expr": "1+4",
                  "expect": "5"
                }
              ]
            }
          ],
          "titleEn": "Polyhedra and their vertices, edges and faces",
          "figure": "pyramid",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Solid shapes in space (a preview for grade 11)"
    },
    {
      "id": "thong-ke",
      "title": "Thống kê",
      "lessons": [
        {
          "id": "sai-so",
          "title": "Số gần đúng và sai số",
          "summary": "Nếu $a$ là số gần đúng của số đúng $x$ thì sai số tuyệt đối là $|a-x|$. Sai số tương đối là sai số tuyệt đối chia cho trị tuyệt đối của số gần đúng khi số gần đúng khác $0$.",
          "examples": [
            {
              "prompt": "Lấy $3{,}14$ làm số gần đúng của $\\pi$. Sai số tuyệt đối bằng bao nhiêu?",
              "steps": [
                {
                  "claim": "Sai số tuyệt đối là $\\left|\\pi-\\frac{314}{100}\\right|$.",
                  "why": "Số gần đúng trừ số đúng, rồi lấy trị tuyệt đối. Chiều của hiệu không đổi độ lớn sai số."
                },
                {
                  "claim": "Giá trị bằng $\\pi-\\frac{157}{50}$.",
                  "why": "Vì $\\pi$ lớn hơn $3{,}14$, trị tuyệt đối bỏ được dấu trừ và giữ hiệu theo thứ tự này."
                }
              ],
              "ket": "Sai số tuyệt đối bằng $\\pi-\\frac{157}{50}$.",
              "checks": [
                {
                  "expr": "Abs(pi-Rational(314,100))",
                  "expect": "pi-Rational(157,50)"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Số gần đúng $2{,}4$ của số đúng $2{,}37$ có sai số tuyệt đối bao nhiêu?",
              "answer": "Sai số tuyệt đối bằng $0{,}03$.",
              "checks": [
                {
                  "expr": "Abs(Rational(24,10)-Rational(237,100))",
                  "expect": "Rational(3,100)"
                }
              ],
              "why": "Sai số tuyệt đối là trị tuyệt đối của hiệu giữa số gần đúng và số đúng."
            },
            {
              "prompt": "Số đúng $20$, số gần đúng $19$. Sai số tuyệt đối bằng bao nhiêu?",
              "answer": "Sai số tuyệt đối bằng $1$.",
              "checks": [
                {
                  "expr": "Abs(19-20)",
                  "expect": "1"
                }
              ],
              "why": "Đổi chỗ hai số trong phép trừ không làm thay đổi giá trị tuyệt đối của hiệu."
            },
            {
              "prompt": "Sai số tuyệt đối bằng $1$ và số đúng bằng $20$. Sai số tương đối bằng bao nhiêu?",
              "answer": "Sai số tương đối bằng $\\frac{1}{20}$.",
              "checks": [
                {
                  "expr": "1/20",
                  "expect": "Rational(1,20)"
                }
              ],
              "why": "Sai số tương đối là sai số tuyệt đối chia cho trị tuyệt đối của số gần đúng."
            },
            {
              "prompt": "Đo chiều dài một sân được $12{,}5$ m với sai số tuyệt đối không vượt quá $0{,}05$ m. Sai số tương đối tối đa là bao nhiêu phần trăm?",
              "answer": "Sai số tương đối tối đa là $0{,}4\\%$.",
              "checks": [
                {
                  "expr": "Rational(5,100)/Rational(125,10)*100",
                  "expect": "2/5"
                }
              ],
              "why": "Sai số tương đối không vượt quá $\\frac{0{,}05}{12{,}5}=0{,}004$, tức $0{,}4\\%$."
            }
          ],
          "titleEn": "Approximations and errors",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "trung-vi",
          "title": "Trung vị, tứ phân vị và mốt",
          "summary": "Sắp dãy tăng. Nếu số phần tử chẵn, trung vị là trung bình của hai số giữa, rồi chia dãy thành hai nửa bằng nhau. Tứ phân vị thứ nhất là trung vị của nửa dưới, tứ phân vị thứ ba là trung vị của nửa trên. Mốt là giá trị có tần số lớn nhất.",
          "examples": [
            {
              "prompt": "Dãy đã xếp $1, 3, 5, 7, 9, 11$. Tìm trung vị, tứ phân vị thứ nhất và tứ phân vị thứ ba.",
              "steps": [
                {
                  "claim": "Hai số giữa là $5$ và $7$, nên trung vị bằng $6$.",
                  "why": "Sáu số, vị trí giữa là số thứ ba và thứ tư. Trung vị là trung bình của đúng hai số đó."
                },
                {
                  "claim": "Nửa dưới $1, 3, 5$ có số giữa $3$. Nửa trên $7, 9, 11$ có số giữa $9$.",
                  "why": "Mỗi nửa giữ một trong hai số đứng giữa. Số giữa của nửa là tứ phân vị tương ứng."
                }
              ],
              "ket": "Trung vị bằng $6$, tứ phân vị thứ nhất bằng $3$ và tứ phân vị thứ ba bằng $9$.",
              "checks": [
                {
                  "expr": "Rational(5+7,2)",
                  "expect": "6"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Dãy $2, 4, 4, 6$ có mốt bằng bao nhiêu?",
              "answer": "Mốt bằng $4$, vì giá trị này xuất hiện $2$ lần, nhiều hơn mỗi giá trị còn lại.",
              "checks": [
                {
                  "expr": "(2==4)+(4==4)+(4==4)+(6==4)",
                  "expect": "2"
                }
              ],
              "why": "Mốt là giá trị có tần số lớn nhất. Đếm số lần xuất hiện của $4$ trong dãy được hai lần."
            },
            {
              "prompt": "Dãy đã xếp $1, 2, 3, 4$. Trung vị bằng bao nhiêu?",
              "answer": "Trung vị bằng $\\frac{5}{2}$.",
              "checks": [
                {
                  "expr": "Rational(2+3,2)",
                  "expect": "Rational(5,2)"
                }
              ],
              "why": "Bốn số, hai số giữa là số thứ hai và số thứ ba."
            },
            {
              "prompt": "Với dãy $1, 3, 5, 7, 9, 11$, tứ phân vị thứ nhất bằng bao nhiêu?",
              "answer": "Tứ phân vị thứ nhất bằng $3$.",
              "checks": [
                {
                  "expr": "Rational(1+5,2)",
                  "expect": "3"
                }
              ],
              "why": "Nửa dưới gồm ba số $1, 3, 5$. Số giữa của nửa này là tứ phân vị thứ nhất."
            }
          ],
          "titleEn": "Median, quartiles and mode",
          "figure": "bar",
          "topicId": "combo",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "phuong-sai",
          "title": "Khoảng biến thiên, phương sai và độ lệch chuẩn",
          "summary": "Khoảng biến thiên là hiệu giữa giá trị lớn nhất và giá trị nhỏ nhất. Phương sai là $\\frac{1}{n}\\sum (x_i-\\bar x)^2$. Độ lệch chuẩn là căn không âm của phương sai.",
          "examples": [
            {
              "prompt": "Với dãy điểm $2, 4, 4, 6, 9$, tính khoảng biến thiên và phương sai.",
              "steps": [
                {
                  "claim": "Khoảng biến thiên bằng $9-2=7$ điểm.",
                  "why": "Lấy giá trị lớn nhất trừ giá trị nhỏ nhất sau khi đã nhìn cả dãy."
                },
                {
                  "claim": "Trung bình bằng $5$. Phương sai bằng $\\frac{9+1+1+1+16}{5}=\\frac{28}{5}$ điểm$^2$.",
                  "why": "Các độ lệch so với trung bình là $-3,-1,-1,1,4$. Chia tổng bình phương cho số phần tử."
                }
              ],
              "ket": "Khoảng biến thiên bằng $7$ điểm và phương sai bằng $\\frac{28}{5}$ điểm$^2$.",
              "checks": [
                {
                  "expr": "Rational((2-5)**2+(4-5)**2+(4-5)**2+(6-5)**2+(9-5)**2,5)",
                  "expect": "Rational(28,5)"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Độ lệch chuẩn của dãy có phương sai $\\frac{28}{5}$ bằng bao nhiêu?",
              "answer": "Độ lệch chuẩn bằng $\\sqrt{\\frac{28}{5}}$ điểm.",
              "checks": [
                {
                  "expr": "sqrt(Rational(28,5))",
                  "expect": "sqrt(28)/sqrt(5)"
                }
              ],
              "why": "Phương sai chia tổng bình phương độ lệch cho số phần tử. Độ lệch chuẩn là căn không âm của phương sai."
            },
            {
              "prompt": "Dãy $1, 2, 3$ có phương sai bằng bao nhiêu?",
              "answer": "Phương sai bằng $\\frac{2}{3}$ điểm$^2$.",
              "checks": [
                {
                  "expr": "Rational((1-2)**2+(2-2)**2+(3-2)**2,3)",
                  "expect": "Rational(2,3)"
                }
              ],
              "why": "Trung bình bằng $2$. Chia tổng bình phương hai độ lệch khác không cho ba phần tử."
            },
            {
              "prompt": "Dãy $4, 7, 10$ có khoảng biến thiên bằng bao nhiêu?",
              "answer": "Khoảng biến thiên bằng $6$.",
              "checks": [
                {
                  "expr": "10-4",
                  "expect": "6"
                }
              ],
              "why": "Hiệu giữa số lớn nhất và số nhỏ nhất của mẫu."
            }
          ],
          "titleEn": "Range, variance and standard deviation",
          "figure": undefined,
          "topicId": "combo",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "hoc-may-10",
          "title": "Độ hỗn tạp Gini",
          "titleEn": "Gini impurity",
          "summary": "Với hai nhãn có tỉ lệ p và 1 − p, Gini bằng 2p(1 − p). Đây là xác suất hai lần rút độc lập có hoàn lại cho nhãn khác nhau.",
          "dataNote": "Thử trên mô phỏng với bộ số riêng. Tìm một lá chỉ có nhãn A và đọc Gini của lá đó.",
          "examples": [
            {
              "prompt": "Lá có 10 mẫu gồm 3 mẫu A và các mẫu còn lại là B. Tính 100 lần chỉ số Gini.",
              "steps": [
                {
                  "claim": "Hai tỉ lệ là 3/10 và 7/10.",
                  "why": "Đếm số mẫu B bằng cách lấy 10 trừ số mẫu A."
                },
                {
                  "claim": "Ta tính được 100 × 2 × (3/10) × (7/10) = 42.",
                  "why": "Hai thứ tự AB và BA có xác suất bằng nhau nên cần nhân đôi."
                }
              ],
              "ket": "Kết quả là 42.",
              "checks": [
                {
                  "expr": "2*3*(10-3)",
                  "expect": "42"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Lá có 10 mẫu gồm 1 mẫu A và các mẫu còn lại là B. Tính 100 lần chỉ số Gini.",
              "answer": "Kết quả là 18.",
              "why": "Hai thứ tự AB và BA có xác suất bằng nhau nên cần nhân đôi. Ta tính được 100 × 2 × (1/10) × (9/10) = 18.",
              "checks": [
                {
                  "expr": "2*1*(10-1)",
                  "expect": "18"
                }
              ],
              "stars": 1,
              "hints": [
                "Đếm số mẫu B bằng cách lấy 10 trừ số mẫu A."
              ],
              "ask": {
                "kind": "number",
                "value": 18
              }
            },
            {
              "prompt": "Lá có 10 mẫu gồm 5 mẫu A và các mẫu còn lại là B. Tính 100 lần chỉ số Gini.",
              "answer": "Kết quả là 50.",
              "why": "Hai thứ tự AB và BA có xác suất bằng nhau nên cần nhân đôi. Ta tính được 100 × 2 × (5/10) × (5/10) = 50.",
              "checks": [
                {
                  "expr": "2*5*(10-5)",
                  "expect": "50"
                }
              ],
              "stars": 2,
              "hints": [
                "Đếm số mẫu B bằng cách lấy 10 trừ số mẫu A."
              ],
              "ask": {
                "kind": "number",
                "value": 50
              }
            },
            {
              "prompt": "Lá có 10 mẫu gồm 8 mẫu A và các mẫu còn lại là B. Tính 100 lần chỉ số Gini.",
              "answer": "Kết quả là 32.",
              "why": "Hai thứ tự AB và BA có xác suất bằng nhau nên cần nhân đôi. Ta tính được 100 × 2 × (8/10) × (2/10) = 32.",
              "checks": [
                {
                  "expr": "2*8*(10-8)",
                  "expect": "32"
                }
              ],
              "stars": 3,
              "hints": [
                "Đếm số mẫu B bằng cách lấy 10 trừ số mẫu A."
              ],
              "ask": {
                "kind": "number",
                "value": 32
              }
            }
          ]
        }
      ],
      "titleEn": "Statistics"
    },
    {
      "id": "xs",
      "title": "Xác suất",
      "lessons": [
        {
          "id": "liet-ke",
          "title": "Xác suất cổ điển bằng liệt kê",
          "summary": "Khi các kết quả đồng khả năng, $P(A)=\\frac{n(A)}{n(\\Omega)}$. Với hai đồng xu, liệt kê đủ không gian mẫu. Không thay việc liệt kê bằng cách nhân hai xác suất.",
          "examples": [
            {
              "prompt": "Tung hai đồng xu cân đối. Gọi S là mặt sấp và N là mặt ngửa. Tính xác suất được hai mặt ngửa.",
              "steps": [
                {
                  "claim": "Không gian mẫu là $\\Omega=\\{\\mathrm{SS},\\mathrm{SN},\\mathrm{NS},\\mathrm{NN}\\}$, có $4$ kết quả.",
                  "why": "Mỗi đồng xu có hai mặt và thứ tự hai đồng xu được phân biệt trong bộ kết quả. Bốn bộ này phủ hết các khả năng."
                },
                {
                  "claim": "Chỉ có $\\mathrm{NN}$ là hai mặt ngửa, nên xác suất bằng $\\frac{1}{4}$.",
                  "why": "Một kết quả thuận lợi trên bốn kết quả đồng khả năng. Không nhân $\\frac{1}{2}$ với $\\frac{1}{2}$ để thay cho việc đếm."
                }
              ],
              "ket": "Xác suất hai mặt ngửa bằng $\\frac{1}{4}$.",
              "checks": [
                {
                  "expr": "Rational(1,4)",
                  "expect": "1/(1+1+1+1)"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Với không gian mẫu bốn kết quả ở ví dụ, xác suất được đúng một mặt ngửa bằng bao nhiêu?",
              "answer": "Xác suất bằng $\\frac{1}{2}$.",
              "checks": [
                {
                  "expr": "Rational(2,4)",
                  "expect": "Rational(1,2)"
                }
              ],
              "why": "Bốn kết quả được liệt kê và đồng khả năng. Không nhân hai xác suất từng đồng xu."
            },
            {
              "prompt": "Túi có $3$ bi đỏ và $2$ bi xanh, rút một bi. Xác suất được bi đỏ bằng bao nhiêu?",
              "answer": "Xác suất bằng $\\frac{3}{5}$.",
              "checks": [
                {
                  "expr": "Rational(3,3+2)",
                  "expect": "Rational(3,5)"
                }
              ],
              "why": "Năm bi đồng khả năng, ba bi thuận lợi. Tử và mẫu đều đếm kết quả, không phải tỉ lệ đã nhân sẵn."
            },
            {
              "prompt": "Một xúc xắc cân đối. Xác suất ra mặt chẵn bằng bao nhiêu?",
              "answer": "Xác suất bằng $\\frac{1}{2}$.",
              "checks": [
                {
                  "expr": "Rational(3,6)",
                  "expect": "Rational(1,2)"
                }
              ],
              "why": "Sáu mặt đồng khả năng, ba mặt chẵn. Liệt kê mặt chẵn là $2, 4, 6$."
            }
          ],
          "titleEn": "Classical probability by listing outcomes",
          "figure": undefined,
          "topicId": "probability",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "bien-co-doi",
          "title": "Biến cố và biến cố đối",
          "summary": "Biến cố đối của $A$, ký hiệu $\\overline A$, xảy ra khi $A$ không xảy ra. Với không gian mẫu hữu hạn, $P(\\overline A)=1-P(A)$.",
          "examples": [
            {
              "prompt": "Xác suất rút được bi đỏ là $\\frac{3}{5}$. Xác suất không rút được bi đỏ bằng bao nhiêu?",
              "steps": [
                {
                  "claim": "Biến cố đối là rút được bi không đỏ.",
                  "why": "Phần bù của biến cố đỏ trong không gian mẫu chính là biến cố đối."
                },
                {
                  "claim": "Xác suất bằng $1-\\frac{3}{5}=\\frac{2}{5}$.",
                  "why": "Công thức biến cố đối. Hai xác suất cộng lại bằng $1$."
                }
              ],
              "ket": "Xác suất biến cố đối bằng $\\frac{2}{5}$.",
              "checks": [
                {
                  "expr": "1-Rational(3,5)",
                  "expect": "Rational(2,5)"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Nếu $P(A)=\\frac{1}{4}$ thì $P(\\overline A)$ bằng bao nhiêu?",
              "answer": "Xác suất biến cố đối bằng $\\frac{3}{4}$.",
              "checks": [
                {
                  "expr": "1-Rational(1,4)",
                  "expect": "Rational(3,4)"
                }
              ],
              "why": "Xác suất biến cố đối bằng một trừ xác suất biến cố đã cho."
            },
            {
              "prompt": "Xác suất ra mặt $6$ của một xúc xắc cân đối bằng bao nhiêu?",
              "answer": "Xác suất bằng $\\frac{1}{6}$.",
              "checks": [
                {
                  "expr": "Rational(1,6)",
                  "expect": "1/6"
                }
              ],
              "why": "Sáu mặt đồng khả năng và đúng một mặt thuận lợi."
            },
            {
              "prompt": "Xác suất không ra mặt $6$ bằng bao nhiêu?",
              "answer": "Xác suất bằng $\\frac{5}{6}$.",
              "checks": [
                {
                  "expr": "1-Rational(1,6)",
                  "expect": "Rational(5,6)"
                }
              ],
              "why": "Biến cố đối lấy phần còn lại của không gian mẫu."
            },
            {
              "prompt": "Gieo hai con xúc xắc cân đối. Tính xác suất để có ít nhất một con xuất hiện mặt $6$ chấm.",
              "answer": "Xác suất bằng $\\frac{11}{36}$.",
              "checks": [
                {
                  "expr": "1-Rational(5,6)**2",
                  "expect": "11/36"
                }
              ],
              "why": "Biến cố đối là không con nào ra mặt $6$, có $5\\cdot5=25$ kết quả trong $36$ kết quả. Vậy xác suất cần tìm là $1-\\frac{25}{36}=\\frac{11}{36}$."
            }
          ],
          "titleEn": "Events and complementary events",
          "figure": undefined,
          "topicId": "probability",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Probability"
    }
  ]
};
