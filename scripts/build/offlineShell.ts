import { protectScripts } from "./scriptPolicy.ts";
import type { Plugin } from "vite";
import { offlineReader } from "./offlineReader.ts";

// Workbox serves a common document at every address. Start the first view's imports
// from that document, before the browser finishes navigation and React mounts.
const pages: Record<string, string> = {
  t: "TopicDesk", "kien-thuc": "GradeDesk", "luyen-lop": "GradePracticePage",
  "so-cong-thuc": "FormulaPage", "xuong-hinh": "WorkshopPage", "tai-lieu": "StudyPackPage",
  "thi-thu": "ExamPage", "cham-bai": "CheckPage", "phu-huynh": "ParentPage",
  "bao-cao": "ReportPage", "on-loi-sai": "ReviewPage", "danh-gia": "AssessPage",
  luyen: "DrillPage", "so-loi": "MissPage", "gioi-thieu": "AboutPage",
  "gioi-thieu-ban-be": "ReferPage", "nghien-cuu": "ResearchIdeasPage", "tim-kiem": "SearchPage",
  "soan-tai-lieu": "DocPage", "may-tinh": "CalcPage", "bao-cao-ca-nhan": "ProgressReportPage",
  "phuong-phap": "MethodsPage", "luyen-thpt": "ThptPracticePage", "khoa-hoc": "ScienceDesk",
  "dai-hoc": "UniversityPage", "chinh-sach": "PolicyPage", "nang-cap": "Upgrade",
};

export function routeGroup(id: string): string | undefined {
  const path = id.replaceAll("\\", "/").split("/src/").pop() ?? "";
  const name = path.split("/").pop()?.replace(/\.[^.]+$/, "") ?? "";
  const route = Object.keys(pages).find((key) => pages[key] === name);
  if (route) return route;
  if (path.endsWith("virtual:pwa-register") || path.includes("workbox-window.prod")) return "common";
  if (path.startsWith("workshop/")) return "xuong-hinh";
  if (path.startsWith("home/art/")) return "home";
  if (path.startsWith("labs/") && name.endsWith("Lab")) {
    const lab = name.slice(0, -3).toLowerCase();
    return "topic-" + (lab === "shape" ? "triangle" : lab === "thongke" ? "thong-ke" : lab);
  }
  if (name === "FromZero" || name === "Research") return "t";
  const grade = /^(?:lop|grade-)(\d+)$/.exec(name);
  if (grade) return "grade-" + Number(grade[1]);
  if (/^(content|topic\/zero\/sections|motion\/clips)\//.test(path)) return "topic-" + name;
  return undefined;
}

export function offlineShell(): Plugin {
  return {
    name: "offline-shell",
    apply: "build",
    enforce: "post",
    generateBundle: {
      order: "post",
      handler(_, bundle) {
        const entry = bundle["index.html"];
        if (!entry || entry.type !== "asset" || typeof entry.source !== "string") {
          this.error("Missing HTML entry for offline navigation");
        }
        const html = entry.source;
        const groups = new Map<string, Set<string>>();
        const names = new Set<string>();
        for (const chunk of Object.values(bundle)) {
          if (chunk.type !== "chunk" || chunk.isEntry) continue;
          // A dynamically imported question bank can be merged into a shared chunk
          // with no facade when another exercise imports it eagerly.
          for (const id of chunk.moduleIds) {
            if (id !== chunk.facadeModuleId && !id.replaceAll("\\", "/").includes("/src/content/vary/dss/")) continue;
            const key = routeGroup(id);
            if (!key) continue;
            const files = groups.get(key) ?? new Set<string>();
            groups.set(key, files);
            files.add(chunk.fileName);
          }
        }
        for (const files of groups.values()) {
          for (const file of files) {
            const chunk = bundle[file];
            if (!chunk || chunk.type !== "chunk" || chunk.isEntry) continue;
            for (const dep of chunk.imports) {
              if (bundle[dep] && !html.includes('href="/' + dep + '"') && !html.includes('src="/' + dep + '"')) files.add(dep);
            }
            for (const css of chunk.viteMetadata?.importedCss ?? []) files.add(css);
          }
          for (const file of files) names.add(file);
        }
        const fonts = Object.keys(bundle).filter((name) => /\/KaTeX_(Main-Regular|Math-Italic|Size[1-4]-Regular)-.*\.woff2$/.test(name));
        groups.set("fonts", new Set(fonts));
        const paths = [...names, ...fonts];
        const map = Object.fromEntries([...groups].map(([key, files]) => [key, [...files].map((f) => paths.indexOf(f))]));
        const preload = `
          (function(){
            const files = ${JSON.stringify(paths)}, groups = ${JSON.stringify(map)};
            const [,page,part] = location.pathname.replace(/^\\/en(?=\\/|$)/, "").split("/");
            const keys = ["common",page || "home"];
            if (["t","kien-thuc","luyen-lop","tai-lieu","so-cong-thuc"].includes(page)) keys.push("fonts");
            if (page === "t" || page === "tai-lieu") keys.push("topic-" + part);
            if (page === "kien-thuc" || page === "luyen-lop") keys.push("grade-" + Number(part));
            for (const i of new Set(keys.flatMap(k => Object.hasOwn(groups,k) ? groups[k] : []))) {
              const link = document.createElement("link");
              link.rel = files[i].endsWith(".css") ? "stylesheet" : "modulepreload";
              if (files[i].endsWith(".woff2")) { link.rel = "preload"; link.as = "font"; link.type = "font/woff2"; }
              link.crossOrigin = "";
              link.href = "/" + files[i];
              document.head.append(link);
            }
          })();
        `;
        // The deployment also sends script-src 'self'. Inline hashes in a meta tag cannot relax it.
        const reader = offlineReader();
        this.emitFile({ type: "asset", fileName: "offline-reader.js", source: reader.script });
        this.emitFile({ type: "asset", fileName: "offline-preload.js", source: preload });
        const source = html
          .replace("<head>", '<head><meta name="offline-shell" content="1">')
          .replace("</head>", '<script src="/offline-preload.js"></script></head>')
          .replace("</body>", () => reader.html + "</body>");
        entry.source = protectScripts(html);
        this.emitFile({ type: "asset", fileName: "offline.html", source: protectScripts(source) });
      },
    },
  };
}
