// Synthetic camera device; real Chromium MediaStreamTrack objects.
import assert from "node:assert/strict";
import { chromium } from "playwright";
const origin = process.env.CAMERA_E2E_URL || "http://127.0.0.1:43123";
const browser = await chromium.launch({ args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"] });
try {
  const context = await browser.newContext({ viewport: { width:390,height:844 }, permissions:["camera"] });
  const page = await context.newPage();
  await page.addInitScript(() => {
    window.__cameraSmokeStreams = [];
    const devices = navigator.mediaDevices;
    if (!devices) return;
    const original = devices.getUserMedia.bind(devices);
    devices.getUserMedia = async constraints => {
      const stream = await original(constraints);
      window.__cameraSmokeStreams.push(stream);
      return stream;
    };
  });
  await page.goto(origin);
  await page.locator(".chat-fab").click();
  const panel = page.locator(".chat-panel");
  const studio = page.locator(".studio");
  const open = () => panel.getByRole("button", { name:/Chụp ảnh|Take photo/ }).click();
  const shutter = studio.getByRole("button", { name:/^(Chụp|Take photo)$/ });
  const ready = async () => {
    await shutter.waitFor({ state:"visible" });
    await page.waitForFunction(() => {
      const video = document.querySelector(".studio video");
      return video?.videoWidth > 0 && !document.querySelector(".studio-shutter")?.disabled;
    });
  };
  const ended = index => page.waitForFunction(i => {
    const stream = window.__cameraSmokeStreams[i];
    return !!stream && stream.getTracks().length > 0 && stream.getTracks().every(track => track.readyState === "ended");
  },index);
  await open();
  await ready();
  await shutter.click();
  await ended(0);
  await studio.getByRole("button",{ name:/Chụp lại|Retake/ }).click();
  await ready();
  await studio.getByRole("button",{ name:/^(Đóng|Close)$/ }).click();
  await ended(1);
  await studio.waitFor({state:"detached"});
  await open();
  await ready();
  const stoppedOnHide = await page.evaluate(() => {
    const latest = window.__cameraSmokeStreams.at(-1);
    window.dispatchEvent(new Event("pagehide"));
    return latest.getTracks().every(track => track.readyState === "ended");
  });
  assert.equal(stoppedOnHide,true,"pagehide must stop browser tracks synchronously");
  await page.evaluate(() => window.dispatchEvent(new Event("pageshow")));
  await ready();
  await studio.getByRole("button",{ name:/^(Đóng|Close)$/ }).click();
  await ended(3);
  console.log("Camera smoke passed: capture, retake, close, pagehide and resume (Chromium synthetic camera).");
} finally { await browser.close(); }
