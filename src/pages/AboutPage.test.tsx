import { act, fireEvent, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { WhyDifferent } from "../home/WhyDifferent.tsx";
import { setLang } from "../lib/store.ts";
import { useRoute } from "../lib/useRoute.ts";
import { renderAt } from "../test/render.tsx";
import { AboutPage } from "./AboutPage.tsx";

test("compare two plans, examine the poll and revise the budget for guests", () => {
  setLang("vi");
  renderAt("/gioi-thieu", <AboutPage />);
  const party = within(screen.getByRole("region", {name:/Một buổi liên hoan/}));
  const fruit = party.getByRole("slider", {name:/Số cốc trái cây/});
  const keep = party.getByRole("button", {name:/Giữ phương án/});
  fireEvent.click(keep);
  fireEvent.change(fruit, {target:{value:"15"}});
  expect(party.getByText(/Phương án mới tốn thêm 20.000 đồng/)).toBeVisible();
  fireEvent.change(fruit, {target:{value:"16"}});
  expect(keep).toBeDisabled();
  fireEvent.click(party.getByText("80% cả lớp"));
  expect(party.getByText(/8 trong 30/)).toBeVisible();
  fireEvent.click(party.getByText("80% số bạn trả lời"));
  expect(party.getByText(/8 chia 10/)).toBeVisible();
  fireEvent.click(party.getByText("Thêm 4 khách"));
  const guests = party.getByRole("slider",{name:/34 người/});
  fireEvent.change(guests,{target:{value:"8"}});
  expect(party.getByText(/304.000 đồng. Vượt quỹ/)).toBeVisible();
  fireEvent.change(guests,{target:{value:"7"}});
  expect(party.getByText(/7 cốc trái cây và 27 phần bánh · 300.000/)).toBeVisible();
  expect(fruit).toHaveValue("16");
  expect(party.getByText(/em đổi được 5 tấm/)).not.toBeVisible();
  fireEvent.click(party.getByText("Đối chiếu cách làm"));
  expect(party.getByText(/em đổi được 5 tấm/)).toBeVisible();
});

test("the English activity distinguishes respondents from the class",()=>{
  renderAt("/en/gioi-thieu",<AboutPage/>);
  fireEvent.click(screen.getByText("80% of respondents"));
  expect(screen.getByText(/Eight divided by ten/)).toBeVisible();
  expect(screen.getByText("Tomorrow, try a different task")).toBeVisible();
});

test("a learner can question a discount, revise a choice and account for delivery", () => {
  setLang("vi");
  renderAt("/gioi-thieu", <AboutPage />);
  const activity = within(screen.getByRole("region", {name:"Học để hiểu. Hiểu để làm được."}));
  const click = (name:string) => fireEvent.click(activity.getByRole("button", {name, pressed:false}));
  click("Cửa hàng B");
  expect(activity.getByText(/Nếu giá ban đầu bằng nhau/)).toBeVisible();
  click("Chưa đủ dữ kiện");
  expect(activity.getByText(/Ta cần biết cả hai giá/)).toBeVisible();
  fireEvent.click(activity.getByText("Xem giá ban đầu"));
  const prices=within(activity.getByRole("group",{name:/A niêm yết/}));
  fireEvent.click(prices.getByText("Cửa hàng B"));
  expect(activity.getByText(/Thử tính phần còn phải trả/)).toBeVisible();
  fireEvent.click(prices.getByText("Cửa hàng A"));
  expect(activity.getByText("A rẻ hơn 8.000 đồng.")).toBeVisible();
  fireEvent.click(activity.getByText(/Đổi tình huống/));
  expect(activity.getByText(/B rẻ hơn 2.000 đồng/)).toBeVisible();
  fireEvent.click(activity.getByText("Thử lại từ đầu"));
  expect(activity.queryByText(/A niêm yết/)).toBeNull();
});

test("English practice does not reveal the price before a decision",()=>{
  renderAt("/en/gioi-thieu",<AboutPage/>);
  expect(screen.queryByText(/A starts at/)).toBeNull();
  fireEvent.click(screen.getByRole("button",{name:"Not enough information"}));
  expect(screen.getByText(/We need both prices/)).toBeVisible();
});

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
