import { fireEvent, screen } from "@testing-library/react";
import { test, expect, vi } from "vitest";
import katex from "katex";
import { renderAt } from "../test/render.tsx";
import { setLang } from "../lib/store.ts";
import { ChatPanel } from "./ChatPanel.tsx";
import { levels, skills, task, topics } from "./adaptiveTasks.ts";
import { coach, defaults, loadProfile, recommend, storageKey, type Profile } from "./personalCoach.ts";
import { plain } from "./exactNumber.ts";

vi.hoisted(()=>vi.stubEnv("VITE_TUTOR_ONLINE","false"));

test.each(skills)("checks all draws, prompts and parallel examples for %s",key=>{
  for(const level of levels){
    const prompts=new Set<string>();
    for(let i=0;i<12;i++){
      const q=task(key,level,i,false), english=task(key,level,i,true);
      expect(q.answer).toEqual(english.answer);
      prompts.add(q.question);
      for(const text of [q.question,q.hint,q.reason,english.question,english.hint,english.reason]){
        expect(text.split("$").length%2).toBe(1);
        for(const m of text.matchAll(/\$([^$]+)\$/g))katex.renderToString(m[1]!,{throwOnError:true});
      }
      const a=i+2,b=3+3*i%7,c=a+b, u=20+5*i,v=45+2*i;
      const y=Number(q.answer.n)/Number(q.answer.d);
      const expected={
        sums:[a+b,c+10-b,3*a+b-c],
        fractions:[1-a/c,1/a+1/(2*a),a/c-1/(c+1)],
        linear:[a,a,1/(1-b)],
        triangle:[180-u-v,90-u/2,(180-v)/2.5],
        probability:[1-b/c,1-b/(c-1),1-(a*(a-1)+b*(b-1))/(c*(c-1))],
        quadratic:[-a-c,(a+c)**2-4*a*c,((a+c)-Math.sqrt((a+c)**2-4*a*c))/2],
        derivative:[(a+1)**2-a*a-1,b*((a+1)**2-(a-1)**2)/2-1,3*a*a+6*a*b+3*b*b]
      }[key][level-1]!;
      expect(y).toBeCloseTo(expected,12);
    }
    expect(prompts.size).toBe(12);
  }
});

