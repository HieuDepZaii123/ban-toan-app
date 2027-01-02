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

## Tư liệu Bàn Toán (`server/chat/grounding.ts`)

Trước khi gọi mô hình, server tìm dạng bài gần nhất với câu hỏi trong chính nội dung app: 193 dạng bài theo chủ đề (`src/content/dang`) và 159 dạng bài lớp 1–12 (`src/content/grades/dang`). Mỗi dạng có cách nhận dạng, phương pháp, lỗi hay gặp và một ví dụ đã kiểm bằng SymPy. Một hoặc hai dạng khớp nhất được nối vào lời dặn, kèm đường dẫn tờ trong app. Câu ngoài toán hoặc không đủ giống thì không gắn gì.

- Tìm bằng BM25 trên chữ đã bỏ dấu, bỏ số (đề khác số vẫn cùng dạng); lớp học sinh tự chọn được ưu tiên. Chạy ngay trên server, không gọi dịch vụ ngoài, không lưu câu hỏi.
- Ở chế độ gợi ý, nếu học sinh hỏi đúng ví dụ mẫu thì bỏ đáp số mẫu khỏi lời dặn.
- Lời dặn thêm cách trình bày theo cấp học (tiểu học, THCS, THPT) khi biết lớp (`gradeGuide` trong `server/chat/learning.ts`).
- Đây không phải huấn luyện mô hình: không gửi dữ liệu học sinh đi đâu để huấn luyện.

Đo: `tsx scripts/tutor/grounding-eval.ts [out.json] [--plain]` dùng 352 bài luyện của app (không nằm trong chỉ mục) làm câu hỏi. `scripts/tutor-grounding.test.ts` chặn khi mức tìm đúng tụt.

Đo với mô hình thật: `tsx scripts/tutor/live-eval.ts out.json --n=40` (cần khóa mô hình, khoảng 160 lượt gọi), hoặc chạy tay workflow **Tutor live eval** trên GitHub sau khi thêm secret `AI_GATEWAY_API_KEY` hoặc `GROQ_API_KEY`. Báo cáo tỉ lệ đúng đáp số (chế độ giải) và tỉ lệ lộ đáp số (chế độ gợi ý), trước và sau tư liệu.

## Thắc mắc của người học (`server/chat/doubts.ts`, `server/chat/explainCards.ts`)

Gia sư nhận ra câu hỏi «vì sao», «là gì», «để làm gì», «khi nào dùng», «khác gì», «sai ở đâu» và trả lời bằng lý do, theo câu «Không chỉ giải được bài toán, mà còn hiểu được Toán học». Server tìm trong 1.375 thẻ giải thích của app (bài lớp 1–12, kiến thức chuyên đề THPT và đại học, «Vì sao công thức đúng», định lý, chuyên đề Lý, Hóa, Sinh, Kinh tế) và nối một hai thẻ khớp nhất vào lời dặn, kèm cách trả lời theo kiểu thắc mắc.

Khi không có mô hình (chế độ mẫu) hoặc mô hình lỗi, thắc mắc được trả lời bằng thẻ khớp nhất, ghi rõ là phần gần nhất trong Bàn Toán và đường dẫn tờ.

Đo: `tsx scripts/tutor/doubt-eval.ts` trên 101 câu thắc mắc kiểu học sinh (`scripts/tutor/doubts.json`, do người soạn bộ đo viết, không lấy từ tin nhắn thật). `scripts/tutor-doubts.test.ts` chặn khi mức tụt.

### Cách giảng dễ hiểu (`server/chat/pedagogy.ts`)

Mọi lời dặn gửi mô hình có thêm cách giảng: nối với điều học sinh đã biết, ví dụ cụ thể trước quy tắc, mỗi lượt một ý, mời đoán trước và hỏi một câu dẫn khi học sinh đang làm bài, nêu lỗi hay gặp cạnh cách đúng, kết bằng câu hỏi tự kiểm tra. Câu trả lời không cần mô hình và dữ liệu huấn luyện theo cùng khuôn (`teachAnswer` trong `server/chat/doubts.ts`). Nguồn nghiên cứu ghi ở đầu `pedagogy.ts`.

Thang dễ hiểu (`clarity`, bản Python ở `training/eval_tutor.py`) chấm cấu trúc câu trả lời: trả lời thẳng ở câu đầu, có ví dụ, có lý do, có lỗi hay gặp, kết bằng câu tự kiểm tra, không quá 220 từ. Thang này không đo độ đúng.

## Nguyên nhân lỗi sai (`src/lib/errorCauses.ts`, `server/chat/mistakes.ts`)

Khi học sinh hỏi «em sai ở đâu» hoặc dùng chế độ Kiểm tra bài làm, gia sư tìm bước sai đầu tiên và gọi tên nguyên nhân
tư duy theo 8 nhóm: đọc nhầm đề, thiếu kiến thức nền, áp quy tắc ra ngoài chỗ nó đúng, nhầm dấu, tính nhầm, bỏ qua điều kiện,
chọn sai cách làm, sai đơn vị. Cơ sở: Newman (1977), Radatz (1979), Matz (1982), Brown & Burton (1978), Norman (1981),
Durkin & Rittle-Johnson (2012). Mỗi câu trả lời có một cách sửa nhắm đúng nguyên nhân, bài ôn trong app, nhắc Sổ lỗi và
một câu tự kiểm tra. Bộ quy tắc chỉ lên tiếng khi chính dòng của học sinh cho thấy lỗi; còn lại mô hình chọn nhóm và
hỏi lại khi chưa chắc. Sổ lỗi (`/so-loi`) hiện «Có thể do…» cho từng câu và nút «Hỏi gia sư vì sao sai» (chỉ điền sẵn câu hỏi).
Đo: `tsx scripts/tutor-mistakes.test.ts` trên 111 bài làm tự soạn (không phải dữ liệu học sinh).

