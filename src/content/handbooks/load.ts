import type { Book } from "./types.ts";

export const loaders: Record<string, () => Promise<{default: Book}>> = {
  "dai-so": () => import("./dai-so.json"),
  "giai-tich": () => import("./giai-tich.json"),
  "hinh-hoc": () => import("./hinh-hoc.json"),
  "dai-hoc": () => import("./dai-hoc.json"),
  "ung-dung": () => import("./ung-dung.json"),
};
