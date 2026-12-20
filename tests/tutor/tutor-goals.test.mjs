import {localReply} from '../../src/chat/localTutor.ts'
import {reasonLocal} from '../../src/chat/reasonLocal.ts'
const pairs=[
[['Tính','Tính bình phương'],'tích vô hướng của u=(1;2;3) và v=(2;1;0).',[4,16]],
[['Tính phương sai','Tính độ lệch chuẩn'],'với các giá trị [2, 6] và tần số tương ứng [1, 1]? Dùng mẫu số n.',[4,2]],
[['Tìm chu trình ngắn nhất','Tìm chu trình dài nhất'],'qua A,B,C,D mỗi đỉnh một lần và trở lại A. Cạnh vô hướng AB,AC,AD,BC,BD,CD lần lượt nặng [1, 2, 4, 8, 16, 32]. Trả lời tổng trọng số.',[30,51]],
[['Tính','Tính gấp đôi'],'quãng đường trong 2 giây đầu với vận tốc v(t)=3t+1 m/s, t tính bằng giây.',[8,16]],
[['Tính','Tính bình phương của'],'∫ từ 0 đến 2 của (2x+1) dx.',[6,36]],
[['Tính xác suất','Tính xác suất đối của biến cố A khi biết B bằng cách lấy một trừ'],'P(A∣B) khi P(A)=1/2, P(B∣A)=1/2, P(B∣Aᶜ)=1/3.',['3/5','2/5']]]
import test from 'node:test'
import assert from 'node:assert/strict'
import {methodSolve} from '../../src/chat/methodSolve.ts'
const ask=(content,mode='solve')=>localReply([{role:'user',content}],'vi',mode,'ask')
for(const [words,tail,keys] of pairs)for(const [i,w] of words.entries()){
 const content=w+' '+tail
 test(content,()=>assert.equal(ask(content).split('Đáp số: ').at(-1),String(keys[i])))
}
for(const [q,a] of [
 ['Tính bình phương của tích vô hướng của u=(-2;0;1) và v=(5;2;3).','49'],
 ['Tính độ lệch chuẩn với các giá trị [1, 2] và tần số tương ứng [1, 1]? Dùng mẫu số N.','1/2'],
 ['Tính bình phương của ∫ từ 1 đến 0 của (3x+1) dx.','25/4'],
 ['Tính hai lần quãng đường trong 3 giây đầu với vận tốc v(t)=1t+2 m/s, t tính bằng giây.','21'],
 ['Tính một trừ P(A|B) khi P(A)=1/3, P(B|A)=1/2, P(B|Aᶜ)=1/2.','2/3'],
 ['Tìm chu trình dài nhất qua A,B,C,D mỗi đỉnh một lần và trở lại A. Cạnh vô hướng AB,AC,AD,BC,BD,CD lần lượt nặng [2, 3, 5, 9, 17, 33]. Trả lời tổng trọng số.','55'],
 ['Đọc sách mỗi hôm nhiều hơn hôm trước 3 trang, hôm đầu 8 trang. Sau hai tuần đọc được mấy trang?','385 trang'],
 ['Mỗi ngày nhiều hơn ngày trước 2 trang, ngày đầu đọc 6 trang. Ngày thứ 4 đọc mấy trang?','12 trang'],
 ['An gửi 10 nghìn tuần đầu rồi tăng đều 3 nghìn mỗi tuần. Hết tuần 4 An đã gửi được bao nhiêu?','58 nghìn đồng'],
 ['Xếp gạch thành 4 tầng, dưới cùng 10 viên, mỗi tầng lên bớt 2 viên. Cần chuẩn bị bao nhiêu viên?','28 viên']
])test(q,()=>assert.equal(ask(q).split('Đáp số: ').at(-1),a))
test('unsupported operations and impossible data',()=>{
 for(const q of ['Tính lập phương '+pairs[0][1],'Tính trung vị '+pairs[1][1],'Xếp gạch thành 6 tầng, dưới cùng 5 viên, mỗi tầng lên bớt 2 viên. Đỉnh có mấy viên?'])assert.equal(methodSolve(q),undefined)
})
for(const draft of ['2+2=5','Vậy 2+2=5.','- 2+2=5','2+2=4\nĐáp số: 5'])test(draft,async()=>{
 let calls=0
 assert.match(await reasonLocal('2+2 bằng mấy?',false,'solve',async()=>{calls++;return draft}),/mâu thuẫn/)
 assert.equal(calls,2)
})
test('corrected second answer and direct review',async()=>{
 assert.match(ask('Vậy 2+2=5.','check'),/Sai/)
 let n=0
 assert.match(await reasonLocal('2+2 bằng mấy?',false,'solve',async()=>++n===1?'Vậy 2+2=5.':'2+2=4\nĐáp số: 4'),/Đáp số: 4/)
})
