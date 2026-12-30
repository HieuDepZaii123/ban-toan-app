# Xưởng Hình · Thẩm định lập luận theo bài toán

**Bản 4 · 16/12/2026 · Hình học Euclid phẳng và không gian**

**Bắt đầu bằng điều cần xác lập.** Cùng một hình vẽ có thể là bằng chứng đủ cho một bài toán tồn tại, gợi ý cho một phỏng đoán, hoặc phản ví dụ quyết định cho một khẳng định phổ quát. Hãy chọn mức bằng chứng theo câu hỏi trước khi xét cách trình bày.

Trong tài liệu, **G** là toàn bộ giả thiết và ràng buộc dựng hình, **K** là kết luận cần xét. Đây là hướng dẫn thẩm định và đặc tả đề xuất cho Xưởng Hình. Phần mềm chưa tự động kiểm tra toàn bộ các mục dưới đây.

## 1. Chọn mục tiêu và điểm dừng

| Việc cần làm | Khi nào đủ căn cứ để dừng? | Khi còn thiếu, nên làm gì? |
|---|---|---|
| Khám phá | Nêu được quy luật dự đoán, miền đã thử và trường hợp dễ phá vỡ quy luật | Thay đổi điểm tự do, giữ liên kết dựng và ghi rõ đây là phỏng đoán |
| Kiểm tra một hình | Kiểm tra đúng quan hệ trên dữ liệu đã cho, với độ chính xác phù hợp | Xác định tọa độ là số chính xác hay số đo |
| Chứng minh với mọi cấu hình | Có một lập luận hợp lệ bao phủ toàn miền | Chỉ ra nhánh còn mở hoặc phát biểu kết quả trên miền hẹp hơn |
| Bác bỏ khẳng định phổ quát | Có một cấu hình thỏa mọi giả thiết và làm kết luận sai, hoặc có chứng minh phủ định | Kiểm lại giả thiết dễ bị mất khi kéo hình |
| Chứng minh tồn tại | Có một đối tượng hợp lệ hoặc chứng minh gián tiếp rằng nó tồn tại | Nếu đề đòi dựng cụ thể, bổ sung quy trình bằng công cụ cho phép |
| Dựng hình với dữ liệu biến thiên | Nêu miền dựng được, trình tự, căn cứ từng phép dựng và chứng minh đầu ra thỏa đề | Nếu cần tìm tất cả nghiệm, xét đủ nhánh và loại nghiệm trùng theo quy ước đề bài |
| Chứng minh duy nhất | Đã có tồn tại và chứng minh mọi hai nghiệm hợp lệ trùng nhau theo nghĩa đã quy định | Tìm thêm nghiệm bằng đối xứng. Xác định khi nào hai hình được xem là một |
| Tìm quỹ tích hoặc chứng minh tương đương | Hoàn thành cả hai chiều và kiểm tra biên | Ghi riêng chiều đã chứng minh và chiều còn thiếu |

**Ví dụ về lượng từ.** Một tam giác có đường cao cũng là trung tuyến đủ để chứng minh tồn tại tam giác như vậy. Để bác bỏ câu “mọi tam giác đều như vậy”, cần một tam giác vi phạm. Muốn bác bỏ câu “tồn tại”, phải loại hết các khả năng.

## 2. Mười hai câu hỏi dùng theo tình huống

Đọc C1, C3 và C8 để xác định bài toán, dữ kiện và đích. Chọn các câu còn lại khi gặp tình huống ở cột giữa. Không cần điền đủ 12 ô cho một lời giải ngắn. Một điều kiện toán học cần thiết vẫn phải được bảo đảm dù không được viết thành mục riêng.

