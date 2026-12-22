// Timings are fractions of one short demonstration. The unmodified SVG is
// always the final (also printed, static, and reduced-motion) drawing.
export type Effect = "trace" | "across" | "up" | "down" | "place" | "shade" | "turn" | "join";
type Paint = (progress: number) => void;

function step(node: SVGElement, effect: Effect, from: number, to: number): Paint {
  const style = node.style;
  const curve = effect === "trace" ? node.querySelector("path, line") ?? node : null;
  const length = curve instanceof SVGGeometryElement ? curve.getTotalLength() + 1 : 0;
  let previous = -1;
  return progress => {
    const t = Math.min(1,Math.max(0,(progress-from)/(to-from)));
    if (t === previous) return;
    previous = t;
    if (t === 1) {
      node.removeAttribute("style");
      curve?.removeAttribute("style");
      return;
    }
    const eased = t*(2-t);
    if (curve instanceof SVGGeometryElement && length > 1) {
      curve.style.strokeDasharray = String(length);
      curve.style.strokeDashoffset = String((1-t)*length);
      curve.style.fillOpacity = String(Math.max(0, (t-.55)/.45));
      curve.style.opacity = t === 0 ? "0" : "1";
    } else if (effect === "up" || effect === "down" || effect === "across") {
      const inset = (1-eased)*100 + "%";
      const edges = effect === "up" ? inset+" 0 0 0" : effect === "down" ? "0 0 "+inset+" 0" : "0 "+inset+" 0 0";
      style.clipPath = "inset("+edges+") stroke-box";
      style.opacity = t === 0 ? "0" : "1";
    } else if (effect === "turn" || effect === "join" || effect === "place") {
      style.transformBox = "fill-box";
      style.transformOrigin = "center";
      if (effect === "turn") style.transform = "rotate("+(1-eased)*900+"deg)";
      if (effect === "join") style.transform = "translateY("+(-26*(1-eased))+"px)";
      if (effect === "place") style.transform = "scale("+(.68+.32*eased)+")";
      style.opacity = String(.18+.82*eased);
    } else {
      style.opacity = String(.08+.92*eased);
    }
  };
}

function buildSteps(drawing: SVGSVGElement): Paint[] {
  const cues = drawing.querySelectorAll<SVGGElement>("[data-cue]");
  if (cues.length) return Array.from(cues,node=>
    step(node,node.dataset.cue as Effect,Number(node.dataset.from),Number(node.dataset.to)));

  // Bespoke sketches are in construction order: lay out points and objects,
  // trace their edges, then add dashed guides. Keep printed labels stationary.
  const shapes = Array.from(drawing.querySelectorAll<SVGElement>(
    "g[data-object], line, circle, path:not([transform]), polygon, rect, ellipse"
  ));
  return shapes.map((node,i)=>{
    const start = .72*i/shapes.length;
    const effect = node.matches("g[data-object],circle") ? "place" :
      node.matches("[stroke-dasharray]") ? "shade" : "trace";
    return step(node,effect,start,start+.28);
  });
}

export function mountDiagram(host: HTMLElement, autoplay = true) {
  const drawing = host.querySelector<SVGSVGElement>("svg[role=img]")!;
  const controls = host.querySelector<HTMLElement>(".sketch-controls")!;
  const button = controls.querySelector("button")!;
  const caption = button.querySelector("span")!;
  const slider = controls.querySelector("input")!;
  if (!window.matchMedia || typeof SVGGeometryElement === "undefined") return;
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const duration = 3200;
  let steps: Paint[] | undefined;
  let frame = 0, progress = 1, started = 0;
  let seen = !autoplay;

  function render(value: number) {
    progress = Math.min(1,Math.max(0,value));
    steps ??= buildSteps(drawing);
    for (const paint of steps) paint(progress);
    slider.value = String(Math.round(progress*100));
    slider.setAttribute("aria-valuetext",slider.value+"%");
  }

  function sync() {
    caption.textContent = frame ? "Tạm dừng" : progress === 1 ? "Phát lại" : "Tiếp tục";
    button.dataset.playing = String(!!frame);
  }

  function pause() {
    cancelAnimationFrame(frame);
    frame = 0;
    sync();
  }

  function tick(now: number) {
    render((now-started)/duration);
    if (progress < 1) frame = requestAnimationFrame(tick);
    else pause();
  }

  function play() {
    if (preference.matches) return;
    seen = true;
    if (progress === 1) render(0);
    started = performance.now()-progress*duration;
    frame = requestAnimationFrame(tick);
    sync();
  }

  function toggle() {
    if (frame) pause();
    else play();
  }

  function seek() {
    seen = true;
    render(Number(slider.value)/100);
    pause();
  }

  function finish() {
    if (progress < 1) render(1);
    pause();
  }

  function setPreference() {
    controls.hidden = preference.matches;
    if (preference.matches) {
      seen = true;
      finish();
    }
  }

  setPreference();
  const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(entries=>{
    for (const entry of entries) {
      if (!entry.isIntersecting && frame) finish();
      else if (!seen && entry.intersectionRatio >= .55) play();
    }
  },{threshold:[0,.55]});
  observer?.observe(host);
  button.addEventListener("click",toggle);
  slider.addEventListener("input",seek);
  window.addEventListener("beforeprint",finish);
  preference.addEventListener("change",setPreference);
  return () => {
    cancelAnimationFrame(frame);
    observer?.disconnect();
    button.removeEventListener("click",toggle);
    slider.removeEventListener("input",seek);
    window.removeEventListener("beforeprint",finish);
    preference.removeEventListener("change",setPreference);
  };
}
