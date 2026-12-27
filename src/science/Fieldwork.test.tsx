import { fireEvent, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { sciences } from "./catalog.ts";
import { ScienceDesk } from "./ScienceDesk.tsx";
import { ScienceFieldwork } from "./Fieldwork.tsx";
import { formatValue, matchesCheckpoint } from "./fieldwork/checkpoint.ts";
import { caseStudies, casesFor, projectByTopic, type Track } from "./fieldwork/index.ts";

const CASES = /^Case studies: real-world decisions/;
const PROJECT = /^Applied project/;
const SKILLS = /^Study skills and effective learning methods/;

test("checkpoint grading accepts decimals, comma decimals and fractions within tolerance", () => {
  expect(matchesCheckpoint("9", 9)).toBe(true);
  expect(matchesCheckpoint(" 0,5 ", 0.5)).toBe(true);
  expect(matchesCheckpoint("1/2", 0.5)).toBe(true);
  expect(matchesCheckpoint("-1 / 4", -0.25)).toBe(true);
  expect(matchesCheckpoint("66.67", 66.66666666666667, 0.005)).toBe(true);
  expect(matchesCheckpoint("66.66", 66.66666666666667, 0.005)).toBe(false);
  expect(matchesCheckpoint("1/0", 0)).toBe(false);
  expect(matchesCheckpoint("", 0)).toBe(false);
  expect(matchesCheckpoint("abc", 0)).toBe(false);
  expect(matchesCheckpoint("0.6", 0.5)).toBe(false);
  expect(matchesCheckpoint("−1,5 / 3", -0.5)).toBe(true);
  expect(matchesCheckpoint("4e-1", 0.3, 0.1)).toBe(true);
  expect(matchesCheckpoint("0.40001", 0.3, 0.1)).toBe(false);
  expect(matchesCheckpoint("0x10", 16)).toBe(false);
  expect(matchesCheckpoint("1/1e999", 0)).toBe(false);
  expect(matchesCheckpoint("1/2/3", 0.5)).toBe(false);
  expect(matchesCheckpoint("1.0000000000000002", 1, 0)).toBe(false);
});

test("inclusive decimal limits do not admit values just beyond either edge", () => {
  expect(matchesCheckpoint("30,001", 30)).toBe(true);
  expect(matchesCheckpoint("29.999", 30)).toBe(true);
  expect(matchesCheckpoint("30.001000000000004", 30)).toBe(false);
  expect(matchesCheckpoint("29.99899999999999999", 30)).toBe(false);
  expect(matchesCheckpoint("−30001 / −1000", 30)).toBe(true);
  expect(matchesCheckpoint("1.00000000000000001", 1, 0)).toBe(false);
  expect(matchesCheckpoint("4e-324 / 6e-324", 1)).toBe(false);
  expect(matchesCheckpoint("1e-999", 0, 0)).toBe(false);
  expect(matchesCheckpoint("1e-308 / 1e150", 0, 0)).toBe(false);
  expect(matchesCheckpoint("0e99999", 0, 0)).toBe(true);
  expect(matchesCheckpoint("1 / -0", 1)).toBe(false);
  expect(matchesCheckpoint("1", 1, -1)).toBe(false);
});

test("every displayed solution is accepted on re-entry in both languages", () => {
  const checks = [
    ...Object.values(caseStudies).map(c => c.practice),
    ...Object.values(projectByTopic).flatMap(p => p.checks),
    {value: 12345.67, tolerance: 0},
    {value: 1 / 7, tolerance: 1e-9},
  ];
  for (const {value, tolerance} of checks) {
    for (const lang of ["vi", "en"] as const) {
      const display = formatValue(value, lang, tolerance);
      expect(matchesCheckpoint(display, value, tolerance), display).toBe(true);
    }
  }
});

test("case deep link opens the case; checkpoints, hints, solutions and sections update the URL", () => {
  setLang("en");
  const { container } = renderAt("/en/khoa-hoc/ke-toan?case=tra-truoc", <ScienceFieldwork id="ke-toan" />);

  const casesButton = screen.getByRole("button", { name: CASES });
  const projectButton = screen.getByRole("button", { name: PROJECT });
  const skillsButton = screen.getByRole("button", { name: SKILLS });
  expect(casesButton).toHaveAttribute("aria-expanded", "true");
  expect(projectButton).toHaveAttribute("aria-expanded", "false");
  expect(skillsButton).toHaveAttribute("aria-expanded", "false");

  const opened = screen.getByRole("button", { name: "One payment, several expense periods" });
  expect(opened).toHaveAttribute("aria-expanded", "true");
  expect(opened.querySelector(".fieldwork-caret")).toHaveTextContent("▾");
  expect(container.querySelector(".fieldwork-code summary")).toHaveTextContent("tra-truoc.py · printed output: 6 18");
  expect(container.textContent).not.toContain("Â");
  expect(screen.getByText("Key idea")).toBeVisible();
  expect(screen.getByText("Rule")).toBeVisible();
  expect(screen.getByText("Worked example")).toBeVisible();
  expect(screen.getByText("Common trap")).toBeVisible();
  expect(screen.getByText("References")).toBeVisible();

  const group = screen.getByRole("group", { name: "Checkpoint" });
  const input = within(group).getByLabelText("Your answer (million VND)");
  const status = () => within(group).getByRole("status");
  fireEvent.change(input, { target: { value: "7" } });
  fireEvent.click(within(group).getByRole("button", { name: "Check" }));
  expect(status()).toHaveTextContent("Not yet. Try again or open the hint.");
  expect(status()).toHaveAttribute("data-state", "wrong");

  fireEvent.change(input, { target: { value: "9" } });
  expect(status()).toHaveTextContent("");
  fireEvent.click(within(group).getByRole("button", { name: "Check" }));
  expect(status()).toHaveTextContent("Correct.");
  expect(status()).toHaveAttribute("data-state", "right");

  fireEvent.click(within(group).getByRole("button", { name: "Show hint" }));
  expect(within(group).getByText(/Count both March and June/)).toBeVisible();
  expect(container.querySelectorAll(".fieldwork-check ol.steps li")).toHaveLength(0);
  fireEvent.click(within(group).getByRole("button", { name: "Show solution" }));
  expect(container.querySelectorAll(".fieldwork-check ol.steps li")).toHaveLength(2);
  expect(within(group).getByText("Answer:").closest("p")).toHaveTextContent("Answer: 9 million VND");
  fireEvent.click(within(group).getByRole("button", { name: "Hide hint" }));
  expect(within(group).queryByText(/Count both March and June/)).toBeNull();
  fireEvent.click(within(group).getByRole("button", { name: "Hide solution" }));
  expect(container.querySelectorAll(".fieldwork-check ol.steps li")).toHaveLength(0);

  fireEvent.click(screen.getByRole("button", { name: "Reconcile receivables" }));
  expect(location.pathname + location.search).toBe("/en/khoa-hoc/ke-toan?case=doi-chieu-no");
  expect(screen.getByRole("button", { name: "Reconcile receivables" })).toHaveAttribute("aria-expanded", "true");
  expect(screen.getByRole("button", { name: "Reconcile receivables" }).querySelector(".fieldwork-caret"))
    .toHaveTextContent("▾");
  expect(screen.getByRole("button", { name: "One payment, several expense periods" })).toHaveAttribute("aria-expanded", "false");
  expect(screen.getByRole("button", { name: "One payment, several expense periods" }).querySelector(".fieldwork-caret"))
    .toHaveTextContent("▸");
  expect(screen.getByText(/A credit invoice increases receivables/)).toBeVisible();

  fireEvent.click(projectButton);
  expect(location.pathname + location.search).toBe("/en/khoa-hoc/ke-toan?du-an=1");
  expect(casesButton).toHaveAttribute("aria-expanded", "false");
  const region = screen.getByRole("region", { name: "Applied project" });
  const project = projectByTopic["ke-toan"]!;
  expect(within(region).getByRole("heading", { level: 3, name: project.question[1] })).toBeVisible();
  const csv = within(region).getByRole("link", { name: "Download CSV data" });
  expect(csv).toHaveAttribute("download", "du-an-ke-toan.csv");
  expect(csv.getAttribute("href")!.startsWith("data:text/csv;charset=utf-8,")).toBe(true);
  expect(decodeURIComponent(csv.getAttribute("href")!.split(",")[1]!)).toBe(project.csv);
  const table = within(region).getByRole("table");
  expect(table).toHaveTextContent("Revenue");
  expect(within(table).getAllByRole("row")).toHaveLength(5);
  expect(within(region).getByText("Python cross-check")).toBeVisible();
  expect(within(region).getByRole("heading", { name: "Tasks" })).toBeVisible();
  expect(within(region).getAllByRole("listitem").length).toBeGreaterThanOrEqual(3);

  const answers = within(region).getAllByLabelText("Your answer (million VND)");
  expect(answers).toHaveLength(2);
  const checks = within(region).getAllByRole("button", { name: "Check" });
  expect(checks).toHaveLength(2);
  const statuses = within(region).getAllByRole("status");
  fireEvent.change(answers[0]!, { target: { value: "22" } });
  fireEvent.click(checks[0]!);
  expect(statuses[0]).toHaveTextContent("Correct.");
  expect(statuses[1]).not.toHaveTextContent("Correct.");
  fireEvent.change(answers[1]!, { target: { value: "0,052" } });
  fireEvent.click(checks[1]!);
  expect(statuses[1]).toHaveTextContent("Not yet.");

  fireEvent.click(skillsButton);
  expect(location.pathname + location.search).toBe("/en/khoa-hoc/ke-toan?phan=ky-nang");
  expect(skillsButton).toHaveAttribute("aria-expanded", "true");
  expect(projectButton).toHaveAttribute("aria-expanded", "false");
  expect(screen.queryByRole("region", { name: "Applied project" })).toBeNull();
  expect(screen.getByRole("heading", { name: "Retrieve before you look" })).toBeVisible();
  expect(screen.getByRole("heading", { name: "Tips for this area" })).toBeVisible();
  expect(screen.getByText("Do")).toBeVisible();
  expect(screen.getByRole("link", { name: "Roediger & Karpicke (2006) · Test-Enhanced Learning" }))
    .toHaveAttribute("href", expect.stringContaining("doi.org/10.1111/j.1467-9280.2006.01693.x"));
});

test("section links open and close through the URL and cases can be collapsed", () => {
  setLang("en");
  renderAt("/en/khoa-hoc/ke-toan?phan=ky-nang", <ScienceFieldwork id="ke-toan" />);
  const cases = screen.getByRole("button", { name: CASES });
  const skills = screen.getByRole("button", { name: SKILLS });
  expect(skills).toHaveAttribute("aria-expanded", "true");
  expect(cases).toHaveAttribute("aria-expanded", "false");

  fireEvent.click(cases);
  expect(location.pathname + location.search).toBe("/en/khoa-hoc/ke-toan?chuyen-sau=1");
  expect(cases).toHaveAttribute("aria-expanded", "true");
  expect(skills).toHaveAttribute("aria-expanded", "false");
  expect(screen.getByRole("heading", { name: "Foundations" })).toBeVisible();
  expect(screen.getByRole("heading", { name: "Application" })).toBeVisible();
  expect(screen.getByRole("heading", { name: "Advanced" })).toBeVisible();

  const title = screen.getByRole("button", { name: "One payment, several expense periods" });
  expect(title).toHaveAttribute("aria-expanded", "false");
  fireEvent.click(title);
  expect(location.pathname + location.search).toBe("/en/khoa-hoc/ke-toan?case=tra-truoc");
  expect(title).toHaveAttribute("aria-expanded", "true");
  fireEvent.click(title);
  expect(location.pathname + location.search).toBe("/en/khoa-hoc/ke-toan?chuyen-sau=1");
  expect(title).toHaveAttribute("aria-expanded", "false");

  fireEvent.click(cases);
  expect(location.pathname + location.search).toBe("/en/khoa-hoc/ke-toan");
  expect(cases).toHaveAttribute("aria-expanded", "false");
});

test("deep links select a quantitative case and ignore unknown case IDs", () => {
  setLang("en");
  const first = renderAt("/en/khoa-hoc/dinh-luong?case=sut-giam", <ScienceFieldwork id="dinh-luong" />);
  expect(screen.getByRole("button", { name: CASES })).toHaveAttribute("aria-expanded", "true");
  expect(screen.getByRole("button", { name: "Measure drawdown from a prior peak" })).toHaveAttribute("aria-expanded", "true");
  expect(screen.getByText("Key idea")).toBeVisible();
  first.unmount();

  renderAt("/en/khoa-hoc/ke-toan?case=khong-co", <ScienceFieldwork id="ke-toan" />);
  expect(screen.getByRole("button", { name: CASES })).toHaveAttribute("aria-expanded", "false");
  expect(screen.queryByRole("button", { name: "One payment, several expense periods" })).toBeNull();
});

test("Vietnamese labels render without broken characters", () => {
  setLang("vi");
  renderAt("/khoa-hoc/ke-toan?case=tra-truoc", <ScienceFieldwork id="ke-toan" />);
  const cases = screen.getByRole("button", { name: /Chuyên sâu: tình huống thực tế/ });
  expect(cases).toHaveAttribute("aria-expanded", "true");
  expect(screen.getByText("Ý chính")).toBeVisible();
  expect(screen.getByText("Quy tắc")).toBeVisible();
  expect(screen.getByText("Ví dụ")).toBeVisible();
  expect(screen.getByText("Cạm bẫy")).toBeVisible();

  const group = screen.getByRole("group", { name: "Tự kiểm tra" });
  expect(within(group).getByRole("button", { name: "Xem gợi ý" })).toBeVisible();
  expect(within(group).getByRole("button", { name: "Xem lời giải" })).toBeVisible();
  fireEvent.click(within(group).getByRole("button", { name: "Xem lời giải" }));
  expect(within(group).getByText("Đáp số:").closest("p")).toHaveTextContent("Đáp số: 9 triệu đồng");
  expect(within(group).getByRole("button", { name: "Ẩn lời giải" })).toBeVisible();
  expect(screen.getByRole("link", { name: "OpenStax · Adjusting entries" })).toBeVisible();

  fireEvent.click(screen.getByRole("button", { name: /Dự án thực hành/ }));
  expect(screen.getByRole("link", { name: "Tải dữ liệu CSV" })).toHaveAttribute("download", "du-an-ke-toan.csv");
  expect(screen.getByRole("heading", { name: "Các bước thực hiện" })).toBeVisible();
  expect(screen.getByText("CSV gốc để sao chép")).toBeVisible();
  expect(screen.getByText("Sản phẩm")).toBeVisible();
  expect(screen.getByText("Mở rộng")).toBeVisible();
});

test("all 17 science areas render a project, optional case studies and study skills", () => {
  setLang("en");
  expect(sciences).toHaveLength(17);
  for (const science of sciences) {
    const view = renderAt(`/en/khoa-hoc/${science.id}`, <ScienceFieldwork id={science.id} />);
    const hasCases = casesFor(science.id as Track).length > 0;
    const projectButton = screen.getByRole("button", { name: PROJECT });
    const skillsButton = screen.getByRole("button", { name: SKILLS });
    expect(projectButton).toHaveAttribute("aria-expanded", "false");
    expect(skillsButton).toHaveAttribute("aria-expanded", "false");
    if (hasCases) {
      expect(screen.getByRole("button", { name: CASES })).toBeVisible();
    } else {
      expect(screen.queryByRole("button", { name: CASES })).toBeNull();
    }

    fireEvent.click(projectButton);
    const region = screen.getByRole("region", { name: "Applied project" });
    const project = projectByTopic[science.id]!;
    expect(project).toBeDefined();
    const heading = within(region).getByRole("heading", { level: 3 });
    expect(heading).toBeVisible();
    const words = project.question[1].replace(/\$[^$]*\$/g, " ").replace(/\s+/g, " ").trim().slice(0, 18);
    if (words) expect(heading.textContent).toContain(words);
    expect(within(region).getByRole("link", { name: "Download CSV data" })).toHaveAttribute("download", `du-an-${science.id}.csv`);
    expect(within(region).getAllByRole("row").length).toBeGreaterThanOrEqual(2);
    expect(within(region).getAllByLabelText(/^Your answer/)).toHaveLength(2);

    fireEvent.click(skillsButton);
    expect(screen.getByRole("heading", { name: "Retrieve before you look" })).toBeVisible();
    if (hasCases) {
      expect(screen.getByRole("heading", { name: "Tips for this area" })).toBeVisible();
    } else {
      expect(screen.queryByRole("heading", { name: "Tips for this area" })).toBeNull();
    }
    view.unmount();
  }
});

test("science home shows study skills and links to each quantitative track's tips", () => {
  setLang("en");
  renderAt("/en/khoa-hoc", <ScienceDesk path="/khoa-hoc" />);
  expect(screen.getByRole("heading", { name: "Study skills and effective learning methods" })).toBeVisible();
  expect(screen.getByRole("heading", { name: "Retrieve before you look" })).toBeVisible();
  const nav = screen.getByRole("navigation", { name: "Study tips by area" });
  expect(within(nav).getAllByRole("link")).toHaveLength(6);
  expect(within(nav).getByRole("link", { name: "Maths in accounting" })).toHaveAttribute("href", "/en/khoa-hoc/ke-toan?phan=ky-nang");
  expect(within(nav).getByRole("link", { name: "Maths in machine learning" })).toHaveAttribute("href", "/en/khoa-hoc/may-hoc?phan=ky-nang");
});

test("delivery project grades percent signs and the requested precision consistently", () => {
  setLang("vi");
  renderAt("/khoa-hoc/du-lieu?du-an=1", <ScienceFieldwork id="du-lieu" />);
  const [first, second] = projectByTopic["du-lieu"]!.checks;
  expect(matchesCheckpoint("80 %", first.value, first.tolerance, first)).toBe(true);
  expect(matchesCheckpoint("80%", 80)).toBe(false);
  expect(matchesCheckpoint("80%%", 80, undefined, first)).toBe(false);
  expect(formatValue(second.value, "en", second.tolerance, second.decimalPlaces)).toBe("66.67");
  const group = within(screen.getByRole("group", {name: "Kiểm tra 2"}));
  fireEvent.click(group.getByText("Xem lời giải"));
  expect(group.getByText("Đáp số:").closest("p")).toHaveTextContent("66,67 %");
  for (const [value, result] of [["66,662", "wrong"], ["0x50", "wrong"], ["66,67%", "right"], ["66.67", "right"]]) {
    fireEvent.change(group.getByRole("textbox"), {target: {value}});
    fireEvent.click(group.getByText("Kiểm tra"));
    expect(group.getByRole("status")).toHaveAttribute("data-state", result);
  }
});

test("case and project drafts survive switching sections without mixing answers", () => {
  setLang("en");
  renderAt("/en/khoa-hoc/du-lieu?case=khoa-du-lieu", <ScienceFieldwork id="du-lieu" />);
  fireEvent.change(screen.getByRole("textbox"), {target: {value: "8"}});
  fireEvent.click(screen.getByRole("button", {name: /Pool rates/}));
  expect(screen.getByRole("textbox")).toHaveValue("");
  fireEvent.change(screen.getByRole("textbox"), {target: {value: "84%"}});
  fireEvent.click(screen.getByRole("button", {name: /^Check$/}));
  expect(screen.getByRole("status")).toHaveAttribute("data-state", "right");
  fireEvent.click(screen.getByRole("button", {name: PROJECT}));
  fireEvent.change(screen.getAllByRole("textbox")[0]!, {target: {value: "80%"}});
  fireEvent.click(screen.getByRole("button", {name: CASES}));
  fireEvent.click(screen.getByRole("button", {name: /What does one row/}));
  expect(screen.getByRole("textbox")).toHaveValue("8");
  fireEvent.click(screen.getByRole("button", {name: PROJECT}));
  expect(screen.getAllByRole("textbox")[0]).toHaveValue("80%");
});
