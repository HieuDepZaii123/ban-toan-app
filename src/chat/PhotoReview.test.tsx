import {fireEvent,screen} from "@testing-library/react";
import {expect,test,vi} from "vitest";
import {setLang} from "../lib/store.ts";
import {renderAt} from "../test/render.tsx";
import {ChatPanel} from "./ChatPanel.tsx";
import {localReply} from "./localTutor.ts";

vi.hoisted(()=>vi.stubEnv("VITE_TUTOR_ONLINE","false"));
vi.mock("./localTutor.ts",()=>({localReply:vi.fn(()=>"Reviewed.")}));
vi.mock("./PhotoStudio.tsx",()=>({PhotoStudio:({onDone}:{onDone:(url:string)=>void})=>
  <button onClick={()=>onDone("data:image/png;base64,AA==")}>Read print</button>}));
vi.mock("./readPrint.ts",()=>({readPrint:async()=>({text:"Cho hình chữ nhật ABCD. Chứng minh AC = BD.",uncertain:false})}));

test("even confident OCR requires explicit approval of the corrected text",async()=>{
  setLang("en");
  const {container}=renderAt("/",<ChatPanel onClose={()=>undefined}/>);
  fireEvent.change(container.querySelector('input[accept="image/*"]')!,{target:{files:[new File(["x"],"a.png",{type:"image/png"})]}});
  fireEvent.click(await screen.findByText("Read print"));
  const check=await screen.findByRole("checkbox",{name:/I checked the problem/});
  const send=screen.getByRole("button",{name:"Send reviewed text"});
  const input=screen.getByRole("textbox",{name:"Math question"});
  expect(send).toBeDisabled();
  fireEvent.keyDown(input,{key:"Enter"});
  expect(localReply).not.toHaveBeenCalled();
  fireEvent.click(check);
  expect(send).toBeEnabled();
  const corrected="Cho hình chữ nhật ABCD. Chứng minh AC ≠ BD.";
  fireEvent.change(input,{target:{value:corrected}});
  expect(check).not.toBeChecked();
  fireEvent.submit(send.closest("form")!);
  expect(localReply).not.toHaveBeenCalled();
  fireEvent.click(check);
  fireEvent.click(send);
  expect(vi.mocked(localReply).mock.calls[0]?.[0].at(-1)?.content).toBe(corrected);
  expect(screen.queryByText(/I checked the problem/)).toBeNull();
});
