export const SITE_TITLE = "Bàn Toán — Toán lớp 1–12, chuyên đề và lời giải";
export const SITE_DESCRIPTION = "Học cách tư duy, phân tích và giải quyết vấn đề bằng toán học. Toán lớp 1–12 với bài học có ví dụ, hình tương tác, bài luyện và lời giải từng bước.";

export const PRODUCTION_SITE_URL = "https://ban-toan.vercel.app";

export function resolveSeoSiteUrl(env: NodeJS.ProcessEnv = process.env): URL {
  // Production must not inherit the unconnected custom domain from stale environment settings.
  const configured = env.VERCEL_ENV === "production"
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
  const canonical = siteUrl ? new URL(path, siteUrl).href : "";
  // A 1200×630 card, the size Zalo, Facebook and Messenger show as a large preview.
  const imageUrl = siteUrl ? new URL("/og-cover.png", siteUrl).href : "";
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
    `<meta property="og:locale" content="vi_VN" />`,
    `<meta property="og:locale:alternate" content="en_US" />`,
    `<meta property="og:type" content="${article ? "article" : "website"}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    canonical ? `<meta property="og:url" content="${escapeHtml(canonical)}" />` : "",
    imageUrl ? `<meta property="og:image" content="${escapeHtml(imageUrl)}" />` : "",
    imageUrl ? '<meta property="og:image:alt" content="Bàn Toán: Học cách tư duy, phân tích và giải quyết vấn đề bằng toán học. Toán lớp 1–12." />' : "",
    canonical ? '<meta property="og:image:width" content="1200" />' : "",
    canonical ? '<meta property="og:image:height" content="630" />' : "",
    `<meta name="twitter:card" content="${imageUrl ? "summary_large_image" : "summary"}" />`,
    imageUrl ? `<meta name="twitter:image" content="${escapeHtml(imageUrl)}" />` : "",
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
  ].filter(Boolean).join("\n    ");
}
