import type { TopicDang } from "./types.ts";

const R = String.raw;

export const thongKeDang: TopicDang = {
  id: "thong-ke",
  title: "Thống kê mô tả",
  dang: [
    {
      name: "Tính trung bình cộng",
      nhanDang: "Dạng bài cho một dãy số và yêu cầu số trung bình.",
      phuongPhap: "Cộng tất cả giá trị rồi chia cho số phần tử.",
      viDu: {
        prompt: R`Dãy số 3, 7, 5, 9 có trung bình cộng bằng bao nhiêu?`,
        steps: [
          { claim: R`Tổng bằng 24.`, why: R`Cộng từng giá trị: 3 cộng 7 cộng 5 cộng 9 bằng 24.` },
          { claim: R`Trung bình bằng 6.`, why: R`Dãy có 4 phần tử nên chia tổng 24 cho 4.` },
        ],
        ket: R`Trung bình cộng bằng 6.`,
        check: { expr: "(3+7+5+9)/4", expect: "6" },
      },
      loi: R`Không chia tổng cho số phần tử thì kết quả không phải trung bình cộng.`,
      luyen: {
        prompt: R`Tính trung bình cộng của 4, 8, 6, 10.`,
        think: R`Cộng tổng rồi chia cho đúng số phần tử.`,
        answer: R`Trung bình cộng bằng 7.`,
        steps: [
          { claim: R`Tổng bằng 28.`, why: R`Hai cặp 4 cộng 10 và 8 cộng 6 đều cho 14, nên tổng là 28.` },
          { claim: R`Kết quả bằng 7.`, why: R`Dãy có 4 số nên chia 28 cho 4 được 7.` },
        ],
        check: { expr: "(4+8+6+10)/4", expect: "7" },
        kind: "luyen",
      },
    },
    {
      name: "Tính phương sai",
      nhanDang: "Dạng bài yêu cầu mức độ phân tán quanh trung bình.",
      phuongPhap: "Tính trung bình, lấy mỗi độ lệch bình phương, cộng rồi chia cho số phần tử.",
      viDu: {
        prompt: R`Dãy 2, 4, 6 có phương sai quần thể bằng bao nhiêu?`,
        steps: [
          { claim: R`Trung bình bằng 4.`, why: R`Tổng ba số là 12 nên chia cho 3 được 4.` },
          { claim: R`Phương sai bằng 8/3.`, why: R`Các độ lệch là -2, 0, 2; tổng bình phương bằng 8 rồi chia cho 3.` },
        ],
        ket: R`Phương sai quần thể bằng 8/3.`,
        check: { expr: "((2-4)**2+(4-4)**2+(6-4)**2)/3", expect: "Rational(8,3)" },
      },
      loi: R`Không chia cho số phần tử hoặc quên bình phương độ lệch sẽ làm sai phương sai.`,
      luyen: {
        prompt: R`Dãy 1, 3, 5 có phương sai quần thể bằng bao nhiêu?`,
        think: R`Tính trung bình rồi bình phương ba độ lệch.`,
        answer: R`Phương sai bằng 8/3.`,
        steps: [
          { claim: R`Trung bình bằng 3.`, why: R`Tổng 1 cộng 3 cộng 5 bằng 9, chia cho 3 được 3.` },
          { claim: R`Phương sai bằng 8/3.`, why: R`Bình phương độ lệch là 4, 0, 4; tổng 8 chia cho 3.` },
        ],
        check: { expr: "((1-3)**2+(3-3)**2+(5-3)**2)/3", expect: "Rational(8,3)" },
        kind: "luyen",
      },
    },
    {
      name: "Tính tương quan Pearson",
      nhanDang: "Dạng bài cho hai cột dữ liệu x, y và hỏi tương quan tuyến tính.",
      phuongPhap: "Tính hai trung bình, hai tổng bình phương độ lệch và tổng tích độ lệch rồi thay vào công thức r.",
      viDu: {
        prompt: R`Ba cặp (1;2), (2;4), (3;6) có hệ số tương quan bằng bao nhiêu?`,
        steps: [
          { claim: R`Hai trung bình là 2 và 4.`, why: R`Tổng x bằng 6, tổng y bằng 12, mỗi tổng chia cho 3.` },
          { claim: R`Hệ số tương quan bằng 1.`, why: R`Tổng tích độ lệch bằng 4 và căn tích hai tổng bình phương bằng 4.` },
        ],
        ket: R`Hệ số tương quan bằng 1, nên y tăng tuyến tính cùng x.`,
        check: { expr: "4/sqrt(2*8)", expect: "1" },
      },
      loi: R`Tương quan gần 1 không tự chứng minh nhân quả.`,
      luyen: {
        prompt: R`Ba cặp (1;3), (2;2), (3;1) có hệ số tương quan bằng bao nhiêu?`,
        think: R`Các y giảm đúng một đơn vị khi x tăng một đơn vị.`,
        answer: R`Hệ số tương quan bằng -1.`,
        steps: [
          { claim: R`Hai trung bình là 2 và 2.`, why: R`Cả hai dãy x và y đều có tổng bằng 6, chia cho 3 được 2.` },
          { claim: R`Hệ số tương quan bằng -1.`, why: R`Tổng tích độ lệch bằng -2, hai tổng bình phương độ lệch đều bằng 2, nên r = -2/√(2·2) = -1.` },
        ],
        check: { expr: "-2/sqrt(2*2)", expect: "-1" },
        kind: "luyen",
      },
    },
    {
      name: "Tìm trung vị và tứ phân vị",
      nhanDang: "Dạng bài cho một dãy số liệu chưa xếp và hỏi trung vị, tứ phân vị hoặc khoảng tứ phân vị.",
      phuongPhap: "Xếp dãy tăng dần trước. Trung vị là số giữa, hoặc trung bình hai số giữa khi số phần tử chẵn; Q1 và Q3 là trung vị của nửa dưới và nửa trên.",
      viDu: {
        prompt: R`Dãy 12, 5, 8, 20, 9, 7 có trung vị bằng bao nhiêu?`,
        steps: [
          { claim: R`Xếp tăng dần được 5, 7, 8, 9, 12, 20.`, why: R`Trung vị chỉ đọc được sau khi dãy đã xếp thứ tự.` },
          { claim: R`Trung vị bằng 8,5.`, why: R`Dãy có 6 số nên lấy trung bình hai số thứ ba và thứ tư: (8 + 9)/2.` },
        ],
        ket: R`Trung vị bằng 8,5.`,
        check: { expr: "Rational(8+9,2)", expect: "Rational(17,2)" },
      },
      loi: R`Lấy hai số giữa khi dãy chưa xếp: ở đây sẽ ra (8 + 20)/2 = 14, sai.`,
      luyen: {
        prompt: R`Dãy 2, 4, 5, 7, 8, 10, 12, 15 có khoảng tứ phân vị bằng bao nhiêu?`,
        think: R`Chia dãy đã xếp thành hai nửa bốn số, lấy trung vị mỗi nửa.`,
        answer: R`Khoảng tứ phân vị bằng 6,5.`,
        steps: [
          { claim: R`Q1 bằng 4,5 và Q3 bằng 11.`, why: R`Nửa dưới 2, 4, 5, 7 có trung vị (4 + 5)/2; nửa trên 8, 10, 12, 15 có trung vị (10 + 12)/2.` },
          { claim: R`Khoảng tứ phân vị bằng 6,5.`, why: R`Q3 trừ Q1 bằng 11 trừ 4,5.` },
        ],
        check: { expr: "Rational(10+12,2)-Rational(4+5,2)", expect: "Rational(13,2)" },
        kind: "luyen",
      },
    },
  ],
  sangTao: [
    {
      prompt: R`Số liệu giả định: mỗi ngày ghi nhiệt độ trung bình 20, 22, 24, 26 độ C. Tính trung bình và phương sai.`,
      think: R`Lấy trung bình 23 độ C, độ lệch là -3, -1, 1, 3 rồi bình phương.`,
      answer: R`Trung bình bằng 23 độ C và phương sai bằng 5 độ C².`,
      steps: [
        { claim: R`Trung bình bằng 23.`, why: R`Tổng 92 chia cho 4 bằng 23.` },
        { claim: R`Phương sai bằng 5.`, why: R`Tổng bình phương độ lệch là 20, chia cho 4 được 5.` },
      ],
      check: { expr: "(20+22+24+26)/4", expect: "23" },
      kind: "thuc-te",
    },
    {
      prompt: R`Số liệu giả định: hai biến x và y theo cặp 1,2,3 và 2,4,6. Tính r.`,
      think: R`Dữ liệu thỏa y=2x nên tương quan dương hoàn hảo.`,
      answer: R`Hệ số tương quan bằng 1.`,
      steps: [
        { claim: R`Trung bình x bằng 2.`, why: R`Tổng ba x bằng 6, chia cho 3 được 2.` },
        { claim: R`Trung bình y bằng 4 và r bằng 1.`, why: R`Ba điểm thẳng hàng theo tỉ lệ y=2x nên r=1.` },
      ],
      check: { expr: "4/sqrt(2*8)", expect: "1" },
      kind: "thuc-te",
    },
    {
      prompt: R`Số liệu giả định: lương tháng của năm người là 8, 9, 9, 10 và 64 triệu đồng. Con số nào mô tả mức lương điển hình tốt hơn, trung bình hay trung vị?`,
      think: R`Một người lương rất cao kéo trung bình lên, còn trung vị chỉ phụ thuộc vào số đứng giữa.`,
      answer: R`Trung bình bằng 20 triệu nhưng trung vị bằng 9 triệu, nên trung vị mô tả mức điển hình tốt hơn.`,
      steps: [
        { claim: R`Trung bình bằng 20 triệu.`, why: R`Tổng 100 chia cho 5 bằng 20, cao hơn lương của bốn trong năm người.` },
        { claim: R`Trung vị bằng 9 triệu.`, why: R`Dãy đã xếp, số đứng giữa là 9.` },
      ],
      check: { expr: "Rational(8+9+9+10+64,5)", expect: "20" },
      kind: "thuc-te",
    },
    {
      prompt: R`Số liệu giả định: bảng có điểm 10, 12, 14. Tính độ lệch chuẩn quần thể.`,
      think: R`Trung bình 12, bình phương độ lệch đều là 4, 0, 4.`,
      answer: R`Độ lệch chuẩn bằng 2√(2/3).`,
      steps: [
        { claim: R`Phương sai bằng 8/3.`, why: R`Tổng bình phương độ lệch là 8, chia cho 3.` },
        { claim: R`Độ lệch chuẩn bằng căn 8/3.`, why: R`Độ lệch chuẩn là căn không âm của phương sai.` },
      ],
      check: { expr: "sqrt(((10-12)**2+(12-12)**2+(14-12)**2)/3)", expect: "2*sqrt(6)/3" },
      kind: "thuc-te",
    },
    {
      prompt: R`Thay giả thiết: cộng thêm 1 vào mỗi số của dãy 2, 4, 6. Dự đoán phương sai của dãy mới rồi kiểm lại.`,
      think: R`Dãy mới là 3, 5, 7: cả dãy và trung bình cùng dời 1, nên các độ lệch vẫn là -2, 0, 2.`,
      answer: R`Dãy 3,5,7 có trung bình 5 và phương sai 8/3.`,
      steps: [
        { claim: R`Trung bình bằng 5.`, why: R`Tổng 15 chia cho 3 bằng 5.` },
        { claim: R`Phương sai bằng 8/3.`, why: R`Độ lệch là -2,0,2 nên tổng bình phương là 8 chia cho 3.` },
      ],
      check: { expr: "((3-5)**2+(5-5)**2+(7-5)**2)/3", expect: "Rational(8,3)" },
      kind: "tu-ra-de",
    },
  ],
};