| Mã | Khi nào cần xét? | Câu hỏi quyết định |
|---|---|---|
| C1 · Phạm vi | Khi đọc đề | Đang xét một hình, mọi hình hay một hình cần tìm? Trong mặt phẳng hay không gian? |
| C2 · Tồn tại và duy nhất | Khi gọi tên một đối tượng hoặc chọn một nghiệm | Đối tượng có tồn tại không? Nếu có nhiều lựa chọn, đề có cho chọn tùy ý và kết quả có phụ thuộc lựa chọn không? |
| C3 · Nguồn dữ kiện | Khi dùng một thông tin | Đây là giả thiết, định nghĩa, tiên đề, kết quả đã suy ra, số đo hay cảm nhận từ hình chiếu? |
| C4 · Điều kiện của định lý | Khi áp dụng một quy tắc | Đã đủ giả thiết và đúng chiều chưa? U ⇒ V chỉ cho U đủ cho V và V cần cho U. Với định lý phẳng trong không gian, mặt phẳng chứa các đối tượng là gì? |
| C5 · Biến đổi | Khi chia, bình phương, khử mẫu, chọn hệ trục | Có mất nghiệm, thêm nghiệm, đổi dấu hay vô tình cố định một bậc tự do không? |
| C6 · Bao phủ | Khi chia trường hợp, tìm mọi nghiệm hoặc gặp biên | Vì sao các nhánh phủ miền cần xét? Nhánh bị bỏ là bất khả thi hay chỉ khó xử lý? |
| C7 · Phụ thuộc | Khi lời giải dùng bổ đề, giả thiết phụ hoặc hình đã chỉnh sửa | Nếu bỏ dữ kiện này, bước nào mất căn cứ? Có đường suy luận khác không phụ thuộc bước lỗi không? |
| C8 · Mức kết luận | Trước khi báo kết quả | Điều mạnh nhất đã chứng minh là gì? Có đúng đối tượng, chiều, đơn vị, số chiều không gian và lượng từ của đề không? |
| C9 · Nhất quán | Khi có mâu thuẫn hoặc không dựng được | Mâu thuẫn nằm trong giả thiết gốc, trong một nhánh, trong giả định phản chứng hay do sai phép tính? |
| C10 · Bất biến | Khi dùng đối xứng, phép chiếu, đổi tỉ lệ hoặc đổi vai trò điểm | Đại lượng nào được bảo toàn, đại lượng nào đổi theo quy luật nào? Có thể chuyển kết quả về hình gốc không? |
| C11 · Độ tin cậy số | Khi kết luận phụ thuộc vào đo đạc hoặc tính gần đúng | Sai số có thể đảo dấu, biến hai điểm phân biệt thành trùng nhau hoặc che mất một nghiệm không? |
| C12 · Kiểm chứng độc lập | Khi thẩm định kết quả máy tính, công bố quy tắc mới hoặc xử lý tranh chấp | Có đủ đầu vào và căn cứ để người khác tính lại mà không dựa vào nhãn kết quả không? |

### Cách kết luận khi một bước có vấn đề

- **Thiếu diễn giải.** Nếu bước lược bỏ suy ra trực tiếp từ dữ kiện đã có, ghi bổ sung căn cứ. Không buộc tác giả dùng đúng thứ tự hoặc đúng phương pháp của lời giải mẫu.
- **Thiếu giả thiết.** Nếu cần thêm D để đi tiếp, báo “đã chứng minh khi có D” khi phần còn lại hợp lệ. Muốn quay về đề gốc, chứng minh D từ giả thiết hoặc xử lý cả trường hợp D sai.
- **Sai một nhánh.** Giữ kết quả của những nhánh độc lập. Nếu nhánh sai là một trong hai cách giải thay thế và cách kia đủ, mệnh đề vẫn được chứng minh. Nếu đó là một trường hợp bắt buộc, kết luận tổng quát còn mở.
- **Có phản ví dụ hợp lệ.** Bác đúng mệnh đề bị vi phạm. Một lời giải sai hoặc tìm kiếm hết thời gian chưa đủ bác bỏ mệnh đề.
- **Giả thiết gốc vô nghiệm.** Báo rõ không có cấu hình để dựng. Mệnh đề kéo theo có thể đúng một cách rỗng nhưng không cung cấp một hình tồn tại. Giả định tạm trong phản chứng dẫn tới mâu thuẫn lại có thể là bước hợp lệ.

**Phân biệt chất lượng và tính đúng.** Chỉ sau khi xét tính đúng mới nhận xét về độ ngắn, sự sáng rõ, khả năng khái quát và giá trị gợi mở. Một chứng minh hình học thuần túy không cần thêm lời giải tọa độ chỉ để được công nhận.

## 3. Tiên đề và quy ước trong không gian

### 3.1. Nền tảng được phép dùng

Ta làm việc trong không gian Euclid ba chiều ℝ³. Điểm, đường thẳng, mặt phẳng và quan hệ “thuộc” là các khái niệm cơ sở. Các tiên đề dưới đây là một cách phát biểu nhóm tiên đề liên thuộc dùng cho bài học. Chúng không tự mình xác định toàn bộ hình học Euclid, đặc biệt là độ dài, góc và tính liên tục.

| Mã | Tiên đề liên thuộc | Ý nghĩa khi dựng hình |
|---|---|---|
| A1 | Qua hai điểm phân biệt có đúng một đường thẳng | Cần A ≠ B để gọi đường (AB) |
| A2 | Mỗi đường thẳng chứa ít nhất hai điểm phân biệt | Có thể chọn hai điểm làm đại diện của đường |
| A3 | Qua ba điểm không thẳng hàng có đúng một mặt phẳng | Kiểm tra không thẳng hàng trước khi gọi (ABC) |
| A4 | Mỗi mặt phẳng chứa ít nhất ba điểm không thẳng hàng | Có thể biểu diễn mặt phẳng bằng một bộ ba phù hợp |
| A5 | Nếu hai điểm phân biệt của một đường thẳng thuộc một mặt phẳng thì toàn bộ đường ấy thuộc mặt phẳng | Hai điểm phải cùng thuộc chính mặt phẳng đang xét |
| A6 | Nếu hai mặt phẳng phân biệt có một điểm chung thì chúng có thêm ít nhất một điểm chung khác | Một điểm chung chưa xác định hướng giao tuyến |
| A7 | Tồn tại bốn điểm không đồng phẳng | Không thể mặc định mọi hình đều nằm trong cùng một mặt phẳng |

