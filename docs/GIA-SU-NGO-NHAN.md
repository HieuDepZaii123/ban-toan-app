# Gia sư nhận diện ngộ nhận

Trong **Hỏi toán**, thử nhập `1/2 + 1/4 = 2/6`. Gia sư đối chiếu kết quả với phép cộng cả hai mẫu rồi hỏi về hai nửa chiếc bánh. Trả lời `1` để kiểm tra ví dụ, hoặc `3/4` để sửa tổng ban đầu.

Trong **Gia sư cá nhân** trên thiết bị, chọn **Phân số** ở mức 2. Nếu bài đầu là `1/2 + 1/4`, thử gửi `1/3`, chọn **Thử bài tương tự** rồi quay lại bài gốc. Bài thử dùng số khác và không tính điểm. Một chủ đề có ba mức. Bảy chủ đề hiện gồm cộng trừ, phân số, phương trình bậc nhất, tam giác, xác suất, phương trình bậc hai và đạo hàm.

## Cách đọc kết quả

- Đáp số được so bằng phân số chính xác trước khi tìm cách làm có thể tạo ra kết quả đó. Chẳng hạn, với hàm bình phương tại 2, cả giá trị và đạo hàm đều bằng 4. Gia sư chấp nhận đáp số 4.
- Một kết quả sai có thể do nhiều nguyên nhân. Chỉ nêu giả thuyết khi khớp một phép tính dự kiến. Chỉ nhắc đến dạng lặp khi trùng dấu hiệu ở hai đề khác nhau cùng mức. Đổi chủ đề hoặc kết thúc buổi sẽ bỏ dấu hiệu đó.
- Bộ phân loại văn bản dùng hồi quy logistic đa lớp trên từ và cặp từ Việt, Anh. Bảy nhóm lời giải thích và một nhóm đối chứng được huấn luyện từ 84 câu mẫu với ba cách mở đầu. Không dùng dữ liệu hội thoại để huấn luyện. Điểm chọn gợi ý không phải xác suất học sinh mắc lỗi. Câu ngoài mẫu có thể bị bỏ sót.
- Dấu hiệu trong buổi luyện nằm trong bộ nhớ tạm. Tùy chọn ghi nhớ chỉ lưu thông tin và thống kê có sẵn. Lịch sử Hỏi toán và chế độ gia sư trực tuyến vẫn tuân theo tùy chọn của ứng dụng.
- Ở chế độ trực tuyến, hướng dẫn cho mô hình yêu cầu tìm bước sai đầu tiên, kiểm tra điều kiện, phân biệt sơ suất với ngộ nhận và chờ học sinh sửa. Chưa có số liệu đo hiệu quả học tập trên học sinh thật.

## Tạo lại mô hình và kiểm tra

Từ thư mục dự án sau khi cài gói phụ thuộc, chạy lần lượt

```sh
node --import tsx scripts/train-misconceptions.mjs
npm run test:ui -- src/chat
node --import tsx scripts/check.test.ts
node --import tsx scripts/tutor-modes.test.ts
```

Tệp trọng số được tạo ở `src/chat/misconceptionWeights.ts`. Khi thêm mẫu, cần kiểm tra cả câu đúng, câu phủ định, câu hỏi trung tính, phép chia cho 0 và các cách viết tương đương. Bộ kiểm thử hồi quy gồm các ví dụ có chủ đích, không dùng để ước lượng độ chính xác ngoài thực tế.
