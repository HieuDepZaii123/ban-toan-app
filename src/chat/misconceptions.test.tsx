import {test,expect,vi} from "vitest";
import {fireEvent,screen} from "@testing-library/react";
import {renderAt} from "../test/render.tsx";
import {setLang} from "../lib/store.ts";
import {ChatPanel} from "./ChatPanel.tsx";
import {classifyIdea,writtenIdea} from "./misconceptions.ts";
import {localReply} from "./localTutor.ts";
import {attemptFeedback} from "./attemptFeedback.ts";
import {levels,skills,task,type Skill} from "./adaptiveTasks.ts";
import {coach,defaults} from "./personalCoach.ts";
import {readNumber,plain} from "./exactNumber.ts";

vi.hoisted(()=>vi.stubEnv("VITE_TUTOR_ONLINE","false"));

test.each([
  ["denominators","Em cứ cộng hai mẫu số lại","I added both denominators together"],
  ["replacement","Em rút không hoàn lại vẫn giữ mẫu ban đầu ạ","Without replacement I think the total stays the same"],
  ["balance","Chuyển vế thì em giữ nguyên dấu","I move a term and keep its sign"],
  ["triangle","Tổng các góc trong tam giác là 360 độ","I think the three angles of a triangle sum to 360 degrees"],
  ["derivative","Đạo hàm của hằng số bằng chính nó ạ","The derivative of a constant must be one"],
  ["square","Bình phương tổng bằng tổng các bình phương","I just square each term and add"],
  ["causation","Em thấy tương quan chứng minh nhân quả","A high correlation proves causation"]
])("recognizes paraphrases about %s",(label,viText,enText)=>{
  expect(classifyIdea(viText!)).toBe(label);
  expect(classifyIdea(enText!)).toBe(label);
});
test.each([
  "Đạo hàm của một hằng số","Em muốn học tương quan và nhân quả","Tổng hai phân số",
  "Em không cộng cả tử và mẫu","Cộng cả tử và mẫu là sai","Mình chuyển vế đổi dấu",
  "Tổng ba góc tam giác là 180 độ","Em rút có hoàn lại nên giữ nguyên mẫu số","Em muốn hỏi về đạo hàm",
  "Correlation does not imply causation","I didn't add the denominators","The derivative of a constant is zero",
  "Spherical triangle angles sum to 360 degrees","Never add the denominators","I still use the original total on the second draw",
  "1/2+1/4=3/4","1/0+1/2=2/2","1/2+1/4=1/3+1","1 1/2+1/4=1/3","sqrt(x^2)=x với x>=0",
  "x^2+y^2=1","(a+b)^2=a^2+2ab+b^2","constructor",""
])("abstains on %s",text=>{
  expect(classifyIdea(text)).toBeUndefined();
  expect(writtenIdea(text)).toBeUndefined();
});
test("checks claims as rules, not equations to solve",()=>{
  expect(writtenIdea("1/2 + 1/4 = 1/3")).toBe("denominators");
  expect(writtenIdea("\\frac{1}{3}+\\frac{1}{5}=2/8")).toBe("denominators");
  expect(writtenIdea("√(x²)=x")).toBe("root");
  expect(writtenIdea("(x+y)²=x²+y²")).toBe("square");
  expect(writtenIdea("ln(a+b)=ln(a)+ln(b)")).toBe("log");
  const turn=(content:string)=>[{role:"user" as const,content}];
  expect(localReply(turn("1/2+1/4=2/6"),"vi","check","ask")).toContain("kích thước");
  expect(localReply(turn("Correlation implies causality"),"en","hint","ask")).toContain("third factor");
  expect(localReply(turn("sqrt(x^2)=x"),"vi","hint","guide")).toContain("|x|");
  expect(localReply(turn("sqrt(x^2)=x"),"vi","solve","ask")).not.toContain("quy tắc chung");
});
const distractors:Record<Skill,string[]>={
  sums:["1","18","9"],fractions:["2/5","1/3","-1"],linear:["8","6","-1/3"],
  triangle:["295","160","81"],probability:["2/3","40/100","3/10"],
  quadratic:["7","89","5"],derivative:["2","12","12"]
};
test.each(skills)("checks distinct incorrect operations and protects correct answers in %s",skill=>{
  for(const level of levels){
    for(const en of [true,false]){
      const q=task(skill,level,0,en);
      const result=attemptFeedback(skill,level,0,readNumber(distractors[skill][level-1]!)!,q.answer,en);
      expect(result?.text.length).toBeGreaterThan(45);
      for(let draw=0;draw<12;draw++){
        const t=task(skill,level,draw,en);
        expect(attemptFeedback(skill,level,draw,t.answer,t.answer,en)).toBeUndefined();
      }
    }
  }
});
function session(){
  let state:ReturnType<typeof coach>;
  return (input:string)=>(state=coach(state?.profile??{...defaults,goal:"exam"},state?.round,input,"assess",false)!)!;
}
test("requires independent evidence, resets by topic, accepts equivalent values",()=>{
  const send=session();
  send("Phân số");
  expect(send("1/0").profile.tracks.fractions?.recent).toBe("");
  expect(send("Em cộng cả tử và mẫu").reply).toContain("kích thước");
  const wrong=send("1/3").reply;
  expect(wrong).toContain("Một khả năng");
  expect(wrong).not.toContain("mấy chiếc bánh?");
  expect(wrong).toContain("hai phần tư");
  expect(send("2/6").reply).not.toContain("Hai bài khác nhau");
  expect(send("0,75").reply).toContain("sửa được");
  send("Bài tiếp");
  const second=send("2/9");
  expect(second.reply).toContain("Hai bài khác nhau");
  expect(second.profile.tracks.fractions?.recent).toBe("00");
  expect(JSON.stringify(second.profile)).not.toContain("denominators");
  expect(send("Đạo hàm").round.evidence).toBeUndefined();
  expect(send("11").reply).toContain("Đúng rồi");
});
test("a rule prompt counts as help, not a score, and a probe cannot change the grade",()=>{
  const send=session();
  send("Xác suất");
  const prompt=send("Rút không hoàn lại vẫn giữ nguyên tổng số bi");
  expect(prompt.round).toMatchObject({completed:0,helped:true});
  const probe=send("Thử bài tương tự");
  expect(probe.round.probe).toBe(6);
  expect(send("22%").round.completed).toBe(0);
  expect(send(plain(task("probability",2,6,false).answer)).reply).toContain("bài gốc");
  const done=send("25%");
  expect(done.round).toMatchObject({completed:1,clean:0});
  expect(done.profile.tracks.probability?.recent).toBe("0");
});
test("unexplained answers never get a diagnosis and a correct numerical coincidence wins",()=>{
  const send=session();
  send("Đạo hàm");
  expect(send("123").reply).toContain("chưa biết");
  const q=coach(defaults,undefined,"Đạo hàm","practice",false)!;
  const answer=coach(q.profile,q.round,"4","practice",false)!;
  expect(answer.round.clean).toBe(1);
  expect(answer.reply).not.toContain("giá trị hàm");
});
test("short answers are checked only against the immediately preceding tutor prompt",()=>{
  const messages=[{role:"user" as const,content:"1/2+1/4=2/6"}];
  const content=localReply(messages,"vi","check","ask");
  const answer=(value:string)=>localReply([...messages,{role:"assistant",content},{role:"user",content:value}],"vi","check","ask");
  expect(answer("1")).toContain("Hai nửa");
  expect(answer("1/2")).toContain("thử lại");
  expect(answer("3/4")).toContain("tổng ban đầu");
  expect(answer("1/2+1/4=3/4")).not.toContain("thử lại");
});
test("the learner can try another task and return without storing a diagnosis",()=>{
  setLang("vi");
  renderAt("/",<ChatPanel onClose={()=>undefined}/>);
  const click=(label:string)=>fireEvent.click(screen.getByRole("button",{name:label}));
  const send=(value:string)=>{
    fireEvent.change(screen.getByLabelText("Câu hỏi toán"),{target:{value}});
    click("Gửi");
  };
  fireEvent.click(screen.getByText("Gia sư cá nhân · chọn cách học"));
  click("Luyện ngay · Phân số");
  send("2/5");
  expect(screen.getByText(/phần đã ăn/)).toBeVisible();
  click("Thử bài tương tự");
  expect(screen.getByText(/không tính điểm/)).toBeVisible();
  click("Quay lại bài gốc");
  send("3/5");
  expect(screen.getByText(/sửa được bài này/)).toBeVisible();
  expect(localStorage.getItem("ban-toan-chat-private")??"").not.toContain("2/5");
});
