import { act, fireEvent, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { WhyDifferent } from "../home/WhyDifferent.tsx";
import { setLang } from "../lib/store.ts";
import { useRoute } from "../lib/useRoute.ts";
import { renderAt } from "../test/render.tsx";
import { NangLucPage } from "./NangLucPage.tsx";
import { RetryPage } from "../learn/RetryPage.tsx";
import { MissPage } from "./MissPage.tsx";
import { routePath } from "../lib/langPath.ts";
import { educationChallenges } from "../content/about/educationChallenges.ts";
import { AboutPage } from "./AboutPage.tsx";

function StoryPages() {
  const { path } = useRoute();
  return path.endsWith("/gioi-thieu") ? <AboutPage /> : <WhyDifferent />;
}

test("the home introduction leads to the student story and its benefits", () => {
  setLang("vi");
  renderAt("/", <StoryPages />);
  expect(screen.getByText("Kéo một đỉnh, sửa một bước, hiểu thêm một lý do.")).toBeInTheDocument();
  const link = screen.getByRole("link", { name: "Đọc câu chuyện Bàn Toán" });
  expect(link).toHaveAttribute("href", "/gioi-thieu");
  fireEvent.click(link);
  const story = within(screen.getByRole("region", { name: "Một tối, ba lần đổi ý" }));
  expect(story.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual([
    "Lần một: tin bằng mắt thì chưa đủ",
    "Lần hai: lời giải đi cùng điều kiện",
    "Lần ba: có người bàn, nhưng vẫn tự kiểm",
  ]);
  expect(story.getByText(/Bài đọc, hình vẽ, chỗ luyện và ô lời giải nằm cạnh nhau/)).toBeInTheDocument();
  expect(story.getByText(/Sổ công thức hay Xưởng Hình/)).toBeInTheDocument();
  expect(story.getByText(/nó cũng có thể nhầm, nên tự kiểm lại trước khi tin/)).toBeInTheDocument();
  expect(story.getByText("Ở Bàn Toán, một câu hỏi không cần vội có đáp số. Nó cần có lý do.")).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Bàn Toán khác gì so với cách học rời rạc?" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Từ học liệu tách rời đến một mạch học" })).toBeInTheDocument();
  expect(screen.getByText(/không có một công cụ phù hợp với tất cả/)).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Câu hỏi thường gặp" })).toBeInTheDocument();
});

test("English home links to the English story even for readers who normally use Vietnamese", () => {
  setLang("vi");
  renderAt("/en", <StoryPages />);
  const link = screen.getByRole("link", { name: "Read the Bàn Toán story" });
  expect(link).toHaveAttribute("href", "/en/gioi-thieu");
  fireEvent.click(link);
  expect(window.location.pathname).toBe("/en/gioi-thieu");
  const story = within(screen.getByRole("region", { name: "One evening, three changes of mind" }));
  expect(story.getAllByRole("heading", { level: 3 })).toHaveLength(3);
  expect(story.getByText(/The lesson, the figure, the practice and the answer box sit on one page/)).toBeInTheDocument();
  expect(story.getByText(/the Formula Book or building a figure in the Geometry Workshop/)).toBeInTheDocument();
  expect(story.getByText(/No account is needed to start and progress stays on the device/)).toBeInTheDocument();
  expect(story.getByText("On Bàn Toán, a question does not need an answer in a hurry. It needs a reason.")).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "How is Bàn Toán different from a fragmented study routine?" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "From separate materials to one learning flow" })).toBeInTheDocument();
});

test("a saved English preference produces a shareable English link on the default home page", () => {
  setLang("en");
  renderAt("/", <StoryPages />);
  expect(screen.getByRole("link", { name: "Read the Bàn Toán story" })).toHaveAttribute("href", "/en/gioi-thieu");
});

test("Settings follows the English URL and switches the story both ways without losing the reading link", () => {
  setLang("vi");
  renderAt("/en/gioi-thieu?from=home#about-story", <StoryPages />);
  const entries = window.history.length;
  fireEvent.click(screen.getByRole("button", { name: "Settings" }));
  expect(screen.getByRole("button", { name: "English", pressed: true })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Tiếng Việt" }));
  expect(window.location.pathname).toBe("/gioi-thieu");
  expect(screen.getByRole("button", { name: "Tiếng Việt", pressed: true })).toBeInTheDocument();
  expect(screen.getByText(/Ở Bàn Toán, một câu hỏi/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "English" }));
  expect(window.location.pathname).toBe("/en/gioi-thieu");
  expect(window.location.search).toBe("?from=home");
  expect(window.location.hash).toBe("#about-story");
  expect(window.history.length).toBe(entries);
  expect(screen.getByText(/On Bàn Toán, a question/)).toBeInTheDocument();
});

