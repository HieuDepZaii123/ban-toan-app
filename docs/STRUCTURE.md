# Cấu trúc thư mục Bàn Toán

Kho ứng dụng nằm trong `repo/`; chạy lệnh npm tại thư mục này.

## Mã nguồn ứng dụng (`repo/src/`)

- `src/pages/`: route/page React, gồm trang chủ riêng `src/home/`, tìm kiếm, chấm bài, phụ huynh, kiến thức, thi luyện.
- `src/content/`: nội dung toán, dữ liệu theo lớp (`grades/`), kho kiến thức (`knowledge/`), đạng bài (`dang/`), đề biến đổi (`vary/`), phương pháp.
- `src/lib/`: tiện ích dùng chung, router, tìm kiếm, lưu trữ, định dạng.
- `src/ui/`: component hiển thị dùng lại, header/nav, CSS không tách component.
- `src/topic/`, `src/grades/`, `src/science/`, `src/methods/`: logic và component theo khu vực.
- `src/labs/`, `src/motion/`, `src/study/`, `src/workshop/`, `src/docs/`, `src/research/`, `src/thpt/`, `src/calc/`: tính năng lớn tách khỏi `pages/`.
- `src/parent/`, `src/premium/`, `src/chat/`, `src/check/`: state/logic/component hỗ trợ; page chính đặt trong `src/pages/`.
- `src/test/`: test harness và fixture (`src/test/fixtures/`).

## Backend và triển khai

- `server/`: handler Fetch `Request -> Response`, DB, chat, thanh toán.
- `api/`: wrapper Vercel gọi code trong `server/`.
- `public/`: file tĩnh phục vụ nguyên trạng, không sửa file generated.
- `scripts/`: build, sync generated file, kiểm tra số học/nội dung, test script.
- `docs/`: tài liệu vận hành và cấu trúc.
- `vendor/`: dữ liệu bên thứ ba kèm nguồn/license.
- `.github/`: CI. `.claude/`: skills/editor config của repo, không phải app code.

## Không coi là source cần sửa tay

`node_modules/`, `dist/`, log, cache, và file generated như `server/chat/freeCatalog.ts`. Khi `server/chat/freeCatalog.ts` stale, chạy `npm run free-llm:sync`, không sửa tay.

## Quy tắc đặt file mới

- Page React mới → `src/pages/<TenPage>.tsx`, route nối trong `src/App.tsx`.
- Component dùng lại → `src/ui/` hoặc feature folder tương ứng, không đặt rời ở `src/`.
- Utility dùng chung → `src/lib/`; fixture test → `src/test/fixtures/`.
- Test component cạnh source `*.test.tsx`; test logic/build trong `scripts/*.test.ts`.
- Không di chuyển `src/`, `server/`, `api/`, `public/`, `scripts/` sang thư mục gốc khác nếu không cập nhật `tsconfig*.json`, `vite.config.ts`, package scripts và Vercel config.
