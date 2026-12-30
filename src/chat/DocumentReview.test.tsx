import { fireEvent, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { setLang } from "../lib/store.ts";
import { fakeServer, renderAt } from "../test/render.tsx";
import { ChatPanel } from "./ChatPanel.tsx";
import * as reader from "./documentReader.ts";

vi.hoisted(() => vi.stubEnv("VITE_TUTOR_ONLINE", "true"));

test.each(["a.PDF","b.doc","c.DOCX"])("accepts %s", name=>{
  expect(()=>reader.validateDocument(new File(["a"],name))).not.toThrow();
});

test("rejects empty, unknown and oversize files",()=>{
  expect(()=>reader.validateDocument(new File([],"a.doc"))).toThrow();
  expect(()=>reader.validateDocument(new File(["a"],"a.doc.exe"))).toThrow();
  expect(()=>reader.validateDocument(new File([new Uint8Array(10*1024*1024+1)],"a.pdf"))).toThrow("large");
});

test("adds only reviewed text to the existing draft and waits for Send",async()=>{
  setLang("en");
  const server=fakeServer({});
  const mock=vi.spyOn(reader,"readDocument").mockResolvedValue(["x".repeat(1501),"2x + 3 = 7"]);
  try {
    const {container}=renderAt("/",<ChatPanel onClose={()=>undefined}/>);
    const draft=screen.getByLabelText("Math question");
    fireEvent.change(draft,{target:{value:"Explain"}});
    fireEvent.change(container.querySelector('input[accept*=".pdf"]')!,{target:{files:[new File(["a"],"a.pdf")]}});
    const add=await screen.findByText("Add to question");
    expect(add).toBeDisabled();
    const preview=screen.getByLabelText("Document text") as HTMLTextAreaElement;
    preview.focus();
    preview.setSelectionRange(0,12);
    fireEvent.select(preview);
    expect(add).toBeEnabled();
    fireEvent.change(screen.getByLabelText("Page"),{target:{value:"1"}});
    fireEvent.click(add);
    expect(draft).toHaveValue("Explain\n2x + 3 = 7");
    expect(server.sent("POST /api/chat")).toHaveLength(0);
  } finally {mock.mockRestore();}
});
