# Hướng dẫn Xưởng Hình

Xưởng Hình gồm bốn khu vực. Chọn khu vực ở hàng trên, rồi chọn công cụ con nếu khu vực có nhiều công cụ:

| Khu vực | Dùng để |
|---|---|
| **Dựng hình** | Vẽ hình phẳng, ghép lớp hình và dựng hình trong không gian 3D. |
| **Khảo sát khối** | Xem kích thước, thể tích, mặt cắt và khai triển các khối. |
| **Định lý** | Khám phá định lý qua mô hình tương tác. |
| **Bài tập** | Luyện về đường tròn ngoại tiếp và các tâm tam giác. |

## Dựng trên mặt phẳng

Màn hình được chia thành ba phần: nhóm **công cụ**, **bảng dựng hình**, và các mục **thiết lập hoặc khám phá thêm**.

1. Chọn công cụ trong nhóm phù hợp. Hướng dẫn ngay dưới các nhóm cho biết cần chọn bao nhiêu điểm và theo thứ tự nào.
2. Chạm lên bảng để đặt điểm, hoặc chọn các điểm đã có để đo và dựng quan hệ.
3. Dùng **Kéo** để di chuyển điểm gốc. Điểm sinh ra từ phép dựng sẽ đi theo điểm gốc; nếu hình sắp suy biến, thao tác sẽ không được áp dụng.
4. Kết quả đo và thông báo hiện ngay dưới bảng. Độ dài dùng đơn vị **ô lưới**; thay đổi kích thước hiển thị ô không đổi hình học.
5. **Vừa bảng** chỉ căn hình vào khung nhìn, còn **100%** trả về tỉ lệ xem ban đầu. Chúng không thay đổi tọa độ hình.
6. Thanh công cụ ngay dưới bảng có **Hoàn tác**, **Làm lại**, **Xóa bảng**, **Xuất SVG** và **Xuất PNG**. Bảng tự lưu nháp trên thiết bị, nên mở lại trang vẫn giữ hình đang dựng; tối đa 100 bước hoàn tác.

Các nhóm dụng cụ gồm:

- **Điểm và thao tác:** đặt điểm, chọn thành phần, kéo điểm và xóa thành phần đang chọn.
- **Đo đạc:** đo tam giác, đoạn thẳng, góc và dựng đường tròn bằng tâm cùng một điểm trên đường tròn.
- **Dựng quan hệ hình học:** dựng đường vuông góc, song song, trung điểm, phân giác, trung trực, giao điểm đường thẳng và giao điểm với đường tròn.
- **Biến đổi và khám phá:** dựng tiếp tuyến, nghịch đảo, các tâm tam giác, phép biến đổi; khảo sát đỉnh và nghiệm của tam thức bậc hai.

### Tọa độ, trục và lưới

- Mở **Dựng hình bằng bàn phím** để nhập tọa độ theo pixel hoặc theo **ô lưới** tính từ góc trên bên trái của bảng. Khi dùng công cụ Kéo, nhập tọa độ điểm cần chọn, sau đó nhập vị trí mới.
- Mở **Thiết lập lưới và trục** để bật hoặc tắt trục, dịch gốc tọa độ, đổi khoảng cách hiển thị giữa các vạch lưới và bật/tắt **hút vào lưới** (bật sẵn: chạm gần một nút lưới sẽ đặt điểm đúng vào nút đó).
- Các nút căn bảng và đổi lưới chỉ thay đổi cách nhìn hoặc tỉ lệ pixel trên mỗi ô, không phải phép biến đổi hình.
- **Tách mọi liên kết** giữ nguyên các điểm hiện có nhưng làm các hình phụ thuộc ngừng cập nhật theo đỉnh gốc.

## Ghép hình và chứng minh

Mở **Ghép hình và chứng minh**, rồi chọn một mẫu trong nhóm tam giác, tứ giác, đa giác đều, hoặc đường và điểm. Với đa giác đều, thanh trượt cho phép chọn số cạnh. Chọn **Hình mẫu** để xem mẫu dựng sẵn, hoặc **Dùng điểm trên bảng** để gán các điểm đang có vào đỉnh của hình.

Hình minh họa đi cùng cách dựng, tính chất và chứng minh. Chọn **Giữ liên kết khi kéo đỉnh gốc** nếu muốn hình vừa thêm tiếp tục cập nhật khi di chuyển các điểm gốc. Nút **Thêm vào bảng** đưa hình và các thành phần của nó vào bảng dựng.

## Phân tích hình tự dựng

Mở **Phân tích hình tự dựng** để kiểm tra các quan hệ và tính chất từ hình trên bảng. Có thể nạp ví dụ, chọn quan hệ và các điểm cần xét, hoặc ghép nhiều thành phần.

Kết quả cần được hiểu theo nhãn:

- **Đã chứng minh:** có phép dựng hoặc các quan hệ đã biết làm căn cứ cho lập luận.
- **Chỉ khớp số đo:** hình hiện tại thỏa quan hệ theo tọa độ, nhưng chưa có đủ căn cứ suy luận để chứng minh tổng quát.
- **Không khớp / chưa đủ căn cứ:** quan hệ không đúng trên hình, hoặc dữ kiện/phép dựng chưa đủ để kết luận.

Một hình trông đúng hoặc một vài phép đo trùng nhau không tự nó là chứng minh. Khi quan hệ chưa được bộ suy luận hỗ trợ, hãy thêm giả thiết hoặc phép dựng thích hợp; nếu vẫn chưa đủ, giữ kết quả ở trạng thái chưa chứng minh.

## Chấm lời giải viết

Viết mỗi kết luận kèm một lý do. Xưởng chỉ dùng dữ kiện trực tiếp của phép dựng và những bước đã chấm đúng trước đó. Số bước được trích dẫn bên dưới mỗi kết luận. Khi kéo điểm, hãy chấm lại bản nháp.

Ví dụ với hình vuông ABCD dựng từ AB

1. AB = CD vì cách dựng.
2. BC = DA vì cách dựng.
3. △ABC ≅ △CDA theo CCC.
4. S(ABC) = S(CDA) vì hai tam giác bằng nhau.

Ở bước 3, AC là cạnh chung. Xưởng so khớp từng cặp đỉnh theo thứ tự đã viết. Khi thiếu một đẳng thức, Xưởng gợi ý cặp cạnh cần kiểm tra. Với mục tiêu so sánh diện tích, bộ suy luận tự động có thể thử cả sáu cách ghép đỉnh.

Với đường trung trực, ghi rõ chân đường vuông góc, ví dụ “PM là đường trung trực của AB tại M theo định nghĩa đường trung trực”. Trước đó cần nêu M là trung điểm của AB và PM vuông góc với AB.

Với đường tròn (O; R), O là tâm và R là điểm xác định bán kính OR. Để suy ra “PT là tiếp tuyến của (O; R) tại T theo dấu hiệu tiếp tuyến”, hãy chứng minh T thuộc đường tròn và OT vuông góc với PT. Làm tương tự cho U trước khi kết luận “PT = PU vì hai tiếp tuyến”.

Mỗi bài tối đa 80 bước và 12.000 ký tự. Phần này chấm theo các mẫu câu và quy tắc được hỗ trợ, không chạy Lean cho từng dòng.
