type Text = { vi: string; en: string };
export type Project = {
  title: Text;
  brief: Text;
  data: string;
  frequency: boolean;
  questions: { prompt: Text; answer: number; hint: Text }[];
  options: Text[];
  correct: number;
  reasoning: Text;
};
const both = (vi: string, en: string) => ({ vi, en });
export const projects: Project[] = [
  {
    title: both("Căng tin trường", "School canteen"),
    brief: both("Bạn phụ trách ca trưa. Mỗi ô là số phút chờ của một học sinh. Hãy chọn con số mô tả thời gian chờ điển hình và tìm lượt cần kiểm tra.",
      "You manage lunch service. Each cell is one pupil’s wait in minutes. Describe a typical wait and identify a visit to investigate."),
    data: "4; 5; 6; 4; 5; 30; 6; 5; 7",
    frequency: false,
    questions: [
      { prompt: both("Trung vị (phút)", "Median (min)"), answer: 5, hint: both("Xếp tăng rồi lấy số thứ 5.", "Sort and take the fifth value.") },
      { prompt: both("Vị trí ô vượt ngưỡng IQR", "Cell number outside the IQR fences"), answer: 6, hint: both("Đếm từ trái sang phải, bắt đầu từ 1.", "Count from the left starting at one.") },
    ],
    options: [both("Xóa lượt chờ dài nhất vì chắc chắn ghi sai.", "Delete the longest wait as a definite error."), both("Báo cáo trung vị và xác minh lượt chờ dài nhất.", "Report the median and investigate the longest wait.")],
    correct: 1,
    reasoning: both("Lượt 30 phút kéo trung bình lên 8 phút. Trung vị 5 phút ít bị ảnh hưởng hơn. Cần xem nhật ký trước khi kết luận có lỗi.", "The 30-minute wait raises the mean to 8 minutes. The median of 5 is less sensitive. Check the log before calling it an error."),
  },
  {
    title: both("Kho giày thể thao", "Sports shoe stock"),
    brief: both("Mỗi ô là cỡ giày của một đơn đặt hàng. Dùng biểu đồ tần số để đề xuất cỡ nên ưu tiên khi nhập thêm hàng.",
      "Each cell is the shoe size in one order. Use frequencies to decide which size to restock first."),
    data: "38; 39; 40; 39; 41; 38; 39; 40; 39; 42; 39; 40",
    frequency: true,
    questions: [
      { prompt: both("Cỡ được đặt nhiều nhất", "Most ordered size"), answer: 39, hint: both("Đọc nhãn của thanh dài nhất.", "Read the label of the longest bar.") },
      { prompt: both("Số đơn của cỡ đó", "Orders for that size"), answer: 5, hint: both("Đọc số ở cuối thanh.", "Read the count at the end of that bar.") },
    ],
    options: [both("Ưu tiên cỡ bán chạy trong mẫu và xem thêm các tuần khác.", "Prioritize the sample’s top size and check other weeks."), both("Chỉ nhập một cỡ vì khách sau sẽ đặt giống mẫu.", "Stock just one size because future orders will match this sample.")],
    correct: 0,
    reasoning: both("Cỡ 39 chiếm 5 trong 12 đơn. Bảy đơn còn lại thuộc các cỡ khác và mẫu nhỏ chưa đại diện cho cả mùa.", "Size 39 accounts for 5 of 12 orders. The other seven orders cover other sizes and one small sample may not represent the season."),
  },
  {
    title: both("Điện năng lớp học", "Classroom energy"),
    brief: both("Công tơ ghi điện năng mỗi ngày (kWh) trong 10 ngày. NA là ngày mất tín hiệu, dấu ? là bản ghi lỗi. Lập báo cáo từ các ngày có số đo.",
      "A meter tracked daily energy use (kWh) for ten days. NA means signal loss and ? is a corrupted reading. Report on the measured days."),
    data: "10; 12; NA; 14; 10; ?; 12; 14; 12; 12",
    frequency: false,
    questions: [
      { prompt: both("Số ngày có số đo hợp lệ", "Days with valid readings"), answer: 8, hint: both("Loại cả ô thiếu và ô sai định dạng khỏi phép tính.", "Exclude both missing and malformed cells from the calculation.") },
      { prompt: both("Trung bình các ngày có số đo (kWh)", "Mean on measured days (kWh)"), answer: 12, hint: both("Chia tổng 96 cho số ngày hợp lệ.", "Divide the total of 96 by the number of valid days.") },
    ],
    options: [both("Hai ngày bị thiếu chắc chắn không dùng điện.", "No electricity was used on the two unmeasured days."), both("Báo cáo số ngày có dữ liệu và tìm lại hai bản ghi.", "Report coverage and recover the two missing readings.")],
    correct: 1,
    reasoning: both("Chỉ biết tổng 96 kWh trong 8 ngày. Chưa thể xác định tổng cho cả 10 ngày nếu chưa có hai số đo còn lại.", "The known total is 96 kWh over eight days. The ten-day total requires the two other readings."),
  },
];
