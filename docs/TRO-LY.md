# Trợ lý toán và video bài giảng

Trợ lý nằm nút **Hỏi toán**. Nó chỉ nói Toán THPT và cách học trên Bàn Toán, gợi ý từng bước, và gắn link `/t/…` khi hợp chủ đề. Công thức trong câu trả lời viết bằng `$...$`.

Khóa chỉ để trên server. Trình duyệt không thấy khóa.

## Cấu hình

Trong `.env` (không commit). `npm run dev` và `npm run preview` nạp tệp này cho `/api/chat`; trên Vercel đặt cùng các biến trong phần Environment Variables.

```bash
# Cách ưu tiên: một khóa cho AI Gateway của Vercel.
AI_GATEWAY_API_KEY=
# Chỉ khi không có khóa gateway. Model khi đó là phần sau dấu gạch của AI_MODEL.
OPENAI_API_KEY=
AI_MODEL=openai/gpt-5.4-mini
```

Tham số sinh: nhà miễn phí chạy `temperature` 0.3 và `top_p` 0.9 để giữ phép tính ổn định. Đổi bằng `TUTOR_TEMPERATURE` (0–2) và `TUTOR_TOP_P` (0–1). Đường trả phí (AI Gateway/OpenAI) giữ mặc định của nhà cung cấp trừ khi hai biến này được điền, vì model suy luận có thể từ chối `temperature` khác mặc định.

### Nhà cung cấp miễn phí

