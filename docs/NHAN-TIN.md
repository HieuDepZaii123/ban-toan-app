# Danh sách nhận tin qua email

Ô "Nhận tin từ Bàn Toán qua email" nằm cuối trang Phụ huynh (`/phu-huynh`) và Giao bài (`/lop-hoc`).
Mã nguồn: `src/ui/NewsletterSignup.tsx`, `server/news/newsletter.ts`, bảng `newsletter_subscribers` (phiên bản 2 trong `server/db/schema.ts`).

## Ai được đăng ký

- Phụ huynh, giáo viên, học sinh và sinh viên từ 18 tuổi. Học sinh dưới 18 tuổi được nhắc nhờ bố mẹ đăng ký bằng email của bố mẹ.
- Ô đồng ý luôn để trống. Máy chủ từ chối mọi lượt không có `consent: true`.
- Máy chủ lưu email (viết thường), vai trò, trang đăng ký, thời điểm và phiên bản lời đồng ý (`NEWS_CONSENT_VERSION` trong `src/lib/newsletterText.ts`). Đổi chữ lời đồng ý thì đổi cả phiên bản.
- Mỗi địa chỉ mạng được 10 lượt mỗi giờ. Người đăng ký phải bấm Xác nhận trong thư xác nhận thì mới vào danh sách, nên ai ghi email của người khác cũng không làm người đó nhận tin.

## Thư app tự gửi

Khi đặt đủ các biến dưới đây trên Vercel, app tự gửi hai loại thư qua [Resend](https://resend.com):

1. **Thư xác nhận** ngay sau lượt đăng ký, có link `/xac-nhan-tin?t=...`. Không gửi lại cho cùng email trong 24 giờ.
2. **Thư chào** theo vai trò (A1, B1 hoặc C1 trong bộ thư chiến dịch), chỉ sau khi người nhận bấm Xác nhận, đúng một lần. Tiêu đề mở đầu bằng `[QC]`, cuối thư có thông tin người gửi rồi đến link hủy.

| Biến | Dùng để |
| --- | --- |
| `RESEND_API_KEY` | Khóa API của Resend. Đặt là Sensitive. |
| `NEWS_FROM` | Địa chỉ gửi đã xác minh ở Resend, ví dụ `Bàn Toán <tin@ten-mien-cua-ban>`. |
| `NEWS_SENDER_INFO` | Tên, điện thoại, email, địa chỉ, website của người gửi. Thiếu thì không gửi thư chào. |
| `NEWS_SITE` | Địa chỉ trang trong link của thư. Để trống thì dùng địa chỉ trang người đăng ký đang mở. |

Thiếu `RESEND_API_KEY` hoặc `NEWS_FROM` thì không gửi thư nào, và người đăng ký chưa thể xác nhận. Nội dung thư nằm trong `server/news/emails.ts`.

## Lấy danh sách và gửi các thư sau

Các thư tiếp theo trong chiến dịch vẫn do bạn gửi bằng công cụ riêng. Xuất danh sách người đã đồng ý, đã xác nhận email và chưa hủy:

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
