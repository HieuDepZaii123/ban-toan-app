import { OrthographicCamera, WebGLRenderer, type Scene } from "three";
import { SVGRenderer } from "three/addons/renderers/SVGRenderer.js";
import type { Lang } from "../../lib/math.ts";
import type { Experiment, Model } from "./models.ts";
import { buildScene, disposeScene, type Assembly } from "./scenes.ts";

export type ViewAction = "left" | "right" | "up" | "down" | "near" | "far" | "top" | "front" | "reset" | "step";
export type Engine = "webgl" | "svg";
export type Viewer = {
  show: (model: Model, language: Lang) => void;
  play: (enabled: boolean) => void;
  seek: (position: number) => void;
  move: (action: ViewAction) => void;
  destroy: () => void;
};

const initialAngles: Record<Experiment, [number, number]> = {
  membrane: [.64, .51], helix: [.41, .32], molecule: [.48, .25],
  crystal: [.29, .34], cells: [.6, .39], leaf: [-.49, .58],
};

type Surface = {
  element: HTMLElement | SVGElement;
  engine: Engine;
  resize: (w: number, h: number) => void;
  draw: (scene: Scene, camera: OrthographicCamera) => void;
  dispose: () => void;
};

function surface(lite: boolean, onLoss: () => void): Surface {
  if (!lite && typeof WebGL2RenderingContext !== "undefined") {
    const canvas = document.createElement("canvas");
    const config = { alpha: true, antialias: true, powerPreference: "low-power" } as const;
    try {
      const context = canvas.getContext("webgl2", config);
      if (context instanceof WebGL2RenderingContext && !context.isContextLost()) {
        const renderer = new WebGLRenderer({ canvas, context, ...config });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        canvas.addEventListener("webglcontextlost", onLoss);
        return {
          element: canvas, engine: "webgl",
          draw: (scene, camera) => renderer.render(scene, camera),
          resize: (w, h) => renderer.setSize(w, h, false),
          dispose() {
            canvas.removeEventListener("webglcontextlost", onLoss);
            renderer.dispose();
            if (!context.isContextLost()) renderer.forceContextLoss();
          },
        };
      }
    } catch { /* A browser can advertise WebGL 2 yet refuse the context. */ }
  }
  // The same 3D coordinates and camera remain available without WebGL.
  const renderer = new SVGRenderer();
  renderer.setPrecision(2);
  return {
    element: renderer.domElement, engine: "svg",
    draw(scene, camera) {
      renderer.render(scene, camera);
      renderer.domElement.style.backgroundColor = "transparent";
    },
    resize: (w, h) => renderer.setSize(w, h),
    dispose: () => renderer.domElement.replaceChildren(),
  };
}

