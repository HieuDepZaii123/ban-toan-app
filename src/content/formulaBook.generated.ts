// Generated from content-rust/src/library. Run npm run content:generate.
import type { FormulaGroup } from "./formulaBook.ts";

export const formulaGroups: FormulaGroup[] = [
  {
    "title": "Đại số",
    "items": [
      {
        "name": "Delta",
        "tex": "\\Delta=b^2-4ac"
      },
      {
        "name": "Nghiệm",
        "tex": "x_{1,2}=\\frac{-b\\pm\\sqrt{\\Delta}}{2a}"
      },
      {
        "name": "Đỉnh",
        "tex": "I\\left(-\\frac{b}{2a};-\\frac{\\Delta}{4a}\\right)"
      },
      {
        "name": "Viète",
        "tex": "x_1+x_2=-\\dfrac{b}{a},\\quad x_1x_2=\\dfrac{c}{a}"
      },
      {
        "name": "Mũ và logarit",
        "tex": "a^m a^n=a^{m+n},\\quad \\log_a b=\\frac{\\log_c b}{\\log_c a}"
      },
      {
        "name": "Cấp số cộng",
        "tex": "u_n=u_1+(n-1)d,\\quad S_n=\\dfrac{n(u_1+u_n)}{2}"
      },
      {
        "name": "Cấp số nhân",
        "tex": "u_n=u_1 q^{n-1},\\quad S_n=u_1\\dfrac{1-q^n}{1-q},\\quad S=u_1/(1-q)\\ (|q|<1)"
      },
      {
        "name": "Bất đẳng thức",
        "tex": "a+b\\ge 2\\sqrt{ab},\\quad (ax+by)^2\\le(a^2+b^2)(x^2+y^2)"
      }
    ]
  },
  {
    "title": "Hằng đẳng thức và căn thức",
    "items": [
      {
        "name": "Bình phương",
        "tex": "(a\\pm b)^2=a^2\\pm 2ab+b^2"
      },
      {
        "name": "Hiệu hai bình phương",
        "tex": "a^2-b^2=(a-b)(a+b)"
      },
      {
        "name": "Lập phương",
        "tex": "(a\\pm b)^3=a^3\\pm 3a^2b+3ab^2\\pm b^3"
      },
      {
        "name": "Tổng và hiệu lập phương",
        "tex": "a^3\\pm b^3=(a\\pm b)(a^2\\mp ab+b^2)"
      },
      {
        "name": "Căn và số mũ",
        "tex": "\\sqrt[n]{a^m}=a^{m/n},\\quad \\sqrt{a^2}=|a|"
      },
      {
        "name": "Quy tắc căn",
        "tex": "\\sqrt{ab}=\\sqrt a\\sqrt b,\\quad \\sqrt{\\frac ab}=\\frac{\\sqrt a}{\\sqrt b}"
      },
      {
        "name": "Trục căn thức",
        "tex": "\\frac{1}{\\sqrt a-\\sqrt b}=\\frac{\\sqrt a+\\sqrt b}{a-b}"
      }
    ]
  },
  {
    "title": "Toán trong đời sống",
    "items": [
      {
        "name": "Lãi kép",
        "tex": "A=P(1+r)^n,\\quad n=\\frac{\\ln 2}{\\ln(1+r)}"
      },
      {
        "name": "Lãi đơn",
        "tex": "A=P(1+nr)"
      },
      {
        "name": "Pythagore",
        "tex": "d=\\sqrt{a^2+b^2}"
      },
      {
        "name": "Quãng đường",
        "tex": "s=vt,\\quad v=\\frac{s}{t}"
      },
      {
        "name": "Tỉ lệ phần trăm",
        "tex": "p\\%=\\frac{p}{100},\\quad (1+\\frac{p}{100})(1-\\frac{p}{100})"
      },
      {
        "name": "Trung bình và độ lệch",
        "tex": "\\bar x=\\frac1n\\sum x_i,\\quad s=\\sqrt{\\frac1n\\sum(x_i-\\bar x)^2}"
      }
    ]
  },
  {
    "title": "Học máy",
    "items": [
      {
        "name": "Hồi quy tuyến tính",
        "tex": "\\hat y=Xw+b\\mathbf{1},\\quad \\hat w=(X^TX)^{-1}X^Ty\\ (b=0,\\ \\det(X^TX)\\ne0)"
      },
      {
        "name": "Mất mát bình phương",
        "tex": "L=\\frac1n\\sum_{i=1}^{n}(y_i-\\hat y_i)^2"
      },
      {
        "name": "Giảm gradient",
        "tex": "w\\leftarrow w-\\eta\\nabla L(w)"
      },
      {
        "name": "Sigmoid",
        "tex": "\\sigma(z)=\\frac1{1+e^{-z}}"
      },
      {
        "name": "Softmax",
        "tex": "p_i=\\frac{e^{z_i}}{\\sum_j e^{z_j}}"
      },
      {
        "name": "Entropy chéo",
        "tex": "H=-\\sum_i y_i\\log p_i"
      },
      {
        "name": "Cosin",
        "tex": "\\cos(u,v)=\\frac{u\\cdot v}{\\|u\\|\\,\\|v\\|},\\quad u,v\\ne0"
      }
    ]
  },
  {
    "title": "Lượng giác",
    "items": [
      {
        "name": "Cơ bản",
        "tex": "\\sin^2 x+\\cos^2 x=1,\\quad 1+\\tan^2 x=\\dfrac{1}{\\cos^2 x}"
      },
      {
        "name": "Cộng",
        "tex": "\\sin(a\\pm b)=\\sin a\\cos b\\pm\\cos a\\sin b"
      },
      {
        "name": "Nhân đôi",
        "tex": "\\sin 2a=2\\sin a\\cos a,\\quad \\cos 2a=2\\cos^2 a-1"
      },
      {
        "name": "Phương trình",
        "tex": "\\cos x=\\cos\\alpha\\Leftrightarrow x=\\pm\\alpha+k2\\pi"
      }
    ]
  },
  {
    "title": "Giải tích",
    "items": [
      {
        "name": "Đạo hàm",
        "tex": "(x^n)'=nx^{n-1},\\quad (e^x)'=e^x,\\quad (\\ln x)'=\\dfrac{1}{x},\\quad (uv)'=u'v+uv'"
      },
      {
        "name": "Tiếp tuyến",
        "tex": "y=f'(x_0)(x-x_0)+f(x_0)"
      },
      {
        "name": "Giới hạn",
        "tex": "\\lim_{x\\to 0}\\dfrac{\\sin x}{x}=1,\\quad \\lim_{x\\to\\infty}\\left(1+\\dfrac{1}{x}\\right)^x=e"
      },
      {
        "name": "Nguyên hàm",
        "tex": "\\int x^n\\,dx=\\dfrac{x^{n+1}}{n+1}+C,\\quad \\int\\dfrac{dx}{x}=\\ln|x|+C"
      },
      {
        "name": "Tích phân",
        "tex": "\\int_a^b f(x)\\,dx=F(b)-F(a),\\quad \\int u\\,dv=uv-\\int v\\,du"
      },
      {
        "name": "Diện tích",
        "tex": "S=\\int_a^b|f-g|\\,dx,\\quad V=\\pi\\int_a^b f^2(x)\\,dx"
      }
    ]
  },
  {
    "title": "Hình học",
    "items": [
      {
        "name": "Tam giác",
        "tex": "S=\\dfrac{1}{2}ah=\\dfrac{1}{2}ab\\sin C,\\quad a^2=b^2+c^2-2bc\\cos A"
      },
      {
        "name": "Khối đa diện",
        "nameEn": "Polyhedra",
        "note": "V₁ là thể tích khối chóp và V₂ là thể tích khối lăng trụ có diện tích đáy S, chiều cao h. V₃ là thể tích khối tứ diện đều cạnh a.",
        "noteEn": "V₁ is the volume of a pyramid and V₂ that of a prism with base area S and height h. V₃ is the volume of a regular tetrahedron with edge length a.",
        "tex": "V_1=\\dfrac{1}{3}Sh,\\quad V_2=Sh,\\quad V_3=\\dfrac{a^3\\sqrt{2}}{12}"
      },
      {
        "name": "Khối tròn xoay",
        "nameEn": "Solids of revolution",
        "note": "V₁ là thể tích khối trụ và V₂ là thể tích khối nón có bán kính đáy r, chiều cao h. V₃ là thể tích khối cầu bán kính r.",
        "noteEn": "V₁ is the volume of a cylinder and V₂ that of a cone with base radius r and height h. V₃ is the volume of a sphere of radius r.",
        "tex": "V_1=\\pi r^2 h,\\quad V_2=\\dfrac{1}{3}\\pi r^2 h,\\quad V_3=\\dfrac{4}{3}\\pi r^3"
      },
      {
        "name": "Vectơ",
        "tex": "\\vec u\\cdot\\vec v=x_1x_2+y_1y_2+z_1z_2"
      },
      {
        "name": "Oxyz",
        "tex": "d=\\dfrac{|ax_0+by_0+cz_0+d|}{\\sqrt{a^2+b^2+c^2}}"
      }
    ]
  },
  {
    "title": "Tổ hợp và xác suất",
    "items": [
      {
        "name": "Đếm",
        "tex": "P_n=n!,\\quad A_n^k=\\dfrac{n!}{(n-k)!},\\quad C_n^k=\\dfrac{n!}{k!(n-k)!}"
      },
      {
        "name": "Nhị thức",
        "tex": "(a+b)^n=\\sum_{k=0}^{n} C_n^k a^{n-k}b^k"
      },
      {
        "name": "Xác suất",
        "tex": "P(A)=\\dfrac{n(A)}{n(\\Omega)},\\quad P(\\bar A)=1-P(A)"
      },
      {
        "name": "Bayes",
        "tex": "P(A|B)=\\dfrac{P(AB)}{P(B)}"
      }
    ]
  }
];
