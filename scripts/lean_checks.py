"""Chuyển các phép kiểm SymPy dạng số học sang Lean 4 (lõi, không Mathlib) và chứng minh.

Đầu vào (stdin): JSON danh sách {expr, expect, where}. Hỗ trợ: số nguyên, Rational, Integer,
+ − × ÷, lũy thừa số mũ nguyên không âm, biến một chữ cái (lượng từ với mọi số hữu tỉ),
expand(...), và vectơ Matrix([...]) một chiều. Biểu thức số nguyên không có biến còn được dùng
Mod(a, n) với n là số dương, igcd(a, b) và lũy thừa số mũ lớn (đến 10000), kiểm trên Int. Phép chia cho biểu thức chứa biến, số thực dấu phẩy,
hàm siêu việt, tích phân, giới hạn... được bỏ qua và để SymPy kiểm.
"""
import ast, json, os, re, subprocess, sys, tempfile

class Unsupported(Exception):
    pass

def has_var(node):
    return any(isinstance(n, ast.Name) for n in ast.walk(node))

def tr(node, vars_):
    """Trả về danh sách chuỗi Lean: một phần tử cho số, n phần tử cho vectơ n chiều."""
    if isinstance(node, ast.Constant):
        if isinstance(node.value, bool) or not isinstance(node.value, int):
            raise Unsupported("số không nguyên")
        return [f"({node.value}:Rat)"]
    if isinstance(node, ast.Name):
        if not re.fullmatch(r"[a-zA-Z]", node.id) or node.id in ("E", "I", "N", "S", "O", "Q"):
            raise Unsupported(f"tên {node.id}")
        vars_.add(node.id)
        return [node.id]
    if isinstance(node, ast.UnaryOp):
        v = tr(node.operand, vars_)
        if isinstance(node.op, ast.USub):
            return [f"(-{x})" for x in v]
        if isinstance(node.op, ast.UAdd):
            return v
        raise Unsupported("toán tử một ngôi")
    if isinstance(node, ast.BinOp):
        if isinstance(node.op, ast.Pow):
            if not (isinstance(node.right, ast.Constant) and isinstance(node.right.value, int) and 0 <= node.right.value <= 64):
                raise Unsupported("số mũ")
            b = tr(node.left, vars_)
            if len(b) != 1:
                raise Unsupported("lũy thừa vectơ")
            return [f"({b[0]})^{node.right.value}"]
        a, b = tr(node.left, vars_), tr(node.right, vars_)
        if isinstance(node.op, (ast.Add, ast.Sub)):
            if len(a) != len(b):
                raise Unsupported("cộng khác chiều")
            op = "+" if isinstance(node.op, ast.Add) else "-"
            return [f"({x} {op} {y})" for x, y in zip(a, b)]
        if isinstance(node.op, ast.Mult):
            if len(a) == 1:
                return [f"({a[0]} * {y})" for y in b]
            if len(b) == 1:
                return [f"({x} * {b[0]})" for x in a]
            raise Unsupported("nhân hai vectơ")
        if isinstance(node.op, ast.Div):
            if len(b) != 1 or has_var(node.right):
                raise Unsupported("chia cho biểu thức có biến")
            return [f"({x} / {b[0]})" for x in a]
        raise Unsupported("toán tử")
    if isinstance(node, ast.Call) and isinstance(node.func, ast.Name):
        f, args = node.func.id, node.args
        if node.keywords:
            raise Unsupported("tham số tên")
        if f == "Rational" and len(args) == 2:
            p, q = tr(args[0], vars_), tr(args[1], vars_)
            if len(p) != 1 or len(q) != 1 or has_var(args[1]):
                raise Unsupported("Rational")
            return [f"({p[0]} / {q[0]})"]
        if f in ("Integer", "expand", "S") and len(args) == 1:
            return tr(args[0], vars_)
        if f == "Matrix" and len(args) == 1 and isinstance(args[0], ast.List):
            out = []
            for e in args[0].elts:
                if isinstance(e, ast.List):
                    raise Unsupported("ma trận hai chiều")
                v = tr(e, vars_)
                if len(v) != 1:
                    raise Unsupported("vectơ lồng")
                out += v
            return out
        raise Unsupported(f"hàm {f}")
    raise Unsupported(type(node).__name__)

