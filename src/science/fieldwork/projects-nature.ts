import type { ScienceId } from "../catalog.ts";
import type { Project } from "./types.ts";

export const projects = {
  "vat-ly": {
    question: ["Từ cùng bảng vị trí, vì sao tốc độ trung bình và vận tốc trung bình lại khác nhau?","How can mean speed and average velocity differ for the same position log?"],
    context: ["Một xe chuyển động thẳng trên trục x có chiều dương sang phải. Coi x biến thiên tuyến tính giữa các lần ghi, không quay đầu thêm bên trong từng đoạn. Thời gian t tính bằng giây, vị trí bằng mét.","A cart moves on an x axis positive to the right. Assume position changes linearly between records with no additional turns inside a segment. Time is in seconds and position in metres."],
    csv: `t_s,x_m
0,2
2,8
5,8
7,0
10,5
`,
    headers: [["Thời gian (s)","Time (s)"],["Vị trí (m)","Position (m)"]],
    tasks: [
      ["Trên mặt phẳng tọa độ, đặt thời gian ở trục ngang, vị trí ở trục dọc. Nối các điểm theo thời gian.","Put time on the horizontal axis and position on the vertical axis. Connect points in time order."],
      ["Lấy chênh vị trí chia chênh thời gian trên từng đoạn. Đánh dấu lúc đứng yên và đổi chiều.","Divide each change of position by elapsed time. Mark stops and reversals."],
      ["So sánh tổng các độ dời có dấu với tổng các giá trị tuyệt đối rồi chia cho tổng thời gian.","Compare the sum of signed displacements with the sum of absolute values. Divide both by total elapsed time."],
    ],
    checks: [
      {
        prompt: ["Vận tốc trung bình theo trục x là bao nhiêu?","What is the average velocity along x?"],
        unit: ["m/s","m/s"],
        value: 0.3,
        hint: ["Chỉ cần vị trí đầu, cuối và tổng thời gian.","Use the two endpoint positions and total time."],
        steps: [["Độ dời là 5 − 2 = 3 m theo chiều dương.","Displacement is 5 − 2 = 3 m in the positive direction."],["Chia cho 10 s được 0,3 m/s.","Divide by 10 s to obtain 0.3 m/s."]],
      },
      {
        prompt: ["Tốc độ trung bình trên cả chuyến là bao nhiêu?","What is mean speed over the full journey?"],
        unit: ["m/s","m/s"],
        value: 1.9,
        hint: ["Cộng độ dài từng chặng, giữ cả thời gian dừng.","Add distances and include stopping time."],
        steps: [["Quãng đường bằng 6 + 0 + 8 + 5 = 19 m.","Distance equals 6 + 0 + 8 + 5 = 19 m."],["19/10 = 1,9 m/s, lớn hơn độ lớn của vận tốc trung bình.","19/10 = 1.9 m/s, larger than the magnitude of average velocity."]],
      },
    ],
    product: ["Nộp đồ thị vị trí, bảng vận tốc từng đoạn có dấu và kiểm tra quãng đường không nhỏ hơn độ lớn độ dời.","Submit a position graph and signed segment velocities. Confirm distance is at least absolute displacement."],
    extend: ["Bỏ giả định tuyến tính. Nếu xe có thể quay đầu giữa hai mốc, đại lượng nào chỉ còn là cận dưới?","Remove the linearity assumption. If turns are possible between records, which computed quantity becomes a lower bound?"],
    sources: ["motion"],
    python: `points = [(int(r["t_s"]),int(r["x_m"])) for r in rows]
distance = 0
for (t,x),(u,y) in zip(points,points[1:]):
    if u<=t:
        raise ValueError("time must increase")
    distance += abs(y-x)
elapsed = points[-1][0] - points[0][0]
delta = points[-1][1] - points[0][1]
assert elapsed > 0 and distance >= abs(delta)
print(delta/elapsed, distance/elapsed)
`,
  },
  "hoa": {
    question: ["Tỉ lệ số nguyên tử và tỉ lệ khối lượng trong glucose khác nhau thế nào?","How do atom and mass ratios differ in glucose?"],
    context: ["Chỉ tính từ dữ liệu cho trước. Xét công thức phân tử C₆H₁₂O₆. Dùng khối lượng mol nguyên tử làm tròn C = 12, H = 1, O = 16 g/mol. Kết quả phụ thuộc quy ước làm tròn này.","Use only the provided data for the molecular formula C₆H₁₂O₆. Rounded atomic molar masses are C = 12, H = 1, O = 16 g/mol. Results depend on this approximation."],
    csv: `element,count,mass
C,6,12
H,12,1
O,6,16
`,
    headers: [["Nguyên tố","Element"],["Số nguyên tử","Atom count"],["Khối lượng mol (g/mol)","Molar mass (g/mol)"]],
    tasks: [
      ["Nhân số nguyên tử với khối lượng mol nguyên tử tương ứng để có đóng góp cho một mol phân tử.","Multiply counts by atomic molar masses for the contribution per mole of molecules."],
      ["Tính tỉ lệ khối lượng từng nguyên tố. Kiểm tra tổng trước khi làm tròn.","Calculate mass fractions. Check the sum before rounding."],
      ["Rút gọn tỉ lệ số nguyên tử theo ước chung lớn nhất. Phân biệt công thức đơn giản nhất và công thức phân tử.","Reduce counts by their greatest common divisor. Distinguish empirical from molecular formula."],
    ],
    checks: [
      {
        prompt: ["Khối lượng mol của glucose theo bảng là bao nhiêu?","What is glucose’s molar mass under these values?"],
        unit: ["g/mol","g/mol"],
        value: 180,
        hint: ["Không cộng các chỉ số nguyên tử với nhau để tính khối lượng.","Atom counts alone are not masses."],
        steps: [["Ba đóng góp lần lượt 72, 12 và 96 g/mol.","The contributions are 72, 12 and 96 g/mol."],["Tổng 72 + 12 + 96 = 180 g/mol theo số liệu làm tròn.","Total 72 + 12 + 96 = 180 g/mol using the rounded inputs."]],
      },
      {
        prompt: ["Carbon chiếm bao nhiêu phần trăm khối lượng?","What percentage of mass is carbon?"],
        unit: ["%","%"],
        value: 40,
        hint: ["Mẫu số là khối lượng của cả mol phân tử.","Use the entire molar mass as denominator."],
        steps: [["Khối lượng do C đóng góp là 6 × 12 = 72 g/mol.","Carbon contributes 6 × 12 = 72 g/mol."],["100 × 72/180 = 40%. Tỉ lệ số nguyên tử C lại là 6/24 = 25%.","100 × 72/180 = 40%. Its share of the atom count is 6/24 = 25%."]],
      },
    ],
    product: ["Nộp bảng khối lượng và phần trăm đầy đủ. Chỉ ra vì sao công thức đơn giản nhất CH₂O chưa định được số phân tử khối cụ thể.","Submit the full mass and percentage table. Explain why the empirical formula CH₂O alone cannot determine molecular mass."],
    extend: ["Thử tăng gấp đôi mọi số đếm. Dự đoán trước khối lượng mol và các phần trăm sẽ thay đổi ra sao.","Double all counts. Predict changes in molar mass and the percentages before calculating."],
    sources: ["composition"],
    python: `from fractions import Fraction as F
parts = {r["element"]:int(r["count"])*F(r["mass"]) for r in rows}
if len(parts)!=len(rows) or min(parts.values())<=0:
    raise ValueError("element or mass")
total = sum(parts.values())
share = {e:100*x/total for e,x in parts.items()}
assert sum(share.values())==100
print(float(total), float(share["C"]))
`,
  },
  "sinh-hoc": {
    question: ["Hai nơi có cùng số loài được ghi nhận thì các lượt quan sát có phân bố giống nhau không?","Do equal observed species counts imply the same distribution of sightings?"],
    context: ["Dữ liệu quan sát giả lập trong hai khoảng thời gian bằng nhau. Một lượt ghi có một loài. Cùng cá thể có thể được ghi nhiều lần. Chọn ngẫu nhiên hai phiếu khác nhau trong cùng công viên, mọi cặp đồng khả năng.","Simulated observations over equal time windows. Each record has one species. The same individual may appear repeatedly. Draw two distinct records within a park, with all pairs equally likely."],
    csv: `species,A,B
S1,4,8
S2,3,1
S3,3,1
`,
    headers: [["Loài","Species"],["Công viên A","Park A"],["Công viên B","Park B"]],
    tasks: [
      ["Cộng lượt ghi và đếm số loài có tần số dương ở từng nơi.","Total the records and count species with positive counts at each park."],
      ["Với n ≥ 2, tính n(n − 1)/2 cặp phiếu. Cộng số cặp cùng loài theo từng hàng.","For n ≥ 2 there are n(n − 1)/2 possible record pairs. Add same-species pairs by row."],
      ["Lấy 1 trừ xác suất cùng loài. So sánh hai nơi và nêu lý do không suy ra trực tiếp số cá thể.","Subtract the same-species probability from 1. Compare parks and explain why this cannot directly estimate individual counts."],
    ],
    checks: [
      {
        prompt: ["Ở A có bao nhiêu cặp phiếu khác loài, không phân biệt thứ tự?","How many unordered pairs have different species at A?"],
        unit: ["cặp","pairs"],
        value: 33,
        hint: ["Tính tổng số cặp rồi trừ số cặp cùng loài.","Subtract same-species pairs from all pairs."],
        steps: [["A có 10 phiếu, tức 45 cặp. Cặp cùng loài là 6 + 3 + 3 = 12.","A has 10 records and 45 pairs. Same-species pairs total 6 + 3 + 3 = 12."],["45 − 12 = 33 cặp khác loài, xác suất 33/45.","45 − 12 = 33 different-species pairs, probability 33/45."]],
      },
      {
        prompt: ["Ở B, xác suất hai phiếu khác loài là bao nhiêu? Nhập phân số hoặc số từ 0 đến 1.","At B what is the probability of different species? Enter a fraction or a number from 0 to 1."],
        unit: ["xác suất","probability"],
        value: 0.37777777777777777,
        tolerance: 0.00005,
        hint: ["Hai loài chỉ có một lượt nên không tạo được cặp cùng loài.","Species with a single record form no same-species pairs."],
        steps: [["B có 45 cặp, trong đó 8 × 7/2 = 28 cặp của S1.","B has 45 pairs, including 8 × 7/2 = 28 pairs of S1."],["Xác suất bằng (45 − 28)/45 = 17/45, xấp xỉ 0,3778.","The probability is (45 − 28)/45 = 17/45, about 0.3778."]],
      },
    ],
    product: ["Vẽ hai biểu đồ cùng thang đo, ghi số loài và xác suất khác loài. Ghi rõ đây là tần suất quan sát, không suy ra quy mô quần thể.","Plot both parks on the same scale, showing observed richness and probability of different species. Distinguish sightings from population size."],
    extend: ["Tính lại khi rút có hoàn lại. Giải thích vì sao mẫu số và xác suất đều thay đổi.","Repeat with replacement. Explain why the denominator and probability change."],
    sources: ["species","conditional"],
    python: `from math import comb
def pairs(key):
    counts = [int(r[key]) for r in rows]
    if min(counts)<0 or sum(counts)<2:
        raise ValueError("sample size")
    all_pairs = comb(sum(counts),2)
    return all_pairs-sum(comb(x,2) for x in counts), all_pairs
a,_ = pairs("A")
b,n = pairs("B")
print(a, b/n)
`,
  },
  "thong-ke": {
    question: ["Nếu nhóm nhỏ trả lời nhiều hơn, con số chung có đại diện cho toàn trường không?","If a smaller group responds more often, does the pooled result represent the whole school?"],
    context: ["Hai khối không giao nhau và phủ toàn trường. Cột yes là số chọn thêm giờ thư viện. Khi hiệu chỉnh, giả định người trả lời đại diện cho từng khối của mình, chưa có bằng chứng bảo đảm giả định này.","Two disjoint groups cover the school. The yes column counts votes for longer library hours. Adjustment assumes respondents represent their group, which is not guaranteed."],
    csv: `group,population,replies,yes
A,200,80,64
B,800,20,6
`,
    headers: [["Khối","Group"],["Sĩ số","Population"],["Trả lời","Replies"],["Đồng ý","Yes"]],
    tasks: [
      ["Tính phần trăm đồng ý trong từng khối và tỉ lệ trả lời trên sĩ số.","Find each group’s approval rate and response rate."],
      ["Tính tỉ lệ gộp theo người trả lời, sau đó tính trung bình hai tỉ lệ với trọng số theo sĩ số.","Pool the replies, then weight group rates by their population shares."],
      ["Kiểm tra trọng số cộng thành 1. Nêu một lý do sai lệch vẫn còn trong mỗi khối.","Check that weights sum to 1. Give a reason bias could remain within each group."],
    ],
    checks: [
      {
        prompt: ["Trong nhóm đã trả lời, bao nhiêu phần trăm đồng ý?","What percentage of respondents agree?"],
        unit: ["%","%"],
        value: 70,
        hint: ["Mẫu số chỉ gồm các phiếu trả lời.","Use only responses as the denominator."],
        steps: [["Có 64 + 6 = 70 phiếu đồng ý trên 80 + 20 = 100 phiếu.","There are 64 + 6 = 70 yes votes in 80 + 20 = 100 replies."],["Tỉ lệ quan sát là 70%.","The observed share is 70%."]],
      },
      {
        prompt: ["Dùng trọng số sĩ số, tỉ lệ đồng ý ước tính toàn trường là bao nhiêu phần trăm?","What is the school-wide approval estimate weighted by group size?"],
        unit: ["%","%"],
        value: 40,
        hint: ["Khối A chiếm 20% học sinh, B chiếm 80%.","A holds 20% of pupils and B 80%."],
        steps: [["Tỉ lệ đồng ý trong A là 64/80 = 80%, trong B là 6/20 = 30%.","Approval is 64/80 = 80% in A and 6/20 = 30% in B."],["Tính 0,2 × 80 + 0,8 × 30 = 40%. Đây là ước tính theo giả định, không phải kết quả kiểm phiếu toàn trường.","0.2 × 80 + 0.8 × 30 = 40%. This is an assumption-based estimate, distinct from a census."]],
      },
    ],
    product: ["Nộp hai tỉ lệ với nhãn đúng đối tượng. Mô tả cách chọn ngẫu nhiên trong từng khối để kiểm tra lại.","Report both rates with their correct target groups. Describe random sampling within each group for a follow-up."],
    extend: ["Cho thêm 20 phiếu từ B trong đó 12 đồng ý. So sánh lại hai cách tính.","Add 20 more B responses with 12 yes votes and compare both estimates again."],
    sources: ["expected","conditional","simpson"],
    python: `from fractions import Fraction as F
pop = replies = yes = weighted = 0
for r in rows:
    n,m,y = (int(r[k]) for k in ["population","replies","yes"])
    if not (0 <= y <= m <= n and m>0):
        raise ValueError("counts")
    pop += n
    replies += m
    yes += y
    weighted += n*F(y,m)
print(100*yes/replies, float(100*weighted/pop))
`,
  },
} satisfies Partial<Record<ScienceId, Project>>;