**Tiên đề song song trong mỗi mặt phẳng Euclid.** Với đường d và điểm P ngoài d cùng nằm trong một mặt phẳng, qua P có đúng một đường trong mặt phẳng đó không cắt d. Trong không gian, bỏ điều kiện đồng phẳng sẽ có thêm các đường chéo với d.

**Quy ước về mô hình.** Trong mỗi mặt phẳng ta dùng hình học Euclid phẳng. Khi tính toán trong ℝ³, dùng tọa độ trực chuẩn, độ dài từ chuẩn Euclid và góc từ tích vô hướng. Không suy ra các quy tắc đo này chỉ từ A1–A7.

### 3.2. Những kết quả phải phân biệt với tiên đề

| Kết quả | Suy từ đâu? |
|---|---|
| Một đường d và một điểm P ngoài d xác định duy nhất một mặt phẳng | Chọn hai điểm phân biệt trên d theo A2. Dùng A3 với P rồi A5 |
| Hai đường phân biệt cắt nhau xác định duy nhất một mặt phẳng | Chọn giao điểm và một điểm khác giao điểm trên mỗi đường. Ba điểm không thẳng hàng theo A1, rồi dùng A3 và A5 |
| Hai đường song song phân biệt xác định duy nhất một mặt phẳng | Sự tồn tại đến từ định nghĩa song song có đồng phẳng. Tính duy nhất theo kết quả đường và điểm ngoài đường |
| Hai mặt phẳng phân biệt có điểm chung cắt nhau theo đúng một đường | A6 cho hai điểm chung, A1 và A5 cho đường chung. Nếu còn điểm chung ngoài đường, A3 buộc hai mặt phẳng trùng nhau |

### 3.3. Điều kiện chuyển từ hình phẳng sang không gian

**Câu hỏi quan trọng nhất là “Các đối tượng có thật sự cùng nằm trên một mặt phẳng không?”** Ví dụ, hai đường cùng vuông góc với một đường thứ ba có thể chéo nhau trong ℝ³. Muốn dùng định lý phẳng về ba đường này, phải đặt được cả ba vào cùng một mặt phẳng.

Quy ước hai đường song song là hai đường phân biệt, đồng phẳng và không cắt nhau. Hai đường trong không gian được gọi là vuông góc khi góc giữa hai phương bằng 90°, kể cả khi chéo nhau. Nếu đề cần chân đường vuông góc, phải xác lập thêm giao điểm.

**Ví dụ kiểm tra hình chiếu.** Cho d gồm các điểm (t,0,0), e gồm các điểm (0,s,1), với t, s tùy ý. Cả hai đều cắt và vuông góc với trục Oz ở hai độ cao khác nhau. Chúng không cùng phương và không thể cắt nhau vì tọa độ z khác nhau. Do đó d và e chéo nhau. Chiếu xuống Oxy, hai ảnh cắt nhau ở gốc tọa độ. Điểm cắt trên màn hình không tạo ra giao điểm trong không gian.

### 3.4. Kiểm tra bằng tọa độ không gian

Cho d đi qua A theo vectơ u, e đi qua B theo vectơ v, mặt phẳng α qua P có pháp tuyến n. Các vectơ u, v, n đều khác 0. Dấu × chỉ tích có hướng, dấu · chỉ tích vô hướng.

| Điều cần xác lập | Phép kiểm tra chính xác |
|---|---|
| Ba điểm A, B, C xác định mặt phẳng | (B − A) × (C − A) ≠ 0 |
| A, B, C, D đồng phẳng | ((B − A) × (C − A)) · (D − A) = 0. Nếu A, B, C thẳng hàng, vẫn phải chọn bộ khác để xác định mặt phẳng duy nhất nếu có |
| d và e cùng phương | u × v = 0. Khi đó (B − A) × u = 0 cho hai đường trùng, khác 0 cho hai đường song song phân biệt |
| d và e khác phương | Với u × v ≠ 0, (B − A) · (u × v) = 0 cho giao duy nhất, khác 0 cho hai đường chéo nhau |
| d và α | n·u ≠ 0 cho một giao điểm. Nếu n·u = 0, xét n·(A − P). Bằng 0 thì d nằm trong α, khác 0 thì d song song và không thuộc α |
| d vuông góc α | u × n = 0. Trong lời giải hình học, có thể chứng minh d vuông góc hai đường cắt nhau trong α |
| Hai mặt phẳng có pháp tuyến n và m khác 0 | n × m ≠ 0 cho một giao tuyến. Nếu n × m = 0, thử một điểm của mặt này trên mặt kia để phân biệt trùng với song song. Hai mặt phẳng vuông góc khi n·m = 0 |

