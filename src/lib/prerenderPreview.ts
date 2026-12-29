/**
 * The static build writes a short text preview of each page into #root. React replaces it on start,
 * so on a slow phone the reader would see only a grey outline until the page code arrives.
 * Keep that preview (for the first page only) and show it while the code loads.
 */
let preview: { path: string; html: string } | null = null;

export function capturePrerenderPreview(root: HTMLElement): void {
  const article = root.querySelector(".lesson-preview article");
  const html = article?.innerHTML.trim();
  preview = html ? { path: window.location.pathname, html } : null;
}

/** The preview HTML when the reader is still on the page that was first loaded. */
export function prerenderPreview(): string | null {
  if (!preview || typeof window === "undefined") return null;
  return window.location.pathname === preview.path ? preview.html : null;
}
