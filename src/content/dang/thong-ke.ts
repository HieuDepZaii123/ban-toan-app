import type { TopicDang } from "./types.ts";

const R = String.raw;

/** Dạng bài Thống kê mô tả theo GDPT 2018; mỗi số trong ví dụ và luyện tập được kiểm bằng SymPy. */
export const thongKeDang: TopicDang = {
  id: "thong-ke",
  title: "Thống kê mô tả",
  dang: [
    {
      name: "Tính số trung bình",
      nhanDang: "Dạng bài cho một mẫu số liệu hoặc một bảng tần số và hỏi số trung bình.",
      phuongPhap: "Cộng tất cả các giá trị rồi chia cho cỡ mẫu. Với bảng tần số, nhân mỗi giá trị với tần số của nó trước khi cộng.",
      viDu: {
        prompt: R`Mẫu số liệu 3, 7, 5, 9 có số trung bình bằng bao nhiêu?`,
        steps: [
          { claim: R`Tổng bằng 24.`, why: R`Cộng từng giá trị: 3 cộng 7 cộng 5 cộng 9 bằng 24.` },
          { claim: R`Số trung bình bằng 6.`, why: R`Mẫu có 4 giá trị nên chia tổng 24 cho 4.` },
        ],
        ket: R`Số trung bình bằng 6.`,
        check: { expr: "Rational(3+7+5+9, 4)", expect: "6" },
      },
      loi: R`Chia tổng cho sai cỡ mẫu, chẳng hạn chia cho 3 thay vì 4, làm số trung bình lệch.`,
      luyen: {
        prompt: R`Bảng tần số: giá trị 6 có tần số 2, giá trị 8 có tần số 3. Tính số trung bình.`,
        think: R`Nhân mỗi giá trị với tần số, cộng lại, rồi chia cho tổng tần số.`,
        answer: R`Số trung bình bằng 7,2.`,
        steps: [
          { claim: R`Tổng các giá trị bằng 36.`, why: R`Giá trị 6 xuất hiện hai lần cho 12, giá trị 8 xuất hiện ba lần cho 24.` },
          { claim: R`Số trung bình bằng 7,2.`, why: R`Cỡ mẫu là 2 cộng 3 bằng 5, và 36 chia cho 5 bằng 7,2.` },
        ],
        check: { expr: "Rational(6*2 + 8*3, 5)", expect: "Rational(36, 5)" },
        kind: "luyen",
      },
    },
    {
      name: "Tìm trung vị và tứ phân vị",
      nhanDang: "Dạng bài hỏi trung vị, các tứ phân vị hoặc khoảng tứ phân vị của một mẫu.",
      phuongPhap: "Sắp xếp tăng dần. Trung vị là số đứng giữa, hoặc trung bình hai số đứng giữa khi cỡ mẫu chẵn. Tứ phân vị thứ nhất và thứ ba là trung vị của nửa dưới và nửa trên.",
      viDu: {
        prompt: R`Mẫu số liệu 7, 2, 9, 4, 6, 3 có trung vị bằng bao nhiêu?`,
        steps: [
          { claim: R`Mẫu sắp xếp là 2, 3, 4, 6, 7, 9.`, why: R`Trung vị chỉ đọc được sau khi xếp các giá trị theo thứ tự tăng dần.` },
          { claim: R`Trung vị bằng 5.`, why: R`Cỡ mẫu 6 là số chẵn nên lấy trung bình của hai số đứng giữa là 4 và 6.` },
        ],
        ket: R`Trung vị bằng 5.`,
        check: { expr: "Rational(4+6, 2)", expect: "5" },
      },
      loi: R`Lấy hai số đứng giữa của mẫu chưa sắp xếp, ở đây là 9 và 4, cho kết quả 6,5 là sai.`,
      luyen: {
        prompt: R`Mẫu đã sắp xếp 1, 3, 5, 6, 8, 10, 12, 15. Tính khoảng tứ phân vị.`,
        think: R`Chia thành nửa dưới và nửa trên, tìm trung vị của từng nửa rồi trừ.`,
        answer: R`Khoảng tứ phân vị bằng 7.`,
        steps: [
          { claim: R`Tứ phân vị thứ nhất bằng 4 và tứ phân vị thứ ba bằng 11.`, why: R`Nửa dưới 1, 3, 5, 6 có trung vị 4; nửa trên 8, 10, 12, 15 có trung vị 11.` },
          { claim: R`Khoảng tứ phân vị bằng 7.`, why: R`Lấy tứ phân vị thứ ba trừ tứ phân vị thứ nhất: 11 trừ 4 bằng 7.` },
        ],
        check: { expr: "Rational(10+12, 2) - Rational(3+5, 2)", expect: "7" },
        kind: "luyen",
      },
    },
    {
      name: "Tính phương sai và độ lệch chuẩn",
      nhanDang: "Dạng bài hỏi độ phân tán của một mẫu quanh số trung bình.",
      phuongPhap: "Tính số trung bình, bình phương từng độ lệch, cộng lại rồi chia cho cỡ mẫu để được phương sai. Độ lệch chuẩn là căn bậc hai của phương sai.",
      viDu: {
        prompt: R`Mẫu số liệu 2, 4, 6 có phương sai bằng bao nhiêu?`,
        steps: [
          { claim: R`Số trung bình bằng 4.`, why: R`Tổng ba số là 12 nên chia cho 3 được 4.` },
          { claim: R`Phương sai bằng 8/3.`, why: R`Các độ lệch là -2, 0, 2; tổng bình phương bằng 8 rồi chia cho 3.` },
        ],
        ket: R`Phương sai bằng 8/3.`,
        check: { expr: "Rational((2-4)**2 + (4-4)**2 + (6-4)**2, 3)", expect: "Rational(8, 3)" },
      },
      loi: R`Quên bình phương độ lệch thì tổng luôn bằng 0; quên chia cho cỡ mẫu thì kết quả là tổng bình phương chứ chưa phải phương sai.`,
      luyen: {
        prompt: R`Mẫu số liệu 2, 4, 4, 4, 5, 5, 7, 9 có độ lệch chuẩn bằng bao nhiêu?`,
        think: R`Tìm số trung bình, tính phương sai, rồi lấy căn bậc hai.`,
        answer: R`Độ lệch chuẩn bằng 2.`,
        steps: [
          { claim: R`Số trung bình bằng 5 và phương sai bằng 4.`, why: R`Tổng 40 chia cho 8 bằng 5; tổng bình phương độ lệch là 32, chia cho 8 được 4.` },
          { claim: R`Độ lệch chuẩn bằng 2.`, why: R`Độ lệch chuẩn là căn bậc hai không âm của phương sai 4.` },
        ],
        check: { expr: "sqrt(Rational(9+1+1+1+0+0+4+16, 8))", expect: "2" },
        kind: "luyen",
      },
    },
    {
      name: "Số trung bình của mẫu ghép nhóm",
      nhanDang: "Dạng bài cho các nhóm dạng nửa khoảng cùng tần số và hỏi số trung bình.",
      phuongPhap: "Lấy trung điểm mỗi nhóm làm giá trị đại diện, nhân với tần số, cộng lại rồi chia cho cỡ mẫu.",
      viDu: {
        prompt: R`Nhóm [0; 10) có 2 giá trị và nhóm [10; 20) có 3 giá trị. Tính số trung bình.`,
        steps: [
          { claim: R`Giá trị đại diện là 5 và 15.`, why: R`Giá trị đại diện của mỗi nhóm là trung điểm của hai đầu mút.` },
          { claim: R`Số trung bình bằng 11.`, why: R`Tính 2 nhân 5 cộng 3 nhân 15 được 55, chia cho cỡ mẫu 5 bằng 11.` },
        ],
        ket: R`Số trung bình xấp xỉ bằng 11.`,
        check: { expr: "Rational(2*5 + 3*15, 5)", expect: "11" },
      },
      loi: R`Dùng đầu mút trái của nhóm thay cho trung điểm làm số trung bình nhỏ đi đúng nửa độ rộng nhóm.`,
      luyen: {
        prompt: R`Nhóm [0; 10), [10; 20), [20; 30), [30; 40) có tần số 2, 5, 8, 5. Tính số trung bình.`,
        think: R`Giá trị đại diện là 5, 15, 25, 35; nhân với tần số rồi chia cho 20.`,
        answer: R`Số trung bình bằng 23.`,
        steps: [
          { claim: R`Tổng có trọng số bằng 460.`, why: R`Tính 2 nhân 5 cộng 5 nhân 15 cộng 8 nhân 25 cộng 5 nhân 35 được 460.` },
          { claim: R`Số trung bình bằng 23.`, why: R`Cỡ mẫu là 20 nên 460 chia cho 20 bằng 23.` },
        ],
        check: { expr: "Rational(2*5 + 5*15 + 8*25 + 5*35, 20)", expect: "23" },
        kind: "luyen",
      },
    },
  ],
  sangTao: [
    {
      prompt: R`Số liệu giả định: nhiệt độ trung bình bốn ngày là 20, 22, 24, 26 độ C. Tính số trung bình và phương sai.`,
      think: R`Số trung bình là 23, các độ lệch là -3, -1, 1, 3 rồi bình phương.`,
      answer: R`Số trung bình bằng 23 độ C và phương sai bằng 5, tính theo độ C bình phương.`,
      steps: [
        { claim: R`Số trung bình bằng 23.`, why: R`Tổng bốn ngày là 92, chia cho 4 bằng 23.` },
        { claim: R`Phương sai bằng 5.`, why: R`Tổng bình phương độ lệch là 9 cộng 1 cộng 1 cộng 9 bằng 20, chia cho 4 được 5.` },
      ],
      check: { expr: "Rational((20-23)**2 + (22-23)**2 + (24-23)**2 + (26-23)**2, 4)", expect: "5" },
      kind: "thuc-te",
      sao: 2,
    },
    {
      prompt: R`Số liệu giả định: lương tháng của năm người là 8, 9, 10, 11 và 62 triệu đồng. Nên báo số trung bình hay trung vị?`,
      think: R`So hai số: một người lương rất cao kéo số trung bình đi xa.`,
      answer: R`Nên báo trung vị 10 triệu đồng; số trung bình 20 triệu đồng cao hơn lương của bốn trong năm người.`,
      steps: [
        { claim: R`Số trung bình bằng 20 triệu đồng.`, why: R`Tổng 100 chia cho 5 bằng 20, cao hơn bốn mức lương đầu.` },
        { claim: R`Trung vị bằng 10 triệu đồng.`, why: R`Mẫu đã sắp xếp có số đứng giữa là 10, phản ánh mức lương thường gặp.` },
      ],
      check: { expr: "Rational(8+9+10+11+62, 5)", expect: "20" },
      kind: "thuc-te",
      sao: 3,
    },
    {
      prompt: R`Số liệu giả định: hai máy đóng gói túi gạo, máy A có độ lệch chuẩn 3 gam, máy B có độ lệch chuẩn 8 gam, cùng khối lượng trung bình. Máy nào ổn định hơn?`,
      think: R`Cùng số trung bình thì so độ phân tán; độ lệch chuẩn nhỏ hơn là ổn định hơn.`,
      answer: R`Máy A ổn định hơn, vì độ lệch chuẩn 3 gam nhỏ hơn 8 gam.`,
      steps: [
        { claim: R`Hai máy có cùng số trung bình.`, why: R`Đề cho cùng khối lượng trung bình nên chỉ còn so độ phân tán.` },
        { claim: R`Máy A ổn định hơn.`, why: R`Độ lệch chuẩn 3 gam nhỏ hơn 8 gam, nên các túi của máy A sát mức trung bình hơn.` },
      ],
      check: { expr: "Min(3, 8)", expect: "3" },
      kind: "thuc-te",
      sao: 1,
    },
    {
      prompt: R`Số liệu giả định: lớp A có 20 bạn điểm trung bình 7, lớp B có 30 bạn điểm trung bình 8. Tính điểm trung bình của cả hai lớp.`,
      think: R`Lấy tổng điểm của từng lớp rồi chia cho tổng số bạn, không lấy trung bình của 7 và 8.`,
      answer: R`Điểm trung bình chung của cả 50 người là 7,6.`,
      steps: [
        { claim: R`Tổng điểm hai lớp là 380.`, why: R`Lớp A có tổng 20 nhân 7 bằng 140, lớp B có 30 nhân 8 bằng 240.` },
        { claim: R`Điểm trung bình chung bằng 7,6.`, why: R`Chia tổng 380 cho tổng số bạn 50 được 7,6.` },
      ],
      check: { expr: "Rational(20*7 + 30*8, 50)", expect: "Rational(38, 5)" },
      kind: "thuc-te",
      sao: 3,
    },
    {
      prompt: R`Tự ra đề: đổi giả thiết của bài nhiệt độ, cộng thêm 2 độ C vào mỗi ngày. Dự đoán số trung bình và phương sai mới trước khi tính, rồi kiểm lại.`,
      think: R`Cộng cùng một số dời cả mẫu: số trung bình tăng đúng 2, còn các độ lệch không đổi.`,
      answer: R`Số trung bình mới là 25 độ C, phương sai vẫn bằng 5.`,
      steps: [
        { claim: R`Số trung bình mới bằng 25.`, why: R`Bốn ngày mới là 22, 24, 26, 28 có tổng 100, chia cho 4 bằng 25.` },
        { claim: R`Phương sai vẫn bằng 5.`, why: R`Các độ lệch vẫn là -3, -1, 1, 3 nên tổng bình phương vẫn là 20, chia cho 4 được 5.` },
      ],
      check: { expr: "Rational((22-25)**2 + (24-25)**2 + (26-25)**2 + (28-25)**2, 4)", expect: "5" },
      kind: "tu-ra-de",
    },
    {
      prompt: R`Hãy tự đặt một mẫu năm số có số trung bình 6 và trung vị 4. Có nhiều đáp án đúng.`,
      think: R`Đặt số đứng giữa là 4, hai số nhỏ hơn, hai số lớn hơn, và tổng phải bằng 30.`,
      answer: R`Một mẫu đúng là 2, 3, 4, 9, 12, có số trung bình 6 và trung vị 4.`,
      steps: [
        { claim: R`Tổng năm số bằng 30.`, why: R`Số trung bình 6 với cỡ mẫu 5 nghĩa là tổng bằng 6 nhân 5 bằng 30.` },
        { claim: R`Trung vị bằng 4.`, why: R`Mẫu đã sắp xếp 2, 3, 4, 9, 12 có số đứng giữa là 4.` },
      ],
      check: { expr: "Rational(2+3+4+9+12, 5)", expect: "6" },
      kind: "mo",
    },
    {
      prompt: R`Bạn A nói: lớp X có điểm 7, 7, 7, 7 và lớp Y có điểm 4, 6, 8, 10 cùng điểm trung bình 7, nên kết quả hai lớp như nhau. Hãy phản biện.`,
      think: R`Số trung bình chỉ nói dữ liệu tụ quanh đâu; cần thêm độ lệch chuẩn để thấy độ phân tán.`,
      answer: R`Lập luận chưa đủ. Hai lớp cùng điểm trung bình 7, nhưng lớp X có độ lệch chuẩn 0 còn lớp Y có phương sai 5 và độ lệch chuẩn xấp xỉ 2,24, nên điểm lớp Y phân tán hơn nhiều.`,
      steps: [
        { claim: R`Hai lớp cùng điểm trung bình 7.`, why: R`Lớp Y có tổng 28 chia cho 4 bằng 7, còn lớp X có bốn điểm đều bằng 7.` },
        { claim: R`Phương sai lớp Y bằng 5.`, why: R`Các độ lệch là -3, -1, 1, 3, tổng bình phương 20 chia cho 4 được 5.` },
      ],
      check: { expr: "Rational((4-7)**2 + (6-7)**2 + (8-7)**2 + (10-7)**2, 4)", expect: "5" },
      kind: "phan-bien",
    },
    {
      prompt: R`Bảng chiều cao ghép nhóm: nhóm [140; 150) có 3 bạn, [150; 160) có 10 bạn, [160; 170) có 7 bạn, đơn vị xentimét. Hãy đọc số trung bình và nhóm chứa trung vị.`,
      think: R`Giá trị đại diện là 145, 155, 165. Trung vị là giá trị thứ 10 và 11 trong 20 bạn.`,
      answer: R`Số trung bình xấp xỉ 157 xentimét, và nhóm chứa trung vị là [150; 160).`,
      steps: [
        { claim: R`Số trung bình bằng 157.`, why: R`Tính 3 nhân 145 cộng 10 nhân 155 cộng 7 nhân 165 được 3140, chia cho 20 bằng 157.` },
        { claim: R`Trung vị nằm trong nhóm [150; 160).`, why: R`Nhóm đầu có 3 bạn, tính đến hết nhóm thứ hai là 13 bạn, đã vượt qua vị trí thứ 10 và 11.` },
      ],
      check: { expr: "Rational(3*145 + 10*155 + 7*165, 20)", expect: "157" },
      kind: "doc",
    },
    {
      prompt: R`Ước lượng nhanh số trung bình của mẫu 48, 50, 51, 49, 52, rồi kiểm lại bằng phép tính.`,
      think: R`Các số dao động quanh 50 với độ lệch -2, 0, 1, -1, 2, mà tổng các độ lệch này bằng 0.`,
      answer: R`Ước lượng 50, và phép tính cho đúng số trung bình bằng 50.`,
      steps: [
        { claim: R`Độ lệch so với 50 có tổng bằng 0.`, why: R`Cộng -2, 0, 1, -1, 2 được 0, nên 50 là điểm cân bằng của mẫu.` },
        { claim: R`Số trung bình bằng 50.`, why: R`Tổng năm số là 250, chia cho 5 bằng 50, khớp với ước lượng.` },
      ],
      check: { expr: "Rational(48+50+51+49+52, 5)", expect: "50" },
      kind: "uoc-luong",
    },
  ],
};
