import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { t } from "../lib/text.ts";
import { useLang } from "../ui/useLang.ts";
import { canUseCamera, type Crop, dragCrop, exportPhoto, fileToCanvas, FULL, type Grip, renderCrop, rotateCanvas, toCanvas } from "./photo.ts";

export type StudioStart = { kind: "camera" } | { kind: "file"; file: Blob };

/**
 * Full-screen photo studio for "Hỏi toán".
 * Camera: live view (back camera on phones, webcam on laptops), framing guide, flash and camera switch where
 * the device has them. Edit: crop to the one problem, rotate, "Làm rõ chữ" (a clean black-on-white scan), retake.
 * `onDone` gets a JPEG data URL small enough for the server. The camera is off whenever the camera stage is not shown.
 */
export function PhotoStudio({ start, onDone, onClose }: {
  start: StudioStart;
  onDone: (dataUrl: string) => void;
  onClose: () => void;
}) {
  const lang = useLang();
  const [stage, setStage] = useState<"camera" | "edit">(start.kind === "camera" ? "camera" : "edit");
  const [image, setImage] = useState<HTMLCanvasElement | null>(null);
  /** Bumped for each new or rotated picture, so the editor starts with a fresh crop. */
  const [version, setVersion] = useState(0);
  const [enhance, setEnhance] = useState(false);
  const [file, setFile] = useState<Blob | null>(start.kind === "file" ? start.file : null);
  const [fileFailed, setFileFailed] = useState(false);
  const [fromCamera, setFromCamera] = useState(start.kind === "camera");
  const library = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const body = document.body.style;
    const before = body.overflow;
    body.overflow = "hidden";
    return () => { body.overflow = before; };
  }, []);

  useEffect(() => {
    if (!file) return;
    let live = true;
    void fileToCanvas(file).catch(() => null).then((canvas) => {
      if (!live) return;
      if (canvas) {
        setFromCamera(false);
        show(canvas);
      } else setFileFailed(true);
      setFile(null);
    });
    return () => { live = false; };
  }, [file]);

  function show(canvas: HTMLCanvasElement): void {
    setImage(canvas);
    setVersion((n) => n + 1);
  }

  return createPortal(
    <div className="studio" role="dialog" aria-modal="true" aria-label={t(lang, "Ảnh đề bài", "Photo of the problem")}>
      <input
        ref={library}
        type="file"
        accept="image/*"
        hidden
        onChange={(event) => {
          const selected = event.target.files?.[0];
          event.target.value = "";
          if (!selected) return;
          // Release the camera immediately, even if decoding is slow or fails.
          setStage("edit");
          setFileFailed(false);
          setFile(selected);
        }}
      />
      {image && fileFailed ? <p className="studio-tip" role="alert">{t(lang, "Ảnh mới chưa đọc được. Ảnh cũ vẫn được giữ.", "Could not read the new picture. Your previous photo is still here.")}</p> : null}
      {stage === "camera" ? (
        <CameraStage
          onShot={(canvas) => { show(canvas); setFromCamera(true); setStage("edit"); }}
          onLibrary={() => library.current?.click()}
          onClose={onClose}
        />
      ) : image ? (
        <EditStage
          key={version}
          image={image}
          enhance={enhance}
          onEnhance={setEnhance}
          onRotate={(turn) => show(rotateCanvas(image, turn))}
          retakeLabel={fromCamera ? t(lang, "Chụp lại", "Retake") : t(lang, "Chọn ảnh khác", "Choose another")}
          onRetake={() => {
            if (!fromCamera) return library.current?.click();
            setImage(null);
            setStage("camera");
          }}
          loading={!!file}
          onDone={onDone}
          onClose={onClose}
        />
      ) : (
        <div className="studio-center">
          <p role={fileFailed ? "alert" : "status"}>{fileFailed
            ? t(lang, "Ảnh này chưa đọc được. Thử ảnh khác.", "That picture could not be read. Try another.")
            : t(lang, "Đang mở ảnh…", "Opening the picture…")}</p>
          <div className="studio-row">
            <button type="button" className="studio-btn" onClick={onClose}>{t(lang, "Đóng", "Close")}</button>
            {fileFailed && fromCamera ? <button type="button" className="studio-btn" onClick={() => { setFileFailed(false); setStage("camera"); }}>{t(lang, "Mở máy ảnh", "Open camera")}</button> : null}
            {fileFailed ? <button type="button" className="studio-btn is-primary" onClick={() => library.current?.click()}>{t(lang, "Chọn ảnh khác", "Choose another")}</button> : null}
          </div>
        </div>
      )}
    </div>,
    document.body,
  );
}

