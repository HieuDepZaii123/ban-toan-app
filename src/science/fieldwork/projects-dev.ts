import type { ScienceId } from "../catalog.ts";
import type { Project } from "./types.ts";

export const projects = {
  "thuat-toan": {
    question: ["Lộ trình ít chặng nhất có luôn là lộ trình nhanh nhất từ A đến E không?","Does the fewest-hop route from A to E also take the least time?"],
    context: ["Các cạnh một chiều, mỗi dòng là một lối đi. Thời gian không âm, không thay đổi trong cả lượt đi, không cộng thêm thời gian chờ. Có thể đến một tòa bằng nhiều đường.","Each row is a one-way connection. Times are nonnegative and fixed for a journey, without extra waiting. A building can be reached by multiple paths."],
    csv: `start,end,minutes
A,B,9
A,C,2
A,E,18
C,B,3
C,D,8
B,D,2
B,E,10
D,E,4
`,
    headers: [["Từ","From"],["Tới","To"],["Phút","Minutes"]],
    tasks: [
      ["Vẽ đồ thị có hướng, ghi thời gian cạnh. Đặt nhãn của A bằng 0 và các đỉnh khác bằng vô cực.","Draw the directed graph with times. Set A to 0 and all other labels to infinity."],
      ["Dùng Dijkstra, ghi lại đỉnh trước mỗi lần cải thiện nhãn. Chỉ kết thúc khi lấy E ra với nhãn nhỏ nhất hợp lệ.","Run Dijkstra, updating the predecessor on each improvement. Stop only when E is extracted with its smallest valid label."],
      ["Truy vết từ E về A, đảo thứ tự và cộng lại chi phí cạnh. So với đường ít cạnh nhất.","Trace from E back to A, reverse the path and sum the edge costs again. Compare with the fewest-edge path."],
    ],
    checks: [
      {
        prompt: ["Thời gian nhỏ nhất từ A tới E là bao nhiêu?","What is the minimum time from A to E?"],
        unit: ["phút","min"],
        value: 11,
        hint: ["Thử đi qua C để cải thiện nhãn B.","Try improving B through C."],
        steps: [["Sau A, C có nhãn 2. Qua C, nhãn B thành 5. Qua B, nhãn D giảm từ 10 xuống 7.","After A, C has label 2. Via C, B becomes 5. Via B, D drops from 10 to 7."],["Qua D, E giảm còn 11. Truy vết A → C → B → D → E có tổng 2 + 3 + 2 + 4 = 11.","Via D, E drops to 11. The recovered path A → C → B → D → E costs 2 + 3 + 2 + 4 = 11."]],
      },
      {
        prompt: ["Tiết kiệm bao nhiêu phút so với tuyến ít chặng nhất?","How many minutes are saved over the fewest-hop route?"],
        unit: ["phút","min"],
        value: 7,
        hint: ["Cạnh trực tiếp đi đúng một chặng.","The direct edge takes a single hop."],
        steps: [["Đi thẳng A → E mất 18 phút.","Direct A → E takes 18 minutes."],["Tiết kiệm 18 − 11 = 7 phút. Số cạnh và tổng thời gian là hai mục tiêu khác nhau.","Saving 18 − 11 = 7 minutes. Edge count and travel time are different objectives."]],
      },
    ],
    product: ["Nộp đồ thị, bảng nhãn, đường đi và mã từ chối thời gian âm. Thêm một ca không tới đích.","Submit the graph, label table, recovered path and code rejecting negative times. Include an unreachable destination test."],
    extend: ["Đổi thời gian cạnh C → B thành 12 phút. Tìm lại đường tối ưu và giải thích vì sao phải cập nhật cả đỉnh trước.","Change C → B to 12 minutes. Recompute the best route and explain why predecessor links must be updated."],
    sources: ["paths","heap","algorithms"],
    python: `from heapq import heappop, heappush
from math import inf
graph = {}
for r in rows:
    w = int(r["minutes"])
    if w<0:
        raise ValueError("negative edge")
    graph.setdefault(r["start"],[]).append((r["end"],w))

def route(start,end):
    queue = [(0,start)]
    dist, previous = {start:0}, {}
    while queue:
        d,u = heappop(queue)
        if d != dist[u]:
            continue
        if u==end:
            path = [u]
            while path[-1]!=start:
                path.append(previous[path[-1]])
            return d,path[::-1]
        for v,w in graph.get(u,[]):
            if d+w < dist.get(v,inf):
                dist[v],previous[v] = d+w,u
                heappush(queue,(d+w,v))
    return None

assert route("E","A") is None
duration,path = route("A","E")
direct = min(w for v,w in graph["A"] if v=="E")
print(duration,direct-duration)
`,
  },
  "lap-trinh-web": {
    question: ["Làm sao để bộ lọc trên trang web thay đổi đúng cả số đơn và tỉ lệ giao đúng giờ?","How can a web filter update both order counts and the on-time rate correctly?"],
    context: ["Một dòng là tổng đơn một khu trong một ngày. Mỗi cặp ngày và khu xuất hiện một lần. Số đúng giờ và tổng là số nguyên không âm, số đúng giờ không vượt tổng. Một khu có thể không có đơn. Tỉ lệ khi tổng bằng 0 không xác định.","Each row summarises one area on one day. Each day-area pair is unique. Counts are nonnegative integers and on-time orders cannot exceed the total. An area may have no orders. With total zero the rate is undefined."],
    csv: `day,area,ok,total
1,A,9,10
1,B,2,4
2,A,3,5
2,B,7,11
2,C,0,0
`,
    headers: [["Ngày","Day"],["Khu","Area"],["Đúng giờ","On time"],["Tổng","Total"]],
    tasks: [
      ["Tạo trang có tiêu đề, nhãn chọn khu, vùng thông báo và bảng. Viết hàm tính trên các dòng đã lọc, trả về null nếu tổng bằng 0.","Create a page with a heading, labelled area selector, status and table. Write a summary function for filtered rows returning null for zero total."],
      ["Đọc CSV ở máy chủ, kiểm tra kiểu và khóa trùng, trả JSON qua GET /api/orders. Khi đổi khu, lấy lại dữ liệu và cập nhật bảng.","Read CSV on the server, validate types and unique keys and return JSON via GET /api/orders. Fetch data and update the table on area changes."],
      ["Thử tất cả khu, riêng A, riêng C và khu lạ. Kiểm tra khi không có mạng, khi chỉ dùng bàn phím và khi cửa sổ hẹp.","Test all areas, A, C and an unknown area. Try loss of connection, keyboard-only input and narrow windows."],
    ],
    checks: [
      {
        prompt: ["Tỉ lệ đúng giờ của tất cả các khu là bao nhiêu phần trăm?","What is the on-time percentage across all areas?"],
        unit: ["%","%"],
        value: 70,
        hint: ["Cộng hai cột đếm trước khi chia.","Add both count columns before dividing."],
        steps: [["Có 9 + 2 + 3 + 7 = 21 đơn đúng giờ trên 10 + 4 + 5 + 11 = 30 đơn.","There are 9 + 2 + 3 + 7 = 21 on-time orders out of 10 + 4 + 5 + 11 = 30."],["100 × 21/30 = 70%. Dòng C không tạo thêm đơn.","100 × 21/30 = 70%. C adds no orders."]],
      },
      {
        prompt: ["Sau khi chỉ chọn A, trang phải hiện bao nhiêu phần trăm?","After selecting A only, what percentage should the page show?"],
        unit: ["%","%"],
        value: 80,
        hint: ["Giữ hai dòng của A.","Keep the two A rows."],
        steps: [["Số đúng giờ là 9 + 3 = 12 trên 10 + 5 = 15 đơn.","On-time counts sum to 9 + 3 = 12 out of 10 + 5 = 15 orders."],["12/15 = 80%. Chuyển sang C phải báo chưa có đơn, không hiện 0% hay NaN.","12/15 = 80%. Switching to C should show no orders rather than 0% or NaN."]],
      },
    ],
    product: ["Nộp trang chạy cục bộ, máy chủ, dữ liệu và kiểm thử. Ghi các bước khởi chạy, ảnh màn hình hẹp và cách tái hiện một lỗi đã sửa.","Submit a local page, server, data and tests. Include start instructions, a narrow-screen capture and reproduction steps for one fixed bug."],
    extend: ["Thêm bộ lọc theo ngày và kiểm thử việc đổi khu liên tục khi yêu cầu cũ về muộn.","Add a day filter and test rapid area changes when an earlier response arrives late."],
    sources: ["browser","labels","fetch","http","test","git"],
    python: `seen = set()
for r in rows:
    key = (r["day"],r["area"])
    if key in seen or not 0<=int(r["ok"])<=int(r["total"]):
        raise ValueError("duplicate or invalid row")
    seen.add(key)

def rate(area=None):
    group = [r for r in rows if area is None or r["area"]==area]
    total = sum(int(r["total"]) for r in group)
    return 100*sum(int(r["ok"]) for r in group)/total if total else None

assert rate("C") is None
print(rate(),rate("A"))
`,
  },
} satisfies Partial<Record<ScienceId, Project>>;
