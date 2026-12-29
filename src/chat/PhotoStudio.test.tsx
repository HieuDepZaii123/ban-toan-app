// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { PhotoStudio } from "./PhotoStudio.tsx";
import { fileToCanvas } from "./photo.ts";

vi.mock("../ui/useLang.ts", () => ({ useLang: () => "en" }));
vi.mock("./photo.ts", async (importOriginal) => ({
  ...await importOriginal<typeof import("./photo.ts")>(),
  toCanvas: () => document.createElement("canvas"),
  renderCrop: () => ({ toDataURL: () => "data:image/jpeg;base64,AQ==" }),
  exportPhoto: () => "data:image/jpeg;base64,AQ==",
  fileToCanvas: vi.fn(),
}));

const originalDevices = Object.getOwnPropertyDescriptor(navigator, "mediaDevices");
const originalHidden = Object.getOwnPropertyDescriptor(document, "hidden");
function media(torch = true, settings: MediaTrackSettings & { torch?: boolean } = {}) {
  const track = Object.assign(new EventTarget(), {
    stop: vi.fn(), getCapabilities: () => ({ torch }), getSettings: () => settings,
    applyConstraints: vi.fn(async (_constraints: MediaTrackConstraints) => {}),
  });
  const stream = { getTracks: () => [track], getVideoTracks: () => [track] } as unknown as MediaStream;
  return { track, stream };
}
function devices(getUserMedia: ReturnType<typeof vi.fn>) {
  Object.defineProperty(navigator, "mediaDevices", { configurable: true, value: {
    getUserMedia, enumerateDevices: vi.fn(async () => [
      { kind: "videoinput", deviceId: "rear" }, { kind: "audioinput" }, { kind: "videoinput", deviceId: "front" },
    ]),
  } });
}
function studio(onDone = vi.fn()) {
  const view = render(<PhotoStudio start={{ kind: "camera" }} onDone={onDone} onClose={() => view.unmount()} />);
  return view;
}
function chooseFile() {
  const input = document.querySelector("input[type=file]")!;
  fireEvent.change(input, { target: { files: [new File(["?"], "photo.jpg", { type: "image/jpeg" })] } });
}
async function takePhoto() {
  const video = await screen.findByLabelText<HTMLVideoElement>("Camera viewfinder");
  await waitFor(() => expect(video.srcObject).toBeTruthy());
  Object.defineProperties(video, { videoWidth: { value: 640 }, videoHeight: { value: 480 } });
  fireEvent.loadedData(video);
  fireEvent.click(screen.getByRole("button", { name: "Take photo" }));
  await screen.findByText("Crop");
  return video;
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
  test.each(["NotAllowedError", "SecurityError"])("handles denied permission (%s)", async (name) => {
    devices(vi.fn().mockRejectedValue(new DOMException("denied", name)));
    studio();
    expect(await screen.findByRole("alert")).toHaveTextContent(/Camera access was refused/);
    expect(screen.getByRole("button", { name: "Retry" })).toHaveFocus();
    expect(screen.getByRole("button", { name: "Choose a saved picture" })).toBeEnabled();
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
  test("disconnecting releases every track and offers a new request", async () => {
    const first = media(), next = media();
    const other = media();
    Object.assign(first.stream, { getTracks: () => [first.track, other.track] });
    devices(vi.fn().mockResolvedValueOnce(first.stream).mockResolvedValueOnce(next.stream));
    studio();
    await screen.findByRole("button", { name: "Light" });
    act(() => { first.track.dispatchEvent(new Event("ended")); });
    expect(await screen.findByRole("alert")).toHaveTextContent("camera disconnected");
    expect(first.track.stop).toHaveBeenCalledTimes(1);
    expect(other.track.stop).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    const video = await screen.findByLabelText<HTMLVideoElement>("Camera viewfinder");
    await waitFor(() => expect(video.srcObject).toBe(next.stream));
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
  test("switches rear to front and back, stopping the previous stream each time", async () => {
    const rear = media(), front = media(false), again = media();
    const get = vi.fn().mockResolvedValueOnce(rear.stream).mockResolvedValueOnce(front.stream).mockResolvedValueOnce(again.stream);
    devices(get);
    const view = studio();
    fireEvent.click(await screen.findByRole("button", { name: "Switch" }));
    await waitFor(() => expect(get).toHaveBeenCalledTimes(2));
    expect(get.mock.calls[1]?.[0].video.facingMode.ideal).toBe("user");
    expect(rear.track.stop).toHaveBeenCalledTimes(1);
    const back = await screen.findByRole("button", { name: "Switch" });
    expect(screen.queryByRole("button", { name: "Light" })).toBeNull();
    fireEvent.click(back);
    await screen.findByRole("button", { name: "Light" });
    expect(get.mock.calls[2]?.[0].video.facingMode.ideal).toBe("environment");
    expect(front.track.stop).toHaveBeenCalledTimes(1);
    view.unmount();
    expect(again.track.stop).toHaveBeenCalledTimes(1);
  });
  test("switches twice from the actual lens, even if the browser opened the front camera first", async () => {
    const front = media(false, { facingMode: "user", deviceId: "front" });
    const rear = media(true, { facingMode: "environment", deviceId: "rear" });
    const again = media(false, { facingMode: "user", deviceId: "front" });
    const get = vi.fn().mockResolvedValueOnce(front.stream).mockResolvedValueOnce(rear.stream).mockResolvedValueOnce(again.stream);
    devices(get);
    studio();
    const switchButton = await screen.findByRole("button", { name: "Switch" });
    expect(screen.getByLabelText("Camera viewfinder")).toHaveClass("is-mirror");
    fireEvent.click(switchButton);
    await screen.findByRole("button", { name: "Light" });
    expect(get.mock.calls[1]?.[0].video.facingMode.ideal).toBe("environment");
    expect(front.track.stop).toHaveBeenCalledTimes(1);
    expect(screen.getByLabelText("Camera viewfinder")).not.toHaveClass("is-mirror");
    fireEvent.click(await screen.findByRole("button", { name: "Switch" }));
    await screen.findByRole("button", { name: "Switch" });
    expect(get.mock.calls[2]?.[0].video.facingMode.ideal).toBe("user");
    expect(rear.track.stop).toHaveBeenCalledTimes(1);
    expect(screen.getByLabelText("Camera viewfinder")).toHaveClass("is-mirror");
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(again.track.stop).toHaveBeenCalledTimes(1);
  });
  test("asks for a different webcam and does not mirror an unchanged device", async () => {
    const rear = media(false, { deviceId: "rear" }), same = media(false, { deviceId: "rear" });
    const get = vi.fn().mockResolvedValueOnce(rear.stream).mockResolvedValueOnce(same.stream);
    devices(get);
    studio();
    fireEvent.click(await screen.findByRole("button", { name: "Switch" }));
    await screen.findByText(/still facing the same way/);
    expect(get.mock.calls[1]?.[0].video.deviceId.ideal).toBe("front");
    expect(screen.getByLabelText("Camera viewfinder")).not.toHaveClass("is-mirror");
    expect(same.track.stop).not.toHaveBeenCalled();
  });
  test("a missing capabilities API leaves a usable camera without light controls", async () => {
    const rear = media();
    rear.track.getCapabilities = () => { throw new Error("unavailable"); };
    devices(vi.fn().mockResolvedValue(rear.stream));
    studio();
    await screen.findByRole("button", { name: "Switch" });
    expect(screen.queryByRole("button", { name: "Light" })).toBeNull();
    fireEvent.loadedData(screen.getByLabelText("Camera viewfinder"));
    expect(screen.getByRole("button", { name: "Take photo" })).toBeEnabled();
  });
  test.each(["rejected", "ignored"])("reports when a torch request is %s and supports another try", async (result) => {
    const settings = { torch: false };
    const rear = media(true, settings);
    if (result === "rejected") rear.track.applyConstraints.mockRejectedValueOnce(new Error("busy"));
    devices(vi.fn().mockResolvedValue(rear.stream));
    studio();
    const light = await screen.findByRole("button", { name: "Light" });
    fireEvent.click(light);
    expect(await screen.findByRole("alert")).toHaveTextContent("Could not change the light");
    expect(light).toHaveAttribute("aria-pressed", "false");
    expect(light).toBeEnabled();
    rear.track.applyConstraints.mockImplementationOnce(async () => { settings.torch = true; });
    fireEvent.click(light);
    await waitFor(() => expect(light).toHaveAttribute("aria-pressed", "true"));
    expect(screen.queryByRole("alert")).toBeNull();
  });
  test("applies torch constraints and ignores stale completion after switching", async () => {
    const rear = media(), front = media();
    let resolve!: () => void;
    rear.track.applyConstraints.mockImplementation(() => new Promise<void>(r => { resolve = r; }));
    devices(vi.fn().mockResolvedValueOnce(rear.stream).mockResolvedValueOnce(front.stream));
    studio();
    const light = await screen.findByRole("button", { name: "Light" });
    fireEvent.click(light);
    expect(light).toBeDisabled();
    fireEvent.click(light);
    expect(rear.track.applyConstraints).toHaveBeenCalledTimes(1);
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
      expect(rear.track.stop).toHaveBeenCalledTimes(1);
      expect((video as HTMLVideoElement).srcObject).toBeNull();
      view.unmount();
      expect(vi.getTimerCount()).toBe(0);
      expect(rear.track.stop).toHaveBeenCalledTimes(1);
    } finally { vi.useRealTimers(); }
  });
  test("stops a stream returned after closing while permission is pending", async () => {
    const late = media();
    let resolve!: (stream: MediaStream) => void;
    const get = vi.fn(() => new Promise<MediaStream>(r => { resolve = r; }));
    devices(get);
    studio();
    await waitFor(() => expect(get).toHaveBeenCalled());
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    await act(async () => { resolve(late.stream); });
    expect(late.track.stop).toHaveBeenCalledTimes(1);
  });
  test("stops synchronously on pagehide even when resume is batched", async () => {
    const rear = media(), fresh = media();
    devices(vi.fn().mockResolvedValueOnce(rear.stream).mockResolvedValueOnce(fresh.stream));
    const view = studio();
    const first = await screen.findByLabelText<HTMLVideoElement>("Camera viewfinder");
    await waitFor(() => expect(first.srcObject).toBe(rear.stream));
    act(() => {
      window.dispatchEvent(new Event("pagehide"));
      expect(rear.track.stop).toHaveBeenCalledTimes(1);
      expect(first.srcObject).toBeNull();
      window.dispatchEvent(new Event("pageshow"));
    });
    await waitFor(() => expect(screen.getByLabelText<HTMLVideoElement>("Camera viewfinder").srcObject).toBe(fresh.stream));
    view.unmount();
    expect(rear.track.stop).toHaveBeenCalledTimes(1);
    expect(fresh.track.stop).toHaveBeenCalledTimes(1);
  });
  test("releases camera when the page is hidden", async () => {
    const rear = media();
    devices(vi.fn().mockResolvedValue(rear.stream));
    studio();
    await screen.findByRole("button", { name: "Light" });
    Object.defineProperty(document, "hidden", { configurable: true, value: true });
    act(() => {
      document.dispatchEvent(new Event("visibilitychange"));
      expect(rear.track.stop).toHaveBeenCalledTimes(1);
    });
  });
  test("releases the camera before decoding a broken file and lets the user reopen it", async () => {
    const rear = media(), next = media();
    devices(vi.fn().mockResolvedValueOnce(rear.stream).mockResolvedValueOnce(next.stream));
    let resolve!: (value: null) => void;
    vi.mocked(fileToCanvas).mockImplementationOnce(() => new Promise(done => { resolve = done; }));
    studio();
    await screen.findByRole("button", { name: "Light" });
    chooseFile();
    expect(rear.track.stop).toHaveBeenCalledTimes(1);
    await act(async () => { resolve(null); });
    expect(screen.getByRole("alert")).toHaveTextContent("could not be read");
    fireEvent.click(screen.getByRole("button", { name: "Open camera" }));
    await screen.findByRole("button", { name: "Light" });
    expect(screen.queryByRole("alert")).toBeNull();
  });
  test("can crop a saved photo after permission denial and keep it if its replacement fails", async () => {
    const get = vi.fn().mockRejectedValue(new DOMException("denied", "NotAllowedError"));
    devices(get);
    vi.mocked(fileToCanvas).mockResolvedValueOnce(document.createElement("canvas")).mockResolvedValueOnce(null);
    studio();
    fireEvent.click(await screen.findByRole("button", { name: "Choose a saved picture" }));
    chooseFile();
    const keep = await screen.findByRole("button", { name: "Use this photo" });
    expect(keep).toBeEnabled();
    fireEvent.click(screen.getByRole("button", { name: "Choose another" }));
    chooseFile();
    expect(keep).toBeDisabled();
    expect(await screen.findByRole("alert")).toHaveTextContent("previous photo is still here");
    expect(keep).toBeEnabled();
    expect(get).toHaveBeenCalledTimes(1);
  });
  test("releases the camera on capture, starts fresh on retake and releases again on close", async () => {
    const first = media(), second = media();
    devices(vi.fn().mockResolvedValueOnce(first.stream).mockResolvedValueOnce(second.stream));
    studio();
    const light = await screen.findByRole("button", { name: "Light" });
    fireEvent.click(light);
    await waitFor(() => expect(light).toHaveAttribute("aria-pressed", "true"));
    const video = await takePhoto();
    expect(video.srcObject).toBeNull();
    expect(first.track.stop).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Retake" }));
    expect(await screen.findByRole("button", { name: "Light" })).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(second.track.stop).toHaveBeenCalledTimes(1);
  });
  test("does not attach a photo after the crop editor was closed", async () => {
    const onDone = vi.fn();
    devices(vi.fn().mockResolvedValue(media().stream));
    studio(onDone);
    await takePhoto();
    vi.useFakeTimers();
    try {
      fireEvent.click(screen.getByRole("button", { name: "Use this photo" }));
      fireEvent.click(screen.getByRole("button", { name: "Close" }));
      act(() => { vi.advanceTimersByTime(100); });
      expect(onDone).not.toHaveBeenCalled();
    } finally { vi.useRealTimers(); }
  });
});
