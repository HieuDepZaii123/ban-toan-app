import {test,expect} from "vitest";
import {localReply} from "./localTutor.ts";
import {linearSystem} from "../../server/chat/linearTutor.ts";
const ask=(content:string,mode:"solve"|"hint"="solve")=>localReply([{role:"user",content}],"vi",mode,"ask");
test.each([
  "tìm nghiệm của hpt sau: x+ y = 2 và 2x + 2y = 4.",
  "Tìm tập nghiệm của hệ phương trình sau đây: x+y=2 và 2x+2y=4?",
  "Giai giup em HPT sau: x+y=2 va 2x+2y=4",
  "Thầy ơi, giải hệ PT này:\nx+y=2\n2x+2y=4 nhé!",
  "Tìm x và y sao cho x+y=2 đồng thời 2x+2y=4",
  "Hãy giải hệ phương trình dưới đây: 0,5x+0,5y=1; x+y=2",
])("%s",text=>{
  expect(ask(text)).toContain("vô số nghiệm");
  expect(ask(text)).toContain("y = -t+2");
  expect(ask(text,"hint")).not.toContain("Đáp số");
});
test("other solution types",()=>{
  expect(ask("Giải giúp mình hpt sau: x+y=2 và x-y=0")).toContain("x = 1");
  expect(ask("Tìm nghiệm hệ sau: x+y=2 và 2x+2y=5")).toContain("vô nghiệm");
  expect(ask("Tim nghiem cua BPT sau: 2x>4")).toContain("x > 2");
});
test("retain restrictions and reject incomplete systems",()=>{
  for(const t of ["x+y=2 và x-y=0 với x nguyên","x+y=2 và x-y=0 và x=3","xy=1 và x=y","x+y=2 và y="])
    expect(linearSystem("Tìm nghiệm của HPT sau: "+t,false)).toBeUndefined();
  expect(ask("Tìm nghiệm của hệ phương trình sau: x+y=2 và y=")).not.toContain("logarit");
});