/** Keep a single camera and renderer across parameter changes. Draw only while needed. */
export function mountViewer(host: HTMLDivElement, lite: boolean, update: (engine: Engine | "error") => void,
  onFrame?: (phase: number, model: Model, language: Lang) => void): Viewer {
  let stage: Assembly | undefined;
  let model: Model | undefined;
  let language: Lang = "vi";
  let yaw = 0, pitch = 0, zoom = 1, phase = 0;
  let width = 0, height = 0, frame = 0, previous = 0;
  let backup = 0, delayed = false;
  let playing = false, visible = true, destroyed = false, failed = false;
  const camera = new OrthographicCamera(-3, 3, 3, -3, .1, 100);
  const labels = document.createElement("div");
  labels.className = "bt3-labels";
  let output = surface(lite, recover);
  host.replaceChildren(output.element, labels);
  update(output.engine);

  function recover() {
    if (destroyed) return;
    if (output.engine === "svg") {
      failed = true;
      update("error");
      return;
    }
    output.dispose();
    output = surface(true, recover);
    host.replaceChildren(output.element, labels);
    update(output.engine);
    width = height = 0;
    if (model) loadStage(model);
    request();
  }

  function loadStage(next: Model) {
    if (stage) disposeScene(stage);
    stage = buildScene(next, output.engine === "svg");
    labels.replaceChildren(...stage.labels.map(label => {
      const el = document.createElement("span");
      el.textContent = language === "vi" ? label.text.replace(".", ",") : label.text;
      return el;
    }));
  }

  function show(next: Model, lang: Lang) {
    if (destroyed || (model === next && language === lang)) return;
    language = lang;
    if (model?.id !== next.id) {
      [yaw, pitch] = initialAngles[next.id];
      zoom = 1;
      phase = 0;
      previous = 0;
    }
    model = next;
    loadStage(model);
    request();
  }

  function render() {
    if (!stage) return;
    const w = host.clientWidth, h = host.clientHeight;
    if (!(w && h)) return;
    if (width !== w || height !== h) {
      width = w; height = h;
      output.resize(width, height);
    }
    const unit = stage.span / (2 * Math.min(width, height) * zoom);
    camera.left = -width * unit;
    camera.right = width * unit;
    camera.top = height * unit;
    camera.bottom = -height * unit;
    camera.updateProjectionMatrix();
    camera.position.set(10 * Math.cos(pitch) * Math.sin(yaw), 10 * Math.sin(pitch), 10 * Math.cos(pitch) * Math.cos(yaw));
    camera.lookAt(0, 0, 0);
    stage.animate?.(phase);
    if (model && stage.animate) onFrame?.(phase, model, language);
    output.draw(stage.scene, camera);
    stage.labels.forEach(({ at }, i) => {
      const p = at.clone().project(camera);
      const label = labels.children.item(i) as HTMLElement;
      label.style.left = (1 + p.x) * 50 + "%";
      label.style.top = (1 - p.y) * 50 + "%";
    });
  }

  function tick(now: number, fromTimer = false) {
    if (backup) window.clearTimeout(backup);
    backup = 0;
    delayed = fromTimer;
    frame = 0;
    if (destroyed || failed || !visible || document.hidden || !stage) return;
    const elapsed = previous ? (now - previous) / 1000 : 0;
    const minInterval = output.engine === "svg" ? 1 / 18 : 1 / 45;
    if (playing && previous && elapsed < minInterval) { request(); return; }
    if (playing && previous) {
      const delta = Math.min(elapsed, .12) / stage.duration;
      if (stage.animate) phase = (phase + delta) % 1;
      else yaw += delta * Math.PI * 2;
    }
    previous = playing ? now : 0;
    try { render(); }
    catch { recover(); }
    if (playing) request();
  }
  function request() {
    if (frame || destroyed || failed || !visible || document.hidden) return;
    frame = requestAnimationFrame(tick);
    // A software view can keep working even if the browser stalls animation
    // frames. The next native frame always takes priority over this timer.
    if (output.engine === "svg") {
      backup = window.setTimeout(() => {
        cancelAnimationFrame(frame);
        tick(performance.now(), true);
      }, delayed ? 70 : 450);
    }
  }
  function cancelFrame() {
    if (frame) cancelAnimationFrame(frame);
    if (backup) window.clearTimeout(backup);
    backup = frame = 0;
  }
  function visibility() {
    previous = 0;
    if (!visible || document.hidden) cancelFrame();
    else request();
  }
  function play(enabled: boolean) {
    playing = enabled;
    previous = 0;
    request();
  }
  function seek(position: number) {
    if (!stage?.animate || !Number.isFinite(position)) return;
    phase = Math.max(0, Math.min(1, position));
    play(false);
  }
  function turn(dx: number, dy: number) {
    yaw += dx;
    pitch = Math.max(-Math.PI / 2 + .0001, Math.min(Math.PI / 2 - .0001, pitch + dy));
    request();
  }
  function move(action: ViewAction) {
    switch (action) {
      case "left": turn(-Math.PI / 12, 0); break;
      case "right": turn(Math.PI / 12, 0); break;
      case "up": turn(0, Math.PI / 12); break;
      case "down": turn(0, -Math.PI / 12); break;
      case "near": zoom = Math.min(2.25, zoom * 1.18); break;
      case "far": zoom = Math.max(.65, zoom / 1.18); break;
      case "front": yaw = pitch = 0; break;
      case "top": yaw = 0; pitch = Math.PI / 2 - .0001; break;
      case "reset":
        if (model) [yaw, pitch] = initialAngles[model.id];
        zoom = 1;
        phase = 0;
        break;
      case "step": seek(phase >= 1 ? 1 / 16 : phase + 1 / 16); break;
    }
    request();
  }
  let drag: { id: number; x: number; y: number } | undefined;
  function start(event: PointerEvent) {
    if (event.button !== 0 || drag) return;
    host.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
  }
  function pointer(event: PointerEvent) {
    if (drag?.id !== event.pointerId) return;
    turn((drag.x - event.clientX) * .011, (event.clientY - drag.y) * .011);
    drag.x = event.clientX;
    drag.y = event.clientY;
  }
  function end(event: PointerEvent) {
    if (event.pointerId === drag?.id) drag = undefined;
  }
  host.addEventListener("pointerdown", start);
  host.addEventListener("pointermove", pointer);
  host.addEventListener("lostpointercapture", end);
  host.addEventListener("pointercancel", end);
  const bounds = typeof ResizeObserver === "function" ? new ResizeObserver(request) : null;
  bounds?.observe(host);
  if (!bounds) window.addEventListener("resize", request);
  const observer = typeof IntersectionObserver === "function" ? new IntersectionObserver(entries => {
    visible = entries[entries.length - 1]?.isIntersecting ?? true;
    visibility();
  }) : null;
  observer?.observe(host);
  document.addEventListener("visibilitychange", visibility);

  return {
    show, play, seek, move,
    destroy() {
      destroyed = true;
      cancelFrame();
      bounds?.disconnect();
      observer?.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("resize", request);
      host.removeEventListener("pointerdown", start);
      host.removeEventListener("pointermove", pointer);
      host.removeEventListener("lostpointercapture", end);
      host.removeEventListener("pointercancel", end);
      if (stage) disposeScene(stage);
      output.dispose();
      host.replaceChildren();
    },
  };
}
