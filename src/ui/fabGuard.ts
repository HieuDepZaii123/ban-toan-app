import { useEffect } from "react";

/** The floating buttons this guard keeps off the page's own controls. */
const FAB_SELECTOR = ".chat-fab, .study-player:not(.is-open)";
/** Page controls a floating button must never sit on (the next-question button, answer boxes, choices…). */
const CONTROL_SELECTOR = "button, a[href], input, select, textarea, summary, label, [role='button'], [role='radio'], [role='tab']";

/** A 3 × 3 grid of points inside the rectangle, a little in from each edge. */
export function samplePoints(rect: { left: number; top: number; width: number; height: number }): [number, number][] {
  const points: [number, number][] = [];
  for (const fx of [0.15, 0.5, 0.85]) {
    for (const fy of [0.15, 0.5, 0.85]) points.push([rect.left + rect.width * fx, rect.top + rect.height * fy]);
  }
  return points;
}

/**
 * True when any floating button sits on top of a control inside `main`. Uses elementsFromPoint, so the check sees
 * what is really drawn under the button, whatever the page layout.
 */
export function fabCoversControl(doc: Document = document): boolean {
  if (typeof doc.elementsFromPoint !== "function") return false;
  const fabs = Array.from(doc.querySelectorAll<HTMLElement>(FAB_SELECTOR));
  for (const fab of fabs) {
    const rect = fab.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;
    for (const [x, y] of samplePoints(rect)) {
      for (const el of doc.elementsFromPoint(x, y)) {
        if (fab.contains(el) || el.closest(FAB_SELECTOR)) continue;
        if (!el.closest("main")) continue;
        if (el.closest(CONTROL_SELECTOR)) return true;
      }
    }
  }
  return false;
}

/**
 * Marks `<html data-fab-cover="yes">` while a floating button (Hỏi toán, nhạc) would cover a control in the page,
 * such as "Câu sau" or an answer box. CSS then fades the buttons out until the control scrolls away. Checked on
 * scroll, resize, taps and every second, because a new question can move the controls without any scroll.
 */
export function useFabGuard(): void {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const check = () => {
      frame = 0;
      const covered = fabCoversControl(document);
      if (covered) root.dataset.fabCover = "yes";
      else delete root.dataset.fabCover;
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(check);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("click", schedule, true);
    const timer = window.setInterval(schedule, 1000);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("click", schedule, true);
      window.clearInterval(timer);
      if (frame) window.cancelAnimationFrame(frame);
      delete root.dataset.fabCover;
    };
  }, []);
}
