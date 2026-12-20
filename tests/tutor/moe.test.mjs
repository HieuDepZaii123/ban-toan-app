import test from 'node:test'
import assert from 'node:assert/strict'
import {route,budget,operators,inspectChain} from '../../src/chat/mathRoute.ts'
import {localReply} from '../../src/chat/localTutor.ts'
import {reasonLocal} from '../../src/chat/reasonLocal.ts'
import {examTools} from '../../src/chat/examTools.ts'
const ask=(content,mode='solve')=>localReply([{role:'user',content}],'vi',mode,'ask')
test('normalized mixture and unknown input',()=>{
 for (const text of ['công sai','tích phân','độ lệch chuẩn','...']){
 const {gate,scores}=route(text)
 for(const p of [gate,scores])assert.ok(Math.abs(p.reduce((a,b)=>a+b)-1)<1e-9)
 }
 assert.equal(route('...').topic,-1)
})
test('operators and adaptive length',()=>{
 assert.deepEqual(operators('√4 + 3 × 2 ÷ 5'),['√','+','×','÷'])
 assert.ok(budget('1+1','hint')<budget('1+1','solve'))
 assert.ok(budget('1+1','solve')<budget('1+2+3+4+5+6+7+8','solve'))
})
test('fractions and chain check',()=>{
 assert.equal(inspectChain('2/3 ÷ 4/9 = 1.5')?.ok,true)
 assert.equal(inspectChain('1/0=2'),undefined)
 assert.match(ask('9+2=11=10','check'),/11 = 10/)
})
test('sequences, negative ratio and hint',()=>{
 assert.match(ask('Cấp số nhân u1=-2, q=-3. Tính u4'),/54/)
 assert.match(ask('Cho cấp số cộng u1=3, d=4. Tính u5'),/19/)
 assert.doesNotMatch(ask('Cho cấp số cộng u1=3, d=4. Tính u5','hint'),/19/)
})
test('reordered choices, invalid base and interval',()=>{
 assert.match(examTools('Tập xác định y=log_5(x+7)? A. (-7;+∞) B. R C. [7;+∞) D. (7;+∞)'),/\(A\)$/)
 assert.equal(examTools('Tập xác định y=log_1(x-7)?'),undefined)
 assert.equal(examTools('Giá trị nhỏ nhất của y=x^3-3x+1 trên [2;-3]?'),undefined)
})
test('new coefficients and limits',()=>{
 assert.match(examTools('Giá trị lớn nhất của y=x^3-12x+3 trên [-3;1]?'),/Đáp số: 19/)
 assert.match(examTools('Tiệm cận xiên y=(3x²+2x-7)/(x+2)?'),/y=3x-4/)
 assert.match(examTools('Biết ∫ từ 1 đến 6 f(x)dx=-3. Tính ∫ từ 1 đến 6 [7+2f(x)]dx.'),/Đáp số: 29/)
})
test('grouped data, frequency mismatch',()=>{
 assert.match(examTools('Tuổi ghép nhóm [0;2),[2;4), tần số 1,1. Độ lệch chuẩn làm tròn 0,01?'),/Đáp số: 1,00/)
 assert.equal(examTools('Tuổi ghép nhóm [0;2),[2;4), tần số 1,1,1. Độ lệch chuẩn làm tròn 0,01?'),undefined)
})
test('bounded retry',async()=>{
 let i=0
 assert.match(await reasonLocal('test',false,'solve',async()=>++i===1?'6×7=43':'6×7=42'),/42/)
 assert.equal(i,2)
 assert.match(await reasonLocal('test',false,'solve',async()=>'6×7=43'),/mâu thuẫn/)
 assert.match(await reasonLocal('test',false,'solve',async()=>'Một dòng bị lặp lại.\n'.repeat(8)),/chưa thể/)
 assert.match(await reasonLocal('test',false,'solve',async()=>'Lặp trong cùng một dòng. '.repeat(6)),/chưa thể/)
})
test('decimal bins and endpoint direction',()=>{
 assert.match(examTools('Điểm ghép nhóm [0;1,5),[1,5;3), tần số 4,4. Độ lệch chuẩn làm tròn 0,01?'),/0,75$/)
 for(const [op,answer] of [['≥','(-∞;5]'],['<','(5;+∞)'],['≤','[5;+∞)'],['>','(-∞;5)']])
   assert.ok(examTools('Tập nghiệm bất phương trình 7^(-x+6)'+op+'7?').endsWith(answer))
 assert.match(examTools('Tiệm cận xiên y=(x²+2x-3)/(x-4)?'),/y=x\+6$/)
 assert.match(examTools('Nguyên hàm của f(x)=sin x+7?'),/-cos x\+7x\+C$/)
})
