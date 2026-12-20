import assert from 'node:assert/strict'
import {tutorMath} from './server/chat/tutorMath.ts'
import {compose} from './server/chat/compose.ts'
const samples=[
 ['Phần ảo của z nếu liên hợp z là -5+6i?', '-6'],
 ['Tìm phần thực của z = -5+6i','-5'],
 ['Tính liên hợp của z = 3-4i','3+4i'],
 ['Tính môđun của z = -3+4i','5'],
 ['Tính i^2025','i'],['Tính số phức i+i²+i³+i⁴','0'],
 ['Tính tổng hai vectơ (2;3;4) và (-1;0;5)','(1; 3; 9)'],
 ['Cho A(2;4), B(-1;3), tìm tọa độ vectơ AB','(-3; -1)'],
 ['Giải log_(1/2)(x+2)>-1','-2 < x < 0'],
 ['Giải log_2(3x-1)=-1','x = 1/2'],
 ['Giải log_3(x-2)<=2','2 < x ≤ 11'],
 ['Giải log_(1/3)(x)>=2','0 < x ≤ 1/9'],
 ['Giải 3^(3x-1)=3^(x+2)','x = 3/2'],
 ['Giải 4^(x)=4^(x+1)','Vô nghiệm'],
 ['Giải 4^(x)=4^(x)','Mọi x thực']]
for(const [content,want] of samples){
 const a=tutorMath([{role:'user',content}],'vi','solve','ask').fallback
 assert.equal(a?.split('Kết quả = ').at(-1),want,content+' -> '+a)
}
for(const q of ['log_1(x)=1','log_(1/0)(x)>1','log_0(x)=2','Tìm vectơ chỉ phương của x/0=y/2=z/3','Giải 2^(x)=2^(3x) với x>4']) assert.ok(!compose(q),q)
console.log('20 checks passed')
const extra=[
 ['Tính bán kính hình trụ cao 4, Sxq 15π','15/8'],
 ['Chọn cấp số cộng: 2,5,7 / 9,6,3 / 1,1,2','9,6,3'],
 ['Dãy nào là cấp số cộng trong 2,2,2 hoặc 1,2,4','2,2,2'],
 ['∫[1,3]f=5 và ∫[3,8]f=-8 => ∫[8,1]f','3'],
 ['∫[1,3]f=5 và ∫[3,8]f=-8 => ∫[1,8]f','-3'],
 ['Hàm nào trong -x³+2x²+1, x³+7x²+1 có đồ thị đi từ dưới trái lên trên phải, cực tiểu (0,1)?','x³+7x²+1']]
for(const [level,n] of [[-1,2],[0,3],[1,4],[3,2],[4,0]])extra.push(['Đồ thị bậc 4 đỉnh (-2,3),(2,3), đáy (0,0). Đếm giao điểm f(x)='+level,String(n)])
for(const [content,want] of extra){
 const a=tutorMath([{role:'user',content}],'vi','solve','ask').fallback
 assert.equal(a?.split('Kết quả = ').at(-1),want,content+' -> '+a)
}
assert.ok(!compose('∫[1,3]f=5 và ∫[4,8]f=-8 => ∫[1,8]f'))
console.log('12 additional checks passed')
