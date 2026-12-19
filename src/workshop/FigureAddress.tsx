import { useContext, useEffect } from "react";
import { RouteContext } from "../lib/routeContext.ts";
import { useLang } from "../ui/useLang.ts";

import { draftKey, encode, type Tool } from "./figureDraft.ts";

export function FigureAddress({ tool, values }: { tool: Tool; values: number[] }) {
  const vi = useLang() === "vi";
  const route = useContext(RouteContext);
  const value = encode(values);
  const url = new URL(window.location.pathname, window.location.origin);
  url.searchParams.set("khu", tool === "phuc-hop" ? "dung-hinh" : "khoi");
  url.searchParams.set("cong-cu", tool);
  url.searchParams.set("hinh", value);
  useEffect(() => {
    try {
      sessionStorage.setItem(draftKey(tool), value);
    } catch {
      /* The link still works. */
    }
    if (!route) return;
    const query = new URLSearchParams(route.search);
    const id = query.get("cong-cu");
    if (
      (tool === "tron-xoay" && id === "non") ||
      (id === tool && query.has("hinh") && query.get("hinh") !== value)
    ) {
      query.set("cong-cu", tool);
      query.set("hinh", value);
      route.go(route.path + "?" + query, "replace");
    }
  }, [tool, value, route]);
  const title = vi ? "Liên kết đến hình này" : "Link to this figure";
  return (
    <details className="figureAddress">
      <summary>{title}</summary>
      <label>
        {vi
          ? "Chọn và sao chép đường dẫn để mở lại đúng hình."
          : "Select and copy the address to reopen this exact figure."}
        <input
          aria-label={title}
          value={url.href}
          readOnly
          onFocus={(e) => e.target.select()}
          onClick={(e) => e.currentTarget.select()}
        />
      </label>
    </details>
  );
}
