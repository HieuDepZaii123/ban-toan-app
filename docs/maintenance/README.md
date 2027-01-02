# Nhánh và pull request

Ảnh chụp kiểm kê ngày 2026-12-30, main `32dbba0423e9ebda08d9bf0a770363651f551f06`. Trạng thái có thể thay đổi; kiểm tra lại GitHub trước khi tích hợp.

## Hàng đợi PR

| PR | Nhánh nguồn | Trạng thái | Workflow CI đúng SHA |
| --- | --- | --- | --- |
| [#263](https://github.com/HieuDepZaii123/ban-toan-app/pull/263) Đăng nhập ở máy khác là dùng được gói đã gắn vào tài khoản | `feat/goi-theo-tai-khoan` | Chờ review | [success](https://github.com/HieuDepZaii123/ban-toan-app/actions/runs/52679126281) |
| [#262](https://github.com/HieuDepZaii123/ban-toan-app/pull/262) Bản đồ kiến thức: mức vững cần bốn câu đúng, bớt cảnh báo thừa | `fix/ban-do-hieu-chinh` | Chờ review | [success](https://github.com/HieuDepZaii123/ban-toan-app/actions/runs/52582728717) |
| [#261](https://github.com/HieuDepZaii123/ban-toan-app/pull/261) Mở được /tai-khoan và /lo-trinh khi tải thẳng đường dẫn | `fix/trang-tai-khoan` | Chờ review | [success](https://github.com/HieuDepZaii123/ban-toan-app/actions/runs/52581250426) |
| [#260](https://github.com/HieuDepZaii123/ban-toan-app/pull/260) feat: DevOps learning track — Linux, Git, GitHub, commits, PRs, tests, CI/CD | `feat/devops-learning-track` | Nháp | [failure](https://github.com/HieuDepZaii123/ban-toan-app/actions/runs/52576942566) |
| [#259](https://github.com/HieuDepZaii123/ban-toan-app/pull/259) fix(learn): kiểm định BKT bằng câu mới không trợ giúp, tách xác nhận vận dụng | `fix/bkt-evidence-pr249` | Nháp | [success](https://github.com/HieuDepZaii123/ban-toan-app/actions/runs/52576862314) |
| [#257](https://github.com/HieuDepZaii123/ban-toan-app/pull/257) Adapt the ECC toolkit in .claude/ to this repo | `claude/nice-newton-3o9qtj` | Chờ review | Chưa thấy CI đúng SHA trong 100 run gần nhất |
| [#254](https://github.com/HieuDepZaii123/ban-toan-app/pull/254) Thêm phần vấn đề của giáo dục hiện nay và giải pháp của Bàn Toán | `feat/education-challenges-20261229` | Nháp | [success](https://github.com/HieuDepZaii123/ban-toan-app/actions/runs/52577456905) |
| [#253](https://github.com/HieuDepZaii123/ban-toan-app/pull/253) [QA ONLY] Kiểm thử tích hợp PR #99 và #165 trên main | `qa/integration-privacy-tutor-20261229` | Nháp | [success](https://github.com/HieuDepZaii123/ban-toan-app/actions/runs/52531140263) |
| [#242](https://github.com/HieuDepZaii123/ban-toan-app/pull/242) Sửa bảo mật CSV và tổng hợp sổ điểm theo tên nhất quán | `fix/classroom-csv-gradebook-20261229` | Chờ review | [success](https://github.com/HieuDepZaii123/ban-toan-app/actions/runs/52471118609) |
| [#202](https://github.com/HieuDepZaii123/ban-toan-app/pull/202) Phân tích dữ liệu: kiểm tra chất lượng, biểu đồ và bốn dự án thực hành | `feat/data-review-charts` | Chờ review | [success](https://github.com/HieuDepZaii123/ban-toan-app/actions/runs/52576248188) |
| [#201](https://github.com/HieuDepZaii123/ban-toan-app/pull/201) Kiểm tra độc lập bốn kiểm định thống kê bằng 1.021 mẫu SciPy | `test/statistics-scipy` | Chờ review | Chưa thấy CI đúng SHA trong 100 run gần nhất |
| [#165](https://github.com/HieuDepZaii123/ban-toan-app/pull/165) Làm mới giao diện gia sư AI: màn chào, câu thử nhanh, mở lời giải từng bước | `feat/gia-su-giao-dien` | Nháp | [success](https://github.com/HieuDepZaii123/ban-toan-app/actions/runs/52530971800) |
| [#140](https://github.com/HieuDepZaii123/ban-toan-app/pull/140) Gia sư nhận diện ngộ nhận, giải thích bằng ví dụ và cho thử lại | `feat/tutor-misconceptions-2612` | Chờ review | Chưa thấy CI đúng SHA trong 100 run gần nhất |
| [#99](https://github.com/HieuDepZaii123/ban-toan-app/pull/99) Bảo mật dữ liệu: mục Dữ liệu của tôi, công tắc sao lưu và quyền theo Luật Bảo vệ dữ liệu cá nhân | `feat/du-lieu-cua-toi` | Nháp | [success](https://github.com/HieuDepZaii123/ban-toan-app/actions/runs/52530952895) |
| [#86](https://github.com/HieuDepZaii123/ban-toan-app/pull/86) Đồng bộ logo, giữ tên miền Vercel đang hoạt động và sửa cấu hình Supabase | `fix/vercel-production` | Chờ review | Chưa thấy CI đúng SHA trong 100 run gần nhất |

Ưu tiên review các bản sửa route/tài khoản (#261, #263), chấm mức vững và bằng chứng học (#262, #259), rồi CSV (#242). Đây là thứ tự phân loại, không phải phê duyệt merge. CI xanh không thay thế việc review nội dung.

#253 là nhánh QA tích hợp #99 và #165; kiểm tra hai PR nguồn cùng nhánh QA để tránh tích hợp lặp. #201 là bộ đối chiếu thống kê; xem cùng thay đổi dữ liệu #202. Các PR còn lại giữ phạm vi độc lập.

## Kiểm kê nhánh

[branches.csv](branches.csv) ghi SHA để đối chiếu, [pull-requests.json](pull-requests.json) ghi đầu nhánh PR tại thời điểm kiểm kê.

- 1 nhánh main.
- 15 nhánh gắn với PR mở.
- 79 nhánh `merged-ancestor`: đầu nhánh là tổ tiên của main và không có PR mở. Đây là danh sách ứng viên dọn sau khi kiểm tra lại, chưa xóa.
- 137 nhánh `unmerged-no-open-pr`: chưa là tổ tiên của main, không có PR mở. Có thể đã squash/cherry-pick hoặc còn công việc riêng; không suy ra là nhánh bỏ đi.

Trước khi xóa ứng viên, fetch lại, kiểm tra SHA không đổi, kiểm tra PR mở và `git merge-base --is-ancestor origin/<nhánh> origin/main`. Với nhánh squash/cherry-pick, review diff và PR lịch sử thay vì chỉ dựa vào tên hoặc tuổi nhánh. Không force-push nhánh đang có người khác làm.

## Quy ước cho thay đổi mới

- `fix/<noi-dung>` cho sửa lỗi, `feat/<noi-dung>` cho tính năng, `chore/<noi-dung>` cho tổ chức repo, `qa/<noi-dung>` cho tích hợp thử.
- Một PR có một mục tiêu, mô tả SHA đã kiểm thử và các giới hạn còn lại.
- Dùng nhãn `bug`, `enhancement`, `documentation` hiện có; giữ nguyên các nhãn bổ sung.
- Không đổi tên hàng loạt nhánh đang mở PR. Chỉ đóng PR trùng sau khi đối chiếu phần thay đổi duy nhất và xác nhận PR thay thế.

[Về mục lục](../README.md)
