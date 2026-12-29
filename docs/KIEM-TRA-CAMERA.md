# Kiểm tra camera trong Hỏi toán

Chạy `npm run test:ui -- src/chat/PhotoStudio.test.tsx src/chat/photo.test.tsx src/chat/PhotoReview.test.tsx` để kiểm tra vòng đời camera mô phỏng, xử lý điểm ảnh và bước xem lại đề.

Các ca jsdom giả lập quyền truy cập, camera, đèn và tín hiệu ngắt kết nối. Chúng kiểm tra lệnh dừng từng luồng, trạng thái nút và thông báo lỗi. Cần kiểm tra riêng việc chuyển ống kính, ánh sáng thực và chỉ báo riêng tư của hệ điều hành trên từng điện thoại.

## Chrome trên Android và Safari trên iPhone

Dùng bản HTTPS có chứa commit cần kiểm tra. Ghi lại SHA, URL, mẫu máy, phiên bản hệ điều hành và trình duyệt. Mở **Hỏi toán → Chụp ảnh**. Khi dùng gia sư trực tuyến, đăng nhập tài khoản Premium. Chế độ gia sư trên máy cho phép mở camera trực tiếp. Nếu dùng preview được bảo vệ, đăng nhập Vercel bằng tài khoản có quyền xem.

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Đặt quyền camera của trang về **Hỏi**, nếu có. Mở màn hình chụp và từ chối quyền. Thử **Chọn ảnh có sẵn**. Trở lại màn hình chụp, cấp lại quyền trong cài đặt của trang rồi bấm **Thử lại** nếu cần. | App báo rõ quyền bị từ chối, vẫn mở được ảnh từ thư viện. Sau khi cấp quyền, camera hiển thị hình và nút chụp hoạt động. |
| Bấm **Đổi camera** hai lần. Hướng camera sau vào giấy và camera trước về phía mình để phân biệt. | Hình thực sự chuyển từ ống kính sau sang trước rồi về sau. Nếu góc nhìn giữ nguyên, ghi nhận lỗi và kiểm tra xem có thông báo chưa đổi được góc nhìn hay không. |
| Ở camera sau, bật rồi tắt **Đèn** nếu có nút. Bật lại trước khi đổi sang camera trước. | Đèn vật lý bật và tắt theo nút. Khi đổi camera, đèn cũ tắt. Nút ẩn nếu trình duyệt không báo hỗ trợ. Nếu trình duyệt từ chối lệnh đổi đèn, phải có thông báo và nút có thể bấm lại. |
| Bật đèn nếu có, chụp một ảnh và để màn hình cắt mở. Bấm **Chụp lại**, bật đèn nếu có rồi **Đóng** từ khung ngắm. Mở lại màn hình chụp. | Ảnh vừa chụp mở trong màn hình cắt. Sau khi chụp hoặc đóng, chỉ báo camera đang hoạt động của hệ điều hành biến mất và đèn tắt. Khi mở lại, khung ngắm có hình và đèn mặc định tắt. |
| Trong khi khung ngắm đang mở, chuyển sang ứng dụng khác rồi quay lại. | Camera được giải phóng khi trang vào nền. Sau khi quay lại, khung ngắm có hình và đèn mặc định tắt. |
| Mở **Thư viện** từ khung ngắm rồi chọn ảnh lớn. Thử thêm với một tệp ảnh hỏng nếu có. | Camera ngừng hoạt động khi chọn tệp. Với tệp hỏng, app báo lỗi và cho phép chọn lại hoặc mở máy ảnh. |

Ghi kết quả từng hàng riêng cho Android và iPhone theo các mức **Đạt**, **Lỗi**, **Không hỗ trợ** hoặc **Chưa thử**. Để **Chưa thử** khi chưa có bằng chứng trên thiết bị đó. Nếu camera sau có đèn vật lý nhưng trình duyệt không hiện nút, ghi rõ cấu hình thiết bị và hành vi quan sát được.

## Kiểm tra trình duyệt và điều kiện phát hành

Chạy `npx playwright install chromium`, mở `npm run dev` ở terminal riêng, rồi chạy `node scripts/camera-smoke.mjs`. CI chạy với camera giả lập của Chromium nhưng dùng MediaStreamTrack thật: chụp, chụp lại, đóng, pagehide và mở lại. Không thay thế kiểm tra trên điện thoại.

| Thiết bị | Tình trạng xác minh 28/12/2026 |
| --- | --- |
| Android / Chrome thật | Chưa thử |
| iPhone / Safari thật | Chưa thử |

Không phát hành rộng rãi nếu chỉ báo camera hoặc đèn còn sáng sau khi chụp, đóng, chuyển camera hay chuyển ứng dụng; đính kèm SHA, mẫu máy và bước tái hiện.
