"""Kiểm đáp số của mọi câu trong thư viện đề thi. Nhận JSON trên stdin: [{where, expr, expect}] và [{where, value, tolerance, expects}]."""
import json
import re
import sys

import sympy as sp


def as_solution_set(obj):
    """Như dang_sympy.py: hệ điều kiện And/Or đổi thành tập nghiệm để so."""
    if isinstance(obj, sp.And):
        acc = None
        for arg in obj.args:
            piece = as_solution_set(arg)
            acc = piece if acc is None else acc.intersect(piece)
        return acc
    if isinstance(obj, sp.Or):
        acc = sp.EmptySet
        for arg in obj.args:
            acc = acc.union(as_solution_set(arg))
        return acc
    if getattr(obj, "is_Relational", False):
        return obj.as_set()
    return obj


def same(expr, expect) -> bool:
    if isinstance(expr, sp.MatrixBase) or isinstance(expect, sp.MatrixBase):
        try:
            return expr.shape == expect.shape and all(sp.simplify(a - b) == 0 for a, b in zip(expr, expect))
        except Exception:
            return False
    if expr == expect:
        return True
    try:
        if sp.simplify(expr - expect) == 0:
            return True
    except Exception:
        pass
    try:
        diff = complex(sp.N(expr - expect, 30))
        return abs(diff) < 1e-9
    except Exception:
        pass
    try:
        return as_solution_set(expr) == as_solution_set(expect)
    except Exception:
        return False


def main() -> None:
    data = json.load(sys.stdin)
    fails = []
    for row in data["checks"]:
        try:
            expr = sp.sympify(row["expr"])
            expect = sp.sympify(row["expect"])
        except Exception as error:  # noqa: BLE001
            fails.append(f"{row['where']}: không đọc được {row['expr']} = {row['expect']} ({error})")
            continue
        if not same(expr, expect):
            fails.append(f"{row['where']}: {row['expr']} != {row['expect']} ({expr} vs {expect})")
    for row in data["values"]:
        tolerance = max(float(row.get("tolerance") or 0), 1e-9)
        hit = False
        for text in row["expects"]:
            try:
                value = complex(sp.N(sp.sympify(text), 30))
            except Exception:
                continue
            if abs(value.imag) < 1e-12 and abs(value.real - row["value"]) <= tolerance + 1e-12:
                hit = True
                break
        # Đáp số là một số được chọn ra (số chia hết cho 5, số năm ít nhất...) thì phép kiểm nêu chính số đó,
        # hoặc đề liệt kê số đó trong các số để chọn và phép kiểm xác nhận tính chất của nó.
        if not hit:
            for text in [*row.get("exprs", []), row.get("prompt") or ""]:
                if any(abs(float(atom) - row["value"]) <= tolerance for atom in re.findall(r"-?\d+(?:\.\d+)?", text)):
                    hit = True
                    break
        if not hit:
            fails.append(f"{row['where']}: đáp số {row['value']} không khớp phép kiểm nào {row['expects']}")
    if fails:
        print("\n".join(fails), file=sys.stderr)
        sys.exit(1)
    print(f"exams sympy ok: {len(data['checks'])} phép kiểm, {len(data['values'])} đáp số")


if __name__ == "__main__":
    main()
