export const SITE_TITLE = "Bàn Toán — Toán lớp 1–12, chuyên đề và lời giải";
export const SITE_DESCRIPTION = "Không học thuộc công thức toán học, hãy hiểu nó. Toán lớp 1–12 với bài học có ví dụ, hình tương tác, bài luyện và lời giải từng bước.";

export const PRODUCTION_SITE_URL = "https://ban-toan.app";

export function resolveSeoSiteUrl(env: NodeJS.ProcessEnv = process.env): URL {
  // Keep public metadata on the canonical domain even when promoting a Vercel preview.
  const configured = env.VERCEL_ENV === "production" || env.VERCEL_ENV === "preview"
    ? PRODUCTION_SITE_URL
    : env.SEO_SITE_URL?.trim() || PRODUCTION_SITE_URL;
  const parsed = new URL(configured);
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    throw new Error("SEO_SITE_URL must use http or https.");
  }
  return new URL(parsed.origin);
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]!);
}

export function renderSeoHead({
  title,
  description,
  path,
  siteUrl,
  noindex = false,
  article = false,
}: {
  title: string;
  description: string;
  path: string;
  siteUrl: URL | null;
  noindex?: boolean;
  article?: boolean;
}): string {
  const english = path === "/en" || path.startsWith("/en/");
  const canonical = siteUrl ? new URL(path, siteUrl).href : "";
  const imageUrl = siteUrl ? new URL("/icon-512.png", siteUrl).href : "";
  // build-seo replaces these defaults with reciprocal links for translated routes.
  const hreflang = siteUrl
    ? [`<link rel="alternate" hreflang="vi" href="${escapeHtml(canonical)}" />`,
       `<link rel="alternate" hreflang="x-default" href="${escapeHtml(canonical)}" />`]
    : [];
  return [
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<title>${escapeHtml(title)}</title>`,
    canonical ? `<link rel="canonical" href="${escapeHtml(canonical)}" />` : "",
    noindex
      ? '<meta name="robots" content="noindex,follow" />'
      : '<meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1" />',
    ...hreflang,
    `<meta property="og:site_name" content="Bàn Toán" />`,
    `<meta property="og:locale" content="${english ? "en_US" : "vi_VN"}" />`,
    `<meta property="og:locale:alternate" content="${english ? "vi_VN" : "en_US"}" />`,
    `<meta property="og:type" content="${article ? "article" : "website"}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    canonical ? `<meta property="og:url" content="${escapeHtml(canonical)}" />` : "",
    imageUrl ? `<meta property="og:image" content="${escapeHtml(imageUrl)}" />` : "",
    imageUrl ? `<meta property="og:image:alt" content="${english ? "Bàn Toán compass logo" : "Logo Bàn Toán — biểu tượng compa"}" />` : "",
    canonical ? '<meta property="og:image:width" content="512" />' : "",
    canonical ? '<meta property="og:image:height" content="512" />' : "",
    `<meta name="twitter:card" content="summary" />`,
    imageUrl ? `<meta name="twitter:image" content="${escapeHtml(imageUrl)}" />` : "",
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
  ].filter(Boolean).join("\n    ");
}
