# Bàn Toán

**[Mở Bàn Toán](https://ban-toan.vercel.app/)** · [Bài học lớp 1–12](https://ban-toan.vercel.app/kien-thuc) · [Xưởng hình](https://ban-toan.vercel.app/xuong-hinh) · [Tài liệu dự án](docs/README.md)

Bàn Toán là ứng dụng học và luyện toán từ tiểu học đến đại học. Bạn có thể kéo một điểm trên hình, thay hệ số để xem đồ thị đổi ra sao, rồi thử giải bài và đối chiếu từng bước.

## Bắt đầu từ đâu?

| Bạn muốn | Mở trong ứng dụng |
| --- | --- |
| Học theo lớp hoặc tra cứu | [Lớp 1–12](https://ban-toan.vercel.app/kien-thuc), [sổ công thức](https://ban-toan.vercel.app/so-cong-thuc), [phương pháp giải](https://ban-toan.vercel.app/phuong-phap) |
| Luyện và thi thử | [Đề trộn](https://ban-toan.vercel.app/luyen), [luyện THPT](https://ban-toan.vercel.app/luyen-thpt), [thi thử theo cấu trúc 2025](https://ban-toan.vercel.app/thi-thu) |
| Kiểm tra lời giải | [Chấm bài](https://ban-toan.vercel.app/cham-bai), [sổ lỗi](https://ban-toan.vercel.app/so-loi), [ôn lỗi sai](https://ban-toan.vercel.app/on-loi-sai) |
| Dựng hình, khám phá quỹ tích và luyện đo đạc với sổ thực địa | [Xưởng hình](https://ban-toan.vercel.app/xuong-hinh), [Trạm đo](https://ban-toan.vercel.app/xuong-hinh?khu=thuc-dia&cong-cu=tram-do), [Survey station](https://ban-toan.vercel.app/en/xuong-hinh?khu=thuc-dia&cong-cu=tram-do) |
| Khám phá ứng dụng của toán trong khoa học, dữ liệu và tài chính | [Khoa học](https://ban-toan.vercel.app/khoa-hoc), [nghiên cứu](https://ban-toan.vercel.app/nghien-cuu) |
| Soạn và xuất phiếu học PDF hoặc Word | [Soạn tài liệu](https://ban-toan.vercel.app/soan-tai-lieu) |
| Ghi thu chi theo ngày, xem số dư thấp nhất, quỹ khẩn cấp và dự báo dòng tiền | [Tài chính cá nhân](https://ban-toan.vercel.app/quan-ly-tai-chinh) ([English](https://ban-toan.vercel.app/en/quan-ly-tai-chinh)) |
| Phân biệt doanh thu, chi phí, lợi nhuận; đọc báo cáo kết quả kinh doanh; nối sổ cái với bảng cân đối kế toán | [Đọc báo cáo tài chính](https://ban-toan.vercel.app/bao-cao-tai-chinh) ([English](https://ban-toan.vercel.app/en/bao-cao-tai-chinh)) |

[Danh mục](src/content/cards.ts) có **19 chuyên đề** Trong đó, 15 chuyên đề THPT thuộc bốn mạch đại số, giải tích, hình học và xác suất thống kê. Bốn chuyên đề bậc đại học gồm đại số tuyến tính, giải tích nâng cao, xác suất nâng cao và các phân phối thường gặp.

- **Ngôn ngữ** Giao diện có tiếng Việt, Anh, Pháp và Nhật. Phạm vi dịch tùy bài. Các đường dẫn chia sẻ bài học dùng hai phiên bản Việt và Anh.
- **Tiến độ** Trình duyệt lưu tiến độ, ghi chú và trạng thái luyện tập trong `localStorage`. Xóa dữ liệu trang có thể làm mất phần chưa đồng bộ.
- **Ngoại tuyến** Bản production có thể mở lại nội dung đã lưu trong bộ nhớ đệm. Các tác vụ gọi máy chủ như thanh toán và trò chuyện trực tuyến vẫn cần mạng.

## Chạy trên máy

Dùng Node.js 22 từ 22.13 trở lên theo [cấu hình dự án](package.json). Từ thư mục chứa `package.json`, chạy lần lượt hai lệnh sau.

```bash
npm ci
npm run dev
```

Mở [http://127.0.0.1:43123](http://127.0.0.1:43123). Nếu PowerShell chặn `npm.ps1`, dùng `npm.cmd ci` và `npm.cmd run dev`.

Có thể xem bài học mà chưa cần khóa API. Để cấu hình dịch vụ, sao chép [.env.example](.env.example) thành `.env` nếu chưa có tệp này. Giữ khóa bí mật ở máy chủ. Các biến `VITE_*` có thể xuất hiện trong mã gửi tới trình duyệt.

## Kiểm tra thay đổi

Các bài kiểm tra nội dung cần Python 3 và SymPy. Cài trong môi trường Python của dự án bằng lệnh sau.

```bash
python -m pip install -r scripts/requirements.txt
```

| Lệnh | Phạm vi |
| --- | --- |
| `npm run typecheck` và `npm run lint` | Kiểu TypeScript và quy tắc mã nguồn |
| `npm run test:server` | API, thanh toán, trợ lý và cơ sở dữ liệu |
| `npm run test:content` | Nội dung, công thức, đáp án và bộ sinh bài |
| `npm run test:ui` | Thành phần React với Vitest |
| `npm test` | Máy chủ, nội dung, ngoại tuyến và giao diện |
| `npm run check` | Lint, toàn bộ `npm test` và bản dựng |
| `npm run test:seo` | Kiểm tra SEO sau khi dựng với cùng cấu hình URL |

Khi sửa [nguồn Rust](content-rust/README.md), dùng Cargo stable và chạy `npm run content:generate`, sau đó `npm run content:check`. Đưa cả nguồn và tệp sinh ra vào cùng commit. Bản dựng web dùng nội dung đã sinh sẵn.

## Dựng và triển khai

```bash
npm run build
npm run preview
```

Xem trước tại [http://127.0.0.1:43991](http://127.0.0.1:43991). Vite phục vụ cả giao diện và API khi chạy trên máy.

- [Vercel](vercel.json) chạy `npm run build`, phục vụ `dist/` và chạy các hàm trong `api/`. Nếu chỉ sao chép `dist/` sang máy chủ tĩnh, các hàm API sẽ không đi kèm.
- Máy cục bộ có thể dùng SQLite. Để lưu đơn hàng bền vững trên Vercel, cấu hình Postgres qua `DATABASE_URL`. Kiểm tra đúng cơ sở dữ liệu đích trước khi chạy `npm run db:migrate`, sau đó xác nhận bằng `npm run db:status`.
- Xem [cấu hình SEO](scripts/seo-meta.ts) và [quy trình kiểm tra GitHub](.github/workflows/ci.yml) khi đổi tên miền hoặc cách dựng.

## Đóng góp

Bắt đầu với [sơ đồ mã nguồn](docs/development/STRUCTURE.md), [hướng dẫn thêm chuyên đề](docs/development/THEM-CHUYEN-DE.md) và [mục lục tài liệu](docs/README.md). Các lệnh có thể chạy được khai báo trong [package.json](package.json).