## 4. Ba tình huống cần cách đánh giá khác nhau

### A. Một hình, ba yêu cầu

Cho A(0,0), B(8,0), P(4,3), H là hình chiếu của P lên (AB).

- **Tính trên hình này.** H(4,0) nên AH = HB = 4. Tọa độ chính xác đã đủ.
- **Dự đoán khi kéo P tự do.** Thử P(3,4) thì H(3,0), AH = 3 và HB = 5. Đây là phản ví dụ cho khẳng định chân đường cao luôn là trung điểm.
- **Chứng minh khi giữ PA = PB.** Với A ≠ B, P ngoài (AB), PA = PB và H là chân chiếu, ta có AH² = PA² − PH² = PB² − PH² = BH². Các đẳng thức đúng cả khi H trùng một đầu mút, vì khi đó hệ thức tương ứng là 0 = 0. Suy ra AH = BH. Vì H thuộc (AB), H là trung điểm. Không cần giả định trước H nằm giữa A và B.

### B. Dựng mặt phẳng qua ba điểm

Nếu ba điểm không thẳng hàng, A3 đủ cho tồn tại và duy nhất. Nếu ba điểm phân biệt thẳng hàng, mọi mặt phẳng qua đường ấy đều thỏa, có vô số lựa chọn trong ℝ³. Vậy yêu cầu “dựng một mặt phẳng” vẫn làm được, còn “xác định duy nhất mặt phẳng” thì không. Nếu chỉ còn một điểm phân biệt, cũng có vô số mặt phẳng qua điểm ấy.

### C. Một bước sai nhưng kết luận vẫn đúng

Giả sử người giải cho rằng hai đường cùng vuông góc với Oz nên song song. Bước này sai trong không gian như ví dụ ở mục 3.3. Nhưng nếu hai đường cụ thể có dạng (t,0,0) và (s,0,1), chúng cùng phương và phân biệt, nên vẫn song song. Giữ kết luận cho cặp cụ thể, thay lý do và bác quy tắc tổng quát ban đầu.

## 5. Bảng kiểm tra trong một mặt phẳng

Quy ước AB là độ dài khi viết trong đẳng thức độ dài, (AB) là đường thẳng, [AB] là đoạn. Đặt u = B − A, v = D − C và det(u,v) = uₓvᵧ − uᵧvₓ. Mọi điều kiện trong một ô phải cùng đúng.

| Mục tiêu | Điều kiện chính xác | Trường hợp dễ nhận nhầm |
|---|---|---|
| X thuộc (AB) | A ≠ B và det(u,X − A) = 0 | A = B khiến định thức luôn bằng 0 |
| X thuộc [AB], A ≠ B | X = A + t·u với 0 ≤ t ≤ 1 | t = 2 chỉ cho điểm trên phần kéo dài |
| M là trung điểm đoạn không suy biến AB | A ≠ B và 2M = A + B theo tọa độ | MA = MB chỉ xác định đường trung trực |
| (AB) ∥ (CD), quy ước hai đường phân biệt | u và v khác 0, det(u,v) = 0 và det(u,C − A) ≠ 0 | Hai đoạn rời nhau vẫn có thể cùng nằm trên một đường |
| (AB) ⟂ (CD) | u và v khác 0, u·v = 0 | Vectơ 0 có tích vô hướng bằng 0 với mọi vectơ |
| AB = CD | u·u = v·v | Độ dài không âm nên được so sánh bình phương. Không áp dụng cho tỉ số có hướng |
| A, B, C, D đồng viên | Bốn điểm phân biệt, A, B, C không thẳng hàng và định thức bốn hàng (x,y,x²+y²,1) bằng 0 | Bốn điểm thẳng hàng cũng làm định thức bằng 0 |
| Đường d tiếp xúc đường tròn tâm O tại T | Bán kính r > 0, OT = r, T thuộc d và d ⟂ (OT) | Một đường vuông góc bán kính nhưng đi qua O không phải tiếp tuyến |

Các điều kiện trên là công cụ kiểm tra cho cấu hình xác định. Muốn dùng chúng để chứng minh tổng quát, phải suy ra chúng từ G với các biến tự do còn nguyên hoặc bằng lập luận hình học tương đương.

## 6. Thế nào là bằng chứng đủ?

### Lời giải hình học

Chỉ cần một chuỗi suy diễn hợp lệ. Chẳng hạn, dùng định lý đường trung bình phải chỉ rõ tam giác nào, hai trung điểm nằm trên hai cạnh nào và cạnh thứ ba là gì. Không bắt buộc có lời giải đại số thứ hai.