test("changing language on the About page replaces the whole story in place", () => {
  setLang("vi");
  renderAt("/gioi-thieu", <AboutPage />);
  act(() => setLang("en"));
  expect(screen.queryByText(/Ở Bàn Toán, một câu hỏi/)).not.toBeInTheDocument();
  expect(screen.getByText(/On Bàn Toán, a question/)).toBeInTheDocument();
  act(() => setLang("vi"));
  expect(screen.queryByText(/On Bàn Toán, a question/)).not.toBeInTheDocument();
  expect(screen.getByText(/Ở Bàn Toán, một câu hỏi/)).toBeInTheDocument();
});

test("the About page tells what learners take into everyday life and links each use to a lesson", () => {
  setLang("vi");
  renderAt("/gioi-thieu", <AboutPage />);
  const later = within(screen.getByRole("region", { name: "Vài năm sau, ở ngoài lớp học" }));
  expect(later.getAllByRole("heading", { level: 3 })).toHaveLength(3);
  expect(later.getByText(/không phải lời kể của người dùng thật/)).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Học trên Bàn Toán để được gì" })).toBeInTheDocument();
  const uses = within(screen.getByRole("region", { name: "Toán đi vào đời" }));
  expect(uses.getByRole("link", { name: "Hàm số mũ và logarit" })).toHaveAttribute("href", "/kien-thuc/11/ham-mu");
  expect(uses.getAllByRole("link")).toHaveLength(9);
});

test.each(["/", "/gioi-thieu", "/en", "/en/gioi-thieu"])("education challenges on %s lead to the matching activities", path => {
  setLang("vi");
  renderAt(path, <StoryPages />);
  const en = path.startsWith("/en");
  const name = en ? /Challenges in education today/ : /Vấn đề của giáo dục hiện nay/;
  const section = within(screen.getByRole("region", { name }));
  const examples = section.getAllByRole("article");
  const destinations = ["/vi-sao?f=pythagore", "/t/limit?tab=nc&n=lim-r-cool", "/ban-do-kien-thuc?k=6.phan-so", "/nang-luc/phan-vi-du?khoi=1-5", "/lam-lai", "/so-loi", "/phu-huynh"];
  expect(examples).toHaveLength(destinations.length);
  for (const [i, example] of examples.entries()) {
    const row = within(example);
    expect(row.getByRole("heading", { level: 3 })).toHaveTextContent(/\S/);
    expect(example.querySelectorAll(":scope > div > p")).toHaveLength(2);
    expect(row.getByRole("link")).toHaveAttribute("href", (en ? "/en" : "") + destinations[i]);
  }
  fireEvent.click(section.getByRole("link", { name: en ? /cooling tea/ : /cốc trà nguội/ }));
  expect(window.location.pathname).toBe(en ? "/en/t/limit" : "/t/limit");
  expect(window.location.search).toBe("?tab=nc&n=lim-r-cool");
});


test("education examples and caveats update together when changing edition", () => {
  setLang("vi");
  renderAt("/gioi-thieu", <AboutPage />);
  for (const lang of ["en", "vi"] as const) {
    act(() => setLang(lang));
    const { title, items, lead, note } = educationChallenges(lang);
    const section = within(screen.getByRole("region", { name: title }));
    expect(section.getByText(lead)).toBeVisible();
    expect(section.getByText(note)).toBeVisible();
    expect(section.getAllByRole("link").map(link => link.getAttribute("href"))).toEqual(items.map(item => item.href));
    expect(screen.getAllByRole("region", { name: title })).toHaveLength(1);
  }
});

function EducationDestinations() {
  const path = routePath(useRoute().path);
  if (path.startsWith("/nang-luc/")) return <NangLucPage path={path} />;
  if (path === "/lam-lai") return <RetryPage />;
  if (path === "/so-loi") return <MissPage />;
  return <AboutPage />;
}