def tri(node):
    """Dịch biểu thức số nguyên không biến sang Int của Lean: + − ×, lũy thừa, Mod, igcd."""
    if isinstance(node, ast.Constant) and isinstance(node.value, int) and not isinstance(node.value, bool):
        return f"({node.value}:Int)"
    if isinstance(node, ast.UnaryOp) and isinstance(node.op, (ast.USub, ast.UAdd)):
        v = tri(node.operand)
        return f"(-{v})" if isinstance(node.op, ast.USub) else v
    if isinstance(node, ast.BinOp):
        if isinstance(node.op, ast.Pow):
            if not (isinstance(node.right, ast.Constant) and isinstance(node.right.value, int) and 0 <= node.right.value <= 10000):
                raise Unsupported("số mũ")
            return f"({tri(node.left)})^{node.right.value}"
        ops = {ast.Add: "+", ast.Sub: "-", ast.Mult: "*"}
        for k, op in ops.items():
            if isinstance(node.op, k):
                return f"({tri(node.left)} {op} {tri(node.right)})"
        raise Unsupported("toán tử")
    if isinstance(node, ast.Call) and isinstance(node.func, ast.Name) and not node.keywords:
        f, args = node.func.id, node.args
        if f in ("Integer", "S") and len(args) == 1:
            return tri(args[0])
        if f == "Mod" and len(args) == 2:
            n = args[1]
            if not (isinstance(n, ast.Constant) and isinstance(n.value, int) and n.value > 0):
                raise Unsupported("mô-đun")
            return f"({tri(args[0])} % {tri(n)})"
        if f == "igcd" and len(args) == 2:
            return f"((Int.gcd {tri(args[0])} {tri(args[1])} : Nat) : Int)"
    raise Unsupported("ngoài số nguyên")

def translate(expr, expect):
    try:
        return translate_rat(expr, expect)
    except Unsupported:
        a, b = ast.parse(expr, mode="eval").body, ast.parse(expect, mode="eval").body
        return f"example : {tri(a)} = {tri(b)} := by native_decide"

def translate_rat(expr, expect):
    vars_ = set()
    a = tr(ast.parse(expr, mode="eval").body, vars_)
    b = tr(ast.parse(expect, mode="eval").body, vars_)
    if len(a) != len(b):
        raise Unsupported("khác chiều")
    goal = " ∧ ".join(f"{x} = {y}" for x, y in zip(a, b))
    binder = f"({' '.join(sorted(vars_))} : Rat) " if vars_ else ""
    tactic = "grind" if vars_ else "first | grind | native_decide"
    return f"example {binder}: {goal} := by {tactic}"

def main():
    checks = json.load(sys.stdin)
    lean_bin = os.environ.get("LEAN_BIN") or os.path.join(os.environ.get("LEAN_BIN_DIR", ""), "lean") if os.environ.get("LEAN_BIN_DIR") else (os.environ.get("LEAN_BIN") or "lean")
    lines, where, skipped = ["set_option maxRecDepth 100000", ""], {}, 0
    for c in checks:
        try:
            code = translate(c["expr"], c["expect"])
        except (Unsupported, SyntaxError, RecursionError):
            skipped += 1
            continue
        where[len(lines) + 1] = c
        lines.append(code)
    proved = len(where)
    with tempfile.NamedTemporaryFile("w", suffix=".lean", delete=False, encoding="utf-8") as fh:
        fh.write("\n".join(lines) + "\n")
        path = fh.name
    run = subprocess.run([lean_bin, "-DwarningAsError=true", path], capture_output=True, text=True, timeout=1800)
    failed = sorted({int(m.group(1)) for m in re.finditer(rf"{re.escape(path)}:(\d+):\d+: error", run.stdout + run.stderr)})
    os.unlink(path)
    for line in failed:
        c = where.get(line)
        print(f"Lean không chứng minh được: {c and c.get('where')}: {c and c['expr']} = {c and c['expect']}" if c else f"lỗi Lean ở dòng {line}")
    if run.returncode != 0 and not failed:
        print(run.stdout[-2000:], run.stderr[-2000:])
        sys.exit(1)
    if failed:
        sys.exit(1)
    print(f"lean ok: {proved} phép kiểm số học được Lean chứng minh, {skipped} phép kiểm ngoài phạm vi để SymPy kiểm")

if __name__ == "__main__":
    main()
