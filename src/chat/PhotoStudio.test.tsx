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
  const track = { stop: vi.fn(), getCapabilities: () => ({ torch }), applyConstraints: vi.fn(async (_constraints: MediaTrackConstraints) => {}) };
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
  test.each(["visibility", "retry"])("recovers after permission is granted (%s)", async (way) => {
    const rear = media();
    const get = vi.fn().mockRejectedValueOnce(new DOMException("denied", "NotAllowedError")).mockResolvedValueOnce(rear.stream);
    devices(get);
    const view = studio();
    await screen.findByText(/Camera access was refused/);
    if (way === "visibility") {
      for (const hidden of [true, false]) {
        Object.defineProperty(document, "hidden", { configurable: true, value: hidden });
        fireEvent(document, new Event("visibilitychange"));
      }
    } else {
      fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    }
    await waitFor(() => expect(get).toHaveBeenCalledTimes(2));
    const video = await screen.findByLabelText<HTMLVideoElement>("Camera viewfinder");
    await waitFor(() => expect(video.srcObject).toBe(rear.stream));
    expect(screen.queryByText(/Camera access was refused/)).toBeNull();
    fireEvent.loadedData(video);
    expect(screen.getByRole("button", { name: "Take photo" })).toBeEnabled();
    expect(rear.track.stop).not.toHaveBeenCalled();
    view.unmount();
    expect(video.srcObject).toBeNull();
    expect(rear.track.stop).toHaveBeenCalledTimes(1);
  });
  test("releases the stream if the viewfinder cannot play it", async () => {
    const rear = media();
    devices(vi.fn().mockResolvedValue(rear.stream));
    vi.mocked(HTMLMediaElement.prototype.play).mockRejectedValueOnce(new DOMException("failed", "NotSupportedError"));
    const view = studio();
    await screen.findByText(/camera could not start/i);
    expect(screen.queryByLabelText("Camera viewfinder")).toBeNull();
    expect(rear.track.stop).toHaveBeenCalledTimes(1);
    view.unmount();
    expect(rear.track.stop).toHaveBeenCalledTimes(1);
  });
  test("detaches a failed preview immediately and ignores its late rejection after Retry", async () => {
    const first = media(), next = media();
    devices(vi.fn().mockResolvedValueOnce(first.stream).mockResolvedValueOnce(next.stream));
    let rejectPlay!: (reason: Error) => void;
    vi.mocked(HTMLMediaElement.prototype.play).mockImplementationOnce(
      () => new Promise<void>((_, reject) => { rejectPlay = reject; }),
    );
    const view = studio();
    const video = screen.getByLabelText<HTMLVideoElement>("Camera viewfinder");
    await waitFor(() => expect(video.srcObject).toBe(first.stream));
    act(() => {
      video.dispatchEvent(new Event("error"));
      expect(first.track.stop).toHaveBeenCalledTimes(1);
      expect(video.srcObject).toBeNull();
    });
    fireEvent.click(await screen.findByRole("button", { name: "Retry" }));
    const preview = await screen.findByLabelText<HTMLVideoElement>("Camera viewfinder");
    await waitFor(() => expect(preview.srcObject).toBe(next.stream));
    await act(async () => { rejectPlay(new Error("old preview")); });
    expect(screen.queryByText(/camera could not start/i)).toBeNull();
    expect(preview.srcObject).toBe(next.stream);
    expect(next.track.stop).not.toHaveBeenCalled();
    view.unmount();
    expect(first.track.stop).toHaveBeenCalledTimes(1);
    expect(next.track.stop).toHaveBeenCalledTimes(1);
  });
  test("discards a late stream after resuming the page without replacing the live preview", async () => {
    const stale = media(), current = media();
    let resolve!: (stream: MediaStream) => void;
    const get = vi.fn().mockImplementationOnce(() => new Promise<MediaStream>(done => { resolve = done; })).mockResolvedValueOnce(current.stream);
    devices(get);
    const view = studio();
    await waitFor(() => expect(get).toHaveBeenCalledTimes(1));
    fireEvent(window, new Event("pagehide"));
    fireEvent(window, new Event("pageshow"));
    const video = await screen.findByLabelText<HTMLVideoElement>("Camera viewfinder");
    await waitFor(() => expect(video.srcObject).toBe(current.stream));
    await act(async () => { resolve(stale.stream); });
    expect(stale.track.stop).toHaveBeenCalledTimes(1);
    expect(video.srcObject).toBe(current.stream);
    expect(current.track.stop).not.toHaveBeenCalled();
    view.unmount();
    expect(current.track.stop).toHaveBeenCalledTimes(1);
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
