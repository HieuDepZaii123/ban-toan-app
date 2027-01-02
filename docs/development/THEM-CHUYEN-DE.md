# Thêm một chuyên đề

[Quay lại tài liệu](../README.md)

1. Thêm thẻ trong `src/content/cards.ts` và phần Nhìn / Làm / Kết trong `src/content/guides.ts`. `catalog.ts` ghép hai tệp đó cho tờ đang mở.
2. Chuẩn bị các biến thể trong `src/content/vary/`, gồm cả `concept/` và `dss/`. Viết `src/content/<id>.ts` xuất `lesson` và `questions`, rồi nối vào `src/content/loadTopic.ts`. `scripts/banks.ts` chỉ để `npm test` đối chiếu toàn bộ tờ, trang không import tệp đó. Đặt `status: "ready"` và `questions` bằng số câu.
3. Hình kéo là một component trong `src/labs/`, vẽ bằng canvas, và được `lazy()` trong `src/topic/TopicDesk.tsx`. Số liệu dùng chung nằm ở `src/lib/math.ts` để phần Làm và phần hình không lệch nhau.
4. Câu hỏi dùng `$...$` cho KaTeX. Chữ thường tiếng Việt có dấu, và chữ có dấu không nằm trong `$...$`. Mỗi câu có bốn lựa chọn, một đáp án, một gợi ý, ba bước. Số sai phải là nhầm lẫn thật (đổi dấu, quên cộng một hạng tử, lấy t = 1 thay vì đỉnh).
5. Ảnh động nằm ở `src/motion/clips/<id>.ts` và được `loadClip` gọi khi cần. Số trong hình lấy từ `src/motion/facts.ts`, và phải khớp với `src/lib/math.ts`.
6. Kiến thức tổng quát và chi tiết nằm ở `src/content/knowledge/<id>.ts` (xuất `<id>Knowledge`, nối vào `src/content/knowledge/index.ts`) và hiện trong tab Học. Mỗi bộ gồm:
   - phần tổng quát;
   - 5–8 phần chi tiết (định nghĩa, định lí, công thức, cách làm, lưu ý, ví dụ);
   - mục «cần nhớ»;
   - liên kết sang tờ khác;
   - các phép kiểm SymPy cho mọi số trong ví dụ.
   - một câu chuyện ngắn song ngữ trong `src/content/knowledge/stories.ts`, gồm đúng hai đoạn: lợi ích khi học kiến thức đó và cách nối với công cụ trên Bàn Toán.

   Tiêu đề không có công thức. Khi đang soạn dở, chạy riêng `npx tsx scripts/knowledge.test.ts <id>`.
7. `npm test` phải vẫn xanh. Nếu thêm hàm mới vào `src/lib/math.ts` thì thêm một khẳng định vào `scripts/check-math.ts`.
