# Kiểm tra kết quả bằng Lean 4

Chạy ở thư mục gốc của dự án đã cài các gói npm. Đã thử với Lean 4.24.0, không cần Mathlib. Chương trình ưu tiên biến môi trường LEAN_BIN, sau đó đến ../lean-4.24.0-windows/bin/lean.exe, cuối cùng tìm lean trên PATH.

```powershell
npm.cmd run check:lean
npm.cmd run check:lean -- "Tính đạo hàm của (x-2)^3"
npm.cmd run check:lean -- "Tìm nguyên hàm của x²-3x+2"
npm.cmd run check:lean -- "Chứng minh x(x-1)(x-2)=0"
```

Nếu đưa các tệp vào một bản dự án khác, giữ nguyên đường dẫn và thêm mục "check:lean": "tsx scripts/check-lean.ts" vào scripts trong package.json.

## Phạm vi xác nhận

- Đề đa thức một biến theo cú pháp của polyTutor. Trình chuyển đổi đọc biểu thức đã chuẩn hóa và đọc công thức kết quả từ câu trả lời. Lean chỉ nhận mã do mẫu cố định tạo ra. Chưa kiểm chứng bộ đọc tiếng tự nhiên hay toàn bộ lời giải bằng lời.
- Với đẳng thức đúng, Lean chứng minh hai biểu thức bằng nhau trong mọi vành giao hoán. Với phản ví dụ, Lean tính lại hai vế tại số nguyên mà gia sư đưa ra.
- Với đạo hàm hình thức của đa thức, kiểm tra f(x+h) = f(x) + h d(x) khi h² = 0 trong mọi vành giao hoán. Điều kiện này giữ lại hệ số bậc nhất của h. Với nguyên hàm, áp dụng ngược phép kiểm tra sau khi nhân cả hai vế với 360360 để khử mẫu. Hằng số cộng tùy ý bị triệt tiêu. Chưa dùng định nghĩa giới hạn trên số thực.
- Workshop.lean kiểm tra hệ thức vectơ đường trung bình, định thức nhân đôi, hệ thức trung tuyến và tích vô hướng trong định lý góc nội tiếp chắn nửa đường tròn. Với đường song song cần loại trừ suy biến và trùng đường. Định lý diameter_dot chứng minh tích vô hướng bằng 0 khi đỉnh cách trung điểm một khoảng bằng bán kính. Xưởng kiểm tra riêng hai cạnh khác 0. Lean kiểm tra định lý tổng quát khi chạy lệnh, không chạy trên từng hình trong trình duyệt.
- Nếu Lean dừng, quá hạn hoặc không chứng minh được, lệnh thất bại. Điều đó chưa đủ để kết luận đề sai. Lệnh mặc định kiểm tra thêm việc từ chối một đạo hàm cố ý sai.
- Chạy riêng trên máy. Chưa có nút kiểm chứng trên trang web. Không dùng tệp Lean do người lạ gửi làm đầu vào.

## Ptolemy trên bảng dựng 2D

Chạy `npm run check:board-lean` từ thư mục gốc để kiểm tra [định lý tổng quát](Ptolemy.lean) và các yêu cầu mẫu gửi tới Lean. Phần này chỉ cần Lean cơ bản.

Với bốn điểm bất kỳ, đặt x = AB·CD, y = AD·BC, z = AC·BD. Sau khi tịnh tiến A về gốc, gọi k là hai lần định thức có ba hàng (u, v, u² + v²) của B, C, D và q = z² − x² − y². Lean chứng minh q² + k² = 4x²y². Vì x, y, z không âm, suy ra z ≤ x + y. Dấu bằng tương đương với k = 0 và q ≥ 0. Điều kiện dấu phân biệt các thứ tự điểm và vẫn dùng được khi có độ dài bằng 0.

- Khi bốn đỉnh theo thứ tự quanh tứ giác lồi, B và D nằm về hai phía của AC. Định lý khi đó quy dấu bằng về k = 0. Nút kiểm chứng yêu cầu Lean chứng minh điều kiện này từ các liên kết dựng hình, với giả thiết giữ thứ tự lồi.
- Khi xét riêng tọa độ, Lean kiểm tra cả hai điều kiện bằng số nguyên sau khi đổi tỉ lệ chung. Cách này dùng được cả khi hình lõm, tự cắt, thẳng hàng hoặc trùng điểm. Tọa độ làm tròn có thể mất đẳng thức đúng về mặt dựng hình.

## Ptolemy trong không gian

Trong **Dựng hình không gian**, chọn **Xét bốn điểm** rồi chọn lần lượt bốn điểm. Xưởng giữ đủ ba tọa độ. Có thể chọn lặp vì bất đẳng thức vẫn đúng khi có độ dài bằng 0.

Trong `Ptolemy.lean`, định lý `ptolemy3D` dùng cùng x, y, z và q như trên. Lấy A làm gốc, đặt u = AB, v = AC, w = AD là ba vectơ. Khi đó q² + 4‖‖u‖²(v × w) − ‖v‖²(u × w) + ‖w‖²(u × v)‖² = 4x²y². Suy ra z ≤ x + y. Dấu bằng xảy ra đúng khi q ≥ 0 và q² = 4x²y². Không cần giả thiết đồng phẳng. Lean kiểm tra hai điều kiện trên tọa độ hiện tại sau khi nhân cùng một lũy thừa của 10.

