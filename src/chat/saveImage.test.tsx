import {fireEvent,render,screen} from "@testing-library/react";
import {afterEach,expect,test,vi} from "vitest";
import {setLang} from "../lib/store.ts";
import {renderAt} from "../test/render.tsx";
import {ChatPanel} from "./ChatPanel.tsx";
import {ChatText} from "./ChatText.tsx";
import {imageName} from "./saveImage.ts";

vi.hoisted(()=>vi.stubEnv("VITE_TUTOR_ONLINE","false"));
vi.mock("./PhotoStudio.tsx",()=>({PhotoStudio:({onDone}:{onDone:(url:string)=>void})=>
  <button onClick={()=>onDone("data:image/png;base64,AA==")}>Read print</button>}));
vi.mock("./readPrint.ts",()=>({readPrint:async()=>({text:"x + 1 = 2",uncertain:false})}));
afterEach(()=>vi.restoreAllMocks());

test("file names are dated and keep the real image type",()=>{
  const at=new Date(2026,11,28,14,5,9);
  expect(imageName("de-bai","data:image/png;base64,AA==",at)).toBe("ban-toan-de-bai-20261228-140509.png");
  expect(imageName("de-bai","data:image/jpeg;base64,AA==",at)).toBe("ban-toan-de-bai-20261228-140509.jpg");
});

test("the photo under review can be saved to the device",async()=>{
  setLang("en");
  const click=vi.spyOn(HTMLAnchorElement.prototype,"click").mockImplementation(()=>undefined);
  const {container}=renderAt("/",<ChatPanel onClose={()=>undefined}/>);
  fireEvent.change(container.querySelector('input[accept="image/*"]')!,{target:{files:[new File(["x"],"a.png",{type:"image/png"})]}});
  fireEvent.click(await screen.findByText("Read print"));
  fireEvent.click(await screen.findByRole("button",{name:"Save image"}));
  const link=click.mock.contexts[0] as HTMLAnchorElement;
  expect(link.href).toBe("data:image/png;base64,AA==");
  expect(link.download).toMatch(/^ban-toan-de-bai-\d{8}-\d{6}\.png$/);
});

test("a drawing in an answer has a save button",()=>{
  setLang("en");
  render(<ChatText text={'```svg\n<svg viewBox="0 0 10 10"><circle cx="5" cy="5" r="4"/></svg>\n```'}/>);
  expect(screen.getByRole("button",{name:"Save image"})).toBeVisible();
});
