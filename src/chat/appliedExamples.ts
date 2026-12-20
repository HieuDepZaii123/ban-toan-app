// The same editable statements drive the chat picker and the local calculator.
export const appliedExamples = {
  sale: {
    vi: ["Giảm giá", "Một chiếc áo giá 250000 đồng, giảm 15%. Hỏi phải trả bao nhiêu tiền?"],
    en: ["Discount", "A shirt costs 250000 VND, discounted by 15%. How much do I pay?"],
  },
  trip: {
    vi: ["Chuyển động", "Một xe đi với vận tốc 48 km/h trong 45 phút. Tính quãng đường."],
    en: ["Motion", "A car travels at 48 km/h for 45 minutes. Find the distance."],
  },
  tank: {
    vi: ["Bể nước", "Bể hình hộp chữ nhật có kích thước trong 80 × 50 × 40 cm, chứa nước bằng 75% dung tích. Có bao nhiêu lít nước?"],
    en: ["Tank", "A rectangular tank measures 80 × 50 × 40 cm inside and is 75% full. How many litres of water does it hold?"],
  },
  boxes: {
    vi: ["Đóng gói", "Cần đóng 125 quả vào hộp, mỗi hộp chứa tối đa 12 quả. Cần ít nhất bao nhiêu hộp?"],
    en: ["Packing", "Pack 125 fruits into boxes holding at most 12 fruits each. What is the minimum number of boxes?"],
  },
  tiles: {
    vi: ["Lát nền", "Nền nhà hình chữ nhật dài 6 m, rộng 4 m. Gạch vuông cạnh 40 cm. Bỏ qua mạch vữa, không cắt gạch. Cần bao nhiêu viên?"],
    en: ["Tiling", "A rectangular floor is 6 m long and 4 m wide. Square tiles have side 40 cm. Ignore gaps and do not cut tiles. How many tiles are needed?"],
  },
  futures: {
    vi: ["Hợp đồng tương lai", "Mua 3 hợp đồng tương lai ở giá 120, bán ở 118,5. Hệ số 50 USD/điểm. Tính lãi lỗ trước phí."],
    en: ["Futures", "Buy 3 futures contracts at 120 and sell at 118.5. Multiplier 50 USD/point. Find profit or loss before fees."],
  },
  call: {
    vi: ["Quyền chọn mua", "Mua call giá thực hiện 100 USD, phí 6 USD mỗi đơn vị. Giá đáo hạn 104 USD. Tính lãi lỗ mỗi đơn vị, bỏ qua chi phí khác."],
    en: ["Call option", "Buy a call with strike 100 USD and premium 6 USD per unit. Expiry price 104 USD. Find profit per unit ignoring other costs."],
  },
  fund: {
    vi: ["Giá trị quỹ", "Quỹ có tài sản 105 triệu đồng, nợ 5 triệu đồng và 10000 chứng chỉ lưu hành. Tính NAV mỗi chứng chỉ bằng đồng."],
    en: ["Fund value", "A fund has assets of 105 million VND, liabilities of 5 million VND and 10000 units outstanding. Find NAV per unit in VND."],
  },
} as const;