function session(profile:Profile=defaults,activity="practice"){
  let result:ReturnType<typeof coach>;
  return (input:string)=>{
    result=coach(result?.profile??profile,result?.round,input,activity,false);
    return result!;
  };
}
test("two independent tasks advance the level, repeats and bad input never count",()=>{
  const send=session();
  expect(send("Phân số").round.level).toBe(1);
  expect(send("1/0").profile.tracks.fractions?.recent).toBe("");
  expect(send("0,60").profile.tracks.fractions?.recent).toBe("1");
  expect(send("0.6").profile.tracks.fractions?.recent).toBe("1");
  send("Bài tiếp");
  expect(send("2/3").profile.tracks.fractions?.level).toBe(2);
  expect(send("Bài tiếp").round.level).toBe(2);
  expect(send("Đạo hàm").round.level).toBe(1);
});
test("scaffolds errors, counts each exercise once and steps back after two separate misses",()=>{
  const send=session({...defaults,goal:"exam"});
  send("Phương trình bậc nhất");
  expect(send("x=-2").reply).toContain("Kiểm tra dấu");
  expect(send("-2").reply).toContain("Ví dụ khác");
  expect(send("x=2").profile.tracks.linear?.recent).toBe("0");
  send("Bài tiếp");
  send("Gợi ý thêm");
  expect(send("3").profile.tracks.linear).toMatchObject({level:1,recent:"00"});
  expect(send("Bài tiếp").round.level).toBe(1);
});
test("respects the requested format and time, does not pass a worked example off as a new task",()=>{
  const send=session({...defaults,minutes:15,style:"example"},"plan");
  const plan=send("Fractions");
  expect(plan.reply).toContain("Luyện 9 phút");
  const q=send("Bắt đầu");
  expect(q.reply).toContain("Ví dụ khác");
  expect(q.reply).not.toContain(task("fractions",1,1,false).question);
  expect(q.round.target).toBe(2);
  expect(session({...defaults,style:"brief"})("Phân số").reply).not.toContain(task("fractions",1,0,false).hint);
});
test("diagnostic has three tasks and no up-front hints",()=>{
  const send=session({...defaults,style:"example"},"assess");
  let result=send("Probability");
  for(let i=0;i<3;i++){
    const t=task("probability",result.round.level,result.round.draw,false);
    expect(result.reply).not.toContain(t.hint);
    expect(result.reply).not.toContain("Ví dụ khác");
    result=send(plain(t.answer));
    if(i<2)result=send("Bài tiếp");
  }
  expect(result.reply).toContain("3/3 bài");
});
test("suggests an open topic, targeted review or a grade starting point, and ignores invalid settings",()=>{
  const p={...defaults,grade:"2"};
  expect(recommend(p,undefined,{},false).skill).toBe("sums");
  expect(recommend(p,undefined,{"triangle:q":0},false).skill).toBe("triangle");
  expect(recommend(p,"derivative",{"triangle:q":0},false).skill).toBe("derivative");
  const send=session();
  send(topics.probability[0]);
  expect(recommend(send("3").profile,undefined,{},false).skill).toBe("probability");
  expect(coach(p,undefined,"constructor","practice",false)).toBeUndefined();
  expect(coach(p,undefined,"Phân số","ask",false)).toBeUndefined();
  localStorage.setItem(storageKey,JSON.stringify({v:1,minutes:123,grade:19,goal:"other",tracks:{linear:{recent:"yes"}}}));
  expect(loadProfile()).toEqual(defaults);
  localStorage.setItem(storageKey,"{");
  expect(loadProfile()).toBeUndefined();
});
test("switching levels keeps topics separate and a retry shows a specific review point",()=>{
  const send=session({...defaults,minutes:15});
  send("Đạo hàm");
  expect(send("Khó hơn").round.level).toBe(2);
  expect(send("Dễ hơn").round.level).toBe(1);
  send("0");
  send("8");
  send("Bài tiếp");
  expect(send("10").reply).toContain("Điểm cần ôn · Hạ số mũ");
  expect(send("Phân số").round.completed).toBe(0);
});
test("storage denied gives a warning and practice still works",()=>{
  setLang("vi");
  const stub=vi.spyOn(Storage.prototype,"setItem").mockImplementation(()=>{throw Error("no storage");});
  try{
    renderAt("/",<ChatPanel onClose={()=>undefined}/>);
    fireEvent.click(screen.getByText("Gia sư cá nhân · chọn cách học"));
    fireEvent.click(screen.getByLabelText("Ghi nhớ trên thiết bị này"));
    expect(screen.getByRole("alert")).toBeVisible();
    fireEvent.click(screen.getByText("Luyện ngay · Phân số"));
    expect(screen.getByText(/Thanh bánh có 5 phần/)).toBeVisible();
  }finally{stub.mockRestore();}
});
test("a learner can save just preferences and counts, reopen, then remove them locally",()=>{
  setLang("en");
  const network=vi.fn();
  vi.stubGlobal("fetch",network);
  try{
    const panel=()=>renderAt("/",<ChatPanel onClose={()=>undefined}/>);
    const open=()=>fireEvent.click(screen.getByText("Personal tutor · choose how to learn"));
    const first=panel();
    open();
    fireEvent.change(screen.getByLabelText("Grade"),{target:{value:"7"}});
    expect(localStorage.getItem(storageKey)).toBeNull();
    fireEvent.click(screen.getByLabelText("Remember on this device"));
    fireEvent.click(screen.getByText("Practise now · Linear equations"));
    const box=screen.getByLabelText("Math question");
    fireEvent.change(box,{target:{value:"x=2"}});
    fireEvent.click(screen.getByText("Send"));
    expect(screen.getByText(/Correct\./)).toBeVisible();
    expect(loadProfile()?.tracks.linear?.recent).toBe("1");
    expect(localStorage.getItem(storageKey)).not.toContain("x=2");
    expect(localStorage.getItem("ban-toan-chat-private")).not.toContain("x=2");
    first.unmount();
    panel();open();
    expect(screen.getByLabelText("Grade")).toHaveValue("7");
    fireEvent.click(screen.getByLabelText("Remember on this device"));
    expect(localStorage.getItem(storageKey)).toBeNull();
    expect(network).not.toHaveBeenCalled();
  }finally{vi.unstubAllGlobals();}
});

test("changing level after a wrong attempt cannot inflate a diagnostic score",()=>{
  const send=session(defaults,"assess");
  send("Phân số");
  send("0");
  send("0");
  expect(send("Khó hơn").reply).toContain("2/3");
  send("1/2");
  send("Bài tiếp");
  const end=send("3/8");
  expect(end.reply).toContain("Đúng ngay 2/3");
  expect(end.reply).toContain(task("fractions",1,0,false).question);
  expect(end.profile.tracks.fractions?.recent).toBe("011");
  expect(send("1/2").reply).toContain("Chưa đúng");
  const review=send("3/5");
  expect(review.reply).toContain("Kết quả buổi học giữ nguyên");
  expect(review.profile).toEqual(end.profile);
  expect(review.round.clean).toBe(2);
  expect(send("3/5").reply).toContain("đã chấm");
});

