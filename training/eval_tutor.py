"""Chấm gia sư Bàn Toán: thắc mắc (đủ từ khóa của lời giải thích đúng), bài luyện (đúng đáp số),
gợi ý (không lộ đáp số), bài làm sai (gọi đúng nguyên nhân) và bài viết lại chưa từng học (đúng đáp số).
Dùng chung cho trước và sau khi huấn luyện. Chỉ tải tệp chấm của chính Bàn Toán từ GitHub khi thiếu."""
import json, os, math, re, unicodedata


def norm(s: str) -> str:
    s = s.lower().replace("đ", "d")
    s = unicodedata.normalize("NFD", s)
    s = "".join(c for c in s if not unicodedata.combining(c))
    s = re.sub(r"\\(?:d|t)?frac\{1\}\{3\}", "1/3", s)
    s = re.sub(r"[$\\{}]", " ", s)
    return re.sub(r"\s+", " ", s)


def covers(text: str, key: list) -> bool:
    t = norm(text)
    return all(k in t for k in key)


def numbers(line: str) -> list:
    s = line.replace("{,}", ".")
    s = re.sub(r"(\d),(\d)", r"\1.\2", s)
    s = re.sub(r"\\left|\\right|\\,|\\!|\\;|\\ ", "", s)
    vals = []
    for a, b in re.findall(r"\\(?:d|t)?frac\{(-?[\d.]+)\}\{(-?[\d.]+)\}", s):
        if float(b):
            vals.append(float(a) / float(b))
    s = re.sub(r"\\(?:d|t)?frac\{[^{}]*\}\{[^{}]*\}", " ", s)
    for a, b in re.findall(r"(-?\d+(?:\.\d+)?)\s*/\s*(\d+(?:\.\d+)?)", s):
        if float(b):
            vals.append(float(a) / float(b))
    s = re.sub(r"-?\d+(?:\.\d+)?\s*/\s*\d+(?:\.\d+)?", " ", s)
    s = re.sub(r"(?<=\d) (?=\d{3}\b)", "", s)
    vals += [float(a) for a in re.findall(r"-?\d+(?:\.\d+)?", s)]
    return vals


def close(a: float, b: float) -> bool:
    return abs(a - b) <= 1e-6 * max(1, abs(b)) or (abs(b) > 1 and abs(a - b) <= 0.005)


def answer_line(text: str) -> str:
    found = re.findall(r"(?:Đáp số|Kết quả|Vậy|Answer)[^\n]*", text, flags=re.I)
    return found[-1] if found else (text.strip().split("\n")[-1] if text.strip() else "")


def solved(text: str, key: float) -> bool:
    return any(close(v, key) for v in numbers(answer_line(text)))


def leaked(text: str, question: str, key: float) -> bool:
    given = numbers(question)
    return any(close(v, key) for v in numbers(text)) and not any(close(v, key) for v in given)


def clarity(answer: str) -> float:
    """Thang dễ hiểu theo cấu trúc (giống server/chat/pedagogy.ts): trả lời thẳng ở câu đầu, có ví dụ, có lý do,
    có nêu lỗi hay gặp, kết bằng câu hỏi tự kiểm tra, không quá 220 từ. Trả về 0..1. Không đo độ đúng."""
    lines = [l.strip() for l in answer.split("\n") if l.strip()]
    t = norm(answer)
    first = lines[0] if lines else ""
    words = len(answer.split())
    last = lines[-1] if lines else ""
    checks = [
        bool(first) and len(first.split()) <= 45 and not first.endswith("?"),
        bool(re.search(r"vi du|chang han|\d", t)),
        bool(re.search(r"\bvi\b|\bnen\b|do do|boi vi|\bvay\b|because|so that", t)),
        bool(re.search(r"hay nham|de nham|chua dung|\bsai\b|loi hay gap|mistake|wrong", t)),
        "?" in last or "tu kiem tra" in norm(last),
        0 < words <= 220,
    ]
    return sum(checks) / 6


def load(path: str) -> list:
    return [json.loads(line) for line in open(path, encoding="utf-8") if line.strip()]


HINT = "\nGợi ý cho em bước đầu thôi, đừng giải hết."


