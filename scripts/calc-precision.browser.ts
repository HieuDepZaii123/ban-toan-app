/** Run against the dev server: npx tsx scripts/calc-precision.browser.ts */
import assert from "node:assert/strict";
import { chromium } from "playwright";
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`${process.env.CALC_TEST_URL ?? "http://localhost:3002"}/may-tinh`);
  const input = page.getByPlaceholder("2+3*4");
  // Recognition rounds this value to 1/3, although they are not equal.
  await input.fill("1/3+0.000000000001");
  await input.press("Enter");
  await page.locator(".calc-exact").waitFor();
  assert.match(await page.locator(".calc-exact").innerText(), /gần đúng|Approximate/);
  assert.match(await page.locator(".calc-exact").innerText(), /≈/);
  console.log("approximate recognition UI regression passed");
} finally {
  await browser.close();
}
