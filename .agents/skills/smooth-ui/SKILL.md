---
name: smooth-ui
description: Tối ưu chuyển trang, thao tác chạm, chuyển động và tải bài theo nhu cầu trong Bàn Toán. Dùng khi giao diện giật, nháy, nhảy bố cục hoặc phản hồi chậm.
---

# Làm mượt giao diện Bàn Toán

## Tìm đúng điểm chậm
- Xem git status và diff trước khi sửa. Giữ nguyên công việc khác.
- Thử cùng một đường đi trước và sau khi sửa, từ trang chủ tới /khoa-hoc, mở /khoa-hoc/lap-trinh-web, mở chuyên đề và xem lời giải. Thử tải mới và quay lại bằng lịch sử.
- Phân biệt chờ mạng, JavaScript bận và thay đổi bố cục. Đo dung lượng tải thực bằng Network hoặc kích thước tệp đã build. Ghi rõ cách đo và các phần tải sau. Chỉ kết luận về FPS khi đã đo khung hình.

## Chọn cách sửa
- Trong src/App.tsx và src/styles.css, giữ thanh điều hướng ổn định. Tránh chuyển động cả khung hoặc chạy hiệu ứng hai lần cho màn chờ và nội dung. Ưu tiên opacity hoặc transform ngắn trên phần thay đổi.
- Trong src/home/Room.tsx, gom sự kiện con trỏ theo requestAnimationFrame, đọc kích thước trước khi ghi CSS. Hủy khung hình và dữ liệu chờ khi rời vùng, giảm chuyển động hoặc tháo thành phần.
- Với ScienceDesk, tách mã bài học khi danh mục không cần đến. Giữ khoảng trống gần với nội dung thật, thông báo trạng thái bằng ngôn ngữ hiện tại và ẩn khối trang trí khỏi trình đọc màn hình.
- Tôn trọng cả prefers-reduced-motion và data-motion="reduce". Không dùng hiệu ứng để che lỗi tải hoặc trì hoãn thao tác.

## Xác nhận
- Trên PowerShell dùng npm.cmd run build và npm.cmd run test:ui -- src/home/AppLayout.test.tsx src/science/ScienceRoutes.test.tsx. Đọc mã thoát sau từng lệnh.
- Thử bàn phím, chạm, màn hình 320 px, giảm chuyển động, liên kết có dấu # và mạng chậm. Kiểm tra thanh điều hướng, tiêu điểm và nội dung sau khi tải.
- Báo số đo, giới hạn kiểm thử và phạm vi thay đổi. Tách việc lưu GitHub khỏi phát hành website.
