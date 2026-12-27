import { afterEach, expect, test, vi } from "vitest";
import { fireEvent, screen, waitFor } from "@testing-library/react";
import { ChatEntry } from "../chat/ChatEntry.tsx";
import { plain } from "../chat/exactNumber.ts";
import { guidedReply } from "../chat/guidedProblems.ts";
import { localReply } from "../chat/localTutor.ts";
import { dailyToday } from "../lib/daily.ts";
import { getData, setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { Warmup } from "./Warmup.tsx";
import { loadSheet, sheetKey, subjects, warmup, type Sheet } from "./warmup.ts";

afterEach(() => vi.useRealTimers());
const day = "2026-12-21";
const click = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", {name}));

test("paired prompts, exact answers and guided feedback across a full cycle", () => {
  for (let round = 0; round < 240; round++) {
    for (const subject of subjects) {
      const vi = warmup(subject,day,round,"vi"), en = warmup(subject,day,round,"en");
      expect(en.answer).toEqual(vi.answer);
      expect(en.diagram).toEqual(vi.diagram);
      for (const item of [vi,en]) {
        const {prompt,answer,diagram} = item;
        expect(prompt && item.hint && item.work).toBeTruthy();
        expect(guidedReply(prompt,item===en,false,false,plain(answer)),prompt)
          .toContain(item===en ? "Exact match" : "chính xác");
        expect(guidedReply(prompt,item===en,true,false)).toBeTruthy();
        if (diagram.kind==="dice") {
          const perRow = Math.max(0,7-(diagram.target-diagram.face));
          expect(plain(answer)).toBe(String(2*perRow-Number(2*diagram.face>=diagram.target))+"/11");
        } else if (diagram.kind==="triangle") {
          expect(diagram.w**2).toBe(diagram.u**2+diagram.v**2);
        }
      }
    }
  }
});

test("problem assumptions and previous attempts are respected", () => {
  const text="Triangle PQR is right-angled at Q. PQ = 9 and RQ = 12. Find RP.";
  expect(guidedReply(text,true,false,false,"-15")).toContain("positive");
  expect(guidedReply(text,true,false,false,"15")).toContain("Exact match");
  for(const change of ["PQ = 0","PR = 9","PQ = -2","PX = 3"])
    expect(guidedReply(text.replace("PQ = 9",change),true,false,false)).toBeUndefined();
  expect(guidedReply(text.replace("PQ = 9","PQ = 7"),true,false,false)).toContain("\\sqrt{193}");
  const dice = "Roll two fair dice independently. Given that at least one shows 6, what is the probability of a total of at least 10?";
  expect(guidedReply(dice,true,false,false,"5/11")).toContain("Exact match");
  expect(guidedReply(dice.replace("at least one","exactly one"),true,false,false)).toBeUndefined();
  expect(guidedReply(dice.replace("fair","loaded"),true,false,false)).toBeUndefined();
  const ask=(q:string)=>localReply([{role:"user",content:dice},{role:"assistant",content:"Hint"},
    {role:"user",content:"5/36"},{role:"assistant",content:"Try again"},{role:"user",content:q}],"en","hint","guide");
  expect(ask("next hint")).toContain("11");
  expect(ask("10/22")).toContain("Exact match");
  expect(ask("5/0")).toContain("nonzero");
});

test("the tutor checks equivalent radicals, the positive branch and exact TeX fractions",()=>{
  const task="Tam giác ABC vuông tại A, AB = 4, AC = 4. Tính BC.";
  const ask=(s:string)=>localReply([{role:"user",content:task},{role:"assistant",content:"Gợi ý"},
    {role:"user",content:s}],"vi","hint","guide");
  for(const s of ["√32","4√2","2 * sqrt(8)","4\\sqrt{2}"])expect(ask(s),s).toContain("Kết quả chính xác");
  for(const s of ["-4√2","−√32","0√2"])expect(ask(s),s).toContain("phải dương");
  for(const s of ["√(-32)","√31","5,657","4√2+1"])expect(ask(s),s).not.toContain("Kết quả chính xác");
  const q="Integrate x² from 0 to 1";
  const check=(a:string)=>localReply([{role:"user",content:q+"\n"+a}],"en","check","ask");
  expect(check("\\frac{2}{6}")).toContain("Exact match");
  expect(check("\\frac{1}{0}")).toContain("nonzero");
});

test("recent mistakes take priority, stale and invalid progress are discarded",()=>{
  const sheet=loadSheet(day,{"probability:1":0,"combo:4":1,"analytic:8":0});
  expect(sheet.order).toEqual(["probability","triangle","quadratic","derivative"]);
  const save=(data:Partial<Sheet>)=>localStorage.setItem(sheetKey,JSON.stringify({...sheet,...data}));
  save({index:1,marks:{probability:"shown"}});
  expect(loadSheet(day,{}).index).toBe(1);
  expect(loadSheet("2026-12-22",{}).index).toBe(0);
  save({index:4});
  expect(loadSheet(day,{}).index).toBe(0);
  save({order:["triangle","triangle","derivative","probability"]});
  expect(loadSheet(day,{}).order).toEqual(subjects);
  localStorage.setItem(sheetKey,"{");
  expect(loadSheet(day,{}).order).toEqual(subjects);
});

test("mistakes, reveal, recovery after refresh, keyboard focus and daily credit",()=>{
  setLang("vi");
  const {date,count}=dailyToday();
  const first=renderAt("/",<Warmup/>);
  const reply=(value:string)=>{
    fireEvent.change(screen.getByLabelText("Đáp án"),{target:{value}});
    click("Kiểm tra");
  };
  reply("1/0");
  expect(screen.getByRole("status")).toHaveTextContent("mẫu khác 0");
  expect(screen.getByLabelText("Đáp án")).toHaveFocus();
  expect(screen.queryByText("Xem lời giải")).toBeNull();
  reply("99999");
  expect(screen.getByRole("status")).toHaveTextContent("Chưa đúng");
  first.unmount();
  renderAt("/",<Warmup/>);
  reply(plain(warmup("quadratic",date,0,"vi").answer));
  expect(screen.getByRole("button",{name:/Câu tiếp/})).toHaveFocus();
  click(/Câu tiếp/);
  expect(screen.getByRole("heading")).toHaveFocus();
  click("Gợi ý");
  click("Xem lời giải");
  click(/Câu tiếp/);
  reply(plain(warmup("triangle",date,0,"vi").answer));
  click(/Câu tiếp/);
  const p=warmup("probability",date,0,"vi").answer;
  reply(String(p.n*2n)+"/22");
  click(/Xem kết quả/);
  expect(screen.getByRole("heading")).toHaveTextContent("2/4");
  expect(dailyToday().count).toBe(count+3);
  expect(getData().streaks).toBe(1);
  click(/Luyện lại phần khó/);
  expect(loadSheet(date,{}).order.slice(0,2)).toEqual(["derivative","quadratic"]);
  reply(plain(warmup("derivative",date,1,"vi").answer));
  click(/Câu tiếp/);
  reply(plain(warmup("quadratic",date,1,"vi").answer));
  expect(dailyToday().count).toBe(count+4);
});

test("opening the tutor only drafts the exact question and restores focus on close",async()=>{
  const request=vi.fn();
  vi.stubGlobal("fetch",request);
  renderAt("/en",<><Warmup/><ChatEntry/></>);
  const ask=screen.getByRole("button",{name:"Ask the tutor"});
  fireEvent.click(ask);
  const question=await screen.findByLabelText("Math question",{},{timeout:8000});
  await waitFor(()=>{
    expect(question).toHaveValue(warmup("quadratic",dailyToday().date,0,"en").prompt);
    expect(question).toHaveFocus();
    expect(screen.getByLabelText("Learning activity")).toHaveValue("guide");
  });
  expect(request).not.toHaveBeenCalled();
  fireEvent.keyDown(question,{key:"Escape"});
  expect(ask).toHaveFocus();
});
