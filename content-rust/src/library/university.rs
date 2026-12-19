use super::{Node, Node::*};

pub(super) static UNI_TOPICS: Node = List(&[
    Object(&[
        ("id", Text("linear-algebra")),
        ("title", Text("Đại số tuyến tính")),
        ("titleEn", Text("Linear algebra")),
        ("blurb", Text("Ma trận, định thức và hạng: viết một hệ phương trình gọn thành $Ax=b$.")),
        ("blurbEn", Text("Matrices, determinants and rank: a system of equations written compactly as $Ax=b$.")),
        ("lines", List(&[
            Text("Hệ $Ax=b$ có nghiệm khi và chỉ khi hạng của $A$ bằng hạng của ma trận mở rộng $(A\\mid b)$."),
            Text("Ma trận vuông $A$ khả nghịch khi và chỉ khi $\\det A\\neq 0$; khi đó hệ có nghiệm duy nhất $x=A^{-1}b$."),
        ])),
        ("linesEn", List(&[
            Text("The system $Ax=b$ has a solution exactly when the rank of $A$ equals the rank of the augmented matrix $(A\\mid b)$."),
            Text("A square matrix $A$ is invertible exactly when $\\det A\\neq 0$; then the system has the single solution $x=A^{-1}b$."),
        ])),
        ("drill", Text("Hệ $\\begin{cases} x+y=2 \\\\ x-y=0 \\end{cases}$ có nghiệm không?")),
        ("drillEn", Text("Does the system $\\begin{cases} x+y=2 \\\\ x-y=0 \\end{cases}$ have a solution?")),
        ("answer", Text("Có nghiệm duy nhất $x=y=1$.")),
        ("answerEn", Text("Yes, exactly one: $x=y=1$.")),
        ("steps", List(&[
            Text("Ma trận hệ số $A=\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$ có $\\det A=1\\cdot(-1)-1\\cdot 1=-2\\neq 0$, nên $A$ khả nghịch."),
            Text("Cộng hai phương trình được $2x=2$, nên $x=1$ và $y=1$."),
            Text("Vì $\\det A\\neq 0$, đây là nghiệm duy nhất."),
        ])),
        ("stepsEn", List(&[
            Text("The coefficient matrix $A=\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$ has $\\det A=1\\cdot(-1)-1\\cdot 1=-2\\neq 0$, so $A$ is invertible."),
            Text("Adding the two equations gives $2x=2$, so $x=1$ and $y=1$."),
            Text("Since $\\det A\\neq 0$, this is the only solution."),
        ])),
    ]),
    Object(&[
        ("id", Text("calculus-advanced")),
        ("title", Text("Giải tích")),
        ("titleEn", Text("Calculus")),
        ("blurb", Text("Nguyên hàm và đổi biến: cầu nối từ tích phân lớp 12 sang giải tích đại học.")),
        ("blurbEn", Text("Antiderivatives and substitution: the bridge from grade-12 integrals to university calculus.")),
        ("lines", List(&[
            Text("Nguyên hàm có hằng số $C$ riêng trên mỗi khoảng liên thông của miền xác định."),
            Text("Đổi biến: $\\int f(g(x))\\,g'(x)\\,dx=\\int f(u)\\,du$ với $u=g(x)$."),
        ])),
        ("linesEn", List(&[
            Text("An antiderivative has its own constant $C$ on each connected interval of the domain."),
            Text("Substitution: $\\int f(g(x))\\,g'(x)\\,dx=\\int f(u)\\,du$ with $u=g(x)$."),
        ])),
        ("drill", Text("Tính $\\int 2x\\cos(x^2)\\,dx$.")),
        ("drillEn", Text("Find $\\int 2x\\cos(x^2)\\,dx$.")),
        ("answer", Text("$\\sin(x^2)+C$.")),
        ("answerEn", Text("$\\sin(x^2)+C$.")),
        ("steps", List(&[
            Text("Đặt $u=x^2$ thì $du=2x\\,dx$."),
            Text("Tích phân thành $\\int \\cos u\\,du=\\sin u+C=\\sin(x^2)+C$."),
            Text("Kiểm lại: đạo hàm của $\\sin(x^2)$ là $2x\\cos(x^2)$."),
        ])),
        ("stepsEn", List(&[
            Text("Let $u=x^2$, so $du=2x\\,dx$."),
            Text("The integral becomes $\\int \\cos u\\,du=\\sin u+C=\\sin(x^2)+C$."),
            Text("Check: the derivative of $\\sin(x^2)$ is $2x\\cos(x^2)$."),
        ])),
    ]),
    Object(&[
        ("id", Text("probability-advanced")),
        ("title", Text("Xác suất: phân phối chuẩn")),
        ("titleEn", Text("Probability: the normal distribution")),
        ("blurb", Text("Đường cong hình chuông và quy tắc 68–95–99,7.")),
        ("blurbEn", Text("The bell curve and the 68–95–99.7 rule.")),
        ("lines", List(&[
            Text("Phân phối chuẩn $N(\\mu,\\sigma^2)$ có hàm mật độ $f(x)=\\frac{1}{\\sqrt{2\\pi\\sigma^2}}e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$."),
            Text("Quy tắc 68–95–99,7: khoảng $68\\%$, $95\\%$ và $99{,}7\\%$ giá trị nằm trong $1$, $2$ và $3$ độ lệch chuẩn quanh trung bình."),
        ])),
        ("linesEn", List(&[
            Text("The normal distribution $N(\\mu,\\sigma^2)$ has density $f(x)=\\frac{1}{\\sqrt{2\\pi\\sigma^2}}e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$."),
            Text("The 68–95–99.7 rule: about $68\\%$, $95\\%$ and $99.7\\%$ of values lie within $1$, $2$ and $3$ standard deviations of the mean."),
        ])),
        ("drill", Text("Xác suất để $X\\sim N(0,1)$ nằm trong $[-1;1]$ là bao nhiêu?")),
        ("drillEn", Text("What is the probability that $X\\sim N(0,1)$ lies in $[-1, 1]$?")),
        ("answer", Text("Khoảng $68\\%$.")),
        ("answerEn", Text("About $68\\%$.")),
        ("steps", List(&[
            Text("Với $\\mu=0$ và $\\sigma=1$, đoạn $[-1;1]$ là một độ lệch chuẩn về mỗi phía của trung bình."),
            Text("Theo quy tắc 68–95–99,7, khoảng $68\\%$ giá trị nằm trong một độ lệch chuẩn."),
            Text("Chính xác hơn, $P(-1\\le X\\le 1)\\approx 0{,}6827$."),
        ])),
        ("stepsEn", List(&[
            Text("With $\\mu=0$ and $\\sigma=1$, the interval $[-1, 1]$ is one standard deviation on each side of the mean."),
            Text("By the 68–95–99.7 rule, about $68\\%$ of values lie within one standard deviation."),
            Text("More precisely, $P(-1\\le X\\le 1)\\approx 0.6827$."),
        ])),
    ]),
]);