### Lời giải đại số

1. Chứng minh cách đặt tọa độ bao phủ miền. Đặt A(0,0), B(1,0) cần A ≠ B và phải giải thích vì sao phép đổi tỉ lệ bảo toàn bài toán. Nếu có độ dài cố định, có thể giữ B(b,0), b > 0.
2. Chuyển G và K thành quan hệ chính xác. Ghi riêng các điều kiện khác 0, bất đẳng thức và lựa chọn nhánh. Giữ chiều suy luận cần thiết để quay lại K.
3. Với giả thiết đa thức gᵢ = 0 và mục tiêu f = 0, một chứng nhận đủ là đẳng thức đa thức h·f = Σ qᵢgᵢ cùng chứng minh h ≠ 0 trên miền. Nếu h có thể bằng 0, phải giải riêng nhánh h = 0 hoặc dùng chứng nhận khác.
4. Nếu phép rút gọn không về 0, chưa thể kết luận f khác 0. Nếu mô hình bỏ sót ràng buộc, chỉ chấp nhận khi chứng minh được miền đã mô hình hóa bao trùm miền gốc và kết luận vẫn suy ra đúng K trên miền gốc.

### Số đo và phản ví dụ

Số đo gần đúng dùng để tìm ứng viên. Muốn bác bỏ mệnh đề phổ quát, ghi một bộ giá trị cụ thể, kiểm tra **toàn bộ G**, rồi chứng minh K sai bằng số chính xác hoặc khoảng sai số được chứng nhận loại trừ giá trị cần có. Khi kéo điểm gốc, tính lại mọi điểm phụ thuộc. Một điểm rơi ngoài miền không phải phản ví dụ.

Nếu một chứng minh và một phản ví dụ cùng có vẻ hợp lệ, tạm dừng công nhận. Kiểm tra lại miền, nhánh, thứ tự điểm và từng phép biến đổi. Không chọn kết quả theo số lần thử.

## 7. Hai hồ sơ mẫu

### Hồ sơ A · Lời giải đạt

**G** · A ≠ B, P không thuộc (AB), PA = PB, H là hình chiếu của P lên (AB). **K** · H là trung điểm AB. Mệnh đề xét mọi cấu hình thỏa G. Một cấu hình tồn tại là A(0,0), B(8,0), P(4,3), H(4,0).

| Bước | Mệnh đề | Căn cứ |
|---|---|---|
| 1 | H = A + t·u với t thực duy nhất, u = B − A ≠ 0 | H thuộc (AB) và A ≠ B |
| 2 | (P − H)·u = 0 | Định nghĩa hình chiếu |
| 3 | 0 = PA² − PB² = 2(P − A)·u − u·u | PA = PB và khai triển bình phương |
| 4 | 0 = (2t − 1)(u·u) | Thế P − A = P − H + t·u từ bước 1, dùng bước 2 và 3 |
| 5 | t = 1/2 nên H = (A + B)/2 | u·u > 0 từ bước 1, phép chia hợp lệ |

Kết luận đúng với mọi t thỏa G. Bước 1 chưa giả định H nằm giữa A và B. Tính chất đó theo từ bước 5.

**Đối chiếu C9–C12 cho hồ sơ A.** Cấu hình mẫu thỏa đồng thời mọi giả thiết. Khi đổi A và B, tham số t đổi thành 1 − t nên giá trị 1/2 giữ nguyên. Phép chia dùng u·u > 0, không dựa vào ngưỡng làm tròn. Để kiểm tra lại, đặt M = (A + B)/2 và khai triển PA² − PB² = 2(P − M)·u. Từ PA = PB và bước 2 suy ra (H − M)·u = 0. Vì H và M cùng nằm trên (AB), ta có H − M = λu. Do đó λ(u·u) = 0 và u·u > 0, suy ra λ = 0. Vậy H = M.

### Hồ sơ B · Lời giải không đạt và mệnh đề bị bác bỏ

Bỏ PA = PB khỏi G của hồ sơ A, giữ nguyên K. Nếu tái dùng lời giải, **lỗi đầu tiên là C3 ở bước 3** vì không còn căn cứ cho PA² − PB² = 0. Đến đây mới bác được lời giải.

Chọn A(0,0), B(8,0), P(3,4), H(3,0). Ta có A ≠ B, P ngoài (AB), H thuộc (AB) và (0,4)·(8,0) = 0. Vậy G mới đúng. Nhưng AH = 3 và HB = 5, nên K sai. Chính cấu hình này bác bỏ mệnh đề mới.

## 8. Ca kiểm tra trước khi đưa một quy tắc vào ứng dụng

