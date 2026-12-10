// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { PhotoStudio } from "./PhotoStudio.tsx";

vi.mock("../ui/useLang.ts", () => ({ useLang: () => "en" }));
vi.mock("./photo.ts", async (importOriginal) => ({
  ...await importOriginal<typeof import("./photo.ts")>(),
  toCanvas: () => document.createElement("canvas"),
  renderCrop: () => null,
}));

const originalDevices = Object.getOwnPropertyDescriptor(navigator, "mediaDevices");
const originalHidden = Object.getOwnPropertyDescriptor(document, "hidden");
function media(torch = true) {
  const track = Object.assign(new EventTarget(), { stop: vi.fn(), getCapabilities: () => ({ torch }), applyConstraints: vi.fn(async (_constraints: MediaTrackConstraints) => {}) });
  const stream = { getTracks: () => [track], getVideoTracks: () => [track] } as unknown as MediaStream;
  return { track, stream };
}
function devices(getUserMedia: ReturnType<typeof vi.fn>) {
  Object.defineProperty(navigator, "mediaDevices", { configurable: true, value: {
    getUserMedia, enumerateDevices: vi.fn(async () => [{ kind: "videoinput" }, { kind: "videoinput" }]),
  } });
}
function studio() {
  return render(<PhotoStudio start={{ kind: "camera" }} onDone={vi.fn()} onClose={vi.fn()} />);
}
beforeEach(() => {
  Object.defineProperty(document, "hidden", { configurable: true, value: false });
  vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  if (originalDevices) Object.defineProperty(navigator, "mediaDevices", originalDevices);
  else Reflect.deleteProperty(navigator, "mediaDevices");
  if (originalHidden) Object.defineProperty(document, "hidden", originalHidden);
  else Reflect.deleteProperty(document, "hidden");
});
describe("camera lifecycle", () => {
  test("offers a saved picture when the API is absent", async () => {
    Object.defineProperty(navigator, "mediaDevices", { configurable: true, value: undefined });
    studio();
    expect(await screen.findByText("Choose a saved picture")).toBeTruthy();
  });
  test("handles denied permission", async () => {
    devices(vi.fn().mockRejectedValue(new DOMException("denied", "NotAllowedError")));
    studio();
    expect(await screen.findByText(/Camera access was refused/)).toBeTruthy();
  });
  test("switches facing mode, stops the old stream and releases the new one on close", async () => {
    const rear = media(), front = media(false);
    const get = vi.fn().mockResolvedValueOnce(rear.stream).mockResolvedValueOnce(front.stream);
    devices(get);
    const view = studio();
    fireEvent.click(await screen.findByRole("button", { name: "Switch" }));
    await waitFor(() => expect(get).toHaveBeenCalledTimes(2));
    expect(get.mock.calls[1]?.[0].video.facingMode.ideal).toBe("user");
    expect(rear.track.stop).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("button", { name: "Light" })).toBeNull());
    view.unmount();
    expect(front.track.stop).toHaveBeenCalledTimes(1);
  });
  test("applies torch constraints and ignores stale completion after switching", async () => {
    const rear = media(), front = media();
    let resolve!: () => void;
    rear.track.applyConstraints.mockImplementation(() => new Promise<void>(r => { resolve = r; }));
    devices(vi.fn().mockResolvedValueOnce(rear.stream).mockResolvedValueOnce(front.stream));
    studio();
    fireEvent.click(await screen.findByRole("button", { name: "Light" }));
    await waitFor(() => expect(rear.track.applyConstraints).toHaveBeenCalledWith({ advanced: [{ torch: true }] }));
    fireEvent.click(await screen.findByRole("button", { name: "Switch" }));
    await act(async () => { resolve(); });
    expect((await screen.findByRole("button", { name: "Light" })).getAttribute("aria-pressed")).toBe("false");
  });
  test("toggles torch on and off", async () => {
    const rear = media();
    devices(vi.fn().mockResolvedValue(rear.stream));
    studio();
    const light = await screen.findByRole("button", { name: "Light" });
    fireEvent.click(light);
    await waitFor(() => expect(light.getAttribute("aria-pressed")).toBe("true"));
    fireEvent.click(light);
    await waitFor(() => expect(light.getAttribute("aria-pressed")).toBe("false"));
    expect(rear.track.applyConstraints).toHaveBeenLastCalledWith({ advanced: [{ torch: false }] });
  });
  test("cancels pending capture on unmount", async () => {
    const rear = media();
    devices(vi.fn().mockResolvedValue(rear.stream));
    const view = studio();
    await screen.findByRole("button", { name: "Light" });
    const video = screen.getByLabelText("Camera viewfinder");
    Object.defineProperties(video, { videoWidth: { value: 640 }, videoHeight: { value: 480 } });
    fireEvent.loadedData(video);
    vi.useFakeTimers();
    try {
      fireEvent.click(screen.getByRole("button", { name: "Take photo" }));
      expect((screen.getByRole("button", { name: "Take photo" }) as HTMLButtonElement).disabled).toBe(true);
      view.unmount();
      expect(vi.getTimerCount()).toBe(0);
      expect(rear.track.stop).toHaveBeenCalledTimes(1);
    } finally { vi.useRealTimers(); }
  });
  test("stops a stream returned after unmount", async () => {
    const late = media();
    let resolve!: (stream: MediaStream) => void;
    const get = vi.fn(() => new Promise<MediaStream>(r => { resolve = r; }));
    devices(get);
    const view = studio();
    await waitFor(() => expect(get).toHaveBeenCalled());
    view.unmount();
    await act(async () => { resolve(late.stream); });
    expect(late.track.stop).toHaveBeenCalledTimes(1);
  });
  test("reports torch failure without changing the pressed state", async () => {
    const rear = media();
    rear.track.applyConstraints.mockRejectedValueOnce(new Error("unsupported"));
    devices(vi.fn().mockResolvedValue(rear.stream));
    studio();
    const light = await screen.findByRole("button", { name: "Light" });
    fireEvent.click(light);
    expect(await screen.findByText("Could not change the camera light.")).toBeTruthy();
    expect(light.getAttribute("aria-pressed")).toBe("false");
  });
  test("releases interrupted camera and offers the library", async () => {
    const rear = media();
    devices(vi.fn().mockResolvedValue(rear.stream));
    studio();
    await screen.findByRole("button", { name: "Light" });
    act(() => { rear.track.dispatchEvent(new Event("ended")); });
    expect(await screen.findByText("Choose a saved picture")).toBeTruthy();
    expect(rear.track.stop).toHaveBeenCalledTimes(1);
  });
  test("reopens camera after returning to the page", async () => {
    const rear = media(), resumed = media();
    const get = vi.fn().mockResolvedValueOnce(rear.stream).mockResolvedValueOnce(resumed.stream);
    devices(get);
    const view = studio();
    await screen.findByRole("button", { name: "Light" });
    Object.defineProperty(document, "hidden", { configurable: true, value: true });
    fireEvent(document, new Event("visibilitychange"));
    await waitFor(() => expect(rear.track.stop).toHaveBeenCalledTimes(1));
    Object.defineProperty(document, "hidden", { configurable: true, value: false });
    fireEvent(document, new Event("visibilitychange"));
    await screen.findByRole("button", { name: "Light" });
    expect(get).toHaveBeenCalledTimes(2);
    view.unmount();
    expect(resumed.track.stop).toHaveBeenCalledTimes(1);
  });
  test("releases camera when the page is hidden", async () => {
    const rear = media();
    devices(vi.fn().mockResolvedValue(rear.stream));
    studio();
    await screen.findByRole("button", { name: "Light" });
    Object.defineProperty(document, "hidden", { configurable: true, value: true });
    fireEvent(document, new Event("visibilitychange"));
    await waitFor(() => expect(rear.track.stop).toHaveBeenCalledTimes(1));
  });
  test("releases camera after taking a photo", async () => {
    const rear = media();
    devices(vi.fn().mockResolvedValue(rear.stream));
    studio();
    const video = await screen.findByLabelText("Camera viewfinder");
    await screen.findByRole("button", { name: "Light" });
    Object.defineProperties(video, { videoWidth: { value: 640 }, videoHeight: { value: 480 } });
    fireEvent.loadedData(video);
    fireEvent.click(screen.getByRole("button", { name: "Take photo" }));
    await waitFor(() => expect(rear.track.stop).toHaveBeenCalledTimes(1));
  });
});
