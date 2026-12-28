---
name: bilingual-content-audit
description: Rà soát nội dung Việt và Anh khi sửa bài học, đề thi hoặc bản dịch để tìm thiếu chuỗi và sai lệch đáp án.
---

# bilingual-content-audit

1. Xem git diff và xác định nguồn dữ liệu gốc. Ghép hai bản theo mã bài và mã câu hỏi. Liệt kê mã thiếu, trùng và nội dung rỗng trước khi so sánh câu chữ.
2. Đối chiếu giả thiết, lượng từ, dấu bất đẳng thức, đơn vị, số liệu và độ chính xác. Nếu đảo thứ tự lựa chọn, đối chiếu nội dung đáp án đúng theo mã. Kiểm tra ký tự bị lỗi và dấu gạch chéo trong LaTeX.
3. Ghi từng lỗi kèm đường dẫn, mã bài, hai trích đoạn và cách sửa. Khi được yêu cầu sửa, chỉnh nguồn rồi sinh lại bản dẫn xuất theo hướng dẫn repo.
4. Với Bàn Toán chạy `npm.cmd exec --offline -- tsx scripts/text.test.ts` trên PowerShell, dùng npm trên Bash. Chạy thêm test theo chủ đề khi đổi dữ liệu. Báo riêng phạm vi đã đối chiếu thủ công vì test văn bản không chứng minh hai bản tương đương.
5. Nếu gặp ERR_MODULE_NOT_FOUND với tệp nội bộ, kiểm tra đường dẫn import và git status. Khi tệp vừa xuất hiện, chạy lại trước khi kết luận lỗi dịch.
