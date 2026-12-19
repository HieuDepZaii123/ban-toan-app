# Kho đề đánh giá

Sửa src/banks.rs. Choice dùng chỉ số từ 0, Number dùng sai số tuyệt đối tùy chọn.
Từ thư mục gốc dự án, dùng Cargo stable để chạy:

    npm run content:generate
    npm run content:check
    npm run typecheck

Lưu cả src/content/assessment.generated.ts cùng thay đổi nguồn Rust.
Web dùng tệp tạo sẵn nên không cần Cargo khi build.
Nếu dùng bản Rust cục bộ đặt cạnh thư mục repo, chạy trong PowerShell trước:

    $env:RUSTUP_HOME="$PWD\..\rust-local"
    $env:CARGO_HOME="$PWD\..\cargo-local"
    $env:Path="$env:CARGO_HOME\bin;$env:Path"

## Thư viện nội dung

Nguồn chính nằm trong src/library. Các tệp grades_lop01.rs đến grades_lop12.rs chứa sách, grades_explain_low.rs và grades_explain_high.rs chứa giải thích. practice.rs chứa câu luyện viết tay. formula_book.rs chứa sổ công thức. university.rs chứa mục lục và bài khởi động, các tệp theo chủ đề chứa bài học, câu hỏi và kiến thức. translations.rs chứa các từ điển JSON nhúng trong Rust, giữ riêng từng đường dẫn để tránh ghép nhầm bản dịch.

Chạy npm run content:generate từ gốc dự án sau khi sửa Rust. Lệnh này ghi lại các tệp dữ liệu TypeScript và từ điển, nên sửa nguồn Rust trước. Chạy npm run content:check để phát hiện chênh lệch mà không ghi tệp. Sau đó chạy npm run test:content và npm run build. Giữ cả nguồn và đầu ra trong cùng bản cập nhật.

Node::Undefined giữ nguyên trường tùy chọn có giá trị undefined. Thứ tự mảng và trường dữ liệu được giữ nguyên. Trình sinh câu hỏi theo mẫu, tìm kiếm, chấm điểm và giao diện vẫn chạy trong TypeScript. Không cần tải Rust vào trình duyệt.
