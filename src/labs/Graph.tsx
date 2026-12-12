import { useLang } from "../ui/useLang.ts";
import { useEffect, useLayoutEffect, useRef } from "react";

type Draw = (ctx: CanvasRenderingContext2D, width: number, height: number) => void;

export function Graph({ draw, label }: { draw: Draw; label: string }) {
  const lang = useLang();
  const ref = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef(draw);

  const paint = () => {
    const canvas = ref.current;
    if (!canvas) return;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width < 2 || height < 2) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const bitmapW = Math.round(width * dpr);
    const bitmapH = Math.round(height * dpr);
    if (canvas.width !== bitmapW || canvas.height !== bitmapH) {
      canvas.width = bitmapW;
      canvas.height = bitmapH;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawRef.current(ctx, width, height);
  };

  useLayoutEffect(() => {
    drawRef.current = draw;
    paint();
  });

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const observer = new ResizeObserver(() => paint());
    observer.observe(canvas);
    const onTheme = () => paint();
    window.addEventListener("ban-toan-theme", onTheme);
    document.fonts?.ready.then(() => paint()).catch(() => undefined);
    return () => {
      observer.disconnect();
      window.removeEventListener("ban-toan-theme", onTheme);
    };
  }, []);

  const save = () => {
    if (!ref.current) return;
    const link = document.createElement("a");
    link.download = "ban-toan.png";
    link.href = ref.current.toDataURL("image/png");
    link.click();
  };

  // Touch-friendly: detect if we're on a touch device
  const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;

  return <div style={{ position: "relative", width: "100%", height: "100%" }}>
    <canvas
      ref={ref}
      className="graph"
      role="img"
      aria-label={label}
      // Make canvas interactable on touch devices
      onPointerDown={isTouchDevice ? (e: PointerEvent) => e.stopPropagation() : undefined}
    />
    {isTouchDevice ? (
      // On touch devices, show a hint about dragging
      <p className="absolute text-sm text-gray-500 select-none pointer-events-none bottom-2 left-1/2 -translate-x-1/2">
        {t(lang, "Vuốt/dragging supported", "Swipe/drag supported")}
      </p>
    ) : null}
    <button type="button" style={{ position: "absolute", right: 4, top: 4 }}
      aria-label={lang === "en" ? "Download graph as PNG" : "Tải đồ thị dạng PNG"}
      onPointerDown={event => event.stopPropagation()} onClick={save}>↓ PNG</button>
  </div>;
}