## Một kỹ năng, nhiều cách ra đề (`src/content/skills.ts`, `src/lib/skillCues.ts`)

Mã kỹ năng dùng chung: `<chủ đề>/<tên dạng>`, `lop<lớp>/dang/<tên dạng>`, và mã bài học để nguyên (như bản đồ kiến thức),
lấy từ nội dung có sẵn.
Gia sư nhận dạng bài theo cấu trúc (hình dạng phương trình, đại lượng trong bài toán đố) chứ không chỉ theo chữ, nên đề
đổi lời, đổi số, đổi bối cảnh vẫn tìm về đúng phương pháp. `scripts/tutor/variants.ts` sinh 15 dạng với số và cách viết
khác nhau: cách viết 0–2 để học, cách viết 3–4 cùng hạt giống khác để chấm khả năng chuyển giao. Đo:
`tsx scripts/tutor-transfer.test.ts`, kèm 31 đề viết lại bằng tay chưa dùng để chỉnh quy tắc.

## Huấn luyện mô hình riêng (`training/`)

Xem `training/README.md`: dữ liệu chỉ từ nội dung app, sổ Colab tinh chỉnh LoRA trên GPU miễn phí, chấm trước và sau, thẻ mô hình và script đăng Hugging Face (chỉ khi chủ dự án quyết định).

## Video bài giảng

Mỗi chủ đề có hai chỗ video trong `src/content/lectures.ts`: `basic` (Cơ bản) và `exam` (Chuẩn thi). `youtubeId` đang là chuỗi mẫu dài hơn 11 ký tự, nên trang không nhúng iframe.

Video «Cơ bản» xem miễn phí. Video «Chuẩn thi» chỉ mở cho mã Premium còn hạn; người chưa có Premium thấy một thẻ mời nâng cấp. Trang chỉ hiện mục video khi có ít nhất một id thật, nên trước đó không ai thấy ô trống. Video cũng hiện ở cuối mỗi bộ tài liệu `/tai-lieu/<tờ>`.

Khi có video thật, thay bằng id YouTube đúng 11 ký tự, ví dụ `dQw4w9WgXcQ`. Không commit file mp4. Iframe chỉ tải sau khi bấm **Xem video**, không tự phát.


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

## Gia sư trên máy (bản đang chạy trên trang)

Khi `VITE_TUTOR_ONLINE` khác `"true"` (trang hiện tại), khung chat chạy hoàn toàn trên máy học sinh: `src/chat/localTutor.ts` (bộ giải có kiểm chứng), rồi `src/chat/deviceTutor.ts` khi bộ giải chưa kiểm chứng được. Bước sau đọc bài làm sai để gọi tên nguyên nhân (`server/chat/mistakes.ts`) hoặc trả lời thắc mắc bằng thẻ giải thích (`server/chat/doubts.ts`), tải khi cần, không gửi câu hỏi ra ngoài.

Đo bằng `tsx scripts/tutor/live-device-eval.ts` (trước) và `--after` (sau), trên bộ giữ kín:

| | Trước | Sau |
| :-- | --: | --: |
| Bài làm sai gọi đúng nguyên nhân (59 bài) | 0% | 88,1% |
| Bài làm đúng bị báo sai (8 bài) | 0 | 0 |
| Thắc mắc có đủ ý chính (101 câu) | 4% | 38,6% |
| Bài luyện giải đúng (120 bài) | 3,3% | 3,3% |

### Bản sửa: nói «chưa chắc» thay vì trả lời lạc đề

Thắc mắc chỉ được giảng đầy đủ khi khớp rõ một thẻ (`clearMatch` trong `server/chat/doubts.ts`); khớp lỏng thì gia sư nói thẳng là chưa chắc và chỉ bài gần nhất. Lỗi mà bộ kiểm tra chỉ khá chắc (thường là đơn vị, đọc đề) được nói như khả năng: «Có thể bạn sai do…».

Đọc tay từng câu trả lời (người chấm là trợ lý soạn bản sửa, nên là đánh giá của một người):

| | Trước | Sau |
| :-- | --: | --: |
| 101 thắc mắc cũ: trả lời chắc chắn mà lạc đề | 24 trên 79 | 4 trên 28 |
| 40 thắc mắc mới (`scripts/tutor/doubts-held2.json`, viết sau khi chọn ngưỡng): trả lời chắc chắn mà lạc đề | khoảng 12 trên 37 | 1 trên 12 |
| Bài làm sai gọi đúng nguyên nhân (59) | 52 | 58 |
| Bài làm đúng bị báo sai (12) | 0 | 0 |

Ngưỡng được chọn khi nhìn bộ 101 câu, nên con số trên bộ đó lạc quan; bộ 40 câu mới chưa dùng để chọn gì.

