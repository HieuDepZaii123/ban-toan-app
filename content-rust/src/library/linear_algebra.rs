use super::{Node, Node::*};

pub(super) static LINEARALGEBRALESSON: Node = Object(&[
    ("basic", List(&[
        Object(&[
            ("k", Text("mo")),
            ("vi", Text("Đại số tuyến tính nghiên cứu vectơ, ma trận và các ánh xạ tuyến tính giữa các không gian.")),
            ("en", Text("Linear algebra studies vectors, matrices and linear maps between spaces.")),
        ]),
        Object(&[
            ("k", Text("dinh")),
            ("vi", Text("Ma trận $A\\in\\mathbb{R}^{m\\times n}$ biểu diễn một ánh xạ tuyến tính. Định thức $\\det(A)$ của ma trận vuông cho biết $A$ có khả nghịch hay không.")),
            ("en", Text("A matrix $A\\in\\mathbb{R}^{m\\times n}$ represents a linear map. The determinant $\\det(A)$ of a square matrix tells whether $A$ is invertible.")),
        ]),
        Object(&[
            ("k", Text("vd")),
            ("vi", Text("Với $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$, $\\det(A)=1\\cdot4-2\\cdot3=-2\\neq0$ nên $A$ khả nghịch.")),
            ("en", Text("For $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$, $\\det(A)=1\\cdot4-2\\cdot3=-2\\neq0$, so $A$ is invertible.")),
        ]),
    ])),
    ("exam", List(&[
        Object(&[
            ("k", Text("dinh")),
            ("vi", Text("Hệ $Ax=b$ có nghiệm duy nhất khi $\\det(A)\\neq0$; vô nghiệm hoặc vô số nghiệm khi $\\det(A)=0$ tùy hạng của ma trận bổ sung.")),
            ("en", Text("The system $Ax=b$ has a unique solution when $\\det(A)\\neq0$; it has no or infinitely many solutions when $\\det(A)=0$, depending on the augmented rank.")),
        ]),
        Object(&[
            ("k", Text("vd")),
            ("vi", Text("Giải hệ $\\begin{cases}x+y=3\\\\2x-y=0\\end{cases}$. Cộng hai phương trình được $3x=3$, suy ra $x=1,y=2$.")),
            ("en", Text("Solve $\\begin{cases}x+y=3\\\\2x-y=0\\end{cases}$. Adding gives $3x=3$, so $x=1,y=2$.")),
        ]),
        Object(&[
            ("k", Text("loi")),
            ("vi", Text("$\\det(A)=0$ không có nghĩa hệ vô nghiệm. Cần so hạng của $A$ và ma trận bổ sung $[A|b]$.")),
            ("en", Text("$\\det(A)=0$ does not mean no solution. Compare the ranks of $A$ and the augmented matrix $[A|b]$.")),
        ]),
        Object(&[
            ("k", Text("kiem")),
            ("vi", Text("Thay nghiệm vào mọi phương trình gốc để kiểm tra.")),
            ("en", Text("Substitute the solution into every original equation to verify.")),
        ]),
    ])),
]);

