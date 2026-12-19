use super::{Node, Node::*};

pub(super) static CALCULUSADVANCEDLESSON: Node = Object(&[
    ("basic", List(&[
        Object(&[
            ("k", Text("mo")),
            ("vi", Text("Giải tích nâng cao mở rộng đạo hàm và tích phân sang chuỗi, hàm nhiều biến và tích phân bội.")),
            ("en", Text("Advanced calculus extends derivatives and integrals to series, multivariable functions and multiple integrals.")),
        ]),
        Object(&[
            ("k", Text("dinh")),
            ("vi", Text("Chuỗi $\\sum_{n=1}^{\\infty} a_n$ hội tụ khi dãy tổng riêng $S_N=\\sum_{n=1}^{N}a_n$ có giới hạn hữu hạn.")),
            ("en", Text("A series $\\sum_{n=1}^{\\infty} a_n$ converges when the partial sums $S_N=\\sum_{n=1}^{N}a_n$ have a finite limit.")),
        ]),
        Object(&[
            ("k", Text("vd")),
            ("vi", Text("Chuỗi hình học $\\sum_{n=0}^{\\infty} r^n$ hội tụ khi $|r|<1$ và có tổng $\\dfrac{1}{1-r}$.")),
            ("en", Text("The geometric series $\\sum_{n=0}^{\\infty} r^n$ converges when $|r|<1$ with sum $\\dfrac{1}{1-r}$.")),
        ]),
    ])),
    ("exam", List(&[
        Object(&[
            ("k", Text("dinh")),
            ("vi", Text("Đạo hàm riêng $\\dfrac{\\partial f}{\\partial x}$ lấy đạo hàm theo $x$ khi coi $y$ là hằng. Với tích phân bội, ta có thể lặp tích phân theo từng biến khi điều kiện Fubini thỏa.")),
            ("en", Text("The partial derivative $\\dfrac{\\partial f}{\\partial x}$ differentiates with respect to $x$ while treating $y$ as constant. For multiple integrals, iterated integration is allowed when Fubini's conditions hold.")),
        ]),
        Object(&[
            ("k", Text("vd")),
            ("vi", Text("Với $f(x,y)=x^2y+3y$, ta có $\\dfrac{\\partial f}{\\partial x}=2xy$ và $\\dfrac{\\partial f}{\\partial y}=x^2+3$.")),
            ("en", Text("For $f(x,y)=x^2y+3y$, $\\dfrac{\\partial f}{\\partial x}=2xy$ and $\\dfrac{\\partial f}{\\partial y}=x^2+3$.")),
        ]),
        Object(&[
            ("k", Text("loi")),
            ("vi", Text("$a_n\\to0$ là điều kiện cần nhưng chưa đủ để chuỗi $\\sum a_n$ hội tụ. Ví dụ chuỗi điều hòa $\\sum 1/n$ phân kỳ.")),
            ("en", Text("$a_n\\to0$ is necessary but not sufficient for $\\sum a_n$ to converge. For example, the harmonic series $\\sum 1/n$ diverges.")),
        ]),
        Object(&[
            ("k", Text("kiem")),
            ("vi", Text("Với chuỗi, kiểm tra điều kiện cần $a_n\\to0$ trước, rồi dùng tiêu chuẩn phù hợp. Với đạo hàm riêng, đạo hàm lại theo biến kia để kiểm tra tính nhất quán.")),
            ("en", Text("For series, check the necessary condition $a_n\\to0$ first, then apply a suitable test. For partial derivatives, differentiate by the other variable as a consistency check.")),
        ]),
    ])),
]);

