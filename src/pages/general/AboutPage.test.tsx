import { act, fireEvent, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { WhyDifferent } from "../../home/WhyDifferent.tsx";
import { setLang } from "../../lib/store.ts";
import { useRoute } from "../../lib/useRoute.ts";
import { renderAt } from "../../test/render.tsx";
import { AboutPage } from "./AboutPage.tsx";

function StoryPages() {
  const { path } = useRoute();
  return path.endsWith("/gioi-thieu") ? <AboutPage /> : <WhyDifferent />;
}

test("the home introduction leads to the desk, the founder and the double meaning of bàn", () => {
  setLang("vi");
  renderAt("/", <StoryPages />);
  expect(screen.getByText("Một chiếc bàn, vô vàn khả năng.")).toBeInTheDocument();
  const link = screen.getByRole("link", { name: "Đọc câu chuyện Bàn Toán" });
  expect(link).toHaveAttribute("href", "/gioi-thieu");
  fireEvent.click(link);
  const story = within(screen.getByRole("region", { name: "Câu chuyện và cảm hứng của Bàn Toán" }));
  expect(story.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual([
    "Chiếc bàn nhỏ, những ý tưởng lớn",
    "Vì sao mình tạo ra Bàn Toán?",
    "Bàn Toán, một cái tên mang hai ý nghĩa",
    "Từ kiến thức đến điều có thể tự tay khám phá",
    "Tìm hiểu cả điều kiện lẫn giới hạn",
  ]);
  expect(story.getByText(/Hôm nay mình muốn khám phá điều gì/)).toBeInTheDocument();
  expect(story.getByText(/Một công thức sẽ dễ nhớ hơn khi ta biết nó dùng để làm gì/)).toBeInTheDocument();
  expect(story.getByText(/Trợ lý AI có thể gợi ý và vẫn có thể nhầm/)).toBeInTheDocument();
  expect(story.getByText("Kéo ghế lại. Chúng ta còn nhiều chuyện để bàn.")).toBeInTheDocument();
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
  const story = within(screen.getByRole("region", { name: "The story behind Bàn Toán" }));
  expect(story.getAllByRole("heading", { level: 3 })).toHaveLength(5);
  expect(story.getByText(/bàn can mean a desk/)).toBeInTheDocument();
  expect(story.getByText(/Bàn also means to discuss/)).toBeInTheDocument();
  expect(story.getByText(/From knowledge to hands-on discovery/)).toBeInTheDocument();
  expect(story.getByText(/the Policy so you can see what is stored/)).toBeInTheDocument();
  expect(story.getByText("Pull up a chair. We have plenty to talk about.")).toBeInTheDocument();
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
  expect(screen.getByText(/Chúng ta còn nhiều chuyện để bàn/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "English" }));
  expect(window.location.pathname).toBe("/en/gioi-thieu");
  expect(window.location.search).toBe("?from=home");
  expect(window.location.hash).toBe("#about-story");
  expect(window.history.length).toBe(entries);
  expect(screen.getByText(/Pull up a chair/)).toBeInTheDocument();
});

test("changing language on the About page replaces the whole story in place", () => {
  setLang("vi");
  renderAt("/gioi-thieu", <AboutPage />);
  act(() => setLang("en"));
  expect(screen.queryByText(/Chúng ta còn nhiều chuyện để bàn/)).not.toBeInTheDocument();
  expect(screen.getByText(/Pull up a chair/)).toBeInTheDocument();
  act(() => setLang("vi"));
  expect(screen.queryByText(/Pull up a chair/)).not.toBeInTheDocument();
  expect(screen.getByText(/Chúng ta còn nhiều chuyện để bàn/)).toBeInTheDocument();
});
