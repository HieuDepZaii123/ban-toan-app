/** The English edition lives under /en, beside the Vietnamese routes. */
export function isEnglishPath(path: string): boolean {
  return path === "/en" || path.startsWith("/en/");
}

/** The same page without its /en prefix, for code that parses or matches routes. */
export function routePath(path: string): string {
  return isEnglishPath(path) ? (path === "/en" ? "/" : path.slice(3)) : path;
}

/** Keep a reader inside the English edition when they follow an internal link. */
export function englishHref(path: string, href: string): string {
  if (!isEnglishPath(path) || !href.startsWith("/") || isEnglishPath(href)) return href;
  return href === "/" ? "/en" : `/en${href}`;
}
