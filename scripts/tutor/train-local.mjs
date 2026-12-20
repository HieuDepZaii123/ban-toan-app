import {writeFileSync} from 'node:fs';
import {tokens} from '../../src/chat/features.ts';
const rows = [
['phân số|quy đồng mẫu|tử số mẫu số|cộng phân số|rút gọn phân số|fraction|common denominator','Quy đồng khi cộng hoặc trừ. Khi chia, nhân với nghịch đảo của phân số khác 0.','Use common denominators for addition or subtraction. Divide by a nonzero fraction by multiplying by its reciprocal.'],
['đạo hàm|hệ số góc tiếp tuyến|vi phân|tốc độ thay đổi tức thời|derivative|differentiate|tangent slope','Đạo hàm tại một điểm cho biết tốc độ thay đổi tức thời. Kiểm tra hàm có khả vi tại đó.','A derivative gives an instantaneous rate of change. Check differentiability first.'],
['xác suất|gieo xúc xắc|rút bi|tung đồng xu|biến cố|probability|dice','Nếu các kết quả đồng khả năng, chia số trường hợp thuận lợi cho tổng số trường hợp. Khi có điều kiện, thu hẹp không gian mẫu trước và kiểm tra xác suất điều kiện cho trước dương.','For equally likely outcomes, count favorable cases over all cases. Restrict to the conditioning event first and check it has positive probability.'],
['phương trình bậc hai|nghiệm kép|biệt thức delta|tam thức bậc hai|quadratic|discriminant|double root','Với ax² + bx + c = 0 và a ≠ 0, tính Δ = b² − 4ac. Nếu Δ < 0 thì không có nghiệm thực.','For ax² + bx + c = 0 with a ≠ 0, compute Δ = b² − 4ac. Negative Δ means no real roots.'],
['lãi kép|gửi tiết kiệm|lãi nhập gốc|lãi suất ngân hàng|compound interest|savings|compounding','Nếu lãi nhập gốc mỗi kỳ, lãi suất r cố định và không có dòng tiền khác, sau n kỳ có P(1+r)ⁿ. Đổi r về dạng thập phân.','With fixed periodic rate r and no other flows, compounded savings become P(1+r)ⁿ. Use a decimal rate.'],
['vận tốc|quãng đường|chuyển động đều|tốc độ trung bình|speed|distance traveled|travel time','Tốc độ trung bình bằng tổng quãng đường chia tổng thời gian dương, kể cả thời gian nghỉ trong hành trình.','Average speed is total distance divided by positive elapsed time, including stops.'],
['đường tròn|hình tròn|bán kính hình tròn|chu vi hình tròn|circle|circumference|circular disk','Với bán kính r > 0, chu vi là 2πr và diện tích hình tròn là πr².','For radius r > 0, circumference is 2πr and disk area is πr².'],
['tích phân|nguyên hàm|diện tích dưới đồ thị|tích phân xác định|integral|antiderivative|integration','Với f liên tục trên [a,b] và F là nguyên hàm, tích phân từ a đến b bằng F(b) − F(a). Khi tính diện tích với trục hoành, tích phân |f|.','For continuous f on [a,b] with antiderivative F, the integral is F(b) − F(a). Integrate |f| for area against the horizontal axis.']
];
const samples=rows.flatMap(([s],y)=>s.split('|').flatMap(w=>['','giải thích ','cách tính ','ví dụ về ','help with '].map(p=>[tokens(p+w),y])));
const weights=Object.create(null);
for(let epoch=0;epoch<45;epoch++) for(const [x,y] of samples){
 const v=x.map(k=>weights[k]??=rows.map(()=>0));
 const p=rows.map((_,i)=>Math.exp(v.reduce((a,w)=>a+w[i],0)));
 const z=p.reduce((a,b)=>a+b);
 for(const w of v) p.forEach((a,i)=>w[i]+=0.12*(Number(i===y)-a/z));
}
writeFileSync(new URL('../../src/chat/localWeights.json',import.meta.url),JSON.stringify({tips:rows.map(r=>r.slice(1)),weights},(_,v)=>typeof v==='number'?+v.toFixed(5):v));
console.log(samples.length,Object.keys(weights).length);
