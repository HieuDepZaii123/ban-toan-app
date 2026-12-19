use super::{Node, Node::*};

pub(super) static FORMULAGROUPS: Node = List(&[
    Object(&[
        ("title", Text("Đại số")),
        ("items", List(&[
            Object(&[("name", Text("Delta")), ("tex", Text("\\Delta=b^2-4ac"))]),
            Object(&[("name", Text("Nghiệm")), ("tex", Text("x_{1,2}=\\frac{-b\\pm\\sqrt{\\Delta}}{2a}"))]),
            Object(&[("name", Text("Đỉnh")), ("tex", Text("I\\left(-\\frac{b}{2a};-\\frac{\\Delta}{4a}\\right)"))]),
            Object(&[("name", Text("Viète")), ("tex", Text("x_1+x_2=-\\dfrac{b}{a},\\quad x_1x_2=\\dfrac{c}{a}"))]),
            Object(&[
                ("name", Text("Mũ và logarit")),
                ("tex", Text("a^m a^n=a^{m+n},\\quad \\log_a b=\\frac{\\log_c b}{\\log_c a}")),
            ]),
            Object(&[("name", Text("Cấp số cộng")), ("tex", Text("u_n=u_1+(n-1)d,\\quad S_n=\\dfrac{n(u_1+u_n)}{2}"))]),
            Object(&[
                ("name", Text("Cấp số nhân")),
                ("tex", Text("u_n=u_1 q^{n-1},\\quad S_n=u_1\\dfrac{1-q^n}{1-q},\\quad S=u_1/(1-q)\\ (|q|<1)")),
            ]),
            Object(&[
                ("name", Text("Bất đẳng thức")),
                ("tex", Text("a+b\\ge 2\\sqrt{ab},\\quad (ax+by)^2\\le(a^2+b^2)(x^2+y^2)")),
            ]),
        ])),
    ]),
    Object(&[
        ("title", Text("Hằng đẳng thức và căn thức")),
        ("items", List(&[
            Object(&[("name", Text("Bình phương")), ("tex", Text("(a\\pm b)^2=a^2\\pm 2ab+b^2"))]),
            Object(&[("name", Text("Hiệu hai bình phương")), ("tex", Text("a^2-b^2=(a-b)(a+b)"))]),
            Object(&[("name", Text("Lập phương")), ("tex", Text("(a\\pm b)^3=a^3\\pm 3a^2b+3ab^2\\pm b^3"))]),
            Object(&[("name", Text("Tổng và hiệu lập phương")), ("tex", Text("a^3\\pm b^3=(a\\pm b)(a^2\\mp ab+b^2)"))]),
            Object(&[("name", Text("Căn và số mũ")), ("tex", Text("\\sqrt[n]{a^m}=a^{m/n},\\quad \\sqrt{a^2}=|a|"))]),
            Object(&[
                ("name", Text("Quy tắc căn")),
                ("tex", Text("\\sqrt{ab}=\\sqrt a\\sqrt b,\\quad \\sqrt{\\frac ab}=\\frac{\\sqrt a}{\\sqrt b}")),
            ]),
            Object(&[
                ("name", Text("Trục căn thức")),
                ("tex", Text("\\frac{1}{\\sqrt a-\\sqrt b}=\\frac{\\sqrt a+\\sqrt b}{a-b}")),
            ]),
        ])),
    ]),
    Object(&[
        ("title", Text("Toán trong đời sống")),
        ("items", List(&[
            Object(&[("name", Text("Lãi kép")), ("tex", Text("A=P(1+r)^n,\\quad n=\\frac{\\ln 2}{\\ln(1+r)}"))]),
            Object(&[("name", Text("Lãi đơn")), ("tex", Text("A=P(1+nr)"))]),
            Object(&[("name", Text("Pythagore")), ("tex", Text("d=\\sqrt{a^2+b^2}"))]),
            Object(&[("name", Text("Quãng đường")), ("tex", Text("s=vt,\\quad v=\\frac{s}{t}"))]),
            Object(&[
                ("name", Text("Tỉ lệ phần trăm")),
                ("tex", Text("p\\%=\\frac{p}{100},\\quad (1+\\frac{p}{100})(1-\\frac{p}{100})")),
            ]),
            Object(&[
                ("name", Text("Trung bình và độ lệch")),
                ("tex", Text("\\bar x=\\frac1n\\sum x_i,\\quad s=\\sqrt{\\frac1n\\sum(x_i-\\bar x)^2}")),
            ]),
        ])),
    ]),
    Object(&[
        ("title", Text("Học máy")),
        ("items", List(&[
            Object(&[("name", Text("Hồi quy tuyến tính")), ("tex", Text("\\hat y=Xw+b\\mathbf{1},\\quad \\hat w=(X^TX)^{-1}X^Ty\\ (b=0,\\ \\det(X^TX)\\ne0)"))]),
            Object(&[("name", Text("Mất mát bình phương")), ("tex", Text("L=\\frac1n\\sum_{i=1}^{n}(y_i-\\hat y_i)^2"))]),
            Object(&[("name", Text("Giảm gradient")), ("tex", Text("w\\leftarrow w-\\eta\\nabla L(w)"))]),
            Object(&[("name", Text("Sigmoid")), ("tex", Text("\\sigma(z)=\\frac1{1+e^{-z}}"))]),
            Object(&[("name", Text("Softmax")), ("tex", Text("p_i=\\frac{e^{z_i}}{\\sum_j e^{z_j}}"))]),
            Object(&[("name", Text("Entropy chéo")), ("tex", Text("H=-\\sum_i y_i\\log p_i"))]),
            Object(&[("name", Text("Cosin")), ("tex", Text("\\cos(u,v)=\\frac{u\\cdot v}{\\|u\\|\\,\\|v\\|},\\quad u,v\\ne0"))]),
        ])),
    ]),
    Object(&[
        ("title", Text("Lượng giác")),
        ("items", List(&[
            Object(&[("name", Text("Cơ bản")), ("tex", Text("\\sin^2 x+\\cos^2 x=1,\\quad 1+\\tan^2 x=\\dfrac{1}{\\cos^2 x}"))]),
            Object(&[("name", Text("Cộng")), ("tex", Text("\\sin(a\\pm b)=\\sin a\\cos b\\pm\\cos a\\sin b"))]),
            Object(&[("name", Text("Nhân đôi")), ("tex", Text("\\sin 2a=2\\sin a\\cos a,\\quad \\cos 2a=2\\cos^2 a-1"))]),
            Object(&[("name", Text("Phương trình")), ("tex", Text("\\cos x=\\cos\\alpha\\Leftrightarrow x=\\pm\\alpha+k2\\pi"))]),
        ])),
    ]),
    Object(&[
        ("title", Text("Giải tích")),
        ("items", List(&[
            Object(&[
                ("name", Text("Đạo hàm")),
                ("tex", Text("(x^n)'=nx^{n-1},\\quad (e^x)'=e^x,\\quad (\\ln x)'=\\dfrac{1}{x},\\quad (uv)'=u'v+uv'")),
            ]),
            Object(&[("name", Text("Tiếp tuyến")), ("tex", Text("y=f'(x_0)(x-x_0)+f(x_0)"))]),
            Object(&[
                ("name", Text("Giới hạn")),
                ("tex", Text("\\lim_{x\\to 0}\\dfrac{\\sin x}{x}=1,\\quad \\lim_{x\\to\\infty}\\left(1+\\dfrac{1}{x}\\right)^x=e")),
            ]),
            Object(&[
                ("name", Text("Nguyên hàm")),
                ("tex", Text("\\int x^n\\,dx=\\dfrac{x^{n+1}}{n+1}+C,\\quad \\int\\dfrac{dx}{x}=\\ln|x|+C")),
            ]),
            Object(&[
                ("name", Text("Tích phân")),
                ("tex", Text("\\int_a^b f(x)\\,dx=F(b)-F(a),\\quad \\int u\\,dv=uv-\\int v\\,du")),
            ]),
            Object(&[("name", Text("Diện tích")), ("tex", Text("S=\\int_a^b|f-g|\\,dx,\\quad V=\\pi\\int_a^b f^2(x)\\,dx"))]),
        ])),
    ]),
    Object(&[
        ("title", Text("Hình học")),
        ("items", List(&[
            Object(&[
                ("name", Text("Tam giác")),
                ("tex", Text("S=\\dfrac{1}{2}ah=\\dfrac{1}{2}ab\\sin C,\\quad a^2=b^2+c^2-2bc\\cos A")),
            ]),
            Object(&[
                ("name", Text("Khối đa diện")),
                ("nameEn", Text("Polyhedra")),
                ("note", Text("V₁ là thể tích khối chóp và V₂ là thể tích khối lăng trụ có diện tích đáy S, chiều cao h. V₃ là thể tích khối tứ diện đều cạnh a.")),
                ("noteEn", Text("V₁ is the volume of a pyramid and V₂ that of a prism with base area S and height h. V₃ is the volume of a regular tetrahedron with edge length a.")),
                ("tex", Text("V_1=\\dfrac{1}{3}Sh,\\quad V_2=Sh,\\quad V_3=\\dfrac{a^3\\sqrt{2}}{12}")),
            ]),
            Object(&[
                ("name", Text("Khối tròn xoay")),
                ("nameEn", Text("Solids of revolution")),
                ("note", Text("V₁ là thể tích khối trụ và V₂ là thể tích khối nón có bán kính đáy r, chiều cao h. V₃ là thể tích khối cầu bán kính r.")),
                ("noteEn", Text("V₁ is the volume of a cylinder and V₂ that of a cone with base radius r and height h. V₃ is the volume of a sphere of radius r.")),
                ("tex", Text("V_1=\\pi r^2 h,\\quad V_2=\\dfrac{1}{3}\\pi r^2 h,\\quad V_3=\\dfrac{4}{3}\\pi r^3")),
            ]),
            Object(&[("name", Text("Vectơ")), ("tex", Text("\\vec u\\cdot\\vec v=x_1x_2+y_1y_2+z_1z_2"))]),
            Object(&[("name", Text("Oxyz")), ("tex", Text("d=\\dfrac{|ax_0+by_0+cz_0+d|}{\\sqrt{a^2+b^2+c^2}}"))]),
        ])),
    ]),
    Object(&[
        ("title", Text("Tổ hợp và xác suất")),
        ("items", List(&[
            Object(&[
                ("name", Text("Đếm")),
                ("tex", Text("P_n=n!,\\quad A_n^k=\\dfrac{n!}{(n-k)!},\\quad C_n^k=\\dfrac{n!}{k!(n-k)!}")),
            ]),
            Object(&[("name", Text("Nhị thức")), ("tex", Text("(a+b)^n=\\sum_{k=0}^{n} C_n^k a^{n-k}b^k"))]),
            Object(&[("name", Text("Xác suất")), ("tex", Text("P(A)=\\dfrac{n(A)}{n(\\Omega)},\\quad P(\\bar A)=1-P(A)"))]),
            Object(&[("name", Text("Bayes")), ("tex", Text("P(A|B)=\\dfrac{P(AB)}{P(B)}"))]),
        ])),
    ]),
]);