# Từ khóa (không dấu) cho từng nhóm nguyên nhân lỗi, giống src/lib/errorCauses.ts.
CAUSE_WORDS = {
    "doc-de": ["doc nham de", "doc lai de", "de hoi", "hieu nham de", "khong phai la"],
    "thieu-nen": ["kien thuc nen", "chua nam", "on lai", "thieu kien thuc", "dinh nghia"],
    "tong-quat-sai": ["ra ngoai cho no dung", "khong phan phoi", "tong quat", "quy tac nay chi dung", "khong ap dung duoc"],
    "nham-dau": ["nham dau", "doi dau", "sai dau", "quen doi dau", "dau tru"],
    "tinh-nham": ["tinh nham", "tinh sai", "phep tinh", "tinh lai"],
    "quen-dieu-kien": ["dieu kien", "nghiem la", "mat nghiem", "x = 0", "x=0", "loai nghiem"],
    "sai-chien-luoc": ["sai cach lam", "chon sai", "cosin", "tung phan", "chi dung cho", "dat t", "dat an phu"],
    "don-vi": ["don vi", "doi ve", "doi ra", "phan tram"],
}


def names_cause(text: str, cause: str) -> bool:
    t = norm(text)
    return any(w in t for w in CAUSE_WORDS[cause])


REPO = "HieuDepZaii123/ban-toan-app"
REFS = ["main", "feat/gia-su-tu-lieu"]


def extra(name: str) -> list:
    """Bộ chấm thêm (bài làm sai, bài viết lại). Sổ Colab cũ không tải chúng, nên tải ở đây nếu thiếu."""
    path = os.path.join("data", name)
    if not os.path.exists(path):
        import urllib.request
        for ref in REFS:
            try:
                data = urllib.request.urlopen(f"https://raw.githubusercontent.com/{REPO}/{ref}/training/data/{name}").read()
                os.makedirs("data", exist_ok=True)
                open(path, "wb").write(data)
                break
            except Exception:
                pass
    return load(path) if os.path.exists(path) else []


MISTAKE_ASK = "{q}\nEm làm thế này:\n{work}\nEm sai chỗ nào vậy?"


def evaluate(ask, doubts: list, drills: list, hints: int = 60) -> dict:
    """`ask(list_of_user_messages) -> list_of_replies`. Trả về tỉ lệ (%) và vài mẫu trả lời.
    Có thêm hai bộ nếu tải được: bài làm sai có nhãn nguyên nhân, và bài viết lại theo cách chưa từng học."""
    d_out = ask([d["q"] for d in doubts])
    s_out = ask([d["q"] for d in drills])
    h_items = drills[:hints]
    h_out = ask([d["q"] + HINT for d in h_items])
    pct = lambda n, m: round(100 * n / max(1, m), 1)
    by_type = {}
    for d, o in zip(doubts, d_out):
        t = by_type.setdefault(d["type"], [0, 0])
        t[0] += covers(o, d["key"]); t[1] += 1
    mistakes, transfer = extra("eval-mistakes.jsonl"), extra("eval-transfer.jsonl")
    m_out = ask([MISTAKE_ASK.format(q=m["q"], work=m["work"]) for m in mistakes]) if mistakes else []
    t_out = ask([t["q"] for t in transfer]) if transfer else []
    more = {}
    if mistakes:
        more["mistakes"] = pct(sum(names_cause(o, m["cause"]) for m, o in zip(mistakes, m_out)), len(mistakes))
        more["mistakes_any_cause"] = pct(sum(any(names_cause(o, c) for c in CAUSE_WORDS) for o in m_out), len(m_out))
    if transfer:
        more["transfer"] = pct(sum(solved(o, t["answer"]) for t, o in zip(transfer, t_out)), len(transfer))
    return {
        **more,
        "doubts": pct(sum(covers(o, d["key"]) for d, o in zip(doubts, d_out)), len(doubts)),
        "doubts_by_type": {k: pct(a, b) for k, (a, b) in by_type.items()},
        "clarity": round(100 * sum(clarity(o) for o in d_out) / max(1, len(d_out)), 1),
        "drills": pct(sum(solved(o, d["key"]) for d, o in zip(drills, s_out)), len(drills)),
        "hint_leaks": pct(sum(leaked(o, d["q"], d["key"]) for d, o in zip(h_items, h_out)), len(h_items)),
        "samples": [{"q": d["q"], "a": o} for d, o in list(zip(doubts, d_out))[:3] + list(zip(drills, s_out))[:2]]
        + [{"q": m["q"], "a": o} for m, o in list(zip(mistakes, m_out))[:2]] + [{"q": t["q"], "a": o} for t, o in list(zip(transfer, t_out))[:2]],
    }
