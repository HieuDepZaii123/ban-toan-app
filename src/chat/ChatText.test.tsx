import { act, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { ChatText } from "./ChatText.tsx";

const { draw, initialize } = vi.hoisted(() => ({ draw: vi.fn(), initialize: vi.fn() }));
vi.mock("mermaid", () => ({ default: { initialize, render: draw } }));
const diagram = (source: string) => <ChatText text={["```mermaid", source, "```"].join("\n")} />;

test("uses SVG labels that survive filtering and the smaller default flowchart layout", async () => {
  draw.mockResolvedValueOnce({ svg: "<svg><g><text><tspan>Đề bài</tspan></text></g></svg>" });
  render(diagram("flowchart LR; A[Đề bài]-->B"));
  const rendered = await screen.findByRole("img", { name: "Đề bài" });
  expect(decodeURIComponent(rendered.getAttribute("src")!)).toContain("<tspan>Đề bài</tspan>");
  expect(initialize).toHaveBeenCalledWith(expect.objectContaining({
    htmlLabels: false, layout: "dagre", securityLevel: "strict",
  }));
});

test("a corrected diagram replaces the previous fallback at the same position", async () => {
  draw.mockRejectedValueOnce(new Error("invalid diagram"))
    .mockResolvedValueOnce({ svg: "<svg><text>OK</text></svg>" });
  const view = render(diagram("unfinished"));
  expect(await screen.findByText("unfinished")).toBeInTheDocument();
  view.rerender(diagram("graph TD; A-->B"));
  expect(await screen.findByRole("img", { name: "OK" })).toBeInTheDocument();
  expect(view.container.querySelector("pre")).toBeNull();
});

test("a late result cannot overwrite the new diagram", async () => {
  draw.mockClear();
  let finish!: (value: { svg: string }) => void;
  const pending = new Promise<{ svg: string }>((resolve) => { finish = resolve; });
  draw.mockReturnValueOnce(pending).mockResolvedValueOnce({ svg: "<svg><text>new</text></svg>" });
  const view = render(diagram("graph TD; A-->B"));
  await vi.waitFor(() => expect(draw).toHaveBeenCalledWith(expect.any(String), "graph TD; A-->B"));
  view.rerender(diagram("graph TD; C-->D"));
  expect(await screen.findByRole("img", { name: "new" })).toBeInTheDocument();
  await act(async () => finish({ svg: "<svg><text>old</text></svg>" }));
  expect(screen.queryByRole("img", { name: "old" })).toBeNull();
  expect(screen.getByRole("img", { name: "new" })).toBeInTheDocument();
});

test("drawings remain separate images, with no style or IDs injected into the page", () => {
  const svg = '<svg viewBox="0 0 30 20"><title>Triangle</title><style>.edge { stroke: blue }</style><path id="edge" d="M0 0 H10 V10 Z" /></svg>';
  const { container } = render(<ChatText text={["```svg", svg, "```"].join("\n")} />);
  const drawing = screen.getByRole("img", { name: "Triangle" });
  expect(drawing.getAttribute("src")).toMatch(/^data:image\/svg\+xml/);
  expect(container.querySelector("svg, style, #edge")).toBeNull();
});

test("a malformed drawing falls back to readable text without crashing chat", () => {
  const svg = '<svg><g><text>Graph &#99999999;</text></svg>';
  const { container } = render(<ChatText text={["```svg", svg, "```"].join("\n")} />);
  expect(container.querySelector("pre")?.textContent).toContain("Graph");
  expect(container.querySelector("svg")).toBeNull();
});
