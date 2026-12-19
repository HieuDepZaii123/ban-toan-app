import { useEffect, useState, type AnchorHTMLAttributes, type ReactNode } from "react";
import { englishHref, routePath } from "./langPath.ts";
import { RouteContext } from "./routeContext.ts";
import { useRoute } from "./useRoute.ts";

function current(): { path: string; search: string } {
  let path = window.location.pathname;
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  return { path, search: window.location.search };
}

export function RouteProvider({ children }: { children: ReactNode }) {
  const [loc, setLoc] = useState(current);
  useEffect(() => {
    const onPop = () => setLoc(current());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const go = (rawHref: string, mode: "push" | "replace" = "push") => {
    const href = englishHref(loc.path, rawHref);
    const url = new URL(href, window.location.origin);
    let path = url.pathname;
    if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
    const next = `${path}${url.search}`;
    const now = `${window.location.pathname}${window.location.search}`;
    if (next === now) return;
    window.history[mode === "push" ? "pushState" : "replaceState"](null, "", next);
    setLoc({ path, search: url.search });
    if (mode === "push") window.scrollTo(0, 0);
  };

  // Unlike normal links, changing edition must be able to leave /en.
  // Keep the query, fragment and history entry for the same document.
  const replaceEdition = (lang: "vi" | "en") => {
    const base = routePath(loc.path);
    const url = new URL(window.location.href);
    url.pathname = lang === "en" ? englishHref("/en", base) : base;
    if (url.pathname === window.location.pathname) return;
    window.history.replaceState(window.history.state, "", url);
    setLoc(current());
  };

  return <RouteContext.Provider value={{ ...loc, go, replaceEdition }}>{children}</RouteContext.Provider>;
}

export function A({
  href,
  mode = "push",
  className,
  children,
  onClick,
  ...rest
}: {
  href: string;
  mode?: "push" | "replace";
  className?: string;
  children: ReactNode;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">) {
  const { path, go } = useRoute();
  const target = englishHref(path, href);
  return (
    <a
      href={target}
      className={className}
      {...rest}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        go(href, mode);
      }}
    >
      {children}
    </a>
  );
}
