import assert from "node:assert/strict";
import {judge} from "./tutor-school-eval.mjs";
import {linearInequality,linearSystem} from "../../server/chat/linearTutor.ts";

assert.equal(judge("Đáp số: x>20","x>2"),"sai");
assert.equal(judge("Đáp số: 2+3","2"),"sai");
assert.equal(judge("Đáp số: 1/0","1/0"),"sai");
assert.equal(judge("Đáp số: (-∞;-4) và (4;+∞)","(4;+∞)","Đồng biến trên khoảng nào?"),"đúng");
assert.equal(judge("$x=3$.\nKhông thể kết luận.","3"),"sai");
assert.equal(judge("$I=-\\frac{7}{2}$.\nĐã đối chiếu bằng cách đổi biến $x=(0)+h$.","-3,5"),"đúng");

// Construct exercises from prescribed solutions independently of the parser.
let inequalities = 0, systems = 0;
for (const a of [-7,-3,-1,1,2,4]) for (const k of [-9,-2,0,3,11]) {
  for (const [op,reverse] of [[">","<"],["<",">"],["≤","≥"],["≥","≤"]]) {
    const task = `${a+2}x + 5 ${op} 2x + (${a*k+5})`;
    const expected = `x${a<0?reverse:op}${k}`;
    assert.equal(judge(linearInequality(task,false),expected),"đúng",task);
    inequalities++;
  }
  for (const b of [-4,0,5]) for (const y of [-5,0,7]) {
    const task = `${a}x + (${b})y = ${a*k+b*y}; (${-b})x + (${a})y = ${-b*k+a*y}`;
    const result = linearSystem(task,false);
    assert.ok(result?.endsWith(`Đáp số: $x = ${k},\\ y = ${y}$.`),task);
    systems++;
  }
}
console.log({inequalities,systems});