pub(super) static CALCULUSADVANCEDQUESTIONS: Node = List(&[
    Object(&[
        ("id", Text("ca-geo-series")),
        ("prompt", Text("Tính tổng $\\sum_{n=0}^{\\infty}\\left(\\dfrac{1}{3}\\right)^n$.")),
        ("promptEn", Text("Compute the sum $\\sum_{n=0}^{\\infty}\\left(\\dfrac{1}{3}\\right)^n$.")),
        ("choices", List(&[Text("$\\dfrac{3}{2}$"), Text("$\\dfrac{2}{3}$"), Text("$3$"), Text("$\\dfrac{1}{2}$")])),
        ("choicesEn", List(&[Text("$\\dfrac{3}{2}$"), Text("$\\dfrac{2}{3}$"), Text("$3$"), Text("$\\dfrac{1}{2}$")])),
        ("answer", Int(0)),
        ("hint", Text("Chuỗi hình học: $\\sum_{n=0}^{\\infty}r^n=\\dfrac{1}{1-r}$ khi $|r|<1$.")),
        ("hintEn", Text("Geometric series: $\\sum_{n=0}^{\\infty}r^n=\\dfrac{1}{1-r}$ when $|r|<1$.")),
        ("steps", List(&[
            Text("Đây là chuỗi hình học với $r=1/3$, $|r|<1$."),
            Text("Áp dụng công thức: $\\dfrac{1}{1-1/3}=\\dfrac{1}{2/3}$."),
            Text("Kết quả là $\\dfrac{3}{2}$."),
        ])),
        ("stepsEn", List(&[
            Text("This is a geometric series with $r=1/3$, $|r|<1$."),
            Text("Apply the formula: $\\dfrac{1}{1-1/3}=\\dfrac{1}{2/3}$."),
            Text("The result is $\\dfrac{3}{2}$."),
        ])),
    ]),
    Object(&[
        ("id", Text("ca-partial")),
        ("prompt", Text("Cho $f(x,y)=x^2y+3y^2$. Tính $\\dfrac{\\partial f}{\\partial x}$ tại $(1,2)$.")),
        ("promptEn", Text("Let $f(x,y)=x^2y+3y^2$. Compute $\\dfrac{\\partial f}{\\partial x}$ at $(1,2)$.")),
        ("choices", List(&[Text("$4$"), Text("$2$"), Text("$14$"), Text("$7$")])),
        ("choicesEn", List(&[Text("$4$"), Text("$2$"), Text("$14$"), Text("$7$")])),
        ("answer", Int(0)),
        ("hint", Text("Khi lấy đạo hàm theo $x$, coi $y$ là hằng.")),
        ("hintEn", Text("When differentiating with respect to $x$, treat $y$ as constant.")),
        ("steps", List(&[
            Text("Đạo hàm theo $x$: $\\dfrac{\\partial f}{\\partial x}=2xy$."),
            Text("Thay $(1,2)$: $2\\cdot1\\cdot2=4$."),
            Text("Vậy giá trị cần tìm là $4$."),
        ])),
        ("stepsEn", List(&[
            Text("Differentiate with respect to $x$: $\\dfrac{\\partial f}{\\partial x}=2xy$."),
            Text("Substitute $(1,2)$: $2\\cdot1\\cdot2=4$."),
            Text("The required value is $4$."),
        ])),
    ]),
    Object(&[
        ("id", Text("ca-double-integral")),
        ("prompt", Text("Tính $\\int_0^1\\int_0^2 1\\,dy\\,dx$.")),
        ("promptEn", Text("Compute $\\int_0^1\\int_0^2 1\\,dy\\,dx$.")),
        ("choices", List(&[Text("$2$"), Text("$1$"), Text("$3$"), Text("$0$")])),
        ("choicesEn", List(&[Text("$2$"), Text("$1$"), Text("$3$"), Text("$0$")])),
        ("answer", Int(0)),
        ("hint", Text("Tích phân trong theo $y$ trước, rồi tích phân ngoài theo $x$.")),
        ("hintEn", Text("Integrate with respect to $y$ first, then with respect to $x$.")),
        ("steps", List(&[
            Text("Tích phân trong: $\\int_0^2 1\\,dy = 2$."),
            Text("Tích phân ngoài: $\\int_0^1 2\\,dx = 2$."),
            Text("Đây cũng là diện tích hình chữ nhật $1\\times2$."),
        ])),
        ("stepsEn", List(&[
            Text("Inner integral: $\\int_0^2 1\\,dy = 2$."),
            Text("Outer integral: $\\int_0^1 2\\,dx = 2$."),
            Text("This is also the area of a $1\\times2$ rectangle."),
        ])),
    ]),
    Object(&[
        ("id", Text("ca-convergence")),
        ("prompt", Text("Chuỗi $\\sum_{n=1}^{\\infty}\\dfrac{1}{n^2}$ hội tụ hay phân kỳ?")),
        ("promptEn", Text("Does the series $\\sum_{n=1}^{\\infty}\\dfrac{1}{n^2}$ converge or diverge?")),
        ("choices", List(&[Text("Hội tụ"), Text("Phân kỳ"), Text("Chỉ hội tụ khi $n$ chẵn"), Text("Chưa đủ thông tin")])),
        ("choicesEn", List(&[Text("Converges"), Text("Diverges"), Text("Converges only for even $n$"), Text("Not enough information")])),
        ("answer", Int(0)),
        ("hint", Text("Đây là chuỗi p với $p=2>1$.")),
        ("hintEn", Text("This is a p-series with $p=2>1$.")),
        ("steps", List(&[
            Text("Nhận ra dạng chuỗi p: $\\sum 1/n^p$."),
            Text("Với $p=2>1$, chuỗi p hội tụ."),
            Text("Vậy $\\sum_{n=1}^{\\infty}1/n^2$ hội tụ."),
        ])),
        ("stepsEn", List(&[
            Text("Recognize the p-series form: $\\sum 1/n^p$."),
            Text("For $p=2>1$, a p-series converges."),
            Text("Therefore $\\sum_{n=1}^{\\infty}1/n^2$ converges."),
        ])),
    ]),
    Object(&[
        ("id", Text("ca-gradient")),
        ("prompt", Text("Cho $f(x,y)=x^2+y^2$. Gradient $\\nabla f$ tại $(1,2)$ là gì?")),
        ("promptEn", Text("Let $f(x,y)=x^2+y^2$. What is the gradient $\\nabla f$ at $(1,2)$?")),
        ("choices", List(&[Text("$(2,4)$"), Text("$(1,2)$"), Text("$(2,2)$"), Text("$(4,2)$")])),
        ("choicesEn", List(&[Text("$(2,4)$"), Text("$(1,2)$"), Text("$(2,2)$"), Text("$(4,2)$")])),
        ("answer", Int(0)),
        ("hint", Text("$\\nabla f = (\\partial f/\\partial x, \\partial f/\\partial y)$.")),
        ("hintEn", Text("$\\nabla f = (\\partial f/\\partial x, \\partial f/\\partial y)$.")),
        ("steps", List(&[
            Text("Tính đạo hàm riêng: $\\dfrac{\\partial f}{\\partial x}=2x$, $\\dfrac{\\partial f}{\\partial y}=2y$."),
            Text("Tại $(1,2)$: $(2\\cdot1,2\\cdot2)=(2,4)$."),
            Text("Gradient chỉ hướng tăng nhanh nhất của $f$."),
        ])),
        ("stepsEn", List(&[
            Text("Compute partials: $\\dfrac{\\partial f}{\\partial x}=2x$, $\\dfrac{\\partial f}{\\partial y}=2y$."),
            Text("At $(1,2)$: $(2\\cdot1,2\\cdot2)=(2,4)$."),
            Text("The gradient points in the direction of steepest increase of $f$."),
        ])),
    ]),
]);
