const EXTENSIONS: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif", "image/svg+xml": "svg" };
/** Longest side of a drawing saved as PNG, and how much a small one is enlarged. */
const MAX_SIDE = 2400;
const SCALE = 2;

/** "ban-toan-de-bai-20261228-140509.jpg", in the device's own time. */
export function imageName(kind: string, url: string, now = new Date()): string {
  const two = (n: number) => String(n).padStart(2, "0");
  const stamp = `${now.getFullYear()}${two(now.getMonth() + 1)}${two(now.getDate())}-${two(now.getHours())}${two(now.getMinutes())}${two(now.getSeconds())}`;
  const mime = /^data:([^;,]+)/.exec(url)?.[1] ?? "";
  return `ban-toan-${kind}-${stamp}.${EXTENSIONS[mime] ?? "jpg"}`;
}

/** Save a data URL as a file. Nothing is uploaded. */
export function saveImage(url: string, kind: string): void {
  const link = document.createElement("a");
  link.href = url;
  link.download = imageName(kind, url);
  document.body.append(link);
  link.click();
  link.remove();
}

/** Save an SVG drawing as a PNG on white; if the browser cannot paint it, save the SVG itself. */
export function saveDrawing(svgUrl: string): Promise<void> {
  return new Promise((resolve) => {
    const fallback = () => { saveImage(svgUrl, "hinh-ve"); resolve(); };
    try {
      const doc = new DOMParser().parseFromString(decodeURIComponent(svgUrl.slice(svgUrl.indexOf(",") + 1)), "image/svg+xml");
      const svg = doc.documentElement;
      // Mermaid draws with width="100%", so the real size comes from the viewBox.
      const box = (svg.getAttribute("viewBox") ?? "").trim().split(/[\s,]+/).map(Number);
      const width = box[2] || parseFloat(svg.getAttribute("width") ?? "") || 800;
      const height = box[3] || parseFloat(svg.getAttribute("height") ?? "") || 600;
      const scale = Math.min(SCALE, MAX_SIDE / Math.max(width, height));
      svg.setAttribute("width", String(Math.round(width * scale)));
      svg.setAttribute("height", String(Math.round(height * scale)));
      const image = new Image();
      image.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(width * scale);
          canvas.height = Math.round(height * scale);
          const ctx = canvas.getContext("2d");
          if (!ctx) return fallback();
          ctx.fillStyle = "#fff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
          saveImage(canvas.toDataURL("image/png"), "hinh-ve");
          resolve();
        } catch {
          fallback();
        }
      };
      image.onerror = fallback;
      image.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(doc));
    } catch {
      fallback();
    }
  });
}