type CameraProps = {
  onShot: (canvas: HTMLCanvasElement) => void;
  onLibrary: () => void;
  onClose: () => void;
};
type Facing = "environment" | "user";
type Lens = { facing: Facing; deviceId?: string };
type CameraRequest = Lens & { previous?: Lens };
type ActiveLens = Lens & { track: MediaStreamTrack; canTorch: boolean; knownFacing: boolean };

// Some browsers offer a working preview without exposing device metadata.
function settings(track: MediaStreamTrack): MediaTrackSettings & { torch?: boolean } {
  try { return track.getSettings?.() ?? {}; }
  catch { return {}; }
}

function supportsTorch(track: MediaStreamTrack): boolean {
  try {
    return typeof track.applyConstraints === "function"
      && (track.getCapabilities?.() as { torch?: boolean } | undefined)?.torch === true;
  } catch { return false; }
}

function CameraStage(props: CameraProps) {
  const [request, setRequest] = useState<CameraRequest>({ facing: "environment" });
  const [attempt, setAttempt] = useState(0);
  const [active, setActive] = useState(() => !document.hidden);

  useEffect(() => {
    const hide = () => {
      setActive(false);
      // Remount even when hide and resume are batched in one React update.
      setAttempt((n) => n + 1);
    };
    const visibility = () => { if (document.hidden) hide(); else setActive(true); };
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("pagehide", hide);
    window.addEventListener("pageshow", visibility);
    return () => {
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("pagehide", hide);
      window.removeEventListener("pageshow", visibility);
    };
  }, []);

  // Each request owns its viewfinder and any error. Keep only the chosen lens across visits.
  if (!active) return null;
  return <CameraSession
    key={attempt}
    {...props}
    request={request}
    onSwitch={(next) => { setRequest(next); setAttempt((n) => n + 1); }}
    onRetry={() => setAttempt((n) => n + 1)}
  />;
}

