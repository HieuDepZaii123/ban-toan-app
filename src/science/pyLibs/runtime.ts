/**
 * Thông số chung cho bộ chạy Python trong trình duyệt (pyWorker.ts) và cho bài kiểm tra
 * scripts/pylibs-pyodide.test.ts, để hai nơi chạy mã theo đúng một cách.
 */
export const PYODIDE_VERSION = "0.29.3";
export const PYODIDE_INDEX = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

/** Chạy một lần sau khi nạp Matplotlib: vẽ không cần cửa sổ, plt.show() không làm gì. */
export const MATPLOTLIB_SETUP = `
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as _plt
_plt.show = lambda *args, **kwargs: None
`;

/** Lấy mọi hình đang mở dưới dạng PNG base64 rồi đóng chúng. Trả về chuỗi JSON. */
export const COLLECT_FIGURES = `
def _ban_toan_figures():
    import sys, json
    if "matplotlib.pyplot" not in sys.modules:
        return "[]"
    import io, base64
    import matplotlib.pyplot as plt
    out = []
    for number in plt.get_fignums():
        buffer = io.BytesIO()
        plt.figure(number).savefig(buffer, format="png", dpi=80, bbox_inches="tight")
        out.append(base64.b64encode(buffer.getvalue()).decode())
    plt.close("all")
    return json.dumps(out)
_ban_toan_figures()
`;

/** Giới hạn kích thước kết quả để một vòng lặp in vô tận không làm treo trang. */
export const OUTPUT_LIMIT = 20_000;
