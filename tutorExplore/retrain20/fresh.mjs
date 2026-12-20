import model from '../server/chat/wordPlan.json' with {type:'json'}
import {predictGoal} from '../server/chat/transfer.ts'
import fs from 'node:fs'
const read=f=>JSON.parse(fs.readFileSync(new URL(f+'.json',import.meta.url)))
const train=new Set(fs.existsSync(new URL('rows.json',import.meta.url))?read('rows').map(([w])=>w.join(' ')):[])
const cases=['radius xác định bán kính đường tròn đã cho','distance khoảng cách từ điểm a tới mặt phẳng p','limit tìm giới hạn của hàm số','horizontal tìm xem tiệm cận ngang là đường nào','vertical xác định phương trình tiệm cận đứng của hàm số','log tính giá trị biểu thức logarit','series tổng vô hạn của một cấp số nhân','extreme tìm hoành độ cực đại','area tính diện tích hình phẳng kẹp giữa hai đồ thị','normal hai vectơ này vuông góc khi nào','plane lập phương trình mặt phẳng qua ba điểm','triangle tam giác có cạnh thứ ba dài bao nhiêu','cos đếm số nghiệm cos x','union số học sinh thích ít nhất một môn','complex tìm môđun của số phức z','vector cho đường thẳng d tìm một vectơ chỉ phương','exponential giải phương trình mũ sau đây','arithmetic tìm công sai của cấp số cộng','integral giá trị của tích phân xác định này là gì','quartic đếm giao điểm của đường thẳng với đồ thị bậc bốn','cylinder cho hình trụ hãy tính bán kính']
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