| Mã | Đầu vào hoặc thay đổi | Kết quả bắt buộc |
|---|---|---|
| T1 | Hồ sơ A, sau đó đổi tên A và B cho nhau | Cả hai chứng minh được cùng kết luận |
| T2 | Bỏ PA = PB, vẫn để P(4,3) trên màn hình | Hình khớp nhưng dữ kiện còn lại chưa chứng minh K. Hồ sơ B bác bỏ tính tổng quát |
| T3 | Đặt A = B trong hồ sơ A | Ngoài miền. Không lấy làm phản ví dụ |
| T4 | A(0,0), B(2,0), C(3,0), D(5,0) | Hai đường trùng nhau, bác kết luận song song phân biệt và đồng viên |
| T5 | A(0,0), B(1,0), C(0,1), D(1,1), kiểm tra AB ∥ CD | Hai đường phân biệt và song song |
| T6 | x² = x, lời giải chia hai vế cho x để kết luận x = 1 | C5 không đạt. Nhánh x = 0 bị mất và là phản ví dụ |
| T7 | Giao của x² + y² = 1 với x = 0, kết luận mọi giao điểm có y = 1 | C6 không đạt. Điểm (0,−1) thỏa cả hai phương trình |
| T8 | Dùng MA = MB để suy ra M là trung điểm AB khi chưa có M thuộc (AB) | C4 không đạt. A(0,0), B(2,0), M(1,1) cho MA² = MB² = 2 |
| T9 | Dùng K để suy ra L rồi chỉ dùng L để suy lại K | C7 không đạt dù K có thể đúng |
| T10 | Hết thời gian tìm kiếm hoặc vượt giới hạn khai triển, chưa có chứng cứ khác | Chưa đủ căn cứ. Không tự chuyển thành “đã bác bỏ” |
| T11 | C9 · Cùng một cấu hình đòi AB = 2 và AB = 3 | G vô nghiệm. Dừng thẩm định hình. Nếu hai giá trị thuộc hai nhánh riêng thì chưa có mâu thuẫn |
| T12 | C10 · Phản xạ A(0,0), B(1,0), C(0,1) qua trục Ox | Độ dài ba cạnh giữ nguyên, diện tích có hướng đổi từ 1/2 thành −1/2 |
| T13 | C11 · Hai đường y = 0 và y = 10⁻¹⁰, dữ liệu chính xác | Cùng phương, phân biệt vì 1/10¹⁰ > 0. Không được gộp hai đường theo ngưỡng 10⁻⁹ |
| T14 | C12 · Chỉ giao cho người kiểm tra ảnh kết quả hồ sơ A, thiếu G và các bước dựng | Chưa đủ dữ liệu để kiểm chứng độc lập. Cung cấp G và chuỗi suy diễn, rồi yêu cầu tính lại từng bước mà không dùng nhãn kết quả |
| T15 | Ba điểm (0,0,0), (1,0,0), (2,0,0) | Cả z = 0 và y = 0 đều chứa ba điểm. Đạt yêu cầu tồn tại, bác tính duy nhất |
| T16 | d và e ở mục 3.3 | Chéo nhau trong không gian dù ảnh cắt nhau. Bác suy luận chỉ từ hình chiếu |
| T17 | α có phương trình z = 0, d gồm (t,1,0) | d nằm trong α. Chỉ biết n·u = 0 chưa đủ kết luận song song phân biệt |
| T18 | α có phương trình z = 0, β có phương trình 2z = 0 | Hai phương trình chỉ cùng một mặt phẳng. Không áp dụng định lý giao tuyến cho hai mặt phân biệt |
| T19 | Trong z = 0, d là Ox, e gồm (t,1,0), đường thứ ba là Oy | Ba đường đồng phẳng. d và e phân biệt, cùng vuông góc Oy nên song song |
| T20 | Một lời giải sai vì dựa vào hình chiếu, lời giải khác chứng minh K cho toàn miền | Bác bước sai, vẫn công nhận K theo lời giải độc lập hợp lệ |
| T21 | Hai đường có hướng Ox và Oy, mặt phẳng xét là Oxy | Ox vuông góc Oy nhưng nằm trong Oxy. Một phương vuông góc chưa đủ chứng minh vuông góc mặt phẳng |
| T22 | d gồm (0,0,t), α có phương trình z = 2 | Một giao điểm (0,0,2). d vuông góc α, kiểm tra được bằng vectơ pháp tuyến |

Các ca trên nêu kết quả mong đợi để thẩm định bằng tay hoặc viết kiểm thử. Chúng không phải báo cáo kết quả chạy ứng dụng.

## 9. Phiếu nhận xét ngắn

Chỉ điền các dòng hữu ích cho bài đang xét. Với bài đơn giản, một câu nêu kết luận và căn cứ có thể đủ.

