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

Build mặc định và Vercel production dùng **https://ban-toan.vercel.app** cho canonical, Open Graph, dữ liệu có cấu trúc và sitemap. Production dùng hằng số PRODUCTION_SITE_URL trong scripts/build/seo-meta.ts. Bản kiểm thử và bản cục bộ có thể ghi đè bằng SEO_SITE_URL. CI dùng https://seo-test.example.

Trước khi chuyển sang ban-toan.app, hãy gắn tên miền với dự án Vercel và kiểm tra DNS/TLS. Sau đó cập nhật PRODUCTION_SITE_URL, .env.example và kiểm thử SEO cùng lúc. Sau khi triển khai, kiểm tra chuyển hướng và gửi sitemap mới trong Google Search Console.

Trang tìm kiếm vẫn `noindex,follow` và không nằm trong sitemap; robots cho phép crawler đọc chỉ thị noindex đó. Nội dung tiếng Anh có URL riêng, liên kết hreflang hai chiều và cùng favicon với tiếng Việt. Việc sửa metadata không bảo đảm Google lập chỉ mục hoặc thứ hạng cụ thể.