## Hình học trên số thực với Mathlib

Gói Lean trong thư mục này dùng phiên bản 4.24.0 và cố định các phụ thuộc trong lake-manifest.json. Cần Git và Lake đi kèm Lean. Có thể đặt LEAN_BIN_DIR trỏ đến thư mục chứa lake và lean. Trên Windows, tập lệnh cũng tìm lean-4.24.0-windows/bin cạnh thư mục gốc dự án.

Từ thư mục gốc, chạy lần đầu với kết nối mạng để lấy các mô-đun số thực và chiến thuật ring1 cùng các phụ thuộc của chúng.

```powershell
npm.cmd run setup:mathlib
```

Kiểm tra lại khi đã có thư viện trên máy.

```powershell
npm.cmd run check:mathlib
```

RealWorkshop.lean dùng bình phương khoảng cách. Phép tịnh tiến chung bảo toàn đại lượng này. Ảnh đối xứng của một điểm cách đều từng điểm trên trục so với điểm gốc. Mệnh đề thứ ba kết hợp hai phép biến hình. Mệnh đề đường kính suy ra tích vô hướng bằng 0 từ đẳng thức hai bán kính. Cần kiểm tra riêng hai cạnh không suy biến khi diễn giải thành góc vuông. Workshop.lean còn chứa hai hệ thức đại số về tịnh tiến và đối xứng chạy được bằng Lean cơ bản.

Trên bảng dựng, chọn quan hệ và các điểm rồi mở phần tìm sâu. Chọn Đối xứng trục hoặc Tịnh tiến để quy định bước đầu tiên. Những bước sau vẫn được tìm tự động. Tọa độ dùng để sàng lọc, bộ đại số ký hiệu kiểm tra quan hệ cần thiết. Khi có cách dựng đường tròn đường kính cho hai cạnh chung đỉnh, mở Tự chứng minh góc vuông để thực hành ba bước có phản hồi. Đây là bài trắc nghiệm theo hình, chưa chấm chứng minh tự luận.



## Kiểm chứng nội dung bài học

Chạy `npm run check:content-lean`. Lệnh dùng Lean 4.24 lõi, không cần Mathlib, nên chạy được với gói Lean rút gọn mà CI và máy chủ đã dùng. Lean lấy theo biến LEAN_BIN, hoặc LEAN_BIN_DIR/lean, hoặc lean trên PATH. Cần python3.

- `lean/content/*.lean` chứa định lý tổng quát và ví dụ của các dạng bài: biểu thức đối xứng Vi-ét, quy nạp tổng dãy số, đếm trực tiếp cho tổ hợp, tâm tỉ cự và tổng bình phương khoảng cách, đường trung bình, đẳng thức đường chéo hình bình hành, nguyên hàm đa thức bằng số đối ngẫu, mệnh đề Modigliani–Miller có và không có thuế, cực đại của lý thuyết đánh đổi, và phần an ninh mạng (`BaoMat.lean`): tính chất lấy dư, nghịch đảo theo mô-đun là duy nhất, Fermat và Euler kiểm trọn trên mọi số dư, RSA giải mã đúng mọi tin nhắn với $n=55$ và $n=3233$, Diffie–Hellman luôn cho cùng khóa với mọi $p,g,a,b$, nghịch lý ngày sinh tính đúng bằng số hữu tỉ, và Caesar, affine giải mã đúng mọi chữ. Lệnh biên dịch với `-DwarningAsError=true`, nên một `sorry` hay một cảnh báo cũng làm lệnh thất bại.
- `scripts/lean_checks.py` chuyển mọi phép kiểm SymPy dạng số học trong dạng bài, bài nâng cao, dạng bài lớp 1–12 và chuyên đề mở rộng sang Lean rồi chứng minh bằng `grind`. Phạm vi gồm số hữu tỉ, đa thức với biến lấy mọi giá trị hữu tỉ, vectơ một chiều, và biểu thức số nguyên có `Mod`, `igcd`, lũy thừa số mũ lớn (kiểm trên `Int` bằng `native_decide`). Tích phân, giới hạn, căn, logarit, hàm mũ, lượng giác, số thập phân và phép chia cho biểu thức có biến nằm ngoài phạm vi và vẫn do SymPy kiểm.
- Lean lõi không có số thực, nên các kết quả về tích phân, giới hạn và hàm siêu việt chưa được hình thức hóa ở đây. Phần đó cần Mathlib như `RealWorkshop.lean`.

## Bài Mathlib trong phần Toán trong lập trình

Các chứng minh hiện trên trang `/khoa-hoc/python` (mục Mathlib) nằm trong `src/science/mathlib/lessons.ts`. Chạy `npm run check:mathlib-lessons` để biên dịch từng đoạn với Lean 4.24 và Mathlib cố định ở trên; lệnh tự tải bộ đệm Mathlib cho đúng các mô-đun được import (thêm `--no-fetch` khi đã có). Bài luyện điền số được kiểm hai lần: đáp số đúng phải qua, đáp số sai phải bị Lean từ chối. CI chạy lệnh này trong job "Mathlib lessons in Lean".
