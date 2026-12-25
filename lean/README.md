# Kiểm tra kết quả bằng Lean 4

Chạy ở thư mục gốc của dự án đã cài các gói npm. Đã thử với Lean 4.24.0, không cần Mathlib. Chương trình ưu tiên biến môi trường LEAN_BIN, sau đó đến ../lean-4.24.0-windows/bin/lean.exe, cuối cùng tìm lean trên PATH.

```powershell
npm.cmd run check:lean
npm.cmd run check:lean -- "Tính đạo hàm của (x-2)^3"
npm.cmd run check:lean -- "Tìm nguyên hàm của x²-3x+2"
npm.cmd run check:lean -- "Chứng minh x(x-1)(x-2)=0"
```

Nếu đưa các tệp vào một bản dự án khác, giữ nguyên đường dẫn và thêm mục "check:lean": "tsx scripts/check-lean.ts" vào scripts trong package.json.

## Phạm vi xác nhận

- Đề đa thức một biến theo cú pháp của polyTutor. Trình chuyển đổi đọc biểu thức đã chuẩn hóa và đọc công thức kết quả từ câu trả lời. Lean chỉ nhận mã do mẫu cố định tạo ra. Chưa kiểm chứng bộ đọc tiếng tự nhiên hay toàn bộ lời giải bằng lời.
- Với đẳng thức đúng, Lean chứng minh hai biểu thức bằng nhau trong mọi vành giao hoán. Với phản ví dụ, Lean tính lại hai vế tại số nguyên mà gia sư đưa ra.
- Với đạo hàm hình thức của đa thức, kiểm tra f(x+h) = f(x) + h d(x) khi h² = 0 trong mọi vành giao hoán. Điều kiện này giữ lại hệ số bậc nhất của h. Với nguyên hàm, áp dụng ngược phép kiểm tra sau khi nhân cả hai vế với 360360 để khử mẫu. Hằng số cộng tùy ý bị triệt tiêu. Chưa dùng định nghĩa giới hạn trên số thực.
- Workshop.lean kiểm tra hệ thức vectơ đường trung bình, định thức nhân đôi, hệ thức trung tuyến và tích vô hướng trong định lý góc nội tiếp chắn nửa đường tròn. Với đường song song cần loại trừ suy biến và trùng đường. Định lý diameter_dot chứng minh tích vô hướng bằng 0 khi đỉnh cách trung điểm một khoảng bằng bán kính. Xưởng kiểm tra riêng hai cạnh khác 0. Lean kiểm tra định lý tổng quát khi chạy lệnh, không chạy trên từng hình trong trình duyệt.
- Nếu Lean dừng, quá hạn hoặc không chứng minh được, lệnh thất bại. Điều đó chưa đủ để kết luận đề sai. Lệnh mặc định kiểm tra thêm việc từ chối một đạo hàm cố ý sai.
- Chạy riêng trên máy. Chưa có nút kiểm chứng trên trang web. Không dùng tệp Lean do người lạ gửi làm đầu vào.

## Hình học trên số thực với Mathlib

Gói Lean trong thư mục này dùng phiên bản 4.24.0 và cố định các phụ thuộc trong lake-manifest.json. Cần Git và Lake đi kèm Lean. Có thể đặt LEAN_BIN_DIR trỏ đến thư mục chứa lake và lean. Trên Windows, tập lệnh cũng tìm lean-4.24.0-windows/bin cạnh thư mục gốc dự án.

Từ thư mục gốc, chạy lần đầu với kết nối mạng để lấy các mô-đun số thực và chiến thuật ring1 cùng các phụ thuộc của chúng.

```powershell
npm.cmd run setup:mathlib
```

Kiểm tra lại khi đã có thư viện trên máy.

```powershell
npm.cmd run check:mathlib
```

RealWorkshop.lean dùng bình phương khoảng cách. Phép tịnh tiến chung bảo toàn đại lượng này. Ảnh đối xứng của một điểm cách đều từng điểm trên trục so với điểm gốc. Mệnh đề thứ ba kết hợp hai phép biến hình. Mệnh đề đường kính suy ra tích vô hướng bằng 0 từ đẳng thức hai bán kính. Cần kiểm tra riêng hai cạnh không suy biến khi diễn giải thành góc vuông. Workshop.lean còn chứa hai hệ thức đại số về tịnh tiến và đối xứng chạy được bằng Lean cơ bản.

Trên bảng dựng, chọn quan hệ và các điểm rồi mở phần tìm sâu. Chọn Đối xứng trục hoặc Tịnh tiến để quy định bước đầu tiên. Những bước sau vẫn được tìm tự động. Tọa độ dùng để sàng lọc, bộ đại số ký hiệu kiểm tra quan hệ cần thiết. Khi có cách dựng đường tròn đường kính cho hai cạnh chung đỉnh, mở Tự chứng minh góc vuông để thực hành ba bước có phản hồi. Đây là bài trắc nghiệm theo hình, chưa chấm chứng minh tự luận.


