# Kiểm tra camera trong Hỏi toán

Chạy các ca mô phỏng bằng `npm run test:ui -- src/chat/PhotoStudio.test.tsx`.

## Chrome trên Android và Safari trên iPhone

Dùng bản HTTPS có chứa commit cần kiểm tra. Ghi lại SHA, URL, mẫu máy, phiên bản hệ điều hành và trình duyệt. Đăng nhập tài khoản Premium rồi mở **Hỏi toán → Chụp ảnh**. Nếu dùng preview được bảo vệ, đăng nhập Vercel bằng tài khoản có quyền xem.

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Đặt quyền camera của trang về **Hỏi**, nếu có. Mở màn hình chụp và từ chối quyền. Chọn một ảnh qua **Chọn ảnh có sẵn**. Cấp lại quyền trong cài đặt của trang rồi tải lại. | App báo rõ quyền bị từ chối, vẫn mở được ảnh từ thư viện. Sau khi cấp quyền, camera hiển thị hình và nút chụp hoạt động. |
| Bấm **Đổi camera** hai lần. Hướng camera sau vào giấy và camera trước về phía mình để phân biệt. | Hình thực sự chuyển từ ống kính sau sang trước rồi về sau. Khung ngắm có hình sau mỗi lần đổi. |
| Ở camera sau, bật rồi tắt **Đèn** nếu có nút. Bật lại đèn, nếu có, trước khi đổi sang camera trước. | Đèn vật lý bật và tắt theo nút. Khi đổi camera, đèn cũ tắt. Nút ẩn nếu trình duyệt không báo hỗ trợ đèn trên track đang dùng. |
| Bật đèn nếu có, chụp một ảnh và để màn hình cắt mở. Bấm **Chụp lại**, bật đèn nếu có rồi **Đóng** từ khung ngắm. Mở lại màn hình chụp. | Ảnh vừa chụp mở trong màn hình cắt. Sau khi chụp hoặc đóng, chỉ báo camera đang hoạt động của hệ điều hành biến mất và đèn tắt. Khi mở lại, khung ngắm có hình và đèn mặc định tắt. |
| Trong khi khung ngắm đang mở, chuyển sang ứng dụng khác rồi quay lại. | Camera được giải phóng khi trang vào nền. Sau khi quay lại, khung ngắm có hình và đèn mặc định tắt. |

Ghi kết quả từng hàng riêng cho Android và iPhone. Nếu camera sau có đèn vật lý nhưng trình duyệt không hiện nút, ghi rõ cấu hình thiết bị và hành vi quan sát được.
