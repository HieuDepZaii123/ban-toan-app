import {test,expect} from "vitest"
import {polyTutor} from "./polyTutor.ts"
import {localReply} from "./localTutor.ts"
import {tutorMath} from "../../server/chat/tutorMath.ts"
const solve=(content:string)=>localReply([{role:"user",content}],"vi","solve","ask")
test("polynomial routes through the offline tutor",()=>{
  expect(solve("Tính đạo hàm của (x-2)^3")).toContain("3x^{2}-12x+12")
  expect(solve("Tìm nguyên hàm của x²-3x+2")).toContain("\\frac{1}{3}x^{3}-\\frac{3}{2}x^{2}+2x+C")
  expect(solve("Chứng minh (x+2)^2=x^2+4x+4")).toContain("mọi số thực")
  expect(solve("Chứng minh x(x-1)(x-2)=0")).toContain("x=3")
})
test("the two missed classifier prompts still produce antiderivatives",()=>{
  expect(solve("lấy nguyên hàm của 10x^3-x+1")).toContain("F(x)=\\frac{5}{2}x^{4}-\\frac{1}{2}x^{2}+x+C")
  expect(solve("lấy nguyên hàm của 11x^3-x+1")).toContain("F(x)=\\frac{11}{4}x^{4}-\\frac{1}{2}x^{2}+x+C")
})
test("server returns a hint without disclosing answer",()=>{
  const m=[{role:"user" as const,content:"Differentiate 7x^3"}]
  expect(tutorMath(m,"en","hint","ask")?.fallback).not.toContain("21x")
  expect(tutorMath(m,"en","solve","ask")?.fallback).toContain("21x")
})
test("boundary cases",()=>{
  expect(polyTutor("Integrate x^12",true,"solve")).toContain("\\frac{1}{13}x^{13}")
  expect(polyTutor("Differentiate 5",true,"solve")).toContain("f'(x)=0")
  expect(polyTutor("Differentiate -x^2",true,"solve")).toContain("f'(x)=-2x")
  for(const expr of ["1/x","x^0","x^13","x^2 at x=3","x^-2","1 2x","(x+1","x^1.5","(x^7)^2","x+y","x=1"]){
    expect(polyTutor("Differentiate "+expr,true,"solve")).toBeUndefined()
  }
})
