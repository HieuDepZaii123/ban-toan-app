use super::{Node, Node::*};

pub(super) static PROBABILITYADVANCEDLESSON: Node = Object(&[
    ("basic", List(&[
        Object(&[
            ("k", Text("mo")),
            ("vi", Text("Xác suất nâng cao mô hình hóa đại lượng ngẫu nhiên bằng biến ngẫu nhiên và phân phối.")),
            ("en", Text("Advanced probability models random quantities with random variables and distributions.")),
        ]),
        Object(&[
            ("k", Text("dinh")),
            ("vi", Text("Với biến ngẫu nhiên rời rạc $X$, kỳ vọng là $E[X]=\\sum_x x\\,P(X=x)$ và phương sai là $\\operatorname{Var}(X)=E[X^2]-(E[X])^2$.")),
            ("en", Text("For a discrete random variable $X$, expectation is $E[X]=\\sum_x x\\,P(X=x)$ and variance is $\\operatorname{Var}(X)=E[X^2]-(E[X])^2$.")),
        ]),
        Object(&[
            ("k", Text("vd")),
            ("vi", Text("Xúc xắc đều: $E[X]=\\dfrac{1+2+3+4+5+6}{6}=3{,}5$.")),
            ("en", Text("Fair die: $E[X]=\\dfrac{1+2+3+4+5+6}{6}=3.5$.")),
        ]),
    ])),
    ("exam", List(&[
        Object(&[
            ("k", Text("dinh")),
            ("vi", Text("Phân phối chuẩn $N(\\mu,\\sigma^2)$ có mật độ $f(x)=\\dfrac{1}{\\sigma\\sqrt{2\\pi}}\\exp\\!\\left(-\\dfrac{(x-\\mu)^2}{2\\sigma^2}\\right)$. Định lý giới hạn trung tâm cho phép xấp xỉ tổng mẫu lớn bởi phân phối chuẩn.")),
            ("en", Text("The normal distribution $N(\\mu,\\sigma^2)$ has density $f(x)=\\dfrac{1}{\\sigma\\sqrt{2\\pi}}\\exp\\!\\left(-\\dfrac{(x-\\mu)^2}{2\\sigma^2}\\right)$. The Central Limit Theorem allows approximating large-sample sums by a normal distribution.")),
        ]),
        Object(&[
            ("k", Text("vd")),
            ("vi", Text("Nếu $X\\sim N(0,1)$ thì $P(-1\\le X\\le 1)\\approx 0{,}6827$.")),
            ("en", Text("If $X\\sim N(0,1)$ then $P(-1\\le X\\le 1)\\approx 0.6827$.")),
        ]),
        Object(&[
            ("k", Text("loi")),
            ("vi", Text("Kỳ vọng không phải giá trị có khả năng xảy ra nhất. Với xúc xắc đều, $E[X]=3{,}5$ nhưng xúc xắc không thể ra $3{,}5$.")),
            ("en", Text("Expectation is not the most likely value. For a fair die, $E[X]=3.5$, but the die cannot land on $3.5$.")),
        ]),
        Object(&[
            ("k", Text("kiem")),
            ("vi", Text("Kiểm tra phân phối: tổng xác suất bằng $1$ (rời rạc) hoặc tích phân mật độ bằng $1$ (liên tục).")),
            ("en", Text("Check a distribution: probabilities sum to $1$ (discrete) or density integrates to $1$ (continuous).")),
        ]),
    ])),
]);

