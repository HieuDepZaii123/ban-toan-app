import { cleanup, fireEvent, screen, within } from "@testing-library/react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { DocPage } from "../pages/DocPage.tsx";
import { PhieuPage } from "../pages/PhieuPage.tsx";
import { renderAt } from "../test/render.tsx";
import { openHash } from "./codec.ts";
import { loadLibrary } from "./store.ts";
import { known } from "./util.ts";

beforeEach(() => {
  localStorage.clear();
  setLang("vi");
});

async function openEditorWithSample() {
  renderAt("/soan-tai-lieu?tab=bai-giang", <DocPage />);
  fireEvent.click(await screen.findByRole("button", { name: "Bắt đầu từ phiếu mẫu" }));
  expect(await screen.findByLabelText("Tên tài liệu")).toHaveValue("Phiếu: Hàm số bậc hai");
}

test("the print editor stays the default tab and the lessons tab sits beside it", () => {
  renderAt("/soan-tai-lieu", <DocPage />);
  expect(screen.getByRole("button", { name: "Văn bản in" })).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByLabelText("Nội dung tài liệu")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Bài giảng, phiếu và mô phỏng" }));
  expect(window.location.search).toBe("?tab=bai-giang");
});

test("a teacher adds a numeric question, it is saved on the device and checks itself in the preview", async () => {
  await openEditorWithSample();
  fireEvent.click(screen.getByRole("button", { name: "Câu điền số" }));
  const prompts = screen.getAllByLabelText("Đề bài ($...$ cho công thức)");
  fireEvent.change(prompts[prompts.length - 1]!, { target: { value: "Tính $\\sqrt{6{,}25}$." } });
  const answers = screen.getAllByLabelText("Đáp số đúng");
  fireEvent.change(answers[answers.length - 1]!, { target: { value: "2,5" } });

  const saved = loadLibrary(known).materials[0]!;
  const last = saved.blocks[saved.blocks.length - 1]!;
  expect(last.kind === "q" && last.q.kind === "num" && last.q.answer).toBe(2.5);

  fireEvent.click(screen.getByRole("button", { name: "Xem như học sinh" }));
  const input = screen.getByLabelText("Đáp số câu 4");
  fireEvent.change(input, { target: { value: "2,5" } });
  const card = input.closest("article")!;
  fireEvent.click(within(card as HTMLElement).getByRole("button", { name: "Kiểm tra" }));
  expect(within(card as HTMLElement).getByText("Đúng")).toBeInTheDocument();
});

test("a built simulation can be switched to a probability experiment and run", async () => {
  await openEditorWithSample();
  fireEvent.click(screen.getByRole("button", { name: "Thí nghiệm xác suất" }));
  fireEvent.click(screen.getByRole("button", { name: "Thử 100 lần" }));
  expect(screen.getByText("Số lần thử").nextSibling).toHaveTextContent("100");
  expect(screen.getByText("Xác suất lý thuyết").nextSibling).toHaveTextContent("1/6");
});

test("assign to a class, a student answers on the link, and the pasted code fills the score table", async () => {
  await openEditorWithSample();
  fireEvent.click(screen.getByRole("button", { name: "Tạo đường dẫn giao bài" }));
  const link = ((await screen.findByLabelText("Đường dẫn giao bài")) as HTMLTextAreaElement).value;
  expect(link).toMatch(/\/phieu#g[zj][A-Za-z0-9_-]+$/);
  const hash = link.slice(link.indexOf("#"));
  const opened = await openHash(hash, known);
  expect(JSON.stringify(opened)).not.toContain("nên bề lõm");

  cleanup();
  renderAt(`/phieu${hash}`, <PhieuPage />);
  fireEvent.change(await screen.findByLabelText(/Tên của bạn/), { target: { value: "Lan" } });
  fireEvent.click(screen.getByRole("button", { name: "Bắt đầu làm bài" }));
  fireEvent.change(screen.getByLabelText("Đáp số câu 1"), { target: { value: "1" } });
  fireEvent.click(within(screen.getByRole("group", { name: "Các lựa chọn câu 2" })).getAllByRole("button")[0]!);
  for (const [part, mark] of [["a", "Đúng"], ["b", "Đúng"], ["c", "Sai"], ["d", "Đúng"]] as const) {
    fireEvent.click(within(screen.getByRole("group", { name: `Ý ${part}` })).getByRole("button", { name: mark }));
  }
  fireEvent.click(screen.getByRole("button", { name: "Nộp bài và lấy mã" }));
  const code = (screen.getByLabelText("Mã kết quả") as HTMLTextAreaElement).value;
  expect(code).toMatch(/^BP-/);
  expect(screen.queryByText(/Bạn được/)).not.toBeInTheDocument();

  cleanup();
  renderAt("/soan-tai-lieu?tab=bai-giang", <DocPage />);
  fireEvent.change(await screen.findByLabelText(/Dán mã kết quả học sinh gửi/), { target: { value: `Em gửi cô: ${code}` } });
  fireEvent.click(screen.getByRole("button", { name: "Thêm kết quả" }));
  expect(screen.getByText("Thêm 1 bài.")).toBeInTheDocument();
  const row = screen.getByRole("rowheader", { name: "Lan" }).closest("tr")!;
  expect(within(row).getAllByRole("cell")[1]).toHaveTextContent("10");
});

test("a broken link explains what to do", async () => {
  renderAt("/phieu#gzabc", <PhieuPage />);
  expect(await screen.findByRole("heading", { name: "Không mở được tài liệu" })).toBeInTheDocument();
});
