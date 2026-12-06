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

Tại thời điểm rà soát, homepage của repository là `https://ban-toan-app.vercel.app`, nhưng canonical và robots trên website này trỏ về `https://ban-toan.vercel.app`. Cần chủ sở hữu chọn tên miền chính trước khi thay cấu hình triển khai.

Sau khi chọn: đặt `SEO_SITE_URL` của môi trường production thành tên miền chính, redeploy, kiểm tra canonical và sitemap thực tế, rồi chuyển hướng 301/308 các tên miền phụ về tên miền chính (giữ nguyên đường dẫn). Gửi sitemap của tên miền chính trong Google Search Console. PR không tự đổi cấu hình Vercel, redirect hoặc Search Console.

Trang tìm kiếm vẫn `noindex,follow` và không nằm trong sitemap; robots cho phép crawler đọc chỉ thị noindex đó. Nội dung tiếng Anh có URL riêng, liên kết hreflang hai chiều và cùng favicon với tiếng Việt. Việc sửa metadata không bảo đảm Google lập chỉ mục hoặc thứ hạng cụ thể.
