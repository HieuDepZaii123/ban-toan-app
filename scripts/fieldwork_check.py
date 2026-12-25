"""Kiểm chứng các đoạn mã và dự án thực hành (Fieldwork). Nhận JSON trên stdin."""
import json
import os
import re
import sqlite3
import subprocess
import sys
import tempfile

ENV = {**os.environ, "PYTHONIOENCODING": "utf-8"}


def norm(text: str) -> str:
    return " ".join(text.split())


def run_process(args, **kwargs):
    return subprocess.run(args, capture_output=True, text=True, encoding="utf-8", timeout=30, env=ENV, **kwargs)


def numbers_in(text: str):
    values = []
    for token in re.findall(r"-?\d+(?:\.\d+)?(?:/\d+)?", text):
        if "/" in token:
            a, b = token.split("/")
            values.append(float(a) / float(b))
        else:
            values.append(float(token))
    return values


def check_project(project):
    harness = "import csv, io\nrows = list(csv.DictReader(io.StringIO(" + repr(project["csv"]) + ")))\n"
    proc = run_process([sys.executable, "-I", "-c", harness + project["python"]])
    if proc.returncode != 0:
        return "exit %d: %s" % (proc.returncode, proc.stderr.strip()[-400:])
    if not proc.stdout.strip():
        return "không in ra kết quả"
    values = numbers_in(proc.stdout)
    for check in project["checks"]:
        target = float(check["value"])
        tolerance = float(check.get("tolerance", 0.001))
        if not any(abs(value - target) <= tolerance + 1e-9 for value in values):
            return "kết quả %r không khớp đáp án %s (dung sai %s)" % (norm(proc.stdout), target, tolerance)
    return None


def check_case(case):
    filename, code, expected = case["filename"], case["body"], norm(case["expected"])
    if filename.endswith(".py"):
        proc = run_process([sys.executable, "-I", "-c", code])
        if proc.returncode != 0:
            return "exit %d: %s" % (proc.returncode, proc.stderr.strip()[-400:])
        got = norm(proc.stdout)
        if got != expected:
            return "mong đợi %r, nhận %r" % (expected, got)
    elif filename.endswith(".sql"):
        try:
            con = sqlite3.connect(":memory:")
            rows = con.execute(code).fetchall()
        except Exception as exc:  # noqa: BLE001 - báo mọi lỗi SQL
            return "lỗi SQL: %s" % exc
        tokens = [str(value) for row in rows for value in row if value is not None]
        want = expected.split()
        same = tokens == want
        if not same and len(tokens) == len(want):
            try:
                same = all(abs(float(a) - float(b)) < 1e-9 for a, b in zip(tokens, want))
            except ValueError:
                same = False
        if not same:
            return "mong đợi %r, nhận %r" % (expected, " ".join(tokens))
    elif filename.endswith(".mjs"):
        fd, path = tempfile.mkstemp(suffix=".mjs")
        os.close(fd)
        try:
            with open(path, "w", encoding="utf-8") as handle:
                handle.write(code)
            if "node:test" in code:
                proc = run_process(["node", "--test", path], cwd=os.path.dirname(path))
                if proc.returncode != 0 or "pass 3" not in proc.stdout:
                    return "node:test thất bại: %s" % (proc.stdout + proc.stderr).strip()[-400:]
            else:
                proc = run_process(["node", path], cwd=os.path.dirname(path))
                if proc.returncode != 0:
                    return "exit %d: %s" % (proc.returncode, proc.stderr.strip()[-400:])
                got = norm(proc.stdout)
                if got != expected:
                    return "mong đợi %r, nhận %r" % (expected, got)
        finally:
            os.unlink(path)
    elif filename.endswith(".html"):
        if not code.strip() or not expected:
            return "ví dụ HTML rỗng"
    else:
        return "loại tệp chưa hỗ trợ: %s" % filename
    return None


def main():
    payload = json.load(sys.stdin)
    fails = []
    for project in payload["projects"]:
        error = check_project(project)
        if error:
            fails.append("dự án %s: %s" % (project["id"], error))
    for case in payload["cases"]:
        error = check_case(case)
        if error:
            fails.append("tình huống %s: %s" % (case["id"], error))
    if fails:
        print("\n".join(fails), file=sys.stderr)
        sys.exit(1)
    print(
        "fieldwork runner ok: %d dự án, %d tình huống"
        % (len(payload["projects"]), len(payload["cases"]))
    )


if __name__ == "__main__":
    main()