- **Yêu cầu và phạm vi** · Đang cần tìm, dựng, chứng minh hay bác bỏ điều gì?
- **Điều đã xác lập** · Ghi kết luận mạnh nhất và phạm vi đúng của nó.
- **Căn cứ quyết định** · Chỉ ra giả thiết, tiên đề, định lý hoặc phép tính then chốt.
- **Điểm còn mở** · Nếu có, ghi bước đầu tiên thiếu căn cứ, hệ quả bị ảnh hưởng và phần vẫn dùng được.
- **Cách giải quyết** · Nêu điều kiện cần kiểm tra, nhánh cần xét, phản ví dụ hoặc cách chứng minh thay thế.
- **Mức kiểm chứng** · Ghi rõ phần đã đo, đã suy diễn, đã kiểm tra độc lập hoặc chưa xác minh.

**Ví dụ nhận xét.** “Em đã chứng minh hai hình chiếu cắt nhau. Để kết luận hai đường gốc cắt nhau, cần kiểm tra hai điểm có cùng độ cao tại vị trí đó. Ở đây độ cao lần lượt là 0 và 1, nên hai đường gốc không cắt nhau. Vì chúng khác phương, chúng chéo nhau.”

## 10. Vận dụng 12 tiêu chí trong Xưởng Hình

Chọn một mục tiêu. **Khám phá** truy ngược điểm gốc và phép dựng. **Kiểm tra hình này** xét tọa độ hiện có. **Chứng minh** cần chuỗi suy diễn hoặc đồng nhất thức trên miền hợp lệ. **Tìm phản ví dụ** phải xác nhận G đúng và K sai trên chính cùng một cấu hình. Một sai lệch nhỏ sau khi kéo điểm có thể do làm tròn.

**Giới hạn triển khai.** Bốn mục tiêu là các góc nhìn trên cùng kết quả. Phiếu hỗ trợ người đọc tự kiểm tra các nhánh và giả thiết. Máy không tự chấm mọi lời giải tự do. Các phép thử tọa độ chính xác chỉ áp dụng cho những dữ liệu được nêu rõ. Nhãn hình theo tọa độ có thể đổi khi kéo điểm.

### Vectơ, đường tròn trong không gian và hình chóp

- **Vectơ.** Với u = B − A, v = D − C khác 0, u = v nghĩa là cùng hướng và cùng độ dài. Nếu u = −v, chúng đối nhau. Tích có hướng bằng 0 cho cùng phương. Khi đó dấu tích vô hướng phân biệt cùng và ngược hướng. Tích vô hướng bằng 0 cho hai phương vuông góc, chưa suy ra giao điểm.
- **Đồng viên.** Yêu cầu bốn điểm phân biệt và A, B, C không thẳng hàng. Đặt u = AB, v = AC, w = AD là các vectơ. Loại trường hợp (u × v)·w ≠ 0. Nếu w = αu + βv thì D nằm trên đường tròn qua A, B, C khi và chỉ khi |w|² = α|u|² + β|v|². Thật vậy, lấy A làm gốc và gọi o là vectơ tâm. Phương trình đường tròn trong mặt phẳng là |x|² = 2o·x. Thay u, v rồi dùng tính tuyến tính. Máy nhân cả hai vế với định thức Gram dương của u, v để tránh chia gần 0.
- **Chóp D.ABC.** Đặt n = AB × AC, Δ = n·AD. Cần n ≠ 0 và Δ ≠ 0. Diện tích đáy bằng ‖n‖/2, chiều cao bằng |Δ|/‖n‖, thể tích bằng |Δ|/6. Nếu AD vuông góc cả AB và AC thì chân đường cao là A.
- **Chóp S.ABCD.** Chế độ này chỉ xét đáy tứ giác lồi, chọn các đỉnh theo đường bao. Kiểm tra đáy đồng phẳng, các lượt rẽ cùng dấu khác 0 và S ngoài mặt đáy. Chia theo AC để cộng thể tích S.ABC và S.ACD. Chóp tứ giác đều khi đáy vuông và bốn cạnh bên bằng nhau. Khi đó chân đường cao cách đều bốn đỉnh, tức là tâm đáy.

### Phân biệt tứ giác lồi

| Nhóm | Dấu hiệu đủ trong phạm vi nêu ở cột này | Tính chất để kiểm tra lại |
|---|---|---|
| Hình thang | Có ít nhất một cặp cạnh đối song song | Hai góc kề cùng cạnh bên bù nhau |
| Hình bình hành | Hai cặp cạnh đối song song | Cạnh và góc đối bằng nhau, hai đường chéo chia đôi nhau |
| Hình thoi | Hình bình hành có hai cạnh kề bằng nhau | Bốn cạnh bằng nhau, hai đường chéo vuông góc và phân giác các góc ở đỉnh |
| Hình chữ nhật | Hình bình hành có một góc vuông | Bốn góc vuông, hai đường chéo bằng nhau |
| Hình vuông | Vừa là hình chữ nhật vừa là hình thoi | Hai đường chéo bằng nhau, vuông góc và chia đôi nhau |