function CameraSession({ onShot, onLibrary, onClose, request, onSwitch, onRetry }: CameraProps & {
  request: CameraRequest;
  onSwitch: (request: CameraRequest) => void;
  onRetry: () => void;
}) {
  const lang = useLang();
  const video = useRef<HTMLVideoElement>(null);
  const shutter = useRef<HTMLButtonElement>(null);
  const [ready, setReady] = useState(false);
  const [failure, setFailure] = useState<"denied" | "none" | "ended" | "">("");
  const supported = canUseCamera();
  const failed = supported ? failure : "none";
  const [cameras, setCameras] = useState<string[]>([]);
  const [lens, setLens] = useState<ActiveLens | null>(null);
  const [torch, setTorch] = useState(false);
  const [torchPending, setTorchPending] = useState(false);
  const [notice, setNotice] = useState("");
  const [flash, setFlash] = useState(false);
  const shotTimer = useRef<number | null>(null);
  const releaseCamera = useRef<(() => void) | null>(null);
  const view = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const frame = useFit(view, size.width, size.height, 0);

  useLayoutEffect(() => {
    const videoEl = video.current;
    if (failed || !videoEl) return;
    const devices = navigator.mediaDevices;
    let live = true;
    let media: MediaStream | null = null;
    const ended = () => { if (live) setFailure("ended"); };
    // Stop synchronously on page suspension, not after React commits.
    const release = () => {
      if (!live) return;
      live = false;
      const current = media;
      media = null;
      current?.getVideoTracks()[0]?.removeEventListener?.("ended", ended);
      if (videoEl.srcObject === current) videoEl.srcObject = null;
      current?.getTracks().forEach((item) => item.stop());
    };
    const cancelShot = () => {
      if (shotTimer.current !== null) window.clearTimeout(shotTimer.current);
      shotTimer.current = null;
    };
    const suspend = () => { cancelShot(); release(); };
    const visibility = () => { if (document.hidden) suspend(); };
    releaseCamera.current = release;
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("pagehide", suspend);
    void Promise.resolve().then(async () => {
      if (!live) return;
      const stream = await devices.getUserMedia({
        video: {
          facingMode: { ideal: request.facing },
          ...(request.deviceId ? { deviceId: { ideal: request.deviceId } } : {}),
          width: { ideal: 2560 }, height: { ideal: 1440 },
        },
        audio: false,
      });
      if (!live) return stream.getTracks().forEach((item) => item.stop());
      media = stream;
      const track = stream.getVideoTracks()[0];
      if (!track || track.readyState === "ended") return ended();
      track.addEventListener?.("ended", ended);
      videoEl.srcObject = stream;
      const { facingMode, deviceId, torch } = settings(track);
      const previous = request.previous;
      const sameDevice = !!deviceId && deviceId === previous?.deviceId;
      const knownFacing = facingMode === "environment" || facingMode === "user";
      const facing = knownFacing ? facingMode : (sameDevice ? previous.facing : request.facing);
      setLens({ facing, deviceId, knownFacing, track, canTorch: supportsTorch(track) });
      setTorch(torch === true);
      void Promise.resolve().then(() => devices.enumerateDevices())
        .then((list) => { if (live) setCameras(list.filter((item) => item.kind === "videoinput").map((item) => item.deviceId)); })
        .catch(() => {});
      await videoEl.play();
    }).catch((error: unknown) => {
      if (!live) return;
      const name = error instanceof DOMException ? error.name : "";
      setFailure(!media && (name === "NotAllowedError" || name === "SecurityError") ? "denied" : "none");
    });
    return () => {
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("pagehide", suspend);
      cancelShot();
      release();
      if (releaseCamera.current === release) releaseCamera.current = null;
    };
  }, [request, failed]);

  useEffect(() => { if (ready) shutter.current?.focus(); }, [ready]);

  function switchCamera(): void {
    if (!lens) return;
    const { facing, deviceId } = lens;
    // Desktop webcams often omit facingMode. In that case cycle the actual device IDs.
    const index = deviceId ? cameras.indexOf(deviceId) : -1;
    const alternate = index >= 0 && (!lens.knownFacing || cameras.length === 2)
      ? cameras[(index + 1) % cameras.length] : undefined;
    onSwitch({ facing: facing === "environment" ? "user" : "environment", deviceId: alternate, previous: { facing, deviceId } });
  }

  async function toggleTorch(): Promise<void> {
    if (!lens?.canTorch || torchPending) return;
    setTorchPending(true);
    setNotice("");
    const next = !torch;
    try {
      await lens.track.applyConstraints({ advanced: [{ torch: next } as MediaTrackConstraintSet] });
      // Advanced constraints can be silently ignored. Trust a reported value over the requested one.
      const actual = settings(lens.track).torch ?? next;
      setTorch(actual);
      if (actual === next) return;
    } catch {
      setTorch(settings(lens.track).torch ?? torch);
    } finally {
      setTorchPending(false);
    }
    setNotice(t(lang, "Chưa đổi được trạng thái đèn. Thử lại hoặc đóng máy ảnh.", "Could not change the light. Retry or close the camera."));
  }

  function shoot(): void {
    const el = video.current;
    if (!ready || shotTimer.current !== null || !el || !el.videoWidth) return;
    const canvas = toCanvas(el, el.videoWidth, el.videoHeight);
    if (!canvas) return setNotice(t(lang, "Chưa chụp được ảnh. Thử lại hoặc chọn ảnh có sẵn.", "Could not take the photo. Retry or choose a saved picture."));
    // The frame is copied; the flash animation must not keep the camera on.
    releaseCamera.current?.();
    setFlash(true);
    shotTimer.current = window.setTimeout(() => {
      shotTimer.current = null;
      onShot(canvas);
    }, 120);
  }

  if (failed) {
    return (
      <div className="studio-center">
        <p role="alert">
          {failed === "denied"
            ? t(lang, "Chưa được phép dùng máy ảnh. Cho phép trong cài đặt trình duyệt rồi thử lại, hoặc chọn ảnh có sẵn.", "Camera access was refused. Allow it in your browser settings and try again, or choose a saved picture.")
            : failed === "ended"
              ? t(lang, "Máy ảnh đã ngắt kết nối. Thử lại hoặc chọn ảnh có sẵn.", "The camera disconnected. Retry or choose a saved picture.")
              : t(lang, "Không mở được máy ảnh trên thiết bị này. Bạn có thể chọn ảnh có sẵn.", "The camera could not start on this device. You can choose a saved picture.")}
        </p>
        <div className="studio-row">
          <button type="button" className="studio-btn" onClick={onClose}>{t(lang, "Đóng", "Close")}</button>
          {supported ? <button type="button" autoFocus className="studio-btn" onClick={onRetry}>{t(lang, "Thử lại", "Retry")}</button> : null}
          <button type="button" className="studio-btn is-primary" onClick={onLibrary}>{t(lang, "Chọn ảnh có sẵn", "Choose a saved picture")}</button>
        </div>
      </div>
    );
  }

  const unchanged = lens && request.previous && lens.facing !== request.facing;
  const tip = ready
    ? t(lang, "Giữ máy song song với trang giấy, để đề bài nằm trong khung. Bước sau có thể cắt lại.", "Hold the phone parallel to the page with the problem inside the frame. You can crop next.")
    : t(lang, "Đang mở máy ảnh…", "Opening the camera…");

  return (
    <>
      <div className="studio-top">
        <button type="button" className="studio-btn" onClick={onClose}>{t(lang, "Đóng", "Close")}</button>
        <span className="studio-title">{t(lang, "Chụp đề bài", "Photograph the problem")}</span>
        {lens?.canTorch ? (
          <button type="button" className={`studio-btn${torch ? " is-on" : ""}`} aria-pressed={torch} aria-busy={torchPending} disabled={torchPending || flash} onClick={toggleTorch}>
            {t(lang, "Đèn", "Light")}
          </button>
        ) : <span className="studio-spacer" />}
      </div>
      <div className="studio-view" ref={view}>
        <video
          ref={video}
          muted
          playsInline
          onError={() => setFailure("none")}
          className={lens?.facing === "user" ? "is-mirror" : undefined}
          onLoadedData={(event) => {
            setSize({ width: event.currentTarget.videoWidth, height: event.currentTarget.videoHeight });
            setReady(true);
          }}
          onResize={(event) => setSize({ width: event.currentTarget.videoWidth, height: event.currentTarget.videoHeight })}
          aria-label={t(lang, "Khung ngắm máy ảnh", "Camera viewfinder")}
        />
        {/* The guide and flash sit on the picture itself, not the whole screen. */}
        {frame.width > 0 ? (
          <div className="studio-frame" style={{ width: frame.width, height: frame.height }} aria-hidden="true">
            <div className="studio-guide"><i /><i /><i /><i /></div>
            {flash ? <div className="studio-flash" /> : null}
          </div>
        ) : null}
      </div>
      <p className="studio-tip" role={notice ? "alert" : "status"}>
        {notice || (unchanged
          ? t(lang, "Chưa đổi được góc nhìn. Bạn có thể chụp hoặc thử đổi lại.", "The camera is still facing the same way. Take a photo or try switching again.")
          : tip)}
      </p>
      <div className="studio-bottom">
        <button type="button" className="studio-btn" disabled={flash} onClick={onLibrary}>{t(lang, "Thư viện", "Library")}</button>
        <button
          ref={shutter}
          type="button"
          className="studio-shutter"
          disabled={!ready || flash}
          onClick={shoot}
          aria-label={t(lang, "Chụp", "Take photo")}
        />
        {cameras.length > 1 ? (
          <button type="button" className="studio-btn" disabled={flash} onClick={switchCamera}>
            {t(lang, "Đổi camera", "Switch")}
          </button>
        ) : <span className="studio-spacer" />}
      </div>
    </>
  );
}

