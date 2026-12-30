import { render, screen, fireEvent } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { WebProject } from "./WebProject.tsx";

test.each(["vi","en","fr","ja"] as const)("builds a localized document %s", lang => {
  render(<WebProject lang={lang}/>);
  expect(screen.getAllByRole("textbox")).toHaveLength(5);
  expect(document.querySelector("iframe")?.srcdoc).toContain('lang="'+lang+'"');
});

test("exports the same safe document as the preview", async () => {
  render(<WebProject lang="en"/>);
  const title = screen.getByLabelText("Page title");
  const save = screen.getByText("Download HTML");
  const name = screen.getByLabelText("File name");
  fireEvent.change(name,{target:{value:" "}});
  expect(screen.getByText("ban-toan-01.html")).toBeVisible();
  fireEvent.change(name,{target:{value:"Lãi/kép.HTML.html"}});
  fireEvent.change(title,{target:{value:"  "}});
  expect(save).toBeDisabled();
  fireEvent.change(title,{target:{value:"</title><script>1</script>"}});
  fireEvent.click(screen.getByText("Phone frame"));
  fireEvent.click(screen.getByText("Two columns when wide"));
  fireEvent.click(screen.getByText("Dark canvas"));
  const preview = screen.getByTitle("Project preview") as HTMLIFrameElement;
  expect(preview.srcdoc).not.toContain("<script>");
  expect(preview.srcdoc).toContain("&lt;script&gt;");
  expect(preview.srcdoc).not.toContain("@media");
  expect(preview.style.width).toContain("360px");
  const make = vi.fn((_blob: Blob) => "blob:local");
  const click = vi.spyOn(HTMLAnchorElement.prototype,"click").mockImplementation(()=>{});
  vi.useFakeTimers();
  vi.stubGlobal("URL",{createObjectURL:make,revokeObjectURL:vi.fn()});
  try {
    fireEvent.click(save);
    expect(click).toHaveBeenCalledOnce();
    expect((click.mock.contexts[0] as HTMLAnchorElement).download).toBe("Lãi-kép.html");
    const blob = make.mock.calls[0]![0];
    vi.runAllTimers();
    vi.useRealTimers();
    const text = await new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.readAsText(blob);
    });
    expect(text).toBe(preview.srcdoc);
  } finally {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    click.mockRestore();
  }
});
