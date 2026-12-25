"""Independent exact solution-set check. Input is an internal numeric record."""
import json
import sys
import sympy as sp

x = sp.Symbol("x", real=True)


def line(pair):
    a, b = map(int, pair)
    return a*x + b


def root(z):
    p, q, d, r = (int(z[k]) for k in ("p", "q", "D", "r"))
    return sp.simplify((p + q*sp.sqrt(d))/r)


def check(data):
    eq = data["eq"]
    left = int(eq["square"])*x**2 + line(eq["left"])
    right = line(eq["right"])
    den = line(eq["denominator"])
    domain = sp.S.Reals
    if eq["kind"] == "fraction":
        # Preserve holes even when polynomial cancellation is possible.
        domain -= sp.solveset(den, x, domain=domain)
        residual = left - den*right
    else:
        domain = sp.solveset(right >= 0, x, domain=domain)
        residual = left-right**2 if eq["kind"] == "sqrt" else (left-right)*(left+right)
    expected = sp.solveset(residual, x, domain=domain)
    if expected.has(sp.ConditionSet):
        return "unavailable"
    rows = data["solutions"]
    actual = domain if rows == "domain" else sp.FiniteSet(*(root(z) for z in rows))
    return "match" if expected == actual else "mismatch"


# Restricted polynomial grammar. Only integer arithmetic and the symbols x,y.
# No eval, sympify or Python code generation from learner input.
import ast
import re

y = sp.Symbol("y", real=True)


def poly(text):
    if not re.fullmatch(r"[xy0-9()+*^-]{1,96}", text) or "**" in text or re.search(r"\d{6}", text):
        raise ValueError
    text = re.sub(r"(?<=[0-9xy)])(?=[xy(])", "*", text.replace("^", "**"))
    tree = ast.parse(text, mode="eval")
    if sum(1 for _ in ast.walk(tree)) > 90:
        raise ValueError

    def visit(node):
        if isinstance(node, ast.Name):
            return {"x": x, "y": y}[node.id]
        if isinstance(node, ast.Constant) and type(node.value) is int:
            return sp.Integer(node.value)
        if isinstance(node, ast.UnaryOp) and isinstance(node.op, (ast.UAdd, ast.USub)):
            a = visit(node.operand)
            return a if isinstance(node.op, ast.UAdd) else -a
        if not isinstance(node, ast.BinOp):
            raise ValueError
        a = visit(node.left)
        if isinstance(node.op, ast.Pow):
            if not isinstance(node.right, ast.Constant) or not 1 <= node.right.value <= 8:
                raise ValueError
            result = a**node.right.value
        else:
            b = visit(node.right)
            result = {ast.Add: lambda: a+b, ast.Sub: lambda: a-b, ast.Mult: lambda: a*b}[type(node.op)]()
        p = sp.Poly(result, x, y)
        if p.total_degree() > 8 or any(abs(k) > 10**10 for k in p.coeffs()):
            raise ValueError
        return p.as_expr()

    return visit(tree.body)


def relation(text):
    a, op, b = re.split(r"(>=|<=|=|<|>)", text)
    return sp.expand(poly(a)-poly(b)), op


def system(parts, t):
    equations = [relation(part) for part in parts]
    if any(op != "=" or sp.Poly(p,x,y).total_degree() > 2 for p,op in equations):
        return
    a,b = [p for p,_ in equations]
    if not (a.has(y) or b.has(y)):
        return
    # A linear combination or Groebner elimination can reveal a linear variable.
    for u,v in [(y,x),(x,y)]:
        basis = sp.groebner([a,b],u,v,order="lex")
        if not basis.is_zero_dimensional:
            continue
        linear = next((g for g in basis if g.diff(u).is_number and g.diff(u)!=0),None)
        single = next((g for g in basis if not g.has(u)),None)
        if linear is None or single is None:
            continue
        sub = -linear.subs(u,0)/linear.diff(u)
        pairs = []
        for z in sp.real_roots(single,radicals=True):
            point = {u:sp.simplify(sub.subs(v,z)),v:z}
            if any(sp.simplify(p.subs(point)) != 0 for p in (a,b)):
                return
            if (point[x],point[y]) not in pairs:
                pairs.append((point[x],point[y]))
        return (t("Khử ẩn bằng cơ sở Gröbner, hệ tương đương với","Elimination via a Gröbner basis gives")+
                " $"+str(u)+"="+sp.latex(sub)+",\\quad "+sp.latex(sp.factor(single))+"=0$.\n"+
                t("Giải trên ℝ, thế ngược và thử lại cả hai phương trình.","Solve over the reals, substitute back and check both equations.")+
                "\n$(x,y)\\in "+sp.latex(sp.FiniteSet(*pairs))+"$.")


