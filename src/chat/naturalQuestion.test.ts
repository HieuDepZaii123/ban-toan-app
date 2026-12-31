import {expect,test} from "vitest";
import {localReply} from "./localTutor.ts";
import {parseQuestion} from "./naturalQuestion.ts";

function chat(...questions:string[]){
  const turns:{role:"user"|"assistant";content:string}[]=[];
  let result="";
  for(const content of questions){
    turns.push({role:"user",content});
    result=localReply(turns,"vi","solve","ask");
    turns.push({role:"assistant",content:result});
  }
  return result;
}
const story="Một số nhân đôi rồi cộng thêm 3 được 11. Tìm số đó.";
const draw="Lớp em có 18 bạn nam và 22 bạn nữ. Cô giáo chọn ngẫu nhiên một bạn lên bảng. Khả năng chọn trúng bạn nữ là bao nhiêu?";
const short="Lớp có 40 học sinh. Chọn ngẫu nhiên một bạn. Tính xác suất chọn được nữ.";
test.each([story,"Tìm x biết hai lần x cộng ba bằng mười một.","Giải phương trình 2x+3=11","Thầy ơi, hai lần x cộng ba bằng mười một nhé!"])("same equation: %s",s=>{
  expect(parseQuestion(s)).toEqual({intent:"solve",problem:{topic:"linear",target:"x",data:{a:2,b:3,c:11}}});
  expect(chat(s)).toContain("x = 4");
});
test("uses recent question for checking and a hint",()=>{
  expect(chat(story,"Em nghĩ x bằng 5, có đúng không?")).toContain("được 13");
  expect(chat(story,"x=4 đúng không?")).toContain("Đúng");
  const hint=chat(story,"x=5 đúng không?","Gợi ý cho em bài này với.");
  expect(hint).toContain("2x+3=11");
  expect(hint).not.toContain("x = 4");
  expect(chat(story,"Một đề khác chưa rõ","x=4 đúng không?")).not.toContain("Thay x = 4");
});
test.each([
  [draw,"55%"],[draw.replace("18","mười tám").replace("22","hai mươi hai"),"11/20"],
  ["Lớp có 40 học sinh, trong đó có 18 bạn nam. Chọn ngẫu nhiên 1 bạn. Tính xác suất chọn được nữ.","55%"],
  ["Một tam giác có chiều cao 5 cm và đáy 8 cm. Tính diện tích.","20 cm²"],
  ["Tìm x biết ba lần x trừ hai bằng âm năm","x = -1"],
  ["Một số nhân với ba rồi trừ đi bốn được mười một. Tìm số đó.","x = 5"],
  ["Một tam giác có đáy 8 cm và chiều cao 5 m. Tính diện tích.","cùng đơn vị"]
])("end to end: %s",(q,a)=>expect(chat(q!)).toContain(a!));
test("asks for and uses just the missing field",()=>{
  expect(chat(draw,"Còn bạn nam thì sao?")).toContain("45%");
  expect(chat(short)).toContain("bao nhiêu bạn nữ");
  expect(chat(short,"22 bạn nữ")).toContain("55%");
  expect(chat(short,"41 bạn nữ")).toContain("Sĩ số");
  expect(chat(short.replace("40 học sinh","22 bạn nữ"),"Lớp có 40 bạn")).toContain("55%");
  const area="Tính diện tích tam giác có đáy 8 cm";
  expect(chat(area)).toContain("Chiều cao");
  expect(chat(area,"5 cm")).toContain("20 cm²");
  expect(chat(area,"5 m")).toContain("cùng đơn vị");
});
test("hint protects final answers",()=>{
  expect(chat("Chỉ gợi ý: "+story)).not.toContain("x = 4");
  expect(chat("Chỉ gợi ý: "+draw)).not.toContain("55%");
  expect(chat("Chỉ gợi ý: "+short,"22 bạn nữ")).not.toContain("55%");
});
test.each(["2x+3=11, gợi ý thôi.","Tìm x biết hai lần x cộng ba bằng mười một, chỉ gợi ý thôi nhé!",story+" Đừng cho đáp án."])("hint at the end: %s",text=>{
  expect(parseQuestion(text)?.intent).toBe("hint");
  const response=chat(text);
  expect(response).toContain("2x+3=11");
  expect(response).not.toContain("x = 4");
});
test.each([story+" Với x âm.",draw.replace("một bạn lên bảng","hai bạn"),draw.replace("ngẫu nhiên","theo điểm số"),"hai lần x bằng mười một hoặc x bằng ba","2x+3=11 với x<0"])
 ("does not guess when the meaning changes: %s",s=>expect(parseQuestion(s)).toBeUndefined());
