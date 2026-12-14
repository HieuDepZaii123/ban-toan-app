# Nhận diện và SEO

`public/favicon.svg` là nguồn duy nhất của logo compa Bàn Toán. Đầu trang, chân trang, trang tĩnh tiếng Anh và trang 404 dùng trực tiếp SVG này. Sau khi sửa SVG, chạy `npm run icons:build` và commit các tệp PNG và ICO được tạo lại. Công cụ render chỉ là dev dependency.

- 16, 32 và 48px trong `favicon.ico` cho trình duyệt và dấu trang tải trực tiếp tệp này.
- 180px: Apple touch icon.
- 192px và 512px: icon cài đặt, logo trong structured data và ảnh chia sẻ.
- Maskable 512px: nền kín, biểu tượng nằm trong vùng an toàn khi launcher cắt icon.

Kiểm tra bản build:

```sh
SEO_SITE_URL=https://example.com npm run build
SEO_SITE_URL=https://example.com npm run test:seo
```

CI dùng tên miền kiểm thử `.example`, không phải địa chỉ triển khai.

## Tên miền Google lập chỉ mục

Tên miền chính đã chốt là **https://ban-toan.app**. Build mặc định, Vercel Preview và Vercel Production dùng tên miền này cho canonical, Open Graph, structured data và sitemap. Cả hai môi trường Vercel đều bỏ qua giá trị SEO_SITE_URL cũ để không tiếp tục xuất alias Vercel. Build kiểm thử/local có thể ghi đè SEO_SITE_URL. CI dùng https://seo-test.example.

## Đưa tên miền vào sử dụng

1. Xác minh quyền quản lý `ban-toan.app` tại nhà đăng ký và chọn đúng dự án Vercel đang chạy ứng dụng cùng API.
2. Thêm `ban-toan.app` vào Production trong Settings → Domains. Đặt bản ghi tại nhà cung cấp DNS theo các giá trị Vercel hiển thị cho chính dự án đó.
3. Kiểm tra tên miền đã phân giải, chứng chỉ HTTPS hợp lệ, trang chủ và `/favicon.ico` tải được. Kiểm tra `/sitemap.xml`, `/robots.txt` và `/en` trên tên miền mới.
4. Sau khi xác minh HTTPS, cập nhật `PUBLIC_BASE_URL` cho các URL thanh toán và kiểm tra cấu hình callback của nhà cung cấp trước khi chuyển lưu lượng. Giữ các endpoint cũ phục vụ đơn hàng đang xử lý.
5. Triển khai lại Production sau khi đổi biến môi trường. Chỉ chuyển hướng các trang công khai từ tên miền cũ sau khi kiểm tra bản mới, giữ nguyên đường dẫn và chuỗi truy vấn.

Việc đổi metadata trong mã nguồn không tự đăng ký tên miền hay cập nhật DNS.

Trang tìm kiếm vẫn `noindex,follow` và không nằm trong sitemap; robots cho phép crawler đọc chỉ thị noindex đó. Nội dung tiếng Anh có URL riêng, liên kết hreflang hai chiều và cùng favicon với tiếng Việt. Việc sửa metadata không bảo đảm Google lập chỉ mục hoặc thứ hạng cụ thể.
