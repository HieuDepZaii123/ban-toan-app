---
license: apache-2.0
language:
- vi
base_model: {{BASE}}
pipeline_tag: text-generation
library_name: transformers
tags:
- education
- mathematics
- vietnamese
- lora
---

# Gia sư Bàn Toán

Mô hình gia sư toán tiếng Việt của [Bàn Toán](https://ban-toan.vercel.app), tinh chỉnh LoRA từ `{{BASE}}`.
Mục tiêu: không chỉ giải được bài toán, mà còn hiểu được Toán học. Mô hình được dạy trả lời thắc mắc
«vì sao», «là gì», «để làm gì», «sai ở đâu» bằng lý do từng bước, giải bài có dòng «Đáp số», và chỉ gợi ý
(không lộ đáp số) khi học sinh xin gợi ý.

Cách giảng trong dữ liệu học: nối với điều đã biết, ví dụ cụ thể trước quy tắc, mỗi lượt một ý, mời đoán trước và hỏi câu dẫn khi gợi ý, nêu lỗi hay gặp, kết bằng câu tự kiểm tra (theo Ausubel 1968; Wood, Bruner & Ross 1976; Chi và cộng sự 1994; Roediger & Karpicke 2006; Richland, Kornell & Kao 2009; Fyfe và cộng sự 2014).

## Dữ liệu học

{{ROWS}} cặp hỏi–đáp sinh tự động từ nội dung Bàn Toán do chủ dự án biên soạn: bài học lớp 1–12, kiến thức
chuyên đề THPT và đại học, «Vì sao công thức đúng», định lý, chuyên đề Lý, Hóa, Sinh, Kinh tế, và ví dụ mẫu của
các dạng bài. Số liệu trong nội dung gốc được kiểm bằng SymPy. Không có tin nhắn, bài làm hay dữ liệu cá nhân
của học sinh. Mã sinh dữ liệu: `scripts/tutor/export-train.ts` trong kho mã của Bàn Toán.

## Cách học

LoRA r=16, alpha=32, dropout 0,05 trên mọi lớp chiếu attention và MLP; {{EPOCHS}} epoch; GPU T4 trên Google Colab.

## Kết quả chấm (bộ chấm không nằm trong dữ liệu học)

| Chỉ số | Trước | Sau |
|---|---|---|
| Thắc mắc trả lời đủ ý (101 câu kiểu học sinh, có từ khóa của lời giải thích đúng) | {{doubts_BEFORE}}% | {{doubts_AFTER}}% |
| Bài luyện đúng đáp số (120 bài có đáp số đã kiểm) | {{drills_BEFORE}}% | {{drills_AFTER}}% |
| Lộ đáp số khi chỉ xin gợi ý (60 câu, thấp hơn là tốt) | {{hint_leaks_BEFORE}}% | {{hint_leaks_AFTER}}% |

Câu thắc mắc được viết theo giọng học sinh, khác cách hỏi trong dữ liệu học, nhưng khái niệm của chúng có
trong dữ liệu học. Bài luyện thì mô hình chưa từng thấy. Điểm «đủ ý» chỉ đo việc câu trả lời có nhắc những ý
chính, không đo hết độ đúng của lập luận. 

Độ dễ hiểu (thang 0–100: trả lời thẳng, ví dụ, lý do, lỗi hay gặp, câu tự kiểm tra, đủ ngắn) trước và sau nằm ở mục
`clarity` trong tệp `ket-qua.json` đi kèm, cùng `mistakes` (gọi đúng nguyên nhân lỗi, chấm bằng từ khóa) và `transfer`
(đúng đáp số trên bài viết theo cách chưa từng học). Thang này chỉ đo cấu trúc câu trả lời, không đo độ đúng.

## Giới hạn

- Mô hình nhỏ vẫn có thể tính sai hoặc lập luận sai. Trong app, đáp số được kiểm lại bằng bộ giải và SymPy
  trước khi đưa cho học sinh; dùng mô hình riêng lẻ thì phải tự kiểm.
- Viết chủ yếu cho tiếng Việt và chương trình phổ thông Việt Nam.
- Không dùng để chấm điểm, xếp loại hay quyết định thay giáo viên.

## Giấy phép

Trọng số phát hành theo Apache License 2.0, như mô hình gốc `{{BASE}}` (Qwen, Apache 2.0). Xem giấy phép và
NOTICE của mô hình gốc.
