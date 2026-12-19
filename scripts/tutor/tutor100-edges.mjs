import assert from "node:assert/strict";
import {wordMath} from "../../server/chat/wordMath.ts";
import {tutorMath} from "../../server/chat/tutorMath.ts";
for(const q of ["Đổi 2 m sang kg", "Đổi 4 cm² sang cm", "Tính (9+3)/0","Tính 0^0","Tính 10^999","Tính (8+2","Tính 2+3; exit","Tính 2 3 + 1","Tính (10 + 1) × 2 giờ","Hai vòi cấp riêng đầy bể sau 4 và 6 giờ. Vòi xả riêng cạn bể đầy sau 1 giờ. Mở cả ba từ bể rỗng, lưu lượng không đổi. Bao lâu đầy bể?","Gieo hai xúc xắc cân đối độc lập. Biết ít nhất một mặt 8, tính xác suất tổng bằng 9.","Hộp có 2 bi đỏ và 1 bi xanh. Rút ngẫu nhiên 4 bi không hoàn lại. Tính xác suất đúng 2 bi đỏ."])assert.equal(wordMath(q),undefined,q);
for(const [q,key] of [["Tính (2/3 ÷ 4/9) × 6","9"],["Tính -2^2 + 5","1"],["Đổi 5400 giây sang giờ","1,5 giờ"],["Tính trung bình cộng của -3; 0; 6.","1"],["Tìm số nghiệm nguyên của bất phương trình x² − 2x + 1 ≤ 0.","1"],["Giá trị chứng chỉ quỹ lần lượt 80; 90; 105. Tính mức sụt giảm tối đa theo phần trăm.","0%"]]){
 assert.equal(wordMath(q)?.full.split("Đáp số: ")[1],key,q);
 const turn=[{role:"user",content:q}];
 assert(!tutorMath(turn,"vi","hint","ask").fallback.includes("Đáp số"));
 assert.equal(tutorMath(turn,"vi","check","ask").fallback,"");
}
console.log("18 cases passed");
