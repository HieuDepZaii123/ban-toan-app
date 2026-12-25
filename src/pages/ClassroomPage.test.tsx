import { cleanup, fireEvent, screen } from "@testing-library/react";
import { beforeEach, expect, test } from "vitest";
import { bankById, shownOrder } from "../classroom/bank.ts";
import { encodeResult } from "../classroom/codec.ts";
import { loadClassBook } from "../classroom/store.ts";
import { renderAt } from "../test/render.tsx";
import { AssignmentPage } from "./AssignmentPage.tsx";
import { ClassroomPage } from "./ClassroomPage.tsx";

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState(null, "", "/");
});

test("a teacher builds a set and gets a link that keeps the data after #", () => {
  renderAt("/lop-hoc", <ClassroomPage />);
  fireEvent.change(screen.getByLabelText("Tên bài"), { target: { value: "Ôn tập tuần 1" } });
  fireEvent.change(screen.getByLabelText("Số câu"), { target: { value: "5" } });
  fireEvent.click(screen.getByRole("button", { name: "Tạo bài và lấy đường dẫn" }));
  const book = loadClassBook();
  expect(book.assignments).toHaveLength(1);
  expect(book.assignments[0]!.ids).toHaveLength(5);
  const link = screen.getByLabelText("Đường dẫn bài") as HTMLInputElement;
  expect(link.value).toMatch(/\/lam-bai#[A-Za-z0-9_-]+$/);
  expect(screen.getByText(/không lưu bài giao, tên học sinh hay điểm trên máy chủ/)).toBeInTheDocument();
});

test("pasted result codes fill the marks table", () => {
  renderAt("/lop-hoc", <ClassroomPage />);
  fireEvent.change(screen.getByLabelText("Số câu"), { target: { value: "5" } });
  fireEvent.click(screen.getByRole("button", { name: "Tạo bài và lấy đường dẫn" }));
  const item = loadClassBook().assignments[0]!;
  const answers = item.ids.map((id) => bankById.get(id)!.answer);
  const code = encodeResult({ assignment: item.id, name: "Lan", picks: answers, seconds: 90, at: 1798200000000 });
  fireEvent.change(screen.getByLabelText(/Dán mã kết quả/), { target: { value: `Em gửi cô: ${code}` } });
  fireEvent.click(screen.getByRole("button", { name: "Thêm vào bảng điểm" }));
  expect(screen.getByText("Đã thêm 1 bài nộp.")).toBeInTheDocument();
  expect(screen.getByRole("rowheader", { name: "Lan" })).toBeInTheDocument();
  expect(screen.getByText(/Trung bình lớp: 10\/10/)).toBeInTheDocument();
});

test("a student opens the link, answers and gets a result code", () => {
  renderAt("/lop-hoc", <ClassroomPage />);
  fireEvent.change(screen.getByLabelText("Số câu"), { target: { value: "5" } });
  fireEvent.click(screen.getByRole("button", { name: "Tạo bài và lấy đường dẫn" }));
  const link = (screen.getByLabelText("Đường dẫn bài") as HTMLInputElement).value;
  const item = loadClassBook().assignments[0]!;
  cleanup();
  renderAt(`/lam-bai${link.slice(link.indexOf("#"))}`, <AssignmentPage />);
  fireEvent.change(screen.getByLabelText(/Tên của bạn/), { target: { value: "Minh" } });
  fireEvent.click(screen.getByRole("button", { name: "Bắt đầu làm bài" }));
  item.ids.forEach((id, at) => {
    const group = screen.getByRole("group", { name: `Các lựa chọn câu ${at + 1}` });
    const shownAt = shownOrder(id).indexOf(bankById.get(id)!.answer);
    fireEvent.click(group.querySelectorAll("button")[shownAt]!);
  });
  fireEvent.click(screen.getByRole("button", { name: "Nộp bài và lấy mã" }));
  expect(screen.getByText("Bạn đúng 5/5 câu.")).toBeInTheDocument();
  expect((screen.getByLabelText("Mã kết quả") as HTMLTextAreaElement).value).toMatch(/^BT-/);
});

test("a cut-off link explains what to do", () => {
  renderAt("/lam-bai#abc", <AssignmentPage />);
  expect(screen.getByRole("heading", { name: "Không mở được bài" })).toBeInTheDocument();
});