test.each(["vi", "en"] as const)("new education examples open usable activities (%s)", lang => {
  setLang("vi");
  const prefix = lang === "en" ? "/en" : "";
  const { title, items } = educationChallenges(lang);
  for (const [index, target] of [
    [3, lang === "en" ? /Four equal sides/ : /Bốn cạnh bằng nhau/],
    [4, lang === "en" ? /Retry past exercises/ : /Làm lại bài đã làm/],
    [5, lang === "en" ? /Questions still wrong/ : /Những câu còn sai/],
  ] as const) {
    const view = renderAt(prefix + "/gioi-thieu", <EducationDestinations />);
    const item = items[index]!;
    const section = within(screen.getByRole("region", { name: title }));
    fireEvent.click(section.getByRole("link", { name: new RegExp(item.action, "i") }));
    expect(window.location.pathname + window.location.search).toBe(item.href);
    expect(screen.getAllByText(target).length).toBeGreaterThan(0);
    view.unmount();
  }
});

test.each(["vi", "en"] as const)("all seven practice tasks reveal hints and answers independently (%s)", lang => {
  setLang(lang);
  renderAt(lang === "en" ? "/en/gioi-thieu" : "/gioi-thieu", <AboutPage />);
  const { title, items, practice, hintLabel, answerLabel } = educationChallenges(lang);
  const rows = within(screen.getByRole("region", { name: title })).getAllByRole("article");
  expect(new Set(items.map(item => item.question)).size).toBe(7);
  for (const [index, item] of items.entries()) {
    const row = within(rows[index]!);
    expect(row.getByText(item.question)).not.toBeVisible();
    fireEvent.click(row.getByText(practice));
    expect(row.getByText(item.question)).toBeVisible();
    expect(row.getByText(item.hint)).not.toBeVisible();
    fireEvent.click(row.getByText(hintLabel));
    expect(row.getByText(item.hint)).toBeVisible();
    expect(row.getByText(item.answer)).not.toBeVisible();
    fireEvent.click(row.getByText(answerLabel));
    expect(row.getByText(item.answer)).toBeVisible();
    fireEvent.click(row.getByText(practice));
    expect(row.getByText(item.answer)).not.toBeVisible();
  }
});

test.each(["vi", "en"] as const)("practice marks each task once and lets learners correct mistakes (%s)", lang => {
  setLang(lang);
  renderAt(lang === "en" ? "/en/gioi-thieu" : "/gioi-thieu", <AboutPage />);
  const { title, items, practice, right, wrong } = educationChallenges(lang);
  const section = within(screen.getByRole("region", { name: title }));
  const score = section.getByText(/0\/7/);
  const answers = lang === "vi"
    ? ["4 m", "22 °C → 28 °C", "Thấp hơn 1/12 m", "1 × 5 và 2 × 4", "Thứ Ba và thứ Sáu", "x < −4", "Số câu tăng, tỉ lệ giảm"]
    : ["4 m", "22 °C → 28 °C", "1/12 m lower", "1 × 5 and 2 × 4", "Tuesday and Friday", "x < −4", "The count rises and the rate falls"];
  const rows = section.getAllByRole("article");
  for (const [i, article] of rows.entries()) {
    const row = within(article);
    fireEvent.click(row.getByText(practice));
    const check = row.getByRole("button");
    expect(check).toBeDisabled();
    const radios = row.getAllByRole("radio");
    expect(radios).toHaveLength(3);
    const correct = row.getByRole("radio", { name: answers[i]! });
    for (const [j, radio] of radios.entries()) {
      if (radio === correct) continue;
      fireEvent.click(radio);
      fireEvent.click(check);
      expect(row.getByRole("status")).toHaveTextContent(wrong + " " + items[i]!.choices[j]![1]);
      expect(score).toHaveTextContent(i + "/7");
    }
    fireEvent.click(correct);
    expect(row.getByRole("status")).toBeEmptyDOMElement();
    fireEvent.click(check);
    expect(row.getByRole("status")).toHaveTextContent(right);
    expect(check).toBeDisabled();
    expect(score).toHaveTextContent((i + 1) + "/7");
    expect(row.getByText(items[i]!.answer)).not.toBeVisible();
  }
  fireEvent.click(within(rows[0]!).getByRole("radio", { name: "13 m" }));
  expect(score).toHaveTextContent("6/7");
  if (lang === "vi") {
    act(() => setLang("en"));
    expect(screen.getByText(/Correct this session/)).toHaveTextContent("0/7");
  }
});
