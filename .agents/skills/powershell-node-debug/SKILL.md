---
name: powershell-node-debug
description: Chẩn đoán lỗi khi chạy dự án Node.js bằng PowerShell trên Windows, từ npm.ps1 đến thiếu gói và xung đột cổng.
---

# powershell-node-debug

1. Tại thư mục có package.json, chạy `Get-Command node,npm,npm.cmd`, `node -v`, `npm.cmd -v` và `npm.cmd run`. Đối chiếu engines, packageManager và tệp khóa trước khi chọn trình quản lý gói.
2. Nếu PowerShell chặn npm.ps1, dùng npm.cmd cho dự án npm. Giữ nguyên ExecutionPolicy. Dùng $env:TEMP cho tệp tạm và cửa sổ thứ hai để thử máy chủ đang chạy.
3. Với MODULE_NOT_FOUND, kiểm tra tên gói bằng npm.cmd ls và đối chiếu manifest. Chỉ cài lại khi cần trong môi trường riêng vì npm ci thay thế node_modules. Nếu cổng bận, xác định tiến trình bằng Get-NetTCPConnection rồi chọn cổng trống và cập nhật URL kiểm thử.
4. Chạy lại đúng lệnh lỗi, đọc $LASTEXITCODE ngay sau lệnh và kiểm tra đầu ra mong đợi. Báo nguyên nhân, thay đổi và phần chưa thử.
