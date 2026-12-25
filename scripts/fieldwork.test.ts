/**
 * Khoa học thực hành: cấu trúc tình huống, dự án, kỹ năng học và chạy thử toàn bộ mã.
 * Chạy: tsx scripts/fieldwork.test.ts
 */
import { execFileSync } from "node:child_process";
import { sciences } from "../src/science/catalog.ts";
import {
  caseEntries,
  caseStudies,
  casesFor,
  entries,
  findCase,
  levels,
  projectByTopic,
  projectFor,
  projectTopics,
  sources,
  studySkills,
  trackTitles,
  tracks,
  type CaseStudy,
  type Checkpoint,
  type Pair,
  type Project,
  type Source,
} from "../src/science/fieldwork/index.ts";
import { projectIndex } from "../src/science/fieldwork/projectIndex.ts";

const fails: string[] = [];
function check(cond: boolean, message: string): void {
  if (!cond) fails.push(message);
}

const placeholders = /^(?:todo|tbd|\.\.\.|…|-+)$/i;
function isText(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0 && !placeholders.test(value.trim());
}
function checkPair(where: string, pair: Pair): void {
  check(Array.isArray(pair) && pair.length === 2, `${where}: cần cặp [vi, en]`);
  if (!Array.isArray(pair)) return;
  check(isText(pair[0]), `${where}: thiếu bản tiếng Việt`);
  check(isText(pair[1]), `${where}: thiếu bản tiếng Anh`);
}
function checkSources(where: string, ids: readonly Source[]): void {
  check(Array.isArray(ids) && ids.length > 0, `${where}: thiếu nguồn`);
  if (!Array.isArray(ids)) return;
  for (const id of ids) check(Object.hasOwn(sources, id), `${where}: nguồn lạ ${String(id)}`);
}
function checkCheckpoint(where: string, item: Checkpoint): void {
  checkPair(`${where} · prompt`, item.prompt);
  checkPair(`${where} · unit`, item.unit);
  checkPair(`${where} · hint`, item.hint);
  check(Number.isFinite(item.value), `${where}: giá trị không hữu hạn`);
  check(item.tolerance === undefined || (Number.isFinite(item.tolerance) && item.tolerance > 0), `${where}: dung sai không hợp lệ`);
  check(Array.isArray(item.steps) && item.steps.length >= 1, `${where}: thiếu các bước giải`);
  if (Array.isArray(item.steps)) {
    item.steps.forEach((step, index) => checkPair(`${where} · bước ${index + 1}`, step));
  }
}

// 1. Mọi mảng Khoa học đều có dự án; mọi mục trong bảng dự án đều là mảng thật.
const scienceIds = new Set(sciences.map((science) => science.id));
check(sciences.length === 17, `cần 17 mảng Khoa học, đang có ${sciences.length}`);
for (const id of scienceIds) check(projectByTopic[id] !== undefined, `thiếu dự án cho ${id}`);
for (const id of projectTopics) check(scienceIds.has(id), `dự án thừa cho mảng lạ ${id}`);
check(projectTopics.length === sciences.length, "số dự án khác số mảng Khoa học");

// Chỉ mục tra cứu phải khớp dự án đầy đủ nhưng không kéo CSV/mã nguồn vào gói tìm kiếm.
check(projectIndex.length === projectTopics.length, `chỉ mục tìm kiếm có ${projectIndex.length} dự án, cần ${projectTopics.length}`);
const indexed = new Set<string>();
for (const item of projectIndex) {
  check(!indexed.has(item.topic), `trùng dự án trong chỉ mục tìm kiếm: ${item.topic}`);
  indexed.add(item.topic);
  checkPair(`chỉ mục ${item.topic} · tiêu đề`, item.title);
  check(isText(item.tags), `chỉ mục ${item.topic}: thiếu từ khóa`);
  const project = projectByTopic[item.topic];
  check(project !== undefined, `chỉ mục ${item.topic}: không có dự án tương ứng`);
  if (project) {
    const flat = (text: string) => text.toLowerCase().replace(/[$?\s]/g, "");
    check(
      flat(project.question[0]).includes(flat(item.title[0])) && flat(project.question[1]).includes(flat(item.title[1])),
      `chỉ mục ${item.topic}: tiêu đề không khớp dự án`,
    );
  }
}

