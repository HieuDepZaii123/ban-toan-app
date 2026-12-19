import { useContext } from "react";
import type { Lang } from "../lib/math.ts";
import { isEnglishPath } from "../lib/langPath.ts";
import { RouteContext } from "../lib/routeContext.ts";
import { useSlice } from "../lib/store.ts";

/** /en is always English; elsewhere the reader's saved choice wins. */
export function useLang(): Lang {
  const saved = useSlice((data) => data.lang);
  const route = useContext(RouteContext);
  return route && isEnglishPath(route.path) ? "en" : saved;
}