pub(super) static PROBABILITYADVANCEDQUESTIONS: Node = List(&[
    Object(&[
        ("id", Text("pa-expectation")),
        ("prompt", Text("Biến ngẫu nhiên $X$ nhận giá trị $0,1,2$ với xác suất $0{,}2;0{,}5;0{,}3$. Tính $E[X]$.")),
        ("promptEn", Text("Random variable $X$ takes values $0,1,2$ with probabilities $0.2,0.5,0.3$. Compute $E[X]$.")),
        ("choices", List(&[Text("$1{,}1$"), Text("$1{,}0$"), Text("$0{,}8$"), Text("$1{,}2$")])),
        ("choicesEn", List(&[Text("$1.1$"), Text("$1.0$"), Text("$0.8$"), Text("$1.2$")])),
        ("answer", Int(0)),
        ("hint", Text("$E[X]=\\sum xP(X=x)$.")),
        ("hintEn", Text("$E[X]=\\sum xP(X=x)$.")),
        ("steps", List(&[
            Text("Tính từng số hạng: $0\\cdot0{,}2+1\\cdot0{,}5+2\\cdot0{,}3$."),
            Text("Cộng: $0+0{,}5+0{,}6=1{,}1$."),
            Text("Vậy kỳ vọng là $1{,}1$."),
        ])),
        ("stepsEn", List(&[
            Text("Compute terms: $0\\cdot0.2+1\\cdot0.5+2\\cdot0.3$."),
            Text("Add: $0+0.5+0.6=1.1$."),
            Text("Thus the expectation is $1.1$."),
        ])),
    ]),
    Object(&[
        ("id", Text("pa-variance")),
        ("prompt", Text("Cho $E[X]=1{,}1$ và $E[X^2]=1{,}7$. Tính $\\operatorname{Var}(X)$.")),
        ("promptEn", Text("Given $E[X]=1.1$ and $E[X^2]=1.7$, compute $\\operatorname{Var}(X)$.")),
        ("choices", List(&[Text("$0{,}49$"), Text("$0{,}6$"), Text("$1{,}21$"), Text("$0{,}11$")])),
        ("choicesEn", List(&[Text("$0.49$"), Text("$0.6$"), Text("$1.21$"), Text("$0.11$")])),
        ("answer", Int(0)),
        ("hint", Text("$\\operatorname{Var}(X)=E[X^2]-(E[X])^2$.")),
        ("hintEn", Text("$\\operatorname{Var}(X)=E[X^2]-(E[X])^2$.")),
        ("steps", List(&[
            Text("Dùng $E[X]=1{,}1$, nên $(E[X])^2=1{,}21$."),
            Text("Thay vào công thức: $\\operatorname{Var}(X)=1{,}7-1{,}21=0{,}49$."),
            Text("Phương sai không âm, phù hợp."),
        ])),
        ("stepsEn", List(&[
            Text("Use $E[X]=1.1$, so $(E[X])^2=1.21$."),
            Text("Substitute: $\\operatorname{Var}(X)=1.7-1.21=0.49$."),
            Text("Variance is nonnegative, as expected."),
        ])),
    ]),
    Object(&[
        ("id", Text("pa-binomial")),
        ("prompt", Text("Nếu $X\\sim \\operatorname{Bin}(4,0{,}5)$, xác suất $P(X=2)$ là bao nhiêu?")),
        ("promptEn", Text("If $X\\sim \\operatorname{Bin}(4,0.5)$, what is $P(X=2)$?")),
        ("choices", List(&[Text("$\\dfrac{3}{8}$"), Text("$\\dfrac{1}{4}$"), Text("$\\dfrac{1}{2}$"), Text("$\\dfrac{1}{16}$")])),
        ("choicesEn", List(&[Text("$\\dfrac{3}{8}$"), Text("$\\dfrac{1}{4}$"), Text("$\\dfrac{1}{2}$"), Text("$\\dfrac{1}{16}$")])),
        ("answer", Int(0)),
        ("hint", Text("$P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}$.")),
        ("hintEn", Text("$P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}$.")),
        ("steps", List(&[
            Text("Tính $\\binom{4}{2}=6$."),
            Text("Tính xác suất: $6\\cdot(0{,}5)^2\\cdot(0{,}5)^2=6\\cdot(0{,}5)^4=6/16$."),
            Text("Rút gọn: $6/16=3/8$."),
        ])),
        ("stepsEn", List(&[
            Text("Compute $\\binom{4}{2}=6$."),
            Text("Compute probability: $6\\cdot(0.5)^2\\cdot(0.5)^2=6\\cdot(0.5)^4=6/16$."),
            Text("Simplify: $6/16=3/8$."),
        ])),
    ]),
    Object(&[
        ("id", Text("pa-normal")),
        ("prompt", Text("Với $X\\sim N(10,4)$, giá trị chuẩn hóa $Z$ của $x=14$ là bao nhiêu? ($\\sigma=2$)")),
        ("promptEn", Text("For $X\\sim N(10,4)$, what is the standardized value $Z$ of $x=14$? ($\\sigma=2$)")),
        ("choices", List(&[Text("$2$"), Text("$1$"), Text("$4$"), Text("$0{,}5$")])),
        ("choicesEn", List(&[Text("$2$"), Text("$1$"), Text("$4$"), Text("$0.5$")])),
        ("answer", Int(0)),
        ("hint", Text("$Z=\\dfrac{x-\\mu}{\\sigma}$.")),
        ("hintEn", Text("$Z=\\dfrac{x-\\mu}{\\sigma}$.")),
        ("steps", List(&[
            Text("Xác định $\\mu=10$, $\\sigma=2$, $x=14$."),
            Text("Tính $Z=\\dfrac{14-10}{2}=\\dfrac{4}{2}=2$."),
            Text("Giá trị $14$ cách trung bình 2 độ lệch chuẩn."),
        ])),
        ("stepsEn", List(&[
            Text("Identify $\\mu=10$, $\\sigma=2$, $x=14$."),
            Text("Compute $Z=\\dfrac{14-10}{2}=\\dfrac{4}{2}=2$."),
            Text("The value $14$ is 2 standard deviations above the mean."),
        ])),
    ]),
    Object(&[
        ("id", Text("pa-clt")),
        ("prompt", Text("Một mẫu gồm $n$ biến độc lập, cùng phân phối, có phương sai hữu hạn và dương. Khi $n$ lớn, định lý giới hạn trung tâm cho phép dùng xấp xỉ nào?")),
        ("promptEn", Text("A sample consists of $n$ independent, identically distributed variables with finite positive variance. For large $n$, which approximation does the central limit theorem justify?")),
        ("choices", List(&[
            Text("Phân phối chuẩn cho trung bình mẫu"),
            Text("Phân phối đều cho mọi biến"),
            Text("Phân phối nhị thức cho mọi $p$"),
            Text("Phân phối Poisson cho trung bình mẫu"),
        ])),
        ("choicesEn", List(&[
            Text("A normal distribution for the sample mean"),
            Text("A uniform distribution for every variable"),
            Text("A binomial distribution for every $p$"),
            Text("A Poisson distribution for the sample mean"),
        ])),
        ("answer", Int(0)),
        ("hint", Text("CLT nói về tổng hoặc trung bình của nhiều biến độc lập cùng phân phối.")),
        ("hintEn", Text("CLT is about sums or means of many independent identically distributed variables.")),
        ("steps", List(&[
            Text("CLT: khi $n$ lớn, phân phối của trung bình mẫu gần chuẩn."),
            Text("Điều kiện thường dùng: các biến độc lập, cùng phân phối, phương sai hữu hạn."),
            Text("Do đó xấp xỉ chuẩn áp dụng cho trung bình/tổng mẫu."),
        ])),
        ("stepsEn", List(&[
            Text("CLT: for large $n$, the sample mean distribution is approximately normal."),
            Text("Common conditions: independent, identically distributed variables with finite variance."),
            Text("Thus the normal approximation applies to sample means/sums."),
        ])),
    ]),
]);
