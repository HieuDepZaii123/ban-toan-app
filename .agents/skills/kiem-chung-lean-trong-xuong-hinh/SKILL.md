---
name: kiem-chung-lean-trong-xuong-hinh
description: Quy trình thêm bài chứng minh đại số cho Xưởng Hình: viết tệp Lean riêng, kiểm tra bằng trình Lean đi kèm đã trỏ tới Mathlib, rồi mới tích hợp vào giao diện và kiểm thử. Dùng khi thêm hoặc sửa bài chứng minh có đẳng thức trong Xưởng Hình.
---

## Mục tiêu
Mỗi bài chứng minh mới của Xưởng Hình có phần đại số được Lean kiểm chứng trước khi đưa vào giao diện.

## Quy trình

1. **Đọc mã hiện có trước khi viết.** Tìm tệp bài tương tự trong `src/workshop/` và tệp Lean cùng tên trong `lean/`, rồi đọc cách bài cũ khai báo bước dựng, câu hỏi dự đoán, lời giải và kiểm thử. Lý do: giữ đúng mẫu sẽ tránh phải sửa cấu trúc sau này.
2. **Viết phần đại số thành tệp Lean riêng** trong `lean/`, ví dụ `lean/<TênBài>.lean`. Tệp import `Mathlib` cần thiết (ví dụ `Mathlib.Data.Real.Basic`, `Mathlib.Tactic`). Không ghi đè tệp đã có; kiểm tra tệp chưa tồn tại hoặc chỉ sửa đúng đoạn cần thiết. Lý do: tránh làm hỏng bài cũ.
3. **Trỏ `LEAN_PATH` tới thư viện đã tải** trước khi chạy Lean. Đặt biến bằng danh sách `.lake/build/lib/lean` của mọi gói trong `lean/.lake/packages`, nối bằng `;` trên Windows. Lý do: thiếu đường dẫn này Lean không tìm được Mathlib.
4. **Chạy trình Lean đi kèm dự án** (ví dụ `../lean-4.24.0-windows/bin/lean.exe lean/<TênBài>.lean`) và kiểm tra mã thoát. Chỉ tiếp tục khi không có lỗi. Lý do: phát hiện lỗi đại số sớm, trước khi giao diện phụ thuộc vào kết quả.
5. **Viết mã giao diện** trong `src/workshop/`: câu hỏi dự đoán, hình tương tác, ba bước chứng minh, đối chiếu số đo và phần hiển thị mã Lean. Ghi tệp UTF-8 không BOM, đặt `$OutputEncoding` thành UTF-8 trước khi ghi. Lý do: tránh lỗi ký tự tiếng Việt.
6. **Viết kiểm thử đơn vị** cho bài mới, gồm các trường hợp biên và trường hợp đặc biệt.
7. **Kiểm tra tự động theo thứ tự:** kiểm tra khoảng trắng (`git diff --check` nếu có git), lint bằng `oxlint` trên các tệp đã sửa, kiểm thử Xưởng Hình, kiểm tra kiểu TypeScript, rồi bản dựng web. Dùng `npm.cmd` trên Windows và kiểm tra `$LASTEXITCODE` sau mỗi lệnh.
8. **Kiểm tra giao diện cuối cùng**, chỉ sau khi các bước tự động đạt. Thử ở chiều rộng 320 px để xác nhận không tràn ngang.

## Lưu ý
- Không chỉ dùng CSS selector có tiền tố kiểu jQuery như `:has-text(...)` khi truy vấn DOM; trình duyệt không hỗ trợ. Lý do: gây lỗi `querySelectorAll` và làm hỏng bước kiểm tra. Thay bằng duyệt nút theo `textContent` trong JavaScript.
- Khi gửi đoạn mã Python hoặc JS qua PowerShell, dùng here-string và `[Text.UTF8Encoding]::new($false)` để tránh lỗi mã hóa và lỗi thoát dấu nháy.
- Tránh lặp lại các lệnh tìm kiếm rộng trong toàn thư mục; thu hẹp đường dẫn bằng `Select-String` trên các tệp cụ thể. Lý do: tiết kiệm thời gian và đầu ra.
- Không dùng ký tự đặc biệt không cần thiết trong tên tệp hoặc tên biến.
- Lean chỉ kiểm chứng các đẳng thức tổng quát đã được biên soạn sẵn. Không hứa tự động chứng minh mọi giả thuyết do người học nhập. Phần lập luận hình học như chiều đảo hoặc tính duy nhất cần ghi rõ là lập luận bằng lời.

## Kết quả cần báo cáo
- Danh sách bài mới, với từng hệ thức đại số và trạng thái Lean.
- Kết quả kiểm thử, lint, kiểm tra kiểu, bản dựng và kiểm tra 320 px, kèm số lượng đạt/tổng.
- Phần nào được Lean kiểm chứng và phần nào vẫn là lập luận bằng lời.
- Các tệp đính kèm: bản HTML ngoại tuyến và gói mã nguồn. Ghi rõ chưa commit hoặc deploy.
- Không kèm dữ liệu cá nhân hoặc bí mật trong báo cáo.