test("a learner can finish a difficult session without guessing until correct",()=>{
  const send=session({...defaults,minutes:15});
  send("Cộng và trừ");
  send("0");
  send("Bài tiếp");
  send("0");
  const end=send("Bài tiếp");
  expect(end.reply).toContain("Đúng ngay 0/2");
  expect(end.round.stage).toBe("done");
  expect(end.reply).toContain(task("sums",1,1,false).hint);
  expect(send("Bài tiếp").round.completed).toBe(0);
});

test("extra help rotates examples and accepts exact answers in context",()=>{
  const send=session({...defaults,style:"example"});
  send("Xác suất");
  const first=send("Gợi ý thêm");
  expect(first.reply).not.toContain(task("probability",1,6,false).question);
  expect(send("Gợi ý thêm").reply).not.toBe(first.reply);
  expect(send("40 %").round.stage).toBe("done");
  expect(send("Bài tiếp").profile.tracks.probability?.recent).toBe("0");
  expect(send("33,33%").round.stage).toBe("open");
  send("Phương trình bậc hai");
  send("Khó hơn");
  send("Khó hơn");
  expect(send("x = 4").round.stage).toBe("done");
});

test("private drafts and photos never cross into regular questions by accident",()=>{
  setLang("vi");
  renderAt("/",<ChatPanel onClose={()=>undefined}/>);
  const field=screen.getByLabelText("Câu hỏi toán");
  fireEvent.change(field,{target:{value:"Đề riêng"}});
  fireEvent.click(screen.getByText("Gia sư cá nhân · chọn cách học"));
  const select=screen.getByLabelText("Cách học");
  fireEvent.change(select,{target:{value:"practice"}});
  expect(field).toHaveValue("");
  expect(screen.queryByText("Chọn ảnh")).toBeNull();
  fireEvent.change(field,{target:{value:"12345"}});
  fireEvent.change(select,{target:{value:"ask"}});
  expect(field).toHaveValue("Đề riêng");
  expect(screen.getByText("Chọn ảnh")).toBeInTheDocument();
});

test("the final missed task can be reviewed from the panel",()=>{
  setLang("vi");
  renderAt("/",<ChatPanel onClose={()=>undefined}/>);
  fireEvent.click(screen.getByText("Gia sư cá nhân · chọn cách học"));
  fireEvent.change(screen.getByLabelText("Phút mỗi buổi"),{target:{value:"15"}});
  fireEvent.click(screen.getByText("Luyện ngay · Phân số"));
  for(const action of ["Bài tiếp","Xem tổng kết"]){
    fireEvent.change(screen.getByLabelText("Câu hỏi toán"),{target:{value:"0"}});
    fireEvent.click(screen.getByText("Gửi"));
    fireEvent.click(screen.getByRole("button",{name:action}));
  }
  expect(screen.getByText(/Đúng ngay 0\/2/)).toBeVisible();
  expect(screen.getByText(/Điểm cần ôn/)).toBeVisible();
  fireEvent.change(screen.getByLabelText("Câu hỏi toán"),{target:{value:"2/3"}});
  fireEvent.click(screen.getByText("Gửi"));
  expect(screen.getByText(/Kết quả buổi học giữ nguyên/)).toBeVisible();
});

test("changes in time apply at the next session, while review keeps the current score",()=>{
  const p={...defaults,minutes:15};
  const begin=coach(p,undefined,"Số học","practice",false)!;
  const answer=coach({...begin.profile,minutes:60},begin.round,"5","practice",false)!;
  const last=coach(answer.profile,answer.round,"Bài tiếp","practice",false)!;
  expect(last.round.target).toBe(2);
  const result=coach(last.profile,last.round,"9","practice",false)!;
  expect(result.reply).toContain("2/2");
  const next=coach(result.profile,result.round,"Bài tiếp","practice",false)!;
  expect(next.round).toMatchObject({target:5,clean:0,completed:0,level:2});
});

test("profile deletion in another tab also clears the private draft and stops future saves",()=>{
  setLang("en");
  renderAt("/",<ChatPanel onClose={()=>undefined}/>);
  fireEvent.click(screen.getByText("Personal tutor · choose how to learn"));
  fireEvent.click(screen.getByLabelText("Remember on this device"));
  fireEvent.click(screen.getByText("Practise now · Fractions"));
  const field=screen.getByLabelText("Math question");
  fireEvent.change(field,{target:{value:"12345"}});
  localStorage.removeItem(storageKey);
  fireEvent(window,new StorageEvent("storage",{key:storageKey,newValue:null,storageArea:localStorage}));
  expect(field).toHaveValue("");
  expect(screen.getByLabelText("Remember on this device")).not.toBeChecked();
  fireEvent.change(screen.getByLabelText("Grade"),{target:{value:"8"}});
  expect(localStorage.getItem(storageKey)).toBeNull();
});
