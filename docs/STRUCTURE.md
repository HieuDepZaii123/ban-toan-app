# Cấu trúc Bàn Toán

Bắt đầu ở [README](../README.md) để chạy ứng dụng. Chạy các lệnh bên dưới tại thư mục chứa [package.json](../package.json).

## Tìm mã theo công việc

| Muốn sửa | Bắt đầu tại |
| --- | --- |
| Điều hướng và cách tải trang | [App.tsx](../src/App.tsx) và [bộ định tuyến](../src/lib/route.tsx) |
| Trang chủ, bài học, bài theo lớp | [home](../src/home/), [topic](../src/topic/), [grades](../src/grades/) |
| Thẻ chuyên đề và ngân hàng câu hỏi | [cards.ts](../src/content/cards.ts), [loadTopic.ts](../src/content/loadTopic.ts), [nội dung theo lớp](../src/content/grades/), [đề THPT](../src/thpt/) |
| Thí nghiệm và bài tập vận dụng | [Mô phỏng](../src/simulations/), [hình kéo](../src/labs/), [ảnh động](../src/motion/) |
| Thành phần giao diện, tìm kiếm và lưu tiến độ | [ui](../src/ui/) và [lib](../src/lib/) |
| Trợ lý và thanh toán | [chat](../src/chat/), [premium](../src/premium/), [server/chat](../server/chat/), [server/pay](../server/pay/) |
| Xưởng hình, khoa học, soạn tài liệu | [workshop](../src/workshop/), [science](../src/science/), [docs trong ứng dụng](../src/docs/) |

## Các trang React

Đặt trang mới trong nhóm phù hợp của [src/pages](../src/pages/), cùng với CSS riêng và kiểm thử component. Khai báo trang trong [App.tsx](../src/App.tsx). Tên thư mục chỉ giúp tìm mã nguồn. URL do bộ định tuyến quyết định.

| Nhóm | Nội dung |
| --- | --- |
| [learn](../src/pages/learn/) | Sổ công thức, phương pháp, tư duy, nghiên cứu và đại học |
| [handbooks](../src/pages/handbooks/) | Giao diện và minh họa sổ tay. Dữ liệu nằm ở [content/handbooks](../src/content/handbooks/) |
| [practice](../src/pages/practice/) | Luyện theo lớp, luyện THPT, thi thử, chấm bài và ôn lỗi |
| [tools](../src/pages/tools/) | Máy tính, xưởng hình, phòng thí nghiệm và soạn tài liệu |
| [progress](../src/pages/progress/) | Báo cáo và chế độ phụ huynh |
| [general](../src/pages/general/) | Tìm kiếm, giới thiệu và chính sách |

## Công cụ và kiểm thử

| Thư mục | Mục đích | Lệnh tiêu biểu |
| --- | --- | --- |
| [scripts/build](../scripts/build/) | Vite, SEO, biểu tượng, ngoại tuyến và bảo mật | `npm run build` |
| [scripts/db](../scripts/db/) | Quản lý SQLite và Postgres | `npm run db:status` |
| [scripts/generate](../scripts/generate/) | Tạo chỉ mục sổ tay, danh mục trợ lý và nhạc học tập | `npm run free-llm:sync` |
| [scripts/tutor](../scripts/tutor/) | Huấn luyện và đánh giá gia sư | `node --import tsx scripts/tutor/tutor100-edges.mjs` |
| [tests/server](../tests/server/) | API, thanh toán, dữ liệu và trợ lý | `npm run test:server` |
| [tests/content](../tests/content/), [tests/math](../tests/math/), [tests/app](../tests/app/) | Ngân hàng bài, đối chiếu SymPy và hành vi ứng dụng | `npm run test:content` |
| [tests/build](../tests/build/) | Ngoại tuyến, đường dẫn khoa học và SEO | `npm test` kiểm tra ngoại tuyến. Chạy `npm run build` trước `npm run test:seo` |
| [tests/tutor](../tests/tutor/) | Kiểm tra gia sư trên thiết bị | `node --import tsx tests/tutor/test-local.mjs` |
| [tests/shared](../tests/shared/) | Hàm đối chiếu và ngân hàng dùng chung cho các bộ kiểm thử độc lập | Dùng qua các bộ kiểm thử trên |

Các tệp cũ ở gốc đã được giữ nguyên trong [scripts/legacy](../scripts/legacy/). Hai tệp `run.js` và `run.cjs` ghi trực tiếp vào dữ liệu lớp 3. Chúng không nằm trong quy trình build hoặc kiểm thử.

Vitest chạy các tệp `*.test.ts` và `*.test.tsx` cạnh mã trong [src](../src/) bằng `npm run test:ui`. Công cụ dựng giao diện và dữ liệu mẫu nằm ở [src/test](../src/test/). Khi thêm bộ kiểm thử độc lập trong [tests](../tests/), nối lệnh chạy vào [package.json](../package.json).

## Triển khai và dữ liệu

- [api](../api/) chứa các hàm Vercel gọi [server](../server/). Kiểm tra [vercel.json](../vercel.json) khi sửa đường dẫn API. [public](../public/) chứa tài nguyên tĩnh.
- [CI](../.github/workflows/ci.yml) dùng [scripts/requirements.txt](../scripts/requirements.txt) để cài SymPy. Các tệp cấu hình TypeScript, Vite và Vitest nằm ở gốc repo.
- [content-rust](../content-rust/) tạo dữ liệu nội dung. Dùng `npm run content:check` để đối chiếu. Tạo lại `server/chat/freeCatalog.ts` từ [vendor](../vendor/) bằng `npm run free-llm:sync`.
- [Tài liệu vận hành](./) gồm [thanh toán](THANH-TOAN.md), [trợ lý](TRO-LY.md), [tiêu chí suy luận](TIEU-CHI-SUY-LUAN.md) và [báo cáo đánh giá](danh-gia/vong-1.md).
- Không đưa `node_modules/`, `dist/`, log, cache hoặc tệp chứa khóa riêng vào Git.