Theo quy ước bao hàm, hình vuông thuộc cả năm nhóm. Hai đường chéo bằng nhau **chưa đủ** để nhận hình chữ nhật. Hình thang cân có hai đáy khác độ dài là phản ví dụ.

### Tam giác bằng nhau và đồng dạng

Trước tiên loại cạnh không dương và trường hợp tổng hai cạnh nhỏ không lớn hơn cạnh lớn nhất. Viết đúng thứ tự đỉnh tương ứng. Với ABC ∼ DEF, hệ số từ tam giác đầu sang tam giác sau là k = DE/AB = EF/BC = FD/CA.

| Dữ kiện | Bằng nhau | Đồng dạng |
|---|---|---|
| Ba cạnh | Ba cặp bằng nhau | Ba cặp cùng tỉ lệ |
| Hai cạnh và góc xen giữa | Hai cặp bằng nhau, góc xen giữa bằng nhau | Hai cặp tỉ lệ, góc xen giữa bằng nhau |
| Hai góc tương ứng bằng nhau | Cần thêm một cặp cạnh tương ứng bằng nhau | Đã đủ theo góc–góc |
| Hai tam giác vuông | Cạnh huyền và một cạnh góc vuông tương ứng bằng nhau | Cạnh huyền và một cạnh góc vuông tương ứng tỉ lệ, hoặc một cặp góc nhọn bằng nhau |

Góc tương ứng giữ nguyên. Cạnh, đường cao, trung tuyến, phân giác trong tương ứng và chu vi nhân k. Diện tích nhân k² vì cả đáy và chiều cao đều nhân k. Khi k = 1, hai tam giác bằng nhau. Hai cạnh và góc không xen giữa có thể cho hai nghiệm. Công cụ nhập sáu cạnh kiểm tra trường hợp ba cạnh bằng cách ghép theo thứ tự độ dài. Nếu đề đã chỉ định thứ tự đỉnh, phải kiểm tra lại chính thứ tự đó.

**Ví dụ.** Hai bộ cạnh (3, 4, 5) và (6, 8, 10) có k = 2. Chu vi 12 và 24, diện tích 6 và 24. Cặp tam giác này cũng bác bỏ suy luận “ba góc bằng nhau thì hai tam giác bằng nhau”.

### Đường tròn và hình tròn

- **Bán kính và đường kính.** Đường tròn gồm những điểm cách tâm O một khoảng r > 0. Dây nối hai điểm trên đường tròn. Dây dài nhất là đường kính d = 2r.
- **Dây và cung.** Đường vuông góc từ tâm đến dây chia đôi dây. Đảo lại, đường nối tâm và trung điểm dây không qua tâm vuông góc dây ấy. Trong cùng đường tròn, hai dây bằng nhau khi và chỉ khi cách đều tâm, tương đương hai cung nhỏ tương ứng bằng nhau với dây không phải đường kính.
- **Góc.** Góc ở tâm đo theo cung đã chọn bằng số đo cung. Góc nội tiếp APB bằng nửa số đo cung AB **không chứa P**. Cùng chắn một cung thì góc bằng nhau. Đỉnh ở hai phía của dây cho hai góc bù nhau. Ví dụ cung 120° cho góc 60°, cung còn lại 240° cho góc 120°.
- **Nội tiếp.** Mỗi tam giác không suy biến có một đường tròn ngoại tiếp duy nhất, tâm là giao hai trung trực. Góc nội tiếp chắn nửa đường tròn bằng 90°. Ngược lại, cạnh huyền là đường kính đường tròn ngoại tiếp tam giác vuông. Tứ giác lồi nội tiếp khi và chỉ khi một cặp góc đối bù nhau.
- **Tiếp tuyến.** Với A trên đường tròn, đường qua A trong mặt phẳng đường tròn là tiếp tuyến khi và chỉ khi vuông góc OA. Góc giữa tia tiếp tuyến và dây bằng nửa số đo cung bị chắn. Từ T ngoài đường tròn, hai tiếp điểm A, B cho TA = TB = √(TO² − r²) theo Pythagore. Nếu T nằm trên đường tròn có một tiếp tuyến, nếu nằm trong thì không có.
- **Đo lường.** Chu vi đường tròn C = 2πr = πd. Diện tích hình tròn S = πr². Với cung θ đo bằng độ, độ dài cung bằng Cθ/360, diện tích quạt bằng Sθ/360, độ dài dây bằng 2r sin(θ/2) khi tính sin theo độ.

**Ví dụ.** r = 5 cm, θ = 120°. Chu vi 10π cm, diện tích 25π cm². Cung dài 10π/3 cm, quạt có diện tích 25π/3 cm², dây dài 5√3 cm. Đổi sang cung lớn 240° giữ nguyên dây nhưng tăng gấp đôi độ dài cung và diện tích quạt.