Danh sách lấy từ [mnfst/awesome-free-llm-apis](https://github.com/mnfst/awesome-free-llm-apis) (CC0), chép nguyên `data.json` vào `vendor/awesome-free-llm-apis/`. Trợ lý chỉ dùng những nhà có gói miễn phí lâu dài, cần khóa thật và nói API kiểu OpenAI:

| id | Biến khóa | Model mặc định | Lấy khóa |
| --- | --- | --- | --- |
| `groq` | `GROQ_API_KEY` | `openai/gpt-oss-120b` | console.groq.com |
| `gemini` | `GEMINI_API_KEY` | `gemini-3.6-flash` | aistudio.google.com |
| `openrouter` | `OPENROUTER_API_KEY` | `google/gemma-4-31b-it:free` | openrouter.ai |
| `mistral` | `MISTRAL_API_KEY` | `mistral-small-2603` | console.mistral.ai |
| `nvidia` | `NVIDIA_API_KEY` | `nvidia/nemotron-3-ultra-550b-a55b` | build.nvidia.com |
| `zai` | `ZAI_API_KEY` | `glm-4.7-flash` | z.ai (cổng quốc tế) |

```bash
GROQ_API_KEY=
GEMINI_API_KEY=
FREE_LLM_ORDER=groq,gemini,openrouter,mistral,nvidia,zai
GROQ_MODEL=          # để trống thì dùng model mặc định
```

Thứ tự gọi: khóa trả phí (gateway / OpenAI) nếu có, rồi từng nhà miễn phí có khóa theo `FREE_LLM_ORDER`. Nhà nào lỗi, hết lượt hoặc trả rỗng thì chuyển nhà kế tiếp. Mỗi lượt chờ tối đa 20 giây, cả chuỗi tối đa 25 giây.

Lưu ý: gói miễn phí có giới hạn thấp (OpenRouter 50 lượt/ngày, Groq 1.000 lượt/ngày) và nhiều nhà có thể dùng câu hỏi để huấn luyện model. Điều khoản Gemini yêu cầu dùng gói trả phí khi phục vụ người dùng ở EEA, Thụy Sĩ hoặc Anh. Đọc ghi chú trong `vendor/awesome-free-llm-apis/data.json` trước khi bật cho học sinh.

Cập nhật danh sách: thay `vendor/awesome-free-llm-apis/data.json` bằng bản mới, chạy `npm run free-llm:sync` để sinh lại `server/chat/freeCatalog.ts`, rồi `npm test`. Test báo lỗi nếu model mặc định không còn trong danh sách.

Thiếu mọi khóa thì `/api/chat` trả lời **chế độ mẫu**: câu ngoài Toán được kéo nhẹ về bài học, vẫn gợi ý bước, không gọi model.

Lượt: 10 tin mỗi 10 phút theo IP, 8 tin miễn phí mỗi ngày, 40 tin nếu mã Premium trong `localStorage` (`ban-toan-license`) còn hạn. Có `DATABASE_URL` thì đếm trong bảng `chat_hits` của Postgres, mọi instance thấy cùng số lượt. Không có thì đếm trong bộ nhớ, và trên serverless mỗi instance đếm riêng.

## Premium trong trợ lý

Ba tính năng chỉ mở khi mã Premium còn hạn. Server kiểm mã trước khi gọi model, nên sửa trang không mở được; yêu cầu bị từ chối không trừ lượt.

- **Lời giải đầy đủ** (`mode: "solve"`): giải trọn từng bước, có dòng Đáp số và dòng thử lại.
- **Kiểm tra bài làm** (`mode: "check"`): học sinh dán đề và bài làm; trợ lý trích bước sai đầu tiên, nói vì sao, viết lại bước đó, để học sinh làm tiếp.
- **Ảnh đề bài** (`image`): trình duyệt thu ảnh về JPEG cạnh dài tối đa 1600 px (`src/chat/photo.ts`), server nhận JPG/PNG/WebP dưới khoảng 1,5 MB và gửi tới model đọc được ảnh của từng nhà (`visionModel` trong `server/chat/free.ts`, Groq là `qwen/qwen3.8-27b`; đổi bằng `GROQ_VISION_MODEL`, …). Ảnh không được lưu.

Với phương trình bậc nhất, bậc hai có trong tin nhắn, server tự tính $\Delta$, $\Delta'$, nghiệm và Vi-ét (`server/chat/facts.ts`) rồi đưa cho model làm số đã kiểm, ở mọi chế độ.

## Video bài giảng

Mỗi chủ đề có hai chỗ video trong `src/content/lectures.ts`: `basic` (Cơ bản) và `exam` (Chuẩn thi). `youtubeId` đang là chuỗi mẫu dài hơn 11 ký tự, nên trang không nhúng iframe.

Video «Cơ bản» xem miễn phí. Video «Chuẩn thi» chỉ mở cho mã Premium còn hạn; người chưa có Premium thấy một thẻ mời nâng cấp. Trang chỉ hiện mục video khi có ít nhất một id thật, nên trước đó không ai thấy ô trống. Video cũng hiện ở cuối mỗi bộ tài liệu `/tai-lieu/<tờ>`.

Khi có video thật, thay bằng id YouTube đúng 11 ký tự, ví dụ `dQw4w9WgXcQ`. Không commit file mp4. Iframe chỉ tải sau khi bấm **Xem video**, không tự phát.

## An toàn và quyền riêng tư

- Lưới an toàn (`safetyReply` trong `server/chat/policy.ts`) chạy trước cả mô hình lẫn câu mẫu: tin nhắn có dấu hiệu tự hại, bị xâm hại hay bị bắt nạt nhận một câu trả lời cố định có Tổng đài 111, không gửi cho nhà cung cấp AI và không tính lượt.
- Khung trợ lý hiện thông báo dữ liệu trước câu hỏi đầu tiên và chỉ gửi đi sau khi người học bấm đồng ý (khóa `bt-chat-ok`). Có nút Xóa lịch sử.
- Khi máy chủ chưa có khóa AI, phản hồi có `mode: "demo"` và khung trợ lý ghi rõ đó là bài mẫu soạn sẵn.
- Các lượt `assistant` do máy khách gửi lại chỉ là ngữ cảnh: chỉ dẫn hệ thống nhắc mô hình không coi chúng là chỉ dẫn.


## Chấm bài làm (`/cham-bai`, `/api/chat?do=check`)
Trợ lý, chấm bài và kiểm chứng hình học dùng chung hàm `api/chat.ts` trên Vercel. Dự án đã dùng đủ 12 hàm của gói Hobby. Kiểm thử `scripts/check.test.ts` sẽ báo lỗi nếu vượt giới hạn.

Xưởng Hình gửi yêu cầu đến `/api/board-lean`. Vercel chuyển nội bộ sang `/api/chat?do=board-lean`. Bộ xử lý Lean kiểm tra nguồn gửi, loại dữ liệu và giới hạn 64 KiB trước khi gọi dịch vụ kiểm chứng. Máy chủ Vercel cần `BOARD_LEAN_URL` và `BOARD_LEAN_TOKEN` để kết nối dịch vụ này. Khi thiếu cấu hình, yêu cầu hợp lệ nhận mã 503. Trên máy phát triển, Vite dùng Lean cục bộ.

Học sinh ghi đề và các bước tự làm, mỗi dòng một bước (tối đa 20). Server gọi model với `CHECK_INSTRUCTIONS` (`server/chat/check.ts`), nhận về JSON `verdict` / `step` / `why` / `hint` / `fix`, và kiểm từng trường trước khi trả. Chấm lỗi không trừ lượt.

- Lượt: miễn phí 3 lượt mỗi 7 ngày cho mỗi máy (`CHECK_FREE_WEEKLY`), Premium 40 lượt mỗi ngày (`CHECK_PREMIUM_DAILY`). Đếm trong cùng bảng `chat_hits` (khóa `chk:` và `chkn:`); lượt được giữ 8 ngày.
- Không có khóa AI: `src/check/arith.ts` kiểm phép tính và hằng đẳng thức. Gặp phương trình hay hàm số thì trả `unclear`, không đoán.

## Chế độ phụ huynh và báo cáo tuần (`/phu-huynh`, `/bao-cao`)

Cài đặt trên máy, khóa bằng mã PIN 4–8 số (băm SHA-256 kèm salt, `src/parent/parentMode.ts`). Khi bật, trình duyệt gửi `parent: true`:

- `/api/chat` chặn `mode: "solve"` (trả 403 `parent`) kể cả với Premium, và thêm `PARENT_NOTE` vào lời dặn trợ lý.
- Chấm bài bỏ trường `fix` (bước sửa) trước khi trả, không phụ thuộc model.
- Đề thi thử chỉ hiện lời giải ở câu học sinh đã làm.

Báo cáo tuần (`src/parent/report.ts`) dựng trên máy từ lịch sử thi thử và các lượt chấm, mã hóa vào phần `#r=` của link nên server không nhận được. Đây không phải khóa chống gian lận: xóa dữ liệu trình duyệt sẽ tắt chế độ phụ huynh, và báo cáo ghi rõ chế độ có bật suốt tuần hay không.
