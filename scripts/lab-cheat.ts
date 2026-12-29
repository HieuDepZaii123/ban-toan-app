/**
 * Không ăn gian tiến độ thử thách: mở lab rồi bấm "Kiểm tra" ngay, ở trạng thái mặc định hoặc ngay sau khi chọn đề,
 * thì bộ đếm "đã giải" phải vẫn bằng 0. Tự mở bản build bằng vite preview nếu không có BASE_URL.
 * Chạy: npm run build && tsx scripts/lab-cheat.ts
 */
import { spawn, type ChildProcess } from "node:child_process";
import { chromium } from "playwright";
import { allLabSpecs } from "../src/content/labSpecs.ts";

const BASE = process.env.BASE_URL ?? process.env.BASE ?? "http://127.0.0.1:43993";
let server: ChildProcess | undefined;
async function ready() {
  try { return (await fetch(BASE)).ok; } catch { return false; }
}
if (!(await ready())) {
  if (process.env.BASE_URL || process.env.BASE) throw new Error(`Unavailable server: ${BASE}`);
  server = spawn("npx", ["vite", "preview", "--port", "43993", "--strictPort"], { stdio: "ignore", detached: true });
  // Let Node reach the exit handler even while our detached preview is running.
  server.unref();
  process.on("exit", () => { if (server?.pid) { try { process.kill(-server.pid); } catch { /* already stopped */ } } });
  const deadline = Date.now() + 30000;
  while (!(await ready())) {
    if (Date.now() > deadline) throw new Error("Preview server failed to start");
    await new Promise(resolve => setTimeout(resolve, 200));
  }
}
const fails: string[] = [];
/** Bấm thẳng vào nút: thanh đầu trang dính có thể che nút khi trang tự cuộn. */
const tap = (el: Element): void => (el as HTMLElement).click();
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });

for (const [topic, spec] of Object.entries(allLabSpecs)) {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(`${BASE}/t/${topic}`, { waitUntil: "networkidle" });
  await page.locator(".challenge").waitFor({ timeout: 15000 });
  const count = async (): Promise<string> => (await page.locator(".challenge-count").innerText()).trim();
  const total = spec.challenges.length;
  const none = `0/${total}`;

  const press = async (): Promise<void> => {
    const opt = page.locator(".challenge-guess .chips button").first();
    if (await opt.count()) await opt.evaluate(tap);
    const button = page.locator(".challenge-actions button.play").first();
    if (!(await button.isDisabled())) await button.evaluate(tap);
    await page.waitForTimeout(80);
  };

  // 1. Bấm Kiểm tra ngay khi mở trang, chưa đặt đề.
  await press();
  if ((await count()) !== none) fails.push(`${topic}: bấm Kiểm tra ngay khi mở trang đã được tính`);

  // 2. Chọn từng đề rồi bấm Kiểm tra mà chưa làm gì.
  const chips = page.locator('.challenge [role=group] button');
  const n = Math.min(await chips.count(), total);
  for (let i = 0; i < n; i += 1) {
    await chips.nth(i).evaluate(tap);
    await press();
    if ((await count()) !== none) fails.push(`${topic}: đề ${i + 1} được tính khi chưa làm gì`);
  }

  // 3. Hoàn tác phải dùng được ngay sau khi kéo, không phải chờ bộ trễ ghi lịch sử (thử trên trang mới, chưa có lịch sử).
  const fresh = await context.newPage();
  await fresh.goto(`${BASE}/t/${topic}`, { waitUntil: "networkidle" });
  await fresh.locator(".stage[data-scene]").waitFor({ timeout: 15000 });
  const slider = fresh.locator(".stage[data-scene] input[type=range]").first();
  if (await slider.count()) {
    await slider.focus();
    const before = await slider.inputValue();
    await fresh.keyboard.press("ArrowRight");
    // Thanh trượt đang ở mút phải thì ArrowRight không đổi gì: đi ngược lại.
    if ((await slider.inputValue()) === before) await fresh.keyboard.press("ArrowLeft");
    const undo = fresh.locator(".lab-tools").getByRole("button", { name: /^(Hoàn tác|Undo)$/ });
    if ((await slider.inputValue()) === before) fails.push(`${topic}: thanh trượt không thay đổi`);
    if (await undo.isDisabled()) {
      fails.push(`${topic}: nút Hoàn tác còn bị khóa ngay sau khi kéo thanh trượt`);
    } else {
      await undo.evaluate(tap);
      if ((await slider.inputValue()) !== before) fails.push(`${topic}: Hoàn tác không khôi phục giá trị ban đầu`);
    }
  }
  await context.close();
}
await browser.close();

if (fails.length) {
  console.error(fails.join("\n"));
  console.error(`lab-cheat: ${fails.length} lỗi`);
  process.exit(1);
}
console.log(`lab-cheat ok: ${Object.keys(allLabSpecs).length} lab, không đề nào tự đạt`);
