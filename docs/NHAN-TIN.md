# Danh sách nhận tin qua email

Ô "Nhận tin từ Bàn Toán qua email" nằm cuối trang Phụ huynh (`/phu-huynh`) và Giao bài (`/lop-hoc`).
Mã nguồn: `src/ui/NewsletterSignup.tsx`, `server/news/newsletter.ts`, bảng `newsletter_subscribers` (phiên bản 2 trong `server/db/schema.ts`).

## Ai được đăng ký

- Phụ huynh, giáo viên, học sinh và sinh viên từ 18 tuổi. Học sinh dưới 18 tuổi được nhắc nhờ bố mẹ đăng ký bằng email của bố mẹ.
- Ô đồng ý luôn để trống. Máy chủ từ chối mọi lượt không có `consent: true`.
- Máy chủ lưu email (viết thường), vai trò, trang đăng ký, thời điểm và phiên bản lời đồng ý (`NEWS_CONSENT_VERSION` trong `src/lib/newsletterText.ts`). Đổi chữ lời đồng ý thì đổi cả phiên bản.
- Mỗi địa chỉ mạng được 10 lượt mỗi giờ. Chưa có bước xác nhận qua email, nên vẫn có thể có người ghi email của người khác; thư đầu tiên nên nói rõ cách hủy.

## Lấy danh sách và gửi thư

Bản này không gửi thư nào. Khi có công cụ gửi thư, xuất danh sách người đã đồng ý và chưa hủy:

```bash
npm run news:export -- https://ban-toan.vercel.app > nhan-tin.csv
```

Mỗi dòng có `unsubscribe_url` riêng (trang `/huy-nhan-tin?t=...`). Đặt link này cuối mỗi thư. Tệp CSV chứa email của người khác: giữ riêng và xóa khi gửi xong.

Khi ai đó xin xóa hẳn email: `npm run news:remove -- ten@example.com`.

## Trước khi gửi (Nghị định 91/2020/NĐ-CP)

- Tiêu đề thư quảng cáo mở đầu bằng `[QC]` hoặc `[AD]`.
- Cuối thư có tên, số điện thoại, email, địa chỉ và website của người gửi, đặt ngay trước phần từ chối nhận thư.
- Ai từ chối thì ngừng gửi ngay và gửi một thư xác nhận không có quảng cáo. Trang hủy đã ngừng gửi ở phía danh sách; thư xác nhận do công cụ gửi thư làm.
- Tối đa 3 thư quảng cáo mỗi ngày cho một địa chỉ.
- Quy định có thể đã đổi: kiểm tra lại trước ngày gửi.
