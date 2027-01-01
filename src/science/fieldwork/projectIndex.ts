import type { ScienceId } from "../catalog.ts";
import type { Pair } from "./types.ts";

// Lightweight search entries. The full project data (CSV, tasks, Python) stays out of quick search.
// Keep topics and titles in step with projectByTopic; scripts/fieldwork-validate.ts checks coverage.
export type ProjectIndexItem = { topic: ScienceId; title: Pair; tags: string };

export const projectIndex: readonly ProjectIndexItem[] = [
  {
    topic: "ke-toan",
    title: ["Cửa hàng có lãi nhưng tiền mặt có tăng cùng mức không?", "Did cash increase by the shop’s profit?"],
    tags: "lợi nhuận tiền mặt dòng tiền lãi cửa hàng profit cash flow income statement accrual",
  },
  {
    topic: "du-lieu",
    title: ["Cửa hàng có thể công bố tỉ lệ giao đúng hẹn nào khi một mã bị lặp và một kết quả còn thiếu?", "Which on-time rate can the shop report with a duplicate ID and an unknown outcome?"],
    tags: "tỉ lệ đúng hẹn trùng mã dữ liệu thiếu làm sạch giao hàng on-time rate duplicate missing delivery",
  },
  {
    topic: "kinh-te",
    title: ["Trong mô hình của phiên chợ, ở đâu cung vừa bằng cầu và mức giá thấp hơn có gây thiếu hàng không?", "Where does supply equal demand in this market model, and would a lower price cause a shortage?"],
    tags: "cung cầu cân bằng giá thiếu hàng surplus shortage equilibrium price market",
  },
  {
    topic: "doi-song",
    title: ["Nên mua chung hay mua riêng gạch cho hai phòng nếu chỉ được mua nguyên hộp?", "Should two rooms share tile purchases or buy separately if only whole boxes are sold?"],
    tags: "gạch nguyên hộp diện tích làm tròn mua chung mua riêng tile boxes area rounding",
  },
  {
    topic: "python",
    title: ["Làm cách nào trả lời nhiều câu hỏi về từng khoảng ngày mà không cộng lại cả dãy?", "How can repeated date range queries avoid summing the whole range each time?"],
    tags: "tổng tiền tố prefix sum truy vấn khoảng ngày python range query",
  },
  {
    topic: "chuyen",
    title: ["Làm sao đếm đủ nghiệm nguyên dương của 1/x + 1/y = 1/n?", "How can we count every positive integer solution of 1/x + 1/y = 1/n?"],
    tags: "nghiệm nguyên dương phương trình ước số đếm divisor positive integer solutions olympiad",
  },
  {
    topic: "may-hoc",
    title: ["Mô hình đường thẳng có dự báo tốt hơn cách luôn đoán bằng trung bình tập học không?", "Does a fitted line beat a forecast that always uses the training mean?"],
    tags: "hồi quy đường thẳng mốc so sánh trung bình dự báo MAE regression baseline forecast machine learning",
  },
  {
    topic: "thuat-toan",
    title: ["Lộ trình ít chặng nhất có luôn là lộ trình nhanh nhất từ A đến E không?", "Does the fewest-hop route from A to E also take the least time?"],
    tags: "đồ thị có trọng số dijkstra đường đi ngắn nhất lộ trình nhanh nhất weighted graph shortest path",
  },
  {
    topic: "lap-trinh-web",
    title: ["Làm sao để bộ lọc trên trang web thay đổi đúng cả số đơn và tỉ lệ giao đúng giờ?", "How can a web filter update both order counts and the on-time rate correctly?"],
    tags: "bộ lọc trang web số đơn tỉ lệ đúng giờ javascript html bảng filter web dev",
  },
  {
    topic: "tai-chinh",
    title: ["Sau hai năm, khoản tiết kiệm mua được nhiều hơn bao nhiêu so với lúc đầu?", "How much more can the savings buy after two years?"],
    tags: "tiết kiệm lạm phát lãi kép sức mua purchasing power savings inflation",
  },
  {
    topic: "cau-truc-von",
    title: ["Phương án có nhiều nợ hơn có thực sự rẻ hơn theo chi phí vốn bình quân gia quyền (WACC)?", "Does more debt lower the weighted average cost of capital (WACC) in these scenarios?"],
    tags: "nợ WACC chi phí vốn đòn bẩy thuế capital structure leverage debt tax shield",
  },
  {
    topic: "dinh-gia",
    title: ["Nếu tiền thu ở năm cuối giảm, giá trị hiện tại ròng của dự án đổi dấu ở đâu?", "At what final cash inflow does the project’s net present value change sign?"],
    tags: "NPV giá trị hiện tại ròng dòng tiền dự án đầu tư net present value cash flow IRR",
  },
  {
    topic: "dinh-luong",
    title: ["Một quy tắc có còn tăng giá trị sau phí và đã từng giảm sâu nhất bao nhiêu?", "Does the rule gain after costs and how far does its value fall from a past peak?"],
    tags: "quy tắc giao dịch phí backtest sụt giảm drawdown lợi suất trading rule costs",
  },
  {
    topic: "vat-ly",
    title: ["Từ cùng bảng vị trí, vì sao tốc độ trung bình và vận tốc trung bình lại khác nhau?", "How can mean speed and average velocity differ for the same position log?"],
    tags: "vận tốc tốc độ trung bình vị trí thời gian chuyển động physics motion displacement",
  },
  {
    topic: "hoa",
    title: ["Tỉ lệ số nguyên tử và tỉ lệ khối lượng trong glucose khác nhau thế nào?", "How do atom and mass ratios differ in glucose?"],
    tags: "glucose công thức phân tử khối lượng mol tỉ lệ nguyên tử chemistry molar mass",
  },
  {
    topic: "sinh-hoc",
    title: ["Hai nơi có cùng số loài được ghi nhận thì các lượt quan sát có phân bố giống nhau không?", "Do equal observed species counts imply the same distribution of sightings?"],
    tags: "đa dạng sinh học số loài quan sát phân bố đồng đều sinh thái biodiversity species evenness",
  },
  {
    topic: "thong-ke",
    title: ["Nếu nhóm nhỏ trả lời nhiều hơn, con số chung có đại diện cho toàn trường không?", "If a smaller group responds more often, does the pooled result represent the whole school?"],
    tags: "tỉ lệ gộp trọng số nhóm thiên lệch không trả lời pooled proportion nonresponse weighting survey",
  },
  {
    topic: "lien-mon",
    title: ["Chọn phương án vận chuyển nào khi vừa tính thời gian giao hàng vừa tính tổng chi phí?", "Which transport option balances delivery time and total cost?"],
    tags: "liên môn vận tốc thời gian chi phí hàm bậc nhất kinh tế vật lý interdisciplinary speed cost linear",
  },
];
