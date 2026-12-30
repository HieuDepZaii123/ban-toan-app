import {fireEvent,screen} from "@testing-library/react";
import {beforeEach,expect,test,vi} from "vitest";
import {DOC_DRAFT_KEY} from "../docs/draft.ts";
import {docSamples} from "../docs/samples.ts";
import {fileBase,insertMath} from "../docs/workspace.ts";
import {latexPreview,toLatex} from "../docs/latex.ts";
import {operatorGroups} from "../docs/operators.ts";
import {renderDoc} from "../docs/render.ts";
import {downloadBytes} from "../docs/download.ts";
vi.mock("../docs/download.ts",()=>({downloadBytes:vi.fn()}));
import {setLang} from "../lib/store.ts";
import {renderAt} from "../test/render.tsx";
import {DocPage} from "./DocPage.tsx";
import {exportDoc} from "../docs/exportFile.ts";
vi.mock("../docs/exportFile.ts",()=>({exportDoc:vi.fn()}));
beforeEach(()=>{localStorage.removeItem(DOC_DRAFT_KEY);setLang("vi");});
const mount=()=>renderAt("/soan-tai-lieu",<DocPage/>);
const area=()=>screen.getByLabelText("Nội dung tài liệu") as HTMLTextAreaElement;
const click=(name:string)=>fireEvent.click(screen.getByRole("button",{name}));
const sample=()=>fireEvent.change(screen.getByLabelText("Chọn tài liệu mẫu"),{target:{value:docSamples[0]!.id}});
test("old draft survives a sample and a reload",()=>{
  localStorage.setItem(DOC_DRAFT_KEY,JSON.stringify({text:"# Bài cũ"}));
  const page=mount();
  expect(area().value).toBe("# Bài cũ");
  sample();
  expect(area().value).toBe(docSamples[0]!.body);
  page.unmount();mount();
  fireEvent.click(screen.getByText("Bản lưu (1)"));
  fireEvent.click(screen.getByText(/^Bài cũ ·/));
  expect(area().value).toBe("# Bài cũ");
  expect(screen.getByText("Bản lưu (2)")).toBeVisible();
});
test("another tab cannot be overwritten",()=>{
  mount();
  fireEvent.change(area(),{target:{value:"abc"}});
  localStorage.setItem(DOC_DRAFT_KEY,'{"text":"other"}');
  sample();
  expect(screen.getByText(/Không thể lưu/)).toBeVisible();
  expect(area().value).toBe("abc");
  expect(localStorage.getItem(DOC_DRAFT_KEY)).toContain("other");
});
test("preview, math and filename",async()=>{
  mount();
  fireEvent.change(area(),{target:{value:"a+b"}});
  area().setSelectionRange(0,3);
  click("Căn bậc hai");
  expect(area().value).toBe("$\\sqrt{a+b}$");
  expect(document.querySelector(".doc-sheet .katex")).toBeTruthy();
  fireEvent.change(screen.getByLabelText("Tên tệp"),{target:{value:"Đề: số 1.pdf"}});
  click("PDF");
  await screen.findByText("Đã tạo Đề số 1.pdf");
  expect(exportDoc).toHaveBeenCalledWith("pdf",area().value,"Đề số 1");
});
test("repeated saves and clear only active draft",()=>{
  mount();
  fireEvent.change(area(),{target:{value:"abc"}});
  fireEvent.keyDown(area(),{key:"s",ctrlKey:true});
  click("Lưu phiên bản");
  click("Xóa bản soạn");click("Xóa hẳn");
  expect(area().value).toBe("");
  expect(screen.getByText("Bản lưu (1)")).toBeVisible();
});
test("filename and math",()=>{
  expect(fileBase({title:"CON",text:""})).toBe("_CON");
  expect(fileBase({title:"",text:"# Hình học"})).toBe("Hình học");
  expect(insertMath("$x$",1,2,"{◊}^2").text).toBe("$"+"{x}^2$");
});
test("keep display and inline delimiters without nesting",()=>{
  expect(insertMath("$x$",0,3,"\\sqrt{◊}")).toEqual({text:"$\\sqrt{x}$",from:7,to:8});
  expect(insertMath("$$a+b$$",0,7,"\\sqrt{◊}").text).toBe("$$\\sqrt{a+b}$$");
  expect(insertMath("$\ny",2,3,"◊").text).toBe("$\n$y$");
});
test("LaTeX preserves math, escapes text and previews lists",()=>{
  const src=toLatex("# Đề 1\n50% & **đậm**\n1. $a_b$\n2. $x^2$");
  expect(src).toContain("50\\% \\& \\textbf{đậm}");
  expect(latexPreview(src)).toContain("1. $a_b$\n2. $x^2$");
  expect(latexPreview(src)).toContain("50% & **đậm**");
  expect(insertMath("\\(x\\)",2,3,"\\sqrt{◊}").text).toBe("\\(\\sqrt{x}\\)");
  expect(fileBase({text:"",title:"Đề.tex"})).toBe("Đề");
});
test("LaTeX source and mode survive reload",()=>{
  const page=mount();
  fireEvent.change(area(),{target:{value:"# Đề\n$2+3$"}});
  click("LaTeX");
  expect(area().value).toContain("\\section*{Đề}");
  page.unmount();mount();
  expect(screen.getByRole("button",{name:"LaTeX"})).toHaveAttribute("aria-pressed","true");
  expect(document.querySelector(".doc-sheet .katex")).toBeTruthy();
  click("Soạn thường");
  expect(area().value).toContain("$2+3$");
});
test("import and download original UTF-8 source",async()=>{
  const page=mount();
  const source="\\documentclass{article}\n\\begin{document}\n\\section{Căn thức}\n\\[\\sqrt{x}\\]\n\\end{document}";
  fireEvent.change(page.container.querySelector('input[type=file]')!,{target:{files:[{
    name:"Toán.tex",size:200,arrayBuffer:async()=>new TextEncoder().encode(source).buffer
  }]}});
  await screen.findByText("Căn thức");
  expect(area().value).toBe(source);
  click("Tải .tex");
  expect(downloadBytes).toHaveBeenCalledWith(new TextEncoder().encode(source),"Toán.tex",expect.any(String));
});
test("align environment renders equations and ignores comments",()=>{
  const src="\\begin{align*}\na &= b \\\\\nc &= d\n\\end{align*}% hidden";
  expect(latexPreview(src)).toBe("$$\\begin{aligned}\na &= b \\\\\nc &= d\n\\end{aligned}$$");
});
test("operator picker inserts inside LaTeX without nested math",()=>{
  mount();
  click("LaTeX");
  fireEvent.change(area(),{target:{value:"\\(ab\\)"}});
  area().setSelectionRange(3,3);
  click("Toán tử");
  click("Nhỏ hơn hoặc bằng");
  expect(area().value).toBe("\\(a \\leq b\\)");
  expect(screen.getByRole("button",{name:"Toán tử"})).toHaveAttribute("aria-expanded","false");
});
test("operator templates render with a selected left operand",()=>{
  for(const [,,items] of operatorGroups)for(const [,code] of items){
    const edit=insertMath("A",0,1,code,true);
    expect(edit.text).toBe("$A "+code+" y$");
    expect(edit.text.slice(edit.from,edit.to)).toBe("y");
    expect(renderDoc(edit.text)).not.toContain("katex-error");
  }
});