pub(super) static LINEARALGEBRAQUESTIONS: Node = List(&[
    Object(&[
        ("id", Text("la-det-2x2")),
        ("prompt", Text("Tính định thức của $A=\\begin{pmatrix}2&1\\\\5&3\\end{pmatrix}$.")),
        ("promptEn", Text("Compute the determinant of $A=\\begin{pmatrix}2&1\\\\5&3\\end{pmatrix}$.")),
        ("choices", List(&[Text("$1$"), Text("$-1$"), Text("$11$"), Text("$0$")])),
        ("choicesEn", List(&[Text("$1$"), Text("$-1$"), Text("$11$"), Text("$0$")])),
        ("answer", Int(0)),
        ("hint", Text("$\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc$.")),
        ("hintEn", Text("$\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc$.")),
        ("steps", List(&[
            Text("Áp dụng công thức: $\\det(A)=2\\cdot3-1\\cdot5$."),
            Text("Tính: $6-5=1$."),
            Text("Vì $\\det(A)\\neq0$, ma trận $A$ khả nghịch."),
        ])),
        ("stepsEn", List(&[
            Text("Apply the formula: $\\det(A)=2\\cdot3-1\\cdot5$."),
            Text("Compute: $6-5=1$."),
            Text("Since $\\det(A)\\neq0$, matrix $A$ is invertible."),
        ])),
    ]),
    Object(&[
        ("id", Text("la-system-unique")),
        ("prompt", Text("Hệ $\\begin{cases}x+y=4\\\\x-y=2\\end{cases}$ có nghiệm là gì?")),
        ("promptEn", Text("What is the solution of $\\begin{cases}x+y=4\\\\x-y=2\\end{cases}$?")),
        ("choices", List(&[Text("$(3;1)$"), Text("$(1;3)$"), Text("$(2;2)$"), Text("$(4;0)$")])),
        ("choicesEn", List(&[Text("$(3,1)$"), Text("$(1,3)$"), Text("$(2,2)$"), Text("$(4,0)$")])),
        ("answer", Int(0)),
        ("hint", Text("Cộng hai phương trình để khử $y$.")),
        ("hintEn", Text("Add the two equations to eliminate $y$.")),
        ("steps", List(&[
            Text("Cộng: $(x+y)+(x-y)=4+2$, suy ra $2x=6$, $x=3$."),
            Text("Thay vào $x+y=4$: $3+y=4$, suy ra $y=1$."),
            Text("Kiểm tra: $3-1=2$, đúng phương trình thứ hai."),
        ])),
        ("stepsEn", List(&[
            Text("Add: $(x+y)+(x-y)=4+2$, so $2x=6$, $x=3$."),
            Text("Substitute into $x+y=4$: $3+y=4$, so $y=1$."),
            Text("Check: $3-1=2$, which matches the second equation."),
        ])),
    ]),
    Object(&[
        ("id", Text("la-matrix-mul")),
        ("prompt", Text("Cho $A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}$ và $B=\\begin{pmatrix}2&0\\\\1&3\\end{pmatrix}$. Phần tử hàng 1, cột 1 của $AB$ là gì?")),
        ("promptEn", Text("Let $A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}$ and $B=\\begin{pmatrix}2&0\\\\1&3\\end{pmatrix}$. What is entry $(1,1)$ of $AB$?")),
        ("choices", List(&[Text("$4$"), Text("$2$"), Text("$6$"), Text("$0$")])),
        ("choicesEn", List(&[Text("$4$"), Text("$2$"), Text("$6$"), Text("$0$")])),
        ("answer", Int(0)),
        ("hint", Text("Phần tử $(1,1)$ là tích vô hướng hàng 1 của $A$ với cột 1 của $B$.")),
        ("hintEn", Text("Entry $(1,1)$ is the dot product of row 1 of $A$ with column 1 of $B$.")),
        ("steps", List(&[
            Text("Hàng 1 của $A$ là $(1,2)$, cột 1 của $B$ là $(2,1)^T$."),
            Text("Tính: $1\\cdot2+2\\cdot1=4$."),
            Text("Vậy phần tử hàng 1, cột 1 của $AB$ là $4$."),
        ])),
        ("stepsEn", List(&[
            Text("Row 1 of $A$ is $(1,2)$, column 1 of $B$ is $(2,1)^T$."),
            Text("Compute: $1\\cdot2+2\\cdot1=4$."),
            Text("Thus entry $(1,1)$ of $AB$ is $4$."),
        ])),
    ]),
    Object(&[
        ("id", Text("la-independence")),
        ("prompt", Text("Hai vectơ $(1,2)$ và $(2,4)$ trong $\\mathbb{R}^2$ có độc lập tuyến tính không?")),
        ("promptEn", Text("Are the vectors $(1,2)$ and $(2,4)$ in $\\mathbb{R}^2$ linearly independent?")),
        ("choices", List(&[
            Text("Không, vì $(2,4)=2(1,2)$"),
            Text("Có, vì hai vectơ khác nhau"),
            Text("Có, vì cả hai khác vectơ không"),
            Text("Không, vì chúng vuông góc"),
        ])),
        ("choicesEn", List(&[
            Text("No, because $(2,4)=2(1,2)$"),
            Text("Yes, because they are different vectors"),
            Text("Yes, because both are nonzero"),
            Text("No, because they are orthogonal"),
        ])),
        ("answer", Int(0)),
        ("hint", Text("Kiểm tra xem một vectơ có là bội vô hướng của vectơ kia không.")),
        ("hintEn", Text("Check whether one vector is a scalar multiple of the other.")),
        ("steps", List(&[
            Text("Quan sát: $(2,4)=2\\cdot(1,2)$."),
            Text("Tồn tại tổ hợp tuyến tính không tầm thường cho vectơ không."),
            Text("Vậy hai vectơ phụ thuộc tuyến tính."),
        ])),
        ("stepsEn", List(&[
            Text("Observe: $(2,4)=2\\cdot(1,2)$."),
            Text("There is a nontrivial linear combination giving the zero vector."),
            Text("Therefore the vectors are linearly dependent."),
        ])),
    ]),
    Object(&[
        ("id", Text("la-eigenvalue")),
        ("prompt", Text("Cho $A=\\begin{pmatrix}3&0\\\\0&5\\end{pmatrix}$. Giá trị riêng của $A$ là gì?")),
        ("promptEn", Text("Let $A=\\begin{pmatrix}3&0\\\\0&5\\end{pmatrix}$. What are the eigenvalues of $A$?")),
        ("choices", List(&[Text("$3$ và $5$"), Text("$0$ và $8$"), Text("$15$ và $1$"), Text("$-3$ và $-5$")])),
        ("choicesEn", List(&[Text("$3$ and $5$"), Text("$0$ and $8$"), Text("$15$ and $1$"), Text("$-3$ and $-5$")])),
        ("answer", Int(0)),
        ("hint", Text("Với ma trận đường chéo, các phần tử trên đường chéo chính là giá trị riêng.")),
        ("hintEn", Text("For a diagonal matrix, the diagonal entries are the eigenvalues.")),
        ("steps", List(&[
            Text("Ma trận $A$ là ma trận đường chéo."),
            Text("Giá trị riêng là nghiệm của $\\det(A-\\lambda I)=(3-\\lambda)(5-\\lambda)=0$."),
            Text("Suy ra $\\lambda=3$ hoặc $\\lambda=5$."),
        ])),
        ("stepsEn", List(&[
            Text("Matrix $A$ is diagonal."),
            Text("Eigenvalues solve $\\det(A-\\lambda I)=(3-\\lambda)(5-\\lambda)=0$."),
            Text("Thus $\\lambda=3$ or $\\lambda=5$."),
        ])),
    ]),
]);
