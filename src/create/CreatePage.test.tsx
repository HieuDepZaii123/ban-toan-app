import { cleanup, fireEvent, screen, within } from "@testing-library/react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { CreatePage } from "./CreatePage.tsx";
import { encodePuzzle } from "./share.ts";

beforeEach(() => setLang("vi"));

test("the rose's petal rule follows the slider", () => {
  renderAt("/sang-tao", <CreatePage />);
  const art = within(screen.getByRole("region", { name: "Vẽ bằng toán" }));
  expect(art.getByText("r = cos(5θ): k = 5 là số lẻ nên hoa có 5 cánh.")).toBeInTheDocument();
  fireEvent.change(art.getByRole("slider"), { target: { value: "4" } });
  expect(art.getByText("r = cos(4θ): k = 4 là số chẵn nên hoa có 8 cánh.")).toBeInTheDocument();
  fireEvent.click(art.getByRole("button", { name: "Bánh xe vẽ hoa văn" }));
  expect(art.getByText(/ƯCLN\(7, 3\) = 1, nên tâm bánh xe đi 3 vòng quanh vòng lớn thì hình khép lại, với 7 múi\./)).toBeInTheDocument();
});

test("one number, many ways keeps each new way and skips repeats", () => {
  renderAt("/sang-tao", <CreatePage />);
  const card = within(screen.getByRole("article", { name: "Tạo số 10 từ 1, 2, 3, 4" }));
  const box = card.getByLabelText("Biểu thức của bạn");
  fireEvent.change(box, { target: { value: "1 + 2 + 3 + 4" } });
  fireEvent.click(card.getByRole("button", { name: "Thử" }));
  expect(card.getByText("Đúng, ra 10!")).toBeInTheDocument();
  fireEvent.change(box, { target: { value: "1+2+3+4" } });
  fireEvent.click(card.getByRole("button", { name: "Thử" }));
  expect(card.getByText("Cách này bạn đã tìm rồi. Thử một cách khác!")).toBeInTheDocument();
  fireEvent.change(box, { target: { value: "1×2×3+4" } });
  fireEvent.click(card.getByRole("button", { name: "Thử" }));
  expect(card.getByText("Bạn đã tìm ra 2 cách.")).toBeInTheDocument();
  fireEvent.change(box, { target: { value: "1+2+3" } });
  fireEvent.click(card.getByRole("button", { name: "Thử" }));
  expect(card.getByText("Cần dùng mỗi số 1, 2, 3, 4 đúng một lần.")).toBeInTheDocument();
});

test("find them all counts distinct answers and explains at the end", () => {
  renderAt("/sang-tao", <CreatePage />);
  const card = within(screen.getByRole("article", { name: "Tam giác chu vi 12" }));
  const add = (a: string, b: string, c: string) => {
    fireEvent.change(card.getByLabelText("a"), { target: { value: a } });
    fireEvent.change(card.getByLabelText("b"), { target: { value: b } });
    fireEvent.change(card.getByLabelText("c"), { target: { value: c } });
    fireEvent.click(card.getByRole("button", { name: "Thêm" }));
  };
  add("2", "4", "6");
  expect(card.getByText("Bộ số này chưa thỏa đề. Kiểm lại nhé.")).toBeInTheDocument();
  add("5", "4", "3");
  add("3", "4", "5");
  expect(card.getByText("Đáp án này bạn đã có. Còn đáp án nào khác?")).toBeInTheDocument();
  add("4", "4", "4");
  add("2", "5", "5");
  expect(card.getByText("Đã tìm 3 trên 3 đáp án.")).toBeInTheDocument();
  expect(card.getByRole("heading", { name: "Vì sao chỉ có chừng ấy" })).toBeInTheDocument();
});

test("a learner makes a puzzle link, and a friend opening it can solve it", () => {
  renderAt("/sang-tao", <CreatePage />);
  const own = within(screen.getByRole("region", { name: "Tự ra câu đố" }));
  fireEvent.change(own.getByLabelText("Tên câu đố"), { target: { value: "Đàn gà" } });
  fireEvent.change(own.getByLabelText("Đề bài"), { target: { value: "Có 3 con gà, mỗi con 2 chân. Có bao nhiêu chân?" } });
  fireEvent.change(own.getByLabelText("Đáp số (một con số)"), { target: { value: "6" } });
  fireEvent.click(own.getByRole("button", { name: "Tạo đường dẫn" }));
  const link = (own.getByLabelText("Đường dẫn câu đố") as HTMLInputElement).value;
  expect(link).toMatch(/\/sang-tao\?de=[A-Za-z0-9_-]+$/);

  cleanup();
  renderAt(new URL(link).pathname + new URL(link).search, <CreatePage />);
  const friend = within(screen.getByRole("region", { name: "Đàn gà" }));
  expect(friend.getByText("Có 3 con gà, mỗi con 2 chân. Có bao nhiêu chân?")).toBeInTheDocument();
  fireEvent.change(friend.getByLabelText("Đáp số"), { target: { value: "5" } });
  fireEvent.click(friend.getByRole("button", { name: "Kiểm tra" }));
  expect(friend.getByText("Chưa đúng, thử lại nhé.")).toBeInTheDocument();
  fireEvent.change(friend.getByLabelText("Đáp số"), { target: { value: "6" } });
  fireEvent.click(friend.getByRole("button", { name: "Kiểm tra" }));
  expect(friend.getByText("Đúng rồi!")).toBeInTheDocument();
});

test("a friend's text shows as plain text, never as markup", () => {
  const code = encodePuzzle({ title: "<img src=x onerror=alert(1)>", ask: "<script>alert(1)</script>", answer: 1, hint: "", why: "" });
  renderAt(`/sang-tao?de=${code}`, <CreatePage />);
  expect(screen.getByText("<script>alert(1)</script>")).toBeInTheDocument();
  expect(document.querySelector("img[src='x']")).toBeNull();
  expect(document.querySelector("main script")).toBeNull();
});

test("English studio reads in English", () => {
  setLang("en");
  renderAt("/en/sang-tao", <CreatePage />);
  expect(screen.getByRole("heading", { level: 1, name: "Creative studio" })).toBeInTheDocument();
  expect(screen.getByText("r = cos(5θ): k = 5 is odd, so the rose has 5 petals.")).toBeInTheDocument();
});