/** The largest width × height with this aspect ratio that fits inside `ref`, less `margin`, kept up to date. */
function useFit(ref: React.RefObject<HTMLElement | null>, width: number, height: number, margin: number): { width: number; height: number } {
  const [fit, setFit] = useState({ width: 0, height: 0 });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !width || !height) return;
    const measure = () => {
      const scale = Math.min((el.clientWidth - margin) / width, (el.clientHeight - margin) / height);
      setFit({ width: Math.max(0, Math.floor(width * scale)), height: Math.max(0, Math.floor(height * scale)) });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, width, height, margin]);
  return fit;
}

const GRIPS: Exclude<Grip, "move">[] = ["nw", "ne", "sw", "se"];
const PREVIEW_SIDE = 1100;

function EditStage({ image, enhance, onEnhance, onRotate, retakeLabel, onRetake, onDone, onClose, loading }: {
  image: HTMLCanvasElement;
  loading: boolean;
  enhance: boolean;
  onEnhance: (on: boolean) => void;
  onRotate: (turn: 1 | -1) => void;
  retakeLabel: string;
  onRetake: () => void;
  onDone: (dataUrl: string) => void;
  onClose: () => void;
}) {
  const lang = useLang();
  const stageBox = useRef<HTMLDivElement>(null);
  // Room around the photo so the corner handles stay reachable at the edges.
  const box = useFit(stageBox, image.width, image.height, 40);
  const [crop, setCrop] = useState<Crop>({ x: 0.04, y: 0.04, w: 0.92, h: 0.92 });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const drag = useRef<{ grip: Grip; x: number; y: number; crop: Crop } | null>(null);
  const done = useRef<HTMLButtonElement>(null);
  const exportTimer = useRef<number | null>(null);

  // One downscaled preview of the whole picture, plain and cleaned up, so toggling is instant.
  const preview = useMemo(() => ({
    plain: renderCrop(image, FULL, false, PREVIEW_SIDE)?.toDataURL("image/jpeg", 0.85) ?? "",
    clean: renderCrop(image, FULL, true, PREVIEW_SIDE)?.toDataURL("image/jpeg", 0.85) ?? "",
  }), [image]);

  useEffect(() => {
    done.current?.focus();
    return () => {
      if (exportTimer.current !== null) window.clearTimeout(exportTimer.current);
    };
  }, []);

  function down(grip: Grip, event: React.PointerEvent<HTMLElement>): void {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { grip, x: event.clientX, y: event.clientY, crop };
  }

  function move(event: React.PointerEvent<HTMLElement>): void {
    const start = drag.current;
    if (!start || box.width === 0) return;
    setCrop(dragCrop(start.crop, start.grip, (event.clientX - start.x) / box.width, (event.clientY - start.y) / box.height));
  }

  function up(): void {
    drag.current = null;
  }

  /** Arrow keys move the box; with Shift they resize it. For keyboard users. */
  function key(event: React.KeyboardEvent<HTMLElement>): void {
    const step = 0.02;
    const dx = event.key === "ArrowLeft" ? -step : event.key === "ArrowRight" ? step : 0;
    const dy = event.key === "ArrowUp" ? -step : event.key === "ArrowDown" ? step : 0;
    if (!dx && !dy) return;
    event.preventDefault();
    setCrop((current) => dragCrop(current, event.shiftKey ? "se" : "move", dx, dy));
  }

  function finish(): void {
    setBusy(true);
    setError("");
    // Let the button show its busy state before the (synchronous) encode.
    exportTimer.current = window.setTimeout(() => {
      exportTimer.current = null;
      const url = exportPhoto(image, crop, enhance);
      setBusy(false);
      if (url) onDone(url);
      else setError(t(lang, "Ảnh quá lớn. Cắt nhỏ lại rồi thử lần nữa.", "The picture is too large. Crop it smaller and try again."));
    }, 30);
  }

  const src = enhance ? preview.clean : preview.plain;
  const whole = crop.x === 0 && crop.y === 0 && crop.w === 1 && crop.h === 1;

  return (
    <>
      <div className="studio-top">
        <button type="button" className="studio-btn" onClick={onClose}>{t(lang, "Đóng", "Close")}</button>
        <span className="studio-title">{t(lang, "Cắt đề bài", "Crop")}</span>
        <button type="button" className="studio-btn" disabled={busy || loading} onClick={onRetake}>{retakeLabel}</button>
      </div>
      <div className="studio-view" ref={stageBox} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        {src && box.width > 0 ? (
          <div className="studio-photo" style={{ width: box.width, height: box.height }}>
            <img src={src} alt={t(lang, "Ảnh đề bài", "Photo of the problem")} draggable={false} />
            <div
              className="studio-crop"
              role="slider"
              tabIndex={0}
              aria-label={t(lang, "Vùng cắt. Phím mũi tên để dời, giữ Shift để đổi cỡ.", "Crop area. Arrow keys move it; hold Shift to resize.")}
              aria-valuetext={`${Math.round(crop.w * 100)}% × ${Math.round(crop.h * 100)}%`}
              style={{ left: `${crop.x * 100}%`, top: `${crop.y * 100}%`, width: `${crop.w * 100}%`, height: `${crop.h * 100}%` }}
              onPointerDown={(event) => down("move", event)}
              onKeyDown={key}
            >
              {GRIPS.map((grip) => (
                <span key={grip} className={`studio-grip is-${grip}`} onPointerDown={(event) => down(grip, event)} />
              ))}
            </div>
          </div>
        ) : (
          <p className="studio-tip">{t(lang, "Đang chuẩn bị ảnh…", "Preparing the picture…")}</p>
        )}
      </div>
      <p className="studio-tip" role={error ? "alert" : undefined}>
        {error || t(lang, "Kéo các góc để chỉ giữ một bài. Ảnh càng gọn, trợ lý đọc đề càng đúng.", "Drag the corners to keep just one problem. The tighter the crop, the better the tutor reads it.")}
      </p>
      <div className="studio-tools">
        <button type="button" className="studio-btn" onClick={() => onRotate(-1)} aria-label={t(lang, "Xoay trái", "Rotate left")}>⟲</button>
        <button type="button" className="studio-btn" onClick={() => onRotate(1)} aria-label={t(lang, "Xoay phải", "Rotate right")}>⟳</button>
        <button type="button" className={`studio-btn${enhance ? " is-on" : ""}`} aria-pressed={enhance} onClick={() => onEnhance(!enhance)}>
          {t(lang, "Làm rõ chữ", "Sharpen text")}
        </button>
        <button type="button" className="studio-btn" disabled={whole} onClick={() => setCrop(FULL)}>{t(lang, "Cả ảnh", "Whole")}</button>
      </div>
      <div className="studio-bottom">
        <button ref={done} type="button" className="studio-btn is-primary is-wide" disabled={busy || loading || !src} onClick={finish}>
          {busy || loading ? t(lang, "Đang xử lý…", "Working…") : t(lang, "Dùng ảnh này", "Use this photo")}
        </button>
      </div>
    </>
  );
}