def advanced(data):
    def t(vi,en):
        return en if data["en"] else vi
    parts = data["expression"].split(";")
    if len(parts)==2 and not data["proof"]:
        return system(parts,t)
    if len(parts)!=1:
        return
    p,op = relation(parts[0])
    tex = sp.latex(sp.factor(p))
    if data["proof"]:
        start = t("Trên tập số thực, lấy vế trái trừ vế phải và khai triển","Over the reals, subtract and expand")
        start += " $P="+sp.latex(p)+"="+tex+"$.\n"
        if op == "=":
            if p == 0:
                return start+t("Mọi hệ số đều bằng 0 nên đẳng thức đúng với mọi giá trị của biến.","All coefficients vanish, proving the identity.")
            # Degree <= 8: the integer grid 0..8 in each variable contains a witness.
            for i in range(9):
                for j in range(9):
                    value = p.subs({x:i,y:j})
                    if value != 0:
                        return start+t("Phản ví dụ","Counterexample")+" $x="+str(i)+", y="+str(j)+", P="+str(value)+"\\ne0$."
        if p.has(y):
            # Complete the square in x, then in y, on all of R².
            q = sp.expand(p if op.startswith(">") else -p)
            if sp.Poly(q,x,y).total_degree() > 2:
                return
            squares = []
            for v in (x,y):
                a = q.coeff(v,2)
                if a > 0:
                    term = v + q.coeff(v,1)/(2*a)
                    squares.append(sp.latex(a)+"\\left("+sp.latex(term)+"\\right)^2")
                    q = sp.expand(q-a*term**2)
                elif q.has(v):
                    return
            if q < 0 or (q == 0 and len(op)==1):
                return
            label = "P" if op.startswith(">") else "-P"
            return start+t("Hoàn thành bình phương","Complete the squares")+" $"+label+"="+"+".join(squares+[sp.latex(q)])+"$. "+t("Các bình phương không âm nên bất đẳng thức đúng.","The squares are nonnegative, proving the claim.")
        bad = {">=":p<0,"<=":p>0,">":p<=0,"<":p>=0}[op]
        invalid = sp.solveset(bad,x,domain=sp.S.Reals)
        if invalid.has(sp.ConditionSet):
            return
        if invalid == sp.S.EmptySet:
            if p.has(x):
                roots = sp.real_roots(p, multiple=False, radicals=False)
                if any(m % 2 for _,m in roots):
                    return
                start += t("Hệ số cao nhất","Leading coefficient")+" $"+sp.latex(sp.LC(p,x))+"$. "
                start += (t("Mọi nghiệm thực đều có bội chẵn nên đa thức không đổi dấu.","Every real root has even multiplicity, so the sign does not change.") if roots else t("Đa thức liên tục và không có nghiệm thực nên không đổi dấu.","The polynomial is continuous and has no real zero, so its sign is constant."))+"\n"
            return start+t("Xét dấu các thừa số, tập vi phạm","Checking signs, the violating set") + " $\\{x\\in\\mathbb R:"+sp.latex(bad)+"\\}=\\varnothing$. "+t("Bất đẳng thức đúng.","The inequality holds.")
        return start+t("Bất đẳng thức sai trên tập","The inequality fails on")+" $"+sp.latex(invalid)+"$."
    if op != "=" or p.has(y) or sp.degree(p,x)<3:
        return
    roots = sp.real_roots(p,radicals=False)
    values = []
    for r in roots:
        if r in values:
            continue
        if r.has(sp.CRootOf):
            divisor = r.poly.as_expr() if isinstance(r,sp.CRootOf) else sp.minpoly(r,x)
            if sp.rem(p,divisor,x)!=0:
                return
        elif p.subs(x,r)!=0:
            return
        values.append(r)
    intro = t("Chuyển vế và phân tích trên ℚ","Rearrange and factor over the rationals")+" $"+tex+"=0$.\n"
    if not values:
        return intro+t("Không có nghiệm thực.","No real roots.")
    approx = any(r.has(sp.CRootOf) for r in values)
    result = intro+t("Số nghiệm thực phân biệt","Distinct real roots")+f" {len(values)}.\n"
    if approx:
        result += t("Cô lập nghiệm thực rồi làm tròn đến 10 chữ số có nghĩa.","Isolate real roots and round to 10 significant digits.")+"\n"
    return result + "\n".join("$x_{"+str(i+1)+"}"+("\\approx "+sp.latex(r.evalf(10)) if r.has(sp.CRootOf) else "="+sp.latex(r))+"$" for i,r in enumerate(values))


def run(data):
    try:
        if "eq" in data:
            return check(data)
        answer = advanced(data)
        return json.dumps(answer if answer and len(answer)<2400 else None)
    except (ValueError, KeyError, TypeError, SyntaxError, NotImplementedError, sp.PolynomialError):
        return "unavailable"


if __name__ == "__main__" and "payload" not in globals():
    print(run(json.load(sys.stdin)))