for (const id of projectTopics) {
  const project = projectFor(id) as Project | undefined;
  if (!project) continue;
  checkPair(`${id} · câu hỏi`, project.question);
  checkPair(`${id} · bối cảnh`, project.context);
  checkPair(`${id} · sản phẩm`, project.product);
  checkPair(`${id} · mở rộng`, project.extend);
  check(typeof project.python === "string" && project.python.trim().length > 20, `${id}: thiếu mã đối chiếu Python`);
  check(Array.isArray(project.tasks) && project.tasks.length === 3, `${id}: cần đúng 3 bước dự án`);
  if (Array.isArray(project.tasks)) project.tasks.forEach((task, index) => checkPair(`${id} · bước ${index + 1}`, task));
  check(Array.isArray(project.checks) && project.checks.length === 2, `${id}: cần đúng 2 câu kiểm tra`);
  if (Array.isArray(project.checks)) project.checks.forEach((item, index) => checkCheckpoint(`${id} · kiểm tra ${index + 1}`, item));
  checkSources(`${id} · dự án`, project.sources);
  const lines = project.csv.trim().split(/\r?\n/);
  check(lines.length >= 2, `${id}: CSV cần dòng tiêu đề và ít nhất một dòng dữ liệu`);
  const header = lines[0]!.split(",").map((cell) => cell.trim());
  check(header.length === project.headers.length, `${id}: CSV có ${header.length} cột nhưng khai báo ${project.headers.length} tiêu đề`);
  check(header.every((cell) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(cell)), `${id}: tên cột CSV không hợp lệ cho DictReader`);
  project.headers.forEach((headerPair, index) => checkPair(`${id} · tiêu đề ${index + 1}`, headerPair));
  check(new Set(header).size === header.length, `${id}: tên cột CSV bị trùng`);
  lines.slice(1).forEach((line, index) => {
    check(line.split(",").length === header.length, `${id}: dòng ${index + 2} không đủ ${header.length} cột`);
  });
}

// 2. Sáu mảng định lượng: mỗi mảng 6 tình huống, đủ ba mức, mỗi tình huống có bài học.
check(tracks.length === 6, "cần 6 mảng có tình huống chuyên sâu");
for (const track of tracks) {
  check(Object.hasOwn(trackTitles, track), `${track}: thiếu tên hiển thị`);
  checkPair(`${track} · tên`, trackTitles[track]);
  const cases = casesFor(track);
  check(cases.length === 6, `${track}: cần 6 tình huống, đang có ${cases.length}`);
  for (const level of ["basic", "exam", "adv"] as const) {
    check(cases.filter(({ entry }) => entry.level === level).length === 2, `${track}: mức ${level} cần đúng 2 tình huống`);
  }
}
check(entries.length === 36, `cần 36 tình huống, đang có ${entries.length}`);
check(Object.keys(caseStudies).length === entries.length, "số bài tình huống khác số mục chỉ mục");
check(caseEntries.length === entries.length, "lỗi gắn chỉ mục với bài tình huống");

