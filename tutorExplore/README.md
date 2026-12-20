# Tutor THPT

Bản thử nghiệm độc lập. Chạy từ thư mục tutorExplore với Node.js 26. Trọng số hiện hành nằm trong server/chat/wordPlan.json. Bản đối chiếu nằm trong retrain20/before.json.

- `node test-thpt.mjs` chạy 32 kiểm thử.
- `node test-variants.mjs` chấm 50 biến thể đã dùng trong phát triển. Đọc cả số câu trống. Kết quả 35 đúng, 15 trống.
- `node retrain20/fresh.mjs` đo nhận diện mục tiêu trên 21 câu. Bản cũ đạt 6, bản mới đạt 19. Bảy nhãn mới chưa có trong bản cũ.
- `node retrain20/eval.mjs` đo trên 28 câu dùng khi điều chỉnh.

Để huấn luyện lại, dùng Python 3 có NumPy và chạy `python retrain20/train.py`. Lệnh tạo retrain20/rows.json và ghi đè server/chat/wordPlan.json. Chạy lại các kiểm thử sau đó. Dữ liệu mẫu sinh từ mã huấn luyện. Không dùng điểm nhận diện làm điểm giải toán.
