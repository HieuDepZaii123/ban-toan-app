import model from '../server/chat/wordPlan.json' with {type:'json'}
import {predictGoal} from '../server/chat/transfer.ts'
import fs from 'node:fs'
const read=f=>JSON.parse(fs.readFileSync(new URL(f+'.json',import.meta.url)))
const train=new Set(fs.existsSync(new URL('rows.json',import.meta.url))?read('rows').map(([w])=>w.join(' ')):[])
const cases=[
'radius bán kính mặt cầu này là bao nhiêu','distance điểm đã cho cách mặt phẳng bao xa','limit giới hạn khi x tiến tới không','horizontal đồ thị có đường tiệm cận ngang nào','vertical tiệm cận đứng ở vị trí nào','log nghiệm của bất phương trình logarit','series tổng dãy cấp số nhân vô hạn','extreme hàm số có cực tiểu tại đâu','area phần diện tích giữa hai đường','normal điều kiện để hai vectơ vuông góc','plane viết phương trình của mặt phẳng','triangle tính độ dài cạnh còn lại của tam giác','cos trên đoạn này cos có mấy nghiệm','union bao nhiêu bạn thích cả hai môn',
'complex cho biết phần ảo của số phức này','complex số phức z có phần thực nào','vector hãy xác định vectơ chỉ phương','vector vectơ ab có tọa độ nào','exponential phương trình mũ này có bao nhiêu nghiệm','exponential xác định nghiệm phương trình mũ','arithmetic dãy số nào tạo thành cấp số cộng','arithmetic công sai dãy số này bằng bao nhiêu','integral trên đoạn này tích phân bằng mấy','integral tính tổng các tích phân của f','quartic số giao điểm với đồ thị bậc bốn','quartic đồ thị bậc bốn có mấy nghiệm','cylinder hình trụ này có bán kính đáy bằng mấy','cylinder bán kính của khối trụ là bao nhiêu']
const current=structuredClone(model)
for(const file of ['before','wordPlan']){
 Object.assign(model,file==='before'?read(file):current)
 let n=0,old=0
 for(const [i,row] of cases.entries()){
 const [label,...words]=row.split(' '),q=words.join(' ')
 if(train.has(q))throw Error(q)
 const got=predictGoal(q)
 if(got===label){n++;if(i<14)old++}else console.log(file,q,got)
 }
 console.log(file,n,cases.length,old,n-old)
}
