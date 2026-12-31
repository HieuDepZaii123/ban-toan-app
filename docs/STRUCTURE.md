# Cấu trúc thư mục Bàn Toán

Chạy các lệnh npm từ thư mục gốc chứa `package.json`.

## Mã nguồn ứng dụng (`src/`)

- `src/pages/`: các trang tổng hợp và trang chưa có module chức năng riêng. Trang chủ nằm trong `src/home/`.
- Trang chức năng nằm cạnh logic, CSS và test của module: `src/calc/`, `src/classroom/`, `src/account/`, `src/check/`, `src/parent/`, `src/grades/`, `src/workshop/`, `src/docs/`, `src/teach/`, `src/thpt/`, `src/exams/`, `src/deepDive/`, `src/methods/`, `src/hoclech/`, `src/research/`, `src/premium/`, `src/plan/`. `src/App.tsx` vẫn là nơi nối route và lazy import.
- `src/pages/handbooks/`: giao diện sổ tay, hình minh họa, CSS và kiểm thử. Nội dung chuyên đề nằm trong `src/content/handbooks/`.
- `src/content/about/`: câu chuyện, điểm khác biệt và câu hỏi thường gặp dùng chung cho trang Giới thiệu và bản HTML do `scripts/build-seo.ts` tạo.
- `src/content/`: nội dung toán, dữ liệu theo lớp (`grades/`), kho kiến thức (`knowledge/`), dạng bài (`dang/`), đề biến đổi (`vary/`), phương pháp.
- `src/lib/`: tiện ích dùng chung, router, tìm kiếm, lưu trữ, định dạng.
- `src/ui/`: component hiển thị dùng lại, header/nav, CSS không tách component.
- `src/topic/`, `src/grades/`, `src/science/`, `src/methods/`: logic và component theo khu vực.
- `src/labs/`, `src/motion/`, `src/study/`, `src/workshop/`, `src/docs/`, `src/research/`, `src/thpt/`, `src/calc/`: tính năng lớn tách khỏi `pages/`.
- `src/parent/`, `src/premium/`, `src/chat/`, `src/check/`: state, logic, component và trang của từng tính năng.
- `src/test/`: test harness và fixture (`src/test/fixtures/`).

## Backend và triển khai

- `server/`: handler Fetch `Request -> Response`, DB, chat, thanh toán.
- `api/`: wrapper Vercel gọi code trong `server/`.
- `public/`: file tĩnh phục vụ nguyên trạng, không sửa file generated.
- `scripts/`: build, sync generated file, kiểm tra số học/nội dung, test script.
- `scripts/build/`: các hàm hỗ trợ Vite, chế độ ngoại tuyến và chính sách bảo mật script. Các lệnh build và test chạy từ `scripts/`.
- `scripts/tutor/`: bộ đánh giá gia sư và dữ liệu câu hỏi. Ví dụ: `node --import tsx scripts/tutor/tutor100-edges.mjs`.
- `content-rust/`: nguồn Rust và công cụ tạo nội dung. Đối chiếu bằng `npm run content:check`.
- `docs/`: tài liệu vận hành và cấu trúc.
- `vendor/`: dữ liệu bên thứ ba kèm nguồn/license.
- `.github/`: CI. `.claude/`: skills/editor config của repo, không phải app code.

## Không coi là source cần sửa tay

`node_modules/`, `dist/`, log, cache, và file generated như `server/chat/freeCatalog.ts`. Khi `server/chat/freeCatalog.ts` stale, chạy `npm run free-llm:sync`, không sửa tay.

## Quy tắc đặt file mới

- Page React mới → module chức năng hiện có; chỉ đặt trang tổng hợp vào `src/pages/`. Route nối trong `src/App.tsx`.
- Component dùng lại → `src/ui/` hoặc feature folder tương ứng, không đặt rời ở `src/`.
- Utility dùng chung → `src/lib/`; fixture test → `src/test/fixtures/`.
- Test component cạnh source `*.test.tsx`; test logic/build trong `scripts/*.test.ts`.
- Không di chuyển `src/`, `server/`, `api/`, `public/`, `scripts/` sang thư mục gốc khác nếu không cập nhật `tsconfig*.json`, `vite.config.ts`, package scripts và Vercel config.
