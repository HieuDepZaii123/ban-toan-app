# Nhận diện và SEO

`public/favicon.svg` là nguồn duy nhất của logo compa Bàn Toán. Header tải trực tiếp SVG này; không phụ thuộc font hoặc CSS màu của trang. Sau khi sửa SVG, chạy `npm run icons:build` và commit các PNG được tạo lại. Công cụ render chỉ là dev dependency.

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

Tên miền chính đã chốt là **https://ban-toan.app**. Build mặc định và Vercel production dùng tên miền này cho canonical, Open Graph, structured data và sitemap. Production bỏ qua giá trị SEO_SITE_URL cũ để không tiếp tục xuất alias Vercel. Build kiểm thử/local có thể ghi đè SEO_SITE_URL; CI dùng https://seo-test.example.

Khi triển khai, cần gắn ban-toan.app với dự án Vercel, kiểm tra DNS/TLS, đặt SEO_SITE_URL=https://ban-toan.app cho nhất quán và redeploy sau khi PR được duyệt. Khi tên miền chính phục vụ tốt, chuyển hướng 301/308 các tên miền phụ về đó (giữ nguyên đường dẫn), rồi gửi https://ban-toan.app/sitemap.xml trong Google Search Console. PR chưa thay DNS, cấu hình domain/redirect của Vercel hoặc Search Console.

Trang tìm kiếm vẫn `noindex,follow` và không nằm trong sitemap; robots cho phép crawler đọc chỉ thị noindex đó. Nội dung tiếng Anh có URL riêng, liên kết hreflang hai chiều và cùng favicon với tiếng Việt. Việc sửa metadata không bảo đảm Google lập chỉ mục hoặc thứ hạng cụ thể.
