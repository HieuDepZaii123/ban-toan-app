# Huấn luyện gia sư Bàn Toán

Tinh chỉnh LoRA một mô hình mở (mặc định `Qwen/Qwen2.5-1.5B-Instruct`, Apache 2.0) bằng chính nội dung Bàn Toán,
trên GPU T4 miễn phí của Google Colab. Tiếp nối các sổ v2–v9 của chủ dự án.

- `data/train.jsonl`: dữ liệu học, sinh bằng `npx tsx scripts/tutor/export-train.ts` (test `--check` giữ tệp khớp với nội dung app).
  Chỉ có nội dung app: thẻ giải thích (bài lớp 1–12, kiến thức chuyên đề, «Vì sao công thức đúng», định lý,
  Lý/Hóa/Sinh/Kinh tế) và ví dụ mẫu của dạng bài. Không có tin nhắn của học sinh.
  Có thêm bài cùng dạng đổi lời, đổi số (`variant`) và bài làm sai kèm lời gọi tên nguyên nhân (`mistake`); mỗi mẫu có
  `skill`, mã kỹ năng dùng chung với app.
- `data/eval-doubts.jsonl`, `data/eval-drills.jsonl`, `data/eval-mistakes.jsonl` (bài làm sai có nhãn nguyên nhân),
  `data/eval-transfer.jsonl` (bài viết theo cách và số chưa từng học): bộ chấm, không nằm trong dữ liệu học.
- `huan-luyen-gia-su.ipynb`: mở bằng Colab (File → Upload notebook), chọn T4 GPU, Run all. Chấm trước, học, chấm sau,
  lưu adapter, mô hình đã gộp, bản GGUF q8 và `ket-qua.json`.
- `eval_tutor.py`: cách chấm (thắc mắc đủ ý, bài luyện đúng đáp số, gợi ý không lộ đáp số).
- `MODEL_CARD.md`, `upload_hf.py`: thẻ mô hình và script đăng lên Hugging Face. Ô đăng trong sổ chỉ chạy khi đặt
  `CONFIRM = True`; đăng công khai là quyết định của chủ dự án.