const entryIds = new Set<string>();
for (const entry of entries) {
  check(!entryIds.has(entry.id), `trùng mã tình huống ${entry.id}`);
  entryIds.add(entry.id);
  check((tracks as readonly string[]).includes(entry.topic), `${entry.id}: mảng lạ ${entry.topic}`);
  check(Object.hasOwn(levels, entry.level), `${entry.id}: mức lạ ${entry.level}`);
  checkPair(`${entry.id} · tiêu đề`, entry.title);
  check(typeof entry.keywords === "string" && entry.keywords.trim().length > 0, `${entry.id}: thiếu từ khóa tra cứu`);
  const found = findCase(entry.id);
  check(found?.entry === entry, `${entry.id}: findCase không trả đúng mục`);
  const study: CaseStudy | undefined = caseStudies[entry.id];
  check(study !== undefined, `${entry.id}: thiếu nội dung tình huống`);
  if (!study) continue;
  checkPair(`${entry.id} · ý chính`, study.principle);
  checkPair(`${entry.id} · quy tắc`, study.rule);
  checkPair(`${entry.id} · ví dụ`, study.example);
  checkPair(`${entry.id} · cạm bẫy`, study.trap);
  checkCheckpoint(`${entry.id} · tự kiểm tra`, study.practice);
  checkSources(`${entry.id} · tình huống`, study.sources);
  if (study.code) {
    check(isText(study.code.filename), `${entry.id}: thiếu tên tệp ví dụ`);
    check(isText(study.code.expected), `${entry.id}: thiếu kết quả mong đợi`);
    check(typeof study.code.body === "string" && study.code.body.trim().length > 10, `${entry.id}: mã ví dụ rỗng`);
  }
}

// 3. Kỹ năng học: có phương pháp, mẫu buổi/tuần và mẹo cho đủ 6 mảng.
checkPair("kỹ năng học · tiêu đề", studySkills.title);
checkPair("kỹ năng học · mở đầu", studySkills.intro);
checkPair("kỹ năng học · giới hạn", studySkills.limits);
check(studySkills.methods.length >= 4, `cần ít nhất 4 phương pháp học, đang có ${studySkills.methods.length}`);
const methodIds = new Set<string>();
for (const method of studySkills.methods) {
  check(!methodIds.has(method.id), `trùng mã phương pháp ${method.id}`);
  methodIds.add(method.id);
  checkPair(`${method.id} · tiêu đề`, method.title);
  checkPair(`${method.id} · lý do`, method.why);
  checkPair(`${method.id} · bằng chứng`, method.evidence);
  check(method.how.length >= 2, `${method.id}: cần ít nhất 2 bước làm`);
  method.how.forEach((step, index) => checkPair(`${method.id} · bước ${index + 1}`, step));
  checkSources(`${method.id} · nguồn`, method.sources);
}
for (const block of [studySkills.session, studySkills.week]) {
  checkPair("mẫu học · tiêu đề", block.title);
  checkPair("mẫu học · mở đầu", block.intro);
  check(block.steps.length >= 3, "mẫu học cần ít nhất 3 bước");
  block.steps.forEach((step, index) => checkPair(`mẫu học · bước ${index + 1}`, step));
}
for (const track of tracks) {
  const tips = studySkills.tracks[track];
  check(tips !== undefined, `thiếu mẹo học cho ${track}`);
  if (!tips) continue;
  checkPair(`${track} · nên làm`, tips.do);
  checkPair(`${track} · nên tránh`, tips.avoid);
  checkPair(`${track} · tự hỏi`, tips.check);
}

if (fails.length > 0) {
  console.error(fails.slice(0, 60).join("\n"));
  if (fails.length > 60) console.error(`… và ${fails.length - 60} lỗi nữa`);
  process.exit(1);
}

const payload = {
  projects: projectTopics.map((id) => {
    const project = projectByTopic[id]!;
    return { id, csv: project.csv, python: project.python, checks: project.checks.map(({ value, tolerance }) => ({ value, tolerance })) };
  }),
  cases: entries.flatMap((entry) => {
    const code = caseStudies[entry.id]?.code;
    return code ? [{ id: entry.id, filename: code.filename, body: code.body, expected: code.expected }] : [];
  }),
};

execFileSync(process.platform === "win32" ? "python" : "python3", ["scripts/fieldwork_check.py"], {
  input: JSON.stringify(payload),
  stdio: ["pipe", "inherit", "inherit"],
});
console.log(`fieldwork ok: ${projectTopics.length} dự án, ${entries.length} tình huống, ${payload.cases.length} ví dụ mã`);
